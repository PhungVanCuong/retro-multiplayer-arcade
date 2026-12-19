import {
  Bt as e,
  Dt as t,
  Gt as n,
  Jt as r,
  Qt as i,
  Rt as a,
  Ut as o,
  Wt as s,
  Yt as c,
  Zt as l,
  c as u,
  i as d,
  o as f,
  s as p,
} from "./dist-BHXiPZMe.js";
import { a as m } from "./Icon-CZ0agIQm.js";
import { t as h } from "./jsx-runtime-NZYk81nU.js";
import { r as g, t as ee } from "./artPacks-D-YXwl1A.js";
import {
  a as _,
  c as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
  t as w,
} from "./guideExamples-BzrUw5QC.js";
import { Lt as te } from "./index-CZ_B3WAM.js";
import { t as T } from "./useMatchClock-Bx24esCf.js";
var ne = `/assets/board-BNATibjp.webp`,
  re = `/assets/pieces-BL4XyQR7.webp`,
  ie = {
    tile: 16,
    frames: [`cell`],
    backdrop: `#14131c`,
    empty: `#2a2838`,
    frame: { shade: `#2b2840`, base: `#4a4566`, light: `#6d6790` },
    sprintFrame: { shade: `#7a2c0c`, base: `#d8611a`, light: `#ffb84a` },
  },
  ae = {
    tile: 16,
    frames: [
      `block-1`,
      `block-2`,
      `block-3`,
      `block-4`,
      `block-5`,
      `block-6`,
      `block-7`,
      `stone`,
      `gold`,
      `glow`,
      `star`,
      `hatch`,
      `ghost-1`,
      `ghost-2`,
      `ghost-3`,
      `ghost-4`,
      `ghost-5`,
      `ghost-6`,
      `ghost-7`,
      `pip`,
    ],
    flat: {
      1: `#e24b4a`,
      2: `#378add`,
      3: `#d95b9a`,
      4: `#ee7a22`,
      5: `#7f77dd`,
      6: `#5fa02a`,
      7: `#1d9e75`,
      8: `#8a8a92`,
    },
    gold: `#f2c12e`,
    star: `#fff6c8`,
    starEdge: `#6b4a00`,
  },
  oe = [
    `block-1`,
    `block-2`,
    `block-3`,
    `block-4`,
    `block-5`,
    `block-6`,
    `block-7`,
    `stone`,
    `gold`,
    `glow`,
    `star`,
    `hatch`,
    `ghost-1`,
    `ghost-2`,
    `ghost-3`,
    `ghost-4`,
    `ghost-5`,
    `ghost-6`,
    `ghost-7`,
    `pip`,
  ],
  se = [`cell`],
  E = ee(
    Object.assign({
      "../../assets/bat-tran/art/default/board.png": ne,
      "../../assets/bat-tran/art/default/pieces.png": re,
    }),
  ),
  ce = Object.assign({
    "../../assets/bat-tran/art/default/board.json": ie,
    "../../assets/bat-tran/art/default/pieces.json": ae,
  });
function D(e, t) {
  let n = ce[`../../assets/bat-tran/art/${e}/${t}.json`];
  if (!n) throw Error(`Art folder "${e}" is missing: ${t}.json`);
  return n;
}
var O = (e) => Number.parseInt(e.replace(`#`, ``), 16),
  k = (e) => ({ shade: O(e.shade), base: O(e.base), light: O(e.light) });
