import {
  B as e,
  Ci as t,
  Ei as n,
  Mi as r,
  Ni as i,
  Oi as a,
  Pi as o,
  ji as s,
  ki as c,
  wi as l,
} from "./dist-BHXiPZMe.js";
import { R as u, sn as d } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  T as f,
  i as p,
  n as m,
  o as h,
  r as g,
  t as _,
  w as v,
} from "./useGameSession-BmMjMxGP.js";
import { t as y } from "./react-Cvdyeg_0.js";
import { t as b } from "./jsx-runtime-NZYk81nU.js";
import { t as x } from "./matchResult-htm9Q0XS.js";
import { n as S, t as C } from "./hp-heart-B95526_P.js";
import { t as w } from "./native-D6ze-CHf.js";
import { X as T, en as E, et as D, gn as O, q as k, st as A } from "./index-CZ_B3WAM.js";
import { t as j } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as M } from "./phaser.esm-CTbIuaw5.js";
import { t as N } from "./PhaserCanvas-Kxp5X29a.js";
import { t as ee } from "./useOverlayInsets-K-HKllx1.js";
import { t as te } from "./useResultPanel-DC9PQ5a_.js";
import { t as P } from "./fonts-CL3vIUaA.js";
import { i as ne, n as re, r as ie, s as ae } from "./boardFx-BKhpmnDw.js";
import { n as oe, r as se } from "./sceneFx-CLnYWPzj.js";
import { c as F, d as I, n as L, o as ce, r as le, u as R } from "./synthKit-BOeSF1tX.js";
/* empty css                    */ import { t as ue } from "./finishedMatch-RHCyBnOf.js";
import { t as de } from "./musicLoop-DlZhHqWx.js";
import { t as fe } from "./screenShake-Beo0oKDx.js";
import {
  a as z,
  c as pe,
  i as B,
  l as me,
  n as he,
  o as ge,
  r as _e,
  s as ve,
  t as ye,
  u as be,
} from "./ScoundrelGuide-CQc-mmyQ.js";
import { t as xe } from "./Scoundrel-B47CmdJh.js";
var V = y();
function Se(e, t, n) {
  let r = n ?? t,
    i = e[(e.indexOf(r ?? ``) + 1) % e.length];
  return !i || i === t ? null : i;
}
var H = b();
function Ce({ session: e, busy: t, onShowResult: n }) {
  let { exploring: r } = e,
    i = e.feedback,
    a = !e.playing && n,
    o = e.rivals.length > 1,
    s = e.rivals.find((t) => t.seat === e.watching),
    c = e.canWatch && o && (!!s || !t);
  return (0, H.jsxs)(`div`, {
    className: `scoundrel-action-bar`,
    "data-empty": (!i && !r && !a && !c) || void 0,
    children: [
      i && (0, H.jsx)(`p`, { className: `scoundrel-action-error`, role: `alert`, children: i }),
      r &&
        !e.avoidBlocked &&
        (0, H.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn scoundrel-run`,
          disabled: t || !e.canAvoid,
          "data-sfx": `none`,
          onClick: e.avoid,
          children: `Bỏ qua`,
        }),
      c &&
        (0, H.jsxs)(`div`, {
          className: `scoundrel-watching`,
          children: [
            s &&
              (0, H.jsxs)(`p`, {
                className: `scoundrel-watching-label`,
                children: [`Đang xem `, (0, H.jsx)(`strong`, { children: s.name })],
              }),
            (0, H.jsx)(`button`, {
              type: `button`,
              className: `btn game-btn`,
              onClick: () =>
                e.watch(
                  Se(
                    e.rivals.map((e) => e.seat),
                    e.mySeat,
                    e.watching,
                  ),
                ),
              children: `Xem bàn khác`,
            }),
          ],
        }),
      a && (0, H.jsx)(h, { className: `btn game-btn`, onClick: a }),
    ],
  });
}
var we = 900;
function Te(e) {
  switch (e.lastEvent) {
    case `death`:
      return { kind: `death`, text: `Thất bại!` };
    case `clear`:
      return { kind: `clear`, text: `Thoát hầm!` };
    case `fight`:
      return e.lastAmount >= 7 ? { kind: `hit`, text: `−${e.lastAmount}` } : null;
    case `heal`:
      return e.lastAmount >= 5 ? { kind: `heal`, text: `+${e.lastAmount}` } : null;
    default:
      return null;
  }
}
function Ee({ rival: e, me: t, watched: n, onWatch: r }) {
  let [i, a] = (0, V.useState)(null),
    [o, s] = (0, V.useState)(e.eventSeq);
  if (o !== e.eventSeq) {
    s(e.eventSeq);
    let t = Te(e);
    t && a(t);
  }
  (0, V.useEffect)(() => {
    if (!i) return;
    let e = window.setTimeout(() => a(null), we);
    return () => window.clearTimeout(e);
  }, [i]);
  let l = Math.round((Math.max(0, e.hp) / 20) * 100),
    u =
      e.run === `cleared`
        ? 100
        : Math.round(Math.max(0, Math.min(1, 1 - e.cardsLeft / c.length)) * 100);
  return (0, H.jsxs)(`li`, {
    className: `scoundrel-rival`,
    ...(r && {
      role: `button`,
      tabIndex: 0,
      "aria-pressed": n,
      title: t ? `Về hầm của bạn` : `Xem ${e.name}`,
      onClick: r,
      onKeyDown: (e) => {
        (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), r());
      },
    }),
    "data-me": t || void 0,
    "data-watched": n || void 0,
    "data-run": e.run || void 0,
    "data-flash": i?.kind,
    children: [
      (0, H.jsx)(O, {
        seed: e.avatar,
        fallback: e.name.slice(0, 1),
        className: `scoundrel-rival-avatar`,
      }),
      (0, H.jsxs)(`div`, {
        className: `scoundrel-rival-body`,
        children: [
          (0, H.jsx)(`span`, { className: `scoundrel-rival-name`, children: t ? `Bạn` : e.name }),
          (0, H.jsx)(`span`, {
            className: `scoundrel-rival-hp-bar`,
            role: `progressbar`,
            title: `${e.hp}/20 máu`,
            "aria-label": `Máu của ${e.name}: ${e.hp}/20`,
            "aria-valuenow": e.hp,
            "aria-valuemin": 0,
            "aria-valuemax": 20,
            children: (0, H.jsx)(`span`, {
              className: `scoundrel-rival-hp-fill`,
              style: { width: `${l}%` },
              "data-low": e.hp <= 5 || void 0,
            }),
          }),
          (0, H.jsx)(`span`, {
            className: `scoundrel-rival-progress`,
            role: `progressbar`,
            title: `${u}% tiến độ`,
            "aria-label": `Tiến độ phá đảo của ${e.name}: ${u}%`,
            "aria-valuenow": u,
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            children: (0, H.jsx)(`span`, {
              className: `scoundrel-rival-progress-fill`,
              style: { width: `${u}%` },
            }),
          }),
        ],
      }),
      i && (0, H.jsx)(`span`, { className: `scoundrel-rival-pop`, children: i.text }, e.eventSeq),
    ],
  });
}
function De({ rivals: e, mySessionId: t, stripRef: n, watching: r = null, onWatch: i = null }) {
  return (0, H.jsx)(`div`, {
    ref: n,
    className: `scoundrel-rivals`,
    children: (0, H.jsx)(`ul`, {
      children: e.map((e) =>
        (0, H.jsx)(
          Ee,
          {
            rival: e,
            me: e.sessionId === t,
            watched: e.seat === r,
            onWatch: i && (() => i(e.sessionId === t ? null : e.seat)),
          },
          e.sessionId,
        ),
      ),
    }),
  });
}
var U = 1.41,
  Oe = 14,
  W = 12,
  ke = W * 2.5,
  Ae = 50,
  je = 22,
  Me = 10,
  Ne = 26,
  Pe = 0.75,
  Fe = 0.62,
  Ie = 0.85,
  Le = 0.25,
  Re = 0.55,
  ze = 0.5,
  Be = 230,
  Ve = 52;
function He(e, t, n) {
  let r = n.top + Oe,
    i = t - n.bottom - Oe,
    a = Math.max(0, i - r - Ae - 24 - Ne),
    o = e - 28,
    s = e < t * 0.85 && e < 640,
    c = s ? 2 : 4,
    l = s ? 2 : 1,
    u = s ? (o - W) / 2 : (o - 36 - 60) / 6,
    d = s ? Fe : Pe,
    f = (a - (l - 1) * W) / (U * (l + d)),
    p = Math.round(Math.max(Ve, Math.min(Be, u, f))),
    m = Math.round(p * U),
    h = l * m + (l - 1) * W,
    g = Math.min(Ie, Math.max(d, (a - h) / m)),
    _ = 62 + h + Ne + m * g,
    v = r + Math.max(0, (i - r - _) / 2) * 0.8 + Ae / 2,
    y = c * p + (c - 1) * W,
    b = (e - y) / 2,
    x = b + y,
    S = v + Ae / 2 + W,
    C = Array.from({ length: 4 }, (e, t) => {
      let n = t % c,
        r = Math.floor(t / c);
      return { x: b + n * (p + W) + p / 2, y: S + r * (m + W) + m / 2, w: p, h: m };
    }),
    w,
    T;
  if (s) {
    let e = Math.round(Math.min(44, p * 0.5) / U);
    w = { x: x - e / 2 - 4, y: v, w: e, h: Math.round(e * U) };
    let t = w.x - e / 2 - W * 1.5;
    T = { x: (b + t) / 2, y: v - Me, w: Math.max(80, t - b), h: je };
  } else {
    let t = C[0].y;
    ((w = { x: b - ke - p / 2, y: t, w: p, h: m }),
      (T = { x: e / 2, y: v - Me, w: Math.min(y, 520), h: je }));
  }
  let E = Math.round(p * g),
    D = Math.round(E * U),
    O = S + h + Ne,
    k = { x: b + E / 2, y: O + D / 2, w: E, h: D },
    A = s ? { x: x - E / 2, y: k.y, w: E, h: D } : { x: x + ke + p / 2, y: k.y, w: E, h: D },
    j = s ? A.x - E / 2 - W : x,
    M = k.x + E * Le - E / 2,
    N = { x: (M + j) / 2, y: k.y, w: j - M, h: D };
  return {
    width: e,
    height: t,
    portrait: s,
    hp: T,
    deck: w,
    room: C,
    weapon: k,
    slain: N,
    bare: A,
    offTable: { x: e + p, y: k.y },
  };
}
function Ue(e, t) {
  if (t <= 1) return 0;
  let { weapon: n, slain: r } = e,
    i = n.x + n.w * Ge(e, t),
    a = r.x + r.w / 2 - i - n.w / 2;
  return Math.max(4, Math.min(n.w * ze, a / (t - 1)));
}
function We(e, t, n) {
  let { weapon: r } = e;
  return { x: r.x + r.w * Ge(e, n) + Ue(e, n) * t, y: r.y + 2 * (t + 1) };
}
function Ge(e, t) {
  if (t <= 1) return Re;
  let { weapon: n, slain: r } = e,
    i = (r.x + r.w / 2 - n.w / 2 - n.w * ze * (t - 1) - n.x) / n.w;
  return Math.max(Le, Math.min(Re, i));
}
var Ke = { fill: !0, backgroundColor: `#06090d`, resolution: `device` },
  qe = 16742973,
  Je = (e) => Math.max(2, Math.round(e.w / 42)),
  Ye = 3;
function Xe(e, t) {
  let n = Math.round(e.w / t),
    r = Math.round(e.h / t);
  return {
    left: Math.round(e.x - (n * t) / 2),
    top: Math.round(e.y - (r * t) / 2),
    cols: n,
    rows: r,
  };
}
function Ze(e, t) {
  let n = [];
  for (let t = 1; t < e - 1; t++) n.push([t, 0]);
  for (let r = 1; r < t - 1; r++) n.push([e - 1, r]);
  for (let r = e - 2; r > 0; r--) n.push([r, t - 1]);
  for (let e = t - 2; e > 0; e--) n.push([0, e]);
  return n;
}
function G(e, t, n, r, { shift: i = 0, solid: a = !1, dx: o = 0, dy: s = 0, inset: c = 0 } = {}) {
  let l = Je(t),
    u = Xe({ ...t, w: t.w - c * 2 * l, h: t.h - c * 2 * l }, l);
  (e.fillStyle(n, r),
    Ze(u.cols, u.rows).forEach(([t, n], r) => {
      (!a && (((r + i) % 5) + 5) % 5 >= Ye) ||
        e.fillRect(u.left + t * l + o * l, u.top + n * l + s * l, l, l);
    }));
}
function Qe(e, t, n, r) {
  let i = Je(t),
    { left: a, top: o, cols: s, rows: c } = Xe(t, i);
  (e.fillStyle(n, r),
    e.fillRect(a + i, o, (s - 2) * i, c * i),
    e.fillRect(a, o + i, i, (c - 2) * i),
    e.fillRect(a + (s - 1) * i, o + i, i, (c - 2) * i));
}
var $e = 8,
  K = {
    room: [null, null, null, null],
    weapon: null,
    slain: [],
    hp: 20,
    deckCount: 44,
    potionUsed: !1,
    status: ``,
    score: 0,
  },
  et = {
    gameKey: ``,
    run: null,
    canPick: !1,
    tapToPlay: !1,
    insets: { top: 0, bottom: 0 },
    dimmed: !1,
  },
  tt = `scoundrel:glow`,
  nt = `scoundrel:vignette`,
  q = `back`,
  rt = `scoundrel:slot:hand`,
  it = `scoundrel:icon:heart`,
  at = `scoundrel:slot:weapon`,
  J = 160,
  ot = 140,
  st = 0.33,
  ct = 14,
  lt = 60,
  ut = 65,
  dt = { lightUp: 520, fillAt: 260, fillTick: 30, settle: 260, dealGap: 160, flipGap: 130 },
  Y = {
    bg: 0,
    slots: 2,
    deck: 4,
    weapon: 6,
    room: 10,
    flying: 30,
    hp: 40,
    chip: 45,
    fx: 50,
    flash: 70,
    banner: 80,
    dim: 90,
  },
  ft = class extends M.Scene {
    view = et;
    table = { ...K, room: [...K.room] };
    shownSeq = 0;
    queue = [];
    layoutKey = ``;
    target = null;
    playing = !1;
    introNext = !1;
    firstDeal = !1;
    isReady = !1;
    layout;
    ratio = 1;
    handlers;
    deck;
    baked = new Set();
    shake = new fe();
    stillMotion = !1;
    bg = null;
    swirl = null;
    swirlBuild = 0;
    danger = 0;
    bgTime = 0;
    slotsGfx;
    hpGfx;
    hpText;
    heart;
    deckStack = [];
    deckText;
    handSlotIcon;
    weaponSlotIcon;
    bareLabel;
    vignette;
    flash;
    dim;
    banner = [];
    fixtures = new Set();
    slots = [null, null, null, null];
    weaponCard = null;
    slainCards = [];
    hovered = null;
    press = null;
    drag = null;
    dropped = null;
    dropGfx;
    picked = null;
    glide = null;
    hpShown = 20;
    hpGhost = 20;
    ghostHold = 0;
    hpJolt = 0;
    heartPop = 0;
    hpSpring = { x: 0, v: 0 };
    hpFlash = 0;
    pipFlash = Array.from({ length: 20 }, () => 0);
    hpRoll = 20;
    textPop = 0;
    beatClock = 0;
    ending = !1;
    hpBanked = !1;
    constructor(e, t) {
      (super(`ScoundrelScene`), (this.handlers = e), (this.deck = t));
    }
    preload() {
      this.load.image(X(q), this.deck.back);
      for (let [e, t] of Object.entries(this.deck.cards)) this.load.image(X(e), t);
      (this.load.image(rt, S), this.load.image(it, C), this.load.image(at, me));
    }
    create() {
      ((this.game.loop.smoothStep = !1),
        oe(this, tt),
        vt(this),
        this.textures.get(rt).setFilter(M.Textures.FilterMode.NEAREST),
        this.textures.get(at).setFilter(M.Textures.FilterMode.NEAREST),
        (this.stillMotion = E()),
        this.cameras.main.setOrigin(0, 0),
        this.makeBackground(),
        (this.slotsGfx = this.add.graphics().setDepth(Y.slots)),
        (this.dropGfx = this.add
          .graphics()
          .setDepth(Y.weapon + 30)
          .setBlendMode(M.BlendModes.ADD)),
        (this.hpGfx = this.add.graphics().setDepth(Y.hp)),
        (this.heart = this.add.image(0, 0, it).setDepth(Y.hp + 1)),
        (this.hpText = this.add
          .text(0, 0, ``, {
            fontFamily: P,
            fontSize: `15px`,
            fontStyle: `900`,
            color: `#fff7e0`,
            stroke: `#05070b`,
            strokeThickness: 3,
            testString: `0123456789`,
          })
          .setResolution(Math.max(2, window.devicePixelRatio || 1))
          .setDepth(Y.hp + 2)
          .setOrigin(0.5)),
        (this.deckText = this.text(0, 0, ``, 15, `#fff7e0`, `900`)
          .setDepth(Y.deck + 1)
          .setOrigin(0.5)),
        (this.handSlotIcon = this.add.image(0, 0, rt).setDepth(Y.weapon).setAlpha(0.55)),
        (this.weaponSlotIcon = this.add.image(0, 0, at).setDepth(Y.weapon).setAlpha(0.55)),
        (this.bareLabel = this.text(0, 0, `Tay không`, 12, `#8d97a6`, `700`)
          .setDepth(Y.weapon)
          .setOrigin(0.5)
          .setAlpha(0.8)),
        (this.vignette = this.add
          .image(0, 0, nt)
          .setOrigin(0)
          .setDepth(Y.fx - 1)
          .setTint(16722490)
          .setAlpha(0)),
        (this.flash = this.add
          .rectangle(0, 0, 1, 1, 16777215, 1)
          .setOrigin(0)
          .setDepth(Y.flash)
          .setAlpha(0)),
        (this.dim = this.add
          .rectangle(0, 0, 1, 1, 197896, 1)
          .setOrigin(0)
          .setDepth(Y.dim)
          .setAlpha(0)),
        this.scale.on(`resize`, () => this.relayout()),
        this.input.on(`pointermove`, (e) => this.pointerMoved(e)),
        this.input.on(`pointerdown`, (e) => this.pointerDown(e)),
        this.input.on(`pointerup`, (e) => this.pointerUp(e)),
        this.input.on(`gameout`, () => {
          (this.setHovered(null), this.cancelDrag());
        }),
        (this.fixtures = new Set(this.children.list)),
        (this.isReady = !0),
        this.relayout(),
        this.apply(this.view, et));
    }
    setView(e) {
      let t = this.view;
      ((this.view = e), this.isReady && this.apply(e, t));
    }
    apply(e, t) {
      if (
        ((e.insets.top !== t.insets.top || e.insets.bottom !== t.insets.bottom) && this.relayout(),
        e.gameKey !== t.gameKey || (!e.run && t.run))
      ) {
        this.reset();
        let t = e.run;
        t &&
          (t.events.length && t.eventSeq === t.events.length
            ? ((this.table = {
                ...K,
                room: [null, null, null, null],
                deckCount: t.deckCount + ht(t.events),
              }),
              this.renderStatic(),
              (this.introNext = this.firstDeal = !0),
              this.enqueue(t))
            : this.snapTo(t));
      } else if (e.run && e.run.eventSeq !== this.shownSeq) {
        let t = e.run.eventSeq - this.shownSeq;
        t > 0 && t === e.run.events.length
          ? this.enqueue(e.run)
          : this.playing
            ? (this.target = pt(e.run))
            : this.snapTo(e.run);
      }
      (e.canPick || (this.cancelDrag(), this.unpick()),
        e.dimmed !== t.dimmed &&
          this.tweens.add({ targets: this.dim, alpha: e.dimmed ? 0.45 : 0, duration: 260 }));
    }
    enqueue(e) {
      ((this.shownSeq = e.eventSeq),
        this.queue.push(...e.events),
        (this.target = pt(e)),
        this.playing || this.next());
    }
    next() {
      let e = this.queue.shift();
      if (!e) {
        ((this.playing = !1),
          (this.tweens.timeScale = 1),
          (this.time.timeScale = 1),
          this.target && (this.table = this.target),
          (this.target = null),
          this.sync(),
          this.handlers.onBusy(!1),
          this.prebake());
        return;
      }
      if ((this.playing || ((this.playing = !0), this.handlers.onBusy(!0)), this.introNext)) {
        ((this.introNext = !1),
          this.queue.unshift(e),
          this.time.delayedCall(this.showIntro(), () => this.next()));
        return;
      }
      if (e.kind === `deal` && this.firstDeal) {
        this.firstDeal = !1;
        let t = this.showDeal(e.slots, e.cards, !0);
        this.time.delayedCall(t, () => this.next());
        return;
      }
      if (e.kind === `death` || e.kind === `clear`) {
        this.time.delayedCall(this.showEnd(e), () => this.next());
        return;
      }
      let t = `slot` in e ? this.takeDrop(e.slot) : null,
        n = t ? mt(e) : a(e),
        r = this.stillMotion ? Math.min(220, n) : n,
        i = e.kind === `deal` ? this.showCarryBeforeDeal(e.slots, e.cards) : 0,
        o = () => {
          (i === 0 && this.play(e, t), this.time.delayedCall(i + r, () => this.next()));
        },
        s = this.glide;
      t && `slot` in e && s?.sprite === this.slots[e.slot] ? (s.then = o) : o();
    }
    takeDrop(e) {
      let t = this.dropped;
      return !t || t.slot !== e || this.slots[e] !== t.sprite
        ? null
        : ((this.dropped = null), t.target);
    }
    play(e, t) {
      switch (e.kind) {
        case `deal`:
          return this.showDeal(e.slots, e.cards);
        case `fight`:
          return this.showFight(e.slot, e.card, e.weapon, e.damage, t);
        case `equip`:
          return this.showEquip(e.slot, e.card, t !== null);
        case `heal`:
          return this.showHeal(e.slot, e.amount);
        case `waste`:
          return this.showWaste(e.slot);
        case `avoid`:
          return this.showAvoid();
      }
    }
    showDeal(e, n, r = !1) {
      let i = { ...this.layout.deck, ...this.deckTop() },
        a = r ? this.ms(dt.dealGap) : t.deal,
        o = this.ms(t.dealFlight - J),
        s = a * Math.max(0, e.length - 1) + o,
        c = this.ms(dt.flipGap);
      return (
        e.forEach((e, t) => {
          let l = n[t],
            u = this.layout.room[e];
          this.slots[e]?.box.destroy();
          let d = this.makeCard(l, i.x, i.y, u.w, !1);
          (d.box
            .setScale(i.w / u.w)
            .setAngle(-12)
            .setDepth(Y.flying),
            (d.flying = !0),
            (d.home = { x: u.x, y: u.y }),
            (this.slots[e] = d),
            (this.table.room[e] = l));
          let f = t * a;
          (this.time.delayedCall(f, () => {
            ((this.table.deckCount = Math.max(0, this.table.deckCount - 1)), this.renderDeck());
          }),
            this.time.delayedCall(f + o * st, () => this.handlers.onCue(`deal`, t)),
            this.tweens.add({
              targets: d.box,
              x: u.x,
              y: u.y,
              angle: 0,
              scale: 1,
              delay: f,
              duration: o,
              ease: `Back.easeOut`,
              onComplete: () => {
                d.box.setDepth(Y.room);
                let e = () =>
                  this.flip(
                    d,
                    () => {
                      d.flying = !1;
                    },
                    t,
                  );
                r ? this.time.delayedCall(s - f - o + t * c, e) : e();
              },
            }));
        }),
        s + (r ? c * Math.max(0, e.length - 1) : 0) + this.ms(J)
      );
    }
    showIntro() {
      if (this.stillMotion) return 0;
      let { lightUp: e, fillAt: t, fillTick: n, settle: r } = dt;
      (this.flash.setFillStyle(0, 1).setAlpha(1),
        this.tweens.add({ targets: this.flash, alpha: 0, duration: e, ease: `Sine.easeOut` }),
        this.deckStack.forEach((t, n) => {
          let r = t.getData(`y`);
          (t.setY(r - 40).setAlpha(0),
            this.tweens.add({
              targets: t,
              y: r,
              alpha: 1,
              delay: e * 0.4 + n * 50,
              duration: 280,
              ease: `Bounce.easeOut`,
            }));
        }),
        this.deckText.setAlpha(0),
        this.tweens.add({ targets: this.deckText, alpha: 1, delay: e * 0.4 + 300, duration: 200 }),
        (this.hpShown = this.hpGhost = 0));
      for (let e = 1; e <= 20; e++)
        this.time.delayedCall(t + e * n, () => {
          ((this.hpShown = this.hpGhost = e),
            this.bumpHp(0.5, e - 1),
            this.handlers.onCue(`tick`, e));
        });
      let i = t + 20 * n;
      return (
        this.time.delayedCall(i, () => {
          (this.handlers.onCue(`heartbeat`, 0),
            (this.heartPop = 1),
            (this.hpFlash = 0.8),
            this.bumpHp(4));
        }),
        Math.max(e, i) + r
      );
    }
    showCarryBeforeDeal(e, t) {
      let n = this.table.room.flatMap((e, t) => (e ? [t] : []));
      if (n.length !== 1 || t.length === 0) return 0;
      let r = this.slots[n[0]] ?? null;
      if (!r || r.flying) return 0;
      let i = this.ms(ot),
        a = this.stillMotion ? 1 : 2,
        o = i * 2 * a;
      return (
        this.tweens.killTweensOf(r.box),
        (r.flying = !0),
        r.box.setPosition(r.home.x, r.home.y).setScale(1).setAngle(0),
        this.tweens.add({
          targets: r.box,
          y: r.home.y - (this.stillMotion ? 6 : 14),
          scale: this.stillMotion ? 1.01 : 1.04,
          duration: i,
          yoyo: !0,
          repeat: a - 1,
          ease: `Sine.easeInOut`,
          onComplete: () => {
            (r.box.setPosition(r.home.x, r.home.y).setScale(1).setAngle(0),
              (r.flying = !1),
              this.showDeal(e, t));
          },
        }),
        o
      );
    }
    showFight(e, n, r, i, a) {
      let o = this.slots[e];
      ((this.slots[e] = null), (this.table.room[e] = null));
      let s = Math.round(t.fight * 0.42);
      if (!o) return;
      ((o.flying = !0), o.box.setDepth(Y.flying), a && this.tweens.killTweensOf(o.box));
      let c = (e = !0, t = !0) => {
        ((this.table.hp = Math.max(0, this.table.hp - i)), this.hurt(i, o.box.x, o.box.y, e, t));
      };
      if (r) {
        let e = this.table.slain.length;
        this.table.slain.push(n);
        let t = this.fanSpot(e, this.table.slain.length),
          r = () => {
            let e = i > 0,
              t = e ? o : this.weaponCard,
              n = e ? this.weaponCard : o;
            (this.kickCard(t),
              this.time.delayedCall(this.ms(ut), () => {
                n && this.kickSlainCard(n, () => {}, !e);
                let r = t?.box,
                  a = r ?? o.home;
                (this.popText(
                  a.x,
                  a.y,
                  e ? `−${i}` : `CHẶN!`,
                  e ? `#ff5a4e` : ge.weapon,
                  i >= 7 ? `big` : `money`,
                  r,
                ),
                  i > 0 ? c(!1, !1) : this.shake.add(0.18));
              }));
          };
        (a ||
          this.tweens.add({
            targets: o.box,
            y: o.box.y - 18,
            scale: 1.08,
            duration: this.ms(s * 0.45),
            ease: `Quad.easeOut`,
          }),
          this.tweens.add({
            targets: o.box,
            x: t.x,
            y: t.y,
            scale: this.layout.weapon.w / o.w,
            angle: a ? 0 : 4,
            delay: a ? 0 : this.ms(s * 0.45),
            duration: this.ms(a ? lt : s * 0.55),
            ease: `Cubic.easeIn`,
            onComplete: () => {
              (this.handlers.onCue(i > 0 ? `slay` : `block`, i),
                this.sparks(t.x - this.layout.weapon.w * 0.3, t.y, z.weapon, 12 + i),
                this.restCard(o, t, this.layout.weapon.w),
                o.box.setDepth(Y.weapon + 1 + e),
                this.slainCards.push(o),
                this.layoutFan(!0),
                r());
            },
          }));
        return;
      }
      if (a) {
        let e = this.layout.bare;
        this.tweens.add({
          targets: o.box,
          x: e.x,
          y: e.y,
          scale: (e.w / o.w) * 0.94,
          angle: 0,
          duration: this.ms(lt),
          ease: `Cubic.easeIn`,
          onComplete: () => {
            (this.handlers.onCue(`hit`, i), c(), this.burstCard(o, { x: 0, y: 1 }));
          },
        });
        return;
      }
      let l = this.layout.bare;
      (this.tweens.add({
        targets: o.box,
        y: o.box.y + 10,
        scale: 0.96,
        duration: this.ms(s * 0.4),
        ease: `Quad.easeOut`,
      }),
        this.tweens.add({
          targets: o.box,
          x: l.x,
          y: l.y,
          scale: (l.w / o.w) * 0.94,
          angle: M.Math.Between(-10, 10),
          delay: this.ms(s * 0.4),
          duration: this.ms(s * 0.6),
          ease: `Back.easeIn`,
          onComplete: () => {
            (this.handlers.onCue(`hit`, i), c(), this.burstCard(o, { x: 0, y: 1 }));
          },
        }));
    }
    showEquip(e, n, r) {
      let a = this.slots[e];
      ((this.slots[e] = null), (this.table.room[e] = null));
      let o = [...(this.weaponCard ? [this.weaponCard] : []), ...this.slainCards],
        s = this.weaponCard !== null;
      if (
        (o.forEach((e, t) => this.whipOff(e, t * 55, t)),
        (this.weaponCard = null),
        (this.slainCards = []),
        (this.table.weapon = n),
        (this.table.slain = []),
        !a)
      )
        return;
      let c = this.layout.weapon;
      ((a.flying = !0), a.box.setDepth(Y.flying), r && this.tweens.killTweensOf(a.box));
      let l = this.ms(r ? 70 : t.equip * 0.6);
      this.tweens.add({
        targets: a.box,
        x: c.x,
        y: c.y,
        scale: (c.w / a.w) * 1.18,
        angle: r ? 0 : -360,
        duration: l,
        ease: `Cubic.easeInOut`,
        onComplete: () => {
          (a.box.setAngle(0),
            this.restCard(a, c, c.w),
            a.box.setScale(1.18),
            a.box.setDepth(Y.weapon),
            (this.weaponCard = a),
            this.flashCard(a),
            s || this.handlers.onCue(`equip`, i(n)),
            this.sparks(c.x, c.y, 12574975, 16),
            this.tweens.add({
              targets: a.box,
              scale: 1,
              duration: this.ms(220),
              ease: `Back.easeOut`,
              onComplete: () => {
                a.flying = !1;
              },
            }));
        },
      });
    }
    showHeal(e, n) {
      let r = this.slots[e];
      if (((this.slots[e] = null), (this.table.room[e] = null), (this.table.potionUsed = !0), !r))
        return;
      let i = { x: r.box.x, y: r.box.y };
      ((r.flying = !0),
        r.box.setDepth(Y.flying),
        this.tweens.add({
          targets: r.box,
          y: r.box.y - 20,
          scale: 0.65,
          alpha: 0,
          angle: 12,
          duration: this.ms(t.heal * 0.45),
          ease: `Cubic.easeIn`,
          onComplete: () => {
            (r.box.destroy(),
              this.sparks(i.x, i.y, z.potion, 22),
              this.handlers.onCue(`heal`, n),
              this.float(
                i.x,
                i.y - r.h * 0.3,
                n > 0 ? `+${n}` : `Đầy máu`,
                ge.potion,
                n >= 7 ? `big` : `money`,
              ),
              (this.heartPop = 1),
              this.bumpHp(3));
            let e = this.table.hp;
            for (let t = 1; t <= n; t++)
              this.time.delayedCall(this.ms(t * 34), () => {
                ((this.table.hp = e + t),
                  (this.hpShown = this.table.hp),
                  (this.hpGhost = this.table.hp),
                  this.bumpHp(1.2, this.table.hp - 1),
                  this.handlers.onCue(`tick`, t));
              });
          },
        }));
    }
    showWaste(e) {
      let t = this.slots[e];
      ((this.slots[e] = null),
        (this.table.room[e] = null),
        t &&
          ((t.flying = !0),
          t.face.setTint(7040888),
          this.handlers.onCue(`waste`, 0),
          this.float(t.box.x, t.box.y - t.h * 0.3, `Phí bình`, `#aab1bd`, `small`),
          this.tweens.add({ targets: t.box, angle: 8, duration: this.ms(90), yoyo: !0, repeat: 1 }),
          this.tweens.add({
            targets: t.box,
            y: t.box.y + 30,
            alpha: 0,
            scale: 0.85,
            delay: this.ms(180),
            duration: this.ms(220),
            ease: `Quad.easeIn`,
            onComplete: () => t.box.destroy(),
          }),
          this.sparks(t.box.x, t.box.y, 9080729, 8, 0.6)));
    }
    showAvoid() {
      let e = { ...this.layout.deck, ...this.deckTop() };
      this.handlers.onCue(`avoid`, 0);
      let t = this.slots.filter((e) => e !== null);
      ((this.slots = [null, null, null, null]), (this.table.room = [null, null, null, null]));
      let n = t.reduce((e, n) => ({ x: e.x + n.box.x / t.length, y: e.y + n.box.y / t.length }), {
        x: 0,
        y: 0,
      });
      (t.forEach((t, r) => {
        ((t.flying = !0),
          t.box.setDepth(Y.flying + r),
          this.tweens.add({
            targets: t.box,
            x: n.x + r * 3,
            y: n.y - r * 2,
            angle: r * 4 - 6,
            duration: this.ms(200),
            ease: `Cubic.easeOut`,
          }),
          this.tweens.add({
            targets: t.box,
            x: e.x,
            y: e.y,
            scale: e.w / t.w,
            angle: 90,
            alpha: 0.6,
            delay: this.ms(240 + r * 40),
            duration: this.ms(260),
            ease: `Cubic.easeIn`,
            onComplete: () => {
              (t.box.destroy(), this.table.deckCount++, this.renderDeck(), this.bumpDeck());
            },
          }));
      }),
        this.shake.knock(1, -0.3, 0.4));
    }
    showEnd(e) {
      let t = e.kind === `clear`,
        { width: n, height: a, hp: o, deck: s } = this.layout,
        l = this.stillMotion;
      ((this.ending = !0),
        (this.table.status = t ? `cleared` : `dead`),
        this.handlers.onCue(t ? `clear` : `death`, e.score),
        t
          ? (l || this.banner.push(...ie(this, this.stage())),
            this.flash.setFillStyle(16774084, 1).setAlpha(0.35),
            this.tweens.add({ targets: this.flash, alpha: 0, duration: 600 }))
          : (D(90), this.shake.add(0.9), se(this, this.flash, l ? 0 : 160, 0.5, 16722490)));
      let u = this.add
        .rectangle(0, 0, n, a, t ? 659208 : 1311494, 1)
        .setOrigin(0)
        .setDepth(Y.banner - 1)
        .setAlpha(0);
      this.tweens.add({ targets: u, alpha: 0.6, duration: 500, delay: 200 });
      let d = a * 0.36,
        f = this.text(
          n / 2,
          d,
          t ? `THOÁT KHỎI HẦM NGỤC!` : `THẤT BẠI`,
          t ? 34 : 44,
          t ? `#ffe27a` : `#ff5a4e`,
          `900`,
        )
          .setOrigin(0.5)
          .setDepth(Y.banner)
          .setScale(2.4)
          .setAlpha(0);
      (f.width > n * 0.92 && f.setFontSize(Math.floor((n * 0.92 * (t ? 34 : 44)) / f.width)),
        this.tweens.add({
          targets: f,
          scale: 1,
          alpha: 1,
          duration: 420,
          delay: 260,
          ease: `Back.easeOut`,
        }));
      let p = { x: n / 2, y: d + 70 },
        m = this.text(p.x, p.y, `0`, 48, `#fff7e0`, `900`)
          .setOrigin(0.5)
          .setDepth(Y.banner + 3)
          .setAlpha(0),
        h = this.text(p.x, p.y + 38, `điểm`, 16, `#c9cfd8`, `800`)
          .setOrigin(0.5)
          .setDepth(Y.banner + 3)
          .setAlpha(0);
      (this.tweens.add({ targets: [m, h], alpha: 1, delay: 640, duration: 200 }),
        this.banner.push(u, f, m, h));
      let g = 0,
        _ = (e) => {
          ((g += e),
            m.setText(String(g)).setColor(g < 0 ? `#ff8a80` : `#fff7e0`),
            !l &&
              (this.tweens.killTweensOf(m),
              m.setScale(1.3),
              this.tweens.add({ targets: m, scale: 1, duration: 140, ease: `Quad.easeOut` })));
        },
        v = [],
        y = this.ms(340);
      if (t) {
        ((this.hpBanked = !0),
          this.hpGfx.setDepth(Y.banner),
          this.heart.setDepth(Y.banner + 1),
          this.hpText.setDepth(Y.banner + 2));
        let t = o.w / 20,
          n = this.table.hp;
        for (let e = n - 1; e >= 0; e--) {
          let r = n - e;
          v.push(
            (n) => (
              this.time.delayedCall(n, () => {
                ((this.hpShown = this.hpGhost = e),
                  this.bumpHp(-0.8),
                  this.fly(
                    this.add
                      .image(o.x - o.w / 2 + (e + 0.5) * t, o.y, tt)
                      .setTint(B.high)
                      .setBlendMode(M.BlendModes.ADD)
                      .setScale(0.24),
                    p,
                    y,
                    () => {
                      (_(1),
                        this.handlers.onCue(`tick`, r),
                        this.sparks(p.x, p.y, B.high, 4, 0.6, Y.banner + 2));
                    },
                  ));
              }),
              n + y
            ),
          );
        }
        let a = e.bonus ? c.find((t) => r(t) === `potion` && i(t) === e.bonus) : void 0;
        a &&
          v.push((t) => {
            let n = Math.min(110, this.layout.room[0].w * 0.6),
              r = { x: p.x, y: p.y + 70 + (n * U) / 2 },
              i = this.ms(420);
            return (
              this.time.delayedCall(t, () => {
                let t = this.makeCard(a, r.x, r.y + 40, n);
                ((t.flying = !0),
                  t.box
                    .setDepth(Y.banner + 1)
                    .setAlpha(0)
                    .setScale(0.6),
                  this.banner.push(t.box),
                  this.handlers.onCue(`flip`, 0),
                  this.tweens.add({
                    targets: t.box,
                    y: r.y,
                    alpha: 1,
                    scale: 1,
                    duration: this.ms(260),
                    ease: `Back.easeOut`,
                  }),
                  this.time.delayedCall(i, () => {
                    (this.flashCard(t),
                      this.fly(t.box, p, y, () => {
                        (_(e.bonus),
                          this.handlers.onCue(`heal`, e.bonus),
                          this.sparks(p.x, p.y, z.potion, 16, 1, Y.banner + 2),
                          this.shake.add(0.3));
                      }));
                  }));
              }),
              t + i + y
            );
          });
      } else {
        let t = [];
        this.slots.forEach((e, n) => {
          e &&
            ((this.slots[n] = null),
            (this.table.room[n] = null),
            this.banner.push(e.box),
            t.push(e));
        });
        for (let e of [this.table, this.target])
          e && ((e.room = [null, null, null, null]), (e.deckCount = 0));
        this.table.deckCount = e.dungeon.length;
        let n = 0,
          a = (e) => {
            let t = r(e.card) === `monster`,
              a = n++;
            this.fly(e.box, p, y, () => {
              if ((this.handlers.onCue(`tick`, Math.max(1, 13 - a)), !t)) {
                this.sparks(p.x, p.y, 9080729, 3, 0.5, Y.banner + 2);
                return;
              }
              let n = i(e.card);
              (_(-n),
                this.sparks(p.x, p.y, z.monster, 6, 0.7, Y.banner + 2),
                this.shake.add(0.06 + (n / 14) * 0.14),
                D(6));
            });
          };
        (t.forEach((e) =>
          v.push(
            (t) => (
              this.time.delayedCall(t, () => {
                ((e.flying = !0), e.box.setDepth(Y.banner + 1), a(e));
              }),
              t + y
            ),
          ),
        ),
          e.dungeon.forEach((e) =>
            v.push(
              (t) => (
                this.time.delayedCall(t, () => {
                  ((this.table.deckCount = Math.max(0, this.table.deckCount - 1)),
                    this.renderDeck());
                  let t = this.deckTop(),
                    n = this.makeCard(e, t.x, t.y, s.w, !1);
                  ((n.flying = !0),
                    n.box.setDepth(Y.banner + 1),
                    this.banner.push(n.box),
                    this.time.delayedCall(y * 0.3, () => {
                      n.box.active && this.setFace(n, !0);
                    }),
                    a(n));
                }),
                t + y
              ),
            ),
          ),
          v.length === 0 && _(0));
      }
      let b = this.ms(900),
        x = b;
      if (
        (v.forEach((e, t) => {
          ((x = Math.max(x, e(b))), (b += l ? 0 : Math.max(55, 230 * 0.86 ** t)));
        }),
        v.length > 2 && !l)
      ) {
        let e = this.text(
          n / 2,
          a - this.view.insets.bottom - 26,
          `Chạm để tua nhanh`,
          13,
          `#8d97a6`,
          `700`,
        )
          .setOrigin(0.5)
          .setDepth(Y.banner + 3)
          .setAlpha(0);
        (this.tweens.add({ targets: e, alpha: 0.85, delay: b * 0.2, duration: 300 }),
          this.time.delayedCall(x, () => this.tweens.add({ targets: e, alpha: 0, duration: 200 })),
          this.banner.push(e));
      }
      let S = x + this.ms(160);
      return (
        this.time.delayedCall(S, () => {
          ((g = e.score),
            _(0),
            this.handlers.onCue(t ? `slay` : `hit`, t ? 0 : 7),
            this.flash.setFillStyle(t ? 16774084 : 16722490, 1).setAlpha(0.3),
            this.tweens.add({ targets: this.flash, alpha: 0, duration: 400 }),
            this.shake.add(0.5),
            D(40),
            !l &&
              (this.tweens.killTweensOf(m),
              m.setScale(1.9),
              this.tweens.add({ targets: m, scale: 1, duration: 320, ease: `Back.easeOut` }),
              this.sparks(p.x, p.y, t ? 16769658 : 16734798, 22, 1.4, Y.banner + 2),
              t && this.banner.push(...ie(this, this.stage()))));
        }),
        S + this.ms(500)
      );
    }
    fly(e, t, n, r) {
      (this.tweens.killTweensOf(e),
        e.setDepth(Math.max(e.depth, Y.banner + 1)),
        this.tweens.add({ targets: e, x: t.x, duration: n, ease: `Sine.easeIn` }),
        this.tweens.add({ targets: e, y: t.y, duration: n, ease: `Back.easeIn` }),
        this.tweens.add({
          targets: e,
          scale: 0,
          angle: e instanceof M.GameObjects.Container ? M.Math.Between(-30, 30) : 0,
          duration: n,
          ease: `Cubic.easeIn`,
          onComplete: () => {
            (r(), e.destroy());
          },
        }));
    }
    hurt(e, t, n, r = !0, i = !0) {
      if (e <= 0) return;
      let a = Math.min(1, e / 14);
      ((this.hpShown = this.table.hp),
        (this.ghostHold = 0.38),
        (this.hpJolt = 1),
        (this.hpFlash = 1),
        (this.textPop = 1),
        this.bumpHp(-(4 + a * 5)),
        this.shake.add(0.28 + a * 0.6),
        this.shake.knock(this.layout.hp.x - t, this.layout.hp.y - n, 0.5 + a),
        D(14 + a * 34));
      let o = e >= 7;
      (o && i && !this.stillMotion && se(this, this.flash, 60 + a * 70, 0.18 + a * 0.2, 16726586),
        r &&
          this.float(
            this.layout.hp.x,
            this.layout.hp.y + 28,
            `−${e}`,
            `#ff5a4e`,
            o ? `big` : `money`,
          ),
        this.pipShards(e),
        this.table.hp > 0 && this.table.hp <= 5 && this.handlers.onCue(`lethal`, this.table.hp));
    }
    pipShards(e) {
      if (this.stillMotion) return;
      let { hp: t } = this.layout,
        n = t.w / 20,
        r = t.x - t.w / 2;
      for (let i = 0; i < e; i++) {
        let e = this.table.hp + i;
        if (e >= 20) break;
        let a = this.add
          .rectangle(r + (e + 0.5) * n, t.y, n - 2, t.h - 6, B.ghost, 1)
          .setDepth(Y.fx);
        this.tweens.add({
          targets: a,
          x: a.x + M.Math.Between(-30, 30),
          y: a.y + M.Math.Between(50, 110),
          angle: M.Math.Between(-200, 200),
          alpha: 0,
          duration: 520 + i * 12,
          ease: `Quad.easeIn`,
          onComplete: () => a.destroy(),
        });
      }
    }
    burstCard(e, t) {
      let n = Math.hypot(t.x, t.y) || 1,
        { x: r, y: i } = e.box,
        a = this.add
          .image(r, i, e.face.texture.key)
          .setDisplaySize(e.w * e.box.scaleX, e.h * e.box.scaleY)
          .setAngle(e.box.angle)
          .setDepth(Y.flying);
      if ((e.box.destroy(), this.stillMotion)) {
        this.tweens.add({ targets: a, alpha: 0, duration: 200, onComplete: () => a.destroy() });
        return;
      }
      (ae(this, this.stage(), a, { x: t.x / n, y: t.y / n }, 0, !0),
        this.sparks(r, i, z.monster, 14));
    }
    sparks(e, t, n, r, i = 1, a = Y.fx) {
      if (!this.stillMotion)
        for (let o = 0; o < r; o++) {
          let r = Math.random() * Math.PI * 2,
            o = (30 + Math.random() * 70) * i,
            s = this.add
              .image(e, t, tt)
              .setTint(n)
              .setBlendMode(M.BlendModes.ADD)
              .setDepth(a)
              .setScale(0.05 + Math.random() * 0.09);
          this.tweens.add({
            targets: s,
            x: e + Math.cos(r) * o,
            y: t + Math.sin(r) * o + 20 * i,
            alpha: 0,
            scale: 0.01,
            duration: 340 + Math.random() * 260,
            ease: `Cubic.easeOut`,
            onComplete: () => s.destroy(),
          });
        }
    }
    flashCard(e) {
      (e.face.setTint(16777215).setTintMode(M.TintModes.FILL),
        this.time.delayedCall(70, () => {
          e.face.active && e.face.clearTint();
        }));
    }
    whipOff(e, t, n) {
      let { box: r } = e;
      ((e.flying = !0), this.tweens.killTweensOf(r), r.setDepth(Y.flying + n));
      let i = this.ms(70),
        a = this.ms(190),
        { width: o, height: s } = this.layout,
        c = { x: o + e.w * 0.8 + Math.random() * 40, y: s + e.h * 0.8 + Math.random() * 30 },
        l = Math.atan2(c.y - r.y, c.x - r.x);
      (this.tweens.chain({
        targets: r,
        tweens: [
          {
            x: r.x - Math.cos(l) * 10,
            y: r.y - Math.sin(l) * 10,
            angle: -6,
            scaleX: 0.94,
            scaleY: 1.04,
            delay: this.ms(t),
            duration: i,
            ease: `Quad.easeOut`,
            onComplete: () => this.handlers.onCue(`toss`, n),
          },
          {
            x: c.x,
            y: c.y,
            angle: 24 + Math.random() * 20,
            scaleX: 1.3,
            scaleY: 0.86,
            duration: a,
            ease: `Expo.easeIn`,
          },
        ],
        onComplete: () => r.destroy(),
      }),
        this.time.delayedCall(this.ms(t) + i + a * 0.4, () => {
          if (this.stillMotion || !r.active) return;
          let t = this.add
            .rectangle(r.x, r.y, e.w * 1.6, Math.max(3, e.h * 0.05), 16777215, 0.35)
            .setOrigin(1, 0.5)
            .setRotation(l)
            .setBlendMode(M.BlendModes.ADD)
            .setDepth(Y.flying - 1);
          this.tweens.add({
            targets: t,
            alpha: 0,
            scaleY: 0.2,
            duration: 220,
            onComplete: () => t.destroy(),
          });
        }));
    }
    bumpDeck() {
      for (let e of this.deckStack) {
        this.tweens.killTweensOf(e);
        let t = e.getData(`y`);
        (e.setY(t - 5),
          this.tweens.add({ targets: e, y: t, duration: 160, ease: `Bounce.easeOut` }));
      }
    }
    float(e, t, n, r, i) {
      ne(this, this.stage(), e, t, n, `info`, { tier: i, color: r, depth: Y.fx + 2 });
    }
    popText(e, t, n, r, i, a, o = Y.fx + 2) {
      let s = i === `big`,
        c = this.text(e, t, n, s ? 30 : 22, r, s ? `900` : `800`)
          .setOrigin(0.5)
          .setDepth(o);
      if (a) {
        let e = () => {
          a.active && c.setPosition(a.x, a.y);
        };
        (this.events.on(`update`, e), c.once(`destroy`, () => this.events.off(`update`, e)));
      }
      if ((c.texture.setFilter(M.Textures.FilterMode.LINEAR), this.stillMotion)) {
        this.time.delayedCall(650, () => c.destroy());
        return;
      }
      (c.setScale(0.45).setAlpha(0),
        this.tweens.chain({
          targets: c,
          tweens: [
            {
              scaleX: s ? 1.42 : 1.28,
              scaleY: s ? 1.42 : 1.28,
              alpha: 1,
              duration: 90,
              ease: `Back.easeOut`,
            },
            { scaleX: 0.92, scaleY: 0.92, duration: 70, ease: `Quad.easeInOut` },
            { scaleX: 1, scaleY: 1, duration: 90, ease: `Back.easeOut` },
            {
              scaleX: 0.72,
              scaleY: 0.72,
              alpha: 0,
              delay: 420,
              duration: 130,
              ease: `Quad.easeIn`,
            },
          ],
          onComplete: () => c.destroy(),
        }));
    }
    makeCard(e, t, n, r, i = !0) {
      let a = Math.round(r * U),
        o = this.texture(i ? e : q, r),
        s = this.add
          .image(r * 0.03, a * 0.05, o)
          .setDisplaySize(r, a)
          .setTint(0)
          .setTintMode(M.TintModes.FILL)
          .setAlpha(0.38),
        c = this.add.image(0, 0, o).setDisplaySize(r, a),
        l = this.add.graphics().setBlendMode(M.BlendModes.ADD);
      return {
        card: e,
        box: this.add.container(t, n, [s, c, l]).setDepth(Y.room),
        shadow: s,
        face: c,
        sheen: l,
        w: r,
        h: a,
        home: { x: t, y: n },
        phase: Math.random() * Math.PI * 2,
        flying: !1,
        faceUp: i,
        lift: 0,
        grow: 1,
        tiltX: 0,
        tiltY: 0,
        sheenKey: ``,
      };
    }
    flip(e, t, n = 0) {
      this.tweens.add({
        targets: e.box,
        scaleX: 0,
        duration: this.ms(J * 0.45),
        ease: `Quad.easeIn`,
        onComplete: () => {
          (this.setFace(e, !0),
            this.handlers.onCue(`flip`, n),
            this.tweens.add({
              targets: e.box,
              scaleX: 1,
              duration: this.ms(J * 0.55),
              ease: `Back.easeOut`,
              onComplete: t,
            }));
        },
      });
    }
    setFace(e, t) {
      e.faceUp = t;
      let n = this.texture(t ? e.card : q, e.w);
      (e.face.setTexture(n).setDisplaySize(e.w, e.h),
        e.shadow.setTexture(n).setDisplaySize(e.w, e.h));
    }
    restCard(e, t, n) {
      (Math.round(n) !== Math.round(e.w) &&
        ((e.w = Math.round(n)),
        (e.h = Math.round(n * U)),
        this.setFace(e, e.faceUp),
        e.shadow.setPosition(e.w * 0.03, e.h * 0.05)),
        (e.home = { x: t.x, y: t.y }),
        e.box.setPosition(t.x, t.y).setScale(1));
    }
    fanSpot(e, t) {
      return We(this.layout, e, t);
    }
    layoutFan(e) {
      this.slainCards.forEach((t, n) => {
        let r = this.fanSpot(n, this.slainCards.length);
        ((t.home = r),
          e
            ? this.tweens.add({
                targets: t.box,
                x: r.x,
                y: r.y,
                angle: 0,
                duration: this.ms(160),
                ease: `Quad.easeOut`,
                onComplete: () => {
                  t.flying = !1;
                },
              })
            : (t.box.setPosition(r.x, r.y).setAngle(0), (t.flying = !1)));
      });
    }
    kickCard(e, t) {
      if (!e) {
        t?.();
        return;
      }
      let { box: n, home: r } = e,
        i = this.stillMotion ? 50 : 120,
        a = n.depth;
      (this.tweens.killTweensOf(n),
        (e.flying = !0),
        n.setDepth(Y.flying - 1),
        this.tweens.chain({
          targets: n,
          tweens: [
            {
              y: r.y - i,
              scaleX: 1.04,
              scaleY: 1.04,
              angle: -2,
              duration: this.ms(ut),
              ease: `Back.easeOut`,
            },
            {
              y: r.y - i - 6,
              scaleX: 1.14,
              scaleY: 0.9,
              angle: 2,
              duration: this.ms(145),
              ease: `Quad.easeOut`,
            },
            {
              y: r.y - i + 3,
              scaleX: 0.96,
              scaleY: 1.08,
              angle: -1,
              duration: this.ms(40),
              ease: `Quad.easeInOut`,
            },
            {
              x: r.x,
              y: r.y,
              scaleX: 1,
              scaleY: 1,
              angle: 0,
              duration: this.ms(85),
              ease: `Back.easeOut`,
            },
          ],
          onComplete: () => {
            (n.setPosition(r.x, r.y).setScale(1).setAngle(0).setDepth(a), (e.flying = !1), t?.());
          },
        }));
    }
    kickSlainCard(e, t, n = !0) {
      let { box: r, home: i } = e,
        a = r.depth;
      (this.tweens.killTweensOf(r),
        (e.flying = !0),
        n && r.setDepth(Y.flying),
        this.tweens.chain({
          targets: r,
          tweens: [
            { scaleX: 1.14, scaleY: 0.9, angle: 2, duration: this.ms(45), ease: `Quad.easeOut` },
            {
              scaleX: 0.96,
              scaleY: 1.08,
              angle: -1,
              duration: this.ms(40),
              ease: `Quad.easeInOut`,
            },
            { scaleX: 1, scaleY: 1, angle: 0, duration: this.ms(85), ease: `Back.easeOut` },
          ],
          onComplete: () => {
            (r.setPosition(i.x, i.y).setScale(1).setAngle(0).setDepth(a), (e.flying = !1), t());
          },
        }));
    }
    reset() {
      (this.tweens.killAll(),
        this.time.removeAllEvents(),
        (this.tweens.timeScale = 1),
        (this.time.timeScale = 1),
        (this.queue = []),
        (this.target = null),
        (this.press = this.drag = this.dropped = this.glide = this.picked = null),
        this.dropGfx.clear(),
        this.playing && this.handlers.onBusy(!1),
        (this.playing = !1),
        (this.introNext = this.firstDeal = !1),
        (this.shownSeq = 0));
      for (let e of [...this.slots, this.weaponCard, ...this.slainCards]) e?.box.destroy();
      ((this.slots = [null, null, null, null]),
        (this.weaponCard = null),
        (this.slainCards = []),
        this.banner.forEach((e) => e.destroy()),
        (this.banner = []));
      for (let e of [...this.children.list])
        !this.fixtures.has(e) && !this.deckStack.includes(e) && e.destroy();
      (this.flash.setAlpha(0),
        (this.table = { ...K, room: [null, null, null, null] }),
        (this.hpShown = this.hpGhost = this.hpRoll = 20),
        (this.hpSpring = { x: 0, v: 0 }),
        (this.hpFlash = this.textPop = 0),
        this.pipFlash.fill(0),
        (this.ending = this.hpBanked = !1),
        this.hpGfx.setDepth(Y.hp),
        this.heart.setDepth(Y.hp + 1),
        this.hpText.setDepth(Y.hp + 2),
        this.renderStatic());
    }
    snapTo(e) {
      ((this.shownSeq = e.eventSeq),
        (this.table = pt(e)),
        (this.hpShown = this.hpGhost = this.hpRoll = e.hp),
        this.sync());
    }
    sync() {
      let { layout: e, table: t } = this;
      (t.room.forEach((t, n) => {
        let r = e.room[n],
          i = this.slots[n];
        if (i && i.card === t) {
          (this.tweens.killTweensOf(i.box),
            i.faceUp || this.setFace(i, !0),
            this.restCard(i, r, r.w),
            i.box.setAngle(0).setAlpha(1).setDepth(Y.room),
            (i.flying = !1));
          return;
        }
        (i?.box.destroy(), (this.slots[n] = t ? this.makeCard(t, r.x, r.y, r.w) : null));
      }),
        this.weaponCard?.card !== t.weapon &&
          (this.weaponCard?.box.destroy(),
          (this.weaponCard = t.weapon
            ? this.makeCard(t.weapon, e.weapon.x, e.weapon.y, e.weapon.w)
            : null)),
        this.weaponCard &&
          (this.restCard(this.weaponCard, e.weapon, e.weapon.w),
          this.weaponCard.box.setDepth(Y.weapon).setAngle(0).setAlpha(1),
          (this.weaponCard.flying = !1)),
        this.slainCards.map((e) => e.card).join() !== t.slain.join() &&
          (this.slainCards.forEach((e) => e.box.destroy()),
          (this.slainCards = t.slain.map((t) =>
            this.makeCard(t, e.weapon.x, e.weapon.y, e.weapon.w),
          ))),
        this.slainCards.forEach((t, n) => {
          (this.restCard(t, this.fanSpot(n, this.slainCards.length), e.weapon.w),
            t.box.setDepth(Y.weapon + 1 + n).setAlpha(1));
        }),
        this.layoutFan(!1),
        (this.hpShown = this.hpGhost = this.hpBanked ? 0 : t.hp),
        this.renderStatic());
    }
    relayout() {
      let e = 1 / (this.scale.zoom || 1),
        t = this.scale.width / e,
        n = this.scale.height / e,
        { top: r, bottom: i } = this.view.insets,
        a = `${t}|${n}|${r}|${i}`;
      this.layoutKey !== a &&
        ((this.layoutKey = a),
        (this.ratio = e),
        this.cameras.main.setZoom(this.ratio),
        (this.layout = He(t, n, this.view.insets)),
        this.game.renderer.type === M.WEBGL
          ? this.sizeSwirl(t, n)
          : this.bg instanceof M.GameObjects.Rectangle && this.bg.setSize(t, n),
        this.vignette.setDisplaySize(t, n),
        this.flash.setSize(t, n),
        this.dim.setSize(t, n),
        this.playing || this.sync(),
        this.time.delayedCall(1500, () => this.dropUnusedTextures()));
    }
    renderStatic() {
      (this.renderSlots(), this.renderDeck());
    }
    renderSlots() {
      let e = this.slotsGfx.clear(),
        { weapon: t, bare: n } = this.layout;
      for (let r of [t, n])
        (Qe(e, r, 0, 0.24), G(e, r, 0, 0.6, { dx: 1, dy: 1 }), G(e, r, 14213870, 0.2));
      let r = Math.round(n.w * 0.48);
      (this.handSlotIcon.setPosition(n.x, n.y - n.h * 0.08).setDisplaySize(r, r),
        this.weaponSlotIcon
          .setPosition(t.x, t.y)
          .setDisplaySize(r, r)
          .setVisible(!this.table.weapon),
        this.bareLabel
          .setPosition(n.x, n.y + n.h * 0.28)
          .setFontSize(Math.max(11, Math.round(n.w * 0.12))));
    }
    deckDepth() {
      let { deck: e } = this.layout,
        t = this.table.deckCount;
      return t <= 0 ? 0 : Math.max(1, Math.round((e.h * 0.085 * t) / c.length));
    }
    deckTop() {
      let { deck: e } = this.layout;
      return { x: e.x, y: e.y - this.deckDepth() / 2 };
    }
    renderDeck() {
      let { deck: e } = this.layout,
        t = this.table.deckCount,
        n = this.deckDepth(),
        r = -n / 2;
      this.deckStack.length === 0 &&
        (this.deckStack = [
          this.add.graphics().setDepth(Y.deck - 0.5),
          this.add.image(0, 0, this.texture(q, e.w)).setDepth(Y.deck),
        ]);
      let [i, a] = this.deckStack,
        o = e.w,
        s = e.h,
        c = Math.max(2, Math.round(o * 0.06)),
        l = r + s / 2 - c * 2,
        u = n + c * 2;
      if ((i.clear(), t > 0)) {
        (i.fillStyle(0, 0.35).fillRoundedRect(-o / 2 + 2, l + 4, o, u, c),
          i.fillStyle(9407104, 1).fillRoundedRect(-o / 2, l, o, u, c),
          i.fillStyle(15525852, 1).fillRoundedRect(-o / 2 + 1, l, o - 2, u - 1, c),
          i.fillStyle(12104358, 0.8));
        for (let e = 2; e < n; e += 2) i.fillRect(-o / 2 + c * 0.5, r + s / 2 + e, o - c, 1);
      }
      let d = e.y;
      i.setPosition(e.x, d)
        .setData(`y`, d)
        .setVisible(t > 0);
      let f = e.y + r;
      (a
        .setTexture(this.texture(q, o))
        .setDisplaySize(o, s)
        .setPosition(e.x, f)
        .setData(`y`, f)
        .setVisible(t > 0),
        this.deckText
          .setText(t ? String(t) : ``)
          .setPosition(e.x, f)
          .setFontSize(Math.max(15, Math.round(e.w * 0.16))));
    }
    update(e, t) {
      if (!this.isReady) return;
      let n = t / 1e3;
      this.stillMotion = E();
      let r = this.time.now / 1e3,
        i = this.table.status === `dead` ? 1 : M.Math.Clamp((12 - this.table.hp) / 10, 0, 1);
      ((this.danger += (i - this.danger) * Math.min(1, n * 2)),
        this.stillMotion || (this.bgTime += n),
        this.ghostHold > 0
          ? (this.ghostHold -= n)
          : this.hpGhost > this.hpShown &&
            (this.hpGhost = Math.max(this.hpShown, this.hpGhost - n * 18)),
        this.hpGhost < this.hpShown && (this.hpGhost = this.hpShown),
        (this.hpJolt = Math.max(0, this.hpJolt - n * 3.5)),
        (this.heartPop = Math.max(0, this.heartPop - n * 4)),
        (this.hpFlash = Math.max(0, this.hpFlash - n * 5)),
        (this.textPop = Math.max(0, this.textPop - n * 5)));
      for (let e = 0; e < 20; e++) this.pipFlash[e] = Math.max(0, this.pipFlash[e] - n * 3.5);
      let a = this.hpSpring;
      for (let e = Math.min(n, 0.1); e > 0; e -= 0.02) {
        let t = Math.min(e, 0.02);
        ((a.v += (-320 * a.x - 13 * a.v) * t), (a.x += a.v * t));
      }
      let o = Math.round(this.hpRoll);
      ((this.hpRoll += (this.hpShown - this.hpRoll) * Math.min(1, n * 12)),
        Math.abs(this.hpShown - this.hpRoll) < 0.05 && (this.hpRoll = this.hpShown),
        Math.round(this.hpRoll) !== o && (this.textPop = Math.max(this.textPop, 0.55)));
      let s = this.heartBeat(r);
      (this.renderHp(r, s, this.hpPreview()),
        this.tweens.paused ||
          this.slots.forEach((e, t) => {
            if (!e || e.flying) return;
            let i = this.hovered === t && this.view.canPick && !this.playing,
              a = i ? 6 : 0,
              o = i ? 1.03 : 1,
              s = Math.min(1, n * 14);
            ((e.lift += (a - e.lift) * s), (e.grow += (o - e.grow) * s));
            let c = this.input.activePointer,
              l = i ? M.Math.Clamp((c.worldX - e.home.x) / (e.w / 2), -1, 1) : 0,
              u = i ? M.Math.Clamp((c.worldY - e.home.y) / (e.h / 2), -1, 1) : 0;
            ((e.tiltX += (l - e.tiltX) * s), (e.tiltY += (u - e.tiltY) * s));
            let d = +!this.stillMotion;
            (e.box.setPosition(e.home.x, e.home.y - e.lift + Math.sin(r * 1.6 + e.phase) * 1.6 * d),
              e.box.setAngle(Math.sin(r * 1.1 + e.phase) * 1.2 * d + e.tiltX * 2.5 * d),
              this.lean(e, e.grow),
              e.shadow
                .setPosition(e.w * 0.03 + e.lift * 0.2, e.h * 0.05 + e.lift * 0.6)
                .setAlpha(0.38 - e.lift * 0.008));
          }),
        this.updateDrag(r, n));
      let c = this.table.hp > 0 && this.table.hp <= 5 && this.table.status === `exploring`;
      this.vignette.setAlpha(c ? 0.25 + s * 0.35 : Math.max(0, this.vignette.alpha - n));
      let l = this.stillMotion ? { x: 0, y: 0 } : this.shake.update(n);
      this.cameras.main.setScroll(-l.x, -l.y);
    }
    hpPreview() {
      if (this.playing || !this.view.canPick || this.table.status !== `exploring`) return null;
      let e = null;
      return (
        this.drag &&
          this.drag.target &&
          (e = this.outcomeAt(this.drag.sprite.card, this.drag.target)),
        e?.kind === `fight`
          ? { lose: Math.min(this.table.hp, e.damage), gain: 0, lethal: e.damage >= this.table.hp }
          : e?.kind === `heal`
            ? { lose: 0, gain: e.amount, lethal: !1 }
            : null
      );
    }
    bumpHp(e, t) {
      this.stillMotion ||
        ((this.hpSpring.v += e), t !== void 0 && t >= 0 && t < 20 && (this.pipFlash[t] = 1));
    }
    renderHp(e, t, n) {
      let { hp: r } = this.layout,
        i = this.stillMotion,
        a = i ? 0 : this.hpJolt * this.hpJolt * Math.sin(e * 70) * 4,
        o = i ? 0 : M.Math.Clamp(this.hpSpring.x, -0.5, 0.5),
        s = this.table.hp <= 5 ? t * 0.06 : 0,
        c = 1 - o * 0.25 + s * 0.5,
        l = 1 + o + s,
        u = this.hpGfx
          .clear()
          .setPosition(r.x + a, r.y)
          .setScale(c, l),
        d = -r.w / 2,
        f = -r.h / 2,
        p = r.w / 20,
        m = this.hpShown > 10 ? B.high : this.hpShown > 5 ? B.mid : B.low,
        h = i || Math.sin(e * 14) > 0 ? 1 : 0.35,
        g = n?.lethal ?? !1,
        _ = this.hpJolt > 0.4;
      (u
        .fillStyle(g || _ ? 16722490 : B.edge, g ? 0.55 + 0.4 * h : _ ? this.hpJolt : 0.9)
        .fillRoundedRect(d - 3, f - 3, r.w + 6, r.h + 6, 7),
        u.fillStyle(B.track, 1).fillRoundedRect(d, f, r.w, r.h, 5));
      let v = Math.round(this.hpShown),
        y = v - (n?.lose ?? 0),
        b = Math.min(20, v + (n?.gain ?? 0));
      for (let e = 0; e < 20; e++) {
        let t = d + e * p + 1;
        if (e < this.hpShown) {
          let n = e >= y,
            i = this.pipFlash[e],
            a = i * 3;
          (u.fillStyle(n ? 16726586 : m, n ? h : 1).fillRect(t, f + 2 - a, p - 2, r.h - 4 + a * 2),
            u.fillStyle(16777215, 0.22).fillRect(t, f + 2 - a, p - 2, (r.h - 4) * 0.35),
            i > 0 &&
              u.fillStyle(16777215, i * 0.75).fillRect(t, f + 2 - a, p - 2, r.h - 4 + a * 2));
        } else
          e < this.hpGhost
            ? u.fillStyle(B.ghost, 0.85).fillRect(t, f + 2, p - 2, r.h - 4)
            : e < b && u.fillStyle(B.high, 0.25 + 0.3 * h).fillRect(t, f + 2, p - 2, r.h - 4);
      }
      let x = Math.min(20, this.hpShown) * p;
      this.hpFlash > 0 &&
        x > 2 &&
        u.fillStyle(16777215, this.hpFlash * 0.8).fillRect(d + 1, f + 2, x - 2, r.h - 4);
      let S = ((e % 3.4) / 0.7) * (x + p * 3) - p * 1.5;
      if (!i && x > 0 && S < x) {
        let e = Math.max(d + 1, d + S),
          t = Math.min(d + x - 1, d + S + p * 1.2);
        t > e && u.fillStyle(16777215, 0.3).fillRect(e, f + 2, t - e, r.h - 4);
      }
      let C = n ? Math.max(0, v - n.lose + n.gain) : null,
        w = C !== null && C !== v ? `${v} → ${Math.min(20, C)}` : `${Math.round(this.hpRoll)} / 20`,
        T = g ? `#ffd4cf` : _ ? `#ff9a8f` : `#fff7e0`;
      this.hpText.style.color !== T && this.hpText.setColor(T);
      let E = i ? 1 : 1 + this.textPop * 0.35;
      this.hpText
        .setText(w)
        .setPosition(r.x + a, r.y)
        .setScale(E * (1 - o * 0.2), E * (1 + o * 0.6));
      let D = (r.h + 6) * 1.2 * (1 + t * 0.16 + this.heartPop * 0.45),
        O = g && !i ? Math.sin(e * 55) * 2 : 0;
      this.heart
        .setPosition(r.x + a + d * c - 2 + O, r.y)
        .setDisplaySize(D * (1 - o * 0.4), D * (1 + o * 0.8));
    }
    heartBeat(e) {
      if (this.stillMotion || this.table.status !== `exploring`) return 0;
      let t = this.table.hp <= 5 ? 0.62 : this.table.hp <= 10 ? 0.85 : 1.2,
        n = (e % t) / t;
      (this.table.hp <= 5 &&
        this.table.hp > 0 &&
        n < this.beatClock &&
        !this.view.dimmed &&
        this.handlers.onCue(`heartbeat`, this.table.hp),
        (this.beatClock = n));
      let r = (e, t) => Math.max(0, 1 - Math.abs(n - e) / t);
      return Math.max(r(0.06, 0.07), r(0.24, 0.07) * 0.7);
    }
    unlean(e) {
      ((e.tiltX = e.tiltY = 0), (e.grow = 1), (e.sheenKey = ``), e.sheen.clear());
    }
    lean(e, t) {
      let n = +!this.stillMotion,
        r = e.tiltX * n,
        i = e.tiltY * n;
      (e.box.setScale(t * (1 - 0.07 * Math.abs(r)), t * (1 - 0.05 * Math.abs(i))),
        (e.shadow.x -= r * e.w * 0.04),
        (e.shadow.y -= i * e.h * 0.03));
      let a = Math.min(1, Math.hypot(r, i)),
        o = M.Math.Clamp((r + i) * 0.6, -1, 1),
        s = a < 0.03 ? `` : `${Math.round(o * 40)}:${Math.round(a * 20)}:${e.w}`;
      s !== e.sheenKey && ((e.sheenKey = s), _t(e.sheen, e.w, e.h, o, s ? a : 0));
    }
    slotAt(e, t) {
      for (let n = 0; n < 4; n++) {
        let r = this.layout.room[n];
        if (this.slots[n] && Math.abs(e - r.x) <= r.w / 2 && Math.abs(t - r.y) <= r.h / 2 + 16)
          return n;
      }
      return null;
    }
    pointerMoved(e) {
      let { worldX: t, worldY: n } = e;
      if (this.drag) {
        this.moveDrag(t, n);
        return;
      }
      if (this.press && Math.hypot(t - this.press.x, n - this.press.y) >= $e) {
        this.startDrag(t, n);
        return;
      }
      e.wasTouch || this.setHovered(this.view.canPick ? this.slotAt(t, n) : null);
    }
    setHovered(e) {
      e !== this.hovered &&
        ((this.hovered = e),
        this.input.setDefaultCursor(this.drag ? `grabbing` : e === null ? `default` : `grab`),
        e !== null && this.handlers.onCue(`hover`, e));
    }
    pointerDown(e) {
      if (this.playing) {
        this.ending && (this.tweens.timeScale = this.time.timeScale = 5);
        return;
      }
      if (!this.view.canPick) return;
      let t = this.slotAt(e.worldX, e.worldY);
      t !== null && (this.press = { slot: t, x: e.worldX, y: e.worldY });
    }
    pointerUp(e) {
      let t = this.press;
      if (((this.press = null), this.drag)) {
        this.endDrag(e.worldX, e.worldY);
        return;
      }
      if (this.playing || !this.view.canPick || !this.view.tapToPlay) return;
      let { worldX: n, worldY: r } = e;
      if (this.picked !== null) {
        let e = this.picked,
          i = this.slots[e],
          a = this.targetAt(n, r);
        if (i && a && this.targetsFor(i.card).includes(a)) {
          ((this.picked = null), this.commit(e, i, a));
          return;
        }
        if ((this.unpick(), t?.slot === e)) return;
      }
      t && this.slotAt(n, r) === t.slot && this.tapCard(t.slot);
    }
    tapCard(e) {
      let t = this.slots[e];
      if (!t) return;
      let n = this.targetsFor(t.card);
      if (n.length === 1 || r(t.card) === `potion`) {
        this.commit(e, t, n[0]);
        return;
      }
      ((this.picked = e),
        this.tweens.killTweensOf(t.box),
        (t.flying = !0),
        t.box.setDepth(Y.chip - 1),
        this.tweens.add({
          targets: t.box,
          y: t.home.y - t.h * 0.08,
          scale: 1.06,
          duration: this.ms(140),
          ease: `Back.easeOut`,
        }),
        this.handlers.onCue(`pick`, 0));
    }
    unpick() {
      let e = this.picked;
      if (((this.picked = null), e === null)) return;
      this.dropGfx.clear();
      let t = this.slots[e];
      t && this.springBack(t);
    }
    targetsFor(e) {
      switch (r(e)) {
        case `monster`:
          return o(this.table.weapon, this.table.slain, e) ? [`weapon`, `bare`] : [`bare`];
        case `weapon`:
          return [`weapon`];
        case `potion`:
          return [`weapon`, `bare`];
      }
    }
    targetBox(e) {
      let { weapon: t, slain: n, bare: r } = this.layout;
      if (e === `bare`) return { x: r.x, y: r.y, w: r.w + 20, h: r.h + 20 };
      let i = t.x - t.w / 2,
        a = Math.max(t.x + t.w / 2, n.x + n.w / 2);
      return { x: (i + a) / 2, y: t.y, w: a - i + 20, h: t.h + 20 };
    }
    targetAt(e, t) {
      for (let n of [`weapon`, `bare`]) {
        let r = this.targetBox(n);
        if (Math.abs(e - r.x) <= r.w / 2 && Math.abs(t - r.y) <= r.h / 2) return n;
      }
      return null;
    }
    dropSpot(e, t) {
      let { weapon: n, bare: i } = this.layout;
      if (t === `bare`) return i;
      if (r(e) !== `monster`) return n;
      let a = this.table.slain.length + 1;
      return { ...this.fanSpot(a - 1, a), w: n.w };
    }
    outcomeAt(e, t) {
      return s(e, this.table, t === `weapon`);
    }
    startDrag(e, t) {
      let n = this.press;
      this.press = null;
      let r = n ? this.slots[n.slot] : null;
      n &&
        r &&
        !this.playing &&
        this.view.canPick &&
        (this.picked !== null && this.picked !== n.slot && this.unpick(),
        (this.picked = null),
        this.tweens.killTweensOf(r.box),
        (r.flying = !0),
        r.box.setDepth(Y.chip - 1),
        (this.drag = {
          slot: n.slot,
          sprite: r,
          dx: r.box.x - n.x,
          dy: r.box.y - n.y,
          x: e,
          y: t,
          target: null,
        }),
        r.shadow.setPosition(r.w * 0.08, r.h * 0.12).setAlpha(0.3),
        this.input.setDefaultCursor(`grabbing`),
        this.handlers.onCue(`pick`, 0),
        this.moveDrag(e, t));
    }
    moveDrag(e, t) {
      let n = this.drag;
      if (!n) return;
      ((n.x = e), (n.y = t));
      let r = this.targetAt(e, t);
      r !== n.target &&
        ((n.target = r),
        r && this.handlers.onCue(`hover`, r === `weapon` ? 1 : r === `bare` ? 2 : 3));
    }
    endDrag(e, t) {
      let n = this.drag;
      if (!n) return;
      ((this.drag = null), this.dropGfx.clear(), this.input.setDefaultCursor(`default`));
      let r = this.targetAt(e, t);
      if (r && this.targetsFor(n.sprite.card).includes(r)) {
        this.commit(n.slot, n.sprite, r);
        return;
      }
      if (r === `weapon`) {
        let { weapon: e } = this.layout,
          t = this.table.weapon ? `Vũ khí đã cùn` : `Chưa có vũ khí`;
        (this.float(e.x, e.y - e.h * 0.6, t, `#aab1bd`, `small`),
          this.shake.knock(1, 0, 0.3),
          this.handlers.onCue(`waste`, 0));
      } else if (r === `bare`) {
        let { bare: e } = this.layout;
        (this.float(e.x, e.y - e.h * 0.6, `Chỉ quái mới đánh tay không`, `#aab1bd`, `small`),
          this.handlers.onCue(`waste`, 0));
      }
      this.springBack(n.sprite);
    }
    commit(e, t, n) {
      ((this.dropped = { sprite: t, slot: e, at: this.time.now, target: n }),
        this.unlean(t),
        this.dropGfx.clear(),
        this.tweens.killTweensOf(t.box),
        (t.flying = !0),
        t.box.setDepth(Y.chip - 1));
      let r = this.dropSpot(t.card, n),
        i = { sprite: t, then: null };
      ((this.glide = i),
        this.tweens.add({
          targets: t.box,
          x: r.x,
          y: r.y - ct,
          scale: (r.w / t.w) * 1.06,
          angle: 0,
          duration: this.ms(120),
          ease: `Cubic.easeOut`,
          onComplete: () => {
            (this.glide === i && (this.glide = null), i.then?.());
          },
        }),
        this.handlers.onDrop(e, n === `weapon`));
    }
    cancelDrag() {
      this.press = null;
      let e = this.drag;
      e &&
        ((this.drag = null),
        this.dropGfx.clear(),
        this.input.setDefaultCursor(`default`),
        this.springBack(e.sprite));
    }
    springBack(e) {
      (this.unlean(e),
        this.tweens.add({
          targets: e.box,
          x: e.home.x,
          y: e.home.y,
          angle: 0,
          scale: 1,
          duration: this.ms(260),
          ease: `Back.easeOut`,
          onComplete: () => {
            ((e.flying = !1), e.box.setDepth(Y.room));
          },
        }));
    }
    updateDrag(e, t) {
      let n = this.drag;
      if (n) {
        let { sprite: i } = n,
          a = n.x + n.dx,
          o = n.y + n.dy,
          s = this.stillMotion ? 1 : Math.min(1, t * 22),
          c = a - i.box.x,
          l = o - i.box.y;
        (i.box.setPosition(i.box.x + c * s, i.box.y + l * s),
          i.box.setAngle(this.stillMotion ? 0 : M.Math.Clamp(c * 0.35, -16, 16)));
        let u = Math.min(1, t * 12);
        ((i.grow += (1.12 - i.grow) * u),
          (i.tiltX += (M.Math.Clamp(c / (i.w * 0.35), -1, 1) - i.tiltX) * u),
          (i.tiltY += (M.Math.Clamp(l / (i.h * 0.35), -1, 1) - i.tiltY) * u),
          i.shadow.setPosition(i.w * 0.08, i.h * 0.12),
          this.lean(i, i.grow));
        let d = this.dropGfx.clear(),
          f = this.stillMotion ? 0 : Math.floor(e * 10),
          p = 0.55 + Math.sin(e * 7) * 0.2;
        for (let e of this.targetsFor(i.card)) {
          let t = n.target === e,
            a = r(i.card) === `potion` ? z.potion : e === `weapon` ? z.weapon : qe,
            o = e === `bare` ? this.layout.bare : this.layout.weapon;
          (t && Qe(d, o, a, 0.16),
            G(d, o, a, t ? 1 : p, { shift: f, solid: t }),
            t && G(d, o, a, 0.45, { shift: -f, inset: 2 }));
        }
      }
      let i = this.picked === null ? null : this.slots[this.picked];
      if (!n && i) {
        let t = this.dropGfx.clear(),
          n = this.stillMotion ? 0 : Math.floor(e * 10),
          r = 0.55 + Math.sin(e * 7) * 0.2;
        for (let e of this.targetsFor(i.card))
          G(
            t,
            e === `bare` ? this.layout.bare : this.layout.weapon,
            e === `weapon` ? z.weapon : qe,
            r,
            { shift: n },
          );
      }
      let a = this.dropped;
      a &&
        this.time.now - a.at > 1500 &&
        ((this.dropped = null),
        this.slots[a.slot] === a.sprite && !this.playing && this.springBack(a.sprite));
    }
    makeBackground() {
      let { width: e, height: t } = this.scale;
      ((this.swirl = null),
        (this.bg = null),
        (this.layoutKey = ``),
        this.game.renderer.type !== M.WEBGL &&
          (this.bg = this.add.rectangle(0, 0, e, t, 858654, 1).setOrigin(0).setDepth(Y.bg)));
    }
    sizeSwirl(e, t) {
      let { columns: n, rows: r } = pe(e, t);
      if (!this.swirl) this.makeSwirl(n, r);
      else if (this.swirl.width !== n || this.swirl.height !== r) {
        this.swirl.setSize(n, r);
        let e = this.swirl.texture;
        (e.source[0].updateSize(n, r), e.get().setSize(n, r));
      }
      this.bg instanceof M.GameObjects.Image && this.bg.setSizeToFrame().setDisplaySize(e, t);
    }
    makeSwirl(e, t) {
      let n = `scoundrel-swirl-${++this.swirlBuild}`;
      ((this.swirl = this.add
        .shader(
          {
            name: `scoundrel-swirl`,
            fragmentSource: ve,
            setupUniforms: (e) => {
              (e(`uTime`, this.bgTime),
                e(`uResolution`, [
                  this.layout?.width ?? this.scale.width,
                  this.layout?.height ?? this.scale.height,
                ]),
                e(`uDanger`, this.danger),
                e(`uCalmA`, he[0]),
                e(`uCalmB`, he[1]),
                e(`uCalmC`, he[2]),
                e(`uDangerA`, _e[0]),
                e(`uDangerB`, _e[1]),
                e(`uDangerC`, _e[2]));
            },
          },
          0,
          0,
          e,
          t,
        )
        .setOrigin(0)
        .setDepth(Y.bg - 1)
        .setRenderToTexture(n)),
        this.textures.get(n).setFilter(M.Textures.FilterMode.NEAREST),
        (this.bg = this.add.image(0, 0, n).setOrigin(0).setDepth(Y.bg)),
        this.fixtures.add(this.swirl).add(this.bg));
    }
    text(e, t, n, r, i, a) {
      return this.add
        .text(e, t, n, {
          fontFamily: P,
          fontSize: `${r}px`,
          fontStyle: a,
          color: i,
          stroke: `#05070b`,
          strokeThickness: Math.max(3, r * 0.18),
          ...re,
        })
        .setResolution(Math.max(2, window.devicePixelRatio || 1));
    }
    stage() {
      return { width: this.layout.width, height: this.layout.height, unit: 1 };
    }
    ms(e) {
      return this.stillMotion ? Math.min(e, 90) : e;
    }
    texture(e, t) {
      let n = this.textures.exists(X(e)) ? X(e) : X(q),
        r = Math.max(8, Math.round(t * this.ratio)),
        i = `${n}@${r}`;
      if (this.textures.exists(i)) return i;
      let a = this.textures.get(n).getSourceImage(),
        o = this.textures.createCanvas(i, r, Math.round(r * U));
      if (!o) return n;
      let s = o.getContext();
      return (
        (s.imageSmoothingEnabled = !this.deck.pixelArt),
        (s.imageSmoothingQuality = `high`),
        s.drawImage(a, 0, 0, r, Math.round(r * U)),
        o.refresh(),
        this.baked.add(i),
        i
      );
    }
    prebake() {
      let e = this.layout.weapon.w;
      this.slots.forEach((t, n) => {
        t && this.time.delayedCall(40 * (n + 1), () => this.texture(t.card, e));
      });
    }
    dropUnusedTextures() {
      if (this.playing) return;
      let e = new Set(),
        t = (n) => {
          n instanceof M.GameObjects.Container
            ? n.list.forEach(t)
            : n instanceof M.GameObjects.Image && e.add(n.texture.key);
        };
      this.children.list.forEach(t);
      for (let t of this.baked)
        e.has(t) || t.startsWith(`${X(q)}@`) || (this.textures.remove(t), this.baked.delete(t));
    }
  },
  X = (e) => `card:${e}`;
function pt(e) {
  return {
    room: [0, 1, 2, 3].map((t) => e.room[t] ?? null),
    weapon: e.weapon,
    slain: [...e.slain],
    hp: e.hp,
    deckCount: e.deckCount,
    potionUsed: e.potionUsed,
    status: e.status,
    score: e.score,
  };
}
function mt(e) {
  switch (e.kind) {
    case `fight`:
      return e.weapon ? 295 : 260 + (e.damage >= 7 ? t.bigHit : 0);
    case `equip`:
      return 280;
    default:
      return a(e);
  }
}
var ht = (e) => e.reduce((e, t) => e + (t.kind === `deal` ? t.cards.length : 0), 0);
function gt(e, t, n) {
  let r = [
      [(e) => e.x + t / 2, (e, n) => Z(e, n, (-t / 2 - e.x) / (n.x - e.x))],
      [(e) => t / 2 - e.x, (e, n) => Z(e, n, (t / 2 - e.x) / (n.x - e.x))],
      [(e) => e.y + n / 2, (e, t) => Z(e, t, (-n / 2 - e.y) / (t.y - e.y))],
      [(e) => n / 2 - e.y, (e, t) => Z(e, t, (n / 2 - e.y) / (t.y - e.y))],
    ],
    i = e;
  for (let [e, t] of r) {
    let n = [];
    if (
      (i.forEach((r, a) => {
        let o = i[(a + i.length - 1) % i.length],
          s = e(r) >= 0;
        (s !== e(o) >= 0 && n.push(t(o, r)), s && n.push(r));
      }),
      (i = n),
      !i.length)
    )
      break;
  }
  return i;
}
var Z = (e, t, n) => ({ x: e.x + (t.x - e.x) * n, y: e.y + (t.y - e.y) * n });
function _t(e, t, n, r, i) {
  if ((e.clear(), i <= 0)) return;
  let a = { x: -0.52, y: 0.85 },
    o = { x: a.y, y: -a.x },
    s = (t + n) * 0.5,
    c = { x: o.x * r * s * 0.55, y: o.y * r * s * 0.55 };
  for (let [r, l] of [
    [t * 0.62, 0.05],
    [t * 0.32, 0.09],
    [t * 0.1, 0.16],
  ]) {
    let u = { x: (o.x * r) / 2, y: (o.y * r) / 2 },
      d = { x: a.x * s, y: a.y * s },
      f = gt(
        [
          { x: c.x - u.x - d.x, y: c.y - u.y - d.y },
          { x: c.x + u.x - d.x, y: c.y + u.y - d.y },
          { x: c.x + u.x + d.x, y: c.y + u.y + d.y },
          { x: c.x - u.x + d.x, y: c.y - u.y + d.y },
        ],
        t - 2,
        n - 2,
      );
    f.length < 3 ||
      e.fillStyle(16777215, l * i * 1.6).fillPoints(
        f.map((e) => new M.Math.Vector2(e.x, e.y)),
        !0,
      );
  }
}
function vt(e) {
  if (e.textures.exists(nt)) return;
  let t = document.createElement(`canvas`);
  t.width = t.height = 256;
  let n = t.getContext(`2d`),
    r = n.createRadialGradient(128, 128, 71.68, 128, 128, 184.32);
  (r.addColorStop(0, `rgba(255,255,255,0)`),
    r.addColorStop(1, `rgba(255,255,255,1)`),
    (n.fillStyle = r),
    n.fillRect(0, 0, 256, 256),
    e.textures.addCanvas(nt, t));
}
var yt = `/assets/card1-BBysp7L3.ogg`,
  bt = new WeakMap();
function xt(e) {
  let t = bt.get(e);
  return (
    t ||
      ((t = e.createDynamicsCompressor()),
      (t.threshold.value = -14),
      (t.knee.value = 10),
      (t.ratio.value = 6),
      (t.attack.value = 0.003),
      (t.release.value = 0.18),
      t.connect(e.destination),
      bt.set(e, t)),
    t
  );
}
var Q = (e) => (t, n, r) => {
    (n.disconnect(), n.connect(xt(t)), T(n, xt(t)), e(t, n, r));
  },
  St = F((e, t, n, r) => {
    (L(e, t, n, r, {
      at: 0,
      length: 0.05,
      level: 0.32,
      filter: `highpass`,
      freq: 2600,
      q: 0.8,
      attack: 0.004,
    }),
      L(e, t, n, r, {
        at: 0.012,
        length: 0.07,
        level: 0.22,
        filter: `bandpass`,
        freq: 1500,
        sweepTo: 700,
        q: 1.2,
      }),
      R(e, t, n, r, 0.02, 320, 160, 0.06, 0.14));
  }),
  Ct = F((e, t, n, r) => {
    L(e, t, n, r, { at: 0, length: 0.035, level: 0.2, filter: `bandpass`, freq: 3200, q: 1.4 });
  }),
  wt = A([{ freq: 1700, at: 0, length: 0.03, wave: `sine`, level: 0.07 }]),
  Tt = F((e, t, n, r) => {
    (L(e, t, n, r, {
      at: 0,
      length: 0.08,
      level: 0.16,
      filter: `bandpass`,
      freq: 900,
      sweepTo: 2600,
      q: 2,
      attack: 0.03,
    }),
      A([{ freq: 420, slideTo: 1050, at: 0.02, length: 0.07, wave: `sine`, level: 0.24 }])(e, t, {
        start: n,
        pitch: r,
      }));
  }),
  Et = F((e, t, n, r) => {
    (R(e, t, n, r, 0, 150, 48, 0.2, 0.8),
      L(e, t, n, r, {
        at: 0,
        length: 0.09,
        level: 0.5,
        filter: `bandpass`,
        freq: 1100,
        sweepTo: 300,
        q: 0.9,
      }),
      L(e, t, n, r, { at: 0, length: 0.02, level: 0.45, filter: `highpass`, freq: 3e3 }));
  }),
  Dt = ce((e, t, n, r) => {
    (R(e, t, n, r, 0, 120, 34, 0.42, 1),
      R(e, t, n, r, 0.005, 60, 30, 0.6, 0.6),
      L(e, t, n, r, {
        at: 0,
        length: 0.16,
        level: 0.7,
        filter: `lowpass`,
        freq: 2200,
        sweepTo: 200,
        q: 0.8,
      }),
      L(e, t, n, r, { at: 0, length: 0.03, level: 0.5, filter: `highpass`, freq: 2500 }),
      le(e, t, n, r, 0.05, 180, 70, 0.32, 0.12));
  }),
  Ot = F((e, t, n, r) => {
    (L(e, t, n, r, {
      at: 0,
      length: 0.12,
      level: 0.32,
      filter: `bandpass`,
      freq: 5200,
      sweepTo: 1400,
      q: 1.6,
      attack: 0.02,
    }),
      I(e, t, n, r, 0.06, 1180, 0.4, 0.26),
      I(e, t, n, r, 0.062, 1730, 0.3, 0.16),
      R(e, t, n, r, 0.06, 200, 70, 0.16, 0.5));
  }),
  kt = F((e, t, n, r) => {
    (I(e, t, n, r, 0, 980, 0.55, 0.32),
      I(e, t, n, r, 0.002, 1470, 0.4, 0.22),
      I(e, t, n, r, 0.004, 2210, 0.3, 0.12),
      R(e, t, n, r, 0, 260, 120, 0.1, 0.4));
  }),
  At = F((e, t, n, r) => {
    (L(e, t, n, r, {
      at: 0,
      length: 0.22,
      level: 0.2,
      filter: `bandpass`,
      freq: 2200,
      sweepTo: 8e3,
      q: 3,
      attack: 0.05,
    }),
      I(e, t, n, r, 0.16, 1568, 0.7, 0.2),
      I(e, t, n, r, 0.18, 2349, 0.6, 0.12));
  }),
  jt = F((e, t, n, r) => {
    L(e, t, n, r, {
      at: 0,
      length: 0.28,
      level: 0.24,
      filter: `bandpass`,
      freq: 600,
      sweepTo: 2400,
      q: 0.8,
      attack: 0.12,
    });
  }),
  Mt = F((e, t, n, r) => {
    (L(e, t, n, r, {
      at: 0,
      length: 0.16,
      level: 0.3,
      filter: `bandpass`,
      freq: 450,
      sweepTo: 4200,
      q: 2.4,
      attack: 0.09,
    }),
      A([{ freq: 520, slideTo: 1900, at: 0.03, length: 0.12, wave: `sine`, level: 0.07 }])(e, t, {
        start: n,
        pitch: r,
      }));
  }),
  Nt = F((e, t, n, r) => {
    A([
      { freq: 300, slideTo: 640, at: 0, length: 0.08, wave: `sine`, level: 0.3 },
      { freq: 420, slideTo: 900, at: 0.07, length: 0.08, wave: `sine`, level: 0.28 },
      { freq: 560, slideTo: 1250, at: 0.14, length: 0.09, wave: `sine`, level: 0.26 },
    ])(e, t, { start: n, pitch: r });
    for (let [i, a] of [
      [0.2, 2093],
      [0.25, 2637],
      [0.3, 3136],
    ])
      I(e, t, n, r, i, a, 0.35, 0.06);
  }),
  Pt = A([
    { freq: 880, at: 0, length: 0.06, wave: `triangle`, level: 0.2 },
    { freq: 1760, at: 0, length: 0.03, wave: `sine`, level: 0.06 },
  ]),
  Ft = F((e, t, n, r) => {
    (L(e, t, n, r, { at: 0, length: 0.18, level: 0.2, filter: `lowpass`, freq: 900, sweepTo: 300 }),
      le(e, t, n, r, 0.04, 330, 190, 0.26, 0.08));
  }),
  It = F((e, t, n, r) => {
    L(e, t, n, r, {
      at: 0,
      length: 0.32,
      level: 0.3,
      filter: `bandpass`,
      freq: 400,
      sweepTo: 2800,
      q: 0.7,
      attack: 0.16,
    });
    for (let i = 0; i < 5; i++)
      L(e, t, n, r, {
        at: 0.3 + i * 0.045,
        length: 0.04,
        level: 0.16,
        filter: `highpass`,
        freq: 2400 + i * 200,
      });
  }),
  Lt = ce((e, t, n, r) => {
    (R(e, t, n, r, 0, 90, 28, 1.1, 1),
      le(e, t, n, r, 0.1, 220, 55, 1.4, 0.22),
      A([
        { freq: 220, at: 0.5, length: 0.5, wave: `triangle`, level: 0.22 },
        { freq: 207.65, at: 0.95, length: 0.5, wave: `triangle`, level: 0.2 },
        { freq: 164.81, at: 1.4, length: 1.1, wave: `triangle`, level: 0.22 },
      ])(e, t, { start: n, pitch: r }));
  }),
  Rt = ce((e, t, n, r) => {
    A([
      { freq: 523.25, at: 0, length: 0.12, level: 0.2 },
      { freq: 659.25, at: 0.1, length: 0.12, level: 0.2 },
      { freq: 783.99, at: 0.2, length: 0.12, level: 0.2 },
      { freq: 1046.5, at: 0.3, length: 0.5, level: 0.22 },
      { freq: 1318.5, at: 0.3, length: 0.5, wave: `triangle`, level: 0.12 },
    ])(e, t, { start: n, pitch: r });
    for (let i = 0; i < 6; i++) I(e, t, n, r, 0.32 + i * 0.06, 2093 * (1 + i * 0.12), 0.4, 0.05);
  }),
  zt = F((e, t, n, r) => {
    (R(e, t, n, r, 0, 70, 40, 0.14, 0.7), R(e, t, n, r, 0.17, 62, 38, 0.12, 0.5));
  }),
  Bt = A([
    { freq: 110, slideTo: 98, at: 0, length: 0.28, wave: `sawtooth`, level: 0.08 },
    { freq: 220, slideTo: 196, at: 0, length: 0.2, wave: `square`, level: 0.04 },
  ]),
  Vt = {
    deal: Q(St),
    flip: Q(Ct),
    hover: Q(wt),
    pick: Q(Tt),
    hitLight: Q(Et),
    hitHeavy: Q(Dt),
    slay: Q(Ot),
    block: Q(kt),
    equip: Q(At),
    sweep: Q(jt),
    whip: Q(Mt),
    heal: Q(Nt),
    tick: Q(Pt),
    waste: Q(Ft),
    avoid: Q(It),
    death: Q(Lt),
    clear: Q(Rt),
    heartbeat: Q(zt),
    lethal: Q(Bt),
  },
  $ = {
    A1: 55,
    D2: 73.42,
    E2: 82.41,
    F2: 87.31,
    G2: 98,
    A2: 110,
    C3: 130.81,
    D3: 146.83,
    E3: 164.81,
    F3: 174.61,
    G3: 196,
    A3: 220,
    B3: 246.94,
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    G4: 392,
    A4: 440,
    Gs4: 415.3,
  },
  Ht = [
    { root: $.A1 * 2, tones: [$.A3, $.C4, $.E4, $.A4] },
    { root: $.F2, tones: [$.F3, $.A3, $.C4, $.F4] },
    { root: $.D2, tones: [$.D3, $.F3, $.A3, $.D4] },
    { root: $.E2, tones: [$.E3, $.Gs4 / 2, $.B3, $.E4] },
  ],
  Ut = (e) => Ht.flatMap((t) => Array.from({ length: 16 }, (n, r) => e(t, r))),
  Wt = (e) => Array.from({ length: 64 }, (t, n) => +(e[n % e.length] === `x`)),
  Gt = {
    bpm: 96,
    stepsPerBeat: 4,
    voices: [
      {
        layer: 0,
        sound: `triangle`,
        length: 3,
        level: 0.5,
        steps: Ut((e, t) => (t % 4 == 0 || t === 10 ? e.root : 0)),
      },
      {
        layer: 0,
        sound: `sine`,
        length: 15,
        level: 0.12,
        steps: Ut((e, t) => (t === 0 ? e.tones[2] : 0)),
      },
      {
        layer: 1,
        sound: `square`,
        length: 1,
        level: 0.07,
        steps: Ut((e, t) => e.tones[[0, 1, 2, 3, 2, 1, 0, 1][t % 8]]),
      },
      { layer: 2, sound: `kick`, length: 1, level: 0.5, steps: Wt(`x.......x.x.....`) },
      { layer: 2, sound: `snare`, length: 1, level: 0.14, steps: Wt(`....x.......x...`) },
      { layer: 2, sound: `hat`, length: 1, level: 0.05, steps: Wt(`..x...x...x...xx`) },
    ],
    layers: [
      [0.2, 0.5],
      [0.55, 0.85],
    ],
    level: 0.22,
  },
  Kt = (e) => 2 ** (Math.min(12, Math.max(0, e)) / 12),
  qt = { ...Vt, deal: yt },
  Jt = {
    pick: `select`,
    hitLight: `place`,
    hitHeavy: `heavy`,
    block: `place`,
    slay: `place`,
    equip: `place`,
    heal: `place`,
    death: `loss`,
    clear: `win`,
  };
function Yt({ inMatch: e, hp: t, status: n }) {
  let r = k(qt, Jt),
    i = (0, V.useRef)(0),
    a = n === `dead` || n === `cleared`,
    o = de(Gt, {
      on: e,
      intensity: a ? 0 : Math.max(0, Math.min(1, (15 - t) / 12)),
      muffle: n === `dead` ? 1 : t <= 5 && !a ? 0.55 : 0,
    });
  return {
    cue: (0, V.useCallback)(
      (e, t) => {
        let n = () => Kt(i.current++) * 0.5 + 0.5;
        switch (e) {
          case `deal`:
            return (
              t === 0 && (i.current = 0),
              r(`deal`, { volume: 0.7, rate: 1 + t * 0.07, pitchJitter: 0.04 })
            );
          case `flip`:
            return r(`flip`, { volume: 0.45, rate: 1 + t * 0.05, pitchJitter: 0.12 });
          case `hover`:
            return r(`hover`, { volume: 0.5, rate: 1 + t * 0.06, category: `ui` });
          case `pick`:
            return r(`pick`, { volume: 0.7, pitchJitter: 0.05 });
          case `hit`: {
            let e = t >= 7;
            return (
              o.current?.duck(e ? 0.75 : 0.4, e ? 0.9 : 0.4),
              r(e ? `hitHeavy` : `hitLight`, {
                volume: e ? 0.95 : 0.5 + t * 0.06,
                rate: Math.max(0.7, 1.12 - t * 0.025),
                pitchJitter: 0.05,
              })
            );
          }
          case `block`:
            return r(`block`, { volume: 0.65, rate: n(), pitchJitter: 0.03 });
          case `slay`:
            return (
              o.current?.duck(0.3, 0.3), r(`slay`, { volume: 0.7, rate: n(), pitchJitter: 0.04 })
            );
          case `equip`:
            return r(`equip`, { volume: 0.7, rate: n() });
          case `sweep`:
            return r(`sweep`, { volume: 0.5, pitchJitter: 0.08 });
          case `toss`:
            return r(`whip`, { volume: 0.7, rate: 1 + t * 0.07, pitchJitter: 0.06 });
          case `heal`:
            return r(`heal`, { volume: 0.7, rate: n() });
          case `tick`:
            return r(`tick`, { volume: 0.5, rate: Kt(t - 1) });
          case `waste`:
            return r(`waste`, { volume: 0.6 });
          case `avoid`:
            return ((i.current = 0), r(`avoid`, { volume: 0.7 }));
          case `death`:
            return (o.current?.duck(0.95, 2.5), r(`death`, { volume: 1 }));
          case `clear`:
            return r(`clear`, { volume: 0.9 });
          case `heartbeat`:
            return r(`heartbeat`, { volume: 0.75 });
          case `lethal`:
            return r(`lethal`, { volume: 0.6 });
        }
      },
      [o, r],
    ),
    pick: (0, V.useCallback)(() => r(`pick`, { volume: 0.7, pitchJitter: 0.05 }), [r]),
  };
}
var Xt = {
  MATCH_NOT_PLAYING: `Chưa phải lúc này.`,
  RUN_OVER: `Lượt thám hiểm của bạn đã kết thúc.`,
  EMPTY_SLOT: `Ô này không còn lá nào.`,
  ROOM_TOUCHED: `Đã đụng vào phòng này thì không chạy được nữa.`,
  AVOIDED_LAST: `Không được bỏ chạy hai phòng liền.`,
  NO_ROOM_TO_AVOID: `Không còn chỗ nào để chạy.`,
  NOT_ROOM_OWNER: `Chỉ chủ phòng mới đặt được seed.`,
  MATCH_IN_PROGRESS: `Có thể đặt seed sau khi ván này kết thúc.`,
  SIGN_IN_REQUIRED: `Đăng nhập để đặt seed.`,
  DAILY_RUN: `Hầm Daily là của server, không đặt seed được.`,
  RUN_NOT_OVER: `Xong lượt của bạn rồi mới xem được người khác.`,
};
function Zt() {
  let t = _({ gameId: `scoundrel`, rejectionText: Xt }),
    { room: r, state: i, send: a } = t,
    [o, s] = (0, V.useState)(null),
    [c, u] = (0, V.useState)(null);
  (0, V.useEffect)(() => {
    if (!r) return;
    let t = r.onMessage(l, (e) => {
        let t = { ...e, roomId: r.roomId };
        e.watching ? u(t) : (s(t), u(null));
      }),
      n = () => r.send(e, { type: `REQUEST_PRIVATE` });
    return (
      r.onReconnect(n),
      n(),
      () => {
        (t(), r.onReconnect.remove(n));
      }
    );
  }, [r]);
  let d = t.matchStatus === `playing`,
    f = t.matchStatus === `won` || t.matchStatus === `draw`,
    p = o && r && i && o.roomId === r.roomId && o.game === i.game && o.status ? o : null,
    m = d && p?.status === `exploring` && t.connectionStatus === `connected`,
    h = t.isSpectator || !!(p && p.status !== `exploring`),
    g = h && c && r && i && c.roomId === r.roomId && c.game === i.game && c.status ? c : null,
    v = (p?.room.filter(Boolean).length ?? 0) === 4,
    y = p
      ? p.touched
        ? `Đã đụng vào phòng`
        : p.avoidedLast
          ? `Vừa chạy phòng trước`
          : !v || p.deckCount === 0
            ? `Hết đường chạy`
            : ``
      : ``,
    b = m && !y,
    x = (0, V.useCallback)(
      (e, t) => {
        a({ type: `PLAY`, slot: e, weapon: t });
      },
      [a],
    ),
    S = (0, V.useCallback)(() => {
      a({ type: `AVOID` });
    }, [a]),
    C = (0, V.useCallback)(
      (e) => {
        a({ type: `SET_SEED`, seed: e });
      },
      [a],
    ),
    w = (0, V.useCallback)(
      (e) => {
        a({ type: `WATCH`, seat: e });
      },
      [a],
    ),
    T = t.localPlayer?.seat ?? null,
    E = i?.players,
    { matchStatus: D, matchPlayers: O, knownPlayers: k } = t,
    A = (0, V.useMemo)(
      () =>
        ue({
          matchStatus: D,
          players: t.players,
          matchPlayers: O,
          knownPlayers: k,
          state: { players: E },
        }),
      [k, E, O, D, t.players],
    ),
    j = A.state.players,
    M = (0, V.useMemo)(
      () =>
        A.players
          .filter((e) => e.seat && n.includes(e.seat))
          .sort((e, t) => Number(e.seat) - Number(t.seat))
          .map((e) => {
            let t = j?.[e.sessionId];
            return {
              sessionId: e.sessionId,
              seat: e.seat,
              name: e.name,
              avatar: e.avatar,
              hp: t?.hp ?? 20,
              weapon: t?.weapon ?? 0,
              cardsLeft: t?.cardsLeft ?? 0,
              run: t?.run ?? ``,
              score: t?.score ?? 0,
              eventSeq: t?.eventSeq ?? 0,
              lastEvent: t?.lastEvent ?? ``,
              lastAmount: t?.lastAmount ?? 0,
            };
          }),
      [j, A.players],
    ),
    N = t.localPlayer ? E?.[t.localPlayer.sessionId] : void 0;
  return {
    ...t,
    run: p,
    playing: d,
    finished: f,
    exploring: m,
    mySeat: T,
    rivals: M,
    shownRun: g ?? p,
    watching: g?.watching ?? null,
    canWatch: h,
    watch: w,
    best: N?.scored ? N.best : null,
    play: x,
    avoid: S,
    canAvoid: b,
    avoidBlocked: y,
    fixedSeed: i && i.seed >= 0 ? i.seed : null,
    setSeed: C,
  };
}
var Qt = 700;
function $t(e) {
  let t = [...e.rivals].sort((e, t) => t.score - e.score);
  if (t.length <= 1) {
    let n = t[0],
      r = n?.run === `cleared`,
      i = e.isSpectator;
    return {
      headline:
        i && n
          ? r
            ? `${n.name} thoát khỏi hầm ngục!`
            : `${n.name} thất bại`
          : r
            ? `Thoát khỏi hầm ngục!`
            : `Thất bại`,
      ...(i ? {} : { outcome: r ? `win` : `lose` }),
      entries: n
        ? [{ id: n.sessionId, name: n.name, avatar: n.avatar, me: !i, detail: `${n.score} điểm` }]
        : [],
    };
  }
  let n = (e) => t.find((t) => t.seat === e)?.score ?? 0;
  return x({
    session: e,
    seats: t.map((e) => e.seat),
    keepOrder: !0,
    winner: e.state?.winner || null,
    mySeat: e.mySeat,
    reason: `Điểm cao nhất thắng`,
    detail: (e) => `${n(e)} điểm`,
  });
}
function en({ player: e, onHome: t, onOpenDaily: n }) {
  let r = Zt(),
    { run: i, shownRun: a } = r,
    o = !!r.state?.daily,
    s = Yt({ inMatch: r.playing || r.finished, hp: a?.hp ?? 20, status: a?.status ?? `` }),
    c = be,
    l = (0, V.useCallback)((e) => new ft(e, be), []),
    { insets: h, topRef: _, bottomRef: y } = ee(),
    [b, x] = (0, V.useState)(!1),
    [S, C] = (0, V.useState)(!1),
    {
      showResult: T,
      showLobby: E,
      peeking: D,
      covered: O,
      dismissResult: k,
      peek: A,
      showResultAgain: M,
    } = te(r, { hold: b, delayMs: r.finished ? Qt : 0 }),
    P = r.playing || (r.finished && !E),
    ne = f(r.chat.messages),
    re = r.rivals.length > 1,
    ie = re || r.isSpectator,
    ae = r.exploring && !b,
    [oe] = (0, V.useState)(w),
    se = (0, V.useMemo)(
      () => ({
        gameKey: P && a ? `${r.roomId}:${r.state?.game ?? 0}:${r.watching ?? ``}` : ``,
        run: P ? a : null,
        canPick: ae,
        tapToPlay: oe,
        insets: h,
        dimmed: O,
      }),
      [ae, oe, O, h, P, a, r.roomId, r.state?.game, r.watching],
    ),
    F = r.rivals.find((e) => e.seat === r.watching)?.name,
    I = F
      ? `Đang xem ${F}`
      : r.isSpectator
        ? `Đang xem Scoundrel`
        : i?.status === `exploring`
          ? `${i.hp} máu, còn ${i.deckCount} lá trong hầm`
          : o
            ? `Scoundrel Daily`
            : `Scoundrel`;
  return (0, H.jsx)(m, {
    session: r,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    music: !0,
    playStatus: I,
    guide: (0, H.jsx)(ye, { deck: c }),
    settings: o
      ? (0, H.jsx)(H.Fragment, {})
      : (0, H.jsx)(d, {
          children: (0, H.jsx)(
            u,
            {
              seed: r.fixedSeed,
              lastSeed: i?.seed ?? null,
              isHost: r.sessionId === r.ownerSessionId,
              playing: r.matchStatus === `playing`,
              signedIn: e.isSignedIn,
              onChange: r.setSeed,
            },
            r.fixedSeed ?? `random`,
          ),
        }),
    canvas: (0, H.jsxs)(`div`, {
      className: `scoundrel-theme scoundrel-stage`,
      children: [
        (0, H.jsx)(N, {
          createScene: l,
          handlers: { onDrop: r.play, onCue: s.cue, onBusy: x },
          view: se,
          size: Ke,
          pixelArt: c.pixelArt,
          className: `scoundrel-board`,
          label: `Bàn Scoundrel`,
        }),
        (0, H.jsxs)(`div`, {
          className: `scoundrel-overlays`,
          children: [
            ie &&
              P &&
              !O &&
              (0, H.jsx)(De, {
                rivals: r.rivals,
                mySessionId: r.sessionId,
                stripRef: _,
                watching: r.watching,
                onWatch: r.canWatch && re ? r.watch : null,
              }),
            T &&
              (0, H.jsx)(p, {
                result: $t(r),
                ...(o && n ? { nextLabel: `BXH` } : {}),
                onNext: () => {
                  (C(!1), o && n ? n() : k());
                },
                onViewBoard: () => {
                  (C(!1), A());
                },
                extra:
                  i?.stats &&
                  (0, H.jsx)(`button`, {
                    type: `button`,
                    className: `btn`,
                    onClick: () => C(!0),
                    children: `Thống kê`,
                  }),
              }),
            i?.stats &&
              (0, H.jsx)(xe, {
                open: S && T,
                onClose: () => C(!1),
                stats: i.stats,
                seed: i.seed,
                score: i.score,
                cleared: i.status === `cleared`,
              }),
            E &&
              (0, H.jsx)(j, {
                session: r,
                bubbles: ne,
                startBlockedReason: o ? `Lượt Daily tiếp theo vào từ trang Daily.` : null,
              }),
            (0, H.jsx)(v, {
              dockRef: y,
              className: `scoundrel-bottom`,
              children: r.isSpectator
                ? (0, H.jsx)(g, { session: r, onShowResult: D ? M : null })
                : (0, H.jsx)(Ce, { session: r, busy: b, onShowResult: D ? M : null }),
            }),
          ],
        }),
      ],
    }),
  });
}
export { en as default };
