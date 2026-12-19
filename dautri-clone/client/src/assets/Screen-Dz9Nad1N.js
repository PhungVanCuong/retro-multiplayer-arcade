import {
  Aa as e,
  B as t,
  Ba as n,
  Da as r,
  Ea as i,
  Fa as a,
  Ga as o,
  Ha as s,
  Ia as c,
  Ka as l,
  Na as u,
  Pa as d,
  Ra as f,
  Ta as p,
  Ua as m,
  Va as h,
  Wa as g,
  Xa as _,
  qa as v,
  za as y,
} from "./dist-BHXiPZMe.js";
import { wt as b } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as x,
  T as S,
  i as C,
  n as ee,
  o as te,
  r as ne,
  t as re,
  w as ie,
} from "./useGameSession-BmMjMxGP.js";
import { t as ae } from "./react-Cvdyeg_0.js";
import { t as w } from "./jsx-runtime-NZYk81nU.js";
import { t as T } from "./matchResult-htm9Q0XS.js";
import { b as E } from "./daoChinhArt-BWktG53T.js";
import { t as D } from "./native-D6ze-CHf.js";
import { a as oe, n as se } from "./Modal-D1yP-8ds.js";
import { en as O, q as k, st as ce, tt as le } from "./index-CZ_B3WAM.js";
import { t as ue } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as A } from "./phaser.esm-CTbIuaw5.js";
import { t as de } from "./PhaserCanvas-Kxp5X29a.js";
import { t as fe } from "./useOverlayInsets-K-HKllx1.js";
import { t as j } from "./useResultPanel-DC9PQ5a_.js";
import { t as pe } from "./TableSeatCard-0CEO3fIC.js";
import { r as me } from "./useAwaySeconds-BYcLI_30.js";
import { t as he } from "./fonts-CL3vIUaA.js";
import { n as ge, r as _e } from "./boardFx-BKhpmnDw.js";
import { n as ve, r as ye, t as be } from "./sceneFx-CLnYWPzj.js";
import { t as xe } from "./turnSound-DQ8asRmF.js";
import { t as Se } from "./useCountdownTicks-wUqv8bi8.js";
import {
  a as Ce,
  c as M,
  d as N,
  l as P,
  n as F,
  o as I,
  r as we,
  u as L,
} from "./synthKit-BOeSF1tX.js";
/* empty css                    */ import { t as Te } from "./finishedMatch-RHCyBnOf.js";
import { t as Ee } from "./musicLoop-DlZhHqWx.js";
import { t as De } from "./screenShake-Beo0oKDx.js";
import { t as Oe } from "./stageResize-B7ZOTR8J.js";
import { a as R, i as ke } from "./rotation3d-BkJgz-75.js";
import { n as Ae, t as je } from "./bot-remove-Ck0P3hOJ.js";
import { t as Me } from "./SeatMenu-t-WeDp9k.js";
import { n as z, r as Ne, t as Pe } from "./textFx-u_Pofox8.js";
import { n as B, r as V, t as Fe } from "./eventPlayer-CKDyjOyb.js";
import { n as Ie, t as Le } from "./pin-clack-1-DT92qL9-.js";
import { n as Re, r as ze, t as Be } from "./dice3d-b7yNazqZ.js";
import {
  A as Ve,
  B as He,
  C as Ue,
  D as We,
  E as Ge,
  F as Ke,
  G as qe,
  H as Je,
  I as H,
  J as Ye,
  K as Xe,
  L as Ze,
  M as Qe,
  N as $e,
  O as et,
  P as tt,
  R as nt,
  S as rt,
  T as it,
  U as at,
  V as ot,
  W as st,
  Y as ct,
  _ as lt,
  a as U,
  b as ut,
  c as dt,
  d as ft,
  f as pt,
  g as W,
  h as G,
  i as mt,
  j as ht,
  k as gt,
  l as _t,
  m as vt,
  n as yt,
  o as K,
  p as bt,
  q as xt,
  r as St,
  s as Ct,
  t as wt,
  u as Tt,
  v as Et,
  w as Dt,
  x as Ot,
  y as q,
  z as kt,
} from "./KhGuide-CBsKc9kQ.js";
var J = ae(),
  Y = w();
function At({
  controls: e,
  busy: t,
  buildOpen: n,
  armed: r,
  panelOpen: i = !1,
  onBuild: a,
  onTrade: o,
  onEnd: s,
  onSkip: c,
}) {
  let l = !t && (e.canBuild || r !== null),
    u = e.build.road.ok || e.build.settlement.ok || e.build.city.ok || e.canBuyDev,
    d = n || i,
    f = !t && !d && r === null && e.canTrade,
    p = e.canSkipRoads,
    m = !t && !d && e.canEndTurn;
  return (0, Y.jsxs)(`div`, {
    className: `kh-actions`,
    children: [
      (0, Y.jsx)(`button`, {
        type: `button`,
        className: `btn game-btn kh-act${r ? ` btn--primary` : ``}${l && u && !r && !n ? ` is-live` : ``}`,
        disabled: !l,
        "aria-expanded": r ? void 0 : n,
        "aria-pressed": n || void 0,
        onClick: a,
        children: r ? `Hủy` : `Xây dựng`,
      }),
      (0, Y.jsxs)(`button`, {
        type: `button`,
        className: `btn game-btn kh-act${e.offer ? ` is-open` : ``}`,
        disabled: !f,
        onClick: o,
        "aria-label":
          e.offer && e.offerAnswers ? `Trao đổi, ${e.offerAnswers} người trả lời` : void 0,
        children: [
          `Trao đổi`,
          e.offer !== null &&
            e.offerAnswers > 0 &&
            (0, Y.jsx)(`span`, {
              className: `kh-act-badge`,
              "aria-hidden": `true`,
              children: e.offerAnswers,
            }),
        ],
      }),
      (0, Y.jsx)(`button`, {
        type: `button`,
        className: `btn game-btn kh-act${m ? ` btn--primary is-live` : ``}`,
        disabled: !m,
        onClick: p ? c : s,
        children: p
          ? `Bỏ qua`
          : (0, Y.jsxs)(Y.Fragment, {
              children: [
                (0, Y.jsx)(`span`, { className: `kh-act-wide`, children: `Kết thúc lượt` }),
                (0, Y.jsx)(`span`, { className: `kh-act-narrow`, children: `Hết lượt` }),
              ],
            }),
      }),
    ],
  });
}
var jt = (e) => `khai-hoang ${e}`,
  Mt = {
    phase: `setup`,
    forced: null,
    build: {
      road: { legal: [], ok: !1, reason: null },
      settlement: { legal: [], ok: !1, reason: null },
      city: { legal: [], ok: !1, reason: null },
    },
    canBuild: !1,
    canBuyDev: !1,
    devReason: null,
    canEndTurn: !1,
    canSkipRoads: !1,
    canTrade: !1,
    offer: null,
    offerAnswers: 0,
    dev: [],
    canPlayDev: !1,
    owed: 0,
    victims: [],
    bank: { wood: 0, brick: 0, wool: 0, grain: 0, ore: 0 },
    hint: ``,
  },
  Nt = (e, t) => e >= 860 && t >= 600 && e >= t * 1.2,
  Pt = {
    turn: `banner`,
    otherTurn: `pop`,
    gain: `pop`,
    robber: `stamp`,
    point: `burst`,
    award: `burst`,
    card: `stamp`,
    blocked: `float`,
    quiet: `float`,
  },
  Ft = { pending: `Đang cân nhắc`, accept: `Đồng ý`, reject: `Từ chối`, counter: `Điều chỉnh` };
function It(e, t) {
  if (!e) return null;
  if (t === e.from) return { text: `Mời trao đổi`, tone: `offer` };
  let n = e.replies[t];
  return n ? { text: Ft[n.answer], tone: n.answer } : { text: Ft.pending, tone: `pending` };
}
function Lt() {
  let e = null,
    t = new Set();
  return {
    get: () => e,
    set: (n) => {
      e = n;
      for (let e of t) e();
    },
    subscribe: (e) => (t.add(e), () => t.delete(e)),
  };
}
function Rt() {
  let e = {},
    t = 0,
    n = new Set(),
    r = () => {
      for (let e of n) e();
    };
  return {
    get: () => e,
    push: (n, i) => {
      let a = ++t;
      ((e = { ...e, [n]: [...(e[n] ?? []), { id: a, note: i }] }),
        r(),
        window.setTimeout(() => {
          ((e = { ...e, [n]: (e[n] ?? []).filter((e) => e.id !== a) }), r());
        }, 1900));
    },
    subscribe: (e) => (n.add(e), () => n.delete(e)),
  };
}
var zt = Lt(),
  Bt = Rt();
function Vt(e) {
  let [t, n] = (0, J.useState)(null),
    r = (0, J.useRef)(e);
  return (
    (0, J.useEffect)(() => {
      if (e === r.current) return;
      (n(e > r.current ? `up` : `down`), (r.current = e));
      let t = setTimeout(() => n(null), 700);
      return () => clearTimeout(t);
    }, [e]),
    t
  );
}
function Ht({ notes: e }) {
  return e.length
    ? (0, Y.jsx)(`div`, {
        className: `kh-seat-notes`,
        children: e.map(({ id: e, note: t }) =>
          t.kind === `say`
            ? (0, Y.jsx)(
                `span`,
                { className: `kh-note kh-note--say`, "data-tone": t.tone, children: t.text },
                e,
              )
            : (0, Y.jsxs)(
                `span`,
                {
                  className: `kh-note kh-note--take`,
                  "data-lose": t.lose || void 0,
                  "aria-label": `${t.lose ? `Mất` : `Nhận`} ${t.take.map((e) => `${e.count} ${K[e.resource]}`).join(`, `)}`,
                  children: [
                    t.lose && (0, Y.jsx)(`b`, { className: `kh-note-sign`, children: `-` }),
                    t.take.map(({ resource: e, count: t }) =>
                      (0, Y.jsx)(
                        `span`,
                        {
                          className: `kh-note-stack`,
                          children: Array.from({ length: t }, (t, n) =>
                            (0, Y.jsx)(`img`, { src: q(e), alt: ``, draggable: !1 }, n),
                          ),
                        },
                        e,
                      ),
                    ),
                  ],
                },
                e,
              ),
        ),
      })
    : null;
}
var Ut = [],
  Wt = { longestRoad: `Đường dài nhất`, largestArmy: `Quân mạnh nhất` };
function Gt({ award: e, seat: t }) {
  let n = e === `longestRoad`;
  return (0, Y.jsxs)(`div`, {
    className: `kh-award-info`,
    children: [
      (0, Y.jsx)(`img`, { src: kt(e), alt: ``, draggable: !1 }),
      (0, Y.jsxs)(`p`, {
        children: [
          (0, Y.jsx)(`b`, { children: t.name }),
          ` `,
          n ? `có con đường liền dài ${t.roadLength} đoạn` : `đã dùng ${t.knights} thẻ Hiệp sĩ`,
          `.`,
        ],
      }),
      (0, Y.jsxs)(`p`, { className: `kh-award-points`, children: [`+`, 2, ` điểm`] }),
    ],
  });
}
function Kt({
  session: e,
  seat: t,
  shown: n,
  notes: r,
  turn: i,
  bubble: a,
  awaySeconds: o,
  robbable: s,
  onRob: c,
  slotRef: l,
}) {
  let u = e.players.find((e) => e.seat === t.seat) ?? null,
    d = x(),
    f = Vt(n.cards),
    p = Vt(n.devCards),
    m = Vt(n.points),
    h = e.matchStatus === `playing`,
    g = h && e.actors.includes(t.seat),
    _ = e.turnSecondsLeft,
    v = e.settings.turnSeconds || 60,
    y = h && !t.gone ? It(e.offer, t.seat) : null,
    b = [`longestRoad`, `largestArmy`].filter((e) => t[e]),
    [S, C] = (0, J.useState)(null),
    ee = u ?? {
      sessionId: `gone-${t.seat}`,
      name: t.name,
      avatar: t.bot ? jt(t.name) : ``,
      seat: t.seat,
      ready: !1,
    },
    te = (0, Y.jsxs)(`span`, {
      className: `kh-stats`,
      "aria-label": `${n.cards} tài nguyên,${n.devCards} thẻ phát triển, ${n.points} điểm`,
      children: [
        (0, Y.jsxs)(`span`, {
          className: `kh-stat`,
          "aria-hidden": `true`,
          "data-bump": f ?? void 0,
          children: [
            (0, Y.jsx)(`img`, { src: lt(`cards`), alt: `` }),
            (0, Y.jsx)(`b`, { children: n.cards }),
          ],
        }),
        (0, Y.jsxs)(`span`, {
          className: `kh-stat`,
          "aria-hidden": `true`,
          "data-bump": p ?? void 0,
          children: [
            (0, Y.jsx)(`img`, { src: lt(`dev`), alt: `` }),
            (0, Y.jsx)(`b`, { children: n.devCards }),
          ],
        }),
        (0, Y.jsxs)(`span`, {
          className: `kh-stat`,
          "aria-hidden": `true`,
          "data-bump": m ?? void 0,
          children: [
            (0, Y.jsx)(`svg`, {
              viewBox: `0 0 20 20`,
              children: (0, Y.jsx)(`polygon`, {
                points: `10,1 12.6,7 19,7.4 14,11.6 15.6,18.4 10,14.8 4.4,18.4 6,11.6 1,7.4 7.4,7`,
              }),
            }),
            (0, Y.jsx)(`b`, { children: n.points }),
          ],
        }),
      ],
    });
  return (0, Y.jsxs)(`div`, {
    ref: l,
    className: `kh-seat`,
    "data-seat": t.seat,
    "data-turn": (h && i === t.seat) || void 0,
    "data-gone": t.gone || void 0,
    "data-robbable": s || void 0,
    "data-near": (h && n.points >= e.settings.victoryPoints - 1) || void 0,
    children: [
      (0, Y.jsx)(pe, {
        player: ee,
        isYou: t.isMe,
        active: g,
        color: U[t.color].body,
        detail: te,
        timer:
          g && !t.bot && !t.gone && _ !== null ? { left: _, total: v, turn: e.step.seq } : null,
        bubble: a,
        awaySeconds: o,
        onOpen: u ? d(u) : null,
      }),
      t.gone && (0, Y.jsx)(`span`, { className: `kh-seat-gone`, children: `Đã rời` }),
      (b.length > 0 || y || s) &&
        (0, Y.jsxs)(`div`, {
          className: `kh-seat-under`,
          children: [
            b.length > 0 &&
              (0, Y.jsx)(`span`, {
                className: `kh-seat-awards`,
                children: b.map((e) =>
                  (0, Y.jsx)(
                    `button`,
                    {
                      type: `button`,
                      className: `kh-seat-medal`,
                      onClick: () => C(e),
                      "aria-label": `${Wt[e]} của ${t.name}`,
                      children: (0, Y.jsx)(`img`, { src: kt(e), alt: ``, draggable: !1 }),
                    },
                    e,
                  ),
                ),
              }),
            y &&
              (0, Y.jsx)(`span`, {
                className: `kh-seat-reply`,
                "data-tone": y.tone,
                children: y.text,
              }),
            s &&
              (0, Y.jsx)(`button`, {
                type: `button`,
                className: `kh-seat-rob`,
                onClick: c,
                children: `Cướp`,
              }),
          ],
        }),
      (0, Y.jsx)(se, {
        open: S !== null,
        onClose: () => C(null),
        label: S ? Wt[S] : ``,
        title: S ? Wt[S] : void 0,
        size: `sm`,
        closeButton: !0,
        children: S && (0, Y.jsx)(Gt, { award: S, seat: t }),
      }),
      (0, Y.jsx)(Ht, { notes: r }),
    ],
  });
}
function qt({
  session: e,
  shownStore: t,
  showShown: n = !1,
  noteStore: r,
  bubbles: i,
  onAnchors: a,
  onInsets: o,
  dimmed: s,
}) {
  let c = me(e.players, e.matchStatus),
    l = t ?? zt,
    u = (0, J.useSyncExternalStore)(l.subscribe, l.get),
    d = n ? u : null,
    f = r ?? Bt,
    p = (0, J.useSyncExternalStore)(f.subscribe, f.get),
    m = e.seats.findIndex((e) => e.isMe),
    h =
      m < 0 && e.seats.length
        ? E(
            e,
            e.seats.map((e) => e.seat),
          )
        : null,
    g = m >= 0 ? m : e.seats.findIndex((e) => e.seat === h),
    _ = g > 0 ? [...e.seats.slice(g), ...e.seats.slice(0, g)] : e.seats,
    v = (0, J.useRef)(new Map()),
    y = (0, J.useRef)(null),
    b = e.isMyMove && e.phase === `steal` ? e.victims : [],
    [x, S] = (0, J.useState)(!1),
    C = _.map((e) => e.seat).join(`,`);
  return (
    (0, J.useLayoutEffect)(() => {
      let e = y.current,
        t = e?.parentElement;
      if (!e || !t) return;
      let n = () => {
        let n = Nt(t.clientWidth, t.clientHeight);
        if (n !== x) {
          S(n);
          return;
        }
        let r = t.getBoundingClientRect(),
          i = {};
        for (let [e, t] of v.current) {
          let n = t.getBoundingClientRect();
          i[e] = {
            x: n.left + n.width / 2 - r.left,
            y: n.top + n.height / 2 - r.top,
            w: n.width,
            h: n.height,
          };
        }
        (a(i),
          o(
            x
              ? { top: 0, left: Math.round(e.offsetLeft + e.offsetWidth) }
              : { top: Math.round(e.offsetTop + e.offsetHeight), left: 0 },
          ));
      };
      n();
      let r = new ResizeObserver(n);
      return (r.observe(e), r.observe(t), () => r.disconnect());
    }, [a, o, C, x]),
    (0, Y.jsx)(`div`, {
      ref: y,
      className: `kh-hud${s ? ` is-dimmed` : ``}`,
      "data-count": _.length,
      "data-layout": x ? `side` : `top`,
      children: _.map((t) =>
        (0, Y.jsx)(
          Kt,
          {
            session: e,
            seat: t,
            shown: d?.[t.seat] ?? { cards: t.cards, devCards: t.devCards, points: t.points },
            notes: p[t.seat] ?? Ut,
            turn: e.turnSeat,
            bubble: i?.[e.players.find((e) => e.seat === t.seat)?.sessionId ?? ``] ?? null,
            awaySeconds: c[e.players.find((e) => e.seat === t.seat)?.sessionId ?? ``] ?? null,
            robbable: b.includes(t.seat),
            onRob: () => e.act({ type: `STEAL`, from: t.seat }),
            slotRef: (e) => {
              e ? v.current.set(t.seat, e) : v.current.delete(t.seat);
            },
          },
          t.seat,
        ),
      ),
    })
  );
}
var Jt = (0, J.memo)(qt);
function Yt(e) {
  let t = e.step.events.find((e) => e.kind === `end`),
    n = (t) => e.seats.find((e) => e.seat === t)?.points ?? 0,
    r = [...e.seats].sort((e, t) => n(t.seat) - n(e.seat)).map((e) => e.seat),
    i = e.state?.endReason ?? ``;
  return T({
    session: e,
    seats: r,
    keepOrder: !0,
    winner: e.state?.winner || null,
    mySeat: e.mySeat,
    reason: i || `Kết thúc ván`,
    standIn: (t) => {
      let n = e.seats.find((e) => e.seat === t);
      return n ? { name: n.name, avatar: n.bot ? jt(n.name) : `` } : null;
    },
    detail: (e) => {
      let r = t?.kind === `end` ? (t.pointCards[e] ?? 0) : 0;
      return `${n(e)} điểm${r ? ` (${r} thẻ điểm)` : ``}`;
    },
  });
}
function Xt({
  title: e,
  note: t,
  corner: n,
  onSound: r,
  onClose: i,
  bar: a,
  wide: o = !1,
  children: s,
}) {
  oe(!0);
  let c = (0, J.useRef)(null),
    l = (0, J.useRef)(r);
  (0, J.useEffect)(() => {
    (c.current?.focus(), l.current(`open`));
  }, []);
  let u =
    i &&
    (() => {
      (r(`close`), i());
    });
  return (0, Y.jsx)(`div`, {
    className: `kh-sheet-shade`,
    onClick: (e) => e.target === e.currentTarget && u?.(),
    onKeyDown: (e) => e.key === `Escape` && u?.(),
    children: (0, Y.jsxs)(`div`, {
      ref: c,
      className: `kh-sheet${o ? ` kh-sheet--wide` : ``}`,
      role: `dialog`,
      "aria-modal": `true`,
      "aria-label": e,
      tabIndex: -1,
      children: [
        (0, Y.jsxs)(`header`, {
          className: `kh-sheet-head`,
          children: [
            (0, Y.jsxs)(`div`, {
              children: [(0, Y.jsx)(`h2`, { children: e }), (0, Y.jsx)(`p`, { children: t })],
            }),
            n ??
              (u &&
                (0, Y.jsx)(`button`, {
                  type: `button`,
                  className: `kh-sheet-close`,
                  onClick: u,
                  "aria-label": `Đóng`,
                  children: `✕`,
                })),
          ],
        }),
        (0, Y.jsx)(`div`, { className: `kh-sheet-body`, children: s }),
        a &&
          (0, Y.jsx)(`button`, {
            type: `button`,
            className: `kh-sheet-bar`,
            "data-ready": a.ready || void 0,
            disabled: !a.ready,
            onClick: a.onPress,
            children: a.text,
          }),
      ],
    }),
  });
}
function Zt({ resource: e, n: t, picked: n, dim: r, small: i, under: a, badge: o, onPick: s }) {
  return (0, Y.jsxs)(`button`, {
    type: `button`,
    className: `kh-sheet-res`,
    "data-picked": n || void 0,
    "data-dim": r || void 0,
    onClick: s,
    "aria-label": `${K[e]}${t === null ? `` : `, ${t}`}${i ? ` ${i}` : ``}`,
    children: [
      (0, Y.jsx)(`img`, { src: q(e), alt: ``, draggable: !1 }),
      t !== null && (0, Y.jsxs)(`b`, { children: [t, i && (0, Y.jsx)(`small`, { children: i })] }),
      t === null && (0, Y.jsx)(`span`, { className: `kh-sheet-res-name`, children: K[e] }),
      a && (0, Y.jsx)(`span`, { className: `kh-sheet-res-under`, children: a }),
      o && (0, Y.jsx)(`i`, { className: `kh-sheet-badge`, children: o }),
    ],
  });
}
function Qt({ hand: e, owed: t, onSound: n, act: r }) {
  let [i, a] = (0, J.useState)(d),
    o = f(i),
    s = o === t,
    c = (r) => {
      if (i[r] >= e[r] || o >= t) return n(`nope`);
      (n(`tick`, { rate: Math.min(1.5, 1 + o * 0.04) }), a({ ...i, [r]: i[r] + 1 }));
    },
    l = (e) => {
      (n(`untick`), a({ ...i, [e]: i[e] - 1 }));
    };
  return (0, Y.jsx)(Xt, {
    title: `Bỏ tài nguyên`,
    note: `Ra 7, bạn giữ quá nhiều`,
    corner: (0, Y.jsxs)(`b`, {
      className: `kh-sheet-count`,
      "data-ready": s || void 0,
      children: [o, `/`, t],
    }),
    onSound: n,
    onClose: null,
    bar: {
      text: s ? `Bỏ ${t} lá` : `Chọn thêm ${t - o}`,
      ready: s,
      onPress: () => {
        (n(`snap`), r({ type: `DISCARD`, cards: v.flatMap((e) => Array(i[e]).fill(e)) }));
      },
    },
    children: (0, Y.jsx)(`div`, {
      className: `kh-sheet-row`,
      children: v.map((t) =>
        (0, Y.jsxs)(
          `div`,
          {
            className: `kh-sheet-cell`,
            children: [
              (0, Y.jsx)(Zt, {
                resource: t,
                n: i[t] || e[t],
                picked: i[t] > 0,
                dim: e[t] === 0,
                small: i[t] ? `/${e[t]}` : void 0,
                onPick: () => c(t),
              }),
              i[t] > 0 &&
                (0, Y.jsx)(`button`, {
                  type: `button`,
                  className: `kh-sheet-less`,
                  onClick: () => l(t),
                  "aria-label": `Lấy lại một ${K[t]}`,
                  children: `−`,
                }),
            ],
          },
          t,
        ),
      ),
    }),
  });
}
function $t({ kind: e, bank: t, onSound: n, act: r, onClose: i }) {
  let a = e === `plenty`,
    [o, s] = (0, J.useState)([]),
    [c, l] = (0, J.useState)(``),
    u = a ? o.length === 2 : o.length === 1,
    d = (e) => {
      let r = o.filter((t) => t === e).length;
      if (a && (t[e] - r <= 0 || o.length >= 2)) {
        (n(`nope`),
          l(
            t[e] - r <= 0 ? `Ngân hàng hết loại này` : `Đã đủ 2: chạm ô đã chọn ở dưới để bỏ chọn`,
          ));
        return;
      }
      (l(``), n(e), s(a ? [...o, e] : [e]));
    },
    f = o[0];
  return (0, Y.jsxs)(Xt, {
    title: a ? `Được mùa` : `Độc quyền`,
    note:
      c || (a ? `Lấy 2 tài nguyên từ ngân hàng` : `Chọn một loại: mọi người đưa bạn hết loại đó`),
    onSound: n,
    onClose: i,
    bar: {
      text: a
        ? u
          ? `Lấy 2 tài nguyên`
          : `Chọn thêm ${2 - o.length}`
        : f
          ? `Lấy hết ${K[f]} của mọi người`
          : `Chọn một loại`,
      ready: u,
      onPress: () => {
        (n(`snap`),
          r(
            a
              ? { type: `PLAY_PLENTY`, take: [o[0], o[1]] }
              : { type: `PLAY_MONOPOLY`, resource: f },
          ),
          i());
      },
    },
    children: [
      (0, Y.jsx)(`div`, {
        className: `kh-sheet-row`,
        children: v.map((e) => {
          let n = o.filter((t) => t === e).length;
          return (0, Y.jsx)(
            `div`,
            {
              className: `kh-sheet-cell`,
              children: (0, Y.jsx)(Zt, {
                resource: e,
                n: null,
                picked: n > 0,
                dim: a && t[e] - n <= 0 && !n,
                under: a ? `còn ${t[e] - n}` : void 0,
                badge: n > 1 ? `×${n}` : void 0,
                onPick: () => d(e),
              }),
            },
            e,
          );
        }),
      }),
      a &&
        (0, Y.jsxs)(`div`, {
          className: `kh-sheet-picks`,
          children: [
            (0, Y.jsx)(`span`, { children: `Bạn lấy` }),
            [0, 1].map((e) => {
              let t = o[e];
              return t
                ? (0, Y.jsx)(
                    `button`,
                    {
                      type: `button`,
                      className: `kh-sheet-slot`,
                      onClick: () => {
                        (n(`untick`), l(``), s(o.filter((t, n) => n !== e)));
                      },
                      "aria-label": `Bỏ chọn ${K[t]}`,
                      children: (0, Y.jsx)(`img`, { src: q(t), alt: ``, draggable: !1 }),
                    },
                    e,
                  )
                : (0, Y.jsx)(
                    `span`,
                    { className: `kh-sheet-slot`, "aria-hidden": `true`, children: `?` },
                    e,
                  );
            }),
          ],
        }),
    ],
  });
}
function en(e, t) {
  return !e.canPlayDev || !t.ready || t.card === `point`
    ? !1
    : (t.card === `knight` && e.phase === `roll`) || e.phase === `main`;
}
function tn({ controls: e, onSound: t, act: n, onPick: r, onClose: a }) {
  let [o, s] = (0, J.useState)(``);
  return (0, Y.jsx)(Xt, {
    title: `Thẻ phát triển`,
    note: o || `Chạm thẻ sáng để dùng`,
    onSound: t,
    onClose: a,
    bar: null,
    wide: !0,
    children: (0, Y.jsx)(`div`, {
      className: `kh-sheet-cards`,
      children: e.dev.map((o, c) => {
        let l = en(e, o),
          u =
            o.card === `point`
              ? `+1 điểm, giữ kín`
              : l
                ? `Chạm để dùng`
                : o.ready
                  ? `Chưa dùng lúc này`
                  : `Lượt sau dùng`;
        return (0, Y.jsxs)(
          `button`,
          {
            type: `button`,
            className: `kh-sheet-card`,
            "data-ok": l || void 0,
            "data-quiet": (!l && o.card !== `point`) || void 0,
            onClick: () => {
              if (!l) {
                (t(`nope`),
                  s(
                    o.card === `point`
                      ? `Thẻ điểm giữ kín, tự cộng điểm`
                      : o.ready
                        ? e.canPlayDev
                          ? `Chưa dùng thẻ này lúc này`
                          : `Lượt này không dùng thẻ được`
                        : `Thẻ mới mua, lượt sau mới dùng`,
                  ));
                return;
              }
              (t(`snap`),
                a(),
                o.card === `knight`
                  ? n({ type: `PLAY_KNIGHT` })
                  : o.card === `roads`
                    ? n({ type: `PLAY_ROADS` })
                    : (o.card === `plenty` || o.card === `monopoly`) && r(o.card));
            },
            "aria-label": `${i[o.card]}: ${u}`,
            children: [
              (0, Y.jsx)(`img`, { src: Et(o.card), alt: ``, draggable: !1 }),
              (0, Y.jsx)(`span`, { children: u }),
            ],
          },
          c,
        );
      }),
    }),
  });
}
var nn = 19,
  rn = (e, t, n) => ({ ...e, [t]: Math.max(0, e[t] + n) });
