import { r as e } from "./account-DFZbjj06.js";
import { Dt as t, Et as n, Ft as r, Ot as i, Tt as a, wt as o } from "./dist-BHXiPZMe.js";
import { c as s, d as c, i as l, s as u } from "./gameCatalog-Bd1Q9Qsu.js";
import { s as d } from "./ranked-CFpZhC6v.js";
import { t as f } from "./react-Cvdyeg_0.js";
import { a as p, c as m, l as h } from "./Icon-CZ0agIQm.js";
import { t as g } from "./jsx-runtime-NZYk81nU.js";
import { r as _ } from "./matchResult-htm9Q0XS.js";
import { t as v } from "./heart-pixel-CztD0rxe.js";
import { t as y } from "./native-D6ze-CHf.js";
import {
  E as b,
  T as x,
  f as S,
  m as C,
  n as w,
  u as T,
  w as E,
  y as D,
} from "./accountApi-CMmFkIwL.js";
import { n as O, t as k } from "./Modal-D1yP-8ds.js";
/* empty css                    */ import {
  A as ee,
  D as A,
  E as j,
  F as te,
  Mn as M,
  Nt as ne,
  Pt as re,
  S as N,
  T as ie,
  U as P,
  _n as F,
  _t as ae,
  bt as oe,
  c as I,
  d as L,
  dn as se,
  gn as R,
  hn as z,
  jn as B,
  l as V,
  o as ce,
  s as le,
  u as H,
  un as ue,
  vt as U,
  w as de,
  x as W,
  xt as fe,
  zt as pe,
} from "./index-CZ_B3WAM.js";
import { t as me } from "./share-By5vgftk.js";
/* empty css                   */ import "./pencil-pixel-BAk12KOb.js";
import { t as he } from "./ChristmasTreeShowcase-CmOChkAr.js";
var G = f(),
  ge = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAk0lEQVR4nGNgGGjAiMb/j0MOWRxFjhFZ0YoHGxiO378F5kx0LIPJ/8/f3wVXZKmoxhChEADXy4RsLEwzCEA1oWhGV4NuACPUVrwAyWU4wX8Yzt/fBWcjYZLAfyRDsAImBhpGI1H6WNBljlS54tVp07Ybhc+CruDY1ad4DcDpFAYE+I/LFVDbUfRQPRDhriBRPfkAAAmxMvwEsajyAAAAAElFTkSuQmCC`;
function _e(e) {
  return e.left
    ? `lost`
    : e.result === `abandoned`
      ? `none`
      : e.outcome === `won`
        ? `won`
        : e.outcome === `lost`
          ? `lost`
          : e.outcome === `drew`
            ? `drew`
            : `none`;
}
var K = g(),
  ve = (e, t) => `${e.getDate()}/${e.getMonth() + 1}${t ? `/${e.getFullYear()}` : ``}`;
function ye(e, t) {
  let n = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime(),
    r = Math.round((n(t) - n(e)) / 864e5);
  return r <= 0 ? `Hôm nay` : r === 1 ? `Hôm qua` : ve(e, e.getFullYear() !== t.getFullYear());
}
function be(e) {
  let t = _e(e);
  return e.left
    ? { label: `Thoát`, tone: t }
    : e.result === `abandoned`
      ? { label: `Hủy`, tone: t }
      : t === `won`
        ? { label: `Thắng`, tone: t }
        : t === `lost`
          ? { label: `Thua`, tone: t }
          : t === `drew`
            ? { label: `Hòa`, tone: t }
            : { label: `Đã chơi`, tone: t };
}
function xe({ outcome: e, left: t, bot: n }, r) {
  return t
    ? { label: `Thoát`, tone: `lost` }
    : r
      ? { label: `Hủy`, tone: `none` }
      : e === `won`
        ? { label: `Thắng`, tone: `won` }
        : e === `lost`
          ? { label: `Thua`, tone: `lost` }
          : e === `drew`
            ? { label: `Hòa`, tone: `drew` }
            : { label: n ? `Máy` : `Chưa rõ`, tone: `none` };
}
var q = { won: 0, drew: 1, lost: 2, none: 3 },
  Se = (e) =>
    e.ranked ? `Xếp hạng` : e.isPublic === !0 ? `Công khai` : e.isPublic === !1 ? `Riêng tư` : ``,
  Ce = (e) => Math.max(1, Math.round((Date.parse(e.endedAt) - Date.parse(e.startedAt)) / 6e4)),
  we = (e, t, n) =>
    e ? w(`history?${n}`) : b(`/api/players/${encodeURIComponent(t)}/history?${n}`);
function Te({ gameId: e, profile: n, own: r, onOpenPlayer: i }) {
  let [a, o] = (0, G.useState)({ items: [], more: !1, capped: !1, status: `loading` }),
    [s, c] = (0, G.useState)(!1),
    [l, d] = (0, G.useState)(null),
    f = u[e],
    m = t[e].playerCapacity > 2,
    h = n.username;
  (0, G.useEffect)(() => {
    let t = !0;
    return (
      we(r, h, `game=${e}`)
        .then(({ matches: e, hasMore: n, capped: r, hidden: i }) => {
          t && o({ items: e, more: n ?? !1, capped: r ?? !1, status: i ? `hidden` : `ok` });
        })
        .catch(() => {
          t && o((e) => ({ ...e, status: `error` }));
        }),
      () => {
        t = !1;
      }
    );
  }, [e, r, h]);
  let g = (t) => {
      (c(!0),
        we(r, h, `game=${e}&before=${encodeURIComponent(t)}`)
          .then(({ matches: e, hasMore: t }) =>
            o((n) => ({ ...n, items: [...n.items, ...e], more: t ?? !1, status: `ok` })),
          )
          .catch(() => o((e) => ({ ...e, status: `error` })))
          .finally(() => c(!1)));
    },
    _ = new Date(),
    v = a.status === `loading`;
  return (0, K.jsxs)(`section`, {
    className: `profile-panel`,
    "aria-labelledby": `player-history-title`,
    children: [
      (0, K.jsx)(`h2`, {
        id: `player-history-title`,
        className: `profile-panel-title`,
        children: `Lịch sử đấu`,
      }),
      a.status === `error` &&
        (0, K.jsx)(`p`, {
          className: `player-message`,
          children: `Không tải được lịch sử. Hãy thử lại.`,
        }),
      a.status === `hidden` &&
        (0, K.jsx)(`p`, { className: `player-message`, children: `Người chơi đã ẩn lịch sử đấu.` }),
      a.status === `ok` &&
        a.items.length === 0 &&
        (0, K.jsx)(`p`, { className: `player-message`, children: `Chưa có trận nào.` }),
      (a.items.length > 0 || v) &&
        (0, K.jsxs)(`div`, {
          className: `match-list`,
          "data-part": f ? !0 : void 0,
          "data-people": m || void 0,
          children: [
            (0, K.jsxs)(`div`, {
              className: `match-row match-head`,
              "aria-hidden": `true`,
              children: [
                (0, K.jsx)(`span`, { children: `Kết quả` }),
                f && (0, K.jsx)(`span`, { children: f.heading }),
                (0, K.jsx)(`span`, {
                  className: `match-kind`,
                  children: (0, K.jsx)(`span`, {
                    className: `match-kind-label`,
                    children: `Phòng`,
                  }),
                }),
                m &&
                  (0, K.jsxs)(`span`, {
                    className: `match-people`,
                    children: [
                      (0, K.jsx)(p, {
                        src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAAJCAYAAADpeqZqAAAAWElEQVR4nGNgIAB8Zr/4D8LIYkz4FEw78QvORhZnwqdg2+V3WG2Ha9qGRcGWVAlGbGyC7mfAArDrRgIgZyO7AmQjWBO6BLqTMEIPlwZsimGABZcGbDbCAACNYUGSSFN+DwAAAABJRU5ErkJggg==`,
                        width: 13,
                        height: 9,
                        pixelated: !0,
                      }),
                      `Người`,
                    ],
                  }),
                (0, K.jsxs)(`span`, {
                  className: `match-minutes`,
                  children: [
                    (0, K.jsx)(p, {
                      src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAUklEQVR4nKWR0QpAIQhDN+n/f3lBYFhcy0t7C906KwKAJKEgkpyHk0lh1rJBJvu87oBiKWMhaEHL8AyvUki+PoIvRKTdNAvd0rz87w7DUPkw3+kMAjvtciL/TQAAAABJRU5ErkJggg==`,
                      size: 12,
                    }),
                    `Phút`,
                  ],
                }),
                (0, K.jsx)(`span`, { className: `match-date`, children: `Ngày` }),
              ],
            }),
            (0, K.jsxs)(`ul`, {
              ...(v ? { role: `status`, "aria-label": `Đang tải lịch sử đấu` } : {}),
              "aria-busy": s || void 0,
              children: [
                a.items.map((e) => {
                  let t = new Date(e.endedAt),
                    r = be(e),
                    a = f?.part(e.seat, e.role) ?? null,
                    o = l === e.matchId,
                    s = ye(t, _),
                    c = Se(e),
                    u = e.sealed?.players ?? e.opponents.length + 1,
                    h = `${r.label}${a ? `, ${a.label}` : ``}${c ? `, ${c}` : ``}${m ? `, ${u} người` : ``}, ${Ce(e)} phút, ${s}`,
                    g = (0, K.jsxs)(K.Fragment, {
                      children: [
                        (0, K.jsx)(`span`, {
                          className: `match-result`,
                          "data-tone": r.tone,
                          children: r.label,
                        }),
                        f &&
                          (0, K.jsx)(`span`, {
                            className: `match-part`,
                            children: (0, K.jsx)(Oe, { part: a }),
                          }),
                        (0, K.jsxs)(`span`, {
                          className: `match-kind`,
                          title: c || void 0,
                          children: [
                            c &&
                              (0, K.jsx)(p, {
                                src: e.ranked
                                  ? `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAUElEQVR4nJWQWwoAIAgEW+9/5w2jwuylfkjETLaWkixoI8kQDEAU1kMEJknJfkmG+ZoCw0zolwOd3V71IgL5mnSbuIW24ElahBPg79JrTVcFADg0AABMrOQAAAAASUVORK5CYII=`
                                  : e.isPublic
                                    ? `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAARUlEQVR4nJWQ2woAIAxCXfT/v2wURBey8rxtc8oGmIQakOQijJDaJp4XuNVP94q90IkvB4wbEkySclNfsRPyqXm7x06wKS8+J/dwi4uKAAAAAElFTkSuQmCC`
                                    : `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAQUlEQVR4nJVQOQ4AMAgS4/+/TNd6JrCJCEEzEagESSYB0DRJ/B/UuWFasnBuInC5T11cTfDNbfuOnBATefWRE2Q8UQkj/ZwEqRgAAAAASUVORK5CYII=`,
                                size: 14,
                              }),
                            (0, K.jsx)(`span`, { className: `match-kind-label`, children: c }),
                          ],
                        }),
                        m && (0, K.jsx)(`span`, { className: `match-people`, children: u }),
                        (0, K.jsx)(`span`, { className: `match-minutes`, children: Ce(e) }),
                        (0, K.jsx)(`span`, {
                          className: `match-date`,
                          title: t.toLocaleString(`vi-VN`),
                          children: s,
                        }),
                      ],
                    });
                  return e.sealed
                    ? (0, K.jsx)(
                        `li`,
                        {
                          className: `match-item`,
                          children: (0, K.jsx)(`div`, {
                            className: `match-row`,
                            "data-sealed": !0,
                            title: `Phòng riêng tư: chỉ người trong trận xem được chi tiết`,
                            children: g,
                          }),
                        },
                        e.matchId,
                      )
                    : (0, K.jsxs)(
                        `li`,
                        {
                          className: `match-item`,
                          "data-open": o || void 0,
                          children: [
                            (0, K.jsx)(`button`, {
                              type: `button`,
                              className: `match-row`,
                              "aria-expanded": o,
                              "aria-label": `${h}: xem chi tiết trận`,
                              onClick: () => d(o ? null : e.matchId),
                              children: g,
                            }),
                            o &&
                              (0, K.jsx)(ke, {
                                item: e,
                                profile: n,
                                ...(i ? { onOpenPlayer: i } : {}),
                              }),
                          ],
                        },
                        e.matchId,
                      );
                }),
                (v || s) && (0, K.jsx)(De, { count: v ? 6 : 3, part: !!f, crowd: m }),
              ],
            }),
          ],
        }),
      a.capped &&
        (0, K.jsxs)(`p`, {
          className: `player-history-note`,
          children: [`Chỉ hiện `, 20, ` trận gần nhất.`],
        }),
      a.more &&
        (0, K.jsx)(`button`, {
          type: `button`,
          className: `profile-btn player-history-more`,
          disabled: s,
          onClick: () => g(a.items[a.items.length - 1].endedAt),
          children: `Xem thêm`,
        }),
    ],
  });
}
var Ee = [
  [52, 60, 64],
  [44, 45, 56],
  [52, 70, 72],
  [44, 50, 56],
  [52, 65, 64],
  [44, 55, 72],
];
function De({ count: e, part: t, crowd: n }) {
  return Ee.slice(0, e).map(([e, r, i], a) =>
    (0, K.jsxs)(
      `li`,
      {
        className: `match-row match-skeleton`,
        "aria-hidden": `true`,
        children: [
          (0, K.jsx)(`span`, {
            className: `match-skeleton-result`,
            children: (0, K.jsx)(`i`, { className: `match-bone`, style: { width: e } }),
          }),
          t &&
            (0, K.jsx)(`span`, {
              children: (0, K.jsx)(`i`, { className: `match-bone`, style: { width: `${r}%` } }),
            }),
          (0, K.jsxs)(`span`, {
            className: `match-kind`,
            children: [
              (0, K.jsx)(`i`, { className: `match-bone match-bone-icon` }),
              (0, K.jsx)(`i`, { className: `match-bone match-kind-label`, style: { width: i } }),
            ],
          }),
          n &&
            (0, K.jsx)(`span`, {
              className: `match-people`,
              children: (0, K.jsx)(`i`, { className: `match-bone`, style: { width: 12 } }),
            }),
          (0, K.jsx)(`span`, {
            className: `match-minutes`,
            children: (0, K.jsx)(`i`, { className: `match-bone`, style: { width: 18 } }),
          }),
          (0, K.jsx)(`span`, {
            className: `match-date`,
            children: (0, K.jsx)(`i`, { className: `match-bone`, style: { width: 52 } }),
          }),
        ],
      },
      `loading-${a}`,
    ),
  );
}
function Oe({ part: e, bare: t }) {
  return e
    ? e.art
      ? (0, K.jsxs)(K.Fragment, {
          children: [
            (0, K.jsx)(`img`, { className: `match-part-art`, src: e.art, alt: t ? e.label : `` }),
            !t && e.label,
          ],
        })
      : (0, K.jsx)(K.Fragment, { children: e.label })
    : null;
}
function ke({ item: e, profile: n, onOpenPlayer: r }) {
  let i = u[e.gameId],
    a = e.result === `abandoned`,
    o = (e) => ({ part: i?.part(e.seat, e.role) ?? null, result: xe(e, a) }),
    s = {
      key: `me`,
      displayName: n.displayName.trim() || n.username,
      username: n.username,
      avatar: n.avatar ?? null,
      level: B(n.levels?.[e.gameId] ?? 0),
      bot: !1,
      own: !0,
      outcome: e.outcome,
      left: e.left,
      ratingDelta: e.ratingDelta,
      ...o({ seat: e.seat, role: e.role, outcome: e.outcome, left: e.left, bot: !1 }),
    },
    c = (t) =>
      e.result === `draw`
        ? `drew`
        : e.result === `won` && e.winnerSeat !== null
          ? e.winnerSeat === t
            ? `won`
            : `lost`
          : null,
    l = e.opponents.map((e, t) => {
      let n = e.bot && e.outcome === null ? { ...e, outcome: c(e.seat) } : e;
      return { ...n, key: `${t}-${e.seat}`, own: !1, ...o(n) };
    });
  if (l.length === 1 && t[e.gameId].playerCapacity === 2) {
    let e = l[0];
    return (0, K.jsx)(`div`, {
      className: `match-detail`,
      children: (0, K.jsxs)(`div`, {
        className: `match-frame match-duel`,
        children: [
          (0, K.jsx)(Fe, { player: s, onOpenPlayer: r }),
          (0, K.jsx)(`div`, {
            className: `duel-middle`,
            children: (0, K.jsx)(`p`, {
              className: `duel-score`,
              "aria-label": s.result.label,
              children: a
                ? (0, K.jsx)(`span`, { className: `duel-void`, children: `Hủy` })
                : (0, K.jsxs)(K.Fragment, {
                    children: [
                      (0, K.jsx)(`b`, { "data-tone": s.result.tone, children: Ae[s.result.tone] }),
                      (0, K.jsx)(`i`, { children: `:` }),
                      (0, K.jsx)(`b`, { "data-tone": e.result.tone, children: Ae[e.result.tone] }),
                    ],
                  }),
            }),
          }),
          (0, K.jsx)(Fe, { player: e, right: !0, onOpenPlayer: r }),
        ],
      }),
    });
  }
  return (0, K.jsx)(`div`, {
    className: `match-detail`,
    children: (0, K.jsx)(`div`, {
      className: `match-frame`,
      children: Ne([s, ...l], i?.resultsBySide !== !1).map(({ team: e, players: t, result: n }) =>
        (0, K.jsxs)(
          `section`,
          {
            className: `roster-group`,
            children: [
              e &&
                (0, K.jsxs)(`h3`, {
                  className: `roster-team`,
                  children: [e, n && (0, K.jsx)(`b`, { "data-tone": n.tone, children: n.label })],
                }),
              (0, K.jsx)(`ul`, {
                className: `roster-players`,
                children: t.map((e) =>
                  (0, K.jsxs)(
                    `li`,
                    {
                      className: `roster-player`,
                      children: [
                        (0, K.jsxs)(`span`, {
                          className: `match-avatar-spot`,
                          children: [
                            (0, K.jsx)(Me, { player: e, onOpenPlayer: r }),
                            (0, K.jsx)(W, {
                              level: e.level,
                              bare: !0,
                              className: `match-avatar-level`,
                            }),
                          ],
                        }),
                        (0, K.jsxs)(`span`, {
                          className: `match-who`,
                          children: [
                            (0, K.jsx)(Pe, { player: e, onOpenPlayer: r }),
                            (e.part || J(e)) &&
                              (0, K.jsx)(`small`, {
                                children: (0, K.jsx)(`span`, {
                                  children: e.part ? (0, K.jsx)(Oe, { part: e.part }) : J(e),
                                }),
                              }),
                          ],
                        }),
                        (!n || e.result.label !== n.label) &&
                          (0, K.jsx)(`b`, {
                            className: `roster-result`,
                            "data-tone": e.result.tone,
                            children: e.result.label,
                          }),
                      ],
                    },
                    e.key,
                  ),
                ),
              }),
            ],
          },
          e ?? `all`,
        ),
      ),
    }),
  });
}
var Ae = { won: `1`, drew: `½`, lost: `0`, none: `-` },
  J = (e) => (e.bot ? `Máy` : e.username ? `@${e.username}` : null),
  je = (e, t) => (!e.own && e.username && t ? e.username : null);
function Me({ player: e, onOpenPlayer: t }) {
  let n = (0, K.jsx)(R, {
      className: `match-avatar`,
      seed: e.avatar ?? e.username ?? e.displayName,
      fallback: (e.displayName.trim() || `?`).charAt(0).toUpperCase(),
    }),
    r = je(e, t);
  return r
    ? (0, K.jsxs)(`span`, {
        className: `match-avatar-link`,
        children: [
          n,
          (0, K.jsx)(`button`, {
            type: `button`,
            tabIndex: -1,
            "aria-hidden": !0,
            onClick: () => t?.(r),
          }),
        ],
      })
    : n;
}
function Ne(e, t) {
  let n = (e, t) => q[e.result.tone] - q[t.result.tone] || Number(t.own) - Number(e.own),
    r = [...new Set(e.map((e) => e.part?.team ?? null))];
  return r.length < 2 || r.includes(null)
    ? [{ team: null, players: [...e].sort(n), result: null }]
    : r
        .map((r) => {
          let i = e.filter((e) => e.part?.team === r).sort(n),
            a = i.filter((e) => !e.left),
            o = a[0]?.result ?? null,
            s = t && o && a.every((e) => e.result.label === o.label) ? o : null;
          return {
            team: r,
            players: i,
            result: s,
            rank: q[(t ? s : i[0]?.result)?.tone ?? `none`],
          };
        })
        .sort((e, t) => e.rank - t.rank)
        .map(({ team: e, players: t, result: n }) => ({ team: e, players: t, result: n }));
}
function Pe({ player: e, onOpenPlayer: t }) {
  let n = je(e, t);
  return (0, K.jsx)(`span`, {
    className: `match-name`,
    "data-own": e.own || void 0,
    "data-guest": (!e.username && !e.bot) || void 0,
    children: n
      ? (0, K.jsx)(`button`, {
          type: `button`,
          className: `match-name-link`,
          onClick: () => t?.(n),
          children: e.displayName,
        })
      : (0, K.jsx)(`span`, { className: `match-name-text`, children: e.displayName }),
  });
}
function Fe({ player: e, right: t, onOpenPlayer: n }) {
  return (0, K.jsxs)(`div`, {
    className: `duel-side`,
    "data-right": t || void 0,
    "data-tone": e.result.tone,
    children: [
      (0, K.jsx)(Me, { player: e, onOpenPlayer: n }),
      (0, K.jsxs)(`span`, {
        className: `match-who`,
        children: [
          (0, K.jsx)(Pe, { player: e, onOpenPlayer: n }),
          (e.left || J(e) || e.ratingDelta !== null) &&
            (0, K.jsxs)(`small`, {
              children: [
                (e.left || J(e)) && (0, K.jsx)(`span`, { children: e.left ? `Đã thoát` : J(e) }),
                e.ratingDelta !== null &&
                  (0, K.jsx)(`b`, {
                    "data-sign": Math.sign(e.ratingDelta),
                    children: e.ratingDelta > 0 ? `+${e.ratingDelta}` : e.ratingDelta,
                  }),
              ],
            }),
        ],
      }),
      (0, K.jsx)(N, { level: e.level, className: `duel-level` }),
      e.part &&
        (0, K.jsx)(`span`, {
          className: `duel-part`,
          title: e.part.label,
          children: (0, K.jsx)(Oe, { part: e.part, bare: !0 }),
        }),
    ],
  });
}
function Ie({ profile: e, own: n, signedIn: r, onOpenPlayer: a, initialGame: o = null }) {
  let c = e.levels ?? {},
    l = e.games
      .map(({ gameId: e }) => e)
      .filter((e) => s[e])
      .sort((e, t) => (c[t] ?? 0) - (c[e] ?? 0));
  for (let e of i) s[e] && !l.includes(e) && (c[e] ?? 0) > 0 && l.push(e);
  let [u, d] = (0, G.useState)(o),
    f = u && l.includes(u) ? u : l[0];
  return f
    ? (0, K.jsxs)(`div`, {
        className: `player-games-tab`,
        children: [
          (0, K.jsxs)(`section`, {
            className: `profile-panel`,
            "aria-labelledby": `player-game-title`,
            children: [
              (0, K.jsx)(`ul`, {
                className: `player-picker`,
                "aria-label": `Chọn game`,
                children: l.map((e) =>
                  (0, K.jsx)(
                    `li`,
                    {
                      children: (0, K.jsx)(`button`, {
                        type: `button`,
                        className: `player-picker-game`,
                        "aria-pressed": e === f,
                        "aria-label": t[e].title,
                        title: t[e].title,
                        onClick: () => d(e),
                        children: (0, K.jsx)(`img`, { src: s[e].src, alt: `` }),
                      }),
                    },
                    e,
                  ),
                ),
              }),
              (0, K.jsx)(ze, { gameId: f, profile: e }, f),
            ],
          }),
          n || r
            ? (0, K.jsx)(
                Te,
                { gameId: f, profile: e, own: n, ...(a ? { onOpenPlayer: a } : {}) },
                `${e.username}-${f}`,
              )
            : (0, K.jsx)(`p`, {
                className: `player-games-note`,
                children: `Đăng nhập để xem lịch sử đấu.`,
              }),
        ],
      })
    : (0, K.jsx)(`section`, {
        className: `profile-panel`,
        children: (0, K.jsx)(`p`, {
          className: `player-message`,
          children: e.historyHidden ? `Người chơi đã ẩn lịch sử đấu.` : `Chưa chơi game nào.`,
        }),
      });
}
var Le = Object.fromEntries(Object.entries(c).map(([e, t]) => [e, (0, G.lazy)(t)]));
function Re({ gameId: e, username: t }) {
  let n = Le[e];
  return n
    ? (0, K.jsx)(G.Suspense, { fallback: null, children: (0, K.jsx)(n, { username: t }) })
    : null;
}
function ze({ gameId: e, profile: n }) {
  let i = n.levels?.[e] ?? 0,
    a = M(i),
    o = n.playSeconds?.[e] ?? 0,
    c = n.stats?.[e],
    l = r(e) ? n.ratings?.[e] : void 0,
    u = c?.wins ?? 0,
    f = c?.losses ?? 0,
    p = c?.draws ?? 0,
    m = u + f + p,
    h = a.needed === 0,
    g = m === 0,
    _ = [
      { label: `Thắng`, value: u, tone: `won` },
      { label: `Hòa`, value: p, tone: `drew` },
      { label: `Thua`, value: f, tone: `lost` },
    ],
    v = [
      { label: `Số trận`, value: String(c?.matches ?? 0) },
      { label: `Giờ chơi`, value: o > 0 ? ie(o) : `...` },
      { label: `Thoát giữa trận`, value: String(c?.left ?? 0) },
      ...(l ? [{ label: `Xếp hạng`, value: `${d(l.rating)} (đỉnh ${Math.round(l.peak)})` }] : []),
    ];
  return (0, K.jsxs)(`div`, {
    className: `player-facts-wrap`,
    children: [
      (0, K.jsxs)(`header`, {
        className: `player-game-head`,
        children: [
          (0, K.jsx)(`img`, { className: `player-game-icon`, src: s[e].src, alt: `` }),
          (0, K.jsx)(`h2`, {
            id: `player-game-title`,
            className: `player-game-name`,
            children: t[e].title,
          }),
          i > 0 &&
            (0, K.jsxs)(`p`, {
              className: `player-game-level`,
              title: h ? `${i} XP` : `${a.into}/${a.needed} XP`,
              children: [
                `Cấp `,
                a.level,
                (0, K.jsx)(`span`, {
                  className: `player-game-xp`,
                  role: `img`,
                  "aria-label": h ? `${i} XP` : `${a.into}/${a.needed} XP`,
                  children: (0, K.jsx)(`span`, {
                    style: { width: `${h ? 100 : Math.round((a.into / a.needed) * 100)}%` },
                  }),
                }),
              ],
            }),
        ],
      }),
      (0, K.jsxs)(`div`, {
        className: `player-summary`,
        children: [
          (0, K.jsxs)(`div`, {
            className: `player-record`,
            children: [
              (0, K.jsxs)(`p`, {
                className: `player-record-rate`,
                children: [
                  (0, K.jsx)(`strong`, { children: g ? `...` : `${Math.round((u / m) * 100)}%` }),
                  (0, K.jsx)(`span`, { children: `tỉ lệ thắng` }),
                ],
              }),
              (0, K.jsx)(`div`, {
                className: `player-share`,
                role: `img`,
                "aria-label": g ? `Chưa có kết quả` : `Thắng ${u}, hòa ${p}, thua ${f}`,
                children: g
                  ? (0, K.jsx)(`i`, { "data-tone": `none`, style: { flex: 1 } })
                  : _.map(
                      ({ tone: e, value: t }) =>
                        t > 0 && (0, K.jsx)(`i`, { "data-tone": e, style: { flex: t } }, e),
                    ),
              }),
              (0, K.jsx)(`ul`, {
                className: `player-record-counts`,
                children: _.map(({ label: e, value: t, tone: n }) =>
                  (0, K.jsxs)(
                    `li`,
                    {
                      "data-tone": n,
                      children: [(0, K.jsx)(`b`, { children: g ? `...` : t }), ` `, e],
                    },
                    n,
                  ),
                ),
              }),
            ],
          }),
          (0, K.jsxs)(`div`, {
            className: `player-sheet`,
            children: [
              (0, K.jsx)(`dl`, {
                className: `player-sheet-facts`,
                children: v.map(({ label: e, value: t }) =>
                  (0, K.jsxs)(
                    `div`,
                    {
                      className: `player-fact`,
                      children: [
                        (0, K.jsx)(`dt`, { children: e }),
                        (0, K.jsx)(`dd`, { children: t }),
                      ],
                    },
                    e,
                  ),
                ),
              }),
              (0, K.jsx)(Re, { gameId: e, username: n.username }),
            ],
          }),
        ],
      }),
      g &&
        c &&
        c.matches > 0 &&
        (0, K.jsx)(`p`, {
          className: `player-games-note`,
          children: `Game này chưa ghi kết quả cho những trận đã chơi.`,
        }),
    ],
  });
}
function Be({ levels: e, playSeconds: n = {}, games: r, onOpenGame: a }) {
  let [o, c] = (0, G.useState)(!1),
    l = new Map(r.map(({ gameId: e, lastPlayedAt: t }) => [e, t])),
    u = se(i).filter((e) => s[e]),
    d = u
      .filter((t) => (e[t] ?? 0) > 0 || l.has(t))
      .map((t) => {
        let r = e[t] ?? 0;
        return {
          gameId: t,
          xp: r,
          seconds: n[t] ?? 0,
          ...M(r),
          ...(r > 0 ? {} : { level: 0 }),
          lastPlayedAt: l.get(t) ?? null,
        };
      })
      .sort((e, t) => t.xp - e.xp || (t.lastPlayedAt ?? ``).localeCompare(e.lastPlayedAt ?? ``)),
    f = u.filter((e) => !d.some((t) => t.gameId === e)),
    p = (e) => (e.needed === 0 ? 1 : e.into / e.needed),
    m = (e) => (e.needed === 0 ? `${e.xp} XP` : `${e.into}/${e.needed} XP`),
    h = (e) => {
      if (!a) return null;
      let n = `Xem lịch sử ${t[e].title}`;
      return (0, K.jsx)(`button`, {
        type: `button`,
        className: `player-game-open`,
        "aria-label": n,
        title: n,
        onClick: () => a(e),
      });
    },
    g = [...d.map((e) => ({ played: e })), ...f.map((e) => ({ unplayed: e }))],
    _ = pe() && g.length > 16,
    v = o || !_ ? g : g.slice(0, 16);
  return (0, K.jsxs)(`section`, {
    className: `profile-panel`,
    "aria-labelledby": `player-levels-title`,
    children: [
      (0, K.jsxs)(`h2`, {
        className: `profile-panel-title player-levels-title`,
        children: [
          (0, K.jsx)(`span`, { id: `player-levels-title`, children: `Game đã chơi` }),
          (0, K.jsxs)(`span`, {
            className: `player-levels-count`,
            children: [d.length, `/`, u.length],
          }),
        ],
      }),
      (0, K.jsx)(`ul`, {
        className: `player-shelf`,
        children: v.map((e) => {
          if (`unplayed` in e)
            return (0, K.jsx)(
              `li`,
              {
                children: (0, K.jsx)(`span`, {
                  className: `player-tile is-unplayed`,
                  role: `img`,
                  "aria-label": `${t[e.unplayed].title}, chưa chơi`,
                  children: (0, K.jsx)(`span`, {
                    className: `player-tile-face`,
                    children: (0, K.jsx)(`img`, { src: s[e.unplayed].src, alt: `` }),
                  }),
                }),
              },
              e.unplayed,
            );
          let n = e.played,
            r = t[n.gameId].title;
          return (0, K.jsxs)(
            `li`,
            {
              children: [
                (0, K.jsxs)(`span`, {
                  className: `player-tile`,
                  "data-tier": de(n.level),
                  style: { "--fill": `${Math.round(p(n) * 100)}%` },
                  role: `img`,
                  "aria-label":
                    n.level > 0
                      ? `${r}, cấp ${n.level}, ${m(n)}${n.seconds > 0 ? `, ${j(n.seconds)}` : ``}`
                      : r,
                  children: [
                    (0, K.jsx)(`span`, {
                      className: `player-tile-face`,
                      children: (0, K.jsx)(`img`, { src: s[n.gameId].src, alt: `` }),
                    }),
                    n.level > 0 &&
                      (0, K.jsx)(`span`, { className: `player-tile-level`, children: n.level }),
                  ],
                }),
                h(n.gameId),
              ],
            },
            n.gameId,
          );
        }),
      }),
      _ &&
        (0, K.jsx)(`button`, {
          type: `button`,
          className: `player-shelf-more`,
          "aria-expanded": o,
          onClick: () => c(!o),
          children: o ? `Thu gọn` : `Xem tất cả (${g.length})`,
        }),
    ],
  });
}
var Ve = (e) => `${e.getDate()}/${e.getMonth() + 1}/${e.getFullYear()}`,
  He = [120, 90, 140, 100, 110];
function Ue({ username: t, signedIn: n, onOpenPlayer: r }) {
  let [i, a] = (0, G.useState)([]),
    [o, s] = (0, G.useState)(null),
    [c, l] = (0, G.useState)({ cursor: null }),
    [u, d] = (0, G.useState)(`loading`);
  (0, G.useEffect)(() => {
    if (!n) return;
    let e = new AbortController();
    return (
      (c.cursor ? S(t, c.cursor, e.signal) : I(t)).then(
        (t) => {
          e.signal.aborted ||
            (a((e) => (c.cursor ? [...e, ...t.likers] : t.likers)), s(t.nextCursor), d(`ready`));
        },
        () => {
          e.signal.aborted || d(`error`);
        },
      ),
      () => e.abort()
    );
  }, [t, n, c]);
  let f = (e) => {
    (d(`loading`), l({ cursor: e }));
  };
  if (!n)
    return (0, K.jsx)(`p`, {
      className: `player-message`,
      children: `Đăng nhập để xem ai đã thích.`,
    });
  let p = u === `loading` && i.length === 0;
  return (0, K.jsxs)(K.Fragment, {
    children: [
      u === `ready` &&
        i.length === 0 &&
        (0, K.jsx)(`p`, { className: `player-message`, children: `Chưa có ai thích.` }),
      (p || i.length > 0) &&
        (0, K.jsxs)(`div`, {
          className: `friend-list`,
          "data-kind": `likes`,
          children: [
            (0, K.jsxs)(`div`, {
              className: `friend-row friend-head`,
              "aria-hidden": `true`,
              children: [
                (0, K.jsx)(`span`, { children: `Người chơi` }),
                (0, K.jsx)(`span`, { className: `friend-since`, children: `Thích từ` }),
                (0, K.jsxs)(`span`, {
                  className: `friend-mark`,
                  children: [
                    (0, K.jsx)(`img`, {
                      className: `friend-mark-icon`,
                      src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAAJCAYAAADpeqZqAAAAWElEQVR4nGNgIAB8Zr/4D8LIYkz4FEw78QvORhZnwqdg2+V3WG2Ha9qGRcGWVAlGbGyC7mfAArDrRgIgZyO7AmQjWBO6BLqTMEIPlwZsimGABZcGbDbCAACNYUGSSFN+DwAAAABJRU5ErkJggg==`,
                      alt: ``,
                      width: 13,
                      height: 9,
                    }),
                    (0, K.jsx)(`span`, { className: `friend-head-word`, children: `Bạn bè` }),
                  ],
                }),
              ],
            }),
            (0, K.jsxs)(`ul`, {
              ...(p ? { role: `status`, "aria-label": `Đang tải người đã thích` } : {}),
              children: [
                p &&
                  He.map((e) =>
                    (0, K.jsxs)(
                      `li`,
                      {
                        className: `friend-row friend-skeleton`,
                        "aria-hidden": `true`,
                        children: [
                          (0, K.jsxs)(`span`, {
                            className: `friend-who`,
                            children: [
                              (0, K.jsx)(`i`, { className: `match-bone friend-avatar` }),
                              (0, K.jsx)(`i`, { className: `match-bone`, style: { width: e } }),
                            ],
                          }),
                          (0, K.jsx)(`span`, {
                            className: `friend-since`,
                            children: (0, K.jsx)(`i`, {
                              className: `match-bone`,
                              style: { width: 64 },
                            }),
                          }),
                          (0, K.jsx)(`span`, {
                            className: `friend-mark`,
                            children: (0, K.jsx)(`i`, {
                              className: `match-bone`,
                              style: { width: 16 },
                            }),
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                i.map((t) => {
                  let n = new Date(t.since),
                    i = (0, K.jsxs)(K.Fragment, {
                      children: [
                        (0, K.jsx)(R, {
                          className: `friend-avatar`,
                          seed: t.avatar ?? t.username,
                          fallback: e(t).replace(`@`, ``).charAt(0).toUpperCase(),
                        }),
                        (0, K.jsxs)(`span`, {
                          className: `friend-name`,
                          children: [
                            (0, K.jsx)(`b`, { children: e(t) }),
                            t.displayName.trim() &&
                              (0, K.jsxs)(`small`, { children: [`@`, t.username] }),
                          ],
                        }),
                      ],
                    });
                  return (0, K.jsxs)(
                    `li`,
                    {
                      className: `friend-row`,
                      children: [
                        r
                          ? (0, K.jsx)(`button`, {
                              type: `button`,
                              className: `friend-who`,
                              onClick: () => r(t.username),
                              children: i,
                            })
                          : (0, K.jsx)(`span`, { className: `friend-who`, children: i }),
                        (0, K.jsx)(`span`, {
                          className: `friend-since`,
                          title: `Thích từ ${Ve(n)}`,
                          children: Ve(n),
                        }),
                        (0, K.jsx)(`span`, {
                          className: `friend-mark`,
                          children: t.friend
                            ? (0, K.jsx)(`span`, {
                                role: `img`,
                                "aria-label": `Bạn bè`,
                                title: `Bạn bè`,
                                children: (0, K.jsx)(`img`, {
                                  className: `friend-mark-icon`,
                                  src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAAJCAYAAADpeqZqAAAAWElEQVR4nGNgIAB8Zr/4D8LIYkz4FEw78QvORhZnwqdg2+V3WG2Ha9qGRcGWVAlGbGyC7mfAArDrRgIgZyO7AmQjWBO6BLqTMEIPlwZsimGABZcGbDbCAACNYUGSSFN+DwAAAABJRU5ErkJggg==`,
                                  alt: ``,
                                  width: 26,
                                  height: 18,
                                }),
                              })
                            : (0, K.jsx)(`span`, {
                                "aria-label": `Không phải bạn bè`,
                                children: `-`,
                              }),
                        }),
                      ],
                    },
                    t.username,
                  );
                }),
              ],
            }),
          ],
        }),
      u === `error` &&
        (0, K.jsxs)(`div`, {
          className: `friend-more`,
          children: [
            (0, K.jsx)(`p`, {
              className: `player-message`,
              children: `Không tải được danh sách. Hãy thử lại.`,
            }),
            (0, K.jsx)(`button`, {
              type: `button`,
              className: `profile-btn`,
              onClick: () => f(c.cursor),
              children: `Thử lại`,
            }),
          ],
        }),
      u !== `error` &&
        o &&
        (0, K.jsx)(`div`, {
          className: `friend-more`,
          children: (0, K.jsx)(`button`, {
            type: `button`,
            className: `profile-btn`,
            disabled: u === `loading`,
            onClick: () => f(o),
            children: `Xem thêm`,
          }),
        }),
    ],
  });
}
function We({
  username: e,
  initialLikes: t,
  viewerState: n,
  liked: r,
  onSignIn: i,
  onOpen: a,
  onCountChange: o,
}) {
  let [s, c] = (0, G.useState)(t),
    [l, u] = (0, G.useState)(null),
    [d, f] = (0, G.useState)(!1),
    [p, m] = (0, G.useState)(!1),
    [h, g] = (0, G.useState)(null),
    _ = l ?? r ?? !1,
    y = n === `own`;
  async function b() {
    if (n === `guest`) {
      g(`Bạn cần đăng nhập.`);
      return;
    }
    let t = !_,
      r = { likes: s, pressed: l };
    (u(t), c(s + (t ? 1 : -1)), m(!1), f(!0));
    try {
      let n = await x(e, t);
      (u(n.liked), c(n.likes), le(e), o?.(n.likes));
    } catch {
      (u(r.pressed), c(r.likes), m(!0));
    } finally {
      f(!1);
    }
  }
  return (0, K.jsxs)(`div`, {
    className: `player-likes`,
    children: [
      (0, K.jsxs)(`div`, {
        className: `player-seg`,
        children: [
          !y &&
            (0, K.jsxs)(`button`, {
              type: `button`,
              className: `profile-btn player-like${_ ? ` is-liked profile-btn--pressed` : ``}`,
              "aria-label": `Thích`,
              "aria-pressed": _,
              disabled: d || (n === `other` && r === null),
              onClick: () => void b(),
              children: [
                (0, K.jsx)(`img`, {
                  src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAOUlEQVR4nGNgIBb875r2H4SRxR7Zhf8HYRQFIAwThCmAK0QXwIaJU4TNeAwF6A7FqQCbQrzBgU0BAIUAdH1OJeqAAAAAAElFTkSuQmCC`,
                  alt: ``,
                  width: 18,
                  height: 18,
                }),
                _ ? `Đã thích` : `Thích`,
              ],
            }),
          (0, K.jsx)(`button`, {
            type: `button`,
            className: `player-seg-count`,
            "aria-label": `${s} người thích`,
            title: y ? void 0 : `${s} người thích`,
            onPointerEnter: () => n !== `guest` && H(e),
            onFocus: () => n !== `guest` && H(e),
            onClick: () => {
              n === `guest` ? g(`Bạn cần đăng nhập.`) : a();
            },
            children: y
              ? (0, K.jsxs)(K.Fragment, {
                  children: [
                    (0, K.jsx)(`img`, { src: v, alt: ``, width: 18, height: 18 }),
                    s,
                    ` người thích`,
                  ],
                })
              : s,
          }),
        ],
      }),
      p &&
        (0, K.jsx)(`span`, {
          className: `player-likes-error`,
          role: `status`,
          children: `Không thích được. Hãy thử lại.`,
        }),
      (0, K.jsx)(z, {
        open: h !== null,
        message: h ?? ``,
        onClose: () => g(null),
        onSignIn: i ?? null,
        onSignedIn: () => g(null),
      }),
    ],
  });
}
function Ge({ gameId: e, children: n, onOpen: r }) {
  let i = t[e].title,
    a = s[e],
    o = (0, K.jsxs)(K.Fragment, {
      children: [
        a
          ? (0, K.jsx)(`img`, { src: a.src, alt: ``, width: 32, height: 32 })
          : (0, K.jsx)(`span`, { className: `game-row-letter`, children: i.charAt(0) }),
        (0, K.jsx)(`span`, { className: `game-row-name`, children: i }),
        n,
      ],
    });
  return r
    ? (0, K.jsx)(`li`, {
        children: (0, K.jsx)(`button`, {
          type: `button`,
          className: `game-row game-row-btn`,
          title: `Xem lịch sử ${i}`,
          onClick: () => r(e),
          children: o,
        }),
      })
    : (0, K.jsx)(`li`, { className: `game-row`, children: o });
}
var Ke = 5,
  qe = 864e5,
  Je = (e) => `${e.getDate()}/${e.getMonth() + 1}/${e.getFullYear()}`;
function Ye(e, t) {
  let n = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime(),
    r = Math.round((n(t) - n(e)) / qe);
  return r <= 0
    ? `Hôm nay`
    : r === 1
      ? `Hôm qua`
      : r < 7
        ? `${r} ngày trước`
        : r < 30
          ? `${Math.floor(r / 7)} tuần trước`
          : r < 365
            ? `${Math.floor(r / 30)} tháng trước`
            : Je(e);
}
function Xe({ games: e, onOpenGame: t }) {
  if (e.length === 0) return null;
  let n = new Date();
  return (0, K.jsxs)(`section`, {
    className: `profile-panel`,
    "aria-labelledby": `player-activity-title`,
    children: [
      (0, K.jsx)(`h2`, {
        id: `player-activity-title`,
        className: `profile-panel-title`,
        children: `Hoạt động gần nhất`,
      }),
      (0, K.jsx)(`ul`, {
        className: `game-rows`,
        children: e.slice(0, Ke).map(({ gameId: e, lastPlayedAt: r }) => {
          let i = new Date(r);
          return (0, K.jsx)(
            Ge,
            {
              gameId: e,
              ...(t ? { onOpen: t } : {}),
              children: (0, K.jsx)(`time`, {
                className: `game-row-meta`,
                dateTime: r,
                title: Je(i),
                children: Ye(i, n),
              }),
            },
            e,
          );
        }),
      }),
    ],
  });
}
function Ze({ games: e, onOpenGame: t }) {
  return (0, K.jsxs)(`section`, {
    className: `profile-panel`,
    "aria-labelledby": `player-shared-title`,
    children: [
      (0, K.jsx)(`h2`, {
        id: `player-shared-title`,
        className: `profile-panel-title`,
        children: `Đã chơi cùng bạn`,
      }),
      e.length === 0
        ? (0, K.jsx)(`p`, {
            className: `player-message`,
            children: `Hai bạn chưa chơi chung trận nào.`,
          })
        : (0, K.jsx)(`ul`, {
            className: `game-rows`,
            children: e.map(({ gameId: e, matches: n }) =>
              (0, K.jsx)(
                Ge,
                {
                  gameId: e,
                  ...(t ? { onOpen: t } : {}),
                  children: (0, K.jsxs)(`span`, {
                    className: `game-row-meta`,
                    children: [n, ` trận`],
                  }),
                },
                e,
              ),
            ),
          }),
    ],
  });
}
function Qe({ gameId: e, xp: n }) {
  return (0, K.jsxs)(K.Fragment, {
    children: [
      (0, K.jsx)(`img`, { src: s[e].src, alt: ``, width: 32, height: 32 }),
      (0, K.jsx)(`span`, { children: t[e].title }),
      (0, K.jsx)(N, { level: B(n) }),
    ],
  });
}
function $e({ games: e, levels: n, value: r, onChange: i }) {
  let [a, o] = (0, G.useState)(!1),
    s = (0, G.useRef)(null);
  return (
    (0, G.useEffect)(() => {
      if (!a) return;
      let e = (e) => {
          s.current?.contains(e.target) || o(!1);
        },
        t = (e) => {
          e.key === `Escape` && (e.stopPropagation(), o(!1));
        };
      return (
        document.addEventListener(`pointerdown`, e),
        document.addEventListener(`keydown`, t, !0),
        () => {
          (document.removeEventListener(`pointerdown`, e),
            document.removeEventListener(`keydown`, t, !0));
        }
      );
    }, [a]),
    (0, K.jsxs)(`div`, {
      ref: s,
      className: `player-zoom-pick`,
      children: [
        (0, K.jsxs)(`button`, {
          type: `button`,
          className: `player-zoom-best`,
          "aria-haspopup": `listbox`,
          "aria-expanded": a,
          "aria-label": r ? `Đổi game hiển thị, đang chọn ${t[r].title}` : `Chọn game hiển thị`,
          "data-empty": !r || void 0,
          onClick: () => o((e) => !e),
          children: [
            r
              ? (0, K.jsx)(Qe, { gameId: r, xp: n[r] })
              : (0, K.jsx)(`span`, { children: `Chọn game hiển thị` }),
            (0, K.jsx)(`span`, { className: `player-zoom-caret`, "aria-hidden": `true` }),
          ],
        }),
        a &&
          (0, K.jsxs)(`ul`, {
            className: `player-zoom-games`,
            role: `listbox`,
            "aria-label": `Chọn game hiển thị`,
            children: [
              (0, K.jsx)(`li`, {
                children: (0, K.jsx)(`button`, {
                  type: `button`,
                  role: `option`,
                  "aria-selected": r === null,
                  className: `player-zoom-best`,
                  "data-empty": !0,
                  onClick: () => {
                    (i(null), o(!1));
                  },
                  children: `Không hiện game`,
                }),
              }),
              e.map((e) =>
                (0, K.jsx)(
                  `li`,
                  {
                    children: (0, K.jsx)(`button`, {
                      type: `button`,
                      role: `option`,
                      "aria-selected": e === r,
                      className: `player-zoom-best`,
                      onClick: () => {
                        (i(e), o(!1));
                      },
                      children: (0, K.jsx)(Qe, { gameId: e, xp: n[e] }),
                    }),
                  },
                  e,
                ),
              ),
            ],
          }),
      ],
    })
  );
}
var et = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAASklEQVR4nL2TSQoAMAgDTfD/X07vpaKgNkdxmRA0awqvoiSVhgGwS+DZhYzQ70LUGC2kTVpAAXmcgKspVKzQfhJgPUYVf2CUoK0DEx0cIPa5iz8AAAAASUVORK5CYII=`,
  tt = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAS0lEQVR4nK2R4QoAMASEnfd/ZyvZkoStfb/QOVeIGsTYPXdiCnW5cIWYo4RIadZUYCATANB5BtMrMoxUGkQjjTtZOmIA//7gr/hLC0PtT8OxaMe6AAAAAElFTkSuQmCC`,
  nt = [`#9aa3b5`, `#6fbf8a`, `#6aa8f0`, `#b98af0`, `#ffd24a`],
  Y = `"Dau Tri Sans", system-ui, sans-serif`,
  X = 3,
  Z = 320,
  rt = 24,
  Q = 368,
  it = 14;
function at(e) {
  let t = new Image();
  return ((t.src = e), t.decode().then(() => t));
}
function ot(e, t, n) {
  let r = [];
  for (let i of t.split(`
`)) {
    let t = ``;
    for (let a of i.split(` `)) {
      let i = t ? `${t} ${a}` : a;
      t && e.measureText(i).width > n ? (r.push(t), (t = a)) : (t = i);
    }
    r.push(t);
  }
  return r;
}
var st = 28;
function ct(e, t, n, r, i, a, o) {
  ((e.fillStyle = o),
    e.fillRect(t + a, n, r - 2 * a, a),
    e.fillRect(t + a, n + i - a, r - 2 * a, a),
    e.fillRect(t, n + a, a, i - 2 * a),
    e.fillRect(t + r - a, n + a, a, i - 2 * a));
}
function lt(e, t) {
  return ((e.fillStyle = `#12151f`), (e.fillStyle = t), e.fillStyle);
}
function ut(e, t, n) {
  let r = n + 56,
    i = (n, r) => lt(e, `color-mix(in srgb, ${t} ${n}%, ${r})`);
  ((e.fillStyle = i(22, `#0b0d14`)),
    e.fillRect(0, 0, 424, r),
    (e.fillStyle = `rgb(255 255 255 / 5%)`));
  for (let t = 6; t < r; t += 12) for (let n = 6; n < 424; n += 12) e.fillRect(n, t, 2, 2);
  ((e.fillStyle = `rgb(0 0 0 / 55%)`),
    e.fillRect(34, 34, Q, n),
    ct(e, 25, 25, 374, n + 6, 3, i(70, `#ffffff`)));
}
async function dt(e) {
  await Promise.all([
    document.fonts.load(`700 21px ${Y}`),
    document.fonts.load(`600 15px ${Y}`),
  ]).catch(() => void 0);
  let [t, n, r] = await Promise.all([
      F(e.avatar),
      e.best ? at(e.best.icon).catch(() => null) : null,
      at(ge).catch(() => null),
    ]),
    i = nt[e.best?.tier ?? 0] ?? nt[0],
    a = document.createElement(`canvas`),
    o = a.getContext(`2d`);
  if (!o) throw Error(`Canvas unavailable`);
  let s = `400 15px ${Y}`;
  o.font = s;
  let c = e.bio ? ot(o, e.bio, 260) : [],
    l = c.length ? c.length * 22 + 12 : 0,
    u = 402 + (l ? it + l : 0) + (e.best ? 46 : 0) + 34;
  ((a.width = 424 * X), (a.height = (u + 56) * X), o.scale(X, X), (o.imageSmoothingEnabled = !1));
  let d = e.tint ?? `#3a4466`;
  (ut(o, d, u), o.translate(st, st));
  let f = d,
    p = (e) => `color-mix(in srgb, ${f} ${e}%, #12151f)`,
    m = (25 * Math.PI) / 180,
    h = (Math.abs(Q * Math.cos(m)) + Math.abs(u * Math.sin(m))) / 2,
    g = Math.cos(m) * h,
    _ = Math.sin(m) * h,
    v = o.createLinearGradient(Q / 2 - g, u / 2 - _, Q / 2 + g, u / 2 + _),
    y = (e) => ((o.fillStyle = `#12151f`), (o.fillStyle = e), o.fillStyle);
  (v.addColorStop(0, y(p(38))),
    v.addColorStop(0.55, y(p(12))),
    v.addColorStop(1, `#161926`),
    (o.fillStyle = v),
    o.fillRect(0, 0, Q, u));
  let b = 20;
  ((o.textBaseline = `top`),
    (o.textAlign = `left`),
    (o.fillStyle = `#ececf2`),
    (o.font = `700 21.6px ${Y}`),
    o.fillText(e.name, rt, b, 210),
    e.handle &&
      ((o.fillStyle = `#d6d9e6`),
      (o.font = `600 14.4px ${Y}`),
      o.fillText(`@${e.handle}`, rt, b + 28, Z)),
    (o.font = `400 12.8px ${Y}`));
  let x = o.measureText(e.joined),
    S = 344 - x.width,
    C = b + 4,
    w = C + (x.actualBoundingBoxDescent - x.actualBoundingBoxAscent) / 2;
  (r && o.drawImage(r, S - 20, Math.round(w - 8.5), 16, 16),
    (o.fillStyle = `#aeb2c6`),
    o.fillText(e.joined, S, C),
    (b += 62));
  let T = Math.sqrt(t.length),
    E = Z / T;
  if (
    (t.forEach((e, t) => {
      ((o.fillStyle = `#${e}`),
        o.fillRect(rt + (t % T) * E, b + Math.floor(t / T) * E, E + 0.5, E + 0.5));
    }),
    (b += Z),
    (o.textAlign = `center`),
    c.length &&
      ((b += it),
      (o.fillStyle = `#6e7391`),
      (o.font = `700 32px Georgia, serif`),
      (o.textAlign = `left`),
      o.fillText(`“`, 28, b),
      (o.textAlign = `right`),
      o.fillText(`”`, 340, b + l - 24),
      (o.textAlign = `center`),
      (o.fillStyle = `#ececf2`),
      (o.font = s),
      c.forEach((e, t) => o.fillText(e, Q / 2, b + 6 + t * 22)),
      (b += l)),
    (o.textBaseline = `middle`),
    e.best)
  ) {
    b += it;
    let t = e.best.title,
      r = `Lv. ${e.best.level}`;
    o.font = `700 12.5px ${Y}`;
    let a = o.measureText(r).width;
    o.font = `600 16px ${Y}`;
    let s = o.measureText(t).width,
      c = (Q - (40 + s + 8 + a)) / 2;
    (n && o.drawImage(n, c, b, 32, 32),
      (o.textAlign = `left`),
      (o.fillStyle = `#ececf2`),
      o.fillText(t, c + 40, b + 16),
      (o.fillStyle = i),
      (o.font = `700 12.5px ${Y}`),
      o.fillText(r, c + 40 + s + 8, b + 17),
      (b += 32));
  }
  return (
    (o.textAlign = `center`),
    (o.textBaseline = `alphabetic`),
    (o.fillStyle = `#8a8fa3`),
    (o.font = `400 10.9px ${Y}`),
    o.fillText(e.url, Q / 2, u - 9, Z),
    new Promise((e, t) => a.toBlob((n) => (n ? e(n) : t(Error(`No image`))), `image/png`))
  );
}
var ft = 1400;
function pt() {
  try {
    return (
      typeof navigator.canShare == `function` &&
      navigator.canShare({ files: [new File([``], `x.png`, { type: `image/png` })] })
    );
  } catch {
    return !1;
  }
}
function mt() {
  return typeof ClipboardItem == `function` && typeof navigator.clipboard?.write == `function`;
}
function ht(e, t) {
  let n = URL.createObjectURL(e),
    r = document.createElement(`a`);
  ((r.href = n), (r.download = t), r.click(), window.setTimeout(() => URL.revokeObjectURL(n), 1e3));
}
function gt() {
  return (window.matchMedia?.(`(pointer: coarse)`).matches ?? !1) && pt()
    ? [`share`]
    : y()
      ? [`link`]
      : mt()
        ? [`copy`, `download`]
        : [`download`];
}
var _t = {
    share: `Chia sẻ ảnh thẻ`,
    copy: `Sao chép ảnh thẻ`,
    download: `Tải ảnh thẻ`,
    link: `Chia sẻ link trang`,
  },
  vt = { share: tt, copy: et, download: ae, link: tt };
function yt({ card: e, href: t, fileName: n }) {
  let [r] = (0, G.useState)(gt),
    [i, a] = (0, G.useState)(null),
    [o, s] = (0, G.useState)(!1),
    [c, l] = (0, G.useState)(``);
  (0, G.useEffect)(() => {
    if (!i) return;
    let e = window.setTimeout(() => a(null), ft);
    return () => window.clearTimeout(e);
  }, [i]);
  let u = (e, t) => {
      (a(e), l(t), P(`copy`));
    },
    d = async (r) => {
      if (!o) {
        s(!0);
        try {
          if (r === `link`) (await me(t, e.name)) && u(r, `Đã chia sẻ link`);
          else if (r === `copy`) {
            let t = dt(e);
            try {
              (await navigator.clipboard.write([new ClipboardItem({ "image/png": t })]),
                u(r, `Đã sao chép ảnh`));
            } catch {
              (ht(await t, n), u(`download`, `Đã tải ảnh`));
            }
          } else {
            let i = await dt(e);
            if (r === `share`) {
              let e = new File([i], n, { type: `image/png` });
              await navigator.share({ files: [e], text: t }).then(
                () => u(r, `Đã chia sẻ ảnh`),
                () => void 0,
              );
            } else (ht(i, n), u(r, `Đã tải ảnh`));
          }
        } catch {
          l(`Không tạo được ảnh. Hãy thử lại.`);
        } finally {
          s(!1);
        }
      }
    };
  return (0, K.jsxs)(`div`, {
    className: `player-zoom-share`,
    children: [
      r.map((e) =>
        (0, K.jsx)(
          `button`,
          {
            type: `button`,
            className: `player-zoom-action`,
            "data-sfx": `none`,
            "data-done": i === e || void 0,
            title: _t[e],
            "aria-label": _t[e],
            disabled: o,
            onClick: () => void d(e),
            children:
              i === e
                ? (0, K.jsx)(h, {})
                : (0, K.jsx)(p, {
                    src: vt[e],
                    size: e === `share` || e === `link` ? 12 : 16,
                    pixelated: !0,
                  }),
          },
          e,
        ),
      ),
      (0, K.jsx)(`span`, { className: `player-zoom-sr`, "aria-live": `polite`, children: c }),
    ],
  });
}
async function bt(e) {
  let t = await w(`badges`, e ? { signal: e } : void 0);
  return Array.isArray(t?.badges) ? t.badges : [];
}
async function xt(e) {
  let { badges: t } = await w(`badges/showcase`, {
    method: `PUT`,
    headers: { "Content-Type": `application/json` },
    body: JSON.stringify({ badgeIds: e }),
  });
  return t;
}
var St = (e) => {
  let t = new Date(e);
  return `${t.getDate()}/${t.getMonth() + 1}/${t.getFullYear()}`;
};
function Ct({ badgeId: e, tier: t, size: n }) {
  let r = A(e, t);
  return r
    ? (0, K.jsx)(`img`, {
        className: `badge-image`,
        src: r,
        width: n,
        height: n,
        alt: ``,
        draggable: !1,
      })
    : (0, K.jsx)(`span`, { className: `badge-image`, style: { width: n, height: n } });
}
function wt(e, t) {
  let n = o(e),
    r = a(e, t);
  return {
    title: r?.name ?? n?.name ?? ``,
    line: r && n ? `${r.note} ${n.name}` : (n?.name ?? ``),
  };
}
function Tt({ badge: e, onClose: t }) {
  let { title: n, line: r } = wt(e.badgeId, e.tier);
  return (0, K.jsx)(O, {
    open: !0,
    onClose: t,
    label: n,
    size: `sm`,
    closeButton: !0,
    children: (0, K.jsxs)(`div`, {
      className: `badge-details`,
      children: [
        (0, K.jsx)(Ct, { badgeId: e.badgeId, tier: e.tier, size: 128 }),
        (0, K.jsx)(`h2`, { className: `badge-details-title`, children: n }),
        (0, K.jsx)(`p`, { className: `badge-details-line`, children: r }),
        (0, K.jsxs)(`dl`, {
          className: `badge-details-facts`,
          children: [
            (0, K.jsxs)(`div`, {
              children: [
                (0, K.jsx)(`dt`, { children: `Nhận ngày` }),
                (0, K.jsx)(`dd`, { children: St(e.awardedAt) }),
              ],
            }),
            (0, K.jsxs)(`div`, {
              children: [
                (0, K.jsx)(`dt`, { children: `Số người có` }),
                (0, K.jsx)(`dd`, { children: e.holders }),
              ],
            }),
          ],
        }),
        (0, K.jsx)(`p`, { className: `badge-details-how`, children: o(e.badgeId)?.howTo }),
      ],
    }),
  });
}
function Et({ owned: e, onClose: t, onSaved: r }) {
  let [i, a] = (0, G.useState)(e.find(({ slot: e }) => e === 1)?.badgeId ?? null),
    [o, s] = (0, G.useState)(!1),
    c = n(e, ({ badgeId: e }) => e),
    [l, u] = (0, G.useState)(!1),
    d = async () => {
      (s(!0), u(!1));
      try {
        r(await xt(i ? [i] : []));
      } catch {
        (u(!0), s(!1));
      }
    },
    f = (e, t) =>
      (0, K.jsxs)(
        `label`,
        {
          className: `badge-option${i === e ? ` is-picked` : ``}`,
          children: [
            (0, K.jsx)(`input`, {
              type: `radio`,
              name: `badge-showcase`,
              checked: i === e,
              onChange: () => a(e),
            }),
            t,
          ],
        },
        e ?? `none`,
      );
  return (0, K.jsxs)(O, {
    open: !0,
    onClose: t,
    label: `Chọn huy hiệu để khoe`,
    title: `Chọn huy hiệu để khoe`,
    size: `sm`,
    closeOnOutsideClick: !1,
    footer: (0, K.jsxs)(`div`, {
      className: `modal-actions`,
      children: [
        (0, K.jsx)(`button`, {
          type: `button`,
          className: `btn`,
          onClick: t,
          disabled: o,
          children: `Huỷ`,
        }),
        (0, K.jsx)(`button`, {
          type: `button`,
          className: `btn btn--primary`,
          onClick: () => void d(),
          disabled: o,
          children: `Lưu`,
        }),
      ],
    }),
    children: [
      (0, K.jsxs)(`div`, {
        className: `badge-options`,
        role: `radiogroup`,
        "aria-label": `Huy hiệu`,
        children: [
          c.map(({ category: e, label: t, items: n }) =>
            (0, K.jsxs)(
              G.Fragment,
              {
                children: [
                  c.length > 1 && (0, K.jsx)(`h3`, { className: `badge-group`, children: t }),
                  n.map((e) => {
                    let { title: t, line: n } = wt(e.badgeId, e.tier);
                    return f(
                      e.badgeId,
                      (0, K.jsxs)(K.Fragment, {
                        children: [
                          (0, K.jsx)(Ct, { badgeId: e.badgeId, tier: e.tier, size: 48 }),
                          (0, K.jsxs)(`span`, {
                            className: `badge-option-text`,
                            children: [
                              (0, K.jsx)(`b`, { children: t }),
                              (0, K.jsx)(`span`, { children: n }),
                            ],
                          }),
                        ],
                      }),
                    );
                  }),
                ],
              },
              e,
            ),
          ),
          c.length > 1 && (0, K.jsx)(`hr`, { className: `badge-group-end` }),
          f(
            null,
            (0, K.jsx)(`span`, {
              className: `badge-option-text`,
              children: (0, K.jsx)(`b`, { children: `Không hiện huy hiệu` }),
            }),
          ),
        ],
      }),
      l &&
        (0, K.jsx)(`p`, {
          className: `badge-error`,
          role: `alert`,
          children: `Không lưu được. Hãy thử lại.`,
        }),
    ],
  });
}
var Dt = [];
function Ot({ username: e, badges: t = Dt, own: n }) {
  let [r, i] = (0, G.useState)(null),
    a = r?.of === t ? r.badges : t,
    [o, s] = (0, G.useState)(null),
    [c, l] = (0, G.useState)(null),
    [u, d] = (0, G.useState)(!1);
  if (
    ((0, G.useEffect)(() => {
      if (!n) return;
      let e = new AbortController();
      return (
        bt(e.signal).then(s, () => {
          e.signal.aborted || s([]);
        }),
        () => e.abort()
      );
    }, [n, e]),
    a.length === 0 && !(n && o !== null && o.length > 0))
  )
    return null;
  let f = (n) => {
      (s(n),
        d(!1),
        T(e).then(
          (e) => i({ of: t, badges: e?.badges ?? [] }),
          () => {},
        ));
    },
    p = n && o !== null && o.length > 0;
  return (0, K.jsxs)(`section`, {
    className: `profile-panel badge-showcase`,
    "aria-labelledby": `badge-showcase-title`,
    children: [
      (0, K.jsxs)(`div`, {
        className: `badge-showcase-head`,
        children: [
          (0, K.jsx)(`h2`, {
            id: `badge-showcase-title`,
            className: `profile-panel-title`,
            children: `Huy hiệu`,
          }),
          p &&
            (0, K.jsxs)(`button`, {
              type: `button`,
              className: `badge-edit`,
              onClick: () => d(!0),
              children: [
                (0, K.jsx)(m, {
                  src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAFhJREFUOI3VkjEOACAIA4v//3NdNEFFBCftSHJtCQBfiU16Jhl4AEUEAMoNnGpgwT39aHCCXYMIvDWIwqZBBsZ8BZJcdnTgJVk/ine6IWBXPZpsPlK49hOqnBM7+sxZ9wEAAAAASUVORK5CYII=`,
                  size: 16,
                }),
                `Sửa`,
              ],
            }),
        ],
      }),
      a.map((e) => {
        let { title: t } = wt(e.badgeId, e.tier);
        return (0, K.jsxs)(
          `button`,
          {
            type: `button`,
            className: `badge-tile`,
            onClick: () => l(e),
            children: [
              (0, K.jsx)(Ct, { badgeId: e.badgeId, tier: e.tier, size: 64 }),
              (0, K.jsx)(`span`, {
                className: `badge-tile-text`,
                children: (0, K.jsx)(`b`, { children: t }),
              }),
            ],
          },
          e.badgeId,
        );
      }),
      a.length === 0 &&
        (0, K.jsx)(`p`, {
          className: `badge-showcase-empty`,
          children: `Bạn chưa chọn huy hiệu để khoe.`,
        }),
      c && (0, K.jsx)(Tt, { badge: c, onClose: () => l(null) }),
      u && o && (0, K.jsx)(Et, { owned: o, onClose: () => d(!1), onSaved: f }),
    ],
  });
}
function kt({ username: e, status: t, controller: n, onStatusChange: r, count: i }) {
  let [a, o] = (0, G.useState)(t),
    [s, c] = (0, G.useState)(!1),
    [l, u] = (0, G.useState)(null),
    [d, f] = (0, G.useState)(null),
    m = async (t) => {
      (c(!0), u(null));
      let n = await t(e);
      if ((c(!1), `error` in n)) {
        u(oe(n.error));
        return;
      }
      (n.status !== a && r?.(a, n.status), o(n.status));
    };
  return (0, K.jsxs)(`div`, {
    className: `player-friend`,
    children: [
      (0, K.jsxs)(`div`, {
        className: `player-seg`,
        children: [
          a === `none` &&
            (0, K.jsxs)(`button`, {
              type: `button`,
              className: `profile-btn profile-btn--primary player-friend-btn`,
              disabled: s,
              onClick: () => void m(n.send),
              children: [
                (0, K.jsx)(`img`, {
                  src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAJ0lEQVR42mNgAIL/SIABF8ClCIWPTRFWjdisImgSTvfgVEg9RcQAALOng317ijrdAAAAAElFTkSuQmCC`,
                  alt: ``,
                  width: 18,
                  height: 18,
                }),
                `Kết bạn`,
              ],
            }),
          a === `outgoing` &&
            (0, K.jsxs)(`button`, {
              type: `button`,
              className: `profile-btn profile-btn--pressed player-friend-btn`,
              disabled: s,
              onClick: () => f(`cancel`),
              children: [
                (0, K.jsx)(p, {
                  src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAUklEQVR4nKWR0QpAIQhDN+n/f3lBYFhcy0t7C906KwKAJKEgkpyHk0lh1rJBJvu87oBiKWMhaEHL8AyvUki+PoIvRKTdNAvd0rz87w7DUPkw3+kMAjvtciL/TQAAAABJRU5ErkJggg==`,
                  size: 12,
                  pixelated: !0,
                }),
                `Đã gửi`,
              ],
            }),
          a === `incoming` &&
            (0, K.jsxs)(`button`, {
              type: `button`,
              className: `profile-btn profile-btn--primary player-friend-btn`,
              disabled: s,
              onClick: () => void m(n.accept),
              children: [
                (0, K.jsx)(`img`, {
                  src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAJ0lEQVR42mNgAIL/SIABF8ClCIWPTRFWjdisImgSTvfgVEg9RcQAALOng317ijrdAAAAAElFTkSuQmCC`,
                  alt: ``,
                  width: 18,
                  height: 18,
                }),
                `Chấp nhận kết bạn`,
              ],
            }),
          a === `friends` &&
            (0, K.jsxs)(`button`, {
              type: `button`,
              className: `profile-btn profile-btn--pressed player-friend-btn`,
              disabled: s,
              onClick: () => f(`unfriend`),
              children: [
                (0, K.jsx)(`img`, {
                  src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAATUlEQVR4nGNkYGBgmHbi1/9tl9+BmAxbUiUYGdAAE4iAKcAFmPDKMjAweByp+A/n+Mx+AefAJDAUwDA2ExiRHQ0D6I5nIuRoohxONAAAL+0oPYHbXoAAAAAASUVORK5CYII=`,
                  alt: ``,
                  width: 18,
                  height: 18,
                }),
                `Bạn bè`,
              ],
            }),
          i,
        ],
      }),
      a === `incoming` &&
        (0, K.jsx)(`button`, {
          type: `button`,
          className: `profile-btn`,
          disabled: s,
          onClick: () => void m(n.remove),
          children: `Từ chối`,
        }),
      l && (0, K.jsx)(`p`, { className: `player-friend-error`, role: `alert`, children: l }),
      (0, K.jsx)(k, {
        open: d !== null,
        message:
          d === `cancel` ? `Huỷ lời mời kết bạn đã gửi tới @${e}?` : `Huỷ kết bạn với @${e}?`,
        confirmLabel: d === `cancel` ? `Huỷ lời mời` : `Huỷ kết bạn`,
        cancelLabel: `Giữ lại`,
        tone: `danger`,
        onConfirm: () => {
          let e = d === `cancel` ? n.remove : n.unfriend;
          (f(null), m(e));
        },
        onCancel: () => f(null),
      }),
    ],
  });
}
function At({ username: e, name: t, initiallyBlocked: n, onBlockedChange: r }) {
  let [i, a] = (0, G.useState)(n),
    [o, s] = (0, G.useState)(!1),
    [c, l] = (0, G.useState)(!1),
    [u, d] = (0, G.useState)(null),
    [f, m] = (0, G.useState)(!1),
    [h, g] = (0, G.useState)(!1),
    _ = (0, G.useRef)(null),
    v = (0, G.useRef)(null);
  (0, G.useEffect)(() => {
    if (!c) return;
    let e = (e) => {
        _.current?.contains(e.target) || l(!1);
      },
      t = (e) => {
        e.key === `Escape` && (l(!1), v.current?.focus());
      };
    return (
      document.addEventListener(`pointerdown`, e),
      document.addEventListener(`keydown`, t),
      () => {
        (document.removeEventListener(`pointerdown`, e),
          document.removeEventListener(`keydown`, t));
      }
    );
  }, [c]);
  async function y(t) {
    (d(null), s(!0), g(!1));
    try {
      let n = (await E(e, t)).blocked;
      (a(n), n !== i && r?.(n));
    } catch {
      g(!0);
    } finally {
      s(!1);
    }
  }
  return (0, K.jsxs)(K.Fragment, {
    children: [
      (0, K.jsxs)(`div`, {
        className: `player-more`,
        ref: _,
        children: [
          (0, K.jsx)(`button`, {
            type: `button`,
            ref: v,
            className: `player-more-btn`,
            "aria-label": `Chặn, báo cáo`,
            title: `Chặn, báo cáo`,
            "aria-expanded": c,
            onClick: () => l(!c),
            children: (0, K.jsx)(p, { src: re, size: 16, pixelated: !0 }),
          }),
          c &&
            (0, K.jsxs)(`div`, {
              className: `player-more-list`,
              children: [
                !i &&
                  (0, K.jsxs)(`button`, {
                    type: `button`,
                    className: `is-danger`,
                    disabled: o,
                    onClick: () => {
                      (l(!1), d(`block`));
                    },
                    children: [
                      (0, K.jsx)(p, {
                        src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAASUlEQVR42p2SORIAIAgDCf//89pYeKCC2wEhAwOyBYAxliSLoJPKR8JTk9sDgGmsm/taA/C0c8cr4rDhJt5mzezjJeefw6n6Gg0GdV/JGl8vJwAAAABJRU5ErkJggg==`,
                        size: 12,
                        pixelated: !0,
                      }),
                      `Chặn`,
                    ],
                  }),
                (0, K.jsxs)(`button`, {
                  type: `button`,
                  onClick: () => {
                    (l(!1), m(!0));
                  },
                  children: [
                    (0, K.jsx)(p, {
                      src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAPklEQVR4nGNgIAf8////P7FqGYnVwMjICFbLRKprmIhyBiPEdKI0MCIpJkrDfyjAECTGaUTZMAAaYO4n1h8AA5UcAmS8kxMAAAAASUVORK5CYII=`,
                      size: 12,
                      pixelated: !0,
                    }),
                    `Báo cáo`,
                  ],
                }),
              ],
            }),
        ],
      }),
      i &&
        (0, K.jsxs)(`button`, {
          type: `button`,
          className: `profile-btn profile-btn--pressed player-blocked`,
          title: `Bấm để bỏ chặn`,
          disabled: o,
          onClick: () => d(`unblock`),
          children: [
            (0, K.jsx)(p, {
              src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAASUlEQVR42p2SORIAIAgDCf//89pYeKCC2wEhAwOyBYAxliSLoJPKR8JTk9sDgGmsm/taA/C0c8cr4rDhJt5mzezjJeefw6n6Gg0GdV/JGl8vJwAAAABJRU5ErkJggg==`,
              size: 12,
              pixelated: !0,
            }),
            `Đã chặn`,
          ],
        }),
      h &&
        (0, K.jsx)(`span`, {
          className: `player-safety-error`,
          role: `alert`,
          children: `Chưa làm được, hãy thử lại.`,
        }),
      (0, K.jsx)(k, {
        open: u !== null,
        message:
          u === `unblock`
            ? `Bỏ chặn ${t}? Người này lại có thể chat, gọi thoại và nhắn tin với bạn.`
            : `Chặn ${t}? Bạn sẽ không nhận chat, thoại hay tin nhắn của người này, và hai bạn không còn là bạn bè.`,
        cancelLabel: `Thôi`,
        confirmLabel: u === `unblock` ? `Bỏ chặn` : `Chặn`,
        ...(u === `unblock` ? {} : { tone: `danger` }),
        onCancel: () => d(null),
        onConfirm: () => void y(u !== `unblock`),
      }),
      (0, K.jsx)(U, {
        name: f ? t : null,
        onSubmit: (t) =>
          D(e, t).then(
            ({ ok: e }) => e,
            () => !1,
          ),
        onClose: () => m(!1),
      }),
    ],
  });
}
var jt = (e) => `${e.getDate()}/${e.getMonth() + 1}/${e.getFullYear()}`,
  Mt = [120, 90, 140, 100, 110];
function Nt({ username: t, signedIn: n, onOpenPlayer: r, onUnfriend: i }) {
  let [a, o] = (0, G.useState)([]),
    [s, c] = (0, G.useState)(`loading`),
    [l, u] = (0, G.useState)(null);
  (0, G.useEffect)(() => {
    if (!n) return;
    let e = !0;
    return (
      V(t).then(
        ({ friends: t, hidden: n }) => {
          e && (o(t), c(n ? `hidden` : `ready`));
        },
        () => {
          e && c(`error`);
        },
      ),
      () => {
        e = !1;
      }
    );
  }, [t, n]);
  let d = async (e) => {
    i && (await i(e)) && o((t) => t.filter((t) => t.username !== e));
  };
  if (!n)
    return (0, K.jsx)(`p`, { className: `player-message`, children: `Đăng nhập để xem bạn bè.` });
  let f = s === `loading`;
  return (0, K.jsxs)(K.Fragment, {
    children: [
      s === `error` &&
        (0, K.jsx)(`p`, {
          className: `player-message`,
          children: `Không tải được danh sách. Hãy thử lại.`,
        }),
      s === `hidden` &&
        (0, K.jsx)(`p`, {
          className: `player-message`,
          children: `Người chơi đã ẩn danh sách bạn bè.`,
        }),
      s === `ready` &&
        a.length === 0 &&
        (0, K.jsx)(`p`, { className: `player-message`, children: `Chưa có bạn bè.` }),
      (f || a.length > 0) &&
        (0, K.jsxs)(`div`, {
          className: `friend-list`,
          "data-own": i ? !0 : void 0,
          children: [
            (0, K.jsxs)(`div`, {
              className: `friend-row friend-head`,
              "aria-hidden": `true`,
              children: [
                (0, K.jsx)(`span`, { children: `Người chơi` }),
                (0, K.jsx)(`span`, { className: `friend-since`, children: `Bạn từ` }),
                (0, K.jsxs)(`span`, {
                  className: `friend-best`,
                  children: [
                    (0, K.jsx)(p, {
                      src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAT0lEQVR4nJVRQQ4AIAhS//9nuqRrTtQ4OQKRJVIAAITAfsSlYTLaRoSHpwlZiDvbz/YwZFJVVQgsEy5mprbDyuDnsU4RO32YnxgJXdH37QDx5TP6rnTXtAAAAABJRU5ErkJggg==`,
                      size: 12,
                      pixelated: !0,
                    }),
                    (0, K.jsx)(`span`, { className: `friend-head-word`, children: `Dài nhất` }),
                  ],
                }),
                i && (0, K.jsx)(`span`, {}),
              ],
            }),
            (0, K.jsxs)(`ul`, {
              ...(f ? { role: `status`, "aria-label": `Đang tải bạn bè` } : {}),
              children: [
                f &&
                  Mt.map((e) =>
                    (0, K.jsxs)(
                      `li`,
                      {
                        className: `friend-row friend-skeleton`,
                        "aria-hidden": `true`,
                        children: [
                          (0, K.jsxs)(`span`, {
                            className: `friend-who`,
                            children: [
                              (0, K.jsx)(`i`, { className: `match-bone friend-avatar` }),
                              (0, K.jsx)(`i`, { className: `match-bone`, style: { width: e } }),
                            ],
                          }),
                          (0, K.jsx)(`span`, {
                            className: `friend-since`,
                            children: (0, K.jsx)(`i`, {
                              className: `match-bone`,
                              style: { width: 64 },
                            }),
                          }),
                          (0, K.jsx)(`span`, {
                            className: `friend-best`,
                            children: (0, K.jsx)(`i`, {
                              className: `match-bone`,
                              style: { width: 40 },
                            }),
                          }),
                          i && (0, K.jsx)(`span`, {}),
                        ],
                      },
                      e,
                    ),
                  ),
                a.map((t) => {
                  let n = new Date(t.since),
                    a = (0, K.jsxs)(K.Fragment, {
                      children: [
                        (0, K.jsx)(R, {
                          className: `friend-avatar`,
                          seed: t.avatar ?? t.username,
                          fallback: e(t).replace(`@`, ``).charAt(0).toUpperCase(),
                        }),
                        (0, K.jsxs)(`span`, {
                          className: `friend-name`,
                          children: [
                            (0, K.jsx)(`b`, { children: e(t) }),
                            t.displayName.trim() &&
                              (0, K.jsxs)(`small`, { children: [`@`, t.username] }),
                          ],
                        }),
                      ],
                    });
                  return (0, K.jsxs)(
                    `li`,
                    {
                      className: `friend-row`,
                      children: [
                        r
                          ? (0, K.jsx)(`button`, {
                              type: `button`,
                              className: `friend-who`,
                              onClick: () => r(t.username),
                              children: a,
                            })
                          : (0, K.jsx)(`span`, { className: `friend-who`, children: a }),
                        (0, K.jsx)(`span`, {
                          className: `friend-since`,
                          title: `Kết bạn từ ${jt(n)}`,
                          children: jt(n),
                        }),
                        (0, K.jsx)(`span`, {
                          className: `friend-best`,
                          "data-some": t.bestStreak > 0 || void 0,
                          title: `Chuỗi dài nhất của hai người`,
                          children: t.bestStreak > 0 ? `${t.bestStreak} ngày` : `-`,
                        }),
                        i &&
                          (0, K.jsx)(`button`, {
                            type: `button`,
                            className: `friend-remove`,
                            "aria-label": `Huỷ kết bạn với @${t.username}`,
                            title: `Huỷ kết bạn`,
                            onClick: () => u(t.username),
                            children: (0, K.jsx)(`img`, {
                              src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAN0lEQVR4nI2OQQoAMAjDUtn/v+wuG4jM0RxtsBVAZiYHSaIRGKwpqN//x1p3hUmMHrxEa7glWWzHXRv4PLtSnwAAAABJRU5ErkJggg==`,
                              alt: ``,
                              width: 18,
                              height: 18,
                            }),
                          }),
                      ],
                    },
                    t.username,
                  );
                }),
              ],
            }),
          ],
        }),
      (0, K.jsx)(k, {
        open: l !== null,
        message: `Huỷ kết bạn với @${l ?? ``}?`,
        confirmLabel: `Huỷ kết bạn`,
        cancelLabel: `Giữ lại`,
        tone: `danger`,
        onConfirm: () => {
          (l && d(l), u(null));
        },
        onCancel: () => u(null),
      }),
    ],
  });
}
function Pt({ username: e, count: t, compact: n, viewerState: r, onSignIn: i, onOpen: a }) {
  let [o, s] = (0, G.useState)(!1);
  return (0, K.jsxs)(K.Fragment, {
    children: [
      (0, K.jsx)(`button`, {
        type: `button`,
        className: `player-seg-count`,
        "aria-label": `${t} bạn bè`,
        title: n ? `${t} bạn bè` : void 0,
        onPointerEnter: () => r !== `guest` && L(e),
        onFocus: () => r !== `guest` && L(e),
        onClick: () => (r === `guest` ? s(!0) : a()),
        children: n
          ? t
          : (0, K.jsxs)(K.Fragment, {
              children: [
                (0, K.jsx)(`img`, { src: ee, alt: ``, width: 26, height: 18 }),
                t,
                ` bạn bè`,
              ],
            }),
      }),
      (0, K.jsx)(z, {
        open: o,
        message: `Bạn cần đăng nhập.`,
        onClose: () => s(!1),
        onSignIn: i ?? null,
        onSignedIn: () => s(!1),
      }),
    ],
  });
}
function Ft({ username: t, signedIn: n, onOpenPlayer: r }) {
  let [i, a] = (0, G.useState)(null);
  (0, G.useEffect)(() => {
    if (!n) return;
    let e = new AbortController();
    return (
      ce(t, e.signal).then(
        ({ streaks: e, hidden: n }) => a({ username: t, streaks: n ? `hidden` : e }),
        () => {
          e.signal.aborted || a({ username: t, streaks: null });
        },
      ),
      () => e.abort()
    );
  }, [t, n]);
  let o = i?.username === t ? i : null;
  return (0, K.jsxs)(`section`, {
    className: `profile-panel`,
    "aria-labelledby": `player-streaks-title`,
    children: [
      (0, K.jsx)(`h2`, {
        id: `player-streaks-title`,
        className: `profile-panel-title`,
        children: `Chuỗi bạn bè`,
      }),
      n
        ? o
          ? o.streaks === null
            ? (0, K.jsx)(`p`, { className: `player-message`, children: `Không tải được chuỗi.` })
            : o.streaks === `hidden`
              ? (0, K.jsx)(`p`, {
                  className: `player-message`,
                  children: `Người chơi đã ẩn danh sách bạn bè.`,
                })
              : o.streaks.length === 0
                ? (0, K.jsx)(`p`, { className: `player-message`, children: `Chưa có chuỗi nào.` })
                : (0, K.jsx)(`ul`, {
                    className: `player-streaks`,
                    children: o.streaks.map((t) =>
                      (0, K.jsxs)(
                        `li`,
                        {
                          className: `player-streak`,
                          children: [
                            (0, K.jsx)(R, {
                              className: `player-streak-avatar`,
                              seed: t.avatar ?? t.username,
                              fallback: e(t).replace(`@`, ``).charAt(0).toUpperCase(),
                            }),
                            r
                              ? (0, K.jsx)(`button`, {
                                  type: `button`,
                                  className: `player-streak-name`,
                                  onClick: () => r(t.username),
                                  children: e(t),
                                })
                              : (0, K.jsx)(`span`, {
                                  className: `player-streak-name`,
                                  children: e(t),
                                }),
                            (0, K.jsx)(fe, { streak: t.streak, long: !0 }),
                          ],
                        },
                        t.username,
                      ),
                    ),
                  })
          : null
        : (0, K.jsx)(`p`, { className: `player-message`, children: `Đăng nhập để xem chuỗi.` }),
    ],
  });
}
var $ = (e) => {
    let t = new Date(e);
    return `${t.getDate()}/${t.getMonth() + 1}/${t.getFullYear()}`;
  },
  It = l.flatMap((e) => e.games).filter(r);
function Lt(e) {
  let [t, n] = (0, G.useState)(null);
  return (
    (0, G.useEffect)(() => {
      let t = !0;
      return (
        F(e).then(
          ([r]) => {
            t && r && n({ avatar: e, color: `#${r}` });
          },
          () => {},
        ),
        () => {
          t = !1;
        }
      );
    }, [e]),
    t?.avatar === e ? t.color : null
  );
}
function Rt({
  username: e,
  viewer: t,
  onEditProfile: n,
  onEditShowcase: r,
  onOpenLeaderboard: i,
  onSignIn: a,
  onOpenPlayer: o,
  friends: s = null,
}) {
  let [c, l] = (0, G.useState)(null),
    [u, d] = (0, G.useState)(null),
    f = t?.username ?? null,
    p = `${f}/${e}`;
  ((0, G.useEffect)(() => {
    if (!f || f === e) return;
    let t = new AbortController();
    return (
      C(e, t.signal).then(
        (e) => d({ key: p, data: e }),
        () => {
          t.signal.aborted || d({ key: p, data: null });
        },
      ),
      () => t.abort()
    );
  }, [e, f, p]),
    (0, G.useEffect)(() => {
      let t = new AbortController();
      return (
        T(e, t.signal)
          .then((t) =>
            l(t ? { username: e, status: `ok`, profile: t } : { username: e, status: `missing` }),
          )
          .catch(() => {
            t.signal.aborted || l({ username: e, status: `error` });
          }),
        () => t.abort()
      );
    }, [e]));
  let m = c?.username === e ? c : null,
    h = t?.username === e,
    g = u?.key === p ? u.data : null;
  return (0, K.jsxs)(`section`, {
    className: `profile-page player-page`,
    children: [
      !m && (0, K.jsx)(`div`, { className: `player-loading`, "aria-label": `Đang tải` }),
      m?.status === `missing` &&
        (0, K.jsxs)(`p`, {
          className: `player-message`,
          children: [`Không tìm thấy người chơi @`, e, `.`],
        }),
      m?.status === `error` &&
        (0, K.jsx)(`p`, {
          className: `player-message`,
          children: `Không tải được trang. Hãy thử lại.`,
        }),
      m?.status === `ok` &&
        (0, K.jsx)(
          zt,
          {
            viewerState: f ? (h ? `own` : `other`) : `guest`,
            viewerData: g,
            ...(a === void 0 ? {} : { onSignIn: a }),
            ...(o ? { onOpenPlayer: o } : {}),
            profile:
              h && t
                ? { ...m.profile, displayName: t.displayName, avatar: t.avatar, bio: t.bio }
                : m.profile,
            ratings: m.profile.ratings ?? {},
            own: h,
            onEditProfile: n,
            ...(r ? { onEditShowcase: r } : {}),
            ...(i ? { onOpenLeaderboard: i } : {}),
            friends: s,
          },
          p,
        ),
    ],
  });
}
function zt({
  profile: n,
  ratings: r,
  own: a,
  onEditProfile: o,
  onEditShowcase: c,
  onOpenLeaderboard: l,
  viewerState: u,
  viewerData: f,
  onSignIn: h,
  onOpenPlayer: g,
  friends: v,
}) {
  let y = n.avatar ?? n.username,
    b = Lt(y),
    x = (n.displayName.trim() || n.username).charAt(0).toUpperCase(),
    [S, C] = (0, G.useState)(!1),
    w = window.location.origin + ue({ page: `player`, username: n.username }),
    T = n.levels ?? {},
    E = se(i)
      .filter((e) => s[e] && (T[e] ?? 0) > 0)
      .sort((e, t) => T[t] - T[e]),
    [D, k] = (0, G.useState)(null),
    A = D === `none` ? void 0 : D && E.includes(D) ? D : E[0],
    [j, M] = (0, G.useState)(`overview`),
    [re, N] = (0, G.useState)(null),
    ie = (e) => {
      (N(e), M(`games`));
    },
    [P, F] = (0, G.useState)(`friends`),
    [ae, oe] = (0, G.useState)(n.likes),
    I = (e) => {
      (F(e), M(`friends`));
    },
    [L, z] = (0, G.useState)(n.friends),
    [V, ce] = (0, G.useState)(null),
    le = V ?? f?.blocked ?? !1,
    H = v
      ? async (e) => {
          let t = await v.unfriend(e),
            n = `status` in t && t.status === `none`;
          return (n && z((e) => e - 1), n);
        }
      : void 0,
    U = (e) =>
      (0, K.jsx)(Pt, {
        username: n.username,
        count: L,
        compact: e,
        viewerState: u,
        ...(h === void 0 ? {} : { onSignIn: h }),
        onOpen: () => I(`friends`),
      }),
    W = It.flatMap((e) => {
      let t = r[e];
      return t === void 0 ? [] : [{ gameId: e, rating: t }];
    }),
    fe = n.showcases.find((e) => e.eventId === `christmas-2026`) ?? null;
  return (0, K.jsxs)(K.Fragment, {
    children: [
      (0, K.jsxs)(`header`, {
        className: `player-banner`,
        style: b ? { "--tint": b } : void 0,
        children: [
          a && n.emailVerified
            ? (0, K.jsx)(`button`, {
                type: `button`,
                className: `player-avatar-open`,
                "aria-label": `Phóng to avatar`,
                "aria-haspopup": `dialog`,
                onClick: () => C(!0),
                children: (0, K.jsx)(R, { className: `player-avatar`, seed: y, fallback: x }),
              })
            : (0, K.jsx)(R, { className: `player-avatar`, seed: y, fallback: x }),
          (0, K.jsx)(O, {
            open: S,
            onClose: () => C(!1),
            label: `Avatar của ${e(n)}`,
            presentation: `dialog`,
            children: (0, K.jsxs)(`div`, {
              className: `player-zoom`,
              style: b ? { "--tint": b } : void 0,
              children: [
                (0, K.jsxs)(`div`, {
                  className: `player-zoom-tools`,
                  children: [
                    (0, K.jsx)(yt, {
                      href: w,
                      fileName: `dautri-${n.username}.png`,
                      card: {
                        name: e(n),
                        handle: n.displayName.trim() ? n.username : null,
                        joined: $(n.joinedAt),
                        avatar: y,
                        bio: n.bio ?? ``,
                        tint: b,
                        best: A
                          ? { icon: s[A].src, title: t[A].title, level: B(T[A]), tier: de(B(T[A])) }
                          : null,
                        url: w.replace(/^https?:\/\//, ``),
                      },
                    }),
                    (0, K.jsx)(`button`, {
                      type: `button`,
                      className: `modal-close`,
                      "aria-label": `Đóng`,
                      onClick: () => C(!1),
                      children: `×`,
                    }),
                  ],
                }),
                (0, K.jsxs)(`div`, {
                  className: `player-zoom-card`,
                  children: [
                    (0, K.jsxs)(`header`, {
                      className: `player-zoom-head`,
                      children: [
                        (0, K.jsx)(`p`, { className: `player-zoom-name`, children: e(n) }),
                        (0, K.jsxs)(`span`, {
                          className: `player-zoom-joined`,
                          "aria-label": `Tham gia ${$(n.joinedAt)}`,
                          children: [(0, K.jsx)(m, { src: ge }), $(n.joinedAt)],
                        }),
                        n.displayName.trim() &&
                          (0, K.jsxs)(`p`, {
                            className: `player-zoom-handle`,
                            children: [`@`, n.username],
                          }),
                      ],
                    }),
                    (0, K.jsx)(R, { className: `player-zoom-picture`, seed: y, fallback: x }),
                    n.bio && (0, K.jsx)(`p`, { className: `player-zoom-bio`, children: n.bio }),
                    E.length > 0 &&
                      (0, K.jsx)($e, {
                        games: E,
                        levels: T,
                        value: A ?? null,
                        onChange: (e) => k(e ?? `none`),
                      }),
                    (0, K.jsx)(`a`, {
                      className: `player-zoom-link`,
                      href: w,
                      target: `_blank`,
                      rel: `noopener noreferrer`,
                      children: w.replace(/^https?:\/\//, ``),
                    }),
                  ],
                }),
              ],
            }),
          }),
          (0, K.jsxs)(`div`, {
            className: `player-identity`,
            children: [
              (0, K.jsx)(`h1`, { className: `player-name`, children: e(n) }),
              (0, K.jsxs)(`div`, {
                className: `player-handle-row`,
                children: [
                  n.displayName.trim() &&
                    (0, K.jsxs)(`span`, {
                      className: `player-handle`,
                      children: [`@`, n.username],
                    }),
                  (0, K.jsxs)(`span`, {
                    className: `player-joined`,
                    children: [`Tham gia `, $(n.joinedAt)],
                  }),
                ],
              }),
              n.bio && (0, K.jsx)(`p`, { className: `player-bio`, children: n.bio }),
              (0, K.jsxs)(`div`, {
                className: `player-actions`,
                children: [
                  u === `other` &&
                    f &&
                    (0, K.jsx)(At, {
                      username: n.username,
                      name: e(n),
                      initiallyBlocked: f.blocked ?? !1,
                      onBlockedChange: (e) => {
                        (ce(e), e && f.friendship === `friends` && z((e) => e - 1));
                      },
                    }),
                  !a && v && f && !le
                    ? (0, K.jsx)(kt, {
                        username: n.username,
                        status: V === null ? f.friendship : `none`,
                        controller: v,
                        onStatusChange: (e, t) => {
                          t === `friends` ? z((e) => e + 1) : e === `friends` && z((e) => e - 1);
                        },
                        count: U(!0),
                      })
                    : (0, K.jsx)(`div`, { className: `player-seg`, children: U(!1) }),
                  (0, K.jsx)(We, {
                    username: n.username,
                    initialLikes: n.likes,
                    viewerState: u,
                    liked: f?.liked ?? null,
                    ...(h === void 0 ? {} : { onSignIn: h }),
                    onOpen: () => I(`likes`),
                    onCountChange: oe,
                  }),
                ],
              }),
            ],
          }),
          a &&
            (0, K.jsxs)(`button`, {
              type: `button`,
              className: `profile-btn player-edit`,
              "aria-label": `Chỉnh sửa hồ sơ`,
              onClick: o,
              children: [
                (0, K.jsx)(p, {
                  src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAFhJREFUOI3VkjEOACAIA4v//3NdNEFFBCftSHJtCQBfiU16Jhl4AEUEAMoNnGpgwT39aHCCXYMIvDWIwqZBBsZ8BZJcdnTgJVk/ine6IWBXPZpsPlK49hOqnBM7+sxZ9wEAAAAASUVORK5CYII=`,
                  size: 16,
                  pixelated: !0,
                }),
                (0, K.jsx)(`span`, { className: `player-edit-word`, children: `Chỉnh sửa hồ sơ` }),
              ],
            }),
          (0, K.jsx)(`div`, {
            className: `player-tabs`,
            role: `tablist`,
            "aria-label": `Trang cá nhân`,
            children: [
              [`overview`, `Tổng quan`, ne, 12],
              [`games`, `Games`, te, 12],
              [`friends`, `Bạn bè`, ee, 13],
            ].map(([e, t, n, r]) =>
              (0, K.jsxs)(
                `button`,
                {
                  type: `button`,
                  role: `tab`,
                  id: `player-tab-${e}`,
                  "aria-selected": j === e,
                  "aria-controls": `player-panel-${e}`,
                  className: `player-tab`,
                  onClick: () => {
                    (N(null), M(e));
                  },
                  children: [
                    (0, K.jsx)(p, { src: n, width: r, height: r === 13 ? 9 : 12, pixelated: !0 }),
                    t,
                  ],
                },
                e,
              ),
            ),
          }),
        ],
      }),
      j === `games`
        ? (0, K.jsx)(`div`, {
            role: `tabpanel`,
            id: `player-panel-games`,
            "aria-labelledby": `player-tab-games`,
            children: (0, K.jsx)(Ie, {
              profile: n,
              own: a,
              signedIn: u !== `guest`,
              initialGame: re,
              ...(g ? { onOpenPlayer: g } : {}),
            }),
          })
        : j === `friends`
          ? (0, K.jsx)(`div`, {
              role: `tabpanel`,
              id: `player-panel-friends`,
              "aria-labelledby": `player-tab-friends`,
              children: (0, K.jsxs)(`section`, {
                className: `profile-panel`,
                "aria-label": P === `friends` ? `Bạn bè` : `Lượt thích`,
                children: [
                  (0, K.jsx)(`div`, {
                    className: `people-switch`,
                    role: `group`,
                    "aria-label": `Danh sách`,
                    children: [
                      [`friends`, `Bạn bè`, L],
                      [`likes`, `Lượt thích`, ae],
                    ].map(([e, t, n]) =>
                      (0, K.jsxs)(
                        `button`,
                        {
                          type: `button`,
                          className: `people-switch-btn`,
                          "aria-pressed": P === e,
                          onClick: () => F(e),
                          children: [
                            t,
                            (0, K.jsx)(`span`, { className: `people-switch-count`, children: n }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                  P === `friends`
                    ? (0, K.jsx)(Nt, {
                        username: n.username,
                        signedIn: u !== `guest`,
                        ...(g ? { onOpenPlayer: g } : {}),
                        ...(a && H ? { onUnfriend: H } : {}),
                      })
                    : (0, K.jsx)(
                        Ue,
                        {
                          username: n.username,
                          signedIn: u !== `guest`,
                          ...(g ? { onOpenPlayer: g } : {}),
                        },
                        ae,
                      ),
                ],
              }),
            })
          : (0, K.jsxs)(`div`, {
              className: `player-columns`,
              role: `tabpanel`,
              id: `player-panel-overview`,
              "aria-labelledby": `player-tab-overview`,
              children: [
                (0, K.jsxs)(`div`, {
                  className: `player-main`,
                  children: [
                    (0, K.jsx)(Be, {
                      levels: n.levels ?? {},
                      playSeconds: n.playSeconds ?? {},
                      games: n.games,
                      onOpenGame: ie,
                    }),
                    (0, K.jsxs)(`div`, {
                      className: `player-pair`,
                      children: [
                        (0, K.jsxs)(`section`, {
                          className: `profile-panel`,
                          "aria-labelledby": `player-ratings-title`,
                          children: [
                            (0, K.jsx)(`h2`, {
                              id: `player-ratings-title`,
                              className: `profile-panel-title`,
                              children: `Xếp hạng`,
                            }),
                            _.ratings
                              ? W.length === 0
                                ? (0, K.jsx)(`p`, {
                                    className: `player-message`,
                                    children: `Chưa xếp hạng.`,
                                  })
                                : (0, K.jsx)(`ul`, {
                                    className: `player-ratings`,
                                    children: W.map(({ gameId: e, rating: n }) =>
                                      (0, K.jsxs)(
                                        `li`,
                                        {
                                          className: `player-rating`,
                                          children: [
                                            (0, K.jsx)(`img`, {
                                              src: s[e].src,
                                              alt: ``,
                                              width: 32,
                                              height: 32,
                                            }),
                                            (0, K.jsxs)(`span`, {
                                              className: `player-rating-game`,
                                              children: [
                                                l
                                                  ? (0, K.jsx)(`button`, {
                                                      type: `button`,
                                                      className: `player-rating-link`,
                                                      onClick: () => l(e),
                                                      children: t[e].title,
                                                    })
                                                  : t[e].title,
                                                (0, K.jsxs)(`small`, {
                                                  className: `player-rating-record`,
                                                  children: [`Peak: `, Math.round(n.peak)],
                                                }),
                                              ],
                                            }),
                                            (0, K.jsx)(`span`, {
                                              className: `player-rating-value`,
                                              children: d(n.rating),
                                            }),
                                          ],
                                        },
                                        e,
                                      ),
                                    ),
                                  })
                              : (0, K.jsx)(`p`, {
                                  className: `player-message`,
                                  children: `Đang phát triển.`,
                                }),
                          ],
                        }),
                        (0, K.jsx)(Ft, {
                          username: n.username,
                          signedIn: u !== `guest`,
                          ...(g ? { onOpenPlayer: g } : {}),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, K.jsxs)(`div`, {
                  className: `player-sidebar`,
                  children: [
                    (0, K.jsx)(Ot, {
                      username: n.username,
                      own: a,
                      ...(n.badges ? { badges: n.badges } : {}),
                    }),
                    (0, K.jsx)(Xe, { games: n.games }),
                    (0, K.jsx)(he, { showcase: fe, own: a, ...(c ? { onEdit: c } : {}) }),
                    f && (0, K.jsx)(Ze, { games: f.sharedGames, onOpenGame: ie }),
                  ],
                }),
              ],
            }),
    ],
  });
}
export { Rt as PlayerPage };
