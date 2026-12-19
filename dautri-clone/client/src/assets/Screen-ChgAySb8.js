import { $r as e, Jr as t, Qr as n, Xr as r, ei as i, st as a } from "./dist-BHXiPZMe.js";
import { Ct as o } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as s,
  T as c,
  i as l,
  n as u,
  o as d,
  r as f,
  t as p,
  w as m,
} from "./useGameSession-BmMjMxGP.js";
import {
  _ as h,
  a as g,
  d as _,
  g as v,
  h as ee,
  i as y,
  m as te,
  n as ne,
  o as re,
  p as ie,
  r as b,
  s as x,
  u as S,
  v as C,
  x as w,
  y as T,
} from "./art-yYAmXwhQ.js";
import { t as ae } from "./react-Cvdyeg_0.js";
import { a as E, c as D } from "./Icon-CZ0agIQm.js";
import { t as oe } from "./jsx-runtime-NZYk81nU.js";
import { n as se } from "./artPacks-D-YXwl1A.js";
import { t as ce } from "./matchResult-htm9Q0XS.js";
import {
  At as le,
  Lt as ue,
  On as O,
  at as de,
  en as k,
  gn as fe,
  q as pe,
  st as A,
} from "./index-CZ_B3WAM.js";
import { t as me } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as j } from "./phaser.esm-CTbIuaw5.js";
import { t as he } from "./PhaserCanvas-Kxp5X29a.js";
import { t as ge } from "./useOverlayInsets-K-HKllx1.js";
import { t as _e } from "./useResultPanel-DC9PQ5a_.js";
import { t as ve } from "./SeatAvatarButton-CyJy5GvZ.js";
/* empty css                 */ import { r as ye, t as be } from "./useAwaySeconds-BYcLI_30.js";
import { t as M } from "./fonts-CL3vIUaA.js";
import { n as xe } from "./sceneFx-CLnYWPzj.js";
import { t as N } from "./turnSound-DQ8asRmF.js";
import { t as Se } from "./useCountdownTicks-wUqv8bi8.js";
import { a as P, c as F, d as I, n as L, o as Ce, r as we, u as R } from "./synthKit-BOeSF1tX.js";
/* empty css                    */ import { t as Te } from "./finishedMatch-RHCyBnOf.js";
import { t as Ee } from "./useElementSize-DP6gf3lu.js";
import { t as De } from "./musicLoop-DlZhHqWx.js";
import { t as Oe } from "./screenShake-Beo0oKDx.js";
import { t as ke } from "./undo-pixel-DED6MFiM.js";
import { n as z, r as Ae, t as je } from "./CarcassonneGuide-CxZ-BkUK.js";
import { n as B, t as Me } from "./bot-remove-Ck0P3hOJ.js";
import { t as Ne } from "./SeatMenu-t-WeDp9k.js";
import { t as Pe } from "./useLiveSelection-A0z67N0z.js";
import { r as Fe } from "./textFx-u_Pofox8.js";
import { n as V, r as H, t as Ie } from "./eventPlayer-CKDyjOyb.js";
var U = ae(),
  Le = (e) => `lanh-dia ${e}`,
  W = oe();
function Re({ seat: e, lying: t = !1 }) {
  return (0, W.jsx)(`span`, {
    className: `carc-meeple-icon`,
    "data-lying": t || void 0,
    style: { "--row": x(e), backgroundImage: `url("${b}")` },
    "aria-hidden": `true`,
  });
}
function ze(e) {
  let [t, n] = (0, U.useState)(null),
    r = (0, U.useRef)(e);
  return (
    (0, U.useEffect)(() => {
      if (e === r.current) return;
      (n(e > r.current ? `up` : `down`), (r.current = e));
      let t = setTimeout(() => n(null), 420);
      return () => clearTimeout(t);
    }, [e]),
    t
  );
}
function Be({
  session: e,
  seat: t,
  score: n,
  meeples: r,
  side: i,
  end: a,
  bubble: o,
  awaySeconds: c,
  slotRef: l,
}) {
  let u = ze(n),
    d = ze(r),
    f = e.players.find((e) => e.seat === t.seat) ?? null,
    p = e.matchStatus === `playing` && e.turnSeat === t.seat,
    m = p ? e.turnSecondsLeft : null,
    h = e.settings.turnSeconds || 60,
    _ = m === null ? 0 : Math.max(0, (m - 1) / h),
    v = c !== null,
    ee = s();
  return (0, W.jsxs)(`div`, {
    ref: l,
    className: `carc-seat seat-card-slot${a ? ` seat-card-slot--end` : ``}`,
    style: { "--seat-color": g[t.seat].body },
    "data-turn": p || void 0,
    "data-you": t.isMe || void 0,
    "data-gone": t.gone || void 0,
    "data-bump": u ?? void 0,
    title: t.name,
    children: [
      (0, W.jsx)(ve, {
        name: t.name,
        onOpen: f && !t.gone ? ee(f) : null,
        children: (0, W.jsx)(fe, {
          className: `carc-seat-avatar`,
          seed: f?.avatar ?? (t.bot ? Le(t.name) : ``),
          fallback: t.name.charAt(0).toUpperCase(),
        }),
      }),
      (0, W.jsx)(`strong`, { className: `carc-seat-name`, children: t.name }),
      t.gone
        ? (0, W.jsx)(`span`, { className: `carc-seat-note`, children: `Đã rời bàn` })
        : v
          ? (0, W.jsx)(`span`, {
              className: `carc-seat-note`,
              "data-away": !0,
              "data-waiting": c.waiting || void 0,
              role: `status`,
              children: be(c),
            })
          : (0, W.jsx)(`span`, {
              className: `carc-stat`,
              "data-bump": d ?? void 0,
              "aria-label": `Còn ${r} dân làng`,
              children: Array.from({ length: i ? 7 : r }, (e, n) =>
                (0, W.jsx)(
                  `span`,
                  {
                    className: `carc-meeple-slot`,
                    "data-out": n >= r || void 0,
                    children: (0, W.jsx)(Re, { seat: t.seat }),
                  },
                  n,
                ),
              ),
            }),
      (0, W.jsx)(`strong`, {
        className: `carc-score`,
        "data-bump": u ?? void 0,
        "aria-label": `${n} điểm`,
        children: n,
      }),
      m !== null &&
        (0, W.jsx)(`span`, {
          className: `carc-seat-timer`,
          "aria-hidden": `true`,
          children: (0, W.jsx)(
            `span`,
            {
              className: `carc-seat-timer-fill`,
              "data-urgent": m <= 5 || void 0,
              style: { transform: `scaleX(${_})` },
            },
            e.step.seq,
          ),
        }),
      o &&
        (0, W.jsx)(
          `p`,
          {
            className: `seat-card-bubble`,
            "aria-live": `polite`,
            "aria-label": `${t.name}: ${o.text}`,
            children: (0, W.jsx)(le, { text: o.text, big: !0 }),
          },
          o.id,
        ),
    ],
  });
}
function Ve({ session: e, side: t, bubbles: n, shown: r, onCover: i, onAnchors: a, dimmed: o }) {
  let s = ye(e.players, e.matchStatus),
    c = (0, U.useRef)(null),
    l = (0, U.useRef)(new Map()),
    u = e.seats.map((e) => e.seat).join(`,`);
  return (
    (0, U.useLayoutEffect)(() => {
      let e = c.current,
        n = e?.offsetParent;
      if (!e || !n) return;
      let r = () => {
        i(
          t
            ? { top: 0, left: Math.round(e.offsetLeft + e.offsetWidth) }
            : { top: Math.round(e.offsetTop + e.offsetHeight), left: 0 },
        );
        let r = n.getBoundingClientRect(),
          o = {};
        for (let [e, t] of l.current) {
          let n = t.getBoundingClientRect();
          o[e] = { x: n.left + n.width / 2 - r.left, y: n.top + n.height / 2 - r.top };
        }
        a(o);
      };
      r();
      let o = typeof ResizeObserver > `u` ? null : new ResizeObserver(r);
      return (
        o?.observe(e),
        o?.observe(n),
        () => {
          (o?.disconnect(), i({ top: 0, left: 0 }));
        }
      );
    }, [a, i, u, t]),
    (0, W.jsx)(`div`, {
      ref: c,
      className: `carc-hud`,
      "data-side": t || void 0,
      "data-dimmed": o || void 0,
      children: e.seats.map((i, a) => {
        let o = e.players.find((e) => e.seat === i.seat)?.sessionId;
        return (0, W.jsx)(
          Be,
          {
            session: e,
            seat: i,
            score: r?.scores[i.seat] ?? i.score,
            meeples: r?.meeples[i.seat] ?? i.meeples,
            side: t,
            end: !t && a >= e.seats.length / 2,
            slotRef: (e) => {
              e ? l.current.set(i.seat, e) : l.current.delete(i.seat);
            },
            bubble: o ? (n?.[o] ?? null) : null,
            awaySeconds: o ? (s[o] ?? null) : null,
          },
          i.seat,
        );
      }),
    })
  );
}
function He(e) {
  let t = (t) => e.seats.find((e) => e.seat === t)?.score ?? 0,
    n = [...e.seats].sort((e, n) => t(n.seat) - t(e.seat)).map((e) => e.seat),
    r = (e.state?.winner ?? ``).split(`,`).filter(Boolean);
  return ce({
    session: e,
    seats: n,
    keepOrder: !0,
    winner: r.length === 1 ? r[0] : null,
    mySeat: e.mySeat,
    reason: e.state?.endReason || `Kết thúc ván`,
    standIn: (t) => {
      let n = e.seats.find((e) => e.seat === t);
      return n ? { name: n.name, avatar: n.bot ? Le(n.name) : `` } : null;
    },
    detail: (e) => `${t(e)} điểm`,
  });
}
function Ue({
  session: e,
  mode: t,
  busy: n,
  canTurn: r,
  canPlace: i,
  canMeeple: a,
  onDraw: o,
  onTurn: s,
  onPlace: c,
  onMeeple: l,
  onSkip: u,
}) {
  if (t === `draw`)
    return (0, W.jsx)(`div`, {
      className: `carc-actions`,
      children: (0, W.jsx)(`button`, {
        type: `button`,
        className: `btn btn--primary game-btn`,
        onClick: o,
        disabled: n,
        children: `Rút thẻ`,
      }),
    });
  if (t === `place`)
    return (0, W.jsxs)(`div`, {
      className: `carc-actions`,
      children: [
        (0, W.jsxs)(`button`, {
          type: `button`,
          className: `btn game-btn`,
          onClick: s,
          disabled: n || !r,
          children: [
            (0, W.jsx)(`span`, {
              className: `carc-turn-icon`,
              children: (0, W.jsx)(D, { src: ke, size: 16 }),
            }),
            `Xoay`,
          ],
        }),
        (0, W.jsxs)(`button`, {
          type: `button`,
          className: `btn btn--primary game-btn`,
          onClick: c,
          disabled: n || !i,
          children: [(0, W.jsx)(E, { src: O, width: 14, height: 12, pixelated: !0 }), `Đặt thẻ`],
        }),
      ],
    });
  if (t === `meeple`)
    return (0, W.jsxs)(`div`, {
      className: `carc-actions`,
      children: [
        (0, W.jsxs)(`button`, {
          type: `button`,
          className: `btn game-btn carc-skip`,
          onClick: u,
          disabled: n,
          children: [(0, W.jsx)(E, { src: ue, size: 12, pixelated: !0 }), `Không đặt`],
        }),
        (0, W.jsxs)(`button`, {
          type: `button`,
          className: `btn btn--primary game-btn`,
          onClick: l,
          disabled: n || !a,
          children: [
            (0, W.jsx)(E, { src: O, width: 14, height: 12, pixelated: !0 }),
            `Đặt dân làng`,
          ],
        }),
      ],
    });
  let d = e.seats.find((t) => t.seat === e.turnSeat)?.name ?? ``;
  return e.matchStatus !== `playing` || !d || e.phase === `draw`
    ? null
    : (0, W.jsx)(`div`, {
        className: `carc-actions`,
        children: (0, W.jsx)(`span`, {
          className: `carc-watch`,
          children: e.phase === `meeple` ? `${d} đang chọn dân làng` : `${d} đang đặt thẻ`,
        }),
      });
}
var G = {
    D2: 73.42,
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
    B4: 493.88,
    C5: 523.25,
    D5: 587.33,
  },
  We = [
    { root: G.D2, fifth: G.A2, tones: [G.D3, G.F3, G.A3, G.D4] },
    { root: G.C3, fifth: G.G2, tones: [G.C4, G.E4, G.G4, G.C5] },
    { root: G.F2, fifth: G.C3, tones: [G.F3, G.A3, G.C4, G.F4] },
    { root: G.C3, fifth: G.G2, tones: [G.C4, G.E4, G.G4, G.C5] },
    { root: G.D2, fifth: G.A2, tones: [G.D3, G.F3, G.A3, G.D4] },
    { root: G.A2, fifth: G.E3, tones: [G.A3, G.C4, G.E4, G.A4] },
    { root: G.G2, fifth: G.D3, tones: [G.G3, G.B3, G.D4, G.G4] },
    { root: G.D2, fifth: G.A2, tones: [G.D3, G.F3, G.A3, G.D4] },
  ],
  Ge = 6,
  Ke = (e) => We.flatMap((t) => Array.from({ length: Ge }, (n, r) => e(t, r))),
  qe = (e) => Array.from({ length: We.length * Ge }, (t, n) => +(e[n % e.length] === `x`)),
  Je = [
    [G.A4, 0, G.D5, 0, G.C5, G.A4],
    [G.G4, 0, G.E4, 0, G.G4, 0],
    [G.C5, 0, G.A4, 0, G.F4, G.G4],
    [G.E4, 0, G.G4, 0, 0, 0],
    [G.D5, 0, G.C5, G.A4, 0, G.F4],
    [G.E4, 0, G.A4, 0, G.C5, 0],
    [G.B4, 0, G.D5, 0, G.B4, G.G4],
    [G.A4, 0, 0, G.D4, 0, 0],
  ].flat(),
  Ye = {
    bpm: 84,
    stepsPerBeat: 2,
    voices: [
      {
        layer: 0,
        sound: `triangle`,
        length: 3,
        level: 0.36,
        steps: Ke((e, t) => (t === 0 ? e.root : t === 3 ? e.fifth : 0)),
      },
      {
        layer: 0,
        sound: `sine`,
        length: 6,
        level: 0.06,
        steps: Ke((e, t) => (t === 0 ? e.tones[2] : 0)),
      },
      {
        layer: 0,
        sound: `triangle`,
        length: 1,
        level: 0.09,
        steps: Ke((e, t) => e.tones[[0, 1, 2, 3, 2, 1][t]]),
      },
      { layer: 1, sound: `sine`, length: 2, level: 0.12, steps: Je },
      { layer: 1, sound: `square`, length: 2, level: 0.01, steps: Je },
      { layer: 2, sound: `kick`, length: 1, level: 0.36, steps: qe(`x.....`) },
      { layer: 2, sound: `snare`, length: 1, level: 0.05, steps: qe(`..x.x.`) },
      { layer: 2, sound: `hat`, length: 1, level: 0.03, steps: qe(`.x.x.x`) },
    ],
    layers: [
      [0.2, 0.5],
      [0.65, 0.95],
    ],
    level: 0.18,
  };
