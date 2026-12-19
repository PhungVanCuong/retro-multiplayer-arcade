import { _s as e, gs as t, ps as n } from "./dist-BHXiPZMe.js";
import { Gt as r, Ut as i, Wt as a } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  E as o,
  S as s,
  T as c,
  i as l,
  n as u,
  o as d,
  r as f,
  t as p,
  w as m,
} from "./useGameSession-BmMjMxGP.js";
import { s as h } from "./ranked-CFpZhC6v.js";
import { t as g } from "./react-Cvdyeg_0.js";
import { t as _ } from "./jsx-runtime-NZYk81nU.js";
import { i as v, r as y, t as b } from "./matchResult-htm9Q0XS.js";
import { t as x } from "./native-D6ze-CHf.js";
import { t as S } from "./Modal-D1yP-8ds.js";
import { At as C, at as w, en as T, gn as E, q as D, tt as O } from "./index-CZ_B3WAM.js";
import { t as ee } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as k } from "./phaser.esm-CTbIuaw5.js";
import { t as A } from "./PhaserCanvas-Kxp5X29a.js";
import { t as te } from "./useOverlayInsets-K-HKllx1.js";
import { t as ne } from "./useResultPanel-DC9PQ5a_.js";
import { t as re } from "./SeatAvatarButton-CyJy5GvZ.js";
/* empty css                 */ import { r as ie, t as j } from "./useAwaySeconds-BYcLI_30.js";
import { t as M } from "./turnSound-DQ8asRmF.js";
import { t as N } from "./useCountdownTicks-wUqv8bi8.js";
/* empty css                    */ import { t as P } from "./finishedMatch-RHCyBnOf.js";
var F = g();
function I(e) {
  return e === null ? `∞` : `${Math.floor(e / 60)}:${String(e % 60).padStart(2, `0`)}`;
}
function L(e) {
  return e.opening && e.myMark === null
    ? e.opening === `place`
      ? `X đang khai cuộc, sau đó O chọn bên`
      : `O đang chọn bên`
    : e.opening === `place`
      ? e.isMyTurn
        ? `Bạn đi trước ${n.length} nước, đối thủ chọn bên`
        : `Đối thủ đang khai cuộc, sau đó bạn được chọn bên`
      : e.opening === `choose`
        ? e.choosingSide
          ? `Mời bạn chọn bên`
          : `Đối thủ đang chọn bên`
        : null;
}
function R(e, t) {
  return e.players.find((e) => e.seat === t) ?? null;
}
function z(e) {
  return e.myMark === `X` ? { top: `O`, bottom: `X` } : { top: `X`, bottom: `O` };
}
var B = { X: a, O: r },
  V = _();
