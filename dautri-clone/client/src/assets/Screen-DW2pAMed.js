import {
  $o as e,
  Qo as t,
  as as n,
  cs as r,
  es as i,
  is as a,
  os as o,
  rs as s,
  ss as c,
  st as l,
  ts as u,
} from "./dist-BHXiPZMe.js";
import { Jt as d, Kt as f, qt as p } from "./gameCatalog-Bd1Q9Qsu.js";
import { n as ee, t as m } from "./useGameSession-BmMjMxGP.js";
import { t as h } from "./react-Cvdyeg_0.js";
import { t as g } from "./jsx-runtime-NZYk81nU.js";
import { n as _ } from "./artPacks-D-YXwl1A.js";
import { i as v, n as y, t as b } from "./matchResult-htm9Q0XS.js";
import { b as te } from "./daoChinhArt-BWktG53T.js";
import { t as ne } from "./native-D6ze-CHf.js";
import { en as x, tt as re } from "./index-CZ_B3WAM.js";
import { t as S } from "./phaser.esm-CTbIuaw5.js";
import { t as ie } from "./PhaserCanvas-Kxp5X29a.js";
import { a as ae, c as C, i as w, r as T, t as E } from "./boardFx-BKhpmnDw.js";
import { t as oe } from "./useLiveSelection-A0z67N0z.js";
import {
  a as D,
  i as O,
  n as se,
  o as ce,
  r as k,
  s as le,
  t as ue,
} from "./useDuelSounds-n8V0aqVN.js";
var A = h(),
  j = [`p`, `a`, `b`, `n`, `c`, `r`],
  de = { p: `tốt`, a: `sĩ`, b: `tượng`, n: `mã`, c: `pháo`, r: `xe` },
  M = (e, t) => e.filter((e) => e === t).length;