function Xe(e, t) {
  return Math.max(0, Math.min(1, 1 - e / Math.max(1, t)));
}
var K = 64,
  Ze = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float uTime;
uniform vec2 uOrigin;
uniform vec2 uSize;
uniform vec4 uBounds;
uniform vec3 uMist;
uniform float uTile;
varying vec2 outTexCoord;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.0, 9.0);
    a *= 0.5;
  }
  return v;
}

void main() {
  // WebGL texture coordinates start at the bottom left.
  vec2 w = uOrigin + vec2(outTexCoord.x, 1.0 - outTexCoord.y) * uSize;
  w = floor(w / 2.0) * 2.0;

  float cloud = fbm((w - vec2(7.0, 3.0) * uTime) / (uTile * 2.6));
  float shadow = smoothstep(0.55, 0.7, cloud) * 0.2;

  // Banks: how far past the board, with the edge pushed in and out by slow noise.
  vec2 outside = max(max(uBounds.xy - w, w - uBounds.zw), 0.0);
  float edge = (fbm(w / (uTile * 2.2) + vec2(0.0, uTime * 0.015)) - 0.5) * uTile * 3.0;
  float far = smoothstep(uTile * 1.3, uTile * 5.5, length(outside) + edge);
  float banks = fbm((w - vec2(3.0, -1.0) * uTime) / (uTile * 3.0));
  // Wisps: finer, faster, stretched along the wind.
  float wisps = fbm((w * vec2(0.55, 1.5) + vec2(-10.0, 3.0) * uTime) / (uTile * 0.9));
  float mist = far * (0.3 + 0.55 * banks) + far * smoothstep(0.5, 0.75, wisps) * 0.25;
  // A thin drift of haze over the board now and then.
  float haze = smoothstep(0.66, 0.82, fbm((w - vec2(5.0, 2.0) * uTime) / (uTile * 4.0) + 31.0));
  mist = max(mist, haze * 0.12 * (1.0 - far));
  mist = clamp(mist, 0.0, 0.7);

  // Dithered levels, in the same 2-pixel blocks as the rest.
  vec2 cell = floor(w / 2.0);
  float bayer = fract(dot(mod(cell, 2.0), vec2(0.5, 0.75)) + 0.25 * fract(dot(mod(floor(cell / 2.0), 2.0), vec2(0.5, 0.75))));
  float level = mist * 8.0;
  mist = (floor(level) + step(bayer, fract(level))) / 8.0;

  vec3 tone = mix(uMist * vec3(1.04, 1.0, 0.94), uMist * vec3(0.92, 0.98, 1.1), smoothstep(0.2, 0.6, mist));
  float alpha = 1.0 - (1.0 - shadow) * (1.0 - mist);
  gl_FragColor = vec4(tone * mist, alpha);
}
`,
  Qe = [
    [`X.....X`, `.X...X.`, `..X.X..`, `...X...`],
    [`...X...`, `.XX.XX.`, `X..X..X`, `.......`],
  ],
  $e = [16774816, 16777215, 11065599, 16759e3],
  et = 26,
  tt = 3,
  nt = class {
    scene;
    host;
    weather = null;
    life;
    time = 0;
    bounds = [0, 0, K, K];
    butterflies = 0;
    constructor(e, t, n, r, i) {
      ((this.scene = e), (this.host = t));
      let a = j.Display.Color.ValueToColor(i),
        o = [a.redGL, a.greenGL, a.blueGL].map((e) => e * 0.4 + 0.78 * 0.6);
      (e.game.renderer.type === j.WEBGL &&
        ((this.weather = e.add
          .shader(
            {
              name: `carc-weather`,
              fragmentSource: Ze,
              setupUniforms: (e) => {
                (e(`uTime`, this.time),
                  e(`uOrigin`, [this.weather.x, this.weather.y]),
                  e(`uSize`, [this.weather.width, this.weather.height]),
                  e(`uBounds`, this.bounds),
                  e(`uMist`, o),
                  e(`uTile`, K));
              },
            },
            0,
            0,
            1,
            1,
          )
          .setOrigin(0)),
        n.addAt(this.weather, n.getIndex(r) + 1)),
        (this.life = e.add.container(0, 0)),
        n.add(this.life),
        this.makeTextures(),
        this.later(4e3, 9e3, () => this.flock()),
        this.later(1500, 4e3, () => this.butterfly()));
    }
    update(e) {
      k() || (this.time += e / 1e3);
      let t = this.host.board(),
        n = t.length ? t.map((e) => e.x) : [0],
        r = t.length ? t.map((e) => e.y) : [0],
        i = [
          Math.min(...n) * K,
          Math.min(...r) * K,
          (Math.max(...n) + 1) * K,
          (Math.max(...r) + 1) * K,
        ],
        a = Math.min(1, e / 600);
      if (((this.bounds = this.bounds.map((e, t) => e + (i[t] - e) * a)), this.weather)) {
        let e = this.host.visibleWorld(),
          t = Math.floor(e.left) - 2,
          n = Math.floor(e.top) - 2;
        this.weather
          .setPosition(t, n)
          .setSize(Math.ceil(e.right - t) + 4, Math.ceil(e.bottom - n) + 4);
      }
    }
    later(e, t, n) {
      this.scene.time.delayedCall(j.Math.Between(e, t), () => {
        (n(), this.later(e, t, n));
      });
    }
    makeTextures() {
      Qe.forEach((e, t) => {
        let n = `carc-bird-${t}`;
        if (this.scene.textures.exists(n)) return;
        let r = this.scene.textures.createCanvas(n, e[0].length, e.length);
        r &&
          ((r.context.fillStyle = `#ffffff`),
          e.forEach((e, t) =>
            [...e].forEach((e, n) => e === `X` && r.context.fillRect(n, t, 1, 1)),
          ),
          r.refresh());
      });
    }
    flock() {
      if (k() || !this.host.board().length) return;
      let e = this.host.visibleWorld(),
        t = e.right - e.left,
        n = e.bottom - e.top,
        r = Math.random() < 0.5,
        i = { x: r ? e.left - 40 : e.right + 40, y: e.top + n * (0.15 + Math.random() * 0.7) },
        a = { x: r ? e.right + 40 : e.left - 40, y: i.y + (Math.random() - 0.5) * n * 0.6 },
        o = Math.hypot(a.x - i.x, a.y - i.y),
        s = { x: (a.x - i.x) / o, y: (a.y - i.y) / o },
        c = { x: -s.y, y: s.x },
        l = Math.atan2(s.y, s.x) - Math.PI / 2,
        u = ((o + t * 0.1) / et) * 1e3,
        d = j.Math.Between(3, 5);
      for (let e = 0; e < d; e++) {
        let t = Math.ceil(e / 2),
          n = e === 0 ? 0 : e % 2 ? 1 : -1,
          r = { x: -s.x * t * 8 + c.x * n * t * 7, y: -s.y * t * 8 + c.y * n * t * 7 },
          o = Math.random() * 400,
          d = this.scene.add.image(0, 0, `carc-bird-0`).setTint(0).setAlpha(0.18).setRotation(l),
          f = this.scene.add
            .image(0, 0, `carc-bird-0`)
            .setTint(1709072)
            .setAlpha(0.9)
            .setRotation(l);
        (this.life.addAt(d, 0), this.life.add(f));
        let p = { t: 0 };
        this.scene.tweens.add({
          targets: p,
          t: 1,
          duration: u,
          onUpdate: (e) => {
            let t = i.x + (a.x - i.x) * p.t + r.x,
              n = i.y + (a.y - i.y) * p.t + r.y;
            (f.setPosition(Math.round(t), Math.round(n)),
              d.setPosition(Math.round(t + 10), Math.round(n + 18)));
            let s = e.elapsed + o,
              c =
                Math.floor(s / 1600) % 3 == 2
                  ? `carc-bird-0`
                  : `carc-bird-${Math.floor(s / 170) % 2}`;
            (f.setTexture(c), d.setTexture(c));
          },
          onComplete: () => {
            (f.destroy(), d.destroy());
          },
        });
      }
    }
    butterfly() {
      if (k() || this.butterflies >= tt) return;
      let e = this.host.visibleWorld(),
        t = this.host
          .board()
          .flatMap((t) =>
            t.x * K + K < e.left || t.x * K > e.right || t.y * K + K < e.top || t.y * K > e.bottom
              ? []
              : T(t.tile).regions.flatMap((e, n) =>
                  e.kind === `field` ? [this.host.spot(t, n)] : [],
                ),
          ),
        n = t[Math.floor(Math.random() * t.length)];
      if (!n) return;
      this.butterflies++;
      let r = $e[Math.floor(Math.random() * $e.length)],
        i = this.scene.add.rectangle(n.x, n.y - 6, 3, 2, r).setAlpha(0);
      this.life.add(i);
      let a = this.scene.tweens.add({
          targets: i,
          scaleX: 0.25,
          duration: 90,
          yoyo: !0,
          repeat: -1,
        }),
        o = Array.from({ length: j.Math.Between(4, 7) }, (e, t) => ({
          x: n.x + (Math.random() - 0.5) * 30,
          y: n.y - 6 + (Math.random() - 0.5) * 24,
          alpha: 1,
          duration: 700 + Math.random() * 500,
          ease: `Sine.InOut`,
          delay: t ? Math.random() * 300 : 0,
        }));
      this.scene.tweens.chain({
        targets: i,
        tweens: [...o, { alpha: 0, y: `-=10`, duration: 600 }],
        onComplete: () => {
          (a.remove(), i.destroy(), this.butterflies--);
        },
      });
    }
  };
function rt(e, t, n) {
  let r = ie(S(e));
  return r.features.flatMap((e) => {
    let i = C(v(e, r, t), n);
    return i.length ? [{ kind: e.kind, nodes: e.nodes, owners: i }] : [];
  });
}
var q = 64,
  J = [0.5, 1, 2, 3, 4, 5, 6, 8],
  it = 1 / 6,
  at = 56,
  ot = 110,
  st = 8,
  Y = 450,
  ct = 4e3,
  X = 15909434,
  lt = 2827288,
  ut = 0.24,
  dt = 76,
  ft = 124,
  pt = 0.15,
  mt = 52,
  ht = 84,
  gt = 3e3,
  _t = 600,
  vt = 1200,
  yt = 34,
  bt = 26,
  xt = 1709072,
  St = 220,
  Ct = 240,
  wt = 4,
  Tt = 0.35,
  Et = 120,
  Dt = 0.8,
  Ot = `carc-tiles-atlas`,
  kt = 16,
  Z = (e, t) => e * 4 + t,
  Q = (e) => `${e.seat}:${e.x},${e.y}:${e.region}`,
  At = (e) => Number.parseInt(e.slice(1), 16),
  $ = (e) => At(g[e].body);
