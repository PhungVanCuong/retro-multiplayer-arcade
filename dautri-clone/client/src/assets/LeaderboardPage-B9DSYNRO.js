import { Dt as e } from "./dist-BHXiPZMe.js";
import { c as t, f as n, g as r, i, v as a } from "./gameCatalog-Bd1Q9Qsu.js";
import { l as o, s } from "./ranked-CFpZhC6v.js";
import { t as c } from "./react-Cvdyeg_0.js";
import { t as l } from "./jsx-runtime-NZYk81nU.js";
import { r as u } from "./matchResult-htm9Q0XS.js";
import { c as d, l as f, s as p } from "./accountApi-CMmFkIwL.js";
/* empty css                    */ import {
  Mn as m,
  Mt as h,
  S as g,
  w as _,
} from "./index-CZ_B3WAM.js";
import { t as v } from "./help-pixel-Db1c5OoU.js";
import { n as y, t as b } from "./Standings-PzgjqKcL.js";
/* empty css                   */ var x = c();
function S(e) {
  let t = Math.floor((o(e) - e) / 36e5);
  if (t < 1) return `dưới 1 giờ`;
  let n = Math.floor(t / 24);
  return n === 0 ? `${t} giờ` : t % 24 == 0 ? `${n} ngày` : `${n} ngày ${t % 24} giờ`;
}
var C = l(),
  w = [`chess`, `co-tuong`, `caro`, `bowling`];
