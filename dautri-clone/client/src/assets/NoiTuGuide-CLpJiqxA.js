import { ci as e, si as t } from "./dist-BHXiPZMe.js";
import { t as n } from "./jsx-runtime-NZYk81nU.js";
import { t as r } from "./matchResult-htm9Q0XS.js";
import "./heart-pixel-CztD0rxe.js";
function i(e, t) {
  return t.language === `en` ? e.slice(-t.enLinkLetters) : e.slice(e.lastIndexOf(` `) + 1);
}
function a(e, t) {
  if (t.language === `en`) return e.slice(0, t.enLinkLetters);
  let n = e.indexOf(` `);
  return n < 0 ? e : e.slice(0, n);
}
var o = n();
function s({
  runs: e,
  label: t,
  size: n = `md`,
  drop: r = !1,
  caret: i = !1,
  wreck: a = !1,
  fresh: s = !1,
  refused: c = !1,
}) {
  let l = 0,
    u = e.reduce((e, { text: t }) => e + t.split(` `).length - 1, 0),
    d = e.flatMap(({ text: e, kind: t }, n) =>
      Array.from(e, (e, r) =>
        e === ` `
          ? (0, o.jsx)(`span`, { className: `noi-tu-tile-gap` }, `${n}-${r}`)
          : (0, o.jsx)(
              `span`,
              {
                className: `noi-tu-tile`,
                "data-kind": t,
                style: { "--i": l++ },
                children: e.toUpperCase(),
              },
              `${n}-${r}`,
            ),
      ),
    ),
    f = { "--n": l + u * 0.5 + (i ? 0.3 : 0) };
  return (0, o.jsxs)(`span`, {
    className: `noi-tu-tiles`,
    "data-size": n,
    "data-drop": r || void 0,
    "data-wreck": a || void 0,
    "data-fresh": (a && s) || void 0,
    "data-refused": c || void 0,
    style: f,
    role: `img`,
    "aria-label": t,
    "aria-hidden": c || void 0,
    children: [
      d,
      i && (0, o.jsx)(`span`, { className: `noi-tu-tile-caret` }),
      r &&
        (0, o.jsxs)(`span`, {
          className: `noi-tu-impact`,
          "aria-hidden": `true`,
          children: [
            (0, o.jsx)(`span`, { className: `noi-tu-impact-ring` }),
            (0, o.jsx)(`span`, { className: `noi-tu-impact-dust`, "data-side": `left` }),
            (0, o.jsx)(`span`, { className: `noi-tu-impact-dust`, "data-side": `right` }),
          ],
        }),
    ],
  });
}
var c = {
    wordImpactMs: 160,
    nextTurnMs: 900,
    outStampMs: 200,
    refusedFallMs: 380,
    refusedTileFallMs: 520,
    refusedTileStaggerMs: 45,
    attemptTipMs: 1400,
    winLineMs: 1300,
    winCrownMs: 1550,
    winNameMs: 1850,
  },
  l = { timeout: `Hết giờ`, gaveUp: `Chịu thua`, left: `Rời bàn` };
