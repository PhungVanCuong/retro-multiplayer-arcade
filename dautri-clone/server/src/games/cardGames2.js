// Authoritative engines + Bot AIs for Batch 4: bai-bip, meo-no, dao-chinh, scoundrel
import crypto from 'node:crypto';
import {
  BaiBipCardState,
  DaoChinhEventState,
  DaoChinhPlayerState,
} from '../../../shared/src/schemas.js';
import { saveDailyScore } from '../db.js';

const roomMeta = new WeakMap();
const getMeta = (room) => {
  let m = roomMeta.get(room);
  if (!m) {
    m = {};
    roomMeta.set(room, m);
  }
  return m;
};

function clearTimers(meta) {
  if (meta.timer) {
    clearTimeout(meta.timer);
    meta.timer = null;
  }
  if (meta.windowTimer) {
    clearTimeout(meta.windowTimer);
    meta.windowTimer = null;
  }
}

function shuffle(arr, rng = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function mulberry32(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getActiveHumanSeats(state) {
  const arr = [];
  for (const [, p] of state.players.entries()) {
    if (p.seat && !p.left) arr.push(p.seat);
  }
  return arr.sort((a, b) => Number(a) - Number(b));
}

function getPlayerBySeat(state, seat) {
  for (const [sid, p] of state.players.entries()) {
    if (p.seat === seat) return { sid, player: p };
  }
  return null;
}

function isBotSeat(state, seat) {
  const f = getPlayerBySeat(state, seat);
  return Boolean(f && f.sid.startsWith('bot-'));
}

// ============================================================================
// 1. BAI BIP (Liar's Bar / Bluff Roulette)
// ============================================================================
const BB_RANKS = ['Q', 'K', 'A'];

function buildBaiBipDeck() {
  const suits = ['S', 'H', 'D', 'C', 'S', 'H'];
  const deck = [];
  let id = 0;
  for (const rank of BB_RANKS) {
    for (const s of suits) deck.push({ id: id++, rank, art: `${s}${rank}` });
  }
  deck.push({ id: id++, rank: 'JOKER', art: 'JOKER' });
  deck.push({ id: id++, rank: 'JOKER', art: 'JOKER' });
  return shuffle(deck);
}

function sendBaiBipHand(room, client) {
  const state = room.state;
  const meta = getMeta(room);
  const p = state.players.get(client.sessionId);
  if (!p || !meta.hands) return;
  client.send('bai-bip:hand', {
    game: state.game,
    revision: state.revision,
    hand: meta.hands.get(p.seat) || [],
  });
}

function broadcastBaiBipHands(room) {
  for (const c of room.clients) sendBaiBipHand(room, c);
}

function aliveBaiBipSeats(state) {
  return getActiveHumanSeats(state).filter((s) => getPlayerBySeat(state, s)?.player?.alive);
}

function dealBaiBipRound(room, starterSeat = null) {
  const state = room.state;
  const meta = getMeta(room);
  clearTimers(meta);

  const alive = aliveBaiBipSeats(state);
  if (alive.length <= 1) {
    state.winner = alive[0] || '';
    room.finishMatch({ winner: alive[0] || '', reason: 'Sống sót cuối cùng' });
    return;
  }

  const deck = buildBaiBipDeck();
  const hands = new Map();
  for (const s of alive) {
    const h = deck.splice(0, 5);
    hands.set(s, h);
    const fp = getPlayerBySeat(state, s)?.player;
    if (fp) fp.cardCount = h.length;
  }

  meta.hands = hands;
  meta.lastPlayedCards = [];
  meta.lastTruthful = true;

  state.round += 1;
  state.tableRank = BB_RANKS[Math.floor(Math.random() * BB_RANKS.length)];
  state.phase = 'turn';
  state.currentPlayer = starterSeat && alive.includes(starterSeat) ? starterSeat : alive[0];
  state.forcedCall = false;
  state.pileCount = 0;
  state.lastPlaySeat = '';
  state.lastPlayCount = 0;
  state.revealCards.clear();
  state.revealLie = false;
  state.bombSeat = '';
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  state.revision += 1;

  broadcastBaiBipHands(room);
  room.scheduleBotTurnIfNeeded();
}

function nextBaiBipTurnSeat(state, meta, afterSeat) {
  const alive = aliveBaiBipSeats(state);
  const withCards = alive.filter((s) => (meta.hands.get(s)?.length || 0) > 0);
  if (withCards.length === 0) return alive[0];
  const idx = alive.indexOf(afterSeat);
  for (let i = 1; i <= alive.length; i++) {
    const cand = alive[(idx + i) % alive.length];
    if ((meta.hands.get(cand)?.length || 0) > 0) return cand;
  }
  return alive[(idx + 1) % alive.length];
}

function executeBaiBipCut(room, seat, wireIdx) {
  const state = room.state;
  const meta = getMeta(room);
  const fp = getPlayerBySeat(state, seat)?.player;
  if (!fp || seat !== state.bombSeat) return 'NOT_YOUR_BOMB';
  const used = meta.usedWires.get(seat) || new Set();
  const wire = Number.isInteger(wireIdx) ? wireIdx : [0, 1, 2, 3, 4, 5].find((w) => !used.has(w)) ?? 0;
  if (wire < 0 || wire > 5 || used.has(wire)) return 'WIRE_ALREADY_CUT';

  used.add(wire);
  meta.usedWires.set(seat, used);
  fp.wires = used.size;

  const lethal = meta.lethalWire.get(seat);
  const boom = wire === lethal;
  state.cutSeq += 1;
  state.cutSeat = seat;
  state.cutWire = wire;
  state.exploded = boom;
  state.secondsLeft = -1;
  state.revision += 1;

  if (boom) {
    fp.alive = false;
    const survivors = aliveBaiBipSeats(state);
    if (survivors.length <= 1) {
      meta.timer = setTimeout(() => {
        if (state.status !== 'playing') return;
        state.winner = survivors[0] || '';
        room.finishMatch({ winner: survivors[0] || '', reason: 'Sống sót cuối cùng' });
      }, 2200);
      return 'OK';
    }
  }

  meta.timer = setTimeout(() => {
    if (state.status !== 'playing') return;
    const alive = aliveBaiBipSeats(state);
    const nextStarter = boom ? alive[0] : seat;
    dealBaiBipRound(room, nextStarter);
  }, 2200);
  return 'OK';
}

export const baiBipEngine = {
  seatPool: () => ['1', '2', '3', '4'],
  applySettings(state, rules) {
    if ([0, 20, 30, 45].includes(Number(rules.turnSeconds))) state.turnSeconds = Number(rules.turnSeconds);
  },
  sendPrivate: sendBaiBipHand,
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);
    clearTimers(meta);
    meta.usedWires = new Map();
    meta.lethalWire = new Map();

    for (const [, p] of state.players.entries()) {
      p.alive = true;
      p.wires = 0;
      p.cardCount = 0;
      p.left = false;
      meta.usedWires.set(p.seat, new Set());
      meta.lethalWire.set(p.seat, Math.floor(Math.random() * 6));
    }

    state.game += 1;
    state.round = 0;
    state.playSeq = 0;
    state.callSeq = 0;
    state.cutSeq = 0;
    state.winner = '';
    state.endReason = '';
    dealBaiBipRound(room);
  },
  handleAction(room, client, action) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing') {
      client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
      return;
    }
    const p = state.players.get(client.sessionId);
    if (!p || !p.alive) return;

    if (action.type === 'CUT_WIRE') {
      if (state.phase !== 'defuse' || p.seat !== state.bombSeat) {
        client.send('game:rejected', { reason: 'NOT_YOUR_BOMB' });
        return;
      }
      const res = executeBaiBipCut(room, p.seat, Number(action.wire));
      if (res !== 'OK') client.send('game:rejected', { reason: res });
      return;
    }

    if (state.phase !== 'turn' || p.seat !== state.currentPlayer) {
      client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
      return;
    }

    if (action.type === 'CALL_LIAR') {
      if (!state.lastPlaySeat) {
        client.send('game:rejected', { reason: 'NOTHING_TO_CALL' });
        return;
      }
      const lie = !meta.lastTruthful;
      const loserSeat = lie ? state.lastPlaySeat : p.seat;
      state.revealCards.clear();
      for (const c of meta.lastPlayedCards || []) {
        const bc = new BaiBipCardState();
        bc.id = c.id;
        bc.rank = c.rank;
        bc.art = c.art;
        state.revealCards.push(bc);
      }
      state.callSeq += 1;
      state.callSeat = p.seat;
      state.callTarget = state.lastPlaySeat;
      state.revealLie = lie;
      state.phase = 'defuse';
      state.bombSeat = loserSeat;
      state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
      state.revision += 1;
      room.scheduleBotTurnIfNeeded();
      return;
    }

    if (action.type === 'PLAY') {
      if (state.forcedCall) {
        client.send('game:rejected', { reason: 'MUST_CALL' });
        return;
      }
      const ids = Array.isArray(action.ids) ? action.ids.map(Number) : [];
      const hand = meta.hands.get(p.seat) || [];
      if (ids.length < 1 || ids.length > 3 || !ids.every((id) => hand.some((c) => c.id === id))) {
        client.send('game:rejected', { reason: 'INVALID_CARDS' });
        return;
      }
      const played = hand.filter((c) => ids.includes(c.id));
      const nextHand = hand.filter((c) => !ids.includes(c.id));
      meta.hands.set(p.seat, nextHand);
      p.cardCount = nextHand.length;
      meta.lastPlayedCards = played;
      meta.lastTruthful = played.every((c) => c.rank === state.tableRank || c.rank === 'JOKER');

      state.pileCount += played.length;
      state.lastPlaySeat = p.seat;
      state.lastPlayCount = played.length;
      state.playSeq += 1;

      const aliveWithCards = aliveBaiBipSeats(state).filter((s) => (meta.hands.get(s)?.length || 0) > 0);
      if (aliveWithCards.length === 0 || (aliveWithCards.length === 1 && aliveWithCards[0] === p.seat)) {
        const alive = aliveBaiBipSeats(state);
        const nxt = alive[(alive.indexOf(p.seat) + 1) % alive.length];
        state.currentPlayer = nxt;
        state.forcedCall = true;
      } else {
        state.currentPlayer = nextBaiBipTurnSeat(state, meta, p.seat);
        state.forcedCall = aliveWithCards.length === 1;
      }

      state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
      state.revision += 1;
      broadcastBaiBipHands(room);
      room.scheduleBotTurnIfNeeded();
    }
  },
  onTick(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing' || state.turnSeconds <= 0) return;
    if (state.secondsLeft > 0) {
      state.secondsLeft -= 1;
      if (state.secondsLeft === 0) {
        if (state.phase === 'defuse') {
          executeBaiBipCut(room, state.bombSeat, -1);
        } else if (state.phase === 'turn') {
          if (state.lastPlaySeat && (state.forcedCall || Math.random() < 0.5)) {
            this.handleAction(room, { sessionId: getPlayerBySeat(state, state.currentPlayer)?.sid, send() {} }, { type: 'CALL_LIAR' });
          } else {
            const hand = meta.hands.get(state.currentPlayer) || [];
            if (hand[0]) {
              this.handleAction(room, { sessionId: getPlayerBySeat(state, state.currentPlayer)?.sid, send() {} }, { type: 'PLAY', ids: [hand[0].id] });
            }
          }
        }
      }
    }
  },
  stepBots(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing') return false;

    if (state.phase === 'defuse') {
      if (!isBotSeat(state, state.bombSeat)) return false;
      executeBaiBipCut(room, state.bombSeat, -1);
      return false;
    }

    if (state.phase === 'turn') {
      const seat = state.currentPlayer;
      if (!isBotSeat(state, seat)) return false;
      const sid = getPlayerBySeat(state, seat)?.sid;
      if (!sid) return false;

      if (state.lastPlaySeat && (state.forcedCall || (state.lastPlayCount >= 2 && Math.random() < 0.42))) {
        this.handleAction(room, { sessionId: sid, send() {} }, { type: 'CALL_LIAR' });
        return false;
      }
      const hand = meta.hands.get(seat) || [];
      const matching = hand.filter((c) => c.rank === state.tableRank || c.rank === 'JOKER');
      const pick = matching.length > 0 ? matching.slice(0, Math.min(2, matching.length)) : hand.slice(0, 1);
      if (pick.length > 0) {
        this.handleAction(room, { sessionId: sid, send() {} }, { type: 'PLAY', ids: pick.map((c) => c.id) });
      }
    }
    return false;
  },
  onPlayerLeaveDuringMatch(room, _sid, player) {
    player.alive = false;
    const alive = aliveBaiBipSeats(room.state);
    if (alive.length <= 1) {
      room.finishMatch({ winner: alive[0] || '', reason: 'Đối thủ rời bàn' });
    }
  },
};