function T(e) {
  let t = w.indexOf(e);
  return t === -1 ? w.length : t;
}
function E(e) {
  return [...e].sort((e, t) => T(e.gameId) - T(t.gameId));
}
function D(e) {
  return e ? s(e.rating) : `-`;
}
function O({ board: n, past: r, viewerUsername: i, onOpenPlayer: a, onFindMatch: o }) {
  if (n.entries.length === 0) {
    let { title: i } = e[n.gameId];
    return (0, C.jsxs)(`section`, {
      className: `profile-panel ranked-board-panel ranked-board-panel--empty`,
      "aria-label": `Bảng xếp hạng ${i}`,
      children: [
        (0, C.jsxs)(`h2`, {
          className: `ranked-board-title`,
          children: [
            (0, C.jsx)(`img`, { src: t[n.gameId].src, alt: ``, width: 32, height: 32 }),
            i,
          ],
        }),
        (0, C.jsx)(`p`, {
          className: `ranked-board-empty`,
          children: r ? `Tháng đó chưa ai lên bảng.` : `Tháng này chưa ai lên bảng.`,
        }),
        !r &&
          o &&
          (0, C.jsx)(`button`, {
            type: `button`,
            className: `btn btn--primary ranked-board-play`,
            onClick: () => o(n.gameId),
            children: `Đấu`,
          }),
      ],
    });
  }
  let { title: s } = e[n.gameId];
  return (0, C.jsxs)(`section`, {
    className: `profile-panel ranked-board-panel`,
    "aria-label": `Bảng xếp hạng ${s}`,
    children: [
      (0, C.jsxs)(`h2`, {
        className: `ranked-board-title`,
        children: [(0, C.jsx)(`img`, { src: t[n.gameId].src, alt: ``, width: 32, height: 32 }), s],
      }),
      (0, C.jsx)(b, { entries: n.entries, value: D, viewerUsername: i, onOpenPlayer: a }),
    ],
  });
}
function k({ gameId: n }) {
  let { title: r } = e[n];
  return (0, C.jsxs)(`div`, {
    className: `profile-panel ranked-board-panel`,
    "aria-hidden": `true`,
    children: [
      (0, C.jsxs)(`h2`, {
        className: `ranked-board-title`,
        children: [(0, C.jsx)(`img`, { src: t[n].src, alt: ``, width: 32, height: 32 }), r],
      }),
      (0, C.jsx)(b, {
        entries: [],
        value: () => `-`,
        viewerUsername: null,
        onOpenPlayer: () => {},
        loading: !0,
      }),
    ],
  });
}
var A = i.flatMap((e) => e.games).filter(a);
function j(e) {
  return e.normalize(`NFD`).replace(/\p{M}/gu, ``).replace(/đ/gi, `d`).toLowerCase().trim();
}
function M(e) {
  if (!e) return `-`;
  let t = m(e.xp),
    n = t.needed === 0,
    r = n ? 100 : Math.round((t.into / t.needed) * 100);
  return (0, C.jsxs)(`span`, {
    className: `ranked-level-value`,
    children: [
      (0, C.jsx)(g, { level: t.level }),
      (0, C.jsx)(`span`, {
        className: `ranked-xp-bar`,
        "data-tier": _(t.level),
        role: `img`,
        "aria-label": n ? `Cấp cao nhất` : `${r}% tới cấp ${t.level + 1}`,
        children: (0, C.jsx)(`span`, { style: { width: `${r}%` } }),
      }),
    ],
  });
}
function N({ viewerUsername: n, onOpenPlayer: r }) {
  let [i, a] = (0, x.useState)(A[0]),
    [o, s] = (0, x.useState)(null);
  (0, x.useEffect)(() => {
    let e = new AbortController();
    return (
      f(i, e.signal)
        .then(({ entries: e }) => s({ gameId: i, entries: e }))
        .catch(() => {
          e.signal.aborted || s({ gameId: i, entries: null });
        }),
      () => e.abort()
    );
  }, [i]);
  let c = o?.gameId === i ? o : null,
    { title: l } = e[i],
    [u, d] = (0, x.useState)(``),
    p = j(u),
    m = A.filter((t) => j(e[t].title).includes(p));
  return (0, C.jsxs)(`section`, {
    className: `ranked-level`,
    "aria-label": `Bảng cấp độ ${l}`,
    children: [
      (0, C.jsxs)(`div`, {
        className: `profile-panel ranked-level-games`,
        children: [
          (0, C.jsx)(`input`, {
            className: `ranked-level-search`,
            type: `search`,
            placeholder: `Tìm game`,
            "aria-label": `Tìm game`,
            value: u,
            onChange: (e) => d(e.target.value),
          }),
          m.length === 0 &&
            (0, C.jsx)(`p`, { className: `player-message`, children: `Không có game nào khớp.` }),
          (0, C.jsx)(`ul`, {
            className: `player-picker`,
            "aria-label": `Chọn game`,
            children: m.map((n) =>
              (0, C.jsx)(
                `li`,
                {
                  children: (0, C.jsxs)(`button`, {
                    type: `button`,
                    className: `player-picker-game`,
                    "aria-pressed": n === i,
                    "aria-label": e[n].title,
                    title: e[n].title,
                    onClick: () => a(n),
                    children: [
                      (0, C.jsx)(`img`, { src: t[n].src, alt: `` }),
                      (0, C.jsx)(`span`, {
                        className: `ranked-level-game-name`,
                        children: e[n].title,
                      }),
                    ],
                  }),
                },
                n,
              ),
            ),
          }),
        ],
      }),
      (0, C.jsxs)(`div`, {
        className: `profile-panel ranked-board-panel ranked-level-panel`,
        children: [
          (0, C.jsxs)(`h2`, {
            className: `ranked-board-title`,
            children: [(0, C.jsx)(`img`, { src: t[i].src, alt: ``, width: 32, height: 32 }), l],
          }),
          !c &&
            (0, C.jsx)(`div`, {
              className: `ranked-board-loading`,
              role: `status`,
              "aria-label": `Đang tải`,
              children: (0, C.jsx)(b, {
                entries: [],
                value: M,
                viewerUsername: null,
                onOpenPlayer: () => {},
                loading: !0,
              }),
            }),
          c &&
            c.entries === null &&
            (0, C.jsx)(`p`, {
              className: `player-message`,
              children: `Không tải được bảng xếp hạng. Hãy thử lại.`,
            }),
          c?.entries?.length === 0 &&
            (0, C.jsx)(`p`, { className: `player-message`, children: `Chưa ai lên bảng.` }),
          c?.entries &&
            c.entries.length > 0 &&
            (0, C.jsx)(b, { entries: c.entries, value: M, viewerUsername: n, onOpenPlayer: r }),
        ],
      }),
    ],
  });
}
function P({ viewerUsername: n, onOpenPlayer: r }) {
  let [i, a] = (0, x.useState)(R[0]),
    o = z[i],
    s = (0, C.jsx)(`div`, {
      className: `ranked-board-loading`,
      role: `status`,
      "aria-label": `Đang tải`,
      children: (0, C.jsx)(b, {
        entries: [],
        value: () => `-`,
        viewerUsername: null,
        onOpenPlayer: () => {},
        loading: !0,
      }),
    });
  return (0, C.jsxs)(`section`, {
    className: R.length > 1 ? `ranked-level` : `ranked-records`,
    "aria-label": `Kỷ lục ${e[i].title}`,
    children: [
      R.length > 1 &&
        (0, C.jsx)(`div`, {
          className: `profile-panel ranked-level-games`,
          children: (0, C.jsx)(`ul`, {
            className: `player-picker`,
            "aria-label": `Chọn game`,
            children: R.map((n) =>
              (0, C.jsx)(
                `li`,
                {
                  children: (0, C.jsxs)(`button`, {
                    type: `button`,
                    className: `player-picker-game`,
                    "aria-pressed": n === i,
                    "aria-label": e[n].title,
                    title: e[n].title,
                    onClick: () => a(n),
                    children: [
                      (0, C.jsx)(`img`, { src: t[n].src, alt: `` }),
                      (0, C.jsx)(`span`, {
                        className: `ranked-level-game-name`,
                        children: e[n].title,
                      }),
                    ],
                  }),
                },
                n,
              ),
            ),
          }),
        }),
      (0, C.jsxs)(`div`, {
        className: `profile-panel ranked-board-panel`,
        children: [
          (0, C.jsxs)(`h2`, {
            className: `ranked-board-title`,
            children: [
              (0, C.jsx)(`img`, { src: t[i].src, alt: ``, width: 32, height: 32 }),
              e[i].title,
            ],
          }),
          (0, C.jsx)(x.Suspense, {
            fallback: s,
            children: (0, C.jsx)(o, { viewerUsername: n, onOpenPlayer: r }),
          }),
        ],
      }),
    ],
  });
}
function F() {
  return (0, C.jsxs)(C.Fragment, {
    children: [
      (0, C.jsx)(`img`, {
        className: `ranked-boards-icon`,
        src: h,
        alt: ``,
        width: 64,
        height: 64,
      }),
      (0, C.jsx)(`h1`, { className: `ranked-boards-wordmark`, children: `Bảng xếp hạng` }),
    ],
  });
}
function I() {
  let [e, t] = (0, x.useState)(!1),
    n = (0, x.useRef)(null);
  return (
    (0, x.useEffect)(() => {
      if (!e) return;
      let r = (e) => {
          n.current?.contains(e.target) || t(!1);
        },
        i = (e) => {
          e.key === `Escape` && t(!1);
        };
      return (
        document.addEventListener(`pointerdown`, r),
        document.addEventListener(`keydown`, i),
        () => {
          (document.removeEventListener(`pointerdown`, r),
            document.removeEventListener(`keydown`, i));
        }
      );
    }, [e]),
    (0, C.jsxs)(`div`, {
      className: `ranked-month-info`,
      ref: n,
      children: [
        (0, C.jsx)(`button`, {
          type: `button`,
          className: `ranked-month-info-button`,
          "aria-label": `Cách tính Elo tháng`,
          "aria-expanded": e,
          onClick: () => t((e) => !e),
          children: (0, C.jsx)(`img`, { src: v, alt: ``, width: 20, height: 20 }),
        }),
        e &&
          (0, C.jsx)(`p`, {
            className: `ranked-month-info-text`,
            role: `status`,
            children: `Elo về 1000 vào 00:00 ngày 1 hằng tháng. Tháng trước chơi càng tốt, tháng này leo càng nhanh.`,
          }),
      ],
    })
  );
}
function L(e) {
  return u.ratings
    ? (0, C.jsx)(V, { ...e })
    : (0, C.jsxs)(`section`, {
        className: `profile-page ranked-boards-page`,
        children: [
          (0, C.jsx)(`header`, { className: `ranked-board-head`, children: (0, C.jsx)(F, {}) }),
          (0, C.jsx)(`p`, { className: `player-message`, children: `Đang phát triển.` }),
        ],
      });
}
var R = i.flatMap((e) => e.games).filter((e) => n[e]),
  z = Object.fromEntries(R.map((e) => [e, (0, x.lazy)(n[e])])),
  B = [[`elo`, `Elo`], [`levels`, `Cấp độ`], ...(R.length ? [[`records`, `Kỷ lục`]] : [])];
