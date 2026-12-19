import {
  As as e,
  Cs as t,
  Ds as n,
  Es as r,
  Fs as i,
  Is as a,
  Ms as o,
  Ns as s,
  Os as c,
  Ps as l,
  Ss as u,
  Ts as d,
  bs as f,
  ks as p,
  ws as m,
  xs as h,
} from "./dist-BHXiPZMe.js";
import { N as g, P as _ } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as v,
  i as y,
  n as b,
  o as ee,
  r as te,
  t as ne,
  w as x,
} from "./useGameSession-BmMjMxGP.js";
import { t as S } from "./react-Cvdyeg_0.js";
import { t as C } from "./jsx-runtime-NZYk81nU.js";
import { n as re } from "./artPacks-D-YXwl1A.js";
import { i as w, t as T } from "./matchResult-htm9Q0XS.js";
import { W as E, at as D, gn as ie, q as ae } from "./index-CZ_B3WAM.js";
import { t as oe } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as O } from "./phaser.esm-CTbIuaw5.js";
import { t as se } from "./PhaserCanvas-Kxp5X29a.js";
import { t as ce } from "./useResultPanel-DC9PQ5a_.js";
import { t as le } from "./SeatAvatarButton-CyJy5GvZ.js";
import { r as ue } from "./useAwaySeconds-BYcLI_30.js";
import { t as de } from "./AwayText-DzUtvHOH.js";
import { t as fe } from "./turnSound-DQ8asRmF.js";
import { t as pe } from "./useCountdownTicks-wUqv8bi8.js";
import { t as me } from "./finishedMatch-RHCyBnOf.js";
import { a as he, i as ge, n as _e, r as ve } from "./rotation3d-BkJgz-75.js";
function ye(e, t) {
  let n = [],
    r = 0;
  for (let i = 0; i < t && r < e.length; i++) {
    if (i === t - 1) {
      n.push(e.slice(r, r + 3));
      break;
    }
    e[r] === 10 ? (n.push([10]), (r += 1)) : (n.push(e.slice(r, r + 2)), (r += 2));
  }
  return n;
}
function be(e, t) {
  let n = [],
    r = 0;
  return (
    e.forEach((i, a) => {
      let o = a === r;
      o && i === 10
        ? (n.push(`X`), t && (r = a + 1))
        : !o && e[a - 1] + i === 10
          ? (n.push(`/`), t && (r = a + 1))
          : (n.push(i === 0 ? `-` : String(i)), !o && t && (r = a + 1));
    }),
    n
  );
}
function xe(e, t) {
  let n = ye(e, t),
    r = 0,
    i = !0,
    a = 0;
  return {
    frames: n.map((n, o) => {
      let s = o === t - 1,
        c;
      if (s) {
        let e = n[0] === 10 || (n[0] ?? 0) + (n[1] ?? 0) === 10;
        c = n.length === (e ? 3 : 2) ? n.reduce((e, t) => e + t, 0) : null;
      } else {
        let t = n[0] === 10,
          r = !t && n.length === 2 && n[0] + n[1] === 10,
          i = n.length,
          o = t ? 2 : +!!r,
          s = e.slice(a + i, a + i + o);
        ((c =
          (t || n.length === 2) && s.length === o
            ? n.reduce((e, t) => e + t, 0) + s.reduce((e, t) => e + t, 0)
            : null),
          (a += i));
      }
      return (
        c === null ? (i = !1) : i && (r += c),
        { rolls: n, marks: be(n, s), total: i && c !== null ? r : null }
      );
    }),
    total: r,
  };
}
var k = S(),
  A = { width: 240, height: 400 },
  Se = 178,
  j = { y: -4.6, h: 1.8, pitch: 0.13, focal: 560 },
  M = { y: c.headPin - 6.2, h: 1.5, pitch: 0.21, focal: 560 },
  N = 0.35;
function P(e, t, n, r) {
  let i = n - e.y,
    a = r - e.h,
    o = Math.cos(e.pitch),
    s = Math.sin(e.pitch),
    c = i * o - a * s,
    l = i * s + a * o,
    u = Math.max(N * 0.5, c);
  return { x: A.width / 2 + (e.focal * t) / u, y: Se - (e.focal * l) / u, depth: c };
}
function F(e, t) {
  return e.focal / Math.max(N, t);
}
function I(e, t, n) {
  let r = Math.max(0, Math.min(1, n));
  return {
    y: e.y + (t.y - e.y) * r,
    h: e.h + (t.h - e.h) * r,
    pitch: e.pitch + (t.pitch - e.pitch) * r,
    focal: e.focal + (t.focal - e.focal) * r,
  };
}
function Ce(e, t, n, r) {
  let { depth: i } = P(e, 0, n, r);
  return ((t - A.width / 2) * i) / e.focal;
}
function we(e, t, n, r) {
  let i = Math.cos(e.pitch),
    a = Math.sin(e.pitch),
    o = (t - A.width / 2) / e.focal,
    s = -(n - Se) / e.focal,
    c = i + s * a,
    l = -a + s * i,
    u = { x: o, y: c };
  if (l >= -1e-6) return { direction: u, point: null };
  let d = (r - e.h) / l;
  return { direction: u, point: { x: o * d, y: e.y + c * d } };
}
var Te = 6,
  Ee = 1.2,
  De = 90,
  Oe = { px: 14, ms: 35 },
  L = 220,
  R = { straight: 0.75, full: 2.6 },
  ke = 1.6,
  Ae = R.full / (L / 1e3),
  z = { min: 0.7, full: 3.6 },
  B = { min: 3.5, max: 10.5 },
  je = class {
    samples = [];
    turns = [];
    lastDirection = null;
    totalTurn = 0;
    anchor;
    constructor(e) {
      ((this.anchor = e), this.samples.push(e));
    }
    add(e) {
      this.samples.push(e);
      let t = Math.max(De, L) + 100;
      for (; this.samples.length > 2 && e.t - this.samples[0].t > t;) this.samples.shift();
      for (; this.turns.length > 0 && e.t - this.turns[0].t > t;) this.turns.shift();
      let n = e.x - this.anchor.x,
        r = e.y - this.anchor.y,
        i = Math.sqrt(n * n + r * r);
      if (i < Te) return;
      let a = { x: n / i, y: r / i };
      if (this.lastDirection) {
        let t = this.lastDirection.x * a.y - this.lastDirection.y * a.x,
          n = this.lastDirection.x * a.x + this.lastDirection.y * a.y,
          r = Math.atan2(t, n);
        Math.abs(r) > Ee
          ? (this.turns = [])
          : (this.turns.push({ t: e.t, angle: r }), (this.totalTurn += r));
      }
      ((this.lastDirection = a), (this.anchor = e));
    }
    get turned() {
      return this.totalTurn;
    }
    spinAt(e) {
      let t = 0;
      for (let n of this.turns) e - n.t <= L && (t += n.angle);
      let n = (Math.abs(t) - R.straight) / (R.full - R.straight);
      return n <= 0 ? 0 : Math.sign(t) * Math.min(1, n) ** ke;
    }
    release(e, t) {
      let n = this.samples.filter((t) => e - t.t <= De);
      if (n.length < 2) return null;
      let r = n[0],
        i = n[n.length - 1],
        a = Math.max(1, i.t - r.t) / 1e3,
        o = 0;
      for (let e = 1; e < n.length; e++) o += Math.hypot(n[e].x - n[e - 1].x, n[e].y - n[e - 1].y);
      let s = o / a / t,
        c = this.tangentFrom(n, i),
        l = i.x - c.x,
        u = i.y - c.y,
        d = Math.hypot(l, u);
      if (s < z.min || d < 1e-6 || u >= -d * 0.05) return null;
      let f = Math.min(1, (s - z.min) / (z.full - z.min));
      return {
        power: f,
        speed: B.min + f * (B.max - B.min),
        direction: { x: l / d, y: u / d },
        from: { x: c.x, y: c.y },
        spin: this.spinAt(e),
      };
    }
    tangentFrom(e, t) {
      for (let n = e.length - 2; n >= 0; n--) {
        let r = e[n];
        if (Math.hypot(t.x - r.x, t.y - r.y) >= Oe.px || t.t - r.t >= Oe.ms) return r;
      }
      return e[0];
    }
  },
  Me = new WeakMap();
