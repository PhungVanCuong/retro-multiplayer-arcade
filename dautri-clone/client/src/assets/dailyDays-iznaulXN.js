import { Dt as e, Fi as t } from "./dist-BHXiPZMe.js";
import { a as n } from "./gameCatalog-Bd1Q9Qsu.js";
import { a as r } from "./Icon-CZ0agIQm.js";
import { t as i } from "./jsx-runtime-NZYk81nU.js";
import { H as a, Nt as o } from "./index-CZ_B3WAM.js";
var s = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAPklEQVR4nGNgoAb4DwXY5JhwSeAyiAnGQBbEx2Yi1blM2EzD5hQGKGAkxQ8M5DiJZMAIIoh1FiMjIyPtnQQALDQv436N8nYAAAAASUVORK5CYII=`;
function c(e) {
  return e.toLocaleString(`vi-VN`);
}
function l(e) {
  let t = Math.round(e / 1e3),
    n = Math.floor(t / 3600),
    r = `${Math.floor(t / 60) % 60}`.padStart(n ? 2 : 1, `0`) + `:${`${t % 60}`.padStart(2, `0`)}`;
  return n ? `${n}:${r}` : r;
}
var u = i();
function d({ gameId: t, date: i, extra: o, onBack: s }) {
  let c = n[t],
    l = c?.Banner;
  return (0, u.jsxs)(u.Fragment, {
    children: [
      (0, u.jsxs)(`div`, {
        className: `daily-game-bar`,
        children: [
          (0, u.jsxs)(`button`, {
            type: `button`,
            className: `daily-game-back`,
            onClick: s,
            children: [(0, u.jsx)(r, { src: a, size: 12, pixelated: !0 }), `Daily`],
          }),
          i,
        ],
      }),
      (0, u.jsxs)(`header`, {
        className: `daily-game-hero`,
        "data-title-at": c?.heroTitle ?? `bottom`,
        children: [
          l && (0, u.jsx)(l, { size: `hero` }),
          (0, u.jsxs)(`div`, {
            className: `daily-game-title`,
            children: [
              (0, u.jsx)(`span`, { className: `daily-game-kicker`, children: `Daily` }),
              (0, u.jsx)(`h1`, { className: `daily-game-name`, children: e[t].title }),
              o,
            ],
          }),
        ],
      }),
    ],
  });
}
function f({ icon: e, value: t, label: n, tone: i }) {
  return (0, u.jsxs)(`span`, {
    className: `daily-fact`,
    "data-tone": i,
    title: n,
    "aria-label": `${n}: ${typeof t == `number` ? c(t) : t}`,
    children: [
      (0, u.jsx)(r, { src: e, size: 24, pixelated: !0 }),
      (0, u.jsx)(`b`, { children: typeof t == `number` ? c(t) : t }),
    ],
  });
}
function p({ players: e }) {
  return (0, u.jsx)(f, { icon: o, value: e, label: `Người đã chơi`, tone: `people` });
}
function m({ score: e }) {
  return (0, u.jsx)(f, { icon: s, value: e, label: `Đầu bảng`, tone: `gold` });
}
function h({ label: e, facts: t, left: n, clockLabel: i, children: a }) {
  return (0, u.jsxs)(`section`, {
    className: `daily-day`,
    "aria-label": e,
    children: [
      (0, u.jsxs)(`div`, {
        className: `daily-day-facts`,
        children: [
          t,
          n !== null &&
            (0, u.jsxs)(`span`, {
              className: `daily-fact daily-fact--clock`,
              title: i,
              children: [
                (0, u.jsx)(r, {
                  src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAUklEQVR4nKWR0QpAIQhDN+n/f3lBYFhcy0t7C906KwKAJKEgkpyHk0lh1rJBJvu87oBiKWMhaEHL8AyvUki+PoIvRKTdNAvd0rz87w7DUPkw3+kMAjvtciL/TQAAAABJRU5ErkJggg==`,
                  size: 24,
                  pixelated: !0,
                }),
                (0, u.jsx)(`b`, { className: `daily-day-clock`, children: l(n) }),
              ],
            }),
        ],
      }),
      (0, u.jsx)(`div`, { className: `daily-day-play`, children: a }),
    ],
  });
}
function g({ used: e, runs: t }) {
  return (0, u.jsx)(`span`, {
    className: `daily-runs`,
    role: `img`,
    "aria-label": `Đã chơi ${e}/${t} lượt`,
    children: Array.from({ length: t }, (t, n) =>
      (0, u.jsx)(`i`, { "data-used": n < e || void 0 }, n),
    ),
  });
}
function _({ rank: e, players: t, score: n }) {
  return (0, u.jsxs)(`span`, {
    className: `daily-standing`,
    "aria-label": `Hạng ${e} trên ${c(t)} người, ${c(n)} điểm`,
    children: [
      (0, u.jsxs)(`b`, { "data-gold": !0, children: [`#`, e] }),
      `/`,
      c(t),
      (0, u.jsx)(`b`, { className: `daily-standing-score`, children: c(n) }),
      ` điểm`,
    ],
  });
}
function v({ runs: e }) {
  return (0, u.jsx)(`span`, {
    className: `daily-standing`,
    children: (0, u.jsxs)(`b`, { children: [e, ` lượt`] }),
  });
}
function y({ empty: e, children: t }) {
  return (0, u.jsxs)(`section`, {
    className: `profile-panel daily-board`,
    "aria-label": `Bảng xếp hạng`,
    children: [
      (0, u.jsx)(`h2`, { className: `daily-board-title`, children: `Bảng xếp hạng` }),
      e
        ? (0, u.jsxs)(`p`, {
            className: `daily-board-empty`,
            children: [(0, u.jsx)(r, { src: s, size: 24, pixelated: !0 }), `Chưa ai chơi`],
          })
        : t,
    ],
  });
}
var b = [`CN`, `T2`, `T3`, `T4`, `T5`, `T6`, `T7`],
  x = [`Chủ nhật`, `Thứ hai`, `Thứ ba`, `Thứ tư`, `Thứ năm`, `Thứ sáu`, `Thứ bảy`],
  S = [...b.slice(1), b[0]];