function A(e, t, n) {
  let r = t.filter((e) => !n.includes(e));
  if (r.length) throw Error(`Art folder "${e}" has no frame ${r.join(`, `)}`);
  return Object.fromEntries(t.map((e) => [e, n.indexOf(e)]));
}
function le(e, t) {
  let n = D(e, `pieces`);
  return {
    label: t,
    pixelArt: !0,
    url: g(E, e, [`pieces`]).pieces,
    tile: n.tile,
    frames: A(e, oe, n.frames),
    flat: Object.fromEntries(Object.entries(n.flat).map(([e, t]) => [Number(e), O(t)])),
    gold: O(n.gold),
    star: O(n.star),
    starEdge: O(n.starEdge),
  };
}
function ue(e, t) {
  let n = D(e, `board`);
  return {
    label: t,
    pixelArt: !0,
    url: g(E, e, [`board`]).board,
    tile: n.tile,
    frames: A(e, se, n.frames),
    backdrop: O(n.backdrop),
    empty: O(n.empty),
    frame: k(n.frame),
    sprintFrame: k(n.sprintFrame),
  };
}
var de = { default: le(`default`, `Khối`) },
  fe = { default: ue(`default`, `Đêm`) };
function j(e, t) {
  return t === 8 ? e.frames.stone : e.frames[`block-${t}`];
}
function M(e, t) {
  return e.frames[`ghost-${t}`];
}
var N = {
  attack: 16747580,
  locked: 14830410,
  line: 16774064,
  selected: 15909166,
  refused: 14830410,
  aim: 16734792,
  aimBite: 16767439,
  lead: 15909166,
};
function P(e) {
  return l.indexOf(i[e].family) + 1;
}
function pe(e, t, n) {
  let r = (r) => {
    let i = (e >> r) & 255;
    return Math.round(i + (((t >> r) & 255) - i) * n) << r;
  };
  return r(16) | r(8) | r(0);
}
var me = 1 + (n.max - 1) / n.step,
  F = [10276863, 16774064, 15909166, 16747580, 16731967];
function I(e) {
  return F[Math.min(F.length, Math.max(1, Math.floor(e))) - 1];
}
function L(e) {
  return `#${I(e).toString(16).padStart(6, `0`)}`;
}
var R = h(),
  z = 32,
  B = 16,
  he = 3,
  V = (e) => `#${e.toString(16).padStart(6, `0`)}`,
  H = (e, t, n) => ({
    "--btg-px": `${t / 16}px`,
    "--btg-frame": `${(t / 16) * he}px`,
    "--btg-shade": V(e.shade),
    "--btg-base": V(e.base),
    "--btg-light": V(e.light),
    "--btg-backdrop": V(n),
  });
