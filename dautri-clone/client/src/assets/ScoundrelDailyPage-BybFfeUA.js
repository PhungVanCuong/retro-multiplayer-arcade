import { Dt as e } from "./dist-BHXiPZMe.js";
import { a as t } from "./gameCatalog-Bd1Q9Qsu.js";
import { t as n } from "./react-Cvdyeg_0.js";
import { a as r } from "./Icon-CZ0agIQm.js";
import { t as i } from "./jsx-runtime-NZYk81nU.js";
import { H as a } from "./index-CZ_B3WAM.js";
import { a as o, b as s, c, g as l, o as u, r as d, s as f, t as p } from "./dailyDays-iznaulXN.js";
var m = n(),
  h = i();
function g({ day: e, today: t, days: n, onPick: i, ref: a }) {
  let s = (0, m.useRef)(null),
    l = (0, m.useRef)(null),
    [g, _] = (0, m.useState)(!1),
    [v, y] = (0, m.useState)(!1),
    [b, x] = (0, m.useState)(() => u(e)),
    S = new Set(v ? n : [t, ...n]);
  (0, m.useImperativeHandle)(
    a,
    () => ({
      openForRetry() {
        (x(u(e)), y(!0), _(!0));
      },
    }),
    [e],
  );
  let C = u(n.at(-1) ?? t),
    w = u(t),
    [, T, E] = f(e);
  (0, m.useEffect)(() => {
    if (!g) return;
    let e = (e) => {
        s.current?.contains(e.target) || _(!1);
      },
      t = (e) => {
        e.key === `Escape` && (_(!1), l.current?.focus());
      };
    return (
      document.addEventListener(`pointerdown`, e),
      document.addEventListener(`keydown`, t),
      () => {
        (document.removeEventListener(`pointerdown`, e),
          document.removeEventListener(`keydown`, t));
      }
    );
  }, [g]);
  function D() {
    (g || x(u(e)), y(!1), _(!g));
  }
  function O(t) {
    (_(!1), l.current?.focus(), t !== e && i(t));
  }
  let [k, A] = b.split(`-`).map(Number);
  return (0, h.jsxs)(`div`, {
    ref: s,
    className: `daily-calendar`,
    children: [
      (0, h.jsxs)(`button`, {
        ref: l,
        type: `button`,
        className: `daily-calendar-button`,
        "data-past": e !== t || void 0,
        "aria-haspopup": `dialog`,
        "aria-expanded": g,
        "aria-label": `Chọn ngày, đang xem ${d(e, t)}`,
        title: `Chọn ngày`,
        onClick: D,
        children: [
          (0, h.jsxs)(`span`, { className: `daily-calendar-month`, children: [`Th`, T] }),
          (0, h.jsx)(`span`, { className: `daily-calendar-date`, children: E }),
        ],
      }),
      g &&
        (0, h.jsxs)(`div`, {
          className: `daily-calendar-popup`,
          role: `dialog`,
          "aria-label": `Chọn ngày`,
          children: [
            (0, h.jsxs)(`div`, {
              className: `daily-calendar-head`,
              children: [
                (0, h.jsx)(`button`, {
                  type: `button`,
                  className: `daily-calendar-step`,
                  "data-direction": `back`,
                  "aria-label": `Tháng trước`,
                  disabled: b <= C,
                  onClick: () => x(c(b, -1)),
                  children: (0, h.jsx)(r, {
                    src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAGCAYAAAD68A/GAAAAK0lEQVR42mN8+fzRfwYiABMDkYARxsBlsrikHCNJJmKAl88f/cdmOtEmAgCs/g8czjogRgAAAABJRU5ErkJggg==`,
                    size: 10,
                    pixelated: !0,
                  }),
                }),
                (0, h.jsxs)(`span`, {
                  className: `daily-calendar-title`,
                  children: [`Tháng `, A, `, `, k],
                }),
                (0, h.jsx)(`button`, {
                  type: `button`,
                  className: `daily-calendar-step`,
                  "data-direction": `forward`,
                  "aria-label": `Tháng sau`,
                  disabled: b >= w,
                  onClick: () => x(c(b, 1)),
                  children: (0, h.jsx)(r, {
                    src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAGCAYAAAD68A/GAAAAK0lEQVR42mN8+fzRfwYiABMDkYARxsBlsrikHCNJJmKAl88f/cdmOtEmAgCs/g8czjogRgAAAABJRU5ErkJggg==`,
                    size: 10,
                    pixelated: !0,
                  }),
                }),
              ],
            }),
            (0, h.jsxs)(`div`, {
              className: `daily-calendar-grid`,
              children: [
                p.map((e) =>
                  (0, h.jsx)(
                    `span`,
                    { className: `daily-calendar-weekday`, "aria-hidden": !0, children: e },
                    e,
                  ),
                ),
                o(b).map((n, r) =>
                  n === null
                    ? (0, h.jsx)(`span`, {}, `lead-${r}`)
                    : (0, h.jsx)(
                        `button`,
                        {
                          type: `button`,
                          className: `daily-calendar-day`,
                          "data-picked": n === e || void 0,
                          "data-today": n === t || void 0,
                          "aria-label": d(n, t),
                          "aria-pressed": n === e,
                          disabled: !S.has(n),
                          onClick: () => O(n),
                          children: Number(n.slice(8)),
                        },
                        n,
                      ),
                ),
              ],
            }),
          ],
        }),
    ],
  });
}
function _({ card: e, signedIn: t }) {
  return e.ready
    ? t && e.used > 0
      ? (0, h.jsxs)(`span`, {
          className: `daily-other-state`,
          children: [(0, h.jsx)(l, { used: e.used, runs: e.runs }), e.used, `/`, e.runs, ` lượt`],
        })
      : t && e.canPlay !== !1
        ? (0, h.jsx)(`span`, {
            className: `daily-other-state`,
            "data-fresh": !0,
            children: `Chưa chơi hôm nay`,
          })
        : (0, h.jsx)(`span`, {
            className: `daily-other-state`,
            children: e.players > 0 ? `${s(e.players)} người đã chơi` : `Chưa ai chơi`,
          })
    : (0, h.jsx)(`span`, { className: `daily-other-state`, children: `Đang chuẩn bị` });
}
function v({ gameId: n, games: i, signedIn: o, onOpenGame: s }) {
  let c = i.filter((e) => e !== n && t[e]),
    l = c.join(`,`),
    [u, d] = (0, m.useState)({});
  return (
    (0, m.useEffect)(() => {
      if (!l) return;
      let e = new AbortController();
      for (let n of l.split(`,`))
        t[n]
          .today(e.signal)
          .then(
            (e) => e,
            () => `error`,
          )
          .then((t) => {
            e.signal.aborted || d((e) => ({ ...e, [n]: t }));
          });
      return () => e.abort();
    }, [l, o]),
    c.length === 0
      ? null
      : (0, h.jsxs)(`section`, {
          className: `daily-others`,
          "aria-label": `Daily khác`,
          children: [
            (0, h.jsx)(`h2`, { className: `daily-others-title`, children: `Daily khác` }),
            c.map((n) => {
              let { Banner: i } = t[n],
                c = u[n];
              return (0, h.jsxs)(
                `button`,
                {
                  type: `button`,
                  className: `daily-other`,
                  onClick: () => s(n),
                  children: [
                    (0, h.jsx)(`span`, {
                      className: `daily-other-thumb`,
                      children: (0, h.jsx)(i, { size: `thumb` }),
                    }),
                    (0, h.jsxs)(`span`, {
                      className: `daily-other-text`,
                      children: [
                        (0, h.jsx)(`span`, { className: `daily-other-name`, children: e[n].title }),
                        c === void 0
                          ? (0, h.jsx)(`i`, { className: `daily-other-bone` })
                          : c === `error`
                            ? null
                            : (0, h.jsx)(_, { card: c, signedIn: o }),
                      ],
                    }),
                    (0, h.jsx)(r, { src: a, size: 12, pixelated: !0, className: `daily-other-go` }),
                  ],
                },
                n,
              );
            }),
          ],
        })
  );
}
export { g as n, v as t };
