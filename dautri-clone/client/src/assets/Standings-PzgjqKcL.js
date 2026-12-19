import { r as e } from "./account-DFZbjj06.js";
import "./dist-BHXiPZMe.js";
import { a as t } from "./Icon-CZ0agIQm.js";
import { t as n } from "./jsx-runtime-NZYk81nU.js";
import { H as r, gn as i } from "./index-CZ_B3WAM.js";
var a = n();
function o(e) {
  let [t, n] = e.split(`-`).map(Number);
  return `Tháng ${n}, ${t}`;
}
function s({ month: e, months: n, onPick: i }) {
  let s = n.indexOf(e),
    c = (e, n, o) =>
      (0, a.jsx)(`button`, {
        type: `button`,
        className: `ranked-month-step`,
        "data-direction": e,
        "aria-label": n,
        disabled: o === void 0,
        onClick: () => o !== void 0 && i(o),
        children: (0, a.jsx)(t, { src: r, size: 10, pixelated: !0 }),
      });
  return (0, a.jsxs)(`div`, {
    className: `ranked-month-picker`,
    role: `group`,
    "aria-label": `Chọn tháng`,
    children: [
      c(`back`, `Tháng trước`, n[s + 1]),
      (0, a.jsx)(`strong`, { "aria-live": `polite`, children: o(e) }),
      c(`forward`, `Tháng sau`, n[s - 1]),
    ],
  });
}
var c = 3,
  l = `Còn trống`;
function u({ entry: t, loading: n }) {
  if (!t)
    return (0, a.jsxs)(a.Fragment, {
      children: [
        (0, a.jsx)(`div`, { className: `ranked-board-avatar` }),
        (0, a.jsx)(`span`, { className: `ranked-board-name`, children: n ? `-` : l }),
      ],
    });
  let r = e(t);
  return (0, a.jsxs)(a.Fragment, {
    children: [
      (0, a.jsx)(i, {
        className: `ranked-board-avatar`,
        seed: t.avatar ?? t.username,
        fallback: r.replace(`@`, ``).charAt(0).toUpperCase(),
      }),
      (0, a.jsx)(`span`, { className: `ranked-board-name`, children: r }),
    ],
  });
}
function d({ entries: e, value: t, viewerUsername: n, onOpenPlayer: r, loading: i }) {
  let o = Array.from({ length: Math.max(10, e.length) }, (t, n) => e[n] ?? null),
    s = (e) => (e && e.username === n) || void 0;
  return (0, a.jsxs)(a.Fragment, {
    children: [
      (0, a.jsx)(`ol`, {
        className: `ranked-podium`,
        "data-loading": i || void 0,
        "aria-hidden": i || void 0,
        children: o.slice(0, c).map((e, n) => {
          let o = (0, a.jsxs)(a.Fragment, {
            children: [
              (0, a.jsx)(u, { entry: e, loading: i }),
              (0, a.jsx)(`span`, {
                className: `ranked-board-rating`,
                children: e || i ? t(e) : `\xA0`,
              }),
            ],
          });
          return (0, a.jsxs)(
            `li`,
            {
              className: `ranked-podium-place`,
              "data-place": n + 1,
              "data-empty": !e || void 0,
              "data-me": s(e),
              children: [
                (0, a.jsx)(`span`, { className: `ranked-podium-rank`, children: n + 1 }),
                e
                  ? (0, a.jsx)(`button`, {
                      type: `button`,
                      className: `ranked-podium-player`,
                      onClick: () => r(e.username),
                      children: o,
                    })
                  : (0, a.jsx)(`div`, { className: `ranked-podium-player`, children: o }),
              ],
            },
            n,
          );
        }),
      }),
      (0, a.jsx)(`ol`, {
        className: `ranked-board`,
        start: 4,
        "data-loading": i || void 0,
        "aria-hidden": i || void 0,
        children: o
          .slice(c)
          .map((e, n) =>
            (0, a.jsxs)(
              `li`,
              {
                className: `ranked-board-row`,
                "data-empty": !e || void 0,
                "data-me": s(e),
                children: [
                  (0, a.jsx)(`span`, { className: `ranked-board-rank`, children: n + c + 1 }),
                  e
                    ? (0, a.jsx)(`button`, {
                        type: `button`,
                        className: `ranked-board-player`,
                        onClick: () => r(e.username),
                        children: (0, a.jsx)(u, { entry: e }),
                      })
                    : (0, a.jsx)(`div`, {
                        className: `ranked-board-player`,
                        children: (0, a.jsx)(u, { entry: null, loading: i }),
                      }),
                  (0, a.jsx)(`span`, {
                    className: `ranked-board-rating`,
                    children: e || i ? t(e) : null,
                  }),
                ],
              },
              n,
            ),
          ),
      }),
    ],
  });
}
export { s as n, d as t };
