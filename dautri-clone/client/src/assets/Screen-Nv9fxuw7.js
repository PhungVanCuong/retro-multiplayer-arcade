import { B as e, ca as t, la as n, sa as r, ua as i } from "./dist-BHXiPZMe.js";
import { Cn as a, Sn as o, Tn as s, Y as c, wn as l, xn as u } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as d,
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
import { n as x } from "./artPacks-D-YXwl1A.js";
import { t as S } from "./matchResult-htm9Q0XS.js";
import { t as C } from "./cardDecks-CHcGXFSq.js";
import { b as w } from "./daoChinhArt-BWktG53T.js";
import { at as T, en as E, et as D, q as O } from "./index-CZ_B3WAM.js";
import { t as k } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as A } from "./phaser.esm-CTbIuaw5.js";
import { t as j } from "./PhaserCanvas-Kxp5X29a.js";
import { t as M } from "./useOverlayInsets-K-HKllx1.js";
import { t as N } from "./useResultPanel-DC9PQ5a_.js";
import { t as P } from "./TableSeatCard-0CEO3fIC.js";
import { r as ee } from "./useAwaySeconds-BYcLI_30.js";
import { t as F } from "./fonts-CL3vIUaA.js";
import { n as I, r as te } from "./boardFx-BKhpmnDw.js";
import { t as L } from "./card_draw_1-BrH9ZIKQ.js";
import { n as R, t as z } from "./card_draw_3-Ch6P7_Dg.js";
import { t as ne } from "./turnSound-DQ8asRmF.js";
import { t as B } from "./useCountdownTicks-wUqv8bi8.js";
import { c as V, n as re, u as H } from "./synthKit-BOeSF1tX.js";
import { t as U } from "./baiBipSynth-CkLJPNEL.js";
/* empty css                    */ import { t as ie } from "./finishedMatch-RHCyBnOf.js";
var W = y(),
  G = b();
function ae({ session: e, onShowResult: t, onSort: n }) {
  let { isMyTurn: r, canPlay: i, canPass: a, canChopOutOfTurn: o } = e,
    s = e.feedback,
    c = e.matchStatus !== `playing` && t,
    l = e.matchStatus === `playing` && e.arranging && e.hand.length > 0,
    u = e.hand.length > 1 && !e.handSorted;
  return (0, G.jsxs)(`div`, {
    className: `tien-len-action-bar`,
    "data-empty": (!c && !r && !o && !l) || void 0,
    children: [
      s && (0, G.jsx)(`p`, { className: `tien-len-action-error`, role: `alert`, children: s }),
      l &&
        (0, G.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn tien-len-sort`,
          disabled: !u,
          onClick: n ?? e.sortHand,
          children: `Xếp bài`,
        }),
      r &&
        (0, G.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn`,
          disabled: !a,
          onClick: e.pass,
          children: `Bỏ lượt`,
        }),
      (r || o) &&
        (0, G.jsx)(`button`, {
          type: `button`,
          className: `btn btn--primary game-btn${o ? ` tien-len-chop` : ``}`,
          disabled: !i,
          onClick: e.play,
          children: o ? `Chặt!` : `Đánh`,
        }),
      c && (0, G.jsx)(h, { className: `btn game-btn`, onClick: c }),
    ],
  });
}
var K = {
    shuffleMs: t.shuffleMs,
    dealStepMs: t.stepMs,
    dealFlightMs: t.flightMs,
    playFlightMs: 420,
    playStepMs: 40,
    chopDelayMs: 380,
    sweepMs: 450,
    endConfettiMs: 150,
    endRevealMs: 450,
    revealMs: 420,
    revealStepMs: 28,
  },
  q = (e) => K.playFlightMs + Math.max(0, e - 1) * K.playStepMs;
function oe(e, t) {
  let n = t
    .filter((t) => !e.some((e) => e.seat === t.seat))
    .map((e) => ({
      sessionId: `left:${e.seat}`,
      seat: e.seat,
      name: e.name,
      avatar: e.avatar,
      ready: !1,
      connected: !0,
      left: !0,
    }));
  return n.length ? [...e, ...n] : e;
}
var J = (e, t) =>
  e.state?.players?.[t.sessionId] ?? (t.left ? e.state?.departed?.[t.seat] : void 0);
function se(e) {
  let t = e.tablePlayers
      .filter((e) => e.seat && i.includes(e.seat))
      .sort((e, t) => Number(e.seat) - Number(t.seat)),
    n = t.findIndex((t) => t.sessionId === e.sessionId),
    r = w(
      e,
      t.map((e) => e.seat),
    ),
    a = Math.max(0, n >= 0 ? n : t.findIndex((e) => e.seat === r));
  return [...t.slice(a), ...t.slice(0, a)].map((t) => {
    let n = J(e, t);
    return {
      seat: t.seat,
      name: t.name,
      cardCount: n?.cardCount ?? 0,
      passed: n?.passed ?? !1,
      place: n?.place ?? 0,
      cong: n?.cong ?? !1,
      left: !!(t.left || n?.left),
      shown: n?.shown ? Array.from(n.shown) : [],
      isMe: t.sessionId === e.sessionId,
      isTurn: e.matchStatus === `playing` && t.seat === e.state?.currentPlayer,
    };
  });
}
var Y = (e) => (e > 0 ? `+${e}` : e < 0 ? `−${-e}` : `0`);
function ce(e, t, n) {
  let r = e.left ? `Đã rời bàn` : e.cong ? `Cóng` : e.place ? s(e.place, t) : ``;
  return r ? `${r}, điểm ${Y(n)}` : `Điểm ${Y(n)}`;
}
function le(e) {
  let t = e.state?.winner || null,
    n = e.tablePlayers,
    r = (t) => {
      let r = n.find((e) => e.seat === t);
      return r ? J(e, r) : void 0;
    },
    i = n
      .flatMap((e) => (e.seat && r(e.seat)?.place ? [e.seat] : []))
      .sort((e, t) => (r(e)?.place ?? 9) - (r(t)?.place ?? 9));
  return S({
    session: { ...e, players: n },
    seats: i,
    keepOrder: !0,
    winner: t,
    mySeat: e.mySeat,
    reason: e.state?.endReason || `Người hết bài đầu tiên về Nhất`,
    detail: (e) => {
      let t = r(e);
      return t ? `${Y(t.points)} (${Y(t.total)})` : ``;
    },
  });
}
var ue = `#ffd166`,
  de = 2,
  fe = (e) => (e.state?.revision ?? 0) * 10 + Number(e.state?.currentPlayer || 0);
function pe({ session: e, layout: t, bubbles: n, landing: r = !1 }) {
  let i = ee(e.players, e.matchStatus),
    a = e.turnSecondsLeft,
    o = e.settings.turnSeconds,
    s = se(e),
    c = e.matchStatus === `playing`,
    l = d(),
    u = Object.fromEntries(
      s.map((t) => {
        let n = e.tablePlayers.find((e) => e.seat === t.seat);
        return [t.seat, ce(t, s.length, (n && J(e, n)?.total) ?? 0)];
      }),
    ),
    f = Object.values(u).join(`|`),
    [p, m] = (0, W.useState)({ key: f, lines: u });
  return (
    !r && p.key !== f && m({ key: f, lines: u }),
    (0, G.jsx)(`div`, {
      className: `tien-len-seats`,
      "data-compact": t.compact || void 0,
      children: s.map((s, d) => {
        let f = d === 0 ? t.mine : t.opponents[d - 1],
          m = e.tablePlayers.find((e) => e.seat === s.seat);
        if (!m || !f) return null;
        let h = !!s.place || s.cong || s.left,
          g = (d > 0 || !s.isMe) && c && !h && s.cardCount > 0;
        return (0, G.jsxs)(
          `div`,
          {
            className: `tien-len-seat`,
            "data-mine": d === 0 || void 0,
            "data-passed": (c && s.passed) || void 0,
            "data-done": (c && h) || void 0,
            "data-left": s.left || void 0,
            "data-active": s.isTurn || void 0,
            style: { left: f.x, top: f.y, [t.compact ? `width` : `maxWidth`]: t.seatW },
            children: [
              (0, G.jsx)(P, {
                player: m,
                isYou: s.isMe,
                active: s.isTurn,
                color: ue,
                detail: (r ? p.lines[s.seat] : void 0) ?? u[s.seat],
                timer: s.isTurn && a !== null && o > 0 ? { left: a, total: o, turn: fe(e) } : null,
                bubble: n?.[m.sessionId] ?? null,
                awaySeconds: i[m.sessionId] ?? null,
                onOpen: l({ sessionId: m.sessionId, left: s.left }),
              }),
              g &&
                (0, G.jsx)(`span`, {
                  className: `tien-len-count`,
                  "data-low": s.cardCount <= de || void 0,
                  "aria-label": `${s.name} còn ${s.cardCount} lá`,
                  children: s.cardCount,
                }),
            ],
          },
          s.seat,
        );
      }),
    })
  );
}
var X = 930 / 655,
  me = 700,
  he = 0.08,
  ge = 12,
  _e = Math.sin((ge * Math.PI) / 180),
  ve = 30,
  ye = 28,
  be = 5,
  xe = [[], [`top`], [`right`, `left`], [`right`, `top`, `left`]];