function V(e) {
  let t = Me.get(e);
  if (!t) {
    t = e.createBuffer(1, e.sampleRate, e.sampleRate);
    let n = t.getChannelData(0);
    for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
    Me.set(e, t);
  }
  return t;
}
function Ne(e) {
  return (t, n, { start: r }) => {
    let i = t.createBufferSource();
    ((i.buffer = V(t)), (i.loop = !0));
    let a = t.createBiquadFilter();
    ((a.type = `lowpass`),
      a.frequency.setValueAtTime(140, r),
      a.frequency.linearRampToValueAtTime(260, r + e));
    let o = t.createGain();
    (o.gain.setValueAtTime(1e-4, r),
      o.gain.exponentialRampToValueAtTime(0.9, r + 0.15),
      o.gain.setValueAtTime(0.9, r + e - 0.1),
      o.gain.exponentialRampToValueAtTime(1e-4, r + e + 0.25),
      i.connect(a).connect(o).connect(n),
      i.start(r),
      i.stop(r + e + 0.3));
  };
}
var Pe = (e, t, { start: n, pitch: r }) => {
  let i = e.createOscillator();
  ((i.type = `sine`),
    i.frequency.setValueAtTime(110 * r, n),
    i.frequency.exponentialRampToValueAtTime(45 * r, n + 0.16));
  let a = e.createGain();
  (a.gain.setValueAtTime(1e-4, n),
    a.gain.exponentialRampToValueAtTime(0.85, n + 0.008),
    a.gain.exponentialRampToValueAtTime(1e-4, n + 0.22),
    i.connect(a).connect(t),
    i.start(n),
    i.stop(n + 0.25));
  let o = e.createBufferSource();
  o.buffer = V(e);
  let s = e.createBiquadFilter();
  ((s.type = `lowpass`), (s.frequency.value = 900 * r));
  let c = e.createGain();
  (c.gain.setValueAtTime(0.5, n),
    c.gain.exponentialRampToValueAtTime(1e-4, n + 0.07),
    o.connect(s).connect(c).connect(t),
    o.start(n, Math.random() * 0.8),
    o.stop(n + 0.1));
};
function Fe(e) {
  return (t, n, { start: r, pitch: i }) => {
    let a = t.createBufferSource();
    a.buffer = V(t);
    let o = t.createBiquadFilter();
    ((o.type = `bandpass`), (o.frequency.value = (e ? 1700 : 2400) * i), (o.Q.value = 1.6));
    let s = t.createGain();
    (s.gain.setValueAtTime(e ? 1.6 : 0.9, r),
      s.gain.exponentialRampToValueAtTime(1e-4, r + (e ? 0.09 : 0.05)),
      a.connect(o).connect(s).connect(n),
      a.start(r, Math.random() * 0.8),
      a.stop(r + 0.12));
    let c = t.createOscillator();
    ((c.type = `triangle`),
      c.frequency.setValueAtTime((e ? 420 : 620) * i, r),
      c.frequency.exponentialRampToValueAtTime((e ? 260 : 420) * i, r + 0.08));
    let l = t.createGain();
    (l.gain.setValueAtTime(e ? 0.55 : 0.35, r),
      l.gain.exponentialRampToValueAtTime(1e-4, r + 0.1),
      c.connect(l).connect(n),
      c.start(r),
      c.stop(r + 0.12));
  };
}
var Ie = Fe(!0),
  Le = Fe(!1),
  Re = { strike: D.win, spare: D.start, win: D.win, lose: D.lose, draw: D.draw, turn: fe },
  ze = { strike: `heavy`, spare: `place`, win: `win`, lose: `loss` },
  Be = 28;