// ============================================================================
// 2. MEO NO (Exploding Kittens)
// ============================================================================
const MEO_CATS = ['banh-mi', 'tra-sua', 'pho', 'ca-phe', 'non-la'];
const MEO_BASE_COUNTS = {
  defuse: 6, nope: 5, attack: 4, skip: 4, favor: 4, shuffle: 4, peek: 5,
  'banh-mi': 4, 'tra-sua': 4, pho: 4, 'ca-phe': 4, 'non-la': 4,
};
const MEO_EXP_COUNTS = { reflect: 3, reverse: 4, bottom: 4, steal: 3, wild: 4 };

function buildMeoNoDeck(expansion) {
  let id = 1;
  const nonBomb = [];
  const counts = { ...MEO_BASE_COUNTS, ...(expansion ? MEO_EXP_COUNTS : {}) };
  for (const [kind, cnt] of Object.entries(counts)) {
    if (kind === 'defuse') continue;
    for (let i = 0; i < cnt; i++) nonBomb.push({ id: id++, kind });
  }
  return { nonBomb: shuffle(nonBomb), nextId: id };
}

function sendMeoNoPrivate(room, client, extra = {}) {
  const state = room.state;
  const meta = getMeta(room);
  const p = state.players.get(client.sessionId);
  if (!p || !meta.hands) return;
  client.send('meo-no:private', {
    game: state.game,
    revision: state.revision,
    hand: meta.hands.get(p.seat) || [],
    discard: state.phase === 'pick' && state.promptSeat === p.seat ? meta.discard : undefined,
    ...extra,
  });
}

function broadcastMeoNoPrivate(room, extraBySeat = {}) {
  const state = room.state;
  for (const c of room.clients) {
    const p = state.players.get(c.sessionId);
    const extra = p ? extraBySeat[p.seat] || {} : {};
    sendMeoNoPrivate(room, c, extra);
  }
}

function aliveMeoSeats(state) {
  return getActiveHumanSeats(state).filter((s) => getPlayerBySeat(state, s)?.player?.alive);
}

function nextMeoSeat(state, current) {
  const alive = aliveMeoSeats(state);
  if (alive.length === 0) return '';
  const idx = alive.indexOf(current);
  const step = state.clockwise ? 1 : -1;
  const n = alive.length;
  return alive[((idx + step) % n + n) % n];
}

function syncMeoPileCounts(state, meta) {
  state.pileCount = meta.pile.length;
  state.bombsLeft = meta.pile.filter((c) => c.kind === 'bomb').length;
  state.discardTop = meta.discard.length ? meta.discard[meta.discard.length - 1].kind : '';
  for (const [sid, p] of state.players.entries()) {
    const h = meta.hands?.get(p.seat) || [];
    p.cardCount = h.length;
  }
}

function resolveMeoNoWindow(room) {
  const state = room.state;
  const meta = getMeta(room);
  clearTimers(meta);
  const pending = meta.pendingPlay;
  meta.pendingPlay = null;
  if (!pending) return;

  const events = [];
  const extraBySeat = {};
  const cancelled = pending.nopeDepth % 2 === 1;

  if (cancelled) {
    events.push({ kind: 'fizzle' });
    state.phase = 'turn';
    state.promptSeat = '';
    state.attackTarget = '';
    state.windowOwner = '';
    state.secondsLeft = 30;
  } else if (pending.kind === 'skip') {
    events.push({ kind: 'skip', seat: pending.seat });
    state.owed -= 1;
    if (state.owed <= 0) {
      state.owed = 1;
      state.currentPlayer = nextMeoSeat(state, pending.seat);
    }
    state.phase = 'turn';
    state.secondsLeft = 30;
  } else if (pending.kind === 'reverse') {
    state.clockwise = !state.clockwise;
    events.push({ kind: 'reverse', clockwise: state.clockwise });
    state.owed -= 1;
    if (state.owed <= 0) {
      state.owed = 1;
      state.currentPlayer = nextMeoSeat(state, pending.seat);
    }
    state.phase = 'turn';
    state.secondsLeft = 30;
  } else if (pending.kind === 'attack') {
    const from = pending.seat;
    const to = pending.attackTarget || nextMeoSeat(state, from);
    const nextOwed = (state.owed > 1 ? state.owed : 0) + 2;
    state.owed = nextOwed;
    state.currentPlayer = to;
    state.phase = 'turn';
    state.attackTarget = '';
    state.secondsLeft = 30;
    events.push({ kind: 'attack', from, to, owed: nextOwed });
  } else if (pending.kind === 'shuffle') {
    meta.pile = shuffle(meta.pile);
    events.push({ kind: 'shuffle' });
    state.phase = 'turn';
    state.secondsLeft = 30;
  } else if (pending.kind === 'peek') {
    events.push({ kind: 'peek', seat: pending.seat });
    extraBySeat[pending.seat] = { peek: meta.pile.slice(0, 3).map((c) => c.kind) };
    state.phase = 'turn';
    state.secondsLeft = 30;
  } else if (pending.kind === 'favor') {
    const targetHand = meta.hands.get(pending.target) || [];
    if (targetHand.length === 0) {
      events.push({ kind: 'miss', target: pending.target });
      state.phase = 'turn';
      state.secondsLeft = 30;
    } else {
      meta.favorFrom = pending.target;
      meta.favorTo = pending.seat;
      state.phase = 'give';
      state.promptSeat = pending.target;
      state.secondsLeft = 15;
    }
  } else if (pending.kind === 'pair' || pending.kind === 'steal') {
    const targetHand = meta.hands.get(pending.target) || [];
    if (targetHand.length === 0) {
      events.push({ kind: 'miss', target: pending.target });
    } else {
      const idx = Math.floor(Math.random() * targetHand.length);
      const [stolen] = targetHand.splice(idx, 1);
      const takerHand = meta.hands.get(pending.seat) || [];
      takerHand.push(stolen);
      meta.hands.set(pending.target, targetHand);
      meta.hands.set(pending.seat, takerHand);
      events.push({ kind: 'transfer', from: pending.target, to: pending.seat });
      extraBySeat[pending.seat] = { received: { card: stolen } };
    }
    state.phase = 'turn';
    state.secondsLeft = 30;
  } else if (pending.kind === 'triple') {
    const targetHand = meta.hands.get(pending.target) || [];
    const idx = targetHand.findIndex((c) => c.kind === pending.named);
    if (idx >= 0) {
      const [stolen] = targetHand.splice(idx, 1);
      const takerHand = meta.hands.get(pending.seat) || [];
      takerHand.push(stolen);
      meta.hands.set(pending.target, targetHand);
      meta.hands.set(pending.seat, takerHand);
      events.push({ kind: 'transfer', from: pending.target, to: pending.seat });
      extraBySeat[pending.seat] = { received: { card: stolen } };
    } else {
      events.push({ kind: 'miss', target: pending.target });
    }
    state.phase = 'turn';
    state.secondsLeft = 30;
  } else if (pending.kind === 'five') {
    if (meta.discard.length > 0) {
      state.phase = 'pick';
      state.promptSeat = pending.seat;
      state.secondsLeft = 15;
    } else {
      events.push({ kind: 'fizzle' });
      state.phase = 'turn';
      state.secondsLeft = 30;
    }
  } else if (pending.kind === 'bottom') {
    state.phase = 'turn';
    executeMeoDraw(room, pending.seat, true, events, extraBySeat);
    return;
  } else {
    state.phase = 'turn';
    state.secondsLeft = 30;
  }

  state.windowOwner = '';
  syncMeoPileCounts(state, meta);
  if (events.length > 0) {
    state.stepSeq += 1;
    state.stepEvents = JSON.stringify(events);
  }
  state.revision += 1;
  broadcastMeoNoPrivate(room, extraBySeat);
  room.scheduleBotTurnIfNeeded();
}

