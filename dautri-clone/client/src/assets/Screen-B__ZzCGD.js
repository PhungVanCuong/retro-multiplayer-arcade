import {
  $s as e,
  B as t,
  Qs as n,
  ac as r,
  ec as i,
  ic as a,
  oc as o,
  rc as s,
  sc as c,
} from "./dist-BHXiPZMe.js";
import { _t as l, bt as u, vt as d, xt as f, yt as p } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as m,
  T as h,
  i as g,
  n as _,
  o as v,
  r as y,
  t as b,
  w as x,
} from "./useGameSession-BmMjMxGP.js";
import { t as S } from "./react-Cvdyeg_0.js";
import { t as C } from "./jsx-runtime-NZYk81nU.js";
import { t as w } from "./matchResult-htm9Q0XS.js";
import { b as T } from "./daoChinhArt-BWktG53T.js";
import { t as E } from "./native-D6ze-CHf.js";
import { at as D, en as O, q as k, tt as A } from "./index-CZ_B3WAM.js";
import { t as ee } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as j } from "./phaser.esm-CTbIuaw5.js";
import { t as te } from "./PhaserCanvas-Kxp5X29a.js";
import { t as ne } from "./useOverlayInsets-K-HKllx1.js";
import { t as re } from "./useResultPanel-DC9PQ5a_.js";
import { t as M } from "./TableSeatCard-0CEO3fIC.js";
import { r as N } from "./useAwaySeconds-BYcLI_30.js";
import { t as P } from "./fonts-CL3vIUaA.js";
import { i as F, r as I } from "./boardFx-BKhpmnDw.js";
import { t as L } from "./tableSeat-BybRhx9h.js";
import { t as R } from "./turnSound-DQ8asRmF.js";
import { t as ie } from "./useCountdownTicks-wUqv8bi8.js";
/* empty css                    */ import { t as ae } from "./finishedMatch-RHCyBnOf.js";
import { t as oe } from "./SeatCard-DoL-JMnL.js";
import { n as se, t as ce } from "./pin-clack-1-DT92qL9-.js";
function* le(e, t, n, r, i) {
  let { x: a, y: o } = e,
    s = t,
    c = 0;
  for (;;)
    (c > 0 ? (c--, (o += n)) : a + s < r || a + s > i ? ((c = 2), (o += n), (s = -s)) : (a += s),
      yield { x: a, y: o });
}
var ue = (e, t) => (t.x > e.x ? 0 : t.x < e.x ? 180 : t.y > e.y ? 90 : 270);
function z(e, t, n, i, a, o, s) {
  let c = le(t, n, i, a, o),
    l = [],
    u = (e) => {
      for (; l.length <= e;) l.push(c.next().value);
      return l[e];
    },
    d = [],
    f = t,
    p = 0;
  for (let t of e) {
    let e = u(p),
      n = u(p + 1),
      i = e.x - f.x === n.x - e.x && e.y - f.y === n.y - e.y;
    if (r(t) && i) (d.push({ x: e.x, y: e.y, angle: e.y === f.y ? 90 : 0 }), (f = e), (p += 1));
    else {
      let [t, r] = s ? [e, n] : [n, e];
      (d.push({ x: (e.x + n.x) / 2, y: (e.y + n.y) / 2, angle: ue(t, r) }), (f = n), (p += 2));
    }
  }
  let m = u(p);
  return { pieces: d, end: { x: m.x, y: m.y, dx: m.x - f.x, dy: m.y - f.y } };
}
function B(e, t, n) {
  let i = { pieces: [], ends: null, bounds: { minX: -1, maxX: 1, minY: -1, maxY: 1 } };
  if (!e.length) return i;
  let a = e[t];
  if (!a) return i;
  let o = Math.max(3, Math.floor((n - 1) / 2)),
    s = r(a),
    c = s ? { x: 0, y: 0, angle: 90 } : { x: -0.5, y: 0, angle: 0 },
    l = s ? { x: 0, y: 0 } : { x: -1, y: 0 },
    u = { x: 0, y: 0 },
    d = z(e.slice(0, t).reverse(), l, -1, -1, -o, o, !1),
    f = z(e.slice(t + 1), u, 1, 1, -o, o, !0),
    p = [...d.pieces.reverse(), c, ...f.pieces],
    m = { minX: 1 / 0, maxX: -1 / 0, minY: 1 / 0, maxY: -1 / 0 },
    h = (e, t, n, r) => {
      ((m.minX = Math.min(m.minX, e - n)),
        (m.maxX = Math.max(m.maxX, e + n)),
        (m.minY = Math.min(m.minY, t - r)),
        (m.maxY = Math.max(m.maxY, t + r)));
    };
  for (let e of p) {
    let t = e.angle === 0 || e.angle === 180;
    h(e.x, e.y, t ? 1 : 0.5, t ? 0.5 : 1);
  }
  for (let e of [d.end, f.end]) h(e.x, e.y, 0.5, 0.5);
  return { pieces: p, ends: { left: d.end, right: f.end }, bounds: m };
}
var V = S(),
  H = C();
