import crypto from 'node:crypto';
import express from 'express';
import {
  db,
  hashPassword,
  verifyPassword,
  getAccountByToken,
  formatAuthUser,
  parsePrivacy,
  parseAvatars,
  formatShowcases,
  xpToLevel,
} from './db.js';

const USERNAME_RE = /^[a-z0-9_.]{3,15}$/;
const RESERVED = new Set(['admin', 'administrator', 'dautri', 'guest', 'mod', 'moderator', 'root', 'support', 'system']);

const oauthStates = new Map(); // state -> { createdAt, linkAccountId, redirectUri, openerOrigin }

function extractBearer(req) {
  const hdr = req.headers.authorization || '';
  if (hdr.startsWith('Bearer ')) return hdr.slice(7).trim();
  return null;
}

function validUsername(raw) {
  if (typeof raw !== 'string') return null;
  const u = raw.trim().replace(/^@/, '').toLowerCase();
  if (!USERNAME_RE.test(u) || u.startsWith('.') || u.endsWith('.') || u.includes('..') || RESERVED.has(u)) {
    return null;
  }
  return u;
}

function slugUsernameFromEmail(email, name) {
  const base = String(email || name || 'player')
    .split('@')[0]
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_.]/g, '')
    .replace(/^\.+|\.+$/g, '')
    .replace(/\.{2,}/g, '.')
    .slice(0, 11) || 'player';
  let candidate = base.length < 3 ? `${base}123` : base;
  if (RESERVED.has(candidate)) candidate = `u_${candidate}`.slice(0, 15);
  let i = 1;
  while (db.prepare('SELECT 1 FROM accounts WHERE username = ?').get(candidate)) {
    const suffix = String(i++);
    candidate = `${base.slice(0, Math.max(3, 15 - suffix.length))}${suffix}`;
  }
  return candidate;
}

export function createSession(accountId) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const now = Date.now();
  const payload = Buffer.from(JSON.stringify({ id: String(accountId), iat: Math.floor(now / 1000) })).toString('base64url');
  const sig = crypto.randomBytes(24).toString('base64url');
  const token = `${header}.${payload}.${sig}`;
  const expiresAt = now + 90 * 24 * 3600 * 1000;
  db.prepare('INSERT INTO sessions (token, account_id, created_at, expires_at) VALUES (?, ?, ?, ?)').run(token, accountId, now, expiresAt);
  return token;
}

function googleConfigured() {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}

function getRedirectUri(req) {
  const configured = process.env.GOOGLE_REDIRECT_URI || '';
  const host = req.get('host') || '127.0.0.1:2567';
  const proto = req.get('x-forwarded-proto') || req.protocol || 'http';
  // Prefer request host when running locally so localhost vs 127.0.0.1 postMessage origins match cleanly
  if (host.startsWith('localhost') || host.startsWith('127.0.0.1')) {
    return `${proto}://${host}/auth/google/callback`;
  }
  return configured || `${proto}://${host}/auth/google/callback`;
}

function listIdentityProviders(accountId) {
  return db
    .prepare('SELECT provider FROM account_identities WHERE account_id = ? ORDER BY created_at ASC')
    .all(accountId)
    .map((r) => r.provider);
}

