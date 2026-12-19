import {
  $i as e,
  B as t,
  Bi as n,
  Hi as r,
  Ki as i,
  Li as a,
  Qi as o,
  Ri as s,
  Ui as c,
  Vi as l,
  Wi as u,
  Xi as d,
  Zi as f,
  zi as p,
} from "./dist-BHXiPZMe.js";
import { z as m } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as h,
  T as g,
  i as _,
  n as v,
  r as ee,
  t as te,
  w as ne,
} from "./useGameSession-BmMjMxGP.js";
import { t as y } from "./react-Cvdyeg_0.js";
import { t as re } from "./jsx-runtime-NZYk81nU.js";
import {
  _ as ie,
  a as b,
  c as x,
  d as S,
  f as C,
  g as ae,
  h as w,
  i as T,
  l as E,
  m as oe,
  o as se,
  p as ce,
  s as le,
  t as D,
  u as ue,
  v as de,
  y as fe,
} from "./daoChinhArt-BWktG53T.js";
import { n as pe } from "./Modal-D1yP-8ds.js";
import { at as me, en as O, et as k, q as he, st as ge } from "./index-CZ_B3WAM.js";
import { t as _e } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as A } from "./phaser.esm-CTbIuaw5.js";
import { t as ve } from "./PhaserCanvas-Kxp5X29a.js";
import { t as j } from "./useOverlayInsets-K-HKllx1.js";
import { t as ye } from "./useResultPanel-DC9PQ5a_.js";
import { t as M } from "./TableSeatCard-0CEO3fIC.js";
import { r as N } from "./useAwaySeconds-BYcLI_30.js";
import { t as be } from "./fonts-CL3vIUaA.js";
import { i as P, n as F, r as xe, s as Se } from "./boardFx-BKhpmnDw.js";
import { n as Ce, r as I, t as we } from "./sceneFx-CLnYWPzj.js";
import { t as Te } from "./tableSeat-BybRhx9h.js";
import { t as Ee } from "./turnSound-DQ8asRmF.js";
import { a as De, c as L, d as Oe, n as R, o as z, r as ke, u as B } from "./synthKit-BOeSF1tX.js";
import { t as V } from "./baiBipSynth-CkLJPNEL.js";
/* empty css                    */ import { t as Ae } from "./finishedMatch-RHCyBnOf.js";
import { t as je } from "./screenShake-Beo0oKDx.js";
import { n as Me, t as Ne } from "./bot-remove-Ck0P3hOJ.js";
import { t as Pe } from "./SeatMenu-t-WeDp9k.js";
import {
  a as H,
  c as Fe,
  d as Ie,
  f as Le,
  h as Re,
  i as ze,
  l as Be,
  m as Ve,
  n as He,
  o as Ue,
  p as U,
  r as We,
  s as Ge,
  t as Ke,
  u as qe,
} from "./DaoChinh-cNTg-n3V.js";
var W = y(),
  G = re(),
  Je = { income: ae, foreignAid: ue, coup: S, tax: b, assassinate: x, steal: le, exchange: E },
  Ye = {
    income: ``,
    foreignAid: ``,
    coup: `Chọn một người mất 1 lá`,
    tax: ``,
    assassinate: `Chọn một người mất 1 lá`,
    steal: `Lấy tối đa 2 từ một người`,
    exchange: `Rút 2 lá, rồi giữ lại số lá đang còn sống`,
  },
  Xe = { income: 1, foreignAid: 2, coup: -7, tax: 3, assassinate: -3, steal: null, exchange: null };