function de({ session: e, onShowResult: t }) {
  let n = e.isMyTurn && !e.canPlay && e.stockCount > 0,
    r = e.feedback,
    i = e.matchStatus !== `playing` && t;
  return (0, H.jsx)(`div`, {
    className: `domino-action-bar`,
    "data-empty": (!n && !r && !i) || void 0,
    children:
      (n || r || i) &&
      (0, H.jsxs)(`div`, {
        className: `domino-action-main`,
        children: [
          r && (0, H.jsx)(`p`, { className: `domino-action-error`, role: `alert`, children: r }),
          n &&
            (0, H.jsxs)(`button`, {
              type: `button`,
              className: `btn game-btn domino-draw`,
              onClick: e.draw,
              children: [`Rút quân (`, e.stockCount, `)`],
            }),
          i && (0, H.jsx)(v, { className: `btn game-btn`, onClick: i }),
        ],
      }),
  });
}
function fe({ session: e, inLobby: t, bubbles: n, hudRef: r }) {
  let i = N(e.players, e.matchStatus),
    a = e.matchStatus === `playing` && e.phase === `turn`,
    o = [...e.players].sort((e, t) => Number(e.seat) - Number(t.seat)),
    s = o.findIndex((t) => t.sessionId === e.sessionId),
    c =
      s < 0 && o.length
        ? T(
            e,
            o.map((e) => e.seat ?? ``),
          )
        : null,
    l = Math.max(0, s >= 0 ? s : o.findIndex((e) => e.seat === c)),
    u = [...o.slice(l), ...o.slice(0, l)],
    d = e.turnSecondsLeft,
    f = e.state?.players,
    p = e.handNumber * 1e3 + e.chain.length * 5 + Number(e.state?.currentPlayer ?? 0);
  return (0, H.jsx)(`div`, {
    ref: r,
    className: `domino-hud${t ? ` is-dimmed` : ``}`,
    "data-count": u.length,
    children: u.map((r) => {
      let o = a && r.seat === e.state?.currentPlayer,
        s = f?.[r.sessionId]?.score ?? 0;
      return (0, H.jsx)(
        oe,
        {
          side: r.seat ?? ``,
          color: `#f0c76a`,
          player: r,
          isYou: r.sessionId === e.sessionId,
          isHost: r.sessionId === e.ownerSessionId,
          active: o,
          score: t ? null : s,
          scoreLabel: `${s}/${e.targetScore} điểm`,
          timer: o && d !== null ? { left: d, total: e.state?.turnSeconds ?? 30, turn: p } : null,
          bubble: n?.[r.sessionId] ?? null,
          awaySeconds: i[r.sessionId] ?? null,
          lean: !0,
        },
        r.sessionId,
      );
    }),
  });
}
function pe({ session: e, anchors: t, bubbles: n }) {
  let r = N(e.players, e.matchStatus),
    i = m(),
    a = e.matchStatus === `playing` && e.phase === `turn`,
    o = e.turnSecondsLeft,
    s = e.handNumber * 1e3 + e.chain.length * 5 + Number(e.state?.currentPlayer ?? 0);
  return (0, H.jsx)(`div`, {
    className: `domino-seats`,
    children: t.map((t) => {
      let c = e.players.find((e) => e.seat === t.seat);
      if (!c) return null;
      let l = a && c.seat === e.state?.currentPlayer,
        u = e.state?.players?.[c.sessionId]?.score ?? 0;
      return (0, H.jsx)(
        `div`,
        {
          className: `domino-seat`,
          "data-place": t.place,
          style: { left: t.x, top: t.y },
          children: (0, H.jsx)(M, {
            player: c,
            isYou: c.sessionId === e.sessionId,
            active: l,
            color: `#f0c76a`,
            detail: `${u} điểm`,
            timer: l && o !== null ? { left: o, total: e.state?.turnSeconds ?? 30, turn: s } : null,
            bubble: n?.[c.sessionId] ?? null,
            awaySeconds: r[c.sessionId] ?? null,
            onOpen: i(c),
          }),
        },
        t.seat,
      );
    }),
  });
}
function me(e) {
  let t = (t) => e.players.find((e) => e.seat === t)?.sessionId,
    n = (n) => e.state?.players?.[t(n) ?? ``]?.score ?? 0,
    r = e.players.flatMap((e) => (e.seat ? [e.seat] : [])).sort((e, t) => n(t) - n(e)),
    i = e.state?.winner || null;
  return w({
    session: e,
    seats: r,
    keepOrder: !0,
    winner: i,
    mySeat: e.mySeat,
    reason:
      i && n(i) < e.targetScore
        ? e.state?.endReason || `Những người khác đã rời bàn`
        : `Về đích ${e.targetScore} điểm sau ${e.handNumber} ván`,
    detail: (e) => `${n(e)} điểm`,
  });
}
var he = `/assets/1-Dow_le9I.webp`,
  ge = `/assets/10-Ca4H3a2q.webp`,
  _e = `/assets/11-Biohjo8_.webp`,
  ve = `/assets/12-BaZiy9Ig.webp`,
  ye = `/assets/13-DtQuykt_.webp`,
  be = `/assets/14-C1Bas-v6.webp`,
  xe = `/assets/15-CDF6s7dc.webp`,
  Se = `/assets/16-UOTcFL2c.webp`,
  Ce = `/assets/17-DzkwHLKy.webp`,
  we = `/assets/18-Khrfk2XV.webp`,
  Te = `/assets/19-BByatKhW.webp`,
  Ee = `/assets/2-N7wD3slu.webp`,
  De = `/assets/20-t3YU1Fnr.webp`,
  Oe = `/assets/21-B2x3Luj0.webp`,
  ke = `/assets/22-CoqiQEm6.webp`,
  Ae = `/assets/23-D6SgIrKp.webp`,
  je = `/assets/24-BZ2yDNRn.webp`,
  Me = `/assets/26-CRm_NJbg.webp`,
  Ne = `/assets/27-CbKPQxUA.webp`,
  Pe = `/assets/28-BC3ZqGXL.webp`,
  Fe = `/assets/29-i61REJ3L.webp`,
  Ie = `/assets/3-R_Ebg5vx.webp`,
  Le = `/assets/30-C0cnIPLX.webp`,
  Re = `/assets/31-Bjwh-XVN.webp`,
  ze = `/assets/32-odP9Kbm3.webp`,
  Be = `/assets/33-BcJIWJjZ.webp`,
  Ve = `/assets/34-Bs8uPLjY.webp`,
  He = `/assets/35-CbNvHjm6.webp`,
  Ue = `/assets/36-BCezzMkk.webp`,
  We = `/assets/37-B9gXoJzd.webp`,
  Ge = `/assets/38-CoA4pzHI.webp`,
  Ke = `/assets/39-B6tI4svG.webp`,
  qe = `/assets/4-BkB-0_0I.webp`,
  Je = `/assets/40-d19TH51x.webp`,
  Ye = `/assets/41-Mz0t4ozo.webp`,
  Xe = `/assets/42-BDWGBLrX.webp`,
  Ze = `/assets/43-BZzvpbBY.webp`,
  Qe = `/assets/44-r4TWtpqG.webp`,
  $e = `/assets/45-C67nQT9l.webp`,
  et = `/assets/46-DXyFwvKh.webp`,
  tt = `/assets/47-BBwTYsXo.webp`,
  nt = `/assets/48-BO0M0xwv.webp`,
  rt = `/assets/5-BZnEk9DV.webp`,
  it = `/assets/7-CQ27cJIw.webp`,
  at = `/assets/8-DfD-i8o3.webp`,
  ot = `/assets/9-mznA1a7r.webp`,
  st = l,
  ct = Object.assign({
    "../../assets/domino/art/default/0.png": u,
    "../../assets/domino/art/default/1.png": he,
    "../../assets/domino/art/default/10.png": ge,
    "../../assets/domino/art/default/11.png": _e,
    "../../assets/domino/art/default/12.png": ve,
    "../../assets/domino/art/default/13.png": ye,
    "../../assets/domino/art/default/14.png": be,
    "../../assets/domino/art/default/15.png": xe,
    "../../assets/domino/art/default/16.png": Se,
    "../../assets/domino/art/default/17.png": Ce,
    "../../assets/domino/art/default/18.png": we,
    "../../assets/domino/art/default/19.png": Te,
    "../../assets/domino/art/default/2.png": Ee,
    "../../assets/domino/art/default/20.png": De,
    "../../assets/domino/art/default/21.png": Oe,
    "../../assets/domino/art/default/22.png": ke,
    "../../assets/domino/art/default/23.png": Ae,
    "../../assets/domino/art/default/24.png": je,
    "../../assets/domino/art/default/25.png": p,
    "../../assets/domino/art/default/26.png": Me,
    "../../assets/domino/art/default/27.png": Ne,
    "../../assets/domino/art/default/28.png": Pe,
    "../../assets/domino/art/default/29.png": Fe,
    "../../assets/domino/art/default/3.png": Ie,
    "../../assets/domino/art/default/30.png": Le,
    "../../assets/domino/art/default/31.png": Re,
    "../../assets/domino/art/default/32.png": ze,
    "../../assets/domino/art/default/33.png": Be,
    "../../assets/domino/art/default/34.png": Ve,
    "../../assets/domino/art/default/35.png": He,
    "../../assets/domino/art/default/36.png": Ue,
    "../../assets/domino/art/default/37.png": We,
    "../../assets/domino/art/default/38.png": Ge,
    "../../assets/domino/art/default/39.png": Ke,
    "../../assets/domino/art/default/4.png": qe,
    "../../assets/domino/art/default/40.png": Je,
    "../../assets/domino/art/default/41.png": Ye,
    "../../assets/domino/art/default/42.png": Xe,
    "../../assets/domino/art/default/43.png": Ze,
    "../../assets/domino/art/default/44.png": Qe,
    "../../assets/domino/art/default/45.png": $e,
    "../../assets/domino/art/default/46.png": et,
    "../../assets/domino/art/default/47.png": tt,
    "../../assets/domino/art/default/48.png": nt,
    "../../assets/domino/art/default/49.png": d,
    "../../assets/domino/art/default/5.png": rt,
    "../../assets/domino/art/default/7.png": it,
    "../../assets/domino/art/default/8.png": at,
    "../../assets/domino/art/default/9.png": ot,
  });
