import { Sr as e, xr as t } from "./dist-BHXiPZMe.js";
import { St as n } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as r,
  T as i,
  i as a,
  n as o,
  o as s,
  r as c,
  t as l,
  w as u,
} from "./useGameSession-BmMjMxGP.js";
import {
  a as d,
  c as f,
  d as p,
  f as m,
  i as h,
  l as g,
  n as _,
  o as v,
  p as y,
  r as b,
  s as x,
  t as S,
  u as C,
} from "./CoCaNguaGuide-DoYb3kZN.js";
import { t as w } from "./react-Cvdyeg_0.js";
import { t as T } from "./jsx-runtime-NZYk81nU.js";
import { t as E } from "./matchResult-htm9Q0XS.js";
import { t as D } from "./hoof-BT8xS4pp.js";
import { b as ee } from "./daoChinhArt-BWktG53T.js";
import { t as O } from "./native-D6ze-CHf.js";
import { en as k, q as A, tt as j } from "./index-CZ_B3WAM.js";
import { t as M } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as N } from "./phaser.esm-CTbIuaw5.js";
import { t as te } from "./PhaserCanvas-Kxp5X29a.js";
import { t as ne } from "./useOverlayInsets-K-HKllx1.js";
import { t as re } from "./useResultPanel-DC9PQ5a_.js";
import { r as ie } from "./useAwaySeconds-BYcLI_30.js";
import { n as ae } from "./sceneFx-CLnYWPzj.js";
import { t as oe } from "./useCountdownTicks-wUqv8bi8.js";
import { c as P, d as F, l as I, n as L, o as se, u as R } from "./synthKit-BOeSF1tX.js";
/* empty css                    */ import { t as ce } from "./useElementSize-DP6gf3lu.js";
import { t as le } from "./musicLoop-DlZhHqWx.js";
import { t as ue } from "./screenShake-Beo0oKDx.js";
import { a as de, i as fe } from "./rotation3d-BkJgz-75.js";
import { n as z, r as B, t as pe } from "./eventPlayer-CKDyjOyb.js";
import { t as me } from "./SeatCard-DoL-JMnL.js";
import { n as he, t as ge } from "./pin-clack-1-DT92qL9-.js";
import { n as _e, r as ve, t as ye } from "./dice3d-b7yNazqZ.js";
var V = w();
function be(e) {
  let { board: t } = e,
    n = (e) => (t?.horses[e] ?? []).reduce((e, t) => e + t + 1, 0),
    r = e.state?.winner || null,
    i = e.seats.map((e) => e.seat).sort((e, t) => Number(t === r) - Number(e === r) || n(t) - n(e));
  return E({
    session: e,
    seats: i,
    keepOrder: !0,
    winner: r,
    mySeat: e.mySeat,
    reason: e.state?.endReason || `Kết thúc ván`,
    detail: (e) => (t ? `${p(t, e)}/4 ngựa` : ``),
  });
}
var xe = P((e, t, n, r) => {
    (R(e, t, n, r, 0, 340, 190, 0.05, 0.42),
      L(e, t, n, r, { at: 0, length: 0.02, level: 0.14, filter: `lowpass`, freq: 1100, q: 0.7 }));
  }),
  Se = P((e, t, n, r) => {
    let i = e.createOscillator(),
      a = e.createOscillator(),
      o = e.createGain(),
      s = e.createGain();
    ((i.type = `sine`),
      i.frequency.setValueAtTime(1050 * r, n),
      i.frequency.exponentialRampToValueAtTime(300 * r, n + 0.9),
      (a.frequency.value = 7),
      (o.gain.value = 16 * r),
      a.connect(o).connect(i.frequency),
      s.gain.setValueAtTime(1e-4, n),
      s.gain.linearRampToValueAtTime(0.06, n + 0.05),
      s.gain.setValueAtTime(0.06, n + 0.7),
      s.gain.exponentialRampToValueAtTime(1e-4, n + 0.92),
      i.connect(s).connect(t));
    for (let e of [i, a]) (e.start(n), e.stop(n + 0.95));
  }),
  Ce = {
    yourTurn: P((e, t, n, r) => {
      (R(e, t, n, r, 0, 760, 620, 0.05, 0.16), F(e, t, n, r, 0.01, 1175, 0.28, 0.08));
    }),
    shake: he,
    dieSlide: P((e, t, n, r) => {
      L(e, t, n, r, {
        at: 0,
        length: 0.34,
        level: 0.16,
        filter: `bandpass`,
        freq: 620,
        sweepTo: 1500,
        q: 1.2,
        attack: 0.14,
      });
    }),
    dieHit: ge,
    land: I(
      P((e, t, n, r) => {
        (R(e, t, n, r, 0, 420, 170, 0.09, 0.4),
          L(e, t, n, r, {
            at: 0,
            length: 0.016,
            level: 0.12,
            filter: `bandpass`,
            freq: 1800,
            q: 0.9,
          }));
      }),
    ),
    six: P((e, t, n, r) => {
      (F(e, t, n, r, 0, 784, 0.24, 0.1), F(e, t, n, r, 0.09, 1175, 0.36, 0.1));
    }),
    extraRoll: P((e, t, n, r) => F(e, t, n, r, 0, 1047, 0.2, 0.06)),
    noMove: P((e, t, n, r) => {
      (R(e, t, n, r, 0, 659, 640, 0.14, 0.26),
        F(e, t, n, r, 0, 1319, 0.14, 0.04),
        R(e, t, n, r, 0.15, 523, 505, 0.2, 0.26),
        F(e, t, n, r, 0.15, 1047, 0.18, 0.04));
    }),
    hop: xe,
    door: P((e, t, n, r) => {
      (R(e, t, n, r, 0, 260, 150, 0.07, 0.24),
        L(e, t, n, r, {
          at: 0.02,
          length: 0.11,
          level: 0.05,
          filter: `bandpass`,
          freq: 1200,
          sweepTo: 1700,
          q: 5,
        }));
    }),
    kick: I(
      P((e, t, n, r) => {
        (R(e, t, n, r, 0, 660, 430, 0.07, 0.5),
          R(e, t, n, r, 0, 140, 60, 0.2, 0.55),
          L(e, t, n, r, {
            at: 0,
            length: 0.02,
            level: 0.16,
            filter: `bandpass`,
            freq: 1500,
            q: 1.2,
          }));
      }),
    ),
    fling: Se,
    thud: P((e, t, n, r) => {
      (R(e, t, n, r, 0, 210, 80, 0.14, 0.42),
        L(e, t, n, r, { at: 0, length: 0.1, level: 0.09, filter: `lowpass`, freq: 600, q: 0.7 }),
        F(e, t, n, r, 0.07, 1568, 0.16, 0.025),
        F(e, t, n, r, 0.14, 1976, 0.16, 0.02));
    }),
    climb: P((e, t, n, r) => {
      (R(e, t, n, r, 0, 523, 500, 0.12, 0.2), F(e, t, n, r, 0, 1046, 0.2, 0.05));
    }),
    home: se((e, t, n, r) => {
      [392, 523, 659, 784].forEach((i, a) => {
        (R(e, t, n, r, a * 0.045, i, i, 0.5, 0.13), F(e, t, n, r, a * 0.045, i * 2, 0.6, 0.03));
      });
    }),
    win: se((e, t, n, r) => {
      ([523, 587, 659, 784].forEach((i, a) => R(e, t, n, r, a * 0.12, i, i, 0.16, 0.2)),
        [523, 659, 784, 1047].forEach((i) => {
          (R(e, t, n, r, 0.5, i, i, 1.1, 0.14), F(e, t, n, r, 0.5, i * 2, 1.2, 0.025));
        }));
    }),
    leave: P((e, t, n, r) => {
      L(e, t, n, r, {
        at: 0,
        length: 0.28,
        level: 0.1,
        filter: `lowpass`,
        freq: 900,
        sweepTo: 300,
        q: 0.7,
        attack: 0.09,
      });
    }),
  };
