import { Room, matchMaker } from '@colyseus/core';
import { GAMES_META } from '../../../shared/src/schemas.js';
import { db, getAccountByToken, currentMonthKey } from '../db.js';
import { roomRegistry } from '../roomRegistry.js';

function getPlayerProfile(client, options, authContext, gameId) {
  const token = authContext?.token || options?._authToken || null;
  const acc = token ? getAccountByToken(token) : null;
  let rating = 1000;
  let rated = false;
  if (acc) {
    const r = db.prepare('SELECT rating FROM ratings WHERE username = ? AND game_id = ? AND month_key = ?')
      .get(acc.username, gameId, currentMonthKey());
    if (r) rating = r.rating;
    rated = true;
  }
  return {
    sessionId: client.sessionId,
    username: acc?.username || '',
    name: acc ? (acc.display_name || acc.username) : (options?.guestName || 'Guest'),
    avatar: acc?.avatar || options?.avatar || '',
    presenceId: options?.presenceId || client.sessionId,
    rating,
    rated,
  };
}

async function spawnMatch({ gameId, ranked, p1, p2 = null, addBot = false }) {
  const meta = GAMES_META[gameId];
  const listing = await matchMaker.createRoom(gameId, {
    ranked,
    isPublic: !ranked,
    rules: meta.defaultRules,
    withBot: addBot,
    expectedPlayers: p2 ? 2 : 1,
  });
  const res1 = await matchMaker.reserveSeatFor(listing, {
    guestName: p1.name,
    avatar: p1.avatar,
    presenceId: p1.presenceId,
    username: p1.username,
    rating: p1.rating,
    rated: p1.rated,
    seatHint: 'first',
  });
  if (p2) {
    const res2 = await matchMaker.reserveSeatFor(listing, {
      guestName: p2.name,
      avatar: p2.avatar,
      presenceId: p2.presenceId,
      username: p2.username,
      rating: p2.rating,
      rated: p2.rated,
      seatHint: 'second',
    });
    return { listing, res1, res2 };
  }
  return { listing, res1 };
}

export class RankedQueueRoom extends Room {
  onCreate() {
    this.autoDispose = false;
    this.waiting = new Map(); // gameId -> Array<{ client, profile }>

    this.onMessage('queue:bot', async (client) => {
      const entry = this.removeFromQueues(client.sessionId);
      if (!entry) return;
      const { gameId, profile } = entry;
      try {
        const { res1 } = await spawnMatch({ gameId, ranked: false, p1: profile, addBot: true });
        client.send('queue:matched', {
          opponent: { name: 'Bot Đấu Trí', avatar: '', rating: 1000, rated: false },
          reservation: res1,
        });
      } catch (err) {
        console.error('queue:bot error', err);
      }
    });

    this.onMessage('*', () => {});
  }

  removeFromQueues(sessionId) {
    for (const [gameId, arr] of this.waiting.entries()) {
      const idx = arr.findIndex((x) => x.client.sessionId === sessionId);
      if (idx !== -1) {
        const [item] = arr.splice(idx, 1);
        return { gameId, ...item };
      }
    }
    return null;
  }

  onAuth(_client, options, authContext) {
    return { token: authContext?.token || options?._authToken || null };
  }

  async onJoin(client, options, authContext) {
    const gameId = options?.gameId;
    if (!GAMES_META[gameId]) throw new Error('Invalid gameId');
    const profile = getPlayerProfile(client, options, authContext, gameId);
    setTimeout(() => {
      if (this.clients.includes(client)) {
        client.send('queue:status', { paused: false, rating: profile.rating, rated: profile.rated });
      }
    }, 20);

    const arr = this.waiting.get(gameId) || [];
    if (arr.length > 0) {
      const partner = arr.shift();
      const { res1, res2 } = await spawnMatch({ gameId, ranked: true, p1: partner.profile, p2: profile });
      setTimeout(() => {
        partner.client.send('queue:matched', {
          opponent: { name: profile.name, avatar: profile.avatar, rating: profile.rating, rated: profile.rated },
          reservation: res1,
        });
        client.send('queue:matched', {
          opponent: { name: partner.profile.name, avatar: partner.profile.avatar, rating: partner.profile.rating, rated: partner.profile.rated },
          reservation: res2,
        });
      }, 40);
    } else {
      arr.push({ client, profile });
      this.waiting.set(gameId, arr);
    }
  }

