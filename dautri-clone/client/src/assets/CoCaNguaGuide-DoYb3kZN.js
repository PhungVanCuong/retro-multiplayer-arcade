import "./dist-BHXiPZMe.js";
import { t as e } from "./jsx-runtime-NZYk81nU.js";
import { n as t, t as n } from "./hoof-BT8xS4pp.js";
function r(e, t) {
  return (13 * e + t) % 52;
}
function i(e) {
  return e.length === 2 && e[0] === e[1];
}
function a(e) {
  return e.length === 1 ? e[0] === 6 : i(e);
}
function o(e, t) {
  return (e.horses[t] ?? []).filter((t) => (e.ruleset === `relaxed` ? t === 57 : t > 50)).length;
}
var s = `/assets/horses-DBx4ghyq.webp`,
  c = { width: 400, height: 300 },
  l = { x: 200, y: 144 },
  u = [
    { x: 60, y: 127 },
    { x: 84, y: 127 },
    { x: 107, y: 127 },
    { x: 130, y: 127 },
    { x: 153, y: 127 },
    { x: 177, y: 109 },
    { x: 177, y: 91 },
    { x: 177, y: 73 },
    { x: 178, y: 56 },
    { x: 178, y: 38 },
    { x: 178, y: 21 },
    { x: 200, y: 21 },
    { x: 222, y: 21 },
    { x: 222, y: 38 },
    { x: 222, y: 56 },
    { x: 223, y: 73 },
    { x: 223, y: 91 },
    { x: 223, y: 109 },
    { x: 247, y: 127 },
    { x: 270, y: 127 },
    { x: 293, y: 127 },
    { x: 316, y: 127 },
    { x: 340, y: 127 },
    { x: 363, y: 127 },
    { x: 364, y: 144 },
    { x: 366, y: 162 },
    { x: 342, y: 162 },
    { x: 319, y: 162 },
    { x: 295, y: 162 },
    { x: 271, y: 162 },
    { x: 247, y: 162 },
    { x: 224, y: 180 },
    { x: 224, y: 198 },
    { x: 224, y: 217 },
    { x: 225, y: 235 },
    { x: 225, y: 253 },
    { x: 225, y: 271 },
    { x: 200, y: 271 },
    { x: 175, y: 271 },
    { x: 175, y: 253 },
    { x: 175, y: 235 },
    { x: 176, y: 217 },
    { x: 176, y: 198 },
    { x: 176, y: 180 },
    { x: 153, y: 162 },
    { x: 129, y: 162 },
    { x: 105, y: 162 },
    { x: 81, y: 162 },
    { x: 58, y: 162 },
    { x: 34, y: 162 },
    { x: 36, y: 144 },
    { x: 37, y: 127 },
  ],
  d = [
    [
      { x: 59, y: 144 },
      { x: 82, y: 144 },
      { x: 106, y: 144 },
      { x: 130, y: 144 },
      { x: 153, y: 144 },
      { x: 176, y: 144 },
    ],
    [
      { x: 200, y: 38 },
      { x: 200, y: 56 },
      { x: 200, y: 73 },
      { x: 200, y: 91 },
      { x: 200, y: 109 },
      { x: 200, y: 127 },
    ],
    [
      { x: 341, y: 144 },
      { x: 318, y: 144 },
      { x: 294, y: 144 },
      { x: 270, y: 144 },
      { x: 247, y: 144 },
      { x: 224, y: 144 },
    ],
    [
      { x: 200, y: 253 },
      { x: 200, y: 235 },
      { x: 200, y: 217 },
      { x: 200, y: 198 },
      { x: 200, y: 180 },
      { x: 200, y: 162 },
    ],
  ],
  f = [
    [
      { x: 80, y: 54 },
      { x: 118, y: 54 },
      { x: 78, y: 87 },
      { x: 117, y: 87 },
    ],
    [
      { x: 282, y: 54 },
      { x: 320, y: 54 },
      { x: 283, y: 87 },
      { x: 322, y: 87 },
    ],
    [
      { x: 289, y: 215 },
      { x: 330, y: 215 },
      { x: 290, y: 249 },
      { x: 333, y: 249 },
    ],
    [
      { x: 70, y: 215 },
      { x: 111, y: 215 },
      { x: 67, y: 249 },
      { x: 110, y: 249 },
    ],
  ],
  p = [
    [
      { x: 73, y: 114 },
      { x: 94, y: 114 },
      { x: 114, y: 114 },
      { x: 135, y: 114 },
    ],
    [
      { x: 281, y: 114 },
      { x: 302, y: 114 },
      { x: 323, y: 114 },
      { x: 343, y: 114 },
    ],
    [
      { x: 288, y: 276 },
      { x: 310, y: 276 },
      { x: 333, y: 276 },
      { x: 356, y: 276 },
    ],
    [
      { x: 62, y: 276 },
      { x: 85, y: 276 },
      { x: 107, y: 276 },
      { x: 130, y: 276 },
    ],
  ],
  m = [
    { x: 63, y: 98 },
    { x: 258, y: 39 },
    { x: 344, y: 191 },
    { x: 135, y: 253 },
  ],
  h = [14832714, 4752610, 15777342, 4763756],
  g = [
    { id: `exit`, ruleset: `classic`, mine: [], roll: 6, pair: [1, 6], to: 0 },
    {
      id: `kick`,
      ruleset: `classic`,
      mine: [10],
      theirs: [0],
      roll: 3,
      pair: [1, 2],
      to: 13,
      kicks: !0,
    },
    { id: `blocked`, ruleset: `classic`, mine: [10], theirs: [0], roll: 5, pair: [2, 3], to: null },
    { id: `jump`, ruleset: `relaxed`, mine: [10], theirs: [0], roll: 5, pair: [2, 3], to: 15 },
    { id: `gate`, ruleset: `classic`, mine: [48], roll: 3, pair: [1, 3], to: null },
    { id: `gate-one-die`, ruleset: `classic`, mine: [47], roll: 3, pair: [3, 5], to: 50 },
    { id: `enter`, ruleset: `classic`, mine: [50], roll: 3, pair: [3, 1], to: 53 },
    { id: `climb`, ruleset: `classic`, mine: [53], roll: 4, pair: [4, 2], to: 54 },
    { id: `overshoot`, ruleset: `relaxed`, mine: [55], roll: 6, pair: [4, 2], to: 57 },
  ],
  _ = (e) => g.find((t) => t.id === e),
  v = e(),
  y = 8,
  b = 0,
  x = 0,
  S = 1,
  C = (e) => `#${h[e].toString(16).padStart(6, `0`)}`;