function we(e) {
  return 0.9 + 0.9 * (1 - 0.9 ** e);
}
var Te = [0, 2, 4, 7, 9, 12];
function Ee(e) {
  return 2 ** (Te[Math.min(e, Te.length - 1)] / 12);
}
function De(e) {
  switch (e.kind) {
    case `turn`:
      return e.mine ? { name: `yourTurn`, options: { category: `turn` } } : null;
    case `shake`:
      return { name: `shake`, options: { volume: 0.3, rate: 2.4, pitchJitter: 0.15 } };
    case `throw`:
      return { name: `shake`, options: { volume: 0.22, rate: 2, pitchJitter: 0.15 } };
    case `slide`:
      return { name: `dieSlide`, options: { pitchJitter: 0.06 } };
    case `bounce`:
      return { name: `dieHit`, options: { volume: 0.26, rate: 2.2, pitchJitter: 0.18 } };
    case `hop`:
      return { name: `hop`, options: { rate: we(e.index), pitchJitter: 0.02 } };
    case `climb`:
      return { name: `climb`, options: { rate: Ee(e.index) } };
    case `door`:
      return { name: `door`, options: { pitchJitter: 0.05 } };
    case `fling`:
      return { name: `fling`, options: { delay: 0.06 } };
    default:
      return { name: e.kind };
  }
}
function Oe(e) {
  switch (e.kind) {
    case `turn`:
      return e.mine ? `turn` : null;
    case `land`:
    case `door`:
    case `home`:
      return `place`;
    case `hop`:
    case `climb`:
      return `select`;
    case `kick`:
      return `heavy`;
    default:
      return null;
  }
}
var ke = [`kick`, `fling`, `thud`, `home`, `win`],
  Ae = 90,
  je = 3;
function Me() {
  let e = [];
  return (t, n = () => performance.now()) => {
    if (ke.includes(t)) return !0;
    let r = n();
    return ((e = e.filter((e) => r - e < Ae)), e.length >= je ? !1 : (e.push(r), !0));
  };
}
var H = 3;
function U(e, t) {
  return (e - t + H + 4) % 4;
}
function Ne(e, t) {
  return (e + t - H + 4) % 4;
}
function Pe(e, t, n, r) {
  let i = U(e, t);
  if (n === -1) return g[i][r];
  if (n >= 57) return b;
  if (n > 50) return v[i][n - 50 - 1];
  let a = m(e, n) + 13 * (H - t);
  return f[(a + 52) % 52];
}
var W = 6,
  Fe = 56,
  Ie = 560,
  Le = 0.85,
  G = { up: 0.6, down: 0.95, side: 1.25 },
  Re = 0.88;
function ze(e, t) {
  let n = Math.floor(e * t) / t;
  return n > 0 && n >= e * Re ? n : e;
}
var Be = (e) => ({ dieScale: Math.max(1.2, e), ownDieScale: Math.max(2, e * 1.5) });
function Ve(e) {
  let { dieScale: t, ownDieScale: n } = Be(e),
    r = (G.up + G.down) * 20;
  return { own: r * n + W, other: r * t + W };
}
function He(e, t, n, r = 1) {
  let i = n.top + W,
    a = t - n.bottom - W,
    o = a - i,
    { width: s, height: c } = _,
    l = e / o < 1.15,
    u = Fe,
    d = l ? Math.min(200, (e - 18) / 2) : Math.min(220, Math.max(150, e * 0.18)),
    f = l
      ? Math.min((e - 12) / s, (o - 124) / c)
      : Math.min((e - 2 * (d + 12)) / s, (o * (o >= Ie ? Le : 1)) / c);
  if (l)
    for (let e = 0; e < 4; e++) {
      let e = Ve(f);
      f = Math.min(f, (o - 124 - e.own - e.other) / c);
    }
  let p = ze(f, r),
    m = Math.round((e - s * p) / 2),
    h = Ve(p),
    g = i + (o - c * p) / 2,
    v = Math.round(l ? Math.max(i + h.other + u + W, Math.min(g, a - h.own - u - W - c * p)) : g),
    y = m + s * p,
    b = v + c * p,
    x = l ? W : Math.max(W, m - 12 - d),
    S = l ? e - W - d : Math.min(e - W - d, y + 12),
    C = l ? Math.max(i, v - W - u) : Math.max(i, v),
    w = l ? Math.min(a - u, b + W) : Math.min(a - u, b - u),
    T = (e, t) => ({ x: e, y: t, width: d, height: u }),
    E = [T(x, C), T(S, C), T(S, w), T(x, w)],
    { dieScale: D, ownDieScale: ee } = Be(p),
    O = (e) => 20 * (e === H ? ee : D),
    k = (e, t) => Math.max(i + G.up * O(t), e - W - G.down * O(t)),
    A = (e, t) => Math.min(a - G.down * O(t), e + W + G.up * O(t)),
    j = (t, n) => {
      let r = G.side * O(n);
      return Math.max(r, Math.min(e - r, t));
    },
    M = (e) => e + d / 2;
  return {
    scale: p,
    boardX: m,
    boardY: v,
    seats: E,
    dice: l
      ? [
          { x: j(M(x), 0), y: k(C, 0) },
          { x: j(M(S), 1), y: k(C, 1) },
          { x: j(M(S), 2), y: A(w + u, 2) },
          { x: j(M(x), 3), y: A(w + u, 3) },
        ]
      : [
          { x: j(M(x), 0), y: A(C + u, 0) },
          { x: j(M(S), 1), y: A(C + u, 1) },
          { x: j(M(S), 2), y: k(w, 2) },
          { x: j(M(x), 3), y: k(w, 3) },
        ],
    dieScale: D,
    ownDieScale: ee,
  };
}
var Ue = `/assets/board-tQpLif_B.webp`,
  We = `/assets/door-BKOmYaM0.webp`,
  Ge = `/assets/marks-fdyZBxQH.webp`,
  Ke = `/assets/lantern-C0ugoMKN.webp`,
  qe = `/assets/corner-mask-0-CggRByH6.webp`,
  Je = `/assets/corner-mask-1-BMsmR21R.webp`,
  Ye = `/assets/corner-mask-2-CXxpT0kW.webp`,
  Xe = `/assets/corner-mask-3-e_8BW5xM.webp`,
  Ze = `ccn-glow`,
  K = 16174164,
  Qe = [14832714, 4752610, 15777342, 4763756, 16774352];
