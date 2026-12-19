import crypto from 'node:crypto';
import express from 'express';
import {
  db,
  currentMonthKey,
  currentDayKey,
  getAccountByToken,
  xpToLevel,
  parsePrivacy,
  formatShowcases,
  areFriends,
} from './db.js';
import { GAMES_META } from '../../shared/src/schemas.js';

const RANKED_GAMES = ['bowling', 'caro', 'chess', 'co-tuong', 'battleship'];
const MAX_GROUPS_PER_USER = 5;
const MAX_GROUP_SIZE = 30;
const RECALL_WINDOW_MS = 5 * 60 * 1000;

function extractBearer(req) {
  const hdr = req.headers.authorization || '';
  return hdr.startsWith('Bearer ') ? hdr.slice(7).trim() : null;
}

function normUser(raw) {
  return String(raw || '').trim().toLowerCase();
}

function toIso(ts) {
  if (!ts) return new Date().toISOString();
  if (typeof ts === 'string') return ts;
  return new Date(Number(ts)).toISOString();
}

function isBlockedEitherWay(u1, u2) {
  if (!u1 || !u2 || u1 === u2) return false;
  const row = db.prepare(
    'SELECT 1 FROM blocks WHERE (blocker = ? AND blocked = ?) OR (blocker = ? AND blocked = ?) LIMIT 1',
  ).get(u1, u2, u2, u1);
  return Boolean(row);
}

function isBlockedBy(blocker, blocked) {
  if (!blocker || !blocked || blocker === blocked) return false;
  return Boolean(db.prepare('SELECT 1 FROM blocks WHERE blocker = ? AND blocked = ?').get(blocker, blocked));
}

function getFriendshipStatus(viewer, target) {
  if (!viewer || !target || viewer === target) return 'none';
  const [a, b] = [viewer, target].sort();
  const row = db.prepare('SELECT * FROM friendships WHERE user_a = ? AND user_b = ?').get(a, b);
  if (!row) return 'none';
  if (row.status === 'accepted') return 'friends';
  return row.requester === viewer ? 'outgoing' : 'incoming';
}

function canViewScope(scope, viewer, owner) {
  if (viewer && viewer === owner) return true;
  if (scope === 'self') return false;
  if (scope === 'friends') return Boolean(viewer && areFriends(viewer, owner));
  return true;
}

function getBasicUser(username) {
  if (!username) return null;
  const a = db.prepare('SELECT username, display_name, avatar, xp FROM accounts WHERE username = ?').get(username);
  if (!a) return null;
  return {
    username: a.username,
    displayName: a.display_name || '',
    avatar: a.avatar || null,
    level: xpToLevel(a.xp || 0),
  };
}

function getUserRatingsAndLevels(username, month = currentMonthKey()) {
  const rRows = db.prepare('SELECT * FROM ratings WHERE username = ? AND month_key = ?').all(username, month);
  const ratings = {};
  const levels = {};
  for (const r of rRows) {
    ratings[r.game_id] = {
      rating: Math.round(r.rating),
      peak: Math.round(r.best_rating || r.rating),
      games: r.games,
      wins: r.wins,
      losses: r.losses,
      draws: r.draws,
    };
  }
  const acc = db.prepare('SELECT xp FROM accounts WHERE username = ?').get(username);
  const overallXp = acc?.xp || 0;
  for (const g of RANKED_GAMES) {
    if (ratings[g]?.games > 0) {
      levels[g] = Math.min(overallXp, Math.max(300, ratings[g].games * 110 + ratings[g].wins * 40));
    }
  }
  return { ratings, levels };
}

function countMutualMatches(u1, u2) {
  const rows = db.prepare('SELECT players_json, ended_at FROM matches ORDER BY ended_at DESC LIMIT 300').all();
  let count = 0;
  const days = new Set();
  for (const row of rows) {
    const ps = JSON.parse(row.players_json || '[]');
    if (ps.some((p) => p.username === u1) && ps.some((p) => p.username === u2)) {
      count += 1;
      days.add(currentDayKey(row.ended_at));
    }
  }
  return Math.max(0, days.size, count > 0 ? 1 : 0);
}

function formatDmMessage(row, otherUser = null) {
  let reply = null;
  if (row.reply_to_json) {
    try { reply = JSON.parse(row.reply_to_json); } catch {}
  }
  let invite = null;
  if (row.invite_json) {
    try { invite = JSON.parse(row.invite_json); } catch {}
  }
  const recalled = Boolean(row.recalled);
  return {
    id: row.id,
    from: row.from_user,
    to: row.to_user,
    text: recalled ? '' : row.text || '',
    reply,
    invite,
    recalled,
    sentAt: toIso(row.created_at),
    readAt: row.read_at ? toIso(row.read_at) : null,
    other: otherUser || undefined,
  };
}

function buildInviteState(inviteObj, roomRegistry) {
  if (!inviteObj?.roomId) return null;
  const room = roomRegistry?.get?.(inviteObj.roomId);
  if (!room) {
    return {
      gameId: inviteObj.gameId,
      roomId: inviteObj.roomId,
      open: false,
      seats: null,
    };
  }
  const meta = GAMES_META[room.gameId];
  const taken = (room.state.players?.size || 0) + (room.state.bots?.length || 0);
  const total = meta?.playerCapacity || taken;
  return {
    gameId: room.gameId,
    roomId: room.roomId,
    open: room.state.status === 'waiting' && taken < total,
    seats: { taken, total },
  };
}

function formatGroupMessage(row, roomRegistry) {
  const fromAcc = row.from_user ? getBasicUser(row.from_user) : null;
  let reply = null;
  if (row.reply_to_json) {
    try { reply = JSON.parse(row.reply_to_json); } catch {}
  }
  let invite = null;
  if (row.invite_json) {
    try {
      invite = buildInviteState(JSON.parse(row.invite_json), roomRegistry);
    } catch {}
  }
  let event = null;
  if (row.event_json) {
    try { event = JSON.parse(row.event_json); } catch {}
  }
  const recalled = Boolean(row.recalled);
  return {
    id: row.id,
    groupId: row.group_id,
    from: fromAcc ? { username: fromAcc.username, displayName: fromAcc.displayName, avatar: fromAcc.avatar } : null,
    text: recalled ? '' : row.text || '',
    reply,
    invite,
    event,
    recalled,
    sentAt: toIso(row.sent_at),
  };
}

function getGroupMemberUsernames(groupId) {
  return db.prepare('SELECT username FROM group_members WHERE group_id = ?').all(groupId).map((r) => r.username);
}

function getGroupDetail(groupId, viewerUsername, presenceRegistry) {
  const g = db.prepare('SELECT * FROM groups WHERE id = ?').get(groupId);
  if (!g) return null;
  const memberRows = db.prepare('SELECT * FROM group_members WHERE group_id = ? ORDER BY joined_at ASC').all(groupId);
  const meRow = memberRows.find((r) => r.username === viewerUsername);
  if (!meRow) return null;
  const members = memberRows.map((m) => {
    const u = getBasicUser(m.username);
    if (!u) return null;
    const playing = presenceRegistry?.getPlayingInfo?.(m.username);
    return {
      username: u.username,
      displayName: u.displayName,
      avatar: u.avatar,
      owner: m.username === g.owner,
      online: Boolean(presenceRegistry?.isOnline?.(m.username)),
      playing: playing?.gameId || null,
    };
  }).filter(Boolean);
  const inviteRows = db.prepare('SELECT * FROM group_invites WHERE group_id = ? ORDER BY created_at ASC').all(groupId);
  const invited = inviteRows.map((inv) => {
    const u = getBasicUser(inv.username);
    if (!u) return null;
    return {
      username: u.username,
      displayName: u.displayName,
      avatar: u.avatar,
      by: inv.invited_by,
    };
  }).filter(Boolean);
  return {
    id: g.id,
    name: g.name || '',
    owner: g.owner === viewerUsername,
    muted: Boolean(meRow.muted),
    members,
    invited,
    createdAt: toIso(g.created_at),
  };
}

