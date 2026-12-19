import crypto from 'node:crypto';
import { Room } from '@colyseus/core';
import {
  GAMES_META,
  STATE_CLASSES,
  PLAYER_CLASSES,
  PlatformState,
  KickVoteState,
  SpectatorState,
  MSG,
} from '../../../shared/src/schemas.js';
import { db, getAccountByToken, currentMonthKey, xpToLevel, awardMatchOutcome } from '../db.js';
import { roomRegistry } from '../roomRegistry.js';

export class BaseGameRoom extends Room {
  gameId = '';
  engine = null;
  chatMessages = [];
  chatWatchers = new Set();
  tickTimer = null;
  botTimer = null;
  matchPlayersSnapshot = [];
  botCounter = 0;

  findPlayer(sessionId) {
    return sessionId ? this.state.players.get(sessionId) || null : null;
  }

  reject(client, reason) {
    client?.send?.(MSG.GAME_REJECTED, { reason });
  }

  seatPool() {
    if (this.engine?.seatPool) {
      return typeof this.engine.seatPool === 'function' ? this.engine.seatPool(this.state) : this.engine.seatPool;
    }
    const cap = GAMES_META[this.gameId]?.playerCapacity || 4;
    return Array.from({ length: cap }, (_, i) => String(i + 1));
  }

  allocateSeat(options) {
    const taken = new Set();
    for (const p of this.state.players.values()) taken.add(p.seat);
    const pool = this.seatPool();
    if (options?.seatHint === 'second' && pool[1] && !taken.has(pool[1])) return pool[1];
    for (const s of pool) {
      if (!taken.has(s)) return s;
    }
    return `S${this.state.players.size + 1}`;
  }

  humanPlayerCount() {
    let c = 0;
    for (const [sid] of this.state.players.entries()) {
      if (!sid.startsWith('bot-')) c++;
    }
    return c;
  }

  onCreate(options) {
    this.gameId = this.roomName;
    const meta = GAMES_META[this.gameId];
    if (!meta) throw new Error(`Unknown gameId: ${this.gameId}`);
    this.roomId = roomRegistry.generateRoomId();
    this.maxClients = Math.max(20, meta.playerCapacity + 12);

    const StateClass = STATE_CLASSES[this.gameId];
    const state = new StateClass();
    state.platform = new PlatformState();
    state.platform.kickVote = new KickVoteState();
    state.platform.seatCount = meta.playerCapacity;
    state.platform.openedAt = Date.now();
    state.status = 'waiting';
    state.isPublic = options?.isPublic !== undefined ? Boolean(options.isPublic) : !options?.ranked;
    state.accountsOnly = Boolean(options?.accountsOnly);
    state.ranked = Boolean(options?.ranked);
    state.spectating = 'open';
    this.setState(state);

    roomRegistry.register(this);

    if (options?.rules && this.engine?.applySettings) {
      this.engine.applySettings(this.state, options.rules, this);
    } else if (meta.defaultRules && this.engine?.applySettings) {
      this.engine.applySettings(this.state, meta.defaultRules, this);
    }

    if (options?.withBot) {
      this._pendingBotOnJoin = true;
    }

    this.registerControlMessages();

    this.tickTimer = setInterval(() => {
      try {
        this.onServerTick();
      } catch (e) {
        console.error(`[${this.gameId}] tick error:`, e);
      }
    }, 1000);
  }

