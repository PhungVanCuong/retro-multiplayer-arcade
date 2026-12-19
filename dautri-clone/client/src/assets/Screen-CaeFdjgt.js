import {
  B as e,
  Sa as t,
  _a as n,
  ba as r,
  fa as i,
  ma as a,
  va as o,
  xa as s,
  ya as c,
} from "./dist-BHXiPZMe.js";
import { H as l } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as u,
  T as d,
  i as f,
  n as p,
  o as m,
  r as h,
  t as g,
  w as _,
} from "./useGameSession-BmMjMxGP.js";
import { t as v } from "./react-Cvdyeg_0.js";
import { t as y } from "./jsx-runtime-NZYk81nU.js";
import { n as b } from "./artPacks-D-YXwl1A.js";
import { t as x } from "./matchResult-htm9Q0XS.js";
import { t as S } from "./cardDecks-CHcGXFSq.js";
import { b as C } from "./daoChinhArt-BWktG53T.js";
import { at as w, en as T, et as E, q as D } from "./index-CZ_B3WAM.js";
import { t as ee } from "./BaiBipGuide-BA7dR_Jf.js";
import { t as te } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as O } from "./phaser.esm-CTbIuaw5.js";
import { t as ne } from "./PhaserCanvas-Kxp5X29a.js";
import { t as re } from "./useOverlayInsets-K-HKllx1.js";
import { t as ie } from "./useResultPanel-DC9PQ5a_.js";
import { t as k } from "./TableSeatCard-0CEO3fIC.js";
import { r as ae } from "./useAwaySeconds-BYcLI_30.js";
import { t as A } from "./fonts-CL3vIUaA.js";
import { r as j } from "./boardFx-BKhpmnDw.js";
import { n as M, t as N } from "./sceneFx-CLnYWPzj.js";
import { t as P } from "./tableSeat-BybRhx9h.js";
import { t as F } from "./card_draw_1-BrH9ZIKQ.js";
import { n as I, t as L } from "./card_draw_3-Ch6P7_Dg.js";
import { t as R } from "./turnSound-DQ8asRmF.js";
import { t as oe } from "./useCountdownTicks-wUqv8bi8.js";
import { t as z } from "./baiBipSynth-CkLJPNEL.js";
/* empty css                    */ import { t as se } from "./finishedMatch-RHCyBnOf.js";
var B = v(),
  V = {
    riffles: 4,
    riffleMs: 410,
    shuffleMs: 2e3,
    tableFlipMs: 830,
    tableCardMs: 2700,
    dealStartMs: 4700,
    dealStepMs: 110,
    dealFlightMs: 520,
    playFlightMs: 560,
    playStepMs: 160,
    spotlightInMs: 400,
    boltMs: 450,
    disbeliefMs: 570,
    disbeliefHoldMs: 900,
    revealOffMs: 1800,
    revealFlipMs: 3350,
    zoomMs: 650,
    flipMs: 360,
    checkMs: 450,
    bombDropMs: 900,
    bombRollMs: 700,
    snipMs: 260,
    cutBlastMs: 800,
  },
  ce = (e) => V.revealFlipMs + V.flipMs + 200 + e * V.checkMs,
  H = (e) => ce(e) + 150;
function le(e) {
  let t = e.players
      .filter((e) => e.seat && a.includes(e.seat))
      .sort((e, t) => Number(e.seat) - Number(t.seat)),
    n = t.findIndex((t) => t.sessionId === e.sessionId),
    r = t.length
      ? C(
          e,
          t.map((e) => e.seat),
        )
      : null,
    i = Math.max(0, n >= 0 ? n : t.findIndex((e) => e.seat === r));
  return [...t.slice(i), ...t.slice(0, i)].map((t) => {
    let n = e.state?.players?.[t.sessionId];
    return {
      seat: t.seat,
      name: t.name,
      cardCount: n?.cardCount ?? 0,
      alive: n?.alive ?? !0,
      wires: n?.wires ?? 0,
      isMe: t.sessionId === e.sessionId,
      isTurn:
        e.matchStatus === `playing` && e.phase === `turn` && t.seat === e.state?.currentPlayer,
    };
  });
}
var ue = (e) => Array.from({ length: e }, (e, t) => ({ id: -1 - t, rank: `Q`, art: `back` }));
function de(e) {
  if (!e.alive) return `Đã nổ tung`;
  let t = 6 - r(e.wires).length;
  return `${e.cardCount} lá, bom còn ${t}/6 dây`;
}
var U = [15025725, 3108832, 15909434, 3057738, 15921124, 10181862],
  W = (e) => o[n[e] ?? `red`];
function G(e, t) {
  return t && t === e.mySeat ? `Bạn` : (e.players.find((e) => e.seat === t)?.name ?? `Ghế ${t}`);
}
function fe(e) {
  if (e.matchStatus !== `playing`) return null;
  let t = (t) => G(e, t);
  switch (e.phase) {
    case `reveal`:
    case `defuse`: {
      let n = e.reveal;
      if (!n) return null;
      let r = n.lie ? `${t(n.target)} nói dối!` : `${t(n.target)} nói thật!`;
      return e.phase === `reveal`
        ? `${t(n.caller)} tố ${t(n.target)}: ${r}`
        : `${r} ${t(e.bombSeat)} phải cắt một dây bom…`;
    }
    case `roundOver`: {
      let n = e.cut;
      return n
        ? n.exploded
          ? `BÙM! ${t(n.seat)} cắt dây ${W(n.wire)} và bị loại`
          : `Phù… ${t(n.seat)} cắt dây ${W(n.wire)}, an toàn`
        : null;
    }
    default: {
      if (e.forcedCall && e.isMyTurn) return `Mọi người đã hết bài: bạn phải tố!`;
      if (!e.lastPlaySeat) return e.isMyTurn ? `Bạn mở ván: đánh 1–3 lá` : null;
      let n = e.lastPlayCount;
      return `${t(e.lastPlaySeat)} đánh ${n} lá ${e.tableRank ?? ``}`.trim();
    }
  }
}
function pe(e) {
  if (e.matchStatus !== `playing` || e.phase !== `turn` || !e.isMyTurn || e.forcedCall) return null;
  let t = e.tableRank ?? `lá chủ`;
  return e.lastPlaySeat ? `Bạn tin chứ?` : `Nói tất cả là ${t}. Lá có dấu tích là thật`;
}
function me(e) {
  let n = e.tableRank;
  if (!n || !e.picked.length) return null;
  let r = e.hand.filter((t) => e.picked.includes(t.id));
  return { count: r.length, lies: r.filter((e) => !t(e, n)).length };
}
function he(e) {
  let t = e.state?.winner || null,
    n = (t) => {
      let n = e.players.find((e) => e.seat === t)?.sessionId ?? ``;
      return e.state?.players?.[n];
    },
    i = (e) => r(n(e)?.wires ?? 0).length,
    a = e.players
      .flatMap((e) => (e.seat ? [e.seat] : []))
      .sort((e, n) => Number(n === t) - Number(e === t) || i(n) - i(e));
  return x({
    session: e,
    seats: a,
    keepOrder: !0,
    winner: t,
    mySeat: e.mySeat,
    reason: e.state?.endReason || `Người cuối cùng còn sống`,
    detail: (e) => `Còn ${6 - i(e)}/6 dây`,
  });
}
var K = y(),
  ge = (e) => `#${e.toString(16).padStart(6, `0`)}`;
function _e({ session: e, onShowResult: t }) {
  let { isMyTurn: r, canPlay: i, canCall: a, forcedCall: o, mustCut: s, bombWires: c } = e,
    l = e.feedback,
    u = e.matchStatus !== `playing` && t,
    d = me(e),
    f = e.lastPlaySeat ? G(e, e.lastPlaySeat) : ``;
  return (0, K.jsxs)(`div`, {
    className: `bai-bip-action-bar`,
    "data-empty": (!r && !s && !l && !u) || void 0,
    children: [
      l && (0, K.jsx)(`p`, { className: `bai-bip-action-error`, role: `alert`, children: l }),
      r &&
        !o &&
        (0, K.jsxs)(`button`, {
          type: `button`,
          className: `btn game-btn`,
          disabled: !i || !d,
          onClick: e.play,
          children: [
            `Đánh`,
            d &&
              (0, K.jsxs)(K.Fragment, {
                children: [
                  ` `,
                  (0, K.jsx)(`span`, {
                    className: `bai-bip-tell`,
                    "data-lie": d.lies ? !0 : void 0,
                    children: d.lies ? `bịp` : `thật`,
                  }),
                ],
              }),
          ],
        }),
      r &&
        (0, K.jsx)(`button`, {
          type: `button`,
          className: `btn btn--primary game-btn bai-bip-call${o ? ` is-forced` : ``}`,
          disabled: !a,
          onClick: e.callLiar,
          children: f
            ? (0, K.jsxs)(`span`, {
                className: `bai-bip-call-text`,
                children: [
                  `Tố`,
                  ` `,
                  (0, K.jsx)(`span`, { className: `bai-bip-call-name`, children: f }),
                  `!`,
                ],
              })
            : `Tố!`,
        }),
      s &&
        (0, K.jsxs)(`div`, {
          className: `bai-bip-wires`,
          role: `group`,
          "aria-label": `Cắt một dây bom`,
          children: [
            (0, K.jsx)(`span`, { className: `bai-bip-wires-label`, children: `Cắt dây:` }),
            n.map((t, n) =>
              (c >> n) & 1
                ? null
                : (0, K.jsx)(
                    `button`,
                    {
                      type: `button`,
                      className: `bai-bip-wire`,
                      "aria-label": `Cắt dây ${W(n)}`,
                      title: `Dây ${W(n)}`,
                      style: { "--wire": ge(U[n]) },
                      onClick: () => e.cutWire(n),
                    },
                    t,
                  ),
            ),
          ],
        }),
      u && (0, K.jsx)(m, { className: `btn game-btn`, onClick: u }),
    ],
  });
}
var q = `#ffd166`,
  ve = (e) => (e.state?.revision ?? 0) * 10 + Number(e.state?.currentPlayer || 0),
  ye = (e, t) =>
    e.matchStatus === `playing` &&
    !!t &&
    ((e.phase === `turn` && t === e.state?.currentPlayer) ||
      (e.phase === `defuse` && t === e.bombSeat));
function be({ session: e, anchors: t, bubbles: n }) {
  let r = ae(e.players, e.matchStatus),
    i = e.turnSecondsLeft,
    a = e.phase === `defuse` ? 10 : e.settings.turnSeconds,
    o = u();
  return (0, K.jsx)(`div`, {
    className: `bai-bip-seats`,
    children: t.map((t) => {
      let s = e.players.find((e) => e.seat === t.seat);
      if (!s) return null;
      let c = e.state?.players?.[s.sessionId],
        l = ye(e, s.seat),
        u = c?.alive ?? !0,
        d = e.phase === `reveal` ? e.reveal : null,
        f = !!d && s.seat !== d?.caller && s.seat !== d?.target;
      return (0, K.jsx)(
        `div`,
        {
          className: `bai-bip-seat`,
          "data-place": t.place,
          "data-out": !u || void 0,
          "data-bystander": f || void 0,
          style: { left: t.x, top: t.y },
          children: (0, K.jsx)(k, {
            player: s,
            isYou: s.sessionId === e.sessionId,
            active: l,
            color: q,
            detail: s.left
              ? (0, K.jsx)(`span`, { className: `bai-bip-seat-info`, children: `Đã rời phòng` })
              : (0, K.jsx)(Se, { alive: u, cardCount: c?.cardCount ?? 0, wires: c?.wires ?? 0 }),
            timer: l && i !== null && a > 0 ? { left: i, total: a, turn: ve(e) } : null,
            bubble: n?.[s.sessionId] ?? null,
            awaySeconds: s.left ? null : (r[s.sessionId] ?? null),
            onOpen: o(s),
          }),
        },
        t.seat,
      );
    }),
  });
}
var xe = (e) => `#${e.toString(16).padStart(6, `0`)}`;
function Se({ alive: e, cardCount: t, wires: r }) {
  let i = de({ alive: e, cardCount: t, wires: r });
  return e
    ? (0, K.jsxs)(`span`, {
        className: `bai-bip-seat-info`,
        title: i,
        "aria-label": i,
        children: [
          (0, K.jsx)(`span`, {
            className: `bai-bip-seat-cards`,
            "aria-hidden": `true`,
            children: t,
          }),
          (0, K.jsx)(`span`, {
            className: `bai-bip-seat-wires`,
            "aria-hidden": `true`,
            children: n.map((e, t) =>
              (0, K.jsx)(
                `i`,
                { "data-cut": (r >> t) & 1 ? !0 : void 0, style: { "--wire": xe(U[t]) } },
                e,
              ),
            ),
          }),
        ],
      })
    : (0, K.jsx)(`span`, { className: `bai-bip-seat-info`, children: i });
}
function Ce({ session: e }) {
  let t = fe(e);
  if (!t) return null;
  let n = pe(e);
  return (0, K.jsx)(`p`, {
    className: `game-play-status-sr-only`,
    role: `status`,
    children: n ? `${t}. ${n}` : t,
  });
}
var J = {
    base: `#c8b692`,
    red: `#8e4632`,
    green: `#2f5b47`,
    ochre: `#c78a37`,
    grout: `rgba(40, 24, 14, 0.35)`,
  },
  we = [`#8c5a32`, `#94623a`, `#82522d`, `#8f5c35`, `#875730`],
  Te = `#55321a`;