function an({ label: e, hand: t, limit: n, step: r, note: i, rate: a, onSound: o, onChange: s }) {
  return (0, Y.jsxs)(`div`, {
    className: `kh-trade-col`,
    children: [
      (0, Y.jsx)(`span`, { className: `kh-trade-col-label`, children: e }),
      v.map((e) => {
        let c = t[e],
          l = r?.(e) ?? 1,
          u = c + l > n(e),
          d = () => {
            (o(`tick`, { rate: Math.min(1.5, 1 + c * 0.06) }), s(rn(t, e, l)));
          },
          f = () => {
            (o(`untick`, { rate: Math.min(1.5, 1 + Math.max(0, c - l) * 0.06) }), s(rn(t, e, -l)));
          },
          p = a?.(e);
        return (0, Y.jsxs)(
          `div`,
          {
            className: `kh-trade-line`,
            "data-on": c > 0 || void 0,
            children: [
              (0, Y.jsxs)(`button`, {
                type: `button`,
                className: `kh-trade-pick`,
                disabled: u,
                onClick: d,
                tabIndex: -1,
                "aria-hidden": `true`,
                children: [
                  (0, Y.jsx)(`img`, { src: q(e), alt: ``, draggable: !1 }),
                  (0, Y.jsxs)(`span`, {
                    className: `kh-trade-name`,
                    children: [K[e], i && (0, Y.jsx)(`small`, { children: i(e) })],
                  }),
                  p !== void 0 &&
                    (0, Y.jsxs)(`em`, {
                      className: `kh-trade-rate`,
                      "data-port": p < 4 || void 0,
                      children: [p, `:1`],
                    }),
                ],
              }),
              (0, Y.jsx)(`button`, {
                type: `button`,
                className: `kh-trade-step`,
                disabled: c === 0,
                onClick: f,
                "aria-label": `Bớt ${l} ${K[e]}`,
                children: `−`,
              }),
              (0, Y.jsx)(`b`, {
                className: `kh-trade-n`,
                "aria-label": `${c} ${K[e]}`,
                children: c,
              }),
              (0, Y.jsx)(`button`, {
                type: `button`,
                className: `kh-trade-step`,
                disabled: u,
                onClick: d,
                "aria-label": `Thêm ${l} ${K[e]}`,
                children: `+`,
              }),
            ],
          },
          e,
        );
      }),
    ],
  });
}
function on({ give: e, take: t }) {
  return (0, Y.jsxs)(`div`, {
    className: `kh-trade-cols`,
    children: [
      e,
      (0, Y.jsx)(`span`, {
        className: `kh-trade-cols-arrow`,
        "aria-hidden": `true`,
        children: `⇄`,
      }),
      t,
    ],
  });
}
function sn({ hand: e }) {
  return f(e)
    ? (0, Y.jsx)(`span`, {
        className: `kh-deal-cards`,
        "aria-label": v
          .filter((t) => e[t])
          .map((t) => `${e[t]} ${K[t]}`)
          .join(`, `),
        children: v
          .filter((t) => e[t] > 0)
          .map((t) =>
            (0, Y.jsxs)(
              `span`,
              {
                className: `kh-deal-pile`,
                "aria-hidden": `true`,
                children: [
                  (0, Y.jsx)(`img`, { src: q(t), alt: ``, draggable: !1 }),
                  e[t] > 1 && (0, Y.jsx)(`b`, { children: e[t] }),
                ],
              },
              t,
            ),
          ),
      })
    : (0, Y.jsx)(`span`, { className: `kh-deal-none`, children: `không gì` });
}
function cn({ give: e, take: t, labels: n = [`Bạn đưa`, `Bạn nhận`] }) {
  return (0, Y.jsxs)(`div`, {
    className: `kh-deal`,
    children: [
      (0, Y.jsxs)(`span`, {
        className: `kh-deal-side`,
        children: [(0, Y.jsx)(`small`, { children: n[0] }), (0, Y.jsx)(sn, { hand: e })],
      }),
      (0, Y.jsx)(`span`, { className: `kh-deal-arrow`, "aria-hidden": `true`, children: `⇄` }),
      (0, Y.jsxs)(`span`, {
        className: `kh-deal-side`,
        children: [(0, Y.jsx)(`small`, { children: n[1] }), (0, Y.jsx)(sn, { hand: t })],
      }),
    ],
  });
}
var ln = { wood: 4, brick: 4, wool: 4, grain: 4, ore: 4 };
function un({ session: e, onSound: t, onClose: n }) {
  let { hand: r, offer: i, mySeat: o, board: s, pieces: l } = e,
    u = i && i.from === o ? i : null,
    [p, h] = (0, J.useState)(`players`),
    [_, y] = (0, J.useState)(() => (u ? { ...u.give } : d())),
    [b, x] = (0, J.useState)(() => (u ? { ...u.take } : d())),
    [S, C] = (0, J.useState)(``),
    [ee, te] = (0, J.useState)(null);
  oe(!0);
  let ne = (0, J.useRef)(null),
    re = (0, J.useRef)(t);
  (0, J.useEffect)(() => {
    (ne.current?.focus(), re.current(`open`));
  }, []);
  let ie = () => {
      (t(`close`), n());
    },
    ae = s && o ? m(s, l, o) : ln,
    w = p === `bank` ? ae : null,
    T = (e) => (w ? w[e] : 1),
    E = v.every((e) => _[e] <= r[e])
      ? _
      : Object.fromEntries(v.map((e) => [e, Math.min(_[e], Math.floor(r[e] / T(e)) * T(e))])),
    D = w ? v.reduce((e, t) => e + E[t] / w[t], 0) : 0,
    se = f(E),
    O = f(b),
    k = p === `players` ? u : null,
    ce = (e) => {
      (t(`nope`), C(e));
    },
    le = (e) => {
      if (b[e] > 0 || r[e] - E[e] < T(e)) return void t(`nope`);
      (C(``), t(`tick`, { rate: Math.min(1.5, 1 + se * 0.06) }), y({ ...E, [e]: E[e] + T(e) }));
    },
    ue = (n) => {
      if (E[n] > 0 || (w && b[n] >= e.bank[n])) return void t(`nope`);
      if (w && O >= D) return ce(D ? `Đưa ${D} xấp chỉ đổi được ${D} lá` : `Chọn lá để đưa trước`);
      (C(``), t(`tick`, { rate: Math.min(1.5, 1 + O * 0.06) }), x({ ...b, [n]: b[n] + 1 }));
    },
    A = (e, n) => {
      (C(``),
        t(`untick`),
        e === `give` ? y({ ...E, [n]: E[n] - T(n) }) : x({ ...b, [n]: b[n] - 1 }));
    },
    de = () => {
      (y(d()), x(d()), C(``));
    },
    fe = (e) => {
      e !== p && (t(`tap`), h(e), de());
    },
    j;
  if (w) {
    let r = a(w, E, b) && c(e.bank, b);
    j = se
      ? O < D
        ? { text: `Chọn thêm ${D - O} lá muốn nhận`, ready: !1 }
        : O > D
          ? { text: `Bỏ bớt ${O - D} lá muốn nhận`, ready: !1 }
          : {
              text: `Đổi với ngân hàng`,
              ready: r,
              go: () => {
                (t(`tap`), e.act({ type: `BANK_TRADE`, give: E, take: b }), n());
              },
            }
      : { text: `Chạm bài của bạn để đưa`, ready: !1 };
  } else
    j = k
      ? {
          text: `Hủy lời mời`,
          ready: ee !== k.id,
          tone: `cancel`,
          go: () => {
            (te(k.id),
              t(`no`),
              y({ ...k.give }),
              x({ ...k.take }),
              e.act({ type: `CANCEL_TRADE` }));
          },
        }
      : se
        ? O
          ? {
              text: `Mời mọi người`,
              ready: g(E, b),
              go: () => {
                (t(`send`), C(``), e.act({ type: `OFFER_TRADE`, give: E, take: b }));
              },
            }
          : { text: `Chọn thứ bạn muốn nhận`, ready: !1 }
        : { text: `Chạm bài của bạn để đưa`, ready: !1 };
  let pe =
      S || (w ? `Mỗi xấp đổi được 1 lá bạn chọn` : k ? `Muốn đổi lá thì hủy lời mời trước` : ``),
    me = e.seats.filter((e) => e.seat !== o && !e.gone),
    he = (e, t, n) =>
      (0, Y.jsxs)(`div`, {
        className: `kh-tray`,
        "data-side": e,
        children: [
          (0, Y.jsx)(`span`, { className: `kh-tray-label`, children: n }),
          (0, Y.jsx)(`div`, {
            className: `kh-tray-cards`,
            children:
              f(t) === 0
                ? (0, Y.jsx)(`span`, {
                    className: `kh-tray-empty`,
                    children: e === `give` ? `Chạm bài bên dưới` : `Chọn loại bên dưới`,
                  })
                : v
                    .filter((e) => t[e] > 0)
                    .map((r) =>
                      k
                        ? (0, Y.jsxs)(
                            `span`,
                            {
                              className: `kh-tray-pile`,
                              "aria-label": `${t[r]} ${K[r]}`,
                              children: [
                                (0, Y.jsx)(`img`, { src: q(r), alt: ``, draggable: !1 }),
                                (0, Y.jsx)(`b`, { children: t[r] }),
                              ],
                            },
                            r,
                          )
                        : (0, Y.jsxs)(
                            `button`,
                            {
                              type: `button`,
                              className: `kh-tray-pile`,
                              onClick: () => A(e, r),
                              "aria-label": `Bỏ ${K[r]} khỏi ${n}`,
                              children: [
                                (0, Y.jsx)(`img`, { src: q(r), alt: ``, draggable: !1 }),
                                (0, Y.jsx)(`b`, { children: t[r] }),
                              ],
                            },
                            r,
                          ),
                    ),
          }),
        ],
      }),
    ge = { accept: 0, counter: 0, pending: 1, reject: 2 };
  return (0, Y.jsx)(`div`, {
    className: `kh-sheet-shade`,
    onClick: (e) => e.target === e.currentTarget && ie(),
    onKeyDown: (e) => e.key === `Escape` && ie(),
    children: (0, Y.jsxs)(`div`, {
      ref: ne,
      className: `kh-sheet kh-sheet--wide kh-trays`,
      role: `dialog`,
      "aria-modal": `true`,
      "aria-label": `Trao đổi`,
      tabIndex: -1,
      children: [
        (0, Y.jsxs)(`header`, {
          className: `kh-sheet-head`,
          children: [
            (0, Y.jsxs)(`div`, {
              children: [
                (0, Y.jsx)(`h2`, { children: `Trao đổi` }),
                pe && (0, Y.jsx)(`p`, { "data-why": S || void 0, children: pe }),
              ],
            }),
            (0, Y.jsx)(`button`, {
              type: `button`,
              className: `kh-sheet-close`,
              onClick: ie,
              "aria-label": `Đóng`,
              children: `✕`,
            }),
          ],
        }),
        (0, Y.jsxs)(`div`, {
          className: `kh-sheet-body`,
          children: [
            (0, Y.jsxs)(`div`, {
              className: `kh-trade-tabs`,
              role: `tablist`,
              "aria-label": `Đổi với ai`,
              children: [
                (0, Y.jsx)(`button`, {
                  type: `button`,
                  role: `tab`,
                  "aria-selected": p === `players`,
                  onClick: () => fe(`players`),
                  children: `Với người chơi`,
                }),
                (0, Y.jsx)(`button`, {
                  type: `button`,
                  role: `tab`,
                  "aria-selected": p === `bank`,
                  onClick: () => fe(`bank`),
                  children: `Với ngân hàng`,
                }),
              ],
            }),
            (0, Y.jsxs)(`div`, {
              className: `kh-trays-deal`,
              children: [
                he(`give`, k ? k.give : E, `Bạn đưa`),
                (0, Y.jsx)(`span`, {
                  className: `kh-trays-arrow`,
                  "aria-hidden": `true`,
                  children: `⇄`,
                }),
                he(`take`, k ? k.take : b, `Bạn nhận`),
              ],
            }),
            k &&
              ((i) => {
                let a = me
                    .map((e) => ({ seat: e, reply: i.replies[e.seat] }))
                    .sort(
                      (e, t) => ge[e.reply?.answer ?? `pending`] - ge[t.reply?.answer ?? `pending`],
                    ),
                  o = a.filter((e) => e.reply).length;
                return (0, Y.jsxs)(`section`, {
                  className: `kh-answers`,
                  "aria-label": `Trả lời`,
                  children: [
                    (0, Y.jsxs)(`span`, {
                      className: `kh-trays-row-label`,
                      children: [`Trả lời `, o, `/`, a.length],
                    }),
                    a.map(({ seat: a, reply: o }) => {
                      let s = o?.answer ?? `pending`,
                        l = o?.answer === `counter` ? o : i,
                        u = s === `accept` || s === `counter`,
                        d = c(r, l.give);
                      return (0, Y.jsxs)(
                        `div`,
                        {
                          className: `kh-answer`,
                          "data-answer": s,
                          children: [
                            (0, Y.jsx)(`span`, {
                              className: `kh-reply-dot`,
                              style: { background: U[a.color].body },
                              "aria-hidden": `true`,
                            }),
                            (0, Y.jsxs)(`div`, {
                              className: `kh-answer-text`,
                              children: [
                                (0, Y.jsx)(`span`, {
                                  className: `kh-answer-name`,
                                  children: a.name,
                                }),
                                (0, Y.jsx)(`span`, {
                                  className: `kh-answer-state`,
                                  children: s === `counter` ? `Đề nghị khác` : Ft[s],
                                }),
                                o?.answer === `counter` && (0, Y.jsx)(dn, { offer: i, counter: o }),
                                u && !d && (0, Y.jsx)(fn, { hand: r, cost: l.give }),
                              ],
                            }),
                            u &&
                              (0, Y.jsx)(`button`, {
                                type: `button`,
                                className: `kh-btn kh-btn--gold kh-btn--small`,
                                disabled: !d,
                                onClick: () => {
                                  (t(`tap`),
                                    e.act({
                                      type: `CONFIRM_TRADE`,
                                      id: i.id,
                                      with: a.seat,
                                      give: l.give,
                                      take: l.take,
                                    }),
                                    n());
                                },
                                children: s === `counter` ? `Chốt theo đề nghị` : `Chốt`,
                              }),
                          ],
                        },
                        a.seat,
                      );
                    }),
                  ],
                });
              })(k),
            !k &&
              (0, Y.jsxs)(Y.Fragment, {
                children: [
                  (0, Y.jsxs)(`div`, {
                    className: `kh-trays-row`,
                    children: [
                      (0, Y.jsx)(`span`, {
                        className: `kh-trays-row-label`,
                        children: w ? `Bài của bạn (chạm để đưa một xấp)` : `Bài của bạn`,
                      }),
                      (0, Y.jsx)(`div`, {
                        className: `kh-sheet-row`,
                        children: v.map((e) => {
                          let t = r[e] - E[e];
                          return (0, Y.jsxs)(
                            `button`,
                            {
                              type: `button`,
                              className: `kh-sheet-res`,
                              "data-dim": t < T(e) || b[e] > 0 || void 0,
                              onClick: () => le(e),
                              "aria-label": `${K[e]}, còn ${t}`,
                              children: [
                                (0, Y.jsx)(`img`, { src: q(e), alt: ``, draggable: !1 }),
                                (0, Y.jsx)(`b`, { children: t }),
                                w &&
                                  (0, Y.jsxs)(`i`, {
                                    className: `kh-sheet-badge`,
                                    "data-port": w[e] < 4 || void 0,
                                    children: [w[e], `:1`],
                                  }),
                              ],
                            },
                            e,
                          );
                        }),
                      }),
                    ],
                  }),
                  (0, Y.jsxs)(`div`, {
                    className: `kh-trays-row`,
                    children: [
                      (0, Y.jsx)(`span`, {
                        className: `kh-trays-row-label`,
                        children: `Bạn muốn nhận`,
                      }),
                      (0, Y.jsx)(`div`, {
                        className: `kh-sheet-row`,
                        children: v.map((t) =>
                          (0, Y.jsxs)(
                            `button`,
                            {
                              type: `button`,
                              className: `kh-sheet-res kh-trays-want`,
                              "data-dim": E[t] > 0 || (w && e.bank[t] - b[t] <= 0) || void 0,
                              onClick: () => ue(t),
                              "aria-label": K[t],
                              children: [
                                (0, Y.jsx)(`img`, { src: q(t), alt: ``, draggable: !1 }),
                                (0, Y.jsx)(`span`, {
                                  className: `kh-sheet-res-name`,
                                  children: K[t],
                                }),
                                w &&
                                  (0, Y.jsxs)(`span`, {
                                    className: `kh-sheet-res-under`,
                                    children: [`kho `, e.bank[t]],
                                  }),
                              ],
                            },
                            t,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
        (0, Y.jsx)(`button`, {
          type: `button`,
          className: `kh-sheet-bar`,
          "data-ready": j.ready || void 0,
          "data-tone": j.tone,
          disabled: !j.ready,
          onClick: j.go,
          children: j.text,
        }),
      ],
    }),
  });
}
function dn({ offer: e, counter: t }) {
  let n = [];
  for (let r of v) {
    let i = t.give[r] - e.give[r],
      a = t.take[r] - e.take[r];
    (i &&
      n.push({
        key: `g${r}`,
        text: i > 0 ? `Đưa thêm` : `Đưa bớt`,
        r,
        n: Math.abs(i),
        worse: i > 0,
      }),
      a &&
        n.push({
          key: `t${r}`,
          text: a > 0 ? `Nhận thêm` : `Nhận bớt`,
          r,
          n: Math.abs(a),
          worse: a < 0,
        }));
  }
  return (0, Y.jsx)(`span`, {
    className: `kh-changes`,
    children: n.map((e) =>
      (0, Y.jsxs)(
        `span`,
        {
          className: `kh-change`,
          "data-worse": e.worse || void 0,
          children: [
            e.text,
            ` `,
            e.n,
            (0, Y.jsx)(`img`, { src: q(e.r), alt: K[e.r], draggable: !1 }),
          ],
        },
        e.key,
      ),
    ),
  });
}
function fn({ hand: e, cost: t }) {
  return (0, Y.jsx)(`span`, {
    className: `kh-short`,
    children: v
      .filter((n) => t[n] > e[n])
      .map((n) =>
        (0, Y.jsxs)(
          `span`,
          {
            className: `kh-short-line`,
            children: [
              `(Bạn thiếu `,
              t[n] - e[n],
              (0, Y.jsx)(`img`, { src: q(n), alt: K[n], draggable: !1 }),
              `)`,
            ],
          },
          n,
        ),
      ),
  });
}
function pn({ session: e, offer: t, at: n, clock: r, onSound: i, watching: a = !1 }) {
  let { hand: o, mySeat: s } = e,
    [l, u] = (0, J.useState)(!1),
    [d, f] = (0, J.useState)(() => ({ ...t.take })),
    [p, m] = (0, J.useState)(() => ({ ...t.give })),
    h = e.seats.find((e) => e.seat === t.from),
    _ = s ? t.replies[s] : void 0,
    y = c(o, t.take),
    b = (n) => {
      (i(n === `accept` ? `yes` : `no`), e.act({ type: `ANSWER_TRADE`, id: t.id, answer: n }));
    },
    x = (e) => {
      (i(e ? `open` : `tap`), u(e));
    },
    S = v.every((e) => d[e] === t.take[e] && p[e] === t.give[e]),
    C = g(d, p) && c(o, d) && !S;
  return (0, Y.jsxs)(`div`, {
    className: `kh-offer`,
    style: n,
    "data-place": `bottom` in n ? `bottom` : `top`,
    role: `region`,
    "aria-label": `Lời mời trao đổi của ${h?.name ?? ``}`,
    "data-answer": a ? void 0 : (_?.answer ?? `pending`),
    children: [
      r &&
        (0, Y.jsx)(`span`, {
          className: `kh-offer-clock`,
          "aria-hidden": `true`,
          children:
            `drainMs` in r
              ? (0, Y.jsx)(`span`, {
                  className: `kh-offer-clock-fill`,
                  "data-drain": !0,
                  style: { animationDuration: `${r.drainMs}ms` },
                })
              : (0, Y.jsx)(`span`, {
                  className: `kh-offer-clock-fill`,
                  "data-urgent": r.left <= 5 || void 0,
                  style: { transform: `scaleX(${Math.min(1, Math.max(0, r.left / r.total))})` },
                }),
        }),
      (0, Y.jsxs)(`div`, {
        className: `kh-offer-who`,
        children: [
          (0, Y.jsxs)(`div`, {
            className: `kh-offer-head`,
            children: [
              (0, Y.jsx)(`span`, {
                className: `kh-reply-dot`,
                style: { background: h ? U[h.color].body : void 0 },
                "aria-hidden": `true`,
              }),
              (0, Y.jsx)(`b`, { children: h?.name ?? `Người chơi` }),
              ` mời trao đổi`,
            ],
          }),
          a
            ? (0, Y.jsx)(cn, { give: t.give, take: t.take, labels: [`Đưa`, `Đòi`] })
            : (0, Y.jsx)(cn, { give: t.take, take: t.give }),
        ],
      }),
      a
        ? null
        : l
          ? (0, Y.jsxs)(Y.Fragment, {
              children: [
                (0, Y.jsx)(on, {
                  give: (0, Y.jsx)(an, {
                    label: `Bạn đưa`,
                    hand: d,
                    limit: (e) => o[e],
                    note: (e) => `có ${o[e]}`,
                    onSound: i,
                    onChange: f,
                  }),
                  take: (0, Y.jsx)(an, {
                    label: `Bạn nhận`,
                    hand: p,
                    limit: () => nn,
                    onSound: i,
                    onChange: m,
                  }),
                }),
                (0, Y.jsxs)(`div`, {
                  className: `kh-trade-actions`,
                  children: [
                    (0, Y.jsx)(`button`, {
                      type: `button`,
                      className: `kh-btn`,
                      onClick: () => x(!1),
                      children: `Thôi`,
                    }),
                    (0, Y.jsx)(`button`, {
                      type: `button`,
                      className: `kh-btn kh-btn--gold`,
                      disabled: !C,
                      onClick: () => {
                        (i(`send`),
                          e.act({ type: `COUNTER_TRADE`, id: t.id, give: p, take: d }),
                          u(!1));
                      },
                      children: `Gửi đề nghị`,
                    }),
                  ],
                }),
              ],
            })
          : (0, Y.jsxs)(`div`, {
              className: `kh-trade-actions`,
              children: [
                (0, Y.jsx)(`button`, {
                  type: `button`,
                  className: `kh-btn`,
                  "data-picked": _?.answer === `reject` || void 0,
                  onClick: () => b(`reject`),
                  children: `Từ chối`,
                }),
                (0, Y.jsx)(`button`, {
                  type: `button`,
                  className: `kh-btn`,
                  "data-picked": _?.answer === `counter` || void 0,
                  onClick: () => x(!0),
                  children: `Điều chỉnh`,
                }),
                (0, Y.jsx)(`button`, {
                  type: `button`,
                  className: `kh-btn kh-btn--gold`,
                  "data-picked": _?.answer === `accept` || void 0,
                  disabled: !y,
                  onClick: () => b(`accept`),
                  children: `Đồng ý`,
                }),
              ],
            }),
    ],
  });
}
var X = {
    E2: 82.41,
    G2: 98,
    A2: 110,
    B2: 123.47,
    C3: 130.81,
    D3: 146.83,
    E3: 164.81,
    Fs3: 185,
    G3: 196,
    A3: 220,
    B3: 246.94,
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    Fs4: 369.99,
    G4: 392,
    A4: 440,
    B4: 493.88,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    G5: 783.99,
  },
  mn = [
    { root: X.G2, fifth: X.D3, tones: [X.G3, X.B3, X.D4, X.G4] },
    { root: X.E2, fifth: X.B2, tones: [X.E3, X.G3, X.B3, X.E4] },
    { root: X.C3, fifth: X.G2, tones: [X.C4, X.E4, X.G4, X.C5] },
    { root: X.D3, fifth: X.A2, tones: [X.D4, X.Fs4, X.A4, X.D5] },
    { root: X.G2, fifth: X.D3, tones: [X.G3, X.B3, X.D4, X.G4] },
    { root: X.C3, fifth: X.G2, tones: [X.C4, X.E4, X.G4, X.C5] },
    { root: X.A2, fifth: X.E3, tones: [X.A3, X.C4, X.E4, X.A4] },
    { root: X.D3, fifth: X.A2, tones: [X.D4, X.Fs4, X.A4, X.D5] },
  ],
  hn = 6,
  gn = (e) => mn.flatMap((t) => Array.from({ length: hn }, (n, r) => e(t, r))),
  _n = (e) => Array.from({ length: mn.length * hn }, (t, n) => +(e[n % e.length] === `x`)),
  vn = [
    [X.D5, 0, X.B4, 0, X.G4, X.A4],
    [X.B4, 0, 0, X.G4, 0, X.E4],
    [X.E5, 0, X.D5, 0, X.C5, 0],
    [X.A4, 0, 0, 0, X.Fs4, X.A4],
    [X.B4, 0, X.D5, 0, X.G5, 0],
    [X.G5, 0, X.E5, 0, X.C5, 0],
    [X.A4, 0, X.C5, 0, X.E5, X.D5],
    [X.D5, 0, 0, X.A4, 0, 0],
  ].flat(),
  yn = {
    bpm: 76,
    stepsPerBeat: 3,
    voices: [
      {
        layer: 0,
        sound: `triangle`,
        length: 2,
        level: 0.42,
        steps: gn((e, t) => (t === 0 ? e.root : t === 3 ? e.fifth : 0)),
      },
      {
        layer: 0,
        sound: `sine`,
        length: 6,
        level: 0.07,
        steps: gn((e, t) => (t === 0 ? e.tones[1] : 0)),
      },
      {
        layer: 0,
        sound: `triangle`,
        length: 1,
        level: 0.1,
        steps: gn((e, t) => e.tones[[0, 1, 2, 3, 2, 1][t]]),
      },
      { layer: 1, sound: `sine`, length: 2, level: 0.13, steps: vn },
      { layer: 1, sound: `square`, length: 2, level: 0.012, steps: vn },
      { layer: 2, sound: `kick`, length: 1, level: 0.42, steps: _n(`x.....x..x..`) },
      { layer: 2, sound: `snare`, length: 1, level: 0.06, steps: _n(`...x.....x..`) },
      { layer: 2, sound: `hat`, length: 1, level: 0.035, steps: _n(`.xx.xx.xx.xx`) },
    ],
    layers: [
      [0.15, 0.45],
      [0.55, 0.9],
    ],
    level: 0.2,
  };
function bn(e, t) {
  let n = e / Math.max(1, t - 1);
  return Math.max(0, Math.min(1, (n - 0.35) / 0.65));
}
function xn(e, t, n = 0) {
  return { x: e.originX + t.x * e.size, y: e.originY + (t.y * e.tilt - n) * e.size };
}
function Sn(e, t, n) {
  let r = -1,
    i = n;
  return (
    e.forEach((e, n) => {
      let a = Math.hypot(e.x - t.x, e.y - t.y);
      a <= i && ((r = n), (i = a));
    }),
    r
  );
}
var Cn = 420,
  wn = 1e3;
function Tn(e, t, n, { px: r, reach: i, rise: a, colors: o, onBurst: s }) {
  let c = e.add.graphics();
  t.add(c);
  let l = (e, t, i, a) => {
      (c.fillStyle(a, 1),
        c.fillRect(n.x + Math.round(e - i / 2) * r, n.y + Math.round(t - i / 2) * r, i * r, i * r));
    },
    u = [
      ...Array.from({ length: 18 }, (e, t) => ({ turn: t / 18, far: 1 })),
      ...Array.from({ length: 10 }, (e, t) => ({ turn: (t + 0.5) / 10, far: 0.52 })),
    ].map(({ turn: e, far: t }) => ({
      x: Math.cos(e * Math.PI * 2),
      y: Math.sin(e * Math.PI * 2),
      far: t * (0.9 + Math.random() * 0.2),
      out: 0.62 + Math.random() * 0.36,
      gold: t < 1,
    })),
    d = { t: 0 };
  e.tweens.add({
    targets: d,
    t: 1,
    duration: Cn,
    ease: `Quad.easeOut`,
    onUpdate: () => {
      c.clear();
      for (let e = 4; e >= 0; e--) {
        let t = d.t - e * 0.06;
        t > 0 && l(0, a * (1 - t), e ? 1 : 2, e > 2 ? o.dark : e ? o.body : 16775136);
      }
    },
    onComplete: () => {
      s();
      let t = { t: 0 };
      e.tweens.add({
        targets: t,
        t: 1,
        duration: wn,
        onUpdate: () => {
          c.clear();
          let e = (e, t) => {
            let n = 1 - (1 - t) ** 3;
            return { x: e.x * e.far * i * n, y: e.y * e.far * i * n + i * 0.42 * t * t };
          };
          for (let n of u) {
            if (t.t > n.out) continue;
            let [r, i, a] = n.gold ? [16775136, 16765802, 13208107] : [o.light, o.body, o.dark];
            if (t.t < 0.5)
              for (let [r, o] of [
                [0.1, a],
                [0.05, i],
              ]) {
                let i = e(n, Math.max(0, t.t - r));
                l(i.x, i.y, 1, o);
              }
            let s = e(n, t.t);
            l(
              s.x,
              s.y,
              t.t < 0.4 ? 2 : 1,
              t.t < 0.16 ? 16775136 : t.t < 0.45 ? r : t.t < 0.75 ? i : a,
            );
          }
        },
        onComplete: () => c.destroy(),
      });
    },
  });
}
var En = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uDist;
uniform sampler2D uCau;
uniform sampler2D uCauHi;
uniform vec2 uRes;
uniform float uTime;
varying vec2 outTexCoord;

vec3 C(float r, float g, float b) { return vec3(r, g, b) / 255.0; }
// "Hash without sine": the same on every GPU.
float h(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float n(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y);
}

void main() {
  // Art pixels, top left first (texture rows start at the bottom).
  vec2 a = floor(vec2(outTexCoord.x, 1.0 - outTexCoord.y) * uRes);
  vec2 uv = (a + 0.5) / uRes;
  float t = uTime;
  float d = texture2D(uDist, vec2(uv.x, 1.0 - uv.y)).r * 40.0;
  vec3 col = C(11.0, 94.0, 101.0);
  col = mix(col, C(11.0, 124.0, 128.0), exp(-d / 14.0) * 0.8);
  // Caustics: the drawn texture, its lookup wobbled by a drifting noise.
  vec2 mv = vec2(n(a * 0.05 + vec2(t * 0.25)), n(a * 0.05 + vec2(t * 0.25) + 17.0)) * 0.03;
  vec2 cu = fract(a / 700.0 + mv * 0.5);
  vec4 c1 = texture2D(uCau, cu);
  vec4 c2 = texture2D(uCauHi, cu);
  vec4 cc = vec4(C(153.0, 224.0, 224.0), 0.43) * c1;
  cc = mix(cc, vec4(1.0) * c2, c2.a);
  cc.a *= n(a * 0.012 + vec2(t * 0.03)) * 0.9;
  // Glints: two noises drifting opposite ways, overlaid, kept only where they meet low.
  float s1 = n(a * 0.07 - vec2(t * 0.5)), s2 = n(a * 0.07 + vec2(t * 0.5) + 40.0);
  float ov = s1 < 0.5 ? 2.0 * s1 * s2 : 1.0 - 2.0 * (1.0 - s1) * (1.0 - s2);
  float spec = step(ov, 0.08) * 0.84 * ceil(cc.a);
  cc = mix(cc, vec4(1.0, 1.0, 1.0, spec), spec);
  col = mix(col, cc.rgb, cc.a);
  // Foam: bands off a soft height round the coast, rolling in, in four steps.
  float hgt = clamp(1.0 - d / 11.0, 0.0, 1.0);
  hgt = hgt * hgt * (3.0 - 2.0 * hgt);
  float wave = 0.1 + 0.3 * (sin(t * 5.0 * n(a * 0.04) * 0.8 - hgt * 32.0) * 0.5 + 0.5);
  float foam = ceil(clamp(hgt - wave, 0.0, 0.4) * 4.0) / 4.0;
  col = mix(col, C(220.0, 245.0, 240.0), clamp(foam * 2.2, 0.0, 1.0) * 0.75);
  gl_FragColor = vec4(col, 1.0);
}
`,
  Dn = `kh-px-sea-dist`,
  On = `kh-px-sea-live`,
  kn = 600,
  An = 60,
  jn = class {
    scene;
    shader = null;
    live = null;
    plain;
    time = 0;
    sinceDrawn = An;
    res = { x: 1, y: 1 };
    constructor(e, t, n) {
      ((this.scene = e),
        (this.plain = e.add
          .rectangle(n.x, n.y, n.cols * n.scale, n.rows * n.scale, 745061)
          .setOrigin(0)),
        t.add(this.plain),
        e.game.renderer instanceof A.Renderer.WebGL.WebGLRenderer &&
          ((this.res = { x: n.cols, y: n.rows }),
          this.makeDistance(n),
          (this.shader = e.add
            .shader(
              {
                name: `kh-sea`,
                fragmentSource: En,
                setupUniforms: (e) => {
                  (e(`uDist`, 0),
                    e(`uCau`, 1),
                    e(`uCauHi`, 2),
                    e(`uRes`, [this.res.x, this.res.y]),
                    e(`uTime`, this.time));
                },
              },
              0,
              0,
              n.cols,
              n.rows,
              [Dn, Ge, it],
            )
            .setOrigin(0)
            .setVisible(!1)),
          e.textures.exists(On) && e.textures.remove(On),
          this.shader.setRenderToTexture(On),
          e.textures.get(On).setFilter(A.Textures.FilterMode.NEAREST),
          (this.live = e.add.image(n.x, n.y, On).setOrigin(0).setScale(n.scale)),
          t.add(this.live),
          this.plain.setVisible(!1),
          this.shader.setVisible(!0),
          O() && this.shader.renderImmediate()));
    }
    update(e, t) {
      if (!this.shader) return;
      let n = t || O();
      n || ((this.time = (this.time + e / 1e3) % kn), (this.sinceDrawn += e));
      let r = !n && this.sinceDrawn >= An;
      (this.shader.setVisible(r), r && (this.sinceDrawn = 0));
    }
    makeDistance(e) {
      let { cols: t, rows: n } = e,
        r = new Float32Array(t * n).fill(1e9);
      for (let i = 0; i < n; i++) for (let n = 0; n < t; n++) e.land(n, i) && (r[i * t + n] = 0);
      let i = Math.SQRT2;
      for (let e = 0; e < n; e++)
        for (let n = 0; n < t; n++) {
          let a = e * t + n,
            o = r[a];
          (n > 0 && (o = Math.min(o, r[a - 1] + 1)),
            e > 0 &&
              ((o = Math.min(o, r[a - t] + 1)),
              n > 0 && (o = Math.min(o, r[a - t - 1] + i)),
              n < t - 1 && (o = Math.min(o, r[a - t + 1] + i))),
            (r[a] = o));
        }
      for (let e = n - 1; e >= 0; e--)
        for (let a = t - 1; a >= 0; a--) {
          let o = e * t + a,
            s = r[o];
          (a < t - 1 && (s = Math.min(s, r[o + 1] + 1)),
            e < n - 1 &&
              ((s = Math.min(s, r[o + t] + 1)),
              a < t - 1 && (s = Math.min(s, r[o + t + 1] + i)),
              a > 0 && (s = Math.min(s, r[o + t - 1] + i))),
            (r[o] = s));
        }
      let { textures: a } = this.scene;
      a.exists(Dn) && a.remove(Dn);
      let o = a.createCanvas(Dn, t, n);
      if (!o) return;
      let s = o.getContext(),
        c = s.createImageData(t, n);
      for (let e = 0; e < t * n; e++)
        ((c.data[e * 4] = Math.min(255, (r[e] / 40) * 255)), (c.data[e * 4 + 3] = 255));
      (s.putImageData(c, 0, 0), o.refresh(), o.setFilter(A.Textures.FilterMode.NEAREST));
    }
  },
  Mn = `kh-vignette`,
  Nn = 1200,
  Pn = 6e5,
  Fn = 2.2,
  In = 2,
  Ln = 1.15,
  Rn = 320,
  zn = 30,
  Bn = 8,
  Vn = 0.3,
  Hn = 0.25,
  Un = 0.94,
  Wn = 90,
  Gn = 0.0018,
  Kn = 220,
  qn = new Set([`roll`, `robber`, `monopoly`, `end`]),
  Jn = 112,
  Yn = [0, 2, 4, 7, 9],
  Z = {
    winPieceMs: 140,
    winHoldMs: 2e3,
    diceMs: 900,
    resultHoldMs: 500,
    rollNudgeAfterMs: 4e3,
    rollNudgeEveryMs: 3e3,
    monopolyNameMs: 700,
    monopolySeatMs: 380,
    monopolyCardMs: 80,
    monopolyPileMs: 200,
    monopolyHomeMs: 50,
    monopolyEndMs: 300,
    tileFlashMs: 110,
    flashToJumpMs: 150,
    jumpStaggerMs: 60,
    jumpLandMs: 420,
    tileHoldMs: 260,
    tileStaggerMs: 160,
    tokenToSqueezeMs: 120,
    squeezeMs: 160,
    tileGapMs: 160,
    allShownMs: 60,
    homeStaggerMs: 35,
    cardPopMs: 240,
    cardHoverMs: 150,
    cardFlightMs: 560,
    cardStaggerMs: 150,
    payStaggerMs: 60,
    payFlightMs: 380,
    payHoldMs: 120,
    spendMs: 240,
    afterBuildMs: 150,
    afterTileMs: 120,
    quietMs: 1200,
    darkMs: 250,
    robberDropMs: 300,
    robberWordsMs: 350,
    lightenMs: 300,
    dropMs: 320,
    roadMs: 400,
    cityMs: 500,
  },
  Xn = 48,
  Zn = 9079452,
  Qn = 10265262;
function $n(e, t) {
  let n = (n) => Math.round((((e >> n) & 255) * ((t >> n) & 255)) / 255);
  return (n(16) << 16) | (n(8) << 8) | n(0);
}
function er(e, t, n) {
  let r = (r) => Math.round(((e >> r) & 255) + (((t >> r) & 255) - ((e >> r) & 255)) * n);
  return (r(16) << 16) | (r(8) << 8) | r(0);
}
var tr = { wood: `#9fe07a`, brick: `#ff9a6a`, wool: `#e4f9c0`, grain: `#ffe08a`, ore: `#d6dbe6` },
  nr = 10 / ht,
  Q = { thick: 0.34, plate: 0.07, tilt: { wide: 0.62, tall: 0.8 }, origin: { x: 0.45, y: 0.94 } },
  rr = (e, t) => A.Display.Color.IntegerToColor(e).darken(t).color,
  ir = 0.965,
  ar = 0.5;
function or(e, t) {
  let n = l.edges[e],
    r = l.tiles[n.tiles[0]],
    i = l.vertices[n.a],
    a = l.vertices[n.b],
    o = { x: (i.x + a.x) / 2, y: (i.y + a.y) / 2 },
    s = { x: o.x - r.x, y: o.y - r.y },
    c = Math.hypot(s.x, s.y),
    u = { x: s.x / c, y: s.y / c };
  return { a: i, b: a, n: u, at: { x: o.x + u.x * t, y: o.y + u.y * t } };
}
function sr(e, t, n) {
  let r = Math.sqrt(3) / 2,
    i = Math.min(...l.tiles.map((e) => e.x)) - r - 0.12,
    a = Math.max(...l.tiles.map((e) => e.x)) + r + 0.12,
    s = Math.min(...l.vertices.map((e) => e.y)) * t,
    c = Math.max(...l.vertices.map((e) => e.y)) * t + n;
  for (let n of o.ports) {
    let { x: r, y: o } = or(n.edge, e).at;
    ((i = Math.min(i, r - 0.34)),
      (a = Math.max(a, r + 0.34)),
      (s = Math.min(s, o * t - 0.38)),
      (c = Math.max(c, o * t + 0.38)));
  }
  return { left: i, right: a, top: s, bottom: c };
}
var cr = 250,
  lr = 0.45,
  ur = 620,
  dr = 60,
  fr = { body: 16446432, edge: 2760471, pip: 12854047 },
  $ = (e, t) => e.fillPoints(t, !0),
  pr = (e, t) => e.strokePoints(t, !0),
  mr = class extends A.Scene {
    view = null;
    shown = null;
    ready = !1;
    builtBoard = null;
    player;
    dpr = 1;
    hv = { originX: 0, originY: 0, size: 1, tilt: tt };
    topH = 0;
    side = !1;
    areaLeft = 0;
    midX = 0;
    hand = { left: 0, top: 0, w: 1, h: 1, gap: 0 };
    stage = { width: 1, height: 1, unit: 1 };
    world;
    seaLayer;
    baseLayer;
    topsLayer;
    flatLayer;
    uprightLayer;
    markLayer;
    fxLayer;
    ui;
    flights;
    dark;
    flash;
    sea = null;
    seas = [];
    windy = [];
    lively = [];
    tileImages = [];
    tileGlow = [];
    earners = [];
    earnerGlow = { k: 0 };
    payFrom = null;
    missedShade = { k: 0 };
    rolledLit = [];
    tokens = new Map();
    decor = [];
    ports = [];
    tileParts = new Map();
    coast = null;
    piers = null;
    rising = !1;
    riseGen = 0;
    fromLobby = !1;
    turnSigns = 0;
    pieceImages = new Map();
    roadsG = null;
    robber = null;
    cloud = null;
    markers = null;
    ghost = null;
    snapped = -1;
    held = null;
    slots = new Map();
    devSlot = null;
    diceG = null;
    diceGlow = null;
    shelfTop = 0;
    shelfH = 0;
    controlsLayer = null;
    controlsStale = !1;
    hits = [];
    hovered = null;
    pressed = null;
    pressing = !1;
    feedbackId = -1;
    dice = {
      mats: [Be(5, 0.3), Be(2, -0.2)],
      at: [
        { x: 0, y: 0 },
        { x: 0, y: 0 },
      ],
      lift: [0, 0],
      rest: null,
      home: !0,
    };
    grab = null;
    thrown = !1;
    lead = null;
    cut = !1;
    playLive = () => !0;
    laidInsets = null;
    layoutHeld = !1;
    rollQueued = !1;
    inviteSince = null;
    awakeUntil = 0;
    hintKey = ``;
    hintTop = 0;
    nudgedAt = 0;
    cam = { x: 0, y: 0, z: 1 };
    userCam = { x: 0, y: 0, z: 1 };
    pinch = null;
    pan = null;
    placing = null;
    drift = null;
    gestured = !1;
    lastTap = { t: 0, x: 0, y: 0 };
    wheelSettle = null;
    shake = new De();
    saturation = null;
    handlers;
    constructor(e) {
      (super(`khai-hoang`),
        (this.handlers = e),
        (this.player = new Fe({
          play: (e, t) => this.playStep(e, t),
          snap: () => this.snap(),
          onCancel: () => {
            this.cut = !0;
          },
          onBusy: (e) => {
            (this.drawMarkers(),
              this.drawControls(),
              e || this.relayoutIfMoved(),
              this.handlers.onBusy(e),
              !e &&
                this.rollQueued &&
                ((this.rollQueued = !1),
                this.view?.myRoll &&
                  this.dice.home &&
                  !this.thrown &&
                  ((this.thrown = !0),
                  this.startLead(),
                  this.handlers.onAction({ type: `ROLL` }))));
          },
        })));
    }
    get armed() {
      return this.view?.armed ?? null;
    }
    get buildOpen() {
      return this.view?.buildOpen ?? !1;
    }
    wake() {
      this.awakeUntil = performance.now() + Nn;
    }
    frameRate() {
      return this.ready
        ? performance.now() < this.awakeUntil ||
          this.player.busy ||
          this.rising ||
          this.thrown ||
          this.grab ||
          this.pan ||
          this.pinch ||
          this.drift ||
          this.tweens.getTweens().some((e) => e.totalDuration < Pn)
          ? 60
          : 30
        : 60;
    }
    setView(e) {
      this.wake();
      let t = this.view;
      if (((this.view = e), e || (this.fromLobby = !0), !this.ready)) return;
      if (!e) {
        this.builtBoard && (this.player.cancel(), this.rebuild());
        return;
      }
      let n =
        ((this.builtBoard === null && this.fromLobby) ||
          (t != null && t.matchKey !== e.matchKey)) &&
        e.pieces.length < e.seats.length * 2 &&
        !O() &&
        !document.hidden;
      (this.builtBoard === null || t?.matchKey !== e.matchKey) && (this.fromLobby = !1);
      let r =
        t &&
        ((this.insetsMoved() && !this.player.busy && !this.layoutHeld) ||
          t.seats.length !== e.seats.length);
      if (e.board !== this.builtBoard || t?.matchKey !== e.matchKey || t?.me !== e.me || r) {
        let t = this.rising;
        (this.player.cancel(),
          this.rebuild(),
          (n || t) &&
            ((this.rising = !0),
            this.player.receive(e.step.seq, e.step, !1),
            this.snap(),
            this.raiseIsland()));
      }
      if (this.rising) return;
      (this.grab && !e.canRoll && this.dropDice(),
        this.player.receive(e.step.seq, e.step, !O() && e.step.events.length > 0),
        this.player.busy || this.snap());
      let i = e.controls;
      e.myRoll || (this.rollQueued = !1);
      let a = t?.armed !== e.armed || t?.buildOpen !== e.buildOpen;
      ((t?.controls !== i || a) && this.drawMarkers(),
        a && this.drawControls(),
        e.feedback &&
          e.feedback.id !== this.feedbackId &&
          ((this.feedbackId = e.feedback.id),
          this.handlers.onSound(`nope`),
          this.settleControls(),
          this.say(`blocked`, { x: this.midX, y: this.hintTop - this.css(18) }, e.feedback.text, {
            tone: `warn`,
            size: 16,
          })),
        this.drawControls());
    }
    preload() {
      Ke(this);
    }
    create() {
      (ut(this),
        xt(this),
        ct(this, W, 64),
        Ye(this, G, mt),
        ve(this, `kh-glow`),
        this.setupFilters(),
        (this.ready = !0),
        Oe(this.scale, () => {
          let e = this.rising;
          (this.player.cancel(),
            this.rebuild(),
            this.snap(),
            e && this.view && ((this.rising = !0), this.raiseIsland()));
        }),
        this.input.addPointer(1),
        this.input.on(A.Input.Events.POINTER_DOWN, (e) => this.pointerDown(e)),
        this.input.on(A.Input.Events.POINTER_MOVE, (e) => this.pointerMove(e)),
        this.input.on(A.Input.Events.POINTER_UP, (e) => this.pointerUp(e)));
      let e = (e) => {
        e.pointerType === `mouse` && e.target !== this.game.canvas && this.letGo();
      };
      (window.addEventListener(`pointerup`, e),
        this.events.once(A.Scenes.Events.DESTROY, () => window.removeEventListener(`pointerup`, e)),
        this.input.on(A.Input.Events.POINTER_WHEEL, (e, t, n, r) => this.wheelZoom(e, r)),
        this.view ? this.setView(this.view) : this.rebuild(),
        this.prepareShaders());
    }
    prepareShaders() {
      let { renderer: e } = this.game;
      e instanceof A.Renderer.WebGL.WebGLRenderer &&
        (e.renderNodes.setMaxParallelTextureUnits(1),
        this.saturation &&
          (this.saturation.setActive(!0),
          this.game.events.once(A.Core.Events.POST_RENDER, () => this.setSaturation(0))));
    }
    update(e, t) {
      if (!this.ready) return;
      this.settleControls();
      let n = this.tweens.paused;
      this.sea?.update(t, n);
      for (let [e, r] of this.seas.entries()) {
        if (n) break;
        ((r.tilePositionX += t * (e ? -0.004 : 0.007) * this.dpr),
          (r.tilePositionY += t * (e ? 0.002 : 0.003) * this.dpr));
      }
      if (!n && !O()) for (let t of this.windy) t.image.setFrame(Xe(e, t.x, t.y));
      if (!n) for (let t of this.lively) t.image.setFrame(Ze(e, t.x, t.y, t.rest));
      (this.driftCam(t), this.stepLead());
      let r = this.shake.update(t / 1e3),
        i = this.cam.z,
        a = this.scale.width,
        o = this.scale.height,
        s = a / 2 - this.cam.x * i + r.x * this.dpr,
        c = o / 2 - this.cam.y * i + r.y * this.dpr;
      if (
        (this.world.setScale(i),
        this.classic
          ? this.world.setPosition(s, c)
          : this.world.setPosition(Math.round(s), Math.round(c)),
        !n && !O())
      ) {
        for (let t of this.decor)
          t.kind === `pine` || t.kind === `oak`
            ? t.image.setRotation(Math.sin(e * 0.0011 + t.phase) * 0.035)
            : (t.kind === `haystack` || t.kind === `flowers`) &&
              t.image.setRotation(Math.sin(e * 0.0016 + t.phase) * 0.02);
        for (let t of this.ports)
          t.image.y = t.y + Math.sin(e * 0.002 + t.phase) * 0.04 * this.hv.size;
      }
      this.idleDice(e);
    }
    css(e) {
      return e * this.dpr;
    }
    layout() {
      this.dpr = 1 / (this.scale.zoom || 1);
      let e = this.scale.width,
        t = this.scale.height,
        n = this.view?.insets ?? { top: 0, bottom: 0, left: 0 };
      this.laidInsets = n;
      let r = t - this.css(n.bottom);
      ((this.side = n.left > 0),
        (this.areaLeft = this.css(n.left)),
        (this.topH = this.css(n.top + 8)),
        (this.shelfH = this.css(64)),
        (this.shelfTop = r - this.css(12) - this.shelfH),
        (this.hand = this.handLayout(r - this.css(8))));
      let i = e - this.areaLeft - (this.side ? this.css(8) : 0),
        a = this.shelfTop - this.topH,
        o = t > e * 1.2,
        s = this.classic ? (o ? Q.tilt.tall : Q.tilt.wide) : tt,
        c = sr(ar, s, this.thick),
        l = c.right - c.left + (o ? 0.1 : 0.4),
        u = c.bottom - c.top + 0.2,
        d = Math.max(8, Math.min((i * 0.97) / l, a / u)),
        f = this.classic ? d : Je(d) * ht,
        p = (c.right - c.left) * f,
        m = Math.min(this.areaLeft + i / 2, Math.max(e / 2, this.areaLeft + this.css(8) + p / 2));
      ((this.hv = {
        originX: Math.round(m - ((c.left + c.right) / 2) * f),
        originY: Math.round(this.topH + a / 2 - ((c.top + c.bottom) / 2) * f),
        size: f,
        tilt: s,
      }),
        (this.midX = Math.round(m)),
        (this.stage = { width: e, height: t, unit: this.dpr }),
        (this.cam = { x: e / 2, y: t / 2, z: 1 }),
        (this.userCam = { ...this.cam }),
        (this.pinch = null),
        (this.pan = null),
        (this.drift = null),
        (this.placing = null));
    }
    proj(e, t = 0) {
      return xn(this.hv, e, t);
    }
    toScreen(e) {
      return {
        x: this.world.x + e.x * this.world.scaleX,
        y: this.world.y + e.y * this.world.scaleY,
      };
    }
    fromScreen(e) {
      return {
        x: (e.x - this.world.x) / this.world.scaleX,
        y: (e.y - this.world.y) / this.world.scaleY,
      };
    }
    hexOf(e, t, n = 0) {
      return Array.from({ length: 6 }, (r, i) => {
        let a = _(i);
        return this.proj({ x: e.x + a.x * t, y: e.y + a.y * t }, n);
      });
    }
    setupFilters() {
      if (this.game.renderer.type === A.WEBGL)
        try {
          ((this.saturation = this.cameras.main.filters.internal.addColorMatrix()),
            this.saturation.setActive(!1));
        } catch {
          this.saturation = null;
        }
    }
    drawVignette() {
      if (!this.textures.exists(Mn)) {
        let e = document.createElement(`canvas`);
        e.width = e.height = 256;
        let t = e.getContext(`2d`),
          n = t.createImageData(256, 256);
        for (let e = 0; e < 256; e++)
          for (let t = 0; t < 256; t++) {
            let r = Math.hypot((t + 0.5) / 256 - 0.5, (e + 0.5) / 256 - 0.52) / 0.85;
            n.data.set(
              [6, 18, 28, Math.round(Math.sin(r * Math.PI * 0.32) * 255)],
              (e * 256 + t) * 4,
            );
          }
        (t.putImageData(n, 0, 0), this.textures.addCanvas(Mn, e));
      }
      this.add
        .image(0, 0, Mn)
        .setOrigin(0)
        .setDisplaySize(this.scale.width, this.scale.height)
        .setDepth(7);
    }
    insetsMoved() {
      let e = this.view?.insets,
        t = this.laidInsets;
      return !!e && !!t && (e.top !== t.top || e.bottom !== t.bottom || e.left !== t.left);
    }
    relayoutIfMoved() {
      !this.layoutHeld &&
        !this.rising &&
        this.view &&
        this.insetsMoved() &&
        (this.rebuild(), this.snap());
    }
    rebuild() {
      (this.wake(),
        (this.layoutHeld = !1),
        this.handlers.onWinSign?.(null),
        this.rising &&
          ((this.rising = !1),
          this.riseGen++,
          this.handlers.onBusy(!1),
          this.handlers.onRise?.(!1)),
        (this.cut = !1),
        this.tweens.killAll(),
        this.time.clearPendingEvents(),
        this.time.removeAllEvents(),
        this.tweens.resumeAll(),
        (this.pressing = !1),
        (this.wheelSettle = null),
        this.handlers.onMusic(`clear`),
        this.setSaturation(0));
      for (let e of [...this.children.list]) e.destroy();
      ((this.sea = null),
        (this.seas = []),
        (this.windy = []),
        (this.lively = []),
        (this.decor = []),
        (this.ports = []),
        this.tileParts.clear(),
        (this.coast = null),
        (this.piers = null),
        (this.controlsLayer = null),
        (this.diceG = null),
        (this.diceGlow = null),
        (this.devSlot = null),
        (this.tileImages = []),
        (this.tileGlow = []),
        (this.earners = []),
        (this.earnerGlow.k = 0),
        (this.missedShade.k = 0),
        (this.payFrom = null),
        (this.rolledLit = []),
        this.tokens.clear(),
        this.pieceImages.clear(),
        this.slots.clear(),
        (this.ghost = null),
        (this.snapped = -1),
        this.layout());
      let e = this.scale.width,
        t = this.scale.height,
        n = () => this.add.container(0, 0);
      ((this.world = this.add.container(0, 0).setDepth(0)),
        (this.seaLayer = n()),
        (this.baseLayer = n()),
        (this.topsLayer = n()),
        (this.flatLayer = n()),
        (this.uprightLayer = n()),
        (this.markLayer = n()),
        (this.fxLayer = n()),
        this.world.add([
          this.seaLayer,
          this.baseLayer,
          this.topsLayer,
          this.flatLayer,
          this.uprightLayer,
          this.markLayer,
          this.fxLayer,
        ]),
        (this.dark = this.add
          .rectangle(e / 2, t / 2, e * 1.4, t * 1.4, 330260, 1)
          .setAlpha(0)
          .setDepth(5)),
        (this.ui = this.add.container(0, 0).setDepth(10)),
        (this.flights = this.add.container(0, 0).setDepth(20)),
        (this.flash = this.add
          .rectangle(e / 2, t / 2, e * 1.4, t * 1.4, 16777215, 1)
          .setAlpha(0)
          .setDepth(30)));
      let r = this.view?.board;
      ((this.builtBoard = r ?? null),
        this.drawSea(r ?? void 0),
        r && (this.drawIsland(), this.drawTiles(r), this.drawPorts(r)),
        (this.roadsG = this.add.container(0, 0)),
        this.flatLayer.add(this.roadsG),
        (this.markers = this.add.graphics()),
        this.markLayer.add(this.markers),
        (this.robber = null),
        (this.cloud = null),
        this.drawUi(),
        this.drawVignette(),
        this.time.addEvent({ delay: 4e3, loop: !0, callback: () => this.sheepHop() }));
    }
    get px() {
      return this.hv.size / ht;
    }
    get classic() {
      return this.view?.look === `classic`;
    }
    get plate() {
      return this.classic ? Q.plate : 0;
    }
    get thick() {
      return this.classic ? Q.thick : nr;
    }
    get artScale() {
      return this.classic ? this.hv.size / 128 : this.px;
    }
    get pieceOrigin() {
      return this.classic ? Q.origin : Ve;
    }
    pieceKey(e, t) {
      return this.classic ? (t ? bt(e) : rt(e)) : t ? H(e) : at(e);
    }
    get robberKey() {
      return this.classic ? Ct : Qe;
    }
    tileCorner(e) {
      let t = this.proj(e);
      return { x: t.x - 24 * this.px, y: t.y - 22 * this.px };
    }
    drawSea(e) {
      let t = this.scale.width,
        n = this.scale.height;
      if (this.classic) {
        let e = this.add.graphics();
        (e.fillGradientStyle(2060179, 2060179, 998750, 998750, 1),
          e.fillRect(-t * 0.3, -n * 0.3, t * 1.6, n * 1.6),
          this.seaLayer.add(e));
        for (let [e, r] of [
          [1.6, 0.55],
          [1.05, 0.35],
        ]) {
          let i = this.add
            .tileSprite(t / 2, n / 2, t * 1.6, n * 1.6, _t)
            .setTileScale(e * this.dpr * 0.6, e * this.dpr * 0.6 * this.hv.tilt)
            .setAlpha(r);
          (this.seas.push(i), this.seaLayer.add(i));
        }
        return;
      }
      let r = this.px,
        i = this.tileCorner(l.tiles[0]),
        a = i.x - Math.ceil((i.x + t * 0.3) / r) * r,
        o = i.y - Math.ceil((i.y + n * 0.3) / r) * r,
        s = Math.ceil((t * 1.6) / r) + 2,
        c = Math.ceil((n * 1.6) / r) + 2,
        u = new Uint8Array(s * c);
      if (e) {
        let e = this.textures.get($e).getSourceImage(),
          t = document.createElement(`canvas`);
        ((t.width = e.width), (t.height = e.height));
        let n = t.getContext(`2d`),
          i = n ? (n.drawImage(e, 0, 0), n.getImageData(0, 0, t.width, t.height).data) : null;
        for (let e of l.tiles) {
          let n = this.tileCorner(e),
            l = Math.round((n.x - a) / r),
            d = Math.round((n.y - o) / r);
          for (let e = 0; e < t.height; e++)
            for (let n = 0; n < t.width; n++) {
              if (i && !i[(e * t.width + n) * 4 + 3]) continue;
              let r = l + n,
                a = d + e;
              r >= 0 && a >= 0 && r < s && a < c && (u[a * s + r] = 1);
            }
        }
      }
      this.sea = new jn(this, this.seaLayer, {
        x: a,
        y: o,
        scale: r,
        cols: s,
        rows: c,
        land: (e, t) => u[t * s + e] === 1,
      });
    }
    drawIsland() {
      let e = [...l.tiles].sort((e, t) => e.y - t.y || e.x - t.x),
        t = this.add.container(0, 0);
      if ((this.seaLayer.add(t), (this.coast = t), this.classic))
        return this.drawClassicIsland(e, t);
      for (let t of e) {
        let e = this.tileCorner(t),
          n = this.add.image(e.x, e.y, $e).setOrigin(0).setScale(this.px);
        (this.baseLayer.add(n), this.tileParts.set(t.id, [n]));
      }
    }
    drawClassicIsland(e, t) {
      let n = this.hv.size;
      for (let [n, r, i] of [
        [1.62, 3116974, 0.45],
        [1.34, 6275272, 0.4],
      ]) {
        let a = this.add.graphics().setAlpha(i);
        a.fillStyle(r, 1);
        for (let t of e) $(a, this.hexOf(t, n));
        t.add(a);
      }
      let r = this.add.graphics().setAlpha(0.5);
      r.lineStyle(0.07 * n, 15924223, 1);
      for (let t of e) pr(r, this.hexOf({ x: t.x, y: t.y + 0.06 }, 1.2));
      (t.add(r),
        this.tweens.add({
          targets: r,
          alpha: 0.18,
          duration: 1900,
          yoyo: !0,
          repeat: -1,
          ease: `Sine.easeInOut`,
        }));
      let i = this.add.graphics().setAlpha(0.32);
      i.fillStyle(201244, 1);
      for (let t of e)
        $(
          i,
          this.hexOf(t, 1.12).map((e) => ({ x: e.x + 0.14 * n, y: e.y + (Q.thick + 0.18) * n })),
        );
      t.add(i);
      let a = Q.thick * n;
      for (let t of e) {
        let e = this.add.graphics();
        (this.baseLayer.add(e), this.tileParts.set(t.id, [e]));
        let r = this.hexOf(t, 1.1);
        for (let [t, i, o] of [
          [2, 3, !1],
          [3, 4, !0],
        ]) {
          let s = r[t],
            c = r[i];
          (e.fillStyle(o ? Tt.top : rr(Tt.top, 12), 1),
            $(e, [s, c, { x: c.x, y: c.y + a }, { x: s.x, y: s.y + a }]),
            e.lineStyle(Math.max(1, 0.025 * n), Tt.strata, 0.8),
            e.lineBetween(s.x, s.y + a * 0.38, c.x, c.y + a * 0.38),
            e.fillStyle(Tt.bottom, o ? 0.55 : 0.75),
            $(e, [
              { x: s.x, y: s.y + a * 0.66 },
              { x: c.x, y: c.y + a * 0.66 },
              { x: c.x, y: c.y + a },
              { x: s.x, y: s.y + a },
            ]),
            e.fillStyle(dt.edge, 1),
            $(e, [s, c, { x: c.x, y: c.y + a * 0.12 }, { x: s.x, y: s.y + a * 0.12 }]));
        }
      }
      for (let t of e) {
        let e = this.add.graphics();
        (e.fillStyle(dt.top, 1),
          $(e, this.hexOf(t, 1.1)),
          this.baseLayer.add(e),
          this.tileParts.get(t.id)?.push(e));
      }
    }
    drawClassicTile(e, t) {
      let n = this.hv.size,
        r = A.Display.Color.HexStringToColor(pt[t].dark).color,
        i = this.add.graphics();
      this.topsLayer.add(i);
      let a = this.hexOf(e, ir, Q.plate),
        o = this.hexOf(e, ir, 0);
      for (let [e, t] of [
        [2, 3],
        [3, 4],
      ])
        (i.fillStyle(e === 2 ? rr(r, 10) : r, 1), $(i, [a[e], a[t], o[t], o[e]]));
      let s = this.proj(e, Q.plate),
        c = (n * ir) / 128,
        l = this.add.image(s.x, s.y, Dt(t, e.id)).setScale(c, c * this.hv.tilt);
      return (
        this.topsLayer.add(l), this.tileParts.get(e.id)?.push(i, l), this.placeDecor(e.id, t), l
      );
    }
    placeDecor(e, t) {
      let n = l.tiles[e],
        { kinds: r, count: i } = ft[t],
        a = e * 7919 + 17,
        o = () => ((a = (a * 16807) % 2147483647), a / 2147483647),
        s = this.hv.size / 128,
        c = [];
      t === `mountains` && c.push({ p: { x: n.x + 0.05, y: n.y - 0.42 }, kind: `peak` });
      for (let e = 0; c.length < i && e < 60; e++) {
        let e = A.Math.DegToRad(-200 + o() * 220),
          t = 0.42 + o() * 0.3,
          i = { x: n.x + Math.cos(e) * t, y: n.y + Math.sin(e) * t * 0.92 };
        Math.hypot(i.x - n.x, i.y - (n.y + 0.12)) < 0.42 ||
          c.some((e) => Math.hypot(e.p.x - i.x, e.p.y - i.y) < 0.26) ||
          c.push({ p: i, kind: r[Math.floor(o() * r.length)] });
      }
      for (let { p: t, kind: n } of c) {
        let r = this.proj(t, Q.plate),
          i = this.add.image(r.x, r.y, vt(n, Math.floor(o() * 2))).setOrigin(0.5, 0.95);
        (i.setScale(s * (0.9 + o() * 0.2)).setFlipX(n === `sheep` && o() < 0.5),
          (i.baseY = r.y),
          this.uprightLayer.add(i),
          this.decor.push({ image: i, kind: n, phase: o() * Math.PI * 2, tile: e }));
      }
    }
    drawTiles(e) {
      let t = [...l.tiles].sort((e, t) => e.y - t.y || e.x - t.x),
        n = [],
        r = [];
      for (let i of t) {
        let t = e.terrains[i.id],
          a = this.add.graphics().setBlendMode(A.BlendModes.ADD).setAlpha(0);
        if (
          (a.fillStyle(16773824, 1),
          $(a, this.hexOf(i, ir, this.plate)),
          (r[i.id] = a),
          this.classic)
        ) {
          ((n[i.id] = this.drawClassicTile(i, t)), this.topsLayer.add(a));
          let r = e.numbers[i.id];
          r && this.placeToken(i.id, r);
          continue;
        }
        let o = this.tileCorner(i),
          s = this.add
            .image(o.x, o.y, st(t, +((i.id * 7) % 5 > 2)), 0)
            .setOrigin(0)
            .setScale(this.px);
        (this.topsLayer.add(s), (n[i.id] = s));
        let c = {
          image: s,
          x: (o.x - this.hv.originX) / this.px,
          y: (o.y - this.hv.originY) / this.px,
        };
        (t === `fields` && this.windy.push(c),
          et.includes(t) && this.lively.push({ ...c, rest: gt[t] ?? 0 }),
          this.tileParts.get(i.id)?.push(s),
          this.topsLayer.add(a));
        let l = e.numbers[i.id];
        l && this.placeToken(i.id, l);
      }
      ((this.tileImages = n), (this.tileGlow = r), this.sortUpright());
    }
    tokenSpot(e) {
      let t = l.tiles[e];
      return { x: t.x, y: t.y + (this.classic ? 0.12 : 0) };
    }
    robberSpot(e) {
      let t = l.tiles[e];
      return { x: t.x - 0.4, y: t.y + 0.05 };
    }
    placeToken(e, t) {
      let n = this.proj(this.tokenSpot(e), this.plate);
      if (this.classic) {
        let r = this.hv.size,
          i = 0.58 * r,
          a = this.add.container(n.x, n.y),
          o = this.add.ellipse(0, 0.05 * r, i, i * 0.8, 7033648),
          s = this.add
            .image(0, 0, `kh-glow`)
            .setTint(16765802)
            .setBlendMode(A.BlendModes.ADD)
            .setAlpha(0)
            .setScale((i * 2.6) / 128),
          c = this.add.image(0, 0, Ue(t)).setScale(i / 76, (i / 76) * 0.8);
        (a.add([s, o, c]), this.flatLayer.add(a), this.tokens.set(e, a));
        return;
      }
      let r = Math.max(Math.ceil(this.css(8) / 7), this.px),
        i = this.add.container(Math.round(n.x), Math.round(n.y)),
        a = this.add
          .image(0, 0, `kh-glow`)
          .setTint(16765802)
          .setBlendMode(A.BlendModes.ADD)
          .setAlpha(0)
          .setScale((26 * r * 2.6) / 128),
        o = this.add.image(0, 0, qe(t)).setScale(r),
        s = this.add
          .image(0, r, qe(t))
          .setScale(r)
          .setTint(0)
          .setTintMode(A.TintModes.FILL)
          .setAlpha(0.45);
      (i.add([a, s, o]), this.flatLayer.add(i), this.tokens.set(e, i));
    }
    drawPorts(e) {
      let t = this.hv.size,
        n = this.add.graphics();
      (this.baseLayer.add(n),
        (this.piers = n),
        e.ports.forEach((e, r) => {
          let { a: i, b: a, n: o, at: s } = or(e.edge, ar);
          for (let e of [i, a]) {
            let r = this.proj({ x: e.x - o.x * 0.05, y: e.y - o.y * 0.05 }),
              i = this.proj({ x: (e.x + s.x) / 2 + o.x * 0.1, y: (e.y + s.y) / 2 + o.y * 0.1 });
            if (!this.classic) {
              this.pixelJetty(n, r, i, this.thick * t);
              continue;
            }
            (n.lineStyle(0.06 * t, 2760471, 1),
              n.lineBetween(i.x, i.y, i.x, i.y + this.thick * t),
              n.lineStyle(0.03 * t, 7029796, 1),
              n.lineBetween(i.x, i.y, i.x, i.y + this.thick * t),
              n.lineStyle(0.11 * t, 2760471, 1),
              n.lineBetween(r.x, r.y, i.x, i.y),
              n.lineStyle(0.07 * t, 11039807, 1),
              n.lineBetween(r.x, r.y, i.x, i.y));
          }
          let c = this.proj(s),
            l = (0.5 * t) / 64,
            u = this.classic
              ? this.add.image(c.x, c.y, Ot(e.kind)).setScale(l, l * 0.86)
              : this.add
                  .image(Math.round(c.x), Math.round(c.y), He(e.kind))
                  .setScale(Math.max(1, Math.floor(this.px * 0.75 * 2) / 2));
          (this.flatLayer.add(u), this.ports.push({ image: u, y: c.y, phase: r * 1.3 }));
        }));
    }
    pixelJetty(e, t, n, r) {
      let i = this.px,
        a = this.hv.originX,
        o = this.hv.originY,
        s = (e) => ({ c: Math.floor((e.x - a) / i), r: Math.floor((e.y - o) / i) }),
        c = (t, n, r, s, c) => e.fillStyle(c, 1).fillRect(a + t * i, o + n * i, r * i, s * i),
        l = 3023407,
        u = s(t),
        d = s(n),
        f = Math.max(Math.abs(d.c - u.c), Math.abs(d.r - u.r), 1),
        p = Array.from({ length: f + 1 }, (e, t) => ({
          c: Math.round(u.c + ((d.c - u.c) * t) / f),
          r: Math.round(u.r + ((d.r - u.r) * t) / f),
        })),
        m = Math.max(2, Math.round(r / i));
      (c(d.c - 2, d.r - 1, 4, m + 2, l),
        c(d.c - 1, d.r, 2, m, 7029796),
        c(d.c - 1, d.r, 1, m, 9067056));
      for (let e of p) c(e.c - 2, e.r - 2, 4, 4, l);
      for (let e of p) c(e.c - 1, e.r - 1, 2, 2, 10251068);
      for (let e of p) c(e.c - 1, e.r - 1, 2, 1, 13145434);
      p.forEach((e, t) => {
        t % 4 == 2 && c(e.c - 1, e.r - 1, 1, 2, 7029796);
      });
    }
    async raiseIsland() {
      let e = ++this.riseGen,
        t = () => e === this.riseGen;
      ((this.rising = !0), this.handlers.onBusy(!0), this.handlers.onRise?.(!0));
      let n = this.hv.size,
        r = n * 1.4;
      (this.ui.setAlpha(0), this.coast?.setAlpha(0));
      let i = [
        this.piers,
        this.roadsG,
        this.robber,
        ...this.pieceImages.values(),
        ...this.ports.map((e) => e.image),
      ].filter((e) => e !== null);
      for (let e of i) e.setAlpha(0);
      let a = this.cloud,
        o = a?.alpha ?? 0;
      a?.setAlpha(0);
      let s = l.tiles,
        c = s.reduce((e, t) => e + t.x, 0) / s.length,
        u = s.reduce((e, t) => e + t.y, 0) / s.length,
        d = [...s].sort(
          (e, t) =>
            Math.hypot(e.x - c, e.y - u) - Math.hypot(t.x - c, t.y - u) ||
            Math.atan2(e.y - u, e.x - c) - Math.atan2(t.y - u, t.x - c),
        );
      d.forEach((e, i) => {
        let a = 300 + i * 95;
        for (let t of this.tileParts.get(e.id) ?? []) {
          let e = t.y;
          (t.setAlpha(0).setY(e + r),
            this.tweens.add({ targets: t, y: e, duration: 650, delay: a, ease: `Back.easeOut` }),
            this.tweens.add({ targets: t, alpha: 1, duration: 260, delay: a }));
        }
        for (let t of this.decor) {
          if (t.tile !== e.id) continue;
          let n = t.image.scaleY;
          (t.image.setScale(t.image.scaleX, 0),
            this.tweens.add({
              targets: t.image,
              scaleY: n,
              duration: 320,
              delay: a + 420 + Math.random() * 120,
              ease: `Back.easeOut`,
            }));
        }
        let o = this.tokens.get(e.id);
        (o &&
          (o.setScale(0),
          this.tweens.add({
            targets: o,
            scale: 1,
            duration: 280,
            delay: a + 520,
            ease: `Back.easeOut`,
          })),
          this.time.delayedCall(a + 120, () => {
            if (!t()) return;
            this.handlers.onSound(`rise`, { volume: 0.45, pitchJitter: 0.15 });
            let r = this.proj(e),
              i = this.add
                .ellipse(r.x, r.y + this.thick * n, n * 1.7, n * 1.7 * this.hv.tilt)
                .setStrokeStyle(Math.max(1.5, n * 0.06), 15924223, 0.85)
                .setScale(0.65);
            (this.seaLayer.add(i),
              this.tweens.add({
                targets: i,
                scale: 1.3,
                alpha: 0,
                duration: 750,
                ease: `Quad.easeOut`,
                onComplete: () => i.destroy(),
              }));
          }));
      });
      let f = 300 + (d.length - 1) * 95 + 850;
      if (
        (this.coast &&
          this.tweens.add({ targets: this.coast, alpha: 1, duration: f - 400, delay: 400 }),
        await V(this, f),
        !t() ||
          (this.tweens.add({ targets: i, alpha: 1, duration: 400 }),
          a && this.tweens.add({ targets: a, alpha: o, duration: 600 }),
          await V(this, 300),
          !t()) ||
          (this.handlers.onRise?.(!1),
          this.ui.setY(this.css(28)),
          await B(this, { targets: this.ui, alpha: 1, y: 0, duration: 420, ease: `Back.easeOut` }),
          !t()))
      )
        return;
      ((this.rising = !1), this.handlers.onBusy(!1));
      let p = this.view;
      p &&
        (this.player.receive(p.step.seq, p.step, !O() && p.step.events.length > 0),
        this.player.busy || this.snap());
    }
    sortUpright() {
      this.uprightLayer.sort(`baseY`);
    }
    label(e, t, n = `#fff7e0`, r = `800`) {
      return this.add.text(0, 0, e, {
        fontFamily: he,
        fontSize: `${this.css(t)}px`,
        fontStyle: r,
        color: n,
        stroke: `#1c1712`,
        strokeThickness: this.css(Math.max(2, t * 0.18)),
        ...ge,
      });
    }
    drawUi() {
      let e = this.view;
      if (!e) return;
      let t = this.hand,
        n = t.h * 0.82,
        r = (e, r, i, a) => {
          let o = t.left,
            s = t.top + e * (t.h + t.gap),
            c = o + this.css(2) + n / 2,
            l = s + t.h / 2,
            u = this.add
              .rectangle(
                o - this.css(2),
                s,
                t.w + this.css(4),
                t.h,
                A.Display.Color.HexStringToColor(a).color,
              )
              .setOrigin(0)
              .setAlpha(0);
          this.ui.add(u);
          let d = this.add.image(c, l, r).setScale(i),
            f = this.label(`0`, 18, `#fff7e0`, `900`)
              .setOrigin(0, 0.5)
              .setPosition(c + n / 2 + this.css(5), l);
          return (
            this.ui.add([d, f]),
            {
              x: c,
              y: l,
              cx: o + t.w / 2,
              cy: l,
              w: t.w,
              h: t.h,
              land: n,
              icon: d,
              iconScale: i,
              count: f,
              flash: u,
              tint: a,
            }
          );
        };
      if (e.me) {
        let e = this.css(5),
          i = this.add.graphics().setVisible(this.side),
          a = t.left - e,
          o = t.top - e,
          s = t.w + e * 2,
          c = t.h * 6 + t.gap * 5 + e * 2;
        (i.fillStyle(1840914, 0.55).fillRect(a + this.css(3), o + this.css(3), s, c),
          i.fillStyle(3810582, 0.94).fillRect(a, o, s, c),
          i.lineStyle(this.css(2), 1840914, 1).strokeRect(a, o, s, c),
          i
            .lineStyle(this.css(1), 8016434, 0.8)
            .strokeRect(a + this.css(2), o + this.css(2), s - this.css(4), c - this.css(4)),
          this.ui.add(i),
          v.forEach((e, t) => this.slots.set(e, r(t, W(e), n / 64, tr[e]))));
        let l = r(v.length, mt, (n * 1.05) / 264, `#c9a8ff`),
          u = this.add
            .image(l.x, l.y, `kh-glow`)
            .setTint(11832575)
            .setBlendMode(A.BlendModes.ADD)
            .setAlpha(0)
            .setScale((l.h * 2) / 128);
        (this.ui.addAt(u, this.ui.getIndex(l.icon)), (this.devSlot = { ...l, glow: u }));
      }
      ((this.diceGlow = this.add
        .image(0, 0, `kh-glow`)
        .setTint(16765802)
        .setBlendMode(A.BlendModes.ADD)
        .setAlpha(0)),
        (this.diceG = this.add.graphics()),
        this.ui.add([this.diceGlow, this.diceG]),
        (this.controlsLayer = this.add.container(0, 0)),
        this.ui.add(this.controlsLayer),
        (this.grab = null),
        (this.thrown = !1),
        this.restDice());
    }
    handLayout(e) {
      let t = this.css(4),
        n = this.css(this.side ? 34 : 30),
        r = n * 0.82 + this.css(42),
        i = n * 6 + t * 5;
      return { left: this.css(10), top: e - i, w: r, h: n, gap: t };
    }
    diceSize() {
      return Math.min(this.css(42), this.hv.size * 0.8);
    }
    homeSpots() {
      let e = this.shelfTop + this.shelfH / 2,
        t = this.diceSize(),
        n = this.scale.width - this.css(16) - t * 0.6;
      return [
        { x: n - t * 1.5, y: e },
        { x: n, y: e + this.css(4) },
      ];
    }
    diceHome() {
      let [e, t] = this.homeSpots();
      ((this.dice.at = [{ ...e }, { ...t }]), (this.dice.lift = [0, 0]), (this.dice.home = !0));
    }
    restDice() {
      (this.dice.rest && (this.dice.mats = [...this.dice.rest]), this.diceHome(), this.drawDice());
    }
    dropDice() {
      this.grab && ((this.grab = null), this.restDice());
    }
    drawDice() {
      let e = this.diceG;
      if (!e) return;
      e.clear();
      let t = this.diceSize();
      for (let n = 0; n < 2; n++) {
        let r = this.dice.at[n],
          i = this.dice.lift[n];
        (e.fillStyle(0, 0.28 * (1 - Math.min(0.6, i / (t * 2)))),
          e.fillEllipse(r.x + t * 0.12, r.y + t * 0.5, t * 1.15, t * 0.42),
          ze(e, r.x, r.y - i, t, this.dice.mats[n], fr));
      }
    }
    idleDice(e) {
      let t =
        !!this.view?.canRoll && !this.player.busy && !this.grab && this.dice.home && !this.thrown;
      if (
        (t ? (this.inviteSince ??= e) : (this.inviteSince = null),
        this.tellRollHint(t),
        this.diceGlow)
      ) {
        let [n, r] = this.homeSpots();
        (this.diceGlow
          .setPosition((n.x + r.x) / 2, (n.y + r.y) / 2)
          .setScale((this.diceSize() * 3.6) / 128),
          this.diceGlow.setAlpha(t ? 0.55 + Math.sin(e * 0.005) * 0.2 : 0));
      }
      if (!t || O()) return;
      let n = e - this.inviteSince,
        r = this.diceSize(),
        i = n > Z.rollNudgeAfterMs,
        a = i ? Z.rollNudgeEveryMs : 1500,
        o = i ? 0.9 : 0.35;
      i &&
        e - this.nudgedAt > a &&
        ((this.nudgedAt = e), this.handlers.onSound(`rattle`, { volume: 0.5, pitchJitter: 0.1 }));
      let s = i ? this.nudgedAt : 0,
        c = (t) => {
          let n = ((((e - s + t) % a) + a) % a) / a,
            c = i ? 0.12 : 0.18;
          return n < c ? Math.sin((n / c) * Math.PI) * r * o : 0;
        };
      ((this.dice.lift = [c(0), c(-140)]), this.drawDice());
    }
    tellRollHint(e) {
      let t = null;
      if (e) {
        let [e, n] = this.homeSpots(),
          r = this.diceSize(),
          i = this.dpr;
        t = {
          x: Math.round((Math.min(e.x, n.x) - r * 0.85) / i),
          y: Math.round((Math.min(e.y, n.y) - r * 0.8) / i),
          w: Math.round((Math.abs(n.x - e.x) + r * 1.7) / i),
          h: Math.round((Math.abs(n.y - e.y) + r * 1.65) / i),
        };
      }
      let n = t ? `${t.x},${t.y},${t.w},${t.h}` : ``;
      n !== this.hintKey && ((this.hintKey = n), this.handlers.onRollHint?.(t));
    }
    snap() {
      let e = this.view;
      if (e && this.ready) {
        if (this.cut) {
          let e = this.userCam;
          (this.rebuild(),
            (this.userCam = this.clampCam(e)),
            Object.assign(this.cam, this.userCam));
        }
        ((this.shown = {
          pieces: e.pieces.map((e) => ({ ...e })),
          roads: e.roads.map((e) => ({ ...e })),
          robber: e.robber,
          seats: e.seats.map((e) => ({ ...e })),
          hand: { ...e.hand },
          devCards: e.devCards,
        }),
          this.syncPieces(),
          this.syncRobber(),
          this.drawRoads(),
          this.refreshSeats());
        for (let e of v) this.refreshSlot(e, !1);
        (this.refreshDevSlot(!1),
          this.drawMarkers(),
          this.drawControls(),
          this.thrown && !this.player.busy && this.returnDice());
      }
    }
    seatColor(e) {
      return this.view?.seats.find((t) => t.seat === e)?.color ?? `red`;
    }
    pieceImage(e) {
      let t = l.vertices[e.vertex],
        n = this.proj(t, this.plate),
        r = this.seatColor(e.seat),
        i = this.add
          .image(n.x, n.y, this.pieceKey(r, e.city))
          .setOrigin(this.pieceOrigin.x, this.pieceOrigin.y);
      return (i.setScale(this.artScale), (i.baseY = n.y + 0.001), this.uprightLayer.add(i), i);
    }
    syncPieces() {
      let e = this.shown,
        t = new Set(e.pieces.map((e) => e.vertex));
      for (let [e, n] of this.pieceImages) t.has(e) || (n.destroy(), this.pieceImages.delete(e));
      for (let t of e.pieces) {
        let e = this.pieceKey(this.seatColor(t.seat), t.city),
          n = this.pieceImages.get(t.vertex);
        if (n && n.texture.key === e) {
          let e = this.proj(l.vertices[t.vertex], this.plate);
          n.setPosition(e.x, e.y).setScale(this.artScale).setAlpha(1);
          continue;
        }
        (n?.destroy(), this.pieceImages.set(t.vertex, this.pieceImage(t)));
      }
      this.sortUpright();
    }
    syncRobber() {
      let e = this.shown.robber,
        t = this.proj(this.robberSpot(e), this.plate);
      (this.robber ||
        ((this.robber = this.add.image(t.x, t.y, this.robberKey).setOrigin(0.5, 0.96)),
        this.uprightLayer.add(this.robber)),
        this.robber.setPosition(t.x, t.y).setScale(this.artScale).setAlpha(1),
        (this.robber.baseY = t.y),
        this.sortUpright(),
        this.tileImages.forEach((t, n) => (n === e ? t.setTint(Zn) : t.clearTint())));
      let n = this.proj(this.robberSpot(e), this.plate + 0.85);
      (this.cloud ||
        ((this.cloud = this.add.image(n.x, n.y, this.classic ? St : We).setAlpha(0.85)),
        this.fxLayer.add(this.cloud),
        this.tweens.add({
          targets: this.cloud,
          angle: { from: -2, to: 2 },
          duration: 2600,
          yoyo: !0,
          repeat: -1,
          ease: `Sine.easeInOut`,
        })),
        this.cloud
          .setPosition(n.x, n.y)
          .setScale(this.classic ? (this.hv.size * 0.9) / 120 : this.px));
    }
    drawRoads() {
      let e = this.roadsG;
      if (e) {
        e.removeAll(!0);
        for (let t of this.shown.roads) e.add(this.roadPiece(t.edge, this.seatColor(t.seat), 1));
      }
    }
    roadPiece(e, t, n) {
      if (!this.classic) return this.roadImage(e, t, n);
      let r = this.add.graphics();
      return (this.paintRoad(r, e, t, n), r);
    }
    paintRoad(e, t, n, r) {
      let i = l.edges[t],
        a = l.vertices[i.a],
        o = l.vertices[i.b],
        s = { x: a.x + (o.x - a.x) * 0.17, y: a.y + (o.y - a.y) * 0.17 },
        c = { x: a.x + (o.x - a.x) * (0.17 + 0.66 * r), y: a.y + (o.y - a.y) * (0.17 + 0.66 * r) },
        u = Math.hypot(o.x - a.x, o.y - a.y) || 1,
        d = { x: (-(o.y - a.y) / u) * 0.075, y: ((o.x - a.x) / u) * 0.075 },
        f = [
          { x: s.x + d.x, y: s.y + d.y },
          { x: c.x + d.x, y: c.y + d.y },
          { x: c.x - d.x, y: c.y - d.y },
          { x: s.x - d.x, y: s.y - d.y },
        ],
        p = this.hv.size,
        m = f.map((e) => this.proj(e, Q.plate)),
        h = f.map((e) => this.proj(e, Q.plate + 0.075)),
        g = U[n];
      (e.fillStyle(0, 0.25),
        $(
          e,
          m.map((e) => ({ x: e.x + p * 0.05, y: e.y + p * 0.03 })),
        ),
        e.fillStyle(A.Display.Color.HexStringToColor(g.dark).color, 1));
      for (let t = 0; t < 4; t++) {
        let n = (t + 1) % 4;
        $(e, [h[t], h[n], m[n], m[t]]);
      }
      (e.fillStyle(g.hex, 1),
        $(e, h),
        e.lineStyle(Math.max(1, p * 0.022), 2760471, 1),
        pr(e, h),
        e.lineStyle(Math.max(1, p * 0.018), A.Display.Color.HexStringToColor(g.light).color, 0.8),
        e.lineBetween(h[0].x, h[0].y + p * 0.012, h[1].x, h[1].y + p * 0.012));
    }
    roadImage(e, t, n) {
      let r = l.edges[e],
        i = this.proj(l.vertices[r.a], this.plate),
        a = this.proj(l.vertices[r.b], this.plate),
        o = a.x - i.x,
        s = a.y - i.y,
        c = Math.abs(o) < Math.abs(s) * 0.3 ? `vert` : o * s < 0 ? `rise` : `fall`,
        u = this.add
          .image(Math.round((i.x + a.x) / 2), Math.round((i.y + a.y) / 2), ot(c, t))
          .setScale(this.px);
      if (n < 1) {
        let e = u.width,
          t = u.height;
        c === `vert`
          ? u.setCrop(0, s > 0 ? 0 : t * (1 - n), e, t * n)
          : u.setCrop(o > 0 ? 0 : e * (1 - n), 0, e * n, t);
      }
      return u;
    }
    refreshSeats() {
      let e = {};
      for (let t of this.shown?.seats ?? [])
        e[t.seat] = { cards: t.cards, devCards: t.devCards, points: t.points };
      this.handlers.onShown(e);
    }
    refreshDevSlot(e) {
      let t = this.devSlot;
      t &&
        this.shown &&
        (this.showCount(t, this.shown.devCards, e),
        this.tweens.killTweensOf(t.glow),
        t.glow.setAlpha(0),
        this.shown.devCards &&
          !O() &&
          this.tweens.add({
            targets: t.glow,
            alpha: 0.45,
            duration: 900,
            yoyo: !0,
            repeat: -1,
            ease: `Sine.easeInOut`,
          }));
    }
    refreshSlot(e, t) {
      let n = this.slots.get(e);
      n && this.shown && this.showCount(n, this.shown.hand[e], t);
    }
    showCount(e, t, n) {
      (e.icon.setAlpha(t ? 1 : 0.28), e.count.setText(String(t)).setAlpha(t ? 1 : 0.7));
      let r = t ? `#fff7e0` : `#8a6c4c`;
      if ((e.count.style.color !== r && e.count.setColor(r), !n || O())) return;
      let i = e.iconScale;
      (this.tweens.killTweensOf([e.icon, e.count, e.flash]),
        e.flash.setAlpha(0.5),
        this.tweens.add({ targets: e.flash, alpha: 0, duration: 520, ease: `Quad.easeOut` }),
        e.count.setColor(e.tint),
        this.time.delayedCall(380, () => {
          e.count.active && e.count.setColor(t ? `#fff7e0` : `#8a6c4c`);
        }),
        e.icon.setScale(i * 1.25, i * 0.85),
        this.tweens.add({
          targets: e.icon,
          scaleX: i,
          scaleY: i,
          duration: 240,
          ease: `Back.easeOut`,
        }),
        e.count.setScale(1.5),
        this.tweens.add({ targets: e.count, scale: 1, duration: 260, ease: `Back.easeOut` }));
    }
    activeMode() {
      let e = this.view?.controls;
      return !e || this.player.busy ? `idle` : e.forced ? e.forced.mode : (this.armed ?? `idle`);
    }
    activeLegal() {
      let e = this.view?.controls,
        t = this.activeMode();
      return !e || t === `idle`
        ? []
        : e.forced
          ? e.forced.legal
          : t === `robber`
            ? []
            : e.build[t].legal;
    }
    pick(e) {
      let t = this.activeMode();
      t !== `idle` &&
        (this.handlers.onAction(
          t === `robber` ? { type: `MOVE_ROBBER`, tile: e } : { type: `BUILD`, piece: t, at: e },
        ),
        this.handlers.onArm(null));
    }
    legalPoints() {
      let e = this.activeMode();
      return this.activeLegal().map((t) => {
        if (e === `robber`) return this.proj(l.tiles[t], this.plate);
        if (e === `road`) {
          let e = l.edges[t],
            n = l.vertices[e.a],
            r = l.vertices[e.b];
          return this.proj({ x: (n.x + r.x) / 2, y: (n.y + r.y) / 2 }, this.plate);
        }
        return this.proj(l.vertices[t], this.plate);
      });
    }
    drawMarkers() {
      let e = this.markers;
      if (
        !e ||
        !this.view ||
        (this.tweens.killTweensOf(e),
        e.clear().setAlpha(1),
        this.ghost?.destroy(),
        (this.ghost = null),
        (this.snapped = -1),
        this.rising)
      )
        return;
      let t = this.activeMode();
      if (t === `idle`) return;
      let n = this.held?.mode === t ? this.activeLegal().indexOf(this.held.id) : -1;
      n >= 0 ? this.showGhost(n) : (this.held = null);
      let r = this.hv.size;
      if (t === `robber`) {
        for (let t of this.activeLegal())
          (e.lineStyle(Math.max(2, r * 0.05), 16743018, 0.95),
            pr(e, this.hexOf(l.tiles[t], ir * 0.9, this.plate)));
        this.tweens.add({
          targets: e,
          alpha: 0.45,
          duration: 700,
          yoyo: !0,
          repeat: -1,
          ease: `Sine.easeInOut`,
        });
        return;
      }
      for (let t of this.legalPoints())
        (e.fillStyle(16773824, 0.25),
          e.fillEllipse(t.x, t.y, r * 0.34, r * 0.34 * this.hv.tilt),
          e.lineStyle(Math.max(1.5, r * 0.035), 16773824, 0.95),
          e.strokeEllipse(t.x, t.y, r * 0.34, r * 0.34 * this.hv.tilt));
      this.tweens.add({
        targets: e,
        alpha: 0.45,
        duration: 700,
        yoyo: !0,
        repeat: -1,
        ease: `Sine.easeInOut`,
      });
    }
    hitAt(e) {
      this.settleControls();
      for (let t = this.hits.length - 1; t >= 0; t--) {
        let n = this.hits[t];
        if (Math.abs(e.x - n.x) <= n.w / 2 && Math.abs(e.y - n.y) <= n.h / 2) return n;
      }
      return null;
    }
    pointerDown(e) {
      this.wake();
      let t = this.view;
      if (!t || this.rising) return;
      (this.gestured && this.touches().length <= 1 && (this.gestured = !1),
        (this.placing = null),
        this.dropDice());
      let n = this.canZoom() && this.tweens.isTweening(this.cam),
        r = this.drift !== null || (n && e.wasTouch);
      if (
        ((this.drift = null),
        n && (this.tweens.killTweensOf(this.cam), (this.userCam = { ...this.cam })),
        this.startPinch() || this.gestured)
      )
        return;
      let i = this.hitAt(e);
      if (i) {
        this.pressed = i;
        return;
      }
      if (this.player.busy) {
        t.myRoll &&
          this.nearDice(e) &&
          ((this.rollQueued = !0), this.handlers.onSound(`rattle`, { pitchJitter: 0.1 }));
        return;
      }
      if (t.canRoll && this.dice.home && !this.thrown) {
        let t = this.diceSize();
        if (this.dice.at.some((n) => Math.hypot(n.x - e.x, n.y - e.y) < t * 1.3)) {
          ((this.grab = { trail: [{ x: e.x, y: e.y, t: this.time.now }], lastRattle: 0 }),
            (this.dice.home = !1),
            this.handlers.onSound(`rattle`, { pitchJitter: 0.1 }));
          return;
        }
      }
      let a = this.activeMode();
      (a !== `idle` && !r && (this.placing = a),
        this.canZoom() &&
          (!this.placing || this.userCam.z > 1.01) &&
          this.startPan(e, this.placing !== null),
        this.placing && this.moveGhost(e, this.pan !== null));
    }
    canZoom() {
      return !!this.builtBoard && !this.player.busy && !this.rising && !this.grab;
    }
    touches() {
      return [this.input.pointer1, this.input.pointer2].filter((e) => !!e?.isDown);
    }
    startPan(e, t, n) {
      this.pan = {
        x: e.x,
        y: e.y,
        cam: { x: this.userCam.x, y: this.userCam.y },
        moved: !1,
        placing: t,
        pinched: n,
        trail: [],
      };
    }
    startPinch() {
      let [e, t] = this.touches();
      return !e || !t || !this.canZoom()
        ? !1
        : ((this.pressed = null),
          (this.pan = null),
          (this.placing = null),
          (this.gestured = !0),
          this.activeMode() !== `idle` && this.showGhost(-1),
          (this.pinch = {
            dist: Math.max(1, Math.hypot(e.x - t.x, e.y - t.y)),
            mid: { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 },
            cam: { ...this.userCam },
          }),
          !0);
    }
    clampCam(e) {
      let t = this.scale.width,
        n = this.scale.height,
        r = A.Math.Clamp(e.z, 1, Fn),
        i = t / (2 * r),
        a = n / (2 * r);
      return { x: A.Math.Clamp(e.x, i, t - i), y: A.Math.Clamp(e.y, a, n - a), z: r };
    }
    softCam(e) {
      let t = this.scale.width,
        n = this.scale.height,
        r = (e, t) => t * (1 - 1 / ((e * Vn) / t + 1)),
        i = e.z > Fn ? Fn + r(e.z - Fn, 0.3) : e.z < 1 ? 1 - r(1 - e.z, 0.15) : e.z,
        a = this.css(70) / i,
        o = (e, t, n, i) =>
          t > n
            ? i + Math.sign(e - i) * r(Math.abs(e - i), a)
            : e < t
              ? t - r(t - e, a)
              : e > n
                ? n + r(e - n, a)
                : e;
      return {
        x: o(e.x, t / (2 * i), t - t / (2 * i), t / 2),
        y: o(e.y, n / (2 * i), n - n / (2 * i), n / 2),
        z: i,
      };
    }
    evenZoom(e) {
      if (this.classic) return A.Math.Clamp(e, 1, Fn);
      if (e < Ln) return 1;
      let t = this.hv.size / ht;
      return A.Math.Clamp(Math.round(t * e), Math.ceil(t * 1.05), Math.floor(t * Fn)) / t;
    }
    settleCam(e) {
      let t = this.userCam,
        n = this.evenZoom(t.z),
        r = this.scale.width,
        i = this.scale.height,
        a = e ?? { x: r / 2, y: i / 2 },
        o = this.clampCam(n === t.z ? t : this.camAt(this.camWorld(a, t), a, n));
      (o.x !== t.x || o.y !== t.y || o.z !== t.z) && this.glideCam(o, 260);
    }
    driftCam(e) {
      let t = this.drift;
      if (!t) return;
      if (!this.canZoom()) {
        this.drift = null;
        return;
      }
      let n = this.userCam,
        r = this.clampCam({ x: n.x - (t.vx * e) / n.z, y: n.y - (t.vy * e) / n.z, z: n.z });
      (r.x === n.x && (t.vx = 0), r.y === n.y && (t.vy = 0));
      let i = Un ** (e / 16.7);
      ((t.vx *= i),
        (t.vy *= i),
        (this.userCam = r),
        Object.assign(this.cam, r),
        Math.hypot(t.vx, t.vy) < this.css(0.02) && (this.drift = null));
    }
    placeCam(e) {
      ((this.userCam = this.softCam(e)),
        this.tweens.killTweensOf(this.cam),
        Object.assign(this.cam, this.userCam));
    }
    camAt(e, t, n) {
      let r = this.scale.width,
        i = this.scale.height;
      return { x: e.x - (t.x - r / 2) / n, y: e.y - (t.y - i / 2) / n, z: n };
    }
    camWorld(e, t) {
      return {
        x: t.x + (e.x - this.scale.width / 2) / t.z,
        y: t.y + (e.y - this.scale.height / 2) / t.z,
      };
    }
    movePinch() {
      let e = this.pinch,
        [t, n] = this.touches();
      if (!e || !t || !n) return;
      let r = { x: (t.x + n.x) / 2, y: (t.y + n.y) / 2 },
        i = e.cam.z * (Math.hypot(t.x - n.x, t.y - n.y) / e.dist),
        a = this.softCam({ x: 0, y: 0, z: i }).z;
      (this.placeCam(this.camAt(this.camWorld(e.mid, e.cam), r, a)), (e.last = r));
    }
    glideCam(e, t = 320) {
      ((this.userCam = this.clampCam(e)),
        this.tweens.killTweensOf(this.cam),
        this.tweens.add({
          targets: this.cam,
          ...this.userCam,
          duration: t,
          ease: `Cubic.easeOut`,
        }));
    }
    resetZoom() {
      (this.userCam.z <= 1 && this.cam.z <= 1) ||
        ((this.pinch = null),
        (this.pan = null),
        (this.drift = null),
        this.glideCam({ x: this.scale.width / 2, y: this.scale.height / 2, z: 1 }));
    }
    doubleTap(e) {
      let t = this.lastTap,
        n = this.time.now,
        r = n - t.t < Rn && Math.hypot(e.x - t.x, e.y - t.y) < this.css(zn);
      return (
        (this.lastTap = r ? { t: 0, x: 0, y: 0 } : { t: n, x: e.x, y: e.y }),
        !r || !this.canZoom()
          ? !1
          : (this.userCam.z > 1.01
              ? this.resetZoom()
              : this.glideCam(this.camAt(this.camWorld(e, this.userCam), e, this.evenZoom(In))),
            !0)
      );
    }
    wheelZoom(e, t) {
      if ((this.wake(), !t || !this.canZoom() || this.pinch || this.pan)) return;
      this.drift = null;
      let n = this.userCam,
        r = A.Math.Clamp(n.z * Math.exp(-t * Gn), 1, Fn);
      if (r === n.z) return;
      (this.glideCam(this.camAt(this.camWorld(e, n), e, r), 120), this.wheelSettle?.remove());
      let i = { x: e.x, y: e.y };
      this.wheelSettle = this.time.delayedCall(Kn, () => {
        ((this.wheelSettle = null), this.canZoom() && this.settleCam(i));
      });
    }
    nearDice(e) {
      let t = this.diceSize();
      return this.dice.at.some((n) => Math.hypot(n.x - e.x, n.y - e.y) < t * 1.3);
    }
    hoverAt(e) {
      if (e.wasTouch) return;
      let t = this.grab || this.rising ? null : this.hitAt(e);
      t !== this.hovered &&
        (this.hovered?.onHover?.(!1),
        t?.onHover?.(!0),
        (this.hovered = t),
        (this.game.canvas.style.cursor = t?.onTap && t.w < this.scale.width ? `pointer` : ``));
    }
    pointerMove(e) {
      if ((this.wake(), this.hoverAt(e), this.rising)) return;
      if (this.pinch) return this.movePinch();
      if (this.gestured) return;
      let t = this.pan;
      if (t && e.isDown) {
        if (!t.moved) {
          if (Math.hypot(e.x - t.x, e.y - t.y) < this.css(Bn)) return;
          ((t.moved = !0),
            t.placing && ((this.placing = null), this.drawMarkers()),
            (t.x = e.x),
            (t.y = e.y),
            (t.cam = { x: this.userCam.x, y: this.userCam.y }));
        }
        if (this.userCam.z <= 1) return;
        let n = this.time.now;
        for (t.trail.push({ x: e.x, y: e.y, t: n }); t.trail.length > 2 && n - t.trail[0].t > Wn;)
          t.trail.shift();
        if (!this.canZoom()) {
          ((this.pan = null), (this.gestured = !0));
          return;
        }
        let r = this.userCam.z;
        this.placeCam({ x: t.cam.x - (e.x - t.x) / r, y: t.cam.y - (e.y - t.y) / r, z: r });
        return;
      }
      if (this.grab) {
        let t = this.diceSize();
        ((this.dice.at = [
          { x: e.x - t * 0.6, y: e.y },
          { x: e.x + t * 0.6, y: e.y + t * 0.1 },
        ]),
          (this.dice.lift = [t * 0.5, t * 0.55]));
        let n = this.grab.trail[this.grab.trail.length - 1],
          r = e.x - n.x,
          i = e.y - n.y,
          a = Math.hypot(r, i) / (t * 2);
        if (a > 0) {
          let e = { x: i, y: -r, z: 0.3 };
          this.dice.mats = this.dice.mats.map((t) => Re(t, gr(e), a * 0.25, 0));
        }
        (this.grab.trail.push({ x: e.x, y: e.y, t: this.time.now }),
          this.grab.trail.length > 12 && this.grab.trail.shift(),
          Math.hypot(r, i) > t * 0.3 &&
            this.time.now - this.grab.lastRattle > 130 &&
            ((this.grab.lastRattle = this.time.now),
            this.handlers.onSound(`rattle`, { volume: 0.7, pitchJitter: 0.15 })),
          this.drawDice());
        return;
      }
      this.activeMode() !== `idle` && (e.isDown || !e.wasTouch) && this.moveGhost(e);
    }
    letGo() {
      if ((this.wake(), this.rising)) return;
      ((this.pressed = null), this.dropDice());
      let e = this.pinch !== null || this.pan !== null;
      ((this.pinch = null),
        (this.pan = null),
        this.touches().length || (this.gestured = !1),
        e && this.canZoom() && this.settleCam(),
        this.placing && ((this.placing = null), this.drawMarkers()));
    }
    pointerUp(e) {
      if (e.wasCanceled) {
        this.letGo();
        return;
      }
      if ((this.wake(), this.rising)) return;
      let t = this.placing;
      if (((this.placing = null), this.pinch || this.gestured)) {
        let e = this.touches();
        if (this.pinch && e.length < 2) {
          let t = this.pinch.last ?? this.pinch.mid;
          if (((this.pinch = null), e[0] && this.canZoom())) {
            ((this.gestured = !1), this.startPan(e[0], !1, t));
            return;
          }
          this.settleCam(t);
        }
        e.length || (this.gestured = !1);
        return;
      }
      let n = this.pan;
      if (((this.pan = null), n?.pinched && !n.moved)) {
        this.settleCam(n.pinched);
        return;
      }
      if (n && (n.moved || !n.placing)) {
        if (!n.moved || this.userCam.z <= 1) {
          n.pinched ? this.settleCam() : e.wasTouch && this.doubleTap(e);
          return;
        }
        let t = n.trail[0],
          r = t ? this.time.now - t.t : 0,
          i = t && r > 0 ? (e.x - t.x) / r : 0,
          a = t && r > 0 ? (e.y - t.y) / r : 0,
          o = this.userCam,
          s = this.clampCam(o);
        s.x === o.x && s.y === o.y && this.evenZoom(o.z) === o.z && Math.hypot(i, a) > this.css(Hn)
          ? (this.drift = { vx: i, vy: a })
          : this.settleCam(n.pinched ? { x: e.x, y: e.y } : void 0);
        return;
      }
      if (this.grab) {
        if (!this.view?.canRoll) {
          this.dropDice();
          return;
        }
        let t = this.grab.trail;
        this.grab = null;
        let n = this.time.now,
          r = t.find((e) => n - e.t < 110) ?? t[0],
          i = Math.max(16, n - r.t) / 1e3,
          a = (e.x - r.x) / i,
          o = (e.y - r.y) / i,
          s = this.scale.width,
          c = this.scale.height;
        this.thrown = !0;
        let l =
          Math.hypot(a, o) > this.css(350)
            ? { x: e.x / s, y: e.y / c, vx: a / s, vy: o / c }
            : void 0;
        (this.startLead(l),
          this.handlers.onAction(l ? { type: `ROLL`, toss: l } : { type: `ROLL` }));
        return;
      }
      let r = this.pressed;
      if (((this.pressed = null), r)) {
        this.hitAt(e) === r && r.onTap?.();
        return;
      }
      let i = this.activeMode();
      if (i === `idle` || t !== i) return;
      if ((this.moveGhost(e), this.snapped < 0)) {
        this.handlers.onSound(`nope`);
        return;
      }
      let a = this.activeLegal()[this.snapped];
      if (this.view?.pickFirst && (this.held?.mode !== i || this.held.id !== a)) {
        this.held = { mode: i, id: a };
        return;
      }
      ((this.held = null), this.pick(a));
    }
    moveGhost(e, t = !1) {
      let n = this.activeMode(),
        r = this.fromScreen({ x: e.x, y: e.y }),
        i = Sn(this.legalPoints(), r, this.hv.size * (n === `robber` ? 0.95 : 0.75));
      (i !== this.snapped && i >= 0 && !t && this.handlers.onSound(`snap`, { pitchJitter: 0.08 }),
        this.showGhost(i));
    }
    showGhost(e) {
      let t = this.view,
        n = this.activeMode(),
        r = this.activeLegal(),
        i = this.legalPoints();
      if (((this.snapped = e), this.ghost?.destroy(), (this.ghost = null), e < 0)) return;
      let a = i[e],
        o = this.seatColor(t.me ?? `1`);
      if (n === `robber`) {
        let t = this.proj(this.robberSpot(r[e]), this.plate);
        ((this.ghost = this.add
          .image(t.x, t.y, this.robberKey)
          .setOrigin(0.5, 0.96)
          .setScale(this.artScale)
          .setAlpha(0.6)),
          this.markLayer.add(this.ghost));
      } else if (n === `road`) {
        let t = this.roadPiece(r[e], o, 1).setAlpha(0.7);
        (this.markLayer.add(t), (this.ghost = t));
      } else {
        let e = this.pieceKey(o, n === `city`);
        ((this.ghost = this.add
          .image(a.x, a.y, e)
          .setOrigin(this.pieceOrigin.x, this.pieceOrigin.y)
          .setScale(this.artScale)
          .setAlpha(0.7)),
          this.markLayer.add(this.ghost));
      }
    }
    drawControls() {
      this.controlsStale = !0;
    }
    settleControls() {
      if (!this.controlsStale) return;
      this.controlsStale = !1;
      let e = this.controlsLayer,
        t = this.view;
      if (!e || !t) return;
      for (let t of [...e.list]) this.tweens.killTweensOf(t);
      (e.removeAll(!0),
        (this.hits = []),
        (this.hovered = null),
        this.events.once(`postupdate`, () => this.hoverAt(this.input.activePointer)));
      let n = t.controls,
        r = this.player.busy,
        i = this.armed
          ? `Chạm chỗ sáng để đặt ${{ road: `đường`, settlement: `nhà`, city: `thành phố` }[this.armed]} (bấm Hủy để thôi)`
          : n.hint;
      if ((this.drawHint(e, r ? `` : i), r)) return;
      let a = this.scale.width,
        o = this.devSlot;
      (o &&
        (this.shown?.devCards ?? 0) > 0 &&
        this.hits.push({
          x: o.cx,
          y: o.cy,
          w: o.w,
          h: o.h,
          onTap: () => {
            (this.handlers.onSound(`cardPop`, { volume: 0.5 }), this.handlers.onDevCards());
          },
        }),
        this.buildOpen && this.drawBuildMenu(e, n, a));
    }
    press(e, t) {
      if (!this.pressing) {
        if (O()) {
          t();
          return;
        }
        ((this.pressing = !0),
          this.tweens.killTweensOf(e),
          this.tweens.add({
            targets: e,
            scale: 0.86,
            duration: 70,
            yoyo: !0,
            ease: `Quad.easeOut`,
          }),
          this.time.delayedCall(110, () => {
            ((this.pressing = !1), t());
          }));
      }
    }
    buildIcon(e, t, n) {
      if (e === `road`) {
        let e = this.add.graphics(),
          r = U[t],
          i = n * 0.8,
          a = n * 0.16;
        return (
          e.fillStyle(A.Display.Color.HexStringToColor(r.dark).color, 1),
          e.fillRoundedRect(-i / 2, -a / 2 + a * 0.6, i, a, a * 0.3),
          e.fillStyle(r.hex, 1),
          e.fillRoundedRect(-i / 2, -a / 2, i, a, a * 0.3),
          e.lineStyle(Math.max(1, a * 0.18), 1840914, 1),
          e.strokeRoundedRect(-i / 2, -a / 2, i, a, a * 0.3),
          e.setRotation(-0.35),
          e
        );
      }
      return e === `dev`
        ? this.add.image(0, 0, G(`back`)).setScale((n * 0.62) / 192)
        : this.add
            .image(0, n * 0.32, e === `city` ? bt(t) : rt(t))
            .setOrigin(0.45, 0.94)
            .setScale(n / (e === `city` ? 80 : 60));
    }
    drawBuildMenu(e, t, n) {
      let r = this.scale.height,
        i = this.add.rectangle(n / 2, r / 2, n, r, 330260, 0.5);
      e.add(i);
      let a = () => {
        (this.handlers.onSound(`close`), this.handlers.onBuildMenu(!1));
      };
      this.hits.push({ x: n / 2, y: r / 2, w: n, h: r, onTap: a });
      let o = this.view?.hand ?? { wood: 0, brick: 0, wool: 0, grain: 0, ore: 0 },
        s = this.seatColor(this.view?.me ?? `1`),
        c = [
          {
            piece: `road`,
            name: `Đường`,
            cost: [`wood`, `brick`],
            ok: t.build.road.ok,
            reason: t.build.road.reason,
          },
          {
            piece: `settlement`,
            name: `Nhà`,
            cost: [`wood`, `brick`, `wool`, `grain`],
            ok: t.build.settlement.ok,
            reason: t.build.settlement.reason,
          },
          {
            piece: `city`,
            name: `Thành phố`,
            cost: [`grain`, `grain`, `ore`, `ore`, `ore`],
            ok: t.build.city.ok,
            reason: t.build.city.reason,
          },
          {
            piece: `dev`,
            name: `Thẻ phát triển`,
            cost: [`wool`, `grain`, `ore`],
            ok: t.canBuyDev,
            reason: t.devReason,
          },
        ],
        l = Math.min(n - this.css(24), this.css(380)),
        u = this.css(62),
        d = this.css(46),
        f = d + c.length * (u + this.css(6)) + this.css(10),
        p = this.midX - l / 2,
        m = A.Math.Clamp(this.hv.originY - f / 2, this.topH, this.shelfTop - f - this.css(6));
      (this.panelFrame(e, `Xây dựng`, p, m, l, f, d, a),
        c.forEach((t, n) => {
          let r = m + d + this.css(4) + n * (u + this.css(6)) + u / 2,
            i = this.add.graphics();
          (i.fillStyle(t.ok ? 4993568 : 3022097, 1),
            i.fillRect(p + this.css(10), r - u / 2, l - this.css(20), u),
            e.add(i));
          let a = this.buildIcon(t.piece, s, this.css(40));
          (a.setPosition(
            p + this.css(40),
            r + (a instanceof A.GameObjects.Image && t.piece !== `dev` ? this.css(13) : 0),
          ),
            a.setAlpha(t.ok ? 1 : 0.8),
            e.add(a));
          let c = p + this.css(72);
          e.add(
            this.label(t.name, 15, t.ok ? `#fff7e0` : `#e6d4b4`, `900`)
              .setOrigin(0, 0.5)
              .setPosition(c, r - this.css(13)),
          );
          let f = this.css(62),
            h = p + l - this.css(20) - f / 2,
            g = this.pill(e, `Mua`, h, r, f, this.css(30), t.ok),
            _ = { ...o },
            v = this.css(22);
          (t.cost.forEach((t, n) => {
            let i = c + v / 2 + n * (v + this.css(3)),
              a = r + this.css(13),
              o = _[t] > 0;
            o && _[t]--;
            let s = this.add
              .image(i, a, W(t))
              .setScale(v / 64)
              .setAlpha(o ? 1 : 0.35);
            if ((e.add(s), !o)) {
              let t = this.add.graphics();
              (t.lineStyle(this.css(2.5), 16734798, 1),
                t.lineBetween(i - v * 0.4, a + v * 0.4, i + v * 0.4, a - v * 0.4),
                e.add(t));
            }
          }),
            this.hits.push({
              x: h,
              y: r,
              w: f,
              h: this.css(30),
              onTap: () => {
                if (!t.ok) {
                  (this.handlers.onSound(`nope`),
                    O() ||
                      (this.tweens.killTweensOf(g),
                      (g.x = h),
                      this.tweens.add({
                        targets: g,
                        x: h + this.css(4),
                        duration: 50,
                        yoyo: !0,
                        repeat: 2,
                        ease: `Sine.easeInOut`,
                      })),
                    this.say(
                      `quiet`,
                      { x: h - f, y: r - u * 0.6 },
                      t.reason ?? `Chưa mua được lúc này`,
                      { size: 14, tone: `warn` },
                    ));
                  return;
                }
                (this.handlers.onSound(`tap`),
                  this.press(g, () => {
                    (this.handlers.onBuildMenu(!1),
                      t.piece === `dev`
                        ? this.handlers.onAction({ type: `BUY_DEV` })
                        : this.handlers.onArm(t.piece));
                  }));
              },
              onHover: (e) => this.hoverKey(g, e),
            }));
        }));
    }
    drawHint(e, t) {
      if (((this.hintTop = this.shelfTop), !t)) return;
      let n = this.hand.left + this.hand.w + this.css(8),
        r = this.label(t, 13, `#ffe08a`)
          .setOrigin(0.5)
          .setAlign(`center`)
          .setWordWrapWidth(Math.max(this.css(120), this.scale.width - n * 2 - this.css(20))),
        i = r.width + this.css(20),
        a = r.height + this.css(8),
        o = this.midX,
        s = this.shelfTop - a / 2 - this.css(4),
        c = this.homeSpots()[0].x - this.diceSize() * 0.7;
      if (this.side) {
        r.setWordWrapWidth(null);
        let e = r.width + this.css(20);
        this.midX - e / 2 >= n && this.midX + e / 2 <= c - this.css(12)
          ? ((i = e), (a = r.height + this.css(8)), (s = this.shelfTop + this.shelfH / 2))
          : r.setWordWrapWidth(Math.max(this.css(120), this.scale.width - n * 2 - this.css(20)));
      }
      let l = this.add.graphics();
      (l.fillStyle(1840914, 0.78),
        l.fillRoundedRect(o - i / 2, s - a / 2, i, a, this.css(8)),
        r.setPosition(o, s),
        (this.hintTop = s - a / 2),
        e.add([l, r]));
    }
    panelFrame(e, t, n, r, i, a, o, s) {
      let c = this.add.graphics(),
        l = this.css(3),
        u = this.css(2);
      if (
        (c.fillStyle(0, 0.3),
        c.fillRect(n, r + this.css(9), i, a),
        c.fillStyle(1840914, 1),
        c.fillRect(n - l, r, i + l * 2, a),
        c.fillRect(n, r - l, i, a + l * 2),
        c.fillStyle(8016434, 1),
        c.fillRect(n, r, i, a),
        c.fillStyle(3810582, 1),
        c.fillRect(n + u, r + u, i - u * 2, a - u * 2),
        e.add(c),
        this.hits.push({ x: n + i / 2, y: r + a / 2, w: i, h: a }),
        e.add(
          this.label(t, 18, `#f2c23a`, `900`)
            .setShadow(this.css(2), this.css(2), `#1c1712`, 0, !0, !0)
            .setOrigin(0, 0.5)
            .setPosition(n + this.css(16), r + o / 2),
        ),
        !s)
      )
        return;
      let d = n + i - this.css(26),
        f = this.key(e, `✕`, d, r + o / 2, this.css(30), this.css(30), 4993568, 16, `#fff7e0`);
      this.hits.push({
        x: d,
        y: r + o / 2,
        w: this.css(36),
        h: this.css(36),
        onHover: (e) => this.hoverKey(f, e),
        onTap: () => this.press(f, s),
      });
    }
    pill(e, t, n, r, i, a, o, s = 14) {
      if (o) return this.key(e, t, n, r, i, a, 15909434, s, `#1c1712`);
      let c = this.add.container(n, r),
        l = this.add.graphics();
      return (
        l.fillStyle(1840914, 0.55),
        l.fillRect(-i / 2, -a / 2, i, a),
        c.add([l, this.label(t, s, `#8a6c4c`, `900`).setOrigin(0.5)]),
        e.add(c),
        c
      );
    }
    key(e, t, n, r, i, a, o, s, c) {
      let l = this.css(2),
        u = this.add.container(n, r),
        d = this.add.graphics(),
        f = (e) => {
          (d.clear(),
            d.fillStyle(1840914, 1),
            d.fillRect(-i / 2 - l, -a / 2, i + l * 2, a),
            d.fillRect(-i / 2, -a / 2 - l, i, a + l * 2),
            d.fillStyle(e ? A.Display.Color.ValueToColor(o).lighten(7).color : o, 1),
            d.fillRect(-i / 2, -a / 2, i, a),
            d.fillStyle(16777215, 0.16),
            d.fillRect(-i / 2, -a / 2, i, this.css(2)));
          let t = this.css(3);
          (d.fillStyle(0, 0.28), d.fillRect(-i / 2, a / 2 - t, i, t));
        };
      f(!1);
      let p = this.label(t, s, c, `900`).setOrigin(0.5).setY(-this.css(1));
      return (
        c === `#1c1712` && p.setStroke(`#1c1712`, 0),
        u.add([d, p]),
        e.add(u),
        u.setData(`hover`, (e) => f(e)),
        u
      );
    }
    hoverKey(e, t) {
      e.getData(`hover`)?.(t);
    }
    async playStep(e, t) {
      ((this.playLive = t),
        (this.pinch = null),
        (this.pan = null),
        (this.drift = null),
        (this.placing = null),
        this.dropDice(),
        e.events.some((e) => qn.has(e.kind)) && this.resetZoom());
      for (let n of e.events) {
        if (!t()) break;
        await this.playEvent(n, t);
      }
      (this.dimRolled(),
        t() && !e.events.some((e) => e.kind === `end`) && (await this.restCamera()));
    }
    async lightRolled(e) {
      let t = this.view?.board;
      if (!t || e === 7) return;
      let n = l.tiles.filter((n) => t.numbers[n.id] === e).map((e) => e.id);
      await this.lightTiles(n);
    }
    async lightTiles(e) {
      if (!e.length) return;
      ((this.rolledLit = e),
        this.handlers.onSound(`tokenPulse`, { rate: 1.1 }),
        this.shadeMissed(!0));
      let t = Z.tileFlashMs * 2,
        n = t + 380 + Z.flashToJumpMs;
      if (O()) return;
      let r = this.shown?.robber;
      (e.forEach((e, n) => {
        let i = this.tileGlow[e],
          a = this.tokens.get(e),
          o = e === r;
        if (i) {
          (this.tweens.killTweensOf(i), i.setAlpha(0));
          let e = o ? 0.25 : 0.6,
            t = Z.tileFlashMs;
          this.tweens.chain({
            targets: i,
            tweens: [
              { alpha: e, duration: t, ease: `Quad.easeOut` },
              { alpha: 0, duration: t, ease: `Quad.easeIn` },
              { alpha: o ? 0.12 : 0.2, duration: 220, ease: `Quad.easeOut` },
            ],
          });
        }
        a &&
          (this.tweens.killTweensOf(a),
          a.setScale(1),
          this.tweens.add({
            targets: a,
            scale: o ? 1.12 : 1.3,
            duration: 160,
            delay: t + n * 60,
            yoyo: !0,
            ease: `Back.easeOut`,
          }));
      }),
        await V(this, n));
    }
    async jumpEarners(e) {
      let t = this.lightEarners(0);
      t && !O() && (await V(this, (Math.min(t, e) - 1) * Z.jumpStaggerMs + Z.jumpLandMs));
    }
    dimRolled() {
      for (let e of this.rolledLit) {
        let t = this.tileGlow[e];
        t &&
          t.alpha !== 0 &&
          (this.tweens.killTweensOf(t),
          this.tweens.add({ targets: t, alpha: 0, duration: 320, ease: `Quad.easeIn` }));
      }
      (this.rolledLit.length && this.shadeMissed(!1),
        this.earners.length && this.glowEarners(!1),
        (this.rolledLit = []),
        (this.payFrom = null));
    }
    openingHouse(e) {
      let t = e[0].seat,
        n = e.map((e) => e.tile),
        r = (this.shown?.pieces ?? []).filter((e) => e.seat === t);
      return (
        (r.filter((e) => n.every((t) => l.tiles[t].corners.includes(e.vertex))).at(-1) ?? r.at(-1))
          ?.vertex ?? null
      );
    }
    earningVertices() {
      if (this.payFrom !== null) return new Set([this.payFrom]);
      let e = this.shown?.robber ?? -1,
        t = new Set();
      for (let n of this.rolledLit) if (n !== e) for (let e of l.tiles[n].corners) t.add(e);
      return t;
    }
    lightEarners(e) {
      let t = this.earningVertices(),
        n = this.hv.size,
        r = this.artScale;
      this.earners = [];
      for (let i of this.shown?.pieces ?? []) {
        if (!t.has(i.vertex)) continue;
        let a = this.pieceImages.get(i.vertex);
        if (!a) continue;
        this.earners.push(a);
        let o = this.proj(l.vertices[i.vertex], this.plate);
        O() ||
          (this.tweens.killTweensOf(a),
          a.setPosition(o.x, o.y).setScale(r),
          this.tweens.chain({
            targets: a,
            delay: e + (this.earners.length - 1) * Z.jumpStaggerMs,
            tweens: [
              {
                y: o.y - n * 0.32,
                scaleX: r * 0.92,
                scaleY: r * 1.1,
                duration: 190,
                ease: `Quad.easeOut`,
              },
              {
                y: o.y,
                scaleX: r,
                scaleY: r,
                duration: 150,
                ease: `Quad.easeIn`,
                onComplete: () => this.puff(o, 14271642, 6, n * 0.3),
              },
              { scaleX: r * 1.22, scaleY: r * 0.76, duration: 70, ease: `Quad.easeOut` },
              { scaleX: r, scaleY: r, duration: 240, ease: `Back.easeOut` },
            ],
          }));
      }
      return (this.time.delayedCall(e, () => this.glowEarners(!0)), this.earners.length);
    }
    glowEarners(e) {
      let t = this.earners,
        n = (e) => {
          let n = Math.round(Xn * e);
          for (let e of t)
            e.active &&
              (n === 0
                ? e.setTintMode(A.TintModes.MULTIPLY).clearTint()
                : e.setTintMode(A.TintModes.ADD).setTint((n << 16) | (n << 8) | n));
        },
        r = this.earnerGlow;
      (this.tweens.killTweensOf(r),
        this.tweens.add({
          targets: r,
          k: +!!e,
          duration: e ? 240 : 360,
          ease: `Quad.easeOut`,
          onUpdate: () => n(r.k),
          onComplete: () => n(+!!e),
        }),
        e || (this.earners = []));
    }
    shadeMissed(e, t) {
      let n = new Set(t ? [] : this.rolledLit),
        r = this.shown?.robber ?? -1,
        i = [];
      this.tileImages.forEach((e, t) => {
        n.has(t) || i.push({ image: e, base: t === r ? Zn : 16777215 });
      });
      for (let e of this.decor) n.has(e.tile) || i.push({ image: e.image, base: 16777215 });
      let a = t?.pieces ?? this.earningVertices();
      for (let [e, t] of this.pieceImages) a.has(e) || i.push({ image: t, base: 16777215 });
      for (let e of this.roadsG?.list ?? [])
        e instanceof A.GameObjects.Image &&
          !t?.roads.has(e) &&
          i.push({ image: e, base: 16777215 });
      let o = (e) => {
          for (let { image: t, base: n } of i) {
            if (!t.active) continue;
            let r = er(n, $n(n, Qn), e);
            r === 16777215 ? t.clearTint() : t.setTint(r);
          }
        },
        s = { k: +!e };
      (this.tweens.killTweensOf(this.missedShade),
        (this.missedShade = s),
        this.tweens.add({
          targets: s,
          k: +!!e,
          duration: e ? 260 : 360,
          ease: `Quad.easeOut`,
          onUpdate: () => o(s.k),
          onComplete: () => o(+!!e),
        }));
    }
    async playEvent(e, t) {
      switch ((this.sayAction(e), e.kind)) {
        case `turn`:
          return this.turn(e.seat, e.setup);
        case `roll`:
          return (
            await this.rollDice(e.dice, e.seat === this.view?.me ? e.toss : void 0),
            t() ? (this.returnDice(), this.lightRolled(e.dice[0] + e.dice[1])) : void 0
          );
        case `produce`:
          (await this.produce(e.gains, e.blocked, t),
            e.short.length &&
              (this.say(`quiet`, { x: this.midX, y: this.hv.originY }, `Ngân hàng hết hàng`, {
                size: 18,
                tone: `warn`,
              }),
              await V(this, 600)));
          return;
        case `discardWait`: {
          let t = e.owed
            .map((e) => (e.seat === this.view?.me ? `Bạn` : this.seatName(e.seat)))
            .join(`, `);
          return (
            this.say(`quiet`, { x: this.midX, y: this.hv.originY }, `${t} phải bỏ bài`, {
              size: 18,
              tone: `warn`,
            }),
            V(this, 500)
          );
        }
        case `discard`:
          return this.toBank(e.seat, e.cards);
        case `robber`:
          return this.moveRobber(e.from, e.to);
        case `steal`:
          return this.steal(e.thief, e.victim, e.resource);
        case `build`:
          return this.build(e);
        case `buyDev`:
          return this.buyDev(e.seat, e.paid, e.card);
        case `playDev`:
          return this.showDev(e.seat, e.card);
        case `plenty`:
          return this.fromBank(e.seat, e.take);
        case `monopoly`:
          return this.monopoly(e.seat, e.resource, e.taken, t);
        case `bankTrade`:
          return (await this.toBank(e.seat, e.give), this.fromBank(e.seat, e.take));
        case `trade`:
          return this.trade(e.seat, e.with, e.give, e.take);
        case `award`:
          return this.award(e.award, e.seat, e.size);
        case `end`:
          return this.end(e, t);
      }
    }
    sayAction(e) {
      switch (e.kind) {
        case `roll`:
          return this.seatSay(e.seat, `Đổ xúc xắc`);
        case `build`:
          return this.seatSay(
            e.seat,
            e.piece === `road`
              ? `Xây đường`
              : e.piece === `settlement`
                ? `Xây nhà`
                : `Lên thành phố`,
          );
        case `buyDev`:
          return this.seatSay(e.seat, `Mua thẻ phát triển`);
        case `playDev`:
          return this.seatSay(e.seat, `Dùng thẻ ${i[e.card]}`, `dev`);
        case `discard`:
          return this.seatSay(e.seat, `Bỏ ${e.cards.length} thẻ`, `warn`);
        case `robber`:
          return this.seatSay(e.seat, `Dời tên cướp`, `warn`);
        case `steal`:
          return (
            this.seatSay(e.thief, `Cướp của ${this.seatName(e.victim)}`, `warn`),
            this.seatSay(e.victim, `Bị cướp 1 thẻ`, `warn`)
          );
        case `bankTrade`:
          return this.seatSay(e.seat, `Đổi với ngân hàng`);
        case `trade`:
          return (
            this.seatSay(e.seat, `Đổi với ${this.seatName(e.with)}`),
            this.seatSay(e.with, `Đổi với ${this.seatName(e.seat)}`)
          );
        default:
          return;
      }
    }
    seatName(e) {
      return this.view?.seats.find((t) => t.seat === e)?.name ?? `Ghế ${e}`;
    }
    seatPoint(e) {
      let t = this.view?.seatAnchors[e];
      if (!t) return { x: this.midX, y: this.topH };
      let n = (this.slots.get(v[0])?.land ?? this.hv.size * 0.5) / 2 + this.css(3);
      return this.side
        ? { x: this.css(t.x + t.w / 2) + n, y: this.css(t.y) }
        : { x: this.css(t.x), y: this.css(t.y + t.h / 2) + n };
    }
    seatColumnRight() {
      if (!this.side) return null;
      let e = Object.values(this.view?.seatAnchors ?? {});
      return e.length ? Math.max(...e.map((e) => this.css(e.x + e.w / 2))) : null;
    }
    bankPoint() {
      return { x: this.midX, y: this.topH + this.css(18) };
    }
    async turn(e, t) {
      let n = e === this.view?.me;
      (n && this.handlers.onSound(`turn`),
        n ? this.turnSign(t ? `Bạn đặt nhà` : `Lượt của bạn`, e) : this.glowPieces(e),
        await V(this, 600));
    }
    turnSign(e, t) {
      (this.handlers.onSound(`open`),
        this.handlers.onTurnSign?.({
          id: ++this.turnSigns,
          text: e,
          color: U[this.seatColor(t)].body,
          x: this.midX / this.dpr,
        }));
    }
    async toBank(e, t) {
      if (!t.length) return;
      let n = this.bankPoint(),
        r = await this.payCards(e, t, { x: n.x, y: n.y + this.css(80) });
      r.length && (await V(this, Z.payHoldMs), await this.spendCards(r, n));
    }
    async fromBank(e, t) {
      let n = this.bankPoint();
      await Promise.all(
        t.map((t, r) =>
          this.flyCard(W(t), n, this.cardTarget(e), r * Z.cardStaggerMs, {
            onLift: () => this.handlers.onSound(`cardPop`, { volume: 0.5 }),
            onLand: () => this.landCard(e, t, r),
          }),
        ),
      );
    }
    landCard(e, t, n) {
      if (!this.shown || !this.playLive()) return;
      (t && this.handlers.onSound(t, { rate: Math.min(1.5, 1 + n * 0.05), pitchJitter: 0.04 }),
        this.handlers.onSound(`cardLand`, { volume: 0.5 }),
        e === this.view?.me && t && (this.shown.hand[t]++, this.refreshSlot(t, !0)));
      let r = this.shown.seats.find((t) => t.seat === e);
      (r && r.cards++, this.refreshSeats());
    }
    takeCard(e, t) {
      if (!this.shown || !this.playLive()) return;
      e === this.view?.me &&
        t &&
        ((this.shown.hand[t] = Math.max(0, this.shown.hand[t] - 1)), this.refreshSlot(t, !1));
      let n = this.shown.seats.find((t) => t.seat === e);
      (n && (n.cards = Math.max(0, n.cards - 1)), this.refreshSeats());
    }
    async trade(e, t, n, r) {
      let i = { x: this.midX, y: this.hv.originY },
        a = Math.max(this.hv.size * 0.5, this.css(30)),
        [o, s] = await Promise.all([
          this.payCards(e, n, { x: i.x, y: i.y }),
          this.payCards(t, r, { x: i.x, y: i.y + a * 2.1 }),
        ]);
      if (O() || (!o.length && !s.length)) {
        (n.forEach((e, n) => this.landCard(t, e, n)),
          r.forEach((t, n) => this.landCard(e, t, n)),
          this.handlers.onSound(`deal`));
        return;
      }
      (await V(this, cr),
        this.handlers.onSound(`deal`),
        this.sparkle({ x: i.x, y: i.y + a * 0.55 }));
      let c = (e, t, n, r) =>
        e.map((e, i) => {
          let a = [...t].sort((e, t) => v.indexOf(e) - v.indexOf(t))[i],
            o = { x: e.x, y: e.y },
            s = this.cardTarget(n),
            c = {
              x: (o.x + s.x) / 2 + r * this.hv.size,
              y: Math.min(o.y, s.y) - this.hv.size * 0.8,
            },
            l = e.scale,
            u = n === this.view?.me ? (this.slots.get(a)?.land ?? e.displayWidth) / 64 : l * 0.4,
            d = { t: 0 };
          return B(this, {
            targets: d,
            t: 1,
            delay: i * dr,
            duration: ur,
            ease: `Cubic.easeInOut`,
            onUpdate: () => {
              let t = d.t,
                n = 1 - t;
              (e.setPosition(
                n * n * o.x + 2 * n * t * c.x + t * t * s.x,
                n * n * o.y + 2 * n * t * c.y + t * t * s.y,
              ),
                e.setScale(l + (u - l) * t).setRotation(Math.sin(t * Math.PI) * 0.4 * r));
            },
          }).then(() => {
            (e.destroy(), this.sparkle(s), this.landCard(n, a, i));
          });
        });
      await Promise.all([...c(o, n, t, 1), ...c(s, r, e, -1)]);
    }
    async steal(e, t, n) {
      let r = t === this.view?.me && n ? this.pilePoint(n) : this.seatPoint(t);
      (this.takeCard(t, n),
        this.handlers.onSound(`cardPop`, { rate: 0.8 }),
        await this.flyCard(n ? W(n) : yt, r, this.cardTarget(e), 0, {
          onLand: () => this.landCard(e, n ?? null, 0),
        }),
        await V(this, 100));
    }
    async buyDev(e, t, n) {
      await this.toBank(e, t);
      let r = e === this.view?.me,
        i = r && this.devSlot ? { x: this.devSlot.x, y: this.devSlot.y } : this.seatPoint(e);
      await this.flyCard(G(r && n ? n : `back`), this.bankPoint(), i, 0, {
        onLift: () => this.handlers.onSound(`cardPop`),
        onLand: () => {
          if (!this.shown || !this.playLive()) return;
          (this.handlers.onSound(`cardLand`),
            r && (this.shown.devCards++, this.refreshDevSlot(!0)));
          let t = this.shown.seats.find((t) => t.seat === e);
          (t && t.devCards++, this.refreshSeats());
        },
      });
    }
    async showDev(e, t) {
      if (this.shown && this.playLive()) {
        let t = this.shown.seats.find((t) => t.seat === e);
        (t && (t.devCards = Math.max(0, t.devCards - 1)),
          e === this.view?.me &&
            ((this.shown.devCards = Math.max(0, this.shown.devCards - 1)), this.refreshDevSlot(!1)),
          this.refreshSeats());
      }
      let n = { x: this.midX, y: this.hv.originY },
        r =
          e === this.view?.me && this.devSlot
            ? { x: this.devSlot.x, y: this.devSlot.y }
            : this.seatPoint(e),
        a = Math.min(this.css(170), Math.max(this.hv.size * 1.9, this.css(130))) / 192,
        o = this.add.image(r.x, r.y, G(`back`)).setScale(a * 0.3);
      (this.flights.add(o),
        this.handlers.onSound(`cardPop`),
        O() ||
          (await B(this, {
            targets: o,
            x: n.x,
            y: n.y,
            scale: a,
            angle: 360,
            duration: 650,
            ease: `Cubic.easeOut`,
          }),
          this.handlers.onSound(`flip`),
          await B(this, { targets: o, scaleX: 0, duration: 200, ease: `Quad.easeIn` })),
        o
          .setTexture(G(t))
          .setAngle(0)
          .setScale(O() ? a : 0, a),
        this.handlers.onSound(t === `roads` ? `roads` : t),
        O() || (await B(this, { targets: o, scaleX: a, duration: 260, ease: `Back.easeOut` })),
        this.rays({ x: n.x, y: n.y }, 11832575, !0),
        this.devFlourish(t, n, 192 * a, 264 * a),
        await this.say(`card`, { x: n.x, y: n.y + 264 * a * 0.65 }, i[t], {
          size: 26,
          color: `#e6d6ff`,
          holdMs: 900,
          onImpact: () => this.shake.add(0.2),
        }),
        await V(this, 1100),
        await B(this, {
          targets: o,
          alpha: 0,
          scale: a * 0.85,
          duration: 600,
          ease: `Quad.easeIn`,
        }),
        o.destroy());
    }
    devFlourish(e, t, n, r) {
      if (!O())
        switch (e) {
          case `knight`: {
            let e = this.add.graphics().setBlendMode(A.BlendModes.ADD);
            this.flights.add(e);
            let i = { x: t.x - n * 0.95, y: t.y - r * 0.55 },
              a = { x: t.x + n * 0.95, y: t.y + r * 0.55 },
              o = { t: 0 };
            this.tweens.add({
              targets: o,
              t: 1,
              duration: 170,
              delay: 120,
              ease: `Cubic.easeIn`,
              onUpdate: () => {
                let t = { x: i.x + (a.x - i.x) * o.t, y: i.y + (a.y - i.y) * o.t };
                (e.clear(),
                  e.lineStyle(this.css(18), 16765802, 0.35),
                  e.lineBetween(i.x, i.y, t.x, t.y),
                  e.lineStyle(this.css(5), 16776170, 1),
                  e.lineBetween(i.x, i.y, t.x, t.y));
              },
              onComplete: () => {
                (this.shake.add(0.4),
                  ye(this, this.flash, 50, 0.22, 16774344),
                  this.tweens.add({
                    targets: e,
                    alpha: 0,
                    duration: 380,
                    ease: `Quad.easeOut`,
                    onComplete: () => e.destroy(),
                  }));
              },
            });
            return;
          }
          case `plenty`:
            for (let e = 0; e < 18; e++) {
              let i = this.add
                .image(t.x, t.y, `kh-glow`)
                .setTint(e % 3 ? 16765802 : 10477690)
                .setBlendMode(A.BlendModes.ADD);
              (i.setScale(this.css(A.Math.Between(10, 18)) / 128), this.flights.add(i));
              let a = -Math.PI / 2 + A.Math.FloatBetween(-1.2, 1.2),
                o = n * A.Math.FloatBetween(0.6, 1.3),
                s = { x: t.x + Math.cos(a) * o, y: t.y + Math.sin(a) * o };
              this.tweens.add({
                targets: i,
                x: s.x,
                y: s.y,
                duration: 380,
                ease: `Quad.easeOut`,
                onComplete: () =>
                  this.tweens.add({
                    targets: i,
                    y: s.y + r * 0.6,
                    alpha: 0,
                    duration: 520,
                    ease: `Quad.easeIn`,
                    onComplete: () => i.destroy(),
                  }),
              });
            }
            return;
          case `monopoly`: {
            let e = this.add.graphics().setPosition(t.x, t.y);
            this.flights.add(e);
            let r = n * 1.4;
            for (let t = 0; t < 4; t++) {
              let n = [];
              for (let e = 0; e <= 16; e++) {
                let i = e / 16,
                  a = (t * Math.PI) / 2 + i * Math.PI * 1.4;
                n.push({
                  x: Math.cos(a) * r * (1 - i * 0.85),
                  y: Math.sin(a) * r * (1 - i * 0.85) * 0.8,
                });
              }
              (e.lineStyle(this.css(6), 7028664, 0.55), e.strokePoints(n));
            }
            (e.setScale(1.3).setAlpha(0),
              this.tweens.add({ targets: e, alpha: 1, duration: 200 }),
              this.tweens.add({
                targets: e,
                angle: 300,
                scale: 0.15,
                duration: 900,
                ease: `Cubic.easeIn`,
                onComplete: () => e.destroy(),
              }));
            return;
          }
          case `roads`:
            this.rays(t, 14262374, !0);
            return;
        }
    }
    async monopoly(e, t, n, r) {
      let i = this.hv.size,
        a = n.reduce((e, t) => e + t.count, 0),
        o = { x: this.midX, y: this.hv.originY - i * 0.55 },
        s = this.add.container(o.x, o.y).setScale(0);
      this.flights.add(s);
      let c = this.add.image(0, -this.css(14), W(t));
      c.setScale(this.css(52) / c.width);
      let l = this.label(`Độc quyền: ${K[t]}`, 18, tr[t], `900`).setOrigin(0.5, 0.5);
      l.setPosition(0, this.css(30));
      let u = Math.max(l.width, c.displayWidth) + this.css(32),
        d = this.css(104),
        f = this.add.graphics();
      (f
        .fillStyle(1840914, 1)
        .fillRect(-u / 2 - this.css(3), -d / 2 - this.css(3), u + this.css(6), d + this.css(6)),
        f.fillStyle(3811868, 0.94).fillRect(-u / 2, -d / 2, u, d),
        f
          .lineStyle(this.css(2), 14263361, 1)
          .strokeRect(-u / 2 + this.css(3), -d / 2 + this.css(3), u - this.css(6), d - this.css(6)),
        s.add([f, c, l]),
        this.handlers.onSound(t, { rate: 0.9 }),
        O()
          ? s.setScale(1)
          : B(this, { targets: s, scale: 1, duration: 260, ease: `Back.easeOut` }),
        await V(this, Z.monopolyNameMs));
      let p = o.y + d / 2 + Math.max(this.css(30), i * 0.4),
        m = Math.min(i * 0.3, (i * 5) / Math.max(1, a)),
        h = (e) => ({ x: this.midX + (e - (a - 1) / 2) * m, y: p }),
        g = [],
        _ = [],
        y = 0,
        b = (this.view?.seats ?? []).map((e) => e.seat).filter((t) => t !== e);
      for (let e of b) {
        if (!r()) break;
        let a = n.find((t) => t.seat === e)?.count ?? 0;
        if (!a) {
          (this.handlers.onSeatNote?.(e, { kind: `say`, text: `Không có` }),
            await V(this, Z.monopolySeatMs));
          continue;
        }
        this.handlers.onSeatNote?.(e, {
          kind: `take`,
          take: [{ resource: t, count: a }],
          lose: !0,
        });
        for (let n = 0; n < a; n++) {
          let r = h(y++);
          (this.takeCard(e, t),
            _.push(
              this.flyCard(W(t), this.seatPoint(e), r, n * Z.monopolyCardMs, {
                rise: 0.2,
                onLand: () => {
                  this.handlers.onSound(`cardLand`, { volume: 0.4, rate: 1.2 });
                  let e = this.add.image(r.x, r.y, W(t));
                  (e.setScale((this.slots.get(v[0])?.land ?? i * 0.5) / e.width),
                    g.push(e),
                    this.flights.add(e));
                },
              }),
            ));
        }
        await V(this, Z.monopolySeatMs + (a - 1) * Z.monopolyCardMs);
      }
      (await Promise.all(_), await V(this, Z.monopolyPileMs));
      let x = g.map((n, r) => {
        let i = { x: n.x, y: n.y };
        return (
          n.destroy(),
          this.flyCard(W(t), i, this.cardTarget(e), r * Z.monopolyHomeMs, {
            rise: 0.15,
            onLand: () => this.landCard(e, t, r),
          })
        );
      });
      (O()
        ? s.destroy()
        : B(this, { targets: s, alpha: 0, scale: 0.7, duration: 300, ease: `Quad.easeIn` }).then(
            () => s.destroy(),
          ),
        await Promise.all(x),
        a &&
          r() &&
          this.handlers.onSeatNote?.(e, { kind: `take`, take: [{ resource: t, count: a }] }),
        await V(this, Z.monopolyEndMs));
    }
    async award(e, t, n) {
      let r = e === `longestRoad` ? `Đường dài nhất` : `Đạo quân mạnh nhất`;
      if (!t) {
        (this.say(`quiet`, { x: this.midX, y: this.hv.originY }, `${r}: chưa ai giữ`, { size: 18 }),
          await V(this, 900));
        return;
      }
      (e === `longestRoad` && (await this.lightRoad(t)),
        this.handlers.onSound(`award`),
        await Promise.all([
          this.say(
            `award`,
            { x: this.midX, y: this.hv.originY + this.hv.size * 0.9 },
            `${this.seatName(t)}: ${r} (${n})`,
            { size: 24, color: `#ffe08a`, holdMs: 500 },
          ),
          this.awardBadge(e, t),
        ]));
    }
    async awardBadge(e, t) {
      let n = this.seatPoint(t);
      if (O()) return;
      let r = Math.max(this.css(26), this.hv.size * 0.42),
        i = Math.max(2, Math.round((r * 2.6) / 28)),
        a = this.add.image(this.midX, this.hv.originY - this.hv.size * 0.2, nt(e)).setOrigin(0.5);
      (this.flights.add(a), a.setScale(0));
      let o = this.add
        .image(a.x, a.y, `kh-glow`)
        .setTint(16765802)
        .setBlendMode(A.BlendModes.ADD)
        .setScale(0)
        .setAlpha(0.8);
      (this.flights.addAt(o, 0),
        this.tweens.add({
          targets: o,
          scale: (r * 5) / 128,
          alpha: 0,
          duration: 900,
          ease: `Quad.easeOut`,
          onComplete: () => o.destroy(),
        }),
        await B(this, { targets: a, scale: i, duration: 320, ease: `Back.easeOut` }),
        this.shake.add(0.2),
        await B(this, {
          targets: a,
          y: a.y - this.css(8),
          duration: 520,
          ease: `Sine.easeInOut`,
          yoyo: !0,
        }),
        await B(this, {
          targets: a,
          x: n.x,
          y: n.y,
          scale: Math.max(1, Math.round(i * 0.35)),
          duration: 560,
          ease: `Cubic.easeIn`,
        }),
        this.sparkle(n),
        this.handlers.onSound(`point`),
        a.destroy());
    }
    async lightRoad(e) {
      if (O() || !this.shown) return;
      let t = this.shown.roads.filter((t) => t.seat === e);
      for (let [e, n] of t.entries()) {
        let t = l.edges[n.edge],
          r = l.vertices[t.a],
          i = l.vertices[t.b],
          a = this.proj({ x: (r.x + i.x) / 2, y: (r.y + i.y) / 2 }, this.plate + 0.1),
          o = this.add
            .image(a.x, a.y, `kh-glow`)
            .setTint(16769162)
            .setBlendMode(A.BlendModes.ADD)
            .setScale(0)
            .setAlpha(0.9);
        (this.fxLayer.add(o),
          this.handlers.onSound(`snap`, { rate: 1 + e * 0.08 }),
          this.tweens.add({
            targets: o,
            scale: (this.hv.size * 1.2) / 128,
            alpha: 0,
            duration: 600,
            ease: `Quad.easeOut`,
            onComplete: () => o.destroy(),
          }),
          await V(this, 80));
      }
    }
    async end(e, t) {
      let { winner: n } = e,
        r = n === this.view?.me,
        i = r || !this.view?.me,
        a = this.view?.seats.find((e) => e.seat === n),
        o = this.add
          .rectangle(
            this.scale.width / 2,
            this.scale.height / 2,
            this.scale.width * 1.6,
            this.scale.height * 1.6,
            266780,
          )
          .setAlpha(0);
      (this.seaLayer.add(o), this.tweens.add({ targets: o, alpha: 0.55, duration: 420 }));
      let s = {
          id: ++this.turnSigns,
          title: r ? `Bạn thắng` : `${this.seatName(n)} thắng`,
          color: U[this.seatColor(n)].body,
          points: 0,
          won: !1,
          ...this.makeRoomForSign(),
        },
        c = (e) => {
          (Object.assign(s, e), this.handlers.onWinSign?.({ ...s }));
        },
        u = 0,
        d = (e) => {
          (c({ points: s.points + e }),
            this.handlers.onSound(`tick`, {
              rate: 0.75 * 2 ** ((Yn[u % 5] + 12 * Math.floor(u / 5)) / 12),
            }),
            u++);
        },
        f = (e) => {
          let t = this.shown?.seats.find((e) => e.seat === n);
          t && ((t.points = e(t.points)), this.refreshSeats());
        };
      if ((await V(this, 380), !t() || (c({}), await V(this, 260), !t()))) return;
      let p = (this.shown?.roads ?? []).flatMap((e, t) => {
          let r = e.seat === n ? this.roadsG?.list[t] : void 0;
          return r instanceof A.GameObjects.Image ? [r] : [];
        }),
        m = (this.shown?.pieces ?? [])
          .filter((e) => e.seat === n)
          .sort((e, t) => l.vertices[e.vertex].x - l.vertices[t.vertex].x),
        h = { pieces: new Set(m.map((e) => e.vertex)), roads: new Set(p) };
      (this.shadeMissed(!0, h),
        p.sort((e, t) => e.x - t.x).forEach((e, t) => this.hopPiece(e, 3, t * 40)),
        p.length && this.handlers.onSound(`roads`, { volume: 0.5 }),
        await V(this, 260 + p.length * 25));
      let g = m.flatMap((e) => this.pieceImages.get(e.vertex) ?? []);
      for (let e of m) {
        if (!t()) return;
        let n = this.pieceImages.get(e.vertex);
        (n && this.hopPiece(n, 8), d(e.city ? 2 : 1), await V(this, Z.winPieceMs));
      }
      let _ = { x: this.midX, y: this.css(s.y + Jn * 0.8) };
      for (let e of [`longestRoad`, `largestArmy`]) {
        if (!t()) return;
        if (!a?.[e]) continue;
        let n = this.add.image(this.midX, this.hv.originY, nt(e)).setScale(0);
        (this.flights.add(n),
          await this.bringToCount([n], Math.max(2, Math.round(this.css(64) / 28)), _, 260, () =>
            d(2),
          ));
      }
      let v = e.pointCards[n] ?? 0;
      if (
        (v &&
          t() &&
          (await this.revealPointCards(
            n,
            v,
            _,
            () => {
              (d(1), t() && f((e) => e + 1));
            },
            t,
          )),
        !t() || (await V(this, 240), !t()))
      )
        return;
      let y = e.points[n] ?? s.points;
      if (
        (c({ points: y, won: !0 }),
        f(() => y),
        this.handlers.onSound(`win`, i ? void 0 : { volume: 0.55 }),
        await V(this, 200),
        t())
      ) {
        (this.shadeMissed(!1, h),
          this.shake.add(0.4),
          this.handlers.onSound(`build`, { volume: 0.7 }));
        for (let e of g) this.hopPiece(e, 10);
        if (i) {
          (_e(this, this.stage), this.fireworks(n, 9, s.y));
          for (let e of [620, 1240])
            this.time.delayedCall(e, () => g.forEach((e, t) => this.hopPiece(e, 6, t * 30)));
        }
        (await V(this, Z.winHoldMs),
          t() &&
            ((this.layoutHeld = !0),
            this.time.delayedCall(1400, () => {
              (this.tweens.add({
                targets: o,
                alpha: 0,
                duration: 400,
                onComplete: () => o.destroy(),
              }),
                this.restCamera().then(() => {
                  ((this.layoutHeld = !1), this.relayoutIfMoved());
                }));
            })));
      }
    }
    makeRoomForSign() {
      let { size: e, originX: t, originY: n } = this.hv,
        r = sr(ar, this.hv.tilt, this.thick),
        i = n + r.top * e,
        a = this.css(126),
        o = this.midX / this.dpr,
        s = i - this.topH;
      if (s >= a) return (this.restCamera(), { x: o, y: (this.topH + (s - a) / 2) / this.dpr + 4 });
      let c = this.scale.width,
        l = this.scale.height,
        u = l - this.css((this.view?.insets.bottom ?? 0) + 6),
        d = (u - this.topH - a) / ((r.bottom - r.top) * e),
        f = this.classic ? Math.min(1, d) : Je(e * Math.min(1, d)) / this.px,
        p = Math.max(this.topH + a, u - (r.bottom - r.top) * e * f);
      return (
        this.tweens.killTweensOf(this.cam),
        this.tweens.add({
          targets: this.cam,
          x: t - (t - c / 2) / f,
          y: i - (p - l / 2) / f,
          z: f,
          duration: 620,
          ease: `Cubic.easeInOut`,
        }),
        { x: o, y: this.topH / this.dpr }
      );
    }
    hopPiece(e, t, n = 0) {
      let r = this.artScale,
        i = e.getData(`rest`) ?? e.y;
      (e.setData(`rest`, i),
        this.tweens.killTweensOf(e),
        e.setPosition(e.x, i).setScale(r).setTintMode(A.TintModes.MULTIPLY).clearTint(),
        this.tweens.chain({
          targets: e,
          tweens: [
            {
              y: i - t * this.px,
              scaleY: r * 1.12,
              duration: 120,
              delay: n,
              ease: `Quad.easeOut`,
              onStart: () => e.setTintMode(A.TintModes.ADD).setTint(6316128),
            },
            {
              y: i,
              scaleY: r,
              duration: 120,
              ease: `Quad.easeIn`,
              onComplete: () => e.setTintMode(A.TintModes.MULTIPLY).clearTint(),
            },
            { scaleY: r * 0.82, scaleX: r * 1.12, duration: 50 },
            { scaleY: r, scaleX: r, duration: 130, ease: `Back.easeOut` },
          ],
        }));
    }
    async bringToCount(e, t, n, r, i) {
      (this.handlers.onSound(`cardPop`),
        await B(this, { targets: e, scale: t, duration: 240, ease: `Back.easeOut` }),
        await V(this, r),
        await Promise.all(
          e.map((e, r) =>
            B(this, {
              targets: e,
              x: n.x,
              y: n.y,
              scale: t * 0.3,
              delay: r * 120,
              duration: 300,
              ease: `Cubic.easeIn`,
            }).then(() => {
              e.active && (e.destroy(), i());
            }),
          ),
        ));
    }
    async revealPointCards(e, t, n, r, i) {
      let a =
          e === this.view?.me && this.devSlot
            ? { x: this.devSlot.x, y: this.devSlot.y }
            : this.seatPoint(e),
        o = (this.scale.width - this.areaLeft - this.css(24)) / t - this.css(8),
        s = Math.min(this.css(104), o) / 192,
        c = 192 * s + this.css(8),
        l = Array.from({ length: t }, () => this.add.image(a.x, a.y, G(`back`)).setScale(s * 0.3));
      if (
        (this.flights.add([...l]),
        this.handlers.onSound(`cardPop`),
        await Promise.all(
          l.map((e, n) =>
            B(this, {
              targets: e,
              x: this.midX + (n - (t - 1) / 2) * c,
              y: this.hv.originY,
              scale: s,
              delay: n * 70,
              duration: 420,
              ease: `Cubic.easeOut`,
            }),
          ),
        ),
        i())
      ) {
        (this.handlers.onSound(`flip`),
          await B(this, { targets: l, scaleX: 0, duration: 130, ease: `Quad.easeIn` }));
        for (let e of l) e.active && e.setTexture(G(`point`)).setScale(0, s);
        (await B(this, { targets: l, scaleX: s, duration: 200, ease: `Back.easeOut` }),
          i() && (this.handlers.onSound(`point`), await this.bringToCount(l, s, n, 420, r)));
      }
    }
    fireworks(e, t, n) {
      let r = U[this.seatColor(e)],
        i = (e) => A.Display.Color.HexStringToColor(e).color,
        a = { light: i(r.light), body: r.hex, dark: i(r.dark) },
        o = { light: 16773552, body: 16765802, dark: 13208107 },
        s = Math.round(Math.max(this.px, this.css(2.5))),
        c = this.scale.width,
        l = this.css(36),
        u = this.toScreen({ x: this.hv.originX, y: this.hv.originY }),
        d = this.hv.size * 4.1 * this.cam.z,
        f = d * this.hv.tilt,
        p = this.css(n + Jn),
        m = null,
        h = () => {
          let e = { x: c / 2, y: this.topH },
            t = -1 / 0;
          for (let n = 0; n < 24; n++) {
            let n = {
                x: A.Math.FloatBetween(this.areaLeft + l, c - l),
                y: A.Math.FloatBetween(this.topH + l, this.shelfTop),
              },
              r = Math.min(1.25, Math.hypot((n.x - u.x) / d, (n.y - u.y) / f)),
              i = n.y < p + l && Math.abs(n.x - this.midX) < this.css(150),
              a = m ? Math.min(1, Math.hypot(n.x - m.x, n.y - m.y) / (c * 0.4)) : 0,
              o = r * 2 + a - (i ? 2 : 0);
            o > t && ([e, t] = [n, o]);
          }
          return ((m = e), e);
        };
      for (let e = 0; e < t; e++)
        this.time.delayedCall(e * 230 + (e % 3) * 40, () => {
          let t = h();
          Tn(
            this,
            this.flights,
            { x: Math.round(t.x), y: Math.round(t.y) },
            {
              px: s,
              reach: this.css(A.Math.Between(58, 88)) / s,
              rise: this.css(90) / s,
              colors: e % 3 == 2 ? o : a,
              onBurst: () => this.handlers.onSound(`firework`, { volume: 0.5, pitchJitter: 0.15 }),
            },
          );
        });
    }
    glowPieces(e) {
      let t = U[this.seatColor(e)].hex;
      for (let n of this.shown?.pieces ?? []) {
        if (n.seat !== e) continue;
        let r = this.pieceImages.get(n.vertex);
        if (!r) continue;
        let i = this.add
          .image(r.x, r.y - this.hv.size * 0.2, `kh-glow`)
          .setTint(t)
          .setBlendMode(A.BlendModes.ADD)
          .setAlpha(0);
        (i.setScale((this.hv.size * (n.city ? 1.6 : 1.2)) / 128),
          this.fxLayer.add(i),
          this.tweens.add({
            targets: i,
            alpha: 0.85,
            duration: 380,
            yoyo: !0,
            repeat: 3,
            ease: `Sine.easeInOut`,
            onComplete: () => i.destroy(),
          }));
      }
    }
    async demoTextStyles() {
      let e = { x: this.midX, y: this.hv.originY };
      for (let t of z)
        (await Ne(this, this.stage, t, e.x, e.y, Pe[t], {
          size: 34,
          color: `#ffe08a`,
          onImpact: () => this.shake.add(0.25),
        }),
          await V(this, 250));
    }
    say(e, t, n, r = {}) {
      let i = this.view?.textStyles?.[e] ?? Pt[e];
      return Ne(this, this.stage, i, t.x, t.y, n, r);
    }
    async punch(e, t, n) {
      if (O()) return;
      let r = this.userCam,
        i = this.camWorld(e, r),
        a = this.clampCam({ x: r.x + (i.x - r.x) * 0.35, y: r.y + (i.y - r.y) * 0.35, z: r.z * t });
      (this.tweens.killTweensOf(this.cam),
        await B(this, { targets: this.cam, ...a, duration: n, ease: `Cubic.easeOut` }));
    }
    async restCamera() {
      let e = this.userCam;
      (this.cam.z !== e.z || this.cam.x !== e.x || this.cam.y !== e.y) &&
        (this.tweens.killTweensOf(this.cam),
        await B(this, { targets: this.cam, ...e, duration: 420, ease: `Cubic.easeInOut` }));
    }
    throwPlan(e) {
      let t = this.scale.width,
        n = this.scale.height,
        r = this.diceSize(),
        i = e ? { x: e.x * t, y: e.y * n } : { x: t + r, y: this.shelfTop },
        a = e ? { x: e.vx * t, y: e.vy * n } : { x: -r * 9, y: -r * 4 },
        o = (r * 5 * 2) / (Z.diceMs / 1e3),
        s = Math.hypot(a.x, a.y);
      s > o && (a = { x: (a.x / s) * o, y: (a.y / s) * o });
      let c = {
          x0: Math.min(
            Math.max(this.areaLeft + r, t - r * 9),
            Math.max(this.areaLeft + r, i.x - r * 1.2),
          ),
          x1: t - r,
          y0: Math.min(
            Math.max(this.topH + r * 1.5, this.shelfTop - r * 4),
            Math.max(this.topH + r * 1.5, i.y - r),
          ),
          y1: this.shelfTop + r * 0.5,
        },
        l = A.Math.DegToRad(12);
      return {
        starts: [
          { x: i.x - r * 0.6, y: i.y },
          { x: i.x + r * 0.6, y: i.y + r * 0.1 },
        ],
        velocities: [
          a,
          {
            x: (a.x * Math.cos(l) - a.y * Math.sin(l)) * 0.88,
            y: (a.x * Math.sin(l) + a.y * Math.cos(l)) * 0.88,
          },
        ],
        bounds: c,
        axes: [_r(), _r()],
        turns: [A.Math.FloatBetween(2.4, 3.4), A.Math.FloatBetween(2.6, 3.6)],
        hits: [0, 0],
        hops: [0, 0],
      };
    }
    diceFrame(e, t, n) {
      let r = this.diceSize(),
        i = (Z.diceMs / 1e3) * (t - (t * t) / 2);
      for (let a = 0; a < 2; a++) {
        let o = hr(e.starts[a].x + e.velocities[a].x * i, e.bounds.x0, e.bounds.x1),
          s = hr(e.starts[a].y + e.velocities[a].y * i, e.bounds.y0, e.bounds.y1),
          c = { x: o.at, y: s.at };
        this.dice.at[a] = c;
        let l = t * 3.3 + a * 0.15;
        ((this.dice.lift[a] = Math.abs(Math.sin(l * Math.PI)) * (1 - t) * r * 1.4),
          (this.dice.mats[a] = Re(n[a], e.axes[a], e.turns[a], t)));
        let u = Math.floor(l + 0.5);
        u > e.hops[a] &&
          u <= 3 &&
          ((e.hops[a] = u),
          this.handlers.onSound(a ? `dice1` : `dice0`, {
            volume: 0.6 / u,
            rate: 2.1,
            pitchJitter: 0.15,
          }));
        let d = o.hits + s.hits;
        d > e.hits[a] &&
          ((e.hits[a] = d),
          this.handlers.onSound(a ? `dice0` : `dice1`, {
            volume: 0.4,
            rate: 2.4,
            pitchJitter: 0.1,
          }),
          this.shake.knock(c.x < this.scale.width / 2 ? -1 : 1, 0, 0.15));
      }
      this.drawDice();
    }
    startLead(e) {
      if (O()) return;
      let t = this.throwPlan(e),
        n = this.dice.mats.map((e, n) => ke(e, R(t.axes[n], -t.turns[n] * Math.PI * 2)));
      this.lead = { plan: t, rest: n, since: this.time.now };
    }
    leadT(e) {
      return Math.min(lr, (this.time.now - e.since) / Z.diceMs);
    }
    stepLead() {
      let e = this.lead;
      if (!e) return;
      this.diceFrame(e.plan, this.leadT(e), e.rest);
      let t = (this.time.now - e.since) / Z.diceMs - lr;
      t <= 0 ||
        ((this.dice.mats = this.dice.mats.map((n, r) =>
          ke(n, R(e.plan.axes[r], -t * Math.PI * 2 * 2.5)),
        )),
        this.drawDice());
    }
    async rollDice(e, t) {
      let n = [Be(e[0], A.Math.FloatBetween(-0.5, 0.5)), Be(e[1], A.Math.FloatBetween(-0.5, 0.5))];
      ((this.dice.rest = n), (this.thrown = !0));
      let r = this.lead;
      if (((this.lead = null), O())) ((this.dice.mats = n), this.drawDice());
      else {
        let e = r?.plan ?? this.throwPlan(t),
          i = r ? this.leadT(r) : 0,
          a = { t: i };
        (await B(this, {
          targets: a,
          t: 1,
          duration: Z.diceMs * (1 - i),
          onUpdate: () => this.diceFrame(e, a.t, n),
        }),
          (this.dice.lift = [0, 0]),
          this.drawDice());
      }
      (this.handlers.onSound(`rollResult`, { rate: e[0] + e[1] === 7 ? 0.7 : 1 }),
        await V(this, Z.resultHoldMs));
    }
    returnDice() {
      ((this.thrown = !1), (this.lead = null));
      let [e, t] = this.homeSpots();
      if (O()) return (this.diceHome(), this.drawDice(), Promise.resolve());
      let n = () => {},
        r = new Promise((e) => (n = e)),
        i = [{ ...this.dice.at[0] }, { ...this.dice.at[1] }],
        a = { t: 0 };
      return (
        this.tweens.add({
          targets: a,
          t: 1,
          duration: 420,
          ease: `Cubic.easeInOut`,
          onUpdate: () => {
            let n = a.t;
            ((this.dice.at = [
              { x: i[0].x + (e.x - i[0].x) * n, y: i[0].y + (e.y - i[0].y) * n },
              { x: i[1].x + (t.x - i[1].x) * n, y: i[1].y + (t.y - i[1].y) * n },
            ]),
              (this.dice.lift = [
                Math.sin(n * Math.PI) * this.diceSize() * 0.5,
                Math.sin(n * Math.PI) * this.diceSize() * 0.5,
              ]),
              this.drawDice());
          },
          onComplete: () => {
            (this.diceHome(), this.drawDice(), n());
          },
          onStop: () => n(),
        }),
        r
      );
    }
    cardTarget(e) {
      return this.seatPoint(e);
    }
    pilePoint(e) {
      let t = this.slots.get(e);
      return t ? { x: t.x, y: t.y } : this.seatPoint(this.view.me);
    }
    seatSay(e, t, n) {
      this.handlers.onSeatNote?.(e, { kind: `say`, text: t, ...(n ? { tone: n } : {}) });
    }
    async produce(e, t, n) {
      if (!e.length && t === null) {
        (this.say(`quiet`, { x: this.midX, y: this.hv.originY }, `Không ai nhận gì`, { size: 20 }),
          await V(this, Z.quietMs));
        return;
      }
      let r = [...new Set(e.map((e) => e.tile))];
      if (
        (!this.rolledLit.length &&
          e.length &&
          ((this.payFrom = this.openingHouse(e)), await this.lightTiles(r)),
        !n())
      )
        return;
      (e.length && (await this.jumpEarners(e.reduce((e, t) => e + t.count, 0))),
        t !== null && r.push(t));
      let i = [],
        a = () => {},
        o = new Promise((e) => (a = e)),
        s = 0,
        c = new Map(),
        l = new Map();
      for (let n of r) {
        if (n === t) continue;
        let r = this.proj(this.tokenSpot(n), this.plate),
          i = new Map(),
          a = new Map();
        for (let t of e.filter((e) => e.tile === n)) {
          let e = this.gainSources(n, t.seat),
            o = a.get(t.seat) ?? 0;
          a.set(t.seat, o + t.count);
          for (let n = 0; n < t.count; n++) {
            let a = e[(o + n) % e.length],
              s = a?.vertex ?? -1,
              c = i.get(s) ?? { roof: a?.roof ?? this.toScreen(r), cards: [] };
            (i.set(s, c), c.cards.push(t));
          }
        }
        for (let [e, t] of i) {
          if (e < 0) continue;
          let n = l.get(e) ?? { total: 0, placed: 0 };
          ((n.total += t.cards.length), l.set(e, n));
        }
        c.set(n, i);
      }
      for (let [e, u] of r.entries()) {
        if (!n()) {
          a();
          return;
        }
        let r = this.proj(this.tokenSpot(u), this.plate);
        if (
          (this.pulseTile(u, u === t),
          this.handlers.onSound(u === t ? `blocked` : `tokenPulse`, { rate: 1 + e * 0.08 }),
          u === t)
        ) {
          (this.say(
            `blocked`,
            this.toScreen({ x: r.x, y: r.y - this.hv.size * 0.7 }),
            `Bị cướp chặn`,
            { tone: `warn`, size: 20 },
          ),
            await V(this, Z.tileStaggerMs));
          continue;
        }
        await V(this, Z.tokenToSqueezeMs);
        let d = c.get(u) ?? new Map();
        for (let e of d.keys()) this.squeezePiece(e);
        if ((await V(this, Z.squeezeMs), !n())) {
          a();
          return;
        }
        let f = s;
        for (let [e, t] of d) {
          let r = l.get(e) ?? { total: t.cards.length, placed: 0 };
          t.cards.forEach((e, a) => {
            let c = s++,
              l = r.placed++;
            i.push(
              this.flyCard(
                W(e.resource),
                { x: t.roof.x + (l - (r.total - 1) / 2) * this.hv.size * 0.4, y: t.roof.y },
                this.cardTarget(e.seat),
                a * Z.cardStaggerMs,
                {
                  hold: o.then(() => V(this, c * Z.homeStaggerMs)),
                  rise: 0.28,
                  onLift:
                    c === f || a > 0
                      ? () => this.handlers.onSound(`cardPop`, { volume: 0.6, pitchJitter: 0.1 })
                      : void 0,
                  onLand: () => {
                    if (!n() || !this.shown) return;
                    (this.handlers.onSound(e.resource, {
                      rate: Math.min(1.5, 1 + c * 0.05),
                      pitchJitter: 0.04,
                    }),
                      this.handlers.onSound(`cardLand`, { volume: 0.5 }),
                      e.seat === this.view?.me &&
                        (this.shown.hand[e.resource]++, this.refreshSlot(e.resource, !0)));
                    let t = this.shown.seats.find((t) => t.seat === e.seat);
                    (t && t.cards++, this.refreshSeats());
                  },
                },
              ),
            );
          });
        }
        await V(this, Z.tileGapMs);
      }
      (i.length && (await V(this, Z.cardPopMs + Z.cardHoverMs + Z.allShownMs)),
        a(),
        await Promise.all(i),
        n() && this.showTakes(e),
        await V(this, t !== null && !e.length ? Z.tileHoldMs * 2 : Z.afterTileMs));
    }
    showTakes(e) {
      let t = new Map();
      for (let n of e) {
        let e = t.get(n.seat) ?? new Map();
        (e.set(n.resource, (e.get(n.resource) ?? 0) + n.count), t.set(n.seat, e));
      }
      if (t.size) {
        for (let [e, n] of t) {
          let t = v.filter((e) => n.get(e)).map((e) => ({ resource: e, count: n.get(e) }));
          this.handlers.onSeatNote?.(e, { kind: `take`, take: t });
        }
        this.handlers.onSound(`cardLand`, { volume: 0.4, rate: 1.3 });
      }
    }
    gainSources(e, t) {
      let n = l.tiles[e].corners,
        r = [];
      for (let e of this.shown?.pieces ?? []) {
        if (
          e.seat !== t ||
          !n.includes(e.vertex) ||
          (this.payFrom !== null && e.vertex !== this.payFrom)
        )
          continue;
        let i = this.proj(l.vertices[e.vertex], this.plate),
          a = this.pieceImages.get(e.vertex),
          o = a ? a.displayHeight * this.pieceOrigin.y : this.hv.size * 0.5,
          s = { vertex: e.vertex, roof: this.toScreen({ x: i.x, y: i.y - o }) };
        (r.push(s), e.city && r.push(s));
      }
      return r;
    }
    squeezePiece(e) {
      let t = this.pieceImages.get(e);
      if (!t || O()) return;
      let n = this.artScale;
      (this.tweens.killTweensOf(t),
        t.setScale(n),
        this.tweens.chain({
          targets: t,
          tweens: [
            { scaleX: n * 1.18, scaleY: n * 0.74, duration: Z.squeezeMs, ease: `Quad.easeIn` },
            { scaleX: n * 0.9, scaleY: n * 1.16, duration: 110, ease: `Quad.easeOut` },
            { scaleX: n, scaleY: n, duration: 220, ease: `Back.easeOut` },
          ],
        }));
    }
    pulseTile(e, t) {
      let n = this.tokens.get(e),
        r = this.tileGlow[e];
      if (!O()) {
        if (
          (r &&
            t &&
            (this.tweens.killTweensOf(r),
            r.setAlpha(0),
            this.tweens.add({
              targets: r,
              alpha: 0.12,
              duration: 140,
              yoyo: !0,
              hold: 260,
              ease: `Quad.easeOut`,
            })),
          n)
        ) {
          (this.tweens.killTweensOf(n),
            n.setScale(1),
            this.tweens.add({
              targets: n,
              scale: t ? 1.12 : 1.22,
              duration: 150,
              yoyo: !0,
              hold: 120,
              ease: `Back.easeOut`,
            }));
          let e = n.list[0];
          (this.tweens.killTweensOf(e),
            e.setAlpha(t ? 0 : 0.4),
            this.tweens.add({ targets: e, alpha: 0, duration: 500, delay: 150 }));
        }
        t &&
          this.cloud &&
          this.tweens.add({
            targets: this.cloud,
            x: this.cloud.x + this.hv.size * 0.06,
            duration: 60,
            yoyo: !0,
            repeat: 3,
          });
      }
    }
    flyCard(e, t, n, r, { onLift: i, onLand: a, hold: o, rise: s = 0.55 } = {}) {
      let c = this.hv.size;
      return O()
        ? V(this, r * 0.3)
            .then(() => o)
            .then(() => a?.())
        : new Promise((l) => {
            this.time.delayedCall(r, () => {
              if (!this.playLive()) {
                l();
                return;
              }
              let r = this.add
                  .image(t.x, t.y, e)
                  .setScale(0)
                  .setRotation(A.Math.FloatBetween(-0.3, 0.3)),
                u = (c * 0.62) / r.width,
                d = (this.slots.get(v[0])?.land ?? c * 0.5) / r.width;
              (this.flights.add(r), i?.());
              let f = this.topH + (r.height * u) / 2 + this.css(6),
                p = this.seatColumnRight(),
                m = p === null ? -1 / 0 : p + (r.width * u) / 2 + this.css(6),
                h = {
                  x: Math.max(t.x + A.Math.FloatBetween(-0.15, 0.15) * c, m),
                  y: Math.max(t.y - c * s, f + c * 0.08),
                };
              this.tweens.add({
                targets: r,
                x: h.x,
                y: h.y,
                scale: u,
                duration: Z.cardPopMs,
                ease: `Back.easeOut`,
                onComplete: async () => {
                  if (
                    (await B(this, {
                      targets: r,
                      rotation: 0,
                      y: h.y - c * 0.08,
                      duration: Z.cardHoverMs,
                      ease: `Sine.easeInOut`,
                    }),
                    o)
                  ) {
                    let e = this.tweens.add({
                      targets: r,
                      y: h.y - c * 0.14,
                      duration: 520,
                      yoyo: !0,
                      repeat: -1,
                      ease: `Sine.easeInOut`,
                    });
                    (await o, e.stop());
                  }
                  let e = { x: r.x, y: r.y },
                    t = {
                      x: Math.max((e.x + n.x) / 2, p === null ? -1 / 0 : m + c * 0.6),
                      y: Math.max(Math.min(e.y, n.y) - c * 0.9, Math.min(f, n.y)),
                    },
                    i = r.rotation,
                    s = { t: 0 };
                  this.tweens.add({
                    targets: s,
                    t: 1,
                    duration: Z.cardFlightMs,
                    ease: `Cubic.easeInOut`,
                    onUpdate: () => {
                      let a = s.t,
                        o = 1 - a;
                      (r.setPosition(
                        o * o * e.x + 2 * o * a * t.x + a * a * n.x,
                        o * o * e.y + 2 * o * a * t.y + a * a * n.y,
                      ),
                        r.setRotation(i * o + Math.sin(a * Math.PI) * 0.5),
                        r.setScale(u + (d - u) * a));
                    },
                    onComplete: () => {
                      (r.destroy(), this.sparkle(n), a?.(), l());
                    },
                  });
                },
              });
            });
          });
    }
    sparkle(e) {
      for (let t = 0; t < 6; t++) {
        let n = (Math.PI * 2 * t) / 6 + Math.random() * 0.4,
          r = this.add
            .image(e.x, e.y, `kh-glow`)
            .setTint(16769162)
            .setBlendMode(A.BlendModes.ADD)
            .setScale(this.css(10) / 128);
        (this.flights.add(r),
          this.tweens.add({
            targets: r,
            x: e.x + Math.cos(n) * this.css(30),
            y: e.y + Math.sin(n) * this.css(30),
            alpha: 0,
            scale: 0,
            duration: 380,
            ease: `Quad.easeOut`,
            onComplete: () => r.destroy(),
          }));
      }
    }
    puff(e, t, n, r) {
      if (!O())
        for (let i = 0; i < n; i++) {
          let a = (Math.PI * 2 * i) / n + Math.random() * 0.5,
            o = this.add.circle(e.x, e.y, r * (0.18 + Math.random() * 0.14), t, 0.85);
          (this.fxLayer.add(o),
            this.tweens.add({
              targets: o,
              x: e.x + Math.cos(a) * r,
              y: e.y + Math.sin(a) * r * this.hv.tilt - r * 0.25,
              scale: 1.8,
              alpha: 0,
              duration: 480 + Math.random() * 180,
              ease: `Quad.easeOut`,
              onComplete: () => o.destroy(),
            }));
        }
    }
    setSaturation(e) {
      let t = this.saturation?.colorMatrix;
      t &&
        (this.saturation?.setActive(e > 0),
        t.reset(),
        e > 0 && (t.saturate(-0.7 * e), t.brightness(1 - 0.28 * e, !0)));
    }
    async moveRobber(e, t) {
      let n = this.hv.size,
        r = this.proj(this.robberSpot(t), this.plate);
      if (O()) {
        ((this.shown.robber = t),
          this.syncRobber(),
          this.say(`robber`, this.toScreen(r), `Cướp đến!`, { tone: `warn`, size: 34 }));
        return;
      }
      this.handlers.onMusic(`storm`);
      let i = { v: 0 };
      (await B(this, {
        targets: i,
        v: 1,
        duration: Z.darkMs,
        onUpdate: () => {
          (this.dark.setAlpha(i.v * (this.saturation ? 0.22 : 0.45)), this.setSaturation(i.v));
        },
      }),
        this.handlers.onSound(`thunder`),
        this.handlers.onMusic(`duck`));
      let a = this.toScreen(r);
      (be(this, { x: a.x + this.css(60), y: -this.css(10) }, a, {
        glow: 8300287,
        core: 12111359,
        heart: 16777215,
        depth: 25,
      }),
        this.shake.add(0.85),
        ye(this, this.flash, 90, 0.38, 14674175),
        await V(this, 150));
      let o = this.robber;
      (this.puff({ x: o.x, y: o.y - n * 0.2 }, 3814726, 9, n * 0.5),
        await B(this, {
          targets: o,
          alpha: 0,
          scaleY: o.scaleY * 1.4,
          scaleX: o.scaleX * 0.6,
          duration: 140,
          ease: `Quad.easeIn`,
        }),
        this.tileImages[e]?.clearTint());
      let s = this.artScale;
      if (
        (o
          .setPosition(r.x, r.y - n * 2)
          .setScale(s)
          .setAlpha(1),
        (o.baseY = r.y),
        this.sortUpright(),
        await B(this, { targets: o, y: r.y, duration: Z.robberDropMs, ease: `Quad.easeIn` }),
        this.handlers.onSound(`robberLand`),
        this.shake.add(0.55),
        this.shake.knock(0, 1, 0.8),
        this.puff(r, 7168597, 10, n * 0.55),
        o.setScale(s * 1.3, s * 0.7),
        this.tweens.add({
          targets: o,
          scaleX: s,
          scaleY: s,
          duration: 380,
          ease: `Elastic.easeOut`,
          easeParams: [1.1, 0.5],
        }),
        this.tileImages[t]?.setTint(Zn),
        (this.shown.robber = t),
        this.cloud)
      ) {
        let e = this.proj(this.robberSpot(t), this.plate + 0.85);
        this.tweens.add({
          targets: this.cloud,
          x: e.x,
          y: e.y,
          duration: 520,
          ease: `Cubic.easeInOut`,
        });
      }
      (this.say(`robber`, this.toScreen({ x: r.x, y: r.y - n * 0.9 }), `Cướp đến!`, {
        tone: `warn`,
        size: 34,
        holdMs: 500,
        onImpact: () => this.shake.add(0.35),
      }),
        await V(this, Z.robberWordsMs),
        this.handlers.onMusic(`clear`),
        await B(this, {
          targets: i,
          v: 0,
          duration: Z.lightenMs,
          onUpdate: () => {
            (this.dark.setAlpha(i.v * (this.saturation ? 0.22 : 0.45)), this.setSaturation(i.v));
          },
        }));
    }
    async build(e) {
      let t = this.hv.size,
        n = this.seatColor(e.seat),
        r =
          e.piece === `road`
            ? (() => {
                let t = l.edges[e.at],
                  n = l.vertices[t.a],
                  r = l.vertices[t.b];
                return this.proj({ x: (n.x + r.x) / 2, y: (n.y + r.y) / 2 }, this.plate);
              })()
            : this.proj(l.vertices[e.at], this.plate);
      this.punch(this.toScreen(r), e.piece === `road` ? 1.04 : 1.08, 380);
      let i = this.toScreen({ x: r.x, y: r.y - t * 0.25 }),
        a = await this.payCards(e.seat, e.paid, i);
      if (
        (a.length && (await V(this, Z.payHoldMs), await this.spendCards(a, i)),
        e.piece === `road`
          ? await this.layRoad(e.at, n, e.seat)
          : e.piece === `settlement`
            ? await this.dropSettlement(e.at, n, e.seat)
            : await this.raiseCity(e.at, n, e.seat),
        e.piece !== `road` && this.shown && this.playLive())
      ) {
        let n = this.shown.seats.find((t) => t.seat === e.seat);
        (n && n.points++,
          this.refreshSeats(),
          this.handlers.onSound(`point`),
          this.say(`point`, this.toScreen({ x: r.x, y: r.y - t * 0.9 }), `+1 điểm`, {
            size: 26,
            color: `#ffe08a`,
            holdMs: 400,
          }));
      }
      await V(this, Z.afterBuildMs);
    }
    async payCards(e, t, n) {
      let r = e === this.view?.me;
      if (this.shown && this.playLive()) {
        let n = this.shown.seats.find((t) => t.seat === e);
        (n && (n.cards = Math.max(0, n.cards - t.length)), this.refreshSeats());
      }
      let i = (e) => {
        r &&
          this.shown &&
          this.playLive() &&
          ((this.shown.hand[e] = Math.max(0, this.shown.hand[e] - 1)), this.refreshSlot(e, !1));
      };
      if (O()) return (t.forEach(i), []);
      let a = [...t].sort((e, t) => v.indexOf(e) - v.indexOf(t)),
        o = Math.max(this.hv.size * 0.5, this.css(30)),
        s = o,
        c = o / 64,
        l = [],
        u = 0;
      a.forEach((e, t) => {
        (t > 0 && (u += o * 0.62 + (e === a[t - 1] ? 0 : o * 0.38)), l.push(u));
      });
      let d = u + o,
        f = A.Math.Clamp(
          n.x - d / 2,
          this.css(8),
          Math.max(this.css(8), this.scale.width - this.css(8) - d),
        ),
        p = n.y - s * 0.95,
        m = p - s / 2 < this.topH + this.css(6) ? n.y + s * 0.95 : p,
        h = [];
      return (
        await Promise.all(
          a.map(
            (t, n) =>
              new Promise((a) => {
                this.time.delayedCall(n * Z.payStaggerMs, () => {
                  let u = r ? this.pilePoint(t) : this.seatPoint(e);
                  i(t);
                  let d = r ? (this.slots.get(t)?.land ?? o) / 64 : c * 0.4,
                    p = this.add.image(u.x, u.y, W(t)).setScale(d);
                  (this.flights.add(p),
                    (h[n] = p),
                    this.handlers.onSound(`cardPop`, {
                      volume: 0.5,
                      rate: 1.05 + n * 0.04,
                      pitchJitter: 0.05,
                    }));
                  let g = { x: f + l[n] + o / 2, y: m },
                    _ = { x: (u.x + g.x) / 2, y: Math.min(u.y, g.y) - s * 1.2 },
                    v = g.x > u.x ? 0.3 : -0.3,
                    y = { t: 0 };
                  this.tweens.add({
                    targets: y,
                    t: 1,
                    duration: Z.payFlightMs,
                    ease: `Cubic.easeOut`,
                    onUpdate: () => {
                      let e = y.t,
                        t = 1 - e;
                      (p.setPosition(
                        t * t * u.x + 2 * t * e * _.x + e * e * g.x,
                        t * t * u.y + 2 * t * e * _.y + e * e * g.y,
                      ),
                        p.setScale(d + (c - d) * e).setRotation(Math.sin(e * Math.PI) * v));
                    },
                    onComplete: () => {
                      (p
                        .setPosition(g.x, g.y)
                        .setRotation(0)
                        .setScale(c * 1.12, c * 0.88),
                        this.tweens.add({
                          targets: p,
                          scaleX: c,
                          scaleY: c,
                          duration: 160,
                          ease: `Back.easeOut`,
                        }),
                        this.handlers.onSound(`cardLand`, { volume: 0.45, rate: 1 + n * 0.03 }),
                        a());
                    },
                  });
                });
              }),
          ),
        ),
        h
      );
    }
    async spendCards(e, t) {
      (this.handlers.onSound(`cardPop`, { volume: 0.45, rate: 0.8 }),
        await Promise.all(
          e.map((e, n) =>
            B(this, {
              targets: e,
              x: t.x,
              y: t.y,
              scale: 0,
              alpha: 0.3,
              angle: n % 2 ? 25 : -25,
              delay: n * 45,
              duration: Z.spendMs,
              ease: `Back.easeIn`,
            }),
          ),
        ));
      for (let t of e) t.destroy();
    }
    async dropSettlement(e, t, n) {
      let r = this.hv.size,
        i = this.proj(l.vertices[e], this.plate),
        a = this.artScale,
        o = this.add
          .image(i.x, i.y - r * 1.8, this.pieceKey(t, !1))
          .setOrigin(this.pieceOrigin.x, this.pieceOrigin.y)
          .setScale(a * 0.9, a * 1.15);
      if (
        ((o.baseY = i.y + 0.001),
        this.uprightLayer.add(o),
        this.sortUpright(),
        this.pieceImages.get(e)?.destroy(),
        this.pieceImages.set(e, o),
        this.shown?.pieces.push({ vertex: e, seat: n, city: !1 }),
        !O())
      ) {
        let e = this.add.ellipse(i.x, i.y, r * 0.2, r * 0.2 * this.hv.tilt, 0, 0.3);
        (this.markLayer.add(e),
          this.tweens.add({
            targets: e,
            scale: 2.2,
            duration: Z.dropMs,
            ease: `Quad.easeIn`,
            onComplete: () => e.destroy(),
          }),
          await B(this, { targets: o, y: i.y, duration: Z.dropMs, ease: `Quad.easeIn` }));
      }
      (o.setPosition(i.x, i.y),
        this.handlers.onSound(`build`, { pitchJitter: 0.05 }),
        this.shake.add(0.38),
        this.shake.knock(0, 1, 0.6),
        this.puff(i, 14271642, 9, r * 0.42),
        o.setScale(a * 1.3, a * 0.68),
        await B(this, {
          targets: o,
          scaleX: a,
          scaleY: a,
          duration: 350,
          ease: `Elastic.easeOut`,
          easeParams: [1.2, 0.45],
        }));
    }
    async raiseCity(e, t, n) {
      let r = this.hv.size,
        i = this.proj(l.vertices[e], this.plate),
        a = this.artScale,
        o = this.pieceImages.get(e),
        s = this.add
          .image(i.x, i.y - r * 0.25, `kh-glow`)
          .setTint(16765802)
          .setBlendMode(A.BlendModes.ADD)
          .setScale(0)
          .setAlpha(0.95);
      (this.fxLayer.add(s),
        O() ||
          (await B(this, {
            targets: s,
            scale: (r * 2.4) / 128,
            duration: 260,
            ease: `Quad.easeOut`,
          }),
          o &&
            (await B(this, {
              targets: o,
              scaleX: a * 1.2,
              scaleY: 0,
              duration: 160,
              ease: `Back.easeIn`,
            }))),
        o?.destroy());
      let c = this.add
        .image(i.x, i.y, this.pieceKey(t, !0))
        .setOrigin(this.pieceOrigin.x, this.pieceOrigin.y)
        .setScale(a, 0);
      ((c.baseY = i.y + 0.001),
        this.uprightLayer.add(c),
        this.sortUpright(),
        this.pieceImages.set(e, c));
      let u = this.shown?.pieces.find((t) => t.vertex === e);
      (u ? (u.city = !0) : this.shown?.pieces.push({ vertex: e, seat: n, city: !0 }),
        this.handlers.onSound(`city`),
        this.shake.add(0.45),
        this.rays({ x: i.x, y: i.y - r * 0.3 }, 16769162),
        this.puff(i, 14271642, 10, r * 0.5),
        O()
          ? c.setScale(a)
          : await B(this, {
              targets: c,
              scaleY: a,
              duration: Z.cityMs,
              ease: `Back.easeOut`,
              easeParams: [2.2],
            }),
        this.tweens.add({ targets: s, alpha: 0, duration: 500, onComplete: () => s.destroy() }));
    }
    rays(e, t, n = !1) {
      if (O()) return;
      let r = this.hv.size,
        i = this.add.graphics().setBlendMode(A.BlendModes.ADD).setPosition(e.x, e.y);
      (n ? this.flights : this.fxLayer).add(i);
      for (let e = 0; e < 10; e++) {
        let n = (Math.PI * 2 * e) / 10;
        (i.fillStyle(t, 0.5),
          i.fillTriangle(
            0,
            0,
            Math.cos(n - 0.08) * r * 1.3,
            Math.sin(n - 0.08) * r * 1.3,
            Math.cos(n + 0.08) * r * 1.3,
            Math.sin(n + 0.08) * r * 1.3,
          ));
      }
      (i.setScale(0.2),
        this.tweens.add({
          targets: i,
          scale: 1.1,
          angle: 40,
          alpha: 0,
          duration: 800,
          ease: `Cubic.easeOut`,
          onComplete: () => i.destroy(),
        }));
    }
    async layRoad(e, t, n) {
      let r = this.roadPiece(e, t, 0);
      if ((this.flatLayer.add(r), this.handlers.onSound(`road`, { pitchJitter: 0.06 }), !O())) {
        let n = { t: 0 };
        await B(this, {
          targets: n,
          t: 1,
          duration: Z.roadMs,
          ease: `Cubic.easeOut`,
          onUpdate: () => {
            let i = n.t;
            if (r instanceof A.GameObjects.Graphics) {
              (r.clear(), this.paintRoad(r, e, t, i));
              return;
            }
            let a = r.width,
              o = r.height,
              s = l.edges[e],
              c = l.vertices[s.a],
              u = l.vertices[s.b];
            r.texture.key.includes(`-vert-`)
              ? r.setCrop(0, u.y > c.y ? 0 : o * (1 - i), a, o * i)
              : r.setCrop(u.x > c.x ? 0 : a * (1 - i), 0, a * i, o);
          },
        });
      }
      (r.destroy(), this.shown?.roads.push({ edge: e, seat: n }), this.drawRoads());
      let i = l.edges[e],
        a = this.proj(l.vertices[i.b], this.plate);
      (this.puff(
        { x: (a.x * 2 + this.proj(l.vertices[i.a], this.plate).x) / 3, y: a.y },
        14271642,
        5,
        this.hv.size * 0.25,
      ),
        this.shake.add(0.2));
    }
    sheepHop() {
      if (O() || this.tweens.paused) return;
      let e = this.decor.filter((e) => e.kind === `sheep`),
        t = e[Math.floor(Math.random() * e.length)];
      if (!t) return;
      let n = t.image.y;
      (this.tweens.add({
        targets: t.image,
        y: n - this.hv.size * 0.08,
        duration: 130,
        yoyo: !0,
        repeat: 1,
        ease: `Quad.easeOut`,
        onComplete: () => t.image.setY(n),
      }),
        Math.random() < 0.35 && t.image.setFlipX(!t.image.flipX));
    }
  };
function hr(e, t, n) {
  let r = n - t;
  if (r <= 0) return { at: t, hits: 0 };
  let i = (e - t) / r,
    a = ((i % 2) + 2) % 2;
  return { at: t + (a > 1 ? 2 - a : a) * r, hits: Math.floor(Math.abs(i < 0 ? i - 1 : i)) };
}
function gr(e) {
  let t = Math.hypot(e.x, e.y, e.z) || 1;
  return { x: e.x / t, y: e.y / t, z: e.z / t };
}
function _r() {
  return gr({ x: Math.random() - 0.5, y: Math.random() - 0.5, z: Math.random() - 0.5 });
}
var vr = (e) => new mr(e),
  yr = P((e, t, { start: n, pitch: r }) => {
    let i = e.createOscillator();
    ((i.type = `sawtooth`),
      i.frequency.setValueAtTime(330 * r, n),
      i.frequency.exponentialRampToValueAtTime(260 * r, n + 0.32));
    let a = e.createOscillator();
    a.frequency.value = 22;
    let o = e.createGain();
    ((o.gain.value = 14 * r), a.connect(o).connect(i.frequency));
    let s = e.createBiquadFilter();
    ((s.type = `bandpass`), (s.frequency.value = 1050), (s.Q.value = 3));
    let c = e.createGain();
    (c.gain.setValueAtTime(1e-4, n),
      c.gain.exponentialRampToValueAtTime(0.32, n + 0.03),
      c.gain.exponentialRampToValueAtTime(1e-4, n + 0.36),
      i.connect(s).connect(c).connect(t),
      i.start(n),
      a.start(n),
      i.stop(n + 0.4),
      a.stop(n + 0.4));
  }),
  br = (e, t = 0.16) =>
    e.flatMap(([e, n, r]) => [
      { freq: e, at: n, length: r, wave: `sawtooth`, level: t * 0.5 },
      { freq: e / 2, at: n, length: r, wave: `triangle`, level: t },
    ]),
  xr = Ce(
    ce([
      ...br([
        [392, 0, 0.16],
        [523.25, 0.16, 0.16],
        [659.25, 0.32, 0.16],
        [783.99, 0.48, 0.5],
        [659.25, 0.98, 0.14],
        [783.99, 1.12, 1.1],
      ]),
      ...br(
        [
          [523.25, 1.12, 1.1],
          [659.25, 1.12, 1.1],
        ],
        0.08,
      ),
      ...[1568, 2093, 2637, 3136].map((e, t) => ({
        freq: e,
        at: 1.15 + t * 0.09,
        length: 0.9,
        wave: `sine`,
        level: 0.07,
      })),
    ]),
  ),
  Sr = Ce(
    ce(
      br(
        [
          [523.25, 0, 0.14],
          [783.99, 0.14, 0.55],
        ],
        0.14,
      ),
    ),
  ),
  Cr = {
    turn: xe,
    dice0: Ie,
    dice1: Le,
    rattle: M((e, t, n, r) => {
      for (let i of [0, 0.05, 0.09])
        F(e, t, n, r, { at: i, length: 0.035, level: 0.18, filter: `bandpass`, freq: 2600, q: 2 });
    }),
    rollResult: M((e, t, n, r) => {
      (N(e, t, n, r, 0, 784, 0.5, 0.14), N(e, t, n, r, 0.07, 1175, 0.6, 0.12));
    }),
    tokenPulse: M((e, t, n, r) => {
      (L(e, t, n, r, 0, 520, 300, 0.08, 0.35), N(e, t, n, r, 0, 1568, 0.18, 0.06));
    }),
    wood: M((e, t, n, r) => {
      (L(e, t, n, r, 0, 340, 170, 0.09, 0.55),
        F(e, t, n, r, { at: 0, length: 0.05, level: 0.25, filter: `bandpass`, freq: 900, q: 3 }));
    }),
    brick: M((e, t, n, r) => {
      for (let [i, a] of [
        [0, 0.32],
        [0.055, 0.18],
      ])
        (F(e, t, n, r, { at: i, length: 0.035, level: a, filter: `highpass`, freq: 2200 }),
          L(e, t, n, r, i, 520, 320, 0.05, a * 1.3));
    }),
    wool: yr,
    grain: M((e, t, n, r) => {
      (F(e, t, n, r, {
        at: 0,
        length: 0.2,
        level: 0.3,
        filter: `bandpass`,
        freq: 3200,
        sweepTo: 5200,
        q: 1.2,
        attack: 0.03,
      }),
        F(e, t, n, r, {
          at: 0.06,
          length: 0.14,
          level: 0.18,
          filter: `bandpass`,
          freq: 4200,
          q: 1.5,
          attack: 0.02,
        }));
    }),
    ore: M((e, t, n, r) => {
      (N(e, t, n, r, 0, 1320, 0.45, 0.22),
        N(e, t, n, r, 0.035, 1980, 0.35, 0.12),
        L(e, t, n, r, 0, 260, 140, 0.06, 0.3));
    }),
    cardPop: M((e, t, n, r) => {
      F(e, t, n, r, {
        at: 0,
        length: 0.14,
        level: 0.16,
        filter: `bandpass`,
        freq: 900,
        sweepTo: 2600,
        q: 1.4,
        attack: 0.05,
      });
    }),
    cardLand: M((e, t, n, r) => {
      (F(e, t, n, r, { at: 0, length: 0.035, level: 0.3, filter: `highpass`, freq: 2600 }),
        L(e, t, n, r, 0, 220, 120, 0.04, 0.2));
    }),
    build: M((e, t, n, r) => {
      (L(e, t, n, r, 0, 160, 55, 0.2, 0.95),
        F(e, t, n, r, { at: 0, length: 0.12, level: 0.45, filter: `lowpass`, freq: 700 }),
        F(e, t, n, r, {
          at: 0.01,
          length: 0.3,
          level: 0.12,
          filter: `bandpass`,
          freq: 1300,
          sweepTo: 400,
          attack: 0.02,
        }));
    }),
    rise: M((e, t, n, r) => {
      (F(e, t, n, r, {
        at: 0,
        length: 0.34,
        level: 0.2,
        filter: `lowpass`,
        freq: 1100,
        sweepTo: 320,
        attack: 0.05,
      }),
        L(e, t, n, r, 0.2, 130, 60, 0.14, 0.45));
    }),
    road: M((e, t, n, r) => {
      (F(e, t, n, r, {
        at: 0,
        length: 0.2,
        level: 0.18,
        filter: `bandpass`,
        freq: 700,
        sweepTo: 1500,
        q: 2,
        attack: 0.06,
      }),
        L(e, t, n, r, 0.2, 240, 110, 0.09, 0.6));
    }),
    city: I((e, t, n, r) => {
      (L(e, t, n, r, 0, 140, 50, 0.25, 0.8),
        [1046.5, 1318.5, 1568, 2093].forEach((i, a) =>
          N(e, t, n, r, 0.08 + a * 0.07, i, 0.9, 0.12),
        ));
    }),
    thunder: I((e, t, n, r) => {
      (F(e, t, n, r, { at: 0, length: 0.22, level: 0.5, filter: `highpass`, freq: 1800 }),
        F(e, t, n, r, {
          at: 0.02,
          length: 1.5,
          level: 0.9,
          filter: `lowpass`,
          freq: 900,
          sweepTo: 110,
          attack: 0.01,
        }),
        L(e, t, n, r, 0.04, 75, 28, 1.2, 0.9));
    }),
    robberLand: M((e, t, n, r) => {
      (L(e, t, n, r, 0, 95, 38, 0.32, 0.95),
        F(e, t, n, r, { at: 0, length: 0.3, level: 0.3, filter: `lowpass`, freq: 420 }));
    }),
    blocked: M((e, t, n, r) => {
      we(e, t, n, r, 0, 220, 110, 0.32, 0.16);
    }),
    point: M((e, t, n, r) => {
      [784, 1046.5, 1318.5].forEach((i, a) => N(e, t, n, r, a * 0.06, i, 0.5, 0.13));
    }),
    snap: M((e, t, n, r) => {
      N(e, t, n, r, 0, 2400, 0.04, 0.06);
    }),
    offer: M((e, t, n, r) => {
      (L(e, t, n, r, 0, 420, 260, 0.08, 0.22),
        L(e, t, n, r, 0.09, 460, 280, 0.08, 0.2),
        N(e, t, n, r, 0.18, 1568, 0.35, 0.12));
    }),
    reply: M((e, t, n, r) => {
      N(e, t, n, r, 0, 1318.5, 0.18, 0.08);
    }),
    deal: M((e, t, n, r) => {
      (F(e, t, n, r, { at: 0, length: 0.05, level: 0.25, filter: `bandpass`, freq: 1800, q: 1.5 }),
        N(e, t, n, r, 0.05, 1046.5, 0.3, 0.14),
        N(e, t, n, r, 0.13, 1568, 0.4, 0.14));
    }),
    win: xr,
    award: Sr,
    flip: M((e, t, n, r) => {
      (F(e, t, n, r, {
        at: 0,
        length: 0.22,
        level: 0.2,
        filter: `bandpass`,
        freq: 600,
        sweepTo: 3400,
        q: 1.1,
        attack: 0.12,
      }),
        F(e, t, n, r, { at: 0.2, length: 0.03, level: 0.3, filter: `highpass`, freq: 3e3 }));
    }),
    knight: I((e, t, n, r) => {
      (F(e, t, n, r, {
        at: 0,
        length: 0.28,
        level: 0.28,
        filter: `bandpass`,
        freq: 2500,
        sweepTo: 7e3,
        q: 4,
        attack: 0.2,
      }),
        N(e, t, n, r, 0.24, 2637, 1.1, 0.12),
        N(e, t, n, r, 0.24, 3951, 0.8, 0.06));
    }),
    plenty: M((e, t, n, r) => {
      ([784, 988, 1175, 1568, 1976].forEach((i, a) => N(e, t, n, r, a * 0.05, i, 0.5, 0.08)),
        F(e, t, n, r, {
          at: 0,
          length: 0.4,
          level: 0.12,
          filter: `bandpass`,
          freq: 3e3,
          sweepTo: 6e3,
          q: 1,
          attack: 0.1,
        }));
    }),
    monopoly: I((e, t, n, r) => {
      (F(e, t, n, r, {
        at: 0,
        length: 0.9,
        level: 0.35,
        filter: `bandpass`,
        freq: 3e3,
        sweepTo: 250,
        q: 2,
        attack: 0.5,
      }),
        we(e, t, n, r, 0.1, 90, 180, 0.8, 0.1));
    }),
    roads: M((e, t, n, r) => {
      (L(e, t, n, r, 0, 300, 140, 0.08, 0.5), L(e, t, n, r, 0.12, 360, 160, 0.08, 0.5));
    }),
    firework: I((e, t, n, r) => {
      (F(e, t, n, r, { at: 0, length: 0.06, level: 0.35, filter: `lowpass`, freq: 1200 }),
        F(e, t, n, r, {
          at: 0.03,
          length: 0.7,
          level: 0.12,
          filter: `highpass`,
          freq: 4e3,
          attack: 0.05,
        }));
    }),
    nope: M((e, t, n, r) => {
      we(e, t, n, r, 0, 180, 120, 0.18, 0.12);
    }),
    tap: M((e, t, n, r) => {
      (L(e, t, n, r, 0, 760, 420, 0.035, 0.3),
        F(e, t, n, r, { at: 0, length: 0.012, level: 0.12, filter: `highpass`, freq: 3500 }));
    }),
    tick: M((e, t, n, r) => {
      (N(e, t, n, r, 0, 1568, 0.07, 0.08), L(e, t, n, r, 0, 900, 600, 0.025, 0.16));
    }),
    untick: M((e, t, n, r) => {
      (N(e, t, n, r, 0, 1175, 0.07, 0.07), L(e, t, n, r, 0, 640, 420, 0.025, 0.16));
    }),
    open: M((e, t, n, r) => {
      (F(e, t, n, r, {
        at: 0,
        length: 0.12,
        level: 0.13,
        filter: `bandpass`,
        freq: 500,
        sweepTo: 1500,
        q: 1.6,
        attack: 0.04,
      }),
        L(e, t, n, r, 0.09, 300, 190, 0.06, 0.3));
    }),
    close: M((e, t, n, r) => {
      (F(e, t, n, r, {
        at: 0,
        length: 0.1,
        level: 0.11,
        filter: `bandpass`,
        freq: 1500,
        sweepTo: 500,
        q: 1.6,
        attack: 0.03,
      }),
        L(e, t, n, r, 0.07, 240, 150, 0.06, 0.32));
    }),
    send: M((e, t, n, r) => {
      (F(e, t, n, r, {
        at: 0,
        length: 0.16,
        level: 0.16,
        filter: `bandpass`,
        freq: 800,
        sweepTo: 2800,
        q: 1.3,
        attack: 0.06,
      }),
        N(e, t, n, r, 0.12, 1318.5, 0.3, 0.1));
    }),
    yes: M((e, t, n, r) => {
      (N(e, t, n, r, 0, 784, 0.25, 0.11), N(e, t, n, r, 0.08, 1175, 0.35, 0.11));
    }),
    no: M((e, t, n, r) => {
      (L(e, t, n, r, 0, 420, 300, 0.06, 0.3), L(e, t, n, r, 0.08, 300, 200, 0.08, 0.28));
    }),
  },
  wr = {
    snap: `select`,
    dice0: `place`,
    dice1: `place`,
    build: `place`,
    road: `place`,
    city: `heavy`,
    cardLand: `select`,
    robberLand: `heavy`,
    thunder: `heavy`,
    knight: `heavy`,
    award: `place`,
    offer: `select`,
    reply: `select`,
    blocked: `invalid`,
    nope: `invalid`,
    tap: `select`,
    tick: `select`,
    untick: `select`,
    send: `select`,
    yes: `select`,
    no: `select`,
  };
function Tr({ sign: e }) {
  return (0, Y.jsxs)(
    `div`,
    {
      className: `kh-win`,
      "data-won": e.won || void 0,
      style: { "--seat-color": e.color, left: e.x, top: e.y },
      role: `status`,
      children: [
        e.won &&
          (0, Y.jsx)(`div`, {
            className: `kh-win-title`,
            "data-long": e.title.length > 12 || void 0,
            children: e.title,
          }),
        (0, Y.jsxs)(`div`, {
          className: `kh-win-points`,
          children: [(0, Y.jsx)(`b`, { children: e.points }, e.points), ` điểm`],
        }),
      ],
    },
    e.id,
  );
}
var Er = {
    MATCH_NOT_PLAYING: `Ván chưa bắt đầu.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    WRONG_PHASE: `Chưa làm được việc này lúc này.`,
    NOT_ENOUGH_RESOURCES: `Không đủ tài nguyên.`,
    BANK_EMPTY: `Ngân hàng hết loại này.`,
    NO_PIECES_LEFT: `Bạn đã dùng hết quân loại này.`,
    OCCUPIED: `Chỗ này đã có người.`,
    TOO_CLOSE: `Quá gần một ngôi nhà khác.`,
    NOT_CONNECTED: `Phải nối với đường hoặc nhà của bạn.`,
    NOT_YOURS: `Đây không phải nhà của bạn.`,
    NO_CARD: `Bạn không có thẻ này.`,
    CARD_TOO_NEW: `Thẻ mới mua, lượt sau mới dùng được.`,
    ALREADY_PLAYED_CARD: `Mỗi lượt chỉ dùng một thẻ phát triển.`,
    DECK_EMPTY: `Hết thẻ phát triển.`,
    BAD_DISCARD: `Hãy bỏ đúng số tài nguyên.`,
    SAME_TILE: `Hãy dời cướp sang ô khác.`,
    NOT_A_VICTIM: `Người này không cướp được.`,
    SAME_RESOURCE: `Hãy chọn hai loại khác nhau.`,
    BAD_TRADE: `Lời mời trao đổi chưa hợp lệ.`,
    NO_OFFER: `Lời mời này không còn nữa.`,
    NOT_ACCEPTED: `Người này chưa đồng ý.`,
    TERMS_CHANGED: `Điều kiện vừa thay đổi.`,
    THEY_CANNOT_AFFORD: `Người này không còn đủ bài để đổi.`,
  },
  Dr = { 1: `red`, 2: `blue`, 3: `orange`, 4: `ivory` },
  Or = [],
  kr = { vertices: [], edges: [] };
function Ar(e, t) {
  if (!e) return t;
  try {
    return JSON.parse(e);
  } catch {
    return t;
  }
}
function jr() {
  let e = re({ gameId: `khai-hoang`, rejectionText: Er }),
    { room: n, state: i, send: a } = e,
    o = e.localPlayer?.seat ?? null,
    s = e.matchStatus === `playing`,
    c = i?.game ?? 0,
    [l, u] = (0, J.useState)({ latest: null, before: null });
  (0, J.useEffect)(() => {
    if (!n) return;
    let e = n.onMessage(r, (e) =>
        u((t) => ({ latest: { ...e, roomId: n.roomId }, before: t.latest })),
      ),
      i = () => n.send(t, { type: `REQUEST_PRIVATE` });
    return (
      n.onReconnect(i),
      i(),
      () => {
        (e(), n.onReconnect.remove(i));
      }
    );
  }, [n]);
  let f = i?.stepSeq ?? 0,
    m = (e) => (e && n && e.roomId === n.roomId && e.game === c ? e : null),
    h = m(l.latest),
    g = m(l.before),
    _ = h && h.stepSeq <= f ? h : g && g.stepSeq <= f ? g : h,
    v = i?.board ?? ``,
    y = (0, J.useMemo)(() => Ar(v, null), [v]),
    b = i?.vertices ?? `[]`,
    x = i?.edges ?? `[]`,
    S = (0, J.useMemo)(() => {
      let e = Ar(b, []),
        t = Ar(x, []);
      return e.length
        ? {
            vertices: e.map((e) => (e ? { seat: e[0], city: e.endsWith(`c`) } : null)),
            edges: t.map((e) => e || null),
          }
        : kr;
    }, [x, b]),
    C = i?.stepEvents ?? `[]`,
    ee = (0, J.useMemo)(() => {
      let e = Ar(C, Or);
      return Array.isArray(e) ? e : Or;
    }, [C]),
    te = (0, J.useMemo)(() => {
      let e = ee.find((e) => e.kind === `end`);
      return e?.kind === `end` ? e.points : null;
    }, [ee]),
    ne = i?.seatOrder ?? ``,
    ie = i?.seats,
    ae = i?.longestRoad ?? ``,
    w = i?.largestArmy ?? ``,
    T = (0, J.useMemo)(
      () =>
        ne
          ? ne.split(`,`).map((e) => {
              let t = ie?.[e];
              return {
                seat: e,
                name: t?.name || `Ghế ${e}`,
                color: Dr[e],
                cards: t?.cards ?? 0,
                devCards: t?.devCards ?? 0,
                knights: t?.knights ?? 0,
                roadLength: t?.roadLength ?? 0,
                points: te?.[e] ?? t?.points ?? 0,
                gone: t?.gone ?? !1,
                bot: t?.bot ?? !1,
                isMe: e === o,
                longestRoad: ae === e,
                largestArmy: w === e,
              };
            })
          : [],
      [w, te, ae, o, ie, ne],
    ),
    E = _ && _.stepSeq === f ? _.events : null,
    D = (0, J.useMemo)(() => ({ seq: f, events: E ?? ee }), [E, ee, f]),
    oe = i?.phase ?? `setup`,
    se = i?.actorSeats ?? ``,
    O = (0, J.useMemo)(() => (se ? se.split(`,`) : []), [se]),
    k = i?.turnSeat || null,
    ce = e.connectionStatus === `connected`,
    le = s && ce && o !== null && O.includes(o),
    ue = s && o !== null && k === o,
    A = i?.owed ?? `{}`,
    de = (0, J.useMemo)(() => Ar(A, {}), [A]),
    fe = i?.victims ?? ``,
    j = (0, J.useMemo)(() => (fe ? fe.split(`,`) : []), [fe]),
    pe = (0, J.useMemo)(() => _?.hand ?? d(), [_?.hand]),
    me = (0, J.useMemo)(() => _?.dev ?? [], [_?.dev]),
    he = i?.bank ?? `{}`,
    ge = (0, J.useMemo)(() => ({ ...d(), ...Ar(he, {}) }), [he]),
    _e = i?.trade ?? ``,
    ve = (0, J.useMemo)(() => Ar(_e, null), [_e]),
    ye = i?.dice1 ?? 0,
    be = i?.dice2 ?? 0,
    xe = (0, J.useMemo)(() => [ye, be], [ye, be]),
    Se = (0, J.useCallback)((e) => a(e), [a]),
    Ce = i?.bots,
    M = Ce?.length ?? 0,
    N = (0, J.useMemo)(() => Array.from(Ce ?? []), [Ce, M]),
    P = (0, J.useCallback)(() => a({ type: `ADD_BOT` }), [a]),
    F = (0, J.useCallback)((e) => a({ type: `REMOVE_BOT`, index: e }), [a]);
  return {
    ...e,
    mySeat: o,
    board: y,
    pieces: S,
    seats: T,
    step: D,
    phase: oe,
    actors: O,
    turnSeat: k,
    isMyMove: le,
    isMyTurn: ue,
    owed: de,
    victims: j,
    hand: pe,
    dev: me,
    bank: ge,
    offer: ve,
    dice: xe,
    act: Se,
    bots: N,
    addBot: P,
    removeBot: F,
    robber: i?.robber ?? -1,
    setupSettlement: i?.setupSettlement ?? -1,
    freeRoads: i?.freeRoads ?? 0,
    devPlayed: i?.devPlayed ?? !1,
    devDeck: i?.devDeck ?? 0,
    round: i?.round ?? 0,
    turnSecondsLeft: (i?.secondsLeft ?? -1) >= 0 ? i.secondsLeft : null,
    settings: {
      turnSeconds: i?.turnSeconds ?? p.turnSeconds,
      victoryPoints: i?.victoryPoints ?? p.victoryPoints,
      look: i?.look === `classic` ? `classic` : `pixel`,
    },
  };
}
var Mr = { fill: !0, resolution: `device`, maxRatio: 2, backgroundColor: `#0f3d5e` },
  Nr = 500,
  Pr = 5;
function Fr(e, t) {
  let n = ((t) => e.seats.find((e) => e.seat === t)?.name ?? `người chơi`)(e.turnSeat);
  if (e.matchStatus !== `playing`) return ``;
  if (t > 0) return `Ra 7: chọn ${t} tài nguyên để bỏ`;
  if (!e.isMyMove)
    switch (e.phase) {
      case `setup`:
        return `${n} đang chọn chỗ đặt nhà`;
      case `roll`:
        return `${n} đang đổ xúc xắc`;
      case `discard`:
        return `Đang chờ mọi người bỏ tài nguyên`;
      case `robber`:
        return `${n} đang dời cướp`;
      case `steal`:
        return `${n} đang chọn người để cướp`;
      case `main`:
        return e.offer ? `` : `${n} đang xây dựng`;
      default:
        return ``;
    }
  switch (e.phase) {
    case `setup`:
      return e.setupSettlement < 0
        ? `Chạm một góc để đặt nhà`
        : `Chạm một cạnh sát nhà vừa đặt để làm đường`;
    case `roll`:
      return !e.devPlayed && e.dev.some((e) => e.card === `knight` && e.ready)
        ? `Ném hoặc chạm xúc xắc để đổ, hoặc dùng Hiệp sĩ trước (chồng thẻ tím)`
        : `Ném hoặc chạm xúc xắc để đổ`;
    case `robber`:
      return `Chạm một ô để dời cướp`;
    case `steal`:
      return `Bấm Cướp trên thẻ người bạn muốn cướp`;
    case `main`:
      return e.freeRoads > 0
        ? `Đặt ${e.freeRoads} đường miễn phí (Bỏ qua nếu không cần)`
        : e.offer
          ? `Đang chờ mọi người trả lời lời mời trao đổi`
          : `Xây, trao đổi, xong thì kết thúc lượt`;
    default:
      return ``;
  }
}
function Ir({ player: t, onHome: r }) {
  let i = jr(),
    [a] = (0, J.useState)(D),
    o = k(Cr, wr),
    { insets: d, bottomRef: f } = fe(),
    [p, m] = (0, J.useState)({ top: 0, left: 0 }),
    g = (0, J.useCallback)((e) => m((t) => (t.top === e.top && t.left === e.left ? t : e)), []),
    [_, v] = (0, J.useState)(!1),
    [x, re] = (0, J.useState)(null),
    ae = (0, J.useRef)(void 0),
    w = (0, J.useCallback)((e) => {
      if ((window.clearTimeout(ae.current), e)) {
        re(`rising`);
        return;
      }
      (re((e) => (e === `rising` ? `arrive` : e)),
        (ae.current = window.setTimeout(() => re(null), 1400)));
    }, []);
  (0, J.useEffect)(() => () => window.clearTimeout(ae.current), []);
  let [T, E] = (0, J.useState)(null),
    [oe, se] = (0, J.useState)(null),
    [O, ce] = (0, J.useState)({}),
    [ue] = (0, J.useState)(Lt),
    [A] = (0, J.useState)(Rt),
    pe = i.matchStatus === `won`,
    {
      showResult: me,
      showLobby: he,
      peeking: ge,
      covered: _e,
      dismissResult: ve,
      peek: ye,
      showResultAgain: be,
    } = j(i, { hold: _, delayMs: pe ? Nr : 0 }),
    xe = (0, J.useMemo)(() => Te(i), [i]),
    Ce = S(i.chat.messages),
    M = (i.matchStatus === `playing` || (pe && !he)) && i.board !== null,
    {
      phase: N,
      isMyMove: P,
      mySeat: F,
      pieces: I,
      setupSettlement: we,
      freeRoads: L,
      hand: De,
      robber: Oe,
    } = i,
    R = F && N === `discard` ? (i.owed[F] ?? 0) : 0,
    [ke, Ae] = (0, J.useState)({ id: 0, text: null });
  i.feedback !== ke.text && Ae({ id: ke.id + +!!i.feedback, text: i.feedback });
  let je = (0, J.useMemo)(() => (ke.text === null ? null : { id: ke.id, text: ke.text }), [ke]),
    Me = i.offer && i.offer.from === F ? i.offer : null,
    z = (0, J.useMemo)(() => {
      if (!F || !I.vertices.length || i.matchStatus !== `playing`)
        return i.isSpectator && i.matchStatus === `playing` ? { ...Mt, hint: Fr(i, 0) } : Mt;
      let t = P && N === `main`,
        r = s(I, F),
        a = (i) => {
          let a = i === `road` ? n(I, F) : i === `settlement` ? h(I, F, !1) : y(I, F),
            o =
              r[i] >= u[i]
                ? `Hết quân`
                : c(De, e[i])
                  ? a.length
                    ? null
                    : i === `city`
                      ? `Chưa có nhà để nâng`
                      : `Không còn chỗ đặt`
                  : `Thiếu tài nguyên`;
          return { legal: a, ok: t && L === 0 && o === null, reason: o };
        },
        o = i.devDeck === 0 ? `Hết thẻ` : c(De, e.dev) ? null : `Thiếu tài nguyên`,
        d = P
          ? N === `setup`
            ? we < 0
              ? { mode: `settlement`, legal: h(I, F, !0) }
              : { mode: `road`, legal: n(I, F, we) }
            : N === `robber`
              ? { mode: `robber`, legal: l.tiles.filter((e) => e.id !== Oe).map((e) => e.id) }
              : t && L > 0
                ? { mode: `road`, legal: n(I, F) }
                : null
          : null;
      return {
        phase: N,
        forced: d,
        build: { road: a(`road`), settlement: a(`settlement`), city: a(`city`) },
        canBuild: t && L === 0,
        canBuyDev: t && L === 0 && o === null,
        devReason: o,
        canEndTurn: t,
        canSkipRoads: t && L > 0,
        canTrade: t,
        offer: Me,
        offerAnswers: Me
          ? Object.values(Me.replies).filter((e) => e.answer !== `reject`).length
          : 0,
        dev: i.dev,
        canPlayDev: P && i.isMyTurn && !i.devPlayed && (N === `roll` || N === `main`),
        owed: R,
        victims: P && N === `steal` ? i.victims : [],
        bank: i.bank,
        hint: Fr(i, R),
      };
    }, [
      L,
      De,
      P,
      Me,
      F,
      R,
      N,
      I,
      Oe,
      i.bank,
      i.dev,
      i.devDeck,
      i.devPlayed,
      i.isMyTurn,
      i.isSpectator,
      i.matchStatus,
      i.offer,
      i.seats,
      i.turnSeat,
      i.victims,
      we,
    ]),
    Ne = (0, J.useMemo)(
      () => I.vertices.flatMap((e, t) => (e ? [{ vertex: t, seat: e.seat, city: e.city }] : [])),
      [I.vertices],
    ),
    Pe = (0, J.useMemo)(
      () => I.edges.flatMap((e, t) => (e ? [{ edge: t, seat: e }] : [])),
      [I.edges],
    ),
    B = i.settings.look,
    V = `${i.roomId}:${i.state?.game ?? 0}:${B}`,
    Fe = P && N === `roll`,
    Ie = Fe && !_,
    Le = (0, J.useMemo)(() => ({ top: p.top, bottom: d.bottom, left: p.left }), [p, d.bottom]),
    [Re, ze] = (0, J.useState)(!1),
    [Be, Ve] = (0, J.useState)(null),
    [He, Ue] = (0, J.useState)(!1),
    [We, Ge] = (0, J.useState)(null),
    Ke = Be && z.build[Be].ok ? Be : null,
    qe = Re && z.canBuild,
    Je = (0, J.useMemo)(
      () =>
        M && i.board
          ? {
              matchKey: V,
              look: B,
              board: i.board,
              pieces: Ne,
              roads: Pe,
              robber: Oe,
              seats: i.seats,
              me: F,
              turnSeat: i.turnSeat,
              actors: i.actors,
              hand: De,
              devCards: i.dev.length,
              step: i.step,
              controls: z,
              canRoll: Ie,
              myRoll: Fe,
              pickFirst: a,
              feedback: je,
              seatAnchors: O,
              insets: Le,
              buildOpen: qe,
              armed: Ke,
            }
          : null,
      [
        O,
        Ke,
        Ie,
        z,
        Fe,
        je,
        De,
        M,
        B,
        V,
        F,
        a,
        Ne,
        Pe,
        Oe,
        i.actors,
        i.board,
        qe,
        i.dev.length,
        i.seats,
        i.step,
        i.turnSeat,
        Le,
      ],
    ),
    { act: H } = i,
    Ye = i.state?.winner || null,
    Xe = i.mySeat,
    Ze = (0, J.useCallback)(
      (e, t) => {
        (o(e, t), e === `win` && D() && Xe && le(Ye === Xe ? `win` : `loss`));
      },
      [o, Ye, Xe],
    ),
    Qe = (0, J.useCallback)((e) => H(e), [H]),
    [$e, et] = (0, J.useState)(!1),
    [tt, nt] = (0, J.useState)(null),
    rt = (0, J.useCallback)(() => {
      (ze(!1), et(!0));
    }, []),
    it = (0, J.useCallback)(() => {
      (o(Ke ? `tap` : Re ? `close` : `open`), Ue(!1), Ge(null), Ke ? Ve(null) : ze((e) => !e));
    }, [Ke, Re, o]),
    at = (0, J.useCallback)(() => {
      (o(`snap`, { rate: 0.7 }), Ve(null), H({ type: `SKIP_ROADS` }));
    }, [H, o]),
    ot = (0, J.useCallback)(() => {
      (o(`snap`, { rate: 0.7 }), Ve(null), ze(!1), H({ type: `END_TURN` }));
    }, [H, o]),
    [st, ct] = (0, J.useState)(!1),
    lt = Math.max(0, ...i.seats.map((e) => e.points)),
    U = Ee(yn, {
      on: M && i.matchStatus === `playing`,
      intensity: bn(lt, i.settings.victoryPoints),
      muffle: st ? 0.65 : 0,
    }),
    ut = (0, J.useCallback)(
      (e) => {
        e === `duck` ? U.current?.duck(0.7, 1.2) : ct(e === `storm`);
      },
      [U],
    ),
    dt = (0, J.useCallback)(() => {
      (ze(!1), Ge(null), Ue((e) => !e));
    }, []),
    ft = (0, J.useMemo)(
      () => ({
        onSound: Ze,
        onAction: Qe,
        onBusy: v,
        onShown: ue.set,
        onBuildMenu: ze,
        onArm: Ve,
        onDevCards: dt,
        onMusic: ut,
        onRise: w,
        onTurnSign: E,
        onWinSign: se,
        onSeatNote: A.push,
        onRollHint: nt,
      }),
      [A, Qe, dt, ut, w, Ze, ue],
    );
  ($e && !z.canTrade && et(!1),
    Re && !z.canBuild && ze(!1),
    Be && !Ke && Ve(null),
    He && (_ || !M || !z.dev.length) && Ue(!1),
    We && !z.canPlayDev && Ge(null));
  let pt = He || We !== null,
    W = i.offer,
    G = (0, J.useRef)({ id: 0, answers: 0 });
  (0, J.useEffect)(() => {
    let e = W ? Object.keys(W.replies).length : 0,
      t = G.current;
    (W && W.id !== t.id && W.from !== F
      ? o(`offer`)
      : W && W.id === t.id && W.from === F && e > t.answers && o(`reply`),
      (G.current = { id: W?.id ?? t.id, answers: e }));
  }, [F, W, o]);
  let mt = !(!i.isSpectator || F),
    ht = M && W && (mt || (F && W.from !== F)) && i.matchStatus === `playing` ? W : null;
  return (
    Se(P && !_ ? i.turnSecondsLeft : null, Pr, Pr),
    (0, Y.jsx)(ee, {
      session: i,
      player: t,
      onHome: r,
      rosterInCanvas: !0,
      dockRoomButtons: !0,
      music: !0,
      playStatus: i.isMyTurn
        ? `Đến lượt bạn`
        : i.isSpectator
          ? `Đang xem Khai Hoang`
          : `Đang chơi Khai Hoang`,
      settings: (0, Y.jsx)(b, { session: i }),
      guide: (0, Y.jsx)(wt, { victoryPoints: i.settings.victoryPoints }),
      canvas: (0, Y.jsxs)(`div`, {
        className: `kh-theme kh-stage`,
        children: [
          (0, Y.jsx)(de, {
            createScene: vr,
            handlers: ft,
            view: Je,
            size: Mr,
            pixelArt: !1,
            className: `kh-board`,
            label: `Bàn Khai Hoang`,
          }),
          (0, Y.jsxs)(`div`, {
            className: `kh-overlays`,
            "data-intro": x ?? void 0,
            children: [
              M &&
                (0, Y.jsx)(Jt, {
                  session: xe,
                  shownStore: ue,
                  noteStore: A,
                  showShown: _,
                  bubbles: he ? null : Ce,
                  onAnchors: ce,
                  onInsets: g,
                  dimmed: _e,
                }),
              tt &&
                (0, Y.jsx)(`div`, {
                  className: `kh-roll-hint`,
                  style: { left: tt.x, top: tt.y, width: tt.w, height: tt.h },
                  "aria-hidden": `true`,
                }),
              T &&
                (0, Y.jsx)(
                  `div`,
                  {
                    className: `kh-turn-sign`,
                    style: { "--seat-color": T.color, left: T.x, top: p.top + 10 },
                    onAnimationEnd: () => E((e) => (e?.id === T.id ? null : e)),
                    role: `status`,
                    children: T.text,
                  },
                  T.id,
                ),
              oe && M && !_e && !ge && (0, Y.jsx)(Tr, { sign: oe }),
              ht &&
                !_e &&
                (0, Y.jsx)(
                  pn,
                  {
                    session: i,
                    offer: ht,
                    watching: mt,
                    clock: i.seats.find((e) => e.seat === ht.from)?.bot
                      ? { drainMs: 1e4 }
                      : i.turnSecondsLeft !== null && i.settings.turnSeconds
                        ? { left: i.turnSecondsLeft, total: i.settings.turnSeconds }
                        : null,
                    at:
                      p.left > 0
                        ? { bottom: d.bottom + 10, maxHeight: `calc(100% - ${d.bottom + 20}px)` }
                        : { top: p.top + 10, maxHeight: `calc(100% - ${p.top + d.bottom + 24}px)` },
                    onSound: Ze,
                  },
                  ht.id,
                ),
              $e &&
                z.canTrade &&
                (0, Y.jsx)(un, { session: i, onSound: Ze, onClose: () => et(!1) }),
              He &&
                !_ &&
                !R &&
                (0, Y.jsx)(tn, {
                  controls: z,
                  onSound: Ze,
                  act: H,
                  onPick: Ge,
                  onClose: () => Ue(!1),
                }),
              We &&
                !_ &&
                !R &&
                (0, Y.jsx)(
                  $t,
                  { kind: We, bank: z.bank, onSound: Ze, act: H, onClose: () => Ge(null) },
                  We,
                ),
              R > 0 && !_ && !_e && (0, Y.jsx)(Qt, { hand: De, owed: R, onSound: Ze, act: H }),
              me && (0, Y.jsx)(C, { result: Yt(i), onNext: ve, onViewBoard: ye }),
              he && (0, Y.jsx)(Lr, { session: i, bubbles: Ce }),
              (0, Y.jsx)(ie, {
                dockRef: f,
                className: `kh-bottom`,
                children: i.isSpectator
                  ? (0, Y.jsx)(ne, { session: i, onShowResult: ge ? be : null })
                  : (0, Y.jsxs)(Y.Fragment, {
                      children: [
                        M &&
                          i.matchStatus === `playing` &&
                          F &&
                          (0, Y.jsx)(At, {
                            controls: z,
                            busy: _,
                            buildOpen: qe,
                            armed: Ke,
                            panelOpen: pt,
                            onBuild: it,
                            onTrade: rt,
                            onEnd: ot,
                            onSkip: at,
                          }),
                        ge &&
                          (0, Y.jsx)(`span`, {
                            children: (0, Y.jsx)(te, { className: `btn game-btn`, onClick: be }),
                          }),
                      ],
                    }),
              }),
            ],
          }),
        ],
      }),
    })
  );
}
function Lr({ session: e, bubbles: t }) {
  let [n, r] = (0, J.useState)(null),
    i = (0, J.useCallback)(() => r(null), []),
    a = !!(e.sessionId && e.sessionId === e.ownerSessionId) && e.matchStatus !== `playing`,
    o = e.players.length + e.bots.length,
    s = e.bots.map((t, n) => ({
      id: `bot:${t}`,
      name: t,
      avatar: jt(t),
      status: { label: `Máy` },
      ...(a
        ? {
            onSelect: (t) =>
              r({
                anchor: t,
                items: [
                  { label: `Bỏ máy`, icon: je, tone: `danger`, onPick: () => e.removeBot(n) },
                ],
              }),
          }
        : {}),
    }));
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(ue, {
        session: e,
        bubbles: t,
        startBlockedReason: o < 3 ? `Cần ít nhất 3 người: chạm một chỗ trống để thêm máy.` : null,
        extraEntries: s,
        ...(a && o < 4
          ? {
              onEmptySelect: (t) =>
                r({ anchor: t, items: [{ label: `Thêm máy`, icon: Ae, onPick: e.addBot }] }),
            }
          : {}),
      }),
      n && a && (0, Y.jsx)(Me, { anchor: n.anchor, items: n.items, onClose: i }),
    ],
  });
}
export { Ir as default };