function Se({ width: e, height: t, opponents: n, handCards: r, insets: i }) {
  let a = e < me,
    o = a ? 74 : 170,
    s = a ? 68 : 52,
    c = i.top + 8,
    l = Math.round(a ? Math.min(92, e / 4) : Math.min(124, t * 0.17)),
    u = l * X,
    d = u * 0.18,
    f = t - i.bottom - u / 2 - (l * _e) / 2 - 4,
    p = e - 16 - l,
    m = r > 1 ? Math.min(l * 0.5, p / (r - 1)) : 0,
    h = Math.round(a ? Math.max(48, Math.min(58, e * 0.15)) : Math.min(76, t * 0.11)),
    g = h * X,
    _ = xe[Math.min(n, 3)] ?? [],
    v = _.includes(`top`),
    y = _.includes(`left`) || _.includes(`right`),
    b = i.top + g / 2 - s * 0.35,
    x = v ? b + s + 8 : c + 4,
    S = f - u * 0.58 - d - 8,
    C = { x: e / 2, y: S - s + 4 },
    w = a ? 2 : 16,
    T = Math.max(120, y ? e - 2 * (o + w + 10) : e - 24),
    E = C.y - 6 - x - ve - ye,
    D = Math.round(Math.max(34, Math.min(a ? 64 : 96, (E * 0.72) / X))),
    O = D * X,
    k = { x: e / 2, y: x + ve + (E + 0) / 2 + O * 0.08 },
    A = k.y + O / 2 + 6,
    j = x + ve,
    M = C.y - 10,
    N = _.map((t) => {
      if (t === `top`)
        return {
          seat: { x: e / 2, y: b },
          fan: { x: e / 2, y: i.top, side: t, span: Math.min(e * 0.5, h * 5) },
        };
      let n = t === `left`,
        r = (j + M) / 2;
      return {
        seat: { x: n ? o / 2 + w : e - o / 2 - w, y: r - s / 2 },
        fan: { x: n ? 0 : e, y: r, side: t, span: Math.max(h, Math.min(h * 4, M - j)) },
      };
    });
  return {
    width: e,
    height: t,
    compact: a,
    opponents: N.map((e) => e.seat),
    fans: N.map((e) => e.fan),
    fanCardW: h,
    fanCardH: g,
    seatW: o,
    seatH: s,
    mine: C,
    statusY: x,
    center: k,
    tableW: D,
    tableH: O,
    middleW: T,
    labelY: A,
    handCardW: l,
    handCardH: u,
    handY: f,
    handStep: m,
    handLift: d,
  };
}
function Ce(e, t, n) {
  let r = t - (n - 1) / 2,
    i = r / Math.max(1, (n - 1) / 2),
    a = +(n > 1);
  return {
    x: e.width / 2 + r * e.handStep,
    y: e.handY - e.handCardH * he * (1 - i * i) * a,
    angle: i * Math.min(ge, n * 1.2) * a,
  };
}
function we(e, t, n) {
  if (n <= 1 || e.handStep <= 0) return 0;
  let r = e.width / 2 - ((n - 1) / 2) * e.handStep;
  return Math.max(0, Math.min(n - 1, Math.round((t - r) / e.handStep)));
}
function Te(e, t, n) {
  let r = e.fans[t];
  if (!r) return [];
  let i = Math.max(0, r.span - e.fanCardW),
    a = n > 1 ? Math.min(e.fanCardW * 0.3, i / (n - 1)) : 0,
    o = r.side === `top` ? 180 : r.side === `left` ? 90 : -90;
  return Array.from({ length: n }, (e, t) => {
    let i = (t - (n - 1) / 2) * a,
      s = r.span > 0 ? i / (r.span / 2) : 0,
      c = o + s * be * (r.side === `left` ? 1 : -1);
    return r.side === `top` ? { x: r.x + i, y: r.y, angle: c } : { x: r.x, y: r.y + i, angle: c };
  });
}
function Ee(e, t) {
  let n = e.fans[t];
  if (!n) return e.center;
  let r = e.fanCardH * 0.3;
  return n.side === `top`
    ? { x: n.x, y: n.y + r }
    : { x: n.x + (n.side === `left` ? r : -r), y: n.y };
}
function De(e, t, n, r) {
  let { tableW: i, center: a, middleW: o } = e,
    s = t > 1 ? Math.min(i * 0.62, (o - i) / (t - 1)) : 0,
    c = n ? (((r * 37) % 7) - 3) * 1.5 : 0,
    l = n * e.tableH * 0.16,
    u = n * i * 0.12 * (r % 2 ? 1 : -1);
  return Array.from({ length: t }, (e, n) => {
    let r = n - (t - 1) / 2;
    return { x: a.x + u + r * s, y: a.y - l + Math.abs(r) * 0.6, angle: c };
  });
}
function Oe(e, t, n, r) {
  let i = e.opponents[t],
    a = e.fans[t];
  if (!i || !a || !n) return [];
  let o = r * X,
    s = a.side === `top` ? e.width * 0.5 : Math.min(e.width * 0.42, e.middleW * 0.5 + e.seatW),
    c = n > 1 ? Math.min(r * 0.42, (s - r) / (n - 1)) : 0,
    l = (n - 1) * c + r,
    u = (a.side, i.y + e.seatH + o / 2 + 4),
    d =
      a.side === `right`
        ? Math.min(e.width - 4 - l, i.x + e.seatW / 2 - l)
        : a.side === `left`
          ? Math.max(4, i.x - e.seatW / 2)
          : i.x - l / 2;
  return Array.from({ length: n }, (e, t) => ({ x: d + r / 2 + t * c, y: u }));
}
var ke = (e) => [...e].sort((e, t) => e - t);
function Ae(e, t = Math.random) {
  let n = [...e];
  for (let e = n.length - 1; e > 0; e--) {
    let r = Math.floor(t() * (e + 1));
    [n[e], n[r]] = [n[r], n[e]];
  }
  return n;
}
function je(e, t, n = (e) => [...e]) {
  let r = new Set(t),
    i = e.filter((e) => r.has(e)),
    a = new Set(i),
    o = t.filter((e) => !a.has(e));
  return o.length ? [...i, ...n(o)] : i;
}
function Me(e, t, n) {
  let r = e.filter((e) => e !== t);
  if (r.length === e.length) return [...e];
  let i = Math.max(0, Math.min(r.length, n));
  return [...r.slice(0, i), t, ...r.slice(i)];
}
var Ne = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]),
  Pe = `pixel-board:tien-len:order`;