function Ee(e) {
  let t = e >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let e = t;
    return (
      (e = Math.imul(e ^ (e >>> 15), e | 1)),
      (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
function De(e, t, n, r, i, a) {
  (e.beginPath(), e.roundRect(t, n, r, i, Math.max(0, Math.min(a, r / 2, i / 2))));
}
function Oe(e, t, n, r, i) {
  (ke(e, t, n, i),
    Ae(e, t, n, r),
    je(
      e,
      {
        x: r.x0 + 2,
        y: r.y0 - 2,
        w: r.x1 - r.x0 - 4,
        h: r.y1 - r.y0 + 4,
        r: Math.min(22, Math.max(12, 16 * i)),
      },
      i,
    ));
}
function ke(e, t, n, r) {
  let i = Math.round(Math.min(72, Math.max(40, 52 * r)));
  ((e.fillStyle = J.base), e.fillRect(0, 0, t, n));
  let a = ((t / 2) % i) - i,
    o = ((n / 2) % i) - i;
  for (let r = o; r < n; r += i)
    for (let n = a; n < t; n += i) {
      let t = n + i / 2,
        a = r + i / 2;
      for (let [t, a] of [
        [n, r],
        [n + i, r],
        [n, r + i],
        [n + i, r + i],
      ])
        ((e.fillStyle = J.red),
          e.beginPath(),
          e.arc(t, a, i * 0.3, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = J.base),
          e.beginPath(),
          e.arc(t, a, i * 0.2, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = J.ochre),
          e.beginPath(),
          e.arc(t, a, i * 0.1, 0, Math.PI * 2),
          e.fill());
      e.fillStyle = J.green;
      for (let n = 0; n < 4; n++)
        (e.beginPath(),
          e.ellipse(t, a, i * 0.17, i * 0.07, (n * Math.PI) / 4, 0, Math.PI * 2),
          e.fill());
      ((e.fillStyle = J.ochre), e.beginPath(), e.arc(t, a, i * 0.05, 0, Math.PI * 2), e.fill());
    }
  ((e.strokeStyle = J.grout), (e.lineWidth = 1), e.beginPath());
  for (let r = a; r < t; r += i)
    (e.moveTo(Math.round(r) + 0.5, 0), e.lineTo(Math.round(r) + 0.5, n));
  for (let r = o; r < n; r += i)
    (e.moveTo(0, Math.round(r) + 0.5), e.lineTo(t, Math.round(r) + 0.5));
  e.stroke();
}
function Ae(e, t, n, r) {
  ((e.fillStyle = `rgba(18, 10, 5, 0.84)`), e.fillRect(0, 0, t, n));
  let i = Math.hypot(t, n) * 0.62,
    a = e.createRadialGradient(r.cx, r.cy, i * 0.25, r.cx, r.cy, i);
  (a.addColorStop(0, `rgba(10, 5, 2, 0)`),
    a.addColorStop(1, `rgba(8, 4, 2, 0.9)`),
    (e.fillStyle = a),
    e.fillRect(0, 0, t, n));
  let o = e.createRadialGradient(r.cx, r.cy, 0, r.cx, r.cy, i * 0.8);
  (o.addColorStop(0, `rgba(255, 190, 110, 0.16)`),
    o.addColorStop(1, `rgba(255, 190, 110, 0)`),
    (e.fillStyle = o),
    e.fillRect(0, 0, t, n));
}
function je(e, t, n) {
  let { x: r, y: i, w: a, h: o, r: s } = t,
    c = Math.max(5, 8 * n),
    l = Ee(7);
  (e.save(),
    (e.shadowColor = `rgba(0, 0, 0, 0.6)`),
    (e.shadowBlur = 26),
    (e.shadowOffsetY = 12),
    (e.fillStyle = Te),
    De(e, r, i, a, o + c, s),
    e.fill(),
    e.restore(),
    e.save(),
    De(e, r, i, a, o, s),
    e.clip());
  let u = o > a ? `vertical` : `horizontal`,
    d = u === `vertical` ? a : o,
    f = u === `vertical` ? o : a,
    p = Math.max(3, Math.round(d / Math.max(46, 64 * n))),
    m = d / p;
  for (let t = 0; t < p; t++) {
    let n = t * m,
      a = (e, t) => (u === `vertical` ? [r + n + t, i + e] : [r + e, i + n + t]),
      [o, s] = a(0, 0);
    ((e.fillStyle = we[Math.floor(l() * we.length)]),
      u === `vertical` ? e.fillRect(o, s, m, f) : e.fillRect(o, s, f, m));
    let c = Math.round(m / 5);
    for (let t = 0; t < c; t++) {
      let n = (t + l()) * (m / c),
        r = 1 + l() * 2.5,
        i = 60 + l() * 120,
        o = l() * Math.PI * 2;
      ((e.strokeStyle =
        l() < 0.7
          ? `rgba(58, 30, 12, ${0.12 + l() * 0.14})`
          : `rgba(255, 214, 160, ${0.05 + l() * 0.07})`),
        (e.lineWidth = 0.8 + l() * 0.8),
        e.beginPath());
      for (let t = 0; t <= f; t += 6) {
        let [s, c] = a(t, n + Math.sin((t / i) * Math.PI * 2 + o) * r);
        t === 0 ? e.moveTo(s, c) : e.lineTo(s, c);
      }
      e.stroke();
    }
    if (l() < 0.6) {
      let [t, n] = a(f * (0.15 + l() * 0.7), m * (0.3 + l() * 0.4)),
        r = m * (0.08 + l() * 0.06),
        i = u === `vertical` ? [r * 0.7, r * 1.6] : [r * 1.6, r * 0.7];
      for (let r = 3; r >= 1; r--)
        ((e.strokeStyle = `rgba(50, 24, 8, ${0.12 + 0.12 * (3 - r)})`),
          (e.lineWidth = 1),
          e.beginPath(),
          e.ellipse(t, n, i[0] * (r / 2 + 0.3), i[1] * (r / 2 + 0.3), 0, 0, Math.PI * 2),
          e.stroke());
      ((e.fillStyle = `rgba(46, 22, 8, 0.55)`),
        e.beginPath(),
        e.ellipse(t, n, i[0] * 0.4, i[1] * 0.4, 0, 0, Math.PI * 2),
        e.fill());
    }
    if (t > 0) {
      e.fillStyle = `rgba(34, 16, 6, 0.7)`;
      let [t, n] = a(0, -1);
      (u === `vertical` ? e.fillRect(t, n, 2, f) : e.fillRect(t, n, f, 2),
        (e.fillStyle = `rgba(255, 220, 170, 0.12)`));
      let [r, i] = a(0, 1);
      u === `vertical` ? e.fillRect(r, i, 1, f) : e.fillRect(r, i, f, 1);
    }
  }
  let h = e.createRadialGradient(
    r + a / 2,
    i + o * 0.45,
    0,
    r + a / 2,
    i + o * 0.45,
    Math.max(a, o) * 0.7,
  );
  (h.addColorStop(0, `rgba(255, 214, 150, 0.2)`),
    h.addColorStop(1, `rgba(30, 14, 4, 0.28)`),
    (e.fillStyle = h),
    e.fillRect(r, i, a, o),
    e.restore(),
    (e.lineWidth = 2),
    (e.strokeStyle = `rgba(255, 215, 160, 0.22)`),
    De(e, r + 1.5, i + 1.5, a - 3, o - 3, s - 1.5),
    e.stroke(),
    (e.lineWidth = 1),
    (e.strokeStyle = `rgba(28, 12, 4, 0.85)`),
    De(e, r + 0.5, i + 0.5, a - 1, o - 1, s),
    e.stroke());
}
var Y = 1707272,
  Me = 13666874,
  Ne = 13121325,
  Pe = 9314841,
  Fe = 3817287,
  Ie = 2830134,
  Le = 13214282,
  Re = 16726832,
  ze = 6022013,
  Be = { x: 4, top: 8, bottom: 4 },
  Ve = class {
    container;
    width;
    height;
    scene;
    onCut;
    wires;
    led;
    clock;
    zones = [];
    cut = 0;
    hovered = -1;
    enabled = !1;
    waiting = !1;
    blink = null;
    blinkMs = 0;
    constructor(e, t, n, r, i) {
      ((this.scene = e), (this.onCut = i), (this.width = r), (this.height = Math.round(r * 0.66)));
      let { width: a, height: o } = this,
        s = e.add.graphics();
      s.fillStyle(0, 0.35).fillEllipse(0, o * 0.5, a * 0.95, o * 0.16);
      let c = a * 0.15;
      for (let e of [-1, 1])
        for (let t = 0; t < 2; t++) {
          let n = e * (a * 0.5 - c * (0.5 + t * 0.92));
          (s
            .fillStyle(Y, 1)
            .fillRoundedRect(n - c / 2 - 2, -o * 0.46 - 2, c + 4, o * 0.92 + 4, c * 0.4),
            s
              .fillStyle(t ? Pe : Ne, 1)
              .fillRoundedRect(n - c / 2, -o * 0.46, c, o * 0.92, c * 0.38),
            s
              .fillStyle(16777215, 0.18)
              .fillRoundedRect(n - c * 0.3, -o * 0.42, c * 0.16, o * 0.84, c * 0.08));
        }
      for (let e of [-o * 0.34, o * 0.3])
        s.fillStyle(1447450, 1).fillRect(-a * 0.5, e - o * 0.04, a, o * 0.08);
      let l = a * 0.56,
        u = o * 0.86;
      (s.fillStyle(Y, 1).fillRoundedRect(-l / 2 - 3, -u / 2 - 3, l + 6, u + 6, 10),
        s.fillStyle(Fe, 1).fillRoundedRect(-l / 2, -u / 2, l, u, 8),
        s.fillStyle(Ie, 1).fillRoundedRect(-l / 2 + 6, -u * 0.2, l - 12, u * 0.66, 6));
      for (let [e, t] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ])
        s.fillStyle(9147036, 1).fillCircle(e * (l / 2 - 8), t * (u / 2 - 8), 3);
      let d = l * 0.56,
        f = u * 0.2,
        p = -u / 2 + u * 0.06 + f / 2;
      (s.fillStyle(723725, 1).fillRoundedRect(-d / 2 - l * 0.08, p - f / 2, d, f, 4),
        (this.clock = e.add
          .text(-l * 0.08, p, ``, {
            padding: Be,
            fontFamily: `"JetBrains Mono", ui-monospace, monospace`,
            fontStyle: `700`,
            color: `#ff4436`,
          })
          .setOrigin(0.5)
          .setFontSize(Math.round(f * 0.72))),
        (this.led = e.add
          .circle(d / 2 - l * 0.08 + l * 0.11, p, Math.max(4, f * 0.24), Re)
          .setStrokeStyle(2, Y)),
        (this.wires = e.add.graphics()),
        (this.container = e.add.container(t, n, [s, this.clock, this.led, this.wires])));
      let { x0: m, spacing: h, top: g, bottom: _ } = this.wireBox();
      for (let t = 0; t < 6; t++) {
        let n = e.add.zone(m + t * h, (g + _) / 2, h, _ - g + 16);
        (n.on(`pointerover`, () => {
          ((this.hovered = t), this.drawWires());
        }),
          n.on(`pointerout`, () => {
            (this.hovered === t && (this.hovered = -1), this.drawWires());
          }),
          n.on(`pointerup`, () => this.tap(t)),
          this.container.add(n),
          this.zones.push(n));
      }
      this.drawWires();
    }
    wireBox() {
      let e = this.width * 0.56,
        t = this.height * 0.86,
        n = (e - 28) / 6;
      return { x0: -e / 2 + 14 + n / 2, spacing: n, top: -t * 0.13, bottom: t * 0.4 };
    }
    setCut(e) {
      e !== this.cut && ((this.cut = e), this.drawWires());
    }
    setEnabled(e) {
      ((this.enabled = e), e || (this.waiting = !1));
      for (let [t, n] of this.zones.entries())
        e && !this.isCut(t) ? n.setInteractive({ cursor: `pointer` }) : n.disableInteractive();
      this.drawWires();
    }
    setSeconds(e, t) {
      this.clock.setText(e === null ? `--:--` : `0:${String(Math.max(0, e)).padStart(2, `0`)}`);
      let n = e === null ? 600 : e <= 3 ? 140 : e <= 6 ? 280 : 520;
      t &&
        n !== this.blinkMs &&
        ((this.blinkMs = n),
        this.blink?.remove(),
        this.led.setAlpha(1),
        (this.blink = this.scene.tweens.add({
          targets: this.led,
          alpha: 0.15,
          duration: n,
          yoyo: !0,
          repeat: -1,
          ease: `Stepped`,
        })));
    }
    isCut(e) {
      return ((this.cut >> e) & 1) == 1;
    }
    tap(e) {
      !this.enabled || this.waiting || this.isCut(e) || ((this.waiting = !0), this.onCut(e));
    }
    drawWires() {
      let e = this.wires.clear(),
        { x0: t, spacing: n, top: r, bottom: i } = this.wireBox(),
        a = Math.max(4, this.width * 0.026),
        o = this.width * 0.56;
      for (let t of [r, i])
        (e.fillStyle(Y, 1).fillRoundedRect(-o / 2 + 8, t - a * 0.9, o - 16, a * 1.8, a * 0.6),
          e.fillStyle(Le, 1).fillRoundedRect(-o / 2 + 10, t - a * 0.6, o - 20, a * 1.2, a * 0.5));
      for (let o = 0; o < 6; o++) {
        let s = t + o * n,
          c = (o % 2 ? 1 : -1) * n * 0.32,
          l = U[o],
          u = new O.Curves.QuadraticBezier(
            new O.Math.Vector2(s, r),
            new O.Math.Vector2(s + c, (r + i) / 2),
            new O.Math.Vector2(s, i),
          ).getPoints(18),
          d = this.enabled && !this.waiting && this.hovered === o && !this.isCut(o);
        if (this.isCut(o)) {
          let t = u.slice(0, 7),
            n = u.slice(12);
          for (let r of [t, n])
            (e.lineStyle(a + 3, Y, 1).strokePoints(r), e.lineStyle(a, l, 0.75).strokePoints(r));
          e.fillStyle(Me, 1)
            .fillCircle(t.at(-1).x, t.at(-1).y, a * 0.55)
            .fillCircle(n[0].x, n[0].y, a * 0.55);
          continue;
        }
        (d && e.lineStyle(a + 10, 16777215, 0.35).strokePoints(u),
          e.lineStyle(a + 3, Y, 1).strokePoints(u),
          e.lineStyle(d ? a + 2 : a, l, 1).strokePoints(u),
          e
            .lineStyle(Math.max(1, a * 0.3), 16777215, 0.35)
            .strokePoints(u.map((e) => new O.Math.Vector2(e.x - a * 0.2, e.y))));
      }
    }
    wirePoint(e) {
      let { x0: t, spacing: n, top: r, bottom: i } = this.wireBox(),
        a = (e % 2 ? 1 : -1) * n * 0.32,
        o = this.container.scaleX;
      return {
        x: this.container.x + (t + e * n + a / 2) * o,
        y: this.container.y + ((r + i) / 2) * o,
      };
    }
    snip(e, t) {
      let n = this.wirePoint(e);
      if ((this.setCut(this.cut | (1 << e)), this.setEnabled(!1), !t)) return;
      let r = Math.max(14, this.width * 0.09),
        i = [-1, 1].map((e) => {
          let t = this.scene.add.graphics().setPosition(n.x, n.y).setDepth(36);
          return (
            t.lineStyle(4, Y, 1).lineBetween(-r, 0, r * 0.9, 0),
            t.lineStyle(2, 14278373, 1).lineBetween(-r * 0.2, 0, r * 0.9, 0),
            t.lineStyle(3, Y, 1).strokeCircle(-r * 1.15, 0, r * 0.32),
            t.setAngle(e * 30),
            t
          );
        });
      (this.scene.tweens.add({ targets: i, angle: 0, duration: V.snipMs, ease: `Back.easeIn` }),
        this.scene.tweens.add({
          targets: i,
          alpha: 0,
          delay: 700,
          duration: 350,
          onComplete: () => i.forEach((e) => e.destroy()),
        }));
      for (let e = 0; e < 10; e++) {
        let t = this.scene.add
            .circle(n.x, n.y, O.Math.Between(2, 4), e % 2 ? 16769658 : 16753978)
            .setDepth(37),
          r = Math.random() * Math.PI * 2,
          i = O.Math.Between(18, 46);
        this.scene.tweens.add({
          targets: t,
          x: n.x + Math.cos(r) * i,
          y: n.y + Math.sin(r) * i + 10,
          alpha: 0,
          scale: 0.3,
          delay: V.snipMs,
          duration: 650,
          ease: `Quad.easeOut`,
          onComplete: () => t.destroy(),
        });
      }
    }
    defuse(e) {
      if (
        (this.blink?.remove(),
        this.led.setFillStyle(ze).setAlpha(1),
        this.clock.setText(`--:--`).setColor(`#5be37d`),
        !e)
      ) {
        this.scene.time.delayedCall(2e3, () => this.destroy());
        return;
      }
      this.scene.tweens.add({
        targets: this.container,
        alpha: 0,
        scale: this.container.scale * 0.85,
        delay: 1800,
        duration: 500,
        onComplete: () => this.destroy(),
      });
    }
    explode(e) {
      let { x: t, y: n } = this.container,
        r = this.width * 0.75;
      if ((this.destroy(), !e)) return;
      let i = this.scene,
        a = i.add
          .circle(t, n, r * 0.5, 16742938)
          .setDepth(38)
          .setScale(0.1),
        o = i.add
          .circle(t, n, r * 0.3, 16769658)
          .setDepth(39)
          .setScale(0.1);
      (i.tweens.add({
        targets: a,
        scale: 1.6,
        alpha: 0,
        duration: 950,
        ease: `Cubic.easeOut`,
        onComplete: () => a.destroy(),
      }),
        i.tweens.add({
          targets: o,
          scale: 1.4,
          alpha: 0,
          duration: 650,
          ease: `Cubic.easeOut`,
          onComplete: () => o.destroy(),
        }));
      for (let e = 0; e < 12; e++) {
        let a = (e / 12) * Math.PI * 2 + Math.random() * 0.4,
          o = i.add
            .circle(t, n, O.Math.Between(14, 26) * (this.width / 260), e % 3 ? 4868690 : 2763312)
            .setDepth(37)
            .setAlpha(0.9);
        i.tweens.add({
          targets: o,
          x: t + Math.cos(a) * r,
          y: n + Math.sin(a) * r * 0.7 - 30,
          scale: 2.2,
          alpha: 0,
          delay: 120,
          duration: O.Math.Between(1300, 2e3),
          ease: `Quad.easeOut`,
          onComplete: () => o.destroy(),
        });
      }
      for (let e = 0; e < 8; e++) {
        let a = i.add.rectangle(t, n, 8, 5, e % 2 ? Ne : Fe).setDepth(38),
          o = Math.random() * Math.PI * 2;
        i.tweens.add({
          targets: a,
          x: t + Math.cos(o) * r * 1.3,
          y: n + Math.sin(o) * r + 60,
          angle: O.Math.Between(-540, 540),
          alpha: 0,
          duration: 1300,
          ease: `Quad.easeOut`,
          onComplete: () => a.destroy(),
        });
      }
    }
    destroy() {
      (this.blink?.remove(),
        (this.blink = null),
        this.scene.tweens.killTweensOf(this.container),
        this.container.active && this.container.destroy());
    }
  },
  He = { fill: !0, backgroundColor: `#140d0a` },
  X = 930 / 655,
  Ue = 0.074,
  We = 1118481,
  Ge = `#ffc83d`,
  Z = `back`,
  Ke = { x: 4, top: 10, bottom: 4 },
  qe = 0.28,
  Je = 0.08,
  Ye = 0.14,
  Xe = [[], [`top`], [`left`, `right`], [`left`, `top`, `right`]],
  Ze = 12,
  Qe = 400,
  Q = { tableGlow: 16761963, out: 5591134, wait: 11775426, waitFan: 9341084 },
  $e = 16777215,
  et = `bai-bip-room`,
  tt = [`S`, `H`, `D`, `C`],
  nt = `bai-bip-glow`,
  rt = { Q: `#ff8fb1`, K: `#ffd166`, A: `#7cc7ff` };
function it(e, t) {
  return e.angle + O.Math.Angle.ShortestBetween(e.angle, t);
}
var at = {
    dealKey: ``,
    freshDeal: !1,
    tableRank: null,
    hand: [],
    picked: [],
    canPick: !1,
    seats: [],
    pileCount: 0,
    playSeq: 0,
    lastPlaySeat: ``,
    lastPlayCount: 0,
    reveal: null,
    bombSeat: ``,
    bombWires: 0,
    canCut: !1,
    bombSeconds: null,
    cut: null,
    celebrate: !1,
    insets: { top: 0, bottom: 0 },
    dimmed: !1,
  },
  ot = class extends O.Scene {
    view = at;
    ready = !1;
    handlers;
    deck;
    frame;
    room;
    tableCard = null;
    tableBox = null;
    claim;
    claimSeq = -1;
    dim;
    flash;
    suspense;
    dealUntil = 0;
    pileImages = [];
    handImages = new Map();
    handFeel = new Map();
    liftedIds = new Set();
    hoveredId = null;
    seatFans = new Map();
    litSeat = ``;
    pendingSeat = ``;
    turnTimer = null;
    revealImages = [];
    revealWashes = [];
    verdict = null;
    bomb = null;
    flying = new Set();
    lastPlayImages = [];
    lastPlayMarks = new Map();
    shownReveal = 0;
    shownCut = 0;
    spotlight = null;
    baked = new Set();
    constructor(e, t) {
      (super(`BaiBipScene`), (this.handlers = e), (this.deck = t));
    }
    preload() {
      this.load.image(st(Z), this.deck.back);
      for (let e of new Set(s().map((e) => e.art))) this.load.image(st(e), this.deck.cards[e]);
    }
    create() {
      ((this.room = this.add.image(0, 0, `__DEFAULT`).setOrigin(0).setDepth(0)),
        M(this, nt),
        (this.claim = this.add
          .text(0, 0, ``, {
            padding: Ke,
            fontFamily: A,
            fontStyle: `900`,
            color: `#fff2d8`,
            stroke: `#1a0d08`,
            strokeThickness: 5,
          })
          .setOrigin(0.5)
          .setDepth(22)
          .setVisible(!1)),
        (this.dim = this.add
          .rectangle(0, 0, 1, 1, 328458, 1)
          .setOrigin(0)
          .setDepth(40)
          .setAlpha(0)),
        (this.flash = this.add
          .rectangle(0, 0, 1, 1, 16777215, 1)
          .setOrigin(0)
          .setDepth(45)
          .setAlpha(0)),
        (this.suspense = this.add
          .rectangle(0, 0, 1, 1, 328458, 1)
          .setOrigin(0)
          .setDepth(20)
          .setAlpha(0)),
        this.scale.on(`resize`, () => this.rebuild(!1)));
      let e = () => {
        !document.hidden && this.ready && this.rebuild(!1);
      };
      (document.addEventListener(`visibilitychange`, e),
        this.events.once(O.Scenes.Events.DESTROY, () =>
          document.removeEventListener(`visibilitychange`, e),
        ),
        (this.ready = !0),
        this.rebuild(!1));
    }
    update(e, t) {
      if (!this.ready || this.tweens.paused) return;
      let n = !T();
      this.feelHand(t, n);
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), !this.ready)) return;
      if (e.dealKey !== t.dealKey) {
        this.rebuild(!!e.dealKey && e.freshDeal);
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
      let n = e.playSeq !== t.playSeq && !!e.lastPlaySeat;
      (n && this.flyPlay(t),
        this.syncHand(!1),
        this.syncSeats(!1),
        this.syncTurn(n),
        this.syncPile(),
        this.syncClaim(e.playSeq !== t.playSeq),
        this.syncLastPlay(),
        e.reveal && e.reveal.seq !== this.shownReveal && this.showReveal(!0),
        !e.reveal && t.reveal && this.clearReveal(),
        e.cut && e.cut.seq !== this.shownCut && this.showCut(e.cut),
        this.syncBomb(!0),
        e.celebrate && !t.celebrate && !T() && j(this, this.frame.stage),
        e.dimmed !== t.dimmed && this.renderDim(!0));
    }
    computeFrame() {
      let { width: e, height: t } = this.scale.gameSize,
        { insets: n } = this.view,
        r = n.top + 6,
        i = t - n.bottom - 6,
        a = Math.max(200, i - r),
        o = Math.max(0.6, Math.min(e, a) / 480),
        s = Math.round(Math.max(44, Math.min(118, e / 6.4, (a * 0.24) / X))),
        c = i - (s * X) / 2 - 2,
        l = Math.round(Math.max(34, Math.min(64, e * 0.13, a * 0.1))),
        u = (l * X) / 2,
        d = P(e),
        f = Xe[Math.min(3, Math.max(0, this.view.seats.length - 1))],
        p = f.includes(`top`),
        m = f.includes(`left`) || f.includes(`right`),
        h = n.top + u - 10,
        g = {
          x0: m ? u + 6 : 8,
          x1: e - (m ? u + 6 : 8),
          y0: (p ? h + d.h : r) + 10,
          y1: c - (s * X) / 2 - s * qe - 10,
          cx: e / 2,
          cy: 0,
        };
      g.cy = (g.y0 + g.y1) / 2 + 8;
      let _ = g.y1 - g.y0,
        v = Math.round(Math.max(34, Math.min(s * 0.7, (_ * 0.24) / X))),
        y = Math.round(Math.max(36, Math.min(76, v * 1.15))),
        b = y * X,
        x = Math.round(Math.max(y, Math.min(s * 1.3, (_ * 0.42) / X, e * 0.26))),
        S = g.y0 + _ * 0.4,
        C = Math.min(l * 2.6, _ * 0.4),
        w = f.map((t) => {
          if (t === `top`)
            return {
              side: t,
              fan: { x: e / 2, y: n.top },
              span: Math.min(e * 0.5, l * 2.8),
              card: { x: e / 2, y: h },
              spot: { x: e / 2, y: n.top + u * 0.6 },
            };
          let r = t === `left`;
          return {
            side: t,
            fan: { x: r ? 0 : e, y: S },
            span: C,
            card: { x: r ? 6 + d.w / 2 : e - 6 - d.w / 2, y: S - d.h / 2 },
            spot: { x: r ? u * 0.6 : e - u * 0.6, y: S },
          };
        }),
        T = (g.x1 - g.x0) / 2 - 18,
        E = g.x1 - g.x0 < _ * 1.1,
        D = Math.round(
          Math.max(36, Math.min(s * 0.9, (_ * (E ? 0.26 : 0.34)) / X, (E ? T : T - y - 12) / 1.62)),
        ),
        ee = { x: g.cx, y: E ? g.cy - b * 0.45 : g.cy + 6 * o };
      return {
        width: e,
        height: t,
        board: g,
        handW: s,
        pileW: v,
        revealW: D,
        seatW: l,
        handY: c,
        plaqueW: y,
        plaqueH: b,
        bigW: x,
        pile: ee,
        plaque: E
          ? { x: g.cx, y: ee.y + Math.max(v, D) * X * 0.5 + 16 + b / 2 }
          : { x: g.cx - Math.max(v * 1.1, D * 1.62) - 12 - y / 2, y: ee.y },
        places: w,
        stage: { width: e, height: t, unit: o },
      };
    }
    seatPlace(e) {
      return this.frame.places[e - 1] ?? null;
    }
    seatSpot(e) {
      let t = this.view.seats.findIndex((t) => t.seat === e),
        n = t > 0 ? this.seatPlace(t) : null;
      if (n) return n.spot;
      let { width: r, handY: i, handW: a } = this.frame;
      return { x: r / 2, y: i - a * X * 0.5 - P(r).h - 40 };
    }
    seatCardBottom(e) {
      return e.card.y + P(this.frame.width).h;
    }
    emitSeats() {
      let { width: e, handY: t, handW: n } = this.frame,
        r = this.view.seats.map((r, i) => {
          let a = i > 0 ? this.seatPlace(i) : null;
          return a
            ? a.side === `top`
              ? { seat: r.seat, x: a.card.x, y: a.card.y, place: a.side }
              : { seat: r.seat, x: a.side === `left` ? 6 : e - 6, y: a.fan.y, place: a.side }
            : { seat: r.seat, x: e / 2, y: t - (n * X) / 2 - n * qe - 4, place: `mine` };
        });
      this.handlers.onSeats?.(r);
    }
    rebuild(e) {
      e && (this.dealUntil = this.time.now + Qe);
      let t = e || this.time.now < this.dealUntil;
      ((this.frame = this.computeFrame()),
        this.tweens.killAll(),
        this.tweens.resumeAll(),
        this.time.removeAllEvents(),
        (this.turnTimer = null),
        (this.litSeat = this.turnSeat()),
        this.flying.clear());
      let n = [...this.pileImages, ...this.revealImages];
      if (
        ((this.pileImages = []),
        (this.revealImages = []),
        (this.revealWashes = []),
        (this.verdict = null),
        this.clearTransients(e && !T() ? n : []),
        this.zoomOut(!1),
        e && !T())
      )
        this.sweep(n);
      else for (let e of n) e.destroy();
      for (let e of this.handImages.values()) e.destroy();
      this.handImages.clear();
      for (let e of this.seatFans.values()) for (let t of e.cards) t.destroy();
      (this.seatFans.clear(),
        this.bomb?.destroy(),
        (this.bomb = null),
        this.flash.setAlpha(0),
        this.suspense.setAlpha(0),
        this.clearSpotlight(),
        (this.shownCut = this.view.cut?.seq ?? 0),
        this.drawRoom(),
        t && !T() && this.shuffle(),
        this.drawTableCard(t),
        this.syncPile(),
        this.syncHand(t),
        this.syncSeats(t),
        (this.claimSeq = -1),
        this.syncClaim(!1),
        this.lastPlayMarks.clear(),
        (this.lastPlayImages =
          this.view.lastPlayCount && !this.view.reveal
            ? this.pileImages.slice(-this.view.lastPlayCount)
            : []),
        this.syncLastPlay(),
        this.view.reveal && this.showReveal(!1),
        this.syncBomb(!1),
        this.renderDim(!1),
        this.dropUnusedTextures(),
        this.emitSeats());
    }
    clearTransients(e) {
      let t = new Set([this.room, this.claim, this.dim, this.flash, this.suspense, ...e]);
      for (let e of [...this.children.list]) t.has(e) || e.destroy();
    }
    drawRoom() {
      let { width: e, height: t, board: n, stage: r } = this.frame,
        i = document.createElement(`canvas`);
      ((i.width = Math.max(1, Math.round(e))), (i.height = Math.max(1, Math.round(t))));
      let a = i.getContext(`2d`);
      (a && Oe(a, e, t, n, r.unit),
        this.room.setTexture(`__DEFAULT`),
        this.textures.exists(et) && this.textures.remove(et),
        this.textures.addCanvas(et, i),
        this.room.setTexture(et).setPosition(0, 0));
    }
    drawTableCard(e) {
      (this.tableCard?.destroy(),
        this.tableBox?.destroy(),
        (this.tableCard = null),
        (this.tableBox = null));
      let t = this.view.tableRank;
      if (!t) return;
      let { plaque: n, plaqueW: r, bigW: i, board: a, pile: o, pileW: s } = this.frame,
        c = `${tt[Number(this.view.dealKey.split(`:`)[1] ?? 0) % tt.length]}${t}`;
      this.tableBox = this.drawTableBox();
      let l = this.add.image(n.x, n.y, this.texture(c, r)).setDepth(3);
      if (((this.tableCard = l), !e || T())) return;
      l.setAlpha(0);
      let u = s / i,
        d = this.add.image(o.x, o.y, this.texture(Z, i)).setDepth(36).setScale(u).setAlpha(0),
        f = { x: a.cx, y: a.cy },
        p = V.tableFlipMs - 650;
      this.tweens.chain({
        targets: d,
        tweens: [
          { alpha: 1, y: o.y - 18, delay: V.shuffleMs, duration: 200, ease: `Sine.easeOut` },
          { x: f.x, y: f.y, scale: 1, duration: 450, ease: `Cubic.easeOut` },
          {
            scaleX: 0,
            duration: p,
            ease: `Sine.easeIn`,
            onComplete: () => {
              (d.setTexture(this.texture(c, i)), this.burst(f));
            },
          },
          { scaleX: 1, duration: p, ease: `Sine.easeOut` },
          { scale: 1.04, duration: 500, yoyo: !0, ease: `Sine.easeInOut` },
          {
            x: n.x,
            y: n.y,
            scale: r / i,
            duration: 600,
            ease: `Cubic.easeInOut`,
            onComplete: () => {
              (d.destroy(), l.setAlpha(1));
            },
          },
        ],
      });
    }
    drawTableBox() {
      let { plaque: e, plaqueW: t, plaqueH: n } = this.frame,
        r = Math.max(5, t * 0.14),
        i = t + r * 2,
        a = n + r * 2,
        o = Math.max(6, t * 0.14),
        s = this.add.graphics().setPosition(e.x, e.y).setDepth(2);
      s.fillStyle(0, 0.14).fillRoundedRect(-i / 2, -a / 2, i, a, o);
      let c = -i / 2 + 3,
        l = -a / 2 + 3,
        u = i / 2 - 3,
        d = a / 2 - 3,
        f = o - 3,
        p = [],
        m = (e, t, n) => {
          for (let r = 0; r <= 6; r++) {
            let i = n + (r / 6) * (Math.PI / 2);
            p.push(new O.Math.Vector2(e + Math.cos(i) * f, t + Math.sin(i) * f));
          }
        };
      (m(u - f, l + f, -Math.PI / 2),
        m(u - f, d - f, 0),
        m(c + f, d - f, Math.PI / 2),
        m(c + f, l + f, Math.PI),
        p.push(p[0].clone()));
      let h = new O.Curves.Path(p[0].x, p[0].y);
      for (let e of p.slice(1)) h.lineTo(e.x, e.y);
      let g = h.getLength();
      s.lineStyle(2, 15984332, 0.55);
      for (let e = 0; e < g - 1; e += 10) {
        let t = h.getPoint(e / g),
          n = h.getPoint(Math.min(1, (e + 6) / g));
        s.lineBetween(t.x, t.y, n.x, n.y);
      }
      return s;
    }
    burst(e) {
      let { bigW: t } = this.frame,
        n = t * 1.6,
        r = this.add
          .image(e.x, e.y, nt)
          .setDepth(34)
          .setTint(Q.tableGlow)
          .setBlendMode(O.BlendModes.ADD)
          .setDisplaySize(t * 3.2, t * 3.2)
          .setAlpha(0.9);
      this.tweens.add({
        targets: r,
        alpha: 0,
        scale: r.scale * 1.3,
        duration: 1200,
        ease: `Quad.easeOut`,
        onComplete: () => r.destroy(),
      });
      let i = this.add.graphics().setPosition(e.x, e.y).setDepth(35).setBlendMode(O.BlendModes.ADD);
      for (let e = 0; e < 20; e++) {
        let t = (e / 20) * Math.PI * 2,
          r = 0.035;
        i.fillStyle(Q.tableGlow, 0.2).fillTriangle(
          0,
          0,
          Math.cos(t - r) * n,
          Math.sin(t - r) * n,
          Math.cos(t + r) * n,
          Math.sin(t + r) * n,
        );
      }
      (i.setScale(0.3),
        this.tweens.add({
          targets: i,
          scale: 1.15,
          angle: 25,
          duration: 1100,
          ease: `Cubic.easeOut`,
        }),
        this.tweens.add({
          targets: i,
          alpha: 0,
          delay: 500,
          duration: 700,
          onComplete: () => i.destroy(),
        }));
      let a = this.add
        .circle(e.x, e.y, t * 0.5)
        .setStrokeStyle(4, 16773568, 1)
        .setDepth(35)
        .setScale(0.6);
      this.tweens.add({
        targets: a,
        scale: 2.2,
        alpha: 0,
        duration: 700,
        ease: `Cubic.easeOut`,
        onComplete: () => a.destroy(),
      });
      for (let n = 0; n < 16; n++) {
        let r = Math.random() * Math.PI * 2,
          i = O.Math.Between(t * 0.7, t * 1.4),
          a = this.add
            .circle(e.x, e.y, O.Math.Between(2, 4), n % 2 ? 16773568 : Q.tableGlow)
            .setDepth(37);
        this.tweens.add({
          targets: a,
          x: e.x + Math.cos(r) * i,
          y: e.y + Math.sin(r) * i,
          alpha: 0,
          scale: 0.4,
          duration: O.Math.Between(600, 900),
          ease: `Quad.easeOut`,
          onComplete: () => a.destroy(),
        });
      }
    }
    renderDim(e) {
      let { width: t, height: n } = this.frame;
      (this.dim.setSize(t, n),
        this.flash.setSize(t, n),
        this.suspense.setSize(t, n),
        this.tweens.killTweensOf(this.dim));
      let r = this.view.dimmed ? 0.35 : 0;
      e && !T()
        ? this.tweens.add({ targets: this.dim, alpha: r, duration: 300 })
        : this.dim.setAlpha(r);
    }
    texture(e, t, n = !1, r = !1) {
      let i = Math.max(8, Math.round(t)),
        a = this.textures.exists(st(e)) ? st(e) : st(Z),
        o = `${a}@${i}${n ? ct : ``}${r ? lt : ``}`;
      if (this.textures.exists(o)) return o;
      let s = this.textures.get(a).getSourceImage(),
        c = Math.round(i * X),
        l = this.textures.createCanvas(o, i, c);
      if (!l) return a;
      let u = l.getContext();
      return (
        (u.imageSmoothingEnabled = !this.deck.pixelArt),
        (u.imageSmoothingQuality = `high`),
        u.drawImage(s, 0, 0, i, c),
        r && ut(u, i, c),
        n && dt(u, i),
        l.refresh(),
        this.baked.add(o),
        o
      );
    }
    dropUnusedTextures() {
      let { handW: e, pileW: t, revealW: n, seatW: r, plaqueW: i, bigW: a } = this.frame,
        o = new Set([e, t, n, r, i, a].map((e) => `@${Math.max(8, Math.round(e))}`)),
        s = new Set(),
        c = (e) => {
          for (let t of e)
            t instanceof O.GameObjects.Image
              ? s.add(t.texture.key)
              : t instanceof O.GameObjects.Container && c(t.list);
        };
      c(this.children.list);
      for (let e of this.baked)
        o.has(e.slice(e.lastIndexOf(`@`)).replace(ct, ``).replace(lt, ``)) ||
          s.has(e) ||
          (this.textures.remove(e), this.baked.delete(e));
    }
    pileSpot(e) {
      let { pile: t, pileW: n } = this.frame,
        r = (t, n) => (((e * t) % 23) / 22 - 0.5) * n;
      return { x: t.x + r(37, n * 0.5), y: t.y + r(53, n * 0.3), angle: r(71, 34) };
    }
    syncPile() {
      let e = this.view.reveal?.cards.length ?? 0,
        t = Math.min(Ze, Math.max(0, this.view.pileCount - e)),
        n = this.pileImages.filter((e) => !this.flying.has(e));
      for (; n.length > t;) {
        let e = n.pop();
        (this.pileImages.splice(this.pileImages.indexOf(e), 1), e.destroy());
      }
      for (let e = this.pileImages.length; e < t; e++) this.pileImages.push(this.pileCard(e));
    }
    pileCard(e) {
      let t = this.pileSpot(e);
      return this.add
        .image(t.x, t.y, this.texture(Z, this.frame.pileW))
        .setAngle(t.angle)
        .setDepth(5 + e * 0.01);
    }
    flyPlay(e) {
      let { lastPlaySeat: t, lastPlayCount: n } = this.view,
        r = this.view.seats[0]?.seat,
        i = !T(),
        a = new Set(this.view.hand.map((e) => e.id)),
        o = [];
      if (t === r)
        for (let t of e.hand) {
          if (a.has(t.id)) continue;
          let e = this.handImages.get(t.id);
          (e && o.push({ x: e.x, y: e.y, angle: e.angle }),
            e?.destroy(),
            this.handImages.delete(t.id));
        }
      let s = this.seatSpot(t);
      for (; o.length < n;) o.push({ ...s, angle: 0 });
      let c = Math.min(Ze, this.pileImages.length);
      ((this.lastPlayImages = []),
        o.slice(0, n).forEach((e, t) => {
          if (this.pileImages.length >= Ze) return;
          let n = this.pileSpot(c + t),
            r = this.add
              .image(e.x, e.y, this.texture(Z, this.frame.pileW))
              .setAngle(e.angle)
              .setDepth(25);
          if ((this.pileImages.push(r), this.lastPlayImages.push(r), !i)) {
            r.setPosition(n.x, n.y)
              .setAngle(n.angle)
              .setDepth(5 + (c + t) * 0.01);
            return;
          }
          (this.flying.add(r),
            this.tweens.add({
              targets: r,
              x: n.x,
              y: n.y,
              angle: n.angle,
              delay: t * V.playStepMs,
              duration: V.playFlightMs,
              ease: `Cubic.easeOut`,
              onComplete: () => {
                (this.flying.delete(r), r.setDepth(5 + (c + t) * 0.01), this.syncLastPlay());
              },
            }));
        }));
    }
    syncClaim(e) {
      let { lastPlayCount: t, tableRank: n, reveal: r, playSeq: i } = this.view;
      if (!(t > 0 && n && !r)) {
        (this.tweens.killTweensOf(this.claim), this.claim.setVisible(!1), (this.claimSeq = -1));
        return;
      }
      let a = Math.round(Math.max(16, 22 * this.frame.stage.unit));
      this.claim.setText(`${t} lá ${n}`).setColor(rt[n]).setFontSize(a);
      let { from: o, to: s } = this.claimPath(this.claim.width / 2, this.claim.height / 2);
      if (i === this.claimSeq) {
        this.tweens.isTweening(this.claim) || this.claim.setPosition(s.x, s.y);
        return;
      }
      if (
        ((this.claimSeq = i),
        this.tweens.killTweensOf(this.claim),
        this.claim.setVisible(!0).setScale(1),
        !e || T())
      ) {
        this.claim.setPosition(s.x, s.y).setAlpha(1);
        return;
      }
      (this.claim.setPosition(o.x, o.y).setAlpha(0).setScale(0.6),
        this.tweens.add({
          targets: this.claim,
          alpha: 1,
          scale: 1,
          duration: 220,
          ease: `Quad.easeOut`,
        }),
        this.tweens.add({
          targets: this.claim,
          x: s.x,
          y: s.y,
          duration: 700,
          ease: `Cubic.easeOut`,
        }));
    }
    claimPath(e, t) {
      let { width: n, handY: r, handW: i, board: a, seatW: o } = this.frame,
        s = P(n),
        c = this.view.seats.findIndex((e) => e.seat === this.view.lastPlaySeat),
        l = c > 0 ? this.seatPlace(c) : null,
        u,
        d;
      if (!l) {
        let e = r - (i * X) / 2 - i * qe - 4;
        ((u = { x: n / 2, y: e - s.h / 2 }), (d = { x: n / 2, y: e - s.h - t - 6 }));
      } else if (l.side === `top`)
        ((u = { x: l.card.x, y: l.card.y + s.h / 2 }),
          (d = { x: l.card.x, y: Math.max(this.seatCardBottom(l) + t + 6, a.y0 + t + 2) }));
      else {
        let r = l.side === `left`,
          i = (o * X) / 2;
        ((u = { x: l.card.x, y: l.fan.y }),
          (d = { x: r ? i + 4 + e : n - i - 4 - e, y: l.fan.y + s.h / 2 + t + 6 }));
      }
      let f = e + 6;
      return ((d.x = O.Math.Clamp(d.x, f, Math.max(f, n - f))), { from: u, to: d });
    }
    syncLastPlay() {
      let e = this.view.lastPlayCount > 0 && !this.view.reveal,
        t = new Set(e ? this.lastPlayImages.filter((e) => e.active && !this.flying.has(e)) : []);
      for (let [e, n] of this.lastPlayMarks)
        t.has(e) || (this.tweens.killTweensOf(n), n.destroy(), this.lastPlayMarks.delete(e));
      for (let e of t) {
        if (this.lastPlayMarks.has(e)) continue;
        let t = e.displayWidth,
          n = e.displayHeight,
          r = t * Ue,
          i = this.add
            .graphics()
            .setPosition(e.x, e.y)
            .setAngle(e.angle)
            .setDepth(e.depth + 0.005);
        (i.lineStyle(2.5, We, 1).strokeRoundedRect(-t / 2, -n / 2, t, n, r),
          this.lastPlayMarks.set(e, i));
      }
    }
    turnSeat() {
      return this.view.seats.find((e) => e.isTurn)?.seat ?? ``;
    }
    syncTurn(e) {
      let t = this.turnSeat();
      if (t !== (this.turnTimer ? this.pendingSeat : this.litSeat)) {
        if ((this.turnTimer?.remove(), (this.turnTimer = null), !e)) {
          this.light(t);
          return;
        }
        ((this.pendingSeat = t),
          (this.turnTimer = this.time.delayedCall(V.playFlightMs, () => {
            ((this.turnTimer = null), this.light(t));
          })));
      }
    }
    light(e) {
      e !== this.litSeat && ((this.litSeat = e), this.syncHand(!1), this.syncSeats(!1));
    }
    handTint(e) {
      let t = this.view.seats[0];
      return e || !this.litSeat
        ? $e
        : this.litSeat === t?.seat
          ? t.isMe && t.isTurn && !this.view.canPick
            ? Q.wait
            : $e
          : t?.isMe
            ? Q.wait
            : Q.waitFan;
    }
    handSlots() {
      let { width: e, handW: t, handY: n } = this.frame,
        r = this.view.hand,
        i = e - 24,
        a = t * 1.06,
        o = r.length > 1 && r.length * a > i ? (i - t) / (r.length - 1) : a,
        s = e / 2 - ((r.length - 1) * o) / 2,
        c = this.litSeat !== `` && this.litSeat === this.view.seats[0]?.seat ? n : n + t * X * Je;
      return new Map(r.map((e, t) => [e.id, { x: s + t * o, y: c, depth: 10 + t * 0.01 }]));
    }
    syncHand(e) {
      let { handW: n, pile: r } = this.frame,
        i = new Set(this.view.hand.map((e) => e.id));
      for (let [e, t] of this.handImages) i.has(e) || (t.destroy(), this.handImages.delete(e));
      let a = this.handSlots(),
        o = new Set(this.view.picked),
        s = !T(),
        c = Math.max(1, this.view.seats.filter((e) => e.alive).length),
        l = this.view.seats[0]?.alive === !1,
        u = 0,
        d = this.view.tableRank;
      for (let i of this.view.hand) {
        let f = a.get(i.id),
          p = o.has(i.id),
          m = { x: f.x, y: f.y - (p ? n * qe : 0), angle: 0 },
          h = this.texture(i.art, n, i.id >= 0 && !!d && t(i, d), p),
          g = this.handImages.get(i.id),
          _ = !g;
        (g
          ? !this.flying.has(g) && g.texture.key !== h && g.setTexture(h)
          : ((g = this.add.image(m.x, m.y, h).setDepth(f.depth)),
            this.handImages.set(i.id, g),
            this.wireCard(g, i.id)),
          g.setDepth(p ? f.depth + 5 : f.depth),
          !_ && p !== this.liftedIds.has(i.id) && (this.feel(i.id).popAt = this.time.now),
          (g.input.cursor = this.view.canPick ? `pointer` : `default`),
          g.setTint(l ? Q.out : this.handTint(p)),
          !this.flying.has(g) &&
            (this.tweens.killTweensOf(g),
            _ && (e || this.time.now < this.dealUntil) && s
              ? (g.setPosition(r.x, r.y).setTexture(this.texture(Z, n)).setScale(0.6),
                this.flying.add(g),
                this.tweens.add({
                  targets: g,
                  x: m.x,
                  y: m.y,
                  scale: 1,
                  angle: m.angle,
                  delay: V.dealStartMs + u++ * V.dealStepMs * c,
                  duration: V.dealFlightMs,
                  ease: `Cubic.easeOut`,
                  onUpdate: (e) => {
                    e.progress > 0.6 && g.texture.key !== h && g.setTexture(h);
                  },
                  onComplete: () => this.flying.delete(g),
                }))
              : s && !_
                ? this.tweens.add({
                    targets: g,
                    x: m.x,
                    y: m.y,
                    duration: 260,
                    ease: `Back.easeOut`,
                  })
                : g.setPosition(m.x, m.y).setAngle(m.angle)));
      }
      this.liftedIds = new Set(this.view.hand.filter((e) => o.has(e.id)).map((e) => e.id));
    }
    feel(e) {
      let t = this.handFeel.get(e);
      return (t || ((t = { hover: 0, tilt: 0, popAt: -1 / 0 }), this.handFeel.set(e, t)), t);
    }
    feelHand(e, t) {
      for (let e of this.handFeel.keys()) this.handImages.has(e) || this.handFeel.delete(e);
      let n = t ? this.hoveredCard() : null,
        r = n?.id ?? null;
      (r !== null && r !== this.hoveredId && this.handlers.onHover?.(), (this.hoveredId = r));
      let i = 1 - Math.exp(-e / 70),
        a = this.time.now / 1e3;
      for (let [e, r] of this.handImages) {
        if (this.flying.has(r)) continue;
        if (!t) {
          r.setAngle(0).setScale(1).setOrigin(0.5);
          continue;
        }
        let o = this.feel(e),
          s = n?.id === e;
        ((o.hover += (+!!s - o.hover) * i), (o.tilt += ((s ? n.dx * 16 : 0) - o.tilt) * i));
        let c = (this.time.now - o.popAt) / 1e3,
          l = c < 0.9 ? Math.exp(-c * 7) * Math.cos(c * 28) : 0,
          u = Math.sin(a * 1.3 + e * 1.7) * 1.4,
          d = Math.sin(a * 1.8 + e * 2.3) * 0.012;
        (r.setAngle(u + o.tilt + l * 6 * (e % 2 ? 1 : -1)),
          r.setScale(1 + o.hover * 0.08 + l * 0.12),
          r.setOrigin(0.5, 0.5 + d + o.hover * 0.04));
      }
    }
    hoveredCard() {
      let e = this.input.activePointer;
      if (!e || e.wasTouch || !this.input.isOver || this.view.seats[0]?.alive === !1) return null;
      let { x: t, y: n } = this.cameras.main.getWorldPoint(e.x, e.y),
        r = null;
      for (let [e, i] of this.handImages) {
        if (this.flying.has(i) || e < 0) continue;
        let a = i.width,
          o = i.height,
          s = (t - i.x) / a;
        Math.abs(s) > 0.5 ||
          Math.abs(n - i.y) > o / 2 ||
          ((!r || i.depth > r.depth) && (r = { id: e, dx: s, depth: i.depth }));
      }
      return r;
    }
    wireCard(e, t) {
      (e.setInteractive({ cursor: `default` }),
        e.on(`pointerup`, () => {
          this.view.canPick && this.handlers.onPick(t);
        }));
    }
    syncSeats(e) {
      let t = !T(),
        { seatW: n, pile: r } = this.frame,
        i = this.view.seats.filter((e) => e.alive);
      this.view.seats.forEach((a, o) => {
        let s = this.seatPlace(o);
        if (!s) return;
        let c = this.seatFans.get(a.seat);
        c || ((c = { cards: [] }), this.seatFans.set(a.seat, c));
        let l = a.alive ? Math.min(5, a.cardCount) : 0;
        for (; c.cards.length > l;) {
          let n = c.cards.pop();
          !a.alive && t && !e
            ? this.tweens.add({
                targets: n,
                y: n.y + 50,
                angle: n.angle + O.Math.Between(-60, 60),
                alpha: 0,
                delay: c.cards.length * 70,
                duration: 900,
                ease: `Quad.easeIn`,
                onComplete: () => n.destroy(),
              })
            : n.destroy();
        }
        let u = l > 1 ? Math.min(n * 0.5, (s.span - n) / (l - 1)) : 0,
          d = s.side === `top` ? 180 : s.side === `left` ? 90 : -90,
          f = s.side === `left` ? 1 : -1,
          p = a.seat === this.litSeat,
          m = p ? n * X * Ye : 0,
          h = p || !this.litSeat ? $e : Q.waitFan;
        for (let o = 0; o < l; o++) {
          let p = o - (l - 1) / 2,
            g = p * u,
            _ = p * p * n * 0.05,
            v = s.side === `top` ? s.fan.x + g : s.fan.x + (s.side === `left` ? m - _ : _ - m),
            y = s.side === `top` ? s.fan.y - _ + m : s.fan.y + g,
            b = d + p * 7 * f,
            x = c.cards[o];
          if (!x) {
            ((x = this.add
              .image(v, y, this.texture(Z, n))
              .setDepth(6 + o * 0.01)
              .setAngle(b)),
              c.cards.push(x),
              e &&
                t &&
                (x.setPosition(r.x, r.y).setAlpha(0),
                this.tweens.add({
                  targets: x,
                  x: v,
                  y,
                  angle: it(x, b),
                  alpha: 1,
                  delay: V.dealStartMs + (o * i.length + i.indexOf(a)) * V.dealStepMs,
                  duration: V.dealFlightMs,
                  ease: `Cubic.easeOut`,
                })),
              x.setTint(h));
            continue;
          }
          (x.setTint(h),
            t
              ? this.tweens.add({ targets: x, x: v, y, angle: it(x, b), duration: 260 })
              : x.setPosition(v, y).setAngle(b));
        }
      });
      for (let [e, t] of this.seatFans)
        if (!this.view.seats.some((t, n) => t.seat === e && n > 0)) {
          for (let e of t.cards) e.destroy();
          this.seatFans.delete(e);
        }
    }
    clearReveal() {
      for (let e of this.revealImages) e.destroy();
      this.revealImages = [];
      for (let e of this.revealWashes) e.destroy();
      ((this.revealWashes = []), this.clearVerdict());
    }
    clearVerdict() {
      this.verdict &&= (this.tweens.killTweensOf(this.verdict), this.verdict.destroy(), null);
    }
    showVerdict(e, t) {
      this.clearVerdict();
      let { pile: n, revealW: r, stage: i, width: a } = this.frame,
        o = this.add
          .text(n.x, n.y - (r * X) / 2 - 22 * i.unit, e ? `Tố chính xác!` : `Tố bừa rồi!`, {
            padding: Ke,
            fontFamily: A,
            fontStyle: `900`,
            color: e ? `#7dff9a` : `#ff6b5a`,
            stroke: `#1a0d08`,
            strokeThickness: 6,
          })
          .setOrigin(0.5)
          .setDepth(38)
          .setFontSize(Math.round(Math.max(22, 30 * i.unit))),
        s = o.width / 2 + 8;
      (o.setX(O.Math.Clamp(o.x, s, Math.max(s, a - s))),
        (this.verdict = o),
        t &&
          (o.setScale(0.4).setAlpha(0),
          this.tweens.add({
            targets: o,
            scale: 1,
            alpha: 1,
            duration: 260,
            ease: `Back.easeOut`,
          })));
    }
    checkCard(e, t, n) {
      let r = e.width,
        i = e.height,
        a = this.add
          .graphics()
          .setPosition(e.x, e.y)
          .setDepth(e.depth + 0.005)
          .fillStyle(t ? 3057738 : 15025725, 1)
          .fillRoundedRect(-r / 2, -i / 2, r, i, r * Ue);
      this.revealWashes.push(a);
      let o = 0.32;
      if (!n) {
        a.setAlpha(o);
        return;
      }
      (a.setAlpha(0.75),
        this.tweens.add({ targets: a, alpha: o, duration: 420, ease: `Quad.easeOut` }));
      let s = e.x;
      this.tweens.chain({
        targets: [e, a],
        tweens: [
          { scale: 1.16, angle: t ? -5 : 6, duration: 110, ease: `Quad.easeOut` },
          { scale: 1, angle: 0, duration: 260, ease: `Back.easeOut`, easeParams: [3] },
          ...(t
            ? []
            : [
                {
                  x: s + 6,
                  duration: 60,
                  yoyo: !0,
                  repeat: 3,
                  onComplete: () => {
                    (e.setX(s), a.setX(s));
                  },
                },
              ]),
        ],
      });
    }
    showReveal(e) {
      let n = this.view.reveal;
      ((this.shownReveal = n.seq), this.clearReveal(), this.syncPile(), this.syncClaim(!1));
      let { board: r, revealW: i, pile: a } = this.frame,
        o = this.view.tableRank,
        s = e && !T(),
        c = i * 1.12,
        l = a.y,
        u = r.cx - ((n.cards.length - 1) * c) / 2;
      (e
        ? this.time.delayedCall(s ? H(n.cards.length) : 0, () => {
            this.view.reveal?.seq === n.seq && !this.view.bombSeat && this.showVerdict(n.lie, s);
          })
        : this.view.bombSeat || this.showVerdict(n.lie, !1),
        s &&
          (this.showSpotlight(n.caller, n.target, H(n.cards.length) + 900),
          this.zoomReveal(n.cards.length),
          this.time.delayedCall(V.boltMs, () =>
            this.strike(this.seatSpot(n.caller), this.seatSpot(n.target), n.target),
          ),
          this.time.delayedCall(V.disbeliefMs, () =>
            this.say(`Tôi không tin!`, this.speechSpot(n.caller)),
          )),
        n.cards.forEach((e, n) => {
          let r = !o || t(e, o),
            d = u + n * c,
            f = this.texture(e.art, i),
            p = this.add.image(d, l, f).setDepth(30);
          if ((this.revealImages.push(p), !s)) {
            this.checkCard(p, r, !1);
            return;
          }
          p.setPosition(a.x, a.y).setTexture(this.texture(Z, i)).setAngle(this.pileSpot(n).angle);
          let m = V.revealFlipMs;
          (this.tweens.chain({
            targets: p,
            tweens: [
              {
                x: d,
                y: l,
                angle: 0,
                delay: V.revealOffMs + n * 120,
                duration: 420,
                ease: `Cubic.easeOut`,
              },
              {
                scaleX: 0,
                delay: m - (V.revealOffMs + n * 120 + 420),
                duration: V.flipMs / 2,
                ease: `Sine.easeIn`,
                onComplete: () => p.setTexture(f),
              },
              { scaleX: 1, duration: V.flipMs / 2, ease: `Sine.easeOut` },
            ],
          }),
            this.time.delayedCall(ce(n), () => {
              p.active && this.checkCard(p, r, !0);
            }));
        }));
    }
    speechSpot(e) {
      let t = this.view.seats.findIndex((t) => t.seat === e),
        { seatW: n, stage: r } = this.frame,
        i = this.seatPlace(t);
      if (!i) {
        let t = this.seatSpot(e);
        return { x: t.x, y: t.y - 6 * r.unit };
      }
      let a =
        i.side === `top`
          ? this.seatCardBottom(i)
          : Math.max(this.seatCardBottom(i), i.fan.y + i.span / 2 + n / 2);
      return { x: i.card.x, y: a + 24 * r.unit };
    }
    say(e, t, n = `#7a1410`) {
      let { stage: r, width: i } = this.frame,
        a = this.add
          .text(t.x, t.y, e, {
            padding: Ke,
            fontFamily: A,
            fontStyle: `900`,
            color: `#ffffff`,
            stroke: n,
            strokeThickness: 6,
          })
          .setOrigin(0.5)
          .setDepth(38)
          .setFontSize(Math.round(Math.max(20, 26 * r.unit))),
        o = a.width / 2 + 8;
      if ((a.setX(O.Math.Clamp(a.x, o, Math.max(o, i - o))), T())) {
        this.time.delayedCall(V.disbeliefHoldMs + 300, () => a.destroy());
        return;
      }
      (a.setScale(0.5).setAlpha(0),
        this.tweens.add({ targets: a, scale: 1, alpha: 1, duration: 220, ease: `Back.easeOut` }),
        this.tweens.add({
          targets: a,
          alpha: 0,
          y: a.y - 18,
          delay: V.disbeliefHoldMs,
          duration: 300,
          ease: `Quad.easeIn`,
          onComplete: () => a.destroy(),
        }));
    }
    zoomReveal(e) {
      let { width: t, height: n, revealW: r, pile: i, board: a } = this.frame,
        o = (e - 1) * r * 1.12 + r,
        s = O.Math.Clamp(Math.min((t * 0.62) / o, (n * 0.55) / (r * X)), 1.15, 1.9),
        c = this.cameras.main;
      (this.time.delayedCall(V.revealOffMs, () => {
        (this.handlers.onZoom?.(!0),
          c.pan(a.cx, i.y, V.zoomMs, `Sine.easeInOut`, !0),
          c.zoomTo(s, V.zoomMs, `Sine.easeInOut`, !0));
      }),
        this.time.delayedCall(H(e) + 300, () => this.zoomOut(!0)));
    }
    zoomOut(e) {
      let t = this.cameras.main,
        { width: n, height: r } = this.frame;
      if (!e) {
        (t.panEffect.reset(),
          t.zoomEffect.reset(),
          t.setZoom(1).centerOn(n / 2, r / 2),
          this.handlers.onZoom?.(!1));
        return;
      }
      (t.pan(n / 2, r / 2, V.zoomMs, `Sine.easeInOut`, !0),
        t.zoomTo(1, V.zoomMs, `Sine.easeInOut`, !0),
        this.time.delayedCall(V.zoomMs * 0.6, () => this.handlers.onZoom?.(!1)));
    }
    showSpotlight(e, t, n) {
      this.clearSpotlight();
      let { width: r, height: i, plaque: a, plaqueH: o, stage: s } = this.frame,
        c = document.createElement(`canvas`);
      ((c.width = Math.max(1, Math.round(r))), (c.height = Math.max(1, Math.round(i))));
      let l = c.getContext(`2d`);
      if (!l) return;
      ((l.fillStyle = `rgba(4, 2, 8, 0.74)`),
        l.fillRect(0, 0, c.width, c.height),
        (l.globalCompositeOperation = `destination-out`));
      let u = (e, t, n) => {
          let r = l.createRadialGradient(e, t, n * 0.35, e, t, n);
          (r.addColorStop(0, `rgba(0, 0, 0, 1)`),
            r.addColorStop(1, `rgba(0, 0, 0, 0)`),
            (l.fillStyle = r),
            l.fillRect(e - n, t - n, n * 2, n * 2));
        },
        d = Math.max(90, 120 * s.unit);
      (u(this.seatSpot(e).x, this.seatSpot(e).y, d),
        u(this.seatSpot(t).x, this.seatSpot(t).y, d),
        u(a.x, a.y, o * 0.9),
        this.textures.exists($) && this.textures.remove($),
        this.textures.addCanvas($, c));
      let f = this.add.image(0, 0, $).setOrigin(0).setDepth(26).setAlpha(0);
      ((this.spotlight = f),
        this.tweens.add({ targets: f, alpha: 1, duration: V.spotlightInMs, ease: `Quad.easeOut` }),
        this.tweens.add({
          targets: f,
          alpha: 0,
          delay: n,
          duration: 500,
          onComplete: () => this.clearSpotlight(f),
        }));
    }
    clearSpotlight(e) {
      let t = this.spotlight;
      !t ||
        (e && e !== t) ||
        (this.tweens.killTweensOf(t),
        t.destroy(),
        (this.spotlight = null),
        this.textures.exists($) && this.textures.remove($));
    }
    strike(e, t, n) {
      let r = N(this, e, t);
      this.time.delayedCall(r, () => {
        let e = this.add.circle(t.x, t.y, 16).setStrokeStyle(4, 16765286, 1).setDepth(34);
        this.tweens.add({
          targets: e,
          scale: 4,
          alpha: 0,
          duration: 650,
          ease: `Cubic.easeOut`,
          onComplete: () => e.destroy(),
        });
        let r =
          n === this.view.seats[0]?.seat
            ? [...this.handImages.values()]
            : (this.seatFans.get(n)?.cards ?? []);
        for (let e of r)
          this.flying.has(e) ||
            this.tweens.add({
              targets: e,
              x: e.x + 6,
              duration: 60,
              yoyo: !0,
              repeat: 3,
              ease: `Sine.easeInOut`,
            });
      });
    }
    syncBomb(e) {
      let t = this.view.bombSeat;
      if (!t) {
        this.bomb && (this.bomb.destroy(), (this.bomb = null), this.setSuspense(!1));
        return;
      }
      let n = !T();
      if (!this.bomb) {
        let { board: r, pile: i, plaque: a, plaqueH: o } = this.frame,
          s = Math.round(
            Math.max(180, Math.min(340, (r.x1 - r.x0) * 0.62, ((r.y1 - r.y0) * 0.8) / 0.66)),
          ),
          c = s * 0.66,
          l = a.x === r.cx ? Math.max(r.y0 + c / 2, Math.min(i.y, a.y - o / 2 - c / 2 - 8)) : i.y;
        ((this.bomb = new Ve(this, r.cx, l, s, (e) => this.handlers.onCut(e))),
          this.bomb.container.setDepth(33));
        let u = this.bombRest(t, s, c, { x: r.cx, y: l });
        if ((this.setSuspense(!0), this.verdict && n && e)) {
          let e = this.verdict;
          ((this.verdict = null),
            this.tweens.add({
              targets: e,
              alpha: 0,
              y: e.y - 16,
              duration: 300,
              onComplete: () => e.destroy(),
            }));
        } else this.clearVerdict();
        for (let t of [...this.revealImages, ...this.revealWashes])
          n && e ? this.tweens.add({ targets: t, alpha: 0.12, duration: 450 }) : t.setAlpha(0.12);
        let { container: d } = this.bomb;
        if (e && n) {
          let e = d.y;
          (d.setY(e - this.frame.height * 0.6).setAngle(-8),
            this.tweens.add({
              targets: d,
              y: e,
              angle: 0,
              duration: V.bombDropMs,
              ease: `Bounce.easeOut`,
            }),
            this.time.delayedCall(V.bombDropMs * 0.45, () => this.cameras.main.shake(120, 0.004)));
          let t = u.x < d.x ? -1 : 1;
          (this.tweens.add({
            targets: d,
            x: u.x,
            y: u.y,
            scale: u.scale,
            delay: V.bombDropMs,
            duration: V.bombRollMs,
            ease: `Quad.easeInOut`,
          }),
            this.tweens.chain({
              targets: d,
              tweens: [
                {
                  angle: 7 * t,
                  delay: V.bombDropMs,
                  duration: V.bombRollMs * 0.35,
                  ease: `Sine.easeOut`,
                },
                { angle: -4 * t, duration: V.bombRollMs * 0.35, ease: `Sine.easeInOut` },
                { angle: 0, duration: V.bombRollMs * 0.3, ease: `Sine.easeOut` },
              ],
            }));
        } else d.setPosition(u.x, u.y).setScale(u.scale);
      }
      (this.bomb.setCut(this.view.bombWires),
        this.bomb.setEnabled(this.view.canCut),
        this.bomb.setSeconds(this.view.bombSeconds, n));
    }
    bombRest(e, t, n, r) {
      let { board: i, handY: a, handW: o, stage: s } = this.frame,
        c = this.view.seats.findIndex((t) => t.seat === e),
        l = P(this.frame.width),
        u = this.seatPlace(c),
        d = c === 0,
        f = d ? 1 : 0.72,
        p = t * f,
        m = n * f,
        h = 6 * s.unit,
        g = r.x,
        _ = r.y;
      return (
        d
          ? (_ = a - (o * X) / 2 - o * qe - 4 - l.h - m / 2 - h)
          : u?.side === `top`
            ? ((g = u.card.x), (_ = this.seatCardBottom(u) + m / 2 + h))
            : u && ((g = u.side === `left` ? i.x0 : i.x1), (_ = u.fan.y + u.span / 2 + m / 2 + h)),
        {
          x: O.Math.Clamp(g, i.x0 + p / 2 + h, Math.max(i.x0 + p / 2 + h, i.x1 - p / 2 - h)),
          y: O.Math.Clamp(_, i.y0 + m / 2, Math.max(i.y0 + m / 2, i.y1 - m / 2)),
          scale: f,
        }
      );
    }
    setSuspense(e) {
      if ((this.tweens.killTweensOf(this.suspense), T())) {
        this.suspense.setAlpha(e ? 0.2 : 0);
        return;
      }
      this.tweens.add({ targets: this.suspense, alpha: e ? 0.32 : 0, duration: e ? 700 : 400 });
    }
    sweep(e) {
      let { pile: t } = this.frame;
      e.forEach((e, n) => {
        this.tweens.add({
          targets: e,
          x: t.x,
          y: t.y,
          angle: 0,
          alpha: 0,
          scale: 0.7,
          delay: n * 25,
          duration: 500,
          ease: `Cubic.easeIn`,
          onComplete: () => e.destroy(),
        });
      });
    }
    shuffle() {
      let { pile: e, pileW: t } = this.frame,
        n = [-1, 1].map((n) =>
          Array.from({ length: 4 }, (r, i) =>
            this.add
              .image(e.x, e.y - i * 1.5, this.texture(Z, t))
              .setDepth(24 + i * 0.01 + (n > 0 ? 0.05 : 0))
              .setAlpha(0),
          ),
        ),
        r = n.flat();
      this.tweens.add({ targets: r, alpha: 1, duration: 200 });
      let i = V.riffleMs * 0.52,
        a = V.riffleMs - i;
      n.forEach((n, r) => {
        let o = r === 0 ? -1 : 1;
        this.tweens.chain({
          targets: n,
          tweens: Array.from({ length: V.riffles }, (n, r) => [
            {
              x: e.x + o * t * 0.7,
              angle: o * 8,
              delay: r === 0 ? 200 : 0,
              duration: i,
              ease: `Sine.easeOut`,
            },
            { x: e.x, angle: 0, duration: a, ease: `Sine.easeIn` },
          ]).flat(),
        });
      });
      let o = this.view.seats.filter((e) => e.alive).length * 5;
      this.tweens.add({
        targets: r,
        alpha: 0,
        delay: V.dealStartMs + o * V.dealStepMs + 300,
        duration: 400,
        onComplete: () => r.forEach((e) => e.destroy()),
      });
    }
    showCut(e) {
      this.shownCut = e.seq;
      let t = !T(),
        n = this.bomb;
      ((this.bomb = null),
        n?.snip(e.wire, t),
        this.time.delayedCall(t ? V.cutBlastMs : 0, () => {
          if ((this.setSuspense(!1), e.exploded)) t && n ? this.blast(n) : n?.explode(t);
          else if ((n?.defuse(t), n)) {
            let { x: e, y: t, scale: r } = n.container;
            this.say(`An toàn!`, { x: e, y: t - n.width * r * 0.75 }, `#1d6b35`);
          }
        }));
    }
    blast(e) {
      let { x: t, y: n } = e.container,
        r = e.container.scale;
      (this.tweens.pauseAll(),
        this.flash.setAlpha(1),
        this.time.delayedCall(ft, () => {
          (this.tweens.resumeAll(),
            e.explode(!0),
            this.tweens.add({
              targets: this.flash,
              alpha: 0,
              duration: 650,
              ease: `Cubic.easeOut`,
            }),
            this.cameras.main.shake(750, 0.026));
          let i = e.width * r,
            a = this.add
              .circle(t, n, i * 0.3)
              .setStrokeStyle(Math.max(4, i * 0.04), 16773568, 1)
              .setDepth(39);
          (this.tweens.add({
            targets: a,
            scale: 4,
            alpha: 0,
            duration: 600,
            ease: `Cubic.easeOut`,
            onComplete: () => a.destroy(),
          }),
            this.debris(t, n, i));
        }));
    }
    debris(e, t, n) {
      let r = [13121325, 9314841, 16765286, 16742938, 3817287, 16773568],
        i = n * 5;
      for (let a = 0; a < 26; a++) {
        let o = O.Math.Between(4, 10) * Math.max(0.7, n / 260),
          s = this.add.rectangle(e, t, o, o, r[a % r.length]).setDepth(38),
          c = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.4,
          l = n * (1.4 + Math.random() * 1.8),
          u = Math.cos(c) * l,
          d = Math.sin(c) * l,
          f = O.Math.Between(-720, 720),
          p = { t: 0 };
        this.tweens.add({
          targets: p,
          t: 1.3,
          duration: 1300,
          ease: `Linear`,
          onUpdate: () => {
            let n = p.t;
            s.setPosition(e + u * n, t + d * n + (i * n * n) / 2)
              .setAngle(f * n)
              .setAlpha(Math.min(1, (1.3 - n) * 2.5));
          },
          onComplete: () => s.destroy(),
        });
      }
    }
  },
  st = (e) => `bai-bip:${e}`,
  ct = `+truth`,
  lt = `+picked`;