function $e(e, t, n, r, i) {
  return e.add.rectangle(t.x, t.y, n, n, r).setDepth(i);
}
function q(e, t, n, r, i = 3) {
  if (!k())
    for (let a = 0; a < i; a++) {
      let o = $e(e, t, n * 1.5, 14207136, r),
        s = (a - (i - 1) / 2) * 5 * n + (Math.random() - 0.5) * n;
      e.tweens.add({
        targets: o,
        x: t.x + s,
        y: t.y - (1.5 + Math.random() * 2.5) * n,
        alpha: 0,
        duration: 480,
        ease: `Quad.easeOut`,
        onComplete: () => o.destroy(),
      });
    }
}
function et(e, t, n, r, i) {
  if (!k())
    for (let a = 0; a < 6; a++) {
      let o = (a / 6) * Math.PI * 2 + Math.random() * 0.5,
        s = $e(
          e,
          { x: t.x + Math.cos(o) * n * 0.6, y: t.y + Math.sin(o) * n * 0.6 },
          r * 1.5,
          a % 2 ? K : 16774352,
          i,
        );
      e.tweens.add({
        targets: s,
        x: t.x + Math.cos(o) * n * 1.3,
        y: t.y + Math.sin(o) * n * 1.3,
        scale: 0,
        duration: 840 + a * 50,
        ease: `Quad.easeOut`,
        onComplete: () => s.destroy(),
      });
    }
}
function tt(e, t, n, r) {
  if (!k())
    for (let i = 0; i < 7; i++) {
      let a = -Math.PI / 2 + (i - 3) * 0.55,
        o = (16 + Math.random() * 10) * n,
        s = e.add.star(t.x, t.y, 4, n, n * 3, i % 2 ? K : 16774352).setDepth(r);
      e.tweens.add({
        targets: s,
        x: t.x + Math.cos(a) * o,
        y: t.y + Math.sin(a) * o,
        angle: 180,
        alpha: 0,
        duration: 960,
        ease: `Cubic.easeOut`,
        onComplete: () => s.destroy(),
      });
    }
}
function nt(e, t, n, r, i = 1, a = K) {
  if (k()) return;
  let o = e.add.image(t.x, t.y, ae(e, Ze)).setTint(a).setBlendMode(N.BlendModes.ADD).setDepth(r);
  (o.setScale(0.1 * n).setAlpha(0.9 * i),
    e.tweens.add({
      targets: o,
      scale: (0.25 + 0.5 * i) * n,
      alpha: 0,
      duration: 600 + 600 * i,
      ease: `Quad.easeOut`,
      onComplete: () => o.destroy(),
    }));
}
function rt(e, t, n, r, i) {
  if (!k())
    for (let a = 0; a < 46; a++) {
      let o = Math.random() * t,
        s = $e(e, { x: o, y: -10 * r }, r * 2, Qe[a % Qe.length], i);
      e.tweens.add({
        targets: s,
        x: o + (Math.random() - 0.5) * 60 * r,
        y: n + 10 * r,
        angle: (Math.random() - 0.5) * 900,
        duration: 3e3 + Math.random() * 2e3,
        delay: Math.random() * 1e3,
        ease: `Sine.easeIn`,
        onComplete: () => s.destroy(),
      });
    }
}
function it(e) {
  let t = `ccn-crown`;
  if (e.textures.exists(t)) return t;
  let n = e.make.graphics({}, !1);
  return (
    n.fillStyle(2628632),
    n.fillRect(0, 2, 13, 8),
    n.fillRect(0, 0, 3, 3),
    n.fillRect(5, 0, 3, 3),
    n.fillRect(10, 0, 3, 3),
    n.fillStyle(K),
    n.fillRect(1, 1, 1, 2),
    n.fillRect(6, 1, 1, 2),
    n.fillRect(11, 1, 1, 2),
    n.fillRect(1, 3, 11, 6),
    n.fillStyle(14832714),
    n.fillRect(6, 5, 1, 2),
    n.generateTexture(t, 13, 10),
    n.destroy(),
    t
  );
}
var at = [qe, Je, Ye, Xe],
  ot = 6978180,
  st = 0.5,
  ct = 0.25,
  J = { idle: 0, swish: 1, crouch: 2, air: 3, land: 4, rear1: 5, rear2: 6, flung: 7 },
  lt = 8,
  ut = 0.74,
  Y = 400,
  dt = 5e3,
  ft = 4e3,
  pt = [15909434, 16773280, 16769126, 16766720],
  mt = 20,
  ht = 1.3,
  gt = 0.14,
  _t = 1500,
  vt = 3e3,
  X = {
    board: 10,
    mask: 11,
    glow: 11.5,
    marks: 11.8,
    lantern: 12,
    door: 13,
    hoof: 90,
    horses: 100,
    numbers: 2e3,
    flying: 2500,
    die: 3e3,
  },
  yt = 26,
  bt = class extends N.Scene {
    handlers;
    view = null;
    ready = !1;
    shown = null;
    shownTurn = ``;
    shownDice = [];
    stage = null;
    pixel = 1;
    busy = !1;
    holding = !1;
    shake = new ue();
    player;
    boardImage;
    masks = [];
    glows = [];
    marks;
    doors = [];
    lanterns = [];
    horses = new Map();
    headings = new Map();
    hoofs = [];
    numbers = [];
    dieG;
    die = { x: 0, y: 0, lift: 0, pop: 1, wiggle: 0 };
    dieSide = 0;
    dieShown = !1;
    diePlaced = !1;
    dieHome = { x: 0, y: 0 };
    crowned = null;
    crown;
    lastEffect = 0;
    lastSeq = null;
    dieMats = [ye(6)];
    dieSpin = null;
    throwTimer = null;
    idleMotion = [];
    dieHop = { h: 0 };
    idleSince = null;
    sparkTimer = null;
    constructor(e) {
      (super(`co-ca-ngua`),
        (this.handlers = e),
        (this.player = new pe({
          play: (e, t) => this.playEvents(e, t),
          snap: () => this.snap(),
          onBusy: (e) => {
            ((this.busy = e),
              !e && this.ready && (this.stopIdleMotion(), this.startIdleMotion()),
              this.handlers.onBusy(e));
          },
        })));
    }
    preload() {
      (this.load.image(`ccn-board`, Ue),
        this.load.image(`ccn-hoof`, D),
        this.load.image(`ccn-marks`, Ge),
        at.forEach((e, t) => this.load.image(`ccn-mask-${t}`, e)),
        this.load.spritesheet(`ccn-horses`, C, { frameWidth: 44, frameHeight: 44 }),
        this.load.spritesheet(`ccn-lantern`, Ke, { frameWidth: 12, frameHeight: 16 }),
        this.load.spritesheet(`ccn-door`, We, { frameWidth: 48, frameHeight: 48 }));
    }
    create() {
      this.boardImage = this.add.image(0, 0, `ccn-board`).setOrigin(0).setDepth(X.board);
      for (let e = 0; e < 4; e++)
        (this.masks.push(this.add.image(0, 0, `ccn-mask-${e}`).setOrigin(0).setDepth(X.mask)),
          this.glows.push(
            this.add
              .image(0, 0, `ccn-mask-${e}`)
              .setOrigin(0)
              .setDepth(X.glow)
              .setBlendMode(N.BlendModes.ADD)
              .setVisible(!1),
          ),
          this.doors.push(this.add.sprite(0, 0, `ccn-door`, e * 2).setDepth(X.door)),
          this.lanterns.push(
            x[e].map(() =>
              this.add.sprite(0, 0, `ccn-lantern`, 0).setOrigin(0.5, 1).setDepth(X.lantern),
            ),
          ));
      ((this.marks = this.add.image(0, 0, `ccn-marks`).setOrigin(0).setDepth(X.marks)),
        this.glows.forEach((e) => e.setAlpha(st)),
        k() ||
          this.tweens.add({
            targets: this.glows,
            alpha: { from: st, to: ct },
            duration: 1400,
            yoyo: !0,
            repeat: -1,
            ease: `Sine.easeInOut`,
          }),
        (this.dieG = this.add.graphics().setDepth(X.die)),
        (this.crown = this.add
          .image(0, 0, it(this))
          .setOrigin(0.5, 1)
          .setDepth(X.die - 1)
          .setVisible(!1)),
        this.input.on(`pointerdown`, (e) => this.press(e)),
        this.input.on(`pointermove`, (e) => this.moveHeld(e)),
        this.input.on(`pointerup`, () => this.release()),
        this.input.on(`pointerupoutside`, () => this.release()),
        this.scale.on(`resize`, () => this.relayout()),
        this.time.addEvent({ delay: 2600, loop: !0, callback: () => this.swishATail() }),
        this.time.addEvent({
          delay: ft,
          loop: !0,
          callback: () => {
            this.dieWaiting() &&
              this.idleSince !== null &&
              this.time.now - this.idleSince >= dt &&
              this.hopDie(0.3, 2);
          },
        }),
        (this.ready = !0),
        this.relayout(),
        this.view && this.setView(this.view));
    }
    update(e, t) {
      let n = this.shake.update(t / 1e3);
      (this.cameras.main.setScroll(-n.x * this.pixel, -n.y * this.pixel),
        this.spinDie(t / 1e3),
        this.crowned &&
          this.crown
            .setPosition(this.crowned.x, this.crowned.y - 30 * this.artScale())
            .setScale(this.artScale()),
        this.paintDie());
    }
    setView(e) {
      let t = this.view === e ? null : this.view;
      if (((this.view = e), !this.ready)) return;
      ((this.tweens.timeScale = e.speed),
        (this.time.timeScale = e.speed),
        t && t.insets !== e.insets && this.relayout(),
        t && t.viewerCorner !== e.viewerCorner && this.player.cancel());
      let n = e.stepSeq !== this.lastSeq;
      ((this.lastSeq = e.stepSeq),
        n ? this.player.receive(e.stepSeq, e.stepEvents, !k()) : this.busy || this.snap(),
        e.effect &&
          e.effect.seq !== this.lastEffect &&
          ((this.lastEffect = e.effect.seq), this.playEffect(e.effect.name)),
        this.drawNumbers());
    }
    relayout() {
      if (!this.ready) return;
      let e = this.scale.zoom || 1;
      this.pixel = 1 / e;
      let t = this.view?.insets ?? { top: 0, bottom: 0 };
      this.stage = He(this.scale.width * e, this.scale.height * e, t, this.pixel);
      let n = this.artScale();
      (this.boardImage.setPosition(...this.originOnScreen()).setScale(n),
        [...this.masks, ...this.glows, this.marks].forEach((e) =>
          e.setPosition(...this.originOnScreen()).setScale(n),
        ),
        this.doors.forEach((e) => e.setScale(n)),
        this.lanterns.flat().forEach((e) => e.setScale(n)),
        this.busy && this.player.cancel(),
        this.view && this.snap(),
        this.drawNumbers());
    }
    artScale() {
      return (this.stage?.scale ?? 1) * this.pixel;
    }
    originOnScreen() {
      return [(this.stage?.boardX ?? 0) * this.pixel, (this.stage?.boardY ?? 0) * this.pixel];
    }
    onScreen(e) {
      let [t, n] = this.originOnScreen();
      return { x: t + e.x * this.artScale(), y: n + e.y * this.artScale() };
    }
    snap() {
      this.view &&
        this.ready &&
        (this.stopIdleMotion(),
        (this.shown = this.view.board ? structuredClone(this.view.board) : null),
        (this.shownTurn = this.view.turnSeat),
        (this.shownDice = this.view.dice),
        this.view.phase !== `over` && (this.crowned = null),
        this.crown.setVisible(this.crowned !== null),
        this.draw(),
        this.startIdleMotion());
    }
    draw() {
      if (!this.view) return;
      let e = this.artScale();
      this.drawCorners();
      let t = new Set();
      if (this.shown)
        for (let [n, r] of Object.entries(this.shown.horses))
          r.forEach((r, i) => {
            let a = `${n}:${i}`;
            t.add(a);
            let o = this.horseSprite(n, i);
            (this.tweens.killTweensOf(o),
              this.placeHorse(o, n, i, r),
              o.setAlpha(1).setScale(e),
              this.pose(o, n, i, J.idle));
          });
      for (let [e, n] of this.horses) t.has(e) || n.setVisible(!1);
      this.placeDie();
    }
    drawCorners() {
      let e = this.view,
        t = new Map();
      if (this.shown) for (let [e, n] of Object.entries(this.shown.corners)) t.set(n, e);
      this.masks.forEach((n, r) => {
        let i = Ne(r, e.viewerCorner),
          a = t.get(i),
          o = a && !this.shown?.horses[a]?.length,
          s = a && !o ? h[i] : ot;
        (n.setTint(s), this.glows[r].setTint(s).setVisible(!!a && a === this.shownTurn && !o));
        let c = a && this.shown ? p(this.shown, a) : 0;
        this.lanterns[r].forEach((e, t) => {
          let n = this.onScreen(x[r][t]);
          e.setPosition(n.x, n.y)
            .setFrame(+(t < c))
            .setVisible(!(!a || o));
        });
        let l = this.onScreen(d[r]);
        this.doors[r]
          .setPosition(l.x, l.y)
          .setFrame(r * 2)
          .setVisible(!(!a || o));
      });
    }
    placeDie() {
      let e = this.view,
        t = this.stage;
      if (!t) return;
      let n = this.shownTurn && this.shown ? this.shown.corners[this.shownTurn] : void 0;
      if (((this.dieShown = n !== void 0 && e.phase !== `over`), n === void 0)) return;
      let r = U(n, e.viewerCorner),
        i = t.dice[r];
      ((this.dieSide = mt * (r === 3 ? t.ownDieScale : t.dieScale) * this.pixel),
        (this.dieMats = this.restingFaces().map((e) => ye(e))),
        this.tweens.killTweensOf(this.die),
        (this.die.lift = 0),
        (this.die.pop = 1),
        (this.die.wiggle = 0));
      let a = i.x * this.pixel,
        o = i.y * this.pixel,
        s = this.diePlaced && Math.hypot(this.die.x - a, this.die.y - o) > 1 && !k();
      ((this.dieHome = { x: a, y: o }),
        (this.diePlaced = !0),
        s
          ? this.tweens.add({ targets: this.die, x: a, y: o, duration: Y, ease: `Cubic.easeOut` })
          : ((this.die.x = a), (this.die.y = o)));
    }
    restingFaces() {
      let e = this.view?.diceCount ?? 1;
      return this.shownDice.length === e ? this.shownDice : Array(e).fill(6);
    }
    diceReach() {
      return this.dieMats.length > 1 ? 1.6 : 1;
    }
    spinDie(e) {
      let t = this.dieSpin;
      t &&
        ((this.dieMats = this.dieMats.map((n, r) =>
          fe(de(t.axes[r] ?? t.axes[0], (3 + t.speed) * e), n),
        )),
        (t.speed = Math.max(0, t.speed - e * 12)));
    }
    paintDie() {
      let e = this.dieG;
      if ((e.clear(), !this.dieShown)) return;
      let t = this.dieSide * this.die.pop,
        n = this.dieMats.length;
      this.dieMats.forEach((r, i) => {
        let a = this.die.x + this.die.wiggle * (i % 2 ? -1 : 1) + (i - (n - 1) / 2) * t * ht,
          o = this.die.y + i * t * gt;
        (e.fillStyle(0, 0.22),
          e.fillEllipse(a, o + t * 0.62, t * 1.1, t * 0.34),
          ve(e, a, o - this.die.lift - this.dieHop.h * this.dieSide, t, r));
      });
    }
    horseSprite(e, t) {
      let n = `${e}:${t}`,
        r = this.horses.get(n);
      return (
        r ||
          ((r = this.add.sprite(0, 0, `ccn-horses`, 0).setOrigin(0.5, 36 / 44)),
          this.horses.set(n, r)),
        r.setVisible(!0),
        r
      );
    }
    pose(e, t, n, r, i = this.headings.get(`${t}:${n}`) ?? 0) {
      let a = this.shown?.corners[t] ?? 0;
      e.setFrame((a * lt + r) * 16 + i);
    }
    headingFor(e, t) {
      let n = Math.atan2(t / ut, e) / (Math.PI * 2);
      return (Math.round(n * 16) + 16) % 16;
    }
    spotOf(e, t, n) {
      let r = Pe(this.shown?.corners[e] ?? 0, this.view.viewerCorner, n, t);
      return this.onScreen({ x: r.x, y: r.y + 2 });
    }
    placeHorse(e, t, n, r) {
      let i = this.spotOf(t, n, r);
      e.setPosition(i.x, i.y).setDepth(X.horses + i.y);
      let a = r >= 0 && r < 56 ? this.spotOf(t, n, r + 1) : this.onScreen(b),
        o = r === -1 ? (a.x < i.x ? 8 : 0) : this.headingFor(a.x - i.x, a.y - i.y);
      this.headings.set(`${t}:${n}`, o);
    }
    drawNumbers() {
      (this.numbers.forEach((e) => e.destroy()),
        (this.numbers = []),
        this.view?.showNumbers &&
          f.forEach((e, t) => {
            let n = this.onScreen(e);
            this.numbers.push(
              this.add
                .text(n.x, n.y, String(t), {
                  fontSize: `${Math.round(9 * this.pixel)}px`,
                  color: `#7a1f1f`,
                })
                .setOrigin(0.5)
                .setDepth(X.numbers),
            );
          }));
    }
    canMove() {
      let e = this.view;
      return !(!e?.canAct || this.busy || e.phase !== `move`);
    }
    canRoll() {
      let e = this.view;
      return !(!e?.canAct || this.busy || e.phase !== `roll`);
    }
    stopIdleMotion() {
      (this.idleMotion.forEach((e) => e.remove()),
        (this.idleMotion = []),
        this.hoofs.forEach((e) => e.setVisible(!1)),
        (this.die.lift = 0),
        this.tweens.killTweensOf(this.dieHop),
        (this.dieHop.h = 0),
        this.showDieWaiting(!1));
    }
    startIdleMotion() {
      let e = this.view;
      if (!e || !this.shown) return;
      let t = this.artScale();
      if (this.canMove() && this.shownTurn) {
        let n = this.shownTurn;
        e.legalMoves.forEach((r, i) => {
          let a = this.horses.get(`${n}:${r.horse}`);
          a &&
            this.idleMotion.push(
              this.tweens.add({
                targets: a,
                y: a.y - 3 * t,
                duration: 480,
                yoyo: !0,
                repeat: -1,
                ease: `Sine.easeInOut`,
                delay: i * 120,
              }),
            );
          let o = this.hoofAt(i),
            s = this.onScreen(Pe(this.shown.corners[n], e.viewerCorner, r.to, r.horse));
          if (
            (o
              .setPosition(s.x, s.y)
              .setScale(t * 1.3)
              .setVisible(!0)
              .setAlpha(1),
            this.idleMotion.push(
              this.tweens.add({
                targets: o,
                alpha: 0.45,
                duration: 760,
                yoyo: !0,
                repeat: -1,
                ease: `Sine.easeInOut`,
              }),
            ),
            r.kicks)
          ) {
            let e = this.horses.get(`${r.kicks.seat}:${r.kicks.horse}`);
            e &&
              this.idleMotion.push(
                this.tweens.add({ targets: e, x: e.x + t, duration: 100, yoyo: !0, repeat: -1 }),
              );
          }
        });
      }
      this.canRoll()
        ? (this.idleMotion.push(
            this.tweens.add({
              targets: this.die,
              lift: 5 * this.pixel,
              delay: Y,
              duration: 680,
              yoyo: !0,
              repeat: -1,
              ease: `Sine.easeInOut`,
            }),
          ),
          this.idleSince === null &&
            this.time.delayedCall(Y, () => this.dieWaiting() && this.hopDie(0.7, 1)),
          (this.idleSince ??= this.time.now),
          this.showDieWaiting(!0))
        : (this.idleSince = null);
    }
    dieWaiting() {
      return this.canRoll() && !this.holding && !this.dieSpin;
    }
    hopDie(e, t) {
      k() ||
        (this.tweens.killTweensOf(this.dieHop),
        (this.dieHop.h = 0),
        this.tweens.add({
          targets: this.dieHop,
          h: e,
          duration: 170,
          ease: `Quad.easeOut`,
          yoyo: !0,
          repeat: t - 1,
          onComplete: () => (this.dieHop.h = 0),
        }));
    }
    showDieWaiting(e) {
      e
        ? k() ||
          (this.sparkTimer ??= this.time.addEvent({
            delay: 150,
            loop: !0,
            callback: () => this.emitDieSparks(),
          }))
        : (this.sparkTimer?.remove(), (this.sparkTimer = null));
    }
    emitDieSparks() {
      if (!this.dieWaiting()) return;
      let e = this.dieSide * this.diceReach(),
        t = this.die.x,
        n = this.die.y - this.die.lift - this.dieHop.h * this.dieSide,
        r = 1 + Math.floor(Math.random() * 2);
      for (let i = 0; i < r; i++) {
        let r = Math.random() * Math.PI * 2,
          i = e * (0.4 + Math.random() * 0.7),
          a = t + Math.cos(r) * i,
          o = n + Math.sin(r) * i,
          s = (Math.random() - 0.5) * e * 0.8,
          c = -(e * 0.4 + Math.random() * e * 0.5),
          l = pt[Math.floor(Math.random() * pt.length)],
          u = this.add
            .circle(a, o, e * (0.06 + Math.random() * 0.07), l, 0.9)
            .setDepth(X.die - 0.5),
          d = { t: 0 },
          f = 500 + Math.random() * 200;
        this.tweens.add({
          targets: d,
          t: 1,
          duration: f,
          ease: `Quad.easeOut`,
          onUpdate: () => {
            let e = (d.t * f) / 1e3;
            u.setPosition(a + s * e, o + c * e)
              .setAlpha(1 - d.t * d.t)
              .setScale(1 - d.t * 0.5);
          },
          onComplete: () => u.destroy(),
        });
      }
    }
    hoofAt(e) {
      for (; this.hoofs.length <= e;)
        this.hoofs.push(this.add.image(0, 0, `ccn-hoof`).setDepth(X.hoof).setVisible(!1));
      return this.hoofs[e];
    }
    press(e) {
      if (this.canRoll()) {
        let t = Math.max(this.dieSide * this.diceReach(), yt * this.pixel);
        N.Math.Distance.Between(e.x, e.y, this.die.x, this.die.y) <= t && this.pickUpDie(e);
        return;
      }
      if (!this.canMove() || !this.shown || !this.shownTurn) return;
      let t = this.shownTurn,
        n = this.artScale(),
        r = null;
      for (let i of this.view.legalMoves) {
        let a = this.horses.get(`${t}:${i.horse}`),
          o = this.onScreen(Pe(this.shown.corners[t], this.view.viewerCorner, i.to, i.horse)),
          s = [o, a ? { x: a.x, y: a.y - 10 * n } : o];
        for (let t of s) {
          let n = N.Math.Distance.Between(e.x, e.y, t.x, t.y);
          (!r || n < r.distance) && (r = { horse: i.horse, distance: n });
        }
      }
      r && r.distance <= Math.max(yt * this.pixel, 14 * n) && this.handlers.onMoveHorse(r.horse);
    }
    pickUpDie(e) {
      ((this.holding = !0),
        this.stopIdleMotion(),
        this.tweens.killTweensOf(this.die),
        (this.die.lift = this.dieSide * 0.5),
        (this.dieSpin = {
          axes: this.dieMats.map(() => xt()),
          speed: 0,
          lastMove: { x: e.x, y: e.y, t: this.time.now },
        }),
        this.handlers.onCue({ kind: `shake` }),
        this.moveHeld(e));
    }
    moveHeld(e) {
      let t = this.dieSpin;
      if (!this.holding || !t) return;
      let n = this.time.now,
        { lastMove: r } = t,
        i = Math.max(1, n - r.t) / 1e3,
        a = N.Math.Distance.Between(e.x, e.y, r.x, r.y) / this.pixel;
      ((t.speed = Math.min(30, Math.max(t.speed, a / i / 60))),
        (t.lastMove = { x: e.x, y: e.y, t: n }));
      let o = this.dieSide * this.diceReach();
      ((this.die.x = N.Math.Clamp(e.x, o, this.scale.width - o)),
        (this.die.y = N.Math.Clamp(e.y, o, this.scale.height - o)));
    }
    release() {
      this.holding &&
        ((this.holding = !1),
        this.handlers.onCue({ kind: `throw` }),
        this.throwTimer?.remove(),
        (this.throwTimer = this.time.delayedCall(_t, () => {
          ((this.dieSpin = null), this.busy || this.snap());
        })),
        this.handlers.onRoll());
    }
    swishATail() {
      if (this.busy || !this.shown || k()) return;
      let e = [...this.horses.entries()].filter(([, e]) => e.visible),
        t = e[Math.floor(Math.random() * e.length)];
      if (!t) return;
      let [n, r] = t,
        [i, a] = n.split(`:`);
      (this.pose(r, i, Number(a), J.swish),
        this.time.delayedCall(480, () => {
          this.busy || this.pose(r, i, Number(a), J.idle);
        }));
    }
    async playEvents(e, t) {
      this.stopIdleMotion();
      for (let n of e) {
        if (!t()) return;
        await this.playEvent(n, t);
      }
    }
    async playEvent(e, n) {
      switch (e.kind) {
        case `roll`:
          return this.playRoll(e.seat, e.dice, n);
        case `noMove`:
          (this.handlers.onCue({ kind: `noMove` }),
            await z(this, {
              targets: this.die,
              wiggle: { from: -3 * this.pixel, to: 3 * this.pixel },
              duration: t.noMove / 6,
              yoyo: !0,
              repeat: 2,
            }),
            (this.die.wiggle = 0));
          return;
        case `exit`:
          return this.playExit(e.seat, e.horse, n);
        case `hop`:
          return this.playWalk(e.seat, e.horse, e.from, e.to, n);
        case `kick`:
          return this.playKick(e.seat, e.horse, e.victim, e.victimHorse, n);
        case `home`:
          (this.handlers.onCue({ kind: `home` }),
            nt(this, this.horseAt(e.seat, e.horse), this.artScale(), X.flying),
            await B(this, t.home));
          return;
        case `extraRoll`:
          (this.handlers.onCue({ kind: `extraRoll` }),
            await z(this, {
              targets: this.die,
              pop: 1.25,
              duration: t.extraRoll / 2,
              yoyo: !0,
              ease: `Sine.easeOut`,
            }));
          return;
        case `turn`:
          if ((await B(this, t.turn - Y), !n())) return;
          ((this.shownTurn = e.seat),
            this.handlers.onCue({
              kind: `turn`,
              mine: this.shown?.corners[e.seat] === this.view.viewerCorner && this.view.canAct,
            }),
            this.drawCorners());
          {
            let e = this.dieHome;
            (this.placeDie(),
              (this.dieHome.x !== e.x || this.dieHome.y !== e.y) &&
                this.handlers.onCue({ kind: `slide` }));
          }
          await B(this, Y);
          return;
        case `leave`:
          return this.playLeave(e.seat);
        case `win`:
          return this.playWin(e.seat, n);
      }
    }
    async playRoll(e, n, r) {
      (this.throwTimer?.remove(), (this.throwTimer = null));
      let i = this.dieSpin !== null,
        a = { x: this.die.x, y: this.die.y };
      ((this.shownTurn = e),
        this.drawCorners(),
        this.placeDie(),
        this.tweens.killTweensOf(this.die),
        (this.dieSpin = null),
        i || (this.die.lift = 0));
      let o = n.map((e) => ye(e, (Math.random() - 0.5) * 0.5)),
        s = n.map(() => xt());
      this.dieMats.length !== n.length && (this.dieMats = [...o]);
      let c = this.dieHome,
        l = this.dieSide * 1.4,
        u = { t: 0 },
        d = [0.55, 0.85, 1],
        f = 0;
      (await z(this, {
        targets: u,
        t: 1,
        duration: t.roll - 260,
        onUpdate: () => {
          if (!r()) return;
          let { t: e } = u;
          ((this.die.x = a.x + (c.x - a.x) * e), (this.die.y = a.y + (c.y - a.y) * e));
          let t = d.findIndex((t) => e < t),
            n = t < 0 ? d.length - 1 : t;
          n > f && ((f = n), this.handlers.onCue({ kind: `bounce` }));
          let i = n ? d[n - 1] : 0,
            p = (e - i) / (d[n] - i);
          ((this.die.lift = Math.sin(p * Math.PI) * l * 0.55 ** n),
            (this.dieMats = o.map((t, n) => _e(t, s[n], 2.5 + n * 0.4, e))));
        },
      }),
        r() &&
          ((this.die.x = c.x),
          (this.die.y = c.y),
          (this.die.lift = 0),
          (this.dieMats = o),
          (this.shownDice = n),
          this.handlers.onCue({ kind: `land` }),
          y(n) &&
            (this.handlers.onCue({ kind: `six` }),
            et(this, c, this.dieSide, this.artScale(), X.die + 1)),
          await z(this, {
            targets: this.die,
            pop: 1.18,
            duration: 130,
            yoyo: !0,
            ease: `Sine.easeOut`,
          })));
    }
    async hopTo(e, t, n, r, i, a, o) {
      let s = { x: e.x, y: e.y },
        c = a * this.artScale(),
        l = this.headingFor(r.x - s.x, r.y - s.y);
      this.headings.set(`${t}:${n}`, l);
      let u = { t: 0 };
      (await z(this, {
        targets: u,
        t: 1,
        duration: i,
        onUpdate: () => {
          if (!o()) return;
          let { t: i } = u;
          (e.setPosition(s.x + (r.x - s.x) * i, s.y + (r.y - s.y) * i - Math.sin(i * Math.PI) * c),
            e.setDepth(X.horses + s.y + (r.y - s.y) * i),
            this.pose(e, t, n, i < 0.2 ? J.crouch : i < 0.8 ? J.air : J.land));
        },
      }),
        o() && (e.setPosition(r.x, r.y).setDepth(X.horses + r.y), this.pose(e, t, n, J.idle)));
    }
    async playExit(e, n, r) {
      let i = U(this.shown.corners[e], this.view.viewerCorner),
        a = this.doors[i];
      (a.setFrame(i * 2 + 1),
        this.handlers.onCue({ kind: `door` }),
        this.handlers.onCue({ kind: `hop`, index: 0 }));
      let o = this.horseSprite(e, n),
        s = (t.exit - 160) / 2;
      (await this.hopTo(o, e, n, this.onScreen(d[i]), s, 8, r),
        r() &&
          (this.handlers.onCue({ kind: `hop`, index: 1 }),
          await this.hopTo(o, e, n, this.spotOf(e, n, 0), s, 8, r),
          r() &&
            (q(this, { x: o.x, y: o.y }, this.artScale(), o.depth + 1, 5),
            this.setShownHorse(e, n, 0),
            r() && (await B(this, 160), a.setFrame(i * 2)))));
    }
    async playWalk(e, n, r, i, a) {
      let o = this.horseSprite(e, n);
      for (let s = r + 1, c = 0; s <= i; s++, c++) {
        if (!a()) return;
        let r = s > 50;
        if (
          (this.handlers.onCue(
            r ? { kind: `climb`, index: s - 50 - 1 } : { kind: `hop`, index: c },
          ),
          await this.hopTo(o, e, n, this.spotOf(e, n, s), t.hopPerCell, 7, a),
          !a())
        )
          return;
        let i = { x: o.x, y: o.y };
        (r
          ? nt(this, i, this.artScale(), o.depth - 1, 0.25, h[this.shown?.corners[e] ?? 0])
          : q(this, i, this.artScale(), o.depth + 1),
          this.setShownHorse(e, n, s));
      }
    }
    async playKick(e, n, r, i, a) {
      let o = this.horseSprite(e, n),
        s = this.horseSprite(r, i),
        c = this.artScale();
      if ((this.pose(o, e, n, J.rear1), await B(this, 180), !a())) return;
      (this.pose(o, e, n, J.rear2),
        this.handlers.onCue({ kind: `kick` }),
        this.handlers.onCue({ kind: `fling` }),
        k() || this.shake.add(0.55));
      let l = { x: s.x, y: s.y };
      tt(this, { x: l.x, y: l.y - 14 * c }, c, X.flying + 1);
      let u = this.spotOf(r, i, -1),
        d = { t: 0 };
      (s.setDepth(X.flying),
        await z(this, {
          targets: d,
          t: 1,
          duration: 1040,
          ease: `Sine.easeInOut`,
          onUpdate: () => {
            if (!a()) return;
            let { t: e } = d;
            (s.setPosition(
              l.x + (u.x - l.x) * e,
              l.y + (u.y - l.y) * e - Math.sin(e * Math.PI) * 60 * c,
            ),
              this.pose(s, r, i, J.flung, Math.floor(e * 2 * 16) % 16));
          },
        }),
        a() &&
          (s.setDepth(X.horses + u.y),
          this.handlers.onCue({ kind: `thud` }),
          q(this, u, c, X.flying, 5),
          this.placeHorse(s, r, i, -1),
          this.pose(s, r, i, J.idle),
          this.setShownHorse(r, i, -1),
          this.pose(o, e, n, J.rear1),
          await B(this, 300),
          this.pose(o, e, n, J.idle),
          await B(this, t.kick - 180 - 1040 - 300)));
    }
    async playLeave(e) {
      this.handlers.onCue({ kind: `leave` });
      let n = [0, 1, 2, 3].map((t) => this.horses.get(`${e}:${t}`)).filter((e) => e?.visible);
      (await z(this, { targets: n, alpha: 0, duration: t.leave }),
        this.shown && (this.shown.horses[e] = []),
        this.drawCorners());
    }
    async playWin(e, n) {
      (this.handlers.onCue({ kind: `win` }),
        (this.dieShown = !1),
        rt(this, this.scale.width, this.scale.height, this.artScale(), X.die + 2));
      let r = [0, 1, 2, 3].flatMap((t) => (this.horses.has(`${e}:${t}`) ? [t] : [])),
        i = r[r.length - 1];
      if (i !== void 0 && (await this.runLap(e, i, n), n())) {
        for (let i = 0; i < 4 && n(); i++) {
          for (let t of r) this.pose(this.horses.get(`${e}:${t}`), e, t, i % 2 ? J.rear1 : J.rear2);
          await B(this, (t.win - vt) / 4);
        }
        for (let t of r) this.pose(this.horses.get(`${e}:${t}`), e, t, J.idle);
      }
    }
    async runLap(e, t, n) {
      let r = this.horseSprite(e, t),
        i = { x: r.x, y: r.y };
      ((this.crowned = r), this.crown.setVisible(!0), r.setDepth(X.flying));
      for (let i = 0; i < 51 && n(); i += 2)
        (await this.hopTo(r, e, t, this.spotOf(e, t, i), vt / 26.5, 3, n), r.setDepth(X.flying));
      n() && (await this.hopTo(r, e, t, i, vt / 26.5, 6, n));
    }
    async playEffect(e) {
      let t = this.onScreen(b),
        n = this.artScale(),
        r = this.shownTurn || void 0;
      switch (e) {
        case `dust`:
          return q(this, t, n, X.flying, 5);
        case `sparkle`:
          return et(this, { x: this.die.x, y: this.die.y }, this.dieSide, n, X.die + 1);
        case `stars`:
          return tt(this, t, n, X.flying);
        case `bloom`:
          return nt(this, t, n, X.flying);
        case `shake`:
          return this.shake.add(0.55);
        case `confetti`:
          return rt(this, this.scale.width, this.scale.height, n, X.die + 2);
        case `lap`:
          if (!r || this.busy) return;
          (await this.runLap(r, 0, () => !0),
            (this.crowned = null),
            this.crown.setVisible(!1),
            this.snap());
      }
    }
    horseAt(e, t) {
      let n = this.horses.get(`${e}:${t}`);
      return n ? { x: n.x, y: n.y - 10 * this.artScale() } : this.onScreen(b);
    }
    setShownHorse(e, t, n) {
      let r = this.shown?.horses[e];
      (r && (r[t] = n), this.drawCorners());
    }
  };