function u(e, t, n) {
  let r = t.trim().replace(/\s+/g, ` `);
  return r ? (n === `en` ? `${e}${r.replace(/ /g, ``)}` : r.includes(` `) ? r : `${e} ${r}`) : ``;
}
function d(e, t) {
  return t && t === e.mySeat ? `Bạn` : (e.players.find((e) => e.seat === t)?.name ?? `Ghế ${t}`);
}
function f(e, t) {
  let n = a(e, t),
    r = i(e, t);
  return t.language === `vi`
    ? { head: n, middle: ` `, tail: r }
    : n.length + r.length > e.length
      ? { head: e.slice(0, e.length - r.length), middle: ``, tail: r }
      : { head: n, middle: e.slice(n.length, e.length - r.length), tail: r };
}
function p(e, t, { head: n = !0, tail: r = !1 } = {}) {
  let i = f(e, t);
  return [
    { text: i.head, kind: n ? `head` : `plain` },
    { text: i.middle, kind: `plain` },
    { text: i.tail, kind: r ? `link` : `plain` },
  ];
}
function m(e) {
  let t = e.players.filter((e) => e.seat);
  if (!e.turnOrder.length) return [...t].sort((e, t) => Number(e.seat) - Number(t.seat));
  let n = (t) => {
    let n = e.turnOrder.indexOf(t ?? ``);
    return n < 0 ? 2 ** 53 - 1 : n;
  };
  return [...t].sort((e, t) => n(e.seat) - n(t.seat));
}
function h(e) {
  return e && e.alive === !1 ? (l[e.outReason] ?? `Bị loại`) : `${e?.wordsPlayed ?? 0} từ`;
}
var g = [
  `#5ec8e5`,
  `#ff8fab`,
  `#a98bff`,
  `#7be0a0`,
  `#ff9f5a`,
  `#c9e265`,
  `#f27ad1`,
  `#3fd0b8`,
  `#7f9cff`,
  `#e0b07a`,
  `#c4c8d8`,
  `#e39a8f`,
];
function _(e, t) {
  let n = e.indexOf(t);
  return g[(n >= 0 ? n : Math.max(0, Number(t) - 1)) % g.length];
}
function v(e, t, n = 0) {
  let r =
      t === `timeout` ? `hết giờ` : t === `gaveUp` ? `chịu thua` : t === `left` ? `rời bàn` : ``,
    i = n > 0 ? `mất 1 mạng, còn ${n}` : `bị loại`;
  return r ? `${e} ${r}, ${i}` : `${e} ${i}`;
}
function y(e) {
  let t = e.state?.winner || null,
    n = (t) => {
      let n = e.players.find((e) => e.seat === t)?.sessionId ?? ``;
      return e.state?.players?.[n];
    },
    i = (e) => (e === t ? 2 ** 53 - 1 : (n(e)?.outOrder ?? 0)),
    a = e.players.flatMap((e) => (e.seat ? [e.seat] : [])).sort((e, t) => i(t) - i(e));
  return r({
    session: e,
    seats: a,
    keepOrder: !0,
    winner: t,
    mySeat: e.mySeat,
    reason: e.state?.endReason || `Người cuối cùng còn trụ lại`,
    detail: (e) => `${n(e)?.wordsPlayed ?? 0} từ`,
  });
}
var b = [
  {
    rule: { language: `vi`, enLinkLetters: 1 },
    words: [`học sinh`, `sinh viên`, `viên chức`],
    repeat: `sinh viên`,
    wrong: `năng lượng`,
    unknown: `chức sếp`,
  },
  {
    rule: { language: `en`, enLinkLetters: 1 },
    words: [`apple`, `egg`, `giant`],
    meanings: [`táo`, `trứng`, `khổng lồ`],
    repeat: `egg`,
    wrong: `apple`,
    unknown: `tiktok`,
  },
  {
    rule: { language: `en`, enLinkLetters: 2 },
    words: [`table`, `leaf`, `after`],
    meanings: [`cái bàn`, `lá cây`, `sau`],
    repeat: `leaf`,
    wrong: `fable`,
    unknown: `erlang`,
  },
];
function x({ word: e, rule: t, head: n = !1, tail: r = !1, size: i = `md`, kind: a }) {
  let c = a ? [{ text: e, kind: a }] : p(e, t, { head: n, tail: r });
  return (0, o.jsx)(s, { runs: c, label: e, size: i });
}
function S({ number: e, title: t, children: n }) {
  return (0, o.jsxs)(`section`, {
    className: `noi-tu-guide-section`,
    children: [(0, o.jsxs)(`h3`, { children: [(0, o.jsx)(`span`, { children: e }), t] }), n],
  });
}
function C({ settings: n }) {
  let r = e(n),
    i = t(r.turnSeconds),
    a =
      b.find(
        ({ rule: e }) =>
          e.language === r.language && (e.language === `vi` || e.enLinkLetters === r.enLinkLetters),
      ) ?? b[0],
    { rule: s, words: c, meanings: l } = a,
    u =
      s.language === `vi`
        ? `âm tiết cuối`
        : s.enLinkLetters === 2
          ? `2 chữ cái cuối`
          : `chữ cái cuối`,
    d = c.at(-1);
  return (0, o.jsxs)(`div`, {
    className: `game-guide noi-tu-guide`,
    children: [
      (0, o.jsxs)(`header`, {
        className: `noi-tu-guide-heading`,
        children: [
          (0, o.jsx)(`span`, { children: s.language === `vi` ? `TIẾNG VIỆT` : `ENGLISH` }),
          (0, o.jsx)(`h2`, { children: `NỐI TỪ` }),
          (0, o.jsx)(`p`, {
            children: `Nối tiếp từ của người trước. Bí từ là mất mạng, hết mạng là bị loại; người cuối cùng còn trụ lại thắng.`,
          }),
        ],
      }),
      (0, o.jsxs)(S, {
        number: `1`,
        title: `Nối đuôi`,
        children: [
          (0, o.jsx)(`div`, {
            className: `noi-tu-guide-chain`,
            children: c.map((e, t) =>
              (0, o.jsxs)(
                `div`,
                {
                  className: `noi-tu-guide-step`,
                  children: [
                    t > 0 &&
                      (0, o.jsx)(`span`, {
                        className: `noi-tu-guide-arrow`,
                        "aria-hidden": `true`,
                        children: `↓`,
                      }),
                    (0, o.jsx)(x, { word: e, rule: s, head: t > 0, tail: !0 }),
                    l && (0, o.jsx)(`span`, { className: `noi-tu-guide-meaning`, children: l[t] }),
                  ],
                },
                e,
              ),
            ),
          }),
          (0, o.jsxs)(`p`, {
            children: [
              `Từ mới bắt đầu bằng `,
              (0, o.jsx)(`b`, { className: `noi-tu-guide-gold`, children: u }),
              ` của từ trước`,
              s.language === `vi` ? ` và có đúng 2 âm tiết.` : `.`,
              ` Lượt đầu nối vào một từ máy chọn sẵn.`,
              l && ` Từ thông dụng có nghĩa tiếng Việt ngay bên dưới.`,
            ],
          }),
        ],
      }),
      (0, o.jsxs)(S, {
        number: `2`,
        title: `Lượt của bạn`,
        children: [
          (0, o.jsxs)(`div`, {
            className: `noi-tu-guide-bar`,
            "aria-hidden": `true`,
            children: [
              (0, o.jsxs)(`span`, {
                className: `noi-tu-guide-box`,
                children: [
                  (0, o.jsx)(`b`, {
                    children: s.language === `vi` ? d.split(` `).at(-1) : d.slice(-s.enLinkLetters),
                  }),
                  (0, o.jsx)(`i`, {
                    children: s.language === `vi` ? `gõ tiếp…` : `type the rest…`,
                  }),
                ],
              }),
              (0, o.jsx)(`span`, { className: `noi-tu-guide-btn is-primary`, children: `Gửi` }),
              (0, o.jsx)(`span`, { className: `noi-tu-guide-btn`, children: `Chịu` }),
            ],
          }),
          (0, o.jsx)(`p`, {
            children: `Phần nối có sẵn trong ô, bạn chỉ gõ phần còn lại rồi bấm Gửi. Sai thì gõ lại, miễn còn giờ.`,
          }),
          (0, o.jsxs)(`div`, {
            className: `noi-tu-guide-clock`,
            "aria-hidden": `true`,
            children: [
              (0, o.jsx)(`span`, {
                className: `noi-tu-guide-clock-bar`,
                children: (0, o.jsx)(`span`, {}),
              }),
              (0, o.jsx)(`b`, {
                children: r.speedUp ? `${r.turnSeconds} → ${i} giây` : `${r.turnSeconds} giây`,
              }),
            ],
          }),
          (0, o.jsx)(`p`, {
            children: r.speedUp
              ? (0, o.jsxs)(o.Fragment, {
                  children: [
                    `Lượt đầu có `,
                    r.turnSeconds,
                    ` giây. Cứ `,
                    4,
                    ` từ được nối, mỗi lượt bớt 1 giây, còn ít nhất `,
                    i,
                    ` giây.`,
                  ],
                })
              : (0, o.jsxs)(o.Fragment, { children: [`Mỗi lượt có `, r.turnSeconds, ` giây.`] }),
          }),
          (0, o.jsxs)(`div`, {
            className: `noi-tu-guide-lives`,
            "aria-hidden": `true`,
            children: [
              r.lives > 1 &&
                (0, o.jsxs)(o.Fragment, {
                  children: [
                    (0, o.jsx)(`span`, {
                      className: `noi-tu-guide-hearts`,
                      children: Array.from({ length: r.lives }, (e, t) =>
                        (0, o.jsx)(
                          `img`,
                          {
                            src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAOUlEQVR4nGNgIBb875r2H4SRxR7Zhf8HYRQFIAwThCmAK0QXwIaJU4TNeAwF6A7FqQCbQrzBgU0BAIUAdH1OJeqAAAAAAElFTkSuQmCC`,
                            alt: ``,
                            "data-lost": t === 0 || void 0,
                          },
                          t,
                        ),
                      ),
                    }),
                    (0, o.jsx)(`span`, { className: `noi-tu-guide-miss`, children: `−1 MẠNG` }),
                    (0, o.jsx)(`span`, {
                      className: `noi-tu-guide-arrow`,
                      "aria-hidden": `true`,
                      children: `→`,
                    }),
                  ],
                }),
              (0, o.jsx)(`span`, { className: `noi-tu-guide-out`, children: `BỊ LOẠI` }),
            ],
          }),
          (0, o.jsxs)(`p`, {
            children: [
              r.lives > 1
                ? (0, o.jsxs)(o.Fragment, {
                    children: [
                      `Hết giờ hoặc bấm Chịu là mất 1 trong `,
                      r.lives,
                      ` mạng; mất mạng cuối là bị loại. `,
                    ],
                  })
                : (0, o.jsx)(o.Fragment, { children: `Hết giờ hoặc bấm Chịu là bị loại ngay. ` }),
              `Người kế tiếp bắt đầu lại với một từ mới. Rời phòng giữa ván là bị loại luôn.`,
            ],
          }),
        ],
      }),
      (0, o.jsxs)(S, {
        number: `3`,
        title: `Không có trong từ điển?`,
        children: [
          (0, o.jsxs)(`div`, {
            className: `noi-tu-guide-vote`,
            "aria-hidden": `true`,
            children: [
              (0, o.jsx)(x, { word: a.unknown, rule: s, kind: `ghost`, size: `sm` }),
              (0, o.jsx)(`span`, {
                className: `noi-tu-guide-btn is-primary`,
                children: `Chấp nhận`,
              }),
              (0, o.jsx)(`span`, { className: `noi-tu-guide-btn`, children: `Bác` }),
            ],
          }),
          (0, o.jsxs)(`p`, {
            children: [
              `Những người còn lại có `,
              8,
              ` giây bỏ phiếu. Nhiều phiếu chấp nhận hơn thì từ được tính; hòa hoặc không ai bỏ phiếu là bác.`,
            ],
          }),
          (0, o.jsxs)(`div`, {
            className: `noi-tu-guide-vote`,
            "aria-hidden": `true`,
            children: [
              (0, o.jsxs)(`span`, {
                className: `noi-tu-guide-btn`,
                children: [`còn `, 2, ` phiếu`],
              }),
              (0, o.jsxs)(`span`, {
                className: `noi-tu-guide-btn is-primary`,
                children: [`Bị bác: +`, 3, ` giây`],
              }),
            ],
          }),
          (0, o.jsxs)(`p`, {
            children: [
              `Mỗi người có `,
              2,
              ` lượt xin bỏ phiếu, tính lại ở mỗi lượt của bạn. Từ bị bác thì bạn được cộng thêm `,
              3,
              ` giây để tìm từ khác.`,
            ],
          }),
        ],
      }),
      (0, o.jsx)(S, {
        number: `4`,
        title: `Không được`,
        children: (0, o.jsxs)(`ul`, {
          className: `noi-tu-guide-nots`,
          children: [
            (0, o.jsxs)(`li`, {
              children: [
                (0, o.jsx)(x, { word: a.repeat, rule: s, size: `sm` }),
                ` `,
                (0, o.jsx)(`span`, { children: `Lặp lại từ đã dùng trong ván` }),
              ],
            }),
            (0, o.jsxs)(`li`, {
              children: [
                (0, o.jsx)(x, { word: a.wrong, rule: s, size: `sm` }),
                ` `,
                (0, o.jsxs)(`span`, { children: [`Không nối đúng phần cuối của "`, d, `"`] }),
              ],
            }),
            r.blockDeadEnds &&
              (0, o.jsxs)(`li`, {
                children: [
                  (0, o.jsx)(`span`, { className: `noi-tu-guide-dead`, children: `∅` }),
                  ` `,
                  (0, o.jsx)(`span`, { children: `Từ cụt: không còn từ nào nối tiếp được` }),
                ],
              }),
          ],
        }),
      }),
      (0, o.jsx)(S, {
        number: `5`,
        title: `Thứ tự lượt`,
        children: (0, o.jsx)(`p`, {
          children: `Mỗi ván, thứ tự lượt được xáo lại, không lặp vòng của ván trước, và hiện ở hàng trên cùng, từ trái sang phải.`,
        }),
      }),
    ],
  });
}
export {
  d as a,
  h as c,
  s as d,
  i as f,
  y as i,
  m as l,
  c as n,
  v as o,
  u as r,
  _ as s,
  C as t,
  p as u,
};