function w({ colour: e = x, pose: t = 0, heading: n = b }) {
  let r = (e * y + t) * 44,
    i = { backgroundImage: `url(${s})`, backgroundPosition: `${-(n % 16) * 44}px ${-r}px` };
  return (0, v.jsx)(`span`, { className: `ccn-guide-horse`, style: i });
}
var T = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};
function E({ value: e }) {
  return (0, v.jsx)(`span`, {
    className: `ccn-guide-die`,
    role: `img`,
    "aria-label": `Xúc xắc ${e}`,
    "data-value": e,
    children: Array.from({ length: 9 }, (t, n) =>
      (0, v.jsx)(`span`, { className: T[e].includes(n) ? `is-pip` : void 0 }, n),
    ),
  });
}
function D({ values: e }) {
  return e.length === 1
    ? (0, v.jsx)(E, { value: e[0] })
    : (0, v.jsx)(`span`, {
        className: `ccn-guide-dice`,
        children: e.map((e, t) => (0, v.jsx)(E, { value: e }, t)),
      });
}
function O({ count: e }) {
  return (0, v.jsx)(`span`, {
    className: `ccn-guide-steps`,
    children: Array.from({ length: 9 }, (t, n) =>
      (0, v.jsx)(`span`, { className: T[e].includes(n) ? `is-pip` : void 0 }, n),
    ),
  });
}
function k({ cells: e }) {
  return (0, v.jsx)(`div`, {
    className: `ccn-guide-road`,
    children: e.map((e, t) =>
      (0, v.jsxs)(
        `span`,
        {
          className: `ccn-guide-cell`,
          children: [
            e.hoof && (0, v.jsx)(`img`, { src: n, alt: ``, className: `ccn-guide-hoof` }),
            e.ghost !== void 0 &&
              (0, v.jsx)(`span`, {
                className: `ccn-guide-ghost`,
                children: (0, v.jsx)(w, { colour: e.ghost }),
              }),
            e.horse !== void 0 && (0, v.jsx)(w, { colour: e.horse }),
          ],
        },
        t,
      ),
    ),
  });
}
function A(e, t = {}) {
  let n = e.mine[0],
    r = n + e.roll,
    i = e.theirs?.[0] === void 0 ? null : e.theirs[0] + 13;
  return Array.from({ length: e.roll + 1 }, (e, a) => {
    let o = n + a;
    return t.arrive
      ? o === n
        ? { ghost: x }
        : o === r
          ? { horse: x }
          : o === i
            ? { horse: S }
            : {}
      : o === n
        ? { horse: x }
        : o === i
          ? { horse: S }
          : o === r
            ? { hoof: !0 }
            : {};
  });
}
function j({ number: e, title: t, children: n }) {
  return (0, v.jsxs)(`section`, {
    className: `ccn-guide-section`,
    children: [
      (0, v.jsxs)(`h3`, {
        children: [(0, v.jsx)(`span`, { className: `ccn-guide-number`, children: e }), t],
      }),
      n,
    ],
  });
}
function M({ children: e }) {
  return (0, v.jsx)(`div`, { className: `ccn-guide-row`, children: e });
}
var N = () =>
  (0, v.jsx)(`span`, { className: `ccn-guide-arrow`, "aria-hidden": `true`, children: `→` });
