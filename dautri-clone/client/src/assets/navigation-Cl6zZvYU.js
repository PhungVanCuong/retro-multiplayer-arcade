const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = ["assets/web-B9dskbiE.js", "assets/dist-Dhrj-3P3.js", "assets/web-CciqNbwD.js"]),
) => i.map((i) => d[i]);
import { i as e, t } from "./dist-Dhrj-3P3.js";
import { t as n } from "./preload-helper-BZ1Pz5am.js";
import { Nt as r, _t as i } from "./dist-BHXiPZMe.js";
var a = e(`App`, {
    web: () =>
      n(() => import(`./web-B9dskbiE.js`).then((e) => new e.AppWeb()), __vite__mapDeps([0, 1])),
  }),
  o = e(`Browser`, {
    web: () =>
      n(() => import(`./web-CciqNbwD.js`).then((e) => new e.BrowserWeb()), __vite__mapDeps([2, 1])),
  }),
  s;
(function (e) {
  ((e.Dark = `DARK`), (e.Light = `LIGHT`), (e.Default = `DEFAULT`));
})((s ||= {}));
var c;
(function (e) {
  ((e.Body = `body`), (e.Ionic = `ionic`), (e.Native = `native`), (e.None = `none`));
})((c ||= {}));
var l = e(`Keyboard`);
function u(e) {
  return e.slice(0, e.indexOf(`:`));
}
function d(e, t) {
  try {
    return e().getItem(t);
  } catch {
    return null;
  }
}
function f(e, t, n) {
  try {
    n === null ? e().removeItem(t) : e().setItem(t, n);
  } catch {}
}
var p = () => window.sessionStorage,
  m = () => window.localStorage;
function h(e, t) {
  if (!t) return null;
  let n = (e) => (e && u(e) === t ? e : null);
  return n(d(p, e)) ?? n(d(m, e));
}
function g(e, t) {
  (f(p, e, t), f(m, e, t));
}
function _(e, t = d(p, e)) {
  f(p, e, null);
  let n = d(m, e);
  n && (!t || u(n) === u(t)) && f(m, e, null);
}
var v = `pixel-board:native-last-room:local`;
function y(e) {
  if (t.isNativePlatform())
    try {
      e.page === `game` && e.destination.roomId
        ? localStorage.setItem(v, `/${e.destination.gameId}/${e.destination.roomId}`)
        : localStorage.removeItem(v);
    } catch {}
}
function b() {
  if (!t.isNativePlatform()) return null;
  try {
    let e = localStorage.getItem(v),
      t = e && /^\/([^/]+)\/([A-Z0-9]{6})$/.exec(e);
    if (t && r(t[1]) && h(`pixel-board:${t[1]}:reconnection-token`, t[2])) return e;
    localStorage.removeItem(v);
  } catch {}
  return null;
}
var x = typeof window < `u` ? window.location.origin : `http://localhost:5173`,
  S = null,
  C = null,
  w = !1,
  T,
  E = [];
function D(e) {
  try {
    let t = new URL(e);
    if (t.origin !== x || t.protocol !== `https:` || t.username || t.password) return null;
    let n = /^\/r\/([a-z0-9]{6})\/?$/i.exec(t.pathname);
    return n ? i(n[1]) : null;
  } catch {
    return null;
  }
}
function O(e, n = () => !0) {
  if (!t.isNativePlatform()) return () => {};
  let r = { close: e, shown: n };
  return (
    E.push(r),
    () => {
      let e = E.indexOf(r);
      e !== -1 && E.splice(e, 1);
    }
  );
}
function k(e) {
  if (!t.isNativePlatform()) return () => {};
  if (((S = e), C)) {
    let t = C;
    ((C = null), e.invite(t));
  }
  return () => {
    S === e && (S = null);
  };
}
function A(e) {
  S ? S.invite(e) : (C = e);
}
function j() {
  S?.back(window.history.length > 1);
}
async function M(e) {
  let t = new URL(e),
    n = /^\/([^/]+)\/([A-Z0-9]{6})$/.exec(t.pathname);
  if (t.protocol !== `https:` || t.origin !== x || t.username || t.password || !n || !r(n[1]))
    throw Error(`Invalid room web destination`);
  await o.open({ url: t.href });
}
async function N() {
  await a.minimizeApp();
}
function P() {
  return t.isNativePlatform() ? ((T ??= F()), T) : Promise.resolve();
}
async function F() {
  (document.documentElement.classList.add(`native-app`),
    await Promise.all([
      a.addListener(`appUrlOpen`, ({ url: e }) => {
        let t = D(e);
        t && (S ? S.invite(t) : (C = t));
      }),
      a.addListener(`backButton`, ({ canGoBack: e }) => {
        if (w) {
          ((w = !1), document.activeElement?.blur(), l.hide().catch(() => {}));
          return;
        }
        let t = E.filter((e) => e.shown()).at(-1);
        t ? t.close() : S?.back(e);
      }),
      a.addListener(`resume`, () => {
        (window.dispatchEvent(new Event(`pageshow`)),
          document.dispatchEvent(new Event(`visibilitychange`)));
      }),
      l.addListener(`keyboardWillShow`, () => {
        ((w = !0), (document.documentElement.dataset.softKeyboard = ``));
      }),
      l.addListener(`keyboardWillHide`, () => {
        delete document.documentElement.dataset.softKeyboard;
      }),
      l.addListener(`keyboardDidHide`, () => {
        w = !1;
      }),
    ]).catch((e) => console.warn(`Some native navigation listeners are unavailable`, e)));
  let e = await a.getLaunchUrl().catch(() => void 0),
    t = C || (e && D(e.url));
  if (t) ((C = null), history.replaceState(null, ``, `/r/${t}`));
  else if (location.pathname === `/` && !location.search) {
    let e = b();
    e && history.replaceState(null, ``, e);
  }
}
export {
  O as a,
  y as c,
  h as d,
  u as f,
  a as h,
  P as i,
  _ as l,
  c as m,
  M as n,
  j as o,
  l as p,
  A as r,
  k as s,
  N as t,
  g as u,
};