function xt() {
  let e = { x: Math.random() - 0.5, y: Math.random() - 0.5, z: Math.random() - 0.5 },
    t = Math.hypot(e.x, e.y, e.z) || 1;
  return { x: e.x / t, y: e.y / t, z: e.z / t };
}
var St = (e) => new bt(e),
  Z = T(),
  Ct = { fill: !0, resolution: `device`, backgroundColor: `#12202a` },
  wt = { top: 0, bottom: 0 },
  Tt = (e) => `#${e.toString(16).padStart(6, `0`)}`;
function Et(e) {
  return e.player ?? { name: e.name, avatar: e.seat, seat: e.seat, ready: !0, sessionId: e.seat };
}
function Dt(e) {
  let {
      board: t,
      viewerCorner: n,
      turnSeat: i,
      phase: a,
      dice: o,
      diceCount: s,
      legalMoves: c,
      stepSeq: l,
      stepEvents: u,
      canAct: d,
      seats: f,
      secondsLeft: p,
      totalSeconds: m,
      handlers: g,
      label: _,
    } = e,
    v = e.insets ?? wt,
    y = e.speed ?? 1,
    b = e.showNumbers ?? !1,
    x = e.effect ?? null,
    [S, C] = ce(),
    w = r(),
    T = (0, V.useMemo)(
      () => (C ? He(C.width, C.height, v, window.devicePixelRatio || 1) : null),
      [C, v],
    ),
    E = (0, V.useMemo)(
      () => ({
        board: t,
        viewerCorner: n,
        turnSeat: i,
        phase: a,
        dice: o,
        diceCount: s,
        legalMoves: c,
        stepSeq: l,
        stepEvents: u,
        canAct: d,
        insets: v,
        speed: y,
        showNumbers: b,
        effect: x,
      }),
      [t, n, i, a, o, s, c, l, u, d, v, y, b, x],
    );
  return (0, Z.jsxs)(`div`, {
    className: `ccn-table`,
    ref: S,
    children: [
      (0, Z.jsx)(te, {
        createScene: St,
        handlers: g,
        view: E,
        size: Ct,
        className: `ccn-canvas`,
        label: _,
      }),
      T &&
        f.map((t) => {
          let r = U(t.corner, n),
            o = T.seats[r],
            s = Tt(h[t.corner]),
            c = t.seat === i && a !== `over`;
          return (0, Z.jsx)(
            `div`,
            {
              "data-corner": r,
              "data-gone": t.gone || void 0,
              className: `ccn-seat-slot`,
              style: { left: o.x, top: o.y, width: o.width, height: o.height },
              children: (0, Z.jsx)(me, {
                side: t.name,
                color: s,
                player: Et(t),
                isYou: t.isYou,
                isHost: t.isHost ?? !1,
                active: c,
                timer: c && m > 0 ? { left: p, total: m, turn: l } : null,
                align: r === 1 || r === 2 ? `end` : `start`,
                bubble: t.player ? (e.bubbles?.[t.player.sessionId] ?? null) : null,
                awaySeconds: t.player ? (e.awaySeconds?.[t.player.sessionId] ?? null) : null,
                lean: !0,
                onOpen: t.player && !t.gone ? w(t.player) : null,
              }),
            },
            t.seat,
          );
        }),
    ],
  });
}
var Q = {
    D2: 73.42,
    E2: 82.41,
    G2: 98,
    A2: 110,
    B2: 123.47,
    D3: 146.83,
    E3: 164.81,
    G3: 196,
    A3: 220,
    B3: 246.94,
    D4: 293.66,
    E4: 329.63,
    G4: 392,
    A4: 440,
    B4: 493.88,
    D5: 587.33,
  },
  Ot = 8,
  kt = [
    { root: Q.D2, fifth: Q.A2, tones: [Q.D3, Q.A3, Q.D4, Q.E4] },
    { root: Q.D2, fifth: Q.A2, tones: [Q.D3, Q.A3, Q.D4, Q.G4] },
    { root: Q.G2, fifth: Q.D3, tones: [Q.G3, Q.B3, Q.D4, Q.G4] },
    { root: Q.A2, fifth: Q.E3, tones: [Q.A3, Q.D4, Q.E4, Q.A4] },
    { root: Q.G2, fifth: Q.D3, tones: [Q.G3, Q.B3, Q.D4, Q.G4] },
    { root: Q.E2, fifth: Q.B2, tones: [Q.E3, Q.B3, Q.E4, Q.G4] },
    { root: Q.G2, fifth: Q.D3, tones: [Q.G3, Q.B3, Q.D4, Q.E4] },
    { root: Q.D2, fifth: Q.A2, tones: [Q.D3, Q.A3, Q.D4, Q.A4] },
  ],
  At = (e) => kt.flatMap((t) => Array.from({ length: Ot }, (n, r) => e(t, r))),
  jt = [
    [Q.A4, 0, Q.B4, 0, Q.A4, Q.G4, Q.E4, 0],
    [Q.D4, 0, Q.E4, Q.G4, Q.A4, 0, 0, 0],
    [Q.B4, 0, Q.A4, 0, Q.G4, Q.E4, Q.G4, 0],
    [Q.A4, 0, 0, 0, Q.E4, 0, 0, 0],
    [Q.D5, 0, Q.B4, 0, Q.A4, 0, Q.G4, Q.A4],
    [Q.B4, 0, Q.A4, Q.G4, Q.E4, 0, 0, 0],
    [Q.G4, 0, Q.E4, 0, Q.D4, Q.E4, Q.G4, 0],
    [Q.D4, 0, 0, 0, 0, 0, 0, 0],
  ].flat(),
  Mt = {
    bpm: 88,
    stepsPerBeat: 2,
    voices: [
      {
        layer: 0,
        sound: `triangle`,
        length: 4,
        level: 0.34,
        steps: At((e, t) => (t === 0 ? e.root : t === 4 ? e.fifth : 0)),
      },
      {
        layer: 0,
        sound: `triangle`,
        length: 2,
        level: 0.1,
        steps: At((e, t) => (t % 2 == 0 ? e.tones[t / 2] : 0)),
      },
      { layer: 1, sound: `sine`, length: 2, level: 0.13, steps: jt },
    ],
    layers: [[0.3, 1]],
    level: 0.16,
  },
  Nt = 3;
