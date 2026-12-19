import { B as e, Ca as t, ea as n, na as r } from "./dist-BHXiPZMe.js";
import {
  $ as i,
  Q as a,
  X as o,
  Z as s,
  at as c,
  ct as l,
  et as u,
  it as d,
  ln as f,
  lt as p,
  nt as m,
  ot as h,
  rt as g,
  st as _,
  tt as v,
  un as y,
} from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as b,
  T as x,
  i as S,
  n as C,
  o as w,
  r as T,
  t as E,
  w as D,
} from "./useGameSession-BmMjMxGP.js";
import { t as O } from "./react-Cvdyeg_0.js";
import { t as k } from "./jsx-runtime-NZYk81nU.js";
import { n as A } from "./artPacks-D-YXwl1A.js";
import { t as j } from "./cardDecks-CHcGXFSq.js";
import { t as ee } from "./native-D6ze-CHf.js";
import { at as te, en as M, et as ne, q as re, st as N, tt as ie } from "./index-CZ_B3WAM.js";
import { t as ae } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as P } from "./phaser.esm-CTbIuaw5.js";
import { t as oe } from "./PhaserCanvas-Kxp5X29a.js";
import { t as se } from "./useOverlayInsets-K-HKllx1.js";
import { t as ce } from "./useResultPanel-DC9PQ5a_.js";
import { t as le } from "./TableSeatCard-0CEO3fIC.js";
import { r as F } from "./useAwaySeconds-BYcLI_30.js";
import { t as I } from "./fonts-CL3vIUaA.js";
import { r as ue } from "./boardFx-BKhpmnDw.js";
import { t as de } from "./tableSeat-BybRhx9h.js";
import { n as L, t as fe } from "./card_draw_3-Ch6P7_Dg.js";
import { t as pe } from "./turnSound-DQ8asRmF.js";
import { t as me } from "./useCountdownTicks-wUqv8bi8.js";
import { c as R, d as z, l as B, n as V, r as he, u as ge } from "./synthKit-BOeSF1tX.js";
import { t as _e } from "./baiBipSynth-CkLJPNEL.js";
/* empty css                    */ import { t as ve } from "./finishedMatch-RHCyBnOf.js";
var H = O(),
  U = k();
function ye(e, t, n, r) {
  if (e >= n) return n;
  let i = Math.round(e / r) * r;
  return Math.min(n, Math.max(t, i));
}
function be({ session: e, onShowResult: t, onNudge: n }) {
  let {
      isMyTurn: r,
      toCall: i,
      canRaise: o,
      minRaiseTo: s,
      maxRaiseTo: c,
      currentBet: l,
      chips: u,
      myBet: d,
    } = e,
    [f, p] = (0, H.useState)(null),
    m = `${e.state?.revision ?? 0}`,
    [h, g] = (0, H.useState)(m);
  h !== m && (g(m), f !== null && p(null));
  let _ = e.feedback,
    v = e.matchStatus !== `playing` && t,
    y = !r && !_ && !v,
    b = Math.max(1, e.state?.smallBlind ?? 5),
    x = e.state?.players ? Object.values(e.state.players) : [],
    S = (e.pot ?? 0) + x.reduce((e, t) => e + (t.bet ?? 0), 0),
    C = u <= i,
    T = l > 0 ? `Tố` : `Cược`,
    E = f === null ? null : ye(f, s, c, b),
    D = [
      { label: `Min`, to: s },
      { label: `½ Pot`, to: l + Math.round((S + i) / 2) },
      { label: `Pot`, to: l + S + i },
      { label: `All in`, to: c },
    ].map((e) => ({ ...e, to: ye(e.to, s, c, b) })),
    O = E === null || c <= s ? 1 : (E - s) / (c - s);
  return (0, U.jsxs)(`div`, {
    className: `poker-action-bar`,
    "data-empty": y || void 0,
    children: [
      _ && (0, U.jsx)(`p`, { className: `poker-action-error`, role: `alert`, children: _ }),
      r &&
        E !== null &&
        (0, U.jsxs)(`div`, {
          className: `poker-raise`,
          role: `group`,
          "aria-label": `Chọn mức tố`,
          style: { "--fill": O },
          children: [
            (0, U.jsxs)(`div`, {
              className: `poker-raise-head`,
              children: [
                (0, U.jsx)(`output`, {
                  className: `poker-raise-amount`,
                  "data-allin": E === c || void 0,
                  children: E === c ? `ALL IN` : a(E),
                }),
                (0, U.jsx)(`button`, {
                  type: `button`,
                  className: `poker-raise-close`,
                  "aria-label": `Đóng`,
                  onClick: () => p(null),
                  children: `×`,
                }),
              ],
            }),
            (0, U.jsx)(`input`, {
              className: `poker-raise-slider`,
              type: `range`,
              min: s,
              max: c,
              step: b,
              value: E,
              "aria-label": `Mức tố`,
              "data-sfx": `none`,
              onChange: (e) => {
                let t = Number(e.target.value);
                (n?.(Math.round(((t - s) / Math.max(1, c - s)) * 12)), p(t));
              },
            }),
            (0, U.jsx)(`div`, {
              className: `poker-raise-quick`,
              children: D.map((e) =>
                (0, U.jsx)(
                  `button`,
                  {
                    type: `button`,
                    className: `poker-chip-btn`,
                    "data-active": E === e.to || void 0,
                    "data-sfx": `none`,
                    onClick: () => {
                      (n?.(Math.round(((e.to - s) / Math.max(1, c - s)) * 12)), p(e.to));
                    },
                    children: e.label,
                  },
                  e.label,
                ),
              ),
            }),
          ],
        }),
      r &&
        (0, U.jsxs)(`div`, {
          className: `poker-moves`,
          children: [
            (0, U.jsx)(`button`, {
              type: `button`,
              className: `btn game-btn poker-fold`,
              onClick: e.fold,
              children: `Bỏ`,
            }),
            i > 0
              ? (0, U.jsxs)(`button`, {
                  type: `button`,
                  className: `btn game-btn poker-call`,
                  onClick: e.call,
                  children: [
                    C ? `All in` : `Theo`,
                    ` `,
                    (0, U.jsx)(`span`, { className: `poker-sum`, children: a(i) }),
                  ],
                })
              : (0, U.jsx)(`button`, {
                  type: `button`,
                  className: `btn game-btn poker-check`,
                  onClick: e.check,
                  children: `Xem`,
                }),
            o &&
              (E === null
                ? (0, U.jsxs)(`button`, {
                    type: `button`,
                    className: `btn btn--primary game-btn poker-raise-open`,
                    onClick: () => p(d + u <= s ? c : s),
                    children: [T, ` ▲`],
                  })
                : (0, U.jsx)(`button`, {
                    type: `button`,
                    className: `btn btn--primary game-btn poker-raise-go`,
                    "data-allin": E === c || void 0,
                    "aria-label": E === c ? `ALL IN` : `${T} ${a(E)}`,
                    onClick: () => {
                      (e.raise(E), p(null));
                    },
                    children:
                      E === c
                        ? `ALL IN`
                        : (0, U.jsxs)(U.Fragment, {
                            children: [
                              T,
                              (0, U.jsxs)(`span`, {
                                className: `poker-raise-go-sum`,
                                children: [` `, a(E)],
                              }),
                            ],
                          }),
                  })),
          ],
        }),
      v && (0, U.jsx)(w, { className: `btn game-btn`, onClick: v }),
    ],
  });
}
var xe = `#f5c84c`,
  Se = (e) => (e.state?.revision ?? 0) * 10 + Number(e.state?.turnSeat || 0);
function Ce(e, t) {
  let n = e.state?.resultSeq ?? 0,
    r = e.state?.foldWin ?? !1,
    i = t.filter((e, t) => t > 0 && e.handName).length,
    a = t.filter((e) => e.won > 0).length,
    [o, s] = (0, H.useState)(n);
  return (
    (0, H.useEffect)(() => {
      if (o === n) return;
      let e = setTimeout(() => s(n), g(r, i, a));
      return () => clearTimeout(e);
    }, [r, o, n, i, a]),
    o === n
  );
}
function we({ session: e, seats: t, layout: n, bubbles: r }) {
  let i = F(e.players, e.matchStatus),
    a = e.turnSecondsLeft,
    o = Math.max(e.settings.turnSeconds, a ?? 0),
    s = b(),
    l = Ce(e, t);
  return (0, U.jsx)(`div`, {
    className: `poker-seats`,
    "data-compact": n.compact || void 0,
    children: t.map((t, u) => {
      let d = n.seats[u]?.card,
        f = e.players.find((e) => e.seat === t.seat);
      if (!f || !d) return null;
      let p = t.isTurn,
        m = l ? t.chips : t.chips - t.won,
        h = l && t.out;
      return (0, U.jsxs)(
        `div`,
        {
          className: `poker-seat`,
          "data-mine": t.isMe || void 0,
          "data-out": h || void 0,
          "data-folded": (t.folded && t.inHand) || void 0,
          "data-allin": (t.allIn && t.inHand) || void 0,
          style: { left: d.x, top: d.y, width: n.seatW },
          children: [
            (0, U.jsx)(le, {
              player: f,
              isYou: f.sessionId === e.sessionId,
              active: p,
              color: xe,
              detail: c({ ...t, chips: m, out: h }),
              timer: p && a !== null && o > 0 ? { left: a, total: o, turn: Se(e) } : null,
              bubble: r?.[f.sessionId] ?? null,
              awaySeconds: i[f.sessionId] ?? null,
              onOpen: s(f),
            }),
            t.inHand &&
              !h &&
              (t.folded || t.allIn) &&
              (0, U.jsx)(`span`, {
                className: `poker-badge`,
                "data-kind": t.folded ? `fold` : `allin`,
                children: t.folded ? `Bỏ` : `All in`,
              }),
          ],
        },
        t.seat,
      );
    }),
  });
}
function Te({ session: e, compact: t = !1 }) {
  let n = e.state;
  return !n || !n.bigBlind
    ? null
    : (0, U.jsxs)(`p`, {
        className: `poker-blinds`,
        "data-compact": t || void 0,
        "aria-label": `Blind ${n.smallBlind}/${n.bigBlind}, còn ${n.handsToLevel} ván nữa tăng`,
        children: [
          (0, U.jsx)(`span`, { className: `poker-blinds-chip`, "aria-hidden": `true` }),
          (0, U.jsxs)(`strong`, { children: [a(n.smallBlind), `/`, a(n.bigBlind)] }),
          (0, U.jsxs)(`span`, {
            className: `poker-blinds-next`,
            "aria-hidden": `true`,
            children: [`↑`, n.handsToLevel],
          }),
        ],
      });
}
function Ee({ hand: e, board: t, at: n, width: r, shown: i }) {
  if (!i || e.length < 2) return null;
  let a = f([...e, ...t]),
    o = y(a);
  return (0, U.jsx)(
    `p`,
    {
      className: `poker-hand-name`,
      "data-strong": a.category !== `high` || void 0,
      "aria-live": `polite`,
      style: { left: n.x, top: n.y, maxWidth: Math.max(80, r - n.x - 8) },
      children: o,
    },
    o,
  );
}
var W = 930 / 655,
  G = (e, t, n) => Math.min(n, Math.max(t, e)),
  De = [[], [270], [235, 305], [190, 270, 350], [190, 235, 305, 350], [165, 215, 270, 325, 375]],
  Oe = { w: 74, h: 68 };