function fe(e) {
  let t = (t) => {
    let n = t === `r` ? `b` : `r`;
    return j.flatMap((t) => {
      let r = `${n}${t}`;
      return Array(Math.max(0, M(u, r) - M(e, r))).fill(r);
    });
  };
  return { r: t(`r`), b: t(`b`) };
}
function pe(e) {
  return { width: e.width, height: e.height, backgroundColor: `#101010`, pixelFit: !0 };
}
var N = [250, 204, 21],
  P = [239, 68, 68],
  F = { ring: 4, pulseMs: 520, alpha: [0.35, 1], shakePx: 3, shakeMs: 380, every: 1800 },
  I = 150,
  L = { px: 8, ms: 160, shadowAlpha: 0.32 },
  R = { degrees: 10, duration: 380, firstDelay: 1200, every: 2200 },
  z = {
    board: [],
    flipped: !1,
    selected: null,
    possibleMoves: [],
    lastMove: null,
    cueSide: null,
    checkSquare: null,
    checkText: null,
    toast: null,
    result: null,
    peeking: !1,
  },
  me = class extends S.Scene {
    view = z;
    pieces;
    isReady = !1;
    lastFrom;
    targetMarks = [];
    shadow;
    layerDim;
    liftTween = null;
    drag;
    rings;
    cueTween = null;
    checkTweens = [];
    resultObjects = [];
    handlers;
    art;
    pieceSize;
    stage;
    constructor(e, t) {
      (super(`CoTuongScene`),
        (this.handlers = e),
        (this.art = t),
        (this.pieceSize = t.board.pitch * t.pieces.size));
      let { width: n, height: r } = t.board;
      this.stage = { width: n, height: r, unit: Math.min(n, r) / 480 };
    }
    preload() {
      this.load.image(`co-tuong-board`, this.art.board.url);
      for (let [e, t] of Object.entries(this.art.pieces.files)) this.load.image(e, t);
      (this.load.image(`co-tuong-target`, this.art.pieces.marks.move),
        this.load.image(`co-tuong-target-capture`, this.art.pieces.marks.capture),
        this.load.image(`co-tuong-last-from`, this.art.pieces.marks.lastFrom));
    }
    create() {
      let { width: e, height: t } = this.art.board;
      this.add.image(0, 0, `co-tuong-board`).setOrigin(0).setDepth(-2);
      for (let e of [`co-tuong-target`, `co-tuong-target-capture`, `co-tuong-last-from`])
        this.textures.get(e).setFilter(S.Textures.FilterMode.NEAREST);
      this.lastFrom = this.add
        .image(0, 0, `co-tuong-last-from`)
        .setScale(this.markScale())
        .setVisible(!1);
      let r = (e, t) => ({
        image: this.add.image(0, 0, `__DEFAULT`).setDepth(1).setVisible(!1),
        colour: e,
        thickness: t,
        index: -1,
        alpha: 1,
      });
      ((this.rings = { moved: r(N, 2), check: r(P, F.ring) }),
        (this.layerDim = this.add.rectangle(e / 2, t / 2, e, t, 328970, 0).setDepth(6)));
      let i = this.textures.get(`rk`).getSourceImage().width || this.pieceSize;
      ((this.shadow = this.add
        .image(0, 0, this.shadowTexture(i))
        .setScale(this.pieceSize / i)
        .setVisible(!1)),
        (this.pieces = new O(this, this.stage, {
          center: (e) => this.indexCenter(e),
          scale: this.pieceSize / i,
          slideMs: I,
          captureFlash: this.art.pieces.pixelArt,
        })),
        this.add
          .rectangle(0, 0, e, t, 0, 0)
          .setOrigin(0)
          .setInteractive({ cursor: `pointer` })
          .on(`pointerdown`, (e) => this.drag.down(e)),
        (this.drag = new k(this, this.stage, {
          cellAt: (e, t) => this.pointAt(e, t),
          draggable: (e) => {
            let { cueSide: t, board: r, result: i } = this.view,
              a = n(e);
            return t && !i && r[a]?.startsWith(t) ? (this.pieces.get(a) ?? null) : null;
          },
          rest: (e) => this.squareCenter(e),
          isSelected: (e) => this.view.selected === e,
          canDrop: (e, t) =>
            this.view.selected === e && this.view.possibleMoves.some((e) => e.to === t),
          tap: (e) => this.handlers.onPointSelected(e),
          dropped: () => this.handlers.onPieceDropped?.(),
          onPickUp: () => {
            (this.liftTween?.stop(), (this.liftTween = null), this.shadow.setVisible(!1));
          },
          scale: this.pieceSize / i,
        })),
        (this.isReady = !0),
        this.renderAll());
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), this.isReady)) {
        if (e.flipped !== t.flipped) {
          (this.renderAll(), e.result?.id !== t.result?.id && this.renderResult(e.result));
          return;
        }
        if (e.board !== t.board) {
          let r =
            e.lastMove !== t.lastMove &&
            e.lastMove !== null &&
            D(t.board, e.board, n(e.lastMove.from));
          this.renderPieces(r ? e.lastMove : null);
        }
        ((e.board !== t.board || e.cueSide !== t.cueSide || e.selected !== t.selected) &&
          this.renderTurnCue(),
          (e.board !== t.board || e.checkSquare !== t.checkSquare) &&
            this.renderCheck(e.checkSquare !== t.checkSquare),
          e.checkSquare &&
            e.checkText &&
            e.checkSquare !== t.checkSquare &&
            this.time.delayedCall(I, () => this.floatText(e.checkText, e.checkSquare, `warn`)),
          e.toast &&
            e.toast.id !== t.toast?.id &&
            this.floatText(e.toast.text, e.toast.square, e.toast.tone),
          e.result?.id === t.result?.id
            ? e.peeking !== t.peeking && this.renderPeek()
            : this.renderResult(e.result),
          e.lastMove !== t.lastMove && this.renderLastMove(),
          (e.selected !== t.selected || e.possibleMoves !== t.possibleMoves) && this.renderMarks());
      }
    }
    renderAll() {
      (this.renderLastMove(),
        this.renderMarks(),
        this.renderPieces(),
        this.renderTurnCue(),
        this.renderCheck(!1));
    }
    renderPieces(e = null) {
      let t = this.drag.takeDrop(e),
        r = e ? { from: n(e.from), to: n(e.to), dropped: t } : null;
      this.pieces.sync(this.view.board, r, x());
    }
    renderLastMove() {
      let { lastMove: e } = this.view;
      ((this.rings.moved.index = e ? n(e.to) : -1),
        this.lastFrom.setVisible(e !== null),
        e && this.lastFrom.setPosition(...this.squareCenter(e.from)));
    }
    markScale() {
      return Math.max(1, Math.round(this.pieceSize / 64));
    }
    update() {
      (this.followPiece(this.rings.moved), this.followPiece(this.rings.check));
    }
    followPiece(e) {
      let t = e.index >= 0 ? this.pieces.get(e.index) : void 0;
      if (!t?.active || !t.visible) {
        e.image.setVisible(!1);
        return;
      }
      let n = this.ringTexture(t.texture.key, e.colour, e.thickness);
      (e.image.texture.key !== n && e.image.setTexture(n),
        e.image
          .setPosition(t.x, t.y)
          .setScale(t.scaleX, t.scaleY)
          .setAngle(t.angle)
          .setAlpha(t.alpha * e.alpha)
          .setVisible(!0));
    }
    ringTexture(e, t, n) {
      let r = `${e}-ring-${t.join(`,`)}-${n}`;
      if (this.textures.exists(r)) return r;
      let i = this.textures.get(e).getSourceImage(),
        [a, o] = [i.width + n * 2, i.height + n * 2],
        s = this.textures.createCanvas(r, a, o),
        c = s.getContext();
      c.drawImage(i, n, n);
      let l = c.getImageData(0, 0, a, o).data,
        u = new Uint8Array(a * o);
      for (let e = 0; e < u.length; e++) u[e] = +(l[e * 4 + 3] >= 128);
      let d = (e, t) => e >= 0 && t >= 0 && e < a && t < o && u[t * a + e] > 0;
      for (let e = 0; e < n; e++) {
        let e = [];
        for (let t = 0; t < o; t++)
          for (let n = 0; n < a; n++)
            !d(n, t) &&
              (d(n + 1, t) || d(n - 1, t) || d(n, t + 1) || d(n, t - 1)) &&
              e.push(t * a + n);
        for (let t of e) u[t] = 2;
      }
      let f = c.createImageData(a, o);
      return (
        u.forEach((e, n) => {
          e === 2 && f.data.set([...t, 255], n * 4);
        }),
        c.putImageData(f, 0, 0),
        s.refresh(),
        r
      );
    }
    renderMarks() {
      (this.targetMarks.forEach((e) => e.destroy()), (this.targetMarks = []));
      let { selected: e, possibleMoves: t } = this.view;
      if (!e) return;
      let n = this.markScale();
      for (let e of t) {
        let [t, r] = this.squareCenter(e.to),
          i = e.isCapture ? `co-tuong-target-capture` : `co-tuong-target`;
        this.targetMarks.push(
          this.add
            .image(t, r, i)
            .setScale(n)
            .setDepth(e.isCapture ? -1 : 2),
        );
      }
    }
    renderCheck(e) {
      (this.checkTweens.forEach((e) => e.stop()), (this.checkTweens = []));
      let t = this.rings.check,
        r = this.view.checkSquare;
      if (((t.index = r ? n(r) : -1), !r)) return;
      let i = this.pieces.get(t.index),
        [a] = this.indexCenter(t.index);
      if (
        (i && !this.pieces.isSliding(i) && i.setX(a),
        (t.alpha = F.alpha[1]),
        x() ||
          ((t.alpha = F.alpha[0]),
          this.checkTweens.push(
            this.tweens.add({
              targets: t,
              alpha: F.alpha[1],
              duration: F.pulseMs,
              ease: `Sine.easeInOut`,
              yoyo: !0,
              repeat: -1,
            }),
          ),
          !i))
      )
        return;
      let o = { t: 0 },
        s = F.shakePx * this.stage.unit;
      this.checkTweens.push(
        this.tweens.add({
          targets: o,
          t: 1,
          duration: F.shakeMs,
          delay: e ? I : F.every,
          repeat: -1,
          repeatDelay: F.every,
          onUpdate: () => {
            i.setX(a + Math.round(Math.sin(o.t * Math.PI * 6) * s * (1 - o.t)));
          },
          onRepeat: () => i.setX(a),
        }),
      );
    }
    renderPeek() {
      this.layerDim.fillAlpha !== 0 &&
        (this.tweens.killTweensOf(this.layerDim),
        this.tweens.add({
          targets: this.layerDim,
          alpha: this.view.peeking ? 0 : E.dim,
          duration: x() ? 0 : 300,
        }));
    }
    renderResult(e) {
      if (
        (this.resultObjects.forEach((e) => e.destroy()),
        (this.resultObjects = []),
        this.tweens.killTweensOf(this.layerDim),
        this.layerDim.setFillStyle(328970, 0),
        !e)
      ) {
        this.pieces.forEach((e) => e.setAngle(0).setAlpha(1).clearTint());
        return;
      }
      let t = x();
      this.time.delayedCall(t ? 0 : E.delayMs, () => {
        if (this.view.result?.id !== e.id) return;
        e.outcome === `lose` &&
          (this.layerDim.setFillStyle(328970, 1).setAlpha(0),
          this.tweens.add({
            targets: this.layerDim,
            alpha: this.view.peeking ? 0 : E.dim,
            duration: t ? 0 : 500,
          }));
        let r = (e) => (e ? this.pieces.get(n(e)) : void 0),
          i = r(e.fallenKing);
        if ((i && C(this, i, t), !t)) {
          for (let t of e.hoppingKings) {
            let e = r(t);
            e && ae(this, this.stage, e);
          }
          e.outcome === `win` && this.resultObjects.push(...T(this, this.stage));
        }
      });
    }
    renderTurnCue() {
      (this.cueTween?.stop(),
        (this.cueTween = null),
        this.liftTween?.stop(),
        (this.liftTween = null),
        this.shadow.setVisible(!1));
      let { selected: e, cueSide: t, checkSquare: r, board: i } = this.view,
        a = e ? n(e) : -1,
        o = r ? n(r) : -1,
        s = [];
      if (
        (this.pieces.forEach((e, n) => {
          if (this.pieces.isSliding(e) || this.drag.holds(e)) return;
          let [r, c] = this.indexCenter(n);
          (e.setAngle(0),
            n === a ? this.lift(e, r, c) : e.setY(c),
            a < 0 && n !== o && t && i[n]?.startsWith(t) && s.push(e));
        }),
        s.length === 0 || x())
      )
        return;
      let c = { t: 0 };
      this.cueTween = this.tweens.add({
        targets: c,
        t: 1,
        duration: R.duration,
        delay: R.firstDelay,
        repeat: -1,
        repeatDelay: R.every,
        onUpdate: () => {
          let e = Math.sin(c.t * Math.PI * 3) * R.degrees * (1 - c.t);
          for (let t of s) t.setAngle(e);
        },
        onRepeat: () => s.forEach((e) => e.setAngle(0)),
      });
    }
    lift(e, t, n) {
      let r = Math.round(L.px * this.stage.unit),
        i = n - r;
      if ((this.shadow.setPosition(t, n).setVisible(!0), e.y === i || x())) {
        (e.setY(i), this.shadow.setAlpha(L.shadowAlpha));
        return;
      }
      (e.setY(n), this.shadow.setAlpha(0));
      let a = { t: 0 };
      this.liftTween = this.tweens.add({
        targets: a,
        t: 1,
        duration: L.ms,
        ease: `Back.easeOut`,
        onUpdate: () => {
          (e.setY(Math.round(n - r * a.t)), this.shadow.setAlpha(L.shadowAlpha * Math.min(1, a.t)));
        },
      });
    }
    shadowTexture(e) {
      let t = `co-tuong-shadow`;
      if (this.textures.exists(t)) return t;
      let n = this.textures.createCanvas(t, e, e),
        r = n.getContext(),
        i = e / 2,
        a = e / 2 - e / 16;
      r.fillStyle = `#000000`;
      for (let t = 0; t < e; t++)
        for (let n = 0; n < e; n++)
          (n + 0.5 - i) ** 2 + (t + 0.5 - i) ** 2 <= a * a && r.fillRect(n, t, 1, 1);
      return (n.refresh(), t);
    }
    floatText(e, t, n) {
      let { width: r, height: i } = this.art.board,
        [a, o] = [r / 2, i / 2];
      (t && (([a, o] = this.squareCenter(t)), (o -= this.pieceSize * 0.4)),
        w(this, this.stage, a, o, e, n));
    }
    pointAt(e, t) {
      let { origin: n, pitch: r } = this.art.board,
        i = Math.round((e - n.x) / r),
        a = Math.round((t - n.y) / r);
      if (i < 0 || i >= 9 || a < 0 || a >= 10) return null;
      let [o, c] = this.orient(i, a);
      return s(c * 9 + o);
    }
    squareCenter(e) {
      return this.indexCenter(n(e));
    }
    indexCenter(e) {
      let { origin: t, pitch: n } = this.art.board,
        [r, i] = this.orient(e % 9, Math.floor(e / 9));
      return [t.x + r * n, t.y + i * n];
    }
    orient(e, t) {
      return this.view.flipped ? [8 - e, 9 - t] : [e, t];
    }
  },
  B = {
    MATCH_NOT_PLAYING: `Ván đấu chưa bắt đầu.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật được giữa các ván.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng mới đổi được luật.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    ILLEGAL_MOVE: `Nước đi không hợp lệ.`,
    NO_DRAW_OFFER: `Không có lời cầu hòa nào.`,
    DRAW_OFFER_PENDING: `Đang chờ trả lời lời cầu hòa.`,
    RANKED_RULES: `${v} chơi theo luật cố định.`,
  },
  V = [];
function he() {
  let e = m({ gameId: `co-tuong`, rejectionText: B }),
    { state: t, send: n, room: r } = e,
    a = (0, A.useCallback)((e) => r?.send(l, e), [r]),
    o = (0, A.useCallback)((e, t) => n({ type: `MOVE`, from: e, to: t }), [n]),
    d = (0, A.useCallback)(() => n({ type: `RESIGN` }), [n]),
    f = (0, A.useCallback)(() => n({ type: `OFFER_DRAW` }), [n]),
    p = (0, A.useCallback)((e) => n({ type: `RESPOND_DRAW`, accept: e }), [n]),
    ee = (0, A.useCallback)((e) => n({ type: `SET_TIME_CONTROL`, minutes: e }), [n]),
    h = t?.moves ?? V,
    g = (0, A.useMemo)(() => {
      let e = c(h.at(-1));
      return e ? { from: s(e.from), to: s(e.to) } : null;
    }, [h]),
    _ = t?.redTimeMs ?? 0,
    v = t?.blackTimeMs ?? 0,
    y = (0, A.useMemo)(() => ({ r: _, b: v }), [_, v]);
  return {
    ...e,
    selection: t?.selection || null,
    sendSelection: a,
    board: t?.board ?? u,
    moves: h,
    history: t?.history ?? V,
    lastMove: g,
    mySeat: i(e.localPlayer?.seat),
    currentPlayer: i(t?.currentPlayer),
    winner: i(t?.winner),
    reason: t?.reason ?? ``,
    drawOffer: i(t?.drawOffer),
    timeLimitMinutes: t?.timeLimitMinutes ?? 0,
    clockMs: y,
    move: o,
    resign: d,
    offerDraw: f,
    respondDraw: p,
    setTimeControl: ee,
  };
}
var H = g(),
  U = [`r`, `b`],
  ge = 32,
  _e = (t) => e(t === `r` || t === `b` ? t : null),
  W = (e) => e.charAt(0).toUpperCase() + e.slice(1),
  ve = {
    r: { name: `Đỏ`, color: `var(--co-tuong-red)` },
    b: { name: `Đen`, color: `var(--co-tuong-black)` },
  };
function G(e, t) {
  let n = e.indexOf(`${t}k`);
  return n >= 0 ? s(n) : null;
}
function ye(e, t) {
  return a(e, n(t)).map((t) => ({ to: s(t), isCapture: e[t] !== `` }));
}
function K(e, t) {
  let n = r(e.slice(0, t));
  if (!n) return null;
  let i = c(e[t - 1]),
    a = n.sideToMove;
  return {
    board: n.board,
    lastMove: i ? { from: s(i.from), to: s(i.to) } : null,
    checkSquare: o(n.board, a) ? G(n.board, a) : null,
  };
}
var q = K([], 0) ?? { board: [], lastMove: null, checkSquare: null },
  be = [];
function xe(n, r) {
  let { winner: i, mySeat: a, reason: o, board: s } = n,
    c = W(t(o));
  if (!i)
    return {
      id: r,
      outcome: `draw`,
      title: `HÒA`,
      subtitle: c,
      fallenKing: null,
      hoppingKings: U.map((e) => G(s, e)).filter((e) => e !== null),
    };
  let l = G(s, i === `r` ? `b` : `r`);
  if (!a)
    return {
      id: r,
      outcome: `win`,
      title: `${e(i).toUpperCase()} THẮNG`,
      subtitle: y(n, i === `r` ? `b` : `r`, o) ?? c,
      fallenKing: l,
      hoppingKings: [],
    };
  let u = i === a,
    d =
      {
        resignation: [`Đối thủ đầu hàng`, `Bạn đã đầu hàng`],
        timeout: [`Đối thủ hết giờ`, `Bạn hết giờ`],
        forfeit: [`Đối thủ bỏ cuộc`, `Bạn bỏ cuộc`],
        checkmate: [`Chiếu bí`, `Bị chiếu bí`],
        stalemate: [`Đối thủ hết nước đi`, `Bạn hết nước đi`],
        "perpetual-check": [`Đối thủ chiếu dai`, `Bạn chiếu dai`],
      }[o]?.[+!u] ?? c;
  return {
    id: r,
    outcome: u ? `win` : `lose`,
    title: u ? `THẮNG!` : `THUA`,
    subtitle: d,
    fallenKing: l,
    hoppingKings: [],
  };
}
function Se(t) {
  return b({
    session: t,
    seats: U,
    winner: t.winner,
    mySeat: t.mySeat,
    reason: xe(t, 0).subtitle,
    ...(t.ranked ? {} : { detail: e }),
  });
}
function Ce({ player: t, onHome: r, onFindMatch: i }) {
  let a = he(),
    s = _(`co-tuong`, `board`, p, a.art),
    c = _(`co-tuong`, `pieces`, d, a.art),
    l = (0, A.useMemo)(() => ({ board: s, pieces: c }), [s, c]),
    u = (0, A.useCallback)((e) => new me(e, l), [l]),
    m = (0, A.useMemo)(() => pe(s), [s]),
    { board: h, matchStatus: g, mySeat: v, currentPlayer: y } = a,
    [b, x] = (0, A.useState)(!1),
    S = (g === `won` || g === `draw`) && b,
    ae = (0, A.useMemo)(() => ge - h.filter(Boolean).length, [h]),
    C = (0, A.useMemo)(() => {
      let e = fe(S ? q.board : h),
        t = (e) => ({
          pieces: e.map((e) => ({ src: c.files[e], name: de[e[1]], dark: e[0] === `b` })),
        });
      return { r: t(e.r), b: t(e.b) };
    }, [S, h, c]),
    w = ue(),
    T = (0, A.useMemo)(() => (y ? o(h, y) : !1), [h, y]),
    E = se({
      ...a,
      synced: a.state !== void 0,
      moves: a.moves.length,
      captures: ae,
      inCheck: T,
      takeDropped: w.takeDropped,
    }),
    [D, O] = (0, A.useState)(null),
    k = g === `playing` && v !== null && v === y,
    j = k ? D : null,
    [M, N] = (0, A.useState)(!1),
    P = oe(j, k, a.sendSelection, a.selection),
    F = j ?? P,
    I = (0, A.useMemo)(() => (j ? ye(h, j) : []), [j, h]),
    [L, R] = (0, A.useState)(null),
    z = (e, t = null, n = `info`) =>
      R((r) => ({ id: (r?.id ?? 0) + 1, text: e, square: t, tone: n })),
    [B, V] = (0, A.useState)(a.feedback);
  a.feedback !== B && (V(a.feedback), a.feedback && z(a.feedback, null, `warn`));
  let [W, Ce] = (0, A.useState)(g),
    [J, we] = (0, A.useState)(null);
  g !== W &&
    (Ce(g),
    W === `playing` && (g === `won` || g === `draw`)
      ? we(xe(a, (J?.id ?? 0) + 1))
      : g === `playing` && we(null));
  let Y = (0, A.useMemo)(() => (y && o(h, y) ? G(h, y) : null), [h, y]),
    X = v ?? te(a, U),
    Z = ce(a.moves.length),
    Q = (0, A.useMemo)(
      () => (S ? q : Z.ply === null ? null : K(a.moves, Z.ply)),
      [S, Z.ply, a.moves],
    ),
    Te = (0, A.useMemo)(
      () =>
        Q
          ? {
              board: Q.board,
              flipped: X === `b`,
              selected: null,
              peeking: !1,
              possibleMoves: [],
              lastMove: Q.lastMove,
              cueSide: null,
              checkSquare: Q.checkSquare,
              checkText: null,
              toast: L,
              result: null,
            }
          : {
              board: h,
              flipped: X === `b`,
              selected: F,
              peeking: M,
              possibleMoves: I,
              lastMove: a.lastMove,
              cueSide: k ? v : null,
              checkSquare: Y,
              checkText: g === `won` && a.reason === `checkmate` ? `Chiếu bí!` : `Chiếu tướng!`,
              toast: L,
              result: J,
            },
      [Q, F, M, h, X, k, Y, g, v, I, J, a.lastMove, a.reason, L],
    ),
    Ee = () => {
      ne() && re(`invalid`);
    };
  function De(e) {
    if (Z.ply !== null) {
      Z.show(null);
      return;
    }
    if (g === `playing` && v && !k) {
      (z(`Chưa tới lượt bạn`, e), Ee());
      return;
    }
    if (k && v) {
      if (e === D) {
        (O(null), E(`deselect`));
        return;
      }
      if (h[n(e)]?.startsWith(v)) {
        (O(e), E(`select`, { pitchJitter: 0.04 }));
        return;
      }
      D &&
        (I.some((t) => t.to === e)
          ? a.move(D, e)
          : (E(`deselect`), z(`Nước đi không hợp lệ`, e, `warn`), Ee()),
        O(null));
    }
  }
  let $ = `Lượt: ${e(y)}`;
  return (0, H.jsx)(ee, {
    dockRoomButtons: !0,
    session: a,
    player: t,
    onHome: r,
    ...(i ? { onFindMatch: i } : {}),
    seatLabel: _e,
    rosterInCanvas: !0,
    playStatus: a.drawOffer ? `Đang chờ trả lời cầu hòa · ${$}` : $,
    canvas: (0, H.jsx)(le, {
      className: `co-tuong-theme`,
      session: a,
      seats: U,
      seatInfo: ve,
      captures: C,
      history: S ? be : a.history,
      review: S ? void 0 : Z,
      moveLines: !0,
      lean: {
        resultId: J?.id ?? null,
        onPeekChange: N,
        onLobbyChange: x,
        result: a.matchStatus === `won` || a.matchStatus === `draw` ? Se(a) : null,
        ...(i
          ? {
              onFindMatch: () => {
                (a.leave(), i(`co-tuong`));
              },
            }
          : {}),
      },
      boardAspect: m.width / m.height,
      board: (0, H.jsx)(ie, {
        createScene: u,
        handlers: { onPointSelected: De, onPieceDropped: w.onPieceDropped },
        view: Te,
        size: m,
        pixelArt: s.pixelArt,
        className: `duel-board`,
        label: `Bàn cờ tướng`,
      }),
    }),
    settings: (0, H.jsx)(f, { session: a }),
  });
}
export { Ce as default };
