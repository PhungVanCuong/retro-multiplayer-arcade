import {
  Cn as e,
  En as t,
  Sn as n,
  Tn as r,
  _n as i,
  fn as a,
  gn as o,
  xn as s,
} from "./dist-BHXiPZMe.js";
import { t as c } from "./react-Cvdyeg_0.js";
import { a as l, c as u } from "./Icon-CZ0agIQm.js";
import { t as d } from "./jsx-runtime-NZYk81nU.js";
import { yt as f } from "./index-CZ_B3WAM.js";
var p = c(),
  m = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAbklEQVR4nGNgoBAw4pIQF5X5j8x/+foJTrVYNSMbgM5HBozIihhIADAXsSAL7teWIEqz49UXcDYLLgliASMyB+SNJ09vEtQkI60O9wITLgWE2DDARKqTRw3ABFgDETkqcbFhACODEJOkScpYhAAAjVMmNa0UBTcAAAAASUVORK5CYII=`,
  h = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAnUlEQVR4nGNgGGjASIwicVGZ/zD2y9dPGEkyQFxU5v/N7Co4X31qG4ohTKRoBgEQH9lFTKRoBoEbV24xbLQPgRvCRKpmEPA/uAbuDUZsmjXzD4DZG/7sQtGIrhnDBeJImkEggMUNr2YUF4ijaYaBZzfOgemPO4swNOMMA2I1oxjw8vUTxusTHUjSjDMQGZAAPs1UAXhNR3cNOqCK6wD+ZF6KqZL69gAAAABJRU5ErkJggg==`,
  g = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAApklEQVR4nGNgoBAwoguIi8r8x6fh5esnGHqI1oxNDSMpmrG5hAWmWTP/ACn6GRgmOvwHGcKIbDvMkOsTHYh2BSPMgPrGFoZV72zAEmFCR3BqklJSYXh27w5DY30N2AAmBgoBE8wpIBMJAXTb4QZQApiQOTC/TzjGRZTtIMCIrAgWnZpPZ2G1bd2aZRgpkQWXQmIBVgNArgClBbzpHhcAeYPUZE0RAAA5005Cyf4g/AAAAABJRU5ErkJggg==`,
  _ = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAo0lEQVR4nGNkIBGIi8r8h7Ffvn7CyEiq5pvZVXC++tQ2BiZSNd+4cgvMh9GMxGqeuXgFhnh6bARhA0Ca721QA7N3f26CawT5n6ALxJE0X7nwAkz7NXyCawYBJko04zRAnEjNWA0QJ0EzhgHiJGoGAUZkzReX5IHZD+8sIEozVi+AgLxKAlGa4QaII6VvENCPmUSUZhAAK0I3gFjNIMBCrkaqAQBwX2qrdt+BKQAAAABJRU5ErkJggg==`,
  v = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAO0lEQVR4nGNgGGjACGOIi8r8J0Xjy9dPwHqZKHUBCy6TcQF0lzJR6gKmUQMYBj4MWNAFSE2RFLtg4AEAuX8JYwTvfyEAAAAASUVORK5CYII=`,
  y = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAg0lEQVR4nGNgGHRAXFTmPynqmSjRDAKMyJqfPL3JICOtjlPxy9dPGLEaIA7VTAjADEc2iJFYzegGwQxhRHcBPi8gW4RsCAPMkN+/vv7HF5AwNTjViYvK4DUAmyFMhEKZEGBCFyDHEAZiAbYwYMGnGF0MW3TjNACXBvTEhNO/+GIDOZwACE5c2+PAktsAAAAASUVORK5CYII=`;