function ke({ width: e, height: t, seats: n, insets: r }) {
  let i = r.top + 6,
    a = t - r.bottom - 6,
    o = Math.max(240, a - i),
    s = G(Math.min(e, o) / 520, 0.65, 1.6),
    c = t > e,
    l = e < 700 || c,
    { w: u, h: d } = l ? Oe : de(e),
    f = Math.min(5, Math.max(0, n - 1)),
    p = Math.round(G(Math.min(e / 4.2, (o * 0.17) / W), 50, 112)),
    m = p * W,
    h = a - m / 2 - 2,
    g = p * 1.75,
    _ = l ? 84 : 120,
    v = e / 2 - (u + 10 + g + (c ? 0 : 10 + _)) / 2,
    y = { x: v + u + 10 + g / 2, y: h },
    b = { x: v + u / 2, y: Math.min(h, a - d / 2) },
    x = c ? { x: y.x - g / 2, y: h - m / 2 - 16 } : { x: y.x + g / 2 + 10, y: h },
    S = h - m / 2,
    C = c ? a - 2 : S - 6,
    w = (e - 12) / 2,
    T = (C - i) / 2,
    E = {
      cx: e / 2,
      cy: (i + C) / 2,
      rx: w,
      ry: T,
      rim: Math.max(10, 15 * s),
      radius: Math.min(w, T) * (c ? 0.45 : 1),
    },
    D = (E.rx - E.rim) * 2,
    O = (E.ry - E.rim) * 2,
    k = Math.round(G(Math.min((D * (c ? 0.7 : 0.86)) / 5.5, p * 0.9, (O * 0.2) / W), 26, 96)),
    A = k * W,
    j = Math.round(G(k * (l ? 0.38 : 0.42), 14, 34)),
    ee = Math.round(G(k * 0.6, 20, 48)),
    te = l ? ee : Math.round(G(k * 0.8, 24, 70)),
    M = te * 1.6,
    ne = te * W,
    re = (e) => {
      let t = (e * Math.PI) / 180,
        n = Math.abs(Math.cos(t)),
        r = Math.abs(Math.sin(t));
      return { w: M * n + ne * r, h: M * r + ne * n };
    },
    N = c ? (i + S) / 2 : E.cy - A * 0.25,
    ie = k * 0.12,
    ae = Array.from({ length: 5 }, (e, t) => ({
      x: E.cx - (5 * k + 4 * ie) / 2 + k / 2 + t * (k + ie),
      y: N,
    })),
    P = { x: E.cx, y: N + A / 2 + j * 1.15 + 4 * s },
    oe = P.y + 12 * s + 6,
    se = oe + 12,
    ce = N - A / 2,
    le = { x: E.cx, y: N },
    F = [],
    I = (e) => (Math.atan2(E.cx - e.x, -(E.cy - e.y)) * 180) / Math.PI,
    ue = { x: E.cx, y: (se + j * 1.1 + S - j * 1.1 - 4) / 2 },
    L = ue.y - j * 1.1 >= se && ue.y + j * 1.1 + 4 <= S ? ue : { x: P.x + j * 2.8 + 6, y: P.y },
    fe = L.y + j * 2.3 + 2 <= S ? { x: L.x, y: L.y + j * 1.7 } : { x: L.x + j * 1.7, y: L.y };
  F.push({ card: b, holes: y, bet: L, button: fe, angle: 0, side: `bottom` });
  let pe = E.radius - E.rim,
    me = (e) => {
      let t = Math.abs(e - E.cy) - (E.ry - E.radius),
        n = t <= 0 ? 0 : pe - Math.sqrt(Math.max(0, pe * pe - t * t));
      return E.rx - E.rim - n;
    },
    R = (e, t, n) => {
      let r = E.cy - E.ry + E.rim,
        i = G(e.y, r + n / 2 + 2, E.cy + E.ry - E.rim - n / 2 - 2),
        a = Math.abs(i - E.cy) + n / 2,
        o = me(E.cy + a) - t / 2 - 2;
      return { x: G(e.x, E.cx - o, E.cx + o), y: i };
    },
    z = (e) => re(e),
    B = (e, t, n) => ({
      left: e.x - t / 2,
      right: e.x + t / 2,
      top: e.y - n / 2,
      bottom: e.y + n / 2,
    }),
    V = (e, t) => e.left < t.right && t.left < e.right && e.top < t.bottom && t.top < e.bottom,
    he = {
      left: ae[0].x - k / 2 - 2,
      right: ae[4].x + k / 2 + 2,
      top: N - A / 2 - 2,
      bottom: N + A / 2 + 2,
    },
    ge = (e) => B(e, j * 2.2, j * 2.2),
    _e = { left: P.x - j * 1.6, right: P.x + j * 1.6, top: P.y - j, bottom: se },
    ve = (e, t, n) => {
      let r = I(e),
        i = z(r),
        a = (r * Math.PI) / 180,
        o = { x: Math.sin(a), y: -Math.cos(a) },
        s = ne / 2 + 4 + j * 1.1 * (Math.abs(o.x) + Math.abs(o.y)),
        l = (e) => ({ x: e.x + o.x * s, y: e.y + o.y * s }),
        u = (Array.isArray(t) ? t : [t]).map((e) => R(e, i.w, i.h)),
        d = u.find((e) => !V(ge(l(e)), he)) ?? u[0],
        f = l(d),
        p = d.x < E.cx ? -1 : 1;
      for (let e = 0; e < 40 && !c && V(ge(f), he); e++)
        ((d = R({ x: d.x + p * 4, y: d.y }, i.w, i.h)),
          (f = { x: d.x + o.x * s, y: d.y + o.y * s }));
      return { card: e, holes: d, bet: f, button: f, angle: r, side: n };
    };
  if (c) {
    let t = S - d * 0.75 - 6,
      n = i + d / 2,
      r = {
        LL: { x: u / 2 + 2, y: t },
        UL: { x: u / 2 + 2, y: n },
        T: { x: E.cx, y: i + d / 2 },
        UR: { x: e - u / 2 - 2, y: n },
        LR: { x: e - u / 2 - 2, y: t },
      },
      a = [
        [],
        [`T`],
        [`UL`, `UR`],
        [`LL`, `T`, `LR`],
        [`LL`, `UL`, `UR`, `LR`],
        [`LL`, `UL`, `T`, `UR`, `LR`],
      ][f];
    for (let e of a) {
      let t = r[e],
        n = (I(t) * Math.PI) / 180,
        i = { x: Math.sin(n), y: -Math.cos(n) },
        a = (Math.abs(i.x) * u) / 2 + (Math.abs(i.y) * d) / 2 + ne / 2 + 2,
        o = e === `T` ? `top` : e.endsWith(`L`) ? `left` : `right`;
      F.push(ve(t, { x: t.x + i.x * a, y: t.y + i.y * a }, o));
    }
  } else
    for (let t of De[f]) {
      let n = (t * Math.PI) / 180,
        r = Math.cos(n),
        a = Math.abs(r) > 0.6 ? (r < 0 ? `left` : `right`) : `top`,
        o = {
          x: G(E.cx + r * E.rx, u / 2 + 2, e - u / 2 - 2),
          y: G(E.cy + Math.sin(n) * E.ry, i + d / 2, C - d / 2),
        },
        s = re(I(o)),
        c = o.y + d / 2 + s.h + j * 2.2 + 14 <= ce,
        l = a === `right` || (a === `top` && o.x > E.cx) ? -1 : 1,
        f = { x: o.x, y: o.y + d / 2 + s.h / 2 + 4 },
        p = {
          x: o.x + l * (u / 2 + s.w / 2 + 4),
          y: a === `top` ? Math.max(o.y, i + s.h / 2) : o.y,
        };
      F.push(ve(o, a === `top` ? (c ? [f, p] : [p, f]) : p, a));
    }
  let H = [
    he,
    _e,
    B(y, p * 1.9, m),
    ...F.flatMap((e, t) => [
      B(e.card, u, d),
      ge(e.bet),
      ...(t ? [B(e.holes, z(e.angle).w, z(e.angle).h)] : []),
    ]),
  ];
  for (let [e, t] of F.entries()) {
    if (e === 0) continue;
    let n = (t.angle * Math.PI) / 180,
      r = { x: Math.cos(n), y: Math.sin(n) },
      i = { x: Math.sin(n), y: -Math.cos(n) },
      a = (e) => (j * 1.65 + 4) / Math.max(Math.abs(e.x), Math.abs(e.y)),
      o = (Math.abs(r.x) > 0.5 ? (t.bet.x - E.cx) * r.x : (t.bet.y - E.cy) * r.y) > 0 ? 1 : -1,
      s = [
        { x: t.bet.x + o * r.x * a(r), y: t.bet.y + o * r.y * a(r) },
        { x: t.bet.x - o * r.x * a(r), y: t.bet.y - o * r.y * a(r) },
        { x: t.bet.x + i.x * a(i), y: t.bet.y + i.y * a(i) },
        ...[o, -o].map((e) => {
          let n = (M / 2 + j * 0.55 + 4) / Math.max(Math.abs(r.x), Math.abs(r.y));
          return { x: t.holes.x + e * r.x * n, y: t.holes.y + e * r.y * n };
        }),
      ].map((e) => R(e, j * 1.1, j * 1.1)),
      c = (e, t) => !t.some((t) => V(B(e, j * 1.1, j * 1.1), t));
    t.button = s.find((e) => c(e, H)) ?? s.find((e) => c(e, H.slice(0, 3))) ?? s[0];
  }
  return {
    width: e,
    height: t,
    unit: s,
    compact: l,
    portrait: c,
    table: E,
    seatW: u,
    seatH: d,
    seats: F,
    handW: p,
    handH: m,
    hand: y,
    handLabel: x,
    boardW: k,
    boardH: A,
    slots: ae,
    pot: P,
    potLabelY: oe,
    shoe: le,
    backW: ee,
    shownW: te,
    chipW: j,
    raiseBottom: c ? x.y - 22 : S - 8,
  };
}
var Ae = (e, t, n) => ({
    left: e.x - t / 2,
    right: e.x + t / 2,
    top: e.y - n / 2,
    bottom: e.y + n / 2,
  }),
  je = (e, t) => e.left < t.right && t.left < e.right && e.top < t.bottom && t.top < e.bottom;
function Me(e) {
  let { handLabel: t, width: n } = e;
  return {
    left: t.x,
    right: t.x + Math.min(150, Math.max(80, n - t.x - 8)),
    top: t.y - 17,
    bottom: t.y + 17,
  };
}
function Ne(e) {
  let { bet: t } = e.seats[0];
  return Ae({ x: t.x, y: t.y + e.chipW * 0.45 }, e.chipW * 2.4, e.chipW * 2.9);
}
function Pe(e, t, n, r) {
  let {
      seats: i,
      seatW: a,
      seatH: o,
      table: s,
      width: c,
      height: l,
      hand: u,
      handW: d,
      handH: f,
    } = e,
    p = (e) => G(e, n / 2 + 4, c - n / 2 - 4),
    m = Me(e),
    h = t <= 0 || !i[t],
    g = [...i.map((e) => Ae(e.card, a, o)), Ae(u, d * 1.75 + 6, f), m],
    _ = h ? [Ne(e), Ae(i[0].button, e.chipW * 1.2, e.chipW * 1.2)] : [],
    v = (e, t) => e.y - r / 2 >= 0 && e.y + r / 2 <= l && !t.some((t) => je(Ae(e, n, r), t)),
    y = (e, t, i) => {
      let a = [
        t,
        ...i
          .filter((t) => t.top < e + r / 2 && e - r / 2 < t.bottom)
          .flatMap((e) => [e.left - n / 2 - 2, e.right + n / 2 + 2]),
      ]
        .map(p)
        .filter((t) => v({ x: t, y: e }, i));
      return a.length ? a.reduce((e, n) => (Math.abs(n - t) < Math.abs(e - t) ? n : e)) : null;
    },
    b = (e, t) => y(e, t, [...g, ..._]) ?? y(e, t, g);
  if (h) {
    let t = Math.min(u.y - f / 2, e.portrait ? m.top : 1 / 0) - 6 - r / 2;
    return { x: b(t, u.x) ?? p(u.x), y: t, dir: -1 };
  }
  let x = i[t],
    S = x.card.y < s.cy ? 1 : -1,
    C = (e) => (e > 0 ? x.card.y + o / 2 + 6 + r / 2 : x.card.y - o / 2 - 6 - r / 2);
  for (let e of [S, S > 0 ? -1 : 1]) {
    let t = b(C(e), x.card.x);
    if (t !== null) return { x: t, y: C(e), dir: e };
  }
  let w = x.card.x < s.cx ? 1 : -1,
    T = { x: p(x.card.x + w * (a / 2 + n / 2 + 6)), y: x.card.y };
  return v(T, g) ? { ...T, dir: S } : { x: p(x.card.x), y: C(S), dir: S };
}
function Fe(e, t) {
  return Math.max(0, Math.ceil(e.height - t.bottom - 14 - e.raiseBottom));
}
var K = [
    { value: 5e3, color: `#f07a2a`, edge: `#fff3e0` },
    { value: 1e3, color: `#e3b23c`, edge: `#5a3d07` },
    { value: 500, color: `#8a55d8`, edge: `#f4edff` },
    { value: 100, color: `#2a2d36`, edge: `#f2efe6` },
    { value: 25, color: `#2e9e5b`, edge: `#f2efe6` },
    { value: 10, color: `#2f6fe0`, edge: `#f2efe6` },
    { value: 5, color: `#d63a32`, edge: `#f2efe6` },
  ],
  q = 0.58,
  Ie = 0.13;
