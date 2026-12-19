import { li as e, ui as t } from "./dist-BHXiPZMe.js";
import { t as n } from "./jsx-runtime-NZYk81nU.js";
import { i as r, r as i, t as a } from "./battleshipArt-Co_XHiZq.js";
var o = n(),
  s = { carrier: 5, battleship: 4, cruiser: 3, submarine: 3, destroyer: 2, patrol: 2 },
  c = 6;
function l({ number: e, title: t, children: n }) {
  return (0, o.jsxs)(`section`, {
    className: `bs-guide-section`,
    children: [(0, o.jsxs)(`h3`, { children: [(0, o.jsx)(`span`, { children: e }), t] }), n],
  });
}
var u = (e, t) => ({ left: `calc(${e} * var(--c))`, top: `calc(${t} * var(--c))` });
function d({ label: e, children: t }) {
  return (0, o.jsx)(`div`, {
    className: `bs-guide-waters`,
    role: `img`,
    "aria-label": e,
    style: { "--n": c, backgroundImage: `url(${a.water})` },
    children: t,
  });
}
function f({ kind: e, x: t, y: n, vertical: r, wreck: c, bad: l }) {
  let d = a.ships[e];
  return (0, o.jsx)(`span`, {
    className: `bs-guide-ship`,
    "data-vertical": r || void 0,
    "data-bad": l || void 0,
    style: { ...u(r ? t + 1 : t, n), width: `calc(${s[e]} * var(--c))` },
    children: (0, o.jsx)(`img`, { src: c ? d.wreck : d.whole, alt: i[e] }),
  });
}
function p({ x: e, y: t }) {
  return (0, o.jsx)(`img`, {
    className: `bs-guide-cell`,
    src: a.miss,
    alt: `Trượt`,
    style: e === void 0 ? void 0 : u(e, t),
  });
}
function m({ x: e, y: t }) {
  return (0, o.jsxs)(`span`, {
    className: `bs-guide-cell bs-guide-hit`,
    role: `img`,
    "aria-label": `Trúng`,
    style: e === void 0 ? void 0 : u(e, t),
    children: [
      (0, o.jsx)(`img`, { src: a.crater, alt: `` }),
      (0, o.jsx)(`i`, { style: { backgroundImage: `url(${a.flame})` } }),
    ],
  });
}
function h({ x: e, y: t, children: n }) {
  return (0, o.jsx)(`span`, { className: `bs-guide-badge`, style: u(e, t), children: n });
}
function g({ settings: n }) {
  let s = [...t].reverse();
  return (0, o.jsxs)(`div`, {
    className: `game-guide bs-guide`,
    children: [
      (0, o.jsxs)(`header`, {
        className: `bs-guide-heading`,
        children: [
          (0, o.jsx)(`span`, { children: `HƯỚNG DẪN` }),
          (0, o.jsx)(`h2`, { children: `BẮN TÀU` }),
          (0, o.jsxs)(`p`, {
            children: [
              `Hai hạm đội giấu dưới hai vùng biển. Ai `,
              (0, o.jsx)(`b`, { children: `đánh chìm hết tàu` }),
              ` của đối thủ trước thì thắng.`,
            ],
          }),
        ],
      }),
      (0, o.jsx)(l, {
        number: `01`,
        title: `Hạm đội`,
        children: (0, o.jsx)(`div`, {
          className: `bs-guide-fleets`,
          children: s.map((t) => {
            let s = e[t];
            return (0, o.jsxs)(
              `div`,
              {
                className: `bs-guide-panel bs-guide-fleet${t === n.gridSize ? ` is-on` : ``}`,
                children: [
                  (0, o.jsxs)(`span`, {
                    className: `bs-guide-tag`,
                    children: [`BIỂN `, t, `×`, t],
                  }),
                  (0, o.jsx)(`span`, { className: `bs-guide-fleet-head`, children: `Tàu` }),
                  (0, o.jsx)(`span`, { className: `bs-guide-fleet-head`, children: `Tên` }),
                  (0, o.jsx)(`span`, { className: `bs-guide-fleet-head is-end`, children: `Dài` }),
                  r(s.map((e) => ({ length: e }))).map((e, t) =>
                    (0, o.jsxs)(
                      `span`,
                      {
                        className: `bs-guide-fleet-ship`,
                        children: [
                          (0, o.jsx)(`img`, {
                            src: a.ships[e].whole,
                            alt: ``,
                            style: { width: `calc(${s[t]} * var(--c))` },
                          }),
                          (0, o.jsx)(`small`, { children: i[e] }),
                          (0, o.jsxs)(`b`, { children: [s[t], ` ô`] }),
                        ],
                      },
                      t,
                    ),
                  ),
                ],
              },
              t,
            );
          }),
        }),
      }),
      (0, o.jsx)(l, {
        number: `02`,
        title: `Xếp tàu`,
        children: (0, o.jsxs)(`div`, {
          className: `bs-guide-panel bs-guide-row`,
          children: [
            (0, o.jsxs)(d, {
              label: `Xếp tàu trên vùng biển của bạn`,
              children: [
                (0, o.jsx)(f, { kind: `cruiser`, x: 0, y: 0 }),
                (0, o.jsx)(f, { kind: `patrol`, x: 3, y: 1, bad: !0 }),
                (0, o.jsx)(f, { kind: `destroyer`, x: 5, y: 1, vertical: !0 }),
                (0, o.jsx)(f, { kind: `submarine`, x: 0, y: 4 }),
                (0, o.jsx)(h, { x: 1, y: 4, children: `✥` }),
                (0, o.jsx)(h, { x: 5, y: 2, children: `⟳` }),
              ],
            }),
            (0, o.jsxs)(`ol`, {
              className: `bs-guide-steps`,
              children: [
                (0, o.jsxs)(`li`, {
                  children: [
                    `Có `,
                    (0, o.jsxs)(`b`, { children: [60, ` giây`] }),
                    ` để xếp hạm đội trên vùng biển của bạn. Đối thủ không thấy.`,
                  ],
                }),
                (0, o.jsxs)(`li`, {
                  children: [
                    (0, o.jsx)(`b`, { children: `✥` }),
                    ` Kéo một tàu để dời, `,
                    (0, o.jsx)(`b`, { children: `⟳` }),
                    ` chạm vào tàu để xoay.`,
                  ],
                }),
                (0, o.jsxs)(`li`, {
                  children: [
                    (0, o.jsx)(`span`, { className: `bs-guide-swatch is-bad` }),
                    ` Tàu đỏ là chỗ chưa hợp lệ:`,
                    ` `,
                    n.allowTouching
                      ? `ra ngoài lưới hoặc đè lên tàu khác.`
                      : `tàu phải cách mọi tàu khác ít nhất 1 ô, cả đường chéo.`,
                  ],
                }),
                (0, o.jsxs)(`li`, {
                  children: [
                    `Bấm `,
                    (0, o.jsx)(`b`, { children: `Ngẫu nhiên` }),
                    ` để xếp lại, xong bấm `,
                    (0, o.jsx)(`b`, { children: `Sẵn sàng` }),
                    `. Hết giờ mà chưa xong thì được xếp ngẫu nhiên.`,
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      (0, o.jsxs)(l, {
        number: `03`,
        title: `Bắn tàu`,
        children: [
          (0, o.jsxs)(`div`, {
            className: `bs-guide-panel bs-guide-row`,
            children: [
              (0, o.jsxs)(d, {
                label: `Bắn vào vùng biển đối thủ`,
                children: [
                  (0, o.jsx)(f, { kind: `destroyer`, x: 0, y: 0, wreck: !0 }),
                  (0, o.jsx)(p, { x: 3, y: 0 }),
                  (0, o.jsx)(p, { x: 1, y: 2 }),
                  (0, o.jsx)(p, { x: 5, y: 1 }),
                  (0, o.jsx)(p, { x: 1, y: 4 }),
                  (0, o.jsx)(p, { x: 4, y: 5 }),
                  (0, o.jsx)(m, { x: 2, y: 4 }),
                  (0, o.jsx)(m, { x: 3, y: 4 }),
                  (0, o.jsx)(`span`, { className: `bs-guide-aim`, style: u(4, 4) }),
                ],
              }),
              (0, o.jsxs)(`ol`, {
                className: `bs-guide-steps`,
                children: [
                  (0, o.jsxs)(`li`, {
                    children: [
                      `Người bên trái bắn trước. Chạm một ô trên vùng biển đối thủ để`,
                      ` `,
                      (0, o.jsx)(`b`, { children: `ngắm` }),
                      ` `,
                      (0, o.jsx)(`span`, { className: `bs-guide-swatch is-aim` }),
                      `, chạm lần nữa để `,
                      (0, o.jsx)(`b`, { children: `bắn` }),
                      `.`,
                    ],
                  }),
                  (0, o.jsx)(`li`, {
                    children: `Hai ô trúng nằm cạnh nhau: tàu đang nằm theo hướng đó, bắn tiếp hai đầu.`,
                  }),
                  (0, o.jsx)(`li`, {
                    children: `Bắn trúng sẽ được bắn tiếp. Trúng hết các ô của một tàu là đánh chìm, xác tàu hiện ra.`,
                  }),
                ],
              }),
            ],
          }),
          (0, o.jsxs)(`div`, {
            className: `bs-guide-legend`,
            children: [
              (0, o.jsxs)(`span`, {
                className: `bs-guide-panel`,
                children: [(0, o.jsx)(p, {}), (0, o.jsx)(`b`, { children: `Trượt` })],
              }),
              (0, o.jsxs)(`span`, {
                className: `bs-guide-panel`,
                children: [(0, o.jsx)(m, {}), (0, o.jsx)(`b`, { children: `Trúng` })],
              }),
              (0, o.jsxs)(`span`, {
                className: `bs-guide-panel`,
                children: [
                  (0, o.jsx)(`img`, {
                    className: `bs-guide-legend-wreck`,
                    src: a.ships.destroyer.wreck,
                    alt: ``,
                  }),
                  (0, o.jsx)(`b`, { children: `Chìm` }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { g as t };