function H({ session: e, inLobby: t, bubbles: n, hudRef: r, split: i = !1 }) {
  let a = W(e, n);
  return i
    ? (0, V.jsx)(`div`, {
        ref: r,
        className: `caro-hud caro-hud--top${t ? ` is-dimmed` : ``}`,
        children: a(z(e).top, `left`),
      })
    : (0, V.jsxs)(`div`, {
        ref: r,
        className: `caro-hud${t ? ` is-dimmed` : ``}`,
        children: [a(`X`, `left`), a(`O`, `right`)],
      });
}
function U({ session: e, inLobby: t, bubbles: n }) {
  let r = W(e, n);
  return (0, V.jsx)(`div`, {
    className: `caro-hud caro-hud--bottom${t ? ` is-dimmed` : ``}`,
    children: r(z(e).bottom, `left`),
  });
}
function W(e, t) {
  let { currentPlayer: n, turnSecondsLeft: r } = e,
    i = e.matchStatus === `playing`,
    a = ie(e.players, e.matchStatus),
    o = s();
  return (s, c) => {
    let l = R(e, s),
      u = l?.sessionId === e.sessionId,
      d = i && n === s,
      f = l ? a[l.sessionId] : void 0,
      p = l ? o(l) : null;
    return (0, V.jsxs)(`div`, {
      className: `caro-player-slot seat-card-slot is-${c}${c === `right` ? ` seat-card-slot--end` : ``}`,
      children: [
        (0, V.jsxs)(`div`, {
          className: `caro-player-card is-${c}${d ? ` is-active` : ``}`,
          "data-empty": !l || void 0,
          "data-away": f !== void 0 || void 0,
          children: [
            l
              ? (0, V.jsx)(re, {
                  name: l.name,
                  onOpen: p,
                  children: (0, V.jsx)(E, {
                    className: `caro-player-avatar`,
                    seed: l.avatar || l.sessionId,
                    fallback: l.name.slice(0, 1).toUpperCase(),
                  }),
                })
              : (0, V.jsx)(`span`, { className: `caro-player-avatar`, "aria-hidden": `true` }),
            (0, V.jsxs)(`div`, {
              className: `caro-player-body`,
              children: [
                (0, V.jsx)(`span`, {
                  className: `caro-player-name${u ? ` is-me` : ``}`,
                  title: l?.name,
                  children: l?.name ?? `Ghế trống`,
                }),
                (0, V.jsxs)(`div`, {
                  className: `caro-player-detail`,
                  children: [
                    (0, V.jsx)(`img`, { src: B[s], alt: s }),
                    e.ranked && y.ratings && l?.rating
                      ? (0, V.jsx)(`small`, { children: h(l.rating, l.rated ?? !0) })
                      : null,
                    f === void 0
                      ? d && r !== null
                        ? (0, V.jsx)(`span`, {
                            className: `caro-player-clock`,
                            "data-urgent": r <= 5 || void 0,
                            children: I(r),
                          })
                        : !l && (0, V.jsx)(`small`, { children: `Chờ người chơi` })
                      : (0, V.jsx)(`span`, {
                          className: `caro-player-away`,
                          "data-waiting": f.waiting || void 0,
                          role: `status`,
                          children: j(f),
                        }),
                  ],
                }),
              ],
            }),
          ],
        }),
        l &&
          t?.[l.sessionId] &&
          (0, V.jsx)(
            `p`,
            {
              className: `seat-card-bubble`,
              "aria-live": `polite`,
              "aria-label": `${l.name}: ${t[l.sessionId]?.text}`,
              children: (0, V.jsx)(C, { text: t[l.sessionId]?.text ?? ``, big: !0 }),
            },
            t[l.sessionId]?.id,
          ),
      ],
    });
  };
}
function G({ session: e, onShowResult: t }) {
  let n = e.matchStatus === `playing`,
    r = n && e.myMark !== null && !e.choosingSide,
    i = !n && t,
    a = e.feedback,
    o = n ? L(e) : null;
  return (0, V.jsxs)(`div`, {
    className: `caro-action-bar${e.choosingSide ? ` is-choosing` : ``}`,
    "data-empty": (!r && !i && !a && !e.choosingSide) || void 0,
    children: [
      (a || o) &&
        (0, V.jsxs)(`div`, {
          className: `caro-action-text`,
          children: [
            o &&
              (0, V.jsx)(`p`, {
                className: `caro-action-hint`,
                "aria-live": `polite`,
                children: o,
              }),
            a && (0, V.jsx)(`p`, { className: `caro-action-error`, role: `alert`, children: a }),
          ],
        }),
      e.choosingSide &&
        (0, V.jsxs)(V.Fragment, {
          children: [
            (0, V.jsx)(`button`, {
              type: `button`,
              className: `btn btn--primary game-btn`,
              onClick: () => e.chooseSide(!1),
              children: `Giữ O`,
            }),
            (0, V.jsx)(`button`, {
              type: `button`,
              className: `btn btn--primary game-btn`,
              onClick: () => e.chooseSide(!0),
              children: `Đổi sang X`,
            }),
          ],
        }),
      r && (0, V.jsx)(K, { session: e }),
      i && (0, V.jsx)(d, { className: `btn btn--primary game-btn`, onClick: i }),
    ],
  });
}
function K({ session: e }) {
  let [t, n] = (0, F.useState)(!1);
  return (0, V.jsxs)(V.Fragment, {
    children: [
      (0, V.jsx)(`button`, {
        type: `button`,
        className: `btn btn--danger game-btn`,
        onClick: () => n(!0),
        children: `Đầu hàng`,
      }),
      (0, V.jsx)(S, {
        open: t,
        message: `Bạn có chắc muốn đầu hàng ván này?`,
        cancelLabel: `Chơi tiếp`,
        confirmLabel: `Đầu hàng`,
        tone: `danger`,
        onCancel: () => n(!1),
        onConfirm: () => {
          (n(!1), e.resign());
        },
      }),
    ],
  });
}
var q = { win: `Thắng!`, lose: `Thua`, draw: `Hoà` };
function J(e) {
  let { matchStatus: t, winner: n, myMark: r } = e,
    [i, a] = (0, F.useState)(t),
    [s, c] = (0, F.useState)(null);
  if (t !== i) {
    if ((a(t), i === `playing` && o(t))) {
      let e = n ? (!r || n === r ? `win` : `lose`) : `draw`,
        t = !r && n ? `${n} thắng` : q[e];
      c({ id: (s?.id ?? 0) + 1, outcome: e, text: t });
    } else s && c(null);
  }
  return s;
}
var Y = [`X`, `O`];
function ae(e, t, n) {
  let r = (t) => (t && R(e, t)?.name) || t || ``,
    i = n ? r(n === `X` ? `O` : `X`) : ``,
    { winLength: a } = e.settings;
  switch (t) {
    case `line`:
      return [
        `${a} quân liên tiếp`,
        `Đối thủ đủ ${a} quân liên tiếp`,
        `${r(n)} đủ ${a} quân liên tiếp`,
      ];
    case `full-board`:
      return [`Hết chỗ trên bàn`, `Hết chỗ trên bàn`, `Hết chỗ trên bàn`];
    case `timeout`:
      return [`Đối thủ hết giờ`, `Bạn hết giờ`, `${i} hết giờ`];
    case `resignation`:
      return [`Đối thủ đầu hàng`, `Bạn đã đầu hàng`, `${i} đầu hàng`];
    case `forfeit`:
      return [`Đối thủ bỏ cuộc`, `Bạn đã bỏ cuộc`, `${i} bỏ cuộc`];
  }
}
function X(e) {
  let { winner: t, myMark: n, endReason: r } = e,
    i = r ? ae(e, r, t) : null,
    a = i ? (n ? (t && t !== n ? i[1] : i[0]) : i[2]) : void 0;
  return b({
    session: e,
    seats: Y,
    winner: t,
    mySeat: n,
    ...(a ? { reason: a } : {}),
    ...(e.ranked ? {} : { detail: (e) => e }),
  });
}
var oe = {
    place: `/assets/mixkit-fast-writing-3196-JeRV8j7X.wav`,
    win: w.win,
    lose: w.lose,
    draw: w.draw,
    turn: M,
  },
  se = 0.35;