  registerControlMessages() {
    this.onMessage(MSG.ROOM_READY, (client, val) => {
      if (this.state.status === 'playing') return;
      const p = this.state.players.get(client.sessionId);
      if (p) p.ready = Boolean(val);
    });

    this.onMessage(MSG.ROOM_START, (client) => {
      if (client.sessionId !== this.state.ownerSessionId) return;
      if (this.state.status === 'playing') return;
      this.tryStartMatch(client);
    });

    this.onMessage(MSG.ROOM_VISIBILITY, (client, isPub) => {
      if (client.sessionId !== this.state.ownerSessionId || this.state.ranked) return;
      this.state.isPublic = Boolean(isPub);
    });

    this.onMessage(MSG.ROOM_ACCOUNTS_ONLY, (client, val) => {
      if (client.sessionId !== this.state.ownerSessionId) return;
      this.state.accountsOnly = Boolean(val);
    });

    this.onMessage(MSG.ROOM_ART, (client, payload) => {
      if (client.sessionId !== this.state.ownerSessionId) return;
      if (payload && typeof payload === 'object') {
        for (const [k, v] of Object.entries(payload)) {
          if (typeof v === 'string') this.state.art.set(k, v);
        }
      }
    });

    this.onMessage(MSG.ROOM_KICK, (client, targetId) => {
      if (client.sessionId !== this.state.ownerSessionId || this.state.status === 'playing') return;
      if (targetId === client.sessionId) return;
      if (String(targetId).startsWith('bot-')) {
        this.state.players.delete(targetId);
        return;
      }
      const targetClient = this.clients.find((c) => c.sessionId === targetId);
      if (targetClient) {
        targetClient.send(MSG.ROOM_KICKED);
        targetClient.leave(4403);
      }
      this.state.players.delete(targetId);
    });

    this.onMessage(MSG.ROOM_PASS_HOST, (client, targetId) => {
      if (client.sessionId !== this.state.ownerSessionId) return;
      if (String(targetId).startsWith('bot-')) return;
      if (this.state.players.has(targetId)) {
        this.state.ownerSessionId = targetId;
        const p = this.state.players.get(targetId);
        if (p) p.ready = true;
      }
    });

    this.onMessage(MSG.ROOM_SELECT, (client, sel) => {
      if ('selection' in this.state && typeof sel === 'string') {
        const p = this.state.players.get(client.sessionId);
        if (p) this.state.selection = sel;
      }
    });

    this.onMessage(MSG.ROOM_SPECTATORS, (client, open) => {
      if (client.sessionId !== this.state.ownerSessionId) return;
      this.state.spectating = open ? 'open' : 'shut';
      if (!open) {
        for (const sid of this.state.spectators.keys()) {
          const cl = this.clients.find((c) => c.sessionId === sid);
          cl?.send(MSG.ROOM_SPECTATORS_CLOSED);
          cl?.leave();
        }
        this.state.spectators.clear();
      }
    });

    this.onMessage(MSG.ROOM_SPECTATOR_VOICE, (client, val) => {
      if (client.sessionId !== this.state.ownerSessionId) return;
      this.state.platform.spectatorVoice = Boolean(val);
    });

    this.onMessage(MSG.ROOM_HERE, (client) => {
      const p = this.state.players.get(client.sessionId);
      if (p) {
        p.idleWarned = false;
        p.awayWait = 0;
      }
    });

    this.onMessage(MSG.ROOM_SIGN_IN, (client, token) => {
      const acc = getAccountByToken(token);
      if (!acc) return;
      const p = this.state.players.get(client.sessionId);
      if (p) {
        p.username = acc.username;
        p.name = acc.display_name || acc.username;
        p.avatar = acc.avatar || p.avatar;
        p.level = xpToLevel(acc.xp);
      }
    });

    this.onMessage(MSG.ROOM_ADD_BOT, (client) => {
      if (client.sessionId !== this.state.ownerSessionId || this.state.status === 'playing' || this.state.ranked) return;
      this.addBotPlayer();
    });

    this.onMessage(MSG.ROOM_CHAT_WATCH, (client, val) => {
      if (val) this.chatWatchers.add(client.sessionId);
      else this.chatWatchers.delete(client.sessionId);
    });

    this.onMessage(MSG.ROOM_CHAT_HISTORY, (client) => {
      client.send(MSG.ROOM_CHAT_MESSAGES, this.chatMessages);
    });

    this.onMessage(MSG.ROOM_CHAT_PICK, (client, payload) => {
      client.send(MSG.ROOM_CHAT_CHANNEL, { channel: payload?.channel ?? '' });
    });

    this.onMessage(MSG.ROOM_CHAT_SEND, (client, payload) => {
      const p = this.state.players.get(client.sessionId) || this.state.spectators.get(client.sessionId);
      const text = typeof payload === 'string' ? payload.trim() : String(payload?.text || '').trim();
      if (!text) return;
      const msg = {
        id: crypto.randomUUID(),
        seat: p?.seat || '',
        name: p?.name || 'Guest',
        username: p?.username || '',
        avatar: p?.avatar || '',
        text: text.slice(0, 120),
        sentAt: Date.now(),
        channel: typeof payload === 'object' ? (payload?.channel || '') : '',
      };
      this.chatMessages.push(msg);
      if (this.chatMessages.length > 50) this.chatMessages.shift();
      this.broadcast(MSG.ROOM_CHAT_MESSAGE, msg);
    });

    this.onMessage(MSG.GAME_ACTION, (client, action) => {
      if (!action || typeof action !== 'object') return;
      if (action.type === 'REQUEST_PRIVATE') {
        this.engine?.sendPrivate?.(this, client);
        return;
      }
      if (action.type === 'UPDATE_SETTINGS') {
        if (client.sessionId !== this.state.ownerSessionId) {
          client.send(MSG.GAME_REJECTED, { reason: 'NOT_ROOM_OWNER' });
          return;
        }
        if (this.state.status === 'playing') {
          client.send(MSG.GAME_REJECTED, { reason: 'MATCH_IN_PROGRESS' });
          return;
        }
        if (this.state.ranked) {
          client.send(MSG.GAME_REJECTED, { reason: 'RANKED_RULES' });
          return;
        }
        this.engine?.applySettings?.(this.state, action.settings || action, this);
        return;
      }
      if (action.type === 'ADD_BOT' && client.sessionId === this.state.ownerSessionId && this.state.status !== 'playing') {
        if (this.engine?.hasNativeBots && 'bots' in this.state) {
          this.engine.handleAction?.(this, client, action);
        } else {
          this.addBotPlayer();
        }
        return;
      }
      if (action.type === 'REMOVE_BOT' && client.sessionId === this.state.ownerSessionId && this.state.status !== 'playing') {
        if (this.engine?.hasNativeBots && 'bots' in this.state) {
          this.engine.handleAction?.(this, client, action);
        } else {
          const bots = [...this.state.players.keys()].filter((k) => k.startsWith('bot-'));
          const idx = typeof action.index === 'number' ? action.index : bots.length - 1;
          if (bots[idx]) this.state.players.delete(bots[idx]);
        }
        return;
      }
      this.engine?.handleAction?.(this, client, action);
      this.scheduleBotTurnIfNeeded();
    });

    if (this.engine?.extraMessages && !Array.isArray(this.engine.extraMessages)) {
      for (const [msgName, fn] of Object.entries(this.engine.extraMessages)) {
        if (typeof fn === 'function') {
          this.onMessage(msgName, (client, payload) => fn(this, client, payload));
        }
      }
    }

    this.onMessage('room:voice:probe', (client) => {
      client.send('room:voice:available', false);
    });
    this.onMessage('room:voice:join', (client) => {
      client.send('room:voice:error', 'Thoại không khả dụng ở chế độ local.');
    });
    this.onMessage('room:voice:leave', () => {});
    this.onMessage('*', () => {});
  }