function jt(e, t) {
  return (e.style.color !== t && e.setColor(t), e);
}
function Mt(e, t) {
  return (e.style.wordWrapWidth !== t && e.setWordWrapWidth(t), e);
}
var Nt = class extends j.Scene {
    view = null;
    shown = { board: [], meeples: [], hand: null };
    matchKey = ``;
    ready = !1;
    player;
    handlers;
    art;
    dpr = 1;
    zoom = 1;
    world;
    tilesLayer;
    marks;
    glowLayer;
    territoryLayer;
    territoryKey = ``;
    meepleLayer;
    pendingLayer;
    tileSprites = new Map();
    meepleSprites = new Map();
    regionIds = null;
    regionWidth = 0;
    toastId = 0;
    pulse = 0;
    touches = new Map();
    press = null;
    pinch = null;
    longPress = null;
    dragging = null;
    dragImage;
    lastUserMove = -1 / 0;
    inspectLayer;
    card;
    cardFrame;
    cardImage;
    cardLabel;
    stackShadow;
    stack = [];
    stackText;
    stackGlow;
    drawLabel;
    sparkleTick = 0;
    drawing = !1;
    pendingSprite;
    pendingShadow;
    pendingGlow;
    cardTurn = null;
    pendingAt = null;
    pendingShownRot = 0;
    shake = new Oe();
    environment = null;
    land;
    shownScores = {};
    shownSupply = {};
    hits = [];
    hinted = ``;
    pickKey = ``;
    pickGhost = null;
    legalCells = null;
    pings = [];
    pingSeen = 0;
    pingMarks;
    constructor(e, t) {
      (super(`carcassonne`),
        (this.handlers = e),
        (this.art = t),
        (this.player = new Ie({
          play: (e, t) => this.playStep(e, t),
          snap: () => this.snap(),
          onBusy: (e) => {
            (this.drawChoices(),
              e ? this.emitShown() : this.handlers.onShown(null),
              this.handlers.onBusy(e));
          },
        })));
    }
    preload() {
      (this.load.image(Ot, this.art.tiles),
        this.load.spritesheet(`carc-meeples`, b, { frameWidth: 16, frameHeight: 16 }),
        this.load.image(`carc-regions`, y),
        this.load.image(`carc-back`, re),
        this.load.image(`carc-land`, this.art.land));
    }
    create() {
      ((this.dpr = 1 / (this.scale.zoom || 1)),
        this.cameras.main.setBackgroundColor(this.art.ground),
        this.repackTiles(),
        this.readRegions(),
        (this.world = this.add.container(0, 0)),
        (this.tilesLayer = this.add.container(0, 0)),
        (this.marks = this.add.graphics()),
        (this.glowLayer = this.add.container(0, 0)),
        (this.territoryLayer = this.add.container(0, 0)),
        (this.meepleLayer = this.add.container(0, 0)),
        (this.pendingLayer = this.add.container(0, 0)),
        (this.inspectLayer = this.add.container(0, 0)),
        (this.pendingSprite = this.add.image(0, 0, `carc-tiles`, 0).setVisible(!1)),
        (this.pendingShadow = this.add.rectangle(0, 0, q, q, 0, 0.4).setVisible(!1)),
        xe(this, `carc-glow`),
        (this.pendingGlow = this.add.image(0, 0, `carc-glow`).setTint(X).setVisible(!1)),
        this.world.add([
          this.tilesLayer,
          this.territoryLayer,
          this.glowLayer,
          this.marks,
          this.pendingGlow,
          this.pendingShadow,
          this.pendingSprite,
          this.meepleLayer,
          this.pendingLayer,
          this.inspectLayer,
        ]),
        (this.land = this.add.tileSprite(0, 0, 1, 1, `carc-land`).setOrigin(0)),
        this.world.addAt(this.land, 0),
        (this.environment = new nt(
          this,
          {
            visibleWorld: () => {
              let e = this.toWorld(0, 0),
                t = this.toWorld(this.scale.width, this.scale.height);
              return { left: e.x, top: e.y, right: t.x, bottom: t.y };
            },
            board: () => this.shown.board,
            spot: (e, t) => this.spotOf(e, t),
          },
          this.world,
          this.tilesLayer,
          this.art.ground,
        )),
        (this.dragImage = this.add
          .image(0, 0, `carc-tiles`, 0)
          .setVisible(!1)
          .setDepth(20)
          .setAlpha(0.9)),
        xe(this, `carc-glow`),
        (this.stackShadow = this.add.graphics().setDepth(10)));
      for (let e = 0; e < wt; e++)
        this.stack.push(this.add.image(0, 0, `carc-back`).setDepth(10).setVisible(!1));
      ((this.stackText = this.add
        .text(0, 0, ``, { fontFamily: M, fontStyle: `bold`, color: `#fff7e0` })
        .setOrigin(0.5, 1)
        .setDepth(11)),
        (this.stackGlow = this.add.image(0, 0, `carc-glow`).setTint(X).setDepth(9).setVisible(!1)),
        (this.drawLabel = this.add
          .text(0, 0, `Chạm để rút thẻ`, {
            fontFamily: M,
            fontStyle: `bold`,
            color: `#ffe9a8`,
            stroke: `#1a1410`,
          })
          .setOrigin(0, 0.5)
          .setDepth(11)
          .setVisible(!1)),
        (this.cardFrame = this.add.graphics()),
        (this.cardImage = this.add.image(0, 0, `carc-tiles`, 0)),
        (this.card = this.add
          .container(0, 0, [this.cardFrame, this.cardImage])
          .setDepth(10)
          .setVisible(!1)),
        (this.cardLabel = this.add
          .text(0, 0, ``, { fontFamily: M, color: `#fff7e0`, stroke: `#1a1410` })
          .setOrigin(0.5, 1)
          .setDepth(11)),
        (this.pingMarks = this.add.graphics().setDepth(12)),
        this.input.addPointer(1),
        this.input.on(j.Input.Events.POINTER_DOWN, (e) => this.pointerDown(e)),
        this.input.on(j.Input.Events.POINTER_MOVE, (e) => this.pointerMove(e)),
        this.input.on(j.Input.Events.POINTER_UP, (e) => this.pointerUp(e)),
        this.input.on(j.Input.Events.POINTER_UP_OUTSIDE, (e) => this.pointerUp(e)),
        this.input.on(j.Input.Events.POINTER_WHEEL, (e, t, n, r) => this.wheel(e, r)),
        this.scale.on(j.Scale.Events.RESIZE, () => {
          ((this.dpr = 1 / (this.scale.zoom || 1)),
            this.view || this.centreIdle(),
            this.applyCamera());
        }),
        this.time.addEvent({
          delay: 50,
          loop: !0,
          callback: () => {
            ((this.pulse = (this.pulse + 0.05) % 1),
              this.drawChoices(),
              this.stackSparkle(),
              this.pendingSparkle());
          },
        }),
        (this.ready = !0),
        this.view ? this.setView(this.view) : this.centreIdle());
    }
    update(e, t) {
      this.environment?.update(t);
      let n = this.toWorld(0, 0),
        r = this.toWorld(this.scale.width, this.scale.height),
        i = Math.floor(n.x) - 1,
        a = Math.floor(n.y) - 1;
      this.land
        .setPosition(i, a)
        .setSize(Math.ceil(r.x - i) + 2, Math.ceil(r.y - a) + 2)
        .setTilePosition(i, a);
      let o = this.shake.update(t / 1e3);
      (this.cameras.main.setScroll(-o.x * this.dpr, -o.y * this.dpr), this.drawPings());
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), this.ready)) {
        if (!e) {
          (this.input.setDefaultCursor(``),
            this.player.cancel(),
            (this.shown = { board: [], meeples: [], hand: null }),
            (this.matchKey = ``),
            this.redraw(),
            this.centreIdle());
          return;
        }
        if (e.matchKey !== this.matchKey) {
          ((this.matchKey = e.matchKey), this.player.cancel(), this.fitBoard(e.board));
          let t = e.fresh && e.step.events[0]?.kind === `start` && !k();
          (t &&
            (this.player.receive(e.step.seq - 1, { seq: e.step.seq - 1, events: [] }, !1),
            (this.shown = { board: [], meeples: [], hand: null }),
            this.redraw()),
            this.player.receive(e.step.seq, e.step, t));
        } else this.player.receive(e.step.seq, e.step, !k() && e.step.events.length > 0);
        (this.player.busy || this.snap(),
          t?.insets !== e.insets && this.applyCamera(),
          (this.tweens.timeScale = e.speed),
          (this.time.timeScale = e.speed),
          this.drawChoices(),
          e.toast &&
            e.toast.id !== this.toastId &&
            ((this.toastId = e.toast.id), this.say(e.toast.text, `warn`)));
        for (let t of e.pings)
          t.id <= this.pingSeen ||
            ((this.pingSeen = t.id), performance.now() - t.at < gt && this.addPing(t));
        e.pinging !== (t?.pinging ?? !1) &&
          (this.input.setDefaultCursor(e.pinging ? `crosshair` : ``),
          e.pinging && this.say(`Chạm vào bàn để chỉ cho mọi người`, `info`));
      }
    }
    snap() {
      let e = this.view;
      e &&
        ((this.shown = { board: [...e.board], meeples: [...e.meeples], hand: e.hand }),
        (this.shownScores = { ...e.scores }),
        (this.shownSupply = { ...e.supply }),
        this.redraw());
    }
    redraw() {
      let e = new Set();
      for (let t of this.shown.board) {
        let n = _(t.x, t.y);
        e.add(n);
        let r = this.tileSprites.get(n);
        (r && r.frame.name === String(Z(t.tile, t.rot))) ||
          (r?.destroy(), this.tileSprites.set(n, this.tileSprite(t)));
      }
      for (let [t, n] of this.tileSprites) e.has(t) || (n.destroy(), this.tileSprites.delete(t));
      let t = new Set(this.shown.meeples.map(Q));
      for (let [e, n] of this.meepleSprites)
        t.has(e) || (n.destroy(), this.meepleSprites.delete(e));
      for (let e of this.shown.meeples)
        this.meepleSprites.has(Q(e)) || this.meepleSprites.set(Q(e), this.meepleSprite(e));
      (this.glowLayer.removeAll(!0), this.drawChoices());
    }
    tileSprite(e) {
      let t = this.add.image(e.x * q, e.y * q, `carc-tiles`, Z(e.tile, e.rot)).setOrigin(0, 0);
      return (this.tilesLayer.add(t), t);
    }
    spotOf(e, t) {
      let [n, r] = z[e.tile][e.rot][t] ?? [q / 2, q / 2];
      return { x: e.x * q + n, y: e.y * q + r };
    }
    meepleSprite(e, t = 1) {
      let n =
          this.shown.board.find((t) => t.x === e.x && t.y === e.y) ??
          this.view?.board.find((t) => t.x === e.x && t.y === e.y),
        r = n ? T(n.tile).regions[e.region]?.kind === `field` : !1,
        i = n ? this.spotOf(n, e.region) : { x: e.x * q + q / 2, y: e.y * q + q / 2 },
        a = this.add.image(i.x, i.y, `carc-meeples`, x(e.seat) * 2 + +!!r).setAlpha(t);
      return (this.meepleLayer.add(a), this.meepleLayer.sort(`y`), a);
    }
    drawChoices() {
      let e = this.marks;
      e.clear();
      let t = this.view;
      if (
        (this.drawTerritory(),
        this.drawUi(),
        this.drawPick(),
        (!t?.pending || this.player.busy) &&
          (this.pendingSprite.setVisible(!1),
          this.pendingShadow.setVisible(!1),
          this.pendingGlow.setVisible(!1),
          (this.pendingAt = null)),
        !t || this.player.busy)
      )
        return;
      let n = (this.dpr * 2) / this.zoom,
        r = 0.55 + 0.45 * Math.sin(this.pulse * Math.PI * 2);
      if (t.mode === `place` && t.hand)
        for (let [i, a] of this.legalByCell(t.legal)) {
          let [o, s] = i.split(`,`).map(Number);
          if (t.pending && t.pending.x === o && t.pending.y === s) continue;
          let c = a.includes(t.handRot),
            l = this.dragging?.cell?.x === o && this.dragging.cell.y === s;
          c
            ? (e.fillStyle(X, l ? 0.35 : 0.12 + 0.08 * r),
              e.fillRect(o * q, s * q, q, q),
              e.lineStyle(n, X, 0.6 + 0.4 * r),
              e.strokeRect(o * q + n, s * q + n, q - 2 * n, q - 2 * n))
            : (e.lineStyle(n, X, l ? 0.9 : 0.5),
              this.dashedRect(e, o * q + n, s * q + n, q - 2 * n, 6));
        }
      if (t.pending) {
        this.showPending(t.pending);
        let e = this.pendingSprite;
        (e.setScale(1.05).setAlpha(0.92),
          this.pendingShadow
            .setVisible(!0)
            .setPosition(e.x + 5, e.y + 8)
            .setAngle(e.angle)
            .setAlpha(0.38),
          this.pendingGlow
            .setVisible(!0)
            .setPosition(e.x, e.y)
            .setDisplaySize(q * 1.9, q * 1.9)
            .setAlpha(0.3));
      }
      if (t.mode === `meeple` && t.placed && t.me) {
        let i = t.placed;
        (e.lineStyle(n, $(t.me), 0.9), e.strokeRect(i.x * q, i.y * q, q, q));
        let a = `${this.matchKey}:${i.x},${i.y}`;
        (this.hinted !== a &&
          ((this.hinted = a),
          this.say(
            t.spots.length
              ? `Chạm chấm sáng để chọn chỗ, rồi bấm Đặt dân làng`
              : `Không còn chỗ đặt dân làng, bấm Không đặt`,
            `info`,
          )),
          this.pickGhost?.setAlpha(0.6 + 0.4 * r));
        for (let a of t.spots) {
          if (a === t.picked) continue;
          let o = this.spotOf(i, a);
          (e.fillStyle(16777215, 0.25 + 0.2 * r),
            e.fillCircle(o.x, o.y, 5),
            e.lineStyle(n, 16777215, 0.9),
            e.strokeCircle(o.x, o.y, 5 + r));
        }
      }
      let i = this.shown.board.at(-1),
        a = this.lastPlacedBy;
      i &&
        a &&
        t.mode !== `meeple` &&
        this.shown.board.length > 1 &&
        (e.lineStyle(n, $(a), 0.8), e.strokeRect(i.x * q + n / 2, i.y * q + n / 2, q - n, q - n));
    }
    lastPlacedBy = null;
    legalByCell(e) {
      if (this.legalCells?.legal !== e) {
        let t = new Map();
        for (let n of e) {
          let e = _(n.x, n.y);
          t.set(e, [...(t.get(e) ?? []), n.rot]);
        }
        this.legalCells = { legal: e, byCell: t };
      }
      return this.legalCells.byCell;
    }
    drawPick() {
      let e = this.view,
        t = e?.placed,
        n = e && t && e.me && e.mode === `meeple` && e.picked !== null && !this.player.busy,
        r = n
          ? `${this.matchKey}:${t.tile},${t.rot}@${t.x},${t.y}:${e.picked}:${e.me}:${this.shown.board.length}`
          : ``;
      if (
        r === this.pickKey ||
        ((this.pickKey = r), this.pendingLayer.removeAll(!0), (this.pickGhost = null), !n)
      )
        return;
      let i = e.picked,
        a = e.me;
      this.glowFeature(this.pendingLayer, { x: t.x, y: t.y, region: i }, $(a), 0.5);
      let o = this.spotOf(t, i),
        s = T(t.tile).regions[i]?.kind === `field`;
      ((this.pickGhost = this.add.image(o.x, o.y, `carc-meeples`, x(a) * 2 + +!!s)),
        this.pendingLayer.add(this.pickGhost));
    }
    dashedRect(e, t, n, r, i) {
      for (let a = 0; a < r; a += i * 2) {
        let o = Math.min(i, r - a);
        (e.lineBetween(t + a, n, t + a + o, n),
          e.lineBetween(t + a, n + r, t + a + o, n + r),
          e.lineBetween(t, n + a, t, n + a + o),
          e.lineBetween(t + r, n + a, t + r, n + a + o));
      }
    }
    cardLayout() {
      let e = this.screenArea(),
        t = Math.min(e.right - e.left, e.bottom - e.top) / this.dpr,
        n = this.dpr,
        r = j.Math.Clamp(t * pt, mt, ht) * n,
        i = { size: r, x: 18 * n + r / 2, y: e.bottom - r / 2 - 14 * n },
        a = j.Math.Clamp(t * ut, dt, ft) * n;
      return { size: a, x: i.x + r / 2 + 22 * n + a / 2, y: e.bottom - a / 2 - 14 * n, stack: i };
    }
    drawUi() {
      let e = this.view;
      ((this.hits = []), this.stackShadow.clear());
      let t = this.shown.hand;
      if (!e) {
        (this.card.setVisible(!1),
          this.cardLabel.setVisible(!1),
          this.stackText.setVisible(!1),
          this.stackGlow.setVisible(!1),
          this.drawLabel.setVisible(!1));
        for (let e of this.stack) e.setVisible(!1);
        return;
      }
      let n = this.cardLayout(),
        r = this.dpr,
        i = n.stack,
        a = Math.min(wt, Math.ceil(e.deckLeft / 18) + +(e.deckLeft > 0)),
        o = 3 * r;
      this.stackShadow
        .fillStyle(0, 0.4)
        .fillRoundedRect(i.x - i.size / 2 + 3 * r, i.y - i.size / 2 + 5 * r, i.size, i.size, 3 * r);
      let s = Math.sin(this.pulse * Math.PI * 2),
        c = this.inviting(),
        l = c ? Math.round((1 + s) * 2.5 * r) : 0;
      (this.stack.forEach((e, t) => {
        let n = a - 1 - t;
        e.setVisible(t < a)
          .setDisplaySize(i.size, i.size)
          .setPosition(Math.round(i.x - n * o * 0.4), Math.round(i.y - n * o) - (t === 0 ? l : 0))
          .setDepth(10 + (a - t) * 0.01);
      }),
        this.stackGlow
          .setVisible(c)
          .setPosition(i.x, i.y - (a - 1) * o)
          .setDisplaySize(i.size * (2.3 + 0.25 * s), i.size * (2.3 + 0.25 * s))
          .setAlpha(0.45 + 0.3 * s));
      let u = this.player.busy || this.drawing ? null : e.drawer,
        d = i.x + i.size / 2 + 22 * r;
      (this.drawLabel
        .setVisible(c || u !== null)
        .setText(c ? `Chạm để rút thẻ` : `${u ?? ``} đang rút thẻ`)
        .setFontSize(Math.round(15 * r))
        .setStroke(`#1a1410`, Math.round(5 * r)),
        jt(this.drawLabel, c ? `#ffe9a8` : `#fff7e0`),
        Mt(this.drawLabel, Math.max(1, this.scale.width - d - 8 * r))
          .setPosition(d, i.y - i.size * 0.1 - l)
          .setAlpha(c ? 0.75 + 0.25 * s : 1));
      let f = i.y - i.size / 2 - (a - 1) * o;
      if (
        (this.stackText
          .setVisible(!0)
          .setText(String(e.deckLeft))
          .setFontSize(Math.round(18 * r))
          .setStroke(`#1a1410`, Math.round(5 * r))
          .setPosition(i.x - (a - 1) * o * 0.4, f - 4 * r),
        this.hits.push({ id: `stack`, x: i.x, y: i.y - i.size * 0.2, r: i.size * 0.75 }),
        !t || this.drawing)
      )
        (this.card.setVisible(!1), this.cardLabel.setVisible(!1));
      else {
        let i = t.seat === e.me,
          a = n.size,
          o = i ? e.handRot : 0,
          s = 4 * r;
        (this.tweens.isTweening(this.card) || this.card.setPosition(n.x, n.y).setScale(1),
          this.card.setVisible(!this.dragging),
          this.showTurned(this.cardImage, t.tile, o),
          this.cardImage.setDisplaySize(a, a).setAlpha(e.pending ? 0.35 : 1),
          this.cardFrame.clear(),
          this.cardFrame
            .fillStyle(0, 0.35)
            .fillRoundedRect(-a / 2 - s + 3 * r, -a / 2 - s + 5 * r, a + 2 * s, a + 2 * s, 6 * r),
          this.cardFrame
            .fillStyle(lt, 1)
            .fillRoundedRect(-a / 2 - s, -a / 2 - s, a + 2 * s, a + 2 * s, 6 * r),
          this.cardFrame
            .lineStyle(2 * r, $(t.seat), 1)
            .strokeRoundedRect(-a / 2 - s, -a / 2 - s, a + 2 * s, a + 2 * s, 6 * r),
          this.cardLabel
            .setVisible(!0)
            .setText(i ? (e.mode === `place` ? `Thẻ của bạn` : ``) : e.turnName)
            .setFontSize(Math.round(13 * r))
            .setStroke(`#1a1410`, Math.round(4 * r))
            .setPosition(n.x, n.y - a / 2 - s - 4 * r),
          i && e.mode === `place` && this.hits.push({ id: `card`, x: n.x, y: n.y, r: a * 0.6 }));
      }
    }
    showPending(e) {
      let t = this.pendingSprite.setVisible(!0),
        n = { x: e.x * q + q / 2, y: e.y * q + q / 2 },
        r = this.pendingAt;
      this.pendingAt = e;
      let i = this.view?.mode === `place` ? 0.8 : 0.45,
        a = !r || r.tile !== e.tile;
      if (a || k()) {
        ((a || r.x !== e.x || r.y !== e.y || r.rot !== e.rot) &&
          this.sfx(`try`, { volume: i, pitchJitter: 0.06 }),
          this.tweens.killTweensOf(t),
          t.setFrame(Z(e.tile, e.rot)).setAngle(0).setPosition(n.x, n.y),
          (this.pendingShownRot = e.rot));
        return;
      }
      if (r.x !== e.x || r.y !== e.y) {
        (this.tweens.killTweensOf(t),
          t.setFrame(Z(e.tile, this.pendingShownRot)).setAngle(0),
          this.sfx(`slide`, { volume: i, pitchJitter: 0.08 }),
          this.tweens.add({
            targets: t,
            x: n.x,
            y: n.y,
            duration: Ct,
            ease: `Cubic.Out`,
            onComplete: () => {
              let t = this.pendingAt;
              t &&
                t.x === e.x &&
                t.y === e.y &&
                t.rot !== this.pendingShownRot &&
                this.turnPending(t.rot);
            },
          }));
        return;
      }
      ((e.rot !== r.rot && !this.tweens.isTweening(t)) ||
        (e.rot !== this.pendingShownRot && !this.tweens.isTweening(t))) &&
        this.turnPending(e.rot);
    }
    turnPending(e) {
      let t = this.pendingSprite,
        n = (e - this.pendingShownRot + 4) % 4;
      ((this.pendingShownRot = e),
        this.sfx(`rotate`, { volume: this.view?.mode === `place` ? 0.8 : 0.45, pitchJitter: 0.05 }),
        t.setFrame(Z(this.pendingAt.tile, e)).setAngle(-90 * n),
        this.tweens.add({
          targets: t,
          angle: 0,
          duration: St * Math.min(n, 2),
          ease: `Cubic.Out`,
        }));
    }
    showTurned(e, t, n) {
      let r = this.cardTurn,
        i = r?.tile === t;
      if ((e.setFrame(Z(t, n)), r && i && r.rot !== n && !k())) {
        let t = (n - r.rot + 4) % 4;
        (this.view?.pending || this.sfx(`rotate`, { volume: 0.8, pitchJitter: 0.05 }),
          this.tweens.killTweensOf(e),
          (e.angle = -90 * t),
          this.tweens.add({
            targets: e,
            angle: 0,
            duration: St * Math.min(t, 2),
            ease: `Cubic.Out`,
          }));
      } else (!r || !i) && (this.tweens.killTweensOf(e), (e.angle = 0));
      this.cardTurn = { tile: t, rot: n };
    }
    tileBox(e, t) {
      let n = this.toScreen(e * q, t * q),
        r = q * this.zoom;
      return {
        left: n.x,
        top: n.y,
        right: n.x + r,
        bottom: n.y + r,
        cx: n.x + r / 2,
        cy: n.y + r / 2,
      };
    }
    inviting() {
      return this.view?.mode === `draw` && !this.player.busy && !this.drawing;
    }
    pendingSparkle() {
      let e = this.pendingSprite;
      if (e.visible && !this.player.busy)
        for (let t = 0; t < 3; t++) {
          let t = Math.floor(Math.random() * 4),
            n = Math.random() - 0.5,
            r = (q * 1.05) / 2,
            i = e.x + (t === 0 ? -r : t === 1 ? r : n * 2 * r),
            a = e.y + (t === 2 ? -r : t === 3 ? r : n * 2 * r),
            o = Math.random() < 0.35 ? 3 : 2,
            s = this.add.rectangle(i, a, o, o, Math.random() < 0.6 ? X : 16777215);
          (this.pendingLayer.parentContainer?.addAt(s, this.world.getIndex(this.pendingSprite) + 1),
            this.tweens.add({
              targets: s,
              y: a - (10 + Math.random() * 14),
              x: i + (Math.random() - 0.5) * 4,
              alpha: 0,
              duration: 600 + Math.random() * 400,
              ease: `Sine.Out`,
              onComplete: () => s.destroy(),
            }));
        }
    }
    stackSparkle() {
      if (!this.inviting() || this.sparkleTick++ % 3) return;
      let e = this.cardLayout().stack,
        t = this.dpr,
        n = e.x + (Math.random() - 0.5) * e.size,
        r = e.y - e.size / 2 + Math.random() * e.size * 0.3,
        i = this.add.rectangle(n, r, 3 * t, 3 * t, Math.random() < 0.5 ? X : 16777215).setDepth(12);
      this.tweens.add({
        targets: i,
        y: r - (24 + Math.random() * 26) * t,
        x: n + (Math.random() - 0.5) * 12 * t,
        alpha: 0,
        duration: 700 + Math.random() * 300,
        ease: `Sine.Out`,
        onComplete: () => i.destroy(),
      });
    }
    hitUi(e, t) {
      let n = [`card`, `stack`];
      return (
        [...this.hits]
          .sort((e, t) => n.indexOf(e.id) - n.indexOf(t.id))
          .find((n) => Math.hypot(n.x - e, n.y - t) <= n.r)?.id ?? null
      );
    }
    pressUi(e) {
      switch (e) {
        case `card`:
          return this.handlers.onTurn(1);
        case `stack`:
          return this.inviting() ? this.handlers.onDraw() : this.handlers.onBag();
      }
    }
    readRegions() {
      let e = this.textures.get(`carc-regions`).getSourceImage(),
        t = document.createElement(`canvas`);
      ((t.width = e.width), (t.height = e.height));
      let n = t.getContext(`2d`, { willReadFrequently: !0 });
      n &&
        (n.drawImage(e, 0, 0),
        (this.regionIds = n.getImageData(0, 0, e.width, e.height).data),
        (this.regionWidth = e.width),
        this.textures.remove(`carc-regions`));
    }
    repackTiles() {
      if (this.textures.exists(`carc-tiles`)) return;
      let e = this.textures.get(Ot).getSourceImage(),
        t = Math.floor(e.width / q),
        n = t * Math.floor(e.height / q),
        r = this.textures.createCanvas(`carc-tiles`, kt * q, Math.ceil(n / kt) * q);
      if (r) {
        for (let i = 0; i < n; i++) {
          let n = (i % kt) * q,
            a = Math.floor(i / kt) * q;
          (r.context.drawImage(e, (i % t) * q, Math.floor(i / t) * q, q, q, n, a, q, q),
            r.add(i, 0, n, a, q, q));
        }
        (r.refresh(), this.textures.remove(Ot));
      }
    }
    regionTexture(e, t, n) {
      return this.paintRegion(`carc-region-${e}-${t}-${n}`, e, t, n, (e, t, n) => (n ? 255 : 90));
    }
    territoryTexture(e, t, n, r, i) {
      let a = i <= 2 ? 16 : 32;
      return this.paintRegion(`carc-territory-${e}-${t}-${n}-${r}-${i}`, e, t, n, (e, t, n) =>
        Math.floor((((e + t) % a) * i) / a) === r ? (n ? 255 : Et) : 0,
      );
    }
    paintRegion(e, t, n, r, i) {
      if (this.textures.exists(e) || !this.regionIds) return e;
      let a = this.regionIds,
        o = (e, r) =>
          e < 0 || r < 0 || e >= q || r >= q
            ? -1
            : a[((t * q + r) * this.regionWidth + n * q + e) * 4],
        s = this.textures.createCanvas(e, q, q);
      if (!s) return e;
      let c = s.context.createImageData(q, q);
      for (let e = 0; e < q; e++)
        for (let t = 0; t < q; t++) {
          if (o(t, e) !== r + 1) continue;
          let n = [o(t - 1, e), o(t + 1, e), o(t, e - 1), o(t, e + 1)].some(
              (e) => e !== r + 1 && e !== -1,
            ),
            a = (e * q + t) * 4;
          c.data.set([255, 255, 255, i(t, e, n)], a);
        }
      return (s.context.putImageData(c, 0, 0), s.refresh(), e);
    }
    glowFeature(e, t, n, r, i = this.shownBoardWithPending()) {
      let a = S(i),
        o = ie(a),
        s = o.of.get(h(t.x, t.y, t.region));
      return s === void 0 ? [] : this.glowNodes(e, o.features[s].nodes, n, r, a);
    }
    glowNodes(e, t, n, r, i = S(this.shown.board)) {
      let a = [];
      for (let o of t) {
        let t = i.get(_(o.x, o.y));
        if (!t) continue;
        let s = this.add
          .image(t.x * q, t.y * q, this.regionTexture(t.tile, t.rot, o.region))
          .setOrigin(0, 0);
        (s.setTint(n).setAlpha(r), e.add(s), a.push(s));
      }
      return a;
    }
    drawTerritory() {
      let e = this.view,
        t = e?.territory
          ? `${this.matchKey}|${e.gone.join()}|${this.shown.board.length}|${this.shown.meeples.map(Q).join()}`
          : ``;
      if (
        t === this.territoryKey ||
        ((this.territoryKey = t), this.territoryLayer.removeAll(!0), !e?.territory)
      )
        return;
      let n = this.add.graphics().fillStyle(0, Tt);
      for (let e of this.shown.board) n.fillRect(e.x * q, e.y * q, q, q);
      this.territoryLayer.add(n);
      let r = S(this.shown.board);
      for (let t of rt(this.shown.board, this.shown.meeples, e.gone))
        t.owners.forEach((e, n) => {
          for (let i of t.nodes) {
            let a = r.get(_(i.x, i.y));
            if (!a) continue;
            let o = this.add
              .image(
                a.x * q,
                a.y * q,
                this.territoryTexture(a.tile, a.rot, i.region, n, t.owners.length),
              )
              .setOrigin(0, 0);
            (o.setTint($(e)).setAlpha(t.kind === `field` ? Dt : 1), this.territoryLayer.add(o));
          }
        });
    }
    shownBoardWithPending() {
      return this.shown.board;
    }
    async playStep(e, t) {
      for (let n of e.events) {
        if (!t()) return;
        await this.playEvent(n, t);
      }
    }
    async playEvent(e, n) {
      switch (e.kind) {
        case `start`:
          await this.openMatch(e.placement, n);
          return;
        case `turn`:
          ((this.shown.hand = null),
            e.seat === this.view?.me && this.sfx(`turn`, { volume: 0.6, delay: 0.15 }),
            await H(this, t.turn));
          return;
        case `draw`:
          await this.drawFromStack(e.tile, e.seat, n);
          return;
        case `discard`:
          (this.say(`Thẻ này không đặt được ở đâu, bỏ đi`, `info`),
            this.sfx(`discard`),
            await H(this, 1400));
          return;
        case `place`: {
          let t = { tile: e.tile, x: e.x, y: e.y, rot: e.rot },
            r = e.seat === this.view?.me && !e.auto;
          if (!r) {
            await this.glideTo(t.x, t.y, n);
            let e = this.cardLayout(),
              r = this.tileBox(t.x, t.y),
              i = this.add
                .image(e.x, e.y, `carc-tiles`, Z(t.tile, t.rot))
                .setDisplaySize(e.size, e.size)
                .setDepth(19);
            ((this.shown.hand = null),
              this.drawUi(),
              this.sfx(`fly`, { pitchJitter: 0.06 }),
              await V(this, {
                targets: i,
                x: r.cx,
                y: r.cy - 12 * this.dpr,
                displayWidth: r.right - r.left,
                displayHeight: r.right - r.left,
                duration: 450,
                ease: `Cubic.InOut`,
              }),
              i.destroy());
          }
          ((this.shown.hand = null),
            this.shown.board.push(t),
            (this.lastPlacedBy = e.seat),
            this.tileSprites.get(_(t.x, t.y))?.destroy());
          let i = this.tileSprite(t);
          (this.tileSprites.set(_(t.x, t.y), i),
            await this.dropTile(i, t),
            this.drawUi(),
            await H(this, r ? 420 : 240));
          return;
        }
        case `meeple`: {
          let t = e.meeple;
          (this.shown.meeples.push(t),
            (this.shownSupply[t.seat] = (this.shownSupply[t.seat] ?? 1) - 1),
            this.emitShown(),
            this.meepleSprites.get(Q(t))?.destroy());
          let n = this.meepleSprite(t, 0);
          this.meepleSprites.set(Q(t), n);
          let r = n.y;
          ((n.y -= 14),
            await V(this, { targets: n, y: r, alpha: 1, duration: 220, ease: `Quad.In` }),
            this.sfx(`meeple`, { pitchJitter: 0.06 }),
            this.dust({ x: n.x, y: n.y + 5 }, 6, 6),
            await V(this, { targets: n, y: r - 3, duration: 90, ease: `Quad.Out`, yoyo: !0 }),
            await H(this, 300));
          return;
        }
        case `score`:
          await this.scoreFeature(e, n);
          return;
        case `finalCount`: {
          let e = this.screenArea();
          (this.sfx(`final`),
            this.handlers.onDuck(),
            await Fe(
              this,
              this.stage(),
              `banner`,
              (e.left + e.right) / 2,
              (e.top + e.bottom) / 2,
              `Hết thẻ: tính điểm cuối ván`,
              { size: 28, holdMs: 900, depth: 32 },
            ));
          return;
        }
        case `end`: {
          let t = this.screenArea(),
            n = e.winners.map((e) =>
              e === this.view?.me ? `Bạn` : (this.view?.names[e] ?? `Ghế ${e}`),
            ),
            r = e.winners.length === 1 ? `${n[0]} thắng!` : `Hòa: ${n.join(`, `)}`;
          this.shake.add(0.4);
          let i = this.view?.me ?? null;
          (this.sfx(!i || e.winners.includes(i) ? `win` : `lose`, { volume: 0.6 }),
            this.handlers.onDuck(),
            this.confetti((t.left + t.right) / 2, (t.top + t.bottom) / 2, e.winners),
            await Fe(
              this,
              this.stage(),
              `burst`,
              (t.left + t.right) / 2,
              (t.top + t.bottom) / 2,
              r,
              { size: 40, color: `#ffe9a8`, holdMs: 1400, depth: 32 },
            ));
          return;
        }
      }
    }
    async dropTile(e, t) {
      let n = t.x * q,
        r = t.y * q,
        i = this.add.rectangle(n + q / 2, r + q / 2 + 6, q, q, 0, 0.35).setScale(0.8);
      this.tilesLayer.addAt(i, this.tilesLayer.getIndex(e));
      let a = 0.22;
      (e.setScale(1.22).setPosition(n - (q * a) / 2, r - (q * a) / 2 - 10),
        this.tweens.add({
          targets: i,
          scale: 1,
          alpha: 0.45,
          y: r + q / 2 + 2,
          duration: 240,
          ease: `Quad.In`,
        }),
        await V(this, { targets: e, scale: 1, x: n, y: r, duration: 240, ease: `Quad.In` }),
        i.destroy(),
        this.sfx(`drop`, { pitchJitter: 0.05 }),
        this.shake.add(0.22),
        this.dust({ x: n + q / 2, y: r + q / 2 }, q / 2, 22),
        await V(this, { targets: e, y: r - 3, duration: 90, ease: `Quad.Out`, yoyo: !0 }));
    }
    async openMatch(e, n) {
      let r = this.time.now;
      if ((await H(this, 400), !n())) return;
      this.shown.board.push(e);
      let i = this.tileSprite(e);
      (this.tileSprites.set(_(e.x, e.y), i),
        await this.dropTile(i, e),
        await H(this, Math.max(200, t.start - (this.time.now - r))));
    }
    dust(e, t, n) {
      let r = [13218954, 11047016, 8106834, 5935426, 15260864];
      for (let i = 0; i < n; i++) {
        let n = i % 4,
          a = Math.random() * 2 - 1,
          o = n === 0 ? -t : n === 1 ? t : a * t,
          s = n === 2 ? -t : n === 3 ? t : a * t,
          c = Math.hypot(o, s) || 1,
          l = 6 + Math.random() * 10,
          u = Math.random() < 0.3 ? 3 : 2,
          d = this.add.rectangle(e.x + o, e.y + s, u, u, r[i % r.length], 1);
        (this.glowLayer.add(d),
          this.tweens.add({
            targets: d,
            x: e.x + o + (o / c) * l,
            y: e.y + s + (s / c) * l - 3,
            alpha: 0,
            duration: 380 + Math.random() * 260,
            ease: `Cubic.Out`,
            onComplete: () => d.destroy(),
          }));
      }
    }
    anchorOf(e) {
      let t = this.view?.anchors[e];
      return t ? { x: t.x * this.dpr, y: t.y * this.dpr } : { x: this.scale.width / 2, y: 0 };
    }
    stage() {
      return { width: this.scale.width, height: this.scale.height, unit: this.dpr };
    }
    emitShown() {
      this.handlers.onShown({ scores: { ...this.shownScores }, meeples: { ...this.shownSupply } });
    }
    async scoreFeature(e, n) {
      let r = e.winners.length === 1 ? e.winners[0] : null,
        i = r ? $(r) : e.winners.length ? X : 16775136,
        a = S(this.shown.board),
        o = this.centreOf(e.nodes);
      if ((e.final && (await this.glideTo(Math.floor(o.x / q), Math.floor(o.y / q), n, !0)), !n()))
        return;
      let s = this.shown.board.at(-1) ?? e.nodes[0],
        c = [...e.nodes].sort(
          (e, t) =>
            Math.max(Math.abs(e.x - s.x), Math.abs(e.y - s.y)) -
            Math.max(Math.abs(t.x - s.x), Math.abs(t.y - s.y)),
        ),
        l = [],
        u = e.nodes.length > 20 ? (t.scoreTile * 20) / e.nodes.length : t.scoreTile;
      for (let [e, t] of c.entries()) {
        this.sfx(`trace`, { rate: 1 + Math.min(e, 16) * 0.045, volume: 0.8 });
        let n = this.glowNodes(this.glowLayer, [t], i, 0, a);
        (l.push(...n),
          this.tweens.add({ targets: n, alpha: 0.9, duration: 180, ease: `Quad.Out` }));
        let r = a.get(_(t.x, t.y));
        (r && this.sparks(this.spotOf(r, t.region), i, 5), await H(this, u));
      }
      if ((await H(this, 260), e.feature === `city`)) {
        let n = new Set();
        for (let r of e.nodes) {
          let e = a.get(_(r.x, r.y)),
            i = _(r.x, r.y);
          if (!e || n.has(i) || !T(e.tile).shield) continue;
          n.add(i);
          let o = this.spotOf(e, r.region),
            s = this.add.image(o.x, o.y, `carc-glow`).setTint(X).setAlpha(0).setScale(0.05);
          (this.glowLayer.add(s),
            this.tweens.add({
              targets: s,
              alpha: 1,
              scale: 0.35,
              duration: 140,
              yoyo: !0,
              hold: 60,
              onComplete: () => s.destroy(),
            }),
            this.sparks(o, X, 8),
            this.sfx(`shield`),
            await H(this, t.scoreShield));
        }
      }
      let d = this.toScreen(o.x, o.y);
      if (
        (this.sfx({ city: `city`, road: `road`, monastery: `bell`, field: `field` }[e.feature], {
          volume: e.winners.length ? 0.8 : 0.45,
        }),
        (e.feature === `city` || e.feature === `monastery`) && this.handlers.onDuck(),
        e.feature === `city` && e.winners.length && this.confetti(d.x, d.y, e.winners),
        e.feature === `monastery` && this.halo(o, i),
        e.feature === `field` && (await this.fieldLines(o, e.cities, a)),
        e.winners.length && e.points > 0)
      ) {
        let t = e.points >= 10;
        (t &&
          (this.sfx(`bigHit`), this.handlers.onDuck(), this.shake.add(0.55), await H(this, 140)),
          await this.popPoints(e.points, d, e.winners, t));
      } else await H(this, 320);
      if (n()) {
        (e.final || (await this.meeplesHome(e.returned)),
          await V(this, { targets: l, alpha: 0, duration: 320 }));
        for (let e of l) e.destroy();
      }
    }
    sparks(e, t, n) {
      for (let r = 0; r < n; r++) {
        let n = Math.random() * Math.PI * 2,
          i = 6 + Math.random() * 10,
          a = this.add.rectangle(e.x, e.y, 1.5, 1.5, r % 2 ? 16777215 : t).setAlpha(1);
        (this.glowLayer.add(a),
          this.tweens.add({
            targets: a,
            x: e.x + Math.cos(n) * i,
            y: e.y + Math.sin(n) * i,
            alpha: 0,
            duration: 340 + Math.random() * 160,
            ease: `Cubic.Out`,
            onComplete: () => a.destroy(),
          }));
      }
    }
    confetti(e, t, n) {
      let r = this.dpr,
        i = [...n.map((e) => $(e)), X, 16777215];
      for (let n = 0; n < 28; n++) {
        let a = this.add
            .rectangle(e, t, 4 * r, 6 * r, i[n % i.length])
            .setDepth(29)
            .setAngle(Math.random() * 180),
          o = (Math.random() - 0.5) * 220 * r,
          s = (60 + Math.random() * 90) * r;
        (this.tweens.add({ targets: a, x: e + o, duration: 1100, ease: `Sine.Out` }),
          this.tweens.add({
            targets: a,
            y: t - s,
            duration: 380,
            ease: `Quad.Out`,
            yoyo: !1,
            onComplete: () => {
              this.tweens.add({
                targets: a,
                y: t + (40 + Math.random() * 60) * r,
                angle: a.angle + 360,
                alpha: 0,
                duration: 720,
                ease: `Quad.In`,
                onComplete: () => a.destroy(),
              });
            },
          }));
      }
    }
    halo(e, t) {
      let n = this.add.image(e.x, e.y, `carc-glow`).setTint(t).setAlpha(0.9).setScale(0.1);
      (this.glowLayer.add(n),
        this.tweens.add({
          targets: n,
          scale: 1.4,
          alpha: 0,
          duration: 900,
          ease: `Cubic.Out`,
          onComplete: () => n.destroy(),
        }));
      let r = this.toScreen(e.x, e.y),
        i = this.dpr;
      for (let e = 0; e < 4; e++) {
        let t = this.add.graphics().setDepth(29);
        (t.lineStyle(Math.max(1, 1.5 * i), 1709072, 1),
          t.beginPath(),
          t.moveTo(-4 * i, 0),
          t.lineTo(0, 3 * i),
          t.lineTo(4 * i, 0),
          t.strokePath(),
          t.setPosition(r.x + (e - 1.5) * 8 * i, r.y),
          this.tweens.add({
            targets: t,
            x: t.x + (30 + e * 18) * i * (e % 2 ? 1 : -1),
            y: r.y - (70 + e * 16) * i,
            scaleY: { from: 1, to: 0.4 },
            alpha: 0,
            duration: 1300,
            delay: e * 90,
            ease: `Sine.Out`,
            onComplete: () => t.destroy(),
          }));
      }
    }
    async fieldLines(e, t, n) {
      let r = this.add.graphics();
      this.glowLayer.add(r);
      let i = t.flatMap((e) => {
          let t = n.get(_(e.x, e.y));
          return t ? [this.spotOf(t, e.region)] : [];
        }),
        a = { t: 0 };
      await V(this, {
        targets: a,
        t: 1,
        duration: 260 + 120 * i.length,
        ease: `Quad.Out`,
        onUpdate: () => {
          (r.clear(), r.lineStyle(2, X, 0.95));
          for (let t of i)
            r.lineBetween(e.x, e.y, e.x + (t.x - e.x) * a.t, e.y + (t.y - e.y) * a.t);
        },
      });
      for (let e of i) this.sparks(e, X, 6);
      this.tweens.add({
        targets: r,
        alpha: 0,
        delay: 700,
        duration: 400,
        onComplete: () => r.destroy(),
      });
    }
    async popPoints(e, t, n, r) {
      let i = this.dpr,
        a = n.length === 1 ? n[0] : null,
        o = {
          fontFamily: M,
          fontStyle: `900`,
          fontSize: `${Math.round((r ? 44 : 34) * i)}px`,
          color: a ? g[a].light : `#ffe9a8`,
          stroke: `#1a1410`,
          strokeThickness: Math.round((r ? 8 : 7) * i),
        },
        s = this.add.text(t.x, t.y, `+${e}`, o).setOrigin(0.5).setDepth(31).setScale(0);
      if (r) {
        let e = this.add
          .image(t.x, t.y, `carc-glow`)
          .setTint(a ? $(a) : X)
          .setDepth(30)
          .setScale(0.2)
          .setAlpha(1);
        (this.tweens.add({
          targets: e,
          scale: 3.2,
          alpha: 0,
          duration: 700,
          ease: `Cubic.Out`,
          onComplete: () => e.destroy(),
        }),
          this.sparksScreen(t, a ? $(a) : X, 18));
      }
      (this.sfx(`points`),
        await V(this, { targets: s, scale: 1, duration: 300, ease: `Back.Out` }),
        await H(this, r ? 520 : 380));
      let c = n.map((n, r) => {
        let i = r === 0 ? s : this.add.text(t.x, t.y, `+${e}`, o).setOrigin(0.5).setDepth(31),
          a = this.anchorOf(n);
        return V(this, {
          targets: i,
          x: a.x,
          y: a.y,
          scale: 0.45,
          duration: 560,
          ease: `Cubic.In`,
        }).then(() => {
          (i.destroy(),
            this.sfx(`coin`, { pitchJitter: 0.04 }),
            (this.shownScores[n] = (this.shownScores[n] ?? 0) + e),
            this.emitShown());
        });
      });
      await Promise.all(c);
    }
    sparksScreen(e, t, n) {
      let r = this.dpr;
      for (let i = 0; i < n; i++) {
        let a = (i / n) * Math.PI * 2 + Math.random() * 0.3,
          o = (40 + Math.random() * 40) * r,
          s = this.add.rectangle(e.x, e.y, 4 * r, 4 * r, i % 2 ? 16777215 : t).setDepth(30);
        this.tweens.add({
          targets: s,
          x: e.x + Math.cos(a) * o,
          y: e.y + Math.sin(a) * o,
          alpha: 0,
          duration: 500 + Math.random() * 200,
          ease: `Cubic.Out`,
          onComplete: () => s.destroy(),
        });
      }
    }
    async meeplesHome(e) {
      let t = [];
      for (let [n, r] of e.entries()) {
        let e = Q(r),
          i = this.meepleSprites.get(e);
        (this.meepleSprites.delete(e),
          (this.shown.meeples = this.shown.meeples.filter((t) => Q(t) !== e)),
          i &&
            t.push(
              (async () => {
                (await H(this, n * 120),
                  this.sfx(`home`, { volume: 0.7, pitchJitter: 0.08 }),
                  await V(this, { targets: i, y: i.y - 8, duration: 150, ease: `Quad.Out` }));
                let e = this.toScreen(i.x, i.y),
                  t = this.add
                    .image(e.x, e.y, `carc-meeples`, i.frame.name)
                    .setScale(this.zoom)
                    .setDepth(31);
                i.destroy();
                let a = this.anchorOf(r.seat);
                (await V(this, {
                  targets: t,
                  x: a.x,
                  y: a.y,
                  scale: this.zoom * 0.5,
                  duration: 460,
                  ease: `Cubic.In`,
                }),
                  t.destroy(),
                  (this.shownSupply[r.seat] = (this.shownSupply[r.seat] ?? 0) + 1),
                  this.emitShown());
              })(),
            ));
      }
      await Promise.all(t);
    }
    async drawFromStack(e, t, n) {
      let r = this.view;
      if (!r) return;
      let i = this.dpr,
        a = this.cardLayout(),
        o = this.screenArea(),
        s = this.scale.width,
        c = this.scale.height,
        l = { x: (o.left + o.right) / 2, y: (o.top + o.bottom) / 2 - 10 * i },
        u = Math.min((o.right - o.left) * 0.42, (o.bottom - o.top) * 0.36, 200 * i),
        d = a.stack,
        f = t === r.me;
      ((this.drawing = !0), (this.shown.hand = { tile: e, seat: t }), this.drawUi());
      let p = this.add.rectangle(0, 0, s, c, 0, 1).setOrigin(0, 0).setAlpha(0).setDepth(25),
        m = this.add
          .image(l.x, l.y, `carc-glow`)
          .setTint(f ? X : $(t))
          .setAlpha(0)
          .setDepth(26);
      m.setDisplaySize(u * 2.6, u * 2.6);
      let h = this.add
          .image(d.x, d.y - 9 * i, `carc-back`)
          .setDisplaySize(d.size, d.size)
          .setDepth(27),
        _ = this.add
          .text(l.x, l.y + u / 2 + 16 * i, f ? `Lượt của bạn` : `Lượt của ${r.turnName}`, {
            fontFamily: M,
            fontStyle: `bold`,
            fontSize: `${Math.round(20 * i)}px`,
            color: f ? `#ffe9a8` : g[t].light,
            stroke: `#1a1410`,
            strokeThickness: Math.round(6 * i),
          })
          .setOrigin(0.5, 0)
          .setAlpha(0)
          .setDepth(28),
        v = () => {
          for (let e of [p, m, h, _]) e.destroy();
          ((this.drawing = !1), this.drawUi());
        };
      if (
        (this.sfx(`lift`),
        this.tweens.add({ targets: p, alpha: 0.62, duration: 260, ease: `Quad.Out` }),
        await V(this, {
          targets: h,
          x: l.x,
          y: l.y,
          displayWidth: u,
          displayHeight: u,
          duration: 460,
          ease: `Cubic.Out`,
        }),
        !n())
      )
        return v();
      (this.tweens.add({ targets: m, alpha: 0.85, duration: 300, ease: `Quad.Out` }),
        await V(this, { targets: h, scaleX: 0, duration: 150, ease: `Quad.In` }),
        this.sfx(`flip`),
        h.setTexture(`carc-tiles`, Z(e, 0)),
        h.setDisplaySize(u, u));
      let ee = h.scaleX;
      if (
        ((h.scaleX = 0),
        this.tweens.add({
          targets: m,
          displayWidth: u * 3.1,
          displayHeight: u * 3.1,
          duration: 600,
          yoyo: !0,
          ease: `Sine.InOut`,
        }),
        await V(this, { targets: h, scaleX: ee, duration: 260, ease: `Back.Out` }),
        this.tweens.add({ targets: _, alpha: 1, y: _.y - 6 * i, duration: 220 }),
        await H(this, 620),
        !n())
      )
        return v();
      (this.tweens.add({ targets: [p, m, _], alpha: 0, duration: 380, ease: `Quad.In` }),
        await V(this, {
          targets: h,
          x: a.x,
          y: a.y,
          displayWidth: a.size,
          displayHeight: a.size,
          duration: 420,
          ease: `Cubic.InOut`,
        }),
        v());
    }
    centreOf(e) {
      let t = S(this.shown.board),
        n = 0,
        r = 0;
      for (let i of e) {
        let e = t.get(_(i.x, i.y)),
          a = e ? this.spotOf(e, i.region) : { x: i.x * q + q / 2, y: i.y * q + q / 2 };
        ((n += a.x), (r += a.y));
      }
      return { x: n / e.length, y: r / e.length };
    }
    sfx(e, t) {
      this.handlers.onSound(e, t);
    }
    say(e, t) {
      let n = this.view,
        r = ((n?.insets.top ?? 0) + 18) * this.dpr,
        i = (n?.insets.left ?? 0) * this.dpr,
        a = this.scale.width - (n?.insets.right ?? 0) * this.dpr,
        o = this.add
          .text((i + a) / 2, r, e, {
            fontFamily: M,
            fontSize: `${Math.round(15 * this.dpr)}px`,
            color: t === `warn` ? `#ffd7c2` : `#fff7e0`,
            backgroundColor: t === `warn` ? `#5a1e16` : `#2b2418`,
            padding: { x: Math.round(10 * this.dpr), y: Math.round(6 * this.dpr) },
          })
          .setOrigin(0.5, 0)
          .setDepth(30)
          .setAlpha(0);
      (this.tweens.add({ targets: o, alpha: 1, duration: 150 }),
        this.tweens.add({
          targets: o,
          alpha: 0,
          delay: 2200,
          duration: 400,
          onComplete: () => o.destroy(),
        }));
    }
    addPing(e) {
      for (let t of this.pings) t.ping.seat === e.seat && t.label.destroy();
      this.pings = this.pings.filter((t) => t.ping.seat !== e.seat);
      let t = this.add
        .text(0, 0, this.view?.names[e.seat] ?? ``, {
          fontFamily: M,
          fontStyle: `bold`,
          fontSize: `${Math.round(12 * this.dpr)}px`,
          color: `#fff7e0`,
          stroke: `#1a1410`,
          strokeThickness: Math.round(3 * this.dpr),
        })
        .setDepth(12);
      (this.pings.push({ ping: e, label: t, arrow: null }), this.sfx(`ping`));
    }
    drawPings() {
      if (!this.pings.length) return;
      let e = this.pingMarks.clear(),
        t = performance.now(),
        n = this.dpr,
        r = this.screenArea(),
        i = bt * n,
        a = k();
      this.pings = this.pings.filter((o) => {
        let { ping: s, label: c } = o,
          l = t - s.at;
        if (l >= gt) return (c.destroy(), !1);
        let u = $(s.seat),
          d = Math.min(1, (gt - l) / 400),
          f = this.toScreen(s.x * q, s.y * q);
        if (f.x >= r.left + i && f.x <= r.right - i && f.y >= r.top + i && f.y <= r.bottom - i) {
          o.arrow = null;
          for (let t = 0; t + vt <= gt; t += _t) {
            let r = (l - t) / vt;
            if (r < 0 || r >= 1) continue;
            let i = yt * n * (a ? 0.7 : 1 - (1 - r) ** 2),
              o = (1 - r) * d;
            (e.lineStyle(5 * n, xt, 0.45 * o).strokeCircle(f.x, f.y, i),
              e.lineStyle(2.5 * n, u, o).strokeCircle(f.x, f.y, i));
          }
          let t = a ? 1 : Math.min(1, l / 160);
          return (
            e.fillStyle(xt, 0.6 * d).fillCircle(f.x, f.y, 7 * n * t),
            e.fillStyle(u, d).fillCircle(f.x, f.y, 5 * n * t),
            c
              .setOrigin(0.5, 0)
              .setPosition(Math.round(f.x), Math.round(f.y + 10 * n))
              .setAlpha(d),
            !0
          );
        }
        let p = j.Math.Clamp(f.x, r.left + i, r.right - i),
          m = j.Math.Clamp(f.y, r.top + i, r.bottom - i),
          h = Math.atan2(f.y - m, f.x - p);
        o.arrow = { x: p, y: m };
        let g = a ? 0 : Math.sin(l / 120) * 3 * n,
          _ = (e, t) => [p + Math.cos(h + t) * e, m + Math.sin(h + t) * e],
          v = (e) => [..._(e * 1.5 + g, 0), ..._(e, 2.4), ..._(e, -2.4)];
        return (
          e.fillStyle(xt, 0.6 * d).fillTriangle(...v(11 * n)),
          e.fillStyle(u, d).fillTriangle(...v(8 * n)),
          c
            .setOrigin(0.5, 0.5)
            .setPosition(Math.round(p - Math.cos(h) * 22 * n), Math.round(m - Math.sin(h) * 22 * n))
            .setAlpha(d),
          !0
        );
      });
    }
    pingArrowAt(e, t) {
      return (
        this.pings.find((n) => n.arrow && Math.hypot(n.arrow.x - e, n.arrow.y - t) < 24 * this.dpr)
          ?.ping ?? null
      );
    }
    screenArea() {
      let e = this.view?.insets ?? { top: 0, right: 0, bottom: 0, left: 0 };
      return {
        left: e.left * this.dpr,
        top: e.top * this.dpr,
        right: this.scale.width - e.right * this.dpr,
        bottom: this.scale.height - e.bottom * this.dpr,
      };
    }
    visible() {
      let { left: e, top: t, right: n } = this.screenArea(),
        r = this.cardLayout(),
        i = r.y - r.size / 2 - 22 * this.dpr;
      return { left: e, top: t, right: n, bottom: i, cx: (e + n) / 2, cy: (t + i) / 2 };
    }
    toScreen(e, t) {
      return { x: e * this.zoom + this.world.x, y: t * this.zoom + this.world.y };
    }
    toWorld(e, t) {
      return { x: (e - this.world.x) / this.zoom, y: (t - this.world.y) / this.zoom };
    }
    place(e, t, n, r) {
      (this.world.setPosition(Math.round(n - e * this.zoom), Math.round(r - t * this.zoom)),
        this.world.setScale(this.zoom));
    }
    applyCamera() {
      (this.world.setScale(this.zoom),
        this.world.setPosition(Math.round(this.world.x), Math.round(this.world.y)));
    }
    fitBoard(e) {
      let t = this.visible(),
        n = e.map((e) => e.x),
        r = e.map((e) => e.y),
        i = Math.min(0, ...n) - 1,
        a = Math.max(0, ...n) + 2,
        o = Math.min(0, ...r) - 1,
        s = Math.max(0, ...r) + 2,
        c = Math.min((t.right - t.left) / ((a - i) * q), (t.bottom - t.top) / ((s - o) * q)),
        l = Math.min(t.right - t.left, t.bottom - t.top) / this.dpr,
        u = (j.Math.Clamp(l * it, at, ot) * this.dpr) / q,
        d = J.reduce(
          (e, t) => (Math.abs(Math.log(t / u)) < Math.abs(Math.log(e / u)) ? t : e),
          J[0],
        );
      ((this.zoom = [...J].reverse().find((e) => e <= Math.min(c, d)) ?? J[0]),
        this.place(((i + a) / 2) * q, ((o + s) / 2) * q, t.cx, t.cy));
    }
    centreIdle() {
      (this.fitBoard([]),
        this.place(q / 2, q / 2, this.scale.width / 2, this.scale.height / 2),
        this.applyCamera());
    }
    zoomAbout(e, t, n) {
      let r = this.toWorld(t, n);
      ((this.zoom = j.Math.Clamp(e, J[0], J[J.length - 1])),
        this.place(r.x, r.y, t, n),
        this.drawChoices());
    }
    settleZoom(e, t) {
      let n = J.reduce(
          (e, t) => (Math.abs(Math.log(t / this.zoom)) < Math.abs(Math.log(e / this.zoom)) ? t : e),
          J[0],
        ),
        r = this.zoom,
        i = { t: 0 };
      this.tweens.add({
        targets: i,
        t: 1,
        duration: 180,
        ease: `Quad.Out`,
        onUpdate: () => this.zoomAbout(r + (n - r) * i.t, e, t),
      });
    }
    async glideTo(e, t, n, r = !1) {
      if (!r && this.time.now - this.lastUserMove < ct) return;
      let i = this.visible(),
        a = q * this.zoom * 0.6,
        o = this.toScreen(e * q + q / 2, t * q + q / 2);
      if (!r && o.x > i.left + a && o.x < i.right - a && o.y > i.top + a && o.y < i.bottom - a)
        return;
      let s = this.toWorld(i.cx, i.cy),
        c = { x: e * q + q / 2, y: t * q + q / 2 },
        l = { t: 0 };
      await V(this, {
        targets: l,
        t: 1,
        duration: 500,
        ease: `Sine.InOut`,
        onUpdate: () => {
          n() && this.place(s.x + (c.x - s.x) * l.t, s.y + (c.y - s.y) * l.t, i.cx, i.cy);
        },
      });
    }
    cellAt(e, t) {
      let n = this.toWorld(e, t);
      return { x: Math.floor(n.x / q), y: Math.floor(n.y / q), wx: n.x, wy: n.y };
    }
    pointerDown(e) {
      if ((this.touches.set(e.id, { x: e.x, y: e.y }), this.touches.size === 2)) {
        let [e, t] = [...this.touches.values()];
        ((this.pinch = { distance: Math.hypot(e.x - t.x, e.y - t.y), zoom: this.zoom }),
          this.cancelLongPress(),
          (this.press = null));
        return;
      }
      let t = this.hitUi(e.x, e.y);
      ((this.press = { id: e.id, x: e.x, y: e.y, at: this.time.now, moved: !1, ui: t }),
        this.cancelLongPress(),
        !t && (this.longPress = this.time.delayedCall(Y, () => this.inspect(e.x, e.y))));
    }
    pointerMove(e) {
      if (!e.isDown) return;
      let t = this.touches.get(e.id);
      if ((this.touches.set(e.id, { x: e.x, y: e.y }), this.pinch && this.touches.size >= 2)) {
        let [n, r] = [...this.touches.values()],
          i = Math.hypot(n.x - r.x, n.y - r.y),
          a = { x: (n.x + r.x) / 2, y: (n.y + r.y) / 2 };
        (t &&
          this.world.setPosition(this.world.x + (e.x - t.x) / 2, this.world.y + (e.y - t.y) / 2),
          this.zoomAbout(this.pinch.zoom * (i / Math.max(1, this.pinch.distance)), a.x, a.y),
          (this.lastUserMove = this.time.now));
        return;
      }
      let n = this.press;
      n &&
        n.id === e.id &&
        (!n.moved &&
          Math.hypot(e.x - n.x, e.y - n.y) > st * this.dpr &&
          ((n.moved = !0),
          this.cancelLongPress(),
          this.inspectLayer.removeAll(!0),
          n.ui === `card` &&
            this.view?.mode === `place` &&
            this.shown.hand &&
            (this.dragging = { cell: null })),
        n.moved &&
          (this.dragging
            ? this.dragHand(e.x, e.y)
            : n.ui ||
              (t &&
                (this.world.setPosition(
                  Math.round(this.world.x + e.x - t.x),
                  Math.round(this.world.y + e.y - t.y),
                ),
                (this.lastUserMove = this.time.now)))));
    }
    pointerUp(e) {
      if ((this.touches.delete(e.id), this.cancelLongPress(), this.pinch)) {
        if (this.touches.size < 2) {
          let e = this.visible();
          ((this.pinch = null), this.settleZoom(e.cx, e.cy));
        }
        return;
      }
      let t = this.press;
      if (((this.press = null), !t || t.id !== e.id)) return;
      if (this.dragging) {
        let e = this.dragging.cell;
        ((this.dragging = null),
          this.dragImage.setVisible(!1),
          e && this.handlers.onCell(e.x, e.y),
          this.drawChoices());
        return;
      }
      if (t.moved) return;
      if ((this.inspectLayer.removeAll(!0), t.ui)) {
        this.player.busy || this.pressUi(t.ui);
        return;
      }
      let n = this.pingArrowAt(e.x, e.y);
      if (n) {
        ((this.lastUserMove = this.time.now), this.glideTo(n.x - 0.5, n.y - 0.5, () => !0, !0));
        return;
      }
      this.tap(e.x, e.y);
    }
    tap(e, t) {
      let n = this.view;
      if (!n) return;
      if (n.pinging) {
        let n = this.toWorld(e, t),
          r = (e) => Math.round((e / q) * 100) / 100;
        this.handlers.onPing(r(n.x), r(n.y));
        return;
      }
      if (this.player.busy) return;
      let r = this.cellAt(e, t);
      if (n.mode === `meeple` && n.placed) {
        let e = n.placed;
        if (r.x !== e.x || r.y !== e.y) return;
        let t = null,
          i = 14;
        for (let a of n.spots) {
          let n = this.spotOf(e, a),
            o = Math.hypot(n.x - r.wx, n.y - r.wy);
          o < i && ((t = a), (i = o));
        }
        let a = this.regionAt(e, r.wx, r.wy);
        (t === null && a !== null && n.spots.includes(a) && (t = a),
          t !== null && (t !== n.picked && this.sfx(`pick`), this.handlers.onRegion(t)));
        return;
      }
      n.mode === `place` && this.handlers.onCell(r.x, r.y);
    }
    dragHand(e, t) {
      let n = this.view,
        r = this.shown.hand;
      if (!n || !r) return;
      let i = q * this.zoom;
      (this.card.setVisible(!1),
        this.dragImage
          .setVisible(!0)
          .setFrame(Z(r.tile, n.handRot))
          .setDisplaySize(i, i)
          .setPosition(e, t));
      let a = this.cellAt(e, t),
        o = n.legal.some((e) => e.x === a.x && e.y === a.y);
      if (o) {
        let e = this.tileBox(a.x, a.y);
        this.dragImage.setPosition(Math.round(e.cx), Math.round(e.cy));
      }
      let s = this.dragging?.cell;
      ((this.dragging = { cell: o ? { x: a.x, y: a.y } : null }),
        (s?.x !== this.dragging.cell?.x || s?.y !== this.dragging.cell?.y) && this.drawChoices());
    }
    wheel(e, t) {
      let n = J.findIndex((e) => e >= this.zoom - 1e-6),
        r =
          t < 0
            ? J[Math.min(J.length - 1, (J[n] === this.zoom ? n : n - 1) + 1)]
            : J[Math.max(0, n - 1)];
      if (r === void 0 || r === this.zoom) return;
      this.lastUserMove = this.time.now;
      let i = this.zoom,
        a = { t: 0 };
      this.tweens.add({
        targets: a,
        t: 1,
        duration: 140,
        ease: `Quad.Out`,
        onUpdate: () => this.zoomAbout(i + (r - i) * a.t, e.x, e.y),
      });
    }
    cancelLongPress() {
      (this.longPress?.remove(), (this.longPress = null));
    }
    regionAt(e, t, n) {
      if (!this.regionIds) return null;
      let r = Math.floor(t - e.x * q),
        i = Math.floor(n - e.y * q);
      if (r < 0 || i < 0 || r >= q || i >= q) return null;
      let a = this.regionIds[((e.tile * q + i) * this.regionWidth + e.rot * q + r) * 4];
      return a ? a - 1 : null;
    }
    inspect(e, t) {
      this.press = null;
      let n = this.cellAt(e, t),
        r = S(this.shown.board),
        i = r.get(_(n.x, n.y));
      if (!i) return;
      let a = this.regionAt(i, n.wx, n.wy);
      if (a === null) return;
      this.inspectLayer.removeAll(!0);
      let o = ie(r),
        s = o.features[o.of.get(h(i.x, i.y, a))],
        c = this.shown.meeples.filter((e) => o.of.get(h(e.x, e.y, e.region)) === s.id),
        l = [...new Set(c.map((e) => e.seat))],
        u = l.length === 1 ? $(l[0]) : 16777215,
        d = this.glowNodes(this.inspectLayer, s.nodes, u, 0.8, r),
        f = { city: `Thành`, road: `Đường`, monastery: `Tu viện`, field: `Đồng cỏ` },
        p = l.length ? `${c.length} dân làng` : `chưa ai chiếm`,
        m = s.kind === `field` ? `` : s.complete ? `, đã xong` : `, chưa xong`;
      (this.say(`${f[s.kind]} ${s.tiles} thẻ${m}, ${p}`, `info`),
        this.time.delayedCall(2200, () => {
          for (let e of d)
            e.active &&
              this.tweens.add({
                targets: e,
                alpha: 0,
                duration: 300,
                onComplete: () => e.destroy(),
              });
        }));
    }
  },
  Pt = (e) => (t) => new Nt(t, e),
  Ft = (e, t = 0.15) =>
    e.flatMap(([e, n, r]) => [
      { freq: e, at: n, length: r, wave: `sawtooth`, level: t * 0.5 },
      { freq: e / 2, at: n, length: r, wave: `triangle`, level: t },
    ]),
  It = {
    turn: N,
    lift: F((e, t, n, r) => {
      L(e, t, n, r, {
        at: 0,
        length: 0.42,
        level: 0.55,
        filter: `bandpass`,
        freq: 420,
        sweepTo: 1700,
        q: 1.3,
        attack: 0.25,
      });
    }),
    flip: F((e, t, n, r) => {
      (L(e, t, n, r, {
        at: 0,
        length: 0.16,
        level: 0.2,
        filter: `bandpass`,
        freq: 900,
        sweepTo: 3600,
        q: 1.2,
        attack: 0.1,
      }),
        L(e, t, n, r, { at: 0.15, length: 0.03, level: 0.32, filter: `highpass`, freq: 2800 }),
        I(e, t, n, r, 0.16, 1568, 0.35, 0.05));
    }),
    rotate: F((e, t, n, r) => {
      (L(e, t, n, r, {
        at: 0,
        length: 0.12,
        level: 0.1,
        filter: `bandpass`,
        freq: 1100,
        sweepTo: 1700,
        q: 2.5,
        attack: 0.05,
      }),
        L(e, t, n, r, { at: 0.13, length: 0.025, level: 0.22, filter: `highpass`, freq: 2400 }),
        R(e, t, n, r, 0.13, 520, 330, 0.04, 0.18));
    }),
    try: F((e, t, n, r) => {
      (R(e, t, n, r, 0, 340, 210, 0.06, 0.32),
        L(e, t, n, r, { at: 0, length: 0.03, level: 0.14, filter: `highpass`, freq: 2600 }));
    }),
    slide: F((e, t, n, r) => {
      L(e, t, n, r, {
        at: 0,
        length: 0.2,
        level: 0.7,
        filter: `bandpass`,
        freq: 700,
        sweepTo: 1400,
        q: 1.2,
        attack: 0.06,
      });
    }),
    fly: F((e, t, n, r) => {
      L(e, t, n, r, {
        at: 0,
        length: 0.42,
        level: 0.6,
        filter: `bandpass`,
        freq: 500,
        sweepTo: 2e3,
        q: 0.9,
        attack: 0.3,
      });
    }),
    drop: F((e, t, n, r) => {
      (R(e, t, n, r, 0, 170, 60, 0.2, 0.95),
        L(e, t, n, r, { at: 0, length: 0.1, level: 0.42, filter: `lowpass`, freq: 700 }),
        L(e, t, n, r, {
          at: 0.01,
          length: 0.26,
          level: 0.1,
          filter: `bandpass`,
          freq: 2600,
          sweepTo: 1200,
          q: 0.9,
          attack: 0.02,
        }),
        R(e, t, n, r, 0.16, 220, 120, 0.05, 0.22));
    }),
    pick: F((e, t, n, r) => {
      (R(e, t, n, r, 0, 900, 620, 0.035, 0.28), I(e, t, n, r, 0, 1760, 0.08, 0.05));
    }),
    meeple: F((e, t, n, r) => {
      (R(e, t, n, r, 0, 480, 260, 0.07, 0.55),
        L(e, t, n, r, { at: 0, length: 0.03, level: 0.2, filter: `bandpass`, freq: 2e3, q: 2 }),
        R(e, t, n, r, 0.12, 560, 320, 0.05, 0.25));
    }),
    trace: F((e, t, n, r) => {
      I(e, t, n, r, 0, 1046.5, 0.3, 0.11);
    }),
    shield: F((e, t, n, r) => {
      (I(e, t, n, r, 0, 2093, 0.6, 0.12), I(e, t, n, r, 0.04, 3136, 0.45, 0.06));
    }),
    city: P(
      A(
        Ft(
          [
            [392, 0, 0.14],
            [523.25, 0.14, 0.14],
            [659.25, 0.28, 0.5],
            [523.25, 0.28, 0.5],
          ],
          0.13,
        ),
      ),
    ),
    road: F((e, t, n, r) => {
      [0, 0.11, 0.3, 0.41].forEach((i, a) => {
        (R(e, t, n, r, i, a % 2 ? 760 : 900, 520, 0.05, 0.3 - a * 0.04),
          L(e, t, n, r, {
            at: i,
            length: 0.025,
            level: 0.14 - a * 0.02,
            filter: `bandpass`,
            freq: 2400,
            q: 2,
          }));
      });
    }),
    bell: Ce((e, t, n, r) => {
      (I(e, t, n, r, 0, 523.25, 2.4, 0.18),
        I(e, t, n, r, 0, 1046.5, 1.2, 0.05),
        I(e, t, n, r, 0.6, 392, 2.6, 0.16),
        I(e, t, n, r, 0.6, 784, 1.3, 0.04));
    }),
    field: P(
      A(
        ((e, t = 0.14) =>
          e.flatMap(([e, n, r]) => [
            { freq: e, at: n, length: r, wave: `sine`, level: t },
            { freq: e, at: n, length: r, wave: `square`, level: t * 0.08 },
          ]))(
          [
            [587.33, 0, 0.22],
            [659.25, 0.22, 0.14],
            [783.99, 0.36, 0.6],
          ],
          0.12,
        ),
      ),
    ),
    points: F((e, t, n, r) => {
      [784, 1046.5, 1318.5].forEach((i, a) => I(e, t, n, r, a * 0.055, i, 0.45, 0.12));
    }),
    bigHit: Ce((e, t, n, r) => {
      (R(e, t, n, r, 0, 110, 36, 0.55, 0.95),
        L(e, t, n, r, { at: 0, length: 0.25, level: 0.4, filter: `lowpass`, freq: 500 }),
        [1568, 2093, 2637].forEach((i, a) => I(e, t, n, r, 0.12 + a * 0.05, i, 0.7, 0.07)));
    }),
    coin: F((e, t, n, r) => {
      (I(e, t, n, r, 0, 1318.5, 0.35, 0.14), I(e, t, n, r, 0.06, 1975.5, 0.45, 0.12));
    }),
    home: A([
      { freq: 360, slideTo: 980, at: 0, length: 0.1, wave: `sine`, level: 0.22 },
      { freq: 700, slideTo: 1400, at: 0.42, length: 0.07, wave: `sine`, level: 0.24 },
    ]),
    discard: F((e, t, n, r) => {
      we(e, t, n, r, 0, 220, 110, 0.4, 0.13);
    }),
    ping: F((e, t, n, r) => {
      (I(e, t, n, r, 0, 1568, 0.4, 0.1), I(e, t, n, r, 0.1, 2349.3, 0.5, 0.08));
    }),
    nope: F((e, t, n, r) => {
      we(e, t, n, r, 0, 180, 120, 0.18, 0.11);
    }),
    final: P(
      A(
        Ft(
          [
            [293.66, 0, 0.2],
            [440, 0.2, 0.2],
            [587.33, 0.4, 0.9],
            [440, 0.4, 0.9],
          ],
          0.13,
        ),
      ),
    ),
    win: P(
      A([
        ...Ft([
          [392, 0, 0.16],
          [523.25, 0.16, 0.16],
          [659.25, 0.32, 0.16],
          [783.99, 0.48, 0.5],
          [659.25, 0.98, 0.14],
          [783.99, 1.12, 1.1],
        ]),
        ...Ft(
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
    lose: de.lose,
  },
  Lt = {
    rotate: `select`,
    try: `select`,
    slide: `select`,
    pick: `select`,
    drop: `place`,
    meeple: `place`,
    road: `place`,
    field: `place`,
    city: `heavy`,
    bell: `heavy`,
    bigHit: `heavy`,
    nope: `invalid`,
    win: `win`,
    lose: `loss`,
  },
  Rt = {
    MATCH_NOT_PLAYING: `Ván chưa bắt đầu.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    WRONG_PHASE: `Chưa làm được việc này lúc này.`,
    DOES_NOT_FIT: `Thẻ không khớp ở chỗ này.`,
    BAD_REGION: `Không đặt dân làng ở đó được.`,
    NO_FARMERS: `Ván này không có nông dân.`,
    OCCUPIED: `Vùng này đã có dân làng.`,
    NO_MEEPLES: `Bạn đã hết dân làng.`,
  },
  zt = [];
function Bt(e, t) {
  if (!e) return t;
  try {
    return JSON.parse(e);
  } catch {
    return t;
  }
}
function Vt() {
  let t = p({ gameId: `carcassonne`, rejectionText: Rt }),
    { room: i, state: o, send: s } = t,
    c = t.localPlayer?.seat ?? null,
    l = t.matchStatus === `playing`,
    u = o?.board ?? `[]`,
    d = (0, U.useMemo)(() => Bt(u, []), [u]),
    f = o?.meeples ?? `[]`,
    m = (0, U.useMemo)(() => Bt(f, []), [f]),
    h = o?.discarded ?? `[]`,
    g = (0, U.useMemo)(() => Bt(h, []), [h]),
    _ = o?.seatOrder ?? ``,
    v = o?.seats,
    y = (0, U.useMemo)(
      () =>
        _
          ? _.split(`,`).map((e) => {
              let t = v?.[e];
              return {
                seat: e,
                name: t?.name || `Ghế ${e}`,
                score: t?.score ?? 0,
                meeples: t?.meeples ?? 7,
                gone: t?.gone ?? !1,
                bot: t?.bot ?? !1,
                isMe: e === c,
              };
            })
          : [],
      [c, v, _],
    ),
    ne = o?.stepSeq ?? 0,
    re = o?.stepEvents ?? `[]`,
    ie = (0, U.useMemo)(() => {
      let e = Bt(re, zt);
      return { seq: ne, events: Array.isArray(e) ? e : zt };
    }, [re, ne]),
    b = o?.phase ?? `place`,
    x = o?.turnSeat || null,
    C = o && o.tile >= 0 ? o.tile : null,
    w = t.connectionStatus === `connected`,
    T = l && w && c !== null && x === c,
    ae = o?.farmers ?? n.farmers,
    E = (0, U.useMemo)(() => (T && b === `place` && C !== null ? te(S(d), C) : []), [d, T, b, C]),
    D = b === `meeple` ? (d.at(-1) ?? null) : null,
    oe = y.find((e) => e.isMe)?.meeples ?? 0,
    se = (0, U.useMemo)(() => (T && D ? ee(S(d), m, D, oe, ae) : []), [d, ae, T, m, oe, D]),
    ce = (0, U.useCallback)((e) => s(e), [s]),
    le = o?.bots,
    ue = le?.length ?? 0,
    O = (0, U.useMemo)(() => Array.from(le ?? []), [le, ue]),
    de = (0, U.useCallback)(() => s({ type: `ADD_BOT` }), [s]),
    k = (0, U.useCallback)((e) => s({ type: `REMOVE_BOT`, index: e }), [s]),
    fe = (0, U.useCallback)((e) => i?.send(a, e), [i]),
    pe = o?.selection ?? ``,
    [A, me] = (0, U.useState)([]),
    j = (0, U.useRef)(0),
    he = (0, U.useRef)(-1 / 0),
    ge = (0, U.useCallback)((e) => {
      (j.current++, me((t) => [...t.slice(-7), { ...e, id: j.current, at: performance.now() }]));
    }, []);
  (0, U.useEffect)(() => {
    if (i) return i.onMessage(r, ge);
  }, [ge, i]);
  let _e = (0, U.useCallback)(
      (e, t) => {
        let n = performance.now();
        return !i || !c || n - he.current < 1e3
          ? !1
          : ((he.current = n), i.send(r, { x: e, y: t }), ge({ seat: c, x: e, y: t }), !0);
      },
      [ge, c, i],
    ),
    ve = (0, U.useMemo)(() => {
      let t = e(pe);
      return t && C !== null && b === `place` ? { tile: C, ...t } : null;
    }, [b, pe, C]);
  return {
    ...t,
    mySeat: c,
    board: d,
    meeples: m,
    discarded: g,
    seats: y,
    step: ie,
    phase: b,
    turnSeat: x,
    tile: C,
    isMyTurn: T,
    legal: E,
    placed: D,
    spots: se,
    act: ce,
    bots: O,
    addBot: de,
    removeBot: k,
    sendTry: fe,
    selection: pe,
    pings: A,
    sendPing: _e,
    tried: ve,
    deckLeft: o?.deckLeft ?? 0,
    turnSecondsLeft: (o?.secondsLeft ?? -1) >= 0 ? o.secondsLeft : null,
    settings: { turnSeconds: o?.turnSeconds ?? n.turnSeconds, farmers: ae },
  };
}
var Ht = 860,
  Ut = 1200,
  Wt = 5,
  Gt = w.length - 1;
function Kt(e, t, n) {
  for (let r = 1; r <= 4; r++) {
    let i = (t + n * r + 8) % 4;
    if (e.includes(i)) return i;
  }
  return t;
}
function qt({ player: e, onHome: t }) {
  let n = Vt(),
    r = pe(It, Lt),
    a = se(`carcassonne`, `board`, ne, n.art),
    s = (0, U.useMemo)(() => Pt(a), [a]),
    p = (0, U.useMemo)(() => ({ fill: !0, resolution: `device`, backgroundColor: a.ground }), [a]),
    { insets: h, bottomRef: g } = ge(),
    [_, v] = Ee(),
    ee = v !== null && v.width >= Ht && v.width >= v.height,
    [y, te] = (0, U.useState)({ top: 0, left: 0 }),
    re = (0, U.useCallback)((e) => te((t) => (t.top === e.top && t.left === e.left ? t : e)), []),
    [ie, b] = (0, U.useState)(!1),
    [x, S] = (0, U.useState)(!1),
    [C, w] = (0, U.useState)(!1),
    [T, ae] = (0, U.useState)(null),
    [D, oe] = (0, U.useState)({}),
    ce = (0, U.useCallback)(
      (e) => oe((t) => (JSON.stringify(t) === JSON.stringify(e) ? t : e)),
      [],
    ),
    [le, ue] = (0, U.useState)(null),
    [O, de] = (0, U.useState)(!1),
    k = n.matchStatus === `won` || n.matchStatus === `draw`,
    {
      showResult: fe,
      showLobby: A,
      peeking: me,
      covered: j,
      dismissResult: ve,
      peek: ye,
      showResultAgain: be,
    } = _e(n, { hold: O, delayMs: k ? Ut : 0 }),
    M = (0, U.useMemo)(() => Te(n), [n]),
    xe = c(n.chat.messages),
    N = (n.matchStatus === `playing` || (k && !A)) && n.board.length > 0,
    { isMyTurn: P, phase: F, tile: I, legal: L, placed: Ce, spots: we, act: R, mySeat: Oe } = n,
    ke = N && Oe !== null,
    z = C && ke;
  (0, U.useEffect)(() => {
    if (!z) return;
    let e = (e) => e.key === `Escape` && w(!1);
    return (window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e));
  }, [z]);
  let B = P && (F === `draw` || F === `place` || F === `meeple`) ? F : `watch`,
    Me = `${n.state?.game ?? 0}:${n.deckLeft}:${n.turnSeat}:${F}`,
    [Ne, Fe] = (0, U.useState)({ key: ``, handRot: 0, pending: null, picked: null }),
    V = Ne.key === Me ? Ne : { key: Me, handRot: 0, pending: null, picked: null },
    H = (e) => Fe({ ...V, ...e }),
    [Ie, Le] = (0, U.useState)(null),
    Re = (e) => Le((t) => ({ id: (t?.id ?? 0) + 1, text: e })),
    [ze, Be] = (0, U.useState)(n.feedback);
  n.feedback !== ze && (Be(n.feedback), n.feedback && Re(n.feedback));
  let G = (e, t) => L.filter((n) => n.x === e && n.y === t).map((e) => e.rot),
    We = (e, t) => {
      if (B !== `place` || I === null || O) return;
      let i = G(e, t);
      if (!i.length) {
        n.board.some((n) => n.x === e && n.y === t) || (r(`nope`), Re(`Thẻ không khớp ở ô này`));
        return;
      }
      let a =
        V.pending && V.pending.x === e && V.pending.y === t
          ? Kt(i, V.pending.rot, 1)
          : i.includes(V.handRot)
            ? V.handRot
            : Kt(i, V.handRot, 1);
      H({ pending: { tile: I, x: e, y: t, rot: a }, handRot: a });
    },
    Ge = (e) => {
      if (B === `place`) {
        if (V.pending) {
          let t = Kt(G(V.pending.x, V.pending.y), V.pending.rot, e);
          H({ pending: { ...V.pending, rot: t }, handRot: t });
        } else H({ handRot: (V.handRot + e + 4) % 4 });
      }
    },
    Ke = () => {
      let e = V.pending;
      B === `place` && e && R({ type: `PLACE_TILE`, x: e.x, y: e.y, rot: e.rot });
    },
    qe = (e) => {
      B === `meeple` &&
        (V.picked === e ? R({ type: `PLACE_MEEPLE`, region: e }) : H({ picked: e }));
    },
    Je = () => {
      B === `meeple` && V.picked !== null && R({ type: `PLACE_MEEPLE`, region: V.picked });
    },
    K = () => {
      B === `draw` && !O && R({ type: `DRAW_TILE` });
    },
    Ze = () => {
      B === `meeple` && R({ type: `PLACE_MEEPLE`, region: null });
    },
    Qe = (e, t) => {
      n.sendPing(e, t) ? w(!1) : Re(`Chờ một chút rồi ping tiếp`);
    },
    $e = De(Ye, { on: N && n.matchStatus === `playing`, intensity: Xe(n.deckLeft, Gt) }),
    et = {
      onCell: We,
      onPing: Qe,
      onTurn: Ge,
      onRegion: qe,
      onBag: () => b(!0),
      onDraw: K,
      onShown: ae,
      onBusy: de,
      onSound: r,
      onDuck: () => $e.current?.duck(0.6, 1.2),
    },
    tt = (0, U.useMemo)(
      () => ({ top: y.top, right: 0, bottom: h.bottom, left: y.left }),
      [y.left, y.top, h.bottom],
    ),
    nt = V.pending ? G(V.pending.x, V.pending.y).length : 0;
  Pe(i(V.pending), B === `place`, n.sendTry, n.selection);
  let rt = B === `place` ? V.pending : n.tried,
    q = n.state?.game ?? 0,
    J = `${n.roomId}:${q}`,
    [it, at] = (0, U.useState)(null);
  n.state && n.matchStatus && n.matchStatus !== `playing` && it !== q && at(q);
  let ot = it === q - 1,
    st = le === (n.state?.game ?? 0),
    Y = (0, U.useMemo)(() => {
      let e = {},
        t = {},
        r = {};
      for (let i of n.seats) ((e[i.seat] = i.score), (t[i.seat] = i.meeples), (r[i.seat] = i.name));
      return {
        scores: e,
        supply: t,
        names: r,
        gone: n.seats.filter((e) => e.gone).map((e) => e.seat),
      };
    }, [n.seats]),
    ct = (0, U.useMemo)(
      () => (I !== null && n.turnSeat && F === `place` ? { tile: I, seat: n.turnSeat } : null),
      [F, n.turnSeat, I],
    ),
    X = n.seats.find((e) => e.seat === n.turnSeat)?.name ?? ``,
    lt = n.matchStatus === `playing` && F === `draw` && B !== `draw` && X ? X : null,
    ut = (0, U.useMemo)(
      () =>
        N
          ? {
              matchKey: J,
              fresh: ot,
              board: n.board,
              meeples: n.meeples,
              hand: ct,
              me: Oe,
              turnSeat: n.turnSeat,
              mode: B,
              handRot: V.handRot,
              legal: L,
              pending: rt,
              placed: B === `meeple` ? Ce : null,
              spots: we,
              picked: V.picked,
              farmers: n.settings.farmers,
              deckLeft: n.deckLeft,
              turnName: X,
              drawer: lt,
              step: n.step,
              insets: tt,
              anchors: D,
              scores: Y.scores,
              supply: Y.supply,
              names: Y.names,
              territory: x,
              gone: Y.gone,
              speed: st ? 3 : 1,
              pinging: z,
              pings: n.pings,
              toast: Ie,
            }
          : null,
      [
        D,
        Y,
        V.handRot,
        V.picked,
        lt,
        X,
        st,
        ot,
        ct,
        N,
        L,
        J,
        B,
        Oe,
        Ce,
        n.board,
        rt,
        n.deckLeft,
        n.meeples,
        n.pings,
        n.settings.farmers,
        n.step,
        n.turnSeat,
        we,
        x,
        Ie,
        tt,
        z,
      ],
    );
  return (
    Se(P && !O ? n.turnSecondsLeft : null, Wt, Wt),
    (0, W.jsx)(u, {
      session: n,
      player: e,
      onHome: t,
      rosterInCanvas: !0,
      dockRoomButtons: !0,
      music: !0,
      playStatus: P ? `Đến lượt bạn` : n.isSpectator ? `Đang xem Lãnh Địa` : `Đang chơi Lãnh Địa`,
      settings: (0, W.jsx)(o, { session: n }),
      guide: (0, W.jsx)(je, { atlas: a.tiles, farmers: n.settings.farmers }),
      canvas: (0, W.jsxs)(`div`, {
        ref: _,
        className: `carc-theme carc-stage`,
        children: [
          (0, W.jsx)(he, {
            createScene: s,
            handlers: et,
            view: ut,
            size: p,
            className: `carc-board`,
            label: `Bàn Lãnh Địa`,
          }),
          (0, W.jsxs)(`div`, {
            className: `carc-overlays`,
            children: [
              N &&
                (0, W.jsx)(Ve, {
                  session: M,
                  side: ee,
                  bubbles: A ? null : xe,
                  shown: O ? T : null,
                  onCover: re,
                  onAnchors: ce,
                  dimmed: j,
                }),
              fe && (0, W.jsx)(l, { result: He(n), onNext: ve, onViewBoard: ye }),
              A && (0, W.jsx)(Jt, { session: n, bubbles: xe }),
              (0, W.jsx)(m, {
                dockRef: g,
                className: `carc-bottom`,
                children: (0, W.jsxs)(`div`, {
                  className: `carc-dock-row`,
                  children: [
                    N &&
                      (0, W.jsxs)(`button`, {
                        type: `button`,
                        className: `btn game-btn carc-territory`,
                        "aria-label": `Lãnh địa`,
                        "aria-pressed": x,
                        title: `Lãnh địa`,
                        onClick: () => S((e) => !e),
                        children: [
                          (0, W.jsx)(E, {
                            src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAPklEQVR4nGNgIAf8////P7FqGYnVwMjICFbLRKprmIhyBiPEdKI0MCIpJkrDfyjAECTGaUTZMAAaYO4n1h8AA5UcAmS8kxMAAAAASUVORK5CYII=`,
                            size: 16,
                            pixelated: !0,
                          }),
                          (0, W.jsx)(`span`, {
                            className: `carc-territory-label`,
                            children: `Lãnh địa`,
                          }),
                        ],
                      }),
                    ke &&
                      (0, W.jsxs)(`button`, {
                        type: `button`,
                        className: `btn game-btn carc-ping`,
                        "aria-label": `Ping`,
                        "aria-pressed": z,
                        title: `Chạm vào bàn để chỉ cho mọi người`,
                        onClick: () => w((e) => !e),
                        children: [
                          (0, W.jsx)(E, {
                            src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAP0lEQVR42mNgwAL+4wAMhAAhhXjlibIBl1pSNGPVQ5EBuDQTE4BgcWySxMbCcDaApEAc+HRAlaRMlcxEbnYGAD6ZLuBwhbu0AAAAAElFTkSuQmCC`,
                            size: 16,
                            pixelated: !0,
                          }),
                          (0, W.jsx)(`span`, { className: `carc-ping-label`, children: `Ping` }),
                        ],
                      }),
                    n.isSpectator
                      ? (0, W.jsx)(f, { session: n })
                      : N &&
                        !k &&
                        (0, W.jsx)(Ue, {
                          session: n,
                          mode: B,
                          busy: O,
                          canTurn: ct !== null && (!V.pending || nt > 1),
                          canPlace: V.pending !== null,
                          canMeeple: V.picked !== null,
                          onDraw: K,
                          onTurn: () => Ge(1),
                          onPlace: Ke,
                          onMeeple: Je,
                          onSkip: Ze,
                        }),
                    k &&
                      O &&
                      !st &&
                      (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `btn game-btn`,
                        onClick: () => ue(n.state?.game ?? 0),
                        children: `Tua nhanh`,
                      }),
                    me && (0, W.jsx)(d, { className: `btn game-btn carc-peek`, onClick: be }),
                  ],
                }),
              }),
              (0, W.jsx)(Ae, { session: n, atlas: a.tiles, open: ie, onClose: () => b(!1) }),
            ],
          }),
        ],
      }),
    })
  );
}
function Jt({ session: e, bubbles: t }) {
  let [n, r] = (0, U.useState)(null),
    i = (0, U.useCallback)(() => r(null), []),
    a = !!(e.sessionId && e.sessionId === e.ownerSessionId) && e.matchStatus !== `playing`,
    o = e.players.length + e.bots.length,
    s = e.bots.map((t, n) => ({
      id: `bot:${t}`,
      name: t,
      avatar: Le(t),
      status: { label: `Máy` },
      ...(a
        ? {
            onSelect: (t) =>
              r({
                anchor: t,
                items: [
                  { label: `Bỏ máy`, icon: Me, tone: `danger`, onPick: () => e.removeBot(n) },
                ],
              }),
          }
        : {}),
    }));
  return (0, W.jsxs)(W.Fragment, {
    children: [
      (0, W.jsx)(me, {
        session: e,
        bubbles: t,
        startBlockedReason: o < 2 ? `Cần ít nhất 2 người: chạm một chỗ trống để thêm máy.` : null,
        extraEntries: s,
        ...(a && o < 5
          ? {
              onEmptySelect: (t) =>
                r({ anchor: t, items: [{ label: `Thêm máy`, icon: B, onPick: e.addBot }] }),
            }
          : {}),
      }),
      n && a && (0, W.jsx)(Ne, { anchor: n.anchor, items: n.items, onClose: i }),
    ],
  });
}
export { qt as default };