function executeMeoDraw(room, seat, fromBottom = false, prefixEvents = [], prefixExtra = {}) {
  const state = room.state;
  const meta = getMeta(room);
  const events = [...prefixEvents];
  const extraBySeat = { ...prefixExtra };

  const card = fromBottom ? meta.pile.pop() : meta.pile.shift();
  if (!card) {
    state.owed = 1;
    state.currentPlayer = nextMeoSeat(state, seat);
    state.phase = 'turn';
    syncMeoPileCounts(state, meta);
    state.stepSeq += 1;
    state.stepEvents = JSON.stringify(events);
    state.revision += 1;
    broadcastMeoNoPrivate(room, extraBySeat);
    room.scheduleBotTurnIfNeeded();
    return;
  }

  events.push({ kind: 'draw', seat, fromBottom });

  if (card.kind === 'bomb') {
    meta.activeBomb = card;
    events.push({ kind: 'bomb', seat });
    state.phase = 'defuse';
    state.promptSeat = seat;
    state.secondsLeft = 10;
    syncMeoPileCounts(state, meta);
    state.stepSeq += 1;
    state.stepEvents = JSON.stringify(events);
    state.revision += 1;
    broadcastMeoNoPrivate(room, extraBySeat);

    // If player lacks any defuse card, auto-explode after short suspense
    const hand = meta.hands.get(seat) || [];
    if (!hand.some((c) => c.kind === 'defuse') || isBotSeat(state, seat)) {
      meta.timer = setTimeout(() => {
        if (state.status !== 'playing' || state.phase !== 'defuse') return;
        const h = meta.hands.get(seat) || [];
        if (h.some((c) => c.kind === 'defuse')) {
          executeMeoDefuse(room, seat);
        } else {
          explodeMeoSeat(room, seat);
        }
      }, 1500);
    }
    return;
  }

  const hand = meta.hands.get(seat) || [];
  hand.push(card);
  meta.hands.set(seat, hand);
  extraBySeat[seat] = { ...(extraBySeat[seat] || {}), received: { card } };

  state.owed -= 1;
  if (state.owed <= 0) {
    state.owed = 1;
    state.currentPlayer = nextMeoSeat(state, seat);
  }
  state.phase = 'turn';
  state.secondsLeft = 30;
  syncMeoPileCounts(state, meta);
  state.stepSeq += 1;
  state.stepEvents = JSON.stringify(events);
  state.revision += 1;
  broadcastMeoNoPrivate(room, extraBySeat);
  room.scheduleBotTurnIfNeeded();
}

function executeMeoDefuse(room, seat) {
  const state = room.state;
  const meta = getMeta(room);
  clearTimers(meta);
  const hand = meta.hands.get(seat) || [];
  const dIdx = hand.findIndex((c) => c.kind === 'defuse');
  if (dIdx < 0) return false;

  const [defCard] = hand.splice(dIdx, 1);
  meta.hands.set(seat, hand);
  meta.discard.push(defCard);

  state.phase = 'hide';
  state.promptSeat = seat;
  state.secondsLeft = 10;
  syncMeoPileCounts(state, meta);
  state.stepSeq += 1;
  state.stepEvents = JSON.stringify([{ kind: 'defused', seat }]);
  state.revision += 1;
  broadcastMeoNoPrivate(room);
  room.scheduleBotTurnIfNeeded();
  return true;
}

function executeMeoHideBomb(room, seat, position) {
  const state = room.state;
  const meta = getMeta(room);
  const bomb = meta.activeBomb || { id: meta.nextId++, kind: 'bomb' };
  meta.activeBomb = null;
  const pos = Math.max(0, Math.min(meta.pile.length, Number(position) || 0));
  meta.pile.splice(pos, 0, bomb);

  state.owed -= 1;
  if (state.owed <= 0) {
    state.owed = 1;
    state.currentPlayer = nextMeoSeat(state, seat);
  }
  state.phase = 'turn';
  state.promptSeat = '';
  state.secondsLeft = 30;
  syncMeoPileCounts(state, meta);
  state.stepSeq += 1;
  state.stepEvents = JSON.stringify([{ kind: 'hidden' }]);
  state.revision += 1;
  broadcastMeoNoPrivate(room);
  room.scheduleBotTurnIfNeeded();
}

function explodeMeoSeat(room, seat) {
  const state = room.state;
  const meta = getMeta(room);
  clearTimers(meta);
  meta.activeBomb = null;

  const fp = getPlayerBySeat(state, seat)?.player;
  if (fp) {
    fp.alive = false;
    const h = meta.hands.get(seat) || [];
    meta.discard.push(...h);
    meta.hands.set(seat, []);
    fp.cardCount = 0;
  }

  state.stepSeq += 1;
  state.stepEvents = JSON.stringify([{ kind: 'exploded', seat }]);
  state.promptSeat = '';
  state.owed = 1;
  state.revision += 1;

  const alive = aliveMeoSeats(state);
  if (alive.length <= 1) {
    const winner = alive[0] || '';
    state.winner = winner;
    syncMeoPileCounts(state, meta);
    broadcastMeoNoPrivate(room);
    meta.timer = setTimeout(() => {
      if (state.status !== 'playing') return;
      room.finishMatch({ winner, reason: 'Sống sót cuối cùng' });
    }, 1800);
    return;
  }

  state.currentPlayer = nextMeoSeat(state, seat);
  state.phase = 'turn';
  state.secondsLeft = 30;
  syncMeoPileCounts(state, meta);
  broadcastMeoNoPrivate(room);
  room.scheduleBotTurnIfNeeded();
}