function Fe(e) {
  try {
    let t = JSON.parse(window.sessionStorage.getItem(Pe) ?? `null`);
    return t?.key === e && Array.isArray(t.order) ? t.order : null;
  } catch {
    return null;
  }
}
function Ie(e, t) {
  try {
    window.sessionStorage.setItem(Pe, JSON.stringify({ key: e, order: t }));
  } catch {}
}
function Le(e, t) {
  let [n, r] = (0, W.useState)({ key: ``, order: [] }),
    i = je(n.key === e ? n.order : e ? (Fe(e) ?? []) : [], t, (e) => Ae(e));
  (n.key !== e || !Ne(i, n.order)) && r({ key: e, order: i });
  let a = n.key === e && Ne(i, n.order) ? n.order : i;
  return (
    (0, W.useEffect)(() => {
      n.key && n.order.length && Ie(n.key, n.order);
    }, [n]),
    {
      order: a,
      move: (0, W.useCallback)((e, t) => {
        r((n) => ({ ...n, order: Me(n.order, e, t) }));
      }, []),
      sort: (0, W.useCallback)(() => {
        r((e) => ({ ...e, order: ke(e.order) }));
      }, []),
      sorted: Ne(a, ke(a)),
    }
  );
}
var Re = { fill: !0, backgroundColor: `#0b2a1d` },
  Z = `back`,
  ze = 400,
  Be = 6,
  Ve = (e, t) => e - t * 1.2,
  He = 8,
  Ue = 0.08,
  We = 0.14,
  Q = {
    feltEdge: `#08200f`,
    feltMid: `#13492f`,
    felt: `#1c6442`,
    feltLight: `#2a7d55`,
    stitch: 10474676,
    glow: 16765286,
    chop: 16731453,
    older: 9082256,
    out: 10132134,
    wait: 11778244,
    waitFan: 9344162,
  },
  Ge = 16777215,
  Ke = {
    dealKey: ``,
    freshDeal: !1,
    hand: [],
    picked: [],
    canPick: !1,
    canArrange: !1,
    seats: [],
    table: [],
    tableSeat: ``,
    openCard: null,
    playSeq: 0,
    playSeat: ``,
    played: [],
    roundSeq: 0,
    passSeq: 0,
    passSeat: ``,
    chop: null,
    over: !1,
    instant: !1,
    celebrate: !1,
    insets: { top: 0, bottom: 0 },
    dimmed: !1,
  },
  qe = class extends A.Scene {
    view = Ke;
    ready = !1;
    handlers;
    deck;
    layout;
    layoutKey = ``;
    felt;
    stitch;
    dim;
    flash;
    dealUntil = 0;
    handImages = new Map();
    hoveredCard = null;
    drag = null;
    dropped = null;
    seatFans = new Map();
    shownFans = new Map();
    shownKey = ``;
    trick = [];
    trickTurn = 0;
    openGlow = null;
    flying = new Set();
    shownPass = 0;
    shownChop = 0;
    baked = new Set();
    litSeat = ``;
    pendingSeat = ``;
    turnTimer = null;
    revealed = !1;
    constructor(e, t) {
      (super(`TienLenScene`), (this.handlers = e), (this.deck = t));
    }
    preload() {
      this.load.image($(Z), this.deck.back);
      for (let e = 0; e < 52; e++) {
        let t = u(e),
          n = this.deck.cards[t];
        n && this.load.image($(t), n);
      }
    }
    create() {
      ((this.felt = this.add.image(0, 0, `__DEFAULT`).setOrigin(0).setDepth(0)),
        (this.stitch = this.add.graphics().setDepth(1)),
        (this.dim = this.add
          .rectangle(0, 0, 1, 1, 328458, 1)
          .setOrigin(0)
          .setDepth(40)
          .setAlpha(0)),
        (this.flash = this.add
          .rectangle(0, 0, 1, 1, Q.chop, 1)
          .setOrigin(0)
          .setDepth(45)
          .setAlpha(0)),
        this.scale.on(`resize`, () => this.rebuild(!1)),
        this.input.on(`pointerdown`, (e, t) => {
          let n = new Set(this.handImages.values());
          t.some((e) => n.has(e)) || this.handlers.onTableTap?.();
        }),
        this.input.on(`pointermove`, (e) => this.dragMove(e)),
        this.input.on(`pointerup`, () => this.dragEnd()),
        this.input.on(`gameout`, () => this.dragEnd()));
      let e = () => {
        !document.hidden && this.ready && this.rebuild(!1);
      };
      (document.addEventListener(`visibilitychange`, e),
        this.events.once(A.Scenes.Events.DESTROY, () =>
          document.removeEventListener(`visibilitychange`, e),
        ),
        (this.ready = !0),
        this.view.dealKey && Xe(this.view.dealKey),
        this.rebuild(!1));
    }
    update() {
      this.ready && (this.hoverHand(), this.followOpenCard());
    }
    followOpenCard() {
      let e = this.view.openCard,
        t = e !== null && this.view.canPick ? this.handImages.get(e) : void 0;
      if (!t || this.flying.has(t)) {
        this.openGlow?.setVisible(!1);
        return;
      }
      if (!this.openGlow) {
        this.openGlow = this.add.graphics();
        let { handCardW: e, handCardH: t } = this.layout;
        this.glow(this.openGlow, e, t);
      }
      let n = E() ? 1 : 0.65 + 0.35 * Math.sin(this.time.now / 260);
      this.openGlow
        .setVisible(!0)
        .setPosition(t.x, t.y)
        .setScale(t.scaleX, t.scaleY)
        .setAngle(t.angle)
        .setDepth(t.depth - 0.005)
        .setAlpha(n);
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), !this.ready)) return;
      if (e.dealKey !== t.dealKey) {
        this.rebuild(!!e.dealKey && e.freshDeal && Xe(e.dealKey));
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
      (e.hand !== t.hand && (this.dropped = null),
        e.hand.length !== t.hand.length && this.relayout());
      let n = e.playSeq !== t.playSeq && e.played.length > 0;
      (n && this.flyPlay(t),
        e.roundSeq !== t.roundSeq && this.clearTrick(n ? K.playFlightMs + 700 : 150),
        e.passSeq !== this.shownPass &&
          ((this.shownPass = e.passSeq),
          e.passSeat && this.say(`Bỏ lượt`, this.speechSpot(e.passSeat), `#d9e6df`)),
        e.chop &&
          e.chop.seq !== this.shownChop &&
          ((this.shownChop = e.chop.seq), this.slam(e.chop.stake)),
        e.over || this.announcePlaces(t),
        e.canArrange || this.cancelDrag(),
        this.syncHand(!1),
        this.syncSeats(!1),
        e.over && !t.over ? this.endGame(t, n) : this.syncShown(),
        this.syncTurn(n),
        e.dimmed !== t.dimmed && this.renderDim(!0));
    }
    relayout() {
      let { width: e, height: t } = this.scale.gameSize;
      this.layout = Se({
        width: e,
        height: t,
        opponents: Math.max(0, this.view.seats.length - 1),
        handCards: this.view.hand.length,
        insets: this.view.insets,
      });
      let n = JSON.stringify(this.layout);
      n !== this.layoutKey && ((this.layoutKey = n), this.handlers.onLayout?.(this.layout));
    }
    fanIndex(e) {
      let t = this.view.seats.findIndex((t) => t.seat === e);
      return t > 0 ? t - 1 : -1;
    }
    seatSpot(e) {
      let t = this.fanIndex(e);
      if (t < 0) return { x: this.layout.width / 2, y: this.layout.handY, angle: 0 };
      let n = this.layout.fans[t].side;
      return { ...Ee(this.layout, t), angle: n === `top` ? 180 : n === `left` ? 90 : -90 };
    }
    speechSpot(e) {
      let { mine: t, seatW: n, seatH: r, opponents: i, fans: a } = this.layout,
        o = this.fanIndex(e);
      if (o < 0) return { x: t.x, y: t.y - 16, drift: -1 };
      let s = i[o];
      return a[o].side === `top` && this.view.over
        ? { x: s.x + n / 2 + 40, y: s.y + r / 2, drift: -1 }
        : a[o].side === `top`
          ? { x: s.x, y: s.y + r + 18, drift: 1 }
          : { x: s.x, y: s.y - 14, drift: -1 };
    }
    rebuild(e) {
      e && (this.dealUntil = this.time.now + ze);
      let t = e || this.time.now < this.dealUntil;
      ((this.layoutKey = ``),
        this.relayout(),
        this.tweens.killAll(),
        this.time.removeAllEvents(),
        this.flying.clear(),
        (this.drag = null),
        (this.dropped = null));
      let n = new Set([this.felt, this.stitch, this.dim, this.flash]);
      for (let e of [...this.children.list]) n.has(e) || e.destroy();
      (this.handImages.clear(),
        this.seatFans.clear(),
        this.shownFans.clear(),
        (this.shownKey = ``),
        (this.trick = []),
        (this.trickTurn = 0),
        (this.openGlow = null),
        this.flash.setAlpha(0),
        (this.shownPass = this.view.passSeq),
        (this.shownChop = this.view.chop?.seq ?? 0),
        (this.turnTimer = null),
        (this.revealed = this.view.over),
        (this.litSeat = this.turnSeat()),
        this.drawRoom(),
        t && !E() && this.shuffle(),
        this.view.table.length &&
          this.layTrick([
            {
              seat: this.view.tableSeat,
              images: this.view.table.map((e) => this.cardImage(e, this.layout.tableW)),
              turn: 0,
            },
          ]),
        this.syncHand(t),
        this.syncSeats(t),
        this.syncShown(),
        this.renderDim(!1),
        this.dropUnusedTextures());
    }
    drawRoom() {
      let { width: e, height: t, center: n, tableW: r, tableH: i, middleW: a } = this.layout,
        o = `tien-len:felt@${e}x${t}`;
      if (!this.textures.exists(o)) {
        for (let e of [...this.baked])
          e.startsWith(`tien-len:felt@`) && (this.textures.remove(e), this.baked.delete(e));
        let r = this.textures.createCanvas(o, Math.max(1, e), Math.max(1, t));
        if (r) {
          let i = r.getContext(),
            a = Math.hypot(e, t) / 2,
            s = i.createRadialGradient(n.x, n.y, 0, n.x, n.y, a);
          (s.addColorStop(0, Q.feltLight),
            s.addColorStop(0.3, Q.felt),
            s.addColorStop(0.7, Q.feltMid),
            s.addColorStop(1, Q.feltEdge),
            (i.fillStyle = s),
            i.fillRect(0, 0, e, t),
            r.refresh(),
            this.baked.add(o));
        }
      }
      (this.felt.setTexture(o).setPosition(0, 0),
        this.stitch
          .clear()
          .lineStyle(1.5, Q.stitch, 0.2)
          .strokeEllipse(n.x, n.y, Math.min(a, r * 7.5), i * 1.9));
    }
    renderDim(e) {
      let { width: t, height: n } = this.layout;
      (this.dim.setSize(t, n), this.flash.setSize(t, n), this.tweens.killTweensOf(this.dim));
      let r = this.view.dimmed ? 0.35 : 0;
      e && !E()
        ? this.tweens.add({ targets: this.dim, alpha: r, duration: 300 })
        : this.dim.setAlpha(r);
    }
    shuffle() {
      let { center: e, tableW: t } = this.layout,
        n = Array.from({ length: Be }, (n, r) =>
          this.add.image(e.x, Ve(e.y, r), this.texture(Z, t)).setDepth(5 + r * 0.01),
        );
      n.forEach((n, r) => {
        let i = r % 2 ? 1 : -1;
        this.tweens.add({
          targets: n,
          x: e.x + i * t * 0.6,
          angle: i * 8,
          duration: 180,
          delay: 40 + r * 15,
          yoyo: !0,
          repeat: 1,
          ease: `Sine.easeInOut`,
        });
      });
      let r = 13 * Math.max(1, this.view.seats.length),
        i = n.length;
      for (let e = 0; e < r; e++) {
        let t = Math.ceil(((r - e - 1) / r) * n.length);
        if (t >= i) continue;
        let a = n.slice(t, i);
        ((i = t),
          this.time.delayedCall(K.shuffleMs + e * K.dealStepMs, () => {
            for (let e of a) e.destroy();
          }));
      }
    }
    dealFrom(e) {
      let { center: t, tableW: n } = this.layout;
      return { x: t.x, y: Ve(t.y, 5), scale: n / e };
    }
    texture(e, t) {
      let n = Math.max(8, Math.round(t)),
        r = this.textures.exists($(e)) ? $(e) : $(Z),
        i = `${r}@${n}`;
      if (this.textures.exists(i)) return i;
      let a = this.textures.get(r).getSourceImage(),
        o = this.textures.createCanvas(i, n, Math.round(n * X));
      if (!o) return r;
      let s = o.getContext();
      return (
        (s.imageSmoothingEnabled = !this.deck.pixelArt),
        (s.imageSmoothingQuality = `high`),
        s.drawImage(a, 0, 0, n, Math.round(n * X)),
        o.refresh(),
        this.baked.add(i),
        i
      );
    }
    dropUnusedTextures() {
      let { handCardW: e, tableW: t, fanCardW: n } = this.layout,
        r = new Set([e, t, n, Je(t)].map((e) => `@${Math.max(8, Math.round(e))}`)),
        i = new Set();
      for (let e of this.children.list) e instanceof A.GameObjects.Image && i.add(e.texture.key);
      for (let e of this.baked)
        e.startsWith(`tien-len:felt@`) ||
          r.has(e.slice(e.lastIndexOf(`@`))) ||
          i.has(e) ||
          (this.textures.remove(e), this.baked.delete(e));
    }
    cardImage(e, t) {
      return this.add.image(0, 0, this.texture(e < 0 ? Z : u(e), t));
    }
    glow(e, t, n) {
      let r = t * 0.09;
      for (let i = 3; i >= 0; i--) {
        let a = 3 + i * 3;
        e.lineStyle(3, Q.glow, 0.12 + (3 - i) * 0.14).strokeRoundedRect(
          -t / 2 - a,
          -n / 2 - a,
          t + a * 2,
          n + a * 2,
          r + a,
        );
      }
    }
    layTrick(e) {
      for (this.trick = e; this.trick.length > 3;)
        for (let e of this.trick.shift().images) e.destroy();
      let t = !E();
      this.trick.forEach((e, n) => {
        let r = this.trick.length - 1 - n,
          i = De(this.layout, e.images.length, r, e.turn);
        e.images.forEach((e, a) => {
          if ((e.setDepth(8 + n + a * 0.01), e.setTint(r ? Q.older : 16777215), this.flying.has(e)))
            return;
          let o = i[a];
          (this.tweens.killTweensOf(e),
            t && r
              ? this.tweens.add({
                  targets: e,
                  x: o.x,
                  y: o.y,
                  angle: o.angle,
                  duration: 220,
                  ease: `Quad.easeOut`,
                })
              : e.setPosition(o.x, o.y).setAngle(o.angle));
        });
      });
    }
    flyPlay(e) {
      let { playSeat: t, played: n } = this.view,
        { tableW: r } = this.layout,
        i = this.view.seats.find((e) => e.isMe)?.seat,
        a = !E(),
        o = new Map();
      if (t === i) {
        let t = new Set(this.view.hand);
        for (let n of e.hand) {
          if (t.has(n)) continue;
          let e = this.handImages.get(n);
          (e && o.set(n, { x: e.x, y: e.y, angle: e.angle }),
            e?.destroy(),
            this.handImages.delete(n));
        }
      }
      let s = this.seatSpot(t),
        c = n.map((e) => this.cardImage(e, r));
      a &&
        c.forEach((e, t) => {
          let i = n[t],
            a = o.get(i) ?? s;
          (e
            .setPosition(a.x, a.y)
            .setAngle(a.angle)
            .setDepth(30 + t * 0.01),
            o.has(i) || e.setTexture(this.texture(Z, r)),
            this.flying.add(e));
        });
      let l = { seat: t, images: c, turn: this.trickTurn++ };
      if ((this.layTrick([...this.trick, l]), !a)) return;
      let d = De(this.layout, c.length, 0, l.turn);
      c.forEach((e, t) => {
        let i = d[t],
          a = this.texture(u(n[t]), r);
        this.tweens.add({
          targets: e,
          x: i.x,
          y: i.y,
          angle: Ze(e.angle, i.angle),
          delay: t * K.playStepMs,
          duration: K.playFlightMs,
          ease: `Cubic.easeOut`,
          onUpdate: (t) => {
            t.progress > 0.5 && e.texture.key !== a && e.setTexture(a);
          },
          onComplete: () => {
            (this.flying.delete(e), e.setTexture(a));
            let n = this.trick.findIndex((t) => t.images.includes(e));
            n >= 0 && e.setDepth(8 + n + t * 0.01);
          },
        });
      });
    }
    clearTrick(e) {
      let t = this.trick;
      ((this.trick = []), (this.trickTurn = 0));
      let n = t.flatMap((e) => e.images);
      if (E()) {
        for (let e of n) e.destroy();
        return;
      }
      let { width: r } = this.layout;
      this.time.delayedCall(e, () => {
        for (let e of n)
          (this.flying.delete(e),
            e.active &&
              (this.tweens.killTweensOf(e),
              this.tweens.add({
                targets: e,
                x: r + 80,
                y: e.y - 30,
                angle: e.angle + 25,
                alpha: 0,
                duration: K.sweepMs,
                ease: `Cubic.easeIn`,
                onComplete: () => e.destroy(),
              })));
      });
    }
    slam(e) {
      let { center: t, tableH: n, width: r, height: i } = this.layout,
        a = !E(),
        o = Math.max(0.6, Math.min(r, i) / 480),
        s = Math.round(Math.max(30, 54 * o)),
        c = this.add
          .text(t.x, t.y - n * 0.6, e ? `CHẶT! ${e}đ` : `CHẶT!`, {
            ...I,
            fontFamily: F,
            fontStyle: `900`,
            fontSize: `${s}px`,
            color: `#ffe9a8`,
            stroke: `#5c0d06`,
            strokeThickness: Math.max(5, s / 7),
          })
          .setOrigin(0.5)
          .setDepth(50)
          .setAlpha(0);
      if (!a) {
        (c.setAlpha(1), this.time.delayedCall(1400, () => c.destroy()));
        return;
      }
      (c.setScale(2.4).setAngle(-8),
        this.tweens.add({
          targets: c,
          alpha: 1,
          scale: 1,
          angle: -4,
          delay: K.chopDelayMs,
          duration: 220,
          ease: `Back.easeOut`,
          onStart: () => {
            (this.cameras.main.shake(260, 0.012),
              this.flash.setAlpha(0.32),
              this.tweens.add({ targets: this.flash, alpha: 0, duration: 420 }));
          },
        }),
        this.tweens.add({
          targets: c,
          alpha: 0,
          y: c.y - 24,
          delay: K.chopDelayMs + 1300,
          duration: 400,
          onComplete: () => c.destroy(),
        }));
    }
    say(e, t, n) {
      let { width: r, height: i } = this.layout,
        a = Math.round(Math.max(14, 19 * Math.max(0.6, Math.min(r, i) / 480))),
        o = (e.length * a * 0.62) / 2 + 4,
        s = Math.max(o, Math.min(r - o, t.x));
      this.handlers.onSay?.({ words: e, x: s, y: t.y, drift: t.drift, color: n, size: a });
    }
    announcePlaces(e) {
      let t = this.view.seats.length;
      for (let n of this.view.seats) {
        let r = e.seats.find((e) => e.seat === n.seat);
        if (r) {
          if (this.view.instant) {
            n.place === 1 && this.say(`Tới trắng!`, this.speechSpot(n.seat), `#ffd166`);
            continue;
          }
          n.cong && !r.cong
            ? this.say(`Cóng!`, this.speechSpot(n.seat), `#ff8a7a`)
            : n.place &&
              !r.place &&
              this.say(`Về ${s(n.place, t)}!`, this.speechSpot(n.seat), `#ffd166`);
        }
      }
    }
    endGame(e, t) {
      if (E()) {
        (this.announcePlaces(e),
          (this.revealed = !0),
          this.syncHand(!1),
          this.syncSeats(!1),
          this.syncShown());
        return;
      }
      let n = t ? q(this.view.played.length) : 0;
      (this.time.delayedCall(n, () => this.announcePlaces(e)),
        this.view.celebrate &&
          this.time.delayedCall(n + K.endConfettiMs, () => {
            let { width: e, height: t, mine: n, seatH: r } = this.layout,
              i = Math.max(0.8, Math.min(e, t) / 400);
            te(
              this,
              { width: e, height: t, unit: i },
              { from: { x: n.x, y: n.y + r / 2 }, depth: 35 },
            );
          }),
        this.time.delayedCall(n + K.endRevealMs, () => this.revealHands()));
    }
    revealHands() {
      this.revealed = !0;
      let { tableW: e, fanCardW: t, handCardW: n } = this.layout,
        r = Je(e);
      (this.view.seats.forEach((e, i) => {
        if (!e.shown.length) return;
        if (i === 0) {
          if (e.isMe) return;
          let t = [...this.handImages.values()];
          (this.handImages.clear(),
            e.shown.forEach((e, r) => {
              let i = t[r];
              i &&
                (this.handImages.set(e, i),
                this.turnUp(i, e, { x: i.x, y: i.y, angle: i.angle }, n, n, r));
            }));
          for (let n of t.slice(e.shown.length)) n.destroy();
          return;
        }
        let a = this.seatFans.get(e.seat) ?? [],
          o = Oe(this.layout, i - 1, e.shown.length, r),
          s = this.seatSpot(e.seat);
        this.shownFans.set(
          e.seat,
          e.shown.map((e, n) => {
            let i = a[n] ?? this.cardImage(-1, t).setPosition(s.x, s.y).setAngle(s.angle);
            return (
              i.setDepth(7 + n * 0.01).clearTint(),
              this.turnUp(i, e, { ...o[n], angle: 0 }, t, r, n),
              i
            );
          }),
        );
        for (let t of a.slice(e.shown.length)) t.destroy();
        this.seatFans.set(e.seat, []);
      }),
        (this.shownKey = this.shownHandsKey()),
        this.syncSeats(!1));
    }
    turnUp(e, t, n, r, i, a) {
      let o = this.texture(u(t), i);
      (this.tweens.killTweensOf(e),
        this.flying.add(e),
        this.tweens.add({
          targets: e,
          x: n.x,
          y: n.y,
          angle: Ze(e.angle, n.angle),
          delay: a * K.revealStepMs,
          duration: K.revealMs,
          ease: `Cubic.easeInOut`,
          onUpdate: (t) => {
            t.progress > 0.5 && e.texture.key !== o && e.setTexture(o);
            let n = (r + (i - r) * t.progress) / e.width;
            e.setScale(n * Math.abs(Math.cos(Math.PI * t.progress)), n);
          },
          onComplete: () => {
            (this.flying.delete(e), e.setTexture(o).setScale(1));
          },
        }));
    }
    turnSeat() {
      return this.view.over || !this.view.dealKey
        ? ``
        : (this.view.seats.find((e) => e.isTurn)?.seat ?? ``);
    }
    syncTurn(e) {
      let t = this.turnSeat();
      if (t !== (this.turnTimer ? this.pendingSeat : this.litSeat)) {
        if ((this.turnTimer?.remove(), (this.turnTimer = null), !e)) {
          this.light(t);
          return;
        }
        ((this.pendingSeat = t),
          (this.turnTimer = this.time.delayedCall(K.playFlightMs, () => {
            ((this.turnTimer = null), this.light(t));
          })));
      }
    }
    light(e) {
      e !== this.litSeat && ((this.litSeat = e), this.syncHand(!1), this.syncSeats(!1));
    }
    inward(e) {
      if (e === 0) return { x: 0, y: -1 };
      let t = this.layout.fans[e - 1]?.side;
      return t === `top` ? { x: 0, y: 1 } : t === `left` ? { x: 1, y: 0 } : { x: -1, y: 0 };
    }
    handSlot(e, t) {
      let n = Ce(this.layout, e, t);
      return this.litSeat !== `` && this.litSeat === this.view.seats[0]?.seat
        ? { ...n, y: n.y - this.layout.handCardH * Ue }
        : n;
    }
    handTint(e) {
      let { seats: t, over: n, canPick: r, canArrange: i } = this.view,
        a = t[0];
      return this.litSeat
        ? e || this.litSeat === a?.seat
          ? Ge
          : a?.isMe
            ? Q.wait
            : Q.waitFan
        : !n && a?.isMe && !r && !i
          ? Q.out
          : Ge;
    }
    bottomHand() {
      let e = this.view.seats[0];
      return this.revealed && e && !e.isMe && e.shown.length ? e.shown : this.view.hand;
    }
    handOrder() {
      let e = this.bottomHand(),
        t = this.drag;
      return t?.moving
        ? Me(e, t.card, t.index)
        : this.dropped &&
            this.dropped.length === e.length &&
            this.dropped.every((t) => e.includes(t))
          ? this.dropped
          : e;
    }
    syncHand(e) {
      let { handCardW: t, handLift: n } = this.layout,
        r = new Set(this.bottomHand());
      for (let [e, t] of this.handImages) r.has(e) || (t.destroy(), this.handImages.delete(e));
      let i = this.handOrder(),
        a = new Set(this.view.picked),
        o = !E(),
        s = Math.max(1, this.view.seats.length);
      i.forEach((r, c) => {
        let l = this.handSlot(c, i.length),
          u = a.has(r),
          d = A.Math.DegToRad(l.angle),
          f = {
            x: l.x + (u ? Math.sin(d) * n : 0),
            y: l.y - (u ? Math.cos(d) * n : 0),
            angle: l.angle,
          },
          p = this.handImages.get(r),
          m = !p;
        if (
          (p ||
            ((p = this.cardImage(r, t).setPosition(f.x, f.y).setAngle(f.angle)),
            this.handImages.set(r, p),
            this.wireCard(p, r)),
          p.setDepth(20 + c * 0.01),
          (p.input.cursor = this.view.canArrange ? `pointer` : `default`),
          p.setTint(this.handTint(u)),
          !this.flying.has(p) && !(this.drag?.moving && this.drag.card === r))
        ) {
          if ((this.tweens.killTweensOf(p), m && (e || this.time.now < this.dealUntil) && o)) {
            let e = p.texture.key,
              n = this.dealFrom(t);
            (p
              .setPosition(n.x, n.y)
              .setAngle(0)
              .setTexture(this.texture(Z, t))
              .setScale(n.scale)
              .setVisible(!1),
              this.flying.add(p));
            let r = p;
            this.tweens.add({
              targets: p,
              x: f.x,
              y: f.y,
              angle: f.angle,
              scale: 1,
              delay: K.shuffleMs + c * s * K.dealStepMs,
              duration: K.dealFlightMs,
              ease: `Cubic.easeOut`,
              onStart: () => {
                r.setVisible(!0);
              },
              onUpdate: (t) => {
                t.progress > 0.6 && r.texture.key !== e && r.setTexture(e);
              },
              onComplete: () => this.flying.delete(r),
            });
          } else
            o && !m
              ? this.tweens.add({
                  targets: p,
                  x: f.x,
                  y: f.y,
                  angle: Ze(p.angle, f.angle),
                  duration: 200,
                  ease: `Back.easeOut`,
                })
              : p.setPosition(f.x, f.y).setAngle(f.angle);
        }
      });
    }
    hoverHand() {
      let e = this.input.activePointer,
        t = null;
      if (e && !e.wasTouch && this.input.isOver && this.view.canArrange && !this.drag?.moving) {
        let n = this.input.hitTestPointer(e),
          r = -1 / 0;
        for (let [e, i] of this.handImages)
          !n.includes(i) || this.flying.has(i) || i.depth <= r || ((t = e), (r = i.depth));
      }
      if (t !== this.hoveredCard) {
        t !== null && this.handlers.onHover?.();
        for (let [e, n] of this.handImages)
          this.flying.has(n) || n.setScale(e === t && !E() ? 1.06 : 1);
        this.hoveredCard = t;
      }
    }
    wireCard(e, t) {
      (e.setInteractive({ cursor: `default` }),
        e.on(`pointerdown`, (n) => {
          this.view.canArrange &&
            !this.flying.has(e) &&
            (this.drag = {
              card: t,
              x: n.x,
              y: n.y,
              moving: !1,
              index: this.handOrder().indexOf(t),
            });
        }));
    }
    dragMove(e) {
      let t = this.drag;
      if (!t || !e.isDown) return;
      let n = this.handImages.get(t.card);
      if (!n) return;
      if (!t.moving) {
        if (Math.abs(e.x - t.x) < He && Math.abs(e.y - t.y) < He * 1.5) return;
        ((t.moving = !0),
          this.tweens.killTweensOf(n),
          n.setScale(E() ? 1 : 1.1).setAngle(0),
          this.handlers.onLift?.());
      }
      let r = this.view.hand.length,
        i = we(this.layout, e.x, r);
      (n.setPosition(e.x, this.handSlot(i, r).y - this.layout.handLift),
        i !== t.index && ((t.index = i), this.syncHand(!1)));
    }
    dragEnd() {
      let e = this.drag;
      if (((this.drag = null), !e)) return;
      let t = this.handImages.get(e.card);
      if (!e.moving) {
        this.view.canPick && t && this.handlers.onPick(e.card);
        return;
      }
      (t?.setScale(1),
        (this.dropped = Me(this.view.hand, e.card, e.index)),
        this.handlers.onMove?.(e.card, e.index),
        this.syncHand(!1));
    }
    cancelDrag() {
      if (!this.drag) return;
      let e = this.drag.moving;
      ((this.drag = null), e && this.syncHand(!1));
    }
    syncSeats(e) {
      let t = !E(),
        { fanCardW: n, fanCardH: r } = this.layout,
        i = this.view.seats.length;
      this.view.seats.forEach((a, o) => {
        if (o === 0) return;
        let s = this.seatFans.get(a.seat);
        s || ((s = []), this.seatFans.set(a.seat, s));
        let c = this.revealed ? 0 : a.cardCount;
        for (; s.length > c;) s.pop().destroy();
        let l = a.seat === this.litSeat,
          u = this.inward(o),
          d = l || !this.litSeat ? Ge : Q.waitFan,
          f = l ? r * We : 0;
        Te(this.layout, o - 1, c)
          .map((e) => ({ ...e, x: e.x + u.x * f, y: e.y + u.y * f }))
          .forEach((r, a) => {
            let c = s[a];
            if (!c) {
              if (
                ((c = this.add
                  .image(r.x, r.y, this.texture(Z, n))
                  .setDepth(6 + a * 0.01)
                  .setAngle(r.angle)
                  .setTint(d)),
                s.push(c),
                e && t)
              ) {
                let e = this.dealFrom(n),
                  t = c.setPosition(e.x, e.y).setAngle(0).setScale(e.scale).setVisible(!1);
                this.tweens.add({
                  targets: c,
                  x: r.x,
                  y: r.y,
                  angle: r.angle,
                  scale: 1,
                  delay: K.shuffleMs + (a * i + o) * K.dealStepMs,
                  duration: K.dealFlightMs,
                  ease: `Cubic.easeOut`,
                  onStart: () => {
                    t.setVisible(!0);
                  },
                });
              }
              return;
            }
            c.visible &&
              (c.setTint(d),
              this.tweens.killTweensOf(c),
              t
                ? this.tweens.add({
                    targets: c,
                    x: r.x,
                    y: r.y,
                    angle: Ze(c.angle, r.angle),
                    duration: 220,
                  })
                : c.setPosition(r.x, r.y).setAngle(r.angle));
          });
      });
      for (let [e, t] of this.seatFans)
        if (!this.view.seats.some((t, n) => t.seat === e && n > 0)) {
          for (let e of t) e.destroy();
          this.seatFans.delete(e);
        }
    }
    shownHandsKey() {
      return this.revealed
        ? this.view.seats.map((e) => `${e.seat}:${e.shown.join(`,`)}`).join(`|`)
        : ``;
    }
    syncShown() {
      let e = this.shownHandsKey();
      if (e === this.shownKey) return;
      this.shownKey = e;
      for (let e of this.shownFans.values()) for (let t of e) t.destroy();
      if ((this.shownFans.clear(), !this.revealed)) return;
      let t = Je(this.layout.tableW);
      this.view.seats.forEach((e, n) => {
        if (n === 0 || !e.shown.length) return;
        let r = Oe(this.layout, n - 1, e.shown.length, t);
        this.shownFans.set(
          e.seat,
          e.shown.map((e, n) =>
            this.cardImage(e, t)
              .setPosition(r[n].x, r[n].y)
              .setDepth(7 + n * 0.01),
          ),
        );
      });
    }
  },
  $ = (e) => `tien-len:${e}`,
  Je = (e) => Math.round(e * 0.7),
  Ye = `pixel-board:tien-len:dealt`;