function Ve(e) {
  let t = ae(Re, ze),
    n = (0, k.useRef)(0),
    r = (0, k.useCallback)((e) => {
      (E(Pe, { volume: 0.8, pitchJitter: 0.05 }), E(Ne(e), { volume: 0.7 }));
    }, []),
    i = (0, k.useCallback)((e) => {
      let t = performance.now();
      if (t - n.current < Be) return;
      n.current = t;
      let r = Math.min(1, e.strength / (e.kind === `ball-pin` ? 10 : 5));
      r < 0.04 || E(e.kind === `ball-pin` ? Ie : Le, { volume: 0.25 + r * 0.6, pitchJitter: 0.12 });
    }, []),
    a = (0, k.useCallback)(
      (e) => {
        e.strike ? t(`strike`, { volume: 0.5 }) : e.spare && t(`spare`, { volume: 0.5 });
      },
      [t],
    ),
    { matchStatus: o, winner: s, mySeat: c, roomId: l } = e,
    u = (0, k.useRef)(null);
  (0, k.useEffect)(() => {
    let e = u.current;
    ((u.current = { roomId: l, status: o }),
      e &&
        e.roomId === l &&
        (e.status !== `playing` ||
          (o !== `won` && o !== `draw`) ||
          t(o === `draw` ? `draw` : !c || s === c ? `win` : `lose`, { volume: 0.5, delay: 0.3 })));
  }, [o, c, t, l, s]);
  let d = e.isMyTurn,
    f = (0, k.useRef)(d);
  return (
    (0, k.useEffect)(() => {
      (d && !f.current && t(`turn`, { volume: 0.6, delay: 0.2, category: `game` }),
        (f.current = d));
    }, [d, t]),
    pe(d ? e.secondsLeft : null, 5),
    { onRollStart: r, onImpact: i, onRollEnd: a }
  );
}
var He = 0.22;
function Ue(e, t, n) {
  let i = Math.hypot(e, t);
  if (i < 1e-6) return { x: 0, y: 0, z: 0 };
  let a = He / r;
  return { x: -t * a + (e / i) * n, y: e * a + (t / i) * n, z: 0 };
}
var We = { height: A.height, minWidth: A.width, maxWidth: 800, backgroundColor: `#120d19` },
  Ge = 1183001,
  Ke = 657166,
  qe = 197125,
  Je = 16735912,
  Ye = 6219775,
  Xe = [14264422, 13935201, 13605980, 14462059],
  Ze = [15124889, 14795408, 14400392],
  Qe = [11962967, 11634003],
  $e = 3814214,
  et = 2498863,
  tt = 6116207,
  nt = 2758672,
  rt = 9326376,
  it = 16052196,
  at = 13156270,
  ot = 14169132,
  st = 3023920,
  ct = 0,
  lt = [16774056, 16777215, 10482687],
  H = {
    1: { base: 14701375, dark: 9316898, light: 16757664 },
    2: { base: 4161504, dark: 2047622, light: 11128063 },
    3: { base: 4632682, dark: 2253370, light: 11792580 },
    4: { base: 10116064, dark: 5385350, light: 14268671 },
  },
  U = [
    [0, 0.026],
    [0.02, 0.036],
    [0.06, 0.052],
    [0.11, 0.0605],
    [0.16, 0.055],
    [0.2, 0.042],
    [0.235, 0.028],
    [0.26, 0.022],
    [0.29, 0.025],
    [0.325, 0.032],
    [0.355, 0.029],
    [0.373, 0.018],
    [0.381, 0.004],
  ],
  ut = [
    [0.236, 0.249],
    [0.262, 0.274],
  ],
  W = 39,
  G = (c.halfWidth * 2) / W,
  K = c.halfWidth * 2 + c.gutterWidth * 2 + 0.11,
  q = -0.55,
  dt = 0.45,
  ft = 12,
  J = { y: c.headPin - 0.45, bottom: 0.66, top: 2.6, halfWidth: K * 1.5 },
  pt = `bowling-masking-unit`,
  mt = { halfWidth: 40, color: 1511711 },
  ht = 0.48,
  gt = { z: 1.35, height: 0.55 },
  Y = { width: 5, height: 7 },
  _t = [
    `01110 10001 10011 10101 11001 10001 01110`,
    `00100 01100 00100 00100 00100 00100 01110`,
    `01110 10001 00001 00010 00100 01000 11111`,
    `11110 00001 00001 01110 00001 00001 11110`,
    `00010 00110 01010 10010 11111 00010 00010`,
    `11111 10000 11110 00001 00001 10001 01110`,
    `00110 01000 10000 11110 10001 10001 01110`,
    `11111 00001 00010 00100 01000 01000 01000`,
    `01110 10001 10001 01110 10001 10001 01110`,
    `01110 10001 10001 01111 00001 00010 01100`,
  ].map((e) =>
    e.split(` `).flatMap((e, t) => [...e].flatMap((e, n) => (e === `1` ? [[n, t]] : []))),
  ),
  vt = { scale: 0.55, seconds: 0.9 },
  yt = 0.5,
  bt = 1.1,
  xt = 1.5,
  X = { x: 0, y: 0, z: 1 };
