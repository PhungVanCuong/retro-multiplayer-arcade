import { t as e } from "./react-Cvdyeg_0.js";
import { a as t } from "./Icon-CZ0agIQm.js";
import { t as n } from "./jsx-runtime-NZYk81nU.js";
import { t as r } from "./durations-BjkD03jh.js";
import { gn as i } from "./index-CZ_B3WAM.js";
var a = e(),
  o = n(),
  s = (e) => Math.round(e).toLocaleString(`vi-VN`),
  c = [
    { key: `fromPlace`, label: `Đặt khối`, tone: `place` },
    { key: `fromClear`, label: `Xoá hàng`, tone: `clear` },
    { key: `fromBoard`, label: `Dọn bàn`, tone: `board` },
    { key: `fromGold`, label: `Ô vàng`, tone: `gold` },
  ];
function l(e, t) {
  let { detail: n } = e;
  return [
    { label: `Khối đã đặt`, value: n.placements },
    {
      label: `Điểm mỗi khối`,
      value: n.placements ? e.score / n.placements : 0,
      shown: (n.placements ? e.score / n.placements : 0).toLocaleString(`vi-VN`, {
        maximumFractionDigits: 1,
      }),
      ranked: !0,
    },
    { label: `Hàng xoá`, value: e.lines, ranked: !0 },
    { label: `Xoá lớn nhất`, value: n.bigClear, shown: `${n.bigClear} hàng`, ranked: !0 },
    { label: `Chuỗi dài nhất`, value: e.bestStreak, ranked: !0 },
    { label: `Dọn bàn`, value: n.boardClears, ranked: !0 },
    t.gold && { label: `Ô vàng`, value: e.golds, ranked: !0 },
    t.attacks && { label: `Combo gửi đi`, value: n.sent, ranked: !0 },
    { label: `Đá rơi nhận`, value: n.stones },
  ].filter((e) => e !== !1);
}
function u({ details: e, onBack: t, onNext: n }) {
  let [c, u] = (0, a.useState)(e.first),
    f = e.seats.find((e) => e.seat === c) ?? e.seats[0],
    p = e.seats.length > 1,
    m = e.seats.filter((e) => e.seat !== f.seat).map((t) => l(t, e));
  return (0, o.jsxs)(o.Fragment, {
    children: [
      (0, o.jsx)(`div`, { className: `match-result-backdrop`, "aria-hidden": `true`, onClick: t }),
      (0, o.jsxs)(`div`, {
        className: `lobby-panel match-result bt-detail`,
        role: `dialog`,
        "aria-label": `Chi tiết trận đấu`,
        children: [
          p &&
            (0, o.jsx)(`div`, {
              className: `bt-detail-tabs`,
              role: `tablist`,
              "aria-label": `Người chơi`,
              children: e.seats.map((e) =>
                (0, o.jsxs)(
                  `button`,
                  {
                    type: `button`,
                    role: `tab`,
                    "aria-selected": e.seat === f.seat,
                    "aria-label": `${e.name}, hạng ${e.rank}`,
                    className: `bt-detail-tab`,
                    onClick: () => u(e.seat),
                    children: [
                      (0, o.jsx)(i, {
                        seed: e.avatar || e.id,
                        fallback: e.name.slice(0, 1).toUpperCase(),
                        className: `bt-detail-face`,
                      }),
                      (0, o.jsx)(`span`, {
                        className: `bt-detail-tab-rank`,
                        "data-rank": e.rank,
                        "aria-hidden": `true`,
                        children: e.rank,
                      }),
                    ],
                  },
                  e.seat,
                ),
              ),
            }),
          (0, o.jsxs)(`div`, {
            className: `bt-detail-body`,
            role: p ? `tabpanel` : void 0,
            children: [
              (0, o.jsxs)(`div`, {
                className: `bt-detail-head`,
                children: [
                  (0, o.jsxs)(`span`, {
                    className: `bt-detail-who`,
                    children: [
                      (0, o.jsx)(`span`, {
                        className: `bt-detail-name`,
                        title: f.name,
                        children: f.me ? `Bạn` : f.name,
                      }),
                      (0, o.jsxs)(`small`, {
                        children: [
                          p ? `Hạng ${f.rank}/${e.seats.length}, ` : ``,
                          e.duration ? `ván ${r[e.duration]}` : `ván không giới hạn thời gian`,
                          f.left ? `, đã rời` : ``,
                        ],
                      }),
                    ],
                  }),
                  (0, o.jsxs)(`span`, {
                    className: `bt-detail-score`,
                    children: [
                      (0, o.jsx)(`b`, { children: s(f.score) }),
                      (0, o.jsx)(`small`, { children: `điểm` }),
                    ],
                  }),
                ],
              }),
              (0, o.jsx)(d, {
                run: f,
                rules: e,
                top: (e, t) =>
                  p && e.ranked === !0 && e.value > 0 && m.every((n) => n[t].value < e.value),
              }),
            ],
          }),
          (0, o.jsxs)(`div`, {
            className: `lobby-actions match-result-actions`,
            children: [
              (0, o.jsx)(`button`, {
                type: `button`,
                className: `btn`,
                onClick: t,
                children: `Quay lại`,
              }),
              (0, o.jsx)(`button`, {
                type: `button`,
                className: `btn btn--light`,
                "data-cue": !0,
                onClick: n,
                children: `Ván mới`,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function d({ run: e, rules: n, top: r = () => !1 }) {
  let { detail: i } = e,
    a = i.fromPlace + i.fromClear + i.fromBoard + i.fromGold,
    u = c.filter(({ key: e }) => e !== `fromGold` || n.gold),
    d = l(e, n);
  return (0, o.jsxs)(o.Fragment, {
    children: [
      (0, o.jsxs)(`section`, {
        className: `bt-detail-sources`,
        "aria-label": `Điểm từ đâu`,
        children: [
          (0, o.jsxs)(`div`, {
            className: `bt-detail-bar`,
            "aria-hidden": `true`,
            children: [
              u.map(({ key: e, tone: t }) =>
                (0, o.jsx)(
                  `i`,
                  {
                    "data-tone": t,
                    style: {
                      flexGrow: i[e],
                      flexBasis: i[e] > 0 ? 3 : 0,
                      marginRight: i[e] > 0 ? void 0 : 0,
                    },
                  },
                  e,
                ),
              ),
              i.lost > 0 &&
                a > 0 &&
                (0, o.jsx)(`b`, {
                  className: `bt-detail-lost`,
                  style: { width: `${(i.lost / a) * 100}%` },
                }),
            ],
          }),
          (0, o.jsxs)(`dl`, {
            className: `bt-detail-legend`,
            children: [
              u.map(({ key: e, label: t, tone: n }) =>
                (0, o.jsxs)(
                  `div`,
                  {
                    "data-empty": i[e] <= 0 || void 0,
                    children: [
                      (0, o.jsxs)(`dt`, {
                        children: [(0, o.jsx)(`i`, { "data-tone": n, "aria-hidden": `true` }), t],
                      }),
                      (0, o.jsxs)(`dd`, { children: [`+`, s(i[e])] }),
                    ],
                  },
                  e,
                ),
              ),
              n.timed &&
                (0, o.jsxs)(`div`, {
                  "data-tone": `lost`,
                  "data-empty": i.lost <= 0 || void 0,
                  children: [
                    (0, o.jsxs)(`dt`, {
                      children: [
                        (0, o.jsx)(`i`, { "data-tone": `lost`, "aria-hidden": `true` }),
                        e.bursts ? `Nổ bàn ${e.bursts} lần` : `Nổ bàn`,
                      ],
                    }),
                    (0, o.jsxs)(`dd`, { children: [`−`, s(i.lost)] }),
                  ],
                }),
            ],
          }),
          i.fromSprint > 0 &&
            (0, o.jsxs)(`p`, {
              className: `bt-detail-sprint`,
              children: [
                (0, o.jsx)(t, {
                  src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAT0lEQVR4nJVRQQ4AIAhS//9nuqRrTtQ4OQKRJVIAAITAfsSlYTLaRoSHpwlZiDvbz/YwZFJVVQgsEy5mprbDyuDnsU4RO32YnxgJXdH37QDx5TP6rnTXtAAAAABJRU5ErkJggg==`,
                  size: 12,
                  pixelated: !0,
                }),
                `Tăng tốc: `,
                (0, o.jsxs)(`b`, { children: [`+`, s(i.fromSprint)] }),
              ],
            }),
        ],
      }),
      (0, o.jsx)(`dl`, {
        className: `bt-detail-stats`,
        children: d.map((e, t) =>
          (0, o.jsxs)(
            `div`,
            {
              "data-top": r(e, t) || void 0,
              children: [
                (0, o.jsx)(`dt`, { children: e.label }),
                (0, o.jsx)(`dd`, { children: e.shown ?? e.value.toLocaleString(`vi-VN`) }),
              ],
            },
            e.label,
          ),
        ),
      }),
    ],
  });
}
export { d as n, u as t };