function Xe(e) {
  try {
    if (window.sessionStorage.getItem(Ye) === e) return !1;
    window.sessionStorage.setItem(Ye, e);
  } catch {}
  return !0;
}
var Ze = (e, t) => e + A.Math.Angle.ShortestBetween(e, t);
function Qe(e) {
  return Array.from({ length: e }, (e, t) => -1 - t);
}
var $e = 1400;
function et() {
  let [e, t] = (0, W.useState)([]),
    n = (0, W.useRef)(0),
    r = (0, W.useRef)(new Set());
  return (
    (0, W.useEffect)(
      () => () => {
        for (let e of r.current) window.clearTimeout(e);
      },
      [],
    ),
    {
      says: e,
      say: (0, W.useCallback)((e) => {
        let i = n.current++;
        t((t) => [...t, { ...e, id: i }]);
        let a = window.setTimeout(() => {
          (r.current.delete(a), t((e) => e.filter((e) => e.id !== i)));
        }, $e);
        r.current.add(a);
      }, []),
    }
  );
}
function tt({ matchStatus: e, state: t, playSeq: n, played: r }) {
  let i = t?.game ?? 0,
    a = e === `playing`,
    [o, s] = (0, W.useState)(null);
  a && (o?.game !== i || o.playSeq !== n) && s({ game: i, playSeq: n });
  let [c, l] = (0, W.useState)(null);
  a && c !== null && l(null);
  let u = (e === `won` || e === `draw`) && o?.game === i && o.playSeq !== n && c !== i,
    d = r.length;
  return (
    (0, W.useEffect)(() => {
      if (!u) return;
      let e = window.setTimeout(() => l(i), q(d));
      return () => window.clearTimeout(e);
    }, [d, i, u]),
    u
  );
}
function nt({
  session: e,
  sounds: t,
  deck: n,
  insets: r,
  covered: i,
  inLobby: a = !1,
  bubbles: o,
  children: s,
}) {
  let c = (0, W.useCallback)((e) => new qe(e, n), [n]),
    [l, u] = (0, W.useState)(null),
    d = e.matchStatus === `won` || e.matchStatus === `draw`,
    f = e.matchStatus === `playing` || (d && !a),
    {
      state: p,
      hand: m,
      picked: h,
      holding: g,
      dealing: _,
      arranging: v,
      mySeat: y,
      table: b,
      tableSeat: x,
      openCard: S,
      playSeq: C,
      playSeat: w,
      played: T,
      roundSeq: E,
      passSeq: D,
      passSeat: O,
      chop: k,
    } = e,
    A = (0, W.useMemo)(() => se(e), [e]),
    { togglePick: M, clearPicked: N, isMyTurn: P, moveCard: ee } = e,
    { says: F, say: I } = et(),
    te = tt(e),
    L = (0, W.useCallback)(
      (e) => {
        (t.pick(!h.includes(e)), M(e));
      },
      [h, t, M],
    ),
    R = (0, W.useCallback)(() => {
      P && h.length && (t.pick(!1), N());
    }, [P, h, t, N]),
    z = (0, W.useCallback)(
      (e, n) => {
        (t.drop(), ee(e, n));
      },
      [ee, t],
    ),
    ne = (0, W.useMemo)(
      () => ({
        onPick: L,
        onMove: z,
        onLift: t.lift,
        onHover: t.hover,
        onTableTap: R,
        onLayout: u,
        onSay: I,
      }),
      [z, L, I, t.hover, t.lift, R],
    ),
    B = e.isSpectator,
    V = B ? (A[0]?.cardCount ?? 0) : 0,
    re = (0, W.useMemo)(() => (B ? Qe(V) : m), [m, V, B]),
    H = (0, W.useMemo)(
      () => ({
        dealKey: f ? `${e.roomId ?? ``}:${p?.game ?? 0}` : ``,
        freshDeal: _ && !v,
        hand: f ? re : [],
        picked: h,
        canPick: g && !_ && !B,
        canArrange: !B && f && m.length > 0 && (!_ || v),
        seats: f ? A : [],
        table: f ? b : [],
        tableSeat: x,
        openCard: f ? S : null,
        playSeq: C,
        playSeat: w,
        played: T,
        roundSeq: E,
        passSeq: D,
        passSeat: O,
        chop: k,
        over: d,
        instant: !!p?.instantWin,
        celebrate: d && !!y && p?.winner === y,
        insets: r,
        dimmed: i,
      }),
      [
        v,
        k,
        i,
        _,
        d,
        m,
        g,
        f,
        r,
        y,
        S,
        O,
        D,
        h,
        w,
        C,
        T,
        E,
        A,
        e.roomId,
        re,
        p?.game,
        p?.instantWin,
        p?.winner,
        b,
        x,
        B,
      ],
    );
  return (0, G.jsxs)(`div`, {
    className: `tien-len-theme tien-len-stage`,
    children: [
      (0, G.jsx)(j, {
        createScene: c,
        handlers: ne,
        view: H,
        size: Re,
        pixelArt: n.pixelArt,
        className: `tien-len-board`,
        label: `Bàn Tiến lên`,
      }),
      (0, G.jsxs)(`div`, {
        className: `tien-len-overlays`,
        "data-compact": l?.compact || void 0,
        children: [
          f && !i && l && (0, G.jsx)(pe, { session: e, layout: l, bubbles: o, landing: te }),
          f &&
            !i &&
            (0, G.jsx)(`div`, {
              className: `tien-len-says`,
              "aria-hidden": `true`,
              children: F.map((e) =>
                (0, G.jsx)(
                  `p`,
                  {
                    className: `tien-len-say`,
                    style: {
                      left: e.x,
                      top: e.y,
                      color: e.color,
                      fontSize: e.size,
                      fontFamily: `"Dau Tri Sans", system-ui, sans-serif`,
                      "--drift": `${e.drift * 36}px`,
                    },
                    children: e.words,
                  },
                  e.id,
                ),
              ),
            }),
          s,
        ],
      }),
    ],
  });
}
var rt = V((e, t, n, r) => {
    for (let [i, a, o] of [
      [0, 1, 1],
      [0.13, 0.9, 0.8],
    ])
      (re(e, t, n, r, {
        at: i,
        length: 0.018,
        level: 0.5 * o,
        filter: `bandpass`,
        freq: 1900 * a,
        q: 1.4,
      }),
        H(e, t, n, r, i, 520 * a, 260 * a, 0.06, 0.32 * o),
        H(e, t, n, r, i + 0.003, 1100 * a, 800 * a, 0.03, 0.12 * o));
  }),
  it = {
    shuffle: U.shuffle,
    hover: U.hover,
    pick: U.pick,
    unpick: U.unpick,
    pass: rt,
    zap: U.zap,
    boom: U.boom,
    lift: U.flip,
    sweep: U.roll,
    deal: R,
    dealAlt: z,
    place: L,
    turn: ne,
    win: T.win,
    lose: T.lose,
  },
  at = {
    pick: `select`,
    unpick: `select`,
    lift: `select`,
    pass: `select`,
    place: `place`,
    win: `win`,
    lose: `loss`,
  },
  ot = 5,
  st = 52,
  ct = 5,
  lt = (e) => 2 ** (Math.min(e, 6) / 12);