export const meoNoEngine = {
  seatPool: () => ['1', '2', '3', '4', '5'],
  applySettings(state, rules) {
    if (typeof rules.expansion === 'boolean') state.expansion = rules.expansion;
  },
  sendPrivate: sendMeoNoPrivate,
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);
    clearTimers(meta);

    const seats = getActiveHumanSeats(state);
    let { nonBomb, nextId } = buildMeoNoDeck(state.expansion);
    const hands = new Map();

    for (const s of seats) {
      const h = [{ id: nextId++, kind: 'defuse' }, ...nonBomb.splice(0, 7)];
      hands.set(s, h);
      const fp = getPlayerBySeat(state, s)?.player;
      if (fp) {
        fp.alive = true;
        fp.passed = false;
        fp.cardCount = h.length;
        fp.left = false;
      }
    }

    const extraDefuses = Math.max(0, 6 - seats.length);
    for (let i = 0; i < extraDefuses; i++) nonBomb.push({ id: nextId++, kind: 'defuse' });
    const bombCount = Math.max(1, seats.length - 1);
    for (let i = 0; i < bombCount; i++) nonBomb.push({ id: nextId++, kind: 'bomb' });

    meta.hands = hands;
    meta.pile = shuffle(nonBomb);
    meta.discard = [];
    meta.nextId = nextId;
    meta.pendingPlay = null;
    meta.activeBomb = null;

    state.game += 1;
    state.tableSeats = seats.join(',');
    state.startingPile = meta.pile.length;
    state.clockwise = true;
    state.owed = 1;
    state.currentPlayer = seats[0] || '1';
    state.phase = 'turn';
    state.promptSeat = '';
    state.attackTarget = '';
    state.windowOwner = '';
    state.windowSeq = 0;
    state.winner = '';
    state.endReason = '';
    state.stepSeq = 1;
    state.stepEvents = JSON.stringify([{ kind: 'deal', seats }]);
    state.revision += 1;
    state.secondsLeft = 30;
    syncMeoPileCounts(state, meta);
    broadcastMeoNoPrivate(room);
    room.scheduleBotTurnIfNeeded();
  },
  handleAction(room, client, action) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing') {
      client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
      return;
    }
    const p = state.players.get(client.sessionId);
    if (!p || !p.alive) return;

    if (action.type === 'NOPE') {
      if (state.phase !== 'window' || !meta.pendingPlay || p.seat === state.windowOwner) {
        client.send('game:rejected', { reason: 'NOTHING_TO_REACT' });
        return;
      }
      const hand = meta.hands.get(p.seat) || [];
      const idx = hand.findIndex((c) => c.kind === 'nope');
      if (idx < 0) return;
      const [nopeCard] = hand.splice(idx, 1);
      meta.hands.set(p.seat, hand);
      meta.discard.push(nopeCard);
      meta.pendingPlay.nopeDepth += 1;
      state.windowOwner = p.seat;
      state.windowSeq += 1;
      syncMeoPileCounts(state, meta);
      state.stepSeq += 1;
      state.stepEvents = JSON.stringify([{ kind: 'nope', seat: p.seat, depth: meta.pendingPlay.nopeDepth }]);
      state.revision += 1;
      broadcastMeoNoPrivate(room);
      clearTimers(meta);
      meta.windowTimer = setTimeout(() => resolveMeoNoWindow(room), 2600);
      return;
    }

    if (action.type === 'REFLECT') {
      if (state.phase !== 'window' || meta.pendingPlay?.kind !== 'attack' || state.attackTarget !== p.seat) {
        client.send('game:rejected', { reason: 'NOTHING_TO_REACT' });
        return;
      }
      const hand = meta.hands.get(p.seat) || [];
      const idx = hand.findIndex((c) => c.kind === 'reflect');
      if (idx < 0) return;
      const [rc] = hand.splice(idx, 1);
      meta.hands.set(p.seat, hand);
      meta.discard.push(rc);
      const nextTarget = nextMeoSeat(state, p.seat);
      meta.pendingPlay.seat = p.seat;
      meta.pendingPlay.attackTarget = nextTarget;
      state.attackTarget = nextTarget;
      state.windowOwner = p.seat;
      state.windowSeq += 1;
      syncMeoPileCounts(state, meta);
      state.stepSeq += 1;
      state.stepEvents = JSON.stringify([{ kind: 'reflect', seat: p.seat, target: nextTarget }]);
      state.revision += 1;
      broadcastMeoNoPrivate(room);
      clearTimers(meta);
      meta.windowTimer = setTimeout(() => resolveMeoNoWindow(room), 2600);
      return;
    }

    if (action.type === 'DEFUSE') {
      if (state.phase !== 'defuse' || state.promptSeat !== p.seat) {
        client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
        return;
      }
      executeMeoDefuse(room, p.seat);
      return;
    }

    if (action.type === 'HIDE_BOMB') {
      if (state.phase !== 'hide' || state.promptSeat !== p.seat) {
        client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
        return;
      }
      executeMeoHideBomb(room, p.seat, action.position);
      return;
    }

    if (action.type === 'GIVE') {
      if (state.phase !== 'give' || state.promptSeat !== p.seat) return;
      const hand = meta.hands.get(p.seat) || [];
      const idx = hand.findIndex((c) => c.id === Number(action.id));
      if (idx < 0) return;
      const [card] = hand.splice(idx, 1);
      meta.hands.set(p.seat, hand);
      const recHand = meta.hands.get(meta.favorTo) || [];
      recHand.push(card);
      meta.hands.set(meta.favorTo, recHand);
      state.phase = 'turn';
      state.promptSeat = '';
      state.secondsLeft = 30;
      syncMeoPileCounts(state, meta);
      state.stepSeq += 1;
      state.stepEvents = JSON.stringify([{ kind: 'transfer', from: p.seat, to: meta.favorTo }]);
      state.revision += 1;
      broadcastMeoNoPrivate(room, { [meta.favorTo]: { received: { card } } });
      room.scheduleBotTurnIfNeeded();
      return;
    }

    if (action.type === 'PICK_DISCARD') {
      if (state.phase !== 'pick' || state.promptSeat !== p.seat) return;
      const dIdx = meta.discard.findIndex((c) => c.id === Number(action.id));
      if (dIdx < 0) return;
      const [card] = meta.discard.splice(dIdx, 1);
      const hand = meta.hands.get(p.seat) || [];
      hand.push(card);
      meta.hands.set(p.seat, hand);
      state.phase = 'turn';
      state.promptSeat = '';
      state.secondsLeft = 30;
      syncMeoPileCounts(state, meta);
      state.stepSeq += 1;
      state.stepEvents = JSON.stringify([{ kind: 'pickDiscard', seat: p.seat, card: card.kind }]);
      state.revision += 1;
      broadcastMeoNoPrivate(room, { [p.seat]: { received: { card } } });
      room.scheduleBotTurnIfNeeded();
      return;
    }

    if (state.phase !== 'turn' || p.seat !== state.currentPlayer) {
      client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
      return;
    }

    if (action.type === 'DRAW') {
      executeMeoDraw(room, p.seat, false);
      return;
    }

    if (action.type === 'PLAY' && Array.isArray(action.ids)) {
      const hand = meta.hands.get(p.seat) || [];
      const ids = action.ids.map(Number);
      const cards = ids.map((id) => hand.find((c) => c.id === id)).filter(Boolean);
      if (cards.length !== ids.length || cards.length === 0) return;

      let kind = cards[0].kind;
      if (cards.length === 1) {
        if (!['attack', 'skip', 'favor', 'shuffle', 'peek', 'reverse', 'bottom', 'steal'].includes(kind)) {
          return;
        }
      } else {
        const nonWild = cards.filter((c) => c.kind !== 'wild').map((c) => c.kind);
        if (!cards.every((c) => c.kind === 'wild' || MEO_CATS.includes(c.kind))) return;
        if (cards.length === 5 && new Set(nonWild).size === nonWild.length) kind = 'five';
        else if (cards.length === 3 && new Set(nonWild).size <= 1) kind = 'triple';
        else if (cards.length === 2 && new Set(nonWild).size <= 1) kind = 'pair';
        else return;
      }

      const nextHand = hand.filter((c) => !ids.includes(c.id));
      meta.hands.set(p.seat, nextHand);
      meta.discard.push(...cards);

      const attackTarget = kind === 'attack' ? nextMeoSeat(state, p.seat) : '';
      meta.pendingPlay = {
        seat: p.seat,
        kind,
        cards,
        target: action.target || nextMeoSeat(state, p.seat),
        named: action.named || null,
        attackTarget,
        nopeDepth: 0,
      };
      state.phase = 'window';
      state.windowOwner = p.seat;
      state.attackTarget = attackTarget;
      state.windowSeq += 1;
      syncMeoPileCounts(state, meta);
      state.stepSeq += 1;
      state.stepEvents = JSON.stringify([{ kind: 'play', seat: p.seat, cards: cards.map((c) => c.kind) }]);
      state.revision += 1;
      broadcastMeoNoPrivate(room);

      const anyHumanCanReact = aliveMeoSeats(state).some((s) => {
        if (s === p.seat || isBotSeat(state, s)) return false;
        const sh = meta.hands.get(s) || [];
        return sh.some((c) => c.kind === 'nope' || (kind === 'attack' && s === attackTarget && c.kind === 'reflect'));
      });
      const waitMs = anyHumanCanReact ? 2800 : 450;
      clearTimers(meta);
      meta.windowTimer = setTimeout(() => resolveMeoNoWindow(room), waitMs);
    }
  },
  onTick(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing') return;
    if (state.secondsLeft > 0) {
      state.secondsLeft -= 1;
      if (state.secondsLeft === 0) {
        if (state.phase === 'turn') {
          executeMeoDraw(room, state.currentPlayer, false);
        } else if (state.phase === 'defuse') {
          if (!executeMeoDefuse(room, state.promptSeat)) explodeMeoSeat(room, state.promptSeat);
        } else if (state.phase === 'hide') {
          executeMeoHideBomb(room, state.promptSeat, Math.floor(Math.random() * (meta.pile.length + 1)));
        } else if (state.phase === 'give') {
          const h = meta.hands.get(state.promptSeat) || [];
          if (h[0]) {
            const sid = getPlayerBySeat(state, state.promptSeat)?.sid;
            if (sid) this.handleAction(room, { sessionId: sid, send() {} }, { type: 'GIVE', id: h[0].id });
          }
        } else if (state.phase === 'pick') {
          if (meta.discard[0]) {
            const sid = getPlayerBySeat(state, state.promptSeat)?.sid;
            if (sid) this.handleAction(room, { sessionId: sid, send() {} }, { type: 'PICK_DISCARD', id: meta.discard[0].id });
          }
        }
      }
    }
  },
  stepBots(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing') return false;

    if (state.phase === 'hide' && isBotSeat(state, state.promptSeat)) {
      executeMeoHideBomb(room, state.promptSeat, Math.floor(Math.random() * (meta.pile.length + 1)));
      return false;
    }
    if (state.phase === 'give' && isBotSeat(state, state.promptSeat)) {
      const h = meta.hands.get(state.promptSeat) || [];
      const pick = h.find((c) => MEO_CATS.includes(c.kind)) || h[0];
      const sid = getPlayerBySeat(state, state.promptSeat)?.sid;
      if (pick && sid) this.handleAction(room, { sessionId: sid, send() {} }, { type: 'GIVE', id: pick.id });
      return false;
    }
    if (state.phase === 'pick' && isBotSeat(state, state.promptSeat)) {
      const d = meta.discard.find((c) => c.kind === 'defuse') || meta.discard[meta.discard.length - 1];
      const sid = getPlayerBySeat(state, state.promptSeat)?.sid;
      if (d && sid) this.handleAction(room, { sessionId: sid, send() {} }, { type: 'PICK_DISCARD', id: d.id });
      return false;
    }
    if (state.phase === 'turn' && isBotSeat(state, state.currentPlayer)) {
      const seat = state.currentPlayer;
      const sid = getPlayerBySeat(state, seat)?.sid;
      const hand = meta.hands.get(seat) || [];
      if (!sid) return false;
      const bombRisk = meta.pile.length > 0 ? meta.pile.filter((c) => c.kind === 'bomb').length / meta.pile.length : 0;
      const actionCard = hand.find((c) => ['skip', 'attack', 'reverse', 'bottom', 'shuffle'].includes(c.kind));
      if (bombRisk > 0.25 && actionCard) {
        this.handleAction(room, { sessionId: sid, send() {} }, { type: 'PLAY', ids: [actionCard.id] });
      } else {
        this.handleAction(room, { sessionId: sid, send() {} }, { type: 'DRAW' });
      }
    }
    return false;
  },
  onPlayerLeaveDuringMatch(room, _sid, player) {
    player.alive = false;
    const alive = aliveMeoSeats(room.state);
    if (alive.length <= 1) {
      room.finishMatch({ winner: alive[0] || '', reason: 'Đối thủ rời bàn' });
    }
  },
};