function sendPopupHtml(res, payload) {
  const normalized = payload?.error && payload.user === undefined && payload.token === undefined
    ? { ...payload, user: null, token: null }
    : payload;
  const safeJson = JSON.stringify(normalized).replace(/</g, '\\u003c');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!doctype html>
<html lang="vi">
<head><meta charset="utf-8"><title>Đăng nhập Google</title></head>
<body style="background:#12151f;color:#fdf5ea;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0">
<p id="status">Đang hoàn tất đăng nhập…</p>
<script>
(function(){
  var data = ${safeJson};
  try {
    if (window.opener && !window.opener.closed) {
      window.opener.postMessage(data, window.location.origin);
    }
  } catch (e) {
    try { window.opener && window.opener.postMessage(data, '*'); } catch (_) {}
  }
  if (data.error) {
    document.getElementById('status').textContent = 'Đăng nhập thất bại: ' + data.error;
    setTimeout(function(){ window.close(); }, 1800);
  } else {
    window.close();
  }
})();
</script>
</body>
</html>`);
}

function formatHistoryResponse(username, query) {
  const gameFilter = typeof query.game === 'string' && query.game ? query.game : null;
  const beforeTs = query.before ? Date.parse(String(query.before)) : NaN;
  const limit = 20;
  const rows = db.prepare('SELECT * FROM matches ORDER BY ended_at DESC LIMIT 200').all();
  const matches = [];
  for (const m of rows) {
    if (gameFilter && m.game_id !== gameFilter) continue;
    if (Number.isFinite(beforeTs) && m.ended_at >= beforeTs) continue;
    let ps = [];
    try { ps = JSON.parse(m.players_json || '[]'); } catch {}
    const me = ps.find((p) => p.username === username);
    if (!me) continue;
    matches.push({
      id: m.id,
      gameId: m.game_id,
      roomId: m.room_id,
      ranked: Boolean(m.ranked),
      isPublic: true,
      outcome: me.outcome || 'played',
      left: Boolean(me.left),
      result: m.reason || null,
      startedAt: new Date(m.started_at).toISOString(),
      endedAt: new Date(m.ended_at).toISOString(),
      players: ps.map((p) => ({
        username: p.username || null,
        displayName: p.name || p.username || 'Người chơi',
        avatar: p.avatar || null,
        seat: p.seat || '',
        outcome: p.outcome || 'played',
        left: Boolean(p.left),
        bot: Boolean(p.isBot),
      })),
    });
    if (matches.length >= limit + 1) break;
  }
  const hasMore = matches.length > limit;
  return {
    matches: hasMore ? matches.slice(0, limit) : matches,
    hasMore,
    capped: false,
    hidden: false,
  };
}

export function formatPasswordStatus(acc) {
  const realEmail =
    acc.email && !String(acc.email).endsWith('@local.dautri') ? acc.email : null;
  return {
    username: acc.username,
    email: realEmail,
    emailConfirmed: Boolean(acc.email_confirmed),
    vouchedEmail: realEmail && acc.email_confirmed ? realEmail : null,
    hasPassword: Boolean(acc.password_hash),
    recovery: false,
  };
}

export function createAuthRouter() {
  const router = express.Router();

  router.get('/api/account/providers', (_req, res) => {
    res.json({
      providers: googleConfigured() ? ['google'] : [],
      native: [],
      appleWeb: null,
      password: { recovery: false, captcha: null },
    });
  });

  // Google OAuth 2.0 popup initiation (supports both sign-in and account linking via ?token=...)
  router.get('/auth/provider/google', (req, res) => {
    if (!googleConfigured()) {
      return sendPopupHtml(res, { error: 'google-not-configured', user: null, token: null });
    }
    const now = Date.now();
    for (const [k, v] of oauthStates.entries()) {
      if (now - v.createdAt > 10 * 60 * 1000) oauthStates.delete(k);
    }

    let linkAccountId = null;
    const linkToken = typeof req.query.token === 'string' ? req.query.token : '';
    if (linkToken) {
      const lt = db
        .prepare('SELECT account_id, expires_at FROM oauth_link_tokens WHERE token = ?')
        .get(linkToken);
      if (!lt || lt.expires_at < now) {
        return sendPopupHtml(res, { error: 'link-expired', link: { error: 'link-expired' }, user: null, token: null });
      }
      db.prepare('DELETE FROM oauth_link_tokens WHERE token = ?').run(linkToken);
      linkAccountId = lt.account_id;
    }

    const redirectUri = getRedirectUri(req);
    const state = crypto.randomBytes(24).toString('base64url');
    oauthStates.set(state, { createdAt: now, linkAccountId, redirectUri });

    const params = new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: 'openid email profile',
      state,
      prompt: 'select_account',
      access_type: 'online',
    });
    res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
  });

  // Google OAuth 2.0 callback
  router.get('/auth/google/callback', async (req, res) => {
    const { code, state, error } = req.query;
    if (error) {
      return sendPopupHtml(res, { error: String(error), user: null, token: null });
    }
    const entry = typeof state === 'string' ? oauthStates.get(state) : null;
    if (typeof state === 'string') oauthStates.delete(state);
    if (!entry || !code || Date.now() - entry.createdAt > 10 * 60 * 1000) {
      return sendPopupHtml(res, { error: 'invalid-oauth-state', user: null, token: null });
    }

    try {
      const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          code: String(code),
          client_id: process.env.GOOGLE_CLIENT_ID,
          client_secret: process.env.GOOGLE_CLIENT_SECRET,
          redirect_uri: entry.redirectUri,
          grant_type: 'authorization_code',
        }),
      });
      const tokenJson = await tokenRes.json();
      if (!tokenRes.ok || !tokenJson.access_token) {
        return sendPopupHtml(res, { error: 'token-exchange-failed', user: null, token: null });
      }

      const infoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${tokenJson.access_token}` },
      });
      const info = await infoRes.json();
      if (!infoRes.ok || !info.sub) {
        return sendPopupHtml(res, { error: 'userinfo-failed', user: null, token: null });
      }

      const sub = String(info.sub);
      const email = typeof info.email === 'string' ? info.email.trim().toLowerCase() : null;
      const displayName = typeof info.name === 'string' && info.name.trim() ? info.name.trim().slice(0, 20) : '';
      const now = Date.now();

      const existingIdentity = db
        .prepare('SELECT account_id FROM account_identities WHERE provider = ? AND provider_user_id = ?')
        .get('google', sub);

      let acc = null;
      let linkResult = undefined;

      if (entry.linkAccountId) {
        const currentAcc = db.prepare('SELECT * FROM accounts WHERE id = ?').get(entry.linkAccountId);
        if (!currentAcc) {
          return sendPopupHtml(res, { error: 'account-not-found', link: { error: 'link-expired' }, user: null, token: null });
        }
        if (existingIdentity && existingIdentity.account_id !== currentAcc.id) {
          const otherAcc = db.prepare('SELECT username FROM accounts WHERE id = ?').get(existingIdentity.account_id);
          return sendPopupHtml(res, {
            error: 'already-linked',
            link: { error: 'provider-taken', username: otherAcc?.username || null },
            user: null,
            token: null,
          });
        }
        if (!existingIdentity) {
          db.prepare('INSERT INTO account_identities (account_id, provider, provider_user_id, email, created_at) VALUES (?, ?, ?, ?, ?)')
            .run(currentAcc.id, 'google', sub, email, now);
        }
        if (!currentAcc.email && email) {
          db.prepare('UPDATE accounts SET email = ?, email_confirmed = 1 WHERE id = ?').run(email, currentAcc.id);
        }
        acc = db.prepare('SELECT * FROM accounts WHERE id = ?').get(currentAcc.id);
        linkResult = { outcome: 'linked' };
      } else if (existingIdentity) {
        acc = db.prepare('SELECT * FROM accounts WHERE id = ?').get(existingIdentity.account_id);
      } else if (email) {
        const byEmail = db.prepare('SELECT * FROM accounts WHERE LOWER(email) = ?').get(email);
        if (byEmail) {
          db.prepare('INSERT OR IGNORE INTO account_identities (account_id, provider, provider_user_id, email, created_at) VALUES (?, ?, ?, ?, ?)')
            .run(byEmail.id, 'google', sub, email, now);
          db.prepare('UPDATE accounts SET email_confirmed = 1 WHERE id = ?').run(byEmail.id);
          acc = db.prepare('SELECT * FROM accounts WHERE id = ?').get(byEmail.id);
        }
      }

      if (!acc) {
        const username = slugUsernameFromEmail(email, displayName);
        const ins = db.prepare(`
          INSERT INTO accounts (username, display_name, email, password_hash, bio, avatar, xp, email_confirmed, created_at)
          VALUES (?, ?, ?, '', '', '', 0, 1, ?)
        `).run(username, displayName || username, email, now);
        db.prepare('INSERT INTO account_identities (account_id, provider, provider_user_id, email, created_at) VALUES (?, ?, ?, ?, ?)')
          .run(ins.lastInsertRowid, 'google', sub, email, now);
        acc = db.prepare('SELECT * FROM accounts WHERE id = ?').get(ins.lastInsertRowid);
      }

      const token = createSession(acc.id);
      sendPopupHtml(res, {
        token,
        user: formatAuthUser(acc),
        ...(linkResult ? { link: linkResult } : {}),
      });
    } catch (err) {
      console.error('[google-oauth] callback error:', err);
      sendPopupHtml(res, { error: 'oauth-failed', user: null, token: null });
    }
  });

  router.get('/auth/userdata', (req, res) => {
    const token = extractBearer(req);
    const acc = getAccountByToken(token);
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    res.json({ user: formatAuthUser(acc) });
  });

  router.get('/auth/password/username/:username', (req, res) => {
    const u = validUsername(req.params.username);
    if (!u) return res.status(400).json({ error: 'invalid-username' });
    const exists = db.prepare('SELECT 1 FROM accounts WHERE username = ?').get(u);
    res.json({ available: !exists });
  });

  router.get('/api/account/username/:username', (req, res) => {
    const u = validUsername(req.params.username);
    if (!u) return res.status(400).json({ error: 'invalid-username' });
    const exists = db.prepare('SELECT 1 FROM accounts WHERE username = ?').get(u);
    res.json({ available: !exists });
  });

  router.post('/auth/password/register', (req, res) => {
    const { username: rawU, password, displayName, email } = req.body || {};
    const u = validUsername(rawU);
    if (!u) return res.status(400).json({ error: 'invalid-username' });
    if (typeof password !== 'string' || password.length < 8 || password.length > 72) {
      return res.status(400).json({ error: 'invalid-password' });
    }
    const existing = db.prepare('SELECT id FROM accounts WHERE username = ?').get(u);
    if (existing) return res.status(409).json({ error: 'username-taken' });

    const now = Date.now();
    const passHash = hashPassword(password);
    const dName = typeof displayName === 'string' && displayName.trim() ? displayName.trim().slice(0, 20) : u;
    const mail = typeof email === 'string' && email.includes('@') ? email.trim().toLowerCase() : null;
    const info = db.prepare(`
      INSERT INTO accounts (username, display_name, email, password_hash, bio, avatar, xp, email_confirmed, created_at)
      VALUES (?, ?, ?, ?, '', '', 0, 1, ?)
    `).run(u, dName, mail, passHash, now);

    const acc = db.prepare('SELECT * FROM accounts WHERE id = ?').get(info.lastInsertRowid);
    const token = createSession(acc.id);
    res.json({ token, user: formatAuthUser(acc) });
  });

  router.post('/auth/password/sign-in', (req, res) => {
    const { login, username, password } = req.body || {};
    const key = String(login || username || '').trim().toLowerCase();
    if (!key || typeof password !== 'string') {
      return res.status(400).json({ error: 'wrong-credentials' });
    }
    const acc = db.prepare('SELECT * FROM accounts WHERE username = ? OR LOWER(email) = ?').get(key, key);
    if (!acc || !acc.password_hash || !verifyPassword(password, acc.password_hash)) {
      return res.status(401).json({ error: 'wrong-credentials' });
    }
    const token = createSession(acc.id);
    res.json({ token, user: formatAuthUser(acc) });
  });

  router.post('/auth/password/forgot', (_req, res) => res.json({ ok: true }));
  router.post('/auth/password/reset', (_req, res) => res.status(400).json({ error: 'reset-disabled' }));
  router.post('/auth/password/confirm-email', (_req, res) => res.json({ ok: true }));

  router.post('/api/account/session', (req, res) => {
    const reqToken = extractBearer(req);
    const acc = getAccountByToken(reqToken);
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const expiresAt = Date.now() + 90 * 24 * 3600 * 1000;
    db.prepare('UPDATE sessions SET expires_at = ? WHERE token = ?').run(expiresAt, reqToken);
    res.json({ ok: true, token: reqToken, user: formatAuthUser(acc) });
  });

  router.get('/api/account/standing', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.json({ suspended: null, warning: null });
    res.json({ suspended: null, warning: null, level: xpToLevel(acc.xp) });
  });

  router.delete('/api/account/profile-notice', (_req, res) => res.json({ ok: true }));
  router.delete('/api/account/warning', (_req, res) => res.json({ ok: true }));

  router.get('/api/account/identities', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    res.json({ identities: listIdentityProviders(acc.id) });
  });

  router.post('/api/account/identities/link-token', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const linkToken = crypto.randomBytes(24).toString('base64url');
    db.prepare('INSERT INTO oauth_link_tokens (token, account_id, expires_at) VALUES (?, ?, ?)')
      .run(linkToken, acc.id, Date.now() + 10 * 60 * 1000);
    res.json({ linkToken });
  });

  router.delete('/api/account/identities/:provider', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const provider = req.params.provider;
    const providers = listIdentityProviders(acc.id);
    if (!acc.password_hash && providers.length <= 1) {
      return res.status(409).json({ error: 'last-method' });
    }
    db.prepare('DELETE FROM account_identities WHERE account_id = ? AND provider = ?').run(acc.id, provider);
    res.json({ identities: listIdentityProviders(acc.id) });
  });

  router.get('/api/account/password', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    res.json(formatPasswordStatus(acc));
  });

  router.put('/api/account/password', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const { currentPassword, newPassword, password } = req.body || {};
    const nextPw = typeof password === 'string' ? password : newPassword;
    if (acc.password_hash && currentPassword !== undefined && !verifyPassword(currentPassword, acc.password_hash)) {
      return res.status(400).json({ error: 'wrong-password' });
    }
    if (typeof nextPw !== 'string' || nextPw.length < 8 || nextPw.length > 72) {
      return res.status(400).json({ error: 'invalid-password' });
    }
    const reqToken = extractBearer(req);
    db.prepare('UPDATE accounts SET password_hash = ? WHERE id = ?').run(hashPassword(nextPw), acc.id);
    // Sign out other sessions, keep current device session valid
    db.prepare('DELETE FROM sessions WHERE account_id = ? AND token != ?').run(acc.id, reqToken);
    const updated = db.prepare('SELECT * FROM accounts WHERE id = ?').get(acc.id);
    res.json({ ...formatPasswordStatus(updated), ok: true, token: reqToken });
  });

  router.delete('/api/account/password', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    if (listIdentityProviders(acc.id).length === 0) {
      return res.status(409).json({ error: 'last-method' });
    }
    db.prepare('UPDATE accounts SET password_hash = \'\' WHERE id = ?').run(acc.id);
    const updated = db.prepare('SELECT * FROM accounts WHERE id = ?').get(acc.id);
    res.json(formatPasswordStatus(updated));
  });

  router.patch('/api/account/profile', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const { displayName, bio, username, avatar } = req.body || {};
    if (typeof displayName === 'string') {
      db.prepare('UPDATE accounts SET display_name = ? WHERE id = ?').run(displayName.trim().slice(0, 20), acc.id);
    }
    if (typeof bio === 'string') {
      db.prepare('UPDATE accounts SET bio = ? WHERE id = ?').run(bio.trim().slice(0, 160), acc.id);
    }
    if (typeof avatar === 'string' && avatar !== acc.avatar) {
      const store = parseAvatars(acc.avatars_json);
      if (acc.avatar) store.previous = acc.avatar;
      db.prepare('UPDATE accounts SET avatar = ?, avatars_json = ? WHERE id = ?')
        .run(avatar, JSON.stringify(store), acc.id);
    }
    if (typeof username === 'string') {
      const u = validUsername(username);
      if (!u) return res.status(400).json({ error: 'invalid-username' });
      const clash = db.prepare('SELECT id FROM accounts WHERE username = ? AND id != ?').get(u, acc.id);
      if (clash) return res.status(409).json({ error: 'username-taken' });
      if (u !== acc.username) {
        const old = acc.username;
        db.prepare('UPDATE accounts SET username = ? WHERE id = ?').run(u, acc.id);
        db.prepare('UPDATE ratings SET username = ? WHERE username = ?').run(u, old);
        db.prepare('UPDATE rating_history SET username = ? WHERE username = ?').run(u, old);
        db.prepare('UPDATE daily_runs SET username = ? WHERE username = ?').run(u, old);
        db.prepare('UPDATE bat_tran_bests SET username = ? WHERE username = ?').run(u, old);
        db.prepare('UPDATE friendships SET user_a = ? WHERE user_a = ?').run(u, old);
        db.prepare('UPDATE friendships SET user_b = ? WHERE user_b = ?').run(u, old);
        db.prepare('UPDATE friendships SET requester = ? WHERE requester = ?').run(u, old);
        db.prepare('UPDATE likes SET liker = ? WHERE liker = ?').run(u, old);
        db.prepare('UPDATE likes SET target = ? WHERE target = ?').run(u, old);
        db.prepare('UPDATE blocks SET blocker = ? WHERE blocker = ?').run(u, old);
        db.prepare('UPDATE blocks SET blocked = ? WHERE blocked = ?').run(u, old);
        db.prepare('UPDATE dms SET from_user = ? WHERE from_user = ?').run(u, old);
        db.prepare('UPDATE dms SET to_user = ? WHERE to_user = ?').run(u, old);
        db.prepare('UPDATE groups SET owner = ? WHERE owner = ?').run(u, old);
        db.prepare('UPDATE group_members SET username = ? WHERE username = ?').run(u, old);
        db.prepare('UPDATE group_messages SET from_user = ? WHERE from_user = ?').run(u, old);
      }
    }
    const updated = db.prepare('SELECT * FROM accounts WHERE id = ?').get(acc.id);
    res.json(formatAuthUser(updated));
  });

  router.get('/api/account/avatars', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    res.json(parseAvatars(acc.avatars_json));
  });

  router.put('/api/account/avatars/:slot', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const slot = Number(req.params.slot);
    const { avatar } = req.body || {};
    const store = parseAvatars(acc.avatars_json);
    if (typeof avatar === 'string' && avatar) {
      if (slot === 0) store.previous = avatar;
      else if (slot >= 1 && slot <= 3) store.saved[slot - 1] = avatar;
      db.prepare('UPDATE accounts SET avatars_json = ? WHERE id = ?').run(JSON.stringify(store), acc.id);
    }
    res.json(store);
  });

  router.delete('/api/account/avatars/:slot', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const slot = Number(req.params.slot);
    const store = parseAvatars(acc.avatars_json);
    if (slot === 0) store.previous = null;
    else if (slot >= 1 && slot <= 3) store.saved[slot - 1] = null;
    db.prepare('UPDATE accounts SET avatars_json = ? WHERE id = ?').run(JSON.stringify(store), acc.id);
    res.json(store);
  });

  router.get('/api/account/privacy', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    res.json({ ...parsePrivacy(acc.privacy_json), editable: true });
  });

  router.put('/api/account/privacy', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const prev = parsePrivacy(acc.privacy_json);
    const next = parsePrivacy(JSON.stringify({ ...prev, ...(req.body || {}) }));
    db.prepare('UPDATE accounts SET privacy_json = ? WHERE id = ?').run(JSON.stringify(next), acc.id);
    res.json({ ...next, editable: true });
  });

  router.put('/api/account/showcases/:key', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    let s = {};
    try { s = JSON.parse(acc.showcase_json || '{}') || {}; } catch {}
    if (Array.isArray(s)) s = {};
    const key = String(req.params.key || '');
    s[key] = { ...(req.body || {}), updatedAt: new Date().toISOString() };
    db.prepare('UPDATE accounts SET showcase_json = ? WHERE id = ?').run(JSON.stringify(s), acc.id);
    res.json({ ok: true, showcases: formatShowcases(JSON.stringify(s)) });
  });

  router.get('/api/account/history', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    res.json(formatHistoryResponse(acc.username, req.query));
  });

  router.delete('/api/account', (req, res) => {
    const acc = getAccountByToken(extractBearer(req));
    if (!acc) return res.status(401).json({ error: 'unauthorized' });
    const u = acc.username;
    db.prepare('DELETE FROM friendships WHERE user_a = ? OR user_b = ?').run(u, u);
    db.prepare('DELETE FROM likes WHERE liker = ? OR target = ?').run(u, u);
    db.prepare('DELETE FROM blocks WHERE blocker = ? OR blocked = ?').run(u, u);
    db.prepare('DELETE FROM dms WHERE from_user = ? OR to_user = ?').run(u, u);
    db.prepare('DELETE FROM group_members WHERE username = ?').run(u);
    db.prepare('UPDATE group_messages SET from_user = NULL, recalled = 1, text = \'\' WHERE from_user = ?').run(u);
    // Anonymize past match records
    const allMatches = db.prepare('SELECT id, players_json FROM matches').all();
    const updMatch = db.prepare('UPDATE matches SET players_json = ? WHERE id = ?');
    for (const m of allMatches) {
      if (!m.players_json.includes(u)) continue;
      try {
        const ps = JSON.parse(m.players_json || '[]');
        let changed = false;
        for (const p of ps) {
          if (p.username === u) {
            p.username = '';
            p.name = 'Người chơi đã xoá';
            p.avatar = '';
            changed = true;
          }
        }
        if (changed) updMatch.run(JSON.stringify(ps), m.id);
      } catch {}
    }
    db.prepare('DELETE FROM accounts WHERE id = ?').run(acc.id);
    res.json({ ok: true });
  });

  return router;
}