function b(e) {
  let t = e.getContext(`2d`);
  return t ? { context: t, scale: e.width / a.width } : null;
}
function x(e) {
  let t = b(e);
  t && ((t.context.fillStyle = o[0]), t.context.fillRect(0, 0, e.width, e.height));
}
function S(e, t) {
  let n = b(e);
  if (!n || !t.area) return;
  let { context: r, scale: i } = n;
  (r.save(), r.scale(i, i), (r.fillStyle = o[t.color] ?? o[1]), r.fill(t.area), r.restore());
}
function C(e, t, n = 0) {
  if (t.fill) return S(e, t);
  let r = b(e);
  if (!r) return;
  let { context: i, scale: a } = r,
    { points: s } = t,
    c = s.length / 2;
  if (c === 0) return;
  ((i.strokeStyle = o[t.color] ?? o[1]), (i.fillStyle = i.strokeStyle));
  let l = (t.size || 10) * a;
  if (c === 1) {
    (i.beginPath(), i.arc(s[0] * a, s[1] * a, l / 2, 0, Math.PI * 2), i.fill());
    return;
  }
  let u = Math.max(0, n - 1);
  ((i.lineWidth = l),
    (i.lineCap = `round`),
    (i.lineJoin = `round`),
    i.beginPath(),
    i.moveTo(s[u * 2] * a, s[u * 2 + 1] * a));
  for (let e = u + 1; e < c; e++) i.lineTo(s[e * 2] * a, s[e * 2 + 1] * a);
  (c - u === 1 && i.lineTo(s[u * 2] * a + 0.01, s[u * 2 + 1] * a), i.stroke());
}
function w(e, t) {
  x(e);
  for (let n of t) C(e, n);
}
var T = [
    `#2f8fd8`,
    `#e5487a`,
    `#8a5ad8`,
    `#2fa86a`,
    `#e5772f`,
    `#8aa61f`,
    `#c99a12`,
    `#3f6ad8`,
    `#c04fb4`,
    `#1fa38a`,
    `#d84a4a`,
    `#6f6fd8`,
  ],
  E = (e) => T[Math.max(0, Number(e) - 1) % T.length];
function D(e, t) {
  return t && t === e.mySeat ? `Bạn` : (e.players.find((e) => e.seat === t)?.name ?? `Ghế ${t}`);
}
var O = (t) => (t ? e[t] : ``);
function k(e) {
  return Array.from(e, (e) =>
    e === ` ` ? { kind: `gap` } : { kind: `letter`, char: e === `_` ? `` : e },
  );
}
function A(e) {
  let t = e
    .split(` `)
    .filter(Boolean)
    .map((e) => Array.from(e).length);
  return t.length > 1 ? t.join(` + `) : String(t[0] ?? 0);
}
function j(e) {
  let t = e.matchStatus === `won` || e.matchStatus === `draw`,
    n = e.state?.endScores,
    r = e.matchPlayers;
  if (!t || !r || !n || Object.keys(n).length === 0) return e;
  let i = e.state?.players ?? {},
    a = r.filter((e) => n[e.seat] !== void 0),
    o = Object.fromEntries(
      a.map((e) => {
        let t = i[e.sessionId];
        return [
          e.sessionId,
          t && t.seat === e.seat
            ? t
            : { ...e, score: n[e.seat] ?? 0, gained: 0, guessed: !1, flagged: !1, inGame: !0 },
        ];
      }),
    ),
    s = a.find((t) => t.sessionId === e.sessionId)?.seat ?? null;
  return { ...e, players: a, mySeat: s, state: { ...e.state, players: o } };
}
function M(e) {
  return e.players
    .flatMap((t) => {
      let n = e.state?.players?.[t.sessionId];
      return t.seat && n?.inGame ? [{ player: t, score: n.score ?? 0 }] : [];
    })
    .sort((e, t) => t.score - e.score || Number(e.player.seat) - Number(t.player.seat));
}
function N(e) {
  let t = M(e),
    n = t[0]?.score ?? 0,
    r = n > 0 ? t.filter((e) => e.score === n) : [],
    i = r.some((t) => t.player.sessionId === e.sessionId),
    a = t.some((t) => t.player.sessionId === e.sessionId),
    o = t.map(({ player: t, score: n }) => ({
      id: t.sessionId,
      name: t.name,
      avatar: t.avatar,
      me: t.sessionId === e.sessionId,
      ...(t.level ? { level: t.level } : {}),
      ...(r.some((e) => e.player.sessionId === t.sessionId)
        ? { nameMark: { label: `Thắng`, tone: `ready` } }
        : {}),
      detail: `${n} điểm`,
    }));
  return {
    headline:
      r.length === 0
        ? `Không ai ghi điểm`
        : i
          ? r.length > 1
            ? `Bạn đồng hạng nhất`
            : `Bạn thắng`
          : `${r.map((e) => e.player.name).join(`, `)} thắng`,
    entries: o,
    ...(a ? { outcome: i ? `win` : r.length ? `lose` : `draw` } : {}),
  };
}
function P(e) {
  let t = M(e).filter((e) => e.score > 0),
    n = new Map();
  for (let e of t) {
    let r = t.findIndex((t) => t.score === e.score) + 1;
    r <= 3 && e.player.seat && n.set(e.player.seat, r);
  }
  return n;
}
function F(e) {
  let t = e.players.flatMap((t) => {
      let n = e.state?.players?.[t.sessionId];
      return !t.seat || !n?.inGame || t.left
        ? []
        : [
            {
              player: t,
              gained: n.gained ?? 0,
              drawer: t.seat === e.drawer,
              me: t.sessionId === e.sessionId,
            },
          ];
    }),
    n = (e) => (e.drawer ? 0 : e.gained > 0 ? 1 : 2);
  return t.sort(
    (e, t) => n(e) - n(t) || t.gained - e.gained || Number(e.player.seat) - Number(t.player.seat),
  );
}
var I = (e) => e.findLast((e) => e.kind === `word` || e.kind === `flagged`)?.kind === `flagged`,
  L = (e, t) => 450 + e * (t > 8 ? 70 : 110);