// ============================================================================
// 3. DAO CHINH (Coup)
// ============================================================================
const DC_ROLES = ['duke', 'assassin', 'captain', 'ambassador', 'contessa'];
const DC_BOT_NAMES = ['Bot Tể Tướng', 'Bot Thích Khách', 'Bot Tướng Quân', 'Bot Sứ Thần', 'Bot Hoàng Hậu'];
const DC_MOVE_ROLE = { income: null, foreignAid: null, coup: null, tax: 'duke', assassinate: 'assassin', steal: 'captain', exchange: 'ambassador' };
const DC_MOVE_COST = { income: 0, foreignAid: 0, coup: 7, tax: 0, assassinate: 3, steal: 0, exchange: 0 };
const DC_BLOCKS = { income: [], foreignAid: ['duke'], coup: [], tax: [], assassinate: ['contessa'], steal: ['captain', 'ambassador'], exchange: [] };

function dcAllSeats(state) {
  const res = [];
  for (const [, p] of state.players.entries()) {
    if (p.seat && !p.left) res.push({ seat: p.seat, player: p, bot: false });
  }
  for (const [, bp] of state.botPlayers.entries()) {
    if (bp.seat) res.push({ seat: bp.seat, player: bp, bot: true });
  }
  return res.sort((a, b) => Number(a.seat) - Number(b.seat));
}

function dcAliveSeats(state) {
  return dcAllSeats(state).filter((s) => s.player.alive).map((s) => s.seat);
}

function dcPlayer(state, seat) {
  return dcAllSeats(state).find((s) => s.seat === seat)?.player || null;
}

function dcIsBotSeat(state, seat) {
  const item = dcAllSeats(state).find((s) => s.seat === seat);
  return Boolean(item?.bot);
}

function syncDaoChinhBotPlayers(state) {
  const humanSeats = getActiveHumanSeats(state);
  const pool = ['1', '2', '3', '4', '5', '6'].filter((s) => !humanSeats.includes(s));
  state.botPlayers.clear();
  for (let i = 0; i < state.bots.length && i < pool.length; i++) {
    const dp = new DaoChinhPlayerState();
    dp.seat = pool[i];
    dp.name = state.bots[i];
    dp.coins = 2;
    dp.influence = 2;
    dp.alive = true;
    dp.connected = true;
    state.botPlayers.set(`bot:${pool[i]}`, dp);
  }
}

function pushDcEvent(state, fields) {
  state.eventSeq += 1;
  const ev = new DaoChinhEventState();
  ev.seq = state.eventSeq;
  ev.kind = fields.kind || '';
  ev.seat = fields.seat || '';
  ev.target = fields.target || '';
  ev.move = fields.move || '';
  ev.role = fields.role || '';
  ev.amount = fields.amount || 0;
  ev.truthful = Boolean(fields.truthful);
  state.events.push(ev);
  if (state.events.length > 40) state.events.shift();
}

function sendDaoChinhPrivate(room, client) {
  const state = room.state;
  const meta = getMeta(room);
  const p = state.players.get(client.sessionId);
  if (!p || !meta.hands) return;
  client.send('dao-chinh:hand', {
    game: state.game,
    revision: state.revision,
    cards: meta.hands.get(p.seat) || [],
    exchange: meta.exchangeSeat === p.seat ? meta.exchangeCards || [] : [],
  });
}

function broadcastDaoChinhPrivate(room) {
  for (const c of room.clients) sendDaoChinhPrivate(room, c);
}

function dcAdvanceTurn(room) {
  const state = room.state;
  const meta = getMeta(room);
  const alive = dcAliveSeats(state);
  if (alive.length <= 1) {
    const winner = alive[0] || '';
    if (winner) pushDcEvent(state, { kind: 'win', seat: winner });
    state.winner = winner;
    state.phase = 'turn';
    state.revision += 1;
    broadcastDaoChinhPrivate(room);
    room.finishMatch({ winner, reason: 'Trụ lại cuối cùng trên triều đình' });
    return;
  }
  const idx = alive.indexOf(state.currentPlayer);
  state.currentPlayer = alive[(idx + 1) % alive.length];
  state.phase = 'turn';
  state.move = '';
  state.target = '';
  state.claim = '';
  state.blocker = '';
  state.blockRole = '';
  state.waiting.clear();
  state.passed.clear();
  state.loser = '';
  state.secondsLeft = state.turnSeconds;
  state.secondsTotal = state.turnSeconds;
  state.revision += 1;
  broadcastDaoChinhPrivate(room);
  room.scheduleBotTurnIfNeeded();
}

function dcForceLoseInfluence(room, loserSeat, afterCb) {
  const state = room.state;
  const meta = getMeta(room);
  const cards = meta.hands.get(loserSeat) || [];
  const aliveCards = cards.filter((c) => !c.dead);
  if (aliveCards.length === 0) {
    afterCb();
    return;
  }
  if (aliveCards.length === 1 || dcIsBotSeat(state, loserSeat)) {
    const idx = cards.findIndex((c) => !c.dead);
    dcApplyLossAtIndex(room, loserSeat, idx, afterCb);
    return;
  }
  meta.afterLoss = afterCb;
  state.phase = 'lose';
  state.loser = loserSeat;
  state.waiting.clear();
  state.secondsLeft = state.reactSeconds;
  state.secondsTotal = state.reactSeconds;
  state.revision += 1;
  broadcastDaoChinhPrivate(room);
}

function dcApplyLossAtIndex(room, seat, idx, explicitAfter = null) {
  const state = room.state;
  const meta = getMeta(room);
  const cards = meta.hands.get(seat) || [];
  const p = dcPlayer(state, seat);
  const card = cards[idx];
  if (!card || card.dead || !p) return false;

  card.dead = true;
  p.lost.push(card.role);
  p.influence = cards.filter((c) => !c.dead).length;
  pushDcEvent(state, { kind: 'lose', seat, role: card.role });

  if (p.influence <= 0) {
    p.alive = false;
    pushDcEvent(state, { kind: 'eliminated', seat });
  }

  const cb = explicitAfter || meta.afterLoss;
  meta.afterLoss = null;
  if (dcAliveSeats(state).length <= 1) {
    dcAdvanceTurn(room);
    return true;
  }
  if (cb) cb();
  else dcAdvanceTurn(room);
  return true;
}

function dcExecuteActionEffect(room) {
  const state = room.state;
  const meta = getMeta(room);
  const actor = dcPlayer(state, state.currentPlayer);
  const target = state.target ? dcPlayer(state, state.target) : null;
  if (!actor) return;

  if (state.move === 'income') {
    actor.coins += 1;
    pushDcEvent(state, { kind: 'coins', seat: actor.seat, amount: 1 });
    dcAdvanceTurn(room);
  } else if (state.move === 'foreignAid') {
    actor.coins += 2;
    pushDcEvent(state, { kind: 'coins', seat: actor.seat, amount: 2 });
    dcAdvanceTurn(room);
  } else if (state.move === 'tax') {
    actor.coins += 3;
    pushDcEvent(state, { kind: 'coins', seat: actor.seat, amount: 3 });
    dcAdvanceTurn(room);
  } else if (state.move === 'steal') {
    if (target && target.alive) {
      const taken = Math.min(2, target.coins);
      target.coins -= taken;
      actor.coins += taken;
      pushDcEvent(state, { kind: 'coins', seat: actor.seat, target: target.seat, amount: taken });
    }
    dcAdvanceTurn(room);
  } else if (state.move === 'coup' || state.move === 'assassinate') {
    if (target && target.alive) {
      pushDcEvent(state, { kind: 'strike', seat: actor.seat, target: target.seat, move: state.move });
      dcForceLoseInfluence(room, target.seat, () => dcAdvanceTurn(room));
    } else {
      dcAdvanceTurn(room);
    }
  } else if (state.move === 'exchange') {
    const draw = [meta.deck.pop(), meta.deck.pop()].filter(Boolean);
    meta.deckCount = meta.deck.length;
    state.deckCount = meta.deck.length;
    const myAlive = (meta.hands.get(actor.seat) || []).filter((c) => !c.dead).map((c) => c.role);
    const pool = [...myAlive, ...draw];
    meta.exchangeSeat = actor.seat;
    meta.exchangeCards = pool;
    pushDcEvent(state, { kind: 'exchange', seat: actor.seat });

    if (dcIsBotSeat(state, actor.seat)) {
      dcFinishExchange(room, actor.seat, Array.from({ length: myAlive.length }, (_, i) => i));
    } else {
      state.phase = 'exchange';
      state.secondsLeft = state.turnSeconds;
      state.secondsTotal = state.turnSeconds;
      state.revision += 1;
      broadcastDaoChinhPrivate(room);
    }
  }
}

function dcFinishExchange(room, seat, indices) {
  const state = room.state;
  const meta = getMeta(room);
  const hand = meta.hands.get(seat) || [];
  const dead = hand.filter((c) => c.dead);
  const aliveLen = hand.filter((c) => !c.dead).length;
  const pool = meta.exchangeCards || [];
  if (indices.length !== aliveLen || new Set(indices).size !== aliveLen || indices.some((i) => i < 0 || i >= pool.length)) {
    return false;
  }
  const keptRoles = indices.map((i) => pool[i]);
  const returned = pool.filter((_, idx) => !indices.includes(idx));
  meta.deck.push(...returned);
  meta.deck = shuffle(meta.deck);
  state.deckCount = meta.deck.length;

  meta.hands.set(seat, [...keptRoles.map((role) => ({ role, dead: false })), ...dead]);
  meta.exchangeSeat = '';
  meta.exchangeCards = [];
  dcAdvanceTurn(room);
  return true;
}