function ce(e) {
  let t = D(oe),
    n = (0, F.useRef)(null),
    { moveCount: r, roomId: i, matchStatus: a, winner: o, myMark: s } = e,
    c = e.state !== void 0;
  (0, F.useEffect)(() => {
    if (!c) {
      n.current = null;
      return;
    }
    let e = n.current;
    if (
      ((n.current = { roomId: i, moves: r, status: a }),
      !e ||
        e.roomId !== i ||
        (r > e.moves && (t(`place`, { volume: 0.7, pitchJitter: 0.06 }), x() && O(`place`)),
        e.status !== `playing` || (a !== `won` && a !== `draw`)))
    )
      return;
    let l = a === `draw` ? `draw` : !s || o === s ? `win` : `lose`;
    (t(l, { volume: 0.5, delay: se }), x() && l !== `draw` && O(l === `win` ? `win` : `loss`));
  }, [a, r, s, t, i, c, o]);
  let l = c && e.isMyTurn,
    u = (0, F.useRef)(l);
  ((0, F.useEffect)(() => {
    (l && !u.current && t(`turn`, { volume: 0.6, delay: 0.25, category: `game` }), (u.current = l));
  }, [l, t]),
    N(l ? e.turnSecondsLeft : null, 5, 5));
}
var le = { fill: !0 },
  ue = 16,
  de = 20,
  fe = 120,
  pe = 8,
  Z = 3,
  me = 0.0015,
  he = 15659238,
  ge = 14936028,
  _e = 13489636,
  ve = 11122902,
  ye = 8360894,
  be = 15251504,
  xe = 0.2;