  onLeave(client) {
    this.removeFromQueues(client.sessionId);
  }
}

export class QuickPlayRoom extends Room {
  onCreate() {
    this.autoDispose = false;
    this.waiting = new Map(); // gameId -> Array<{ client, profile }>
    this.pendingOffers = new Map(); // sessionId -> { roomId, gameId, profile }

    this.onMessage('quick:answer', async (client, payload) => {
      const offer = this.pendingOffers.get(client.sessionId);
      this.pendingOffers.delete(client.sessionId);
      if (!offer) return;
      if (!payload?.accept) {
        client.send('queue:status', { paused: false });
        return;
      }
      const targetRoom = roomRegistry.get(offer.roomId);
      if (!targetRoom) {
        client.send('quick:offer-gone');
        return;
      }
      try {
        const listing = targetRoom._listing || await matchMaker.getRoomById(targetRoom.roomId);
        const reservation = await matchMaker.reserveSeatFor(listing, {
          guestName: offer.profile.name,
          avatar: offer.profile.avatar,
          presenceId: offer.profile.presenceId,
          username: offer.profile.username,
        });
        client.send('quick:found', { reservation });
      } catch {
        client.send('quick:offer-gone');
      }
    });

    this.onMessage('queue:bot', async (client) => {
      this.pendingOffers.delete(client.sessionId);
      const entry = this.removeFromQueues(client.sessionId);
      const gameId = entry?.gameId || client._qpGameId;
      const profile = entry?.profile || client._qpProfile;
      if (!gameId || !profile) return;
      const { res1 } = await spawnMatch({ gameId, ranked: false, p1: profile, addBot: true });
      client.send('quick:found', { reservation: res1 });
    });

    this.onMessage('*', () => {});
  }

  removeFromQueues(sessionId) {
    for (const [gameId, arr] of this.waiting.entries()) {
      const idx = arr.findIndex((x) => x.client.sessionId === sessionId);
      if (idx !== -1) {
        const [item] = arr.splice(idx, 1);
        return { gameId, ...item };
      }
    }
    return null;
  }

  onAuth(_client, options, authContext) {
    return { token: authContext?.token || options?._authToken || null };
  }

  async onJoin(client, options, authContext) {
    const gameId = options?.gameId;
    if (!GAMES_META[gameId]) throw new Error('Invalid gameId');
    const profile = getPlayerProfile(client, options, authContext, gameId);
    client._qpGameId = gameId;
    client._qpProfile = profile;
    setTimeout(() => {
      if (this.clients.includes(client)) {
        client.send('queue:status', { paused: false, rating: profile.rating, rated: profile.rated });
      }
    }, 20);

    // Check existing open public room first
    const open = roomRegistry.listPublicWaiting([gameId]);
    if (open.length > 0 && GAMES_META[gameId]?.quickPlay === false) {
      const pick = open[0];
      this.pendingOffers.set(client.sessionId, { roomId: pick.roomId, gameId, profile });
      setTimeout(() => {
        if (this.clients.includes(client)) {
          client.send('quick:offer', { players: pick.players, capacity: pick.capacity });
        }
      }, 40);
      return;
    }

    const arr = this.waiting.get(gameId) || [];
    if (arr.length > 0) {
      const partner = arr.shift();
      const { res1, res2 } = await spawnMatch({ gameId, ranked: false, p1: partner.profile, p2: profile });
      setTimeout(() => {
        partner.client.send('quick:matched', {
          opponent: { name: profile.name, avatar: profile.avatar },
          reservation: res1,
        });
        client.send('quick:matched', {
          opponent: { name: partner.profile.name, avatar: partner.profile.avatar },
          reservation: res2,
        });
      }, 40);
    } else {
      arr.push({ client, profile });
      this.waiting.set(gameId, arr);
    }
  }

  onLeave(client) {
    this.pendingOffers.delete(client.sessionId);
    this.removeFromQueues(client.sessionId);
  }
}