function St(e, t) {
  return (e * 7 + t * 3 + ((e * e) % 5)) % 4;
}
function Ct(e) {
  let t = Math.max(0, Math.min(1, e));
  return t * t * (3 - 2 * t);
}
var wt = class extends O.Scene {
    view = {
      rack: e,
      lastRoll: null,
      canThrow: !1,
      turnSeat: null,
      phase: `idle`,
      dimmed: !1,
      secondsLeft: null,
      oil: l,
    };
    oil = a(l);
    freshOil = a(l);
    handlers;
    g;
    back;
    front;
    maskingUnit;
    art;
    ready = !1;
    camera = j;
    seenSeq = null;
    roll = null;
    returnFrom = null;
    rackDrop = null;
    aimX = 0;
    gesture = null;
    held = null;
    pendingSince = null;
    now = 0;
    constructor(e, t) {
      (super(`BowlingScene`), (this.handlers = e), (this.art = t));
    }
    preload() {
      this.load.image(pt, this.art.background.maskingUnit);
    }
    setView(e) {
      (e.oil !== this.view.oil && (this.oil = a(e.oil) ?? this.freshOil), (this.view = e));
      let t = e.lastRoll?.seq ?? 0;
      (this.seenSeq === null
        ? (this.seenSeq = t)
        : t !== this.seenSeq &&
          ((this.seenSeq = t),
          (this.pendingSince = null),
          e.lastRoll?.shot && this.startRoll(e.lastRoll)),
        e.canThrow || this.dropBall());
    }
    create() {
      ((this.back = this.add.graphics()),
        (this.maskingUnit = this.add.image(0, 0, pt).setOrigin(0, 0)),
        (this.front = this.add.graphics()),
        (this.g = this.front),
        (this.ready = !0),
        this.input.on(O.Input.Events.POINTER_DOWN, (e) => this.pointerDown(e)));
    }
    update(e, t) {
      if (!this.ready) return;
      let n = Math.min(0.1, t / 1e3);
      ((this.now += n),
        this.pendingSince !== null &&
          this.now - this.pendingSince > 2 &&
          (this.pendingSince = null),
        this.advanceRoll(n),
        this.moveCamera(),
        this.fitStage(),
        this.draw());
    }
    canAim() {
      return this.view.canThrow && !this.roll && this.pendingSince === null;
    }
    ballOnScreen() {
      let e = P(this.camera, this.aimX, q, r);
      return { x: e.x, y: e.y, r: r * F(this.camera, e.depth) };
    }
    pointerDown(e) {
      if (!this.canAim() || this.gesture || e.y < A.height * dt) return;
      let t = e.event,
        n = `timeStamp` in t && t.timeStamp > 0 ? t.timeStamp : performance.now(),
        r = e.x + this.cameras.main.scrollX;
      (this.followFinger(r),
        (this.gesture = new je({ x: r, y: e.y, t: n })),
        (this.held = { x: r, y: e.y }),
        this.trackWindow());
    }
    releaseOrientation = null;
    untrack = null;
    trackWindow() {
      this.untrack?.();
      let e = (e) => {
          let t = typeof e.getCoalescedEvents == `function` ? e.getCoalescedEvents() : [];
          for (let n of t.length > 0 ? t : [e]) this.pointerMove(this.toStage(n), n.timeStamp);
        },
        t = (e) => this.pointerUp(this.toStage(e), e.timeStamp),
        n = () => this.dropBall();
      (window.addEventListener(`pointermove`, e),
        window.addEventListener(`pointerup`, t),
        window.addEventListener(`pointercancel`, n),
        (this.untrack = () => {
          (window.removeEventListener(`pointermove`, e),
            window.removeEventListener(`pointerup`, t),
            window.removeEventListener(`pointercancel`, n),
            (this.untrack = null));
        }),
        this.events.once(O.Scenes.Events.SHUTDOWN, () => this.untrack?.()));
    }
    toStage(e) {
      let t = this.game.canvas.getBoundingClientRect();
      return {
        x:
          ((e.clientX - t.left) * this.scale.width) / Math.max(1, t.width) +
          this.cameras.main.scrollX,
        y: ((e.clientY - t.top) * A.height) / Math.max(1, t.height),
      };
    }
    pointerMove(e, t) {
      this.gesture &&
        this.held &&
        (this.gesture.add({ x: e.x, y: e.y, t }), (this.held = e), this.followFinger(e.x));
    }
    followFinger(e) {
      this.setAim(Ce(this.camera, e, q, r));
    }
    dropBall() {
      ((this.gesture = null), (this.held = null), this.untrack?.());
    }
    pointerUp(e, t) {
      let n = this.gesture;
      if (!n || !this.held) return;
      (n.add({ x: e.x, y: e.y, t }), this.followFinger(e.x));
      let r = n.release(t, A.height);
      if (((this.releaseOrientation = Dt(n.turned)), this.dropBall(), r && this.canAim())) {
        this.pendingSince = this.now;
        let e = this.laneAim(r.from, r.direction);
        this.handlers.onThrow(h({ x: this.aimX, speed: r.speed, aim: e, spin: r.spin }));
      }
    }
    laneAim(e, t) {
      let n = we(this.camera, e.x, e.y, r).point,
        i = we(this.camera, e.x + t.x * ft, e.y + t.y * ft, r),
        a = n && i.point ? { x: i.point.x - n.x, y: i.point.y - n.y } : i.direction;
      return a.y <= 1e-6 ? Math.sign(a.x) * 10 : a.x / a.y;
    }
    setAim(e) {
      let t = c.halfWidth - r;
      this.aimX = Math.max(-t, Math.min(t, e));
    }
    startRoll(e) {
      if (!e.shot) return;
      let t = new n({ shot: e.shot, pins: e.before, oil: e.oil });
      ((this.roll = {
        record: e,
        sim: t,
        orientation: this.releaseOrientation ?? Z,
        startSlip: s(t.ball),
        clock: 0,
        slowUntil: null,
        decidedAt: null,
        settledAt: null,
        reported: !1,
      }),
        (this.rackDrop = null),
        (this.returnFrom = null),
        this.handlers.onRollStart(Math.min(6, c.headPin / e.shot.speed)));
    }
    advanceRoll(e) {
      let t = this.roll;
      if (!t) return;
      let { sim: r } = t,
        i = this.view.phase !== `roll`;
      if (!r.done) {
        let a = t.slowUntil !== null && r.time < t.slowUntil && !i;
        for (t.clock += e * (i ? 6 : a ? vt.scale : 1); !r.done && r.time + n.STEP <= t.clock;) {
          r.step();
          let e =
            (t.startSlip === 0 ? 0 : Math.min(1, Math.max(0, s(r.ball) / t.startSlip))) *
            (t.record.shot?.spin ?? 0) *
            Ae;
          t.orientation = ve(t.orientation, Ue(r.ball.vx, r.ball.vy, e), n.STEP);
          for (let e of r.events)
            (e.kind === `ball-pin` && t.slowUntil === null && (t.slowUntil = r.time + vt.seconds),
              this.handlers.onImpact(e));
          r.events = [];
        }
      }
      t.decidedAt === null &&
        r.ball.inPit &&
        r.standingCount() === t.record.after.length &&
        (t.decidedAt = r.time);
      let a = r.done || (t.decidedAt !== null && r.time >= t.decidedAt + 1.2);
      if (
        (t.settledAt === null && a && (t.settledAt = this.now),
        t.settledAt !== null && !t.reported && this.now - t.settledAt >= yt)
      ) {
        t.reported = !0;
        let { record: e } = t,
          n = e.before.length === 10;
        this.handlers.onRollEnd({
          seat: e.seat,
          knocked: e.knocked,
          strike: n && e.after.length === 0,
          spare: !n && e.after.length === 0,
          speedKmh: Math.round((e.shot?.speed ?? 0) * 3.6),
        });
      }
      t.reported && i && this.endRoll();
    }
    endRoll() {
      ((this.roll = null),
        (this.returnFrom = { camera: this.camera, at: this.now }),
        (this.rackDrop = { at: this.now }));
    }
    moveCamera() {
      let e = this.roll;
      if (e) {
        let t = e.sim.ball.y - (xt - j.y),
          n = I(j, M, (Math.max(j.y, Math.min(M.y, t)) - j.y) / (M.y - j.y));
        this.camera = I(this.camera, n, 0.18);
        return;
      }
      if (this.returnFrom) {
        let e = Ct((this.now - this.returnFrom.at) / bt);
        ((this.camera = I(this.returnFrom.camera, j, e)), e >= 1 && (this.returnFrom = null));
        return;
      }
      this.camera = j;
    }
    fitStage() {
      this.cameras.main.setScroll(Math.round((A.width - this.scale.width) / 2), 0);
    }
    draw() {
      (this.back.clear(), this.front.clear(), (this.g = this.back));
      let e = this.g,
        t = this.cameras.main.scrollX,
        n = this.scale.width;
      (e.fillStyle(Ge, 1), e.fillRect(t, 0, n, A.height), this.drawBackdrop());
      let r = [],
        i = [];
      (this.collectBodies(r, i),
        i.sort((e, t) => t.depth - e.depth).forEach((e) => e.draw()),
        this.drawFloor());
      for (let e of [-1, 1, 0]) this.drawLane(e * K, e !== 0);
      (this.placeMaskingUnit(),
        (this.g = this.front),
        this.drawThrowClock(),
        r.sort((e, t) => t.depth - e.depth).forEach((e) => e.draw()),
        this.drawHeldBall(),
        this.view.dimmed && (this.g.fillStyle(0, 0.4), this.g.fillRect(t, 0, n, A.height)));
    }
    polygon(e) {
      this.g.fillPoints(kt(e), !0);
    }
    quad(e, t, n, r, i, a, o = 1) {
      let s = this.camera.y + N + 0.05,
        c = Math.max(t, s);
      if (r <= c) return;
      let l = this.camera,
        u = P(l, e, c, i),
        d = P(l, n, c, i),
        f = P(l, n, r, i),
        p = P(l, e, r, i);
      (this.g.fillStyle(a, o), this.polygon([u, d, f, p]));
    }
    wall(e, t, n, r, i, a) {
      let o = this.camera,
        s = [P(o, e, n, r), P(o, t, n, r), P(o, t, n, i), P(o, e, n, i)];
      (this.g.fillStyle(a, 1), this.polygon(s));
    }
    drawBackdrop() {
      let e = J.halfWidth;
      (this.quad(-e, c.pitStart, e, c.pitEnd, -0.35, qe),
        this.wall(-e, e, c.pitEnd, -0.35, J.bottom + 0.4, Ke));
    }
    drawFloor() {
      let { halfWidth: e, color: t } = mt;
      (this.quad(-e, this.camera.y, -J.halfWidth, c.pitEnd, 0, t),
        this.quad(J.halfWidth, this.camera.y, e, c.pitEnd, 0, t));
    }
    placeMaskingUnit() {
      let e = this.camera,
        { y: t, bottom: n, top: r, halfWidth: i } = J,
        a = (n + r) / 2,
        o = P(e, -i, t, a),
        s = P(e, i, t, a),
        c = P(e, 0, t, r),
        l = P(e, 0, t, n);
      this.maskingUnit
        .setPosition(Math.round(o.x), Math.round(c.y))
        .setDisplaySize(Math.round(s.x - o.x), Math.round(l.y - c.y));
    }
    drawThrowClock() {
      let e = this.view.secondsLeft;
      if (e === null) return;
      let t = this.camera,
        n = P(t, 0, J.y, J.bottom + gt.z),
        r = Math.max(1, Math.round((F(t, n.depth) * gt.height) / Y.height)),
        i = String(e),
        a = i.length * (Y.width + 1) * r - r,
        o = Y.height * r,
        s = Math.round(n.x - a / 2),
        c = Math.round(n.y - o / 2),
        l = this.g,
        u = e <= 5;
      (u && Math.floor(this.now * 4) % 2 == 1) ||
        (l.fillStyle(u ? Je : Ye, 1),
        [...i].forEach((e, t) => {
          let n = s + t * (Y.width + 1) * r;
          _t[Number(e)]?.forEach(([e, t]) => l.fillRect(n + e * r, c + t * r, r, r));
        }));
    }
    drawOil(e, t, n) {
      let r = (2 * c.halfWidth) / 20,
        a = Math.max(1, Math.round(1 / i)),
        o = n ? 0.04 : 0.1;
      for (let n = 0; n < 32; n += a) {
        let s = Math.min(32, n + a);
        for (let a = 0; a < 20; a++) {
          let l = 0;
          for (let e = n; e < s; e++) l += t[e * 20 + a];
          let u = l / (s - n);
          if (u < 0.03) continue;
          let d = e - c.halfWidth + a * r;
          this.quad(d, n * i, d + r, s * i, 5e-4, 16777215, u * o);
        }
      }
    }
    drawLane(t, n) {
      let r = n ? ht : 1,
        i = (e) => (n ? jt(e, r) : e),
        a = c.halfWidth,
        o = this.camera.y + N;
      for (let e = 0; e < W; e += 3) {
        let n = t - a + e * G;
        this.quad(n, o, n + G * 3, 0, 0, i(Qe[(e / 3) % 2]));
      }
      ([
        [0, 4.6, Xe],
        [4.6, c.headPin - 1.2, Xe],
        [c.headPin - 1.2, c.pitStart, Ze],
      ].forEach(([e, n, r], o) => {
        for (let s = 0; s < W; s += 3) {
          let c = t - a + s * G,
            l = r[St(s / 3, o) % r.length];
          this.quad(c, e, c + G * 3, n, 0, i(l));
        }
      }),
        this.drawOil(t, n ? this.freshOil : (this.roll?.sim.oil ?? this.oil), n),
        this.quad(t - a, -0.02, t + a, 0.03, 0.001, i(nt)));
      for (let e of [3, 5, 8, 11, 14, 25, 28, 31, 34, 36]) {
        let n = t - a + (e + 0.5) * G;
        this.quad(n - 0.01, 2.1, n + 0.01, 2.14, 0.001, i(rt));
      }
      for (let e of [5, 10, 15, 20, 25, 30, 35]) {
        let n = t - a + (e - 0.5) * G,
          r = Math.abs(e - 20) * 0.03,
          o = P(this.camera, n, c.arrows + 0.42 - r, 0.001),
          s = P(this.camera, n - 0.022, c.arrows - r, 0.001),
          l = P(this.camera, n + 0.022, c.arrows - r, 0.001);
        (this.g.fillStyle(i(rt), 1), this.polygon([s, o, l]));
      }
      for (let n of e)
        this.quad(t + n.x - 0.015, n.y - 0.01, t + n.x + 0.015, n.y + 0.01, 0.001, i(12095068));
      let s = c.pitStart;
      for (let e of [-1, 1]) {
        let n = t + e * a,
          r = t + e * (a + c.gutterWidth),
          [l, u] = e < 0 ? [r, n] : [n, r];
        this.quad(l, o < 0 ? 0 : o, u, s, -0.05, i($e));
        let d = t + e * (a + c.gutterWidth * 0.5),
          [f, p] = [d - 0.05, d + 0.05];
        this.quad(f, 0, p, s, -0.049, i(et));
        let m = t + e * (a + c.gutterWidth),
          [h, g] = e < 0 ? [m - 0.055, m] : [m, m + 0.055];
        this.quad(h, o, g, c.pitStart, 0.02, i(tt));
      }
    }
    collectBodies(t, n) {
      let i = this.camera;
      for (let n of [-1, 1])
        for (let r of e) {
          let e = r.x + n * K,
            a = P(i, e, r.y, 0).depth;
          t.push({ depth: a, draw: () => this.drawPin(e, r.y, 0, X, ht) });
        }
      let a = this.roll;
      if (a) {
        for (let e of a.sim.pins) this.collectSimPin(e, t, n);
        let e = a.sim.ball,
          o = H[a.record.seat],
          s = r;
        (e.inGutter && !e.inPit && (s -= 0.05),
          e.inPit && (s -= Math.min(0.5, (e.y - c.pitStart) * 1.4)));
        let l = P(i, e.x, e.y, s).depth;
        (e.inPit ? n : t).push({
          depth: l,
          draw: () => this.drawBall(e.x, e.y, s, a.orientation, o),
        });
        return;
      }
      let o = this.rackDrop ? Ct((this.now - this.rackDrop.at) / 0.45) : 1;
      o >= 1 && (this.rackDrop = null);
      for (let e of this.view.rack) {
        let n = (1 - o) * 0.6,
          r = P(i, e.x, e.y, 0).depth;
        t.push({ depth: r, draw: () => this.drawPin(e.x, e.y, n, X, 1) });
      }
      if (this.view.turnSeat && !this.held) {
        let e = H[this.view.turnSeat],
          n = this.pendingSince === null ? q : Math.min(Tt, q + (this.now - this.pendingSince) * 6),
          a = P(i, this.aimX, n, r).depth;
        t.push({ depth: a, draw: () => this.drawBall(this.aimX, n, r, Z, e) });
      }
    }
    collectSimPin(e, t, n) {
      let r = this.camera,
        i = o(e),
        a = { x: e.ax, y: e.ay, z: e.az },
        s = i.z,
        l = e.py > c.pitStart;
      (e.out && !l && (s -= 0.05), l && (s -= Math.min(0.5, (e.py - c.pitStart) * 1.2)));
      let u = {
        depth: P(r, i.x + a.x * 0.15, i.y + a.y * 0.15, s).depth,
        draw: () => this.drawPin(i.x, i.y, s, a, 1),
      };
      (l ? n : t).push(u);
    }
    drawPin(e, t, n, r, i) {
      let a = this.camera,
        o = Math.sqrt(r.x * r.x + r.y * r.y),
        s = { x: e + r.x * 0.15, y: t + r.y * 0.15, z: n + r.z * 0.15 };
      if (s.y - a.y < 0.35 + 0.1) return;
      let c = { x: s.x, y: s.y - a.y, z: s.z - a.h },
        l = { x: r.y * c.z - r.z * c.y, y: r.z * c.x - r.x * c.z, z: r.x * c.y - r.y * c.x },
        u = Math.sqrt(l.x * l.x + l.y * l.y + l.z * l.z);
      (u < 1e-6 && ((l = { x: 1, y: 0, z: 0 }), (u = 1)),
        (l = { x: l.x / u, y: l.y / u, z: l.z / u }));
      let d = P(a, s.x + l.x * 0.05, s.y + l.y * 0.05, s.z + l.z * 0.05),
        f = P(a, s.x, s.y, s.z);
      d.x < f.x && (l = { x: -l.x, y: -l.y, z: -l.z });
      let m = (i, o) => P(a, e + r.x * i + l.x * o, t + r.y * i + l.y * o, n + r.z * i + l.z * o),
        h = U.map(([e, t]) => m(e, t)),
        g = U.map(([e, t]) => m(e, -t)).reverse(),
        _ = F(a, f.depth) * p,
        v = (e) => (i < 1 ? jt(e, i) : e);
      if (n > -0.02) {
        let e = P(a, s.x, s.y, 0),
          t = F(a, e.depth);
        (this.g.fillStyle(ct, 0.28),
          this.g.fillEllipse(
            Math.round(e.x),
            Math.round(e.y),
            Math.max(2, t * (0.13 + o * 0.2)),
            Math.max(1, t * 0.04),
          ));
      }
      if ((this.g.fillStyle(v(it), 1), this.polygon([...h, ...g]), _ >= 9)) {
        let e = U.map(([e, t]) => m(e, t * 0.3));
        (this.g.fillStyle(v(at), 1), this.polygon([...h, ...e.reverse()]));
      }
      if (_ >= 5) {
        this.g.fillStyle(v(ot), 1);
        for (let [e, t] of ut) {
          let n = At(e),
            r = At(t);
          this.polygon([m(e, -n), m(e, n), m(t, r), m(t, -r)]);
        }
      }
      _ >= 12 &&
        (this.g.lineStyle(1, st, i < 1 ? 0.5 : 0.9), this.g.strokePoints(kt([...h, ...g]), !0));
    }
    drawBall(e, t, n, i, a) {
      let o = this.camera;
      if (t - o.y < 0.35 + 0.1) return;
      let s = P(o, e, t, n),
        c = Math.max(1.5, r * F(o, s.depth));
      if (n > -0.02) {
        let n = P(o, e, t, 0);
        (this.g.fillStyle(ct, 0.3),
          this.g.fillEllipse(Math.round(n.x), Math.round(n.y), c * 2.1, Math.max(1, c * 0.5)));
      }
      this.paintBall(s.x, s.y, c, a);
      let l = Q({ x: -e, y: o.y - t, z: o.h - n });
      for (let a of Ot) {
        let s = _e(i, a),
          u = s.x * l.x + s.y * l.y + s.z * l.z;
        if (u < 0.25) continue;
        let d = P(o, e + s.x * r, t + s.y * r, n + s.z * r);
        (this.g.fillStyle(1313810, 1),
          this.g.fillCircle(Math.round(d.x), Math.round(d.y), Math.max(0.8, c * 0.16 * u)));
      }
    }
    paintBall(e, t, n, r) {
      let i = this.g;
      (i.fillStyle(r.dark, 1),
        i.fillCircle(Math.round(e), Math.round(t), n),
        i.fillStyle(r.base, 1),
        i.fillCircle(Math.round(e - n * 0.12), Math.round(t - n * 0.12), n * 0.8),
        i.fillStyle(r.light, 1),
        i.fillCircle(Math.round(e - n * 0.38), Math.round(t - n * 0.42), Math.max(1, n * 0.2)));
    }
    drawHeldBall() {
      if (!this.held || !this.gesture || !this.view.turnSeat) return;
      let e = this.ballOnScreen().r * 1.08,
        t = this.held.x,
        n = this.held.y - e * 0.6,
        r = this.gesture.spinAt(performance.now()),
        i = this.gesture.turned,
        a = H[this.view.turnSeat];
      this.paintBall(t, n, e, a);
      let o = this.g,
        s = Dt(i),
        { up: c, toward: l } = Et(this.camera);
      o.fillStyle(1313810, 1);
      for (let r of Ot) {
        let i = _e(s, r),
          a = i.x * l.x + i.y * l.y + i.z * l.z;
        if (a < 0.25) continue;
        let u = i.x * c.x + i.y * c.y + i.z * c.z;
        o.fillCircle(Math.round(t + i.x * e), Math.round(n - u * e), Math.max(1, e * 0.16 * a));
      }
      let u = Math.abs(r);
      if (u > 0.02) {
        let i = u >= 0.98;
        (o.lineStyle(2, i ? 16765514 : 16777215, i ? 1 : 0.85), o.beginPath());
        let a = -Math.PI / 2;
        (o.arc(t, n, e + 5, a, a + Math.sign(r) * u * Math.PI * 2, r < 0), o.strokePath());
      }
      if (u > 0.45) {
        let r = Math.round(u * 6);
        for (let a = 0; a < r; a++) {
          let s = i + (a * Math.PI * 2) / r,
            c = e + 7 + Math.sin(this.now * 11 + a) * 3,
            l = Math.round(t + Math.cos(s) * c),
            u = Math.round(n + Math.sin(s) * c);
          (o.fillStyle(lt[a % lt.length], 1),
            o.fillRect(l - 1, u, 3, 1),
            o.fillRect(l, u - 1, 1, 3));
        }
      }
    }
  },
  Tt = 0.2,
  Z = he({ x: 1, y: 0, z: 0 }, Math.atan2(q - j.y, j.h - r));
