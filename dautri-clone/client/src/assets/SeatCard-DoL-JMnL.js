import { t as e } from "./jsx-runtime-NZYk81nU.js";
import { At as t, gn as n } from "./index-CZ_B3WAM.js";
import { t as r } from "./SeatAvatarButton-CyJy5GvZ.js";
import { t as i } from "./SeatBubble-DYz1MsId.js";
/* empty css                 */ import { t as a } from "./useAwaySeconds-BYcLI_30.js";
var o = e();
function s({
  side: e,
  sideIcon: s,
  color: l,
  player: u,
  isYou: d,
  isHost: f,
  active: p = !1,
  showReady: m = !1,
  score: h = null,
  scoreLabel: g,
  rating: _ = null,
  tag: v = null,
  captured: y = null,
  timer: b = null,
  clock: x = null,
  align: S = `start`,
  bubble: C = null,
  awaySeconds: w = null,
  lean: T = !1,
  onOpen: E = null,
}) {
  let D = u !== null && w !== null,
    O = u ? (f ? `Chủ phòng` : d ? `Người chơi` : `Đối thủ`) : `Chờ người chơi`,
    k = s
      ? (0, o.jsx)(`img`, {
          className: `seat-card-side-icon`,
          src: s,
          alt: e,
          width: 14,
          height: 14,
        })
      : e,
    A = m && !f && !!u?.ready,
    j = u && v && u.name !== `@${v}` ? `@${v}` : null,
    M = !!(u && y && (y.pieces.length > 0 || y.advantage)),
    N = b ? Math.max(0, (b.left - 1) / b.total) : 0;
  return (0, o.jsxs)(`div`, {
    className: `seat-card-slot seat-card-slot--${S}`,
    children: [
      (0, o.jsxs)(`div`, {
        className: `seat-card seat-card--${S}`,
        style: { "--seat-color": l },
        "data-active": p || void 0,
        "data-you": d || void 0,
        "data-empty": !u || void 0,
        "data-lean": T || void 0,
        "data-scoreless": h === null || void 0,
        "data-away": D || void 0,
        children: [
          (0, o.jsx)(`span`, {
            className: `seat-card-icon`,
            children: u
              ? (0, o.jsx)(r, {
                  name: u.name,
                  onOpen: E,
                  children: (0, o.jsx)(n, {
                    className: `seat-card-avatar`,
                    seed: u.avatar,
                    fallback: u.name.charAt(0).toUpperCase(),
                  }),
                })
              : (0, o.jsx)(`span`, { className: `seat-card-avatar`, "aria-hidden": `true` }),
          }),
          (0, o.jsxs)(`div`, {
            className: `seat-card-text`,
            children: [
              (0, o.jsxs)(`strong`, {
                className: `seat-card-name`,
                children: [
                  u ? u.name : `Ghế trống`,
                  d &&
                    u &&
                    !T &&
                    (0, o.jsx)(`span`, { className: `seat-card-you`, children: ` (bạn)` }),
                  _ &&
                    u &&
                    (0, o.jsxs)(`small`, { className: `seat-card-rating`, children: [` `, _] }),
                ],
              }),
              D && w
                ? (0, o.jsx)(`span`, {
                    className: `seat-card-away`,
                    "data-waiting": w.waiting || void 0,
                    role: `status`,
                    children: a(w),
                  })
                : T
                  ? (j || !u || M) &&
                    (0, o.jsxs)(`span`, {
                      className: `seat-card-sub`,
                      children: [
                        (j || !u) &&
                          (0, o.jsx)(`span`, { className: `seat-card-detail`, children: j ?? O }),
                        M && (0, o.jsx)(c, { captured: y }),
                      ],
                    })
                  : x && u
                    ? (0, o.jsxs)(`span`, {
                        className: `seat-card-clock`,
                        "data-active": p || void 0,
                        "data-urgent": x.urgent || void 0,
                        "aria-label": `${u.name} (${e}) còn ${x.text}`,
                        children: [
                          (0, o.jsxs)(`span`, {
                            className: `seat-card-clock-side`,
                            children: [k, T ? ` ` : ` · `],
                          }),
                          x.text,
                        ],
                      })
                    : (0, o.jsxs)(`span`, {
                        className: `seat-card-detail`,
                        children: [O, ` (`, k, `)`],
                      }),
            ],
          }),
          T &&
            x &&
            u &&
            (0, o.jsx)(`span`, {
              className: `seat-card-clock`,
              "data-active": p || void 0,
              "data-urgent": x.urgent || void 0,
              "aria-label": `${u.name} còn ${x.text}`,
              children: x.text,
            }),
          A && (0, o.jsx)(`span`, { className: `seat-card-stamp`, children: `Sẵn sàng` }),
          h !== null &&
            (0, o.jsx)(`span`, {
              className: `seat-card-score`,
              "aria-label": g ?? `${h} điểm`,
              children: h,
            }),
          p &&
            b &&
            (0, o.jsx)(`span`, {
              className: `seat-card-timer`,
              "aria-hidden": `true`,
              children: (0, o.jsx)(
                `span`,
                {
                  className: `seat-card-timer-fill`,
                  "data-urgent": b.left <= 5 || void 0,
                  style: { transform: `scaleX(${N})` },
                },
                b.turn,
              ),
            }),
        ],
      }),
      C &&
        u &&
        (0, o.jsx)(
          i,
          { label: `${u.name}: ${C.text}`, children: (0, o.jsx)(t, { text: C.text, big: !0 }) },
          C.id,
        ),
    ],
  });
}
function c({ captured: e }) {
  if (!e) return null;
  let t = new Map();
  for (let { name: n } of e.pieces) t.set(n, (t.get(n) ?? 0) + 1);
  let n = [
    `Đã ăn ${Array.from(t, ([e, t]) => `${t} ${e}`).join(`, `) || `chưa quân nào`}`,
    e.advantage ? `hơn ${e.advantage} điểm` : null,
  ]
    .filter(Boolean)
    .join(`, `);
  return (0, o.jsxs)(`span`, {
    className: `seat-card-captured`,
    role: `img`,
    "aria-label": n,
    "data-native": e.native || void 0,
    children: [
      e.pieces.map(({ src: t, dark: n }, r) =>
        (0, o.jsx)(
          `img`,
          {
            className: `seat-card-captured-piece`,
            src: t,
            alt: ``,
            "data-dark": n || void 0,
            "data-same": e.pieces[r - 1]?.src === t || void 0,
          },
          r,
        ),
      ),
      e.advantage
        ? (0, o.jsxs)(`span`, { className: `seat-card-advantage`, children: [`+`, e.advantage] })
        : null,
    ],
  });
}
export { s as t };