function ut(e, t, n) {
  let r = Math.max(2, Math.round(t * 0.035)),
    i = t * Ue;
  ((e.strokeStyle = Ge),
    (e.lineWidth = r),
    e.beginPath(),
    e.roundRect(r / 2, r / 2, t - r, n - r, Math.max(0, i - r / 2)),
    e.stroke());
}
function dt(e, t) {
  let n = Math.max(2, Math.round(t * 0.035)),
    r = Math.max(10, Math.round(t * 0.19)),
    i = t - r - n,
    a = n;
  ((e.fillStyle = Ge),
    e.beginPath(),
    e.roundRect(i, a, r, r, Math.max(2, r * 0.22)),
    e.fill(),
    (e.strokeStyle = `#3a2200`),
    (e.lineWidth = Math.max(1.5, r * 0.15)),
    (e.lineCap = `round`),
    (e.lineJoin = `round`),
    e.beginPath(),
    e.moveTo(i + r * 0.24, a + r * 0.52),
    e.lineTo(i + r * 0.43, a + r * 0.7),
    e.lineTo(i + r * 0.77, a + r * 0.3),
    e.stroke());
}
var $ = `bai-bip-spotlight`,
  ft = 110,
  pt = { ...z, deal: I, dealAlt: L, place: F, turn: R, win: w.win, lose: w.lose },
  mt = {
    place: `place`,
    zap: `heavy`,
    lie: `heavy`,
    truth: `place`,
    bombDrop: `heavy`,
    snip: `place`,
    win: `win`,
    lose: `loss`,
  },
  ht = 20,
  gt = (e) => 2 ** (Math.min(e, 12) / 12),
  _t = (e) => 2 ** (Math.min(e, 6) / 12);
