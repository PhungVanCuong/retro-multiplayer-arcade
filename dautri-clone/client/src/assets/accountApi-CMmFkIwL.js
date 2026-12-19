import { t as e } from "./account-DFZbjj06.js";
import "./dist-BHXiPZMe.js";
import "./safety-BC9E99bk.js";
import { t } from "./react-Cvdyeg_0.js";
import { n, t as r } from "./colyseusClient-W0DDQj7-.js";
var i = t();
function a(e) {
  let t = typeof e == `object` && e ? e : {};
  return typeof t.until != `string` || Number.isNaN(Date.parse(t.until))
    ? null
    : {
        until: t.until,
        reason: typeof t.reason == `string` && t.reason.trim() ? t.reason.trim() : null,
      };
}
function o(e, t = Date.now()) {
  return e && Date.parse(e.until) > t ? e : null;
}
function s(t) {
  return new Date(t.until).getFullYear() >= e;
}
var c = (e) => String(e).padStart(2, `0`);
function l(e, t = new Date()) {
  let n = new Date(e.until),
    r = `${c(n.getDate())}/${c(n.getMonth() + 1)}${n.getFullYear() === t.getFullYear() ? `` : `/${n.getFullYear()}`}`;
  return `${c(n.getHours())}:${c(n.getMinutes())}, ${r}`;
}
function u(e, t = Date.now()) {
  let n = Math.max(1, Math.ceil((Date.parse(e.until) - t) / 6e4));
  if (n < 60) return `Còn ${n} phút`;
  let r = Math.ceil(n / 60);
  return r < 48 ? `Còn ${r} giờ` : `Còn ${Math.ceil(r / 24)} ngày`;
}
function d(e) {
  return e ? (s(e) ? `vĩnh viễn` : `đến ${l(e)}`) : ``;
}
var f = [],
  p = new Set(),
  m = new Set(),
  h = new Set(),
  g = null;