function lt(e) {
  let t = e.a === 6 ? 43 + e.b : e.a === 0 && e.b === 6 ? 42 : e.a * 7 + e.b,
    n = ct[`../../assets/domino/art/default/${t}.png`];
  if (!n) throw Error(`Missing domino asset ${e.a}–${e.b} (${t}.png)`);
  return n;
}
var U = {
  1: [`bottom`],
  2: [`bottom`, `top`],
  3: [`bottom`, `left`, `right`],
  4: [`bottom`, `left`, `top`, `right`],
};
function ut(e) {
  let t = e.players
      .filter((e) => e.seat && i.includes(e.seat))
      .sort((e, t) => Number(e.seat) - Number(t.seat)),
    n = t.findIndex((t) => t.sessionId === e.sessionId),
    r =
      n < 0 && t.length
        ? T(
            e,
            t.map((e) => e.seat),
          )
        : null,
    a = Math.max(0, n >= 0 ? n : t.findIndex((e) => e.seat === r)),
    o = U[t.length] ?? U[4];
  return t.map((n, r) => {
    let i = e.state?.players?.[n.sessionId];
    return {
      seat: n.seat,
      edge: o[(r - a + t.length) % t.length],
      tileCount: i?.tileCount ?? 0,
      revealed: i?.revealed ?? [],
      isMe: n.sessionId === e.sessionId,
    };
  });
}
var dt = { fill: !0 },
  W = 23,
  G = 12,
  K = 12,
  ft = 1852470,
  pt = 1455657,
  mt = 2316869,
  ht = 4029021,
  q = 15779690,
  J = 8,
  Y = `domino-back`,
  gt = {
    dealKey: ``,
    chain: [],
    openerIndex: 0,
    hand: [],
    canAct: !1,
    canDraw: !1,
    pickFirst: !1,
    currentSeat: ``,
    seats: [],
    stockCount: 0,
    handOver: null,
    celebrate: !1,
    insets: { top: 0, bottom: 0 },
    dimmed: !1,
  },
  X = (e) => `domino-${e.a}-${e.b}`,
  Z = (e) => (e.a <= e.b ? `${e.a}:${e.b}` : `${e.b}:${e.a}`);