function Et(e) {
  let t = Math.cos(e.pitch),
    n = Math.sin(e.pitch);
  return { up: { x: 0, y: n, z: t }, toward: { x: 0, y: -t, z: n } };
}
function Dt(e) {
  let { toward: t } = Et(j);
  return ge(he(t, -e), Z);
}
var Ot = [
  Q({ x: 0, y: -0.38, z: 0.92 }),
  Q({ x: -0.2, y: 0.3, z: 0.93 }),
  Q({ x: 0.2, y: 0.3, z: 0.93 }),
];
function kt(e) {
  return e;
}
function Q(e) {
  let t = Math.sqrt(e.x * e.x + e.y * e.y + e.z * e.z) || 1;
  return { x: e.x / t, y: e.y / t, z: e.z / t };
}
function At(e) {
  for (let t = 1; t < U.length; t++) {
    let [n, r] = U[t],
      [i, a] = U[t - 1];
    if (e <= n) return a + ((r - a) * (e - i)) / (n - i);
  }
  return 0;
}
function jt(e, t) {
  let n = Math.round(((e >> 16) & 255) * t),
    r = Math.round(((e >> 8) & 255) * t),
    i = Math.round((e & 255) * t);
  return (n << 16) | (r << 8) | i;
}
var $ = C();
function Mt({ session: e }) {
  let { bowlers: t, settings: n, turnSeat: r, matchStatus: i } = e,
    a = i === `playing`,
    o = ue(e.players, e.matchStatus),
    s = v(),
    c = i === `waiting` ? [] : t.filter((e) => e.inGame);
  if (c.length === 0) return null;
  let l = Array.from({ length: n.frames }, (e, t) => t);
  return (0, $.jsx)(`div`, {
    className: `bw-sheet`,
    role: `table`,
    "aria-label": `Bảng điểm`,
    style: { "--bw-frames": n.frames },
    children: c.map((t) =>
      (0, $.jsx)(
        Nt,
        {
          bowler: t,
          frames: l,
          active: a && t.seat === r,
          me: t.sessionId === e.sessionId,
          awaySeconds: o[t.sessionId] ?? null,
          openCard: s({ sessionId: t.sessionId }),
        },
        t.seat,
      ),
    ),
  });
}
function Nt({ bowler: e, frames: t, active: n, me: r, awaySeconds: i, openCard: a }) {
  let o = t.length - 1;
  return (0, $.jsxs)(`div`, {
    className: `bw-row${n ? ` is-active` : ``}`,
    role: `row`,
    "data-away": i !== null || void 0,
    children: [
      (0, $.jsxs)(`span`, {
        className: `bw-name${r ? ` is-me` : ``}`,
        role: `rowheader`,
        children: [
          (0, $.jsx)(le, {
            name: e.name,
            onOpen: a,
            children: (0, $.jsx)(ie, {
              seed: e.avatar || e.sessionId,
              fallback: e.name.slice(0, 1).toUpperCase(),
              className: `bw-avatar bw-avatar--small`,
            }),
          }),
          (0, $.jsx)(`span`, { children: e.name }),
          i !== null &&
            (0, $.jsx)(`small`, {
              className: `bw-away`,
              "data-waiting": i.waiting || void 0,
              role: `status`,
              children: (0, $.jsx)(de, { away: i }),
            }),
        ],
      }),
      t.map((t) => {
        let n = e.score.frames[t],
          r = t === o ? 3 : 2,
          i = n?.marks ?? [],
          a = t !== o && i[0] === `X` ? [``, `X`] : i;
        return (0, $.jsxs)(
          `span`,
          {
            className: `bw-frame${t === o ? ` is-last` : ``}`,
            role: `cell`,
            children: [
              (0, $.jsx)(`span`, {
                className: `bw-marks`,
                children: Array.from({ length: r }, (e, t) =>
                  (0, $.jsx)(`b`, { "data-mark": a[t] ?? ``, children: a[t] ?? `` }, t),
                ),
              }),
              (0, $.jsx)(`span`, { className: `bw-total`, children: n?.total ?? `` }),
            ],
          },
          t,
        );
      }),
      (0, $.jsx)(`span`, { className: `bw-sum`, role: `cell`, children: e.score.total }),
    ],
  });
}
function Pt(e) {
  let t = `${e.speedKmh} km/h`;
  return e.strike
    ? { title: `STRIKE!`, detail: t }
    : e.spare
      ? { title: `SPARE!`, detail: t }
      : e.knocked === 0
        ? { title: `Trượt rồi…`, detail: t }
        : { title: `${e.knocked} pin`, detail: t };
}
var Ft = {
    MATCH_NOT_PLAYING: `Ván chưa bắt đầu.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật được giữa các ván.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng mới đổi được luật.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn ném.`,
    BALL_ROLLING: `Bóng đang lăn, chờ chút nhé.`,
    RANKED_RULES: `${w} chơi theo luật cố định.`,
  },
  It = [`idle`, `aim`, `roll`],
  Lt = [];