function P({ horses: e, ghost: t, hoof: r }) {
  return (0, v.jsx)(`div`, {
    className: `ccn-guide-road ccn-guide-home`,
    style: { "--ccn-home": C(x) },
    children: [1, 2, 3, 4, 5, 6].map((i) =>
      (0, v.jsxs)(
        `span`,
        {
          className: `ccn-guide-cell ccn-guide-cell--home`,
          children: [
            (0, v.jsx)(O, { count: i }),
            r === i && (0, v.jsx)(`img`, { src: n, alt: ``, className: `ccn-guide-hoof` }),
            t === i &&
              (0, v.jsx)(`span`, { className: `ccn-guide-ghost`, children: (0, v.jsx)(w, {}) }),
            e.includes(i) && (0, v.jsx)(w, {}),
          ],
        },
        i,
      ),
    ),
  });
}
function F({ ruleset: e, diceCount: n, inRoom: r = !0 }) {
  let i = e === `classic`,
    a = n === 2,
    o = _(`kick`),
    s = _(i ? `blocked` : `jump`),
    c = (e) => (a ? e.pair : [e.roll]),
    l = (e, t) => (a ? [e, t] : [e]);
  return (0, v.jsxs)(`div`, {
    className: `ccn-guide`,
    children: [
      (0, v.jsxs)(`header`, {
        className: `ccn-guide-head`,
        children: [
          (0, v.jsx)(`h2`, { children: `Cờ Cá Ngựa` }),
          (0, v.jsx)(`p`, {
            children: `Đua 4 con ngựa từ chuồng đi hết một vòng rồi leo lên chuồng của mình. Ai đủ 4 con trước thắng.`,
          }),
          (0, v.jsxs)(`p`, {
            className: `ccn-guide-ruleset`,
            children: [
              r ? `Phòng này chơi` : `Mặc định chơi`,
              ` luật `,
              i ? `Truyền thống` : `Chơi nhanh`,
              `, `,
              n,
              ` xúc xắc.`,
            ],
          }),
        ],
      }),
      (0, v.jsx)(`img`, {
        className: `ccn-guide-board`,
        src: t,
        alt: `Bàn cờ: bốn chuồng ở bốn góc, đường đua vòng quanh, chuồng leo vào giữa`,
      }),
      (0, v.jsx)(`p`, {
        className: `ccn-guide-note`,
        children: `Chuồng của bạn luôn ở góc dưới bên trái. Ra khỏi cửa, đi theo mũi tên, vòng hết bàn rồi rẽ vào dãy ô cùng màu.`,
      }),
      (0, v.jsx)(j, {
        number: 1,
        title: `Đổ xúc xắc`,
        children: (0, v.jsxs)(M, {
          children: [
            (0, v.jsx)(D, { values: a ? [5, 3] : [5] }),
            (0, v.jsxs)(`p`, {
              children: [
                `Tới lượt, xúc xắc nảy cạnh bạn. Nhấc lên, lắc rồi thả, hoặc chạm một cái. Có `,
                20,
                ` giây cho mỗi lần.`,
                a && ` Ngựa đi bằng tổng hai xúc xắc.`,
              ],
            }),
          ],
        }),
      }),
      (0, v.jsx)(j, {
        number: 2,
        title: `Ra quân`,
        children: (0, v.jsxs)(M, {
          children: [
            a
              ? (0, v.jsxs)(v.Fragment, {
                  children: [(0, v.jsx)(D, { values: [1, 6] }), (0, v.jsx)(D, { values: [3, 3] })],
                })
              : (0, v.jsxs)(v.Fragment, {
                  children: [(0, v.jsx)(E, { value: 1 }), (0, v.jsx)(E, { value: 6 })],
                }),
            (0, v.jsx)(N, {}),
            (0, v.jsx)(w, {}),
            (0, v.jsx)(`p`, {
              children: a
                ? `Đổ đôi, hoặc ra 1 và 6, thì một ngựa ra khỏi chuồng.`
                : `Đổ 1 hoặc 6 thì một ngựa ra khỏi chuồng.`,
            }),
          ],
        }),
      }),
      (0, v.jsx)(j, {
        number: 3,
        title: `Chọn ngựa`,
        children: (0, v.jsxs)(M, {
          children: [
            (0, v.jsx)(k, { cells: [{ horse: x }, {}, { hoof: !0 }] }),
            (0, v.jsx)(`p`, {
              children: `Con nào đi được thì nhún, dấu móng ngựa là chỗ nó sẽ tới. Chạm con ngựa hoặc dấu móng. Chỉ có một nước thì ngựa tự đi.`,
            }),
          ],
        }),
      }),
      (0, v.jsxs)(j, {
        number: 4,
        title: `Đá quân`,
        children: [
          (0, v.jsxs)(M, {
            children: [
              (0, v.jsx)(D, { values: c(o) }),
              (0, v.jsx)(k, { cells: A(o) }),
              (0, v.jsx)(N, {}),
              (0, v.jsx)(k, { cells: A(o, { arrive: !0 }) }),
            ],
          }),
          (0, v.jsx)(`p`, {
            className: `ccn-guide-note`,
            children: `Rơi đúng ô có đối thủ thì đá nó về chuồng. Không được dừng trên ô có ngựa của mình. Không có ô an toàn.`,
          }),
        ],
      }),
      (0, v.jsxs)(j, {
        number: 5,
        title: i ? `Không được nhảy qua` : `Được nhảy qua`,
        children: [
          (0, v.jsxs)(M, {
            children: [
              (0, v.jsx)(D, { values: c(s) }),
              (0, v.jsx)(k, { cells: A(s) }),
              (0, v.jsx)(`span`, {
                className: `ccn-guide-mark`,
                "data-ok": !i || void 0,
                children: i ? `✗` : `✓`,
              }),
            ],
          }),
          (0, v.jsx)(`p`, {
            className: `ccn-guide-note`,
            children: i
              ? `Có ngựa nào chắn giữa đường, kể cả ngựa của mình, thì không đi được.`
              : `Ngựa chắn đường không cản được bạn.`,
          }),
        ],
      }),
      (0, v.jsx)(j, {
        number: 6,
        title: `Đổ thêm`,
        children: (0, v.jsxs)(M, {
          children: [
            (0, v.jsx)(D, { values: a ? [4, 4] : [6] }),
            (0, v.jsx)(N, {}),
            (0, v.jsx)(D, { values: a ? [4, 4] : [6] }),
            (0, v.jsxs)(`p`, {
              children: [
                a ? `Đổ đôi` : `Đổ 6`,
                i
                  ? ` được đổ thêm một lần nữa, không giới hạn.`
                  : ` hoặc đá được quân thì đổ thêm, tối đa 2 lần mỗi lượt.`,
              ],
            }),
          ],
        }),
      }),
      (0, v.jsx)(j, {
        number: 7,
        title: `Về chuồng`,
        children: i
          ? (0, v.jsxs)(v.Fragment, {
              children: [
                (0, v.jsx)(`p`, {
                  className: `ccn-guide-note`,
                  children: a
                    ? `Phải dừng đúng ô cửa chuồng, không được đi quá; tổng quá thì một xúc xắc vừa đúng số tới cửa cũng được. Từ cửa, một xúc xắc ra số mấy thì lên bậc đó, lấy số lớn hơn nếu được.`
                    : `Phải dừng đúng ô cửa chuồng, không được đi quá. Từ cửa, đổ số mấy thì lên bậc đó.`,
                }),
                (0, v.jsxs)(M, {
                  children: [
                    (0, v.jsx)(D, { values: l(3, 1) }),
                    (0, v.jsx)(P, { horses: [3], hoof: 3 }),
                  ],
                }),
                (0, v.jsxs)(`p`, {
                  className: `ccn-guide-note`,
                  children: [
                    `Trong chuồng, chỉ `,
                    a ? `một xúc xắc ra` : `đổ`,
                    ` đúng số của bậc kế tiếp mới lên được một bậc.`,
                  ],
                }),
                (0, v.jsxs)(M, {
                  children: [
                    (0, v.jsx)(D, { values: l(4, 2) }),
                    (0, v.jsx)(P, { horses: [4], ghost: 3 }),
                  ],
                }),
              ],
            })
          : (0, v.jsxs)(v.Fragment, {
              children: [
                (0, v.jsx)(`p`, {
                  className: `ccn-guide-note`,
                  children: `Đi thẳng từ đường vào chuồng theo số đã đổ. Dư số vẫn tính là về đích.`,
                }),
                (0, v.jsxs)(M, {
                  children: [
                    (0, v.jsx)(D, { values: a ? [4, 2] : [6] }),
                    (0, v.jsx)(P, { horses: [], ghost: 5 }),
                    (0, v.jsx)(N, {}),
                    (0, v.jsx)(`span`, {
                      className: `ccn-guide-goal`,
                      children: (0, v.jsx)(w, {}),
                    }),
                  ],
                }),
              ],
            }),
      }),
      (0, v.jsxs)(j, {
        number: 8,
        title: `Thắng`,
        children: [
          i
            ? (0, v.jsx)(P, { horses: [3, 4, 5, 6] })
            : (0, v.jsx)(`div`, {
                className: `ccn-guide-row`,
                children: [0, 1, 2, 3].map((e) =>
                  (0, v.jsx)(
                    `span`,
                    { className: `ccn-guide-goal`, children: (0, v.jsx)(w, {}) },
                    e,
                  ),
                ),
              }),
          (0, v.jsxs)(`p`, {
            className: `ccn-guide-note`,
            children: [
              i ? `Đủ 4 con đứng ở bậc 3, 4, 5, 6 là thắng.` : `Cả 4 con về đích là thắng.`,
              ` Ván dừng ngay, những người còn lại xếp theo độ xa của ngựa. Đèn lồng ở mỗi góc cho biết đã có bao nhiêu con vào chuồng.`,
            ],
          }),
        ],
      }),
    ],
  });
}
export {
  m as a,
  u as c,
  o as d,
  r as f,
  h as i,
  f as l,
  c as n,
  d as o,
  a as p,
  l as r,
  p as s,
  F as t,
  s as u,
};