function vt(e) {
  let n = D(pt, mt),
    r = e.state !== void 0,
    i = e.state?.game ?? 0,
    {
      round: a,
      phase: o,
      playSeq: s,
      lastPlayCount: c,
      reveal: l,
      cut: u,
      mySeat: d,
      roomId: f,
      tableRank: p,
    } = e,
    m = e.matchStatus ?? ``,
    h = e.state?.winner ?? ``,
    g = e.players.filter((t) => e.state?.players?.[t.sessionId]?.alive !== !1).length,
    _ = l?.seq ?? 0,
    v = u?.seq ?? 0,
    y = (0, B.useRef)(null);
  (0, B.useEffect)(() => {
    if (!r) {
      y.current = null;
      return;
    }
    let e = `${f}:${i}`,
      b = y.current;
    if (
      ((y.current = { key: e, round: a, phase: o, playSeq: s, callSeq: _, cutSeq: v, status: m }),
      !b)
    )
      return;
    let x = b.key !== e,
      S = (e) => e / 1e3;
    if (m === `playing` && a > 0 && (x || a !== b.round)) {
      for (let e = 0; e < V.riffles; e++)
        n(`shuffle`, { volume: 0.55, pitchJitter: 0.05, delay: S(200 + (e + 0.52) * V.riffleMs) });
      let e = Math.min(ht, g * 5);
      for (let t = 0; t < e; t++)
        n(t % 2 ? `dealAlt` : `deal`, {
          volume: 0.25,
          pitchJitter: 0.03,
          rate: _t(t),
          delay: S(V.dealStartMs + t * V.dealStepMs),
        });
      (n(`flip`, { volume: 0.55, delay: S(V.shuffleMs + V.tableFlipMs - 180) }),
        n(`tableCard`, { volume: 0.5, delay: S(V.shuffleMs + V.tableFlipMs) }));
    }
    if (!x) {
      if (s !== b.playSeq)
        for (let e = 0; e < Math.max(1, c); e++)
          n(`place`, {
            volume: 0.32,
            pitchJitter: 0.03,
            rate: _t(e * 2),
            delay: S(V.playFlightMs * 0.85 + e * V.playStepMs),
          });
      (_ &&
        _ !== b.callSeq &&
        l &&
        (n(`zap`, { volume: 0.6, delay: S(V.boltMs) }),
        l.cards.forEach((e, r) => {
          n(`flip`, {
            volume: 0.5,
            pitchJitter: 0.02,
            rate: gt(r * 2),
            delay: S(V.revealFlipMs + r * 30 + V.flipMs / 2),
          });
          let i = !p || t(e, p);
          n(i ? `checkTrue` : `checkLie`, {
            volume: 0.5,
            rate: i ? gt(r * 2) : 1,
            delay: S(ce(r)),
          });
        }),
        n(l.lie ? `lie` : `truth`, { volume: 0.5, delay: S(H(l.cards.length)) })),
        o === `defuse` &&
          b.phase !== `defuse` &&
          (n(`bombDrop`, { volume: 0.7, delay: S(V.bombDropMs * 0.45) }),
          n(`roll`, { volume: 0.45, rate: 0.6, delay: S(V.bombDropMs) }),
          n(`roll`, { volume: 0.35, rate: 0.55, delay: S(V.bombDropMs + V.bombRollMs * 0.5) })),
        v &&
          v !== b.cutSeq &&
          u &&
          (n(`snip`, { volume: 0.7, delay: S(V.snipMs * 0.8) }),
          u.exploded
            ? (n(`boom`, { volume: 0.85, delay: S(V.cutBlastMs) }),
              setTimeout(() => E(u.seat === d ? 500 : 150), V.cutBlastMs))
            : n(`defused`, { volume: 0.55, delay: S(V.cutBlastMs) })),
        b.status === `playing` &&
          m === `won` &&
          n(!d || h === d ? `win` : `lose`, { volume: 0.5, delay: 1.2 }));
    }
  }, [_, u, v, i, c, g, d, o, n, s, l, f, a, m, r, p, h]);
  let b = r && m === `playing` && o === `defuse` ? e.turnSecondsLeft : null,
    x = e.mustCut,
    S = (0, B.useRef)(null);
  (0, B.useEffect)(() => {
    let e = S.current;
    if (((S.current = b), b === null || e === null || b === e || b <= 0)) return;
    let t = x ? 0.75 : 0.4;
    (n(`tick`, { volume: t, pitchJitter: 0.03 }),
      b <= 3 && n(`tick`, { volume: t, rate: 1.15, delay: 0.5 }));
  }, [b, x, n]);
  let C = e.isMyTurn,
    w = (0, B.useRef)(C);
  return (
    (0, B.useEffect)(() => {
      let e = w.current;
      ((w.current = C),
        C &&
          !e &&
          n(`turn`, { volume: 0.6, delay: (V.playFlightMs + 400) / 1e3, category: `game` }));
    }, [C, n]),
    oe(r && e.isMyTurn ? e.turnSecondsLeft : null, 5, 5),
    {
      hover: (0, B.useCallback)(() => n(`hover`, { volume: 0.5, pitchJitter: 0.08 }), [n]),
      pick: (0, B.useCallback)(
        (e) => {
          e.kind === `pick`
            ? n(`pick`, { volume: 0.6, rate: gt(e.count * 2) })
            : n(e.kind, { volume: 0.55 });
        },
        [n],
      ),
    }
  );
}
var yt = {
    MATCH_NOT_PLAYING: `Chưa phải lúc này.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    INVALID_CARDS: `Bạn không có lá này.`,
    NOTHING_TO_CALL: `Chưa ai đánh để tố.`,
    MUST_CALL: `Mọi người đã hết bài: bạn phải tố.`,
    NOT_YOUR_BOMB: `Không phải bom của bạn.`,
    WIRE_ALREADY_CUT: `Dây này đã bị cắt rồi.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng được đổi luật.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
  },
  bt = [];