function Ze({ amount: e }) {
  return (0, G.jsxs)(`span`, {
    className: `dao-chinh-function-coins ${e > 0 ? `is-gain` : `is-cost`}`,
    children: [
      (0, G.jsx)(`span`, { children: e > 0 ? `+${e}` : `−${Math.abs(e)}` }),
      (0, G.jsx)(`img`, { src: de, alt: `vàng`, width: `18`, height: `18` }),
    ],
  });
}
function Qe() {
  let [e, t] = (0, W.useState)(!1),
    n = () => t(!1);
  return (0, G.jsxs)(G.Fragment, {
    children: [
      (0, G.jsx)(`div`, {
        className: `dao-chinh-action-bar`,
        children: (0, G.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn dao-chinh-function-button`,
          "aria-haspopup": `dialog`,
          "aria-controls": `dao-chinh-function-board`,
          onClick: () => t(!0),
          children: (0, G.jsx)(`span`, {
            className: `dao-chinh-function-full`,
            children: `Bảng chức năng`,
          }),
        }),
      }),
      (0, G.jsx)(pe, {
        id: `dao-chinh-function-board`,
        open: e,
        onClose: n,
        label: `Bảng chức năng Đảo Chính`,
        title: `Bảng chức năng`,
        size: `lg`,
        footerOnlyCloses: !0,
        footer: (0, G.jsx)(`div`, {
          className: `modal-actions modal-actions--single`,
          children: (0, G.jsx)(`button`, {
            type: `button`,
            className: `btn btn--primary`,
            onClick: n,
            children: `Đóng`,
          }),
        }),
        children: (0, G.jsxs)(`div`, {
          className: `dao-chinh-function-grid`,
          children: [
            (0, G.jsxs)(`div`, {
              className: `dao-chinh-function-head`,
              "aria-hidden": `true`,
              children: [
                (0, G.jsx)(`span`, { children: `Biểu tượng` }),
                (0, G.jsx)(`span`, { children: `Tên` }),
                (0, G.jsx)(`span`, { children: `Chức năng` }),
                (0, G.jsx)(`span`, { children: `Bị chặn bởi` }),
              ],
            }),
            (0, G.jsx)(`div`, {
              className: `dao-chinh-function-list`,
              role: `list`,
              children: r.map((e) => {
                let t = p[e],
                  n = s[e],
                  r = Xe[e];
                return (0, G.jsxs)(
                  `article`,
                  {
                    className: `dao-chinh-function-item`,
                    role: `listitem`,
                    "aria-label": c[e],
                    children: [
                      (0, G.jsx)(`img`, {
                        className: `dao-chinh-function-icon`,
                        src: Je[e],
                        alt: `Biểu tượng ${c[e]}`,
                        width: `40`,
                        height: `40`,
                      }),
                      (0, G.jsx)(`div`, {
                        className: `dao-chinh-function-name`,
                        children: (0, G.jsxs)(`strong`, {
                          children: [
                            c[e],
                            t &&
                              (0, G.jsxs)(G.Fragment, {
                                children: [
                                  ` `,
                                  (0, G.jsxs)(`span`, {
                                    className: `dao-chinh-function-source`,
                                    children: [`(`, U(t), `)`],
                                  }),
                                ],
                              }),
                          ],
                        }),
                      }),
                      (0, G.jsxs)(`span`, {
                        className: `dao-chinh-function-effect`,
                        children: [
                          r !== null && (0, G.jsx)(Ze, { amount: r }),
                          e === `steal`
                            ? (0, G.jsxs)(`span`, {
                                children: [
                                  `Lấy tối đa 2 `,
                                  (0, G.jsx)(`img`, {
                                    className: `dao-chinh-function-coin-inline`,
                                    src: de,
                                    alt: `vàng`,
                                    width: `18`,
                                    height: `18`,
                                  }),
                                  ` từ một người`,
                                ],
                              })
                            : Ye[e],
                        ],
                      }),
                      n.length > 0 &&
                        (0, G.jsxs)(`span`, {
                          className: `dao-chinh-function-blockers`,
                          children: [
                            (0, G.jsx)(`span`, {
                              className: `dao-chinh-function-blocker-label`,
                              children: `Chặn bởi:`,
                            }),
                            ` `,
                            n.map(U).join(` / `),
                          ],
                        }),
                    ],
                  },
                  e,
                );
              }),
            }),
          ],
        }),
      }),
    ],
  });
}
var $e = `#ffd166`;
function et(e, t) {
  if (e.matchStatus !== `playing` || !e.settled) return !1;
  switch (e.phase) {
    case `turn`:
    case `exchange`:
      return t === e.turnSeat;
    case `lose`:
      return t === e.loser;
    case `react`:
    case `block`:
    case `blockReact`:
      return e.waiting.includes(t);
    default:
      return !1;
  }
}
function tt(e, t, n) {
  let r = e.state?.players?.[n];
  return r && !r.alive
    ? `Bị loại`
    : e.passed.includes(t)
      ? `✓ Cho qua`
      : (e.phase === `react` || e.phase === `blockReact` || e.phase === `block`) &&
          e.waiting.includes(t)
        ? `Đang cân nhắc…`
        : ``;
}
function nt(e, t, n) {
  let [r, i] = (0, W.useState)(e);
  return (t && !n(r, e) && i(e), t ? e : r);
}
var rt = (e, t) =>
  Object.keys(e).length === Object.keys(t).length &&
  Object.entries(e).every(([e, n]) => t[e] === n);
function it({ session: e, anchors: t, bubbles: n, onAim: r }) {
  let i = N(e.players, e.matchStatus),
    a = e.secondsLeft,
    o = e.secondsTotal,
    s = e.phase === `reveal` || (e.settled && (e.mustLose || e.mustKeep)),
    c = e.settled && e.reacting,
    l = [e.turnSeat, e.target, e.phase === `blockReact` ? e.blocker : null],
    u = h(),
    d = nt(
      Object.fromEntries(
        e.players.flatMap((t) => (t.seat ? [[t.seat, tt(e, t.seat, t.sessionId)]] : [])),
      ),
      e.settled,
      rt,
    );
  return (0, G.jsx)(`div`, {
    className: `dao-chinh-seats`,
    children: t.map((t) => {
      let f = e.players.find((e) => e.seat === t.seat);
      if (!f) return null;
      let p = e.state?.players?.[f.sessionId],
        m = et(e, t.seat),
        h = p?.alive ?? !0,
        g = !!e.aiming && h && t.seat !== e.mySeat,
        _ = m && (e.phase === `turn` || e.phase === `exchange`) && !s,
        v = (0, G.jsx)(M, {
          player: f,
          isYou: f.sessionId === e.sessionId,
          active: m || t.seat === e.turnSeat,
          color: $e,
          detail: d[t.seat] || null,
          timer:
            m && a !== null && o > 0
              ? { left: a, total: o, turn: (e.state?.revision ?? 0) * 10 + Number(t.seat) }
              : null,
          bubble: n?.[f.sessionId] ?? null,
          awaySeconds: i[f.sessionId] ?? null,
          onOpen: g || Ie(f.sessionId) ? null : u(f),
        });
      return (0, G.jsx)(
        `div`,
        {
          className: `dao-chinh-seat`,
          "data-place": t.place,
          "data-out": !h || void 0,
          "data-dim": s || void 0,
          "data-aim": g || void 0,
          "data-turn": _ || void 0,
          "data-aside": (c && t.seat !== e.mySeat && !l.includes(t.seat)) || void 0,
          "data-passed": e.passed.includes(t.seat) || void 0,
          style: { left: t.x, top: t.y, maxWidth: t.maxWidth },
          children: g
            ? (0, G.jsx)(`button`, {
                type: `button`,
                className: `dao-chinh-aim`,
                onClick: () => r(t.seat),
                "aria-label": `Nhắm vào ${f.name}`,
                children: v,
              })
            : v,
        },
        t.seat,
      );
    }),
  });
}
var at = `#7cc7ff`,
  ot = `#ffd166`;
function st(e) {
  let t = c[e.move];
  return e.blockRole
    ? { title: `Chặn!`, doing: U(e.blockRole), effect: `Chặn ${t}`, color: at }
    : e.role
      ? { title: U(e.role), doing: t, effect: D[e.move], color: Le(e.role) }
      : { title: t, doing: null, effect: D[e.move], color: ot };
}
function ct({ session: e, anchor: t, onChallenge: n, onPass: r, onBlock: i, onHover: a }) {
  if (!t) return null;
  let { title: o, doing: s, effect: c, color: l } = st(t),
    u = e.phase === `reveal` || e.phase === `lose`,
    d = (e) =>
      (0, G.jsxs)(
        `div`,
        {
          className: `dao-chinh-claim`,
          "data-side": t.side ? !0 : void 0,
          "data-hidden": u || void 0,
          style: { "--claim-color": l, ...e },
          children: [
            (0, G.jsx)(`strong`, { className: `dao-chinh-claim-title`, children: o }),
            s && (0, G.jsx)(`span`, { className: `dao-chinh-claim-doing`, children: s }),
            (0, G.jsx)(`span`, { className: `dao-chinh-claim-effect`, children: c }),
          ],
        },
        `${t.move}:${t.role}:${t.blockRole}`,
      ),
    f =
      e.reacting &&
      !u &&
      (0, G.jsxs)(`div`, {
        className: `dao-chinh-answer`,
        children: [
          e.canChallenge &&
            (0, G.jsx)(`button`, {
              type: `button`,
              className: `dao-chinh-answer-doubt`,
              onClick: n,
              onPointerEnter: a,
              children: `Nghi ngờ!`,
            }),
          (0, G.jsx)(`button`, {
            type: `button`,
            className: `dao-chinh-answer-pass`,
            onClick: r,
            onPointerEnter: a,
            children: `Cho qua`,
          }),
          e.blockRoles.map((e) =>
            (0, G.jsxs)(
              `button`,
              {
                type: `button`,
                className: `dao-chinh-answer-block`,
                onClick: () => i(e),
                onPointerEnter: a,
                "aria-label": `Chặn bằng ${U(e)}`,
                title: `Chặn bằng ${U(e)}`,
                style: { "--claim-color": Le(e) },
                children: [
                  (0, G.jsx)(`img`, { src: T[e], alt: ``, width: 22, height: 22 }),
                  `Chặn`,
                ],
              },
              e,
            ),
          ),
        ],
      }),
    p = t.y + t.h / 2;
  return t.side
    ? (0, G.jsxs)(G.Fragment, {
        children: [
          d({ left: t.x + t.w / 2 + t.side.gap, top: t.y, width: t.side.w }),
          f &&
            (0, G.jsx)(`div`, {
              className: `dao-chinh-claim-column`,
              style: { left: t.x, top: p + 12 },
              children: f,
            }),
        ],
      })
    : (0, G.jsxs)(`div`, {
        className: `dao-chinh-claim-column`,
        style: { left: t.x, top: p + 8 },
        children: [d(), f],
      });
}
function lt({ session: e }) {
  let t = nt(qe(e), e.settled, (e, t) => e === t),
    n = e.introducing ? qe(e) : t;
  return n
    ? (0, G.jsx)(`p`, { className: `game-play-status-sr-only`, role: `status`, children: n })
    : null;
}
var ut = { fill: !0, backgroundColor: `#170a08` },
  K = 28,
  q = 42 / 28,
  J = `dao-chinh:back`,
  dt = `dao-chinh:coin`,
  Y = `dao-chinh:glow`,
  ft = `dao-chinh:spotlight`,
  X = (e) => `dao-chinh:${e}`,
  pt = (e) => (e.role ? X(e.role) : J),
  mt = [`income`, `foreignAid`, `coup`],
  ht = [...mt, ...i],
  gt = (e) => i.includes(e),
  _t = (e) => (gt(e) ? `dao-chinh:seal-${e}` : `dao-chinh:move-${e}`),
  vt = {
    income: ae,
    foreignAid: ue,
    coup: S,
    duke: b,
    assassin: x,
    captain: le,
    ambassador: E,
    contessa: se,
  },
  yt = 17,
  bt = {
    duke: `tax`,
    assassin: `assassinate`,
    captain: `steal`,
    ambassador: `exchange`,
    contessa: null,
  },
  Z = (...[e, t, n, r, i, a, o]) => P(e, t, n, r, i, a, { depth: 66, ...o }),
  xt = 380,
  St = { words: 70, buttons: 64 },
  Ct = 220,
  wt = (e, t) => Math.round(A.Math.Clamp(Math.min((e * 0.62) / (5 * 1.18), t * 0.6), 26, 56)),
  Tt = 0.75,
  Et = { duke: ie, assassin: oe, captain: ce, ambassador: w, contessa: C },
  Q = {
    floor: 1509896,
    lamp: 16757594,
    rim: 3807760,
    rimLight: 13214282,
    felt: 5903896,
    feltLight: 8004132,
    gold: 16765286,
    red: 14692394,
    ink: 1707018,
  },
  Dt = 0.18,
  Ot = 12,
  $ = { small: 70, big: 110, huge: 140 },
  kt = {
    matchKey: ``,
    seats: [],
    cards: [],
    watching: !1,
    exchange: [],
    kept: [],
    canKeep: !1,
    canLose: !1,
    aimTargets: [],
    aiming: null,
    myTurn: !1,
    mustCoup: !1,
    myCoins: 0,
    reacting: !1,
    canChallenge: !1,
    phase: `turn`,
    turnSeat: ``,
    move: null,
    target: null,
    claim: null,
    blocker: null,
    blockRole: null,
    loser: null,
    events: [],
    winner: ``,
    intro: !1,
    celebrate: !1,
    insets: { top: 0, bottom: 0 },
    dimmed: !1,
  },
  At = class extends A.Scene {
    view = kt;
    ready = !1;
    handlers;
    frame;
    room;
    lamps = [];
    dim;
    flash;
    dark;
    shake = new je();
    heap = [];
    deckImages = [];
    seatGroups = new Map();
    hand = [];
    handCracks = [];
    handLabels = [];
    handFeel = [];
    hoveredIndex = null;
    myCoin = null;
    exchangeImages = [];
    plaque = null;
    plaqueKey = ``;
    shield = null;
    plaqueLink = null;
    shieldLink = null;
    spread = null;
    shieldKey = ``;
    revealCard = null;
    reticles = [];
    reticleKey = ``;
    spotlight = null;
    tokens = new Map();
    sealW = 0;
    hoveredToken = null;
    spotShade = null;
    spotLine = null;
    spotKey = ``;
    focusShade = null;
    focusText = null;
    focusKey = ``;
    armed = null;
    pickGlow = null;
    pickKey = ``;
    tray = null;
    middleDim = 0;
    coupGlow = null;
    drag = null;
    dragged = !1;
    introStart = -1 / 0;
    feltTap = { at: -1 / 0, x: 0, y: 0 };
    shown = new Map();
    myCards = [];
    playedSeq = 0;
    showEnds = 0;
    constructor(e) {
      (super(`DaoChinhScene`), (this.handlers = e));
    }
    preload() {
      (this.load.image(J, fe), this.load.image(dt, de));
      for (let e of i) this.load.image(X(e), Et[e]);
      for (let e of ht) this.load.image(_t(e), vt[e]);
    }
    create() {
      ((this.game.loop.smoothStep = !1),
        (this.room = this.add.graphics().setDepth(0)),
        Ce(this, Y),
        (this.dim = this.add
          .rectangle(0, 0, 1, 1, 328458, 1)
          .setOrigin(0)
          .setDepth(60)
          .setAlpha(0)),
        (this.flash = this.add
          .rectangle(0, 0, 1, 1, 16777215, 1)
          .setOrigin(0)
          .setDepth(58)
          .setAlpha(0)),
        (this.dark = this.add
          .rectangle(0, 0, 1, 1, 328202, 1)
          .setOrigin(0)
          .setDepth(30)
          .setAlpha(0)),
        this.scale.on(`resize`, (e) => {
          (e.width !== this.frame.width || e.height !== this.frame.height) && this.rebuild();
        }),
        (this.input.dragDistanceThreshold = 6),
        this.input.on(`pointerdown`, (e, t) => {
          this.armed && !t.includes(this.tokens.get(this.armed.token)) && this.disarm();
        }),
        this.input.on(`pointerdown`, (e, t) => {
          if (t.length > 0 || !this.view.reacting) return;
          let { x: n, y: r } = this.cameras.main.getWorldPoint(e.x, e.y);
          this.knock(n, r);
          let i = this.feltTap;
          this.time.now - i.at < xt && Math.hypot(n - i.x, r - i.y) < 60
            ? ((this.feltTap = { at: -1 / 0, x: 0, y: 0 }), this.handlers.onPass())
            : (this.feltTap = { at: this.time.now, x: n, y: r });
        }));
      let e = () => {
        !document.hidden && this.ready && this.rebuild();
      };
      (document.addEventListener(`visibilitychange`, e),
        this.events.once(A.Scenes.Events.DESTROY, () =>
          document.removeEventListener(`visibilitychange`, e),
        ),
        (this.ready = !0),
        this.rebuild());
    }
    update(e, t) {
      if (!this.ready || this.tweens.paused) return;
      let n = this.shake.update(t / 1e3);
      (this.cameras.main.setScroll(-n.x, -n.y), this.feelHand(t, !O()), this.feelTokens(!O()));
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), !this.ready)) return;
      if (e.intro && !t.intro && e.matchKey) {
        ((this.introStart = this.time.now), this.rebuild());
        return;
      }
      if (
        e.matchKey !== t.matchKey ||
        e.watching !== t.watching ||
        e.seats.length !== t.seats.length ||
        (e.matchKey && e.cards.length !== this.hand.length) ||
        e.insets.top !== t.insets.top ||
        e.insets.bottom !== t.insets.bottom
      ) {
        this.rebuild();
        return;
      }
      let n = e.events.filter((e) => e.seq > this.playedSeq);
      (n.length && this.queue(n),
        this.idle() && !this.introducing() && this.settle(),
        this.syncInteractive(),
        e.celebrate &&
          !t.celebrate &&
          !O() &&
          this.time.delayedCall(Math.max(0, this.showEnds - this.time.now) * 0.4, () =>
            xe(this, this.frame.stage),
          ),
        e.dimmed !== t.dimmed && this.renderDim(!0));
    }
    idle() {
      return this.time.now >= this.showEnds - 1;
    }
    computeFrame() {
      let { width: e, height: t } = this.scale.gameSize,
        { insets: n } = this.view,
        r = n.top + 6,
        i = t - n.bottom - 6,
        a = Math.max(220, i - r),
        o = Math.max(0.6, Math.min(e, a) / 480),
        s = K * A.Math.Clamp(Math.floor(Math.min(e / 5.2, (a * 0.25) / q) / K), 2, 5),
        c = Math.max(28, 30 * o),
        l = i - (s * q) / 2 - c,
        u = l - (s * q) / 2 - s * Dt - 14,
        d = (r + u) / 2 + 10,
        f = u - r,
        p = { x0: 8, x1: e - 8, y0: r, y1: l + s * q * 0.22, cx: e / 2, cy: 0 };
      p.cy = (p.y0 + p.y1) / 2;
      let m = Math.max(K, Math.round(Math.min(s * 0.5, (f * 0.16) / q) / (K / 2)) * (K / 2)),
        h = Math.max(56, Math.min(s, Math.round((f * 0.3) / q / K) * K)),
        g = Math.max(14, Math.round(m * 0.42)),
        _ = p.x1 - p.x0 < f * 1.1,
        v = Math.max(g * 6.6, m * 2.3),
        ee = h / 2 + 12 + v / 2,
        te = !_ || p.x1 - p.x0 >= 2 * ee + v + 16,
        ne = 14 * o,
        y = Ct,
        re = h / 2 + ne + y + 18 * o + v / 2,
        ie = !_ && p.x1 - p.x0 >= 2 * re + v + 160 ? { gap: ne, w: y } : null,
        b = ie ? re : te ? (_ ? ee : Math.max(h * 0.5, 90 * o) + v / 2 + 12) : h * 0.75,
        x = { x: p.cx, y: te ? (_ ? d - h * 0.25 : d) : d - h * 0.35 },
        S = h * q,
        C = l - (s * q) / 2 - s * Dt - 8 * o - wt(e, s),
        ae = St.buttons + (ie ? 0 : St.words),
        w = x.y + S / 2 + ae - C,
        T = r + 48 + m * q;
      w > 0 && (x.y -= Math.max(0, Math.min(w, x.y - S / 2 - T)));
      let E = te ? x.y + h * 0.25 : x.y + (h * q) / 2 + g * 1.6;
      return {
        width: e,
        height: t,
        board: p,
        handW: s,
        seatW: m,
        bigW: h,
        handY: l,
        plaque: x,
        side: ie,
        treasury: { x: p.cx - b, y: E },
        deck: { x: p.cx + b, y: E },
        coinW: g,
        tall: _,
        stage: { width: e, height: t, unit: o },
      };
    }
    seatPoint(e) {
      let { board: t, seatW: n, stage: r } = this.frame,
        i = this.view.seats.length - 1,
        a = n * q,
        o = Math.max(8, 12 * r.unit),
        s = (t.x1 - t.x0) / 2 - 4 - o - n * 0.7,
        c = Math.max(
          10,
          Math.min((t.y1 - t.y0) / 2 - 2 - o - a * 0.45, t.cy - (t.y0 + 38 + a / 2)),
        ),
        l = jt(e - 1, i, this.frame.tall, s, c);
      return { x: t.cx + Math.cos(l) * s, y: t.cy + Math.sin(l) * c };
    }
    facing(e) {
      let { board: t, seatW: n } = this.frame,
        r = this.seatPoint(e),
        i = Math.atan2(this.frame.plaque.y - r.y, t.cx - r.x) + Math.PI / 2,
        a = n * 1.5,
        o = n * q,
        s = Math.abs(Math.cos(i)),
        c = Math.abs(Math.sin(i));
      return {
        angle: (i * 180) / Math.PI,
        along: { x: Math.cos(i), y: Math.sin(i) },
        half: { x: (s * a + c * o) / 2, y: (c * a + s * o) / 2 },
      };
    }
    side(e) {
      let { board: t, seatW: n } = this.frame;
      return Math.abs(e.x - t.cx) < n * 1.5 ? 0 : e.x > t.cx ? 1 : -1;
    }
    seatSpot(e) {
      let t = this.view.seats.findIndex((t) => t.seat === e);
      if (t > 0) return this.seatPoint(t);
      let { width: n, handY: r } = this.frame;
      return { x: n / 2, y: r };
    }
    purseSpot(e) {
      if (this.myCoin && this.view.seats[0]?.seat === e)
        return { x: this.myCoin.coin.x, y: this.myCoin.coin.y };
      let t = this.seatGroups.get(e);
      return t ? { x: t.coin.x, y: t.coin.y } : this.seatSpot(e);
    }
    emitSeats() {
      let e = Te(this.frame.width),
        { width: t, handY: n, handW: r } = this.frame,
        i = this.view.seats.map((i, a) => {
          if (a === 0) {
            let e = t / 2 + r * 1.07 + 10;
            return { seat: i.seat, x: e, y: n, place: `side`, maxWidth: Math.max(72, t - e - 6) };
          }
          let o = this.seatPoint(a),
            s = Math.min(t - e.w / 2 - 8, Math.max(e.w / 2 + 8, o.x)),
            { half: c } = this.facing(a);
          return this.side(o) === 0
            ? {
                seat: i.seat,
                x: Math.min(t - e.w / 2 - 8, o.x + c.x + 6 + e.w / 2),
                y: o.y - e.h / 2,
                place: `below`,
              }
            : { seat: i.seat, x: s, y: o.y + c.y * 0.75, place: `below` };
        });
      (this.handlers.onSeats?.(i), this.placePurses(i, e));
    }
    placePurses(e, t) {
      let { coinW: n } = this.frame;
      for (let r of e) {
        let e = r.place === `side` ? this.myCoin : this.seatGroups.get(r.seat);
        if (!e) continue;
        let i = e === this.myCoin ? n * 1.2 : n,
          a = (r.place === `side` ? r.y + t.h / 2 : r.y + t.h) + 4 + i / 2,
          o = r.place === `side` ? r.x + 4 + i / 2 : r.x - i * 0.4;
        (e.coin.setPosition(o, a).setDisplaySize(i, i),
          e.count.style.setTestString(`0123456789`),
          e.count
            .setPadding(0, 2, 0, 2)
            .setOrigin(0, 0.5)
            .setPosition(o + i * 0.75, a));
      }
    }
    rebuild() {
      ((this.frame = this.computeFrame()),
        this.tweens.killAll(),
        this.tweens.resumeAll(),
        this.time.removeAllEvents());
      let e = new Set([this.room, this.dim, this.flash, this.dark]);
      for (let t of [...this.children.list]) e.has(t) || t.destroy();
      ((this.lamps = []),
        (this.heap = []),
        (this.deckImages = []),
        this.seatGroups.clear(),
        (this.hand = []),
        (this.handCracks = []),
        (this.handLabels = []),
        (this.handFeel = []),
        (this.myCoin = null),
        (this.exchangeImages = []),
        (this.plaque = null),
        (this.plaqueKey = ``),
        (this.shield = null),
        (this.shieldKey = ``),
        (this.plaqueLink = null),
        (this.shieldLink = null),
        (this.spread = null),
        (this.revealCard = null),
        (this.reticles = []),
        (this.reticleKey = ``),
        (this.spotlight = null),
        this.tokens.clear(),
        (this.hoveredToken = null),
        (this.armed = null),
        (this.pickGlow = null),
        (this.pickKey = ``),
        (this.focusShade = null),
        (this.focusText = null),
        (this.focusKey = ``),
        (this.spotShade = null),
        (this.spotLine = null),
        (this.spotKey = ``),
        (this.tray = null),
        (this.middleDim = 0),
        (this.coupGlow = null),
        (this.drag = null),
        this.textures.exists(ft) && this.textures.remove(ft),
        this.flash.setAlpha(0),
        this.dark.setAlpha(0),
        this.cameras.main.setScroll(0, 0),
        (this.playedSeq = this.view.events.at(-1)?.seq ?? 0),
        (this.showEnds = 0),
        this.takeTruth(),
        this.drawRoom(),
        this.view.matchKey &&
          (this.drawMiddle(),
          this.drawSeats(),
          this.drawHand(),
          this.view.watching || this.drawControls(),
          this.settle(),
          this.introducing() && this.playIntro(this.time.now - this.introStart)),
        this.syncInteractive(),
        this.renderDim(!1),
        this.emitSeats(),
        this.emitClaim());
    }
    takeTruth() {
      this.shown.clear();
      for (let e of this.view.seats)
        this.shown.set(e.seat, { coins: e.coins, lost: [...e.lost], alive: e.alive });
      this.myCards = this.view.cards.map((e) => ({ ...e }));
    }
    shownOf(e) {
      let t = this.shown.get(e);
      return (t || ((t = { coins: 0, lost: [], alive: !0 }), this.shown.set(e, t)), t);
    }
    drawRoom() {
      let { width: e, height: t, board: n, stage: r } = this.frame,
        i = this.room.clear();
      i.fillStyle(Q.floor, 1).fillRect(0, 0, e, t);
      let a = Math.max(e, t) * 0.6;
      for (let e = 10; e >= 1; e--)
        i.fillStyle(Q.lamp, 0.016 * (11 - e)).fillEllipse(
          n.cx,
          n.cy,
          (a * 2 * e) / 10,
          (a * 1.25 * e) / 10,
        );
      if (!this.view.matchKey) return;
      let o = (n.x1 - n.x0) / 2 - 4,
        s = (n.y1 - n.y0) / 2 - 2,
        c = Math.max(8, 12 * r.unit);
      (i.fillStyle(0, 0.4).fillEllipse(n.cx, n.cy + c, o * 2 + c, s * 2 + c),
        i.fillStyle(Q.rim, 1).fillEllipse(n.cx, n.cy, o * 2, s * 2),
        i.lineStyle(2, Q.rimLight, 0.85).strokeEllipse(n.cx, n.cy, o * 2 - 4, s * 2 - 4),
        i.fillStyle(Q.felt, 1).fillEllipse(n.cx, n.cy, o * 2 - c * 2, s * 2 - c * 2),
        i
          .fillStyle(Q.feltLight, 0.5)
          .fillEllipse(n.cx, n.cy - s * 0.08, (o - c) * 1.3, (s - c) * 1.15));
      for (let e = 0; e < 36; e++) {
        let t = (e / 36) * Math.PI * 2;
        i.fillStyle(Q.gold, 0.35).fillCircle(
          n.cx + Math.cos(t) * (o - c * 1.6),
          n.cy + Math.sin(t) * (s - c * 1.6),
          1.6 * r.unit,
        );
      }
      for (let e of [-1, 1]) {
        let t = this.add
          .image(n.cx + e * o * 0.92, n.y0 + 8, Y)
          .setDepth(1)
          .setTint(Q.lamp)
          .setBlendMode(A.BlendModes.ADD)
          .setDisplaySize(o * 0.9, o * 0.9)
          .setAlpha(0.32);
        (this.lamps.push(t), O() || this.flicker(t));
      }
    }
    flicker(e) {
      this.tweens.add({
        targets: e,
        alpha: A.Math.FloatBetween(0.22, 0.38),
        duration: A.Math.Between(140, 420),
        ease: `Sine.easeInOut`,
        onComplete: () => {
          e.active && this.flicker(e);
        },
      });
    }
    renderDim(e) {
      let { width: t, height: n } = this.frame;
      for (let e of [this.dim, this.flash, this.dark])
        e.setSize(t + 40, n + 40).setPosition(-20, -20);
      this.tweens.killTweensOf(this.dim);
      let r = this.view.dimmed ? 0.35 : 0;
      e && !O()
        ? this.tweens.add({ targets: this.dim, alpha: r, duration: 300 })
        : this.dim.setAlpha(r);
    }
    label(e, t, n, r = `#1a0c0a`) {
      let { unit: i } = this.frame.stage,
        a = this.add
          .text(0, 0, e, {
            fontFamily: be,
            fontStyle: `900`,
            fontSize: `${Math.round(t * i)}px`,
            color: n,
            stroke: r,
            strokeThickness: Math.max(3, t * 0.22 * i),
            align: `center`,
            ...F,
          })
          .setOrigin(0.5);
      return (a.texture.setFilter(A.Textures.FilterMode.LINEAR), a);
    }
    drawMiddle() {
      let { treasury: e, deck: t, coinW: n, seatW: r, stage: i } = this.frame,
        a = Math.max(n * 6.6, r * 2.3),
        o = a * 0.6,
        s = e.x - a / 2,
        c = e.y - o / 2,
        l = Math.max(4, n * 0.32),
        u = Math.max(1.5, 1.5 * i.unit),
        d = this.add.graphics().setDepth(3);
      ((this.tray = d),
        d.fillStyle(0, 0.35).fillRoundedRect(s + u * 2, c + u * 3, a, o, l),
        d.fillStyle(Q.ink, 1).fillRoundedRect(s - u, c - u, a + u * 2, o + u * 2, l + u),
        d.fillStyle(11019296, 1).fillRoundedRect(s, c, a, o, l),
        d
          .fillStyle(8000532, 1)
          .fillRoundedRect(s, c + o * 0.5, a, o * 0.5, { tl: 0, tr: 0, bl: l, br: l }),
        d
          .fillStyle(Q.gold, 0.9)
          .fillRoundedRect(s + l - u, c + l - u, a - (l - u) * 2, o - (l - u) * 2, l * 0.5),
        d.fillStyle(3804170, 1).fillRoundedRect(s + l, c + l, a - l * 2, o - l * 2, l * 0.4),
        d.fillStyle(2361094, 1).fillRect(s + l, c + l, a - l * 2, l * 0.6));
      let f = 7,
        p = () => (f = (f * 16807) % 2147483647) / 2147483647,
        m = a / 2 - l - n * 0.55,
        h = o / 2 - l - n * 0.55;
      for (let t = 0; t < Ot; t++) {
        let r = t % 4,
          i = Math.floor(t / 4),
          a = e.x + (((r + 0.5 + (p() - 0.5) * 0.9) / 4) * 2 - 1) * m,
          o = e.y + (((i + 0.5 + (p() - 0.5) * 0.9) / 3) * 2 - 1) * h + l * 0.2;
        this.heap.push(
          this.add
            .image(a, o, dt)
            .setDisplaySize(n, n)
            .setAngle((p() - 0.5) * 40)
            .setDepth(4 + o * 1e-4),
        );
      }
      for (let e = 0; e < 4; e++)
        this.deckImages.push(
          this.add
            .image(t.x - e * 1.5, t.y - e * 2, J)
            .setDisplaySize(r, r * q)
            .setDepth(4 + e * 0.01),
        );
    }
    drawSeats() {
      let { seatW: e } = this.frame;
      this.view.seats.forEach((t, n) => {
        if (n === 0) return;
        let r = this.seatPoint(n),
          { angle: i, along: a, half: o } = this.facing(n),
          s = [];
        for (let t = 0; t < 2; t++) {
          let n = (0.5 - t) * e * 0.5,
            o = this.add
              .image(r.x + a.x * n, r.y + a.y * n, J)
              .setDisplaySize(e, e * q)
              .setAngle(i + (0.5 - t) * 9)
              .setDepth(6 + t * 0.01);
          s.push(o);
        }
        let c = this.side(r) === -1 ? 1 : -1,
          { coinW: l } = this.frame,
          u = r.x + c * (o.x + l * 0.45),
          d = r.y + o.y * 0.2,
          f = this.add.image(u, d, dt).setDisplaySize(l, l).setDepth(7),
          p = this.label(``, 13, `#ffe6a0`)
            .setOrigin(0.5)
            .setPosition(u, d + l * 0.95)
            .setDepth(7);
        (this.seatGroups.set(t.seat, { cards: s, cracks: [], coin: f, count: p }),
          this.paintSeat(t.seat));
      });
    }
    paintSeat(e) {
      let t = this.seatGroups.get(e);
      if (!t) return this.paintHand();
      let n = this.shownOf(e),
        { seatW: r } = this.frame;
      for (let e of t.cracks) e.destroy();
      ((t.cracks = []),
        t.cards.forEach((e, i) => {
          let a = i - (2 - n.lost.length),
            o = a >= 0 ? n.lost[a] : void 0;
          (e.setTexture(o ? X(o) : J).setDisplaySize(r, r * q),
            o ? (e.setTint(9075320), t.cracks.push(this.crack(e))) : e.clearTint());
        }),
        t.count.setText(`${n.coins}`));
      let i = n.alive ? 1 : 0.45;
      for (let e of t.cards) e.setAlpha(i);
      (t.coin.setAlpha(n.alive ? 1 : 0.3), t.count.setAlpha(n.alive ? 1 : 0.3));
    }
    crack(e) {
      let t = this.add
          .graphics()
          .setDepth(e.depth + 0.005)
          .setPosition(e.x, e.y)
          .setAngle(e.angle),
        n = e.displayWidth,
        r = e.displayHeight,
        i = Math.round(e.x * 7 + e.y * 13),
        a = () => (i = (i * 16807) % 2147483647) / 2147483647;
      t.lineStyle(Math.max(1.5, n / 30), 1707018, 0.9);
      for (let e = 0; e < 2; e++) {
        let e = [],
          i = (a() - 0.5) * n * 0.4;
        for (let t = 0; t <= 5; t++) {
          let o = -r / 2 + (r * t) / 5;
          (e.push(new A.Math.Vector2(i, o)),
            (i = A.Math.Clamp(i + (a() - 0.5) * n * 0.5, -n * 0.45, n * 0.45)));
        }
        t.strokePoints(e);
      }
      return t;
    }
    handGap() {
      return this.frame.handW * 1.14;
    }
    fitHandLabel(e) {
      e.setScale(1);
      let t = this.handGap() * 0.96;
      return (e.width > t && e.setScale(t / e.width), e);
    }
    handSlot(e) {
      let { width: t, handY: n } = this.frame,
        r = this.handGap();
      return {
        x: t / 2 + (e - (this.myCards.length - 1) / 2) * r,
        y: n,
        angle: (e - (this.myCards.length - 1) / 2) * 4,
      };
    }
    drawHand() {
      let { handW: e, handY: t, coinW: n, stage: r } = this.frame;
      if (!this.view.seats[0]) return;
      this.myCards.forEach((t, n) => {
        let i = this.handSlot(n),
          a = this.add
            .image(i.x, i.y, pt(t))
            .setDisplaySize(e, e * q)
            .setDepth(12 + n * 0.01);
        (a.setInteractive({ cursor: `default` }),
          a.on(`pointerup`, () => {
            this.view.canLose && !this.myCards[n]?.dead && this.handlers.onLose(n);
          }),
          this.hand.push(a),
          this.handCracks.push(null),
          this.handFeel.push({ hover: 0, tilt: 0, popAt: -1 / 0 }));
        let o = this.fitHandLabel(this.label(t.role ? U(t.role) : ``, 12, `#fff2d8`))
          .setDepth(12.5)
          .setPosition(i.x, i.y + (e * q) / 2 + 10 * r.unit);
        this.handLabels.push(o);
      });
      let i = this.frame.width / 2 - e * 1.2 - n,
        a = this.add
          .image(Math.max(n, i), t, dt)
          .setDisplaySize(n * 1.4, n * 1.4)
          .setDepth(12),
        o = this.label(``, 17, `#ffe6a0`)
          .setOrigin(0.5)
          .setPosition(a.x, t + n * 1.25)
          .setDepth(12);
      ((this.myCoin = { coin: a, count: o }), this.paintHand());
    }
    paintHand() {
      let { handW: e } = this.frame,
        t = this.view.seats[0];
      (this.myCards.forEach((t, n) => {
        let r = this.hand[n];
        if (!r) return;
        this.introducing() || r.setTexture(pt(t)).setDisplaySize(e, e * q);
        let i = this.handLabels[n]
          ?.setText(t.role ? U(t.role) : ``)
          .setColor(t.dead ? `#8a7a78` : `#fff2d8`);
        (i && this.fitHandLabel(i), this.handCracks[n]?.destroy(), (this.handCracks[n] = null));
        let a = this.handSlot(n);
        t.dead
          ? (r.setTint(7234144).setPosition(a.x, a.y + e * 0.12),
            (this.handCracks[n] = this.crack(r)))
          : r.clearTint();
      }),
        t && this.myCoin && this.myCoin.count.setText(`${this.shownOf(t.seat).coins}`));
    }
    feelHand(e, t) {
      let n = this.input.activePointer,
        r = this.view.canLose,
        i = null;
      if (t && n && !n.wasTouch && this.input.isOver && !this.view.watching) {
        let { x: e, y: t } = this.cameras.main.getWorldPoint(n.x, n.y);
        this.hand.forEach((n, r) => {
          let a = this.handSlot(r),
            o = (e - a.x) / n.displayWidth;
          Math.abs(o) <= 0.5 &&
            Math.abs(t - a.y) <= n.displayHeight / 2 &&
            !this.myCards[r]?.dead &&
            (i = { index: r, dx: o });
        });
      }
      let a = i;
      (a && a.index !== this.hoveredIndex && this.handlers.onHover?.(),
        (this.hoveredIndex = a?.index ?? null));
      let o = 1 - Math.exp(-e / 70),
        s = this.time.now / 1e3,
        { handW: c } = this.frame;
      this.hand.forEach((e, n) => {
        let i = this.myCards[n];
        if (!i || this.tweens.isTweening(e)) return;
        let l = this.handSlot(n),
          u = this.handFeel[n],
          d = a?.index === n;
        if (!t) {
          e.setAngle(l.angle).setScale(e.scaleX > 0 ? Math.abs(e.scaleY) : e.scaleY);
          return;
        }
        ((u.hover += (+!!d - u.hover) * o), (u.tilt += ((d ? a.dx * 14 : 0) - u.tilt) * o));
        let f = (this.time.now - u.popAt) / 1e3,
          p = f < 0.9 ? Math.exp(-f * 7) * Math.cos(f * 28) : 0,
          m = r && !i.dead ? 0.5 + 0.5 * Math.sin(s * 6) : 0;
        e.setAngle(l.angle + 0 + u.tilt + p * 6);
        let h = c / K,
          g = 1 + u.hover * 0.07 + p * 0.1;
        (e.setScale(h * g),
          e.setY(l.y + (i.dead ? c * 0.12 : 0) + 0 - u.hover * c * Dt * (r ? 1 : 0.4)),
          e.setX(l.x),
          i.dead ||
            e.setTint(
              m > 0 ? A.Display.Color.GetColor(255, 255 - m * 110, 255 - m * 110) : 16777215,
            ),
          this.handLabels[n]?.setPosition(l.x, l.y + (c * q) / 2 + 10 * this.frame.stage.unit));
      });
    }
    tokenSlots() {
      let { width: e, handW: t, handY: n, stage: r } = this.frame;
      this.sealW = wt(e, t);
      let a = this.sealW * 1.18,
        o = n - (t * q) / 2 - t * Dt - 8 * r.unit - this.sealW / 2,
        s = o - a,
        c = {};
      return (
        i.forEach((t, n) => {
          c[t] = { x: e / 2 + (n - 2) * a, y: o };
        }),
        mt.forEach((t, n) => {
          c[t] = { x: e / 2 + (n - 1) * a * 1.25, y: s };
        }),
        c
      );
    }
    drawControls() {
      let e = this.tokenSlots();
      for (let t of ht) {
        let n = e[t],
          r = this.add.image(n.x, n.y, _t(t)).setDisplaySize(this.sealW, this.sealW).setDepth(13);
        (r.setInteractive({ cursor: `pointer`, draggable: !0 }),
          r.on(`pointerover`, () => {
            ((this.hoveredToken = t), this.usable(t) && this.handlers.onHover?.());
          }),
          r.on(`pointerout`, () => {
            this.hoveredToken === t && (this.hoveredToken = null);
          }),
          this.wireDrag(
            r,
            () => (this.usable(t) ? t : null),
            () => this.tapToken(t),
          ),
          this.tokens.set(t, r));
      }
      this.view.seats.forEach((e, t) => {
        if (t === 0) return;
        let n = this.seatPoint(t),
          { half: r } = this.facing(t),
          i = this.add.zone(n.x, n.y, r.x * 2 + 16, r.y * 2 + 16).setDepth(8);
        (i.setInteractive({ cursor: `crosshair` }),
          i.on(`pointerup`, () => {
            this.view.aimTargets.includes(e.seat) && this.handlers.onAim(e.seat);
          }));
      });
      let { plaque: t, bigW: n } = this.frame,
        r = this.add.zone(t.x, t.y, n * 1.2, n * q).setDepth(25);
      (r.setInteractive({ cursor: `pointer` }),
        r.on(`pointerup`, () => {
          this.view.canChallenge && this.handlers.onChallenge();
        }));
    }
    wireDrag(e, t, n) {
      (e.on(`pointerdown`, () => {
        ((this.dragged = !1),
          console.debug(`[dc-drag] down`, e.input?.draggable, e.input?.enabled));
      }),
        e.on(`dragstart`, (e) => {
          let n = t();
          (console.debug(`[dc-drag] start`, n), n && ((this.dragged = !0), this.beginDrag(n, e)));
        }),
        e.on(`drag`, (e) => this.moveDrag(e)),
        e.on(`dragend`, (e) => this.endDrag(e)),
        e.on(`pointerup`, () => {
          (this.dragged || n(), (this.dragged = !1));
        }));
    }
    moveOf(e) {
      return gt(e) ? bt[e] : e;
    }
    usable(e) {
      let { myTurn: t, mustCoup: r, myCoins: i } = this.view,
        a = this.moveOf(e);
      return t && !!a && (!r || a === `coup`) && i >= n[a];
    }
    tapToken(e) {
      let { myTurn: t, mustCoup: r, myCoins: i } = this.view,
        a = this.tokens.get(e),
        s = this.moveOf(e);
      if (!t) return this.deny(`Chưa tới lượt bạn`, a);
      if (!s) return this.deny(`Hoàng Hậu chỉ dùng để chặn Ám sát`, a);
      if (r && s !== `coup`) return this.deny(`Từ 10 vàng bạn phải Đảo chính`, a);
      if (i < n[s]) return this.deny(`Cần ${n[s]} vàng`, a);
      if (o(s)) {
        (this.disarm(), this.press(e), this.handlers.onDeclare(s));
        return;
      }
      this.armOrUse(e, () => this.handlers.onDeclare(s));
    }
    armOrUse(e, t) {
      if (this.armed?.token === e) {
        ((this.armed = null), this.syncControls(), this.press(e), t());
        return;
      }
      ((this.armed = { token: e, commit: t }), this.handlers.onLift?.(), this.syncControls());
    }
    disarm() {
      this.armed && ((this.armed = null), this.syncControls());
    }
    tokenOf(e) {
      return ht.find((t) => this.moveOf(t) === e);
    }
    picked() {
      return this.armed?.token ?? (this.view.aiming ? this.tokenOf(this.view.aiming) : null);
    }
    syncPick() {
      let e = this.picked();
      if (
        (e ?? ``) === this.pickKey ||
        ((this.pickKey = e ?? ``), this.pickGlow?.destroy(), (this.pickGlow = null), !e)
      )
        return;
      let t = this.tokenSlots()[e],
        n = this.add
          .image(t.x, t.y - this.sealW * 0.3, Y)
          .setTint(Q.gold)
          .setBlendMode(A.BlendModes.ADD)
          .setDisplaySize(this.sealW * 2.6, this.sealW * 2.6)
          .setDepth(12.5)
          .setAlpha(0.75);
      (O() ||
        this.tweens.add({
          targets: n,
          alpha: 0.4,
          duration: 600,
          yoyo: !0,
          repeat: -1,
          ease: `Sine.easeInOut`,
        }),
        (this.pickGlow = n));
    }
    press(e) {
      let t = this.tokens.get(e);
      if (!t || O()) return;
      let n = this.sealW / yt;
      (t.setScale(n * 0.82),
        this.tweens.add({ targets: t, scale: n, duration: 280, ease: `Back.easeOut` }));
    }
    deny(e, t) {
      (this.handlers.onDeny?.(),
        Z(this, this.frame.stage, t.x, t.y - 18 * this.frame.stage.unit, e, `warn`, {
          tier: `small`,
          durationMs: 1100,
        }),
        O() || this.tweens.add({ targets: t, x: t.x + 4, duration: 50, yoyo: !0, repeat: 2 }));
    }
    dropTargets(e) {
      let { seatW: t, bigW: n, deck: r, plaque: i } = this.frame,
        a = this.moveOf(e);
      return a && o(a)
        ? this.view.seats
            .slice(1)
            .filter((e) => e.alive)
            .map((e) => ({ id: e.seat, at: this.seatSpot(e.seat), radius: t * 1.6 }))
        : a === `exchange`
          ? [{ id: `deck`, at: r, radius: t * 1.8 }]
          : [{ id: `claim`, at: i, radius: n * 1.6 }];
    }
    beginDrag(e, t) {
      this.disarm();
      let n = this.tokens.get(e),
        r = this.tokenSlots()[e];
      (n.setDepth(70),
        this.tweens.killTweensOf(n),
        O() ||
          this.tweens.add({
            targets: n,
            scale: (this.sealW / yt) * 1.35,
            angle: -8,
            duration: 140,
            ease: `Back.easeOut`,
          }),
        (this.drag = {
          token: e,
          from: r,
          line: this.add.graphics().setDepth(69),
          targets: this.dropTargets(e),
          marks: this.add.graphics().setDepth(19),
        }),
        this.handlers.onLift?.(),
        this.moveDrag(t));
    }
    dropAt(e) {
      let t = this.drag;
      if (!t) return null;
      let n = null,
        r = 1 / 0;
      for (let i of t.targets) {
        let t = Math.hypot(e.x - i.at.x, e.y - i.at.y);
        t <= i.radius * Tt && t < r && ((n = i), (r = t));
      }
      return n;
    }
    moveDrag(e) {
      let t = this.drag;
      if (!t) return;
      let n = this.cameras.main.getWorldPoint(e.x, e.y);
      this.tokens.get(t.token).setPosition(n.x, n.y);
      let r = this.dropAt(n),
        i = t.line.clear(),
        a = Math.hypot(n.x - t.from.x, n.y - t.from.y);
      i.lineStyle(3, r ? Q.gold : 12101792, r ? 0.95 : 0.5);
      for (let e = 0; e < a; e += 22) {
        let r = e / a,
          o = Math.min(a, e + 11) / a;
        i.lineBetween(
          t.from.x + (n.x - t.from.x) * r,
          t.from.y + (n.y - t.from.y) * r,
          t.from.x + (n.x - t.from.x) * o,
          t.from.y + (n.y - t.from.y) * o,
        );
      }
      let o = t.marks.clear(),
        s = 1 + Math.sin(this.time.now / 120) * 0.06;
      for (let e of t.targets) {
        let t = r === e;
        (o.lineStyle(t ? 4 : 2, t ? Q.gold : 16770720, t ? 1 : 0.45),
          o.strokeCircle(e.at.x, e.at.y, e.radius * (t ? Tt * s : Tt)));
      }
    }
    endDrag(e) {
      let t = this.drag;
      if (!t) return;
      let n = this.cameras.main.getWorldPoint(e.x, e.y),
        r = this.dropAt(n);
      ((this.drag = null), t.line.destroy(), t.marks.destroy());
      let { token: i } = t,
        a = this.tokens.get(i);
      if (
        (this.tweens.killTweensOf(a),
        this.tweens.add({
          targets: a,
          x: t.from.x,
          y: t.from.y,
          scale: this.sealW / yt,
          angle: 0,
          duration: r ? 220 : 420,
          ease: r ? `Cubic.easeOut` : `Back.easeOut`,
          onComplete: () => a.setDepth(13),
        }),
        !r)
      )
        return this.handlers.onDeny?.();
      let s = this.moveOf(i);
      this.handlers.onDeclare(s, o(s) ? r.id : void 0);
    }
    knock(e, t) {
      if (O()) return;
      let n = this.add
        .circle(e, t, 10 * this.frame.stage.unit)
        .setStrokeStyle(2, 14217424, 0.8)
        .setDepth(60);
      this.tweens.add({
        targets: n,
        scale: 2.4,
        alpha: 0,
        duration: 380,
        ease: `Cubic.easeOut`,
        onComplete: () => n.destroy(),
      });
    }
    syncControls() {
      if (!this.view.matchKey || this.introducing()) return;
      let e = this.sealW / yt,
        t = 0;
      for (let [n, r] of this.tokens) {
        let i = this.usable(n),
          a = this.view.myTurn,
          o = this.picked(),
          s = a ? (i ? (o && o !== n ? 0.45 : 1) : 0.42) : 0;
        i ? r.clearTint() : r.setTint(10128008);
        let c = r.getData(`shown`) === !0;
        (r.setData(`shown`, a),
          a ? r.setInteractive() : r.disableInteractive(),
          !a && this.hoveredToken === n && (this.hoveredToken = null),
          a !== c && !O()
            ? (this.tweens.killTweensOf(r),
              a
                ? (r.setAlpha(0).setScale(e * 0.5),
                  this.tweens.add({
                    targets: r,
                    alpha: s,
                    scale: e,
                    duration: 240,
                    delay: t++ * 30,
                    ease: `Back.easeOut`,
                  }))
                : this.tweens.add({
                    targets: r,
                    alpha: 0,
                    scale: e * 0.7,
                    duration: 160,
                    ease: `Quad.easeIn`,
                  }))
            : this.tweens.isTweening(r) || r.setAlpha(s));
      }
      (this.armed && !(this.usable(this.armed.token) && this.view.myTurn) && (this.armed = null),
        this.syncPick(),
        this.syncMiddleDim());
      let n = this.tokens.get(`coup`),
        r = this.view.myTurn && this.view.mustCoup;
      n && r && !this.coupGlow
        ? ((this.coupGlow = this.add
            .image(n.x, n.y, Y)
            .setTint(Q.red)
            .setBlendMode(A.BlendModes.ADD)
            .setDisplaySize(this.sealW * 2.6, this.sealW * 2.6)
            .setDepth(12)),
          O() ||
            this.tweens.add({
              targets: this.coupGlow,
              alpha: 0.3,
              duration: 600,
              yoyo: !0,
              repeat: -1,
            }))
        : !r && this.coupGlow && (this.coupGlow.destroy(), (this.coupGlow = null));
    }
    syncMiddleDim() {
      let e = +!!this.view.reacting;
      if (e === this.middleDim) return;
      let t = this.middleDim;
      this.middleDim = e;
      let n = (e) => {
        let t = Math.round(255 - 140 * e),
          n = (t << 16) | (t << 8) | t;
        for (let e of [...this.heap, ...this.deckImages]) e.setTint(n);
        this.tray?.setAlpha(1 - 0.4 * e);
      };
      if (O()) return n(e);
      this.tweens.addCounter({
        from: t,
        to: e,
        duration: 300,
        onUpdate: (e) => n(Number(e.getValue())),
      });
    }
    feelTokens(e) {
      if (!this.tokens.size) return;
      let t = this.tokenSlots(),
        n = this.time.now / 1e3,
        r = this.sealW / yt;
      ht.forEach((i, a) => {
        let o = this.tokens.get(i);
        if (!o || this.drag?.token === i || this.tweens.isTweening(o)) return;
        let s = t[i],
          c = this.usable(i),
          l = this.hoveredToken === i,
          u = this.picked() === i,
          d = e && c && !u ? Math.sin(n * 2.6 + a * 1.3) * 1.6 : 0,
          f = u ? this.sealW * 0.3 : l && c && e ? this.sealW * 0.12 : 0;
        (o.setPosition(s.x, s.y + d - f),
          o.setScale(r * (u ? 1.4 : l && e ? 1.12 : 1)).setDepth(u ? 14 : 13));
      });
    }
    introducing() {
      return this.time.now - this.introStart < l.total;
    }
    seatName(e) {
      return e === this.view.seats[0]?.seat && !this.view.watching
        ? `Bạn`
        : (this.view.seats.find((t) => t.seat === e)?.name ?? `Ghế ${e}`);
    }
    playIntro(e) {
      let t = l,
        n = (t, n) => {
          t >= e && this.time.delayedCall(t - e, n);
        },
        r = (e) => this.seatName(e);
      if (O()) {
        (n(t.starter, () =>
          Z(
            this,
            this.frame.stage,
            this.frame.plaque.x,
            this.frame.plaque.y,
            `${r(this.view.turnSeat)} đi trước!`,
            `info`,
            { tier: `big` },
          ),
        ),
          this.time.delayedCall(Math.max(0, t.total - e), () => this.endIntro()));
        return;
      }
      (this.introLamps(e),
        e < t.deal && this.introParade(e),
        this.introDeal(e),
        this.introCoins(e),
        this.introStarter(e, r));
      for (let e of this.tokens.values()) e.setAlpha(0).setData(`shown`, !1).disableInteractive();
      this.time.delayedCall(Math.max(0, t.total - e), () => this.endIntro());
    }
    endIntro() {
      ((this.introStart = -1 / 0), this.idle() && this.settle(), this.syncInteractive());
    }
    introLamps(e) {
      e > 1e3 ||
        (this.dark.setAlpha(0.9),
        this.tweens.add({
          targets: this.dark,
          alpha: 0,
          delay: Math.max(0, 200 - e),
          duration: 1e3,
          ease: `Sine.easeInOut`,
        }),
        this.lamps.forEach((t, n) => {
          (this.tweens.killTweensOf(t),
            t.setAlpha(0),
            this.tweens.chain({
              targets: t,
              tweens: [
                {
                  alpha: 0.6,
                  duration: 160,
                  delay: Math.max(0, 120 + n * 260 - e),
                  ease: `Quad.easeOut`,
                },
                { alpha: 0.18, duration: 120 },
                { alpha: 0.32, duration: 260, onComplete: () => this.flicker(t) },
              ],
            }));
        }));
    }
    introParade(e) {
      let t = l,
        { plaque: n, bigW: r, deck: a, seatW: o, board: s } = this.frame,
        c = Math.min(r * 0.7, (s.x1 - s.x0) / 7.5),
        u = c * q,
        d = c * 1.12,
        f = (t, n) => this.time.delayedCall(Math.max(0, t - e), n),
        p = i.map((e, r) => {
          let i = n.x + (r - 2) * d,
            a = n.y + Math.abs(r - 2) * c * 0.08,
            o = this.add
              .image(i, -u, J)
              .setDisplaySize(c, u)
              .setDepth(50 + r * 0.01)
              .setAngle((r - 2) * 5)
              .setAlpha(0),
            s = o.scaleX;
          f(t.parade + r * 90, () =>
            this.tweens.add({ targets: o, y: a, alpha: 1, duration: 480, ease: `Back.easeOut` }),
          );
          let l = t.parade + 560 + r * t.paradeStep;
          return (
            f(l, () =>
              this.tweens.chain({
                targets: o,
                tweens: [
                  { scaleX: 0, duration: 130, ease: `Sine.easeIn` },
                  {
                    scaleX: s,
                    duration: 190,
                    ease: `Back.easeOut`,
                    onStart: () => {
                      o.setTexture(X(e)).setScale(0, s);
                      let t = this.add
                        .image(i, a, Y)
                        .setTint(ze[e])
                        .setBlendMode(A.BlendModes.ADD)
                        .setDisplaySize(c * 2.4, c * 2.4)
                        .setDepth(49)
                        .setAlpha(0.8);
                      this.tweens.add({
                        targets: t,
                        alpha: 0,
                        scale: t.scale * 1.3,
                        duration: 700,
                        onComplete: () => t.destroy(),
                      });
                    },
                  },
                ],
              }),
            ),
            { card: o, scale: s }
          );
        }),
        m = t.shuffle;
      p.forEach(({ card: e, scale: t }, r) => {
        f(m - 120 + r * 30, () =>
          this.tweens.chain({
            targets: e,
            tweens: [
              { scaleX: 0, duration: 110, ease: `Sine.easeIn` },
              { scaleX: t, duration: 110, onStart: () => e.setTexture(J).setScale(0, t) },
              {
                x: n.x + (r % 2 ? 1 : -1) * c * 0.05,
                y: n.y,
                angle: 0,
                duration: 260,
                ease: `Cubic.easeInOut`,
              },
            ],
          }),
        );
      });
      let h = m + 450;
      p.forEach(({ card: e }, t) => {
        let r = t % 2 ? 1 : -1;
        for (let t = 0; t < 3; t++)
          f(h + t * 200, () =>
            this.tweens.chain({
              targets: e,
              tweens: [
                { x: n.x + r * c * 0.6, angle: r * 8, duration: 90, ease: `Sine.easeOut` },
                { x: n.x, angle: 0, duration: 90, ease: `Sine.easeIn` },
              ],
            }),
          );
      });
      let g = o / c;
      for (let n of this.deckImages) n.setAlpha(e < t.deal ? 0 : 1);
      p.forEach(({ card: e, scale: n }, r) => {
        f(t.deal - 280, () =>
          this.tweens.add({
            targets: e,
            x: a.x - r * 1.5,
            y: a.y - r * 2,
            scaleX: n * g,
            scaleY: n * g,
            duration: 280,
            ease: `Cubic.easeIn`,
            onComplete: () => {
              e.destroy();
              for (let e of this.deckImages) e.setAlpha(1);
            },
          }),
        );
      });
    }
    introDeal(e) {
      let t = l,
        { deck: n, seatW: r, handW: i } = this.frame,
        a = this.view.seats,
        o = a.length * 2,
        s = t.dealSpan / o;
      for (let c = 0; c < o; c++) {
        let o = a[c % a.length],
          l = Math.floor(c / a.length),
          u = o === a[0],
          d = u ? this.hand[l] : this.seatGroups.get(o.seat)?.cards[l];
        if (!d) continue;
        let f = t.deal + c * s + 360;
        f <= e ||
          (d.setAlpha(0),
          u && this.handLabels[l]?.setAlpha(0),
          this.time.delayedCall(Math.max(0, f - 360 - e), () => {
            let e = u ? i : r,
              t = this.add
                .image(n.x, n.y, J)
                .setDisplaySize(r, r * q)
                .setDepth(46),
              a = (e / r) * t.scaleX;
            this.tweens.add({
              targets: t,
              x: d.x,
              y: d.y,
              angle: d.angle + 360,
              scaleX: a,
              scaleY: a,
              duration: 360,
              ease: `Cubic.easeOut`,
              onComplete: () => {
                (t.destroy(),
                  u && d.setTexture(J).setDisplaySize(i, i * q),
                  d.setAlpha(1),
                  this.tweens.add({ targets: d, y: d.y + 3, duration: 70, yoyo: !0 }));
              },
            });
          }));
      }
      this.hand.forEach((n, r) => {
        let a = this.myCards[r]?.role,
          o = t.reveal + r * 320;
        !a ||
          o < e ||
          this.time.delayedCall(Math.max(0, o - e), () => {
            let e = n.scaleX;
            this.tweens.chain({
              targets: n,
              tweens: [
                { scaleX: 0, duration: 150, ease: `Sine.easeIn` },
                {
                  scaleX: e,
                  duration: 230,
                  ease: `Back.easeOut`,
                  onStart: () => {
                    (n.setTexture(X(a)).setScale(0, Math.abs(e)), this.handLabels[r]?.setAlpha(1));
                    let t = this.add
                      .image(n.x, n.y, Y)
                      .setTint(ze[a])
                      .setBlendMode(A.BlendModes.ADD)
                      .setDisplaySize(i * 2.4, i * 2.4)
                      .setDepth(11)
                      .setAlpha(0.85);
                    this.tweens.add({
                      targets: t,
                      alpha: 0,
                      scale: t.scale * 1.25,
                      duration: 800,
                      onComplete: () => t.destroy(),
                    });
                  },
                },
              ],
            });
          });
      });
    }
    introCoins(e) {
      let t = l;
      if (e >= t.starter) return;
      let { coinW: n } = this.frame;
      this.heap.forEach((r, i) => {
        let a = t.coins + i * 35;
        if (a < e) return;
        let o = r.y;
        (r.setAlpha(0).setY(o - n * 3),
          this.time.delayedCall(a - e, () =>
            this.tweens.add({ targets: r, y: o, alpha: 1, duration: 260, ease: `Bounce.easeOut` }),
          ));
      });
      for (let e of this.view.seats) this.shownOf(e.seat).coins = 0;
      for (let e of this.seatGroups.values()) e.count.setText(`0`);
      (this.myCoin?.count.setText(`0`),
        this.view.seats.forEach((n, r) => {
          let i = t.coins + 450 + r * 110;
          this.time.delayedCall(Math.max(0, i - e), () => {
            let e = this.view.seats.find((e) => e.seat === n.seat)?.coins ?? 2;
            e > 0 && this.showCoins({ seq: 0, kind: `coins`, seat: n.seat, amount: e }, He);
          });
        }));
    }
    introStarter(e, t) {
      let n = l,
        r = this.view.seats.map((e) => e.seat),
        i = Math.max(0, r.indexOf(this.view.turnSeat)),
        a = H.length,
        o = (((i - (a - 1)) % r.length) + r.length) % r.length,
        { seatW: s, handW: c } = this.frame,
        u = null;
      H.forEach((i, l) => {
        let d = n.starter + i;
        d < e ||
          this.time.delayedCall(d - e, () => {
            u?.destroy();
            let e = r[(o + l) % r.length],
              n = this.seatSpot(e),
              i = e === r[0] ? c * 1.1 : s * 1.3,
              d = l === a - 1;
            if (
              ((u = this.add.graphics().setPosition(n.x, n.y).setDepth(48)),
              u.lineStyle(d ? 5 : 3, Q.gold, d ? 1 : 0.85).strokeCircle(0, 0, i),
              u.fillStyle(Q.gold, d ? 0.18 : 0.1).fillCircle(0, 0, i),
              !d)
            )
              return;
            let f = u;
            (this.burst(n, Q.gold),
              this.shake.add(0.3),
              this.tweens.add({
                targets: f,
                scale: 1.25,
                alpha: 0,
                delay: 700,
                duration: 450,
                onComplete: () => f.destroy(),
              }),
              Z(
                this,
                this.frame.stage,
                this.frame.plaque.x,
                this.frame.plaque.y,
                `${t(e)} đi trước!`,
                `info`,
                { tier: `big`, color: `#ffd166`, durationMs: 1500 },
              ));
          });
      });
    }
    settle() {
      this.takeTruth();
      for (let e of this.view.seats) this.paintSeat(e.seat);
      if (
        (this.paintHand(),
        this.syncPlaque(!1),
        this.syncShield(!1),
        this.syncReticles(),
        this.syncExchange(),
        this.syncSpread(),
        this.syncFocus(),
        this.syncSpot(),
        this.revealCard && this.view.phase !== `reveal`)
      ) {
        let e = this.revealCard;
        ((this.revealCard = null),
          this.tweens.add({
            targets: e,
            alpha: 0,
            scale: e.scale * 0.8,
            duration: 300,
            onComplete: () => e.destroy(),
          }));
      }
    }
    syncInteractive() {
      this.syncControls();
      for (let e of this.hand)
        e.input && (e.input.cursor = this.view.canLose ? `pointer` : `default`);
      (this.syncExchange(),
        this.syncReticles(),
        this.syncSpread(),
        this.syncFocus(),
        this.syncSpot());
    }
    syncSpot() {
      let { reacting: e, turnSeat: t, target: n, blocker: r, phase: i } = this.view,
        a = e && this.idle() && !this.introducing(),
        o = a ? [...new Set([t, n, i === `blockReact` ? r : null].filter((e) => !!e))] : [],
        s = o.join(`,`);
      if (s === this.spotKey) return;
      this.spotKey = s;
      for (let [e, t] of this.seatGroups) {
        let n = o.includes(e);
        t.cards.forEach((e, t) => e.setDepth((n ? 8.5 : 6) + t * 0.01));
        for (let e of t.cracks) e.setDepth((n ? 8.5 : 6) + 0.015);
        (t.coin.setDepth(n ? 8.6 : 7), t.count.setDepth(n ? 8.6 : 7));
      }
      if ((this.spotLine?.destroy(), (this.spotLine = null), !a)) {
        let e = this.spotShade;
        ((this.spotShade = null),
          e &&
            (this.tweens.killTweensOf(e),
            this.tweens.add({
              targets: e,
              alpha: 0,
              duration: 220,
              onComplete: () => e.destroy(),
            })));
        return;
      }
      let { width: c, height: l } = this.frame;
      if (
        (this.spotShade ||
          ((this.spotShade = this.add
            .rectangle(-20, -20, c + 40, l + 40, 328458, 1)
            .setOrigin(0)
            .setDepth(7.5)
            .setAlpha(0)),
          this.tweens.add({ targets: this.spotShade, alpha: 0.3, duration: O() ? 0 : 260 })),
        n && i !== `blockReact`)
      ) {
        let e = this.seatSpot(n),
          { plaque: t } = this.frame,
          r = this.add.graphics().setDepth(7.6);
        (r.lineStyle(2 * this.frame.stage.unit, Q.red, 0.4),
          r.beginPath(),
          r.moveTo(t.x, t.y).lineTo(e.x, e.y).strokePath(),
          (this.spotLine = r));
      }
    }
    syncFocus() {
      let { canLose: e, canKeep: t, kept: n, cards: r, exchange: i } = this.view,
        a = this.idle() && !this.introducing() ? (e ? `lose` : t && i.length ? `keep` : ``) : ``,
        o = r.filter((e) => !e.dead).length,
        s = a === `keep` ? `keep:${n.length}` : a;
      if (s === this.focusKey) return;
      let c = this.focusKey.split(`:`)[0] ?? ``;
      if (((this.focusKey = s), !a)) {
        for (let e of [this.focusShade, this.focusText])
          e &&
            (this.tweens.killTweensOf(e),
            this.tweens.add({
              targets: e,
              alpha: 0,
              duration: 220,
              onComplete: () => e.destroy(),
            }));
        ((this.focusShade = null), (this.focusText = null));
        return;
      }
      let { width: l, height: u, plaque: d, bigW: f, stage: p } = this.frame;
      !this.focusShade &&
        a !== `lose` &&
        ((this.focusShade = this.add
          .rectangle(-20, -20, l + 40, u + 40, 328458, 1)
          .setOrigin(0)
          .setDepth(38)
          .setAlpha(0)),
        this.tweens.add({ targets: this.focusShade, alpha: 0.62, duration: O() ? 0 : 280 }));
      let m = a === `lose` ? `Chọn 1 lá để lật bỏ` : `Chọn ${o} lá để giữ lại (${n.length}/${o})`,
        h;
      if (a === `lose`) {
        let { w: e } = this.spreadLayout(o);
        h = d.y - (e * q) / 2 - e * 0.12 - 24 * p.unit;
      } else {
        let e = Math.min(f, (l - 40) / (i.length * 1.12));
        h = d.y - (e * q) / 2 - e * 0.22 - 24 * p.unit;
      }
      !this.focusText || a !== c
        ? (this.focusText?.destroy(),
          (this.focusText = this.label(m, 18, `#ffd166`)
            .setDepth(42)
            .setPosition(l / 2, h)),
          O() ||
            (this.focusText.setScale(1.4).setAlpha(0),
            this.tweens.add({
              targets: this.focusText,
              scale: 1,
              alpha: 1,
              duration: 300,
              ease: `Back.easeOut`,
            })))
        : this.focusText.setText(m).setPosition(l / 2, h);
    }
    plaqueFor() {
      let { move: e, phase: t, claim: n } = this.view;
      return !e || t === `turn` || t === `over` || t === `exchange`
        ? ``
        : `${e}:${n ?? ``}:${this.view.turnSeat}`;
    }
    syncPlaque(e, t) {
      let n = this.plaqueFor();
      if (n === this.plaqueKey || (this.dropPlaque(!1), (this.plaqueKey = n), !n)) return;
      let { move: r, claim: i } = this.view;
      this.plaque = this.makePlaque(r, i, this.view.turnSeat, e, t);
    }
    makePlaque(e, t, n, r, i) {
      let { plaque: a, bigW: o } = this.frame,
        s = r && !O();
      n && (this.plaqueLink = this.makeLink(n, a, t ? ze[t] : Q.gold, s ? 420 : 0));
      let c = this.add.container(a.x, a.y).setDepth(22).setData(`move`, e).setData(`role`, t),
        l = o * q;
      if (t) {
        let e = this.add
            .image(0, 0, Y)
            .setTint(ze[t])
            .setBlendMode(A.BlendModes.ADD)
            .setDisplaySize(o * 2.6, o * 2.6)
            .setAlpha(0.55),
          n = this.add.image(0, 0, X(t)).setDisplaySize(o, l);
        (c.add([e, n]),
          O() ||
            this.tweens.add({
              targets: e,
              alpha: 0.3,
              duration: 900,
              yoyo: !0,
              repeat: -1,
              ease: `Sine.easeInOut`,
            }));
      }
      let u = o * 0.8;
      if (!t) {
        let t = this.add
          .image(0, 0, Y)
          .setTint(Q.gold)
          .setBlendMode(A.BlendModes.ADD)
          .setDisplaySize(o * 2.2, o * 2.2)
          .setAlpha(0.45);
        (c.add([t, this.add.image(0, 0, _t(e)).setDisplaySize(u, u)]),
          O() ||
            this.tweens.add({
              targets: t,
              alpha: 0.25,
              duration: 900,
              yoyo: !0,
              repeat: -1,
              ease: `Sine.easeInOut`,
            }));
      }
      if (r && !O()) {
        let e = i ?? a;
        (c.setPosition(e.x, e.y).setScale(0.3).setAlpha(0).setAngle(-12),
          this.tweens.add({
            targets: c,
            x: a.x,
            y: a.y,
            scale: 1,
            alpha: 1,
            angle: 0,
            duration: 560,
            ease: `Back.easeOut`,
            onComplete: () => this.emitClaim(),
          }));
      } else this.time.delayedCall(0, () => this.emitClaim());
      return c;
    }
    emitClaim() {
      let e = this.plaque;
      if (!e || !this.view.matchKey) return this.handlers.onClaim?.(null);
      let { bigW: t, side: n } = this.frame;
      this.handlers.onClaim?.({
        x: this.frame.plaque.x,
        y: this.frame.plaque.y,
        w: t,
        h: t * q,
        side: n,
        move: e.getData(`move`),
        role: e.getData(`role`),
        blockRole: this.shield?.getData(`role`) ?? null,
      });
    }
    dropPlaque(e) {
      let t = this.plaque;
      if (
        ((this.plaque = null),
        (this.plaqueKey = ``),
        this.dropLink(this.plaqueLink),
        (this.plaqueLink = null),
        t)
      ) {
        if ((this.emitClaim(), this.tweens.killTweensOf(t), O())) return void t.destroy();
        if (e) {
          for (let e of t.list)
            e instanceof A.GameObjects.Image && e.texture.key !== Y && e.setTint(7234144);
          this.tweens.add({
            targets: t,
            y: t.y + this.frame.bigW * 1.4,
            angle: A.Math.Between(-35, 35),
            alpha: 0,
            duration: 650,
            ease: `Quad.easeIn`,
            onComplete: () => t.destroy(),
          });
        } else
          this.tweens.add({
            targets: t,
            alpha: 0,
            scale: 0.85,
            duration: 320,
            onComplete: () => t.destroy(),
          });
      }
    }
    syncShield(e, t) {
      let { blocker: n, blockRole: r } = this.view,
        i = n && r && this.plaqueKey ? `${n}:${r}` : ``;
      i !== this.shieldKey &&
        (this.dropShield(!1),
        (this.shieldKey = i),
        i && (this.shield = this.makeShield(r, n, e, t)));
    }
    shieldSpot() {
      let { plaque: e, bigW: t, side: n } = this.frame;
      return { x: e.x + (n ? -1 : 1) * t * 0.55, y: e.y + t * 0.18 };
    }
    makeShield(e, t, n, r) {
      let { bigW: i, side: a } = this.frame,
        o = this.shieldSpot();
      t && (this.shieldLink = this.makeLink(t, o, 8177663, n && !O() ? 440 : 0));
      let s = a ? -8 : 8,
        c = this.add.container(o.x, o.y).setDepth(24).setAngle(s).setData(`role`, e),
        l = this.add
          .image(0, 0, Y)
          .setTint(8177663)
          .setBlendMode(A.BlendModes.ADD)
          .setDisplaySize(i * 2.2, i * 2.2)
          .setAlpha(0.5),
        u = this.add.image(0, 0, X(e)).setDisplaySize(i * 0.9, i * 0.9 * q);
      if ((c.add([l, u]), n && !O())) {
        let e = r ?? o;
        (c.setPosition(e.x, e.y).setScale(0.4).setAlpha(0),
          this.tweens.chain({
            targets: c,
            tweens: [
              {
                x: o.x,
                y: o.y - i * 0.6,
                scale: 1.5,
                alpha: 1,
                angle: -s * 0.75,
                duration: 300,
                ease: `Cubic.easeOut`,
              },
              { y: o.y, scale: 1, angle: s, duration: 180, ease: `Expo.easeIn` },
            ],
            onComplete: () => this.emitClaim(),
          }));
      } else this.time.delayedCall(0, () => this.emitClaim());
      return c;
    }
    dropShield(e) {
      let t = this.shield;
      if (
        ((this.shield = null),
        (this.shieldKey = ``),
        this.dropLink(this.shieldLink),
        (this.shieldLink = null),
        t)
      ) {
        if ((this.emitClaim(), this.tweens.killTweensOf(t), O())) return void t.destroy();
        this.tweens.add({
          targets: t,
          alpha: 0,
          y: e ? t.y + this.frame.bigW : t.y,
          angle: e ? -30 : t.angle,
          duration: e ? 600 : 320,
          ease: `Quad.easeIn`,
          onComplete: () => t.destroy(),
        });
      }
    }
    syncReticles() {
      let { aimTargets: e, target: t, phase: n } = this.view,
        r = e.length > 0,
        i = r ? e : !r && t && (n === `react` || n === `block` || n === `blockReact`) ? [t] : [],
        a = `${r ? `aim` : `target`}:${i.join()}`;
      if (a !== this.reticleKey) {
        this.reticleKey = a;
        for (let e of this.reticles) e.destroy();
        this.reticles = i.map((e) => {
          let t = this.seatSpot(e),
            n = e === this.view.seats[0]?.seat,
            i = n ? this.frame.handW * 1.1 : this.frame.seatW * 1.05,
            a = this.add
              .graphics()
              .setPosition(t.x, t.y)
              .setDepth(n ? 12.8 : 9);
          a.lineStyle(3, r ? 16765286 : Q.red, 0.95);
          for (let e = 0; e < 4; e++) {
            let t = (e / 4) * Math.PI * 2;
            (a
              .beginPath()
              .arc(0, 0, i, t + 0.25, t + Math.PI / 2 - 0.25)
              .strokePath(),
              a.lineBetween(
                Math.cos(t + Math.PI / 4) * i * 0.78,
                Math.sin(t + Math.PI / 4) * i * 0.78,
                Math.cos(t + Math.PI / 4) * i * 1.12,
                Math.sin(t + Math.PI / 4) * i * 1.12,
              ));
          }
          return (
            O() ||
              (a.setScale(1.6).setAlpha(0),
              this.tweens.add({
                targets: a,
                scale: 1,
                alpha: 1,
                duration: 260,
                ease: `Back.easeOut`,
              }),
              this.tweens.add({ targets: a, angle: 360, duration: r ? 5e3 : 9e3, repeat: -1 })),
            a
          );
        });
      }
    }
    syncExchange() {
      let { exchange: e, canKeep: t, kept: n } = this.view,
        { plaque: r, bigW: i } = this.frame;
      if (!t || !e.length) {
        for (let e of this.exchangeImages) e.destroy();
        this.exchangeImages = [];
        return;
      }
      let a = Math.min(i, (this.frame.width - 40) / (e.length * 1.12)),
        o = a * 1.12;
      if (this.exchangeImages.length !== e.length) {
        for (let e of this.exchangeImages) e.destroy();
        this.exchangeImages = e.map((t, n) => {
          let i = this.add
            .image(r.x + (n - (e.length - 1) / 2) * o, r.y, X(t))
            .setDisplaySize(a, a * q)
            .setDepth(40)
            .setInteractive({ cursor: `pointer` });
          if (
            (i.on(`pointerup`, () => this.handlers.onKeep(n)),
            i.on(`pointerover`, () => this.handlers.onHover?.()),
            !O())
          ) {
            let e = i.scale;
            (i.setScale(e * 0.2).setAlpha(0),
              this.tweens.add({
                targets: i,
                scale: e,
                alpha: 1,
                delay: n * 90,
                duration: 360,
                ease: `Back.easeOut`,
              }));
          }
          return i;
        });
      }
      this.exchangeImages.forEach((e, t) => {
        let i = n.includes(t),
          o = r.y - (i ? a * 0.22 : 0);
        (O()
          ? e.setY(o)
          : this.tweens.add({ targets: e, y: o, duration: 220, ease: `Back.easeOut` }),
          e.setTint(i ? 16777215 : 12101792));
      });
    }
    queue(e) {
      if (((this.playedSeq = e.at(-1).seq), O())) {
        for (let t of e) this.announce(t);
        this.settle();
        return;
      }
      let t = Math.max(0, this.showEnds - this.time.now);
      for (let n of e) {
        if (n.kind === `pass`) {
          this.play(n);
          continue;
        }
        (this.time.delayedCall(t, () => this.play(n)), (t += f(n)));
      }
      ((this.showEnds = this.time.now + t),
        this.time.delayedCall(t, () => {
          this.idle() && !this.introducing() && this.settle();
        }));
    }
    announce(e) {
      let { stage: t } = this.frame,
        n = this.seatSpot(e.seat),
        r =
          e.kind === `challenge`
            ? e.truthful
              ? `Nói thật!`
              : `Nói dối!`
            : e.kind === `block`
              ? `Chặn!`
              : e.kind === `eliminated`
                ? `Bị loại`
                : e.kind === `coins`
                  ? `${e.amount > 0 ? `+` : ``}${e.amount}`
                  : ``;
      r &&
        Z(this, t, n.x, n.y, r, e.kind === `challenge` && !e.truthful ? `warn` : `info`, {
          tier: `small`,
        });
    }
    play(e) {
      switch (e.kind) {
        case `declare`:
          return this.showDeclare(e);
        case `coins`:
          return this.showCoins(e);
        case `pass`:
          return this.showPass(e);
        case `block`:
          return this.showBlock(e);
        case `challenge`:
          return this.showChallenge(e);
        case `swap`:
          return this.showSwap(e);
        case `strike`:
          return e.move === `coup` ? this.showCoup(e) : this.showAssassin(e);
        case `blocked`:
          return this.showBlocked();
        case `lose`:
          return this.showLose(e);
        case `eliminated`:
          return this.showEliminated(e);
        case `exchange`:
          return this.showExchange(e);
        case `win`:
          return this.showWin(e);
      }
    }
    nudge(e, t = 10) {
      let n = this.view.seats[0]?.seat === e ? this.hand : (this.seatGroups.get(e)?.cards ?? []);
      for (let e of n)
        this.tweens.isTweening(e) ||
          this.tweens.add({
            targets: e,
            y: e.y - t * this.frame.stage.unit,
            duration: 140,
            yoyo: !0,
            ease: `Quad.easeOut`,
          });
    }
    jolt(e, t = 6) {
      let n = this.view.seats[0]?.seat === e ? this.hand : (this.seatGroups.get(e)?.cards ?? []);
      for (let e of n) {
        let n = e.x;
        this.tweens.add({
          targets: e,
          x: n + t,
          duration: 50,
          yoyo: !0,
          repeat: 3,
          ease: `Sine.easeInOut`,
          onComplete: () => e.setX(n),
        });
      }
    }
    showDeclare(e) {
      let t = this.seatSpot(e.seat);
      this.nudge(e.seat);
      let n = e.move;
      (this.dropPlaque(!1),
        this.dropShield(!1),
        (this.plaqueKey = `${n}:${e.role ?? ``}:${e.seat}`),
        (this.plaque = this.makePlaque(n, e.role ?? null, e.seat, !0, t)),
        this.time.delayedCall(420, () => {
          let { plaque: t, bigW: n } = this.frame,
            r = this.add
              .circle(t.x, t.y, n * 0.6)
              .setStrokeStyle(3, e.role ? ze[e.role] : Q.gold, 0.9)
              .setDepth(21);
          (this.tweens.add({
            targets: r,
            scale: 2.4,
            alpha: 0,
            duration: 700,
            ease: `Cubic.easeOut`,
            onComplete: () => r.destroy(),
          }),
            this.shake.add(0.18));
        }),
        e.target &&
          this.time.delayedCall(560, () =>
            this.aimLine(this.frame.plaque, this.seatSpot(e.target), Q.red),
          ),
        n === `income` && this.time.delayedCall(a.income, () => this.takeBackPlaque(t)));
    }
    takeBackPlaque(e) {
      let t = this.plaque;
      ((this.plaque = null),
        (this.plaqueKey = ``),
        this.dropLink(this.plaqueLink),
        (this.plaqueLink = null),
        t &&
          (this.emitClaim(),
          this.tweens.killTweensOf(t),
          this.tweens.add({
            targets: t,
            x: e.x,
            y: e.y,
            scale: 0.25,
            alpha: 0,
            duration: 420,
            ease: `Cubic.easeIn`,
            onComplete: () => t.destroy(),
          })));
    }
    makeLink(e, t, n, r) {
      let { stage: i, seatW: a, handW: o, bigW: s } = this.frame,
        c = this.seatSpot(e),
        l = Math.hypot(t.x - c.x, t.y - c.y),
        u = this.add.graphics().setDepth(8.4),
        d = { g: u, state: { grow: 0, flow: 0 } },
        f = (this.view.seats[0]?.seat === e ? o : a) * 0.6,
        p = l - s * 0.45;
      if (p - f < s * 0.4) return d;
      let m = (e) => ({ x: c.x + ((t.x - c.x) * e) / l, y: c.y + ((t.y - c.y) * e) / l }),
        h = i.unit,
        g = 26 * h,
        _ = () => {
          let { grow: e, flow: t } = d.state,
            r = m(f),
            i = m(f + (p - f) * e);
          if (
            (u
              .clear()
              .lineStyle(10 * h, n, 0.14)
              .lineBetween(r.x, r.y, i.x, i.y)
              .lineStyle(2.5 * h, n, 0.6)
              .lineBetween(r.x, r.y, i.x, i.y),
            !(e < 1))
          )
            for (let e = f + t * g; e < p; e += g) {
              let t = (e - f) / (p - f),
                n = m(e);
              u.fillStyle(16777215, 0.85 * Math.sin(Math.PI * t)).fillCircle(n.x, n.y, 2.5 * h);
            }
        };
      return O()
        ? ((d.state.grow = 1), _(), d)
        : (this.tweens.add({
            targets: d.state,
            grow: 1,
            delay: r,
            duration: 360,
            ease: `Cubic.easeOut`,
            onUpdate: _,
            onComplete: () =>
              this.tweens.add({
                targets: d.state,
                flow: 1,
                duration: 700,
                repeat: -1,
                onUpdate: _,
              }),
          }),
          d);
    }
    dropLink(e) {
      if (e) {
        if ((this.tweens.killTweensOf(e.state), O())) return void e.g.destroy();
        this.tweens.add({ targets: e.g, alpha: 0, duration: 240, onComplete: () => e.g.destroy() });
      }
    }
    aimLine(e, t, n) {
      let r = this.add.graphics().setDepth(20),
        i = Math.hypot(t.x - e.x, t.y - e.y),
        a = { t: 0 };
      (this.tweens.add({
        targets: a,
        t: 1,
        duration: 320,
        ease: `Cubic.easeOut`,
        onUpdate: () => {
          r.clear().lineStyle(3, n, 0.85);
          for (let n = 0; n < i * a.t; n += 24) {
            let o = n / i,
              s = Math.min(i * a.t, n + 12) / i;
            r.lineBetween(
              e.x + (t.x - e.x) * o,
              e.y + (t.y - e.y) * o,
              e.x + (t.x - e.x) * s,
              e.y + (t.y - e.y) * s,
            );
          }
        },
      }),
        this.tweens.add({
          targets: r,
          alpha: 0,
          delay: 900,
          duration: 400,
          onComplete: () => r.destroy(),
        }));
    }
    showCoins(e, t = { step: a.coin, flight: a.coinFlight }) {
      let n = e.amount ?? 0,
        r = n < 0,
        i = Math.abs(n),
        o = this.purseSpot(e.seat),
        s = r ? o : e.target ? this.purseSpot(e.target) : this.frame.treasury,
        c = r ? this.frame.treasury : o,
        { coinW: l, stage: u } = this.frame,
        d = Math.max(40, Math.hypot(c.x - s.x, c.y - s.y) * 0.35);
      e.target && this.jolt(e.target, -5);
      for (let n = 0; n < i; n++) {
        let i = this.add
            .image(s.x, s.y, dt)
            .setDisplaySize(l * 1.2, l * 1.2)
            .setDepth(45),
          a = { t: 0 },
          o = i.scaleX;
        this.tweens.add({
          targets: a,
          t: 1,
          delay: n * t.step,
          duration: t.flight,
          ease: `Quad.easeInOut`,
          onUpdate: () => {
            let e = a.t;
            (i.setPosition(
              s.x + (c.x - s.x) * e,
              s.y + (c.y - s.y) * e - Math.sin(Math.PI * e) * d,
            ),
              i.setScale(o * Math.abs(Math.cos(e * Math.PI * 3)) + o * 0.15, o));
          },
          onComplete: () => {
            (i.destroy(), this.coinLanded(e, r));
          },
        });
      }
      this.time.delayedCall((i - 1) * t.step + t.flight + 40, () => {
        let t = r
            ? null
            : this.view.seats[0]?.seat === e.seat
              ? this.myCoin
              : this.seatGroups.get(e.seat),
          n = t
            ? { x: t.count.x + t.count.width + 18 * u.unit, y: t.coin.y }
            : { x: c.x, y: c.y - l * 1.4 };
        Z(this, u, n.x, n.y, `${r ? `-` : `+`}${i}`, r ? `warn` : `info`, {
          tier: `money`,
          color: r ? `#ff7a6a` : `#ffd166`,
          motion: `pop`,
        });
      });
    }
    coinLanded(e, t) {
      let n = this.shownOf(e.seat);
      ((n.coins += t ? -1 : 1),
        !t &&
          e.target &&
          (this.shownOf(e.target).coins = Math.max(0, this.shownOf(e.target).coins - 1)));
      for (let t of [e.seat, e.target])
        t && (this.seatGroups.has(t) ? this.paintSeat(t) : this.paintHand());
      let r = t
        ? null
        : this.view.seats[0]?.seat === e.seat
          ? this.myCoin
          : this.seatGroups.get(e.seat);
      if (r) {
        let e = r.count;
        (this.tweens.killTweensOf(e),
          e.setScale(1.5),
          this.tweens.add({ targets: e, scale: 1, duration: 260, ease: `Back.easeOut` }));
        let t = this.add
          .image(r.coin.x, r.coin.y, Y)
          .setTint(Q.gold)
          .setBlendMode(A.BlendModes.ADD)
          .setDisplaySize(this.frame.coinW * 3, this.frame.coinW * 3)
          .setDepth(44);
        this.tweens.add({
          targets: t,
          alpha: 0,
          scale: t.scale * 1.4,
          duration: 380,
          onComplete: () => t.destroy(),
        });
      } else {
        let e = this.heap[Math.floor(Math.random() * this.heap.length)];
        e && this.tweens.add({ targets: e, y: e.y - 4, duration: 80, yoyo: !0 });
      }
    }
    showPass(e) {
      let t = this.seatSpot(e.seat);
      Z(this, this.frame.stage, t.x, t.y - this.frame.seatW * 0.6, `✓ Cho qua`, `info`, {
        tier: `small`,
        color: `#bfe8c0`,
        durationMs: 1e3,
      });
    }
    showBlock(e) {
      let t = this.seatSpot(e.seat);
      (this.nudge(e.seat),
        this.dropShield(!1),
        (this.shieldKey = `${e.seat}:${e.role}`),
        (this.shield = this.makeShield(e.role, e.seat, !0, t)),
        this.time.delayedCall(480, () => {
          let { plaque: e, bigW: t, side: n } = this.frame,
            r = n ? -1 : 1;
          if (
            (I(this, this.flash, $.small, 0.35, 12575999, () => this.shake.add(0.4)),
            this.shake.knock(-r, 0, 0.8),
            this.plaque)
          ) {
            let e = this.plaque.x;
            this.tweens.add({
              targets: this.plaque,
              x: e - r * t * 0.3,
              angle: -r * 9,
              duration: 90,
              ease: `Quad.easeOut`,
              yoyo: !0,
              hold: 120,
            });
          }
          this.sparks(e.x + r * t * 0.3, e.y, [15267071, 8177663, 16765286], 18, t);
        }));
    }
    sparks(e, t, n, r, i) {
      let a = i * 4;
      for (let o = 0; o < r; o++) {
        let r = A.Math.Between(2, 5) * Math.max(0.8, i / 140),
          s = this.add.rectangle(e, t, r, r, n[o % n.length]).setDepth(50),
          c = Math.random() * Math.PI * 2,
          l = i * (0.8 + Math.random() * 1.6),
          u = Math.cos(c) * l,
          d = Math.sin(c) * l - i,
          f = { t: 0 };
        this.tweens.add({
          targets: f,
          t: 0.8,
          duration: 800,
          ease: `Linear`,
          onUpdate: () => {
            let n = f.t;
            s.setPosition(e + u * n, t + d * n + (a * n * n) / 2).setAlpha(
              Math.min(1, (0.8 - n) * 3),
            );
          },
          onComplete: () => s.destroy(),
        });
      }
    }
    showChallenge(e) {
      let t = a,
        n = this.seatSpot(e.seat),
        r = this.seatSpot(e.target),
        { plaque: i, bigW: o, stage: s } = this.frame,
        c = o * q;
      (this.showSpotlight([n, r, i], t.challengeStamp + t.suspense + t.flip + t.verdict - 300),
        this.time.delayedCall(80, () => {
          let t = we(this, n, r, { glow: 16726570, core: 16734778, heart: 16773568, depth: 52 });
          this.time.delayedCall(t, () => this.jolt(e.target, 7));
        }));
      let l = e.target === this.view.blocker && this.shield ? this.shield : this.plaque;
      (l &&
        this.tweens.add({
          targets: l,
          alpha: 0.35,
          scale: 0.8,
          duration: 300,
          delay: t.challengeStamp - 200,
        }),
        this.revealCard?.destroy());
      let u = this.add.image(r.x, r.y, J).setDisplaySize(o, c).setDepth(50).setAlpha(0);
      this.revealCard = u;
      let d = u.scale;
      u.setScale(d * 0.4);
      let f = { x: i.x, y: i.y };
      this.tweens.add({
        targets: u,
        x: f.x,
        y: f.y,
        alpha: 1,
        scale: d,
        duration: 420,
        delay: t.challengeStamp,
        ease: `Cubic.easeOut`,
      });
      let p = { t: 0 };
      this.tweens.add({
        targets: p,
        t: 1,
        delay: t.challengeStamp + 420,
        duration: t.suspense - 420,
        ease: `Quad.easeIn`,
        onUpdate: () =>
          u.setPosition(
            f.x + (Math.random() - 0.5) * 7 * p.t * s.unit,
            f.y + (Math.random() - 0.5) * 4 * p.t * s.unit,
          ),
        onComplete: () => u.setPosition(f.x, f.y),
      });
      let m = t.challengeStamp + t.suspense;
      e.truthful
        ? (this.tweens.chain({
            targets: u,
            tweens: [
              { scaleX: 0, duration: t.flip / 2, ease: `Sine.easeIn`, delay: m },
              {
                scaleX: d,
                duration: t.flip / 2,
                ease: `Back.easeOut`,
                onStart: () => u.setTexture(X(e.role)),
              },
            ],
          }),
          this.time.delayedCall(m + t.flip / 2, () => {
            (this.burst(f, ze[e.role]),
              this.shake.add(0.3),
              Z(this, s, f.x, f.y - c * 0.62, `NÓI THẬT!`, `info`, {
                tier: `big`,
                color: `#ffd166`,
                durationMs: t.flip / 2 + t.verdict,
              }),
              this.loserMark(e.seat));
          }))
        : this.time.delayedCall(m + t.flip / 2, () => {
            ((this.revealCard = null),
              I(this, this.flash, $.big, 0.5, 16738906, () => this.shake.add(0.7)),
              Se(this, s, u, { x: 0, y: 1 }, $.big, !0),
              Z(this, s, f.x, f.y - c * 0.5, `NÓI DỐI!`, `warn`, {
                tier: `big`,
                durationMs: t.flip / 2 + t.verdict,
              }),
              this.loserMark(e.target),
              l === this.plaque ? this.dropPlaque(!0) : this.dropShield(!0));
          });
    }
    loserMark(e) {
      let t = this.seatSpot(e),
        n = this.add
          .image(t.x, t.y, Y)
          .setTint(Q.red)
          .setBlendMode(A.BlendModes.ADD)
          .setDisplaySize(this.frame.seatW * 5, this.frame.seatW * 5)
          .setDepth(51)
          .setAlpha(0);
      (this.tweens.add({
        targets: n,
        alpha: 0.75,
        duration: 160,
        yoyo: !0,
        hold: 500,
        onComplete: () => n.destroy(),
      }),
        this.jolt(e, 8));
    }
    burst(e, t) {
      let { bigW: n } = this.frame,
        r = n * 1.7,
        i = this.add
          .image(e.x, e.y, Y)
          .setDepth(49)
          .setTint(t)
          .setBlendMode(A.BlendModes.ADD)
          .setDisplaySize(n * 3.4, n * 3.4)
          .setAlpha(0.95);
      this.tweens.add({
        targets: i,
        alpha: 0,
        scale: i.scale * 1.3,
        duration: 1200,
        ease: `Quad.easeOut`,
        onComplete: () => i.destroy(),
      });
      let a = this.add.graphics().setPosition(e.x, e.y).setDepth(49).setBlendMode(A.BlendModes.ADD);
      for (let e = 0; e < 18; e++) {
        let t = (e / 18) * Math.PI * 2;
        a.fillStyle(Q.gold, 0.22).fillTriangle(
          0,
          0,
          Math.cos(t - 0.04) * r,
          Math.sin(t - 0.04) * r,
          Math.cos(t + 0.04) * r,
          Math.sin(t + 0.04) * r,
        );
      }
      (a.setScale(0.3),
        this.tweens.add({
          targets: a,
          scale: 1.15,
          angle: 25,
          duration: 1100,
          ease: `Cubic.easeOut`,
        }),
        this.tweens.add({
          targets: a,
          alpha: 0,
          delay: 500,
          duration: 700,
          onComplete: () => a.destroy(),
        }));
      let o = this.add
        .circle(e.x, e.y, n * 0.5)
        .setStrokeStyle(4, 16773568, 1)
        .setDepth(49)
        .setScale(0.6);
      (this.tweens.add({
        targets: o,
        scale: 2.4,
        alpha: 0,
        duration: 700,
        ease: `Cubic.easeOut`,
        onComplete: () => o.destroy(),
      }),
        this.sparks(e.x, e.y, [16773568, Q.gold, t], 16, n));
    }
    showSpotlight(e, t) {
      this.spotlight?.destroy();
      let { width: n, height: r, stage: i } = this.frame,
        a = document.createElement(`canvas`);
      ((a.width = Math.max(1, Math.round(n))), (a.height = Math.max(1, Math.round(r))));
      let o = a.getContext(`2d`);
      if (!o) return;
      ((o.fillStyle = `rgba(4, 2, 8, 0.72)`),
        o.fillRect(0, 0, a.width, a.height),
        (o.globalCompositeOperation = `destination-out`));
      let s = Math.max(90, 120 * i.unit);
      for (let t of e) {
        let e = o.createRadialGradient(t.x, t.y, s * 0.35, t.x, t.y, s);
        (e.addColorStop(0, `rgba(0, 0, 0, 1)`),
          e.addColorStop(1, `rgba(0, 0, 0, 0)`),
          (o.fillStyle = e),
          o.fillRect(t.x - s, t.y - s, s * 2, s * 2));
      }
      (this.textures.exists(ft) && this.textures.remove(ft), this.textures.addCanvas(ft, a));
      let c = this.add.image(0, 0, ft).setOrigin(0).setDepth(30).setAlpha(0);
      ((this.spotlight = c),
        this.tweens.add({ targets: c, alpha: 1, duration: 380, ease: `Quad.easeOut` }),
        this.tweens.add({
          targets: c,
          alpha: 0,
          delay: t,
          duration: 500,
          onComplete: () => {
            (c.destroy(), this.spotlight === c && (this.spotlight = null));
          },
        }));
    }
    showSwap(e) {
      let t = Ue,
        { deck: n, seatW: r, bigW: i, handW: a } = this.frame,
        o = { x: n.x - 4.5, y: n.y - 6 },
        s = this.view.seats[0]?.seat === e.seat,
        c = s
          ? this.view.cards.findIndex((e, t) => this.myCards[t] && this.myCards[t].role !== e.role)
          : -1,
        l = c >= 0 ? this.hand[c] : void 0;
      if (O()) {
        (this.revealCard?.destroy(),
          (this.revealCard = null),
          this.time.delayedCall(t.landed, () => s && this.refreshMine(!1)));
        return;
      }
      let u = this.revealCard;
      if (((this.revealCard = null), u)) {
        this.tweens.killTweensOf(u);
        let e = u.scaleX;
        this.tweens.chain({
          targets: u,
          tweens: [
            { scaleX: 0, duration: 160, ease: `Sine.easeIn`, delay: t.faceDown },
            {
              scaleX: e,
              duration: 200,
              ease: `Back.easeOut`,
              onStart: () => u.setTexture(J).setDisplaySize(i, i * q),
            },
            {
              x: o.x,
              y: o.y,
              scale: (r / i) * e,
              angle: -8,
              duration: t.shuffle - t.toDeck - 80,
              delay: t.toDeck - t.faceDown - 360,
              ease: `Cubic.easeInOut`,
            },
          ],
          onComplete: () => u.destroy(),
        });
      }
      (l && this.tweens.add({ targets: l, alpha: 0.25, delay: t.toDeck, duration: 200 }),
        this.time.delayedCall(t.shuffle, () => {
          this.deckImages.forEach((e, t) => {
            let n = e.x;
            this.tweens.add({
              targets: e,
              x: n + (t % 2 ? 1 : -1) * r * 0.35,
              angle: (t % 2 ? 1 : -1) * 6,
              duration: 110,
              yoyo: !0,
              repeat: 1,
              ease: `Sine.easeInOut`,
              onComplete: () => e.setPosition(n, e.y).setAngle(0),
            });
          });
        }),
        this.time.delayedCall(t.draw, () => {
          let n = l ? { x: l.x, y: l.y } : this.seatSpot(e.seat),
            i = this.add
              .image(o.x, o.y, J)
              .setDisplaySize(r, r * q)
              .setDepth(45),
            c = i.scale * (l ? a / r : 1);
          this.tweens.chain({
            targets: i,
            tweens: [
              { y: o.y - r * 0.4, duration: 140, ease: `Quad.easeOut` },
              {
                x: n.x,
                y: n.y,
                scale: c,
                angle: l ? l.angle : 0,
                duration: t.landed - t.draw - 140,
                ease: `Cubic.easeInOut`,
              },
            ],
            onComplete: () => {
              (i.destroy(), l && l.setAlpha(1), s ? this.refreshMine(!0) : this.jolt(e.seat, 4));
            },
          });
        }));
    }
    refreshMine(e) {
      this.view.cards.forEach((t, n) => {
        let r = this.myCards[n],
          i = this.hand[n];
        if (r && i && (r.role !== t.role || r.dead !== t.dead)) {
          if (r.role !== t.role && e && !O()) {
            let e = i.scaleX;
            (this.tweens.chain({
              targets: i,
              tweens: [
                { scaleX: 0, duration: 140, ease: `Sine.easeIn` },
                {
                  scaleX: e,
                  duration: 200,
                  ease: `Back.easeOut`,
                  onStart: () => {
                    ((this.myCards[n] = { ...t }),
                      this.paintHand(),
                      i.setScale(0, Math.abs(i.scaleY)));
                  },
                },
              ],
            }),
              (this.handFeel[n].popAt = this.time.now + 340));
          } else ((this.myCards[n] = { ...t }), this.paintHand());
        }
      });
    }
    showAssassin(e) {
      let t = this.seatSpot(e.target),
        { seatW: n, stage: r } = this.frame,
        i = this.view.seats[0]?.seat === e.target ? this.frame.handW * 1.6 : n * 2.2;
      Z(this, r, t.x, t.y - i * 0.6, `ÁM SÁT!`, `warn`, { tier: `big` });
      let a = this.add.graphics().setDepth(52).setPosition(t.x, t.y),
        o = { t: 0 };
      (this.tweens.add({
        targets: o,
        t: 1,
        delay: 120,
        duration: 110,
        ease: `Quad.easeIn`,
        onUpdate: () => {
          let e = o.t;
          (a.clear(),
            a
              .lineStyle(10 * r.unit, 16722474, 0.35)
              .lineBetween(-i / 2, -i / 2, -i / 2 + i * e, -i / 2 + i * e),
            a
              .lineStyle(4 * r.unit, 16773600, 1)
              .lineBetween(-i / 2, -i / 2, -i / 2 + i * e, -i / 2 + i * e));
        },
      }),
        this.tweens.add({
          targets: a,
          alpha: 0,
          delay: 600,
          duration: 500,
          onComplete: () => a.destroy(),
        }),
        this.time.delayedCall(230, () => {
          (I(this, this.flash, $.big, 0.6, 16728112, () => this.shake.add(0.5)),
            this.shake.knock(1, 1, 0.9),
            this.jolt(e.target, 9),
            this.sparks(t.x, t.y, [9046548, 1707018, 14692394], 22, i * 0.8));
        }));
    }
    showCoup(e) {
      let t = this.seatSpot(e.target),
        { bigW: n, plaque: r } = this.frame;
      this.tweens.add({ targets: this.dark, alpha: 0.6, duration: 600, ease: `Quad.easeOut` });
      for (let e of [0, 300, 520, 660, 760])
        this.time.delayedCall(e, () => {
          (this.shake.add(0.12),
            this.tweens.add({ targets: this.dark, alpha: 0.48, duration: 60, yoyo: !0 }));
        });
      let i = n * 1.15,
        a = this.add.image(r.x, r.y, _t(`coup`)).setDisplaySize(i, i).setDepth(56).setAlpha(0),
        o = a.scale;
      this.tweens.chain({
        targets: a,
        tweens: [
          { alpha: 1, duration: 120, delay: 180 },
          {
            x: t.x,
            y: t.y - n * 1.5,
            scale: o * 2.2,
            angle: 352,
            duration: 420,
            ease: `Cubic.easeOut`,
          },
          { y: t.y, scale: o, angle: 354, duration: 160, ease: `Expo.easeIn` },
        ],
      });
      let s = this.add
        .image(t.x, t.y, _t(`coup`))
        .setDisplaySize(i * 1.08, i * 1.08)
        .setAngle(-6)
        .setTint(11739164)
        .setTintMode(A.TintModes.FILL)
        .setDepth(55)
        .setAlpha(0);
      (this.time.delayedCall(860, () => {
        (I(this, this.flash, $.huge, 1, 16777215, () => {
          (this.shake.add(0.95), s.setAlpha(0.85));
          let r = this.add
            .circle(t.x, t.y, n * 0.4)
            .setStrokeStyle(Math.max(4, n * 0.06), 16773568, 1)
            .setDepth(54);
          (this.tweens.add({
            targets: r,
            scale: 5,
            alpha: 0,
            duration: 700,
            ease: `Cubic.easeOut`,
            onComplete: () => r.destroy(),
          }),
            this.sparks(t.x, t.y, [13121325, 9314841, 16765286, 16742938, 3817287], 30, n * 1.2),
            this.jolt(e.target, 10),
            this.tweens.add({
              targets: a,
              y: t.y - n * 0.6,
              scale: o * 1.2,
              alpha: 0,
              delay: 220,
              duration: 360,
              ease: `Cubic.easeOut`,
              onComplete: () => a.destroy(),
            }));
        }),
          this.shake.knock(0, 1, 1));
      }),
        this.tweens.add({
          targets: s,
          alpha: 0,
          delay: 1380,
          duration: 480,
          onComplete: () => s.destroy(),
        }),
        this.tweens.add({ targets: this.dark, alpha: 0, delay: 1460, duration: 500 }));
    }
    showBlocked() {
      let { plaque: e, stage: t } = this.frame;
      (this.dropPlaque(!0),
        Z(this, t, e.x, e.y, `BỊ CHẶN`, `warn`, { tier: `money` }),
        this.time.delayedCall(250, () => this.dropShield(!1)));
    }
    spreadLayout(e) {
      let { width: t, plaque: n, bigW: r } = this.frame,
        i = Math.min(r * 1.25, (t - 40) / (Math.max(1, e) * 1.15));
      return {
        w: i,
        slots: Array.from({ length: e }, (t, r) => {
          let a = r - (e - 1) / 2;
          return { x: n.x + a * i * 1.15, y: n.y, angle: a * 5 };
        }),
      };
    }
    syncSpread() {
      if (!this.idle() || this.introducing()) return;
      let { phase: e, loser: t } = this.view,
        n = e === `lose` && t && this.view.seats.some((e) => e.seat === t) ? t : ``,
        r = this.spread;
      (r && r.seat !== n && ((this.spread = null), this.sendSpreadHome(r)),
        n && !this.spread && (this.spread = this.makeSpread(n)));
      for (let e of this.spread?.cards ?? [])
        (e.source.setAlpha(0),
          e.label?.setAlpha(0),
          this.spread.mine && e.source.disableInteractive());
    }
    makeSpread(e) {
      let t = this.view.seats[0]?.seat === e;
      if (t && this.view.watching) return null;
      let n = this.seatGroups.get(e),
        r = t
          ? this.myCards.flatMap((e, t) => {
              let n = this.hand[t];
              return e.dead || !n
                ? []
                : [{ source: n, index: t, label: this.handLabels[t] ?? null, texture: pt(e) }];
            })
          : (n?.cards.slice(0, 2 - this.shownOf(e).lost.length) ?? []).map((e, t) => ({
              source: e,
              index: t,
              label: null,
              texture: J,
            }));
      if (r.length < 2) return null;
      let i = !O(),
        { width: a, height: o } = this.frame,
        s = this.add
          .rectangle(-20, -20, a + 40, o + 40, 328458, 1)
          .setOrigin(0)
          .setDepth(38)
          .setAlpha(0);
      this.tweens.add({ targets: s, alpha: t ? 0.62 : 0.45, duration: i ? 280 : 0 });
      let { w: c, slots: l } = this.spreadLayout(r.length),
        u = { seat: e, mine: t, cards: [], shade: s, caption: null, crack: null, chosen: !1 };
      if (!t) {
        let t = this.view.seats.find((t) => t.seat === e)?.name ?? ``,
          { plaque: n, stage: r } = this.frame;
        ((u.caption = this.label(`${t} đang chọn 1 lá để lật bỏ…`, 18, `#ffd166`)
          .setDepth(42)
          .setPosition(n.x, n.y - (c * q) / 2 - c * 0.12 - 24 * r.unit)),
          i &&
            (u.caption.setScale(1.4).setAlpha(0),
            this.tweens.add({
              targets: u.caption,
              scale: 1,
              alpha: 1,
              duration: 300,
              ease: `Back.easeOut`,
            })));
      }
      return (
        (u.cards = r.map(({ source: e, index: n, label: r, texture: a }, o) => {
          let s = l[o],
            d = this.add
              .image(e.x, e.y, a)
              .setDepth(40 + o * 0.01)
              .setAngle(e.angle);
          d.setScale(e.displayWidth / d.width);
          let f = c / d.width;
          return (
            i
              ? this.tweens.add({
                  targets: d,
                  x: s.x,
                  y: s.y,
                  angle: s.angle,
                  scale: f,
                  delay: o * 90,
                  duration: 460,
                  ease: `Back.easeOut`,
                })
              : d.setPosition(s.x, s.y).setAngle(s.angle).setScale(f),
            t &&
              (d.setInteractive({ cursor: `pointer` }),
              d.on(`pointerover`, () => {
                u.chosen ||
                  this.tweens.isTweening(d) ||
                  (this.handlers.onHover?.(), d.setY(s.y - c * 0.1).setScale(f * 1.06));
              }),
              d.on(`pointerout`, () => {
                u.chosen || this.tweens.isTweening(d) || d.setY(s.y).setScale(f);
              }),
              d.on(`pointerup`, () => {
                if (!u.chosen && this.view.canLose) {
                  u.chosen = !0;
                  for (let e of u.cards) e.image.disableInteractive();
                  this.handlers.onLose(n);
                }
              })),
            { image: d, index: n, source: e, label: r, slot: s, scale: f }
          );
        })),
        u
      );
    }
    loseFromSpread(e, t) {
      let n = e.role,
        { stage: r } = this.frame;
      this.dropCaption(t);
      for (let e of t.cards)
        (e.image.disableInteractive(),
          this.tweens.killTweensOf(e.image),
          e.image.setPosition(e.slot.x, e.slot.y).setAngle(e.slot.angle).setScale(e.scale));
      let i = t.mine
        ? t.cards.find((e) => {
            let t = this.myCards[e.index];
            return t && !t.dead && t.role === n;
          })
        : t.cards[t.cards.length - 1];
      if (!i) return this.sendSpreadHome(t);
      t.mine && (this.myCards[i.index] = { role: n, dead: !0 });
      let a = i.image;
      (t.mine ||
        this.tweens.chain({
          targets: a,
          tweens: [
            { scaleX: 0, y: i.slot.y - 12 * r.unit, duration: 190, ease: `Sine.easeIn` },
            {
              scaleX: i.scale,
              y: i.slot.y,
              duration: 230,
              ease: `Back.easeOut`,
              onStart: () => a.setTexture(X(n)),
            },
          ],
        }),
        this.time.delayedCall(t.mine ? 0 : We.crack, () => {
          (I(this, this.flash, $.small, 0.3, 16738906, () => this.shake.add(t.mine ? 0.35 : 0.25)),
            a.setTint(9075320),
            (t.crack = this.crack(a)),
            this.sparks(a.x, a.y, [7234144, 3811880, 12101792], 14, a.displayWidth * 1.4),
            Z(this, r, a.x, a.y - a.displayHeight / 2 - 14 * r.unit, `Mất ${U(n)}`, `warn`, {
              tier: `money`,
            }));
        }),
        this.time.delayedCall(We.back, () =>
          this.sendSpreadHome(t, i, () => {
            t.mine || this.shownOf(t.seat).lost.push(n);
          }),
        ));
    }
    dropCaption(e) {
      let t = e.caption;
      ((e.caption = null),
        t &&
          (this.tweens.killTweensOf(t),
          this.tweens.add({
            targets: t,
            alpha: 0,
            duration: O() ? 0 : 220,
            onComplete: () => t.destroy(),
          })));
    }
    sendSpreadHome(e, t, n) {
      let { handW: r, seatW: i } = this.frame,
        a = !O(),
        o = e.crack;
      this.dropCaption(e);
      let s = e.cards.length,
        c = () => {
          if (!(--s > 0)) {
            (o?.destroy(), n?.());
            for (let t of e.cards)
              (t.image.destroy(),
                t.source.setAlpha(1),
                t.label?.setAlpha(1),
                e.mine && t.source.setInteractive());
            e.mine ? this.paintHand() : this.paintSeat(e.seat);
          }
        };
      (this.tweens.add({
        targets: e.shade,
        alpha: 0,
        duration: a ? 360 : 0,
        onComplete: () => e.shade.destroy(),
      }),
        e.cards.forEach((n, s) => {
          let l = n.image;
          this.tweens.killTweensOf(l);
          let u = e.mine ? this.handSlot(n.index) : null,
            d = u
              ? {
                  x: u.x,
                  y: u.y + (this.myCards[n.index]?.dead ? r * 0.12 : 0),
                  angle: u.angle,
                  scale: r / l.width,
                }
              : { x: n.source.x, y: n.source.y, angle: n.source.angle, scale: i / l.width };
          if (!a) return c();
          let f = { delay: s * 70, duration: 420, ease: `Cubic.easeInOut` };
          (o &&
            n === t &&
            this.tweens.add({
              targets: o,
              x: d.x,
              y: d.y,
              angle: d.angle,
              scale: d.scale / l.scaleY,
              ...f,
            }),
            this.tweens.add({
              targets: l,
              x: d.x,
              y: d.y,
              angle: d.angle,
              scale: d.scale,
              ...f,
              onComplete: c,
            }));
        }));
    }
    showLose(e) {
      let t = this.spread?.seat === e.seat ? this.spread : null;
      if (t) return ((this.spread = null), this.loseFromSpread(e, t));
      let n = e.role,
        r = this.view.seats[0]?.seat === e.seat,
        i = this.seatSpot(e.seat);
      if (
        (Z(this, this.frame.stage, i.x, i.y - this.frame.seatW, `Mất ${U(n)}`, `warn`, {
          tier: `small`,
        }),
        r)
      ) {
        let e = this.myCards.findIndex((e) => !e.dead && e.role === n),
          t = e >= 0 ? e : this.myCards.findLastIndex((e) => !e.dead && e.role === null),
          r = t >= 0 ? this.hand[t] : void 0;
        (t >= 0 && (this.myCards[t] = { role: n, dead: !0 }),
          r &&
            (I(this, this.flash, $.small, 0.3, 16738906, () => this.shake.add(0.35)),
            this.time.delayedCall($.small, () => {
              (this.sparks(r.x, r.y, [7234144, 3811880, 12101792], 14, this.frame.handW),
                this.paintHand());
            })));
        return;
      }
      let a = this.seatGroups.get(e.seat),
        o = this.shownOf(e.seat);
      if (!a) return;
      let s = a.cards[1 - o.lost.length];
      if (!s) return;
      let c = s.scaleX;
      (this.tweens.chain({
        targets: s,
        tweens: [
          { scaleX: 0, y: s.y - 10 * this.frame.stage.unit, duration: 200, ease: `Sine.easeIn` },
          {
            scaleX: c,
            y: s.y,
            duration: 260,
            ease: `Back.easeOut`,
            onStart: () => {
              (o.lost.push(n), this.paintSeat(e.seat), s.setScale(0, Math.abs(s.scaleY)));
            },
          },
        ],
      }),
        this.time.delayedCall(470, () => {
          (this.shake.add(0.25),
            this.sparks(s.x, s.y, [7234144, 3811880, 12101792], 12, this.frame.seatW * 1.6));
        }));
    }
    showEliminated(e) {
      let t = this.seatSpot(e.seat),
        n = this.shownOf(e.seat);
      ((n.alive = !1),
        (n.coins = 0),
        Z(this, this.frame.stage, t.x, t.y, `BỊ LOẠI`, `warn`, { tier: `big`, durationMs: 1800 }));
      let r = this.seatGroups.get(e.seat);
      r
        ? this.tweens.add({
            targets: [...r.cards, r.coin, r.count],
            alpha: 0.45,
            duration: 900,
            ease: `Quad.easeOut`,
            onComplete: () => this.paintSeat(e.seat),
          })
        : (this.paintHand(),
          this.tweens.add({ targets: this.dim, alpha: 0.25, duration: 500, yoyo: !0, hold: 600 }));
    }
    showExchange(e) {
      let { deck: t, seatW: n } = this.frame,
        r = this.seatSpot(e.seat);
      for (let e = 0; e < 2; e++) {
        let i = this.add
          .image(r.x, r.y, J)
          .setDisplaySize(n, n * q)
          .setDepth(45)
          .setAlpha(0);
        this.tweens.add({
          targets: i,
          alpha: 1,
          x: t.x,
          y: t.y,
          angle: 180,
          delay: 120 + e * 160,
          duration: 420,
          ease: `Cubic.easeInOut`,
          onComplete: () => i.destroy(),
        });
      }
      this.time.delayedCall(800, () => {
        for (let e of this.deckImages)
          this.tweens.add({
            targets: e,
            x: e.x + A.Math.Between(-6, 6),
            duration: 60,
            yoyo: !0,
            repeat: 2,
          });
        this.view.seats[0]?.seat === e.seat && this.refreshMine(!0);
      });
    }
    showWin(e) {
      let t = this.seatSpot(e.seat),
        { bigW: n } = this.frame,
        r = this.add.graphics().setDepth(57),
        i = n * 0.9,
        a = i * 0.6;
      for (let [e, t] of [
        [1707018, 1.12],
        [Q.gold, 1],
      ]) {
        let n = i * t,
          o = a * t;
        (r.fillStyle(e, 1).fillRect(-n / 2, 0, n, o / 2),
          r
            .fillTriangle(-n / 2, 0.5, -n / 2, -o / 2, -n / 4, 0.5)
            .fillTriangle(-n / 4, 0.5, 0, -o / 2, n / 4, 0.5)
            .fillTriangle(n / 4, 0.5, n / 2, -o / 2, n / 2, 0.5));
      }
      r.fillStyle(Q.red, 1)
        .fillCircle(0, a / 4, a / 8)
        .fillCircle(-i / 3, a / 4, a / 10)
        .fillCircle(i / 3, a / 4, a / 10);
      let o = { x: t.x, y: t.y - this.frame.seatW * 1.3 };
      (r.setPosition(o.x, o.y - n * 3).setAlpha(0),
        this.tweens.add({
          targets: r,
          y: o.y,
          alpha: 1,
          delay: 700,
          duration: 700,
          ease: `Bounce.easeOut`,
        }),
        this.time.delayedCall(1e3, () => this.burst(o, Q.gold)));
    }
  };
function jt(e, t, n, r = 1, i = 1) {
  let a = (e) => (e * Math.PI) / 180;
  if (t <= 1) return a(270);
  let o = n ? 28 : 20,
    [s, c] = t <= 3 ? [180, 360] : [180 - o, 360 + o],
    l = t <= 3 ? (e + 1) / (t + 1) : e / (t - 1),
    u = [0];
  for (let e = 1; e <= 120; e++) {
    let t = a(s + ((c - s) * (e - 1)) / 120),
      n = a(s + ((c - s) * e) / 120);
    u.push(u[e - 1] + Math.hypot(r * (Math.cos(n) - Math.cos(t)), i * (Math.sin(n) - Math.sin(t))));
  }
  let d = l * u[120],
    f = 1;
  for (; f < 120 && u[f] < d;) f++;
  let p = (d - u[f - 1]) / Math.max(1e-6, u[f] - u[f - 1]);
  return a(s + ((c - s) * (f - 1 + p)) / 120);
}
function Mt(e, t, n, r, i, a, o = 0.006) {
  let s = e.createOscillator();
  ((s.type = `sine`), s.frequency.setValueAtTime(r, n));
  let c = e.createGain();
  (c.gain.setValueAtTime(1e-4, n),
    c.gain.exponentialRampToValueAtTime(i, n + o),
    c.gain.exponentialRampToValueAtTime(1e-4, n + a),
    s.connect(c).connect(t),
    s.start(n),
    s.stop(n + a + 0.02));
}
function Nt(e, t, n, r, i, a, o, s) {
  let c = n + i,
    l = a * r;
  for (let [n, r, i] of [
    [1, 1, 1],
    [1.48, 0.55, 0.8],
    [2.02, 0.42, 0.6],
    [2.74, 0.3, 0.45],
    [3.93, 0.16, 0.3],
  ])
    Mt(e, t, c, l * n, s * r, o * i, 0.012);
  R(e, t, n, r, { at: i, length: 0.06, level: s * 0.6, filter: `lowpass`, freq: 700, q: 0.8 });
}
function Pt(e, t, n, r, i, a, o, s) {
  let c = n + i,
    l = a * r;
  for (let [n, r, i] of [
    [0.5, 0.7, 1],
    [1, 1, 0.8],
    [1.19, 0.45, 0.6],
    [1.5, 0.35, 0.5],
    [2, 0.3, 0.4],
    [2.52, 0.18, 0.25],
  ])
    Mt(e, t, c, l * n, s * r, o * i, 0.003);
  R(e, t, n, r, { at: i, length: 0.025, level: s * 0.7, filter: `bandpass`, freq: 3200, q: 1.5 });
}
function Ft(e, t, n, r, i, a) {
  let o = 2350 + Math.random() * 300;
  (R(e, t, n, r, { at: i, length: 0.012, level: a * 0.8, filter: `highpass`, freq: 5e3, q: 0.7 }),
    Oe(e, t, n, r, i, o, 0.22, a * 0.55),
    Oe(e, t, n, r, i + 0.002, o * 1.58, 0.14, a * 0.3));
}
function It(e, t, n) {
  if (typeof e.createStereoPanner != `function`) return t;
  let r = e.createStereoPanner();
  return ((r.pan.value = n), r.connect(t), r);
}
var Lt = { duke: 392, assassin: 329.63, captain: 293.66, ambassador: 440, contessa: 523.25 };
function Rt(e, t, n, r, i, a, o) {
  for (let s = 0; s < i; s++) {
    let c = (s / i) * a + Math.random() * 0.02;
    Ft(e, t, n, r * (1 - s * 0.012), c, o * (1 - s * 0.05));
  }
  B(e, t, n, r, a * 0.6, 260, 150, 0.08, o * 0.25);
}
var zt = {
    hover: V.hover,
    pick: V.pick,
    deny: V.deny,
    flip: L((e, t, n, r) => {
      (R(e, t, n, r, {
        at: 0,
        length: 0.11,
        level: 0.13,
        filter: `bandpass`,
        freq: 1200,
        sweepTo: 2400,
        q: 0.6,
        attack: 0.045,
      }),
        R(e, t, n, r, {
          at: 0.085,
          length: 0.018,
          level: 0.06,
          filter: `bandpass`,
          freq: 2200,
          q: 1.4,
          attack: 0.002,
        }));
    }),
    zap: V.zap,
    shuffle: V.shuffle,
    coin: L((e, t, n, r) => {
      (Ft(e, t, n, r, 0, 0.42), B(e, t, n, r, 0.003, 520, 380, 0.04, 0.08));
    }),
    pay: L((e, t, n, r) => {
      (R(e, t, n, r, {
        at: 0,
        length: 0.12,
        level: 0.18,
        filter: `bandpass`,
        freq: 2600,
        sweepTo: 1400,
        q: 1.2,
        attack: 0.04,
      }),
        Ft(e, t, n, r * 0.85, 0.1, 0.3));
    }),
    pour: L((e, t, n, r) => Rt(e, t, n, r, 7, 0.22, 0.32)),
    snatch: L((e, t, n, r) => {
      (R(e, t, n, r, {
        at: 0,
        length: 0.11,
        level: 0.45,
        filter: `bandpass`,
        freq: 900,
        sweepTo: 2800,
        q: 1.4,
        attack: 0.05,
      }),
        B(e, t, n, r, 0.1, 240, 120, 0.06, 0.3),
        Rt(e, t, n, r * 1.1, 4, 0.08, 0.28));
    }),
    gong: z((e, t, n, r) => {
      (Nt(e, t, n, r, 0, 392, 2.4, 0.3), B(e, t, n, r, 0, 140, 70, 0.25, 0.35));
    }),
    knock: L((e, t, n, r) => {
      for (let i of [0, 0.13])
        (B(e, t, n, r, i, 820, 660, 0.09, 0.32),
          R(e, t, n, r, {
            at: i,
            length: 0.03,
            level: 0.25,
            filter: `bandpass`,
            freq: 1300,
            q: 3,
          }));
    }),
    pass: L((e, t, n, r) => {
      (B(e, t, n, r, 0, 210, 140, 0.07, 0.22),
        R(e, t, n, r, { at: 0, length: 0.04, level: 0.12, filter: `lowpass`, freq: 700 }));
    }),
    tick: L((e, t, n, r) => {
      (B(e, t, n, r, 0, 980, 760, 0.06, 0.35),
        R(e, t, n, r, { at: 0, length: 0.02, level: 0.3, filter: `bandpass`, freq: 1500, q: 4 }));
    }),
    heartbeat: (e, t, { start: n, pitch: r }) => {
      let i = e.createBiquadFilter();
      ((i.type = `lowpass`),
        (i.frequency.value = 220),
        i.connect(t),
        B(e, i, n, r, 0, 78, 44, 0.16, 0.85),
        B(e, i, n, r, 0.2, 66, 40, 0.2, 0.6));
    },
    riser: z((e, t, n, r) => {
      (R(e, t, n, r, {
        at: 0,
        length: 0.95,
        level: 0.22,
        filter: `bandpass`,
        freq: 260,
        sweepTo: 3600,
        q: 2.2,
        attack: 0.9,
      }),
        ge([{ freq: 196, at: 0, length: 0.95, wave: `triangle`, level: 0.08, slideTo: 784 }])(
          e,
          t,
          { start: n, pitch: r },
        ));
    }),
    stamp: z((e, t, n, r) => {
      (R(e, t, n, r, {
        at: 0,
        length: 0.13,
        level: 0.3,
        filter: `lowpass`,
        freq: 600,
        sweepTo: 2200,
        q: 0.8,
        attack: 0.12,
      }),
        R(e, t, n, r, {
          at: 0.13,
          length: 0.035,
          level: 0.65,
          filter: `highpass`,
          freq: 2e3,
          q: 0.6,
        }),
        B(e, t, n, r, 0.13, 150, 36, 0.5, 0.95),
        R(e, t, n, r, { at: 0.13, length: 0.2, level: 0.5, filter: `lowpass`, freq: 420, q: 0.7 }),
        ke(e, t, n, r, 0.13, 110, 70, 0.3, 0.12));
    }),
    block: z((e, t, n, r) => {
      (R(e, t, n, r, { at: 0, length: 0.05, level: 0.6, filter: `bandpass`, freq: 2600, q: 6 }),
        B(e, t, n, r, 0, 190, 90, 0.18, 0.55));
      for (let [i, a] of [
        [1130, 0.2],
        [1735, 0.14],
        [2890, 0.1],
        [4210, 0.05],
      ])
        Mt(e, t, n, i * r, a, 0.9, 0.002);
    }),
    blocked: L((e, t, n, r) => {
      (B(e, t, n, r, 0, 160, 70, 0.2, 0.45), ke(e, t, n, r, 0.02, 262, 175, 0.4, 0.16));
    }),
    truth: z((e, t, n, r) => {
      (Pt(e, t, n, r, 0, 1046.5, 1.6, 0.18),
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((i, a) =>
          Oe(e, t, n, r, 0.05 + a * 0.06, i, 0.6, 0.18),
        ),
        R(e, t, n, r, {
          at: 0.1,
          length: 0.8,
          level: 0.07,
          filter: `highpass`,
          freq: 6e3,
          attack: 0.2,
        }));
    }),
    lie: z((e, t, n, r) => {
      B(e, t, n, r, 0, 160, 50, 0.35, 0.7);
      for (let i = 0; i < 14; i++)
        R(e, t, n, r, {
          at: 0.01 + Math.random() * 0.3 * (i / 14),
          length: 0.03 + Math.random() * 0.05,
          level: 0.35 * (1 - i / 16),
          filter: `bandpass`,
          freq: 2800 + Math.random() * 5e3,
          q: 4,
        });
      (ke(e, t, n, r, 0, 233, 98, 0.7, 0.24), ke(e, t, n, r, 0, 349, 147, 0.5, 0.1));
    }),
    slash: z((e, t, n, r) => {
      (R(e, t, n, r, {
        at: 0,
        length: 0.17,
        level: 0.5,
        filter: `highpass`,
        freq: 6500,
        sweepTo: 1300,
        q: 0.9,
        attack: 0.12,
      }),
        R(e, t, n, r, {
          at: 0.16,
          length: 0.05,
          level: 0.8,
          filter: `bandpass`,
          freq: 3200,
          q: 2.5,
        }),
        B(e, t, n, r, 0.16, 130, 48, 0.3, 0.7),
        Mt(e, t, n + 0.16, 3150 * r, 0.08, 1.1, 0.002),
        Mt(e, t, n + 0.16, 4620 * r, 0.05, 0.8, 0.002));
    }),
    coup: z((e, t, n, r) => {
      [0, 0.3, 0.52, 0.66, 0.76].forEach((i, a) => {
        (B(e, t, n, r, i, 120, 52, 0.35, 0.5 + a * 0.08),
          R(e, t, n, r, { at: i, length: 0.07, level: 0.25, filter: `lowpass`, freq: 900 }));
      });
      let i = 0.86;
      (R(e, t, n, r, { at: i, length: 0.06, level: 0.45, filter: `highpass`, freq: 1500, q: 0.5 }),
        B(e, t, n, r, i, 95, 24, 1, 0.9),
        R(e, t, n, r, {
          at: i,
          length: 1.4,
          level: 0.4,
          filter: `lowpass`,
          freq: 2400,
          sweepTo: 110,
          q: 0.6,
        }),
        Nt(e, t, n, r, i, 98, 3, 0.32));
    }),
    crumble: L((e, t, n, r) => {
      for (let i = 0; i < 12; i++)
        R(e, t, n, r, {
          at: Math.random() * 0.32,
          length: 0.015 + Math.random() * 0.03,
          level: 0.18 + Math.random() * 0.2,
          filter: `bandpass`,
          freq: 900 + Math.random() * 2600,
          q: 2,
        });
      (B(e, t, n, r, 0, 180, 60, 0.3, 0.5), ke(e, t, n, r, 0.05, 196, 131, 0.5, 0.1));
    }),
    toll: z((e, t, n, r) => Pt(e, t, n, r, 0, 196, 3.2, 0.24)),
    swap: L((e, t, n, r) => {
      (R(e, t, n, r, {
        at: 0,
        length: 0.16,
        level: 0.25,
        filter: `bandpass`,
        freq: 1800,
        sweepTo: 900,
        q: 1,
        attack: 0.06,
      }),
        R(e, t, n, r, {
          at: 0.42,
          length: 0.14,
          level: 0.22,
          filter: `bandpass`,
          freq: 900,
          sweepTo: 2200,
          q: 1,
          attack: 0.05,
        }),
        B(e, t, n, r, 0.56, 880, 840, 0.08, 0.1));
    }),
    aim: L((e, t, n, r) => {
      (R(e, t, n, r, { at: 0, length: 0.02, level: 0.3, filter: `highpass`, freq: 3500 }),
        Oe(e, t, n, r, 0.01, 1568, 0.18, 0.16),
        Oe(e, t, n, r, 0.06, 2093, 0.2, 0.12));
    }),
    taiko: z((e, t, n, r) => {
      (R(e, t, n, r, { at: 0, length: 0.05, level: 0.5, filter: `bandpass`, freq: 900, q: 1.2 }),
        B(e, t, n, r, 0, 110, 46, 0.7, 0.95),
        B(e, t, n, r, 0.005, 180, 90, 0.25, 0.35),
        R(e, t, n, r, {
          at: 0,
          length: 0.4,
          level: 0.25,
          filter: `lowpass`,
          freq: 300,
          sweepTo: 80,
        }));
    }),
    ignite: L((e, t, n, r) => {
      R(e, t, n, r, {
        at: 0,
        length: 0.35,
        level: 0.3,
        filter: `bandpass`,
        freq: 500,
        sweepTo: 2200,
        q: 0.9,
        attack: 0.15,
      });
      for (let i = 0; i < 7; i++)
        R(e, t, n, r, {
          at: 0.2 + Math.random() * 0.4,
          length: 0.012,
          level: 0.12 + Math.random() * 0.1,
          filter: `highpass`,
          freq: 3e3 + Math.random() * 3e3,
        });
    }),
    deal: L((e, t, n, r) => {
      let i = It(e, t, (Math.random() - 0.5) * 0.7);
      (R(e, i, n, r, {
        at: 0,
        length: 0.16,
        level: 0.16,
        filter: `bandpass`,
        freq: 3800,
        sweepTo: 1600,
        q: 0.7,
        attack: 0.04,
      }),
        R(e, i, n, r, {
          at: 0.01,
          length: 0.1,
          level: 0.05,
          filter: `highpass`,
          freq: 6e3,
          attack: 0.03,
        }),
        R(e, i, n, r, {
          at: 0.13,
          length: 0.015,
          level: 0.06,
          filter: `bandpass`,
          freq: 2600,
          q: 1.6,
          attack: 0.002,
        }));
    }),
    fanfare: De(
      ge([
        { freq: 392, at: 0, length: 0.16, wave: `square`, level: 0.12 },
        { freq: 392, at: 0.18, length: 0.1, wave: `square`, level: 0.1 },
        { freq: 523.25, at: 0.3, length: 0.18, wave: `square`, level: 0.13 },
        { freq: 659.25, at: 0.5, length: 0.18, wave: `square`, level: 0.13 },
        { freq: 783.99, at: 0.7, length: 0.9, wave: `square`, level: 0.14 },
        { freq: 523.25, at: 0.7, length: 0.9, wave: `triangle`, level: 0.2 },
        { freq: 261.63, at: 0.7, length: 1, wave: `triangle`, level: 0.22 },
      ]),
    ),
    crown: z((e, t, n, r) => Nt(e, t, n, r, 0, 130.81, 3.4, 0.3)),
    turn: Ee,
    lose: me.lose,
  },
  Bt = {
    pick: `select`,
    aim: `select`,
    deny: `invalid`,
    truth: `place`,
    lie: `heavy`,
    lose: `loss`,
  },
  Vt = (e) => 2 ** (Math.min(e, 12) / 12);
function Ht(e, t, n, r) {
  let i = a,
    o = (e) => n + e / 1e3;
  switch (t.kind) {
    case `declare`:
      t.role
        ? (e(`gong`, { volume: 0.75, rate: Lt[t.role] / 392, delay: o(380) }),
          e(`flip`, { volume: 0.35, delay: o(60) }))
        : (e(`knock`, {
            volume: 0.6,
            rate: t.move === `coup` ? 0.7 : 1,
            pitchJitter: 0.03,
            delay: o(0),
          }),
          t.move === `income` && e(`flip`, { volume: 0.35, rate: 0.9, delay: o(i.income + 200) }));
      break;
    case `coins`: {
      let n = Math.abs(t.amount ?? 0),
        r = (t.amount ?? 0) < 0;
      t.target && e(`snatch`, { volume: 0.6, delay: o(0) });
      for (let t = 0; t < n; t++)
        r
          ? e(`pay`, {
              volume: 0.45,
              pitchJitter: 0.04,
              rate: 1 / Vt(t),
              delay: o(t * i.coin + i.coinFlight - 120),
            })
          : e(`coin`, {
              volume: 0.55,
              pitchJitter: 0.03,
              rate: Vt(t * 2),
              delay: o(t * i.coin + i.coinFlight),
            });
      !r && n >= 3 && e(`pour`, { volume: 0.3, delay: o((n - 1) * i.coin + i.coinFlight + 20) });
      break;
    }
    case `pass`:
      e(`pass`, { volume: 0.5, pitchJitter: 0.06, delay: o(0) });
      break;
    case `block`:
      (e(`snatch`, { volume: 0.25, rate: 0.7, delay: o(0) }),
        e(`block`, { volume: 0.8, delay: o(480) }),
        t.target === r && setTimeout(() => k(60), n * 1e3 + 480));
      break;
    case `challenge`: {
      (e(`zap`, { volume: 0.6, delay: o(80) }),
        setTimeout(() => k(t.target === r || t.seat === r ? 120 : 40), n * 1e3 + 190));
      let a = i.challengeStamp;
      (e(`heartbeat`, { volume: 0.7, delay: o(a + 120) }),
        e(`heartbeat`, { volume: 0.8, rate: 1.05, delay: o(a + 620) }),
        e(`heartbeat`, { volume: 0.9, rate: 1.1, delay: o(a + 1060) }),
        e(`riser`, { volume: 0.5, delay: o(a + i.suspense - 950) }));
      let s = a + i.suspense;
      (t.truthful && e(`flip`, { volume: 0.6, delay: o(s + i.flip / 2 - 85) }),
        e(t.truthful ? `truth` : `lie`, { volume: 0.75, delay: o(s + i.flip / 2) }));
      break;
    }
    case `swap`:
      (e(`flip`, { volume: 0.5, delay: o(Ue.faceDown + 120) }),
        e(`swap`, { volume: 0.5, delay: o(Ue.toDeck) }),
        e(`shuffle`, { volume: 0.4, delay: o(Ue.shuffle) }),
        e(`swap`, { volume: 0.45, rate: 1.1, delay: o(Ue.draw) }));
      break;
    case `strike`:
      t.move === `coup`
        ? (e(`coup`, { volume: 0.9, delay: o(0) }),
          setTimeout(() => k(t.target === r ? 400 : 120), n * 1e3 + 860))
        : (e(`slash`, { volume: 0.85, delay: o(70) }),
          setTimeout(() => k(t.target === r ? 200 : 60), n * 1e3 + 230));
      break;
    case `blocked`:
      e(`blocked`, { volume: 0.6, delay: o(0) });
      break;
    case `lose`:
      (e(`crumble`, { volume: 0.7, pitchJitter: 0.04, delay: o(t.seat === r ? 0 : We.crack) }),
        t.seat === r && setTimeout(() => k(150), n * 1e3));
      break;
    case `eliminated`:
      e(`toll`, { volume: 0.75, delay: o(0) });
      break;
    case `exchange`:
      (e(`swap`, { volume: 0.4, rate: 1.1, delay: o(100) }),
        e(`shuffle`, { volume: 0.45, delay: o(800) }));
      break;
    case `win`:
      (e(`fanfare`, { volume: 0.6, delay: o(500) }),
        e(`crown`, { volume: 0.7, delay: o(1350) }),
        r && t.seat !== r && e(`lose`, { volume: 0.45, delay: o(2600) }));
  }
}
function Ut(e, t, n, r) {
  let a = l,
    o = (e) => e / 1e3;
  (e(`ignite`, { volume: 0.5, delay: o(120) }),
    e(`ignite`, { volume: 0.45, rate: 0.9, delay: o(380) }),
    i.forEach((t, n) => {
      let r = a.parade + 560 + n * a.paradeStep + 130;
      (e(`flip`, { volume: 0.4, delay: o(r - 85) }),
        e(`gong`, { volume: 0.55, rate: Lt[t] / 392, delay: o(r) }));
    }),
    i.forEach((t, n) =>
      e(`flip`, {
        volume: 0.3,
        rate: 0.92,
        pitchJitter: 0.04,
        delay: o(a.shuffle - 120 + n * 30 + 110 - 85),
      }),
    ));
  for (let t = 0; t < 3; t++)
    e(`shuffle`, { volume: 0.5, pitchJitter: 0.05, delay: o(a.shuffle + 450 + t * 200 + 90) });
  let s = t * 2;
  for (let t = 0; t < s; t++)
    e(`deal`, {
      volume: 0.5,
      pitchJitter: 0.04,
      rate: 2 ** (Math.min(t, 12) / 40),
      delay: o(a.deal + (t * a.dealSpan) / s + 40),
    });
  (n.forEach((t, n) => {
    let r = a.reveal + n * 320 + 150;
    e(`flip`, { volume: 0.6, rate: n ? 1.04 : 1, delay: o(r - 85) });
  }),
    e(`pour`, { volume: 0.35, delay: o(a.coins + 100) }),
    r.forEach((t, n) => {
      for (let r = 0; r < t; r++)
        e(`coin`, {
          volume: 0.4,
          pitchJitter: 0.03,
          rate: Vt(r * 2 + n),
          delay: o(a.coins + 450 + n * 110 + r * He.step + He.flight),
        });
    }),
    H.forEach((t, n) => {
      let r = n === H.length - 1;
      e(r ? `taiko` : `tick`, {
        volume: r ? 0.85 : 0.45,
        rate: r ? 1 : 1.1,
        delay: o(a.starter + t),
      });
    }),
    e(`crown`, { volume: 0.5, delay: o(a.starter + H[H.length - 1] + 40) }));
}
function Wt(e) {
  let t = he(zt, Bt),
    { synced: n } = e,
    { events: r, eventSeq: i, mySeat: a, roomId: o } = e,
    s = e.state?.game ?? 0,
    c = (0, W.useRef)(null);
  (0, W.useEffect)(() => {
    if (!n) {
      c.current = null;
      return;
    }
    let e = `${o}:${s}`,
      l = c.current;
    if ((!l || l.key !== e) && ((c.current = { key: e, seq: i, endsAt: 0 }), !l)) return;
    let u = c.current,
      d = r.filter((e) => e.seq > u.seq);
    if (!d.length) return;
    u.seq = i;
    let p = Math.max(0, u.endsAt - performance.now()) / 1e3;
    for (let e of d) {
      if (e.kind === `pass`) {
        Ht(t, e, 0, a);
        continue;
      }
      (Ht(t, e, p, a), (p += f(e) / 1e3));
    }
    u.endsAt = performance.now() + p * 1e3;
  }, [i, r, s, a, t, o, n]);
  let { introducing: l } = e,
    u = (0, W.useRef)(l);
  (0, W.useEffect)(() => {
    let n = u.current;
    if (((u.current = l), !l || n)) return;
    let r = e.players.filter((e) => e.seat).sort((e, t) => Number(e.seat) - Number(t.seat)),
      i = r.map((t) => e.state?.players?.[t.sessionId]?.coins ?? 2);
    Ut(
      t,
      r.length,
      e.cards.filter((e) => !e.dead).map((e) => e.role),
      i,
    );
  }, [l, t, e.cards, e.players, e.state?.players]);
  let { isMyTurn: d, reacting: p, mustLose: m, mustKeep: h } = e,
    g = (0, W.useRef)({ isMyTurn: d, reacting: p });
  (0, W.useEffect)(() => {
    let e = g.current;
    ((g.current = { isMyTurn: d, reacting: p }),
      d && !e.isMyTurn
        ? t(`turn`, { volume: 0.6, category: `game` })
        : p && !e.reacting && t(`aim`, { volume: 0.45, category: `game` }));
  }, [d, t, p]);
  let _ = n && (d || p || m || h) ? e.secondsLeft : null,
    v = (0, W.useRef)(null);
  (0, W.useEffect)(() => {
    let e = v.current;
    ((v.current = _),
      !(_ === null || e === null || _ === e || _ <= 0) &&
        (_ <= 5
          ? t(`tick`, { volume: 0.55, rate: 1 + (5 - _) * 0.06, category: `game` })
          : p && _ % 2 == 0 && t(`heartbeat`, { volume: 0.32, category: `game` })));
  }, [t, p, _]);
  let ee = (0, W.useCallback)(() => t(`hover`, { volume: 0.45, pitchJitter: 0.08 }), [t]),
    te = (0, W.useCallback)((e) => t(`pick`, { volume: 0.55, rate: Vt(e * 2) }), [t]),
    ne = (0, W.useCallback)(() => t(`aim`, { volume: 0.5 }), [t]),
    y = (0, W.useCallback)(() => t(`deny`, { volume: 0.5 }), [t]);
  return (0, W.useMemo)(() => ({ hover: ee, pick: te, aim: ne, deny: y }), [ne, y, ee, te]);
}
var Gt = {
    MATCH_NOT_PLAYING: `Chưa phải lúc này.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    NOT_ENOUGH_COINS: `Không đủ vàng.`,
    MUST_COUP: `Có từ 10 vàng: bạn phải Đảo chính.`,
    INVALID_TARGET: `Hãy chọn một người còn trong ván.`,
    CANNOT_REACT: `Bạn không thể phản ứng lúc này.`,
    NOTHING_TO_CHALLENGE: `Không có gì để nghi ngờ.`,
    CANNOT_BLOCK: `Bạn không thể chặn bằng vai này.`,
    NOT_LOSING: `Bạn không phải mất lá.`,
    INVALID_CARD: `Lá này không bỏ được.`,
    INVALID_KEEP: `Hãy giữ đúng số lá.`,
    BUSY: `Đợi một chút…`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng được đổi luật.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
    TABLE_FULL: `Bàn đã kín chỗ.`,
    NO_BOT: `Không còn máy nào để bớt.`,
  },
  Kt = [],
  qt = [],
  Jt = [],
  Yt = 700;
function Xt(t, n) {
  let [r, i] = (0, W.useState)(n),
    a = (0, W.useRef)(n),
    o = (0, W.useRef)(!0),
    s = (0, W.useRef)(0);
  return (
    (0, W.useEffect)(() => {
      if (o.current) {
        ((o.current = !1), (a.current = n), i(n));
        return;
      }
      if (n === a.current) return;
      let r = t.filter((e) => e.seq > a.current);
      a.current = n;
      let c = performance.now();
      s.current = Math.max(c, s.current) + e(r);
      let l = setTimeout(() => i(n), s.current - c);
      return () => clearTimeout(l);
    }, [t, n]),
    r >= n
  );
}
function Zt(e, t, n) {
  let [r, i] = (0, W.useState)(!1),
    a = (0, W.useRef)(null);
  return (
    (0, W.useEffect)(() => {
      if (!n) return;
      let r = a.current;
      if (((a.current = e), r === null || r === e || !t)) return;
      i(!0);
      let o = setTimeout(() => i(!1), l.total);
      return () => {
        (clearTimeout(o), i(!1));
      };
    }, [e, t, n]),
    r
  );
}
function Qt() {
  let e = te({ gameId: `dao-chinh`, rejectionText: Gt }),
    { room: r, state: i, send: a } = e,
    [c, l] = (0, W.useState)(null);
  (0, W.useEffect)(() => {
    if (!r) return;
    let e = r.onMessage(u, (e) => l({ ...e, roomId: r.roomId })),
      n = () => r.send(t, { type: `REQUEST_PRIVATE` });
    return (
      r.onReconnect(n),
      n(),
      () => {
        (e(), r.onReconnect.remove(n));
      }
    );
  }, [r]);
  let f = !!(
      c &&
      r &&
      i &&
      c.roomId === r.roomId &&
      c.game === i.game &&
      c.revision === i.revision
    ),
    [p, m] = (0, W.useState)(null),
    h = `${r?.roomId}:${i?.game}`;
  f &&
    c &&
    (p?.key !== h || p.cards !== c.cards) &&
    m({ key: h, cards: c.cards, exchange: c.exchange });
  let g = f && c ? c : p?.key === h ? p : null,
    _ = g?.cards ?? Kt,
    v = g?.exchange ?? qt,
    ee = i?.events,
    ne = i?.eventSeq ?? 0,
    y = (0, W.useMemo)(
      () =>
        Array.from(ee ?? [], (e) => ({
          seq: e.seq,
          kind: e.kind,
          seat: e.seat,
          target: e.target || void 0,
          move: e.move || void 0,
          role: e.role || void 0,
          amount: e.amount,
          truthful: e.truthful,
        })),
      [ee],
    ),
    re = i !== void 0 && e.players.length > 0,
    ie = Zt(i?.game ?? 0, e.matchStatus === `playing`, re),
    b = Xt(y, ne) && !ie,
    x = e.localPlayer?.seat ?? null,
    S = e.matchStatus === `playing`,
    C = i?.phase ?? `turn`,
    ae = e.connectionStatus === `connected`,
    w = S && ae && f && b && x !== null,
    T = i?.currentPlayer ?? ``,
    E = e.sessionId ? i?.players?.[e.sessionId] : void 0,
    oe = E?.coins ?? 0,
    se = E?.alive ?? !1,
    ce = i?.waiting ?? Jt,
    le = i?.passed ?? Jt,
    D = i?.move || null,
    ue = i?.target || null,
    de = i?.claim || null,
    fe = i?.blocker || null,
    pe = i?.blockRole || null,
    me = i?.loser || null,
    O = w && se && C === `turn` && T === x,
    k = O && oe >= 10,
    he = w && x !== null && ce.includes(x),
    ge = he && ((C === `react` && de !== null) || C === `blockReact`),
    _e =
      he && D && (C === `react` || C === `block`) && (D === `foreignAid` || ue === x) ? s[D] : qt,
    A = w && C === `lose` && me === x,
    ve = w && C === `exchange` && T === x && v.length > 0,
    j = _.filter((e) => !e.dead).length,
    [ye, M] = (0, W.useState)(null),
    N = `${h}:${i?.revision}:${O}`,
    [be, P] = (0, W.useState)(N);
  be !== N && (P(N), ye && !O && M(null));
  let [F, xe] = (0, W.useState)([]),
    Se = `${h}:${ve}:${v.join()}`,
    [Ce, I] = (0, W.useState)(Se);
  Ce !== Se && (I(Se), F.length && xe([]));
  let we = (0, W.useCallback)((e) => oe >= n[e], [oe]),
    Te = (0, W.useCallback)(
      (e, t) => {
        if (o(e) && !t) {
          M((t) => (t === e ? null : e));
          return;
        }
        (M(null), a({ type: `DECLARE`, move: e, ...(t ? { target: t } : {}) }));
      },
      [a],
    ),
    Ee = (0, W.useCallback)(
      (e) => {
        ye && (a({ type: `DECLARE`, move: ye, target: e }), M(null));
      },
      [ye, a],
    ),
    De = (0, W.useCallback)(() => M(null), []),
    L = (0, W.useCallback)(() => a({ type: `CHALLENGE` }), [a]),
    Oe = (0, W.useCallback)((e) => a({ type: `BLOCK`, role: e }), [a]),
    R = (0, W.useCallback)(() => a({ type: `PASS` }), [a]),
    z = (0, W.useCallback)((e) => a({ type: `LOSE`, index: e }), [a]),
    ke = (0, W.useCallback)(
      (e) => {
        xe((t) =>
          t.includes(e) ? t.filter((t) => t !== e) : t.length >= j ? [...t.slice(1), e] : [...t, e],
        );
      },
      [j],
    ),
    B = (0, W.useCallback)(() => {
      F.length === j && (a({ type: `KEEP`, indices: [...F] }), xe([]));
    }, [j, F, a]);
  (0, W.useEffect)(() => {
    if (!ve || F.length !== j) return;
    let e = setTimeout(B, Yt);
    return () => clearTimeout(e);
  }, [B, j, F.length, ve]);
  let V = i?.bots,
    Ae = V?.length ?? 0,
    je = (0, W.useMemo)(() => Array.from(V ?? []), [V, Ae]),
    Me = (0, W.useCallback)(() => a({ type: `ADD_BOT` }), [a]),
    Ne = (0, W.useCallback)((e) => a({ type: `REMOVE_BOT`, index: e }), [a]),
    Pe = (i?.secondsLeft ?? -1) >= 0 ? i.secondsLeft : null,
    H = i?.secondsTotal ?? 0;
  return {
    ...e,
    synced: re,
    cards: _,
    exchange: v,
    handSynced: f,
    mySeat: x,
    phase: C,
    playing: S,
    settled: b,
    introducing: ie,
    turnSeat: T,
    myCoins: oe,
    alive: se,
    waiting: ce,
    passed: le,
    move: D,
    target: ue,
    claim: de,
    blocker: fe,
    blockRole: pe,
    loser: me,
    events: y,
    eventSeq: ne,
    isMyTurn: O,
    mustCoup: k,
    reacting: he,
    canChallenge: ge,
    blockRoles: _e,
    mustLose: A,
    mustKeep: ve,
    keepCount: j,
    kept: F,
    aiming: ye,
    canAfford: we,
    declare: Te,
    aimAt: Ee,
    cancelAim: De,
    challenge: L,
    block: Oe,
    pass: R,
    lose: z,
    toggleKeep: ke,
    confirmKeep: B,
    bots: je,
    addBot: Me,
    removeBot: Ne,
    deckCount: i?.deckCount ?? 0,
    secondsLeft: Pe === null ? null : H > 0 ? Math.min(Pe, H) : Pe,
    secondsTotal: H,
    settings: {
      turnSeconds: i?.turnSeconds ?? d.turnSeconds,
      reactSeconds: i?.reactSeconds ?? d.reactSeconds,
    },
  };
}
function $t({ player: e, onHome: t }) {
  let n = Qt(),
    r = (0, W.useMemo)(() => Re(n), [n]),
    i = Wt(r),
    o = (0, W.useCallback)((e) => new At(e), []),
    { insets: s, bottomRef: c } = j(),
    l = n.matchStatus === `won` || n.matchStatus === `draw`,
    {
      showResult: u,
      showLobby: d,
      covered: f,
      dismissResult: p,
    } = ye(n, { delayMs: l ? a.win + 1500 : 0 }),
    h = g(n.chat.messages),
    [te, y] = (0, W.useState)([]),
    [re, ie] = (0, W.useState)(null),
    {
      state: b,
      cards: x,
      exchange: S,
      kept: C,
      mustKeep: ae,
      mustLose: w,
      aiming: T,
      mySeat: E,
      phase: oe,
      turnSeat: se,
      move: ce,
      target: le,
      claim: D,
      blocker: ue,
      blockRole: de,
      loser: fe,
      events: pe,
      isMyTurn: me,
      mustCoup: O,
      myCoins: k,
      reacting: he,
      canChallenge: ge,
      introducing: _e,
    } = n,
    A = (0, W.useMemo)(() => Re(Ae(n)), [n]),
    M = (0, W.useMemo)(() => Be(A), [A]),
    N = n.isSpectator,
    be = (0, W.useMemo)(() => (N ? Ve(M[0]) : x), [x, M, N]),
    P = n.matchStatus === `playing` || (l && !d),
    F = (0, W.useMemo)(
      () => (T ? M.filter((e) => !e.isMe && e.alive).map((e) => e.seat) : []),
      [T, M],
    ),
    { aimAt: xe, toggleKeep: Se, lose: Ce, declare: I, challenge: we, block: Te, pass: Ee } = n,
    De = (0, W.useCallback)(
      (e) => {
        (i.pick(C.length), Se(e));
      },
      [C.length, i, Se],
    ),
    L = (0, W.useCallback)(
      (e) => {
        (i.aim(), xe(e));
      },
      [xe, i],
    ),
    Oe = (0, W.useMemo)(
      () => ({
        onLose: Ce,
        onKeep: De,
        onDeclare: (e, t) => I(e, t),
        onAim: (e) => L(e),
        onChallenge: we,
        onPass: Ee,
        onLift: () => i.pick(0),
        onDeny: i.deny,
        onHover: i.hover,
        onSeats: y,
        onClaim: ie,
      }),
      [L, we, I, De, Ce, Ee, i],
    ),
    R = (0, W.useMemo)(
      () => ({
        matchKey: P ? `${b?.game ?? 0}` : ``,
        seats: P ? M : [],
        cards: P ? be : [],
        watching: N,
        exchange: S,
        kept: C,
        canKeep: ae,
        canLose: w,
        aimTargets: F,
        aiming: T,
        myTurn: me,
        mustCoup: O,
        myCoins: k,
        reacting: he,
        canChallenge: ge,
        phase: oe,
        turnSeat: se,
        move: ce,
        target: le,
        claim: D,
        blocker: ue,
        blockRole: de,
        loser: fe,
        events: pe,
        winner: b?.winner ?? ``,
        intro: _e,
        celebrate: l && !!E && b?.winner === E,
        insets: s,
        dimmed: f,
      }),
      [
        F,
        T,
        de,
        _e,
        fe,
        ue,
        ge,
        D,
        f,
        pe,
        S,
        l,
        P,
        s,
        me,
        C,
        ce,
        O,
        ae,
        w,
        k,
        E,
        oe,
        he,
        M,
        be,
        b?.game,
        b?.winner,
        le,
        se,
        N,
      ],
    );
  return (0, G.jsx)(v, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    playStatus: n.isMyTurn
      ? `Đến lượt bạn`
      : n.reacting
        ? `Bạn tin không?`
        : N
          ? `Đang xem Đảo Chính`
          : `Đang chơi Đảo Chính`,
    settings: (0, G.jsx)(m, { session: n }),
    guide: (0, G.jsx)(Ke, {}),
    canvas: (0, G.jsxs)(`div`, {
      className: `dao-chinh-theme dao-chinh-stage`,
      "data-intro": _e || void 0,
      children: [
        (0, G.jsx)(ve, {
          createScene: o,
          handlers: Oe,
          view: R,
          size: ut,
          pixelArt: !0,
          className: `dao-chinh-board`,
          label: `Bàn Đảo Chính`,
        }),
        (0, G.jsxs)(`div`, {
          className: `dao-chinh-overlays`,
          children: [
            P && !f && (0, G.jsx)(it, { session: A, anchors: te, bubbles: h, onAim: L }),
            P &&
              !f &&
              (0, G.jsx)(ct, {
                session: r,
                anchor: re,
                onChallenge: we,
                onPass: Ee,
                onBlock: Te,
                onHover: i.hover,
              }),
            P && !f && (0, G.jsx)(lt, { session: r }),
            u && (0, G.jsx)(_, { result: Fe(A), onNext: p }),
            d && (0, G.jsx)(en, { session: n, bubbles: h }),
            (0, G.jsx)(ne, {
              dockRef: c,
              className: `dao-chinh-bottom`,
              children: N ? (0, G.jsx)(ee, { session: n }) : (0, G.jsx)(Qe, {}),
            }),
          ],
        }),
      ],
    }),
  });
}
function en({ session: e, bubbles: t }) {
  let [n, r] = (0, W.useState)(null),
    i = (0, W.useCallback)(() => r(null), []),
    a = !!(e.sessionId && e.sessionId === e.ownerSessionId) && e.matchStatus !== `playing`,
    o = e.players.length + e.bots.length,
    s = e.bots.map((t, n) => ({
      id: `bot:${t}`,
      name: t,
      avatar: Ge(t),
      status: { label: `Máy` },
      ...(a
        ? {
            onSelect: (t) =>
              r({
                anchor: t,
                items: [
                  { label: `Bỏ máy`, icon: Ne, tone: `danger`, onPick: () => e.removeBot(n) },
                ],
              }),
          }
        : {}),
    }));
  return (0, G.jsxs)(G.Fragment, {
    children: [
      (0, G.jsx)(_e, {
        session: e,
        bubbles: t,
        startBlockedReason: o < 2 ? `Cần ít nhất 2 người: chạm một chỗ trống để thêm máy.` : null,
        extraEntries: s,
        ...(a && o < Math.min(6, e.state?.platform?.seatCount || 6)
          ? {
              onEmptySelect: (t) =>
                r({ anchor: t, items: [{ label: `Thêm máy`, icon: Me, onPick: e.addBot }] }),
            }
          : {}),
      }),
      n && a && (0, G.jsx)(Pe, { anchor: n.anchor, items: n.items, onClose: i }),
    ],
  });
}
export { $t as default };