function ut(e) {
  let t = O(it, at),
    n = e.state !== void 0,
    r = e.state?.game ?? 0,
    { playSeq: i, passSeq: a, roundSeq: o, played: s, chop: c, mySeat: l, roomId: u } = e,
    d = e.matchStatus ?? ``,
    f = e.state?.winner ?? ``,
    p = e.players.filter((e) => e.seat).length,
    m = c?.seq ?? 0,
    h = (0, W.useRef)(null);
  (0, W.useEffect)(() => {
    if (!n) {
      h.current = null;
      return;
    }
    let e = `${u}:${r}`,
      g = h.current;
    if (((h.current = { key: e, playSeq: i, passSeq: a, roundSeq: o, chopSeq: m, status: d }), !g))
      return;
    let _ = (e) => e / 1e3;
    if (g.key !== e) {
      if (d === `playing`) {
        for (let e = 0; e < 2; e++)
          t(`shuffle`, { volume: 0.5, pitchJitter: 0.05, delay: _(120 + e * 360) });
        let e = Math.min(st, p * 13);
        for (let n = 0; n < e; n++) {
          let r = K.shuffleMs + n * K.dealStepMs * ((p * 13) / e);
          t(n % 2 ? `dealAlt` : `deal`, {
            volume: 0.2,
            pitchJitter: 0.04,
            rate: lt(n % 7),
            delay: _(r),
          });
        }
      }
      return;
    }
    if (i !== g.playSeq)
      for (let e = 0; e < Math.min(ct, Math.max(1, s.length)); e++)
        t(`place`, {
          volume: 0.34,
          pitchJitter: 0.03,
          rate: lt(e * 2),
          delay: _(K.playFlightMs * 0.8 + e * K.playStepMs),
        });
    if (
      (a !== g.passSeq && t(`pass`, { volume: 0.6, pitchJitter: 0.04 }),
      o !== g.roundSeq &&
        d === `playing` &&
        t(`sweep`, { volume: 0.32, delay: _(i === g.playSeq ? 150 : K.playFlightMs + 700) }),
      m !== g.chopSeq && c)
    ) {
      (t(`zap`, { volume: 0.55, delay: _(K.chopDelayMs - 120) }),
        t(`boom`, { volume: 0.6, delay: _(K.chopDelayMs) }));
      let e = c.target === l;
      setTimeout(() => D(e ? 300 : 80), K.chopDelayMs);
    }
    if (g.status === `playing` && d === `won`) {
      let e = i === g.playSeq ? 0 : q(s.length);
      t(!l || f === l ? `win` : `lose`, { volume: 0.5, delay: _(e + K.endConfettiMs) });
      for (let n = 0; n < 4; n++)
        t(n % 2 ? `dealAlt` : `deal`, {
          volume: 0.16,
          pitchJitter: 0.04,
          rate: lt(n),
          delay: _(e + K.endRevealMs + K.revealMs / 2 + n * 60),
        });
    }
  }, [c, m, r, l, a, t, i, s.length, u, o, p, d, n, f]);
  let g = e.isMyTurn,
    _ = (0, W.useRef)(g);
  return (
    (0, W.useEffect)(() => {
      let e = _.current;
      ((_.current = g),
        g &&
          !e &&
          t(`turn`, { volume: 0.6, delay: (K.playFlightMs + 200) / 1e3, category: `game` }));
    }, [g, t]),
    B(n && e.isMyTurn ? e.turnSecondsLeft : null, ot, ot),
    {
      hover: (0, W.useCallback)(() => t(`hover`, { volume: 0.4, pitchJitter: 0.08 }), [t]),
      pick: (0, W.useCallback)((e) => t(e ? `pick` : `unpick`, { volume: 0.5 }), [t]),
      lift: (0, W.useCallback)(() => t(`lift`, { volume: 0.35, pitchJitter: 0.05 }), [t]),
      drop: (0, W.useCallback)(() => t(`place`, { volume: 0.22, pitchJitter: 0.04 }), [t]),
      sort: (0, W.useCallback)(() => {
        t(`shuffle`, { volume: 0.4, pitchJitter: 0.05 });
        for (let e = 0; e < 4; e++)
          t(e % 2 ? `dealAlt` : `deal`, {
            volume: 0.14,
            pitchJitter: 0.04,
            rate: lt(e),
            delay: 0.12 + e * 0.05,
          });
      }, [t]),
      play: t,
    }
  );
}
var dt = {
    MATCH_NOT_PLAYING: `Chưa phải lúc này.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    INVALID_CARDS: `Bạn không có lá này.`,
    NOT_A_COMBO: `Các lá này không thành bộ.`,
    CANNOT_BEAT: `Bộ này không chặn được bài trên bàn.`,
    MUST_OPEN_WITH: `Ván đầu phải đánh kèm lá nhỏ nhất.`,
    CANNOT_PASS: `Bạn mở vòng nên không được bỏ lượt.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng được đổi luật.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
  },
  ft = [],
  pt = (e) =>
    e
      ? e
          .split(`,`)
          .map(Number)
          .sort((e, t) => e - t)
      : ft;
