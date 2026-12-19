import { Er as e, Nr as t, Pr as n, jr as r, kr as i } from "./dist-BHXiPZMe.js";
import { t as a } from "./jsx-runtime-NZYk81nU.js";
import { a as o, n as s } from "./meoNoArt-B8pgupng.js";
var c = a(),
  l = ({ kind: e, count: t }) =>
    (0, c.jsxs)(`figure`, {
      className: `mn-guide-card`,
      children: [
        (0, c.jsx)(`img`, { src: o(e), alt: r[e] }),
        t !== void 0 && (0, c.jsxs)(`figcaption`, { children: [`x`, t] }),
      ],
    }),
  u = (e, t = []) => Object.entries(e).filter(([e]) => !t.includes(e));
function d({ expansion: r }) {
  return (0, c.jsxs)(`div`, {
    className: `mn-guide`,
    children: [
      (0, c.jsx)(`h2`, { children: `Đừng bốc phải Mèo Nổ. Người cuối cùng còn sống thắng.` }),
      (0, c.jsxs)(`section`, {
        children: [
          (0, c.jsx)(`h3`, { children: `1. Một lượt` }),
          (0, c.jsxs)(`div`, {
            className: `mn-guide-row`,
            children: [
              (0, c.jsx)(l, { kind: `attack` }),
              (0, c.jsx)(`span`, { className: `mn-guide-then`, children: `rồi` }),
              (0, c.jsx)(`img`, { className: `mn-guide-back`, src: s, alt: `Chồng bài` }),
            ],
          }),
          (0, c.jsx)(`p`, {
            children: `Đánh bao nhiêu lá tùy thích, rồi bấm chồng bài để bốc 1 lá và hết lượt. Chạm vào lá bài để xem to.`,
          }),
        ],
      }),
      (0, c.jsxs)(`section`, {
        children: [
          (0, c.jsx)(`h3`, { children: `2. Bốc phải bom` }),
          (0, c.jsxs)(`div`, {
            className: `mn-guide-row`,
            children: [
              (0, c.jsx)(l, { kind: `bomb` }),
              (0, c.jsx)(`span`, { className: `mn-guide-then`, children: `→` }),
              (0, c.jsx)(l, { kind: `defuse` }),
              (0, c.jsx)(`span`, { className: `mn-guide-then`, children: `→` }),
              (0, c.jsx)(`img`, { className: `mn-guide-back`, src: s, alt: `Chồng bài` }),
            ],
          }),
          (0, c.jsxs)(`p`, {
            children: [
              `Có `,
              t.defuse,
              ` giây để Gỡ Bom, rồi tự giấu bom vào chỗ bạn chọn trong chồng bài. Không có Gỡ Bom thì nổ và bị loại.`,
            ],
          }),
        ],
      }),
      (0, c.jsxs)(`section`, {
        children: [
          (0, c.jsx)(`h3`, { children: `3. Chen ngang bằng Không` }),
          (0, c.jsxs)(`div`, {
            className: `mn-guide-row`,
            children: [
              (0, c.jsx)(l, { kind: `skip` }),
              (0, c.jsx)(`span`, { className: `mn-guide-then`, children: `←` }),
              (0, c.jsx)(l, { kind: `nope` }),
            ],
          }),
          (0, c.jsxs)(`p`, {
            children: [
              `Sau mỗi lá được đánh, cả bàn có `,
              n / 1e3,
              ` giây để đánh Không. Không chặn được cả lá Không khác, nhưng không chặn được Gỡ Bom hay việc bốc bài. Bạn không thể đánh Không vào lá của chính mình, chỉ có thể đánh lại khi người khác chặn bạn.`,
            ],
          }),
        ],
      }),
      (0, c.jsxs)(`section`, {
        children: [
          (0, c.jsx)(`h3`, { children: `4. Ghép bộ mèo` }),
          (0, c.jsxs)(`div`, {
            className: `mn-guide-row`,
            children: [
              (0, c.jsx)(l, { kind: `pho` }),
              (0, c.jsx)(l, { kind: `pho` }),
              (0, c.jsx)(`span`, {
                className: `mn-guide-then`,
                children: `Rút ngẫu nhiên 1 lá của người bạn chọn`,
              }),
            ],
          }),
          (0, c.jsxs)(`div`, {
            className: `mn-guide-row`,
            children: [
              (0, c.jsx)(l, { kind: `pho` }),
              (0, c.jsx)(l, { kind: `pho` }),
              (0, c.jsx)(l, { kind: `pho` }),
              (0, c.jsx)(`span`, {
                className: `mn-guide-then`,
                children: `Gọi tên 1 lá, người đó có thì phải đưa`,
              }),
            ],
          }),
          (0, c.jsxs)(`div`, {
            className: `mn-guide-row`,
            children: [
              (0, c.jsx)(l, { kind: `banh-mi` }),
              (0, c.jsx)(l, { kind: `tra-sua` }),
              (0, c.jsx)(l, { kind: `pho` }),
              (0, c.jsx)(l, { kind: `ca-phe` }),
              (0, c.jsx)(l, { kind: `non-la` }),
              (0, c.jsx)(`span`, { className: `mn-guide-then`, children: `Nhặt 1 lá từ chồng bỏ` }),
            ],
          }),
        ],
      }),
      (0, c.jsxs)(`section`, {
        children: [
          (0, c.jsx)(`h3`, { children: `5. Cả bộ bài` }),
          (0, c.jsx)(`div`, {
            className: `mn-guide-grid`,
            children: u(e).map(([e, t]) => (0, c.jsx)(l, { kind: e, count: t }, e)),
          }),
        ],
      }),
      r &&
        (0, c.jsxs)(`section`, {
          children: [
            (0, c.jsx)(`h3`, { children: `Phần mở rộng` }),
            (0, c.jsx)(`div`, {
              className: `mn-guide-grid`,
              children: u(i).map(([e, t]) => (0, c.jsx)(l, { kind: e, count: t }, e)),
            }),
            (0, c.jsx)(`p`, {
              children: `Phản Đòn chỉ người bị Tấn Công mới đánh được, và trả nguyên số lượt về cho người đánh.`,
            }),
          ],
        }),
    ],
  });
}
export { d as t };