function Le(e) {
  let t = K.map(() => 0),
    n = Math.max(0, Math.round(e));
  return (
    K.forEach((e, r) => {
      ((t[r] = Math.floor(n / e.value)), (n -= t[r] * e.value));
    }),
    e > 0 && !t.some((e) => e > 0) && (t[K.length - 1] = 1),
    t
  );
}
function Re(e, t = 3, n = 8) {
  let r = Le(e).flatMap((e, t) => (e ? [Array.from({ length: e }, () => t)] : []));
  for (; r.length > t;) {
    let e = r.pop();
    r[r.length - 1].push(...e);
  }
  return r.map((e) => e.slice(0, n));
}
function ze(e, t) {
  let { color: n, edge: r } = K[e],
    i = Math.max(8, Math.round(t)),
    a = i * q,
    o = Math.max(2, Math.round(i * Ie)),
    s = document.createElement(`canvas`);
  ((s.width = i + 2), (s.height = Math.ceil(a + o) + 2));
  let c = s.getContext(`2d`),
    l = s.width / 2,
    u = 1 + a / 2,
    d = i / 2,
    f = a / 2;
  ((c.fillStyle = Je(n, -0.35)),
    c.beginPath(),
    c.ellipse(l, u + o, d, f, 0, 0, Math.PI),
    c.lineTo(l - d, u),
    c.ellipse(l, u, d, f, 0, Math.PI, 0, !0),
    c.closePath(),
    c.fill(),
    (c.fillStyle = Je(r, -0.2)));
  for (let e = 0; e < 6; e++) {
    let t = Math.PI * (0.12 + (e / 6) * 0.82),
      n = l + Math.cos(t) * d;
    c.fillRect(n - i * 0.035, u + Math.sin(t) * f, i * 0.07, o);
  }
  ((c.fillStyle = n),
    c.beginPath(),
    c.ellipse(l, u, d, f, 0, 0, Math.PI * 2),
    c.fill(),
    (c.strokeStyle = r),
    (c.lineWidth = Math.max(1.5, i * 0.11)));
  for (let e = 0; e < 8; e++) {
    let t = (e / 8) * Math.PI * 2;
    (c.beginPath(),
      c.ellipse(l, u, d - c.lineWidth / 2, f - (c.lineWidth / 2) * q, 0, t - 0.17, t + 0.17),
      c.stroke());
  }
  ((c.lineWidth = Math.max(1, i * 0.04)),
    (c.strokeStyle = Je(r, -0.05)),
    c.beginPath(),
    c.ellipse(l, u, d * 0.62, f * 0.62, 0, 0, Math.PI * 2),
    c.stroke(),
    (c.fillStyle = Je(n, 0.18)),
    c.beginPath(),
    c.ellipse(l, u, d * 0.5, f * 0.5, 0, 0, Math.PI * 2),
    c.fill());
  let p = c.createLinearGradient(l - d, u - f, l + d, u + f);
  return (
    p.addColorStop(0, `rgba(255,255,255,0.4)`),
    p.addColorStop(0.5, `rgba(255,255,255,0)`),
    (c.fillStyle = p),
    c.beginPath(),
    c.ellipse(l, u, d, f, 0, 0, Math.PI * 2),
    c.fill(),
    (c.strokeStyle = `rgba(0,0,0,0.55)`),
    (c.lineWidth = 1.5),
    c.beginPath(),
    c.ellipse(l, u, d - 0.75, f - 0.75, 0, 0, Math.PI * 2),
    c.stroke(),
    s
  );
}
function Be(e) {
  let t = Math.max(14, Math.round(e)),
    n = t * q,
    r = Math.max(3, Math.round(t * 0.16)),
    i = document.createElement(`canvas`);
  ((i.width = t + 2), (i.height = Math.ceil(n + r) + 2));
  let a = i.getContext(`2d`),
    o = i.width / 2,
    s = 1 + n / 2;
  ((a.fillStyle = `#b9ad93`),
    a.beginPath(),
    a.ellipse(o, s + r, t / 2, n / 2, 0, 0, Math.PI),
    a.lineTo(o - t / 2, s),
    a.ellipse(o, s, t / 2, n / 2, 0, Math.PI, 0, !0),
    a.fill());
  let c = a.createRadialGradient(o - t * 0.15, s - n * 0.2, 1, o, s, t / 2);
  return (
    c.addColorStop(0, `#fffdf6`),
    c.addColorStop(1, `#e6dcc4`),
    (a.fillStyle = c),
    a.beginPath(),
    a.ellipse(o, s, t / 2, n / 2, 0, 0, Math.PI * 2),
    a.fill(),
    (a.strokeStyle = `rgba(0,0,0,0.4)`),
    (a.lineWidth = 1),
    a.stroke(),
    a.save(),
    a.translate(o, s),
    a.scale(1, q),
    (a.fillStyle = `#1b1b22`),
    (a.font = `900 ${Math.round(t * 0.62)}px system-ui, sans-serif`),
    (a.textAlign = `center`),
    (a.textBaseline = `middle`),
    a.fillText(`D`, 0, t * 0.04),
    a.restore(),
    i
  );
}
function Ve() {
  let e = document.createElement(`canvas`);
  ((e.width = 128), (e.height = 128));
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 0, 64, 64, 64);
  return (
    n.addColorStop(0, `rgba(255, 255, 255, 1)`),
    n.addColorStop(0.45, `rgba(255, 255, 255, 0.45)`),
    n.addColorStop(1, `rgba(255, 255, 255, 0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128),
    e
  );
}
function J(e, t, n, r, i, a) {
  (e.beginPath(), e.roundRect(t, n, r, i, Math.max(0, Math.min(a, r / 2, i / 2))));
}
function He(e) {
  let t = document.createElement(`canvas`);
  ((t.width = e), (t.height = e));
  let n = t.getContext(`2d`),
    r = n.createImageData(e, e),
    i = 7,
    a = () => (i = (i * 16807) % 2147483647) / 2147483647;
  for (let t = 0; t < e * e; t++) {
    let n = t % e,
      i = Math.floor(t / e),
      o = (n + i) % 4 == 0 || (n - i + e) % 4 == 0 ? 0.5 : 0,
      s = Math.round(255 * (a() * 0.6 + o * 0.4));
    r.data.set([s, s, s, Math.round(18 + a() * 14)], t * 4);
  }
  return (n.putImageData(r, 0, 0), t);
}
function Ue({ width: e, height: t, table: n, unit: r, board: i, font: a }) {
  let o = document.createElement(`canvas`);
  ((o.width = Math.max(1, Math.round(e))), (o.height = Math.max(1, Math.round(t))));
  let s = o.getContext(`2d`),
    { cx: c, cy: l, rx: u, ry: d, rim: f, radius: p } = n,
    m = s.createRadialGradient(c, l, 0, c, l, Math.max(e, t) * 0.75);
  (m.addColorStop(0, `#3a2a14`),
    m.addColorStop(0.45, `#17120b`),
    m.addColorStop(1, `#070908`),
    (s.fillStyle = m),
    s.fillRect(0, 0, e, t));
  let h = c - u,
    g = l - d,
    _ = u * 2,
    v = d * 2;
  (s.save(),
    (s.filter = `blur(${Math.round(10 * r)}px)`),
    (s.fillStyle = `rgba(0, 0, 0, 0.7)`),
    J(s, h + 2, g + f * 0.9, _ - 4, v, p),
    s.fill(),
    s.restore());
  let y = s.createLinearGradient(0, g, 0, g + v);
  (y.addColorStop(0, `#5b3218`),
    y.addColorStop(0.12, `#3a1e0d`),
    y.addColorStop(0.88, `#26130a`),
    y.addColorStop(1, `#160a05`),
    (s.fillStyle = y),
    J(s, h, g, _, v, p),
    s.fill(),
    (s.strokeStyle = `rgba(255, 214, 160, 0.18)`),
    (s.lineWidth = Math.max(1.5, f * 0.14)),
    J(s, h + f * 0.18, g + f * 0.14, _ - f * 0.36, v - f * 0.36, p - f * 0.16),
    s.stroke(),
    s.save(),
    s.setLineDash([Math.max(3, f * 0.32), Math.max(2.5, f * 0.24)]),
    (s.strokeStyle = `rgba(226, 186, 92, 0.75)`),
    (s.lineWidth = Math.max(1, f * 0.08)),
    J(s, h + f * 0.5, g + f * 0.5, _ - f, v - f, p - f * 0.5),
    s.stroke(),
    s.restore());
  let b = s.createLinearGradient(0, g + f, 0, g + v - f);
  (b.addColorStop(0, `#f6dc8a`),
    b.addColorStop(0.5, `#b8892c`),
    b.addColorStop(1, `#e9c766`),
    (s.fillStyle = b),
    J(s, h + f - 2.5, g + f - 2.5, _ - f * 2 + 5, v - f * 2 + 5, p - f + 2.5),
    s.fill());
  let x = h + f,
    S = g + f,
    C = _ - f * 2,
    w = v - f * 2;
  (s.save(), J(s, x, S, C, w, p - f), s.clip());
  let T = s.createRadialGradient(c, l - d * 0.08, 0, c, l, Math.max(u, d));
  (T.addColorStop(0, `#1a8a63`),
    T.addColorStop(0.45, `#0f6847`),
    T.addColorStop(0.85, `#0a4a33`),
    T.addColorStop(1, `#06311f`),
    (s.fillStyle = T),
    s.fillRect(x, S, C, w),
    (s.fillStyle = s.createPattern(He(48), `repeat`) ?? `transparent`),
    s.fillRect(x, S, C, w),
    (s.strokeStyle = `rgba(0, 0, 0, 0.45)`),
    (s.lineWidth = Math.max(4, f * 0.7)),
    (s.filter = `blur(${Math.round(4 * r)}px)`),
    J(s, x, S, C, w, p - f),
    s.stroke(),
    (s.filter = `none`));
  let E = Math.max(14, 30 * r);
  return (
    (s.strokeStyle = `rgba(233, 207, 138, 0.3)`),
    (s.lineWidth = 1.5),
    J(s, x + E, S + E, C - E * 2, w - E * 2, p - f - E),
    s.stroke(),
    (s.fillStyle = `rgba(233, 207, 138, 0.06)`),
    (s.font = `900 ${Math.round(i.w * 0.2)}px ${a}`),
    (s.textAlign = `center`),
    (s.textBaseline = `middle`),
    s.fillText(`ĐẤU TRÍ`, i.x, i.y, i.w),
    s.restore(),
    o
  );
}
function We(e, t) {
  let n = Math.max(8, Math.round(e)),
    r = Math.max(8, Math.round(t)),
    i = document.createElement(`canvas`);
  ((i.width = n + 4), (i.height = r + 4));
  let a = i.getContext(`2d`),
    o = a.createLinearGradient(0, 2, 0, r + 2);
  (o.addColorStop(0, `#4a4d4f`),
    o.addColorStop(0.5, `#24272a`),
    o.addColorStop(1, `#141618`),
    (a.fillStyle = o),
    a.beginPath(),
    a.roundRect(2, 2, n, r, r / 2),
    a.fill(),
    a.save(),
    a.clip());
  for (let e = 4; e < r; e += 2)
    ((a.fillStyle = `rgba(255, 255, 255, ${e % 4 ? 0.035 : 0.06})`), a.fillRect(2, 2 + e, n, 1));
  return (
    a.restore(),
    (a.strokeStyle = `#d9b354`),
    (a.lineWidth = 1.5),
    a.beginPath(),
    a.roundRect(2.5, 2.5, n - 1, r - 1, r / 2),
    a.stroke(),
    i
  );
}
var Ge = 0.12;
function Ke(e, t, n, r, i) {
  let a = Math.round(t * Ge),
    o = document.createElement(`canvas`);
  ((o.width = t + a * 2), (o.height = n + a * 2));
  let s = o.getContext(`2d`);
  return (
    s.save(),
    (s.filter = `blur(${Math.max(1.5, t * 0.035)}px)`),
    (s.fillStyle = `rgba(0, 0, 0, 0.5)`),
    s.beginPath(),
    s.roundRect(a + t * 0.02, a + t * 0.05, t * 0.98, n, r),
    s.fill(),
    s.restore(),
    (s.imageSmoothingEnabled = i),
    (s.imageSmoothingQuality = `high`),
    s.drawImage(e, a, a, t, n),
    o
  );
}
function qe() {
  let e = document.createElement(`canvas`);
  ((e.width = 64), (e.height = 64));
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(32, 32, 0, 32, 32, 32);
  return (
    n.addColorStop(0, `rgba(0, 0, 0, 0.55)`),
    n.addColorStop(1, `rgba(0, 0, 0, 0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 64, 64),
    e
  );
}
function Je(e, t) {
  let n = parseInt(e.slice(1), 16),
    r = (e) => {
      let r = (n >> e) & 255;
      return Math.round(t >= 0 ? r + (255 - r) * t : r * (1 + t));
    };
  return `rgb(${r(16)}, ${r(8)}, ${r(0)})`;
}
var Ye = { fill: !0, backgroundColor: `#0a0f0c` },
  Y = W,
  Xe = 0.074,
  X = `back`,
  Z = { x: 4, top: 10, bottom: 4 },
  Q = `poker-glow`,
  Ze = `poker-shadow`,
  $ = 16107596,
  Qe = {
    dealKey: ``,
    freshDeal: !1,
    phase: ``,
    seats: [],
    hand: [],
    board: [],
    pot: 0,
    button: ``,
    move: { seq: 0, seat: ``, kind: ``, amount: 0 },
    collectSeq: 0,
    resultSeq: 0,
    foldWin: !1,
    myTurn: !1,
    myHandName: null,
    blinds: { small: 0, big: 0, level: 0 },
    celebrate: !1,
    insets: { top: 0, bottom: 0 },
    dimmed: !1,
  },
  $e = class extends P.Scene {
    view = Qe;
    ready = !1;
    handlers;
    deck;
    frame;
    room;
    slotLines;
    dim;
    boardImages = [];
    myCards = [];
    seatCards = new Map();
    bets = new Map();
    potStack = null;
    potLabel;
    potText;
    potShown = 0;
    dealerButton = null;
    handShown = !1;
    mineNamed = !1;
    turnGlow = null;
    turnGlowSeat = ``;
    flying = new Set();
    hovered = -1;
    baked = new Set();
    constructor(e, t) {
      (super(`PokerScene`), (this.handlers = e), (this.deck = t));
    }
    preload() {
      this.load.image(et(X), this.deck.back);
      for (let e of t) this.load.image(et(e), this.deck.cards[e]);
    }
    create() {
      (this.textures.exists(Q) || this.textures.addCanvas(Q, Ve()),
        this.textures.exists(Ze) || this.textures.addCanvas(Ze, qe()),
        (this.room = this.add.image(0, 0, Q).setOrigin(0).setDepth(0)),
        (this.slotLines = this.add.graphics().setDepth(0.5)),
        (this.dim = this.add
          .rectangle(0, 0, 1, 1, 198149, 1)
          .setOrigin(0)
          .setDepth(60)
          .setAlpha(0)),
        (this.potText = this.add
          .text(0, 0, ``, { padding: Z, fontFamily: I, fontStyle: `900`, color: `#ffe9a8` })
          .setOrigin(0.5)));
      let e = this.add.image(0, 0, Q);
      ((this.potLabel = this.add.container(0, 0, [e, this.potText]).setDepth(9).setVisible(!1)),
        this.scale.on(`resize`, () => this.rebuild(!1)));
      let t = () => {
        !document.hidden && this.ready && this.rebuild(!1);
      };
      (document.addEventListener(`visibilitychange`, t),
        this.events.once(P.Scenes.Events.DESTROY, () =>
          document.removeEventListener(`visibilitychange`, t),
        ),
        (this.ready = !0),
        this.rebuild(!1));
    }
    update(e, t) {
      this.ready && this.feelHand(t);
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), !this.ready)) return;
      if (e.dealKey !== t.dealKey) {
        this.rebuild(!!e.dealKey && e.freshDeal, t);
        return;
      }
      if (
        e.insets.top !== t.insets.top ||
        e.insets.bottom !== t.insets.bottom ||
        e.seats.length !== t.seats.length
      ) {
        this.rebuild(!1);
        return;
      }
      let n = e.move.seq !== t.move.seq && e.move.seat !== ``,
        r = e.collectSeq !== t.collectSeq;
      (n && this.showMove(t, r),
        r ? this.collect(n ? s.collectAfterMoveMs : 0) : n || this.syncBets(),
        e.board.length > t.board.length && this.dealBoard(t.board.length, r ? s.collectMs : 0),
        e.resultSeq !== t.resultSeq && e.resultSeq
          ? this.showdown(t)
          : this.exposeCards(t, n ? 500 : 0),
        this.syncSeatsOut(),
        e.hand.join() !== t.hand.join() &&
          (this.myCards.length ? this.revealMine() : this.layMine()),
        this.syncHandLabel(),
        this.syncTurn(),
        this.syncMyCards(),
        e.celebrate && !t.celebrate && !M() && ue(this, this.frame.stage),
        e.dimmed !== t.dimmed && this.renderDim(!0));
    }
    computeFrame() {
      let { width: e, height: t } = this.scale.gameSize,
        n = ke({
          width: e,
          height: t,
          seats: Math.max(1, this.view.seats.length),
          insets: this.view.insets,
        });
      return {
        ...n,
        stage: { width: e, height: t, unit: n.unit },
        handX: n.hand.x,
        handY: n.hand.y,
        myCard: n.seats[0].card,
        deck: n.shoe,
      };
    }
    seatPoint(e) {
      return this.frame.seats[e].card;
    }
    seatIndex(e) {
      return this.view.seats.findIndex((t) => t.seat === e);
    }
    holeSpot(e) {
      return this.frame.seats[e].holes;
    }
    betSpot(e) {
      return this.frame.seats[e].bet;
    }
    buttonSpot(e) {
      return this.frame.seats[e].button;
    }
    rebuild(e, t) {
      let n = !M(),
        r = this.frame;
      ((this.frame = this.computeFrame()),
        t && (this.mineNamed = !1),
        this.tweens.killAll(),
        this.time.removeAllEvents(),
        this.flying.clear(),
        this.cameras.main.resetFX());
      let i = [
          ...this.boardImages,
          ...this.myCards,
          ...[...this.seatCards.values()].flat(),
          ...(this.potStack ? [this.potStack] : []),
          ...[...this.bets.values()].flatMap((e) => [e.stack, e.label]),
        ],
        a = this.dealerButton ? { x: this.dealerButton.x, y: this.dealerButton.y } : null;
      ((this.boardImages = []),
        (this.myCards = []),
        this.seatCards.clear(),
        this.bets.clear(),
        (this.potStack = null));
      let o = e && n && r !== void 0;
      (this.clearTransients(o ? i : []),
        o && this.sweep(i),
        this.dealerButton?.destroy(),
        (this.dealerButton = null),
        (this.turnGlow = null),
        (this.turnGlowSeat = ``),
        this.drawRoom());
      let s = e && n;
      (this.view.board.forEach((e, t) => this.boardImages.push(this.boardCard(t, e))),
        (this.potShown = this.view.phase === `showdown` ? 0 : this.view.pot),
        this.renderPot(!1),
        this.placeButton(s ? a : null),
        s ? this.dealHand(t) : (this.syncBets(), this.layCards()),
        this.view.phase === `showdown` && this.view.resultSeq && this.lightWinners(!1),
        this.syncHandLabel(),
        this.syncTurn(),
        this.renderDim(!1),
        this.dropUnusedTextures(),
        this.handlers.onLayout?.(this.frame));
    }
    clearTransients(e) {
      let t = new Set([this.room, this.slotLines, this.dim, this.potLabel, ...e]);
      for (let e of [...this.children.list]) t.has(e) || e.destroy();
    }
    drawRoom() {
      let { width: e, height: t, table: n, stage: r, slots: i, boardW: a } = this.frame,
        o = `poker-table@${Math.round(e)}x${Math.round(t)}:${Math.round(n.cy)}:${Math.round(i[0].y)}`;
      if (!this.textures.exists(o)) {
        let s = i[4].x - i[0].x + a;
        (this.textures.addCanvas(
          o,
          Ue({
            width: e,
            height: t,
            table: n,
            unit: r.unit,
            board: { x: n.cx, y: i[0].y, w: s },
            font: I,
          }),
        ),
          this.baked.add(o));
      }
      this.room.setTexture(o).setDisplaySize(e, t);
      let s = this.slotLines.clear(),
        c = a * Y;
      for (let e of i)
        (s
          .fillStyle(0, 0.12)
          .fillRoundedRect(e.x - a / 2 - 2, e.y - c / 2 - 2, a + 4, c + 4, a * 0.1),
          s
            .lineStyle(1.25, $, 0.45)
            .strokeRoundedRect(e.x - a / 2 - 2, e.y - c / 2 - 2, a + 4, c + 4, a * 0.1));
    }
    renderDim(e) {
      let { width: t, height: n } = this.frame;
      (this.dim.setSize(t, n), this.tweens.killTweensOf(this.dim));
      let r = this.view.dimmed ? 0.4 : 0;
      e && !M()
        ? this.tweens.add({ targets: this.dim, alpha: r, duration: 300 })
        : this.dim.setAlpha(r);
    }
    texture(e, t) {
      let n = Math.max(8, Math.round(t)),
        r = this.textures.exists(et(e)) ? et(e) : et(X),
        i = `${r}@${n}`;
      if (this.textures.exists(i)) return i;
      let a = this.textures.get(r).getSourceImage();
      return (
        this.textures.addCanvas(i, Ke(a, n, Math.round(n * Y), n * Xe, !this.deck.pixelArt)),
        this.baked.add(i),
        i
      );
    }
    chipTexture(e) {
      let t = this.frame.chipW,
        n = `poker-chip:${e}@${t}`;
      return (
        this.textures.exists(n) || (this.textures.addCanvas(n, ze(e, t)), this.baked.add(n)), n
      );
    }
    buttonTexture() {
      let e = Math.round(this.frame.chipW * 1.05),
        t = `poker-button@${e}`;
      return (this.textures.exists(t) || (this.textures.addCanvas(t, Be(e)), this.baked.add(t)), t);
    }
    dropUnusedTextures() {
      let { handW: e, boardW: t, backW: n, shownW: r, chipW: i } = this.frame,
        a = new Set(
          [e, t, n, r, i, Math.round(i * 1.05)].map((e) => `@${Math.max(8, Math.round(e))}`),
        ),
        o = new Set(),
        s = (e) => {
          for (let t of e)
            t instanceof P.GameObjects.Image
              ? o.add(t.texture.key)
              : t instanceof P.GameObjects.Container && s(t.list);
        };
      s(this.children.list);
      for (let e of this.baked)
        a.has(e.slice(e.lastIndexOf(`@`))) ||
          o.has(e) ||
          (this.textures.remove(e), this.baked.delete(e));
    }
    chipStack(e, t, n) {
      let { chipW: r } = this.frame,
        i = Math.max(2, Math.round(r * Ie)),
        a = Re(e),
        o = this.add.container(t, n),
        s = r * 0.98;
      (a.forEach((e, t) => {
        let n = (t - (a.length - 1) / 2) * s,
          c = t % 2 ? r * q * 0.28 : 0;
        e.forEach((e, t) => {
          let r = this.add
            .image(n + (((t * 7) % 3) - 1) * 0.6, c - t * i, this.chipTexture(e))
            .setOrigin(0.5, 1);
          o.add(r);
        });
      }),
        o.sort(`y`));
      let c = this.add.image(0, -r * q * 0.2, Ze).setDisplaySize(a.length * s + r * 0.5, r * 0.8);
      return (o.addAt(c, 0), o);
    }
    chipLabel(e, t, n, r, i = `#ffe9a8`) {
      return this.add
        .text(t, n, e, {
          padding: Z,
          fontFamily: I,
          fontStyle: `900`,
          color: i,
          stroke: `#0b1a12`,
          strokeThickness: Math.max(3, r * 0.22),
        })
        .setOrigin(0.5)
        .setFontSize(Math.round(r));
    }
    boardCard(e, t) {
      let n = this.frame.slots[e];
      return this.add.image(n.x, n.y, this.texture(t, this.frame.boardW)).setDepth(5);
    }
    myCardRest(e) {
      let { handX: t, handY: n, handW: r } = this.frame,
        i = e === 0 ? -1 : 1,
        a = this.view.seats[0]?.folded ? r * 0.22 : 0;
      return { x: t + i * r * 0.4, y: n + Math.abs(i) * 2 + a, angle: i * 5 };
    }
    seatCardRest(e, t, n) {
      let r = this.holeSpot(e),
        { backW: i, shownW: a } = this.frame,
        o = n ? a : i,
        s = t === 0 ? -1 : 1,
        c = this.frame.seats[e].angle,
        l = n && Math.abs(c) > 90 ? c - Math.sign(c) * 180 : c,
        u = (l * Math.PI) / 180;
      return {
        x: r.x + Math.cos(u) * s * o * 0.3,
        y: r.y + Math.sin(u) * s * o * 0.3,
        angle: l + (n ? s * 3 : s * 8),
        width: o,
      };
    }
    layCards() {
      for (let e of this.myCards) e.destroy();
      this.myCards = [];
      for (let e of this.seatCards.values()) for (let t of e) t.destroy();
      (this.seatCards.clear(),
        this.view.seats.forEach((e, t) => {
          if (!e.inHand || e.out) return;
          if (t === 0) {
            this.layMine();
            return;
          }
          if (e.folded) return;
          let n = e.shown.length === 2;
          this.seatCards.set(
            e.seat,
            [0, 1].map((r) => {
              let i = this.seatCardRest(t, r, n);
              return this.add
                .image(i.x, i.y, this.texture(n ? e.shown[r] : X, i.width))
                .setDepth(8 + r * 0.01)
                .setAngle(i.angle);
            }),
          );
        }));
    }
    layMine() {
      for (let e of this.myCards) e.destroy();
      this.myCards = [];
      let e = this.view.seats[0];
      e?.inHand &&
        !e.out &&
        ((this.myCards = [0, 1].map((e) => {
          let t = this.myCardRest(e),
            n = this.view.hand[e] ?? X;
          return this.add
            .image(t.x, t.y, this.texture(n, this.frame.handW))
            .setDepth(12 + e * 0.01)
            .setAngle(t.angle);
        })),
        this.syncMyCards());
    }
    revealMine() {
      let e = !M();
      this.myCards.forEach((t, n) => {
        let r = this.view.hand[n];
        if (!r || this.flying.has(t)) return;
        let i = this.texture(r, this.frame.handW);
        if (t.texture.key !== i) {
          if (!e) {
            t.setTexture(i);
            return;
          }
          (this.flying.add(t),
            this.tweens.chain({
              targets: t,
              tweens: [
                {
                  scaleX: 0,
                  delay: n * 90,
                  duration: s.flipMs / 2,
                  ease: `Sine.easeIn`,
                  onComplete: () => t.setTexture(i),
                },
                { scaleX: 1, duration: s.flipMs / 2, ease: `Back.easeOut` },
              ],
              onComplete: () => this.flying.delete(t),
            }));
        }
      });
    }
    syncMyCards() {
      let e = this.view.seats[0],
        t = !e || e.folded || e.out;
      this.myCards.forEach((e, n) => {
        if (
          this.flying.has(e) ||
          (t
            ? e.setTint(7304304).setAlpha(0.75)
            : this.view.phase !== `showdown` && e.clearTint().setAlpha(1),
          this.view.phase === `showdown`)
        )
          return;
        let r = this.myCardRest(n);
        Math.abs(e.y - r.y) > 1 && !M()
          ? this.tweens.add({ targets: e, y: r.y, duration: 380, ease: `Cubic.easeOut` })
          : e.setY(r.y);
      });
    }
    feelHand(e) {
      let t = !M(),
        n = 1 - 0.8 ** (e * 0.06),
        r = this.input.activePointer,
        i = -1;
      (t &&
        r &&
        !r.wasTouch &&
        this.input.isOver &&
        this.myCards.forEach((e, t) => {
          this.flying.has(e) ||
            (Math.abs(r.x - e.x) < tt(e.width) / 2 &&
              Math.abs(r.y - e.y) < tt(e.height) / 2 &&
              (i = t));
        }),
        i >= 0 && i !== this.hovered && this.handlers.onHover?.(),
        (this.hovered = i),
        this.myCards.forEach((e, a) => {
          if (this.flying.has(e)) return;
          if (!t) {
            e.setScale(1).setOrigin(0.5);
            return;
          }
          let o = this.myCardRest(a),
            s = i === a ? 1.08 : 1;
          (e.setScale(e.scale + (s - e.scale) * n),
            e.setAngle(o.angle + (i === a ? ((r.x - e.x) / e.width) * 10 : 0)),
            e.setOrigin(0.5, i === a ? 0.55 : 0.5));
        }));
    }
    syncBets() {
      let { stage: e, chipW: t } = this.frame;
      this.view.seats.forEach((n, r) => {
        let i = this.bets.get(n.seat);
        if (
          (i && i.amount === n.bet) ||
          (i && this.flying.has(i.stack)) ||
          (i?.stack.destroy(), i?.label.destroy(), this.bets.delete(n.seat), n.bet <= 0)
        )
          return;
        let o = this.betSpot(r),
          s = this.chipStack(n.bet, o.x, o.y).setDepth(6),
          c = this.chipLabel(
            a(n.bet),
            o.x,
            o.y + t * 0.45 + 9 * e.unit,
            Math.max(12, 14 * e.unit),
          ).setDepth(9);
        this.bets.set(n.seat, { amount: n.bet, stack: s, label: c });
      });
    }
    renderPot(e) {
      let { pot: t, potLabelY: n, stage: r } = this.frame;
      (this.potStack?.destroy(), (this.potStack = null));
      let i = this.potShown;
      (i > 0 && (this.potStack = this.chipStack(i, t.x, t.y).setDepth(4)),
        this.potText.setText(a(i)).setFontSize(Math.round(Math.max(14, 17 * r.unit))));
      let o = this.potLabel.list[0],
        s = Math.round(this.potText.width + 22),
        c = Math.round(this.potText.height - 2),
        l = `poker-plate@${s}x${c}`;
      (this.textures.exists(l) || (this.textures.addCanvas(l, We(s, c)), this.baked.add(l)),
        o.setTexture(l),
        this.potLabel.setPosition(t.x, n).setVisible(i > 0),
        e &&
          !M() &&
          (this.tweens.killTweensOf(this.potLabel),
          this.potLabel.setScale(1.25),
          this.tweens.add({
            targets: this.potLabel,
            scale: 1,
            duration: 320,
            ease: `Back.easeOut`,
          })));
    }
    countPot(e, t) {
      let n = { value: this.potShown };
      if (((this.potShown = e), M() || t <= 0)) {
        this.renderPot(!0);
        return;
      }
      (this.potLabel.setVisible(!0),
        this.tweens.add({
          targets: n,
          value: e,
          duration: t,
          ease: `Quad.easeOut`,
          onUpdate: () => this.potText.setText(a(Math.round(n.value))),
          onComplete: () => this.renderPot(!0),
        }));
    }
    throwChips(e, t, n, r, i, a) {
      let o = this.chipStack(e, t.x, t.y).setDepth(24).setAlpha(0);
      this.flying.add(o);
      let s = Math.min(60, Math.hypot(n.x - t.x, n.y - t.y) * 0.25),
        c = { t: 0 };
      this.tweens.add({
        targets: c,
        t: 1,
        delay: r,
        duration: i,
        ease: `Cubic.easeOut`,
        onStart: () => o.setAlpha(1),
        onUpdate: () => {
          let e = c.t;
          (o.setPosition(t.x + (n.x - t.x) * e, t.y + (n.y - t.y) * e - Math.sin(e * Math.PI) * s),
            o.setScale(1 + Math.sin(e * Math.PI) * 0.15));
        },
        onComplete: () => {
          (this.flying.delete(o), o.destroy(), a?.());
        },
      });
    }
    sweep(e) {
      let { deck: t } = this.frame;
      e.forEach((e, n) => {
        this.tweens.add({
          targets: e,
          x: t.x,
          y: t.y,
          angle: 0,
          alpha: 0,
          scale: 0.6,
          delay: n * 18,
          duration: s.sweepMs,
          ease: `Cubic.easeIn`,
          onComplete: () => e.destroy(),
        });
      });
    }
    placeButton(e) {
      let t = this.seatIndex(this.view.button);
      if (t < 0 || !this.view.dealKey) return;
      let n = this.buttonSpot(t);
      ((this.dealerButton = this.add.image(n.x, n.y, this.buttonTexture()).setDepth(7)),
        e &&
          !M() &&
          (this.dealerButton.setPosition(e.x, e.y),
          this.tweens.add({
            targets: this.dealerButton,
            x: n.x,
            y: n.y,
            duration: s.buttonMs,
            ease: `Cubic.easeInOut`,
          })));
    }
    flyArc(e, t, n, r, i, a) {
      if (M()) {
        (e.setPosition(t.x, t.y).setAngle(t.angle).setScale(i),
          this.tweens.add({ targets: e, alpha: 1, delay: n, duration: 160, onComplete: a }));
        return;
      }
      let o = { x: e.x, y: e.y, scale: e.scale };
      this.tweens.addCounter({
        from: 0,
        to: 1,
        delay: n,
        duration: r,
        ease: `Cubic.easeOut`,
        onStart: () => {
          o = { x: e.x, y: e.y, scale: e.scale };
        },
        onUpdate: (n) => {
          let r = n.getValue() ?? 0,
            a = t.x - o.x,
            c = t.y - o.y,
            l = Math.hypot(a, c) || 1,
            u = c / l,
            d = -a / l,
            f = (d <= 0 ? 1 : -1) * s.dealArc * l,
            p = (o.x + t.x) / 2 + u * f,
            m = (o.y + t.y) / 2 + d * f,
            h = 1 - r;
          e.setPosition(
            h * h * o.x + 2 * h * r * p + r * r * t.x,
            h * h * o.y + 2 * h * r * m + r * r * t.y,
          )
            .setAngle(t.angle - s.dealSpin * 360 * h)
            .setScale(o.scale + (i - o.scale) * r)
            .setAlpha(Math.min(1, r * 4));
        },
        onComplete: () => {
          (e.setPosition(t.x, t.y).setAngle(t.angle).setScale(i).setAlpha(1), a());
        },
      });
    }
    dealHand(e) {
      let { deck: t, backW: n, handW: r, stage: o } = this.frame,
        { blinds: c } = this.view;
      (e?.dealKey &&
        c.level > e.blinds.level &&
        this.time.delayedCall(s.blindsAtMs, () =>
          this.banner(`Blind ${a(c.small)}/${a(c.big)}`, `#7fe0ff`, 0.8),
        ),
        this.view.seats.forEach((e, t) => {
          if (e.bet <= 0) return;
          let n = this.chipLabel(a(e.bet), 0, 0, Math.max(12, 14 * o.unit))
              .setDepth(9)
              .setAlpha(0),
            r = this.betSpot(t);
          n.setPosition(r.x, r.y + this.frame.chipW * 0.45 + 9 * o.unit);
          let i = this.add.container(r.x, r.y);
          (this.bets.set(e.seat, { amount: e.bet, stack: i, label: n }),
            this.flying.add(i),
            this.throwChips(
              e.bet,
              this.holeSpot(t),
              r,
              s.blindsAtMs + t * 60,
              s.betFlightMs,
              () => {
                (this.flying.delete(i), i.destroy());
                let t = this.chipStack(e.bet, r.x, r.y).setDepth(6),
                  a = this.bets.get(e.seat);
                (a && (a.stack = t), this.tweens.add({ targets: n, alpha: 1, duration: 200 }));
              },
            ));
        }));
      let l = [-1, 1].map((e) =>
          Array.from({ length: 4 }, (r, i) =>
            this.add
              .image(t.x, t.y - i * 1.2, this.texture(X, n))
              .setDepth(22 + i * 0.01 + (e > 0 ? 0.05 : 0))
              .setAlpha(0),
          ),
        ),
        u = l.flat();
      this.tweens.add({ targets: u, alpha: 1, delay: s.shuffleAtMs - 200, duration: 200 });
      let d = s.riffleMs * 0.52;
      l.forEach((e, r) => {
        let i = r === 0 ? -1 : 1;
        this.tweens.chain({
          targets: e,
          tweens: Array.from({ length: s.riffles }, (e, r) => [
            {
              x: t.x + i * n * 0.75,
              angle: i * 9,
              delay: r === 0 ? s.shuffleAtMs : 0,
              duration: d,
              ease: `Sine.easeOut`,
            },
            { x: t.x, angle: 0, duration: s.riffleMs - d, ease: `Sine.easeIn` },
          ]).flat(),
        });
      });
      let f = i(this.view.seats, this.view.button),
        p = 0;
      for (let e = 0; e < 2; e++)
        for (let i of f) {
          let a = this.seatIndex(i),
            o = s.dealAtMs + p++ * s.dealStepMs;
          if (a === 0) {
            let i = this.myCardRest(e),
              a = this.add
                .image(t.x, t.y, this.texture(X, r))
                .setDepth(12 + e * 0.01)
                .setScale(n / r)
                .setAlpha(0);
            ((this.myCards[e] = a),
              this.flying.add(a),
              this.flyArc(a, i, o, s.dealFlightMs, 1, () => {
                this.tweens.chain({
                  targets: a,
                  tweens: [
                    {
                      scaleX: 0,
                      duration: s.flipMs / 2,
                      ease: `Sine.easeIn`,
                      onComplete: () => {
                        let t = this.view.hand[e];
                        t && a.setTexture(this.texture(t, r));
                      },
                    },
                    { scaleX: 1, duration: s.flipMs / 2, ease: `Back.easeOut` },
                  ],
                  onComplete: () => {
                    (this.flying.delete(a), this.syncHandLabel());
                  },
                });
              }));
            continue;
          }
          let c = this.seatCardRest(a, e, !1),
            l = this.add
              .image(t.x, t.y, this.texture(X, n))
              .setDepth(8 + e * 0.01)
              .setAlpha(0),
            u = this.seatCards.get(i) ?? [];
          ((u[e] = l),
            this.seatCards.set(i, u),
            this.flying.add(l),
            this.flyArc(l, c, o, s.dealFlightMs, 1, () => this.flying.delete(l)));
        }
      ((this.myCards = this.myCards.filter(Boolean)),
        this.myCards.length || this.layMine(),
        this.tweens.add({
          targets: u,
          alpha: 0,
          delay: s.dealAtMs + p * s.dealStepMs + 200,
          duration: 300,
          onComplete: () => u.forEach((e) => e.destroy()),
        }));
    }
    showMove(e, t) {
      let { seat: n, kind: r } = this.view.move,
        i = this.seatIndex(n);
      if (i < 0 || !r) return;
      let a = this.view.seats[i],
        o = e.seats.find((e) => e.seat === n),
        c = a.bet - (o?.bet ?? 0),
        l = !M(),
        u = this.holeSpot(i),
        d = this.betSpot(i),
        f = e.pot + e.seats.reduce((e, t) => e + t.bet, 0);
      if (
        (l &&
          (r === `raise` || r === `bet`) &&
          c > 0 &&
          c >= f &&
          this.time.delayedCall(s.betFlightMs, () =>
            this.cameras.main.shake(s.bigRaiseShakeMs, 0.004),
          ),
        c > 0)
      ) {
        let e = this.bets.get(n),
          r = () => {
            let e = this.bets.get(n);
            (e?.stack.destroy(), e?.label.destroy(), this.bets.delete(n), this.syncBets());
            let t = this.bets.get(n);
            if (t && l) {
              (t.label.setScale(1.5),
                this.tweens.add({
                  targets: t.label,
                  scale: 1,
                  duration: 300,
                  ease: `Back.easeOut`,
                }));
              let e = this.frame.chipW * s.chipBounce;
              (t.stack.setY(t.stack.y - e),
                this.tweens.add({
                  targets: t.stack,
                  y: t.stack.y + e,
                  duration: 240,
                  ease: `Bounce.easeOut`,
                }));
            }
          };
        l && t
          ? this.throwChips(c, u, d, 0, s.betFlightMs, () => {
              let e = this.chipStack(c, d.x, d.y).setDepth(6);
              this.tweens.add({
                targets: e,
                x: this.frame.pot.x,
                y: this.frame.pot.y,
                delay: s.collectAfterMoveMs - s.betFlightMs,
                duration: s.collectMs,
                ease: `Cubic.easeIn`,
                onComplete: () => e.destroy(),
              });
            })
          : l
            ? (e && this.flying.add(e.stack),
              this.throwChips(c, u, d, 0, s.betFlightMs, () => {
                (e && this.flying.delete(e.stack), r());
              }))
            : t || r();
      } else t || this.syncBets();
      (r === `fold` && this.foldCards(i, l),
        r === `allin`
          ? this.stampAllIn(i)
          : r !== `sb` && r !== `bb` && this.sayMove(i, v(r, this.view.move.amount), nt(r)),
        r === `check` && l && this.knock(u));
    }
    sayMove(e, t, n) {
      let { stage: r } = this.frame,
        i = this.add
          .text(0, 0, t, {
            padding: Z,
            fontFamily: I,
            fontStyle: `900`,
            color: n,
            stroke: `#08130d`,
            strokeThickness: 6,
          })
          .setOrigin(0.5)
          .setDepth(30)
          .setFontSize(Math.round(Math.max(18, 24 * r.unit))),
        a = Pe(this.frame, e, i.width, i.height);
      if ((i.setPosition(a.x, a.y), M())) {
        this.time.delayedCall(1100, () => i.destroy());
        return;
      }
      (i.setAlpha(0).setY(a.y - a.dir * 10),
        this.tweens.add({ targets: i, alpha: 1, y: a.y, duration: 220, ease: `Quad.easeOut` }),
        this.tweens.add({
          targets: i,
          y: a.y + a.dir * 22,
          alpha: 0,
          delay: 900,
          duration: 380,
          ease: `Quad.easeIn`,
          onComplete: () => i.destroy(),
        }));
    }
    knock(e) {
      for (let t = 0; t < 2; t++) {
        let n = this.add
          .ellipse(e.x, e.y, 30, 30 * q)
          .setStrokeStyle(3, 15323018, 0.8)
          .setDepth(7)
          .setAlpha(0);
        this.tweens.add({
          targets: n,
          scale: 2.6,
          alpha: { from: 0.9, to: 0 },
          delay: t * 150,
          duration: 500,
          ease: `Cubic.easeOut`,
          onComplete: () => n.destroy(),
        });
      }
    }
    foldCards(e, t) {
      if (e === 0) {
        this.syncMyCards();
        return;
      }
      let n = this.view.seats[e].seat,
        r = this.seatCards.get(n) ?? [];
      this.seatCards.delete(n);
      let { deck: i } = this.frame;
      r.forEach((e, n) => {
        if (!t) {
          e.destroy();
          return;
        }
        this.tweens.add({
          targets: e,
          x: i.x + (n - 0.5) * 12,
          y: i.y + 20,
          angle: e.angle + P.Math.Between(-90, 90),
          alpha: 0,
          scale: 0.8,
          delay: n * 60,
          duration: 520,
          ease: `Cubic.easeIn`,
          onComplete: () => e.destroy(),
        });
      });
    }
    stampAllIn(e) {
      let { stage: t, width: n } = this.frame;
      if (!M()) {
        let t = this.seatPoint(e),
          n = this.add
            .image(t.x, t.y, Q)
            .setDepth(3)
            .setTint($)
            .setBlendMode(P.BlendModes.ADD)
            .setDisplaySize(this.frame.seatW * 2, this.frame.seatW * 1.2)
            .setAlpha(0);
        this.tweens.add({
          targets: n,
          alpha: { from: 0, to: 0.9 },
          delay: s.betFlightMs * 0.5,
          duration: s.allInFlashMs / 2,
          yoyo: !0,
          onComplete: () => n.destroy(),
        });
      }
      let r =
          e === 0
            ? { x: this.frame.table.cx, y: this.betSpot(0).y - 30 * t.unit }
            : this.holeSpot(e),
        i = this.add
          .text(r.x, r.y, `ALL IN`, {
            padding: Z,
            fontFamily: I,
            fontStyle: `900`,
            color: `#ffd84a`,
            stroke: `#5a1208`,
            strokeThickness: 9,
          })
          .setOrigin(0.5)
          .setDepth(32)
          .setFontSize(Math.round(Math.max(28, 40 * t.unit)))
          .setAngle(-8);
      if ((i.setX(P.Math.Clamp(i.x, i.width / 2 + 6, n - i.width / 2 - 6)), M())) {
        this.time.delayedCall(1400, () => i.destroy());
        return;
      }
      let a = this.add
        .image(i.x, i.y, Q)
        .setDepth(31)
        .setTint(16742938)
        .setBlendMode(P.BlendModes.ADD)
        .setDisplaySize(i.width * 1.8, i.width * 1.8)
        .setAlpha(0);
      (i.setScale(3).setAlpha(0),
        this.tweens.add({
          targets: i,
          scale: 1,
          alpha: 1,
          duration: 260,
          ease: `Quad.easeIn`,
          onComplete: () => {
            (this.cameras.main.shake(260, 0.008),
              this.tweens.add({
                targets: a,
                alpha: { from: 0.9, to: 0 },
                scale: a.scale * 1.4,
                duration: 700,
                onComplete: () => a.destroy(),
              }));
            let e = this.add
              .circle(i.x, i.y, i.width * 0.3)
              .setStrokeStyle(5, 16767050, 1)
              .setDepth(31);
            (this.tweens.add({
              targets: e,
              scale: 3,
              alpha: 0,
              duration: 600,
              ease: `Cubic.easeOut`,
              onComplete: () => e.destroy(),
            }),
              this.sparks(i.x, i.y, i.width * 0.6, 14));
          },
        }),
        this.tweens.add({
          targets: i,
          scale: 1.08,
          delay: 300,
          duration: 380,
          yoyo: !0,
          repeat: 1,
          ease: `Sine.easeInOut`,
        }),
        this.tweens.add({
          targets: i,
          alpha: 0,
          y: i.y - 20,
          delay: 1500,
          duration: 400,
          onComplete: () => i.destroy(),
        }));
    }
    sparks(e, t, n, r) {
      for (let i = 0; i < r; i++) {
        let r = Math.random() * Math.PI * 2,
          a = n * (0.6 + Math.random() * 0.8),
          o = this.add.circle(e, t, P.Math.Between(2, 4), i % 2 ? 16773568 : $).setDepth(33);
        this.tweens.add({
          targets: o,
          x: e + Math.cos(r) * a,
          y: t + Math.sin(r) * a,
          alpha: 0,
          scale: 0.3,
          duration: P.Math.Between(500, 850),
          ease: `Quad.easeOut`,
          onComplete: () => o.destroy(),
        });
      }
    }
    collect(e) {
      let t = !M(),
        { pot: n } = this.frame,
        r = [...this.bets.entries()];
      if ((this.bets.clear(), !t || !r.length)) {
        for (let [, e] of r) (e.stack.destroy(), e.label.destroy());
        ((this.potShown = this.view.pot), this.renderPot(!1));
        return;
      }
      r.forEach(([, t], r) => {
        (this.flying.add(t.stack),
          this.tweens.add({
            targets: t.label,
            alpha: 0,
            delay: e,
            duration: 200,
            onComplete: () => t.label.destroy(),
          }),
          this.tweens.add({
            targets: t.stack,
            x: n.x,
            y: n.y,
            delay: e + r * 50,
            duration: s.collectMs,
            ease: `Cubic.easeIn`,
            onComplete: () => {
              (this.flying.delete(t.stack), t.stack.destroy());
            },
          }));
      });
      let i = this.view.pot;
      this.time.delayedCall(e + s.collectMs, () => this.countPot(i, s.countMs));
    }
    dealBoard(e, t) {
      let n = !M(),
        { deck: r, boardW: i, backW: a } = this.frame,
        o = this.view.seats.filter((e) => e.shown.length === 2).length >= 2,
        c = this.view.board.slice(e);
      if (!n) {
        c.forEach((t, n) => this.boardImages.push(this.boardCard(e + n, t)));
        return;
      }
      let l = this.add.image(r.x, r.y, this.texture(X, a)).setDepth(20).setAlpha(0);
      this.tweens.add({
        targets: l,
        alpha: 1,
        delay: t,
        duration: 160,
        yoyo: !0,
        hold: c.length * s.boardStepMs + 220,
        onComplete: () => l.destroy(),
      });
      let u = o ? s.runoutFlipAtMs : s.boardFlipAtMs;
      c.forEach((n, l) => {
        let d = e + l,
          f = this.frame.slots[d],
          p = this.add
            .image(r.x, r.y, this.texture(X, i))
            .setDepth(5)
            .setScale(a / i)
            .setAlpha(0);
        ((this.boardImages[d] = p), this.flying.add(p));
        let m = o && d === 4,
          h = m ? s.flipMs * 2.4 : s.flipMs,
          g = this.texture(n, i),
          _ = f.y - s.squeezeLift * this.frame.stage.unit,
          v = u + l * s.boardFlipStepMs - l * s.boardStepMs - s.boardFlightMs,
          y = c.length === 1;
        this.tweens.chain({
          targets: p,
          tweens: [
            {
              x: f.x,
              y: f.y,
              scale: 1,
              alpha: 1,
              delay: t + l * s.boardStepMs,
              duration: s.boardFlightMs,
              ease: `Cubic.easeOut`,
            },
            ...(y
              ? [{ y: _, scaleY: 1.06, delay: v, duration: s.riverHoldMs, ease: `Sine.easeInOut` }]
              : []),
            {
              scaleX: 0,
              scaleY: m ? 1.12 : y ? 1.06 : 1,
              delay: y ? 0 : v,
              duration: h / 2,
              ease: `Sine.easeIn`,
              onComplete: () => p.setTexture(g),
            },
            { scaleX: 1, scaleY: 1, y: f.y, duration: h / 2, ease: `Back.easeOut` },
          ],
          onComplete: () => {
            (this.flying.delete(p), m && this.cameras.main.shake(180, 0.006));
            let e = this.add
              .image(f.x, f.y, Q)
              .setDepth(5.5)
              .setTint(16773568)
              .setBlendMode(P.BlendModes.ADD)
              .setDisplaySize(i * 1.6, i * 1.6)
              .setAlpha(0.7);
            this.tweens.add({
              targets: e,
              alpha: 0,
              scale: e.scale * 1.3,
              duration: 450,
              onComplete: () => e.destroy(),
            });
          },
        });
      });
    }
    exposeCards(e, t) {
      _(e.seats, this.view.seats, this.view.button).forEach((e, n) =>
        this.flipSeat(e, t + n * s.showStepMs),
      );
    }
    flipSeat(e, t) {
      let n = this.seatIndex(e),
        r = this.view.seats[n];
      if (n <= 0 || !r || r.shown.length !== 2) return;
      let i = !M(),
        a = this.seatCards.get(e) ?? [],
        o = [0, 1].map((e) => {
          let o = this.seatCardRest(n, e, !0),
            c =
              a[e] ??
              this.add.image(o.x, o.y, this.texture(X, this.frame.backW)).setDepth(8 + e * 0.01),
            l = this.texture(r.shown[e], o.width);
          if (!i) return (c.setTexture(l).setPosition(o.x, o.y).setAngle(o.angle).setScale(1), c);
          this.flying.add(c);
          let u = o.width / this.frame.backW;
          return (
            this.tweens.chain({
              targets: c,
              tweens: [
                {
                  x: o.x,
                  y: o.y,
                  angle: o.angle,
                  scaleX: 0,
                  scaleY: u,
                  delay: t + e * 90,
                  duration: s.flipMs / 2 + 120,
                  ease: `Sine.easeIn`,
                  onComplete: () => c.setTexture(l).setScale(0, 1),
                },
                { scaleX: 1, duration: s.flipMs / 2, ease: `Back.easeOut` },
              ],
              onComplete: () => this.flying.delete(c),
            }),
            c
          );
        });
      this.seatCards.set(e, o);
    }
    showdown(e) {
      let t = !M(),
        { foldWin: n } = this.view,
        r = n ? [] : _(e.seats, this.view.seats, this.view.button);
      (n ||
        (r.forEach((e, t) => this.flipSeat(e, s.showAtMs + t * s.showStepMs)),
        this.view.seats.forEach((e, n) => {
          if (!e.handName) return;
          let i = r.indexOf(e.seat),
            a = i >= 0 ? s.showAtMs + i * s.showStepMs + s.flipMs + s.namesAfterMs : s.showAtMs;
          this.time.delayedCall(t ? a : 0, () => this.nameHand(n, e.handName, e.won > 0));
        }),
        this.time.delayedCall(t ? p(r.length) : 0, () => this.lightWinners(t))),
        this.time.delayedCall(t ? d(n, r.length) : 0, () => this.pushPot()));
    }
    nameHand(e, t, n) {
      let { stage: r, width: i } = this.frame,
        a =
          e === 0
            ? { x: this.frame.handX, y: this.frame.handY + this.frame.handW * Y * 0.32 }
            : this.holeSpot(e),
        o = this.frame.shownW * Y,
        s = e === 0 ? a.y : a.y + o * 0.5 - 4,
        c = this.add
          .text(0, 0, t, {
            padding: Z,
            fontFamily: I,
            fontStyle: `900`,
            color: n ? `#1b1206` : `#f3eedd`,
          })
          .setOrigin(0.5)
          .setFontSize(Math.round(Math.max(12, 14 * r.unit))),
        l = c.width + 14,
        u = c.height - 6,
        d = this.add
          .graphics()
          .fillStyle(n ? $ : 1054740, n ? 1 : 0.88)
          .fillRoundedRect(-l / 2, -u / 2, l, u, u / 2);
      n || d.lineStyle(1, 16777215, 0.25).strokeRoundedRect(-l / 2, -u / 2, l, u, u / 2);
      let f = P.Math.Clamp(a.x, l / 2 + 4, i - l / 2 - 4),
        p = this.add.container(f, s, [d, c]).setDepth(28);
      (e === 0 && ((this.mineNamed = !0), this.syncHandLabel()),
        !M() &&
          (p.setScale(0.3).setAlpha(0),
          this.tweens.add({
            targets: p,
            scale: 1,
            alpha: 1,
            duration: 260,
            ease: `Back.easeOut`,
          })));
    }
    lightWinners(e) {
      let t = this.view.seats.filter((e) => e.won > 0 && e.best.length);
      if (!t.length) return;
      let n = new Set(t.flatMap((e) => e.best)),
        r = [],
        i = [];
      (this.boardImages.forEach((e, t) => (n.has(this.view.board[t] ?? ``) ? r : i).push(e)),
        this.view.seats.forEach((e, t) => {
          let a = t === 0 ? this.myCards : (this.seatCards.get(e.seat) ?? []),
            o = t === 0 ? this.view.hand : e.shown;
          a.forEach((t, a) => (e.won > 0 && n.has(o[a] ?? ``) ? r : i).push(t));
        }));
      for (let e of i) e.setTint(6975340);
      for (let t of r) {
        let n = tt(t.displayWidth),
          r = n * Y,
          i = this.add
            .graphics()
            .setPosition(t.x, t.y - (e ? 10 : 6))
            .setAngle(t.angle)
            .setDepth(t.depth - 0.002)
            .lineStyle(4, $, 1)
            .strokeRoundedRect(-n / 2 - 2, -r / 2 - 2, n + 4, r + 4, n * Xe + 2);
        if (!e) {
          t.setY(t.y - 6);
          continue;
        }
        (i.setAlpha(0),
          this.tweens.add({ targets: t, y: t.y - 10, duration: 260, ease: `Back.easeOut` }),
          this.tweens.add({
            targets: i,
            alpha: { from: 1, to: 0.65 },
            duration: 600,
            yoyo: !0,
            repeat: 3,
          }));
      }
      if (!e) return;
      let a = t.length > 1,
        o = t[0].handName,
        s = t.some((e) => e.isMe);
      this.banner(a ? `${o} · chia pot` : o, s ? `#ffd84a` : `#fff2d0`, 1);
    }
    pushPot() {
      let e = !M(),
        t = this.view.seats
          .map((e, t) => ({ seat: e, index: t }))
          .filter(({ seat: e }) => e.won > 0);
      ((this.potShown = 0), this.renderPot(!1));
      let { pot: n, stage: r } = this.frame;
      t.forEach(({ seat: t, index: i }, o) => {
        let c = i === 0 ? { x: this.frame.myCard.x, y: this.frame.myCard.y } : this.seatPoint(i),
          l = this.chipLabel(
            `+${a(t.won)}`,
            c.x,
            c.y,
            Math.max(20, 26 * r.unit),
            `#7dff9a`,
          ).setDepth(34),
          u = Pe(this.frame, i, l.width, l.height);
        l.setPosition(u.x, u.y);
        let d = () => {
          (this.tweens.add({
            targets: l,
            y: u.y + u.dir * 26,
            alpha: 0,
            delay: s.winningsHoldMs,
            duration: s.winningsFadeMs,
            onComplete: () => l.destroy(),
          }),
            this.sparks(c.x, c.y, 40 * r.unit, 10));
        };
        if (!e) {
          this.time.delayedCall(1400, () => l.destroy());
          return;
        }
        let f = o * s.splitGapMs,
          p = s.streamChips * s.streamStepMs,
          m = Le(t.won).flatMap((e, t) =>
            Array.from({ length: Math.min(e, s.streamChips) }, () => t),
          ),
          h = { value: 0 };
        (l
          .setText(`+0`)
          .setAlpha(0)
          .setY(u.y - u.dir * 10),
          this.tweens.add({
            targets: l,
            alpha: 1,
            y: u.y,
            delay: f + s.pushMs * 0.6,
            duration: 240,
            ease: `Quad.easeOut`,
          }),
          this.tweens.add({
            targets: h,
            value: t.won,
            delay: f + s.pushMs * 0.6,
            duration: p + s.pushMs * 0.4,
            ease: `Quad.easeOut`,
            onUpdate: () => l.setText(`+${a(Math.round(h.value))}`),
            onComplete: () => l.setText(`+${a(t.won)}`),
          }));
        for (let e = 0; e < s.streamChips; e++) {
          let t = m[e % Math.max(1, m.length)] ?? K.length - 1,
            i = {
              x: c.x + P.Math.Between(-8, 8) * r.unit,
              y: c.y + P.Math.Between(-5, 5) * r.unit,
            },
            a = e === s.streamChips - 1;
          this.throwChips(K[t].value, n, i, f + e * s.streamStepMs, s.pushMs, a ? d : void 0);
        }
      });
    }
    banner(e, t, n) {
      let { table: r, stage: i, boardW: a, width: o } = this.frame,
        s = { x: r.cx, y: this.frame.slots[0].y - a * Y * 0.9 },
        c = this.add
          .text(s.x, s.y, e, {
            padding: Z,
            fontFamily: I,
            fontStyle: `900`,
            color: t,
            stroke: `#1a0d08`,
            strokeThickness: 8,
          })
          .setOrigin(0.5)
          .setDepth(36)
          .setFontSize(Math.round(Math.max(26, 38 * i.unit)));
      c.width > o - 24 && c.setScale((o - 24) / c.width);
      let l = c.scale;
      if (M()) {
        this.time.delayedCall(1600 * n, () => c.destroy());
        return;
      }
      let u = Math.min(o * 0.6, 260 * i.unit),
        d = this.add.graphics().setPosition(s.x, s.y).setDepth(35).setBlendMode(P.BlendModes.ADD);
      for (let e = 0; e < 18; e++) {
        let t = (e / 18) * Math.PI * 2;
        d.fillStyle(16765834, 0.18).fillTriangle(
          0,
          0,
          Math.cos(t - 0.04) * u,
          Math.sin(t - 0.04) * u,
          Math.cos(t + 0.04) * u,
          Math.sin(t + 0.04) * u,
        );
      }
      (d.setScale(0.2),
        this.tweens.add({ targets: d, scale: 1, angle: 30, duration: 1400, ease: `Cubic.easeOut` }),
        this.tweens.add({
          targets: d,
          alpha: 0,
          delay: 900 * n,
          duration: 700,
          onComplete: () => d.destroy(),
        }),
        c.setScale(l * 0.3).setAlpha(0),
        this.tweens.add({
          targets: c,
          scale: l,
          alpha: 1,
          duration: 320,
          ease: `Back.easeOut`,
          easeParams: [2.5],
        }),
        this.tweens.add({
          targets: c,
          alpha: 0,
          y: s.y - 16,
          delay: 1700 * n,
          duration: 450,
          onComplete: () => c.destroy(),
        }),
        this.sparks(s.x, s.y, u * 0.6, 16));
    }
    syncSeatsOut() {
      if (this.view.phase !== `showdown`)
        for (let e of this.view.seats) {
          if (!e.out) continue;
          let t = this.seatCards.get(e.seat);
          if (t) {
            for (let e of t)
              M()
                ? e.destroy()
                : this.tweens.add({
                    targets: e,
                    alpha: 0,
                    y: e.y + 30,
                    duration: 500,
                    onComplete: () => e.destroy(),
                  });
            this.seatCards.delete(e.seat);
          }
        }
    }
    syncHandLabel() {
      let e = this.view.seats[0],
        t =
          !this.mineNamed &&
          !!(
            this.view.myHandName &&
            e?.inHand &&
            !e.folded &&
            !e.out &&
            this.myCards.length &&
            this.myCards.every((e) => !this.flying.has(e))
          );
      t !== this.handShown && ((this.handShown = t), this.handlers.onHandShown?.(t));
    }
    syncTurn() {
      let e = this.view.seats.find((e) => e.isTurn)?.seat ?? ``;
      if (e === this.turnGlowSeat && this.turnGlow) return;
      this.turnGlowSeat = e;
      let t = this.turnGlow;
      ((this.turnGlow = null),
        t &&
          this.tweens.add({ targets: t, alpha: 0, duration: 250, onComplete: () => t.destroy() }));
      let n = this.seatIndex(e);
      if (n < 0) return;
      let r = n === 0 ? { x: this.frame.handX, y: this.frame.handY } : this.seatPoint(n),
        i = n === 0 ? this.frame.handW * 3.2 : this.frame.seatW * 1.5,
        a = this.add
          .image(r.x, r.y, Q)
          .setDepth(n === 0 ? 11 : 3)
          .setTint($)
          .setBlendMode(P.BlendModes.ADD)
          .setDisplaySize(i, i * (n === 0 ? 0.75 : 0.6))
          .setAlpha(0);
      if (((this.turnGlow = a), M())) {
        a.setAlpha(0.35);
        return;
      }
      this.tweens.add({
        targets: a,
        alpha: { from: 0.2, to: 0.5 },
        duration: 800,
        yoyo: !0,
        repeat: -1,
        ease: `Sine.easeInOut`,
      });
    }
  },
  et = (e) => `poker:${e}`,
  tt = (e) => e / (1 + 2 * Ge);