function mt() {
  let t = _({ gameId: `tien-len`, rejectionText: dt }),
    { room: i, state: s, send: c } = t,
    [u, d] = (0, W.useState)(null);
  (0, W.useEffect)(() => {
    if (!i) return;
    let t = i.onMessage(n, (e) => d({ ...e, roomId: i.roomId })),
      r = () => i.send(e, { type: `REQUEST_PRIVATE` });
    return (
      i.onReconnect(r),
      r(),
      () => {
        (t(), i.onReconnect.remove(r));
      }
    );
  }, [i]);
  let f = !!(
      u &&
      i &&
      s &&
      u.roomId === i.roomId &&
      u.game === s.game &&
      u.revision === s.revision
    ),
    [p, m] = (0, W.useState)(null),
    h = `${i?.roomId}:${s?.game}`;
  f && u && (p?.key !== h || p.hand !== u.hand) && m({ key: h, hand: u.hand });
  let g = f && u ? u.hand : p?.key === h ? p.hand : ft,
    v = Le(i && s ? h : ``, g),
    y = v.order,
    b = s?.departed,
    x = t.matchPlayers ?? t.players,
    S = (0, W.useMemo)(() => oe(x, Object.values(b ?? {})), [b, x]),
    C = t.localPlayer?.seat ?? null,
    w = t.matchStatus === `playing`,
    T = t.connectionStatus === `connected`,
    E = f && T && w && C !== null && C === s?.currentPlayer,
    D = w && !!s && !s.currentPlayer,
    O = D && !!s.arranging,
    k = s?.playSeq ?? 0,
    A = s?.roundSeq ?? 0,
    j = s?.table ? Array.from(s.table).join(`,`) : ``,
    M = (0, W.useMemo)(() => pt(j), [j]),
    N = s?.tableSeat ?? ``,
    P = s?.played ? Array.from(s.played).join(`,`) : ``,
    ee = (0, W.useMemo)(() => pt(P), [P]),
    F = (s?.openCard ?? -1) >= 0 ? s.openCard : null,
    I = C ? t.players.find((e) => e.seat === C) : void 0,
    te = I ? s?.players?.[I.sessionId] : void 0,
    L = w && y.length > 0 && !(te?.place ?? 0) && !te?.cong,
    [R, z] = (0, W.useState)([]),
    [ne, B] = (0, W.useState)(h);
  ne === h
    ? R.some((e) => !y.includes(e)) && z(R.filter((e) => y.includes(e)))
    : (B(h), R.length && z([]));
  let V = (0, W.useCallback)((e) => {
      z((t) => (t.includes(e) ? t.filter((t) => t !== e) : [...t, e]));
    }, []),
    re = (0, W.useCallback)(() => z([]), []),
    H = (0, W.useMemo)(() => (R.length ? l(R) : null), [R]),
    U = (0, W.useMemo)(() => (M.length ? l(M) : null), [M]),
    ie = L && T && f && !E && !!(H && U) && N !== C && a(H, U),
    G = !!H && (F === null || R.includes(F)) && (!U || o(H, U)),
    ae = (E && G) || ie,
    K = E && M.length > 0,
    q = s?.chopSeq ?? 0,
    J = s?.chopSeat ?? ``,
    se = s?.chopTarget ?? ``,
    Y = s?.chopStake ?? 0,
    ce = (0, W.useMemo)(
      () => (q ? { seq: q, seat: J, target: se, stake: Y } : null),
      [J, q, Y, se],
    ),
    le = (0, W.useCallback)(() => {
      R.length && (c({ type: `PLAY`, cards: [...R] }), z([]));
    }, [R, c]),
    ue = (0, W.useCallback)(() => {
      (c({ type: `PASS` }), z([]));
    }, [c]);
  return {
    ...t,
    tablePlayers: S,
    hand: y,
    moveCard: v.move,
    sortHand: v.sort,
    handSorted: v.sorted,
    handSynced: f,
    mySeat: C,
    isMyTurn: E,
    dealing: D,
    arranging: O,
    holding: L,
    table: M,
    tableSeat: N,
    tableCombo: U,
    openCard: F,
    picked: R,
    togglePick: V,
    clearPicked: re,
    combo: H,
    canPlay: ae,
    canChopOutOfTurn: ie,
    canPass: K,
    play: le,
    pass: ue,
    playSeq: k,
    roundSeq: A,
    played: ee,
    playSeat: s?.playSeat ?? ``,
    passSeq: s?.passSeq ?? 0,
    passSeat: s?.passSeat ?? ``,
    chop: ce,
    turnSecondsLeft: (s?.secondsLeft ?? -1) >= 0 ? s.secondsLeft : null,
    settings: { turnSeconds: s?.turnSeconds ?? r.turnSeconds },
  };
}
var ht = 2500;
function gt({ player: e, onHome: t }) {
  let n = mt(),
    r = ut(n),
    i = x(`tien-len`, `deck`, C, n.art),
    { insets: a, bottomRef: o } = M(),
    s = n.matchStatus === `won` || n.matchStatus === `draw`,
    {
      showResult: l,
      showLobby: u,
      peeking: d,
      covered: h,
      dismissResult: _,
      peek: y,
      showResultAgain: b,
    } = N(n, { delayMs: s ? ht : 0 }),
    S = (0, W.useMemo)(() => ie(n), [n]),
    w = f(n.chat.messages),
    { sortHand: T } = n,
    E = (0, W.useCallback)(() => {
      (r.sort(), T());
    }, [T, r]);
  return (0, G.jsx)(m, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    playStatus: n.isMyTurn
      ? `Đến lượt bạn`
      : n.isSpectator
        ? `Đang xem Tiến lên`
        : `Đang chơi Tiến lên`,
    settings: (0, G.jsx)(c, { session: n }),
    canvas: (0, G.jsxs)(nt, {
      session: S,
      sounds: r,
      deck: i,
      insets: a,
      covered: h,
      inLobby: u,
      bubbles: w,
      children: [
        l && (0, G.jsx)(p, { result: le(ie(n)), onNext: _, onViewBoard: y }),
        u && (0, G.jsx)(k, { session: n, bubbles: w }),
        (0, G.jsx)(v, {
          dockRef: o,
          className: `tien-len-bottom`,
          children: n.isSpectator
            ? (0, G.jsx)(g, { session: n, onShowResult: d ? b : null })
            : (0, G.jsx)(ae, { session: n, onShowResult: d ? b : null, onSort: E }),
        }),
      ],
    }),
  });
}
export { gt as default };