function C(e) {
  return e.split(`-`).map(Number);
}
function w(e) {
  let [t, n, r] = C(e);
  return new Date(Date.UTC(t, n - 1, r)).getUTCDay();
}
function T(e) {
  return b[w(e)];
}
function E(e) {
  let [, t, n] = C(e);
  return `${x[w(e)]}, ${String(n).padStart(2, `0`)}/${String(t).padStart(2, `0`)}`;
}
function D(e, n) {
  return e === n ? `Hôm nay` : e === t(n) ? `Hôm qua` : E(e);
}
function O(e, t) {
  let n = new Date(Date.parse(e) + 252e5).toISOString(),
    r = n.slice(11, 16);
  return t ? `${n.slice(8, 10)}/${n.slice(5, 7)} ${r}` : r;
}
var k = (e) => e.slice(0, 7);
function A(e, t) {
  let [n, r] = e.split(`-`).map(Number);
  return new Date(Date.UTC(n, r - 1 + t, 1)).toISOString().slice(0, 7);
}
function j(e) {
  let [t, n] = e.split(`-`).map(Number),
    r = (new Date(Date.UTC(t, n - 1, 1)).getUTCDay() + 6) % 7,
    i = new Date(Date.UTC(t, n, 0)).getUTCDate();
  return [
    ...Array(r).fill(null),
    ...Array.from({ length: i }, (t, n) => `${e}-${String(n + 1).padStart(2, `0`)}`),
  ];
}
export {
  v as _,
  j as a,
  c as b,
  A as c,
  h as d,
  f,
  g,
  p as h,
  O as i,
  T as l,
  m,
  E as n,
  k as o,
  d as p,
  D as r,
  C as s,
  S as t,
  y as u,
  _ as v,
  l as y,
};
