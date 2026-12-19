import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { ALL_GAME_IDS } from '../../shared/src/schemas.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../data');
fs.mkdirSync(dataDir, { recursive: true });
const dbPath = process.env.DAUTRI_DB_PATH ? path.resolve(process.env.DAUTRI_DB_PATH) : path.join(dataDir, 'dautri.sqlite');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

export const db = new DatabaseSync(dbPath);
db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');

export function currentMonthKey(ts = Date.now()) {
  const d = new Date(ts + 7 * 3600 * 1000);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

export function currentDayKey(ts = Date.now()) {
  const d = new Date(ts + 7 * 3600 * 1000);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, hex] = stored.split(':');
  const test = crypto.scryptSync(password, salt, 64);
  const target = Buffer.from(hex, 'hex');
  if (test.length !== target.length) return false;
  return crypto.timingSafeEqual(test, target);
}

db.exec(`
CREATE TABLE IF NOT EXISTS accounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL DEFAULT '',
  email TEXT DEFAULT NULL,
  password_hash TEXT NOT NULL,
  bio TEXT NOT NULL DEFAULT '',
  avatar TEXT NOT NULL DEFAULT '',
  avatars_json TEXT NOT NULL DEFAULT '[]',
  showcase_json TEXT NOT NULL DEFAULT '{}',
  privacy_json TEXT NOT NULL DEFAULT '{"history":"everyone","friends":"everyone","friendRequests":"everyone","online":true,"suggestions":true}',
  xp INTEGER NOT NULL DEFAULT 0,
  email_confirmed INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS account_identities (
  account_id INTEGER NOT NULL,
  provider TEXT NOT NULL,
  provider_user_id TEXT NOT NULL,
  email TEXT DEFAULT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (provider, provider_user_id),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS oauth_link_tokens (
  token TEXT PRIMARY KEY,
  account_id INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS likes (
  liker TEXT NOT NULL,
  target TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (liker, target)
);

CREATE TABLE IF NOT EXISTS blocks (
  blocker TEXT NOT NULL,
  blocked TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (blocker, blocked)
);

CREATE TABLE IF NOT EXISTS reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter TEXT NOT NULL,
  target TEXT NOT NULL,
  context TEXT NOT NULL DEFAULT 'profile',
  reason TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS groups (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  owner TEXT NOT NULL,
  invite_code TEXT DEFAULT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS group_members (
  group_id TEXT NOT NULL,
  username TEXT NOT NULL,
  muted INTEGER NOT NULL DEFAULT 0,
  last_read_id INTEGER NOT NULL DEFAULT 0,
  joined_at INTEGER NOT NULL,
  PRIMARY KEY (group_id, username),
  FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS group_invites (
  group_id TEXT NOT NULL,
  username TEXT NOT NULL,
  invited_by TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (group_id, username),
  FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS group_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  group_id TEXT NOT NULL,
  from_user TEXT DEFAULT NULL,
  text TEXT NOT NULL DEFAULT '',
  reply_to_json TEXT DEFAULT NULL,
  invite_json TEXT DEFAULT NULL,
  event_json TEXT DEFAULT NULL,
  recalled INTEGER NOT NULL DEFAULT 0,
  sent_at INTEGER NOT NULL,
  FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  account_id INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ratings (
  username TEXT NOT NULL,
  game_id TEXT NOT NULL,
  month_key TEXT NOT NULL,
  rating REAL NOT NULL DEFAULT 1000,
  games INTEGER NOT NULL DEFAULT 0,
  wins INTEGER NOT NULL DEFAULT 0,
  losses INTEGER NOT NULL DEFAULT 0,
  draws INTEGER NOT NULL DEFAULT 0,
  best_rating REAL NOT NULL DEFAULT 1000,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (username, game_id, month_key)
);

CREATE TABLE IF NOT EXISTS rating_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  game_id TEXT NOT NULL,
  before_rating REAL NOT NULL,
  after_rating REAL NOT NULL,
  outcome TEXT NOT NULL,
  at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS matches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  room_id TEXT NOT NULL,
  ranked INTEGER NOT NULL DEFAULT 0,
  winner TEXT NOT NULL DEFAULT '',
  reason TEXT NOT NULL DEFAULT '',
  players_json TEXT NOT NULL,
  started_at INTEGER NOT NULL,
  ended_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS daily_runs (
  username TEXT NOT NULL,
  game_id TEXT NOT NULL,
  day_key TEXT NOT NULL,
  attempt INTEGER NOT NULL DEFAULT 1,
  score INTEGER NOT NULL DEFAULT 0,
  won INTEGER NOT NULL DEFAULT 0,
  hp INTEGER NOT NULL DEFAULT 0,
  cards_left INTEGER NOT NULL DEFAULT 0,
  state_json TEXT NOT NULL DEFAULT '{}',
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (username, game_id, day_key, attempt)
);

CREATE TABLE IF NOT EXISTS bat_tran_bests (
  username TEXT NOT NULL,
  mode INTEGER NOT NULL,
  month_key TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (username, mode, month_key)
);

CREATE TABLE IF NOT EXISTS friendships (
  user_a TEXT NOT NULL,
  user_b TEXT NOT NULL,
  status TEXT NOT NULL,
  requester TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_a, user_b)
);

CREATE TABLE IF NOT EXISTS dms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  from_user TEXT NOT NULL,
  to_user TEXT NOT NULL,
  text TEXT NOT NULL DEFAULT '',
  reply_to_json TEXT DEFAULT NULL,
  invite_json TEXT DEFAULT NULL,
  recalled INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  read_at INTEGER DEFAULT NULL
);

CREATE TABLE IF NOT EXISTS notices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL,
  pinned INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  actions_json TEXT NOT NULL DEFAULT '[]',
  posted_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS global_chat (
  id TEXT PRIMARY KEY,
  author_json TEXT NOT NULL,
  text TEXT NOT NULL,
  reply_to_json TEXT DEFAULT NULL,
  room_json TEXT DEFAULT NULL,
  sent_at INTEGER NOT NULL
);
`);