function V(e) {
  let [t, n] = (0, x.useState)(`elo`);
  return (0, C.jsxs)(`section`, {
    className: `profile-page ranked-boards-page`,
    children: [
      (0, C.jsxs)(`header`, {
        className: `ranked-board-head`,
        children: [
          (0, C.jsx)(F, {}),
          (0, C.jsx)(`div`, {
            className: `ranked-tabs`,
            role: `tablist`,
            "aria-label": `Loại bảng xếp hạng`,
            children: B.map(([e, r]) =>
              (0, C.jsx)(
                `button`,
                {
                  type: `button`,
                  role: `tab`,
                  id: `ranked-tab-${e}`,
                  "aria-selected": t === e,
                  "aria-controls": `ranked-tabpanel`,
                  className: `ranked-tab`,
                  onClick: () => n(e),
                  children: r,
                },
                e,
              ),
            ),
          }),
        ],
      }),
      (0, C.jsx)(`div`, {
        className: `ranked-tabpanel`,
        role: `tabpanel`,
        id: `ranked-tabpanel`,
        "aria-labelledby": `ranked-tab-${t}`,
        children:
          t === `elo`
            ? (0, C.jsx)(H, { ...e })
            : t === `levels`
              ? (0, C.jsx)(N, { viewerUsername: e.viewerUsername, onOpenPlayer: e.onOpenPlayer })
              : (0, C.jsx)(P, { viewerUsername: e.viewerUsername, onOpenPlayer: e.onOpenPlayer }),
      }),
    ],
  });
}
function H({ viewerUsername: e, onOpenPlayer: t, onFindMatch: n }) {
  let [i, a] = (0, x.useState)(null),
    [o, s] = (0, x.useState)(null),
    [c, l] = (0, x.useState)([]),
    [u] = (0, x.useState)(() => Date.now());
  (0, x.useEffect)(() => {
    let e = new AbortController(),
      t = r.length === 1 ? r[0] : void 0;
    return (
      (t
        ? p(t, o, e.signal).then((e) => ({ month: e.month, months: e.months, boards: [e] }))
        : d(o, e.signal)
      )
        .then((e) => {
          (l(e.months ?? []),
            a({ asked: o, data: { ...e, boards: e.boards.filter((e) => r.includes(e.gameId)) } }));
        })
        .catch(() => {
          e.signal.aborted || a({ asked: o, error: !0 });
        }),
      () => e.abort()
    );
  }, [o]);
  let f = i?.asked === o ? i : null,
    m = o ?? c[0];
  return (0, C.jsxs)(C.Fragment, {
    children: [
      (0, C.jsxs)(`div`, {
        className: `ranked-month-bar`,
        children: [
          o === null &&
            (0, C.jsxs)(`div`, {
              className: `ranked-month-status`,
              children: [
                (0, C.jsxs)(`p`, {
                  className: `ranked-month-countdown`,
                  title: `Tháng mới sau`,
                  "aria-label": `Tháng mới sau ${S(u)}`,
                  children: [
                    (0, C.jsx)(`img`, {
                      src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAUklEQVR4nKWR0QpAIQhDN+n/f3lBYFhcy0t7C906KwKAJKEgkpyHk0lh1rJBJvu87oBiKWMhaEHL8AyvUki+PoIvRKTdNAvd0rz87w7DUPkw3+kMAjvtciL/TQAAAABJRU5ErkJggg==`,
                      alt: ``,
                      width: 20,
                      height: 20,
                    }),
                    (0, C.jsx)(`strong`, { "aria-hidden": `true`, children: S(u) }),
                  ],
                }),
                (0, C.jsx)(I, {}),
              ],
            }),
          c.length > 1 &&
            m &&
            (0, C.jsx)(y, { month: m, months: c, onPick: (e) => s(e === c[0] ? null : e) }),
        ],
      }),
      !f &&
        (0, C.jsx)(`div`, {
          className: `ranked-boards`,
          role: `status`,
          "aria-label": `Đang tải`,
          children: [...r].sort((e, t) => T(e) - T(t)).map((e) => (0, C.jsx)(k, { gameId: e }, e)),
        }),
      f &&
        `error` in f &&
        (0, C.jsx)(`p`, {
          className: `player-message`,
          children: `Không tải được bảng xếp hạng. Hãy thử lại.`,
        }),
      f &&
        `data` in f &&
        (0, C.jsx)(`div`, {
          className: `ranked-boards`,
          children: E(f.data.boards).map((r) =>
            (0, C.jsx)(
              O,
              { board: r, past: o !== null, viewerUsername: e, onOpenPlayer: t, onFindMatch: n },
              r.gameId,
            ),
          ),
        }),
    ],
  });
}
export { L as LeaderboardPage };