function U({ url: e, index: t, size: n }) {
  return (0, R.jsx)(`span`, {
    className: `btg-tile`,
    style: {
      backgroundImage: `url("${e}")`,
      backgroundSize: `auto ${n}px`,
      backgroundPosition: `${-t * n}px 0`,
      width: n,
      height: n,
    },
  });
}
function W({
  art: e,
  board: t,
  size: n = z,
  rows: r = [0, 7],
  ghost: i,
  locked: a = [],
  gold: o,
  marks: s = {},
  sprint: l = !1,
  label: u,
}) {
  let { pieces: d } = e,
    f = new Map(),
    p = new Set();
  if (i) {
    let e = c(t, i.piece, i.row, i.col);
    for (let t of e.filled) f.set(t, M(d, P(i.piece)));
    for (let t of e.rows) for (let e = 0; e < 8; e++) p.add(t * 8 + e);
    for (let t of e.cols) for (let e = 0; e < 8; e++) p.add(e * 8 + t);
  }
  let m = new Set(a),
    h = [];
  for (let e = r[0]; e <= r[1]; e++) for (let t = 0; t < 8; t++) h.push(e * 8 + t);
  return (0, R.jsx)(`div`, {
    className: `btg-board`,
    style: H(l ? e.board.sprintFrame : e.board.frame, n, e.board.backdrop),
    role: `img`,
    "aria-label": u,
    children: (0, R.jsx)(`div`, {
      className: `btg-grid`,
      style: { gridTemplateColumns: `repeat(8, ${n}px)` },
      children: h.map((r) => {
        let i = t[r] ?? 0;
        return (0, R.jsxs)(
          `span`,
          {
            className: `btg-cell`,
            children: [
              (0, R.jsx)(U, { url: e.board.url, index: e.board.frames.cell, size: n }),
              i !== 0 && (0, R.jsx)(U, { url: d.url, index: j(d, i), size: n }),
              p.has(r) && (0, R.jsx)(`span`, { className: `btg-lit` }),
              f.has(r) && (0, R.jsx)(U, { url: d.url, index: f.get(r), size: n }),
              o === r &&
                (0, R.jsx)(U, {
                  url: d.url,
                  index: i === 0 ? d.frames.glow : d.frames.gold,
                  size: n,
                }),
              o === r &&
                (0, R.jsx)(U, {
                  url: d.url,
                  index: i === 0 ? d.frames.pip : d.frames.star,
                  size: n,
                }),
              m.has(r) && (0, R.jsx)(U, { url: d.url, index: d.frames.hatch, size: n }),
              s[r] !== void 0 && (0, R.jsx)(`span`, { className: `btg-mark`, children: s[r] }),
            ],
          },
          r,
        );
      }),
    }),
  });
}
function G({ art: e, cells: t, frame: n, size: r = z, label: i }) {
  let a = Math.max(...t.map(([e]) => e)) + 1,
    o = Math.max(...t.map(([, e]) => e)) + 1;
  return (0, R.jsx)(`span`, {
    className: `btg-shape`,
    style: { width: o * r, height: a * r },
    role: `img`,
    "aria-label": i,
    children: t.map(([t, i]) =>
      (0, R.jsx)(
        `span`,
        {
          style: { left: i * r, top: t * r },
          children: (0, R.jsx)(U, { url: e.pieces.url, index: n, size: r }),
        },
        `${t},${i}`,
      ),
    ),
  });
}
function K({ art: e, piece: t, size: n = z, ghost: r = !1 }) {
  let a = P(t),
    o = r ? M(e.pieces, a) : j(e.pieces, a);
  return (0, R.jsx)(G, {
    art: e,
    cells: i[t].cells,
    frame: o,
    size: n,
    label: `Mảnh ${i[t].cells.length} ô`,
  });
}
function q({ value: e, tone: t }) {
  return (0, R.jsx)(`b`, {
    className: `btg-points`,
    "data-tone": t,
    children: e < 0 ? `−${-e}` : `+${e}`,
  });
}
function ge({ number: e, title: t, children: n }) {
  return (0, R.jsxs)(`section`, {
    className: `btg-section`,
    children: [
      (0, R.jsxs)(`h3`, {
        children: [(0, R.jsx)(`span`, { children: String(e).padStart(2, `0`) }), t],
      }),
      n,
    ],
  });
}
var J = () => (0, R.jsx)(`span`, { className: `btg-arrow`, "aria-hidden": `true` }),
  Y = (e, t = 0) => {
    let n = e.moves[t];
    return { piece: e.tray[n.slot], row: n.row, col: n.col };
  },
  X = v(S),
  _e = v(S, !0),
  Z = v(C),
  Q = v(b),
  ve = v(_),
  $ = v(w),
  ye = v(y),
  be = _.board.map((e, t) => (x.cells.includes(t) ? 8 : e)),
  xe = (e) => o.perLineBase * e * e;
