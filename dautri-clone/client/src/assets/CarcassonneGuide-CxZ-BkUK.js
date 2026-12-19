import { Dt as e } from "./dist-BHXiPZMe.js";
import {
  S as t,
  _ as n,
  a as r,
  b as i,
  f as a,
  o,
  p as s,
  r as c,
  s as l,
  u,
  x as d,
  y as f,
} from "./art-yYAmXwhQ.js";
import { a as p, c as m } from "./Icon-CZ0agIQm.js";
import { t as h } from "./jsx-runtime-NZYk81nU.js";
import { n as g } from "./Modal-D1yP-8ds.js";
import { Lt as _, On as v } from "./index-CZ_B3WAM.js";
import { t as y } from "./undo-pixel-DED6MFiM.js";
var b = h();
function x({ atlas: e, tile: t, rot: n = 0, size: r }) {
  return (0, b.jsx)(`span`, {
    className: `carc-tile-image`,
    style: { "--atlas": `url("${e}")`, "--size": `${r}px`, "--row": t, "--col": n },
    "aria-hidden": `true`,
  });
}
function S({ session: e, atlas: n, open: r, onClose: a }) {
  let o = [...e.board.map((e) => e.tile), ...e.discarded, ...(e.tile === null ? [] : [e.tile])],
    s = i(o),
    c = Object.keys(t);
  return (0, b.jsx)(g, {
    open: r,
    onClose: a,
    label: `Thẻ còn trong túi`,
    title: `Còn ${e.deckLeft} thẻ trong túi`,
    size: `md`,
    children: (0, b.jsx)(`ul`, {
      className: `carc-left-grid`,
      children: c.map((e) => {
        let t = d.findIndex((t) => t.type === e);
        return (0, b.jsxs)(
          `li`,
          {
            "data-empty": s[e] === 0 || void 0,
            children: [
              (0, b.jsx)(x, { atlas: n, tile: t, size: 48 }),
              (0, b.jsxs)(`span`, { children: [`×`, s[e]] }),
            ],
          },
          e,
        );
      }),
    }),
  });
}
var C = (e, t = 0) => d.findIndex((t) => t.type === e) + t,
  w = {
    tiles: [
      { tile: C(`D`), x: 0, y: 0, rot: 0 },
      { tile: C(`U`), x: 1, y: 0, rot: 1 },
    ],
    meeples: [],
  },
  T = {
    tiles: [
      { tile: C(`D`), x: 0, y: 0, rot: 0 },
      { tile: C(`E`), x: 1, y: 0, rot: 3 },
    ],
    meeples: [],
  },
  E = C(`D`),
  D = [
    {
      name: `Hiệp sĩ`,
      where: `trong thành`,
      farmer: !1,
      board: {
        tiles: [{ tile: E, x: 0, y: 0, rot: 0 }],
        meeples: [{ seat: `1`, x: 0, y: 0, region: 0 }],
      },
    },
    {
      name: `Đạo tặc`,
      where: `trên đường`,
      farmer: !1,
      board: {
        tiles: [{ tile: E, x: 0, y: 0, rot: 0 }],
        meeples: [{ seat: `2`, x: 0, y: 0, region: 1 }],
      },
    },
    {
      name: `Tu sĩ`,
      where: `trong tu viện`,
      farmer: !1,
      board: {
        tiles: [{ tile: C(`B`), x: 0, y: 0, rot: 0 }],
        meeples: [{ seat: `3`, x: 0, y: 0, region: 0 }],
      },
    },
    {
      name: `Nông dân`,
      where: `nằm trên đồng cỏ`,
      farmer: !0,
      board: {
        tiles: [{ tile: E, x: 0, y: 0, rot: 0 }],
        meeples: [{ seat: `4`, x: 0, y: 0, region: 3 }],
      },
    },
  ],
  O = {
    tiles: [
      { tile: C(`E`), x: 0, y: 0, rot: 2 },
      { tile: C(`E`, 1), x: 0, y: 1, rot: 0 },
    ],
    meeples: [{ seat: `1`, x: 0, y: 0, region: 0 }],
  },
  k = {
    tiles: [
      { tile: C(`W`), x: 0, y: 0, rot: 0 },
      { tile: C(`U`), x: 1, y: 0, rot: 1 },
      { tile: C(`A`), x: 2, y: 0, rot: 1 },
    ],
    meeples: [{ seat: `2`, x: 1, y: 0, region: 0 }],
  },
  A = C(`B`),
  j = {
    tiles: [
      { tile: C(`E`), x: 0, y: 0, rot: 2 },
      { tile: C(`G`), x: 0, y: 1, rot: 0 },
      { tile: C(`E`, 1), x: 0, y: 2, rot: 0 },
    ],
    meeples: [
      { seat: `1`, x: 0, y: 0, region: 0 },
      { seat: `2`, x: 0, y: 1, region: 0 },
      { seat: `1`, x: 0, y: 2, region: 0 },
    ],
  },
  M = { tiles: O.tiles, meeples: [{ seat: `4`, x: 0, y: 1, region: 1 }] };