// Safe migrations for existing local SQLite databases
for (const sql of [
  'ALTER TABLE dms ADD COLUMN reply_to_json TEXT DEFAULT NULL',
  'ALTER TABLE dms ADD COLUMN recalled INTEGER NOT NULL DEFAULT 0',
]) {
  try { db.exec(sql); } catch {}
}

function seedInitialData() {
  const countRow = db.prepare('SELECT COUNT(*) AS c FROM accounts').get();
  if (countRow.c > 0) return;

  const now = Date.now();
  const month = currentMonthKey(now);
  const today = currentDayKey(now);
  const seedUsers = [
    ['phungvancuong', 'Phùng Văn Cương', 6800, 'px2.deffbffffffffeff8a0096c7006143ff93b700794dc7ff9d00504500c285fff2d8ffadbdffc6a9000000273c0083e1ffffdec4004d51b0785000ad6353ff93.AAAAAAAIQhCEIQhCEQghAAAAAAAAAAAAAAhCEIQhCEIRCCEAAAAAAAAAAAAhCEIQhCEIRCCEIRCAAA'],
    ['linh_caro', 'Linh Caro', 3920, 'px2.00000022d3eeffffff.AEQhCEIQhCEIIAACIQhCEIQhBAAAQiEIQhCEIQggAEARCEIQhCCAIABAEQhCEIQhCCAAQgCIQhCEEAQgAEIAiEIQhCEIIABEEARCEIIAiCAARBAEQhC'],
    ['minh_chess', 'Minh Đại Sư', 5200, ''],
    ['tieuholy', 'Tiểu Hồ Ly', 3100, 'px2.ffffff000000c40a0afacc15fb923c0042083b3a4a0d63094001015200008b8aa0630303.AAAAAAAIggCEIQhCEARhAAAAAAAAAAAAIRCCAAAhCEAA'],
    ['hoang_tuong', 'Hoàng Tướng', 2840, ''],
    ['cr7goat', 'CR7 Hải Phòng', 2400, ''],
    ['bao_anh', 'Bảo Anh', 1950, ''],
    ['tuan_kiet', 'Tuấn Kiệt', 1750, ''],
    ['homerhp', 'Homer HP', 6100, ''],
    ['khanh_van', 'Khánh Vân', 1420, ''],
  ];

  const insAcc = db.prepare(`
    INSERT INTO accounts (username, display_name, email, password_hash, bio, avatar, xp, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insRat = db.prepare(`
    INSERT OR IGNORE INTO ratings (username, game_id, month_key, rating, games, wins, losses, draws, best_rating, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insDaily = db.prepare(`
    INSERT OR IGNORE INTO daily_runs (username, game_id, day_key, attempt, score, won, hp, cards_left, state_json, updated_at)
    VALUES (?, ?, ?, 1, ?, ?, ?, ?, '{}', ?)
  `);
  const insBtBest = db.prepare(`
    INSERT OR IGNORE INTO bat_tran_bests (username, mode, month_key, score, updated_at)
    VALUES (?, ?, ?, ?, ?)
  `);

  const hash = hashPassword('dautri123');
  const rankedGames = ALL_GAME_IDS.filter((g) => ['chess', 'co-tuong', 'caro', 'battleship', 'bowling'].includes(g));

  seedUsers.forEach(([username, displayName, xp, avatar], idx) => {
    insAcc.run(username, displayName, `${username}@local.dautri`, hash, `Cao thủ Đấu Trí #${idx + 1}`, avatar, xp, now - idx * 86400000);
    for (const g of rankedGames) {
      const rating = Math.round(1320 - idx * 28 + ((g.length * 17 + idx * 13) % 45));
      const wins = 14 - idx;
      const losses = 4 + (idx % 5);
      insRat.run(username, g, month, rating, wins + losses, wins, losses, idx % 2, rating + 18, now - idx * 3600000);
    }
    insDaily.run(username, 'scoundrel', today, 22 - idx, idx < 3 ? 1 : 0, idx < 3 ? 18 - idx : 0, idx < 3 ? 0 : idx + 2, now);
    insDaily.run(username, 'bat-tran', today, 4200 - idx * 310, 1, 0, 0, now);
    insBtBest.run(username, 180, month, 4800 - idx * 340, now);
    insBtBest.run(username, 0, month, 12500 - idx * 920, now);
  });

  db.prepare(`
    INSERT INTO notices (kind, pinned, title, body, actions_json, posted_at)
    VALUES (?, ?, ?, ?, '[]', ?)
  `).run(
    'update',
    1,
    'Chào mừng đến với Retro Multiplayer Arcade',
    'Đầy đủ trò chơi đối kháng trực tuyến, hỗ trợ ghép trận nhiều tab, đăng nhập Google và đấu với Bot AI!',
    new Date(now).toISOString(),
  );
}

seedInitialData();

function seedGlobalChatIfEmpty() {
  const row = db.prepare('SELECT COUNT(*) AS c FROM global_chat').get();
  if (row.c > 0) return;
  const now = Date.now();
  const insChat = db.prepare(`
    INSERT INTO global_chat (id, author_json, text, reply_to_json, room_json, sent_at)
    VALUES (?, ?, ?, NULL, NULL, ?)
  `);
  insChat.run(
    'seed-chat-1',
    JSON.stringify({ username: 'phungvancuong', name: 'Phùng Văn Cương', avatar: 'px2.deffbffffffffeff8a0096c7006143ff93b700794dc7ff9d00504500c285fff2d8ffadbdffc6a9000000273c0083e1ffffdec4004d51b0785000ad6353ff93.AAAAAAAIQhCEIQhCEQghAAAAAAAAAAAAAAhCEIQhCEIRCCEAAAAAAAAAAAAhCEIQhCEIRCCEIRCAAA', level: 6 }),
    'Chào mừng mọi người đến với sân chơi của Phùng Văn Cương! Có ai giao lưu Cờ Caro hay Cờ Vua không?',
    now - 180000,
  );
  insChat.run(
    'seed-chat-2',
    JSON.stringify({ username: 'linh_caro', name: 'Linh Caro', avatar: 'px2.00000022d3eeffffff.AEQhCEIQhCEIIAACIQhCEIQhBAAAQiEIQhCEIQggAEARCEIQhCCAIABAEQhCEIQhCCAAQgCIQhCEEAQgAEIAiEIQhCEIIABEEARCEIIAiCAARBAEQhC', level: 4 }),
    'Sẵn sàng! Vừa làm xong ván Bowling 210 điểm luôn nè.',
    now - 90000,
  );
  insChat.run(
    'seed-chat-3',
    JSON.stringify({ username: 'minh_chess', name: 'Minh Đại Sư', avatar: '', level: 5 }),
    'Cờ Tướng với Bát Trận hôm nay đánh rất cuốn, chúc anh em leo top vui vẻ!',
    now - 30000,
  );
}

seedGlobalChatIfEmpty();

export function xpToLevel(xp) {
  let lvl = 1;
  let rem = Math.max(0, Math.floor(xp || 0));
  while (lvl < 20) {
    const req = 300 + 150 * (lvl - 1) + 15 * (lvl - 1) * (lvl - 1);
    if (rem < req) break;
    rem -= req;
    lvl += 1;
  }
  return xp > 0 ? lvl : 0;
}

export function getAccountByToken(token) {
  if (!token) return null;
  const row = db.prepare(`
    SELECT a.* FROM sessions s
    JOIN accounts a ON a.id = s.account_id
    WHERE s.token = ? AND s.expires_at > ?
  `).get(token, Date.now());
  return row || null;
}

export const DEFAULT_PRIVACY = {
  history: 'everyone',
  friends: 'everyone',
  friendRequests: 'everyone',
  online: true,
  suggestions: true,
};

export function parsePrivacy(raw) {
  let obj = {};
  try { obj = JSON.parse(raw || '{}') || {}; } catch {}
  const allowScope = (v) => (v === 'everyone' || v === 'friends' || v === 'self' ? v : 'everyone');
  return {
    history: allowScope(obj.history),
    friends: allowScope(obj.friends),
    friendRequests: obj.friendRequests === 'nobody' ? 'nobody' : 'everyone',
    online: obj.online !== false,
    suggestions: obj.suggestions !== false,
  };
}

export function parseAvatars(raw) {
  let parsed = null;
  try { parsed = JSON.parse(raw || 'null'); } catch {}
  if (parsed && !Array.isArray(parsed) && typeof parsed === 'object') {
    const saved = Array.isArray(parsed.saved) ? parsed.saved.slice(0, 3) : [];
    while (saved.length < 3) saved.push(null);
    return { previous: parsed.previous || null, saved: saved.map((x) => (typeof x === 'string' && x ? x : null)) };
  }
  const arr = Array.isArray(parsed) ? parsed : [];
  const saved = [arr[1] || arr[0] || null, arr[2] || null, arr[3] || null].map((x) => (typeof x === 'string' && x ? x : null));
  return { previous: typeof arr[0] === 'string' && arr[0] ? arr[0] : null, saved };
}

export function formatShowcases(raw) {
  let parsed = {};
  try { parsed = JSON.parse(raw || '{}') || {}; } catch {}
  if (Array.isArray(parsed)) return parsed;
  return Object.entries(parsed).map(([eventId, data]) => ({
    eventId,
    ...(data && typeof data === 'object' ? data : {}),
  }));
}

export function areFriends(u1, u2) {
  if (!u1 || !u2 || u1 === u2) return false;
  const [a, b] = [u1, u2].sort();
  const row = db.prepare('SELECT status FROM friendships WHERE user_a = ? AND user_b = ?').get(a, b);
  return row?.status === 'accepted';
}

export function formatAuthUser(row) {
  if (!row) return null;
  const hasPassword = Boolean(row.password_hash);
  return {
    id: String(row.id),
    username: row.username,
    displayName: row.display_name || row.username,
    email: row.email || null,
    avatar: row.avatar || '',
    bio: row.bio || '',
    xp: row.xp || 0,
    level: xpToLevel(row.xp || 0),
    usernameChangeable: true,
    hasPassword,
    recovery: false,
    emailConfirmed: Boolean(row.email_confirmed),
    vouchedEmail:
      row.email && row.email_confirmed && !String(row.email).endsWith('@local.dautri')
        ? row.email
        : null,
    profileNotice: null,
    profileLocked: null,
    warning: null,
  };
}

export function awardMatchOutcome({ gameId, roomId, ranked = false, winner = '', reason = '', startedAt, participants }) {
  const now = Date.now();
  const month = currentMonthKey(now);
  db.prepare(`
    INSERT INTO matches (game_id, room_id, ranked, winner, reason, players_json, started_at, ended_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(gameId, roomId, ranked ? 1 : 0, winner || '', reason || '', JSON.stringify(participants), startedAt || now, now);

  const ratingChanges = {};
  const levelResults = {};

  // Update XP for registered users
  for (const p of participants) {
    if (!p.username) continue;
    const acc = db.prepare('SELECT id, xp FROM accounts WHERE username = ?').get(p.username);
    if (!acc) continue;
    const beforeXp = acc.xp || 0;
    const gainedXp = p.outcome === 'won' ? 65 : p.outcome === 'drew' ? 35 : p.left ? 0 : 25;
    const afterXp = beforeXp + gainedXp;
    db.prepare('UPDATE accounts SET xp = ? WHERE id = ?').run(afterXp, acc.id);
    levelResults[p.seat] = {
      before: beforeXp,
      after: afterXp,
      beforeLevel: xpToLevel(beforeXp),
      afterLevel: xpToLevel(afterXp),
    };
  }

  // Update Elo if ranked & 2 rated participants
  const ratedParts = participants.filter((p) => p.username && !p.isBot);
  if (ranked && ratedParts.length === 2) {
    const [p1, p2] = ratedParts;
    const getOrCreateRating = (u) => {
      let r = db.prepare('SELECT * FROM ratings WHERE username = ? AND game_id = ? AND month_key = ?').get(u, gameId, month);
      if (!r) {
        db.prepare('INSERT INTO ratings (username, game_id, month_key, rating, games, wins, losses, draws, best_rating, updated_at) VALUES (?, ?, ?, 1000, 0, 0, 0, 0, 1000, ?)')
          .run(u, gameId, month, now);
        r = { rating: 1000, games: 0, wins: 0, losses: 0, draws: 0, best_rating: 1000 };
      }
      return r;
    };
    const r1 = getOrCreateRating(p1.username);
    const r2 = getOrCreateRating(p2.username);
    const e1 = 1 / (1 + Math.pow(10, (r2.rating - r1.rating) / 400));
    const e2 = 1 - e1;
    const s1 = p1.outcome === 'won' ? 1 : p1.outcome === 'drew' ? 0.5 : 0;
    const s2 = p2.outcome === 'won' ? 1 : p2.outcome === 'drew' ? 0.5 : 0;
    const K = 32;
    const next1 = Math.max(100, r1.rating + K * (s1 - e1));
    const next2 = Math.max(100, r2.rating + K * (s2 - e2));

    const save = (p, prev, next) => {
      db.prepare(`
        UPDATE ratings SET rating = ?, games = games + 1,
          wins = wins + ?, losses = losses + ?, draws = draws + ?,
          best_rating = MAX(best_rating, ?), updated_at = ?
        WHERE username = ? AND game_id = ? AND month_key = ?
      `).run(
        next,
        p.outcome === 'won' ? 1 : 0,
        p.outcome === 'lost' ? 1 : 0,
        p.outcome === 'drew' ? 1 : 0,
        next,
        now,
        p.username,
        gameId,
        month,
      );
      db.prepare('INSERT INTO rating_history (username, game_id, before_rating, after_rating, outcome, at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(p.username, gameId, prev.rating, next, p.outcome, now);
      ratingChanges[p.seat] = { before: prev.rating, after: next };
    };
    save(p1, r1, next1);
    save(p2, r2, next2);
  }

  return { ratingChanges, levelResults };
}

export function saveDailyScore(dayKey, username, _name, score, won, _seed, gameId = 'scoundrel') {
  if (!username || !dayKey) return;
  const now = Date.now();
  const existing = db.prepare(
    'SELECT COUNT(*) AS cnt FROM daily_runs WHERE username = ? AND game_id = ? AND day_key = ?',
  ).get(username, gameId, dayKey);
  const attempt = (existing?.cnt || 0) + 1;
  db.prepare(`
    INSERT OR REPLACE INTO daily_runs (username, game_id, day_key, attempt, score, won, hp, cards_left, state_json, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, 0, 0, '{}', ?)
  `).run(username, gameId, dayKey, attempt, Math.round(score || 0), won ? 1 : 0, now);
}
