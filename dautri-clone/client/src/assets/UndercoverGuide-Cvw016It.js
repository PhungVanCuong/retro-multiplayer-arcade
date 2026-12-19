import { Kr as e } from "./dist-BHXiPZMe.js";
import { t } from "./jsx-runtime-NZYk81nU.js";
var n = t(),
  r = [
    { label: `3–4 người`, players: 3 },
    { label: `5–6 người`, players: 5 },
    { label: `7–8 người`, players: 7 },
    { label: `9–11 người`, players: 9 },
    { label: `12 người`, players: 12 },
  ];
function i({ number: e, title: t, children: r }) {
  return (0, n.jsxs)(`section`, {
    className: `undercover-guide-section`,
    children: [(0, n.jsxs)(`h3`, { children: [(0, n.jsx)(`span`, { children: e }), t] }), r],
  });
}
function a({ who: e, word: t, faded: r = !1 }) {
  return (0, n.jsxs)(`div`, {
    className: `undercover-guide-word`,
    "data-faded": r || void 0,
    children: [(0, n.jsx)(`small`, { children: e }), (0, n.jsx)(`strong`, { children: t })],
  });
}
function o({ name: e, clue: t, votes: r = 0, out: i }) {
  return (0, n.jsxs)(`div`, {
    className: `undercover-guide-seat`,
    "data-out": i ? !0 : void 0,
    children: [
      (0, n.jsx)(`strong`, { children: e }),
      (0, n.jsx)(`p`, { children: t }),
      r > 0 && (0, n.jsxs)(`span`, { className: `undercover-guide-mark`, children: [r, ` phiếu`] }),
      i &&
        (0, n.jsx)(`span`, {
          className: `undercover-guide-mark`,
          "data-role": `true`,
          children: i,
        }),
    ],
  });
}
function s() {
  return (0, n.jsxs)(`div`, {
    className: `stack undercover-guide`,
    children: [
      (0, n.jsxs)(`header`, {
        className: `undercover-guide-heading`,
        children: [
          (0, n.jsx)(`h2`, { children: `Gián điệp` }),
          (0, n.jsx)(`p`, {
            children: `Ai cũng giữ một từ bí mật, và vài người cầm từ khác mà không hay biết. Gợi ý vừa đủ để đồng đội nhận ra, đừng để kẻ khác đoán được.`,
          }),
        ],
      }),
      (0, n.jsxs)(i, {
        number: `1`,
        title: `Mỗi người một từ`,
        children: [
          (0, n.jsxs)(`div`, {
            className: `undercover-guide-words`,
            children: [
              (0, n.jsx)(a, { who: `Dân thường`, word: `cà phê` }),
              (0, n.jsx)(a, { who: `Gián điệp`, word: `trà sữa` }),
              (0, n.jsx)(a, { who: `Mr. White`, word: `Không có từ`, faded: !0 }),
            ],
          }),
          (0, n.jsx)(`p`, {
            children: `Gián điệp chỉ thấy từ, không biết mình là Gián điệp. Chạm vào thẻ để xem từ, chạm lại để che đi.`,
          }),
        ],
      }),
      (0, n.jsxs)(i, {
        number: `2`,
        title: `Lần lượt gợi ý`,
        children: [
          (0, n.jsxs)(`div`, {
            className: `undercover-guide-seats`,
            children: [
              (0, n.jsx)(o, { name: `An`, clue: `V1 uống buổi sáng` }),
              (0, n.jsx)(o, { name: `Bình`, clue: `V1 có đá càng ngon` }),
              (0, n.jsx)(o, { name: `Chi`, clue: `V1 nói qua voice` }),
              (0, n.jsx)(o, { name: `Dũng`, clue: `V1 ngọt lịm` }),
            ],
          }),
          (0, n.jsxs)(`p`, {
            children: [
              `Gõ tối đa `,
              40,
              ` ký tự rồi bấm `,
              (0, n.jsx)(`b`, { children: `Gửi` }),
              `, hoặc nói qua voice rồi bấm `,
              (0, n.jsx)(`b`, { children: `Gửi` }),
              ` với ô trống. Không được nói thẳng từ của mình.`,
            ],
          }),
        ],
      }),
      (0, n.jsxs)(i, {
        number: `3`,
        title: `Thảo luận và bỏ phiếu`,
        children: [
          (0, n.jsxs)(`div`, {
            className: `undercover-guide-seats`,
            children: [
              (0, n.jsx)(o, { name: `An`, clue: `V1 uống buổi sáng` }),
              (0, n.jsx)(o, { name: `Bình`, clue: `V1 có đá càng ngon`, votes: 1 }),
              (0, n.jsx)(o, { name: `Chi`, clue: `V1 nói qua voice` }),
              (0, n.jsx)(o, { name: `Dũng`, clue: `V1 ngọt lịm`, votes: 3, out: `Gián điệp` }),
            ],
          }),
          (0, n.jsx)(`p`, {
            children: `Người nhiều phiếu nhất bị loại và lộ vai, nhưng không lộ từ. Hòa thì bầu lại giữa những người hòa; vẫn hòa thì máy chọn ngẫu nhiên.`,
          }),
        ],
      }),
      (0, n.jsxs)(i, {
        number: `4`,
        title: `Mr. White đoán từ`,
        children: [
          (0, n.jsx)(`div`, {
            className: `undercover-guide-words`,
            children: (0, n.jsx)(a, { who: `Mr. White đoán`, word: `cà phê` }),
          }),
          (0, n.jsx)(`p`, {
            children: `Mr. White bị loại vẫn còn một cơ hội: đoán đúng từ của Dân thường là thắng cả ván, một mình.`,
          }),
        ],
      }),
      (0, n.jsxs)(i, {
        number: `5`,
        title: `Ai thắng`,
        children: [
          (0, n.jsxs)(`ul`, {
            className: `undercover-guide-wins`,
            children: [
              (0, n.jsxs)(`li`, {
                children: [
                  (0, n.jsx)(`b`, { children: `Dân thường` }),
                  ` loại hết Gián điệp và Mr. White`,
                ],
              }),
              (0, n.jsxs)(`li`, {
                children: [
                  (0, n.jsx)(`b`, { children: `Phe Gián điệp` }),
                  ` trụ đến khi còn tối đa một Dân`,
                ],
              }),
              (0, n.jsxs)(`li`, {
                children: [
                  (0, n.jsx)(`b`, { children: `Mr. White` }),
                  ` bị loại mà đoán đúng từ: thắng một mình`,
                ],
              }),
            ],
          }),
          (0, n.jsx)(`p`, { children: `Người đã bị loại vẫn thắng nếu phe mình thắng.` }),
        ],
      }),
      (0, n.jsxs)(i, {
        number: `6`,
        title: `Bao nhiêu vai`,
        children: [
          (0, n.jsx)(`dl`, {
            className: `undercover-guide-deals`,
            children: r.map(({ label: t, players: r }) => {
              let { undercoverCount: i, mrWhiteCount: a } = e(r);
              return (0, n.jsxs)(
                `div`,
                {
                  children: [
                    (0, n.jsx)(`dt`, { children: t }),
                    (0, n.jsxs)(`dd`, { children: [i, ` Gián điệp, `, a, ` Mr. White`] }),
                  ],
                },
                t,
              );
            }),
          }),
          (0, n.jsx)(`p`, {
            children: `Còn lại là Dân thường. Chủ phòng có thể tự chọn số vai và chủ đề từ.`,
          }),
        ],
      }),
    ],
  });
}
export { s as t };