function dcProceedAfterReact(room) {
  const state = room.state;
  const blockRoles = DC_BLOCKS[state.move] || [];
  if (state.phase === 'react') {
    if (blockRoles.length > 0 && state.move === 'foreignAid') {
      const aliveRivals = dcAliveSeats(state).filter((s) => s !== state.currentPlayer);
      state.phase = 'block';
      state.waiting.clear();
      state.passed.clear();
      for (const r of aliveRivals) state.waiting.push(r);
      state.secondsLeft = state.reactSeconds;
      state.secondsTotal = state.reactSeconds;
      state.revision += 1;
      room.scheduleBotTurnIfNeeded();
      return;
    }
    if (blockRoles.length > 0 && state.target && dcPlayer(state, state.target)?.alive) {
      state.phase = 'block';
      state.waiting.clear();
      state.passed.clear();
      state.waiting.push(state.target);
      state.secondsLeft = state.reactSeconds;
      state.secondsTotal = state.reactSeconds;
      state.revision += 1;
      room.scheduleBotTurnIfNeeded();
      return;
    }
    dcExecuteActionEffect(room);
    return;
  }
  if (state.phase === 'block') {
    dcExecuteActionEffect(room);
    return;
  }
  if (state.phase === 'blockReact') {
    pushDcEvent(state, { kind: 'blocked', seat: state.blocker, target: state.currentPlayer, role: state.blockRole });
    dcAdvanceTurn(room);
  }
}

export const daoChinhEngine = {
  hasNativeBots: true,
  seatPool: () => ['1', '2', '3', '4', '5', '6'],
  applySettings(state, rules) {
    if ([30, 45, 60].includes(Number(rules.turnSeconds))) state.turnSeconds = Number(rules.turnSeconds);
    if ([10, 15, 20].includes(Number(rules.reactSeconds))) state.reactSeconds = Number(rules.reactSeconds);
  },
  onPlayerJoin(room) {
    if (room.state.status === 'waiting') syncDaoChinhBotPlayers(room.state);
  },
  sendPrivate: sendDaoChinhPrivate,
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);
    clearTimers(meta);

    if (state.players.size + state.bots.length < 2) {
      state.bots.push(DC_BOT_NAMES[0]);
    }
    syncDaoChinhBotPlayers(state);

    const deck = shuffle(DC_ROLES.flatMap((r) => [r, r, r]));
    const hands = new Map();
    for (const { seat, player } of dcAllSeats(state)) {
      const c1 = deck.pop();
      const c2 = deck.pop();
      hands.set(seat, [{ role: c1, dead: false }, { role: c2, dead: false }]);
      player.coins = 2;
      player.influence = 2;
      player.lost.clear();
      player.alive = true;
      player.left = false;
    }

    meta.deck = deck;
    meta.hands = hands;
    meta.exchangeSeat = '';
    meta.exchangeCards = [];
    meta.afterLoss = null;

    state.game += 1;
    state.deckCount = deck.length;
    state.events.clear();
    state.eventSeq = 0;
    state.winner = '';
    state.endReason = '';
    state.currentPlayer = dcAliveSeats(state)[0] || '1';
    state.phase = 'turn';
    state.waiting.clear();
    state.passed.clear();
    state.move = '';
    state.target = '';
    state.claim = '';
    state.blocker = '';
    state.blockRole = '';
    state.loser = '';
    state.secondsLeft = state.turnSeconds;
    state.secondsTotal = state.turnSeconds;
    state.revision += 1;

    broadcastDaoChinhPrivate(room);
    room.scheduleBotTurnIfNeeded();
  },
  handleAction(room, client, action) {
    const state = room.state;
    const meta = getMeta(room);
    if (action.type === 'ADD_BOT') {
      if (state.players.size + state.bots.length >= 6) {
        client.send('game:rejected', { reason: 'TABLE_FULL' });
        return;
      }
      const nextName = DC_BOT_NAMES.find((n) => !state.bots.includes(n)) || `Bot ${state.bots.length + 1}`;
      state.bots.push(nextName);
      syncDaoChinhBotPlayers(state);
      return;
    }
    if (action.type === 'REMOVE_BOT') {
      const idx = typeof action.index === 'number' ? action.index : state.bots.length - 1;
      if (idx < 0 || idx >= state.bots.length) {
        client.send('game:rejected', { reason: 'NO_BOT' });
        return;
      }
      state.bots.splice(idx, 1);
      syncDaoChinhBotPlayers(state);
      return;
    }
    if (state.status !== 'playing') {
      client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
      return;
    }

    const p = state.players.get(client.sessionId);
    if (!p) return;
    const seat = p.seat;

    if (action.type === 'DECLARE') {
      if (state.phase !== 'turn' || seat !== state.currentPlayer) {
        client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
        return;
      }
      const move = action.move;
      const cost = DC_MOVE_COST[move] ?? 0;
      if (p.coins >= 10 && move !== 'coup') {
        client.send('game:rejected', { reason: 'MUST_COUP' });
        return;
      }
      if (p.coins < cost) {
        client.send('game:rejected', { reason: 'NOT_ENOUGH_COINS' });
        return;
      }
      if (['coup', 'assassinate', 'steal'].includes(move)) {
        if (!action.target || action.target === seat || !dcPlayer(state, action.target)?.alive) {
          client.send('game:rejected', { reason: 'INVALID_TARGET' });
          return;
        }
      }
      if (cost > 0) p.coins -= cost;

      state.move = move;
      state.target = action.target || '';
      state.claim = DC_MOVE_ROLE[move] || '';
      state.blocker = '';
      state.blockRole = '';
      pushDcEvent(state, { kind: 'declare', seat, target: state.target, move, role: state.claim });

      const rivals = dcAliveSeats(state).filter((s) => s !== seat);
      if (state.claim) {
        state.phase = 'react';
        state.waiting.clear();
        state.passed.clear();
        for (const r of rivals) state.waiting.push(r);
        state.secondsLeft = state.reactSeconds;
        state.secondsTotal = state.reactSeconds;
        state.revision += 1;
        room.scheduleBotTurnIfNeeded();
      } else if (move === 'foreignAid') {
        state.phase = 'block';
        state.waiting.clear();
        state.passed.clear();
        for (const r of rivals) state.waiting.push(r);
        state.secondsLeft = state.reactSeconds;
        state.secondsTotal = state.reactSeconds;
        state.revision += 1;
        room.scheduleBotTurnIfNeeded();
      } else {
        dcExecuteActionEffect(room);
      }
      return;
    }

    if (action.type === 'PASS') {
      if (!state.waiting.includes(seat)) {
        client.send('game:rejected', { reason: 'CANNOT_REACT' });
        return;
      }
      const nextWait = [...state.waiting].filter((s) => s !== seat);
      state.waiting.clear();
      for (const w of nextWait) state.waiting.push(w);
      state.passed.push(seat);
      pushDcEvent(state, { kind: 'pass', seat });
      state.revision += 1;
      if (state.waiting.length === 0) dcProceedAfterReact(room);
      return;
    }

    if (action.type === 'BLOCK') {
      const allowed = DC_BLOCKS[state.move] || [];
      if (
        (state.phase !== 'react' && state.phase !== 'block') ||
        !state.waiting.includes(seat) ||
        !allowed.includes(action.role)
      ) {
        client.send('game:rejected', { reason: 'CANNOT_BLOCK' });
        return;
      }
      state.blocker = seat;
      state.blockRole = action.role;
      pushDcEvent(state, { kind: 'block', seat, target: state.currentPlayer, role: action.role });
      state.phase = 'blockReact';
      state.waiting.clear();
      state.passed.clear();
      const challengers = dcAliveSeats(state).filter((s) => s !== seat);
      for (const c of challengers) state.waiting.push(c);
      state.secondsLeft = state.reactSeconds;
      state.secondsTotal = state.reactSeconds;
      state.revision += 1;
      room.scheduleBotTurnIfNeeded();
      return;
    }

    if (action.type === 'CHALLENGE') {
      if ((state.phase !== 'react' && state.phase !== 'blockReact') || !state.waiting.includes(seat)) {
        client.send('game:rejected', { reason: 'NOTHING_TO_CHALLENGE' });
        return;
      }
      const accusedSeat = state.phase === 'react' ? state.currentPlayer : state.blocker;
      const role = state.phase === 'react' ? state.claim : state.blockRole;
      const accusedHand = meta.hands.get(accusedSeat) || [];
      const matchingCard = accusedHand.find((c) => !c.dead && c.role === role);
      const truthful = Boolean(matchingCard);

      pushDcEvent(state, { kind: 'challenge', seat, target: accusedSeat, role, truthful });
      state.waiting.clear();

      if (truthful) {
        // Swap accused's proven card back to deck and draw replacement
        const idx = accusedHand.indexOf(matchingCard);
        meta.deck.push(matchingCard.role);
        meta.deck = shuffle(meta.deck);
        accusedHand[idx] = { role: meta.deck.pop(), dead: false };
        state.deckCount = meta.deck.length;
        pushDcEvent(state, { kind: 'swap', seat: accusedSeat });

        const wasBlock = state.phase === 'blockReact';
        dcForceLoseInfluence(room, seat, () => {
          if (wasBlock) dcAdvanceTurn(room);
          else dcExecuteActionEffect(room);
        });
      } else {
        const wasBlock = state.phase === 'blockReact';
        dcForceLoseInfluence(room, accusedSeat, () => {
          if (wasBlock) dcExecuteActionEffect(room);
          else dcAdvanceTurn(room);
        });
      }
      return;
    }

    if (action.type === 'LOSE') {
      if (state.phase !== 'lose' || seat !== state.loser) {
        client.send('game:rejected', { reason: 'NOT_LOSING' });
        return;
      }
      const cards = meta.hands.get(seat) || [];
      const aliveCards = cards.filter((c) => !c.dead);
      const targetCard = aliveCards[Number(action.index)];
      if (!targetCard) {
        client.send('game:rejected', { reason: 'INVALID_CARD' });
        return;
      }
      dcApplyLossAtIndex(room, seat, cards.indexOf(targetCard));
      return;
    }

    if (action.type === 'KEEP') {
      if (state.phase !== 'exchange' || seat !== meta.exchangeSeat) return;
      if (!dcFinishExchange(room, seat, (action.indices || []).map(Number))) {
        client.send('game:rejected', { reason: 'INVALID_KEEP' });
      }
    }
  },
  onTick(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing') return;
    if (state.secondsLeft > 0) {
      state.secondsLeft -= 1;
      if (state.secondsLeft === 0) {
        if (state.phase === 'turn') {
          const seat = state.currentPlayer;
          const p = dcPlayer(state, seat);
          const rivals = dcAliveSeats(state).filter((s) => s !== seat);
          if (p && p.coins >= 10 && rivals[0]) {
            this.handleAction(room, { sessionId: getPlayerBySeat(state, seat)?.sid, send() {} }, { type: 'DECLARE', move: 'coup', target: rivals[0] });
          } else {
            this.handleAction(room, { sessionId: getPlayerBySeat(state, seat)?.sid, send() {} }, { type: 'DECLARE', move: 'income' });
          }
        } else if (state.phase === 'react' || state.phase === 'block' || state.phase === 'blockReact') {
          state.waiting.clear();
          dcProceedAfterReact(room);
        } else if (state.phase === 'lose') {
          const idx = (meta.hands.get(state.loser) || []).findIndex((c) => !c.dead);
          if (idx >= 0) dcApplyLossAtIndex(room, state.loser, idx);
        } else if (state.phase === 'exchange') {
          const aliveLen = (meta.hands.get(meta.exchangeSeat) || []).filter((c) => !c.dead).length;
          dcFinishExchange(room, meta.exchangeSeat, Array.from({ length: aliveLen }, (_, i) => i));
        }
      }
    }
  },
  stepBots(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing') return false;

    const fakeBotClient = (seat) => ({
      sessionId: `bot:${seat}`,
      send() {},
    });

    const invokeDc = (seat, action) => {
      // Map bot seat uniformly by temporarily ensuring seat lookup handles bot:seat
      const p = dcPlayer(state, seat);
      if (!p) return;
      // Execute directly via shared helper on players+botPlayers
      if (action.type === 'DECLARE') {
        const cost = DC_MOVE_COST[action.move] ?? 0;
        if (cost > 0) p.coins -= cost;
        state.move = action.move;
        state.target = action.target || '';
        state.claim = DC_MOVE_ROLE[action.move] || '';
        state.blocker = '';
        state.blockRole = '';
        pushDcEvent(state, { kind: 'declare', seat, target: state.target, move: action.move, role: state.claim });
        const rivals = dcAliveSeats(state).filter((s) => s !== seat);
        if (state.claim || action.move === 'foreignAid') {
          state.phase = state.claim ? 'react' : 'block';
          state.waiting.clear();
          state.passed.clear();
          for (const r of rivals) state.waiting.push(r);
          state.secondsLeft = state.reactSeconds;
          state.secondsTotal = state.reactSeconds;
          state.revision += 1;
          room.scheduleBotTurnIfNeeded();
        } else {
          dcExecuteActionEffect(room);
        }
      }
    };

    if (state.phase === 'turn' && dcIsBotSeat(state, state.currentPlayer)) {
      const seat = state.currentPlayer;
      const p = dcPlayer(state, seat);
      const rivals = dcAliveSeats(state).filter((s) => s !== seat);
      const handRoles = (meta.hands.get(seat) || []).filter((c) => !c.dead).map((c) => c.role);
      const richTarget = [...rivals].sort((a, b) => (dcPlayer(state, b)?.coins || 0) - (dcPlayer(state, a)?.coins || 0))[0];

      if (p.coins >= 7 && richTarget) {
        invokeDc(seat, { type: 'DECLARE', move: 'coup', target: richTarget });
      } else if ((handRoles.includes('assassin') || Math.random() < 0.25) && p.coins >= 3 && richTarget) {
        invokeDc(seat, { type: 'DECLARE', move: 'assassinate', target: richTarget });
      } else if ((handRoles.includes('duke') || Math.random() < 0.35)) {
        invokeDc(seat, { type: 'DECLARE', move: 'tax' });
      } else if (handRoles.includes('captain') && richTarget && (dcPlayer(state, richTarget)?.coins || 0) > 0) {
        invokeDc(seat, { type: 'DECLARE', move: 'steal', target: richTarget });
      } else {
        invokeDc(seat, { type: 'DECLARE', move: 'income' });
      }
      return false;
    }

    if (state.phase === 'react' || state.phase === 'block' || state.phase === 'blockReact') {
      const botWait = [...state.waiting].find((s) => dcIsBotSeat(state, s));
      if (!botWait) return false;
      const handRoles = (meta.hands.get(botWait) || []).filter((c) => !c.dead).map((c) => c.role);
      const blockAllowed = DC_BLOCKS[state.move] || [];
      const matchingBlock = blockAllowed.find((r) => handRoles.includes(r));

      if (state.phase === 'block' && matchingBlock) {
        state.blocker = botWait;
        state.blockRole = matchingBlock;
        pushDcEvent(state, { kind: 'block', seat: botWait, target: state.currentPlayer, role: matchingBlock });
        state.phase = 'blockReact';
        state.waiting.clear();
        state.passed.clear();
        for (const c of dcAliveSeats(state).filter((s) => s !== botWait)) state.waiting.push(c);
        state.secondsLeft = state.reactSeconds;
        state.secondsTotal = state.reactSeconds;
        state.revision += 1;
        room.scheduleBotTurnIfNeeded();
        return false;
      }

      // Pass reaction
      const nextWait = [...state.waiting].filter((s) => s !== botWait);
      state.waiting.clear();
      for (const w of nextWait) state.waiting.push(w);
      state.passed.push(botWait);
      pushDcEvent(state, { kind: 'pass', seat: botWait });
      state.revision += 1;
      if (state.waiting.length === 0) dcProceedAfterReact(room);
      else return true;
      return false;
    }

    return false;
  },
  onPlayerLeaveDuringMatch(room, _sid, player) {
    player.alive = false;
    const alive = dcAliveSeats(room.state);
    if (alive.length <= 1) {
      room.finishMatch({ winner: alive[0] || '', reason: 'Đối thủ rời bàn' });
    } else if (room.state.currentPlayer === player.seat) {
      dcAdvanceTurn(room);
    }
  },
};