function R(e) {
  switch (e.phase) {
    case `choose`:
      return e.amDrawer ? `Chọn một từ để vẽ` : `${D(e, e.drawer)} đang chọn từ`;
    case `draw`:
      return e.amDrawer
        ? `Bạn đang vẽ`
        : e.isSpectator
          ? `${D(e, e.drawer)} đang vẽ`
          : e.guessed
            ? `Bạn đã đoán đúng`
            : `Đoán tranh của ${D(e, e.drawer)}`;
    case `reveal`:
      return `Hết lượt`;
    default:
      return `Đang chơi Họa Thánh`;
  }
}
var z = d(),
  B = [
    {
      id: 1,
      color: 1,
      size: 10,
      points: ((e, t, n, r, i = 28) =>
        Array.from({ length: i + 1 }, (a, o) => [
          Math.round(e + n * Math.cos((o / i) * Math.PI * 2)),
          Math.round(t + r * Math.sin((o / i) * Math.PI * 2)),
        ]).flat())(500, 400, 230, 190),
    },
    { id: 2, color: 1, size: 10, points: [320, 280, 330, 120, 430, 225] },
    { id: 3, color: 1, size: 10, points: [570, 225, 670, 120, 680, 280] },
    { id: 4, color: 1, size: 22, points: [420, 370] },
    { id: 5, color: 1, size: 22, points: [580, 370] },
    { id: 6, color: 11, size: 22, points: [490, 440, 510, 440, 500, 455, 490, 440] },
    { id: 7, color: 1, size: 4, points: [500, 455, 470, 490] },
    { id: 8, color: 1, size: 4, points: [500, 455, 530, 490] },
    { id: 9, color: 1, size: 4, points: [380, 440, 250, 420] },
    { id: 10, color: 1, size: 4, points: [380, 460, 250, 480] },
    { id: 11, color: 1, size: 4, points: [620, 440, 750, 420] },
    { id: 12, color: 1, size: 4, points: [620, 460, 750, 480] },
  ];
