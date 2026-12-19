import { Dt as e, Fi as t, Ii as n } from "./dist-BHXiPZMe.js";
import { a as r } from "./gameCatalog-Bd1Q9Qsu.js";
import { t as i } from "./react-Cvdyeg_0.js";
import { a } from "./Icon-CZ0agIQm.js";
import { t as o } from "./jsx-runtime-NZYk81nU.js";
import { n as s, t as c } from "./colyseusClient-W0DDQj7-.js";
/* empty css                    */ import { St as l, rn as u, ut as d } from "./index-CZ_B3WAM.js";
import { h as f, l as p, n as m } from "./dailyDays-iznaulXN.js";
var h = i();
async function g(e) {
  let t = c.auth.token,
    n = await fetch(`${s}/api/daily/streak`, {
      signal: e,
      headers: t ? { Authorization: `Bearer ${t}` } : {},
    });
  if (!n.ok) throw Error(`Daily streak request failed (${n.status})`);
  return n.json();
}
var _ = o(),
  v = 5e3,
  y = (e) => e.toLocaleString(`vi-VN`);
function b(e) {
  let t = Math.round(e / 1e3),
    n = (e) => String(e).padStart(2, `0`);
  return `${n(Math.floor(t / 3600))}:${n(Math.floor(t / 60) % 60)}:${n(t % 60)}`;
}
function x(e) {
  let [t, n] = (0, h.useState)(() => Date.now());
  return (
    (0, h.useEffect)(() => {
      if (e === null) return;
      let t = setInterval(() => n(Date.now()), 1e3);
      return () => clearInterval(t);
    }, [e]),
    e === null ? null : Math.max(0, e - t)
  );
}
function S({ used: e, runs: t }) {
  return (0, _.jsx)(`span`, {
    className: `daily-today-runs`,
    role: `img`,
    "aria-label": `Đã chơi ${e}/${t} lượt`,
    children: Array.from({ length: t }, (t, n) =>
      (0, _.jsx)(`i`, { "data-used": n < e || void 0 }, n),
    ),
  });
}
function C({ today: e, streak: r }) {
  let i = x(e ? n(e) : null),
    o = e
      ? Array.from({ length: 5 }, (n, r) => {
          let i = 4 - r;
          return i === 0 ? e : t(e, i);
        })
      : [];
  return (0, _.jsxs)(`div`, {
    className: `daily-today-strip`,
    children: [
      (0, _.jsxs)(`span`, {
        className: `daily-today-reset`,
        title: `Ngày mới sau`,
        children: [
          (0, _.jsx)(a, { src: l, size: 24, pixelated: !0 }),
          (0, _.jsx)(`span`, {
            className: `daily-today-clock`,
            children: i === null ? `--:--:--` : b(i),
          }),
        ],
      }),
      r &&
        (0, _.jsxs)(_.Fragment, {
          children: [
            (0, _.jsx)(`span`, {
              className: `daily-today-week`,
              role: `img`,
              "aria-label": `Đã chơi ${r.played.length} trong 5 ngày gần nhất`,
              children: o.map((t) =>
                (0, _.jsxs)(
                  `span`,
                  {
                    className: `daily-today-day`,
                    "data-lit": r.played.includes(t) || void 0,
                    "data-today": t === e || void 0,
                    children: [(0, _.jsx)(`i`, {}), p(t)],
                  },
                  t,
                ),
              ),
            }),
            (0, _.jsxs)(`span`, {
              className: `daily-today-streak`,
              children: [
                (0, _.jsx)(`b`, { children: r.streak }),
                (0, _.jsx)(`span`, { children: `ngày liền` }),
              ],
            }),
          ],
        }),
    ],
  });
}
function w({ stars: e }) {
  return (0, _.jsx)(`span`, {
    className: `daily-today-stars`,
    role: `img`,
    "aria-label": `Độ khó ${e} trên 5`,
    children: [1, 2, 3, 4, 5].map((t) =>
      (0, _.jsx)(
        `span`,
        {
          "data-on": t <= e || void 0,
          children: (0, _.jsx)(a, { src: d, size: 12, pixelated: !0 }),
        },
        t,
      ),
    ),
  });
}
function T({ gameId: t, loaded: n, signedIn: i, onOpenGame: a, onPlay: o }) {
  let s = r[t],
    c = e[t].title,
    l = n && n !== `error` ? n : null,
    u = l !== null && l.used < l.runs,
    d = i && l !== null && l.ready && l.canPlay !== !1 && !l.playing && u,
    p = d && l.used === 0,
    m = i && l !== null && l.used > 0,
    h = i && l !== null && !u && !l.playing,
    { Banner: g } = s;
  return (0, _.jsxs)(`article`, {
    className: `daily-today-card`,
    "data-game": t,
    "data-done": h || void 0,
    "aria-label": c,
    children: [
      (0, _.jsxs)(`button`, {
        type: `button`,
        className: `daily-today-scene`,
        onClick: () => a(t),
        children: [
          (0, _.jsx)(g, {}),
          (0, _.jsxs)(`span`, {
            className: `daily-today-text`,
            children: [
              (0, _.jsxs)(`span`, {
                className: `daily-today-name`,
                children: [
                  c,
                  p &&
                    s.freshTag !== !1 &&
                    (0, _.jsx)(`span`, { className: `daily-today-new`, children: `Mới` }),
                ],
              }),
              l?.stars ? (0, _.jsx)(w, { stars: l.stars }) : null,
              l &&
                !l.ready &&
                (0, _.jsx)(`span`, { className: `daily-today-line`, children: `Đang chuẩn bị` }),
            ],
          }),
        ],
      }),
      (0, _.jsxs)(`div`, {
        className: `daily-today-foot`,
        children: [
          n === void 0
            ? (0, _.jsx)(`i`, { className: `daily-today-bone` })
            : l === null
              ? (0, _.jsx)(`span`, { className: `daily-today-stat`, children: `Không tải được.` })
              : (0, _.jsxs)(_.Fragment, {
                  children: [
                    m && !h && (0, _.jsx)(S, { used: l.used, runs: l.runs }),
                    l.best
                      ? (0, _.jsxs)(`span`, {
                          className: `daily-today-stats`,
                          children: [
                            (0, _.jsxs)(`span`, {
                              className: `daily-today-stat`,
                              "aria-label": `Hạng ${l.best.rank} trên ${y(l.players)} người`,
                              children: [
                                (0, _.jsxs)(`b`, { "data-gold": !0, children: [`#`, l.best.rank] }),
                                `/`,
                                y(l.players),
                              ],
                            }),
                            (0, _.jsx)(`span`, {
                              className: `daily-today-stat`,
                              children: (0, _.jsx)(`b`, { children: y(l.best.score) }),
                            }),
                            (0, _.jsx)(`span`, {
                              className: `daily-today-stat daily-today-unit`,
                              children: `điểm`,
                            }),
                          ],
                        })
                      : l.players > 0
                        ? (0, _.jsx)(f, { players: l.players })
                        : (0, _.jsx)(`span`, {
                            className: `daily-today-stat`,
                            children: `Chưa ai chơi`,
                          }),
                  ],
                }),
          d
            ? (0, _.jsx)(`button`, {
                type: `button`,
                className: `btn btn--light daily-today-go`,
                "data-fresh": p || void 0,
                onClick: () => o(t),
                children: l.used === 0 ? `Chơi` : `Lượt ${l.used + 1}`,
              })
            : (0, _.jsx)(`button`, {
                type: `button`,
                className: `btn daily-today-go daily-today-go--quiet`,
                onClick: () => a(t),
                children: h ? `Xem BXH` : `Xem`,
              }),
        ],
      }),
    ],
  });
}
function E({ games: e, signedIn: t, onOpenGame: i, onPlay: o }) {
  let [s, c] = (0, h.useState)({}),
    [l, d] = (0, h.useState)(null),
    [f, p] = (0, h.useState)(0),
    y = e.join(`,`);
  (0, h.useEffect)(() => {
    let e = new AbortController();
    for (let t of y.split(`,`))
      r[t]
        ?.today(e.signal)
        .then(
          (e) => e,
          () => `error`,
        )
        .then((n) => {
          e.signal.aborted || c((e) => ({ ...e, [t]: n }));
        });
    return (
      t &&
        g(e.signal)
          .then(d)
          .catch(() => void 0),
      () => e.abort()
    );
  }, [y, t, f]);
  let b = Object.values(s).filter((e) => e !== void 0 && e !== `error`),
    x = b[0]?.today ?? null,
    S = b.some((e) => !e.ready);
  return (
    (0, h.useEffect)(() => {
      if (!x) return;
      let e = setTimeout(() => p((e) => e + 1), S ? v : n(x) - Date.now() + 1e3);
      return () => clearTimeout(e);
    }, [x, S]),
    (0, _.jsxs)(`section`, {
      className: `profile-page daily-today-page`,
      children: [
        (0, _.jsxs)(`header`, {
          className: `daily-today-hero`,
          children: [
            (0, _.jsx)(`h1`, { className: `daily-today-wordmark`, children: `Daily` }),
            (0, _.jsx)(`span`, { className: `daily-today-date`, children: x ? m(x) : ` ` }),
          ],
        }),
        (0, _.jsx)(C, { today: x, streak: t ? l : null }),
        (0, _.jsxs)(`div`, {
          className: `daily-today-games`,
          children: [
            e.map((e) =>
              (0, _.jsx)(T, { gameId: e, loaded: s[e], signedIn: t, onOpenGame: i, onPlay: o }, e),
            ),
            (0, _.jsxs)(`p`, {
              className: `daily-today-soon`,
              children: [
                (0, _.jsx)(a, { src: u, size: 24, pixelated: !0 }),
                `Sắp có thêm game Daily`,
              ],
            }),
          ],
        }),
      ],
    })
  );
}
export { E as DailyTodayPage };