// ============================================================================
// 4. SCOUNDREL (Dungeon Solitaire / Simultaneous Race)
// ============================================================================
const SC_RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const SC_VALS = { J: 11, Q: 12, K: 13, A: 14 };
const scCardVal = (c) => SC_VALS[c.slice(1)] ?? Number(c.slice(1));
const scCardKind = (c) => (c[0] === 'D' ? 'weapon' : c[0] === 'H' ? 'potion' : 'monster');

function createScoundrelDeck(seed) {
  const all = [
    ...SC_RANKS.map((r) => `C${r}`),
    ...SC_RANKS.map((r) => `S${r}`),
    ...SC_RANKS.slice(0, 9).map((r) => `D${r}`),
    ...SC_RANKS.slice(0, 9).map((r) => `H${r}`),
  ];
  return shuffle(all, mulberry32(seed));
}

function emptyStats() {
  return {
    slainArmed: 0,
    slainBare: 0,
    longestStreak: 0,
    weapons: 0,
    damageTaken: 0,
    damageBlocked: 0,
    healed: 0,
    potionsWasted: 0,
    rooms: 0,
    avoided: 0,
  };
}

function buildRunView(run, state, watching = null) {
  return {
    game: state.game,
    status: run.status,
    room: run.room,
    weapon: run.weapon,
    slain: run.slain,
    hp: run.hp,
    deckCount: run.deck.length,
    potionUsed: run.potionUsed,
    touched: run.touched,
    avoidedLast: run.avoidedLast,
    score: run.score,
    eventSeq: run.eventSeq,
    events: run.events,
    stats: run.stats,
    trail: run.trail,
    ...(watching ? { watching } : {}),
  };
}

function sendScoundrelPrivate(room, client) {
  const state = room.state;
  const meta = getMeta(room);
  const p = state.players.get(client.sessionId);
  if (!meta.runs) return;
  const run = p ? meta.runs.get(p.seat) : null;
  if (run) {
    client.send('scoundrel:run', buildRunView(run, state));
    if (run.watching && meta.runs.get(run.watching)) {
      client.send('scoundrel:run', buildRunView(meta.runs.get(run.watching), state, run.watching));
    }
  } else {
    // Spectator watches seat 1
    const first = meta.runs.values().next().value;
    if (first) client.send('scoundrel:run', buildRunView(first, state, first.seat));
  }
}

function syncScoundrelPlayerSchema(p, run, kind = '', amount = 0) {
  p.hp = run.hp;
  p.weapon = run.weapon ? scCardVal(run.weapon) : 0;
  p.cardsLeft = run.deck.length + run.room.filter(Boolean).length;
  p.run = run.status;
  p.score = run.score;
  p.eventSeq = run.eventSeq;
  p.lastEvent = kind;
  p.lastAmount = amount;
}