function Se({ art: i, rules: c }) {
  let { pieces: l } = i,
    h = [],
    g = c.duration > 0;
  return (
    h.push({
      title: `Mục tiêu`,
      body: (0, R.jsxs)(`div`, {
        className: `btg-row btg-panel`,
        children: [
          (0, R.jsx)(W, { art: i, board: S.board, size: B, label: `Bàn 8×8 có vài khối` }),
          (0, R.jsxs)(`ul`, {
            className: `btg-list`,
            children: [
              (0, R.jsxs)(`li`, {
                children: [
                  `Mỗi người một bàn `,
                  (0, R.jsxs)(`b`, { children: [8, `×`, 8] }),
                  `, cùng nhận những mảnh như nhau, theo cùng thứ tự.`,
                ],
              }),
              (0, R.jsxs)(`li`, {
                children: [
                  (0, R.jsx)(`span`, {
                    className: `btg-clock`,
                    children: g ? T(c.duration * 1e3) : `∞`,
                  }),
                  ` `,
                  g
                    ? `Hết giờ, ai nhiều điểm nhất thắng. Bằng điểm thì ai xoá nhiều đường hơn.`
                    : `Ván này không giới hạn: chơi đến khi hết chỗ đặt.`,
                ],
              }),
            ],
          }),
        ],
      }),
    }),
    h.push({
      title: `Đặt mảnh`,
      body: (0, R.jsxs)(R.Fragment, {
        children: [
          (0, R.jsxs)(`div`, {
            className: `btg-row`,
            children: [
              (0, R.jsxs)(`figure`, {
                className: `btg-panel`,
                children: [
                  (0, R.jsx)(`span`, {
                    className: `btg-tray`,
                    children: S.tray.map((e, t) => (0, R.jsx)(K, { art: i, piece: e }, t)),
                  }),
                  (0, R.jsxs)(`figcaption`, {
                    children: [
                      `Khay có `,
                      (0, R.jsxs)(`b`, { children: [3, ` mảnh`] }),
                      `. Đặt hết thì có khay mới.`,
                    ],
                  }),
                ],
              }),
              (0, R.jsxs)(`figure`, {
                className: `btg-panel`,
                children: [
                  (0, R.jsx)(W, {
                    art: i,
                    board: S.board,
                    rows: [4, 7],
                    ghost: Y(S),
                    label: `Mảnh đang kéo hiện bóng mờ trên bàn, các đường sẽ xoá sáng lên`,
                  }),
                  (0, R.jsxs)(`figcaption`, {
                    children: [
                      (0, R.jsx)(`b`, { children: `Kéo` }),
                      ` mảnh lên bàn: bóng mờ là chỗ nó sẽ nằm, đường sẽ xoá sáng lên.`,
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, R.jsxs)(`p`, {
            className: `btg-note`,
            children: [
              `Hoặc `,
              (0, R.jsx)(`b`, { children: `chạm` }),
              ` một mảnh rồi chạm ô cho góc trên bên trái của nó. Mảnh `,
              (0, R.jsx)(`b`, { children: `không xoay` }),
              ` được.`,
            ],
          }),
        ],
      }),
    }),
    h.push({
      title: `Xoá hàng và cột`,
      body: (0, R.jsxs)(R.Fragment, {
        children: [
          (0, R.jsxs)(`div`, {
            className: `btg-row`,
            children: [
              (0, R.jsxs)(`figure`, {
                className: `btg-panel`,
                children: [
                  (0, R.jsx)(W, {
                    art: i,
                    board: S.board,
                    ghost: Y(S),
                    label: `Mảnh chữ L lấp đầy cột đầu và hàng cuối`,
                  }),
                  (0, R.jsx)(`figcaption`, { children: `Lấp đầy một hàng hoặc một cột` }),
                ],
              }),
              (0, R.jsx)(J, {}),
              (0, R.jsxs)(`figure`, {
                className: `btg-panel`,
                children: [
                  (0, R.jsx)(W, { art: i, board: X.board, label: `Hàng cuối và cột đầu đã xoá` }),
                  (0, R.jsxs)(`figcaption`, {
                    children: [`Cả hai cùng xoá: `, (0, R.jsx)(q, { value: X.points[0] })],
                  }),
                ],
              }),
            ],
          }),
          (0, R.jsx)(`table`, {
            className: `btg-table`,
            children: (0, R.jsxs)(`tbody`, {
              children: [
                (0, R.jsxs)(`tr`, {
                  children: [
                    (0, R.jsx)(`th`, { children: `Mỗi ô đặt xuống` }),
                    (0, R.jsx)(`td`, { children: (0, R.jsx)(q, { value: o.perCell }) }),
                  ],
                }),
                [1, 2, 3, 4].map((e) =>
                  (0, R.jsxs)(
                    `tr`,
                    {
                      children: [
                        (0, R.jsxs)(`th`, { children: [`Xoá `, e, ` đường cùng lúc`] }),
                        (0, R.jsx)(`td`, { children: (0, R.jsx)(q, { value: xe(e) }) }),
                      ],
                    },
                    e,
                  ),
                ),
                (0, R.jsxs)(`tr`, {
                  children: [
                    (0, R.jsx)(`th`, { children: `Xoá sạch bàn` }),
                    (0, R.jsxs)(`td`, {
                      children: [`thêm `, (0, R.jsx)(q, { value: o.boardClear })],
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    }),
    h.push({
      title: `Chuỗi`,
      body: (0, R.jsxs)(R.Fragment, {
        children: [
          (0, R.jsxs)(`div`, {
            className: `btg-row btg-panel`,
            children: [
              (0, R.jsx)(W, {
                art: i,
                board: C.board,
                rows: C.rows,
                marks: Object.fromEntries(C.moves.map((e, t) => [e.row * 8 + e.col, t + 1])),
                label: `Ba hàng mỗi hàng thiếu một ô, lấp lần lượt`,
              }),
              (0, R.jsx)(`ol`, {
                className: `btg-streak`,
                children: Z.clears.map((e, t) =>
                  (0, R.jsxs)(
                    `li`,
                    {
                      children: [
                        (0, R.jsx)(`span`, { className: `btg-step`, children: t + 1 }),
                        (0, R.jsxs)(`span`, {
                          className: `btg-times`,
                          children: [`×`, e.multiplier],
                        }),
                        (0, R.jsx)(q, { value: Z.points[t] }),
                      ],
                    },
                    t,
                  ),
                ),
              }),
            ],
          }),
          (0, R.jsxs)(`p`, {
            className: `btg-note`,
            children: [
              `Lần đặt nào cũng xoá được thì chuỗi tăng, điểm xoá nhân`,
              ` `,
              [1, 2, 3, 4, 5].map((e) => `×${r(e)}`).join(`, `),
              `, tối đa `,
              (0, R.jsxs)(`b`, { children: [`×`, n.max] }),
              `.`,
              ` `,
              (0, R.jsxs)(`b`, { children: [n.missesToReset, ` lần đặt`] }),
              ` liền không xoá gì thì chuỗi mất.`,
            ],
          }),
        ],
      }),
    }),
    g &&
      h.push({
        title: `Nổ bàn`,
        body: (0, R.jsxs)(`div`, {
          className: `btg-row btg-panel`,
          children: [
            (0, R.jsx)(W, {
              art: i,
              board: b.board,
              ghost: Y(b),
              label: `Bàn gần kín, không còn chỗ cho mảnh 3×3 và mảnh 5 ô`,
            }),
            (0, R.jsxs)(`div`, {
              className: `btg-stuck`,
              children: [
                (0, R.jsx)(`span`, {
                  className: `btg-tray`,
                  children: b.tray
                    .slice(1)
                    .map((e) =>
                      (0, R.jsxs)(
                        `span`,
                        {
                          className: `btg-refused`,
                          children: [
                            (0, R.jsx)(K, { art: i, piece: e, size: B }),
                            (0, R.jsx)(m, { src: te, width: 12, height: 12, pixelated: !0 }),
                          ],
                        },
                        e,
                      ),
                    ),
                }),
                (0, R.jsxs)(`p`, {
                  children: [
                    `Mảnh còn lại không vừa chỗ nào: `,
                    (0, R.jsx)(`b`, { children: `bàn nổ` }),
                    `, mất `,
                    Math.round(e.penalty * 100),
                    `% điểm.`,
                  ],
                }),
                (0, R.jsxs)(`p`, {
                  className: `btg-burst`,
                  children: [
                    Q.score + Q.burst,
                    ` điểm `,
                    (0, R.jsx)(q, { value: -Q.burst, tone: `loss` }),
                    ` = `,
                    Q.score,
                  ],
                }),
                (0, R.jsxs)(`p`, {
                  children: [
                    `Chờ `,
                    e.stunMs / 1e3,
                    ` giây rồi chơi tiếp trên bàn trống. Chuỗi mất.`,
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
    h.push({
      title: `Đá rơi`,
      body: (0, R.jsxs)(R.Fragment, {
        children: [
          (0, R.jsxs)(`div`, {
            className: `btg-row`,
            children: [
              (0, R.jsxs)(`figure`, {
                className: `btg-panel`,
                children: [
                  (0, R.jsx)(W, {
                    art: i,
                    board: _.board,
                    rows: _.rows,
                    locked: x.cells,
                    label: `Ba ô có sọc đỏ: đá sắp rơi vào`,
                  }),
                  (0, R.jsxs)(`figcaption`, {
                    children: [`Sọc đỏ: khoá `, p.telegraphMs / 1e3, ` giây`],
                  }),
                ],
              }),
              (0, R.jsx)(J, {}),
              (0, R.jsxs)(`figure`, {
                className: `btg-panel`,
                children: [
                  (0, R.jsx)(W, {
                    art: i,
                    board: be,
                    rows: _.rows,
                    label: `Đá đã rơi vào ba ô đó`,
                  }),
                  (0, R.jsx)(`figcaption`, { children: `Đá rơi, chiếm ô như mảnh` }),
                ],
              }),
              (0, R.jsxs)(`figure`, {
                className: `btg-panel`,
                children: [
                  (0, R.jsx)(W, {
                    art: i,
                    board: _.board,
                    rows: _.rows,
                    ghost: Y(_),
                    label: `Hàng có đá được lấp đầy`,
                  }),
                  (0, R.jsxs)(`figcaption`, {
                    children: [`Hàng có đá vẫn xoá: `, (0, R.jsx)(q, { value: ve.points[0] })],
                  }),
                ],
              }),
            ],
          }),
          (0, R.jsxs)(`p`, {
            className: `btg-note`,
            children: [
              g ? `Cứ ${p.everyMs / 1e3} giây` : `Cứ ${p.untimedEvery} lần đặt`,
              ` một khối đá rơi xuống mọi bàn. Đá to dần:`,
              ` `,
              g
                ? `đầu ván 1 ô, giữa ván 2 ô, tăng tốc 3 ô${c.aimLeader ? ` cho người dẫn đầu, người khác nhẹ hơn` : ``}.`
                : `${p.untimedRamp} khối 1 ô, ${p.untimedRamp} khối 2 ô, rồi đủ cỡ. Hàng chấm trên bàn đếm tới khối kế tiếp; đã có sọc đỏ thì đá rơi ở lần đặt sau.`,
              ` Đá rơi lấp đầy hàng thì hàng vẫn xoá, nhưng không có điểm. Đá luôn chừa lại ít nhất một chỗ đặt.`,
            ],
          }),
          c.aimLeader &&
            g &&
            (0, R.jsxs)(`div`, {
              className: `btg-aim`,
              children: [
                [3, 2, 1].map((e) =>
                  (0, R.jsxs)(
                    `figure`,
                    {
                      className: `btg-panel`,
                      children: [
                        (0, R.jsx)(G, {
                          art: i,
                          cells: u[e][e === 3 ? 2 : 0],
                          frame: l.frames.stone,
                          label: `Khối đá ${e} ô`,
                        }),
                        (0, R.jsx)(`figcaption`, {
                          children: e === 3 ? `Hạng 1` : e === 2 ? `Hạng 2` : `Còn lại`,
                        }),
                      ],
                    },
                    e,
                  ),
                ),
                (0, R.jsx)(`p`, {
                  className: `btg-note`,
                  children: `Nhắm người dẫn đầu: giữa ván hạng 1 nhận 2 ô, còn lại 1 ô; tăng tốc thì như hình. Bốn góc đỏ quanh avatar là người đang bị nhắm.`,
                }),
              ],
            }),
        ],
      }),
    }),
    g &&
      h.push({
        title: `Tăng tốc`,
        body: (0, R.jsxs)(`div`, {
          className: `btg-row btg-panel`,
          children: [
            (0, R.jsx)(`span`, {
              className: `btg-sprint`,
              style: H(i.board.sprintFrame, z, i.board.backdrop),
              children: T(s.lastMs),
            }),
            (0, R.jsxs)(`ul`, {
              className: `btg-list`,
              children: [
                (0, R.jsxs)(`li`, {
                  children: [
                    s.lastMs / 1e3,
                    ` giây cuối: mọi điểm `,
                    (0, R.jsxs)(`b`, { children: [`×`, s.factor] }),
                    `, cộng dồn với chuỗi. Ví dụ xoá hàng và cột ở trên:`,
                    ` `,
                    (0, R.jsx)(q, { value: X.points[0] }),
                    ` thành `,
                    (0, R.jsx)(q, { value: _e.points[0] }),
                    `.`,
                  ],
                }),
                (0, R.jsxs)(`li`, {
                  children: [
                    `Đá rơi dày hơn: cứ `,
                    (0, R.jsxs)(`b`, { children: [s.everyMs / 1e3, ` giây`] }),
                    ` một lần. Khung bàn cháy cam.`,
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
    c.comboAttack &&
      g &&
      h.push({
        title: `Combo tấn công`,
        body: (0, R.jsxs)(R.Fragment, {
          children: [
            (0, R.jsxs)(`div`, {
              className: `btg-row`,
              children: [
                (0, R.jsxs)(`figure`, {
                  className: `btg-panel`,
                  children: [
                    (0, R.jsx)(W, {
                      art: i,
                      board: w.board,
                      rows: w.rows,
                      ghost: Y(w),
                      label: `Một mảnh lấp đầy ba hàng cùng lúc`,
                    }),
                    (0, R.jsxs)(`figcaption`, {
                      children: [
                        `Xoá `,
                        f.linesForOne,
                        ` đường: `,
                        (0, R.jsx)(q, { value: $.points[0] }),
                      ],
                    }),
                  ],
                }),
                (0, R.jsx)(J, {}),
                (0, R.jsxs)(`figure`, {
                  className: `btg-panel`,
                  children: [
                    (0, R.jsxs)(`span`, {
                      className: `btg-sent`,
                      children: [
                        (0, R.jsx)(U, { url: i.board.url, index: i.board.frames.cell, size: z }),
                        (0, R.jsx)(U, { url: l.url, index: l.frames.hatch, size: z }),
                      ],
                    }),
                    (0, R.jsxs)(`figcaption`, {
                      children: [
                        `Mỗi đối thủ nhận thêm `,
                        (0, R.jsxs)(`b`, { children: [$.attack, ` ô đá`] }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, R.jsxs)(`p`, {
              className: `btg-note`,
              children: [
                `Từ `,
                f.linesForTwo,
                ` đường, hoặc xoá sạch bàn: `,
                (0, R.jsx)(`b`, { children: `2 ô` }),
                `. Mỗi người gửi tối đa một lần trong `,
                f.cooldownMs / 1e3,
                ` giây. Đá tấn công cũng báo trước`,
                ` `,
                p.telegraphMs / 1e3,
                ` giây như đá thường.`,
              ],
            }),
          ],
        }),
      }),
    g &&
      h.push({
        title: `Ô vàng`,
        body: (0, R.jsxs)(R.Fragment, {
          children: [
            (0, R.jsxs)(`div`, {
              className: `btg-row`,
              children: [
                (0, R.jsxs)(`figure`, {
                  className: `btg-panel`,
                  children: [
                    (0, R.jsxs)(`span`, {
                      className: `btg-golds`,
                      children: [
                        (0, R.jsxs)(`span`, {
                          className: `btg-sent`,
                          children: [
                            (0, R.jsx)(U, {
                              url: i.board.url,
                              index: i.board.frames.cell,
                              size: z,
                            }),
                            (0, R.jsx)(U, { url: l.url, index: l.frames.glow, size: z }),
                            (0, R.jsx)(U, { url: l.url, index: l.frames.pip, size: z }),
                          ],
                        }),
                        (0, R.jsxs)(`span`, {
                          className: `btg-sent`,
                          children: [
                            (0, R.jsx)(U, { url: l.url, index: l.frames.gold, size: z }),
                            (0, R.jsx)(U, { url: l.url, index: l.frames.star, size: z }),
                          ],
                        }),
                      ],
                    }),
                    (0, R.jsx)(`figcaption`, {
                      children: `Ô có sao, trên ô trống hay trên một khối`,
                    }),
                  ],
                }),
                (0, R.jsxs)(`figure`, {
                  className: `btg-panel`,
                  children: [
                    (0, R.jsx)(W, {
                      art: i,
                      board: y.board,
                      rows: y.rows,
                      ghost: Y(y),
                      gold: y.gold,
                      label: `Hàng đi qua ô vàng được lấp đầy`,
                    }),
                    (0, R.jsxs)(`figcaption`, {
                      children: [
                        `Xoá hàng hoặc cột đi qua ô vàng: thêm `,
                        (0, R.jsx)(q, { value: ye.gold }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, R.jsxs)(`p`, {
              className: `btg-note`,
              children: [
                `Cùng một ô trên mọi bàn, `,
                d.firstMs / 1e3,
                ` giây sau khi bắt đầu rồi cứ `,
                d.everyMs / 1e3,
                ` giây một lần. Ai xoá hàng hoặc cột qua nó `,
                (0, R.jsx)(`b`, { children: `trước` }),
                ` thì được, không nhân theo chuỗi (lúc tăng tốc `,
                o.gold * s.factor,
                `). Viền quanh ô ngắn dần, không ai lấy thì nó tắt sau `,
                d.lifeMs / 1e3,
                ` giây. Chỉ có ở ván tính giờ.`,
              ],
            }),
          ],
        }),
      }),
    h.push({
      title: `Không giới hạn`,
      body: (0, R.jsxs)(`p`, {
        className: `btg-note btg-panel btg-plain`,
        children: [
          `Không đồng hồ. Hết chỗ đặt là `,
          (0, R.jsx)(`b`, { children: `hết ván` }),
          `, không nổ bàn. Đá rơi cứ `,
          p.untimedEvery,
          ` lần đặt, không có ô vàng. Chơi một mình: khay mới được chọn theo bàn, để có cách đặt hết cả ba mảnh nếu bàn còn cho phép, và đá không phá khay còn đặt hết được. Chơi nhiều người: mọi người nhận cùng khay; ai hết chỗ, hay đứng yên`,
          ` `,
          a / 1e3,
          ` giây, thì bàn tối lại với chữ Hết chỗ, những người còn lại chơi tiếp; hết người chơi thì nhiều điểm nhất thắng.`,
        ],
      }),
    }),
    (0, R.jsxs)(`div`, {
      className: `game-guide btg`,
      style: { "--btg-line": V(N.line) },
      children: [
        (0, R.jsxs)(`header`, {
          className: `btg-heading`,
          children: [
            (0, R.jsx)(`h2`, { children: t[`bat-tran`].title.toLocaleUpperCase(`vi`) }),
            (0, R.jsx)(`p`, {
              children: `Xếp mảnh lên bàn, lấp đầy hàng hoặc cột để xoá chúng. Xoá nhiều đường cùng lúc, giữ chuỗi, và đừng để hết chỗ đặt.`,
            }),
          ],
        }),
        h.map((e, t) =>
          (0, R.jsx)(ge, { number: t + 1, title: e.title, children: e.body }, e.title),
        ),
      ],
    })
  );
}
export {
  P as a,
  fe as c,
  M as d,
  pe as i,
  de as l,
  N as n,
  I as o,
  me as r,
  L as s,
  Se as t,
  j as u,
};