function insertGroupEvent(groupId, eventObj, actorUsername, presenceRegistry, roomRegistry) {
  const now = Date.now();
  const info = db.prepare(
    'INSERT INTO group_messages (group_id, from_user, text, event_json, sent_at) VALUES (?, ?, \'\', ?, ?)',
  ).run(groupId, actorUsername || null, JSON.stringify(eventObj), now);
  const row = db.prepare('SELECT * FROM group_messages WHERE id = ?').get(info.lastInsertRowid);
  const msg = formatGroupMessage(row, roomRegistry);
  const members = getGroupMemberUsernames(groupId);
  presenceRegistry?.deliverGroupMessage?.(members, msg);
  return msg;
}

export function createApiRouter({ roomRegistry, presenceRegistry }) {
  const router = express.Router();

  router.get('/api/announcement', (_req, res) => {
    res.json({
      message: null,
      announcementId: null,
      maintenance: null,
      gamesOff: [],
      gamesHidden: [],
    });
  });

  router.get('/api/app-version', (_req, res) => {
    res.json({ minimumVersion: '1.0.0', latestVersion: '1.0.0' });
  });

  router.get('/api/push/web-key', (_req, res) => {
    res.json({ publicKey: null });
  });
  router.put('/api/push/device', (_req, res) => res.json({ ok: true }));
  router.delete('/api/push/device', (_req, res) => res.json({ ok: true }));
  router.get('/api/push/settings', (_req, res) => res.json({ enabled: false, invites: true, messages: true }));
  router.put('/api/push/settings', (_req, res) => res.json({ ok: true }));

  router.get('/api/notices', (_req, res) => {
    const rows = db.prepare('SELECT * FROM notices ORDER BY pinned DESC, id DESC LIMIT 20').all();
    res.json({
      notices: rows.map((r) => ({
        id: r.id,
        kind: r.kind,
        pinned: Boolean(r.pinned),
        title: r.title,
        body: r.body,
        actions: JSON.parse(r.actions_json || '[]'),
        postedAt: r.posted_at,
      })),
    });
  });

  router.post('/api/notices/read', (_req, res) => res.json({ ok: true }));

  router.get('/api/online', (_req, res) => {
    const pres = presenceRegistry?.getCounts?.() || { online: 0, ingame: 0 };
    const activeRooms = roomRegistry?.listAll?.() || [];
    const playersInRooms = activeRooms.reduce((sum, r) => sum + (r.playerCount || 0), 0);
    const online = Math.max(1, pres.online, playersInRooms);
    const ingame = playersInRooms;
    const idle = Math.max(0, online - ingame);
    res.json({ online, idle, ingame });
  });

  router.get('/api/rooms', (req, res) => {
    const gameParam = typeof req.query.game === 'string' && req.query.game ? req.query.game.split(',') : null;
    const list = roomRegistry.listPublicWaiting(gameParam);
    res.json({ rooms: list, privateRooms: [] });
  });

  router.get('/api/rooms/live', (req, res) => {
    const gameParam = typeof req.query.game === 'string' && req.query.game ? req.query.game.split(',') : null;
    const list = roomRegistry.listPublicLive(gameParam);
    res.json({ rooms: list });
  });

  router.get('/api/rooms/:id', (req, res) => {
    const code = String(req.params.id || '').trim().toUpperCase();
    const info = roomRegistry.lookupRoom(code);
    if (!info) return res.status(404).json({ error: 'not-found' });
    res.json(info);
  });

  router.get('/api/leaderboards', (req, res) => {
    const month = typeof req.query.month === 'string' && req.query.month ? req.query.month : currentMonthKey();
    const boards = RANKED_GAMES.map((gameId) => {
      const rows = db.prepare(`
        SELECT r.username, a.display_name AS displayName, a.avatar, r.rating, r.games, r.wins, r.losses, r.draws
        FROM ratings r
        LEFT JOIN accounts a ON a.username = r.username
        WHERE r.game_id = ? AND r.month_key = ?
        ORDER BY r.rating DESC
        LIMIT 20
      `).all(gameId, month);
      return {
        gameId,
        entries: rows.map((row, idx) => ({
          rank: idx + 1,
          username: row.username,
          displayName: row.displayName || '',
          avatar: row.avatar || null,
          rating: Math.round(row.rating),
          games: row.games,
          wins: row.wins,
          losses: row.losses,
          draws: row.draws,
        })),
      };
    });
    res.json({ month, months: [currentMonthKey()], boards });
  });

  router.get('/api/leaderboard/:game', (req, res) => {
    const gameId = req.params.game;
    const month = typeof req.query.month === 'string' && req.query.month ? req.query.month : currentMonthKey();
    const rows = db.prepare(`
      SELECT r.username, a.display_name AS displayName, a.avatar, r.rating, r.games, r.wins, r.losses, r.draws
      FROM ratings r
      LEFT JOIN accounts a ON a.username = r.username
      WHERE r.game_id = ? AND r.month_key = ?
      ORDER BY r.rating DESC
      LIMIT 50
    `).all(gameId, month);
    res.json({
      gameId,
      month,
      months: [currentMonthKey()],
      entries: rows.map((row, idx) => ({
        rank: idx + 1,
        username: row.username,
        displayName: row.displayName || '',
        avatar: row.avatar || null,
        rating: Math.round(row.rating),
        games: row.games,
        wins: row.wins,
        losses: row.losses,
        draws: row.draws,
      })),
    });
  });

  router.get('/api/leaderboard/:game/levels', (req, res) => {
    const rows = db.prepare(`
      SELECT username, display_name AS displayName, avatar, xp
      FROM accounts
      ORDER BY xp DESC
      LIMIT 50
    `).all();
    res.json({
      gameId: req.params.game,
      entries: rows.map((r, idx) => ({
        rank: idx + 1,
        username: r.username,
        displayName: r.displayName || '',
        avatar: r.avatar || null,
        level: xpToLevel(r.xp || 0),
        xp: r.xp || 0,
      })),
    });
  });

  // ── Player Profiles & Social ──────────────────────────────────────────────
  router.get('/api/players/:username', (req, res) => {
    const u = normUser(req.params.username);
    const viewer = getAccountByToken(extractBearer(req));
    const acc = db.prepare('SELECT * FROM accounts WHERE LOWER(username) = ?').get(u);
    if (!acc) return res.status(404).json({ error: 'not-found' });

    const privacy = parsePrivacy(acc.privacy_json);
    const blocked = viewer ? isBlockedEitherWay(viewer.username, acc.username) : false;
    const isSelf = viewer?.username === acc.username;
    const friendCount = db.prepare(
      'SELECT COUNT(*) AS c FROM friendships WHERE (user_a = ? OR user_b = ?) AND status = \'accepted\'',
    ).get(acc.username, acc.username).c;
    const likesCount = db.prepare('SELECT COUNT(*) AS c FROM likes WHERE target = ?').get(acc.username).c;
    const { ratings, levels } = getUserRatingsAndLevels(acc.username);
    const gamesMap = new Map();
    for (const r of db.prepare('SELECT game_id, updated_at FROM ratings WHERE username = ?').all(acc.username)) {
      gamesMap.set(r.game_id, toIso(r.updated_at));
    }
    const recentMatches = db.prepare('SELECT game_id, players_json, ended_at FROM matches ORDER BY id DESC LIMIT 200').all();
    for (const m of recentMatches) {
      const ps = JSON.parse(m.players_json || '[]');
      if (!ps.some((p) => p.username === acc.username)) continue;
      if (!gamesMap.has(m.game_id)) gamesMap.set(m.game_id, toIso(m.ended_at));
    }
    const games = [...gamesMap.entries()].map(([gameId, lastPlayedAt]) => ({ gameId, lastPlayedAt }));
    const historyHidden = !isSelf && (blocked || !canViewScope(privacy.history, viewer?.username, acc.username));
    const friendsHidden = !isSelf && (blocked || !canViewScope(privacy.friends, viewer?.username, acc.username));
    const showOnline = isSelf || (privacy.online && !blocked);
    const playingInfo = showOnline ? presenceRegistry?.getPlayingInfo?.(acc.username) : null;

    res.json({
      username: acc.username,
      displayName: acc.display_name || '',
      avatar: acc.avatar || null,
      bio: acc.bio || '',
      level: xpToLevel(acc.xp || 0),
      xp: acc.xp || 0,
      levels,
      ratings,
      games,
      playSeconds: {},
      joinedAt: toIso(acc.created_at),
      createdAt: acc.created_at,
      emailVerified: Boolean(acc.email_confirmed),
      online: showOnline ? Boolean(presenceRegistry?.isOnline?.(acc.username)) : false,
      playing: playingInfo?.gameId || null,
      showcases: formatShowcases(acc.showcase_json),
      likes: likesCount,
      friends: friendCount,
      friendCount,
      historyHidden,
      friendsHidden,
    });
  });

  router.get('/api/players/:username/ratings', (req, res) => {
    const u = normUser(req.params.username);
    const month = currentMonthKey();
    const rows = db.prepare('SELECT * FROM ratings WHERE LOWER(username) = ? AND month_key = ?').all(u, month);
    const ratings = {};
    for (const r of rows) {
      ratings[r.game_id] = {
        rating: Math.round(r.rating),
        peak: Math.round(r.best_rating || r.rating),
        games: r.games,
        wins: r.wins,
        losses: r.losses,
        draws: r.draws,
      };
    }
    res.json({ ratings });
  });

  router.get('/api/players/:username/history', (req, res) => {
    const u = normUser(req.params.username);
    const viewer = getAccountByToken(extractBearer(req));
    const acc = db.prepare('SELECT * FROM accounts WHERE LOWER(username) = ?').get(u);
    if (!acc) return res.status(404).json({ error: 'not-found' });

    const privacy = parsePrivacy(acc.privacy_json);
    const isSelf = viewer?.username === acc.username;
    const blocked = viewer ? isBlockedEitherWay(viewer.username, acc.username) : false;
    if (!isSelf && (blocked || !canViewScope(privacy.history, viewer?.username, acc.username))) {
      return res.json({ matches: [], hasMore: false, capped: false, hidden: true });
    }

    const gameFilter = typeof req.query.game === 'string' && req.query.game ? req.query.game : null;
    const beforeId = req.query.before ? Number(req.query.before) : null;
    const rows = beforeId
      ? db.prepare('SELECT * FROM matches WHERE id < ? ORDER BY id DESC LIMIT 200').all(beforeId)
      : db.prepare('SELECT * FROM matches ORDER BY id DESC LIMIT 200').all();

    const matches = [];
    for (const m of rows) {
      if (gameFilter && m.game_id !== gameFilter) continue;
      const ps = JSON.parse(m.players_json || '[]');
      const me = ps.find((p) => p.username === acc.username);
      if (!me) continue;
      matches.push({
        id: m.id,
        gameId: m.game_id,
        roomId: m.room_id,
        ranked: Boolean(m.ranked),
        outcome: me.outcome || 'played',
        left: Boolean(me.left),
        reason: m.reason || '',
        startedAt: toIso(m.started_at),
        endedAt: toIso(m.ended_at),
        players: ps,
      });
      if (matches.length >= 21) break;
    }
    const hasMore = matches.length > 20;
    if (hasMore) matches.pop();
    res.json({ matches, hasMore, capped: false, hidden: false });
  });

  router.get('/api/players/:username/viewer', (req, res) => {
    const u = normUser(req.params.username);
    const viewer = getAccountByToken(extractBearer(req));
    if (!viewer) return res.json({ liked: false, friendship: 'none', blocked: false });
    const targetAcc = db.prepare('SELECT username FROM accounts WHERE LOWER(username) = ?').get(u);
    if (!targetAcc) return res.status(404).json({ error: 'not-found' });

    const liked = Boolean(db.prepare('SELECT 1 FROM likes WHERE liker = ? AND target = ?').get(viewer.username, targetAcc.username));
    const blocked = isBlockedBy(viewer.username, targetAcc.username);
    const friendship = getFriendshipStatus(viewer.username, targetAcc.username);
    res.json({ liked, friendship, blocked });
  });

  router.put('/api/players/:username/like', (req, res) => {
    const viewer = getAccountByToken(extractBearer(req));
    if (!viewer) return res.status(401).json({ error: 'unauthorized' });
    const targetAcc = db.prepare('SELECT username FROM accounts WHERE LOWER(username) = ?').get(normUser(req.params.username));
    if (!targetAcc) return res.status(404).json({ error: 'not-found' });
    if (targetAcc.username === viewer.username) return res.status(400).json({ error: 'self-like' });
    if (isBlockedEitherWay(viewer.username, targetAcc.username)) return res.status(403).json({ error: 'blocked' });

    db.prepare('INSERT OR IGNORE INTO likes (liker, target, created_at) VALUES (?, ?, ?)').run(viewer.username, targetAcc.username, Date.now());
    const likes = db.prepare('SELECT COUNT(*) AS c FROM likes WHERE target = ?').get(targetAcc.username).c;
    res.json({ liked: true, likes });
  });

  router.delete('/api/players/:username/like', (req, res) => {
    const viewer = getAccountByToken(extractBearer(req));
    if (!viewer) return res.status(401).json({ error: 'unauthorized' });
    const targetAcc = db.prepare('SELECT username FROM accounts WHERE LOWER(username) = ?').get(normUser(req.params.username));
    if (!targetAcc) return res.status(404).json({ error: 'not-found' });

    db.prepare('DELETE FROM likes WHERE liker = ? AND target = ?').run(viewer.username, targetAcc.username);
    const likes = db.prepare('SELECT COUNT(*) AS c FROM likes WHERE target = ?').get(targetAcc.username).c;
    res.json({ liked: false, likes });
  });

  router.get('/api/players/:username/likes', (req, res) => {
    const viewer = getAccountByToken(extractBearer(req));
    const targetAcc = db.prepare('SELECT username FROM accounts WHERE LOWER(username) = ?').get(normUser(req.params.username));
    if (!targetAcc) return res.status(404).json({ error: 'not-found' });

    const rows = db.prepare(`
      SELECT l.liker, l.created_at, a.display_name, a.avatar
      FROM likes l
      JOIN accounts a ON a.username = l.liker
      WHERE l.target = ?
      ORDER BY l.created_at DESC
      LIMIT 100
    `).all(targetAcc.username);
    res.json({
      likes: rows.map((r) => ({
        username: r.liker,
        displayName: r.display_name || '',
        avatar: r.avatar || null,
        since: toIso(r.created_at),
        friend: viewer ? areFriends(viewer.username, r.liker) : false,
      })),
      nextCursor: null,
    });
  });

  router.get('/api/players/:username/streaks', (req, res) => {
    const viewer = getAccountByToken(extractBearer(req));
    const targetAcc = db.prepare('SELECT * FROM accounts WHERE LOWER(username) = ?').get(normUser(req.params.username));
    if (!targetAcc) return res.status(404).json({ error: 'not-found' });

    const privacy = parsePrivacy(targetAcc.privacy_json);
    const isSelf = viewer?.username === targetAcc.username;
    if (!isSelf && (viewer && isBlockedEitherWay(viewer.username, targetAcc.username))) {
      return res.json({ streaks: [], hidden: true });
    }
    if (!isSelf && !canViewScope(privacy.friends, viewer?.username, targetAcc.username)) {
      return res.json({ streaks: [], hidden: true });
    }

    const rows = db.prepare(`
      SELECT CASE WHEN user_a = ? THEN user_b ELSE user_a END AS other
      FROM friendships WHERE (user_a = ? OR user_b = ?) AND status = 'accepted'
    `).all(targetAcc.username, targetAcc.username, targetAcc.username);
    const streaks = [];
    for (const r of rows) {
      const streak = countMutualMatches(targetAcc.username, r.other);
      if (streak > 0) {
        const u = getBasicUser(r.other);
        if (u) streaks.push({ username: u.username, displayName: u.displayName, avatar: u.avatar, streak });
      }
    }
    streaks.sort((a, b) => b.streak - a.streak);
    res.json({ streaks, hidden: false });
  });

  router.get('/api/players/:username/friends', (req, res) => {
    const viewer = getAccountByToken(extractBearer(req));
    const targetAcc = db.prepare('SELECT * FROM accounts WHERE LOWER(username) = ?').get(normUser(req.params.username));
    if (!targetAcc) return res.status(404).json({ error: 'not-found' });

    const privacy = parsePrivacy(targetAcc.privacy_json);
    const isSelf = viewer?.username === targetAcc.username;
    if (!isSelf && ((viewer && isBlockedEitherWay(viewer.username, targetAcc.username)) || !canViewScope(privacy.friends, viewer?.username, targetAcc.username))) {
      return res.json({ friends: [], hidden: true });
    }

    const rows = db.prepare(`
      SELECT CASE WHEN user_a = ? THEN user_b ELSE user_a END AS other, updated_at
      FROM friendships WHERE (user_a = ? OR user_b = ?) AND status = 'accepted'
      ORDER BY updated_at DESC
    `).all(targetAcc.username, targetAcc.username, targetAcc.username);
    const friends = rows.map((r) => {
      const a = db.prepare('SELECT username, display_name, avatar, xp, privacy_json FROM accounts WHERE username = ?').get(r.other);
      if (!a) return null;
      const fp = parsePrivacy(a.privacy_json);
      return {
        username: a.username,
        displayName: a.display_name || '',
        avatar: a.avatar || null,
        level: xpToLevel(a.xp || 0),
        since: toIso(r.updated_at),
        online: fp.online ? Boolean(presenceRegistry?.isOnline?.(a.username)) : false,
      };
    }).filter(Boolean);
    res.json({ friends, hidden: false });
  });

  router.put('/api/players/:username/block', (req, res) => {
    const viewer = getAccountByToken(extractBearer(req));
    if (!viewer) return res.status(401).json({ error: 'unauthorized' });
    const targetAcc = db.prepare('SELECT username FROM accounts WHERE LOWER(username) = ?').get(normUser(req.params.username));
    if (!targetAcc) return res.status(404).json({ error: 'not-found' });
    if (targetAcc.username === viewer.username) return res.status(400).json({ error: 'self-block' });

    db.prepare('INSERT OR IGNORE INTO blocks (blocker, blocked, created_at) VALUES (?, ?, ?)').run(viewer.username, targetAcc.username, Date.now());
    const [a, b] = [viewer.username, targetAcc.username].sort();
    db.prepare('DELETE FROM friendships WHERE user_a = ? AND user_b = ?').run(a, b);
    db.prepare('DELETE FROM likes WHERE (liker = ? AND target = ?) OR (liker = ? AND target = ?)').run(viewer.username, targetAcc.username, targetAcc.username, viewer.username);
    presenceRegistry?.notifyFriendsChanged?.(viewer.username, targetAcc.username);
    res.json({ blocked: true });
  });

  router.delete('/api/players/:username/block', (req, res) => {
    const viewer = getAccountByToken(extractBearer(req));
    if (!viewer) return res.status(401).json({ error: 'unauthorized' });
    const targetAcc = db.prepare('SELECT username FROM accounts WHERE LOWER(username) = ?').get(normUser(req.params.username));
    if (!targetAcc) return res.status(404).json({ error: 'not-found' });

    db.prepare('DELETE FROM blocks WHERE blocker = ? AND blocked = ?').run(viewer.username, targetAcc.username);
    res.json({ blocked: false });
  });

  router.post('/api/players/:username/report', (req, res) => {
    const viewer = getAccountByToken(extractBearer(req));
    if (!viewer) return res.status(401).json({ error: 'unauthorized' });
    const target = normUser(req.params.username);
    const reason = String(req.body?.reason || 'other').slice(0, 80);
    const note = String(req.body?.details || req.body?.note || '').slice(0, 500);
    db.prepare('INSERT INTO reports (reporter, target, context, reason, note, created_at) VALUES (?, ?, \'profile\', ?, ?, ?)')
      .run(viewer.username, target, reason, note, Date.now());
    res.json({ ok: true });
  });

  router.get('/api/player-search', (req, res) => {
    const q = String(req.query.q || '').trim().toLowerCase();
    const viewer = getAccountByToken(extractBearer(req));
    const rows = q
      ? db.prepare('SELECT username, display_name, avatar, xp FROM accounts WHERE LOWER(username) LIKE ? OR LOWER(display_name) LIKE ? LIMIT 25').all(`%${q}%`, `%${q}%`)
      : db.prepare('SELECT username, display_name, avatar, xp FROM accounts ORDER BY xp DESC LIMIT 25').all();
    res.json({
      players: rows
        .filter((r) => !viewer || !isBlockedEitherWay(viewer.username, r.username))
        .map((r) => ({
          username: r.username,
          displayName: r.display_name || '',
          avatar: r.avatar || null,
          level: xpToLevel(r.xp || 0),
        })),
      hasMore: false,
    });
  });

  router.get('/api/friend-suggestions', (req, res) => {
    const viewer = getAccountByToken(extractBearer(req));
    const rows = db.prepare('SELECT username, display_name, avatar, xp, privacy_json FROM accounts WHERE username != ? ORDER BY xp DESC LIMIT 30').all(viewer?.username || '');
    const suggestions = [];
    for (const r of rows) {
      const p = parsePrivacy(r.privacy_json);
      if (!p.suggestions) continue;
      if (viewer) {
        if (isBlockedEitherWay(viewer.username, r.username)) continue;
        if (getFriendshipStatus(viewer.username, r.username) !== 'none') continue;
      }
      suggestions.push({
        username: r.username,
        displayName: r.display_name || '',
        avatar: r.avatar || null,
        level: xpToLevel(r.xp || 0),
        reason: 'Chơi cùng Retro Arcade',
      });
      if (suggestions.length >= 12) break;
    }
    res.json({ suggestions });
  });

  // ── Daily ─────────────────────────────────────────────────────────────────
  router.get('/api/daily/streak', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    const today = currentDayKey();
    if (!acc) return res.json({ today, streak: 0, bestStreak: 0, played: [] });
    const days = db.prepare('SELECT DISTINCT day_key FROM daily_runs WHERE username = ? ORDER BY day_key DESC LIMIT 30').all(acc.username).map((r) => r.day_key);
    res.json({
      today,
      streak: days.includes(today) ? Math.min(days.length, 5) : 0,
      bestStreak: Math.max(days.length, 1),
      played: days.slice(0, 5),
    });
  });

  router.get('/api/scoundrel/daily', (req, res) => {
    const today = currentDayKey();
    const day = typeof req.query.day === 'string' && req.query.day ? req.query.day : today;
    const acc = getAccountByToken(extractBearer(req));
    const rows = db.prepare(`
      SELECT d.*, a.display_name AS displayName, a.avatar
      FROM daily_runs d
      LEFT JOIN accounts a ON a.username = d.username
      WHERE d.game_id = 'scoundrel' AND d.day_key = ?
      ORDER BY d.won DESC, d.score DESC, d.hp DESC
      LIMIT 50
    `).all(day);
    let mine = null;
    if (acc) {
      const m = rows.findIndex((r) => r.username === acc.username);
      if (m !== -1) mine = { rank: m + 1, score: rows[m].score, won: Boolean(rows[m].won), hp: rows[m].hp };
    }
    res.json({
      day,
      today,
      days: [today],
      stars: 5,
      players: rows.length,
      cleared: rows.filter((r) => r.won).length,
      mine,
      entries: rows.map((r, i) => ({
        rank: i + 1,
        username: r.username,
        displayName: r.displayName || '',
        avatar: r.avatar || null,
        score: r.score,
        won: Boolean(r.won),
        hp: r.hp,
        cardsLeft: r.cards_left,
      })),
    });
  });

  router.get('/api/bat-tran/daily', (req, res) => {
    const today = currentDayKey();
    const day = typeof req.query.day === 'string' && req.query.day ? req.query.day : today;
    const acc = getAccountByToken(extractBearer(req));
    const rows = db.prepare(`
      SELECT d.*, a.display_name AS displayName, a.avatar
      FROM daily_runs d
      LEFT JOIN accounts a ON a.username = d.username
      WHERE d.game_id = 'bat-tran' AND d.day_key = ?
      ORDER BY d.score DESC
      LIMIT 50
    `).all(day);
    let mine = null;
    if (acc) {
      const myRuns = rows.filter((r) => r.username === acc.username);
      const bestIdx = rows.findIndex((r) => r.username === acc.username);
      mine = {
        attempts: myRuns.length,
        playing: false,
        best: bestIdx !== -1 ? { rank: bestIdx + 1, score: rows[bestIdx].score } : null,
      };
    }
    res.json({
      day,
      today,
      days: [today],
      players: rows.length,
      canPlay: true,
      mine,
      entries: rows.map((r, i) => ({
        rank: i + 1,
        username: r.username,
        displayName: r.displayName || '',
        avatar: r.avatar || null,
        score: r.score,
      })),
    });
  });

  router.get('/api/bat-tran/bests', (req, res) => {
    const mode = Number(req.query.mode ?? 180);
    const month = typeof req.query.month === 'string' && req.query.month !== 'current' ? req.query.month : currentMonthKey();
    const acc = getAccountByToken(extractBearer(req));
    const rows = db.prepare(`
      SELECT b.*, a.display_name AS displayName, a.avatar
      FROM bat_tran_bests b
      LEFT JOIN accounts a ON a.username = b.username
      WHERE b.mode = ? AND b.month_key = ?
      ORDER BY b.score DESC
      LIMIT 50
    `).all(mode, month);
    const mineIdx = acc ? rows.findIndex((r) => r.username === acc.username) : -1;
    res.json({
      mode,
      month,
      months: [currentMonthKey()],
      entries: rows.map((r, i) => ({
        rank: i + 1,
        username: r.username,
        displayName: r.displayName || '',
        avatar: r.avatar || null,
        score: r.score,
      })),
      mine: mineIdx !== -1 ? { rank: mineIdx + 1, score: rows[mineIdx].score } : null,
    });
  });

  router.get('/api/bat-tran/bests/:username', (req, res) => {
    const month = currentMonthKey();
    const rows = db.prepare('SELECT mode, score FROM bat_tran_bests WHERE LOWER(username) = ? AND month_key = ?').all(normUser(req.params.username), month);
    const bests = {};
    for (const r of rows) bests[String(r.mode)] = { score: r.score };
    res.json({ bests });
  });

  // ── Friends ───────────────────────────────────────────────────────────────
  function hydrateFriendRow(meUsername, otherUsername, sinceTs = null) {
    const a = db.prepare('SELECT username, display_name, avatar, xp, privacy_json FROM accounts WHERE username = ?').get(otherUsername);
    if (!a) return null;
    const fp = parsePrivacy(a.privacy_json);
    const online = fp.online ? Boolean(presenceRegistry?.isOnline?.(a.username)) : false;
    const playingInfo = online ? presenceRegistry?.getPlayingInfo?.(a.username) : null;
    const lastRow = db.prepare(`
      SELECT * FROM dms
      WHERE (from_user = ? AND to_user = ?) OR (from_user = ? AND to_user = ?)
      ORDER BY id DESC LIMIT 1
    `).get(meUsername, otherUsername, otherUsername, meUsername);
    const unreadRow = db.prepare(
      'SELECT COUNT(*) AS c FROM dms WHERE from_user = ? AND to_user = ? AND read_at IS NULL AND recalled = 0',
    ).get(otherUsername, meUsername);
    let last = null;
    if (lastRow) {
      let inviteGame = null;
      if (lastRow.invite_json) {
        try { inviteGame = JSON.parse(lastRow.invite_json)?.gameId || null; } catch {}
      }
      last = {
        text: lastRow.recalled ? 'Tin nhắn đã thu hồi' : lastRow.text || '',
        invite: inviteGame,
        mine: lastRow.from_user === meUsername,
        sentAt: toIso(lastRow.created_at),
      };
    }
    return {
      username: a.username,
      displayName: a.display_name || '',
      avatar: a.avatar || null,
      level: xpToLevel(a.xp || 0),
      online,
      playing: playingInfo?.gameId || null,
      watchRoomId: playingInfo?.roomId || null,
      unread: unreadRow?.c || 0,
      last,
      streak: countMutualMatches(meUsername, otherUsername),
      since: sinceTs ? toIso(sinceTs) : null,
    };
  }

  router.get('/api/friends', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.json({ friends: [], incoming: [], outgoing: [] });
    const rows = db.prepare(`
      SELECT *, CASE WHEN user_a = ? THEN user_b ELSE user_a END AS other
      FROM friendships WHERE user_a = ? OR user_b = ?
      ORDER BY updated_at DESC
    `).all(acc.username, acc.username, acc.username);
    const friends = rows.filter((r) => r.status === 'accepted').map((r) => hydrateFriendRow(acc.username, r.other, r.updated_at)).filter(Boolean);
    const incoming = rows.filter((r) => r.status === 'pending' && r.requester !== acc.username).map((r) => hydrateFriendRow(acc.username, r.other, r.updated_at)).filter(Boolean);
    const outgoing = rows.filter((r) => r.status === 'pending' && r.requester === acc.username).map((r) => hydrateFriendRow(acc.username, r.other, r.updated_at)).filter(Boolean);
    res.json({ friends, incoming, outgoing });
  });

  router.get('/api/friends/requests', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.json({ incoming: [], outgoing: [] });
    const rows = db.prepare(`
      SELECT *, CASE WHEN user_a = ? THEN user_b ELSE user_a END AS other
      FROM friendships WHERE status = 'pending' AND (user_a = ? OR user_b = ?)
      ORDER BY updated_at DESC
    `).all(acc.username, acc.username, acc.username);
    const incoming = rows.filter((r) => r.requester !== acc.username).map((r) => hydrateFriendRow(acc.username, r.other, r.updated_at)).filter(Boolean);
    const outgoing = rows.filter((r) => r.requester === acc.username).map((r) => hydrateFriendRow(acc.username, r.other, r.updated_at)).filter(Boolean);
    res.json({ incoming, outgoing });
  });

  router.post('/api/friends/requests', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const targetAcc = db.prepare('SELECT * FROM accounts WHERE LOWER(username) = ?').get(normUser(req.body?.username));
    if (!targetAcc) return res.status(404).json({ error: 'not-found' });
    if (targetAcc.username === acc.username) return res.status(400).json({ error: 'self-request' });
    if (isBlockedEitherWay(acc.username, targetAcc.username)) return res.status(403).json({ error: 'blocked' });

    const targetPrivacy = parsePrivacy(targetAcc.privacy_json);
    const [a, b] = [acc.username, targetAcc.username].sort();
    const existing = db.prepare('SELECT * FROM friendships WHERE user_a = ? AND user_b = ?').get(a, b);
    const now = Date.now();
    let status = 'outgoing';

    if (!existing) {
      if (targetPrivacy.friendRequests === 'nobody') return res.status(403).json({ error: 'closed' });
      db.prepare('INSERT INTO friendships (user_a, user_b, status, requester, updated_at) VALUES (?, ?, \'pending\', ?, ?)').run(a, b, acc.username, now);
      status = 'outgoing';
    } else if (existing.status === 'accepted') {
      status = 'friends';
    } else if (existing.requester !== acc.username) {
      db.prepare('UPDATE friendships SET status = \'accepted\', updated_at = ? WHERE user_a = ? AND user_b = ?').run(now, a, b);
      status = 'friends';
    } else {
      status = 'outgoing';
    }
    presenceRegistry?.notifyFriendsChanged?.(acc.username, targetAcc.username);
    res.json({ status });
  });

  router.post('/api/friends/requests/:username/accept', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const targetAcc = db.prepare('SELECT username FROM accounts WHERE LOWER(username) = ?').get(normUser(req.params.username));
    if (!targetAcc) return res.status(404).json({ error: 'not-found' });
    const [a, b] = [acc.username, targetAcc.username].sort();
    const existing = db.prepare('SELECT * FROM friendships WHERE user_a = ? AND user_b = ?').get(a, b);
    if (!existing) return res.status(404).json({ error: 'not-found' });
    db.prepare('UPDATE friendships SET status = \'accepted\', updated_at = ? WHERE user_a = ? AND user_b = ?').run(Date.now(), a, b);
    presenceRegistry?.notifyFriendsChanged?.(acc.username, targetAcc.username);
    res.json({ status: 'friends' });
  });

  router.delete('/api/friends/requests/:username', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const target = normUser(req.params.username);
    const [a, b] = [acc.username, target].sort();
    db.prepare('DELETE FROM friendships WHERE user_a = ? AND user_b = ? AND status = \'pending\'').run(a, b);
    presenceRegistry?.notifyFriendsChanged?.(acc.username, target);
    res.json({ status: 'none' });
  });

  router.post('/api/friends/:username', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const targetAcc = db.prepare('SELECT * FROM accounts WHERE LOWER(username) = ?').get(normUser(req.params.username));
    if (!targetAcc) return res.status(404).json({ error: 'not-found' });
    if (isBlockedEitherWay(acc.username, targetAcc.username)) return res.status(403).json({ error: 'blocked' });
    const [a, b] = [acc.username, targetAcc.username].sort();
    const existing = db.prepare('SELECT * FROM friendships WHERE user_a = ? AND user_b = ?').get(a, b);
    const now = Date.now();
    let status = 'outgoing';
    if (!existing) {
      db.prepare('INSERT INTO friendships (user_a, user_b, status, requester, updated_at) VALUES (?, ?, \'pending\', ?, ?)').run(a, b, acc.username, now);
    } else if (existing.status === 'accepted') {
      status = 'friends';
    } else if (existing.requester !== acc.username) {
      db.prepare('UPDATE friendships SET status = \'accepted\', updated_at = ? WHERE user_a = ? AND user_b = ?').run(now, a, b);
      status = 'friends';
    }
    presenceRegistry?.notifyFriendsChanged?.(acc.username, targetAcc.username);
    res.json({ ok: true, status });
  });

  router.delete('/api/friends/:username', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const target = normUser(req.params.username);
    const [a, b] = [acc.username, target].sort();
    db.prepare('DELETE FROM friendships WHERE user_a = ? AND user_b = ?').run(a, b);
    presenceRegistry?.notifyFriendsChanged?.(acc.username, target);
    res.json({ status: 'none' });
  });

  // ── Direct Messages ───────────────────────────────────────────────────────
  router.get('/api/messages', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.json({ threads: [] });
    const rows = db.prepare(`
      SELECT * FROM dms
      WHERE from_user = ? OR to_user = ?
      ORDER BY id DESC
      LIMIT 500
    `).all(acc.username, acc.username);
    const seen = new Map();
    for (const r of rows) {
      const other = r.from_user === acc.username ? r.to_user : r.from_user;
      if (seen.has(other)) continue;
      const unread = db.prepare('SELECT COUNT(*) AS c FROM dms WHERE from_user = ? AND to_user = ? AND read_at IS NULL AND recalled = 0').get(other, acc.username).c;
      const user = getBasicUser(other);
      if (!user) continue;
      seen.set(other, {
        ...user,
        unread,
        last: formatDmMessage(r),
      });
    }
    res.json({ threads: [...seen.values()] });
  });

  router.get('/api/messages/:username', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.json({ messages: [], hasMore: false });
    const otherAcc = db.prepare('SELECT username FROM accounts WHERE LOWER(username) = ?').get(normUser(req.params.username));
    if (!otherAcc) return res.status(404).json({ error: 'not-found' });
    if (!areFriends(acc.username, otherAcc.username)) {
      return res.status(403).json({ error: 'not-friends' });
    }
    const beforeId = req.query.before ? Number(req.query.before) : null;
    const rows = beforeId
      ? db.prepare(`
          SELECT * FROM dms
          WHERE ((from_user = ? AND to_user = ?) OR (from_user = ? AND to_user = ?)) AND id < ?
          ORDER BY id DESC LIMIT 51
        `).all(acc.username, otherAcc.username, otherAcc.username, acc.username, beforeId)
      : db.prepare(`
          SELECT * FROM dms
          WHERE (from_user = ? AND to_user = ?) OR (from_user = ? AND to_user = ?)
          ORDER BY id DESC LIMIT 51
        `).all(acc.username, otherAcc.username, otherAcc.username, acc.username);
    const hasMore = rows.length > 50;
    const slice = (hasMore ? rows.slice(0, 50) : rows).reverse();
    res.json({
      messages: slice.map((r) => formatDmMessage(r)),
      hasMore,
    });
  });

  router.post('/api/messages/:username', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const targetAcc = db.prepare('SELECT username FROM accounts WHERE LOWER(username) = ?').get(normUser(req.params.username));
    if (!targetAcc) return res.status(404).json({ error: 'not-found' });
    if (isBlockedEitherWay(acc.username, targetAcc.username)) return res.status(403).json({ error: 'blocked' });
    if (!areFriends(acc.username, targetAcc.username)) return res.status(403).json({ error: 'not-friends' });

    const text = String(req.body?.text || '').trim().slice(0, 300);
    if (!text) return res.status(400).json({ error: 'empty' });

    let replyObj = null;
    if (req.body?.replyTo) {
      const refId = Number(req.body.replyTo);
      if (Number.isFinite(refId)) {
        const refRow = db.prepare('SELECT * FROM dms WHERE id = ?').get(refId);
        if (refRow && !refRow.recalled) {
          replyObj = { id: refRow.id, from: refRow.from_user, text: String(refRow.text || '').slice(0, 100) };
        }
      }
    }

    const now = Date.now();
    const info = db.prepare(
      'INSERT INTO dms (from_user, to_user, text, reply_to_json, created_at) VALUES (?, ?, ?, ?, ?)',
    ).run(acc.username, targetAcc.username, text, replyObj ? JSON.stringify(replyObj) : null, now);
    const msg = formatDmMessage(db.prepare('SELECT * FROM dms WHERE id = ?').get(info.lastInsertRowid));
    presenceRegistry?.deliverDirectMessage?.(msg);
    res.json(msg);
  });

  router.delete('/api/messages/:username/:id', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const id = Number(req.params.id);
    const row = db.prepare('SELECT * FROM dms WHERE id = ?').get(id);
    if (!row) return res.status(404).json({ error: 'not-found' });
    if (row.from_user !== acc.username) return res.status(403).json({ error: 'invalid' });
    if (Date.now() - row.created_at > RECALL_WINDOW_MS) return res.status(400).json({ error: 'too-late' });

    db.prepare('UPDATE dms SET recalled = 1, text = \'\' WHERE id = ?').run(id);
    const updated = formatDmMessage(db.prepare('SELECT * FROM dms WHERE id = ?').get(id));
    presenceRegistry?.deliverDirectMessage?.(updated);
    res.json(updated);
  });

  router.post('/api/messages/:username/read', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const other = normUser(req.params.username);
    db.prepare('UPDATE dms SET read_at = ? WHERE from_user = ? AND to_user = ? AND read_at IS NULL').run(Date.now(), other, acc.username);
    res.json({ ok: true });
  });

  // ── Groups ────────────────────────────────────────────────────────────────
  router.get('/api/groups', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.json({ groups: [], allowance: { bar: null, limit: MAX_GROUPS_PER_USER, used: 0, remaining: MAX_GROUPS_PER_USER }, invites: [] });

    const myGroupRows = db.prepare(`
      SELECT g.*, gm.muted, gm.last_read_id
      FROM groups g
      JOIN group_members gm ON gm.group_id = g.id
      WHERE gm.username = ?
      ORDER BY g.created_at DESC
    `).all(acc.username);

    const groups = myGroupRows.map((g) => {
      const mUsers = getGroupMemberUsernames(g.id);
      const faces = mUsers
        .filter((u) => u !== acc.username)
        .slice(0, 3)
        .map((u) => getBasicUser(u))
        .filter(Boolean)
        .map((u) => ({ username: u.username, displayName: u.displayName, avatar: u.avatar }));
      const online = mUsers.filter((u) => u !== acc.username && presenceRegistry?.isOnline?.(u)).length;
      const lastRow = db.prepare('SELECT * FROM group_messages WHERE group_id = ? ORDER BY id DESC LIMIT 1').get(g.id);
      const unread = db.prepare(
        'SELECT COUNT(*) AS c FROM group_messages WHERE group_id = ? AND id > ? AND (from_user IS NULL OR from_user != ?) AND recalled = 0',
      ).get(g.id, g.last_read_id || 0, acc.username).c;

      let last = null;
      if (lastRow) {
        const formatted = formatGroupMessage(lastRow, roomRegistry);
        last = {
          text: formatted.recalled ? 'Tin nhắn đã thu hồi' : formatted.text,
          from: formatted.from?.displayName || formatted.from?.username || null,
          mine: formatted.from?.username === acc.username,
          invite: formatted.invite?.gameId || null,
          event: formatted.event || null,
          sentAt: formatted.sentAt,
        };
      }
      return {
        id: g.id,
        name: g.name || '',
        faces,
        memberCount: mUsers.length,
        online,
        muted: Boolean(g.muted),
        unread,
        last,
      };
    });

    const inviteRows = db.prepare('SELECT * FROM group_invites WHERE username = ? ORDER BY created_at DESC').all(acc.username);
    const invites = inviteRows.map((inv) => {
      const g = db.prepare('SELECT * FROM groups WHERE id = ?').get(inv.group_id);
      if (!g) return null;
      const mUsers = getGroupMemberUsernames(g.id);
      const faces = mUsers.slice(0, 3).map((u) => getBasicUser(u)).filter(Boolean)
        .map((u) => ({ username: u.username, displayName: u.displayName, avatar: u.avatar }));
      const from = getBasicUser(inv.invited_by);
      return {
        groupId: g.id,
        name: g.name || '',
        faces,
        memberCount: mUsers.length,
        from: from ? { username: from.username, displayName: from.displayName, avatar: from.avatar } : { username: inv.invited_by, displayName: inv.invited_by, avatar: null },
      };
    }).filter(Boolean);

    const used = groups.length;
    res.json({
      groups,
      allowance: {
        bar: used >= MAX_GROUPS_PER_USER ? 'joined-limit' : null,
        limit: MAX_GROUPS_PER_USER,
        used,
        remaining: Math.max(0, MAX_GROUPS_PER_USER - used),
      },
      invites,
    });
  });

  router.post('/api/groups', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const countRow = db.prepare('SELECT COUNT(*) AS c FROM group_members WHERE username = ?').get(acc.username);
    if (countRow.c >= MAX_GROUPS_PER_USER) return res.status(400).json({ error: 'joined-limit' });

    const name = String(req.body?.name || '').trim().slice(0, 40);
    const rawUsers = Array.isArray(req.body?.usernames) ? req.body.usernames : [];
    const usernames = [...new Set(rawUsers.map(normUser).filter((u) => u && u !== acc.username))];
    if (usernames.length === 0) return res.status(400).json({ error: 'empty' });
    if (usernames.length + 1 > MAX_GROUP_SIZE) return res.status(400).json({ error: 'group-full' });

    const id = `grp_${crypto.randomBytes(6).toString('hex')}`;
    const now = Date.now();
    db.prepare('INSERT INTO groups (id, name, owner, created_at) VALUES (?, ?, ?, ?)').run(id, name, acc.username, now);
    db.prepare('INSERT INTO group_members (group_id, username, muted, last_read_id, joined_at) VALUES (?, ?, 0, 0, ?)').run(id, acc.username, now);
    const invitedList = [];
    for (const u of usernames) {
      if (!areFriends(acc.username, u) || isBlockedEitherWay(acc.username, u)) continue;
      db.prepare('INSERT OR IGNORE INTO group_invites (group_id, username, invited_by, created_at) VALUES (?, ?, ?, ?)').run(id, u, acc.username, now);
      invitedList.push(u);
    }
    const actor = getBasicUser(acc.username);
    insertGroupEvent(id, { kind: 'created', actor: { username: actor.username, displayName: actor.displayName, avatar: actor.avatar } }, acc.username, presenceRegistry, roomRegistry);
    presenceRegistry?.notifyGroupsChanged?.([acc.username, ...invitedList]);
    res.json(getGroupDetail(id, acc.username, presenceRegistry));
  });

  router.get('/api/groups/:id', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const detail = getGroupDetail(req.params.id, acc.username, presenceRegistry);
    if (!detail) return res.status(404).json({ error: 'not-found' });
    res.json(detail);
  });

  router.patch('/api/groups/:id', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const g = db.prepare('SELECT * FROM groups WHERE id = ?').get(req.params.id);
    if (!g) return res.status(404).json({ error: 'not-found' });
    const me = db.prepare('SELECT * FROM group_members WHERE group_id = ? AND username = ?').get(g.id, acc.username);
    if (!me) return res.status(404).json({ error: 'not-found' });

    if (req.body?.muted !== undefined) {
      db.prepare('UPDATE group_members SET muted = ? WHERE group_id = ? AND username = ?').run(req.body.muted ? 1 : 0, g.id, acc.username);
    }
    if (req.body?.name !== undefined) {
      if (g.owner !== acc.username) return res.status(403).json({ error: 'not-owner' });
      const newName = String(req.body.name || '').trim().slice(0, 40);
      db.prepare('UPDATE groups SET name = ? WHERE id = ?').run(newName, g.id);
      const actor = getBasicUser(acc.username);
      insertGroupEvent(g.id, { kind: 'renamed', actor: { username: actor.username, displayName: actor.displayName, avatar: actor.avatar }, name: newName }, acc.username, presenceRegistry, roomRegistry);
      presenceRegistry?.notifyGroupsChanged?.(getGroupMemberUsernames(g.id));
    }
    res.json(getGroupDetail(g.id, acc.username, presenceRegistry));
  });

  router.post('/api/groups/:id/members', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const g = db.prepare('SELECT * FROM groups WHERE id = ?').get(req.params.id);
    if (!g) return res.status(404).json({ error: 'not-found' });
    const me = db.prepare('SELECT * FROM group_members WHERE group_id = ? AND username = ?').get(g.id, acc.username);
    if (!me) return res.status(404).json({ error: 'not-found' });

    const currentMembers = getGroupMemberUsernames(g.id);
    const currentInvites = db.prepare('SELECT username FROM group_invites WHERE group_id = ?').all(g.id).map((r) => r.username);
    const toInvite = [...new Set((Array.isArray(req.body?.usernames) ? req.body.usernames : []).map(normUser))];
    if (currentMembers.length + currentInvites.length + toInvite.length > MAX_GROUP_SIZE) {
      return res.status(400).json({ error: 'group-full' });
    }
    const now = Date.now();
    const added = [];
    for (const u of toInvite) {
      if (currentMembers.includes(u) || currentInvites.includes(u)) continue;
      if (!areFriends(acc.username, u) || isBlockedEitherWay(acc.username, u)) continue;
      db.prepare('INSERT OR IGNORE INTO group_invites (group_id, username, invited_by, created_at) VALUES (?, ?, ?, ?)').run(g.id, u, acc.username, now);
      added.push(u);
    }
    presenceRegistry?.notifyGroupsChanged?.([...currentMembers, ...added]);
    res.json(getGroupDetail(g.id, acc.username, presenceRegistry));
  });

  router.post('/api/groups/:id/invitation', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const inv = db.prepare('SELECT * FROM group_invites WHERE group_id = ? AND username = ?').get(req.params.id, acc.username);
    if (!inv) return res.status(404).json({ error: 'not-found' });
    const countRow = db.prepare('SELECT COUNT(*) AS c FROM group_members WHERE username = ?').get(acc.username);
    if (countRow.c >= MAX_GROUPS_PER_USER) return res.status(400).json({ error: 'joined-limit' });

    const now = Date.now();
    db.prepare('DELETE FROM group_invites WHERE group_id = ? AND username = ?').run(inv.group_id, acc.username);
    db.prepare('INSERT OR IGNORE INTO group_members (group_id, username, muted, last_read_id, joined_at) VALUES (?, ?, 0, 0, ?)').run(inv.group_id, acc.username, now);
    const actor = getBasicUser(acc.username);
    insertGroupEvent(inv.group_id, { kind: 'joined', actor: { username: actor.username, displayName: actor.displayName, avatar: actor.avatar } }, acc.username, presenceRegistry, roomRegistry);
    presenceRegistry?.notifyGroupsChanged?.(getGroupMemberUsernames(inv.group_id));
    res.json(getGroupDetail(inv.group_id, acc.username, presenceRegistry));
  });

  router.delete('/api/groups/:id/invitation', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    db.prepare('DELETE FROM group_invites WHERE group_id = ? AND username = ?').run(req.params.id, acc.username);
    res.json({ ok: true });
  });

  router.delete('/api/groups/:id/invites/:username', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const g = db.prepare('SELECT * FROM groups WHERE id = ?').get(req.params.id);
    if (!g) return res.status(404).json({ error: 'not-found' });
    const target = normUser(req.params.username);
    const inv = db.prepare('SELECT * FROM group_invites WHERE group_id = ? AND username = ?').get(g.id, target);
    if (inv && (g.owner === acc.username || inv.invited_by === acc.username)) {
      db.prepare('DELETE FROM group_invites WHERE group_id = ? AND username = ?').run(g.id, target);
      presenceRegistry?.notifyGroupsChanged?.([target, ...getGroupMemberUsernames(g.id)]);
    }
    res.json(getGroupDetail(g.id, acc.username, presenceRegistry));
  });

  router.delete('/api/groups/:id/members/:username', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const g = db.prepare('SELECT * FROM groups WHERE id = ?').get(req.params.id);
    if (!g) return res.status(404).json({ error: 'not-found' });
    const target = normUser(req.params.username);
    if (target !== acc.username && g.owner !== acc.username) return res.status(403).json({ error: 'not-owner' });

    const beforeMembers = getGroupMemberUsernames(g.id);
    db.prepare('DELETE FROM group_members WHERE group_id = ? AND username = ?').run(g.id, target);
    const remaining = db.prepare('SELECT username FROM group_members WHERE group_id = ? ORDER BY joined_at ASC').all(g.id).map((r) => r.username);
    if (remaining.length === 0) {
      db.prepare('DELETE FROM groups WHERE id = ?').run(g.id);
    } else {
      const actor = getBasicUser(acc.username);
      const tUser = getBasicUser(target);
      insertGroupEvent(
        g.id,
        target === acc.username
          ? { kind: 'left', actor: { username: actor.username, displayName: actor.displayName, avatar: actor.avatar } }
          : { kind: 'removed', actor: { username: actor.username, displayName: actor.displayName, avatar: actor.avatar }, target: { username: tUser.username, displayName: tUser.displayName, avatar: tUser.avatar } },
        acc.username,
        presenceRegistry,
        roomRegistry,
      );
      if (g.owner === target) {
        db.prepare('UPDATE groups SET owner = ? WHERE id = ?').run(remaining[0], g.id);
        const newOwner = getBasicUser(remaining[0]);
        insertGroupEvent(g.id, { kind: 'owner', actor: { username: newOwner.username, displayName: newOwner.displayName, avatar: newOwner.avatar } }, remaining[0], presenceRegistry, roomRegistry);
      }
    }
    presenceRegistry?.notifyGroupsChanged?.(beforeMembers);
    res.json({ ok: true });
  });

  router.delete('/api/groups/:id', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const g = db.prepare('SELECT * FROM groups WHERE id = ?').get(req.params.id);
    if (!g) return res.status(404).json({ error: 'not-found' });
    if (g.owner !== acc.username) return res.status(403).json({ error: 'not-owner' });
    const members = getGroupMemberUsernames(g.id);
    const invited = db.prepare('SELECT username FROM group_invites WHERE group_id = ?').all(g.id).map((r) => r.username);
    db.prepare('DELETE FROM groups WHERE id = ?').run(g.id);
    presenceRegistry?.notifyGroupsChanged?.([...members, ...invited]);
    res.json({ ok: true });
  });

  router.get('/api/groups/:id/messages', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const me = db.prepare('SELECT * FROM group_members WHERE group_id = ? AND username = ?').get(req.params.id, acc.username);
    if (!me) return res.status(404).json({ error: 'not-found' });

    const beforeId = req.query.before ? Number(req.query.before) : null;
    const rows = beforeId
      ? db.prepare('SELECT * FROM group_messages WHERE group_id = ? AND id < ? ORDER BY id DESC LIMIT 51').all(req.params.id, beforeId)
      : db.prepare('SELECT * FROM group_messages WHERE group_id = ? ORDER BY id DESC LIMIT 51').all(req.params.id);
    const hasMore = rows.length > 50;
    const slice = (hasMore ? rows.slice(0, 50) : rows).reverse();
    res.json({
      messages: slice.map((r) => formatGroupMessage(r, roomRegistry)),
      hasMore,
    });
  });

  router.post('/api/groups/:id/messages', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const me = db.prepare('SELECT * FROM group_members WHERE group_id = ? AND username = ?').get(req.params.id, acc.username);
    if (!me) return res.status(404).json({ error: 'not-found' });

    const text = String(req.body?.text || '').trim().slice(0, 300);
    if (!text) return res.status(400).json({ error: 'empty' });
    let replyObj = null;
    if (req.body?.replyTo) {
      const refRow = db.prepare('SELECT * FROM group_messages WHERE id = ? AND group_id = ?').get(Number(req.body.replyTo), req.params.id);
      if (refRow && !refRow.recalled) {
        const refFrom = refRow.from_user ? getBasicUser(refRow.from_user) : null;
        replyObj = {
          id: refRow.id,
          from: refFrom ? { username: refFrom.username, displayName: refFrom.displayName, avatar: refFrom.avatar } : null,
          text: String(refRow.text || '').slice(0, 100),
        };
      }
    }
    const now = Date.now();
    const info = db.prepare(
      'INSERT INTO group_messages (group_id, from_user, text, reply_to_json, sent_at) VALUES (?, ?, ?, ?, ?)',
    ).run(req.params.id, acc.username, text, replyObj ? JSON.stringify(replyObj) : null, now);
    db.prepare('UPDATE group_members SET last_read_id = ? WHERE group_id = ? AND username = ?').run(info.lastInsertRowid, req.params.id, acc.username);
    const msg = formatGroupMessage(db.prepare('SELECT * FROM group_messages WHERE id = ?').get(info.lastInsertRowid), roomRegistry);
    presenceRegistry?.deliverGroupMessage?.(getGroupMemberUsernames(req.params.id), msg);
    res.json(msg);
  });

  router.delete('/api/groups/:id/messages/:msgId', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const row = db.prepare('SELECT * FROM group_messages WHERE id = ? AND group_id = ?').get(Number(req.params.msgId), req.params.id);
    if (!row) return res.status(404).json({ error: 'not-found' });
    if (row.from_user !== acc.username) return res.status(403).json({ error: 'invalid' });
    if (Date.now() - row.sent_at > RECALL_WINDOW_MS) return res.status(400).json({ error: 'too-late' });

    db.prepare('UPDATE group_messages SET recalled = 1, text = \'\' WHERE id = ?').run(row.id);
    const msg = formatGroupMessage(db.prepare('SELECT * FROM group_messages WHERE id = ?').get(row.id), roomRegistry);
    presenceRegistry?.deliverGroupMessage?.(getGroupMemberUsernames(req.params.id), msg);
    res.json(msg);
  });

  router.post('/api/groups/:id/invite', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const me = db.prepare('SELECT * FROM group_members WHERE group_id = ? AND username = ?').get(req.params.id, acc.username);
    if (!me) return res.status(404).json({ error: 'not-found' });
    const room = roomRegistry?.get?.(req.body?.roomId);
    if (!room) return res.status(404).json({ error: 'room-not-open' });

    const now = Date.now();
    const info = db.prepare(
      'INSERT INTO group_messages (group_id, from_user, text, invite_json, sent_at) VALUES (?, ?, \'\', ?, ?)',
    ).run(req.params.id, acc.username, JSON.stringify({ gameId: room.gameId, roomId: room.roomId }), now);
    const msg = formatGroupMessage(db.prepare('SELECT * FROM group_messages WHERE id = ?').get(info.lastInsertRowid), roomRegistry);
    presenceRegistry?.deliverGroupMessage?.(getGroupMemberUsernames(req.params.id), msg);
    res.json(msg);
  });

  router.post('/api/groups/:id/read', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const last = db.prepare('SELECT MAX(id) AS m FROM group_messages WHERE group_id = ?').get(req.params.id);
    db.prepare('UPDATE group_members SET last_read_id = ? WHERE group_id = ? AND username = ?').run(last?.m || 0, req.params.id, acc.username);
    res.json({ ok: true });
  });

  router.post('/api/groups/:id/report', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    db.prepare('INSERT INTO reports (reporter, target, context, reason, note, created_at) VALUES (?, ?, \'group\', ?, ?, ?)')
      .run(acc.username, normUser(req.body?.username), String(req.body?.reason || 'other'), String(req.body?.details || ''), Date.now());
    res.json({ ok: true });
  });

  return router;
}
