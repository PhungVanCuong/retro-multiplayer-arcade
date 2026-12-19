import { r as e } from "./account-DFZbjj06.js";
import { Ii as t } from "./dist-BHXiPZMe.js";
import { t as n } from "./react-Cvdyeg_0.js";
import { a as r } from "./Icon-CZ0agIQm.js";
import { t as i } from "./jsx-runtime-NZYk81nU.js";
/* empty css                    */ import {
  P as a,
  St as o,
  gn as s,
  ut as c,
  yt as l,
} from "./index-CZ_B3WAM.js";
/* empty css                    */ import {
  _ as u,
  d,
  f,
  g as p,
  h as m,
  i as h,
  p as g,
  u as _,
  v,
  y,
} from "./dailyDays-iznaulXN.js";
import { n as b, t as x } from "./ScoundrelDailyPage-BybFfeUA.js";
/* empty css                   */ import { t as S } from "./skull-Cv-5UQBh.js";
import { t as C } from "./Scoundrel-B47CmdJh.js";
import { t as w } from "./dailyApi-CNFb5PGz.js";
var T = n(),
  E = i(),
  D = 5e3,
  O = { cleared: `Thoát`, dead: `Gục`, fled: `Bỏ dở` },
  k = { cleared: a, dead: S, fled: l };