function Q(e, t, n, r) {
  let i = Math.max(0, n - r.top - r.bottom),
    a = Math.round(Math.min(40, Math.max(10, Math.min(t, i) * 0.04))),
    o = Math.min(t, i) - a * 2,
    s = Math.max(de, Math.min(fe, Math.floor(o / (e + 1)))),
    c = Math.round(s / 2) + 6,
    l = s * e,
    u = l + (c + a) * 2,
    d = Math.max(t, u),
    f = Math.max(n, u + r.top + r.bottom);
  return {
    cell: s,
    pad: c,
    originX: Math.round((d - l) / 2),
    originY: r.top + Math.round((f - r.top - r.bottom - l) / 2),
    spriteScale: Math.max(1, Math.min(6, Math.floor((s * 0.8) / ue))),
    worldWidth: d,
    worldHeight: f,
  };
}
var Se = class extends k.Scene {
    view = {
      boardSize: 0,
      board: [],
      lastMove: -1,
      winLine: [],
      canPlay: !1,
      myMark: null,
      finished: !1,
      insets: { top: 0, bottom: 0 },
      dimmed: !1,
    };
    layout = Q(15, 800, 800, { top: 0, bottom: 0 });
    isReady = !1;
    handlers;
    marks = new Map();
    hoverCell = -1;
    selectedCell = -1;
    paper;
    lastMoveLayer;
    ghost;
    dim;
    drag = null;
    pinch = null;
    touchGesture = !1;
    constructor(e) {
      (super(`CaroScene`), (this.handlers = e));
    }
    preload() {
      (this.load.image(`caro-x`, a), this.load.image(`caro-o`, r));
    }
    create() {
      (this.input.addPointer(1),
        (this.paper = this.add.graphics()),
        (this.lastMoveLayer = this.add.graphics()),
        (this.ghost = this.add.image(0, 0, `caro-x`).setAlpha(0.35).setVisible(!1).setDepth(1)),
        (this.dim = this.add
          .rectangle(0, 0, 1, 1, 1315868, 1)
          .setOrigin(0)
          .setDepth(5)
          .setAlpha(0)),
        this.input.on(`pointerdown`, (e) => {
          let t = this.cameras.main,
            n = this.downPointers();
          if (n.length >= 2) {
            (this.beginPinch(n[0], n[1]),
              (this.touchGesture = !0),
              this.drag && (this.drag.moved = !0));
            return;
          }
          this.drag = { x: e.x, y: e.y, scrollX: t.scrollX, scrollY: t.scrollY, moved: !1 };
        }),
        this.input.on(`pointermove`, (e) => {
          let t = this.downPointers();
          if (t.length >= 2) {
            (this.pinch || this.beginPinch(t[0], t[1]),
              this.updatePinch(t[0], t[1]),
              (this.touchGesture = !0),
              this.drag && (this.drag.moved = !0),
              (this.hoverCell = -1),
              this.renderGhost());
            return;
          }
          if (this.touchGesture) return;
          let n = this.drag;
          if (n && e.isDown) {
            let t = e.x - n.x,
              r = e.y - n.y;
            if (!n.moved && Math.hypot(t, r) < pe) return;
            n.moved = !0;
            let i = this.cameras.main.zoom;
            (this.cameras.main.setScroll(n.scrollX - t / i, n.scrollY - r / i),
              this.clampCamera(),
              (this.hoverCell = -1));
          } else {
            let t = e.positionToCamera(this.cameras.main);
            this.hoverCell = this.cellAt(t.x, t.y);
          }
          this.renderGhost();
        }),
        this.input.on(`pointerup`, (e) => {
          let t = this.drag?.moved ?? !1,
            n = this.downPointers();
          if (((this.pinch = null), n.length === 0 && ((this.drag = null), this.touchGesture))) {
            this.touchGesture = !1;
            return;
          }
          if (t || n.length > 0) return;
          let r = e.positionToCamera(this.cameras.main),
            i = this.cellAt(r.x, r.y);
          if (i < 0 || !this.view.canPlay || this.view.board[i]) return;
          if (this.selectedCell !== i) {
            ((this.selectedCell = i), this.renderGhost(), this.handlers.onCellPreviewed?.());
            return;
          }
          ((this.selectedCell = -1), this.renderGhost());
          let { boardSize: a } = this.view;
          this.handlers.onCellSelected(Math.floor(i / a), i % a);
        }),
        this.input.on(`wheel`, (e, t, n, r) => {
          e.event.preventDefault();
          let i = this.cameras.main.zoom * Math.exp(-r * me);
          (this.zoomAt(e.x, e.y, i), (this.hoverCell = -1), this.renderGhost());
        }),
        this.input.on(`gameout`, () => {
          ((this.hoverCell = -1), this.renderGhost());
        }),
        this.scale.on(`resize`, () => this.rebuild()),
        (this.isReady = !0),
        this.rebuild());
    }
    downPointers() {
      return this.input.manager.pointers.filter((e) => e.isDown);
    }
    beginPinch(e, t) {
      let n = this.cameras.main,
        r = (e.x + t.x) / 2,
        i = (e.y + t.y) / 2,
        a = n.getWorldPoint(r, i);
      this.pinch = {
        distance: Math.max(1, k.Math.Distance.Between(e.x, e.y, t.x, t.y)),
        zoom: n.zoom,
        worldX: a.x,
        worldY: a.y,
      };
    }
    updatePinch(e, t) {
      if (!this.pinch) return;
      let n = (e.x + t.x) / 2,
        r = (e.y + t.y) / 2,
        i = k.Math.Distance.Between(e.x, e.y, t.x, t.y);
      this.zoomAt(n, r, (this.pinch.zoom * i) / this.pinch.distance, this.pinch);
    }
    minZoom() {
      let { width: e, height: t } = this.scale.gameSize;
      return Math.min(1, Math.max(e / this.layout.worldWidth, t / this.layout.worldHeight));
    }
    zoomAt(e, t, n, r) {
      let i = this.cameras.main,
        a = i.getWorldPoint(e, t),
        o = r?.worldX ?? a.x,
        s = r?.worldY ?? a.y;
      i.setZoom(k.Math.Clamp(n, this.minZoom(), Z));
      let c = i.getWorldPoint(e, t);
      (i.setScroll(i.scrollX + o - c.x, i.scrollY + s - c.y), this.clampCamera());
    }
    clampCamera() {
      let e = this.cameras.main;
      (e.setBounds(0, 0, this.layout.worldWidth, this.layout.worldHeight),
        e.setScroll(e.clampX(e.scrollX), e.clampY(e.scrollY)));
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), this.isReady)) {
        if (
          ((e.board !== t.board ||
            !e.canPlay ||
            e.myMark !== t.myMark ||
            e.boardSize !== t.boardSize) &&
            (this.selectedCell = -1),
          e.boardSize !== t.boardSize ||
            e.insets.top !== t.insets.top ||
            e.insets.bottom !== t.insets.bottom)
        ) {
          this.rebuild();
          return;
        }
        (e.board !== t.board && this.syncMarks(!0),
          e.lastMove !== t.lastMove && !e.finished && x() && this.bringIntoView(e.lastMove),
          (e.lastMove !== t.lastMove || e.finished !== t.finished) && this.renderLastMove(),
          (e.finished !== t.finished || (e.finished && e.winLine !== t.winLine)) &&
            this.renderFinished(!0),
          e.dimmed !== t.dimmed && this.renderDim(!0),
          this.renderGhost());
      }
    }
    bringIntoView(e) {
      if (e < 0) return;
      let t = this.cameras.main,
        { zoom: n, worldView: r } = t,
        { width: i, height: a } = this.scale.gameSize,
        { top: o, bottom: s } = this.view.insets,
        [c, l] = this.cellCenter(e),
        u = (this.layout.cell / 2) * n,
        d = (c - r.x) * n,
        f = (l - r.y) * n;
      if (d - u >= 0 && d + u <= i && f - u >= o && f + u <= a - s) return;
      let p = l - (o - s) / (2 * n);
      T() ? (t.centerOn(c, p), this.clampCamera()) : t.pan(c, p, 320, `Sine.easeInOut`);
    }
    rebuild() {
      if (!this.view.boardSize) return;
      let { width: e, height: t } = this.scale.gameSize;
      this.layout = Q(this.view.boardSize, e, t, this.view.insets);
      let { worldWidth: n, worldHeight: r, originX: i, originY: a, cell: o } = this.layout,
        s = o * this.view.boardSize,
        c = this.cameras.main;
      (c.setBounds(0, 0, n, r),
        c.setZoom(k.Math.Clamp(c.zoom, this.minZoom(), Z)),
        c.centerOn(i + s / 2, a + s / 2),
        this.clampCamera(),
        this.drawPaper(),
        this.marks.forEach((e) => e.destroy()),
        this.marks.clear(),
        this.syncMarks(!1),
        this.renderLastMove(),
        this.renderFinished(!1),
        this.renderDim(!1),
        this.renderGhost());
    }
    renderDim(e) {
      let { worldWidth: t, worldHeight: n } = this.layout;
      (this.dim.setSize(t, n), this.tweens.killTweensOf(this.dim));
      let r = this.view.dimmed ? xe : 0;
      e && !T()
        ? this.tweens.add({ targets: this.dim, alpha: r, duration: 300 })
        : this.dim.setAlpha(r);
    }
    drawPaper() {
      let { cell: e, originX: t, originY: n, worldWidth: r, worldHeight: i } = this.layout,
        a = this.view.boardSize,
        o = e * a,
        s = this.paper.clear(),
        c = Math.max(1, Math.round(e / 28));
      (s.fillStyle(ge, 1), s.fillRect(0, 0, r, i), s.fillStyle(_e, 1));
      for (let n = t % e; n < r; n += e) s.fillRect(n, 0, c, i);
      for (let t = n % e; t < i; t += e) s.fillRect(0, t, r, c);
      (s.fillStyle(he, 1), s.fillRect(t, n, o, o), s.fillStyle(ve, 1));
      for (let r = 1; r < a; r++) (s.fillRect(t + r * e, n, c, o), s.fillRect(t, n + r * e, o, c));
      let l = c + 1;
      (s.fillStyle(ye, 1),
        s.fillRect(t - l, n - l, o + l * 2, l),
        s.fillRect(t - l, n + o, o + l * 2, l),
        s.fillRect(t - l, n, l, o),
        s.fillRect(t + o, n, l, o));
    }
    cellCenter(e) {
      let { cell: t, originX: n, originY: r } = this.layout,
        i = this.view.boardSize;
      return [n + (e % i) * t + t / 2, r + Math.floor(e / i) * t + t / 2];
    }
    cellAt(e, t) {
      let { cell: n, originX: r, originY: i } = this.layout,
        a = this.view.boardSize,
        o = Math.floor((e - r) / n),
        s = Math.floor((t - i) / n);
      return o >= 0 && s >= 0 && o < a && s < a ? s * a + o : -1;
    }
    syncMarks(e) {
      let { spriteScale: t } = this.layout;
      this.view.board.forEach((n, r) => {
        let i = this.marks.get(r),
          a = n === `X` ? `caro-x` : n === `O` ? `caro-o` : null;
        if ((i && i.texture.key === a) || (i?.destroy(), this.marks.delete(r), !a)) return;
        let [o, s] = this.cellCenter(r),
          c = this.add.image(o, s, a).setScale(t);
        (this.marks.set(r, c),
          e &&
            !T() &&
            (c.setScale(t * 1.6).setAlpha(0),
            this.tweens.add({
              targets: c,
              scale: t,
              alpha: 1,
              duration: 160,
              ease: `Back.easeOut`,
            })));
      });
    }
    renderLastMove() {
      let e = this.lastMoveLayer.clear();
      if (this.view.lastMove < 0 || this.view.finished) return;
      let { cell: t } = this.layout,
        [n, r] = this.cellCenter(this.view.lastMove),
        i = Math.max(2, Math.round(t * 0.08));
      (e.fillStyle(be, 0.28), e.fillRect(n - t / 2 + i, r - t / 2 + i, t - i * 2, t - i * 2));
    }
    renderFinished(e) {
      let { finished: t, winLine: n } = this.view,
        r = new Set(t ? n : []),
        { spriteScale: i } = this.layout,
        a = e && !T();
      this.marks.forEach((e, o) => {
        this.tweens.killTweensOf(e);
        let s = !t || r.has(o) ? 1 : 0.28;
        (e.setScale(i),
          a
            ? this.tweens.add({ targets: e, alpha: s, duration: 450, ease: `Quad.easeOut` })
            : e.setAlpha(s),
          r.has(o) &&
            !T() &&
            this.tweens.add({
              targets: e,
              scale: i * 1.15,
              duration: 520,
              delay: 420 + n.indexOf(o) * 70,
              ease: `Sine.easeInOut`,
              yoyo: !0,
              repeat: -1,
            }));
      });
    }
    renderGhost() {
      let { canPlay: e, myMark: t, board: n } = this.view,
        r = this.selectedCell >= 0 ? this.selectedCell : this.hoverCell,
        i = e && t !== null && r >= 0 && !n[r];
      if ((this.input.setDefaultCursor(e && this.hoverCell >= 0 ? `pointer` : `default`), !i)) {
        this.ghost.setVisible(!1);
        return;
      }
      let [a, o] = this.cellCenter(r);
      this.ghost
        .setTexture(t === `X` ? `caro-x` : `caro-o`)
        .setScale(this.layout.spriteScale)
        .setAlpha(this.selectedCell >= 0 ? 0.65 : 0.35)
        .setPosition(a, o)
        .setVisible(!0);
    }
  },
  Ce = {
    MATCH_NOT_PLAYING: `Ván đấu chưa bắt đầu.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật được giữa các ván.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng mới đổi được luật.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    CELL_OCCUPIED: `Ô này đã có quân.`,
    OUT_OF_BOUNDS: `Ô này nằm ngoài bàn cờ.`,
    NOT_CHOOSING_SIDE: `Giờ không phải lúc chọn bên.`,
    CHOOSE_SIDE_FIRST: `Hãy chọn bên trước đã.`,
    RANKED_RULES: `${v} chơi theo luật cố định.`,
  },
  we = [`line`, `full-board`, `timeout`, `resignation`, `forfeit`],
  Te = [],
  Ee = [];
function De() {
  let r = p({ gameId: `caro`, rejectionText: Ce }),
    { state: i, send: a } = r,
    o = i?.boardSize ?? t.boardSize,
    s = i?.winLength ?? t.winLength,
    c = i?.turnSeconds ?? t.turnSeconds,
    l = i?.blockBothEnds ?? t.blockBothEnds,
    u = i?.swap1 ?? t.swap1,
    d = (0, F.useMemo)(
      () => ({ boardSize: o, winLength: s, turnSeconds: c, blockBothEnds: l, swap1: u }),
      [l, o, u, c, s],
    ),
    f = (0, F.useCallback)((e, t) => a({ type: `PLACE_MARK`, row: e, col: t }), [a]),
    m = (0, F.useCallback)(() => a({ type: `RESIGN` }), [a]),
    h = (0, F.useCallback)((e) => a({ type: `CHOOSE_SIDE`, swap: e }), [a]),
    g = (0, F.useCallback)((e) => a({ type: `UPDATE_SETTINGS`, settings: e }), [a]),
    _ = e(r.localPlayer?.seat),
    v = e(i?.currentPlayer),
    y = r.matchStatus === `playing` && _ !== null && _ === v,
    b = i?.opening === `place` || i?.opening === `choose` ? i.opening : null,
    x = i?.moveCount ?? 0;
  return {
    ...r,
    settings: d,
    board: i?.board ?? Ee,
    winLine: i?.winLine ?? Te,
    lastMove: i?.lastMove ?? -1,
    moveCount: x,
    myMark: _,
    currentPlayer: v,
    opening: b,
    nextMark: b === `place` ? (n[x] ?? _) : _,
    isMyTurn: y && b !== `choose`,
    choosingSide: y && b === `choose`,
    winner: e(i?.winner),
    endReason: we.find((e) => e === i?.endReason) ?? null,
    turnSecondsLeft: i && i.turnSecondsLeft >= 0 ? i.turnSecondsLeft : null,
    placeMark: f,
    resign: m,
    chooseSide: h,
    updateSettings: g,
  };
}
var Oe = (e) => new Se(e),
  ke = () => {
    x() && O(`select`);
  },
  Ae = 1200;
function je(e) {
  return (
    L(e) ||
    (e.isMyTurn
      ? `Tới lượt bạn, còn ${I(e.turnSecondsLeft)}`
      : `Lượt của ${e.currentPlayer ?? `-`}`)
  );
}
var $ = [];
function Me({ player: e, onHome: t, onFindMatch: n }) {
  let r = De();
  ce(r);
  let { insets: a, topRef: o, bottomRef: s } = te(),
    d = J(r),
    {
      showResult: p,
      showLobby: h,
      peeking: g,
      covered: _,
      dismissResult: v,
      peek: y,
      showResultAgain: b,
    } = ne(r, { delayMs: d ? Ae : 0 }),
    S = (0, F.useMemo)(() => P(r), [r]),
    C = h ? r : S,
    w = c(r.chat.messages),
    [T] = (0, F.useState)(x),
    E = r.matchStatus === `won` || r.matchStatus === `draw`,
    D = E && h,
    O = (0, F.useMemo)(
      () => ({
        boardSize: r.settings.boardSize,
        board: D ? $ : r.board,
        lastMove: D ? -1 : r.lastMove,
        winLine: D ? $ : r.winLine,
        canPlay: r.isMyTurn,
        myMark: r.nextMark,
        finished: E && !D,
        insets: a,
        dimmed: _,
      }),
      [D, _, E, a, r.board, r.isMyTurn, r.lastMove, r.nextMark, r.settings.boardSize, r.winLine],
    ),
    k = n
      ? () => {
          (r.leave(), n(`caro`));
        }
      : void 0;
  return (0, V.jsx)(u, {
    dockRoomButtons: !0,
    session: r,
    player: e,
    onHome: t,
    ...(n ? { onFindMatch: n } : {}),
    rosterInCanvas: !0,
    playStatus: je(r),
    settings: (0, V.jsx)(i, { session: r }),
    canvas: (0, V.jsxs)(`div`, {
      className: `caro-theme caro-stage`,
      children: [
        (0, V.jsx)(A, {
          createScene: Oe,
          handlers: { onCellSelected: r.placeMark, onCellPreviewed: ke },
          view: O,
          size: le,
          className: `caro-board`,
          label: `Bàn cờ caro ${r.settings.boardSize}×${r.settings.boardSize}`,
        }),
        (0, V.jsxs)(`div`, {
          className: `caro-overlays`,
          children: [
            (0, V.jsx)(H, { session: C, inLobby: _, bubbles: h ? null : w, hudRef: o, split: T }),
            p &&
              (0, V.jsx)(l, {
                result: X(r),
                onNext: v,
                onFindMatch: r.ranked ? k : void 0,
                onViewBoard: y,
              }),
            h && (0, V.jsx)(ee, { session: r, bubbles: w, ...(k ? { onFindMatch: k } : {}) }),
            T
              ? (0, V.jsxs)(`div`, {
                  ref: s,
                  className: `caro-bottom-app`,
                  children: [
                    (0, V.jsx)(U, { session: C, inLobby: _, bubbles: h ? null : w }),
                    (0, V.jsx)(m, {
                      flow: !0,
                      edge: !0,
                      className: `caro-bottom`,
                      children: r.isSpectator
                        ? (0, V.jsx)(f, { session: r, onShowResult: g ? b : null })
                        : (0, V.jsx)(G, { session: r, onShowResult: g ? b : null }),
                    }),
                  ],
                })
              : (0, V.jsx)(m, {
                  dockRef: s,
                  className: `caro-bottom`,
                  children: r.isSpectator
                    ? (0, V.jsx)(f, { session: r, onShowResult: g ? b : null })
                    : (0, V.jsx)(G, { session: r, onShowResult: g ? b : null }),
                }),
          ],
        }),
      ],
    }),
  });
}
export { Me as default };