function Q(e, t, n, r) {
  return Math.max(1, Math.min(5, n / (e * 15), (r * (t === 1 ? 0.2 : 0.3)) / (t * W)));
}
var _t = 1.9;
function vt(e, t, n) {
  let r = Math.max(7, e),
    i = Q(r, 1, t, n);
  return i < _t && Q(Math.ceil(r / 2), 2, t, n) > i ? 2 : 1;
}
var yt = class extends j.Scene {
    view = gt;
    ready = !1;
    handlers;
    frame;
    fit;
    felt;
    highlight;
    markers;
    ghost;
    dim;
    stockLabel;
    stockImages = [];
    chainImages = [];
    handImages = new Map();
    arriving = new Set();
    drawQueue = [];
    drawTimer = null;
    drawStep = 280;
    handStock = 0;
    seatImages = new Map();
    endZones = {};
    markerPulse = { t: 0 };
    selected = null;
    hovered = null;
    dragging = null;
    pending = null;
    lastIndex = -1;
    flying = null;
    constructor(e) {
      (super(`DominoScene`), (this.handlers = e));
    }
    preload() {
      for (let e = 0; e <= 6; e++)
        for (let t = 0; t <= 6; t++) this.load.image(X({ a: e, b: t }), lt({ a: e, b: t }));
      this.load.svg(Y, st, { width: W, height: G });
    }
    create() {
      ((this.felt = this.add.graphics().setDepth(0)),
        (this.highlight = this.add.graphics().setDepth(2)),
        (this.markers = this.add.graphics().setDepth(2)),
        (this.ghost = this.add.image(0, 0, Y).setAlpha(0.55).setVisible(!1).setDepth(3)),
        (this.stockLabel = this.add
          .text(0, 0, ``, {
            fontFamily: P,
            fontStyle: `800`,
            color: `#eee9d7`,
            stroke: `#10241c`,
            strokeThickness: 4,
          })
          .setOrigin(0.5, 0)
          .setDepth(4)),
        (this.dim = this.add
          .rectangle(0, 0, 1, 1, 792082, 1)
          .setOrigin(0)
          .setDepth(20)
          .setAlpha(0)),
        (this.input.dragDistanceThreshold = 6),
        this.input.on(`dragstart`, (e, t) => this.onDragStart(t)),
        this.input.on(`drag`, (e, t, n, r) => this.onDrag(t, n, r)),
        this.input.on(`dragend`, (e, t) => this.onDragEnd(t)),
        this.input.on(`pointerup`, (e, t) => {
          !t.length && this.selected && this.select(null);
        }),
        this.scale.on(`resize`, () => this.rebuild(!1)),
        this.tweens.add({
          targets: this.markerPulse,
          t: 1,
          duration: 700,
          yoyo: !0,
          repeat: -1,
          ease: `Sine.easeInOut`,
          onUpdate: () => this.drawMarkers(),
        }),
        (this.ready = !0),
        this.rebuild(!1));
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), !this.ready)) return;
      if (e.dealKey !== t.dealKey) {
        this.rebuild(!!e.dealKey && e.chain.length === 0);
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
      e.canAct || this.select(null);
      let { hand: n } = this.frame;
      vt(e.hand.length, n.x1 - n.x0, n.usable) !== n.rows && this.relayout();
      let r = t.stockCount > e.stockCount ? t.currentSeat : null;
      (this.syncChain(t),
        this.syncStock(),
        this.syncHand(e.stockCount < this.handStock),
        this.syncSeats(r, t),
        e.handOver && !t.handOver && this.showHandOver(),
        e.celebrate && !t.celebrate && !O() && I(this, this.frame.stage),
        e.dimmed !== t.dimmed && this.renderDim(!0),
        this.syncZones(),
        this.drawMarkers());
    }
    computeFrame() {
      let { width: e, height: t } = this.scale.gameSize,
        { insets: n, seats: r, hand: i } = this.view,
        a = L(e),
        o = r.some((e) => !e.isMe),
        s = n.top + 8 + (o ? a.h + 6 : 0),
        c = t - n.bottom - 8,
        l = Math.max(120, c - s),
        u = Math.max(0.6, Math.min(e, l) / 480),
        d = new Set(r.filter((e) => !e.isMe).map((e) => e.edge)),
        f = Math.max(1.5, Math.min(3, u * 2.2)),
        p = W * f + 24,
        m = e - p - 24,
        h = vt(i.length, m, l),
        g = Q(Math.ceil(Math.max(7, i.length) / h), h, m, l),
        _ = c - (W * g) / 2 - 4,
        v = _ - (W * g) / 2 - (h - 1) * (W * g + 6),
        y = Math.max(1, Math.min(2.5, g * 0.55)),
        b = W * y + 16,
        x = d.has(`top`) ? W * y + 12 : 0,
        S = {
          x0: d.has(`left`) ? b : 10,
          x1: e - (d.has(`right`) ? b : 10),
          y0: s + x,
          y1: v - J * g - a.h - 14,
        },
        C = Math.max(80, S.x1 - S.x0),
        w = Math.max(60, S.y1 - S.y0),
        T = Math.max(1, Math.min(g * 0.85, 4.5, w / 60)),
        E = Math.floor(C / (K * T)) - 2;
      return {
        width: e,
        height: t,
        board: S,
        columns: Math.max(7, E % 2 ? E : E - 1),
        maxChainScale: T,
        hand: { scale: g, y: _, x0: p + 12, x1: e - 12, rows: h, rowGap: 6, usable: l },
        opponentScale: y,
        stock: { x: 12 + (W * f) / 2, y: _ - 8, scale: f },
        stage: { width: e, height: t, unit: u },
      };
    }
    relayout() {
      ((this.frame = this.computeFrame()),
        (this.fit = this.fitChain(this.view.chain, this.view.openerIndex)),
        this.drawFelt());
      let e = !O();
      (this.chainImages.forEach((t, n) => {
        let r = this.fit.layout.pieces[n];
        if (!r || t === this.flying) return;
        let i = this.pieceSpot(r),
          a = t.angle + j.Math.Angle.ShortestBetween(t.angle, i.angle);
        e
          ? this.tweens.add({
              targets: t,
              x: i.x,
              y: i.y,
              angle: a,
              scale: this.fit.scale,
              duration: 300,
              ease: `Sine.easeInOut`,
            })
          : t.setPosition(i.x, i.y).setAngle(i.angle).setScale(this.fit.scale);
      }),
        this.syncStock(),
        this.layHand(),
        this.syncSeats(null, this.view),
        this.renderDim(!1),
        this.emitSeats());
    }
    fitChain(e, t) {
      let { board: n, columns: r, maxChainScale: i } = this.frame,
        a = B(e, t, r),
        { minX: o, maxX: s, minY: c, maxY: l } = a.bounds,
        u = Math.max(4, s - o + 1),
        d = Math.max(3, l - c + 1);
      return {
        layout: a,
        scale: Math.max(0.5, Math.min(i, (n.x1 - n.x0) / (u * K), (n.y1 - n.y0) / (d * K))),
        midX: e.length ? (o + s) / 2 : 0,
        midY: e.length ? (c + l) / 2 : 0,
      };
    }
    toScreen(e, t, n = this.fit) {
      let { board: r } = this.frame,
        i = K * n.scale;
      return { x: (r.x0 + r.x1) / 2 + (e - n.midX) * i, y: (r.y0 + r.y1) / 2 + (t - n.midY) * i };
    }
    pieceSpot(e, t = this.fit) {
      return { ...this.toScreen(e.x, e.y, t), angle: e.angle };
    }
    rebuild(e) {
      ((this.frame = this.computeFrame()),
        (this.fit = this.fitChain(this.view.chain, this.view.openerIndex)),
        this.select(null),
        this.clearPending(),
        this.drawFelt());
      for (let e of this.chainImages) this.discard(e);
      ((this.chainImages = this.view.chain.map((e, t) => {
        let n = this.pieceSpot(this.fit.layout.pieces[t]);
        return this.add
          .image(n.x, n.y, X(e))
          .setAngle(n.angle)
          .setScale(this.fit.scale)
          .setDepth(1);
      })),
        (this.lastIndex = -1),
        (this.flying = null),
        this.highlight.clear());
      for (let e of this.handImages.values()) this.discard(e);
      (this.handImages.clear(),
        this.arriving.clear(),
        (this.drawQueue = []),
        this.drawTimer?.remove(),
        (this.drawTimer = null));
      for (let e of this.seatImages.values()) for (let t of e) this.discard(t);
      (this.seatImages.clear(),
        this.syncStock(),
        this.syncHand(e, 110),
        this.syncSeats(null, null, e),
        this.view.handOver && this.showHandOver(!1),
        this.renderDim(!1),
        this.syncZones(),
        this.drawMarkers(),
        this.emitSeats());
    }
    drawFelt() {
      let { width: e, height: t, board: n } = this.frame,
        r = this.felt.clear();
      r.fillStyle(ft, 1).fillRect(0, 0, e, t);
      for (let n = 0; n < 4; n++)
        r.lineStyle(10, pt, 0.25 - n * 0.05).strokeRect(
          n * 10 + 5,
          n * 10 + 5,
          e - n * 20 - 10,
          t - n * 20 - 10,
        );
      (r
        .fillStyle(mt, 1)
        .fillRoundedRect(n.x0 - 8, n.y0 - 8, n.x1 - n.x0 + 16, n.y1 - n.y0 + 16, 14),
        r
          .lineStyle(2, ht, 0.8)
          .strokeRoundedRect(n.x0 - 8, n.y0 - 8, n.x1 - n.x0 + 16, n.y1 - n.y0 + 16, 14));
      let i = new j.Math.RandomDataGenerator([`domino-felt`]);
      r.fillStyle(2910801, 0.55);
      for (let n = 0; n < (e * t) / 2400; n++) r.fillRect(i.between(0, e), i.between(0, t), 2, 2);
    }
    renderDim(e) {
      let { width: t, height: n } = this.frame;
      (this.dim.setSize(t, n), this.tweens.killTweensOf(this.dim));
      let r = this.view.dimmed ? 0.35 : 0;
      e && !O()
        ? this.tweens.add({ targets: this.dim, alpha: r, duration: 300 })
        : this.dim.setAlpha(r);
    }
    syncChain(e) {
      let { chain: t, openerIndex: n } = this.view,
        r = t.length === e.chain.length + 1,
        i = r && n > e.openerIndex,
        a = this.fit;
      if (((this.fit = this.fitChain(t, n)), !r && t.length !== e.chain.length)) {
        this.rebuild(!1);
        return;
      }
      let o = !O();
      if (r) {
        let n = i ? 0 : t.length - 1,
          r = t[n],
          s = this.pieceSpot(this.fit.layout.pieces[n]),
          c = this.flightStart(r, e.currentSeat, a),
          l = this.add.image(c.x, c.y, X(r)).setAngle(c.angle).setScale(c.scale).setDepth(6);
        if ((i ? this.chainImages.unshift(l) : this.chainImages.push(l), (this.lastIndex = n), o)) {
          this.flying = l;
          let e = j.Math.Angle.ShortestBetween(c.angle, s.angle);
          this.tweens.add({
            targets: l,
            x: s.x,
            y: s.y,
            angle: c.angle + e,
            scale: this.fit.scale * 1.18,
            duration: 340,
            ease: `Cubic.easeOut`,
            onComplete: () => {
              (this.tweens.add({
                targets: l,
                scale: this.fit.scale,
                duration: 110,
                ease: `Back.easeOut`,
              }),
                l.setDepth(1),
                this.flying === l && (this.flying = null),
                this.landed(l, r));
            },
          });
        } else
          (l.setPosition(s.x, s.y).setAngle(s.angle).setScale(this.fit.scale).setDepth(1),
            this.drawHighlight());
      }
      (this.chainImages.forEach((e, t) => {
        if (r && t === this.lastIndex) return;
        let n = this.pieceSpot(this.fit.layout.pieces[t]),
          i = e.angle + j.Math.Angle.ShortestBetween(e.angle, n.angle);
        o
          ? this.tweens.add({
              targets: e,
              x: n.x,
              y: n.y,
              angle: i,
              scale: this.fit.scale,
              duration: 300,
              ease: `Sine.easeInOut`,
            })
          : e.setPosition(n.x, n.y).setAngle(n.angle).setScale(this.fit.scale);
      }),
        r || this.drawHighlight());
    }
    flightStart(e, t, n) {
      let r = Z(e),
        i = this.pending?.id === r ? this.pending.image : null,
        a = i ?? this.handImages.get(r) ?? null;
      if (a) {
        let t = { x: a.x, y: a.y, angle: a.angle, scale: a.scaleX };
        return (
          a.texture.key !== X(e) && (t.angle += 180),
          i && this.clearPending(),
          this.discard(a),
          this.handImages.delete(r),
          this.arriving.delete(r),
          t
        );
      }
      let o = this.view.seats.find((e) => e.seat === t);
      return {
        ...(o ? this.seatAnchor(o.edge) : this.toScreen(0, 0, n)),
        angle: o?.edge === `left` || o?.edge === `right` ? 0 : 90,
        scale: this.frame.opponentScale,
      };
    }
    landed(e, t) {
      if ((this.drawHighlight(), O())) return;
      let n = this.frame.stage.unit;
      for (let t = 0; t < 8; t++) {
        let r = (Math.PI * 2 * t) / 8 + Math.random() * 0.4,
          i = this.add.rectangle(e.x, e.y, 3 * n, 3 * n, 14280648, 0.8).setDepth(1);
        this.tweens.add({
          targets: i,
          x: e.x + Math.cos(r) * 26 * n,
          y: e.y + Math.sin(r) * 18 * n,
          alpha: 0,
          duration: 320,
          ease: `Quad.easeOut`,
          onComplete: () => i.destroy(),
        });
      }
      r(t) && this.cameras.main.shake(140, 0.005);
    }
    drawHighlight() {
      let e = this.highlight.clear(),
        t = this.chainImages[this.lastIndex],
        n = this.fit.layout.pieces[this.lastIndex];
      if (!t || !n || t === this.flying || this.view.handOver || this.lastIndex < 0) return;
      let r = n.angle === 0 || n.angle === 180,
        i = (r ? W : G) * this.fit.scale + 6,
        a = (r ? G : W) * this.fit.scale + 6;
      e.lineStyle(Math.max(2, this.fit.scale), q, 0.9).strokeRoundedRect(
        t.x - i / 2,
        t.y - a / 2,
        i,
        a,
        4,
      );
    }
    update() {
      this.ready && this.lastIndex >= 0 && this.drawHighlight();
    }
    previewSpot(e, t) {
      let { chain: n, openerIndex: r } = this.view,
        i = o(e, t, s(n)),
        a = t === `left` && n.length ? [i, ...n] : [...n, i],
        c = B(a, t === `left` && n.length ? r + 1 : r, this.frame.columns).pieces[
          t === `left` && n.length ? 0 : a.length - 1
        ];
      return { ...this.pieceSpot(c), angle: c.angle };
    }
    activeSides() {
      let e = this.dragging?.id ?? this.selected,
        t = e ? this.view.hand.find((t) => Z(t.tile) === e) : null;
      return t && t.sides.length ? t : null;
    }
    drawMarkers() {
      if (!this.ready || !this.frame) return;
      let e = this.markers.clear(),
        t = this.view.canAct ? this.activeSides() : null,
        n = K * this.fit.scale,
        r = O() ? 0.6 : 0.35 + this.markerPulse.t * 0.5,
        i = this.fit.layout.ends;
      if (!t) {
        if (this.view.canAct && i)
          for (let t of [`left`, `right`]) {
            let a = this.toScreen(i[t].x, i[t].y);
            e.lineStyle(2, q, r * 0.6).strokeRoundedRect(a.x - n / 2, a.y - n / 2, n, n, 3);
          }
        this.ghost.setVisible(!1);
        return;
      }
      for (let n of t.sides) {
        let i = this.previewSpot(t.tile, n),
          a = i.angle === 90 || i.angle === 270,
          o = (a ? G : W) * this.fit.scale + 6,
          s = (a ? W : G) * this.fit.scale + 6,
          c = this.dragging?.side === n;
        (e.fillStyle(q, c ? 0.35 : r * 0.25).fillRoundedRect(i.x - o / 2, i.y - s / 2, o, s, 4),
          e.lineStyle(2, q, c ? 1 : r).strokeRoundedRect(i.x - o / 2, i.y - s / 2, o, s, 4));
      }
      let a = this.dragging?.side ? this.previewSpot(t.tile, this.dragging.side) : null;
      if (a) {
        let e = o(t.tile, this.dragging.side, s(this.view.chain));
        this.ghost
          .setTexture(X(e))
          .setPosition(a.x, a.y)
          .setAngle(a.angle)
          .setScale(this.fit.scale)
          .setVisible(!0);
      } else this.ghost.setVisible(!1);
    }
    syncZones() {
      for (let e of [`left`, `right`]) (this.endZones[e]?.destroy(), delete this.endZones[e]);
      let e = this.selected && !this.dragging && this.view.canAct ? this.activeSides() : null;
      for (let t of e?.sides ?? []) {
        let n = this.previewSpot(e.tile, t),
          r = Math.max(48, W * this.fit.scale + 12),
          i = this.add.zone(n.x, n.y, r, r).setInteractive({ cursor: `pointer` }).setDepth(7);
        (i.on(`pointerup`, () => this.commitSelected(t)), (this.endZones[t] = i));
      }
    }
    handSlots() {
      let { hand: e } = this.frame,
        t = this.view.hand.filter((e) => !this.drawQueue.includes(Z(e.tile))),
        n = G * e.scale,
        r = Math.max(3, e.scale * 1.6),
        i = e.x1 - e.x0,
        a = Math.ceil(t.length / e.rows),
        o = new Map();
      return (
        t.forEach((s, c) => {
          let l = +(e.rows === 2 && c >= a),
            u = e.rows === 2 ? (l ? t.length - a : a) : t.length,
            d = l ? c - a : c,
            f = u > 1 && u * n + (u - 1) * r > i ? Math.max(n * 0.3, (i - n) / (u - 1)) : n + r,
            p = (e.x0 + e.x1) / 2 - ((u - 1) * f) / 2,
            m = e.y - (e.rows - 1 - l) * (W * e.scale + e.rowGap);
          o.set(Z(s.tile), { x: p + d * f, y: m, depth: 5 + c * 0.01 });
        }),
        o
      );
    }
    handDepth(e, t) {
      return this.hovered === e || this.selected === e ? 5.9 : t.depth;
    }
    handRest(e, t, n) {
      let { scale: r } = this.frame.hand,
        i = this.view.canAct && e.sides.length > 0,
        a = this.selected === n || (this.hovered === n && i) ? J : i ? 4 : 0;
      return { x: t.x, y: t.y - a * r, alpha: this.view.canAct && !i ? 0.45 : 1 };
    }
    syncHand(e, t = 280) {
      let n = new Set(this.view.hand.map((e) => Z(e.tile))),
        r = new Set([...this.handImages.keys(), ...this.drawQueue]);
      ((n.size !== r.size || [...n].some((e) => !r.has(e))) &&
        (this.handStock = this.view.stockCount),
        (this.drawQueue = this.drawQueue.filter((e) => n.has(e))));
      for (let [e, t] of this.handImages)
        n.has(e) ||
          this.pending?.id === e ||
          (this.discard(t), this.handImages.delete(e), this.arriving.delete(e));
      let i = !O();
      if (e && i) {
        for (let e of n)
          !this.handImages.has(e) && !this.drawQueue.includes(e) && this.drawQueue.push(e);
        this.drawStep = t;
      }
      (this.layHand(), this.drawQueue.length && !this.drawTimer && this.drawNext());
    }
    layHand() {
      let e = this.handSlots(),
        { scale: t } = this.frame.hand,
        n = !O();
      for (let r of this.view.hand) {
        let i = Z(r.tile),
          a = e.get(i);
        if (!a || this.pending?.id === i || this.arriving.has(i)) continue;
        let o = this.handRest(r, a, i),
          s = this.handImages.get(i);
        (s ||
          ((s = this.add
            .image(o.x, o.y, X(r.tile))
            .setAngle(90)
            .setScale(t)
            .setDepth(5)
            .setAlpha(o.alpha)),
          this.handImages.set(i, s),
          this.wireHandTile(s, i)),
          (s.input.cursor = this.view.canAct && r.sides.length ? `grab` : `default`),
          s.setTexture(X(r.tile)).setDepth(this.handDepth(i, a)),
          this.tweens.killTweensOf(s),
          n
            ? this.tweens.add({
                targets: s,
                x: o.x,
                y: o.y,
                alpha: o.alpha,
                scale: t,
                angle: 90,
                duration: 200,
                ease: `Sine.easeOut`,
              })
            : s.setPosition(o.x, o.y).setAlpha(o.alpha).setScale(t).setAngle(90));
      }
    }
    drawNext() {
      this.drawTimer = null;
      let e = this.drawQueue.shift(),
        t = e ? this.entry(e) : null;
      if (!e || !t) return;
      let { stock: n, hand: r } = this.frame,
        i = this.add.image(n.x, n.y, Y).setScale(n.scale).setDepth(6);
      (this.handImages.set(e, i), this.wireHandTile(i, e), this.layHand());
      let a = this.handSlots().get(e),
        o = this.handRest(t, a, e);
      (this.arriving.add(e),
        this.tweens.add({
          targets: i,
          x: o.x,
          y: o.y,
          scale: r.scale,
          angle: 90,
          duration: 360,
          ease: `Cubic.easeOut`,
          onUpdate: (e) => {
            e.progress > 0.5 && i.texture.key === Y && i.setTexture(X(t.tile));
          },
          onComplete: () => {
            (this.arriving.delete(e), this.restHand(e));
          },
        }),
        this.drawQueue.length &&
          (this.drawTimer = this.time.delayedCall(this.drawStep, () => this.drawNext())));
    }
    wireHandTile(e, t) {
      (e.setInteractive({
        hitArea: new j.Geom.Rectangle(0, 0, 32, G),
        hitAreaCallback: j.Geom.Rectangle.Contains,
        cursor: `default`,
      }),
        this.input.setDraggable(e),
        e.on(`pointerover`, () => {
          ((this.hovered = t), this.dragging || this.restHand(t));
        }),
        e.on(`pointerout`, () => {
          (this.hovered === t && (this.hovered = null),
            !this.dragging && this.pending?.id !== t && this.restHand(t));
        }),
        e.on(`pointerup`, (n) => {
          if (n.getDistance() > this.input.dragDistanceThreshold) return;
          let r = this.entry(t);
          if (!r || !this.view.canAct || !r.sides.length) return;
          let i = s(this.view.chain);
          (r.sides.length === 1 || (i && i.left === i.right)) &&
          (!this.view.pickFirst || this.selected === t)
            ? this.play(r.tile, r.sides.at(-1), e)
            : this.selected === t
              ? this.select(null)
              : (this.select(t), this.handlers.onSelect?.());
        }));
    }
    entry(e) {
      return this.view.hand.find((t) => Z(t.tile) === e) ?? null;
    }
    playable(e) {
      return this.view.canAct && !!this.entry(e)?.sides.length;
    }
    restHand(e) {
      let t = this.entry(e),
        n = this.handImages.get(e),
        r = this.handSlots().get(e);
      if (!t || !n || !r || this.arriving.has(e) || this.pending?.id === e) return;
      let i = this.handRest(t, r, e);
      (n.setTexture(X(t.tile)).setDepth(this.handDepth(e, r)),
        this.tweens.killTweensOf(n),
        this.tweens.add({
          targets: n,
          x: i.x,
          y: i.y,
          alpha: i.alpha,
          angle: 90,
          scale: this.frame.hand.scale,
          duration: 160,
          ease: `Sine.easeOut`,
        }));
    }
    select(e) {
      let t = this.selected;
      ((this.selected = e),
        t && t !== e && this.restHand(t),
        e && this.restHand(e),
        this.ready && (this.syncZones(), this.drawMarkers()));
    }
    commitSelected(e) {
      let t = this.selected ? this.entry(this.selected) : null,
        n = this.selected ? this.handImages.get(this.selected) : null;
      t && n && this.play(t.tile, e, n);
    }
    play(e, t, n) {
      let r = Z(e);
      ((this.selected = null),
        (this.dragging = null),
        this.arriving.delete(r),
        this.clearPending());
      let i = this.previewSpot(e, t),
        a = o(e, t, s(this.view.chain));
      (n.setTexture(X(a)).setDepth(6), this.tweens.killTweensOf(n));
      let c = n.angle;
      this.tweens.add({
        targets: n,
        x: i.x,
        y: i.y,
        scale: this.fit.scale * 1.18,
        angle: c + j.Math.Angle.ShortestBetween(c, i.angle),
        duration: 160,
        ease: `Cubic.easeOut`,
      });
      let l = this.time.delayedCall(1500, () => {
        this.pending?.id === r &&
          ((this.pending = null),
          n.setTexture(X(this.entry(r)?.tile ?? e)).setDepth(5),
          this.restHand(r));
      });
      ((this.pending = { id: r, image: n, timer: l }),
        this.syncZones(),
        this.drawMarkers(),
        this.handlers.onPlay(e, t));
    }
    discard(e) {
      (this.tweens.killTweensOf(e), e.destroy());
    }
    clearPending() {
      (this.pending?.timer.remove(), (this.pending = null));
    }
    onDragStart(e) {
      let t = [...this.handImages].find(([, t]) => t === e)?.[0];
      if (!t || !this.playable(t) || this.pending) return;
      ((this.selected = null),
        (this.dragging = { id: t, side: null }),
        this.arriving.delete(t),
        this.tweens.killTweensOf(e));
      let n = this.entry(t);
      (n && e.setTexture(X(n.tile)),
        e.setDepth(8).setAlpha(1),
        this.input.setDefaultCursor(`grabbing`),
        this.syncZones());
    }
    onDrag(e, t, n) {
      if (!this.dragging || this.handImages.get(this.dragging.id) !== e) return;
      e.setPosition(t, n);
      let r = this.activeSides(),
        i = null,
        a = Math.max(70, K * this.fit.scale * 4);
      for (let e of r?.sides ?? []) {
        let o = this.previewSpot(r.tile, e),
          s = j.Math.Distance.Between(t, n, o.x, o.y);
        s < a && (!i || s < i.distance) && (i = { side: e, distance: s });
      }
      let { board: o } = this.frame;
      (!i &&
        r?.sides.length === 1 &&
        t > o.x0 &&
        t < o.x1 &&
        n > o.y0 &&
        n < o.y1 &&
        (i = { side: r.sides[0], distance: 0 }),
        (this.dragging.side = i?.side ?? null),
        e.setAlpha(i ? 0.35 : 1),
        this.drawMarkers());
    }
    onDragEnd(e) {
      let t = this.dragging;
      if ((this.input.setDefaultCursor(`default`), !t || this.handImages.get(t.id) !== e)) return;
      ((this.dragging = null), e.setAlpha(1));
      let n = this.entry(t.id);
      t.side && n && this.view.canAct
        ? this.play(n.tile, t.side, e)
        : (e.setDepth(5), this.restHand(t.id), this.drawMarkers());
    }
    emitSeats() {
      let { width: e, hand: t } = this.frame,
        n = this.view.insets.top + 8,
        r = this.view.seats.map((r) => {
          switch (r.edge) {
            case `left`:
              return { seat: r.seat, x: 8, y: n, place: `left` };
            case `right`:
              return { seat: r.seat, x: e - 8, y: n, place: `right` };
            case `top`:
              return { seat: r.seat, x: e / 2, y: n, place: `top` };
            default:
              return { seat: r.seat, x: (t.x0 + t.x1) / 2, y: this.myCardBottom(), place: `mine` };
          }
        });
      this.handlers.onSeats?.(r);
    }
    myCardBottom() {
      let { hand: e } = this.frame;
      return e.y - (W * e.scale) / 2 - (e.rows - 1) * (W * e.scale + e.rowGap) - J * e.scale - 6;
    }
    seatAnchor(e) {
      let { width: t, board: n, hand: r } = this.frame,
        i = W * this.frame.opponentScale;
      switch (e) {
        case `top`:
          return { x: t / 2, y: n.y0 - 8 - i / 2 - 6 };
        case `left`:
          return { x: 10 + i / 2, y: (n.y0 + n.y1) / 2 };
        case `right`:
          return { x: t - 10 - i / 2, y: (n.y0 + n.y1) / 2 };
        default:
          return { x: (r.x0 + r.x1) / 2, y: r.y };
      }
    }
    syncSeats(e, t, n = !1) {
      let r = !O();
      for (let i of this.view.seats) {
        if (i.isMe) continue;
        let a = this.seatImages.get(i.seat) ?? [],
          o = i.revealed.length > 0,
          s = o ? i.revealed.length : i.tileCount,
          c = t?.seats.find((e) => e.seat === i.seat)?.revealed.length ?? 0;
        for (; a.length > s;) this.discard(a.pop());
        let l = i.edge === `left` || i.edge === `right`,
          u = this.seatAnchor(i.edge),
          d = l
            ? this.frame.board.y1 - this.frame.board.y0
            : (this.frame.board.x1 - this.frame.board.x0) * 0.8,
          f = Math.min(G * this.frame.opponentScale + 3, d / Math.max(1, s)),
          p = Math.min(this.frame.opponentScale, (f - 2) / G),
          m = l
            ? (W * p) / 2 - (this.frame.board.y1 - this.frame.board.y0) / 2
            : -((s - 1) * f) / 2,
          h = 0;
        for (let t = 0; t < s; t++) {
          let s = l ? u.x : u.x + m + t * f,
            d = l ? u.y + m + t * f : u.y,
            g = l ? 0 : 90,
            _ = o ? X(i.revealed[t]) : Y,
            v = a[t];
          if (
            !v &&
            ((v = this.add.image(s, d, Y).setAngle(g).setScale(p).setDepth(4)),
            a.push(v),
            r && (n || e === i.seat))
          ) {
            let { stock: e } = this.frame;
            (v.setPosition(e.x, e.y).setScale(e.scale).setAngle(0),
              this.tweens.add({
                targets: v,
                x: s,
                y: d,
                scale: p,
                angle: g,
                delay: h,
                duration: 360,
                ease: `Cubic.easeOut`,
              }),
              (h += n ? 55 : 280));
            continue;
          }
          if (v.texture.key !== _) {
            if (r && o && !c) {
              let e = v;
              this.tweens.add({
                targets: e,
                scaleY: 0,
                duration: 120,
                delay: t * 60,
                ease: `Sine.easeIn`,
                onComplete: () => {
                  e.active &&
                    (e.setTexture(_),
                    this.tweens.add({
                      targets: e,
                      scaleY: p,
                      duration: 140,
                      ease: `Sine.easeOut`,
                    }));
                },
              });
            } else v.setTexture(_);
          }
          r
            ? this.tweens.add({ targets: v, x: s, y: d, angle: g, duration: 220 })
            : v.setPosition(s, d).setAngle(g).setScale(p);
        }
        this.seatImages.set(i.seat, a);
      }
      for (let [e, t] of this.seatImages)
        if (!this.view.seats.some((t) => t.seat === e && !t.isMe)) {
          for (let e of t) this.discard(e);
          this.seatImages.delete(e);
        }
    }
    syncStock() {
      let { stock: e } = this.frame,
        { stockCount: t, canDraw: n } = this.view,
        r = Math.min(3, t);
      for (; this.stockImages.length > r;) this.discard(this.stockImages.pop());
      for (let t = 0; t < r; t++) {
        let n = this.stockImages[t];
        (n ||
          ((n = this.add.image(0, 0, Y).setDepth(3)),
          n.on(`pointerup`, () => {
            this.view.canDraw && this.handlers.onDraw();
          }),
          this.stockImages.push(n)),
          n.setPosition(e.x + t * 2, e.y - t * 3 * e.scale * 0.5).setScale(e.scale));
      }
      for (let e of this.stockImages)
        n ? e.setInteractive({ cursor: `pointer` }) : e.disableInteractive();
      let i = this.stockImages.at(-1);
      (this.tweens.killTweensOf(this.stockImages),
        n &&
          i &&
          !O() &&
          this.tweens.add({
            targets: i,
            y: i.y - 4,
            duration: 420,
            yoyo: !0,
            repeat: -1,
            ease: `Sine.easeInOut`,
          }),
        this.stockLabel
          .setFontSize(Math.round(Math.max(12, 14 * this.frame.stage.unit)))
          .setText(this.view.dealKey ? (t ? `Kho ${t}` : `Hết kho`) : ``)
          .setColor(n ? `#f0c76a` : `#cfd8c4`)
          .setPosition(e.x, e.y + (G * e.scale) / 2 + 6));
    }
    showHandOver(e = !0) {
      let { handOver: t, seats: n } = this.view;
      if ((this.highlight.clear(), !t || !e)) return;
      let r = this.frame.stage,
        i = n.find((e) => e.seat === t.winner);
      if (!i) {
        F(
          this,
          r,
          this.frame.width / 2,
          (this.frame.board.y0 + this.frame.board.y1) / 2,
          `Bàn chặn · hòa`,
          `info`,
          { durationMs: 2600 },
        );
        return;
      }
      let a = L(this.frame.width),
        { width: o, board: s } = this.frame,
        c =
          i.edge === `bottom`
            ? { x: this.seatAnchor(`bottom`).x, y: this.myCardBottom() - a.h - 24 }
            : i.edge === `top`
              ? this.seatAnchor(`top`)
              : { x: i.edge === `left` ? 8 + a.w / 2 : o - 8 - a.w / 2, y: s.y0 + 30 };
      F(this, r, c.x, c.y, `+${t.points}`, `info`, {
        size: 34,
        color: `#f0c76a`,
        durationMs: 2400,
      });
    }
  },
  bt = {
    clack0: se,
    clack1: ce,
    clack2: `/assets/pin-clack-2-CpShtw1v.wav`,
    draw: D.click,
    hand: D.capture,
    win: D.win,
    lose: D.lose,
    turn: R,
  },
  xt = {
    clack0: `place`,
    clack1: `place`,
    clack2: `place`,
    draw: `select`,
    hand: `place`,
    win: `win`,
    lose: `loss`,
  },
  St = 0.3,
  Ct = 1.1;