function A({ src: e, scale: t = 2 }) {
  return (0, E.jsx)(r, { src: e, size: 12 * t, pixelated: !0 });
}
function j({ status: e }) {
  return (0, E.jsx)(`span`, {
    className: `daily-status`,
    "data-status": e,
    role: `img`,
    "aria-label": O[e],
    title: O[e],
    children: (0, E.jsx)(A, { src: k[e] }),
  });
}
function M() {
  return (0, E.jsxs)(`div`, {
    className: `daily-skeleton`,
    role: `status`,
    "aria-label": `Đang tải`,
    children: [
      (0, E.jsx)(`i`, { className: `daily-bone daily-bone--strip`, "aria-hidden": `true` }),
      (0, E.jsx)(`i`, { className: `daily-bone daily-bone--row`, "aria-hidden": `true` }),
    ],
  });
}
function N({ stars: e }) {
  return (0, E.jsx)(`span`, {
    className: `daily-stars`,
    role: `img`,
    "aria-label": `Độ khó ${e} trên 5`,
    children: [1, 2, 3, 4, 5].map((t) =>
      (0, E.jsx)(
        `span`,
        {
          className: `daily-star`,
          "data-on": t <= e || void 0,
          children: (0, E.jsx)(A, { src: c }),
        },
        t,
      ),
    ),
  });
}
function P(e) {
  let [t, n] = (0, T.useState)(() => Date.now());
  return (
    (0, T.useEffect)(() => {
      if (e === null) return;
      let t = setInterval(() => n(Date.now()), 1e3);
      return () => clearInterval(t);
    }, [e]),
    e === null ? null : Math.max(0, e - t)
  );
}
function F({ entries: t, own: n, viewerUsername: r, onOpenPlayer: i }) {
  let a = n && !t.some((e) => e.username === n.username) ? n : null,
    c = (t) =>
      (0, E.jsxs)(
        `tr`,
        {
          "data-me": t.username === r || void 0,
          "data-below": t === a || void 0,
          "data-status": t.status,
          children: [
            (0, E.jsx)(`td`, {
              className: `daily-rank`,
              "data-place": t !== a && t.rank <= 3 ? t.rank : void 0,
              children: t.rank,
            }),
            (0, E.jsx)(`td`, {
              children: (0, E.jsxs)(`button`, {
                type: `button`,
                className: `ranked-board-player`,
                onClick: () => i(t.username),
                children: [
                  (0, E.jsx)(s, {
                    className: `ranked-board-avatar`,
                    seed: t.avatar ?? t.username,
                    fallback: e(t).replace(`@`, ``).charAt(0).toUpperCase(),
                  }),
                  (0, E.jsx)(`span`, { className: `ranked-board-name`, children: e(t) }),
                ],
              }),
            }),
            (0, E.jsx)(`td`, { children: (0, E.jsx)(j, { status: t.status }) }),
            (0, E.jsx)(`td`, { className: `daily-number`, children: t.score }),
            (0, E.jsx)(`td`, { className: `daily-number`, children: y(t.durationMs) }),
            (0, E.jsx)(`td`, {
              className: `daily-number daily-finish`,
              children: h(t.finishedAt, !1),
            }),
          ],
        },
        t.username,
      );
  return (0, E.jsx)(`div`, {
    className: `daily-table-scroll`,
    children: (0, E.jsxs)(`table`, {
      className: `daily-table`,
      children: [
        (0, E.jsx)(`thead`, {
          children: (0, E.jsxs)(`tr`, {
            children: [
              (0, E.jsx)(`th`, { scope: `col`, children: `Hạng` }),
              (0, E.jsx)(`th`, { scope: `col`, children: `Người chơi` }),
              (0, E.jsx)(`th`, { scope: `col`, "aria-label": `Kết quả` }),
              (0, E.jsx)(`th`, { scope: `col`, children: `Điểm` }),
              (0, E.jsx)(`th`, {
                scope: `col`,
                "aria-label": `Thời gian`,
                title: `Thời gian`,
                children: (0, E.jsx)(A, { src: o, scale: 1 }),
              }),
              (0, E.jsx)(`th`, { scope: `col`, children: `Hoàn thành` }),
            ],
          }),
        }),
        (0, E.jsxs)(`tbody`, { children: [t.map(c), a && c(a)] }),
      ],
    }),
  });
}
function I({ best: e }) {
  let [t, n] = (0, T.useState)(!1);
  return e.stats
    ? (0, E.jsxs)(E.Fragment, {
        children: [
          (0, E.jsx)(`button`, {
            type: `button`,
            className: `btn btn--light`,
            "data-quiet": !0,
            onClick: () => n(!0),
            children: `Thống kê`,
          }),
          (0, E.jsx)(C, {
            open: t,
            onClose: () => n(!1),
            stats: e.stats,
            seed: null,
            score: e.score,
            cleared: e.status === `cleared`,
          }),
        ],
      })
    : null;
}
function L({
  board: e,
  isToday: t,
  signedIn: n,
  onPlay: r,
  onRetry: i,
  onSignIn: a,
  onOpenProfile: o,
  onPickRetryDay: s,
}) {
  let c = n ? e.mine : null,
    l = c?.best ?? null,
    d = c?.attempts ?? 0,
    f = 3 - d,
    m = l
      ? (0, E.jsx)(v, { rank: l.rank, players: e.players, score: l.score })
      : t
        ? (0, E.jsx)(u, { runs: 3 })
        : null,
    h;
  if (!n) {
    if (!a)
      return (0, E.jsx)(`p`, {
        className: `player-message`,
        children: `Thử thách ngày cần tài khoản. Bản này chưa mở đăng nhập.`,
      });
    h = (0, E.jsx)(`button`, {
      type: `button`,
      className: `btn btn--light`,
      "data-cue": !0,
      onClick: () => void a(),
      children: `Đăng nhập để chơi`,
    });
  } else if (e.canPlay === !1)
    return (0, E.jsxs)(E.Fragment, {
      children: [
        (0, E.jsx)(`p`, {
          className: `player-message daily-day-note`,
          children: `Xác thực email hoặc liên kết Google/Apple để chơi Daily.`,
        }),
        (0, E.jsx)(`span`, {
          className: `daily-day-go`,
          children: (0, E.jsx)(`button`, {
            type: `button`,
            className: `btn btn--light`,
            onClick: o,
            children: `Mở Hồ sơ`,
          }),
        }),
      ],
    });
  else
    h =
      t && c?.exploring
        ? (0, E.jsx)(`p`, { className: `player-message`, children: `Đang tính lượt của bạn...` })
        : t && f > 0
          ? (0, E.jsx)(`button`, {
              type: `button`,
              className: `btn btn--light`,
              "data-cue": !0,
              disabled: e.stars === null,
              onClick: r,
              children: e.stars === null ? `Đang tạo hầm...` : d === 0 ? `Chơi` : `Lượt ${d + 1}`,
            })
          : t
            ? (0, E.jsx)(`button`, {
                type: `button`,
                className: `btn btn--light`,
                "data-quiet": !0,
                disabled: e.days.length === 0,
                onClick: s,
                children: `Thử lại`,
              })
            : (0, E.jsx)(`button`, {
                type: `button`,
                className: `btn btn--light`,
                "data-cue": !0,
                disabled: e.stars === null,
                onClick: () => i(e.day),
                children: `Thử lại`,
              });
  return (0, E.jsxs)(E.Fragment, {
    children: [
      t && (0, E.jsx)(p, { used: d, runs: 3 }),
      m,
      (0, E.jsxs)(`span`, {
        className: `daily-day-go`,
        children: [l && (0, E.jsx)(I, { best: l }), h],
      }),
    ],
  });
}
function R({
  signedIn: e,
  viewerUsername: n,
  onPlay: r,
  onRetry: i,
  initialDay: a = null,
  onSignIn: o,
  onOpenPlayer: s,
  onOpenProfile: c,
  onBack: l,
  dailyGames: u,
  onOpenGame: p,
}) {
  let [h, v] = (0, T.useState)(null),
    [y, S] = (0, T.useState)(a),
    [C, O] = (0, T.useState)(null),
    [k, A] = (0, T.useState)(0),
    j = (0, T.useRef)(null);
  (0, T.useEffect)(() => {
    let e = new AbortController();
    return (
      w(y, e.signal)
        .then((e) => {
          (v(e.today), O({ board: e }));
        })
        .catch(() => {
          e.signal.aborted || O({ error: !0 });
        }),
      () => e.abort()
    );
  }, [e, y, k]);
  let I = C && `board` in C ? C.board : null,
    R = I !== null && I.day === I.today;
  (0, T.useEffect)(() => {
    if (!I || !R || I.stars !== null) return;
    let e = setTimeout(() => A((e) => e + 1), D);
    return () => clearTimeout(e);
  }, [I, R]);
  let z = P(h ? t(h) : null);
  return (
    (0, T.useEffect)(() => {
      if (!h) return;
      let e = setTimeout(() => A((e) => e + 1), t(h) - Date.now() + 1e3);
      return () => clearTimeout(e);
    }, [h]),
    (0, E.jsxs)(`section`, {
      className: `profile-page daily-page`,
      children: [
        (0, E.jsx)(g, {
          gameId: `scoundrel`,
          onBack: l,
          date:
            I &&
            (0, E.jsx)(b, {
              day: I.day,
              today: I.today,
              days: I.days,
              onPick: (e) => {
                S(e === I.today ? null : e);
              },
              ref: j,
            }),
          extra: I?.stars != null && (0, E.jsx)(N, { stars: I.stars }),
        }),
        !C && (0, E.jsx)(M, {}),
        C &&
          `error` in C &&
          (0, E.jsx)(`p`, {
            className: `player-message`,
            children: `Không tải được bảng Daily. Hãy thử lại.`,
          }),
        I &&
          (0, E.jsxs)(E.Fragment, {
            children: [
              (0, E.jsx)(d, {
                label: `Hầm của ngày`,
                left: R ? z : null,
                clockLabel: `Hầm mới sau`,
                facts: (0, E.jsxs)(E.Fragment, {
                  children: [
                    I.players > 0 && (0, E.jsx)(m, { players: I.players }),
                    I.players > 0 &&
                      (0, E.jsx)(f, {
                        icon: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAPklEQVR4nGNgIBEwwhj/////j1chIyNcLUEN/5HkWPBJYjOZiYFEwERVDYzoHmUgoAFbQAywH7ABRkIxjA4Ah48YCUug4ocAAAAASUVORK5CYII=`,
                        value: I.cleared,
                        label: `Thoát được`,
                        tone: `good`,
                      }),
                  ],
                }),
                children: (0, E.jsx)(L, {
                  board: I,
                  isToday: R,
                  signedIn: e,
                  onPlay: r,
                  onRetry: i,
                  onSignIn: o,
                  onOpenProfile: c,
                  onPickRetryDay: () => j.current?.openForRetry(),
                }),
              }),
              (0, E.jsx)(x, { gameId: `scoundrel`, games: u, signedIn: e, onOpenGame: p }),
              (0, E.jsx)(_, {
                empty: I.entries.length === 0 && !I.mine?.best,
                children: (0, E.jsx)(F, {
                  entries: I.entries,
                  own: I.mine?.best ?? null,
                  viewerUsername: n,
                  onOpenPlayer: s,
                }),
              }),
            ],
          }),
      ],
    })
  );
}
export { R as ScoundrelDailyPage };