function xt() {
  let t = g({ gameId: `bai-bip`, rejectionText: yt }),
    { room: n, state: r, send: a } = t,
    [o, s] = (0, B.useState)(null);
  (0, B.useEffect)(() => {
    if (!n) return;
    let t = n.onMessage(i, (e) => s({ ...e, roomId: n.roomId })),
      r = () => n.send(e, { type: `REQUEST_PRIVATE` });
    return (
      n.onReconnect(r),
      r(),
      () => {
        (t(), n.onReconnect.remove(r));
      }
    );
  }, [n]);
  let l = !!(
      o &&
      n &&
      r &&
      o.roomId === n.roomId &&
      o.game === r.game &&
      o.revision === r.revision
    ),
    [u, d] = (0, B.useState)(null),
    f = `${n?.roomId}:${r?.game}:${r?.round}`;
  l && o && (u?.key !== f || u.hand !== o.hand) && d({ key: f, hand: o.hand });
  let p = l && o ? o.hand : u?.key === f ? u.hand : bt,
    m = t.localPlayer?.seat ?? null,
    h = t.matchStatus === `playing`,
    _ = r?.phase ?? `turn`,
    v = t.connectionStatus === `connected`,
    y = h && _ === `turn` && m !== null && m === r?.currentPlayer,
    b = l && v && y,
    x = r?.forcedCall ?? !1,
    S = b && !x && p.length > 0,
    C = b && !!r?.lastPlaySeat,
    w = h && v && _ === `defuse` && m !== null && r?.bombSeat === m,
    [T, E] = (0, B.useState)([]),
    D = `${f}:${r?.revision}:${b}`,
    [ee, te] = (0, B.useState)(D);
  if (ee !== D) {
    te(D);
    let e = new Set(p.map((e) => e.id)),
      t = S ? T.filter((t) => e.has(t)) : [];
    t.length !== T.length && E(t);
  }
  let O = (0, B.useCallback)((e) => {
      E((t) => (t.includes(e) ? t.filter((t) => t !== e) : t.length >= 3 ? t : [...t, e]));
    }, []),
    ne = (0, B.useCallback)(() => {
      T.length && (a({ type: `PLAY`, ids: [...T] }), E([]));
    }, [T, a]),
    re = (0, B.useCallback)(() => a({ type: `CALL_LIAR` }), [a]),
    ie = (0, B.useCallback)((e) => a({ type: `CUT_WIRE`, wire: e }), [a]),
    k = r?.callSeq ?? 0,
    ae = r?.callSeat ?? ``,
    A = r?.callTarget ?? ``,
    j = r?.revealLie ?? !1,
    M = r?.revealCards,
    N = M?.length ?? 0,
    P = (0, B.useMemo)(() => {
      if (!k || !M || !N) return null;
      let e = Array.from(M, (e) => ({ id: e.id, rank: e.rank, art: e.art }));
      return { seq: k, caller: ae, target: A, cards: e, lie: j };
    }, [ae, k, A, N, j, M]),
    F = r?.cutSeq ?? 0,
    I = r?.cutSeat ?? ``,
    L = r?.cutWire ?? -1,
    R = r?.exploded ?? !1,
    oe = (0, B.useMemo)(() => (F ? { seq: F, seat: I, wire: L, exploded: R } : null), [I, F, L, R]),
    z = r?.bombSeat ?? ``,
    se = t.players.find((e) => e.seat === z)?.sessionId ?? ``,
    V = r?.players?.[se]?.wires ?? 0;
  return {
    ...t,
    hand: p,
    handSynced: l,
    mySeat: m,
    phase: _,
    onTurn: y,
    isMyTurn: b,
    forcedCall: x,
    canPlay: S,
    canCall: C,
    mustCut: w,
    picked: T,
    togglePick: O,
    play: ne,
    callLiar: re,
    cutWire: ie,
    reveal: P,
    cut: oe,
    bombSeat: z,
    bombWires: V,
    tableRank: r?.tableRank || null,
    round: r?.round ?? 0,
    pileCount: r?.pileCount ?? 0,
    playSeq: r?.playSeq ?? 0,
    lastPlaySeat: r?.lastPlaySeat ?? ``,
    lastPlayCount: r?.lastPlayCount ?? 0,
    turnSecondsLeft: (r?.secondsLeft ?? -1) >= 0 ? r.secondsLeft : null,
    settings: { turnSeconds: r?.turnSeconds ?? c.turnSeconds },
  };
}
function St({ state: e, phase: t, pileCount: n }, r) {
  let i = e !== void 0,
    [a, o] = (0, B.useState)({ key: i ? r : null, started: !1 }),
    s = i ? r : null;
  a.key !== s && o({ key: s, started: a.key !== null && !!s });
  let c = e?.secondsLeft ?? -1,
    l = c < 0 || c >= (e?.turnSeconds ?? 0);
  return a.started && t === `turn` && n === 0 && l;
}
var Ct = 3500;
function wt({ player: e, onHome: t }) {
  let n = xt(),
    r = vt(n),
    i = b(`bai-bip`, `deck`, S, n.art),
    a = (0, B.useCallback)((e) => new ot(e, i), [i]),
    { insets: o, bottomRef: s } = re(),
    c = n.matchStatus === `won` || n.matchStatus === `draw`,
    {
      showResult: u,
      showLobby: m,
      peeking: g,
      covered: v,
      dismissResult: y,
      peek: x,
      showResultAgain: C,
    } = ie(n, { delayMs: c ? Ct : 0 }),
    w = d(n.chat.messages),
    [T, E] = (0, B.useState)([]),
    [D, O] = (0, B.useState)(!1),
    {
      state: k,
      hand: ae,
      picked: A,
      canPlay: j,
      mySeat: M,
      phase: N,
      round: P,
      tableRank: F,
      pileCount: I,
      playSeq: L,
      lastPlaySeat: R,
      lastPlayCount: oe,
      reveal: z,
      cut: V,
      bombWires: ce,
      mustCut: H,
      turnSecondsLeft: de,
    } = n,
    U = (0, B.useMemo)(() => se(n), [n]),
    W = (0, B.useMemo)(() => le(U), [U]),
    G = n.isSpectator,
    fe = G && W[0]?.alive !== !1 ? (W[0]?.cardCount ?? 0) : 0,
    pe = (0, B.useMemo)(() => (G ? ue(fe) : ae), [ae, fe, G]),
    { togglePick: me } = n,
    ge = (0, B.useCallback)(
      (e) => {
        (A.includes(e)
          ? r.pick({ kind: `unpick` })
          : A.length >= 3
            ? r.pick({ kind: `deny` })
            : r.pick({ kind: `pick`, count: A.length }),
          me(e));
      },
      [A, r, me],
    ),
    q = n.matchStatus === `playing` || (c && !m),
    ve = N === `defuse` ? n.bombSeat : ``,
    ye = ve ? de : null,
    xe = q ? `${k?.game ?? 0}:${P}` : ``,
    Se = St(n, xe),
    J = (0, B.useMemo)(
      () => ({
        dealKey: xe,
        freshDeal: Se,
        tableRank: q ? F : null,
        hand: q ? pe : [],
        picked: A,
        canPick: j,
        seats: q ? W : [],
        pileCount: q ? I : 0,
        playSeq: L,
        lastPlaySeat: R,
        lastPlayCount: q ? oe : 0,
        reveal: q && N !== `turn` ? z : null,
        bombSeat: q ? ve : ``,
        bombWires: ce,
        canCut: H,
        bombSeconds: ye,
        cut: q ? V : null,
        celebrate: c && !!M && k?.winner === M,
        insets: o,
        dimmed: v,
      }),
      [ye, ce, j, v, V, xe, c, Se, ve, q, o, oe, R, H, M, N, A, I, L, z, W, pe, k?.winner, F],
    );
  return (0, K.jsx)(p, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    playStatus: n.isMyTurn
      ? `Đến lượt bạn`
      : n.mustCut
        ? `Bạn phải cắt dây bom`
        : G
          ? `Đang xem Bài bịp`
          : `Đang chơi Bài bịp`,
    settings: (0, K.jsx)(l, { session: n }),
    guide: (0, K.jsx)(ee, { deck: i }),
    canvas: (0, K.jsxs)(`div`, {
      className: `bai-bip-theme bai-bip-stage`,
      children: [
        (0, K.jsx)(ne, {
          createScene: a,
          handlers: { onPick: ge, onHover: r.hover, onCut: n.cutWire, onSeats: E, onZoom: O },
          view: J,
          size: He,
          pixelArt: i.pixelArt,
          className: `bai-bip-board`,
          label: `Bàn Bài bịp`,
        }),
        (0, K.jsxs)(`div`, {
          className: `bai-bip-overlays`,
          "data-zoomed": D || void 0,
          "data-covered": v || void 0,
          children: [
            q && !m && (0, K.jsx)(be, { session: U, anchors: T, bubbles: w }),
            q && !v && (0, K.jsx)(Ce, { session: n }),
            u && (0, K.jsx)(f, { result: he(U), onNext: y, onViewBoard: x }),
            m && (0, K.jsx)(te, { session: n, bubbles: w }),
            (0, K.jsx)(_, {
              dockRef: s,
              className: `bai-bip-bottom`,
              children: G
                ? (0, K.jsx)(h, { session: n, onShowResult: g ? C : null })
                : (0, K.jsx)(_e, { session: n, onShowResult: g ? C : null }),
            }),
          ],
        }),
      ],
    }),
  });
}
export { wt as default };