function finishScoundrelRun(room, p, run, cleared, lastPotion = 0) {
  const state = room.state;
  const meta = getMeta(room);
  if (cleared) {
    run.status = 'cleared';
    run.score = run.hp + (run.hp === 20 ? lastPotion : 0);
    run.events = [{ kind: 'clear' }];
    run.eventSeq += 1;
    syncScoundrelPlayerSchema(p, run, 'clear', run.score);
  } else {
    run.status = 'dead';
    const remMonsters = [...run.deck, ...run.room.filter(Boolean)]
      .filter((c) => scCardKind(c) === 'monster')
      .reduce((acc, c) => acc + scCardVal(c), 0);
    run.score = -remMonsters;
    run.events = [{ kind: 'death' }];
    run.eventSeq += 1;
    syncScoundrelPlayerSchema(p, run, 'death', run.score);
  }

  p.scored = true;
  if (run.score > p.best) p.best = run.score;

  if (state.daily && p.username) {
    saveDailyScore(state.daily, p.username, p.name, run.score, cleared, meta.seed);
  }

  const allRuns = [...meta.runs.values()];
  if (allRuns.every((r) => r.status !== 'exploring')) {
    const sorted = [...allRuns].sort((a, b) => b.score - a.score);
    const winner = sorted.length === 1 ? (sorted[0].status === 'cleared' ? sorted[0].seat : '') : sorted[0].seat;
    state.winner = winner;
    room.finishMatch({ winner, reason: cleared ? 'Thoát khỏi hầm ngục!' : 'Hoàn thành lượt thám hiểm' });
  }
}

export const scoundrelEngine = {
  seatPool: () => ['1', '2', '3', '4'],
  applySettings(state, rules, room) {
    if (rules.seed !== undefined && Number.isInteger(Number(rules.seed))) {
      state.seed = Number(rules.seed) >>> 0;
    }
    if (typeof rules.daily === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(rules.daily)) {
      state.daily = rules.daily;
      // Deterministic daily seed from date string
      const h = crypto.createHash('sha256').update(`scoundrel-daily:${rules.daily}`).digest();
      state.seed = h.readUInt32BE(0);
    }
  },
  sendPrivate: sendScoundrelPrivate,
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);
    clearTimers(meta);

    const seed = state.seed >= 0 ? state.seed : crypto.randomInt(0, 0xffffffff);
    meta.seed = seed;
    if (state.seed < 0) state.seed = seed;
    meta.runs = new Map();

    state.game += 1;
    state.winner = '';
    state.endReason = '';

    for (const [, p] of state.players.entries()) {
      p.left = false;
      p.scored = false;
      const deck = createScoundrelDeck(seed);
      const initial = [deck.pop(), deck.pop(), deck.pop(), deck.pop()];
      const run = {
        seat: p.seat,
        status: 'exploring',
        deck,
        room: initial,
        weapon: null,
        slain: [],
        hp: 20,
        potionUsed: false,
        touched: false,
        avoidedLast: false,
        score: 0,
        eventSeq: 1,
        events: [{ kind: 'deal', slots: [0, 1, 2, 3], cards: [...initial] }],
        stats: emptyStats(),
        trail: [20],
        watching: null,
      };
      run.stats.rooms = 1;
      meta.runs.set(p.seat, run);
      syncScoundrelPlayerSchema(p, run);
    }

    state.revision += 1;
    for (const c of room.clients) sendScoundrelPrivate(room, c);
  },
  handleAction(room, client, action) {
    const state = room.state;
    const meta = getMeta(room);
    if (action.type === 'SET_SEED') {
      if (state.daily) {
        client.send('game:rejected', { reason: 'DAILY_RUN' });
        return;
      }
      if (Number.isInteger(Number(action.seed))) {
        state.seed = Number(action.seed) >>> 0;
      }
      return;
    }

    if (state.status !== 'playing') {
      client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
      return;
    }
    const p = state.players.get(client.sessionId);
    if (!p) return;
    const run = meta.runs?.get(p.seat);
    if (!run) return;

    if (action.type === 'WATCH') {
      if (run.status === 'exploring') {
        client.send('game:rejected', { reason: 'RUN_NOT_OVER' });
        return;
      }
      run.watching = action.seat && action.seat !== p.seat ? action.seat : null;
      sendScoundrelPrivate(room, client);
      return;
    }

    if (run.status !== 'exploring') {
      client.send('game:rejected', { reason: 'RUN_OVER' });
      return;
    }

    if (action.type === 'AVOID') {
      if (run.touched) { client.send('game:rejected', { reason: 'ROOM_TOUCHED' }); return; }
      if (run.avoidedLast) { client.send('game:rejected', { reason: 'AVOIDED_LAST' }); return; }
      if (run.room.filter(Boolean).length < 4 || run.deck.length === 0) {
        client.send('game:rejected', { reason: 'NO_ROOM_TO_AVOID' });
        return;
      }
      run.deck.unshift(...run.room);
      const nextCards = [run.deck.pop(), run.deck.pop(), run.deck.pop(), run.deck.pop()];
      run.room = nextCards;
      run.avoidedLast = true;
      run.potionUsed = false;
      run.touched = false;
      run.stats.avoided += 1;
      run.events = [{ kind: 'avoid' }, { kind: 'deal', slots: [0, 1, 2, 3], cards: [...nextCards] }];
      run.eventSeq += 2;
      syncScoundrelPlayerSchema(p, run);
      state.revision += 1;
      sendScoundrelPrivate(room, client);
      return;
    }

    if (action.type === 'PLAY') {
      const slot = Number(action.slot);
      const card = run.room[slot];
      if (!Number.isInteger(slot) || slot < 0 || slot > 3 || !card) {
        client.send('game:rejected', { reason: 'EMPTY_SLOT' });
        return;
      }

      run.room[slot] = null;
      run.touched = true;
      const kind = scCardKind(card);
      const val = scCardVal(card);
      const evs = [];
      let evtName = kind;
      let evtAmt = 0;

      if (kind === 'weapon') {
        run.weapon = card;
        run.slain = [];
        run.stats.weapons += 1;
        evs.push({ kind: 'equip', slot, card });
      } else if (kind === 'potion') {
        if (run.potionUsed) {
          run.stats.potionsWasted += 1;
          evs.push({ kind: 'waste', slot });
          evtName = 'waste';
        } else {
          const heal = Math.min(20 - run.hp, val);
          run.hp += heal;
          run.potionUsed = true;
          run.stats.healed += heal;
          evs.push({ kind: 'heal', slot, amount: heal });
          evtName = 'heal';
          evtAmt = heal;
        }
      } else {
        const lastSlain = run.slain[run.slain.length - 1];
        const canUseWeapon = Boolean(action.weapon && run.weapon && (!lastSlain || val < scCardVal(lastSlain)));
        const wVal = canUseWeapon ? scCardVal(run.weapon) : 0;
        const dmg = Math.max(0, val - wVal);
        if (canUseWeapon) {
          run.slain.push(card);
          run.stats.slainArmed += 1;
          run.stats.longestStreak = Math.max(run.stats.longestStreak, run.slain.length);
          run.stats.damageBlocked += Math.min(val, wVal);
        } else {
          run.stats.slainBare += 1;
        }
        run.hp = Math.max(0, run.hp - dmg);
        run.stats.damageTaken += dmg;
        evs.push({ kind: 'fight', slot, card, weapon: canUseWeapon, damage: dmg });
        evtName = 'fight';
        evtAmt = dmg;
      }

      run.trail.push(run.hp);

      if (run.hp <= 0) {
        finishScoundrelRun(room, p, run, false);
        state.revision += 1;
        sendScoundrelPrivate(room, client);
        return;
      }

      const leftCount = run.room.filter(Boolean).length;
      if (leftCount === 0 && run.deck.length === 0) {
        finishScoundrelRun(room, p, run, true, kind === 'potion' ? val : 0);
        state.revision += 1;
        sendScoundrelPrivate(room, client);
        return;
      }

      if (leftCount <= 1 && run.deck.length > 0) {
        const emptySlots = [];
        const newCards = [];
        for (let i = 0; i < 4; i++) {
          if (!run.room[i] && run.deck.length > 0) {
            const c = run.deck.pop();
            run.room[i] = c;
            emptySlots.push(i);
            newCards.push(c);
          }
        }
        run.potionUsed = false;
        run.touched = false;
        run.avoidedLast = false;
        run.stats.rooms += 1;
        evs.push({ kind: 'deal', slots: emptySlots, cards: newCards });
      }

      run.events = evs;
      run.eventSeq += evs.length;
      syncScoundrelPlayerSchema(p, run, evtName, evtAmt);
      state.revision += 1;
      for (const c of room.clients) sendScoundrelPrivate(room, c);
    }
  },
  stepBots(room) {
    // Allow Bot teammates/rivals in Scoundrel rooms to play autonomously!
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing') return false;
    let acted = false;
    for (const [sid, p] of state.players.entries()) {
      if (!sid.startsWith('bot-')) continue;
      const run = meta.runs?.get(p.seat);
      if (!run || run.status !== 'exploring') continue;
      const slots = [0, 1, 2, 3].filter((i) => run.room[i]);
      if (!slots.length) continue;
      // Pick weapon or potion first if safe, else lowest monster
      const scored = slots
        .map((i) => {
          const c = run.room[i];
          const k = scCardKind(c);
          const v = scCardVal(c);
          const useW = Boolean(run.weapon && (!run.slain.length || v < scCardVal(run.slain[run.slain.length - 1])));
          const s = k === 'weapon' ? 100 : k === 'potion' ? (run.hp < 16 ? 90 : 10) : (useW ? 70 - v : 30 - v);
          return { slot: i, s, useW };
        })
        .sort((a, b) => b.s - a.s);
      this.handleAction(room, { sessionId: sid, send() {} }, { type: 'PLAY', slot: scored[0].slot, weapon: scored[0].useW });
      acted = true;
      break;
    }
    return acted;
  },
  onPlayerLeaveDuringMatch(room) {
    const active = getActiveHumanSeats(room.state);
    if (active.length === 0) room.finishMatch({ winner: '', reason: 'Người chơi rời phòng' });
  },
};