function N(e, t = !1) {
  let r = s(u(e.tiles)),
    i = e.meeples[0],
    o = r.features[r.of.get(n(i.x, i.y, i.region))];
  return a(o, r, t);
}
var P = [
  [
    [
      [31, 53],
      [32, 30],
      [51, 14],
    ],
    [
      [9, 31],
      [32, 29],
      [49, 51],
    ],
    [
      [32, 10],
      [33, 29],
      [12, 49],
    ],
    [
      [54, 32],
      [33, 30],
      [12, 13],
    ],
  ],
  [
    [
      [31, 52],
      [30, 30],
      [48, 14],
    ],
    [
      [9, 31],
      [32, 27],
      [49, 48],
    ],
    [
      [32, 11],
      [35, 29],
      [15, 49],
    ],
    [
      [53, 32],
      [33, 32],
      [50, 13],
    ],
  ],
  [
    [
      [34, 31],
      [13, 50],
    ],
    [
      [31, 31],
      [51, 15],
    ],
    [
      [31, 28],
      [50, 13],
    ],
    [
      [34, 28],
      [50, 50],
    ],
  ],
  [
    [
      [30, 29],
      [50, 50],
    ],
    [
      [33, 27],
      [13, 50],
    ],
    [
      [35, 30],
      [13, 13],
    ],
    [
      [32, 32],
      [50, 13],
    ],
  ],
  [
    [
      [33, 30],
      [13, 50],
    ],
    [
      [32, 30],
      [50, 13],
    ],
    [
      [32, 29],
      [50, 13],
    ],
    [
      [33, 29],
      [50, 50],
    ],
  ],
  [
    [
      [31, 30],
      [50, 14],
    ],
    [
      [32, 28],
      [49, 50],
    ],
    [
      [34, 29],
      [13, 49],
    ],
    [
      [33, 31],
      [13, 13],
    ],
  ],
  [[[31, 31]], [[31, 31]], [[31, 31]], [[31, 31]]],
  [
    [
      [40, 7],
      [31, 31],
      [17, 21],
      [37, 49],
    ],
    [
      [56, 40],
      [32, 31],
      [42, 17],
      [14, 37],
    ],
    [
      [23, 56],
      [32, 32],
      [46, 42],
      [26, 14],
    ],
    [
      [7, 23],
      [31, 32],
      [21, 46],
      [49, 26],
    ],
  ],
  [
    [
      [32, 11],
      [35, 35],
      [6, 21],
      [15, 50],
    ],
    [
      [52, 32],
      [28, 35],
      [42, 6],
      [13, 15],
    ],
    [
      [31, 52],
      [28, 28],
      [57, 42],
      [48, 13],
    ],
    [
      [11, 31],
      [35, 28],
      [21, 57],
      [50, 48],
    ],
  ],
  [
    [
      [32, 9],
      [31, 34],
      [55, 20],
      [16, 49],
    ],
    [
      [54, 32],
      [29, 31],
      [43, 55],
      [14, 16],
    ],
    [
      [31, 54],
      [32, 29],
      [8, 43],
      [47, 14],
    ],
    [
      [9, 31],
      [34, 32],
      [20, 8],
      [49, 47],
    ],
  ],
  [
    [
      [32, 7],
      [32, 28],
      [44, 21],
      [25, 47],
    ],
    [
      [56, 32],
      [35, 32],
      [42, 44],
      [16, 25],
    ],
    [
      [31, 56],
      [31, 35],
      [19, 42],
      [38, 16],
    ],
    [
      [7, 31],
      [28, 31],
      [21, 19],
      [47, 38],
    ],
  ],
  [
    [
      [32, 12],
      [31, 44],
    ],
    [
      [51, 32],
      [19, 31],
    ],
    [
      [31, 51],
      [32, 19],
    ],
    [
      [12, 31],
      [44, 32],
    ],
  ],
  [
    [
      [29, 12],
      [41, 43],
    ],
    [
      [51, 29],
      [20, 41],
    ],
    [
      [34, 51],
      [22, 20],
    ],
    [
      [12, 34],
      [43, 22],
    ],
  ],
  [
    [
      [28, 10],
      [32, 42],
    ],
    [
      [53, 28],
      [21, 32],
    ],
    [
      [35, 53],
      [31, 21],
    ],
    [
      [10, 35],
      [42, 31],
    ],
  ],
  [
    [
      [32, 8],
      [31, 40],
    ],
    [
      [55, 32],
      [23, 31],
    ],
    [
      [31, 55],
      [32, 23],
    ],
    [
      [8, 31],
      [40, 32],
    ],
  ],
  [
    [
      [29, 12],
      [40, 43],
    ],
    [
      [51, 29],
      [20, 40],
    ],
    [
      [34, 51],
      [23, 20],
    ],
    [
      [12, 34],
      [43, 23],
    ],
  ],
  [
    [
      [31, 31],
      [31, 1],
      [31, 62],
    ],
    [
      [31, 31],
      [62, 31],
      [1, 31],
    ],
    [
      [31, 31],
      [31, 62],
      [31, 1],
    ],
    [
      [31, 31],
      [1, 31],
      [62, 31],
    ],
  ],
  [
    [
      [31, 31],
      [31, 3],
      [31, 60],
    ],
    [
      [31, 31],
      [60, 31],
      [3, 31],
    ],
    [
      [31, 31],
      [31, 60],
      [31, 3],
    ],
    [
      [31, 31],
      [3, 31],
      [60, 31],
    ],
  ],
  [
    [
      [31, 28],
      [60, 31],
      [3, 31],
    ],
    [
      [28, 31],
      [31, 60],
      [31, 3],
    ],
    [
      [31, 28],
      [3, 31],
      [60, 31],
    ],
    [
      [28, 31],
      [31, 3],
      [31, 60],
    ],
  ],
  [
    [
      [56, 32],
      [10, 32],
      [34, 18],
    ],
    [
      [31, 56],
      [31, 10],
      [45, 34],
    ],
    [
      [7, 31],
      [53, 31],
      [29, 45],
    ],
    [
      [32, 7],
      [32, 53],
      [18, 29],
    ],
  ],
  [
    [
      [55, 31],
      [12, 28],
      [34, 47],
    ],
    [
      [32, 55],
      [35, 12],
      [16, 34],
    ],
    [
      [8, 32],
      [51, 35],
      [29, 16],
    ],
    [
      [31, 8],
      [28, 51],
      [47, 29],
    ],
  ],
  [
    [
      [55, 32],
      [11, 31],
      [33, 48],
    ],
    [
      [31, 55],
      [32, 11],
      [15, 33],
    ],
    [
      [8, 31],
      [52, 32],
      [30, 15],
    ],
    [
      [32, 8],
      [31, 52],
      [48, 30],
    ],
  ],
  [
    [
      [28, 9],
      [55, 33],
      [23, 41],
    ],
    [
      [54, 28],
      [30, 55],
      [22, 23],
    ],
    [
      [35, 54],
      [8, 30],
      [40, 22],
    ],
    [
      [9, 35],
      [33, 8],
      [41, 40],
    ],
  ],
  [
    [
      [34, 10],
      [56, 34],
      [24, 41],
    ],
    [
      [53, 34],
      [29, 56],
      [22, 24],
    ],
    [
      [29, 53],
      [7, 29],
      [39, 22],
    ],
    [
      [10, 29],
      [34, 7],
      [41, 39],
    ],
  ],
  [
    [
      [31, 10],
      [42, 42],
      [52, 52],
      [17, 37],
    ],
    [
      [53, 31],
      [21, 42],
      [11, 52],
      [26, 17],
    ],
    [
      [32, 53],
      [21, 21],
      [11, 11],
      [46, 26],
    ],
    [
      [10, 32],
      [42, 21],
      [52, 11],
      [37, 46],
    ],
  ],
  [
    [
      [35, 11],
      [34, 49],
      [51, 52],
      [17, 36],
    ],
    [
      [52, 35],
      [14, 34],
      [11, 51],
      [27, 17],
    ],
    [
      [28, 52],
      [29, 14],
      [12, 11],
      [46, 27],
    ],
    [
      [11, 28],
      [49, 29],
      [52, 12],
      [36, 46],
    ],
  ],
  [
    [
      [40, 8],
      [41, 40],
      [51, 52],
      [18, 32],
    ],
    [
      [55, 40],
      [23, 41],
      [11, 51],
      [31, 18],
    ],
    [
      [23, 55],
      [22, 23],
      [12, 11],
      [45, 31],
    ],
    [
      [8, 23],
      [40, 22],
      [52, 12],
      [32, 45],
    ],
  ],
  [
    [
      [32, 7],
      [23, 40],
      [12, 52],
      [46, 34],
    ],
    [
      [56, 32],
      [23, 23],
      [11, 12],
      [29, 46],
    ],
    [
      [31, 56],
      [40, 23],
      [51, 11],
      [17, 29],
    ],
    [
      [7, 31],
      [40, 40],
      [52, 51],
      [34, 17],
    ],
  ],
  [
    [
      [31, 11],
      [26, 44],
      [12, 52],
      [45, 36],
    ],
    [
      [52, 31],
      [19, 26],
      [11, 12],
      [27, 45],
    ],
    [
      [32, 52],
      [37, 19],
      [51, 11],
      [18, 27],
    ],
    [
      [11, 32],
      [44, 37],
      [52, 51],
      [36, 18],
    ],
  ],
  [
    [
      [31, 10],
      [22, 40],
      [12, 52],
      [46, 37],
    ],
    [
      [53, 31],
      [23, 22],
      [11, 12],
      [26, 46],
    ],
    [
      [32, 53],
      [41, 23],
      [51, 11],
      [17, 26],
    ],
    [
      [10, 32],
      [40, 41],
      [52, 51],
      [37, 17],
    ],
  ],
  [
    [
      [31, 11],
      [51, 32],
      [31, 53],
      [9, 32],
      [56, 21],
      [49, 50],
      [12, 51],
    ],
    [
      [52, 31],
      [31, 51],
      [10, 31],
      [31, 9],
      [42, 56],
      [13, 49],
      [12, 12],
    ],
    [
      [32, 52],
      [12, 31],
      [32, 10],
      [54, 31],
      [7, 42],
      [14, 13],
      [51, 12],
    ],
    [
      [11, 32],
      [32, 12],
      [53, 32],
      [32, 54],
      [21, 7],
      [50, 14],
      [51, 51],
    ],
  ],
  [
    [
      [32, 9],
      [53, 31],
      [32, 50],
      [11, 32],
      [8, 20],
      [50, 49],
      [14, 49],
    ],
    [
      [54, 32],
      [32, 53],
      [13, 32],
      [31, 11],
      [43, 8],
      [14, 50],
      [14, 14],
    ],
    [
      [31, 54],
      [10, 32],
      [31, 13],
      [52, 31],
      [55, 43],
      [13, 14],
      [49, 14],
    ],
    [
      [9, 31],
      [31, 10],
      [50, 31],
      [32, 52],
      [20, 55],
      [49, 13],
      [49, 49],
    ],
  ],
  [
    [
      [31, 7],
      [53, 32],
      [32, 52],
      [15, 32],
      [55, 20],
      [50, 50],
      [14, 50],
    ],
    [
      [56, 31],
      [31, 53],
      [11, 32],
      [31, 15],
      [43, 55],
      [13, 50],
      [13, 14],
    ],
    [
      [32, 56],
      [10, 31],
      [31, 11],
      [48, 31],
      [8, 43],
      [13, 13],
      [49, 13],
    ],
    [
      [7, 32],
      [32, 10],
      [52, 31],
      [32, 48],
      [20, 8],
      [50, 13],
      [50, 49],
    ],
  ],
  [
    [
      [26, 26],
      [53, 51],
    ],
    [
      [37, 26],
      [12, 53],
    ],
    [
      [37, 37],
      [10, 12],
    ],
    [
      [26, 37],
      [51, 10],
    ],
  ],
  [
    [
      [27, 25],
      [50, 53],
    ],
    [
      [38, 27],
      [10, 50],
    ],
    [
      [36, 38],
      [13, 10],
    ],
    [
      [25, 36],
      [53, 13],
    ],
  ],
  [
    [
      [27, 26],
      [53, 54],
    ],
    [
      [37, 27],
      [9, 53],
    ],
    [
      [36, 37],
      [10, 9],
    ],
    [
      [26, 36],
      [54, 10],
    ],
  ],
  [
    [
      [25, 25],
      [53, 50],
    ],
    [
      [38, 25],
      [13, 53],
    ],
    [
      [38, 38],
      [10, 13],
    ],
    [
      [25, 38],
      [50, 10],
    ],
  ],
  [
    [
      [24, 26],
      [51, 51],
    ],
    [
      [37, 24],
      [12, 51],
    ],
    [
      [39, 37],
      [12, 12],
    ],
    [
      [26, 39],
      [51, 12],
    ],
  ],
  [
    [
      [21, 20],
      [42, 42],
      [52, 52],
      [22, 56],
    ],
    [
      [43, 21],
      [21, 42],
      [11, 52],
      [7, 22],
    ],
    [
      [42, 43],
      [21, 21],
      [11, 11],
      [41, 7],
    ],
    [
      [20, 42],
      [42, 21],
      [52, 11],
      [56, 41],
    ],
  ],
  [
    [
      [21, 21],
      [42, 42],
      [52, 52],
      [21, 57],
    ],
    [
      [42, 21],
      [21, 42],
      [11, 52],
      [6, 21],
    ],
    [
      [42, 42],
      [21, 21],
      [11, 11],
      [42, 6],
    ],
    [
      [21, 42],
      [42, 21],
      [52, 11],
      [57, 42],
    ],
  ],
  [
    [
      [21, 21],
      [34, 50],
      [52, 52],
      [22, 56],
    ],
    [
      [42, 21],
      [13, 34],
      [11, 52],
      [7, 22],
    ],
    [
      [42, 42],
      [29, 13],
      [11, 11],
      [41, 7],
    ],
    [
      [21, 42],
      [50, 29],
      [52, 11],
      [56, 41],
    ],
  ],
  [
    [
      [18, 19],
      [38, 41],
      [52, 51],
      [49, 23],
    ],
    [
      [44, 18],
      [22, 38],
      [12, 52],
      [40, 49],
    ],
    [
      [45, 44],
      [25, 22],
      [11, 12],
      [14, 40],
    ],
    [
      [19, 45],
      [41, 25],
      [51, 11],
      [23, 14],
    ],
  ],
  [
    [
      [20, 19],
      [42, 40],
      [52, 52],
      [23, 55],
    ],
    [
      [44, 20],
      [23, 42],
      [11, 52],
      [8, 23],
    ],
    [
      [43, 44],
      [21, 23],
      [11, 11],
      [40, 8],
    ],
    [
      [19, 43],
      [40, 21],
      [52, 11],
      [55, 40],
    ],
  ],
  [
    [
      [37, 24],
      [31, 56],
    ],
    [
      [39, 37],
      [7, 31],
    ],
    [
      [26, 39],
      [32, 7],
    ],
    [
      [24, 26],
      [56, 32],
    ],
  ],
  [
    [
      [31, 27],
      [31, 59],
    ],
    [
      [36, 31],
      [4, 31],
    ],
    [
      [31, 36],
      [31, 4],
    ],
    [
      [27, 31],
      [59, 31],
    ],
  ],
  [
    [
      [32, 24],
      [31, 56],
    ],
    [
      [39, 32],
      [7, 31],
    ],
    [
      [31, 39],
      [32, 7],
    ],
    [
      [24, 31],
      [56, 32],
    ],
  ],
  [
    [
      [31, 25],
      [32, 57],
    ],
    [
      [38, 31],
      [6, 32],
    ],
    [
      [32, 38],
      [31, 6],
    ],
    [
      [25, 32],
      [57, 31],
    ],
  ],
  [
    [
      [32, 23],
      [31, 55],
      [43, 59],
      [20, 60],
    ],
    [
      [40, 32],
      [8, 31],
      [4, 43],
      [3, 20],
    ],
    [
      [31, 40],
      [32, 8],
      [20, 4],
      [43, 3],
    ],
    [
      [23, 31],
      [55, 32],
      [59, 20],
      [60, 43],
    ],
  ],
  [
    [
      [36, 23],
      [31, 55],
      [43, 59],
      [19, 59],
    ],
    [
      [40, 36],
      [8, 31],
      [4, 43],
      [4, 19],
    ],
    [
      [27, 40],
      [32, 8],
      [20, 4],
      [44, 4],
    ],
    [
      [23, 27],
      [55, 32],
      [59, 20],
      [59, 44],
    ],
  ],
  [
    [
      [31, 25],
      [32, 57],
      [44, 60],
      [20, 60],
    ],
    [
      [38, 31],
      [6, 32],
      [3, 44],
      [3, 20],
    ],
    [
      [32, 38],
      [31, 6],
      [19, 3],
      [43, 3],
    ],
    [
      [25, 32],
      [57, 31],
      [60, 19],
      [60, 43],
    ],
  ],
  [
    [
      [33, 31],
      [51, 32],
      [15, 38],
    ],
    [
      [32, 33],
      [31, 51],
      [25, 15],
    ],
    [
      [30, 32],
      [12, 31],
      [48, 25],
    ],
    [
      [31, 30],
      [32, 12],
      [38, 48],
    ],
  ],
  [
    [
      [28, 32],
      [48, 31],
      [13, 49],
    ],
    [
      [31, 28],
      [32, 48],
      [14, 13],
    ],
    [
      [35, 31],
      [15, 32],
      [50, 14],
    ],
    [
      [32, 35],
      [31, 15],
      [49, 50],
    ],
  ],
  [
    [
      [37, 29],
      [50, 49],
      [16, 31],
    ],
    [
      [34, 37],
      [14, 50],
      [32, 16],
    ],
    [
      [26, 34],
      [13, 14],
      [47, 32],
    ],
    [
      [29, 26],
      [49, 13],
      [31, 47],
    ],
  ],
  [
    [
      [31, 31],
      [49, 31],
      [14, 42],
    ],
    [
      [32, 31],
      [32, 49],
      [21, 14],
    ],
    [
      [32, 32],
      [14, 32],
      [49, 21],
    ],
    [
      [31, 32],
      [31, 14],
      [42, 49],
    ],
  ],
  [
    [
      [34, 32],
      [49, 46],
      [15, 29],
    ],
    [
      [31, 34],
      [17, 49],
      [34, 15],
    ],
    [
      [29, 31],
      [14, 17],
      [48, 34],
    ],
    [
      [32, 29],
      [46, 14],
      [29, 48],
    ],
  ],
  [
    [
      [27, 32],
      [47, 37],
      [13, 14],
    ],
    [
      [31, 27],
      [26, 47],
      [49, 13],
    ],
    [
      [36, 31],
      [16, 26],
      [50, 49],
    ],
    [
      [32, 36],
      [37, 16],
      [14, 50],
    ],
  ],
  [
    [
      [32, 32],
      [50, 32],
      [14, 27],
    ],
    [
      [31, 32],
      [31, 50],
      [36, 14],
    ],
    [
      [31, 31],
      [13, 31],
      [49, 36],
    ],
    [
      [32, 31],
      [32, 13],
      [27, 49],
    ],
  ],
  [
    [
      [30, 42],
      [48, 30],
      [12, 22],
    ],
    [
      [21, 30],
      [33, 48],
      [41, 12],
    ],
    [
      [33, 21],
      [15, 33],
      [51, 41],
    ],
    [
      [42, 33],
      [30, 15],
      [22, 51],
    ],
  ],
  [
    [
      [23, 43],
      [11, 52],
      [40, 23],
    ],
    [
      [20, 23],
      [11, 11],
      [40, 40],
    ],
    [
      [40, 20],
      [52, 11],
      [23, 40],
    ],
    [
      [43, 40],
      [52, 52],
      [23, 23],
    ],
  ],
  [
    [
      [11, 34],
      [10, 53],
      [40, 24],
    ],
    [
      [29, 11],
      [10, 10],
      [39, 40],
    ],
    [
      [52, 29],
      [53, 10],
      [23, 39],
    ],
    [
      [34, 52],
      [53, 53],
      [24, 23],
    ],
  ],
  [
    [
      [31, 45],
      [12, 51],
      [42, 21],
    ],
    [
      [18, 31],
      [12, 12],
      [42, 42],
    ],
    [
      [32, 18],
      [51, 12],
      [21, 42],
    ],
    [
      [45, 32],
      [51, 51],
      [21, 21],
    ],
  ],
  [
    [
      [11, 34],
      [10, 53],
      [39, 24],
    ],
    [
      [29, 11],
      [10, 10],
      [39, 39],
    ],
    [
      [52, 29],
      [53, 10],
      [24, 39],
    ],
    [
      [34, 52],
      [53, 53],
      [24, 24],
    ],
  ],
  [
    [
      [21, 41],
      [11, 52],
      [40, 23],
    ],
    [
      [22, 21],
      [11, 11],
      [40, 40],
    ],
    [
      [42, 22],
      [52, 11],
      [23, 40],
    ],
    [
      [41, 42],
      [52, 52],
      [23, 23],
    ],
  ],
  [
    [
      [28, 49],
      [11, 52],
      [40, 23],
    ],
    [
      [14, 28],
      [11, 11],
      [40, 40],
    ],
    [
      [35, 14],
      [52, 11],
      [23, 40],
    ],
    [
      [49, 35],
      [52, 52],
      [23, 23],
    ],
  ],
  [
    [
      [20, 42],
      [10, 52],
      [40, 23],
    ],
    [
      [21, 20],
      [11, 10],
      [40, 40],
    ],
    [
      [43, 21],
      [52, 10],
      [23, 40],
    ],
    [
      [42, 43],
      [53, 52],
      [23, 23],
    ],
  ],
  [
    [
      [24, 41],
      [11, 51],
      [43, 23],
    ],
    [
      [22, 24],
      [12, 11],
      [40, 43],
    ],
    [
      [39, 22],
      [52, 12],
      [20, 40],
    ],
    [
      [41, 39],
      [51, 52],
      [23, 20],
    ],
  ],
  [
    [
      [30, 48],
      [12, 51],
      [42, 21],
    ],
    [
      [15, 30],
      [12, 12],
      [42, 42],
    ],
    [
      [33, 15],
      [51, 12],
      [21, 42],
    ],
    [
      [48, 33],
      [51, 51],
      [21, 21],
    ],
  ],
  [
    [
      [51, 32],
      [31, 51],
      [9, 32],
      [43, 14],
      [49, 50],
      [13, 50],
    ],
    [
      [31, 51],
      [12, 31],
      [31, 9],
      [49, 43],
      [13, 49],
      [13, 13],
    ],
    [
      [12, 31],
      [32, 12],
      [54, 31],
      [20, 49],
      [14, 13],
      [50, 13],
    ],
    [
      [32, 12],
      [51, 32],
      [32, 54],
      [14, 20],
      [50, 14],
      [50, 50],
    ],
  ],
  [
    [
      [48, 31],
      [31, 53],
      [10, 31],
      [44, 13],
      [48, 49],
      [11, 50],
    ],
    [
      [32, 48],
      [10, 31],
      [32, 10],
      [50, 44],
      [14, 48],
      [13, 11],
    ],
    [
      [15, 32],
      [32, 10],
      [53, 32],
      [19, 50],
      [15, 14],
      [52, 13],
    ],
    [
      [31, 15],
      [53, 32],
      [31, 53],
      [13, 19],
      [49, 15],
      [50, 52],
    ],
  ],
  [
    [
      [52, 31],
      [32, 53],
      [11, 32],
      [22, 14],
      [50, 50],
      [13, 50],
    ],
    [
      [32, 52],
      [10, 32],
      [31, 11],
      [49, 22],
      [13, 50],
      [13, 13],
    ],
    [
      [11, 32],
      [31, 10],
      [52, 31],
      [41, 49],
      [13, 13],
      [50, 13],
    ],
    [
      [31, 11],
      [53, 31],
      [32, 52],
      [14, 41],
      [50, 13],
      [50, 50],
    ],
  ],
  [
    [
      [52, 32],
      [32, 52],
      [12, 32],
      [17, 14],
      [50, 50],
      [13, 50],
    ],
    [
      [31, 52],
      [10, 32],
      [31, 12],
      [49, 17],
      [13, 50],
      [13, 13],
    ],
    [
      [11, 31],
      [31, 10],
      [51, 31],
      [46, 49],
      [13, 13],
      [50, 13],
    ],
    [
      [32, 11],
      [52, 31],
      [32, 51],
      [14, 46],
      [50, 13],
      [50, 50],
    ],
  ],
  [
    [
      [32, 11],
      [52, 31],
      [32, 52],
      [13, 32],
      [50, 13],
      [50, 49],
      [14, 50],
      [14, 14],
    ],
    [
      [52, 32],
      [32, 52],
      [11, 32],
      [31, 13],
      [50, 50],
      [14, 50],
      [13, 14],
      [49, 14],
    ],
    [
      [31, 52],
      [11, 32],
      [31, 11],
      [50, 31],
      [13, 50],
      [13, 14],
      [49, 13],
      [49, 49],
    ],
    [
      [11, 31],
      [31, 11],
      [52, 31],
      [32, 50],
      [13, 13],
      [49, 13],
      [50, 49],
      [14, 49],
    ],
  ],
];
function F({ seat: e, lying: t = !1, size: n = 24 }) {
  return (0, b.jsx)(`span`, {
    className: `carc-guide-meeple`,
    "data-lying": t || void 0,
    style: { "--row": l(e), "--size": `${n}px`, backgroundImage: `url("${c}")` },
    "aria-hidden": `true`,
  });
}
function I({ atlas: e, board: t, size: n, backs: r = [], marks: i = [], label: a }) {
  let s = [...t.tiles, ...r],
    c = Math.min(...s.map((e) => e.x)),
    l = Math.min(...s.map((e) => e.y)),
    u = Math.max(...s.map((e) => e.x)) - c + 1,
    d = Math.max(...s.map((e) => e.y)) - l + 1,
    p = (e, t) => ({ left: (e - c) * n, top: (t - l) * n }),
    m = Math.round(n * 0.42);
  return (0, b.jsxs)(`div`, {
    className: `carc-guide-board`,
    style: { width: u * n, height: d * n },
    role: `img`,
    "aria-label": a,
    children: [
      t.tiles.map((t) =>
        (0, b.jsx)(
          `span`,
          {
            className: `carc-guide-cell`,
            style: p(t.x, t.y),
            children: (0, b.jsx)(x, { atlas: e, tile: t.tile, rot: t.rot, size: n }),
          },
          `${t.x},${t.y}`,
        ),
      ),
      r.map((e) =>
        (0, b.jsx)(
          `img`,
          {
            className: `carc-guide-cell carc-guide-back`,
            src: o,
            alt: ``,
            style: { ...p(e.x, e.y), width: n, height: n },
          },
          `b${e.x},${e.y}`,
        ),
      ),
      t.meeples.map((e, r) => {
        let i = t.tiles.find((t) => t.x === e.x && t.y === e.y),
          [a, o] = P[i.tile][i.rot][e.region],
          s = p(e.x, e.y),
          c = f(i.tile).regions[e.region]?.kind === `field`;
        return (0, b.jsx)(
          `span`,
          {
            className: `carc-guide-on`,
            style: { left: s.left + (a / 64) * n - m / 2, top: s.top + (o / 64) * n - m / 2 },
            children: (0, b.jsx)(F, { seat: e.seat, lying: c, size: m }),
          },
          r,
        );
      }),
      i.map((e, t) =>
        (0, b.jsx)(
          `span`,
          {
            className: `carc-guide-mark`,
            style: { ...p(e.x, e.y), width: n, height: n },
            children: e.node,
          },
          `m${t}`,
        ),
      ),
    ],
  });
}
function L({ value: e, seat: t }) {
  return (0, b.jsxs)(`b`, {
    className: `carc-guide-points`,
    style: t ? { "--seat": r[t].light } : void 0,
    children: [`+`, e],
  });
}
function R({ number: e, title: t, children: n }) {
  return (0, b.jsxs)(`section`, {
    className: `carc-guide-section`,
    children: [(0, b.jsxs)(`h3`, { children: [(0, b.jsx)(`span`, { children: e }), t] }), n],
  });
}
function z({ atlas: t, farmers: n }) {
  let r = D.filter((e) => n || !e.farmer),
    i = [-1, 0, 1]
      .flatMap((e) => [-1, 0, 1].map((t) => ({ x: t, y: e })))
      .filter((e) => e.x || e.y);
  return (0, b.jsxs)(`div`, {
    className: `game-guide carc-guide`,
    children: [
      (0, b.jsxs)(`header`, {
        className: `carc-guide-heading`,
        children: [
          (0, b.jsx)(`h2`, { children: e.carcassonne.title.toLocaleUpperCase(`vi`) }),
          (0, b.jsxs)(`p`, {
            children: [
              `Lần lượt ghép thẻ thành vùng đất có `,
              (0, b.jsx)(`b`, { children: `thành` }),
              `, `,
              (0, b.jsx)(`b`, { children: `đường` }),
              `, `,
              (0, b.jsx)(`b`, { children: `tu viện` }),
              ` và `,
              (0, b.jsx)(`b`, { children: `đồng cỏ` }),
              `. Đặt dân làng để chiếm vùng, vùng xong thì ghi điểm. Hết thẻ, ai nhiều điểm nhất thắng.`,
            ],
          }),
        ],
      }),
      (0, b.jsx)(R, {
        number: `01`,
        title: `Lượt của bạn`,
        children: (0, b.jsxs)(`ol`, {
          className: `carc-guide-steps`,
          children: [
            (0, b.jsxs)(`li`, {
              children: [
                (0, b.jsx)(`img`, { className: `carc-guide-stack`, src: o, alt: `Chồng thẻ úp` }),
                (0, b.jsxs)(`span`, {
                  children: [
                    (0, b.jsx)(`b`, { children: `Rút thẻ` }),
                    ` từ chồng úp ở góc dưới bên trái`,
                  ],
                }),
              ],
            }),
            (0, b.jsxs)(`li`, {
              children: [
                (0, b.jsxs)(`span`, {
                  className: `carc-guide-turn`,
                  children: [
                    (0, b.jsx)(x, { atlas: t, tile: w.tiles[1].tile, rot: 0, size: 48 }),
                    (0, b.jsx)(m, { src: y, size: 16 }),
                  ],
                }),
                (0, b.jsxs)(`span`, {
                  children: [
                    (0, b.jsx)(`b`, { children: `Xoay` }),
                    ` và chọn ô cho khớp, rồi bấm `,
                    (0, b.jsx)(`b`, { children: `Đặt thẻ` }),
                  ],
                }),
              ],
            }),
            (0, b.jsxs)(`li`, {
              children: [
                (0, b.jsx)(F, { seat: `1`, size: 40 }),
                (0, b.jsxs)(`span`, {
                  children: [
                    (0, b.jsx)(`b`, { children: `Đặt dân làng` }),
                    ` lên thẻ vừa đặt, hoặc `,
                    (0, b.jsx)(`b`, { children: `Không đặt` }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      (0, b.jsxs)(R, {
        number: `02`,
        title: `Ghép cho khớp`,
        children: [
          (0, b.jsxs)(`div`, {
            className: `carc-guide-row`,
            children: [
              (0, b.jsxs)(`figure`, {
                className: `carc-guide-panel`,
                children: [
                  (0, b.jsx)(I, {
                    atlas: t,
                    board: w,
                    size: 64,
                    label: `Thẻ mới nối tiếp con đường: khớp`,
                    marks: [
                      {
                        x: 1,
                        y: 0,
                        node: (0, b.jsx)(`span`, {
                          className: `carc-guide-badge`,
                          "data-good": !0,
                          children: (0, b.jsx)(p, { src: v, width: 14, height: 12, pixelated: !0 }),
                        }),
                      },
                    ],
                  }),
                  (0, b.jsx)(`figcaption`, { children: `Đường nối đường: được` }),
                ],
              }),
              (0, b.jsxs)(`figure`, {
                className: `carc-guide-panel`,
                children: [
                  (0, b.jsx)(I, {
                    atlas: t,
                    board: T,
                    size: 64,
                    label: `Tường thành chạm con đường: không khớp`,
                    marks: [
                      {
                        x: 1,
                        y: 0,
                        node: (0, b.jsx)(`span`, {
                          className: `carc-guide-badge`,
                          children: (0, b.jsx)(p, { src: _, width: 12, height: 12, pixelated: !0 }),
                        }),
                      },
                    ],
                  }),
                  (0, b.jsx)(`figcaption`, { children: `Thành chạm đường: không được` }),
                ],
              }),
            ],
          }),
          (0, b.jsxs)(`p`, {
            className: `carc-guide-note`,
            children: [
              `Mọi cạnh chạm nhau phải cùng loại. Trên bàn, `,
              (0, b.jsx)(`b`, { children: `ô sáng vàng` }),
              ` là chỗ khớp với hướng đang xoay, `,
              (0, b.jsx)(`b`, { children: `viền đứt` }),
              ` là chỗ chỉ khớp khi xoay.`,
            ],
          }),
        ],
      }),
      (0, b.jsxs)(R, {
        number: `03`,
        title: `Dân làng`,
        children: [
          (0, b.jsx)(`div`, {
            className: `carc-guide-kinds`,
            children: r.map((e) =>
              (0, b.jsxs)(
                `figure`,
                {
                  className: `carc-guide-panel`,
                  children: [
                    (0, b.jsx)(I, {
                      atlas: t,
                      board: e.board,
                      size: 64,
                      label: `${e.name} ${e.where}`,
                    }),
                    (0, b.jsxs)(`figcaption`, {
                      children: [
                        (0, b.jsx)(`b`, { children: e.name }),
                        (0, b.jsx)(`small`, { children: e.where }),
                      ],
                    }),
                  ],
                },
                e.name,
              ),
            ),
          }),
          (0, b.jsxs)(`p`, {
            className: `carc-guide-note`,
            children: [
              `Mỗi người có `,
              (0, b.jsxs)(`b`, { children: [7, ` dân làng`] }),
              `. Chỉ đặt vào vùng chưa ai chiếm, kể cả khi vùng đó nối dài qua nhiều thẻ.`,
              !n && ` Ván này không chơi nông dân.`,
            ],
          }),
        ],
      }),
      (0, b.jsx)(R, {
        number: `04`,
        title: `Vùng xong là ghi điểm`,
        children: (0, b.jsxs)(`div`, {
          className: `carc-guide-scores`,
          children: [
            (0, b.jsxs)(`figure`, {
              className: `carc-guide-panel`,
              children: [
                (0, b.jsx)(I, {
                  atlas: t,
                  board: O,
                  size: 48,
                  label: `Thành hai thẻ đã khép kín`,
                  marks: [{ x: 0, y: 1, node: (0, b.jsx)(L, { value: N(O), seat: `1` }) }],
                }),
                (0, b.jsxs)(`figcaption`, {
                  children: [
                    (0, b.jsx)(`b`, { children: `Thành kín tường` }),
                    (0, b.jsxs)(`small`, { children: [2, ` điểm mỗi thẻ và mỗi khiên`] }),
                  ],
                }),
              ],
            }),
            (0, b.jsxs)(`figure`, {
              className: `carc-guide-panel`,
              children: [
                (0, b.jsx)(I, {
                  atlas: t,
                  board: k,
                  size: 48,
                  label: `Đường ba thẻ, hai đầu đều cụt`,
                  marks: [{ x: 2, y: 0, node: (0, b.jsx)(L, { value: N(k), seat: `2` }) }],
                }),
                (0, b.jsxs)(`figcaption`, {
                  children: [
                    (0, b.jsx)(`b`, { children: `Đường cụt hai đầu` }),
                    (0, b.jsx)(`small`, { children: `1 điểm mỗi thẻ` }),
                  ],
                }),
              ],
            }),
            (0, b.jsxs)(`figure`, {
              className: `carc-guide-panel`,
              children: [
                (0, b.jsx)(I, {
                  atlas: t,
                  board: {
                    tiles: [{ tile: A, x: 0, y: 0, rot: 0 }],
                    meeples: [{ seat: `3`, x: 0, y: 0, region: 0 }],
                  },
                  backs: i,
                  size: 32,
                  label: `Tu viện có đủ tám thẻ vây quanh`,
                  marks: [{ x: 1, y: 1, node: (0, b.jsx)(L, { value: 1 + i.length, seat: `3` }) }],
                }),
                (0, b.jsxs)(`figcaption`, {
                  children: [
                    (0, b.jsxs)(`b`, { children: [`Tu viện đủ `, i.length, ` thẻ vây quanh`] }),
                    (0, b.jsx)(`small`, { children: `1 điểm cho nó và mỗi thẻ quanh nó` }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      (0, b.jsx)(R, {
        number: `05`,
        title: `Tranh vùng`,
        children: (0, b.jsxs)(`div`, {
          className: `carc-guide-row carc-guide-panel`,
          children: [
            (0, b.jsx)(I, {
              atlas: t,
              board: j,
              size: 48,
              label: `Thành có hai dân làng đỏ và một dân làng xanh`,
            }),
            (0, b.jsxs)(`div`, {
              className: `carc-guide-verdict`,
              children: [
                (0, b.jsxs)(`span`, {
                  children: [
                    (0, b.jsx)(F, { seat: `1`, size: 28 }),
                    (0, b.jsx)(F, { seat: `1`, size: 28 }),
                    (0, b.jsx)(L, { value: N(j), seat: `1` }),
                  ],
                }),
                (0, b.jsxs)(`span`, {
                  children: [(0, b.jsx)(F, { seat: `2`, size: 28 }), (0, b.jsx)(L, { value: 0 })],
                }),
                (0, b.jsxs)(`p`, {
                  children: [
                    `Hai vùng của hai người có thể nối thành một. Vùng xong thì ai `,
                    (0, b.jsx)(`b`, { children: `nhiều dân làng nhất` }),
                    ` ghi điểm, `,
                    (0, b.jsx)(`b`, { children: `hòa thì cùng ghi` }),
                    `. Dân làng trên vùng về lại tay.`,
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      (0, b.jsx)(R, {
        number: `06`,
        title: `Hết thẻ`,
        children: (0, b.jsxs)(`div`, {
          className: `carc-guide-row carc-guide-panel`,
          children: [
            n &&
              (0, b.jsx)(I, {
                atlas: t,
                board: M,
                size: 48,
                label: `Nông dân trên đồng cỏ chạm một thành đã xong`,
                marks: [{ x: 0, y: 0, node: (0, b.jsx)(L, { value: N(M, !0), seat: `4` }) }],
              }),
            (0, b.jsxs)(`ul`, {
              className: `carc-guide-points-list`,
              children: [
                (0, b.jsxs)(`li`, {
                  children: [
                    `Thành, đường, tu viện còn dở: `,
                    (0, b.jsx)(`b`, { children: `1 điểm` }),
                    ` mỗi thẻ (và mỗi khiên).`,
                  ],
                }),
                n &&
                  (0, b.jsxs)(`li`, {
                    children: [
                      `Nông dân: `,
                      (0, b.jsxs)(`b`, { children: [3, ` điểm`] }),
                      ` cho mỗi thành đã xong mà đồng cỏ của họ chạm vào.`,
                    ],
                  }),
                (0, b.jsxs)(`li`, {
                  children: [
                    `Bàn tính từng vùng một. Bấm `,
                    (0, b.jsx)(`b`, { children: `Tua nhanh` }),
                    ` nếu muốn xem nhanh hơn.`,
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      (0, b.jsxs)(`footer`, {
        className: `carc-guide-footer`,
        children: [
          `Kéo để di chuyển bàn, chụm hai ngón hoặc lăn chuột để phóng to. Giữ ngón tay trên một vùng để xem cả vùng và ai đang chiếm. Bấm `,
          (0, b.jsx)(`b`, { children: `Lãnh địa` }),
          ` để tô mọi vùng theo màu người đang chiếm, vùng hòa có sọc. Bấm `,
          (0, b.jsx)(`b`, { children: `Ping` }),
          ` rồi chạm một chỗ trên bàn để chỉ cho mọi người. Chạm chồng thẻ úp để xem còn những thẻ nào.`,
        ],
      }),
    ],
  });
}
export { P as n, S as r, z as t };