function Rt() {
  let e = ne({ gameId: `bowling`, rejectionText: Ft }),
    { state: n, send: r } = e,
    i = n?.frames ?? f.frames,
    a = n?.turnSeconds ?? f.turnSeconds,
    o = (0, k.useMemo)(() => ({ frames: i, turnSeconds: a }), [i, a]),
    s = n?.rack ?? ``,
    c = (0, k.useMemo)(() => t(s), [s]),
    l = n?.lastRoll ?? ``,
    p = (0, k.useMemo)(() => m(l), [l]),
    h = n?.players,
    { matchStatus: g, matchPlayers: _, knownPlayers: v } = e,
    y = (0, k.useMemo)(
      () =>
        me({
          matchStatus: g,
          players: e.players,
          matchPlayers: _,
          knownPlayers: v,
          state: { players: h },
        }).state.players,
      [v, h, _, g, e.players],
    ),
    b = (0, k.useMemo)(() => {
      let e = [];
      for (let [t, n] of Object.entries(y ?? {})) {
        let r = d(n.seat);
        if (!r) continue;
        let a = n.rolls ?? Lt;
        e.push({
          seat: r,
          sessionId: t,
          name: n.name,
          avatar: n.avatar,
          rolls: a,
          score: xe(a, i),
          inGame: n.inGame,
        });
      }
      return e.sort((e, t) => e.seat.localeCompare(t.seat));
    }, [i, y]),
    ee = (0, k.useCallback)((e) => r({ type: `THROW`, shot: e }), [r]),
    te = (0, k.useCallback)((e) => r({ type: `UPDATE_SETTINGS`, settings: e }), [r]),
    x = d(e.localPlayer?.seat),
    S = d(n?.turnSeat),
    C = It.find((e) => e === n?.phase) ?? `idle`,
    re = e.matchStatus === `playing`;
  return {
    ...e,
    settings: o,
    rack: c,
    lastRoll: p,
    oil: u(n?.oil),
    bowlers: b,
    phase: C,
    mySeat: x,
    turnSeat: S,
    turnName: b.find((e) => e.seat === S)?.name ?? null,
    isMyTurn: re && x !== null && x === S && C === `aim`,
    winner: d(n?.winner),
    secondsLeft: n && n.secondsLeft >= 0 ? n.secondsLeft : null,
    throwBall: ee,
    updateSettings: te,
  };
}
var zt = 2200;
function Bt(e) {
  let t = e.bowlers.filter((e) => e.inGame).sort((e, t) => t.score.total - e.score.total),
    n = (e) => t.find((t) => t.seat === e)?.score.total ?? 0,
    r = T({
      session: e,
      seats: t.map((e) => e.seat),
      keepOrder: !0,
      winner: e.winner,
      mySeat: e.mySeat,
      detail: (e) => `${n(e)} điểm`,
    }),
    i = t.length === 1,
    a = t[0]?.score.total ?? 0;
  return {
    ...r,
    ...(i ? { headline: `${a} điểm`, outcome: void 0 } : {}),
    entries: r.entries.map((n, r) => {
      let o = t[r];
      return !i && (e.winner || o?.score.total === a) ? n : { ...n, nameMark: void 0 };
    }),
  };
}
function Vt(e) {
  return e.isMyTurn
    ? e.secondsLeft === null
      ? `Tới lượt bạn ném`
      : `Tới lượt bạn ném, còn ${e.secondsLeft} giây`
    : e.phase === `roll`
      ? `Bóng đang lăn…`
      : `Lượt ném của ${e.turnName ?? `-`}`;
}
function Ht({ player: t, onHome: n, onFindMatch: r }) {
  let i = Rt(),
    a = Ve(i),
    {
      showResult: o,
      showLobby: s,
      peeking: c,
      covered: u,
      dismissResult: d,
      peek: f,
      showResultAgain: p,
    } = ce(i, { delayMs: zt }),
    m = (0, k.useMemo)(() => me(i), [i]),
    h = re(`bowling`, `background`, _, i.art),
    v = (0, k.useMemo)(() => ({ background: h }), [h]),
    ne = (0, k.useCallback)((e) => new wt(e, v), [v]),
    [S, C] = (0, k.useState)(null);
  (0, k.useEffect)(() => {
    if (!S) return;
    let e = window.setTimeout(() => C(null), zt);
    return () => window.clearTimeout(e);
  }, [S]);
  let { onRollEnd: w } = a,
    T = (0, k.useCallback)(
      (e) => {
        (w(e), C({ ...e, id: performance.now() }));
      },
      [w],
    ),
    E = i.matchStatus === `won` || i.matchStatus === `draw`,
    D = i.matchStatus === `playing` || (E && !s),
    ie = (0, k.useMemo)(
      () => ({
        rack: D ? i.rack : e,
        lastRoll: D ? i.lastRoll : null,
        canThrow: i.isMyTurn,
        turnSeat: i.matchStatus === `playing` ? i.turnSeat : null,
        phase: D ? i.phase : `idle`,
        dimmed: u,
        secondsLeft: i.matchStatus === `playing` && i.phase === `aim` ? i.secondsLeft : null,
        oil: D ? i.oil : l,
      }),
      [
        u,
        D,
        i.oil,
        i.secondsLeft,
        i.isMyTurn,
        i.lastRoll,
        i.matchStatus,
        i.phase,
        i.rack,
        i.turnSeat,
      ],
    ),
    ae = (0, k.useMemo)(
      () => ({
        onThrow: i.throwBall,
        onRollStart: a.onRollStart,
        onImpact: a.onImpact,
        onRollEnd: T,
      }),
      [T, i.throwBall, a.onImpact, a.onRollStart],
    ),
    O = S ? Pt(S) : null;
  return (0, $.jsx)(b, {
    session: i,
    player: t,
    onHome: n,
    dockRoomButtons: i.isSpectator,
    ...(r ? { onFindMatch: r } : {}),
    playStatus: Vt(i),
    rosterInCanvas: !0,
    settings: (0, $.jsx)(g, { session: i }),
    canvas: (0, $.jsxs)(`div`, {
      className: `bowling-theme bw-stage`,
      children: [
        (0, $.jsx)(se, {
          createScene: ne,
          handlers: ae,
          view: ie,
          size: We,
          className: `bw-canvas`,
          label: `Đường lăn bowling`,
        }),
        (0, $.jsxs)(`div`, {
          className: `bw-overlays`,
          children: [
            !o &&
              D &&
              (0, $.jsx)(`div`, {
                className: `bw-top${c ? ` bw-top--centered` : ``}`,
                children: (0, $.jsx)(Mt, { session: m }),
              }),
            o &&
              (0, $.jsx)(y, {
                result: Bt(i),
                onNext: d,
                onViewBoard: f,
                viewBoardLabel: `Xem bảng điểm`,
              }),
            c && (0, $.jsx)(ee, { onClick: p }),
            s &&
              (0, $.jsx)(oe, {
                session: i,
                ...(r
                  ? {
                      onFindMatch: () => {
                        (i.leave(), r(`bowling`));
                      },
                    }
                  : {}),
              }),
            O &&
              S &&
              (0, $.jsxs)(
                `div`,
                {
                  className: `bw-banner${S.strike || S.spare ? ` is-mark` : ``}`,
                  "aria-live": `polite`,
                  children: [
                    (0, $.jsx)(`strong`, { children: O.title }),
                    (0, $.jsx)(`small`, { children: O.detail }),
                  ],
                },
                S.id,
              ),
            i.isSpectator &&
              (0, $.jsx)(x, { className: `bw-bottom`, children: (0, $.jsx)(te, { session: i }) }),
          ],
        }),
      ],
    }),
  });
}
export { Ht as default };