  addBotPlayer() {
    const cap = GAMES_META[this.gameId]?.playerCapacity || 4;
    const total = this.state.players.size + (this.state.bots?.length || 0);
    if (total >= cap) return null;
    if (this.engine?.hasNativeBots && 'bots' in this.state) {
      this.engine.handleAction?.(this, { sessionId: this.state.ownerSessionId, send() {} }, { type: 'ADD_BOT' });
      return null;
    }
    this.botCounter += 1;
    const sid = `bot-${this.botCounter}`;
    const PlayerClass = PLAYER_CLASSES[this.gameId];
    const p = new PlayerClass();
    p.seat = this.allocateSeat({});
    p.name = this.botCounter === 1 ? 'Bot Đấu Trí' : `Bot ${this.botCounter}`;
    p.ready = true;
    p.connected = true;
    p.avatar = '';
    this.state.players.set(sid, p);
    return sid;
  }

  tryStartMatch(triggerClient = null) {
    const meta = GAMES_META[this.gameId];
    const total = this.state.players.size + (this.state.bots?.length || 0);
    if (total < meta.minimumPlayers) {
      triggerClient?.send(MSG.GAME_REJECTED, { reason: 'NOT_ENOUGH_PLAYERS' });
      return false;
    }
    for (const [sid, p] of this.state.players.entries()) {
      if (sid !== this.state.ownerSessionId && !p.ready) {
        triggerClient?.send(MSG.GAME_REJECTED, { reason: 'PLAYERS_NOT_READY' });
        return false;
      }
    }
    this.state.status = 'playing';
    this.state.matchStartedAt = Date.now();
    this.matchPlayersSnapshot = [...this.state.players.entries()].map(([sid, p]) => ({
      sessionId: sid,
      seat: p.seat,
      name: p.name,
      avatar: p.avatar,
      left: Boolean(p.left),
      username: p.username || '',
      level: p.level || 0,
      isBot: sid.startsWith('bot-'),
    }));

    this.engine?.startMatch?.(this);
    for (const c of this.clients) {
      this.engine?.sendPrivate?.(this, c);
    }
    this.scheduleBotTurnIfNeeded();
    return true;
  }