function wt(e) {
  let t = k(bt, xt),
    n = (0, V.useRef)(null),
    { chain: r, openerIndex: i, stockCount: a, phase: o, matchStatus: s, roomId: c } = e,
    l = e.state?.game ?? 0,
    u = e.state !== void 0,
    d = e.mySeat,
    f = e.state?.winner ?? ``;
  (0, V.useEffect)(() => {
    if (!u) {
      n.current = null;
      return;
    }
    let p = `${c}:${l}:${e.handNumber}`,
      m = n.current;
    if (
      ((n.current = { key: p, chain: r.length, opener: i, stock: a, phase: o, status: s ?? `` }),
      !m || m.key !== p)
    )
      return;
    if (r.length === m.chain + 1) {
      let e = i > m.opener ? r[0] : r.at(-1),
        n = e !== void 0 && e.a === e.b,
        a = [`clack0`, `clack1`, `clack2`][Math.floor(Math.random() * 3)];
      t(a, { volume: n ? 0.95 : 0.7, rate: n ? 0.85 : 1, pitchJitter: 0.08, delay: St });
    }
    let h = m.stock - a;
    for (let e = 0; e < Math.min(h, 8); e++)
      t(`draw`, { volume: 0.35, pitchJitter: 0.1, delay: (e * 280) / 1e3 });
    (o === `handOver` &&
      m.phase !== `handOver` &&
      s === `playing` &&
      t(`hand`, { volume: 0.5, delay: 0.5 }),
      m.status === `playing` &&
        s === `won` &&
        t(!d || f === d ? `win` : `lose`, { volume: 0.5, delay: 0.6 }));
  }, [r, l, s, d, i, o, t, c, e.handNumber, a, u, f]);
  let p = u && s === `playing` && o === `turn` ? (e.state?.currentPlayer ?? ``) : ``,
    m = !!d && p === d,
    h = (0, V.useRef)({ mine: m, chain: r.length });
  (0, V.useEffect)(() => {
    let e = h.current;
    if (((h.current = { mine: m, chain: r.length }), !m || e.mine)) return;
    let n = r.length > e.chain;
    t(`turn`, { volume: 0.6, delay: n ? Ct : 0.45, category: `game` });
  }, [r.length, m, t]);
  let g = u && e.isMyTurn;
  ie(g ? e.turnSecondsLeft : null, 5, 5);
}
var Tt = {
    MATCH_NOT_PLAYING: `Ván chưa bắt đầu.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    INVALID_TILE: `Bạn không có quân này.`,
    CANNOT_PLAY: `Quân này không khớp đầu nào.`,
    CHOOSE_SIDE: `Quân khớp cả hai đầu: kéo vào đầu bạn muốn.`,
    MUST_OPEN_WITH: `Ván đầu phải mở bằng quân đôi lớn nhất.`,
    CAN_PLAY: `Bạn còn quân đánh được.`,
    STOCK_EMPTY: `Kho đã hết quân.`,
    DRAW_FIRST: `Kho còn quân, hãy rút trước.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng được đổi luật.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các trận.`,
  },
  $ = [];
function Et(e) {
  let [t, n] = (e ?? ``).split(`:`).map(Number);
  return e && Number.isInteger(t) && Number.isInteger(n) ? { a: t, b: n } : null;
}
function Dt() {
  let r = b({ gameId: `domino`, rejectionText: Tt }),
    { room: i, state: o, send: l } = r,
    [u, d] = (0, V.useState)(null);
  (0, V.useEffect)(() => {
    if (!i) return;
    let n = i.onMessage(e, (e) => d({ ...e, roomId: i.roomId })),
      r = () => i.send(t, { type: `REQUEST_PRIVATE` });
    return (
      i.onReconnect(r),
      r(),
      () => {
        (n(), i.onReconnect.remove(r));
      }
    );
  }, [i]);
  let f = !!(
      u &&
      i &&
      o &&
      u.roomId === i.roomId &&
      u.game === o.game &&
      u.revision === o.revision
    ),
    [p, m] = (0, V.useState)(null),
    h = `${i?.roomId}:${o?.game}:${o?.handNumber}`;
  f && u && (p?.key !== h || p.hand !== u.hand) && m({ key: h, hand: u.hand });
  let g = f && u ? u.hand : p?.key === h ? p.hand : $,
    _ = o?.chain,
    v = (0, V.useMemo)(() => _?.map((e) => ({ a: e.a, b: e.b })) ?? $, [_]),
    y = (0, V.useMemo)(() => s(v), [v]),
    x = o?.mustOpen,
    S = (0, V.useMemo)(() => Et(x), [x]),
    C = o?.phase === `handOver` ? `handOver` : `turn`,
    w = r.localPlayer?.seat ?? null,
    T =
      f &&
      r.connectionStatus === `connected` &&
      r.matchStatus === `playing` &&
      C === `turn` &&
      w !== null &&
      w === o?.currentPlayer,
    E = (0, V.useCallback)((e) => (S ? (c(e, S) ? [`right`] : []) : a(y, e)), [y, S]),
    D = T && g.some((e) => E(e).length > 0),
    O = (0, V.useCallback)((e, t) => l({ type: `PLAY`, a: e.a, b: e.b, side: t }), [l]),
    k = (0, V.useCallback)(() => l({ type: `DRAW` }), [l]),
    A = (0, V.useCallback)(() => l({ type: `PASS` }), [l]);
  return {
    ...r,
    hand: g,
    handSynced: f,
    chain: v,
    ends: y,
    mustOpen: S,
    phase: C,
    mySeat: w,
    isMyTurn: T,
    canPlay: D,
    playableSides: E,
    play: O,
    draw: k,
    pass: A,
    openerIndex: o?.openerIndex ?? 0,
    stockCount: o?.stockCount ?? 0,
    handNumber: o?.handNumber ?? 0,
    targetScore: o?.targetScore ?? n.targetScore,
    turnSecondsLeft: (o?.secondsLeft ?? -1) >= 0 ? o.secondsLeft : null,
  };
}
var Ot = () => A(`select`),
  kt = (e) => new yt(e),
  At = 1800;
function jt({ player: e, onHome: t }) {
  let n = Dt();
  wt(n);
  let { insets: r, topRef: i, bottomRef: a } = ne(),
    o = n.matchStatus === `won` || n.matchStatus === `draw`,
    {
      showResult: s,
      showLobby: c,
      peeking: l,
      covered: u,
      dismissResult: d,
      peek: p,
      showResultAgain: m,
    } = re(n, { delayMs: o ? At : 0 }),
    v = (0, V.useMemo)(() => ae(n), [n]),
    b = h(n.chat.messages),
    [S, C] = (0, V.useState)([]),
    [w] = (0, V.useState)(E),
    {
      state: T,
      hand: D,
      chain: O,
      openerIndex: k,
      isMyTurn: A,
      canPlay: j,
      playableSides: M,
      stockCount: N,
      mySeat: P,
      phase: F,
    } = n,
    I = (0, V.useMemo)(() => ut(v), [v]),
    L = (0, V.useMemo)(() => D.map((e) => ({ tile: e, sides: A ? M(e) : [] })), [D, A, M]),
    R = n.matchStatus === `playing` || (o && !c),
    ie = (0, V.useMemo)(
      () => ({
        dealKey: R ? `${T?.game ?? 0}:${n.handNumber}` : ``,
        chain: R ? O : [],
        openerIndex: k,
        hand: R ? L : [],
        canAct: A,
        canDraw: A && !j && N > 0,
        pickFirst: w,
        currentSeat: T?.currentPlayer ?? ``,
        seats: R ? I : [],
        stockCount: R ? N : 0,
        handOver:
          F === `handOver` && R
            ? { winner: T?.handWinner || null, points: T?.handPoints ?? 0 }
            : null,
        celebrate: o && !!P && T?.winner === P,
        insets: r,
        dimmed: u,
      }),
      [
        j,
        O,
        u,
        o,
        L,
        R,
        r,
        A,
        P,
        k,
        F,
        w,
        I,
        n.handNumber,
        T?.currentPlayer,
        T?.game,
        T?.handPoints,
        T?.handWinner,
        T?.winner,
        N,
      ],
    );
  return (0, H.jsx)(_, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    playStatus: n.isMyTurn
      ? `Đến lượt bạn`
      : n.isSpectator
        ? `Đang xem Domino`
        : `Đang chơi Domino`,
    settings: (0, H.jsx)(f, { session: n }),
    canvas: (0, H.jsxs)(`div`, {
      className: `domino-theme domino-stage`,
      children: [
        (0, H.jsx)(te, {
          createScene: kt,
          handlers: { onPlay: n.play, onDraw: n.draw, onSelect: Ot, onSeats: C },
          view: ie,
          size: dt,
          className: `domino-board`,
          label: `Bàn Domino`,
        }),
        (0, H.jsxs)(`div`, {
          className: `domino-overlays`,
          children: [
            R && !u
              ? (0, H.jsx)(pe, { session: v, anchors: S, bubbles: b })
              : (0, H.jsx)(fe, { session: v, inLobby: u, bubbles: c ? null : b, hudRef: i }),
            s && (0, H.jsx)(g, { result: me(ae(n)), onNext: d, onViewBoard: p }),
            c && (0, H.jsx)(ee, { session: n, bubbles: b }),
            (0, H.jsx)(x, {
              dockRef: a,
              className: `domino-bottom`,
              children: n.isSpectator
                ? (0, H.jsx)(y, { session: n, onShowResult: l ? m : null })
                : (0, H.jsx)(de, { session: n, onShowResult: l ? m : null }),
            }),
          ],
        }),
      ],
    }),
  });
}
export { jt as default };