function nt(e) {
  switch (e) {
    case `fold`:
      return `#c9c4b8`;
    case `check`:
      return `#bfe8ff`;
    case `call`:
      return `#9ff0b8`;
    default:
      return `#ffd84a`;
  }
}
function rt({
  session: e,
  sounds: t,
  deck: n,
  insets: r,
  covered: i,
  inLobby: a = !1,
  bubbles: o,
  children: s,
}) {
  let c = (0, H.useCallback)((e) => new $e(e, n), [n]),
    [l, u] = (0, H.useState)(null),
    { state: d, hand: f, mySeat: p, phase: g, isMyTurn: _ } = e,
    v = e.matchStatus === `won` || e.matchStatus === `draw`,
    y = e.matchStatus === `playing` || (v && !a),
    b = (0, H.useMemo)(() => h(e), [e]),
    x = d?.board,
    S = (0, H.useMemo)(() => (x ? Array.from(x) : []), [x]),
    C = y ? m(f, S) : null,
    w = e.isSpectator ? (b[0]?.shown ?? []).join() : null,
    T = (0, H.useMemo)(() => (w === null ? f : w ? w.split(`,`) : []), [f, w]),
    [E, D] = (0, H.useState)(!1),
    O = (0, H.useMemo)(() => ({ onLayout: u, onHover: t.hover, onHandShown: D }), [t.hover]),
    k = (0, H.useMemo)(
      () => ({
        dealKey: y && d?.handNumber ? `${d?.game ?? 0}:${d?.handNumber}` : ``,
        freshDeal: g === `deal`,
        phase: g ?? ``,
        seats: y ? b : [],
        hand: y ? T : [],
        board: y ? S : [],
        pot: y ? (d?.pot ?? 0) : 0,
        button: d?.button ?? ``,
        move: {
          seq: d?.moveSeq ?? 0,
          seat: d?.moveSeat ?? ``,
          kind: d?.moveKind ?? ``,
          amount: d?.moveAmount ?? 0,
        },
        collectSeq: d?.collectSeq ?? 0,
        resultSeq: d?.resultSeq ?? 0,
        foldWin: d?.foldWin ?? !1,
        myTurn: _,
        myHandName: C,
        blinds: { small: d?.smallBlind ?? 0, big: d?.bigBlind ?? 0, level: d?.level ?? 0 },
        celebrate: v && !!p && d?.winner === p,
        insets: r,
        dimmed: i,
      }),
      [
        S,
        T,
        i,
        v,
        y,
        r,
        p,
        C,
        g,
        b,
        _,
        d?.bigBlind,
        d?.button,
        d?.collectSeq,
        d?.foldWin,
        d?.game,
        d?.handNumber,
        d?.level,
        d?.moveAmount,
        d?.moveKind,
        d?.moveSeat,
        d?.moveSeq,
        d?.pot,
        d?.resultSeq,
        d?.smallBlind,
        d?.winner,
      ],
    );
  return (0, U.jsxs)(`div`, {
    className: `poker-theme poker-stage`,
    style: {
      "--poker-dock": `${r.bottom}px`,
      ...(l ? { "--poker-raise-lift": `${Fe(l, r)}px` } : {}),
    },
    children: [
      (0, U.jsx)(oe, {
        createScene: c,
        handlers: O,
        view: k,
        size: Ye,
        pixelArt: n.pixelArt,
        className: `poker-board`,
        label: `Bàn Poker`,
      }),
      (0, U.jsxs)(`div`, {
        className: `poker-overlays`,
        children: [
          y && !i && l && (0, U.jsx)(we, { session: e, seats: b, layout: l, bubbles: o }),
          y && !i && (0, U.jsx)(Te, { session: e, compact: l?.compact }),
          y &&
            !i &&
            l &&
            (0, U.jsx)(Ee, { hand: f, board: S, at: l.handLabel, width: l.width, shown: E }),
          s,
        ],
      }),
    ],
  });
}
var it = {
    shuffle: _e.shuffle,
    flip: _e.flip,
    hover: _e.hover,
    knock: R((e, t, n, r) => {
      for (let i of [0, 0.13])
        (ge(e, t, n, r, i, 190, 80, 0.09, 0.55),
          V(e, t, n, r, { at: i, length: 0.03, level: 0.22, filter: `lowpass`, freq: 900 }));
    }),
    fold: R((e, t, n, r) => {
      (V(e, t, n, r, {
        at: 0,
        length: 0.22,
        level: 0.3,
        filter: `bandpass`,
        freq: 2600,
        sweepTo: 1200,
        q: 0.9,
        attack: 0.04,
      }),
        V(e, t, n, r, { at: 0.2, length: 0.03, level: 0.18, filter: `highpass`, freq: 2e3 }));
    }),
    allIn: R((e, t, n, r) => {
      (ge(e, t, n, r, 0, 120, 38, 0.6, 0.75),
        V(e, t, n, r, {
          at: 0,
          length: 0.25,
          level: 0.18,
          filter: `lowpass`,
          freq: 900,
          sweepTo: 200,
        }),
        N([
          { freq: 196, slideTo: 392, at: 0.05, length: 0.5, wave: `sawtooth`, level: 0.07 },
          { freq: 293.66, slideTo: 587.33, at: 0.05, length: 0.5, wave: `square`, level: 0.045 },
        ])(e, t, { start: n, pitch: r }));
    }),
    count: R((e, t, n, r) => {
      z(e, t, n, r, 0, 1567.98, 0.18, 0.16);
    }),
    payout: R((e, t, n, r) => {
      ([1046.5, 1318.5, 1568, 2093, 2637].forEach((i, a) => z(e, t, n, r, a * 0.055, i, 0.5, 0.15)),
        N([{ freq: 523.25, at: 0, length: 0.7, wave: `triangle`, level: 0.12 }])(e, t, {
          start: n,
          pitch: r,
        }));
    }),
    board: R((e, t, n, r) => {
      (V(e, t, n, r, { at: 0, length: 0.035, level: 0.4, filter: `highpass`, freq: 2200, q: 0.7 }),
        z(e, t, n, r, 0.01, 880, 0.3, 0.16));
    }),
    better: R((e, t, n, r) => {
      (z(e, t, n, r, 0, 1318.5, 0.3, 0.22), z(e, t, n, r, 0.07, 1760, 0.45, 0.24));
    }),
    winner: B(
      N([
        { freq: 783.99, at: 0, length: 0.12, wave: `sine`, level: 0.2 },
        { freq: 1046.5, at: 0.06, length: 0.12, wave: `sine`, level: 0.2 },
        { freq: 1318.5, at: 0.12, length: 0.14, wave: `sine`, level: 0.2 },
        { freq: 1568, at: 0.18, length: 0.8, wave: `sine`, level: 0.16 },
        { freq: 523.25, at: 0.18, length: 0.9, wave: `triangle`, level: 0.22 },
        { freq: 659.25, at: 0.18, length: 0.9, wave: `triangle`, level: 0.16 },
      ]),
    ),
    beaten: R((e, t, n, r) => {
      he(e, t, n, r, 0, 233, 150, 0.5, 0.16);
    }),
    level: R((e, t, n, r) => {
      (z(e, t, n, r, 0, 987.77, 0.4, 0.22), z(e, t, n, r, 0.14, 1318.5, 0.6, 0.24));
    }),
    deal: L,
    dealAlt: fe,
    place1: `/assets/chips_place_1-CXX2Dd_2.wav`,
    place2: `/assets/chips_place_2-iAvnt_Ek.wav`,
    place3: `/assets/chips_place_3-CJ1dS5zv.wav`,
    stack: `/assets/chips_stack-EeZ7Jaou.wav`,
    stackBig: `/assets/chips_stack_2-WebFQNrZ.wav`,
    gather: `/assets/chips_gather-Doc6mpFM.wav`,
    gather2: `/assets/chips_gather_2-DJ4Tfbc-.wav`,
    gather3: `/assets/chips_gather_3-CTBCfe14.wav`,
    drop: `/assets/chips_drop-CC5c2iP9.wav`,
    sack: `/assets/chips_in_sack_short-QXiW5Dw_.wav`,
    turn: pe,
    win: te.win,
    lose: te.lose,
  },
  at = {
    knock: `select`,
    fold: `select`,
    stack: `place`,
    allIn: `heavy`,
    win: `win`,
    lose: `loss`,
  },
  ot = 5,
  st = (e) => 2 ** (Math.min(e, 12) / 12),
  ct = [`place1`, `place2`, `place3`],
  lt = (e, t) => Math.min(1, Math.log2(1 + e / Math.max(1, t)) / 5);
