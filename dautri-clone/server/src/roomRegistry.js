import { GAMES_META } from '../../shared/src/schemas.js';

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

class RoomRegistry {
  constructor() {
    this.rooms = new Map();
  }

  generateRoomId() {
    for (let attempt = 0; attempt < 100; attempt++) {
      let code = '';
      for (let i = 0; i < 6; i++) {
        code += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      if (!this.rooms.has(code)) return code;
    }
    return Math.random().toString(36).slice(2, 8).toUpperCase();
  }

  register(room) {
    this.rooms.set(room.roomId, room);
  }

  unregister(roomId) {
    this.rooms.delete(roomId);
  }

  get(roomId) {
    return this.rooms.get(String(roomId || '').toUpperCase()) || null;
  }

  lookupRoom(code) {
    const r = this.get(code);
    if (!r) return null;
    return {
      roomId: r.roomId,
      gameId: r.gameId,
      status: r.state.status,
      isPublic: r.state.isPublic,
    };
  }

  listAll() {
    const out = [];
    for (const r of this.rooms.values()) {
      const meta = GAMES_META[r.gameId];
      if (!meta) continue;
      out.push({
        roomId: r.roomId,
        gameId: r.gameId,
        status: r.state.status,
        isPublic: r.state.isPublic,
        playerCount: r.humanPlayerCount(),
        capacity: meta.playerCapacity,
      });
    }
    return out;
  }

  listPublicWaiting(filterGames = null) {
    const set = filterGames ? new Set(filterGames) : null;
    const out = [];
    for (const r of this.rooms.values()) {
      if (!r.state.isPublic || r.state.status === 'playing' || r.state.ranked) continue;
      if (set && !set.has(r.gameId)) continue;
      const meta = GAMES_META[r.gameId];
      if (!meta) continue;
      const owner = r.state.players.get(r.state.ownerSessionId);
      const count = r.state.players.size + (r.state.bots?.length || 0);
      if (count >= meta.playerCapacity) continue;
      out.push({
        roomId: r.roomId,
        gameId: r.gameId,
        hostName: owner?.name || 'Host',
        players: count,
        capacity: meta.playerCapacity,
        accountsOnly: Boolean(r.state.accountsOnly),
      });
    }
    return out;
  }

  listPublicLive(filterGames = null) {
    const set = filterGames ? new Set(filterGames) : null;
    const out = [];
    for (const r of this.rooms.values()) {
      if (!r.state.isPublic || r.state.status !== 'playing') continue;
      if (set && !set.has(r.gameId)) continue;
      const owner = r.state.players.get(r.state.ownerSessionId);
      const players = [];
      for (const p of r.state.players.values()) {
        players.push({ name: p.name, rating: r.state.ranked && p.rated ? Math.round(p.rating) : null });
      }
      out.push({
        roomId: r.roomId,
        gameId: r.gameId,
        ranked: Boolean(r.state.ranked),
        hostName: owner?.name || players[0]?.name || 'Host',
        players,
      });
    }
    return out;
  }
}

class PresenceRegistry {
  constructor() {
    this.clients = new Map(); // sessionId -> { room, client, presenceId, username, guestName, avatar, accepting }
  }

  add(sessionId, entry) {
    this.clients.set(sessionId, entry);
  }

  remove(sessionId) {
    this.clients.delete(sessionId);
  }

  isOnline(username) {
    if (!username) return false;
    for (const c of this.clients.values()) {
      if (c.username === username) return true;
    }
    return false;
  }

  getCounts() {
    const unique = new Set();
    for (const c of this.clients.values()) {
      unique.add(c.username || c.presenceId || c.sessionId);
    }
    return { online: unique.size, ingame: 0 };
  }

  listInvitable(fromSessionId, query = '') {
    const q = String(query || '').trim().toLowerCase();
    const out = [];
    const seen = new Set();
    for (const [sid, c] of this.clients.entries()) {
      if (sid === fromSessionId) continue;
      const key = c.username || c.presenceId;
      if (seen.has(key)) continue;
      const label = (c.username ? `@${c.username}` : c.guestName || 'Guest').toLowerCase();
      if (q && !label.includes(q)) continue;
      seen.add(key);
      out.push({
        target: key,
        name: c.guestName || c.username || 'Guest',
        username: c.username || null,
        avatar: c.avatar || '',
        online: true,
      });
      if (out.length >= 25) break;
    }
    return out;
  }

  notifyFriendsChanged(userA, userB) {
    for (const c of this.clients.values()) {
      if (c.username === userA || c.username === userB) {
        c.client.send('presence:friends');
      }
    }
  }

  deliverDirectMessage(msg) {
    for (const c of this.clients.values()) {
      if (c.username === msg.to || c.username === msg.from) {
        c.client.send('presence:message', msg);
      }
    }
  }

  getPlayingInfo(username) {
    if (!username) return null;
    for (const r of roomRegistry.rooms.values()) {
      if (r.state.status !== 'playing') continue;
      for (const p of r.state.players.values()) {
        if (p.username === username) {
          return {
            gameId: r.gameId,
            roomId: r.state.isPublic ? r.roomId : null,
          };
        }
      }
    }
    return null;
  }

  notifyGroupsChanged(usernames) {
    const set = new Set((usernames || []).filter(Boolean));
    if (set.size === 0) return;
    for (const c of this.clients.values()) {
      if (c.username && set.has(c.username)) {
        c.client.send('presence:groups');
      }
    }
  }

  deliverGroupMessage(usernames, msg) {
    const set = new Set((usernames || []).filter(Boolean));
    if (set.size === 0) return;
    for (const c of this.clients.values()) {
      if (c.username && set.has(c.username)) {
        c.client.send('presence:group-message', msg);
      }
    }
  }
}

export const roomRegistry = new RoomRegistry();
export const presenceRegistry = new PresenceRegistry();
