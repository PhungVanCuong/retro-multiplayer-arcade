import { _a as e } from "./dist-BHXiPZMe.js";
import { t } from "./jsx-runtime-NZYk81nU.js";
var n = t(),
  r = { SQ: `Q bích`, HK: `K cơ`, DA: `A rô`, JOKER: `Joker` };
function i({ deck: e, code: t, faceDown: i = !1 }) {
  return (0, n.jsx)(`span`, {
    className: `bai-bip-guide-card`,
    children: (0, n.jsx)(`img`, {
      src: i ? e.back : e.cards[t],
      alt: i ? `Lá bài úp` : (r[t] ?? t),
      className: e.pixelArt ? `is-pixel` : void 0,
    }),
  });
}
function a({ number: e, title: t, children: r }) {
  return (0, n.jsxs)(`section`, {
    className: `bai-bip-guide-section`,
    children: [(0, n.jsxs)(`h3`, { children: [(0, n.jsx)(`span`, { children: e }), t] }), r],
  });
}
function o({ lie: e, deck: t }) {
  return (0, n.jsxs)(`div`, {
    className: `bai-bip-guide-verdict`,
    "data-lie": e || void 0,
    children: [
      (0, n.jsxs)(`div`, {
        className: `bai-bip-guide-claim`,
        children: [
          `Lá chủ là `,
          (0, n.jsx)(`b`, { children: `Q` }),
          (0, n.jsx)(`span`, { "aria-hidden": `true`, children: `→` }),
        ],
      }),
      (0, n.jsxs)(`div`, {
        className: `bai-bip-guide-card-pair`,
        children: [
          (0, n.jsx)(i, { deck: t, code: `SQ` }),
          (0, n.jsx)(i, { deck: t, code: e ? `HK` : `JOKER` }),
        ],
      }),
      (0, n.jsxs)(`div`, {
        className: `bai-bip-guide-outcome`,
        children: [
          (0, n.jsx)(`strong`, { children: e ? `NÓI DỐI!` : `TỐ OAN!` }),
          (0, n.jsx)(`span`, { children: e ? `Người đánh gỡ bom` : `Người tố giác gỡ bom` }),
        ],
      }),
    ],
  });
}
function s({ deck: t }) {
  return (0, n.jsxs)(`div`, {
    className: `game-guide bai-bip-guide`,
    children: [
      (0, n.jsxs)(`header`, {
        className: `bai-bip-guide-heading`,
        children: [
          (0, n.jsxs)(`h2`, { children: [`BÀI BỊP`, (0, n.jsx)(`span`, { children: `!` })] }),
          (0, n.jsx)(`p`, {
            children: `Bộ bài có 6 Q, 6 K, 6 A và 2 Joker; mỗi người nhận 5 lá. Đánh hết bài hoặc tố giác người khác để WIN.`,
          }),
        ],
      }),
      (0, n.jsx)(a, {
        number: `01`,
        title: `Nhìn lá chủ`,
        children: (0, n.jsxs)(`div`, {
          className: `bai-bip-guide-panel bai-bip-guide-deck`,
          children: [
            (0, n.jsxs)(`div`, {
              className: `bai-bip-guide-rank`,
              children: [
                (0, n.jsx)(`span`, { children: `LÁ CHỦ` }),
                (0, n.jsx)(`b`, { children: `Q` }),
                (0, n.jsx)(`small`, {
                  children: `Mỗi vòng game sẽ ngẫu nhiên chọn lá chủ là Q, K hoặc A`,
                }),
              ],
            }),
            (0, n.jsx)(`span`, {
              className: `bai-bip-guide-arrow`,
              "aria-hidden": `true`,
              children: `→`,
            }),
            (0, n.jsxs)(`div`, {
              className: `bai-bip-guide-examples`,
              children: [
                (0, n.jsx)(i, { deck: t, code: `SQ` }),
                (0, n.jsx)(`span`, { className: `bai-bip-guide-plus`, children: `+` }),
                (0, n.jsx)(i, { deck: t, code: `JOKER` }),
              ],
            }),
            (0, n.jsxs)(`p`, {
              children: [
                `Bạn chỉ được phép `,
                (0, n.jsx)(`b`, { children: `đánh đúng lá chủ` }),
                ` (`,
                (0, n.jsx)(`b`, { children: `Joker` }),
                ` cũng được tính là lá chủ).`,
              ],
            }),
          ],
        }),
      }),
      (0, n.jsx)(a, {
        number: `02`,
        title: `Khi đến lượt`,
        children: (0, n.jsxs)(`div`, {
          className: `bai-bip-guide-actions`,
          children: [
            (0, n.jsxs)(`div`, {
              className: `bai-bip-guide-panel bai-bip-guide-action`,
              children: [
                (0, n.jsx)(`span`, { className: `bai-bip-guide-tag`, children: `ĐÁNH BÀI` }),
                (0, n.jsxs)(`div`, {
                  className: `bai-bip-guide-action-art`,
                  children: [
                    (0, n.jsx)(i, { deck: t, code: `SQ` }),
                    (0, n.jsx)(i, { deck: t, code: `HK` }),
                    (0, n.jsx)(`span`, {
                      className: `bai-bip-guide-arrow`,
                      "aria-hidden": `true`,
                      children: `→`,
                    }),
                    (0, n.jsx)(i, { deck: t, code: `SQ`, faceDown: !0 }),
                    (0, n.jsx)(i, { deck: t, code: `HK`, faceDown: !0 }),
                  ],
                }),
                (0, n.jsxs)(`p`, {
                  children: [
                    `Chọn `,
                    (0, n.jsx)(`b`, { children: `1–3 lá` }),
                    `, úp xuống và bảo tất cả đều là lá chủ.`,
                  ],
                }),
              ],
            }),
            (0, n.jsxs)(`div`, {
              className: `bai-bip-guide-panel bai-bip-guide-action bai-bip-guide-challenge`,
              children: [
                (0, n.jsx)(`span`, { className: `bai-bip-guide-tag`, children: `BỊP!` }),
                (0, n.jsxs)(`div`, {
                  className: `bai-bip-guide-action-art`,
                  children: [
                    (0, n.jsx)(i, { deck: t, code: `SQ`, faceDown: !0 }),
                    (0, n.jsx)(i, { deck: t, code: `HK`, faceDown: !0 }),
                    (0, n.jsx)(`span`, {
                      className: `bai-bip-guide-arrow`,
                      "aria-hidden": `true`,
                      children: `→`,
                    }),
                    (0, n.jsxs)(`span`, {
                      className: `bai-bip-guide-reveal`,
                      children: [`LẬT BÀI`, (0, n.jsx)(`span`, { children: `?` })],
                    }),
                  ],
                }),
                (0, n.jsxs)(`p`, {
                  children: [
                    `Thay vì đánh, lật những lá `,
                    (0, n.jsx)(`b`, { children: `người lượt trước` }),
                    ` vừa đặt xuống.`,
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      (0, n.jsx)(a, {
        number: `03`,
        title: `Sau khi bị tố`,
        children: (0, n.jsxs)(`div`, {
          className: `bai-bip-guide-verdicts`,
          children: [(0, n.jsx)(o, { lie: !0, deck: t }), (0, n.jsx)(o, { lie: !1, deck: t })],
        }),
      }),
      (0, n.jsx)(a, {
        number: `04`,
        title: `Gỡ bom`,
        children: (0, n.jsxs)(`div`, {
          className: `bai-bip-guide-panel bai-bip-guide-bomb-row`,
          children: [
            (0, n.jsxs)(`div`, {
              className: `bai-bip-guide-bomb`,
              role: `img`,
              "aria-label": `Quả bom với sáu dây màu, một dây gây nổ`,
              children: [
                (0, n.jsx)(`span`, { className: `bai-bip-guide-bomb-screen`, children: `01 : 06` }),
                (0, n.jsx)(`span`, {
                  className: `bai-bip-guide-bomb-wires`,
                  children: e.map((e) => (0, n.jsx)(`i`, { "data-color": e }, e)),
                }),
              ],
            }),
            (0, n.jsxs)(`div`, {
              className: `bai-bip-guide-bomb-copy`,
              children: [
                (0, n.jsx)(`p`, {
                  children: `Thua khi tố? Chọn một dây để cắt. An toàn thì chơi tiếp; trúng dây nổ thì bị loại.`,
                }),
                (0, n.jsx)(`span`, {
                  children: `Dây đã cắt không nối lại. Càng về sau, rủi ro càng cao.`,
                }),
              ],
            }),
          ],
        }),
      }),
      (0, n.jsx)(`footer`, {
        className: `bai-bip-guide-footer`,
        children: `Hết bài thì bỏ qua lượt. Nếu chỉ còn bạn cầm bài, bạn phải tố. Hết giờ, máy tự đánh hoặc cắt dây.`,
      }),
    ],
  });
}
export { s as t };