function ut(e, t, n) {
  let r = re(it, at),
    a = e.state,
    o = a !== void 0,
    c = e.matchStatus ?? ``,
    l = {
      key: `${e.roomId}:${a?.game ?? 0}`,
      hand: a?.handNumber ?? 0,
      level: a?.level ?? 0,
      moveSeq: a?.moveSeq ?? 0,
      collectSeq: a?.collectSeq ?? 0,
      board: a?.board?.length ?? 0,
      resultSeq: a?.resultSeq ?? 0,
      seats: t,
      status: c,
      myHandName: n,
    },
    u = (0, H.useRef)(null),
    f = a?.button ?? ``,
    m = a?.moveKind ?? ``,
    h = a?.moveSeat ?? ``,
    g = a?.foldWin ?? !1,
    v = a?.winner ?? ``,
    y = e.mySeat,
    b = a?.moveAmount ?? 0,
    x = a?.bigBlind ?? 20,
    S = a?.pot ?? 0,
    C = (0, H.useRef)(0),
    w = (e) => r(ct[C.current++ % ct.length], { pitchJitter: 0.06, ...e });
  (0, H.useEffect)(() => {
    if (!o) {
      u.current = null;
      return;
    }
    let e = u.current,
      t = l;
    if (((u.current = t), !e)) return;
    let n = (e) => e / 1e3,
      a = e.key !== t.key;
    if (c === `playing` && t.hand > 0 && (a || t.hand !== e.hand)) {
      !a && t.level > e.level && r(`level`, { volume: 0.5, delay: n(s.blindsAtMs) });
      for (let e = 0; e < 2; e++)
        w({ volume: 0.45, rate: 1.06, delay: n(s.blindsAtMs + e * 60 + s.betFlightMs * 0.9) });
      for (let e = 0; e < s.riffles; e++)
        r(`shuffle`, {
          volume: 0.55,
          pitchJitter: 0.05,
          delay: n(s.shuffleAtMs + (e + 0.52) * s.riffleMs),
        });
      let o = i(t.seats, f).length * 2;
      for (let e = 0; e < o; e++)
        r(e % 2 ? `dealAlt` : `deal`, {
          volume: 0.25,
          pitchJitter: 0.04,
          delay: n(s.dealAtMs + e * s.dealStepMs + s.dealFlightMs * 0.8),
        });
      return;
    }
    if (a) return;
    let C = t.moveSeq !== e.moveSeq,
      T = t.collectSeq !== e.collectSeq;
    if (C) {
      let e = h === y;
      switch (m) {
        case `check`:
          r(`knock`, { volume: 0.6 });
          break;
        case `fold`:
          r(`fold`, { volume: 0.5 });
          break;
        case `allin`:
          (r(`drop`, { volume: 0.8, delay: n(200) }),
            r(`allIn`, { volume: 0.7, delay: n(260) }),
            r(`stack`, { volume: 0.6, rate: 0.9, delay: n(350) }),
            setTimeout(() => ne(e ? 220 : 80), 260));
          break;
        case `call`:
        case `bet`:
        case `raise`: {
          let e = lt(b, x),
            t = n(s.betFlightMs * 0.88),
            i = 1.08 - e * 0.18;
          (w({ volume: 0.55 + e * 0.2, rate: i, delay: t }),
            m !== `call` &&
              r(`stack`, { volume: 0.5 + e * 0.3, rate: i, pitchJitter: 0.04, delay: t + 0.07 }),
            m !== `call` && e > 0.55 && r(`gather3`, { volume: 0.4, rate: i, delay: t + 0.14 }));
          break;
        }
      }
    }
    if (T) {
      let e = C ? s.collectAfterMoveMs : 0;
      r(Math.random() < 0.5 ? `gather` : `gather3`, {
        volume: 0.6,
        pitchJitter: 0.04,
        delay: n(e + s.collectMs * 0.55),
      });
      let t = Math.round(2 + lt(S, x) * 5);
      for (let i = 0; i < t; i++)
        r(`count`, {
          volume: 0.45,
          rate: st(i * 2),
          delay: n(e + s.collectMs + (i * s.countMs) / t),
        });
    }
    if (t.board > e.board) {
      let i = t.seats.filter((e) => e.shown.length === 2).length >= 2,
        a = T ? s.collectMs : 0,
        o = i ? s.runoutFlipAtMs : s.boardFlipAtMs;
      for (let c = 0; c < t.board - e.board; c++) {
        r(`deal`, { volume: 0.22, delay: n(a + c * s.boardStepMs + s.boardFlightMs * 0.7) });
        let t = i && e.board + c === 4;
        r(`board`, {
          volume: 0.5,
          rate: st(e.board + c),
          delay: n(a + o + c * s.boardFlipStepMs + (t ? s.flipMs * 1.2 : s.flipMs / 2)),
        });
      }
    }
    if (t.resultSeq !== e.resultSeq && t.resultSeq) {
      let i = g ? [] : _(e.seats, t.seats, f);
      i.forEach((e, t) =>
        r(`flip`, {
          volume: 0.5,
          rate: st(t * 2),
          delay: n(s.showAtMs + t * s.showStepMs + s.flipMs / 2),
        }),
      );
      let a = t.seats.some((e) => e.isMe && e.won > 0),
        o = t.seats.some((e) => e.isMe && e.handName);
      if (!g) {
        let e = n(p(i.length));
        r(a || !o ? `winner` : `beaten`, { volume: 0.5, delay: e });
      }
      let c = d(g, i.length),
        l = lt(
          t.seats.reduce((e, t) => Math.max(e, t.won), 0),
          x,
        ),
        u = n(c + s.pushMs);
      (r(`gather2`, { volume: 0.55, delay: n(c + s.pushMs * 0.15) }),
        r(`stackBig`, { volume: 0.55 + l * 0.25, rate: 1.05 - l * 0.12, delay: u - 0.05 }),
        l > 0.5 && r(`sack`, { volume: 0.5, delay: u + 0.12 }),
        r(`payout`, { volume: a ? 0.6 : 0.3, delay: u + 0.05 }));
    } else
      t.myHandName &&
        e.myHandName &&
        t.myHandName !== e.myHandName &&
        t.board > e.board &&
        r(`better`, {
          volume: 0.4,
          delay: n(
            (T ? s.collectMs : 0) + s.boardFlipAtMs + (t.board - e.board) * s.boardFlipStepMs + 150,
          ),
        });
    e.status === `playing` &&
      c === `won` &&
      r(!y || v === y ? `win` : `lose`, { volume: 0.5, delay: 1.2 });
  });
  let T = e.isMyTurn,
    E = (0, H.useRef)(T);
  ((0, H.useEffect)(() => {
    let e = E.current;
    ((E.current = T), T && !e && r(`turn`, { volume: 0.6, category: `game` }));
  }, [T, r]),
    me(o && e.isMyTurn ? e.turnSecondsLeft : null, ot, ot));
  let D = (0, H.useCallback)(() => r(`hover`, { volume: 0.5, pitchJitter: 0.08 }), [r]),
    O = (0, H.useRef)(0);
  return {
    hover: D,
    nudge: (0, H.useCallback)(
      (e) => {
        let t = performance.now();
        t - O.current < 55 ||
          ((O.current = t),
          r(`place3`, { volume: 0.35, rate: st(Math.min(12, e)) * 0.94, pitchJitter: 0.02 }),
          ee() && ie(`select`));
      },
      [r],
    ),
  };
}
function dt(e, t, n, r) {
  let [i, a] = (0, H.useState)(e),
    o = (0, H.useRef)({ turnSeat: e, moveSeq: t, boardLength: r }),
    s = (0, H.useRef)(null);
  return (
    (0, H.useEffect)(() => {
      let i = o.current;
      if (((o.current = { turnSeat: e, moveSeq: t, boardLength: r }), e === i.turnSeat)) return;
      let c = t === i.moveSeq ? null : n,
        u = r > i.boardLength ? i.boardLength : null;
      (s.current && clearTimeout(s.current), (s.current = setTimeout(() => a(e), e ? l(c, u) : 0)));
    }, [r, n, t, e]),
    (0, H.useEffect)(
      () => () => {
        s.current && clearTimeout(s.current);
      },
      [],
    ),
    i
  );
}
var ft = {
    MATCH_NOT_PLAYING: `Chưa phải lúc này.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    CANNOT_CHECK: `Đang có cược: theo hoặc bỏ bài.`,
    NOTHING_TO_CALL: `Không có cược để theo.`,
    INVALID_RAISE: `Mức tố không hợp lệ.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng được đổi luật.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các trận.`,
  },
  pt = [];
function mt() {
  let t = E({ gameId: `poker`, rejectionText: ft }),
    { room: i, state: a, send: o } = t,
    [s, c] = (0, H.useState)(null);
  (0, H.useEffect)(() => {
    if (!i) return;
    let t = i.onMessage(r, (e) => c({ ...e, roomId: i.roomId })),
      n = () => i.send(e, { type: `REQUEST_PRIVATE` });
    return (
      i.onReconnect(n),
      n(),
      () => {
        (t(), i.onReconnect.remove(n));
      }
    );
  }, [i]);
  let l =
      s && i && a && s.roomId === i.roomId && s.game === a.game && s.hand === a.handNumber
        ? s.cards
        : pt,
    u = t.localPlayer?.seat ?? null,
    d = a?.players?.[t.sessionId ?? ``],
    f = t.matchStatus === `playing`,
    p = a?.phase || null,
    m = t.connectionStatus === `connected`,
    h = dt(
      f && p === `betting` ? (a?.turnSeat ?? ``) : ``,
      a?.moveSeq ?? 0,
      a?.moveKind ?? ``,
      a?.board?.length ?? 0,
    ),
    g = f && m && p === `betting` && u !== null && h === u && a?.turnSeat === u,
    _ = d?.chips ?? 0,
    v = d?.bet ?? 0,
    y = a?.currentBet ?? 0,
    b = Math.max(0, Math.min(y - v, _)),
    x = (a?.players ? Object.values(a.players) : []).some(
      (e) => e !== d && e.inHand && !e.folded && !e.allIn,
    ),
    S = v + _,
    C = Math.min(Math.max(a?.minRaiseTo ?? 0, y + 1), S),
    w = g && x && _ > y - v,
    T = (0, H.useCallback)(() => o({ type: `FOLD` }), [o]),
    D = (0, H.useCallback)(() => o({ type: `CHECK` }), [o]),
    O = (0, H.useCallback)(() => o({ type: `CALL` }), [o]),
    k = (0, H.useCallback)((e) => o({ type: `RAISE`, to: e }), [o]),
    A = {
      startingChips: a?.startingChips ?? n.startingChips,
      blindHands: a?.blindHands ?? n.blindHands,
      turnSeconds: a?.turnSeconds ?? n.turnSeconds,
    };
  return {
    ...t,
    hand: l,
    mySeat: u,
    phase: p,
    turnSeat: h,
    isMyTurn: g,
    chips: _,
    myBet: v,
    currentBet: y,
    toCall: b,
    canRaise: w,
    minRaiseTo: C,
    maxRaiseTo: S,
    fold: T,
    check: D,
    call: O,
    raise: k,
    settings: A,
    pot: a?.pot ?? 0,
    handNumber: a?.handNumber ?? 0,
    turnSecondsLeft: (a?.secondsLeft ?? -1) >= 0 ? a.secondsLeft : null,
  };
}
var ht = 2500;
function gt({ player: e, onHome: t }) {
  let n = mt(),
    r = A(`poker`, `deck`, j, n.art),
    { insets: i, bottomRef: a } = se(),
    s = n.matchStatus === `won` || n.matchStatus === `draw`,
    {
      showResult: c,
      showLobby: l,
      peeking: d,
      covered: f,
      dismissResult: p,
      peek: g,
      showResultAgain: _,
    } = ce(n, { delayMs: s ? ht : 0 }),
    v = (0, H.useMemo)(() => ve(n), [n]),
    y = x(n.chat.messages),
    b = (0, H.useMemo)(() => h(n), [n]),
    w = n.matchStatus === `playing` || (s && !l),
    E = n.state?.board,
    O = ut(n, b, w ? m(n.hand, E ? Array.from(E) : []) : null);
  return (0, U.jsx)(C, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    playStatus: n.isMyTurn ? `Đến lượt bạn` : n.isSpectator ? `Đang xem Poker` : `Đang chơi Poker`,
    settings: (0, U.jsx)(o, { session: n }),
    canvas: (0, U.jsxs)(rt, {
      session: v,
      sounds: O,
      deck: r,
      insets: i,
      covered: f,
      inLobby: l,
      bubbles: y,
      children: [
        c && (0, U.jsx)(S, { result: u(ve(n)), onNext: p, onViewBoard: g }),
        l && (0, U.jsx)(ae, { session: n, bubbles: y }),
        (0, U.jsx)(D, {
          dockRef: a,
          className: `poker-bottom`,
          children: n.isSpectator
            ? (0, U.jsx)(T, { session: n, onShowResult: d ? _ : null })
            : (0, U.jsx)(be, { session: n, onShowResult: d ? _ : null, onNudge: O.nudge }),
        }),
      ],
    }),
  });
}
export { gt as default };
