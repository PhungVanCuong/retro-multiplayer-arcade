import { r as e } from "./account-DFZbjj06.js";
import { Ii as t } from "./dist-BHXiPZMe.js";
import { t as n } from "./daily-BwDw_pAe.js";
import { t as r } from "./react-Cvdyeg_0.js";
import { t as i } from "./jsx-runtime-NZYk81nU.js";
import { n as a } from "./Modal-D1yP-8ds.js";
/* empty css                    */ import { gn as o } from "./index-CZ_B3WAM.js";
/* empty css                    */ import { n as s } from "./BatTran-xtDzsGEf.js";
import {
  _ as c,
  d as l,
  g as u,
  h as d,
  i as f,
  m as p,
  p as m,
  u as h,
  v as g,
} from "./dailyDays-iznaulXN.js";
import { n as _, t as v } from "./ScoundrelDailyPage-BybFfeUA.js";
import { t as y } from "./dailyApi-DhuGptOj.js";
/* empty css                   */ var b = r(),
  x = i();
function S(e) {
  let [t, n] = (0, b.useState)(() => Date.now());
  return (
    (0, b.useEffect)(() => {
      if (e === null) return;
      let t = setInterval(() => n(Date.now()), 1e3);
      return () => clearInterval(t);
    }, [e]),
    e === null ? null : Math.max(0, e - t)
  );
}
function C() {
  return (0, x.jsxs)(`div`, {
    className: `daily-skeleton`,
    role: `status`,
    "aria-label": `Đang tải`,
    children: [
      (0, x.jsx)(`i`, { className: `daily-bone daily-bone--strip`, "aria-hidden": `true` }),
      (0, x.jsx)(`i`, { className: `daily-bone daily-bone--row`, "aria-hidden": `true` }),
    ],
  });
}
function w({ entries: t, own: n, viewerUsername: r, onOpenPlayer: i }) {
  let a = n && !t.some((e) => e.username === n.username) ? n : null,
    s = (t) =>
      (0, x.jsxs)(
        `tr`,
        {
          "data-me": t.username === r || void 0,
          "data-below": t === a || void 0,
          children: [
            (0, x.jsx)(`td`, {
              className: `daily-rank`,
              "data-place": t !== a && t.rank <= 3 ? t.rank : void 0,
              children: t.rank,
            }),
            (0, x.jsx)(`td`, {
              children: (0, x.jsxs)(`button`, {
                type: `button`,
                className: `ranked-board-player`,
                onClick: () => i(t.username),
                children: [
                  (0, x.jsx)(o, {
                    className: `ranked-board-avatar`,
                    seed: t.avatar ?? t.username,
                    fallback: e(t).replace(`@`, ``).charAt(0).toUpperCase(),
                  }),
                  (0, x.jsx)(`span`, { className: `ranked-board-name`, children: e(t) }),
                ],
              }),
            }),
            (0, x.jsx)(`td`, { className: `daily-number`, children: t.score }),
            (0, x.jsx)(`td`, {
              className: `daily-number daily-finish`,
              children: f(t.finishedAt, !1),
            }),
          ],
        },
        t.username,
      );
  return (0, x.jsx)(`div`, {
    className: `daily-table-scroll`,
    children: (0, x.jsxs)(`table`, {
      className: `daily-table`,
      children: [
        (0, x.jsx)(`thead`, {
          children: (0, x.jsxs)(`tr`, {
            children: [
              (0, x.jsx)(`th`, { scope: `col`, children: `Hạng` }),
              (0, x.jsx)(`th`, { scope: `col`, children: `Người chơi` }),
              (0, x.jsx)(`th`, { scope: `col`, children: `Điểm` }),
              (0, x.jsx)(`th`, { scope: `col`, children: `Hoàn thành` }),
            ],
          }),
        }),
        (0, x.jsxs)(`tbody`, { children: [t.map(s), a && s(a)] }),
      ],
    }),
  });
}
function T(e) {
  if (e.score === null || !e.stats) return null;
  let { placements: t, bestStreak: n, bursts: r, golds: i, ...a } = e.stats;
  return {
    score: e.score,
    lines: e.lines,
    bestStreak: n,
    bursts: r,
    golds: i,
    detail: { ...a, placements: t, sent: 0 },
  };
}
var E = { timed: !0, gold: n.gold, attacks: !1 };
function D({ runs: e, best: t }) {
  let [n, r] = (0, b.useState)(!1),
    i = e.filter((e) => T(e) !== null),
    [o, c] = (0, b.useState)(null);
  if (!i.length) return null;
  let l = i.find((e) => e.attempt === (o ?? t?.attempt)) ?? i[0],
    u = T(l);
  return (0, x.jsxs)(x.Fragment, {
    children: [
      (0, x.jsx)(`button`, {
        type: `button`,
        className: `btn btn--light`,
        "data-quiet": !0,
        onClick: () => r(!0),
        children: `Thống kê`,
      }),
      (0, x.jsx)(a, {
        open: n,
        onClose: () => r(!1),
        label: `Thống kê các lượt`,
        title: `Thống kê`,
        closeButton: !0,
        size: `md`,
        children: (0, x.jsxs)(`div`, {
          className: `bt-detail bt-daily-stats`,
          children: [
            i.length > 1 &&
              (0, x.jsx)(`div`, {
                className: `daily-tabs`,
                role: `group`,
                "aria-label": `Chọn lượt`,
                children: i.map((e) =>
                  (0, x.jsxs)(
                    `button`,
                    {
                      type: `button`,
                      className: `daily-tab`,
                      "aria-pressed": e === l,
                      onClick: () => c(e.attempt),
                      children: [`Lượt `, e.attempt],
                    },
                    e.attempt,
                  ),
                ),
              }),
            (0, x.jsxs)(`div`, {
              className: `bt-detail-head`,
              children: [
                (0, x.jsxs)(`span`, {
                  className: `bt-detail-who`,
                  children: [
                    (0, x.jsxs)(`span`, {
                      className: `bt-detail-name`,
                      children: [`Lượt `, l.attempt],
                    }),
                    (0, x.jsx)(`small`, {
                      children:
                        t?.attempt === l.attempt
                          ? `Lượt tốt nhất, tính vào bảng`
                          : `Không tính vào bảng`,
                    }),
                  ],
                }),
                (0, x.jsxs)(`span`, {
                  className: `bt-detail-score`,
                  children: [
                    (0, x.jsx)(`b`, { children: u.score.toLocaleString(`vi-VN`) }),
                    (0, x.jsx)(`small`, { children: `điểm` }),
                  ],
                }),
              ],
            }),
            (0, x.jsx)(s, { run: u, rules: E }),
          ],
        }),
      }),
    ],
  });
}
function O({ board: e, isToday: t, signedIn: n, onPlay: r, onSignIn: i, onOpenProfile: a }) {
  let o = n ? e.mine : null,
    s = o?.attempts ?? 0,
    l = 3 - s,
    d = o?.best
      ? (0, x.jsx)(g, { rank: o.best.rank, players: e.players, score: o.best.score })
      : t
        ? (0, x.jsx)(c, { runs: 3 })
        : null,
    f = o ? (0, x.jsx)(D, { runs: o.runs, best: o.best }) : null,
    p = null;
  if (!n) {
    if (!i)
      return (0, x.jsx)(`p`, {
        className: `player-message`,
        children: `Thử thách ngày cần tài khoản. Bản này chưa mở đăng nhập.`,
      });
    t &&
      (p = (0, x.jsx)(`button`, {
        type: `button`,
        className: `btn btn--light`,
        "data-cue": !0,
        onClick: () => void i(),
        children: `Đăng nhập để chơi`,
      }));
  } else if (e.canPlay === !1)
    return (0, x.jsxs)(x.Fragment, {
      children: [
        (0, x.jsx)(`p`, {
          className: `player-message daily-day-note`,
          children: `Xác thực email hoặc liên kết Google/Apple để chơi Daily.`,
        }),
        (0, x.jsx)(`span`, {
          className: `daily-day-go`,
          children: (0, x.jsx)(`button`, {
            type: `button`,
            className: `btn btn--light`,
            onClick: a,
            children: `Mở Hồ sơ`,
          }),
        }),
      ],
    });
  else
    t && o?.playing
      ? (p = (0, x.jsx)(`p`, {
          className: `player-message`,
          children: `Đang tính lượt của bạn...`,
        }))
      : t &&
        (p = (0, x.jsx)(`button`, {
          type: `button`,
          className: `btn btn--light`,
          "data-cue": !0,
          disabled: l <= 0,
          onClick: r,
          children: l <= 0 ? `Hết lượt` : s === 0 ? `Chơi` : `Lượt ${s + 1}`,
        }));
  return (0, x.jsxs)(x.Fragment, {
    children: [
      t && (0, x.jsx)(u, { used: s, runs: 3 }),
      d,
      (0, x.jsxs)(`span`, { className: `daily-day-go`, children: [f, p] }),
    ],
  });
}
function k({
  signedIn: e,
  viewerUsername: n,
  onPlay: r,
  onSignIn: i,
  onOpenPlayer: a,
  onOpenProfile: o,
  onBack: s,
  dailyGames: c,
  onOpenGame: u,
}) {
  let [f, g] = (0, b.useState)(null),
    [T, E] = (0, b.useState)(null),
    [D, k] = (0, b.useState)(null),
    [A, j] = (0, b.useState)(0);
  (0, b.useEffect)(() => {
    let e = new AbortController();
    return (
      y(T, e.signal)
        .then((e) => {
          (g(e.today), k({ board: e }));
        })
        .catch(() => {
          e.signal.aborted || k({ error: !0 });
        }),
      () => e.abort()
    );
  }, [e, T, A]);
  let M = D && `board` in D ? D.board : null,
    N = M !== null && M.day === M.today;
  (0, b.useEffect)(() => {
    if (!M?.mine?.playing) return;
    let e = setTimeout(() => j((e) => e + 1), 3e3);
    return () => clearTimeout(e);
  }, [M]);
  let P = S(f ? t(f) : null);
  (0, b.useEffect)(() => {
    if (!f) return;
    let e = setTimeout(() => j((e) => e + 1), t(f) - Date.now() + 1e3);
    return () => clearTimeout(e);
  }, [f]);
  let F = M?.entries[0]?.score ?? null;
  return (0, x.jsxs)(`section`, {
    className: `profile-page daily-page`,
    children: [
      (0, x.jsx)(m, {
        gameId: `bat-tran`,
        onBack: s,
        date:
          M &&
          (0, x.jsx)(_, {
            day: M.day,
            today: M.today,
            days: M.days,
            onPick: (e) => E(e === M.today ? null : e),
          }),
      }),
      !D && (0, x.jsx)(C, {}),
      D &&
        `error` in D &&
        (0, x.jsx)(`p`, {
          className: `player-message`,
          children: `Không tải được bảng Daily. Hãy thử lại.`,
        }),
      M &&
        (0, x.jsxs)(x.Fragment, {
          children: [
            (0, x.jsx)(l, {
              label: `Thử thách của ngày`,
              left: N ? P : null,
              clockLabel: `Lượt mới sau`,
              facts: (0, x.jsxs)(x.Fragment, {
                children: [
                  M.players > 0 && (0, x.jsx)(d, { players: M.players }),
                  F !== null && (0, x.jsx)(p, { score: F }),
                ],
              }),
              children: (0, x.jsx)(O, {
                board: M,
                isToday: N,
                signedIn: e,
                onPlay: r,
                onSignIn: i,
                onOpenProfile: o,
              }),
            }),
            (0, x.jsx)(v, { gameId: `bat-tran`, games: c, signedIn: e, onOpenGame: u }),
            (0, x.jsx)(h, {
              empty: M.entries.length === 0 && !M.mine?.best,
              children: (0, x.jsx)(w, {
                entries: M.entries,
                own: M.mine?.best ?? null,
                viewerUsername: n,
                onOpenPlayer: a,
              }),
            }),
          ],
        }),
    ],
  });
}
export { k as BatTranDailyPage };