function Pt(e) {
  if (!e) return 0;
  let t = Object.keys(e.horses);
  return Math.min(1, Math.max(0, ...t.map((t) => p(e, t))) / Nt);
}
var Ft = 0.6,
  It = 0.75;
function Lt(e, t = {}) {
  let n = A(Ce),
    r = le(Mt, { on: t.musicOn ?? !0, intensity: t.intensity ?? Pt(e) }),
    i = (0, V.useMemo)(() => Me(), []);
  return {
    play: n,
    music: r,
    onCue: (0, V.useCallback)(
      (e) => {
        let t = De(e);
        (t && i(t.name) && n(t.name, t.options),
          e.kind === `kick` && r.current?.duck(Ft, 0.7),
          e.kind === `win` && r.current?.duck(It, 3));
      },
      [n, r, i],
    ),
  };
}
var Rt = {
    MATCH_NOT_PLAYING: `Ván chưa bắt đầu.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng đổi được luật.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    WRONG_PHASE: `Chưa làm được việc này lúc này.`,
    ILLEGAL_MOVE: `Con ngựa này không đi được.`,
  },
  zt = [],
  Bt = [],
  Vt = [];
function $(e, t) {
  if (!e) return t;
  try {
    return JSON.parse(e);
  } catch {
    return t;
  }
}
function Ht() {
  let t = l({ gameId: `co-ca-ngua`, rejectionText: Rt }),
    { state: n, send: r, sessionId: i, ownerSessionId: a } = t,
    o = t.matchPlayers ?? t.players,
    s = t.localPlayer?.seat ?? null,
    c = t.matchStatus === `playing`,
    u = n?.board ?? ``,
    d = (0, V.useMemo)(() => $(u, null), [u]),
    f = n?.legalMoves ?? `[]`,
    p = (0, V.useMemo)(() => $(f, Bt), [f]),
    m = n?.dice ?? `[]`,
    h = (0, V.useMemo)(() => $(m, Vt), [m]),
    g = n?.stepEvents ?? `[]`,
    _ = (0, V.useMemo)(() => $(g, zt), [g]),
    v = n?.seats,
    y = d?.corners,
    b = (0, V.useMemo)(
      () =>
        y
          ? Object.keys(y).map((e) => {
              let t = o.find((t) => t.seat === e);
              return {
                seat: e,
                name: v?.[e]?.name || t?.name || `Ghế ${e}`,
                corner: y[e],
                gone: v?.[e]?.gone ?? !1,
                isYou: e === s,
                isHost: t !== void 0 && t.sessionId === a,
                player: t,
              };
            })
          : [],
      [y, s, a, o, v],
    ),
    x = n?.turnSeat ?? ``,
    S = t.connectionStatus === `connected`,
    C = c && S && s !== null && x === s,
    w = (0, V.useCallback)((e) => r(e), [r]);
  return {
    ...t,
    mySeat: s,
    sessionId: i,
    board: d,
    legalMoves: p,
    stepEvents: _,
    seats: b,
    turnSeat: x,
    isMyTurn: C,
    phase: n?.phase ?? `roll`,
    dice: h,
    stepSeq: n?.stepSeq ?? 0,
    secondsLeft: (n?.secondsLeft ?? -1) >= 0 ? n.secondsLeft : null,
    settings: { ruleset: n?.ruleset ?? e.ruleset, diceCount: n?.diceCount ?? e.diceCount },
    act: w,
  };
}
var Ut = 5;
function Wt({ player: e, onHome: r }) {
  let l = Ht(),
    { insets: d, bottomRef: f } = ne(),
    [p, m] = (0, V.useState)(!1),
    h = l.matchStatus === `won` || l.matchStatus === `draw`,
    g = l.matchStatus === `playing`,
    {
      showResult: _,
      showLobby: v,
      peeking: y,
      dismissResult: b,
      peek: x,
      showResultAgain: C,
    } = re(l, { hold: p, delayMs: h ? t.win / 5 : 0 }),
    w = (g || (h && !v)) && l.board !== null,
    T = i(l.chat.messages),
    E = ie(l.players, l.matchStatus),
    D = Lt(l.board, { musicOn: w && g }),
    { act: k, isMyTurn: A, mySeat: N } = l,
    te = l.state?.winner || null,
    ae = D.onCue,
    P = (0, V.useMemo)(
      () => ({
        onRoll: () => k({ type: `ROLL` }),
        onMoveHorse: (e) => k({ type: `MOVE`, horse: e }),
        onCue: (e) => {
          if ((ae(e), !O())) return;
          let t = e.kind === `win` ? (N ? (te === N ? `win` : `loss`) : null) : Oe(e);
          t && j(t);
        },
        onBusy: m,
      }),
      [k, ae, N, te],
    );
  oe(A && !p ? l.secondsLeft : null, Ut, Ut);
  let F = l.seats.map((e) => e.seat),
    I = N ?? (F.length ? ee(l, F) : null),
    L = (I && l.board?.corners[I]) ?? 3;
  return (0, Z.jsx)(o, {
    session: l,
    player: e,
    onHome: r,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    music: !0,
    playStatus: A ? `Đến lượt bạn` : l.isSpectator ? `Đang xem Cờ Cá Ngựa` : `Đang chơi Cờ Cá Ngựa`,
    settings: (0, Z.jsx)(n, { session: l }),
    guide: (0, Z.jsx)(S, { ruleset: l.settings.ruleset, diceCount: l.settings.diceCount }),
    canvas: (0, Z.jsxs)(`div`, {
      className: `ccn-screen`,
      children: [
        (0, Z.jsx)(Dt, {
          board: w ? l.board : null,
          viewerCorner: L,
          turnSeat: l.turnSeat,
          phase: l.phase,
          dice: l.dice,
          diceCount: l.settings.diceCount,
          legalMoves: l.legalMoves,
          stepSeq: l.stepSeq,
          stepEvents: l.stepEvents,
          canAct: A && !h,
          seats: w ? l.seats : [],
          secondsLeft: l.secondsLeft ?? 20,
          totalSeconds: 20,
          handlers: P,
          label: `Bàn Cờ Cá Ngựa`,
          insets: d,
          bubbles: v ? null : T,
          awaySeconds: E,
        }),
        _ && (0, Z.jsx)(a, { result: be(l), onNext: b, onViewBoard: x }),
        v && (0, Z.jsx)(M, { session: l, bubbles: T }),
        (0, Z.jsxs)(u, {
          dockRef: f,
          className: `ccn-bottom`,
          children: [
            l.isSpectator && (0, Z.jsx)(c, { session: l }),
            y && (0, Z.jsx)(s, { className: `btn game-btn`, onClick: C }),
          ],
        }),
      ],
    }),
  });
}
export { Wt as default };