function V({ strokes: e, label: t }) {
  let n = (0, p.useRef)(null);
  return (
    (0, p.useLayoutEffect)(() => {
      let t = n.current;
      t && ((t.width = 400), (t.height = (400 * a.height) / a.width), w(t, e));
    }, [e]),
    (0, z.jsx)(`canvas`, { ref: n, className: `vd-guide-picture`, role: `img`, "aria-label": t })
  );
}
function H({ word: e, shown: n }) {
  return (0, z.jsx)(`span`, {
    className: `vd-guide-hint`,
    "aria-label": t(e, n),
    children: k(t(e, n)).map((e, t) =>
      e.kind === `gap`
        ? (0, z.jsx)(`i`, {}, t)
        : (0, z.jsx)(`b`, { "data-shown": e.char ? !0 : void 0, children: e.char }, t),
    ),
  });
}
function U({ number: e, title: t, children: n }) {
  return (0, z.jsxs)(`section`, {
    className: `vd-guide-section`,
    children: [(0, z.jsxs)(`h3`, { children: [(0, z.jsx)(`span`, { children: e }), t] }), n],
  });
}
var W = { easy: `mèo`, medium: `cá sấu`, hard: `trượt tuyết` };
function G({ settings: t }) {
  let a = r(`easy`, 1, 0),
    o = r(`easy`, 0, 2);
  return (0, z.jsxs)(`div`, {
    className: `game-guide vd-guide`,
    children: [
      (0, z.jsxs)(`header`, {
        className: `vd-guide-heading`,
        children: [
          (0, z.jsx)(`h2`, { children: `HỌA THÁNH` }),
          (0, z.jsxs)(`p`, {
            children: [
              `Lần lượt vẽ một từ bí mật cho cả phòng đoán. Sau `,
              t.rounds,
              ` vòng, ai nhiều điểm nhất thắng.`,
            ],
          }),
        ],
      }),
      (0, z.jsxs)(U, {
        number: `1`,
        title: `Chọn từ`,
        children: [
          (0, z.jsx)(`div`, {
            className: `vd-guide-choices`,
            children: s.map((t) =>
              (0, z.jsxs)(
                `span`,
                {
                  className: `vd-guide-choice`,
                  "data-tier": t,
                  children: [
                    (0, z.jsx)(`b`, { children: W[t] }),
                    (0, z.jsxs)(`small`, { children: [e[t], ` ×`, n[t]] }),
                  ],
                },
                t,
              ),
            ),
          }),
          (0, z.jsxs)(`p`, {
            children: [
              `Tới lượt bạn vẽ, chọn 1 trong 3 từ trong `,
              10,
              ` giây. Từ khó hơn nhân thêm điểm cho cả người vẽ lẫn người đoán.`,
            ],
          }),
        ],
      }),
      (0, z.jsxs)(U, {
        number: `2`,
        title: `Vẽ`,
        children: [
          (0, z.jsxs)(`div`, {
            className: `vd-guide-board`,
            children: [
              (0, z.jsx)(V, { strokes: B, label: `Một con mèo vẽ trên bảng` }),
              (0, z.jsxs)(`span`, {
                className: `vd-guide-pens`,
                "aria-hidden": `true`,
                children: [
                  (0, z.jsx)(`i`, { className: `vd-guide-swatch` }),
                  (0, z.jsx)(`i`, { className: `vd-guide-dot` }),
                  (0, z.jsx)(u, { src: _ }),
                  (0, z.jsx)(u, { src: h }),
                  (0, z.jsx)(u, { src: g }),
                  (0, z.jsx)(u, { src: v }),
                  (0, z.jsx)(u, { src: y }),
                  (0, z.jsx)(u, { src: m }),
                ],
              }),
            ],
          }),
          (0, z.jsxs)(`p`, {
            children: [
              `Có `,
              t.drawSeconds,
              ` giây. Chỉ vẽ hình: không viết chữ, không nói ra từ. Lúc vẽ, chat và voice của bạn chỉ tới những người đã đoán ra.`,
            ],
          }),
        ],
      }),
      (0, z.jsxs)(U, {
        number: `3`,
        title: `Đoán`,
        children: [
          (0, z.jsxs)(`div`, {
            className: `vd-guide-hints`,
            children: [
              (0, z.jsx)(H, { word: `trượt tuyết`, shown: [] }),
              (0, z.jsx)(`span`, { "aria-hidden": `true`, children: `→` }),
              (0, z.jsx)(H, { word: `trượt tuyết`, shown: [0, 8] }),
            ],
          }),
          (0, z.jsxs)(`p`, {
            children: [
              `Ô chữ cho biết từ dài mấy chữ cái.`,
              t.hints ? ` Gần hết giờ, vài chữ lộ ra.` : ``,
            ],
          }),
          (0, z.jsxs)(`ol`, {
            className: `vd-guide-feed`,
            "aria-label": `Ví dụ lượt đoán`,
            children: [
              (0, z.jsxs)(`li`, { children: [(0, z.jsx)(`b`, { children: `Bình` }), `: con chó`] }),
              (0, z.jsxs)(`li`, { children: [(0, z.jsx)(`b`, { children: `Dũng` }), `: con hổ`] }),
              (0, z.jsxs)(`li`, {
                "data-kind": `right`,
                children: [(0, z.jsx)(`b`, { children: `Chi` }), ` đoán đúng! +`, a],
              }),
            ],
          }),
          (0, z.jsx)(`p`, {
            children: `Gõ vào ô dưới tranh (chat chỉ để nói chuyện, không tính điểm). Không dấu cũng được ("meo"), nhưng đã gõ dấu thì phải đúng dấu. Sai một chữ thì chỉ bạn được báo "gần đúng rồi". Đoán đúng thì người khác không thấy câu của bạn.`,
          }),
        ],
      }),
      (0, z.jsxs)(U, {
        number: `4`,
        title: `Điểm`,
        children: [
          (0, z.jsxs)(`div`, {
            className: `vd-guide-points`,
            "aria-hidden": `true`,
            children: [
              (0, z.jsx)(`span`, {
                className: `vd-guide-points-bar`,
                children: (0, z.jsx)(`span`, {}),
              }),
              (0, z.jsxs)(`span`, {
                className: `vd-guide-points-ends`,
                children: [(0, z.jsx)(`b`, { children: a }), (0, z.jsx)(`b`, { children: o })],
              }),
              (0, z.jsxs)(`span`, {
                className: `vd-guide-points-ends`,
                children: [
                  (0, z.jsx)(`small`, { children: `đoán ngay` }),
                  (0, z.jsx)(`small`, { children: `sát giờ` }),
                ],
              }),
            ],
          }),
          (0, z.jsxs)(`p`, {
            children: [
              `Đoán càng nhanh càng nhiều điểm: từ `,
              i.max,
              ` xuống `,
              i.min,
              `, người đầu tiên thêm `,
              i.firstBonus,
              `, người thứ hai thêm `,
              i.secondBonus,
              `. Người vẽ được tới `,
              i.drawer,
              ` điểm nếu ai cũng đoán ra.`,
            ],
          }),
        ],
      }),
      (0, z.jsxs)(U, {
        number: `5`,
        title: `Tranh không phù hợp`,
        children: [
          (0, z.jsxs)(`span`, {
            className: `vd-guide-flag`,
            "aria-hidden": `true`,
            children: [
              (0, z.jsx)(l, { src: f, width: 12, height: 12, pixelated: !0 }),
              ` Báo tranh`,
            ],
          }),
          (0, z.jsx)(`p`, {
            children: `Quá nửa người đoán cùng bấm thì lượt đó dừng, tranh bị ẩn và người vẽ không được điểm.`,
          }),
        ],
      }),
    ],
  });
}
export {
  m as S,
  y as _,
  L as a,
  g as b,
  D as c,
  R as d,
  F as f,
  C as g,
  w as h,
  A as i,
  P as l,
  x as m,
  j as n,
  I as o,
  O as p,
  k as r,
  N as s,
  G as t,
  E as u,
  v,
  h as x,
  _ as y,
};