function _() {
  p.forEach((e) => e());
}
function v(e) {
  let t = e.kind === `suspended` && e.lock.reason === `deleted-account-hold` ? { kind: `held` } : e;
  if (t.kind === `profile`) {
    let e = t.notice?.at ?? null,
      n = t.locked?.until ?? null;
    if ((e === null || m.has(e)) && (n === null || n === g)) return;
    (e && m.add(e), n && (g = n));
  }
  if (t.kind === `warning`) {
    if (h.has(t.warning.at)) return;
    h.add(t.warning.at);
  }
  (y.set(t, Date.now()),
    (f =
      t.kind === `suspended` || t.kind === `held`
        ? [t]
        : [...f.filter((e) => e.kind !== t.kind), t]),
    _());
}
var y = new WeakMap();
function b(e) {
  return y.get(e) ?? 0;
}
function x() {
  ((f = f.slice(1)), _());
}
function S() {
  return (0, i.useSyncExternalStore)(
    (e) => (p.add(e), () => p.delete(e)),
    () => f[0] ?? null,
  );
}
async function C(e) {
  try {
    let t = await fetch(`${n}/api/account/standing`, { headers: { Authorization: `Bearer ${e}` } });
    return t.ok ? await t.json() : null;
  } catch {
    return null;
  }
}
function w(e) {
  fetch(`${n}/api/account/profile-notice`, {
    method: `DELETE`,
    headers: { Authorization: `Bearer ${e}` },
  }).catch(() => {});
}
function T(e) {
  fetch(`${n}/api/account/warning`, {
    method: `DELETE`,
    headers: { Authorization: `Bearer ${e}` },
  }).catch(() => {});
}
function E(e, t) {
  if (e !== 403 || t?.error !== `suspended`) return !1;
  let n = a(t);
  return (n && v({ kind: `suspended`, lock: n }), n !== null);
}
var D = class extends Error {
  status;
  code;
  username;
  lock;
  startUnknown;
  constructor(e, t, n = null, r = null, i = !1) {
    (super(`Account request failed (${e})`),
      (this.status = e),
      (this.code = t),
      (this.username = n),
      (this.lock = r),
      (this.startUnknown = i));
  }
};
function O(e, t) {
  return k(`/api/account/${e}`, t);
}
async function k(e, t) {
  let i = r.auth.token,
    o = await fetch(`${n}${e}`, {
      ...t,
      headers: { ...t?.headers, ...(i ? { Authorization: `Bearer ${i}` } : {}) },
    });
  if (!o.ok) {
    let e = await o.json().catch(() => null),
      { error: t, username: n, startUnknown: r } = typeof e == `object` && e ? e : {};
    throw new D(
      o.status,
      typeof t == `string` ? t : null,
      typeof n == `string` ? n : null,
      a(e),
      r === !0,
    );
  }
  return o.json();
}
async function A(e) {
  return (await O(`identities`, e ? { signal: e } : {})).identities;
}
async function j(e) {
  return (await O(`identities/${e}`, { method: `DELETE` })).identities;
}
function M(e) {
  return O(`profile`, {
    method: `PATCH`,
    headers: { "Content-Type": `application/json` },
    body: JSON.stringify(e),
  });
}
function N(e) {
  return O(`avatars`, e ? { signal: e } : {});
}
function P(e, t, n) {
  return O(`avatars/${e}`, {
    method: `PUT`,
    headers: { "Content-Type": `application/json` },
    body: JSON.stringify({ avatar: t, avatarJournal: n }),
  });
}
function F(e) {
  return O(`avatars/${e}`, { method: `DELETE` });
}
function I(e, t) {
  return O(`showcases/${encodeURIComponent(e)}`, {
    method: `PUT`,
    headers: { "Content-Type": `application/json` },
    body: JSON.stringify(t),
  });
}
async function L(e, t) {
  let { available: n } = await O(`username/${encodeURIComponent(e)}`, { signal: t });
  return n;
}
function R(e, t, n) {
  return k(`/api/player-search?q=${encodeURIComponent(e)}&page=${t}`, { signal: n });
}
async function z(e) {
  return (await k(`/api/friend-suggestions`, { signal: e })).suggestions;
}
async function B(e, t) {
  let i = r.auth.token,
    a = await fetch(`${n}/api/players/${encodeURIComponent(e)}`, {
      signal: t,
      ...(i ? { headers: { Authorization: `Bearer ${i}` } } : {}),
    });
  if (a.status === 404 || a.status === 400) return null;
  if (!a.ok) throw new D(a.status, null);
  return a.json();
}
var V = (e, t) => `/api/players/${encodeURIComponent(e)}/${t}`;
async function H(e, t) {
  let r = await fetch(`${n}${V(e, `ratings`)}`, { signal: t });
  if (!r.ok) throw new D(r.status, null);
  return (await r.json()).ratings;
}
function U(e, t) {
  return k(V(e, `viewer`), t ? { signal: t } : {});
}
function W(e, t) {
  return k(V(e, `like`), { method: t ? `PUT` : `DELETE` });
}
function G(e, t, n) {
  return k(V(e, `likes${t ? `?cursor=${encodeURIComponent(t)}` : ``}`), n ? { signal: n } : {});
}
function K(e, t) {
  return k(V(e, `friends`), t ? { signal: t } : {});
}
function q(e) {
  return O(`privacy`, e ? { signal: e } : {});
}
function J(e) {
  return O(`privacy`, {
    method: `PUT`,
    headers: { "Content-Type": `application/json` },
    body: JSON.stringify(e),
  });
}
function Y() {
  return k(`/api/account`, { method: `DELETE` });
}
function X(e, t) {
  return k(V(e, `block`), { method: t ? `PUT` : `DELETE` });
}
function Z(e, t) {
  return k(V(e, `report`), {
    method: `POST`,
    headers: { "Content-Type": `application/json` },
    body: JSON.stringify(t),
  });
}
function Q(e) {
  return e ? `?month=${encodeURIComponent(e)}` : ``;
}
async function $(e, t, r) {
  let i = await fetch(`${n}/api/leaderboard/${encodeURIComponent(e)}${Q(t)}`, { signal: r });
  if (!i.ok) throw new D(i.status, null);
  return i.json();
}
async function ee(e, t) {
  let r = await fetch(`${n}/api/leaderboards${Q(e)}`, { signal: t });
  if (!r.ok) throw new D(r.status, null);
  return r.json();
}
async function te(e, t) {
  let r = await fetch(`${n}/api/leaderboard/${encodeURIComponent(e)}/levels`, { signal: t });
  if (!r.ok) throw new D(r.status, null);
  return r.json();
}
function ne(e) {
  if (e instanceof D) {
    if (e.code === `username-taken`) return `Username này đã có người dùng.`;
    if (e.code === `username-locked`) return `Username này không đổi được.`;
    if (e.code === `profile-locked`) return `Hồ sơ đang bị khoá sửa ${d(e.lock)}.`;
    if (e.code === `invalid-username`) return `Username chưa hợp lệ.`;
    if (e.code === `invalid-name`)
      return `Tên hiển thị chỉ dùng chữ cái và số (tối đa 4 số liền nhau, không chỉ toàn số).`;
    if (e.code === `invalid-avatar`) return `Avatar không lưu được, thử vẽ lại nhé.`;
    if (e.code === `avatar-not-drawn`) return `Chưa lưu được avatar. Hãy thử lại sau ít phút.`;
    if (e.code === `invalid-bio`) return `Tiểu sử dài tối đa 160 ký tự.`;
    if (e.code === `inappropriate-name`)
      return `Tên hiển thị có từ không phù hợp, bạn đổi tên khác nhé.`;
    if (e.code === `inappropriate-username`)
      return `Username có từ không phù hợp, bạn chọn cái khác nhé.`;
    if (e.code === `inappropriate-bio`) return `Tiểu sử có từ không phù hợp, bạn sửa lại nhé.`;
    if (e.status === 401) return `Phiên đăng nhập đã hết, hãy đăng nhập lại.`;
  }
  return `Không lưu được. Hãy thử lại.`;
}
export {
  x as A,
  E as B,
  R as C,
  j as D,
  k as E,
  l as F,
  S as H,
  d as I,
  u as L,
  T as M,
  C as N,
  L as O,
  s as P,
  a as R,
  I as S,
  W as T,
  v as V,
  M as _,
  z as a,
  P as b,
  ee as c,
  K as d,
  G as f,
  N as g,
  q as h,
  Y as i,
  w as j,
  o as k,
  te as l,
  U as m,
  O as n,
  A as o,
  H as p,
  F as r,
  $ as s,
  D as t,
  B as u,
  ne as v,
  X as w,
  J as x,
  Z as y,
  b as z,
};
