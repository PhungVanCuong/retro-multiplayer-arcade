import { t as e } from "./jsx-runtime-NZYk81nU.js";
import { At as t, gn as n } from "./index-CZ_B3WAM.js";
import { t as r } from "./SeatAvatarButton-CyJy5GvZ.js";
import { t as i } from "./SeatBubble-DYz1MsId.js";
/* empty css                 */ import { t as a } from "./AwayText-DzUtvHOH.js";
var o = e();
function s({
  player: e,
  isYou: s,
  active: c,
  color: l,
  detail: u = null,
  clock: d = null,
  timer: f = null,
  bubble: p = null,
  awaySeconds: m = null,
  onOpen: h = null,
}) {
  let g = m !== null,
    _ = f ? Math.max(0, (f.left - 1) / f.total) : 0;
  return (0, o.jsxs)(`div`, {
    className: `seat-card-slot table-seat-slot`,
    children: [
      (0, o.jsxs)(`div`, {
        className: `table-seat`,
        style: { "--seat-color": l },
        "data-active": c || void 0,
        "data-you": s || void 0,
        "data-away": g || void 0,
        "data-has-clock": d && !g ? !0 : void 0,
        title: e.name,
        children: [
          (0, o.jsx)(r, {
            name: e.name,
            onOpen: h,
            children: (0, o.jsx)(n, {
              className: `table-seat-avatar`,
              seed: e.avatar,
              fallback: e.name.charAt(0).toUpperCase(),
            }),
          }),
          (0, o.jsxs)(`div`, {
            className: `table-seat-text`,
            children: [
              (0, o.jsx)(`strong`, { className: `table-seat-name`, children: e.name }),
              (g || u) &&
                (0, o.jsx)(`span`, {
                  className: `table-seat-sub`,
                  children: m
                    ? (0, o.jsx)(`span`, {
                        className: `table-seat-away`,
                        "data-waiting": m.waiting || void 0,
                        role: `status`,
                        children: (0, o.jsx)(a, { away: m }),
                      })
                    : u && (0, o.jsx)(`span`, { children: u }),
                }),
            ],
          }),
          d &&
            !g &&
            (0, o.jsx)(`span`, {
              className: `table-seat-clock`,
              "data-urgent": d.urgent || void 0,
              "aria-label": `${e.name} còn ${d.text}`,
              children: d.text,
            }),
          c &&
            f &&
            (0, o.jsx)(`span`, {
              className: `seat-card-timer`,
              "aria-hidden": `true`,
              children: (0, o.jsx)(
                `span`,
                {
                  className: `seat-card-timer-fill`,
                  "data-urgent": f.left <= 5 || void 0,
                  style: { transform: `scaleX(${_})` },
                },
                f.turn,
              ),
            }),
        ],
      }),
      p &&
        (0, o.jsx)(
          i,
          {
            label: `${e.name}: ${p.text}`,
            children: (0, o.jsx)(`span`, {
              className: `seat-card-bubble-text`,
              children: (0, o.jsx)(t, { text: p.text, big: !0 }),
            }),
          },
          p.id,
        ),
    ],
  });
}
export { s as t };