  scheduleBotTurnIfNeeded() {
    clearTimeout(this.botTimer);
    if (this.state.status !== 'playing') return;
    if (!this.engine?.stepBots) return;
    this.botTimer = setTimeout(() => {
      if (this.state.status !== 'playing') return;
      try {
        const acted = this.engine.stepBots(this);
        if (acted && this.state.status === 'playing') {
          this.scheduleBotTurnIfNeeded();
        }
      } catch (e) {
        console.error(`[${this.gameId}] stepBots error:`, e);
      }
    }, 650);
  }

  onServerTick() {
    if (this.state.status !== 'playing') return;
    this.engine?.onTick?.(this);
    if (this.state.status === 'playing' && this.engine?.stepBots) {
      this.engine.stepBots(this);
    }
  }

  finishMatch({ winner = '', reason = '' } = {}) {
    if (this.state.status !== 'playing') return;
    clearTimeout(this.botTimer);
    const endedAt = Date.now();
    this.state.status = winner ? 'won' : 'draw';
    if ('winner' in this.state) this.state.winner = winner;
    if ('reason' in this.state) this.state.reason = reason;
    if ('endReason' in this.state) this.state.endReason = reason;

    const seats = [...this.state.players.entries()].map(([sid, p]) => {
      let outcome = 'lost';
      if (!winner) outcome = 'drew';
      else if (p.seat === winner || (Array.isArray(winner) && winner.includes(p.seat))) outcome = 'won';
      return {
        sessionId: sid,
        seat: p.seat,
        name: p.name,
        avatar: p.avatar,
        left: Boolean(p.left),
        username: p.username || '',
        level: p.level || 0,
        isBot: sid.startsWith('bot-'),
        outcome,
      };
    });

    this.broadcast(MSG.ROOM_LAST_MATCH, {
      matchStartedAt: this.state.matchStartedAt,
      endedAt,
      seats,
    });

    const { ratingChanges, levelResults } = awardMatchOutcome({
      gameId: this.gameId,
      roomId: this.roomId,
      ranked: Boolean(this.state.ranked && !this.state.unrated),
      winner: typeof winner === 'string' ? winner : '',
      reason,
      startedAt: this.state.matchStartedAt,
      participants: seats,
    });

    if (this.state.ranked && !this.state.unrated) {
      this.broadcast(MSG.RANKED_RESULT, { changes: ratingChanges });
    }
    for (const c of this.clients) {
      const p = this.state.players.get(c.sessionId);
      if (p && levelResults[p.seat]) {
        if (typeof levelResults[p.seat].afterLevel === 'number') {
          p.level = levelResults[p.seat].afterLevel;
        }
        c.send(MSG.LEVEL_RESULT, { changes: levelResults });
      }
    }

    // Reset non-host ready flags for quick rematch
    for (const [sid, p] of this.state.players.entries()) {
      p.ready = sid === this.state.ownerSessionId || sid.startsWith('bot-');
    }
  }

  onAuth(_client, options, authContext) {
    return { token: authContext?.token || options?._authToken || null };
  }

  onJoin(client, options, authContext) {
    const token = authContext?.token || options?._authToken || null;
    const acc = token ? getAccountByToken(token) : null;

    if (options?.watch) {
      const sp = new SpectatorState();
      sp.name = acc ? (acc.display_name || acc.username) : (options?.guestName || 'Guest');
      sp.avatar = acc?.avatar || options?.avatar || '';
      sp.username = acc?.username || '';
      this.state.spectators.set(client.sessionId, sp);
      return;
    }

    const PlayerClass = PLAYER_CLASSES[this.gameId];
    const p = new PlayerClass();
    p.seat = this.allocateSeat(options);
    p.name = acc ? (acc.display_name || acc.username) : (options?.guestName || 'Guest');
    p.avatar = acc?.avatar || options?.avatar || '';
    p.username = acc?.username || options?.username || '';
    p.level = acc ? xpToLevel(acc.xp) : (options?.level || 0);
    if (acc || (options?.rated && p.username)) {
      const rRow = p.username
        ? db.prepare('SELECT rating FROM ratings WHERE username = ? AND game_id = ? AND month_key = ?')
            .get(p.username, this.gameId, currentMonthKey())
        : null;
      p.rating = rRow?.rating || options?.rating || 1000;
      p.rated = true;
    } else {
      p.rating = options?.rating || 1000;
      p.rated = false;
    }
    p.connected = true;
    p.left = false;

    if (!this.state.ownerSessionId) {
      this.state.ownerSessionId = client.sessionId;
      p.ready = true;
    } else {
      p.ready = Boolean(this.state.ranked);
    }

    this.state.players.set(client.sessionId, p);
    this.engine?.onPlayerJoin?.(this, client, p);

    if (this._pendingBotOnJoin) {
      this._pendingBotOnJoin = false;
      this.addBotPlayer();
      if (this.state.players.size >= (GAMES_META[this.gameId]?.minimumPlayers || 2)) {
        setTimeout(() => this.tryStartMatch(), 30);
      }
      return;
    }

    // Ranked room auto-starts once 2 humans have joined
    if (this.state.ranked && this.state.status === 'waiting' && this.state.players.size >= (GAMES_META[this.gameId]?.minimumPlayers || 2)) {
      setTimeout(() => this.tryStartMatch(), 30);
    }
  }

  async onLeave(client, code) {
    if (this.state.spectators.has(client.sessionId)) {
      this.state.spectators.delete(client.sessionId);
      return;
    }
    const p = this.state.players.get(client.sessionId);
    if (!p) return;

    p.connected = false;
    const isConsented = code === 4000 || code === 1000;
    if (!isConsented) {
      try {
        await this.allowReconnection(client, 30);
        p.connected = true;
        this.engine?.sendPrivate?.(this, client);
        return;
      } catch {
        // timed out waiting for reconnection
      }
    }

    p.left = true;
    if (this.state.status === 'playing') {
      this.engine?.onPlayerLeaveDuringMatch?.(this, client.sessionId, p);
      // If only 1 connected human/bot left in a 2-player duel, forfeit remaining
      if (GAMES_META[this.gameId]?.playerCapacity === 2) {
        const opp = [...this.state.players.entries()].find(([sid, pl]) => sid !== client.sessionId && !pl.left);
        if (opp) {
          this.finishMatch({ winner: opp[1].seat, reason: 'forfeit' });
        }
      }
    } else {
      this.state.players.delete(client.sessionId);
      if (this.state.ownerSessionId === client.sessionId) {
        const nextHuman = [...this.state.players.keys()].find((sid) => !sid.startsWith('bot-'));
        this.state.ownerSessionId = nextHuman || '';
        if (nextHuman) this.state.players.get(nextHuman).ready = true;
      }
    }
  }

  onDispose() {
    clearInterval(this.tickTimer);
    clearTimeout(this.botTimer);
    roomRegistry.unregister(this.roomId);
  }
}
