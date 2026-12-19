import { Ao as e, Do as t, Oo as n, To as r, st as i, wo as a } from "./dist-BHXiPZMe.js";
import {
  Bt as o,
  Ht as s,
  Lt as c,
  Rt as l,
  Vt as u,
  _n as d,
  bn as f,
  dn as p,
  fn as m,
  gn as h,
  hn as g,
  mn as _,
  pn as v,
  vn as y,
  yn as b,
  zt as x,
} from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S,
  T as C,
  i as w,
  n as T,
  o as E,
  r as ee,
  t as D,
  w as te,
} from "./useGameSession-BmMjMxGP.js";
import { t as ne } from "./react-Cvdyeg_0.js";
import { t as O } from "./jsx-runtime-NZYk81nU.js";
import { n as k, t as A } from "./matchResult-htm9Q0XS.js";
import { b as j } from "./daoChinhArt-BWktG53T.js";
import { t as M } from "./native-D6ze-CHf.js";
import { t as N } from "./Modal-D1yP-8ds.js";
import { Bt as P, at as F, en as I, q as L, tt as R } from "./index-CZ_B3WAM.js";
import { t as re } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as z } from "./phaser.esm-CTbIuaw5.js";
import { t as ie } from "./PhaserCanvas-Kxp5X29a.js";
import { t as ae } from "./useOverlayInsets-K-HKllx1.js";
import { t as oe } from "./useResultPanel-DC9PQ5a_.js";
import { r as B } from "./useAwaySeconds-BYcLI_30.js";
import { t as se } from "./fonts-CL3vIUaA.js";
import { t as ce } from "./turnSound-DQ8asRmF.js";
import { t as le } from "./useCountdownTicks-wUqv8bi8.js";
/* empty css                    */ import { t as ue } from "./finishedMatch-RHCyBnOf.js";
import { t as de } from "./useLiveSelection-A0z67N0z.js";
import { t as fe } from "./SeatCard-DoL-JMnL.js";
var V = ne(),
  H = O();
function pe({ session: e, onShowResult: t }) {
  let n = e.matchStatus === `playing` && e.mySeat !== null,
    r = e.matchStatus === `playing` ? e.feedback : null;
  return (0, H.jsxs)(`div`, {
    className: `oaq-action-bar`,
    "data-empty": (!n && !r && !t) || void 0,
    children: [
      r &&
        (0, H.jsx)(`div`, {
          className: `oaq-action-text`,
          children: (0, H.jsx)(`p`, { className: `oaq-action-error`, role: `alert`, children: r }),
        }),
      n && (0, H.jsx)(me, { session: e }),
      t && (0, H.jsx)(E, { className: `btn btn--primary game-btn`, onClick: t }),
    ],
  });
}
function me({ session: e }) {
  let [t, n] = (0, V.useState)(!1);
  return (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsx)(`button`, {
        type: `button`,
        className: `btn btn--danger game-btn`,
        onClick: () => n(!0),
        children: `Đầu hàng`,
      }),
      (0, H.jsx)(N, {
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
var he = `(orientation: landscape) and (max-height: 500px)`,
  U = () => P(he),
  ge = { S: `var(--oaq-south)`, N: `var(--oaq-north)` };
function _e({ session: e, replaying: r, bubbles: i, hudRef: a }) {
  let o = e.matchStatus === `playing`,
    s = B(e.players, e.matchStatus),
    c = S(),
    l = U(),
    u = (t, a) => {
      let l = e.players.find((e) => e.seat === t) ?? null,
        u = o && !r && e.currentPlayer === t,
        d = e.turnSecondsLeft;
      return (0, H.jsx)(fe, {
        side: n[t],
        color: ge[t],
        player: l,
        isYou: l?.sessionId === e.sessionId,
        isHost: l?.sessionId === e.ownerSessionId,
        active: u,
        timer:
          u && d !== null ? { left: d, total: e.settings.turnSeconds, turn: e.moveCount } : null,
        align: a,
        bubble: l ? (i?.[l.sessionId] ?? null) : null,
        awaySeconds: l ? (s[l.sessionId] ?? null) : null,
        lean: !0,
        onOpen: l ? c(l) : null,
      });
    },
    d = e.mySeat ?? j(e, t),
    f = d === `S` ? `N` : `S`;
  return (0, H.jsxs)(`div`, {
    ref: l ? void 0 : a,
    className: `oaq-hud`,
    "data-sideways": l || void 0,
    children: [u(d, `start`), u(f, `end`)],
  });
}
var W = {
  quan: `Hết quan, tàn dân`,
  "no-stones": `Hết dân để rải`,
  timeout: `Hết giờ`,
  resignation: `Đối thủ đầu hàng`,
};
function ve(e) {
  let { winner: n, endReason: r, mySeat: i, scores: a } = e,
    o = r
      ? !i && n !== null
        ? (k(e, _(n), r) ?? W[r])
        : r === `resignation` && n !== null && n !== i
          ? `Bạn đã đầu hàng`
          : W[r]
      : void 0;
  return A({
    session: e,
    seats: t,
    winner: n,
    mySeat: i,
    ...(o ? { reason: o } : {}),
    detail: (e) => `${a[t.indexOf(e)] ?? 0} điểm`,
  });
}
var ye = `/assets/hand-open-B5GzJFDu.webp`,
  be = `/assets/pebble-1-BdQZIpg_.webp`,
  xe = `/assets/pebble-2-W8ypBdGZ.webp`,
  Se = `/assets/pebble-3-BvIDcK6L.webp`,
  Ce = { fill: !0 },
  G = [l, be, xe, Se],
  we = 7229750,
  Te = 6112044,
  Ee = 8347456,
  K = 15853780,
  De = `#f6ecd6`,
  q = `#2f2116`,
  J = 22,
  Oe = !1;
function ke(e, t, n = { top: 0, bottom: 0 }) {
  let r = Oe,
    [i, a] = [e, t],
    o = Math.max(1, t - n.top - n.bottom),
    s = n.top + o / 2,
    c = i - 2 * (n.side ?? 0),
    l = Math.max(28, Math.min(140, Math.floor(Math.min(c / 7.3, o / 4.2)))),
    u = i / 2;
  return {
    cell: l,
    x0: Math.round(u - l * 3.5),
    y0: Math.round(s - l),
    depth: a,
    portrait: r,
    height: t,
    pebbleScale: Math.max(1, Math.round(l / 34)),
    handScale: Math.max(2, Math.round(l / 30)),
    font: Math.max(11, Math.round(l * 0.15)),
  };
}
var Y = {
  fontFamily: se,
  fontStyle: `600`,
  color: De,
  stroke: q,
  strokeThickness: 2,
  shadow: { offsetX: 0, offsetY: 1, color: `rgba(0,0,0,0.45)`, blur: 2, fill: !0, stroke: !0 },
  resolution: typeof window > `u` ? 1 : Math.min(3, window.devicePixelRatio || 1),
};
function X(e, t) {
  let n = (e * 374761393 + t * 668265263) | 0;
  return ((n = Math.imul(n ^ (n >>> 13), 1274126177)), ((n ^ (n >>> 16)) >>> 0) / 4294967296);
}
function Ae(e) {
  return {
    cells: [...e.cells],
    quan: [...e.quan],
    captured: [...e.captured],
    quanCaptured: [...e.quanCaptured],
    borrowed: [...e.borrowed],
  };
}
var je = class extends z.Scene {
    view = null;
    shown = null;
    shownMove = -1;
    layout = ke(800, 400);
    handlers;
    isReady = !1;
    replaying = !1;
    needsLayout = !1;
    cutReplay = !1;
    ground;
    highlight;
    hand;
    dust;
    puffs;
    handCount;
    stones = new Map();
    quanStones = new Map();
    labels = new Map();
    trays = new Map();
    hoverCell = -1;
    selectedCell = -1;
    constructor(e) {
      (super(`OAQScene`), (this.handlers = e));
    }
    preload() {
      (G.forEach((e, t) => this.load.image(`oaq-pebble-${t}`, e)),
        this.load.image(`oaq-quan`, c),
        this.load.image(`oaq-hand-open`, ye),
        this.load.image(`oaq-hand-closed`, o),
        this.load.image(`oaq-hand-pinch`, x));
    }
    create() {
      ((this.ground = this.add.graphics().setDepth(0)),
        (this.highlight = this.add.graphics().setDepth(1)),
        (this.hand = this.add.image(0, 0, `oaq-hand-open`).setDepth(50).setVisible(!1)));
      let e = this.make.graphics({}, !1);
      (e.fillStyle(16777215, 1).fillRect(0, 0, 3, 3),
        e.generateTexture(`oaq-dust`, 3, 3),
        e
          .clear()
          .fillStyle(16777215, 1)
          .fillRect(2, 0, 4, 8)
          .fillRect(0, 2, 8, 4)
          .fillRect(1, 1, 6, 6),
        e.generateTexture(`oaq-puff`, 8, 8),
        e.destroy(),
        (this.dust = this.add.particles(0, 0, `oaq-dust`, { emitting: !1 }).setDepth(52)),
        (this.puffs = this.add.particles(0, 0, `oaq-puff`, { emitting: !1 }).setDepth(49)),
        (this.handCount = this.add.text(0, 0, ``, Y).setOrigin(0.5).setDepth(51).setVisible(!1)),
        this.input.on(`pointermove`, (e) => {
          ((this.hoverCell = this.pickableAt(e.x, e.y)), this.renderHighlight());
        }),
        this.input.on(`gameout`, () => {
          ((this.hoverCell = -1), this.renderHighlight());
        }),
        this.input.on(`pointerup`, (e) => this.click(e.x, e.y)),
        this.scale.on(`resize`, (e) => {
          if (!this.replaying) return this.rebuild();
          (this.drawGround(e.width, e.height), (this.needsLayout = !0), (this.cutReplay = !0));
        }),
        (this.isReady = !0),
        this.rebuild());
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), this.isReady)) {
        if (
          (e.canPlay || (this.selectedCell = -1),
          t &&
            (e.insets.top !== t.insets.top ||
              e.insets.bottom !== t.insets.bottom ||
              e.insets.side !== t.insets.side) &&
            (this.replaying ? (this.needsLayout = !0) : this.rebuild()),
          t?.bottomSeat !== e.bottomSeat)
        ) {
          this.rebuild();
          return;
        }
        (t.showCounts !== e.showCounts && this.labels.forEach((t) => t.setVisible(e.showCounts)),
          this.catchUp(),
          this.renderHighlight());
      }
    }
    viewIndex(e) {
      return (e + (this.view?.bottomSeat === `N` ? 6 : 0)) % 12;
    }
    pt(e, t) {
      let { portrait: n, height: r } = this.layout;
      return n ? [t, r - e] : [e, t];
    }
    vec(e, t) {
      return this.layout.portrait ? [t, -e] : [e, t];
    }
    get turn() {
      return this.layout.portrait ? -90 : 0;
    }
    boardCenter(e) {
      let { cell: t, x0: n, y0: r } = this.layout,
        i = this.viewIndex(e);
      return i === 0
        ? [n + t * 0.55, r + t]
        : i === 6
          ? [n + t * 6.45, r + t]
          : [n + t * (1.5 + (i < 6 ? i - 1 : 11 - i)), r + (i < 6 ? t * 1.5 : t * 0.5)];
    }
    cellCenter(e) {
      return this.pt(...this.boardCenter(e));
    }
    cellAt(e, t) {
      let { cell: n, y0: r, portrait: i, height: a } = this.layout,
        [o, s] = i ? [a - t, e] : [e, t];
      if (s < r || s > r + 2 * n) return -1;
      for (let e = 0; e < 12; e++) {
        let [t, r] = this.boardCenter(e);
        if (v(e)) {
          if (Math.abs(o - t) < n * 0.5 && Math.abs(s - r) < n) return e;
        } else if (Math.abs(o - t) <= n / 2 && Math.abs(s - r) <= n / 2) return e;
      }
      return -1;
    }
    slot(e, t) {
      let [n, r] = this.boardCenter(e),
        { cell: i } = this.layout,
        a = i * (v(e) ? 0.3 : 0.34),
        o = Math.floor(t / J),
        s = t % J,
        c = s * 2.39996 + X(e, 99) * Math.PI * 2 + o * 0.9,
        l = a * Math.sqrt((s + 0.5) / J),
        u = i * 0.03,
        d = v(e) ? (this.viewIndex(e) === 0 ? -i * 0.05 : i * 0.05) : 0,
        [f, p] = this.pt(
          n + d + Math.cos(c) * l + (X(e, t) - 0.5) * u,
          r + Math.sin(c) * l * (v(e) ? 1.6 : 1) + (X(t, e) - 0.5) * u,
        );
      return [f, p - o * 2];
    }
    trayCenter(e) {
      let { cell: t, x0: n, y0: r } = this.layout,
        i = e === this.view?.bottomSeat;
      return this.pt(n + t * 3.5, i ? r + t * 2.55 : r - t * 0.55);
    }
    traySlot(e) {
      let { cell: t } = this.layout,
        n = Math.floor(e / 18) % 2,
        r = e % 18,
        i = Math.floor(e / 36),
        [a, o] = this.vec(
          -t * 1.55 + (t * 3.3 * r) / 18 + (X(e, 7) - 0.5) * t * 0.05,
          (n - 0.5) * t * 0.24 + (X(7, e) - 0.5) * t * 0.05,
        );
      return [a, o - i * 2];
    }
    handHome(e) {
      let { x0: t, cell: n, depth: r } = this.layout,
        i = e === this.view?.bottomSeat;
      return this.pt(t + n * 3.5, i ? r + 60 : -60);
    }
    rebuild() {
      if (!this.view) return;
      let { width: e, height: t } = this.scale.gameSize;
      ((this.layout = ke(e, t, this.view.insets)),
        this.drawGround(e, t),
        this.stones.forEach((e) => e.forEach((e) => e.destroy())),
        this.stones.clear(),
        this.quanStones.forEach((e) => e.destroy()),
        this.quanStones.clear(),
        this.labels.forEach((e) => e.destroy()),
        this.labels.clear(),
        this.trays.forEach((e) => e.destroy()),
        this.trays.clear(),
        this.hand.setScale(this.layout.handScale),
        this.handCount.setFontSize(this.layout.font + 4).setStroke(q, 3),
        this.shown && this.syncAll(),
        this.catchUp(),
        this.renderHighlight());
    }
    drawGround(e, t) {
      let { cell: n, x0: r, y0: i } = this.layout,
        a = this.ground.clear();
      (a.fillStyle(we, 1), a.fillRect(0, 0, e, t));
      let o = Math.max(2, Math.round(n / 40)),
        s = Math.round((e * t) / 900);
      for (let n = 0; n < s; n++)
        (a.fillStyle(X(n, 1) < 0.5 ? Te : Ee, 0.7),
          a.fillRect(Math.floor(X(n, 2) * e), Math.floor(X(n, 3) * t), o, o));
      let c = Math.max(2, Math.round(n / 26));
      a.lineStyle(c, K, 0.92);
      let l = (e, t, n, r) => a.lineBetween(...this.pt(e, t), ...this.pt(n, r)),
        [u, d] = this.pt(r + n, i),
        [f, p] = this.pt(r + n * 6, i + n * 2);
      (a.strokeRect(Math.min(u, f), Math.min(d, p), Math.abs(f - u), Math.abs(p - d)),
        l(r + n, i + n, r + n * 6, i + n));
      for (let e = 1; e < 5; e++) l(r + n * (1 + e), i, r + n * (1 + e), i + n * 2);
      let m = (e, t, r) => {
        (a.beginPath(),
          a.arc(
            ...this.pt(e, i + n),
            n,
            z.Math.DegToRad(t + this.turn),
            z.Math.DegToRad(r + this.turn),
            !1,
          ),
          a.strokePath());
      };
      (m(r + n, 90, 270), m(r + n * 6, -90, 90));
    }
    syncAll() {
      for (let e = 0; e < 12; e++) this.syncCell(e);
      (this.syncTray(`S`), this.syncTray(`N`));
    }
    syncCell(e) {
      let t = this.shown;
      if (!t) return;
      let { pebbleScale: n, cell: r, font: i } = this.layout,
        a = t.cells[e] ?? 0,
        o = this.stones.get(e) ?? [];
      for (; o.length > a;) o.pop()?.destroy();
      for (; o.length < a;) {
        let t = o.length,
          [r, i] = this.slot(e, t),
          a = Math.floor(X(e * 37 + t, 5) * G.length);
        o.push(
          this.add
            .image(Math.round(r), Math.round(i), `oaq-pebble-${a}`)
            .setScale(n)
            .setDepth(10 + t / 100),
        );
      }
      if ((this.stones.set(e, o), v(e))) {
        let i = e === 0 ? t.quan[0] : t.quan[1],
          a = this.quanStones.get(e);
        if (i && !a) {
          let [t, i] = this.boardCenter(e),
            [a, o] = this.pt(t + (this.viewIndex(e) === 0 ? r * 0.12 : -r * 0.12), i);
          this.quanStones.set(
            e,
            this.add.image(Math.round(a), Math.round(o), `oaq-quan`).setScale(n).setDepth(9),
          );
        } else !i && a && (a.destroy(), this.quanStones.delete(e));
      }
      let s = this.labels.get(e);
      s ||
        ((s = this.add
          .text(0, 0, ``, Y)
          .setFontSize(i)
          .setOrigin(0.5)
          .setDepth(30)
          .setVisible(this.view?.showCounts ?? !0)),
        this.labels.set(e, s));
      let [c, l] = this.boardCenter(e),
        u = this.viewIndex(e),
        [d, f] = v(e)
          ? this.pt(c, l - r * 0.72)
          : this.pt(c - r * 0.36, u > 6 ? l - r * 0.36 : l + r * 0.36);
      (s.setPosition(Math.round(d), Math.round(f)), s.setText(a > 0 ? String(a) : ``));
    }
    syncTray(e) {
      let t = this.shown;
      if (!t) return;
      let { pebbleScale: n, cell: r, font: i } = this.layout;
      this.trays.get(e)?.destroy();
      let a = y(e),
        [o, s] = this.trayCenter(e),
        c = this.add.container(o, s).setDepth(20),
        l = t.quanCaptured[a] ?? 0;
      for (let e = 0; e < l; e++)
        c.add(this.add.image(...this.vec(-r * 2.15 + e * r * 0.32, 0), `oaq-quan`).setScale(n));
      let u = Math.max(0, t.captured[a] ?? 0);
      for (let e = 0; e < Math.min(u, 90); e++) {
        let [t, r] = this.traySlot(e),
          i = Math.floor(X(e, 11) * G.length);
        c.add(this.add.image(Math.round(t), Math.round(r), `oaq-pebble-${i}`).setScale(n));
      }
      let d = 1 - a,
        f =
          (t.captured[a] ?? 0) +
          (this.view?.quanValue ?? 0) * l -
          (t.borrowed[a] ?? 0) +
          (t.borrowed[d] ?? 0),
        { portrait: p } = this.layout;
      (c.add(
        this.add
          .text(...this.vec(r * 2.45, 0), `${f} điểm`, Y)
          .setFontSize(i + 3)
          .setOrigin(p ? 0.5 : 0, p ? 1 : 0.5),
      ),
        this.trays.set(e, c));
    }
    renderHighlight() {
      let e = this.highlight.clear(),
        t = this.view,
        n = this.pickableAt(-1, -1, this.hoverCell) >= 0;
      if (
        (this.input.setDefaultCursor(n || this.selectedCell >= 0 ? `pointer` : `default`),
        !t || !this.shown)
      )
        return;
      let { cell: r } = this.layout;
      if (t.canPlay && !this.replaying)
        for (let n of h(t.bottomSeat)) {
          if (!(this.shown.cells[n] > 0)) continue;
          let [t, i] = this.cellCenter(n),
            a = n === this.selectedCell ? 0.22 : n === this.hoverCell ? 0.16 : 0.06;
          (e.fillStyle(K, a), e.fillRect(t - r / 2 + 3, i - r / 2 + 3, r - 6, r - 6));
        }
      if (!t.canPlay && !this.replaying && t.remoteCell >= 0) {
        let [n, i] = this.cellCenter(t.remoteCell);
        (e.fillStyle(K, 0.16),
          e.fillRect(n - r / 2 + 3, i - r / 2 + 3, r - 6, r - 6),
          e.lineStyle(Math.max(2, Math.round(r / 30)), 16765803, 1),
          e.strokeRect(n - r / 2 + 3, i - r / 2 + 3, r - 6, r - 6));
      }
      if (this.selectedCell >= 0 && t.canPlay && !this.replaying) {
        let [t, n] = this.cellCenter(this.selectedCell);
        (e.lineStyle(Math.max(2, Math.round(r / 30)), 16765803, 1),
          e.strokeRect(t - r / 2 + 3, n - r / 2 + 3, r - 6, r - 6));
        for (let t of [-1, 1]) this.drawArrow(e, t);
      }
    }
    arrowAt(e) {
      let [t, n] = this.boardCenter(this.selectedCell);
      return this.pt(t + e * this.layout.cell * 0.62, n);
    }
    drawArrow(e, t) {
      let [n, r] = this.arrowAt(t),
        [i, a] = this.vec(t, 0),
        o = Math.max(this.layout.cell * 0.2, 13);
      (e.fillStyle(3088662, 0.9),
        e.fillCircle(n, r, o),
        e.lineStyle(2, 16765803, 1),
        e.strokeCircle(n, r, o),
        e.fillStyle(16765803, 1));
      let s = o * 0.55;
      e.fillTriangle(
        n + i * s,
        r + a * s,
        n - i * s * 0.7 - a * s,
        r - a * s * 0.7 + i * s,
        n - i * s * 0.7 + a * s,
        r - a * s * 0.7 - i * s,
      );
    }
    pickableAt(e, t, n = this.cellAt(e, t)) {
      let r = this.view;
      return !r?.canPlay || this.replaying || !this.shown || n < 0
        ? -1
        : g(n) === r.bottomSeat && (this.shown.cells[n] ?? 0) > 0
          ? n
          : -1;
    }
    click(e, t) {
      if (this.selectedCell >= 0)
        for (let n of [-1, 1]) {
          let [r, i] = this.arrowAt(n);
          if (Math.hypot(e - r, t - i) <= Math.max(this.layout.cell * 0.26, 22)) {
            let e = this.selectedCell;
            ((this.selectedCell = -1), this.renderHighlight(), this.handlers.onSow(e, n));
            return;
          }
        }
      let n = this.pickableAt(e, t),
        r = n === this.selectedCell ? -1 : n;
      (r !== this.selectedCell && this.handlers.onSelect(r),
        (this.selectedCell = r),
        this.renderHighlight());
    }
    async catchUp() {
      if (!this.replaying && this.view)
        for (;;) {
          let e = this.view,
            t = this.shown,
            n = g(e.lastCell);
          if (t && e.moveCount === this.shownMove + 1 && n && !b(t, n, e.lastCell) && !I()) {
            let r = f(t, n, e.lastCell, e.lastDirection, e);
            if (
              ((this.replaying = !0),
              (this.selectedCell = -1),
              this.renderHighlight(),
              await this.replay(n, r.events),
              (this.shown = Ae(r.position)),
              (this.shownMove += 1),
              (this.replaying = !1),
              this.handlers.onShown(this.shownMove),
              (this.cutReplay = !1),
              this.needsLayout)
            ) {
              ((this.needsLayout = !1), this.rebuild());
              return;
            }
            continue;
          }
          ((this.shown = Ae(e.position)),
            (this.shownMove = e.moveCount),
            this.handlers.onShown(this.shownMove),
            this.syncAll(),
            this.renderHighlight());
          return;
        }
    }
    tween(e) {
      return new Promise((t) => {
        this.tweens.add({ ...e, onComplete: () => t() });
      });
    }
    wait(e) {
      return new Promise((t) => this.time.delayedCall(e, t));
    }
    setHeld(e) {
      this.handCount.setText(e > 0 ? String(e) : ``).setVisible(e > 0);
    }
    async moveHand(e, t, n, r) {
      this.hand.setTexture(r ? `oaq-hand-closed` : `oaq-hand-open`);
      let [i, a] = this.vec(0, this.layout.cell * 0.18 * (this.hand.flipY ? -1 : 1));
      await this.tween({
        targets: this.hand,
        x: e + i,
        y: t + a,
        duration: n,
        ease: `Sine.easeInOut`,
      });
    }
    followHand = () => {
      let e = this.hand.width * this.hand.scaleX,
        t = this.hand.height * this.hand.scaleY,
        [n, r] = this.vec(e * 0.45, this.hand.flipY ? t * 0.35 : -t * 0.35);
      this.handCount.setPosition(this.hand.x + n, this.hand.y + r);
    };
    async hopHand(e, t, n) {
      this.hand.setTexture(`oaq-hand-closed`);
      let { handScale: r } = this.layout,
        [i, a] = this.vec(0, this.layout.cell * 0.18 * (this.hand.flipY ? -1 : 1));
      (this.tween({
        targets: this.hand,
        scale: r * 1.08,
        duration: n / 2,
        yoyo: !0,
        ease: `Sine.easeOut`,
      }),
        await this.tween({
          targets: this.hand,
          x: e + i,
          y: t + a,
          duration: n,
          ease: `Sine.easeInOut`,
        }));
    }
    async dropStone(e, t, n) {
      let { handScale: r } = this.layout;
      (await this.tween({
        targets: this.hand,
        scale: r * 0.9,
        duration: n(55),
        ease: `Quad.easeIn`,
      }),
        this.hand.setTexture(`oaq-hand-pinch`));
      let i = this.shown;
      ((i.cells[e] = (i.cells[e] ?? 0) + 1), this.syncCell(e), this.setHeld(t));
      let a = this.stones.get(e)?.at(-1);
      if (!a) return;
      let { x: o, y: s } = a,
        c = this.hand.scale;
      (a.setPosition(this.hand.x - 8 * c, this.hand.y - 7 * c),
        await this.tween({ targets: a, x: o, y: s, duration: n(70), ease: `Bounce.easeOut` }));
    }
    async gather(e, t) {
      let n = this.stones.get(e) ?? [],
        r = this.quanStones.get(e),
        i = r ? [...n, r] : n;
      i.length &&
        (await this.tween({
          targets: i,
          x: this.hand.x,
          y: this.hand.y,
          alpha: 0.2,
          duration: t,
          ease: `Quad.easeIn`,
        }));
    }
    async slam(e, t) {
      let [n, r] = this.cellCenter(e),
        { handScale: i, cell: a, pebbleScale: o } = this.layout;
      this.hand.setTexture(`oaq-hand-open`);
      let [s, c] = this.vec(0, a * 0.18 * (this.hand.flipY ? -1 : 1));
      (await this.tween({
        targets: this.hand,
        x: n + s,
        y: r + c,
        scale: i * 1.3,
        duration: t(240),
        ease: `Sine.easeOut`,
      }),
        await this.tween({
          targets: this.hand,
          scale: i * 0.9,
          duration: t(90),
          ease: `Quad.easeIn`,
        }));
      let l = [14929832, 12887418, 10979938, 15918796];
      (this.puffs.setConfig({
        emitting: !1,
        lifespan: { min: 450, max: 800 },
        speed: { min: a * 0.6, max: a * 1.2 },
        angle: { min: 0, max: 360 },
        scale: { start: o * 1.6, end: o * 3.2 },
        alpha: { start: 0.75, end: 0 },
        tint: l,
      }),
        this.puffs.explode(12, n, r),
        this.dust.setConfig({
          emitting: !1,
          lifespan: { min: 350, max: 700 },
          speed: { min: a * 1.1, max: a * 2.4 },
          angle: { min: 0, max: 360 },
          gravityY: a * 2,
          scale: { start: o * 1.8, end: o * 0.6 },
          alpha: { start: 1, end: 0 },
          tint: l,
        }),
        this.dust.explode(30, n, r),
        this.cameras.main.shake(110, 0.004),
        this.handlers.onEffect(`slam`),
        await this.tween({ targets: this.hand, scale: i, duration: t(110), ease: `Back.easeOut` }),
        await this.wait(t(110)));
    }
    async replay(e, t) {
      let n = this.shown,
        r = t.length > 45 ? 1.4 : 1,
        i = (e) => Math.round((e * p) / r),
        [a, o] = this.handHome(e);
      (this.hand
        .setFlipY(e !== this.view?.bottomSeat)
        .setAngle(this.turn)
        .setScale(this.layout.handScale)
        .setPosition(a, o)
        .setAlpha(1)
        .setVisible(!0),
        this.setHeld(0),
        this.events.on(`update`, this.followHand));
      let s = 0;
      for (let e of t) {
        if (this.cutReplay) break;
        switch (e.type) {
          case `pickup`: {
            let [t, r] = this.cellCenter(e.cell);
            (await this.moveHand(t, r, i(300), !1),
              await this.gather(e.cell, i(200)),
              (n.cells[e.cell] = 0),
              this.syncCell(e.cell),
              this.hand.setTexture(`oaq-hand-closed`),
              (s = e.count),
              this.setHeld(s),
              this.handlers.onEffect(`pickup`),
              await this.wait(i(60)));
            break;
          }
          case `sow`: {
            let [t, r] = this.cellCenter(e.cell);
            await this.hopHand(t, r, i(170));
            let a = (n.cells[e.cell] ?? 0) > 0 || this.quanStones.has(e.cell);
            (--s,
              await this.dropStone(e.cell, s, i),
              this.handlers.onEffect(a ? `drop` : `dropEarth`),
              await this.wait(i(35)),
              s > 0 && this.hand.setTexture(`oaq-hand-closed`),
              await this.tween({
                targets: this.hand,
                scale: this.layout.handScale,
                duration: i(55),
                ease: `Quad.easeOut`,
              }));
            break;
          }
          case `capture`: {
            await this.slam(e.empty, i);
            let [t, r] = this.cellCenter(e.cell);
            (await this.moveHand(t, r, i(180), !1),
              await this.gather(e.cell, i(160)),
              (n.cells[e.cell] = 0),
              e.quan && (n.quan[e.cell === 0 ? 0 : 1] = !1),
              this.syncCell(e.cell),
              this.hand.setTexture(`oaq-hand-closed`),
              this.setHeld(e.stones + (e.quan ? (this.view?.quanValue ?? 0) : 0)),
              this.handlers.onEffect(`capture`));
            let [a, o] = this.trayCenter(e.seat);
            await this.moveHand(a, o, i(200), !0);
            let c = y(e.seat);
            ((n.captured[c] = (n.captured[c] ?? 0) + e.stones),
              e.quan && (n.quanCaptured[c] = (n.quanCaptured[c] ?? 0) + 1),
              this.syncTray(e.seat),
              this.setHeld(s),
              this.hand.setTexture(`oaq-hand-open`),
              await this.wait(i(60)));
            break;
          }
          case `refill`: {
            let t = y(e.seat),
              r = y(_(e.seat)),
              a = h(e.seat),
              o = a.length - e.borrowed;
            ((n.captured[t] = (n.captured[t] ?? 0) - o),
              (n.captured[r] = (n.captured[r] ?? 0) - e.borrowed),
              (n.borrowed[t] = (n.borrowed[t] ?? 0) + e.borrowed));
            let [s, c] = this.trayCenter(e.seat);
            (await this.moveHand(s, c, i(200), !1),
              this.syncTray(`S`),
              this.syncTray(`N`),
              this.hand.setTexture(`oaq-hand-closed`),
              this.setHeld(a.length));
            for (let [e, t] of a.entries()) {
              let [r, o] = this.cellCenter(t);
              (await this.moveHand(r, o, i(140), !0),
                (n.cells[t] = (n.cells[t] ?? 0) + 1),
                this.syncCell(t),
                this.setHeld(a.length - e - 1),
                this.handlers.onEffect(`dropEarth`));
            }
            break;
          }
          case `sweep`: {
            let t = y(e.seat),
              [r, a] = this.trayCenter(e.seat),
              o = h(e.seat).flatMap((e) => this.stones.get(e) ?? []);
            o.length &&
              (this.handlers.onEffect(`capture`),
              await this.tween({
                targets: o,
                x: r,
                y: a,
                alpha: 0.2,
                duration: i(650),
                ease: `Quad.easeIn`,
              }));
            for (let t of h(e.seat)) ((n.cells[t] = 0), this.syncCell(t));
            ((n.captured[t] = (n.captured[t] ?? 0) + e.stones),
              this.syncTray(e.seat),
              await this.wait(i(150)));
            break;
          }
        }
      }
      (this.setHeld(0),
        this.hand.setTexture(`oaq-hand-open`),
        this.cutReplay ||
          (await this.tween({
            targets: this.hand,
            x: a,
            y: o,
            alpha: 0,
            duration: i(300),
            ease: `Sine.easeIn`,
          })),
        this.events.off(`update`, this.followHand),
        this.hand.setVisible(!1));
    }
  },
  Me = new WeakMap();
function Ne(e) {
  let t = Me.get(e);
  if (!t) {
    t = e.createBuffer(1, Math.round(e.sampleRate * 0.5), e.sampleRate);
    let n = t.getChannelData(0);
    for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
    Me.set(e, t);
  }
  return t;
}
function Z(e, t, { at: n, length: r, type: i, freq: a, q: o = 0.8, level: s }) {
  let c = e.createBufferSource();
  c.buffer = Ne(e);
  let l = e.createBiquadFilter();
  ((l.type = i), (l.frequency.value = a), (l.Q.value = o));
  let u = e.createGain();
  (u.gain.setValueAtTime(0, n),
    u.gain.linearRampToValueAtTime(s, n + 0.0015),
    u.gain.exponentialRampToValueAtTime(1e-4, n + r),
    c.connect(l).connect(u).connect(t),
    c.start(n, Math.random() * 0.4),
    c.stop(n + r + 0.02));
}
function Q(e, t, n, r, i, a, o) {
  let s = e.createOscillator();
  ((s.type = `sine`),
    s.frequency.setValueAtTime(r, n),
    s.frequency.exponentialRampToValueAtTime(i, n + a));
  let c = e.createGain();
  (c.gain.setValueAtTime(0, n),
    c.gain.linearRampToValueAtTime(o, n + 0.002),
    c.gain.exponentialRampToValueAtTime(1e-4, n + a),
    s.connect(c).connect(t),
    s.start(n),
    s.stop(n + a + 0.02));
}
var Pe = (e, t, { start: n, pitch: r }) => {
    (Z(e, t, { at: n, length: 0.05, type: `lowpass`, freq: 900 * r, level: 0.9 }),
      Z(e, t, { at: n, length: 0.02, type: `bandpass`, freq: 2600 * r, q: 1, level: 0.12 }),
      Q(e, t, n, 170 * r, 70 * r, 0.05, 0.45));
  },
  Fe = (e, t, { start: n, pitch: r }) => {
    (Z(e, t, { at: n, length: 0.04, type: `lowpass`, freq: 900 * r, level: 0.45 }),
      Z(e, t, { at: n, length: 0.014, type: `bandpass`, freq: 3800 * r, q: 4, level: 0.85 }),
      Z(e, t, {
        at: n + 0.028 + Math.random() * 0.02,
        length: 0.01,
        type: `bandpass`,
        freq: 4400 * r,
        q: 5,
        level: 0.3,
      }),
      Q(e, t, n, 150 * r, 70 * r, 0.035, 0.25));
  };
function Ie(e, t) {
  return (n, r, { start: i, pitch: a }) => {
    Z(n, r, { at: i, length: t + 0.04, type: `bandpass`, freq: 1700 * a, q: 0.7, level: 0.22 });
    for (let o = 0; o < e; o++)
      Z(n, r, {
        at: i + Math.random() * t,
        length: 0.008 + Math.random() * 0.008,
        type: `bandpass`,
        freq: (3e3 + Math.random() * 2e3) * a,
        q: 4,
        level: 0.2 + Math.random() * 0.35,
      });
  };
}
var Le = {
    dropEarth: Pe,
    drop: Fe,
    pickup: Ie(5, 0.07),
    slam: (e, t, { start: n, pitch: r }) => {
      (Z(e, t, { at: n, length: 0.16, type: `lowpass`, freq: 520 * r, q: 0.7, level: 1.2 }),
        Z(e, t, { at: n, length: 0.05, type: `bandpass`, freq: 1300 * r, q: 0.9, level: 0.35 }),
        Z(e, t, { at: n + 0.02, length: 0.12, type: `highpass`, freq: 3e3 * r, level: 0.06 }),
        Q(e, t, n, 115 * r, 45 * r, 0.18, 0.9));
    },
    capture: Ie(9, 0.12),
    win: F.win,
    lose: F.lose,
    draw: F.draw,
    turn: ce,
  },
  Re = 5,
  ze = { pickup: `select`, drop: `place`, dropEarth: `place`, slam: `heavy`, capture: `heavy` };
function Be(e, t) {
  let n = L(Le),
    r = (0, V.useCallback)(
      (e) => {
        (n(e, { volume: e === `slam` ? 0.9 : 0.75, pitchJitter: 0.1 }), M() && R(ze[e]));
      },
      [n],
    ),
    { matchStatus: i, winner: a, mySeat: o, roomId: s } = e,
    c = e.state !== void 0,
    l = (0, V.useRef)(null);
  (0, V.useEffect)(() => {
    if (!c || t) return;
    let e = l.current;
    if (
      ((l.current = { roomId: s, status: i }),
      !e || e.roomId !== s || e.status !== `playing` || (i !== `won` && i !== `draw`))
    )
      return;
    let r = i === `draw` ? `draw` : !o || a === o ? `win` : `lose`;
    (n(r, { volume: 0.5 }), M() && r !== `draw` && R(r === `win` ? `win` : `loss`));
  }, [i, o, n, t, s, c, a]);
  let u = c && e.isMyTurn && !t,
    d = (0, V.useRef)(u);
  return (
    (0, V.useEffect)(() => {
      (u && !d.current && n(`turn`, { volume: 0.6, category: `game` }), (d.current = u));
    }, [u, n]),
    le(u ? e.turnSecondsLeft : null, Re),
    r
  );
}
var Ve = {
    MATCH_NOT_PLAYING: `Ván đấu chưa bắt đầu.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật được giữa các ván.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng mới đổi được luật.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    NOT_YOUR_CELL: `Chỉ được bốc ô dân bên mình.`,
    EMPTY_CELL: `Ô này không còn dân.`,
  },
  $ = m();
function He() {
  let t = D({ gameId: `o-an-quan`, rejectionText: Ve }),
    { state: n, send: o, room: s } = t,
    c = (0, V.useCallback)((e) => s?.send(i, e), [s]),
    { cells: l, quan: u, captured: f, quanCaptured: p, borrowed: m } = n ?? {},
    h = (0, V.useMemo)(
      () =>
        l?.length === $.cells.length
          ? {
              cells: l,
              quan: u ?? $.quan,
              captured: f ?? $.captured,
              quanCaptured: p ?? $.quanCaptured,
              borrowed: m ?? $.borrowed,
            }
          : $,
      [m, f, l, u, p],
    ),
    g = (0, V.useCallback)((e, t) => o({ type: `SOW`, cell: e, direction: t }), [o]),
    _ = (0, V.useCallback)(() => o({ type: `RESIGN` }), [o]),
    v = (0, V.useCallback)((e) => o({ type: `UPDATE_SETTINGS`, settings: e }), [o]),
    y = n?.turnSeconds ?? a.turnSeconds,
    b = n?.quanNon ?? a.quanNon,
    x = n?.quanValue ?? a.quanValue,
    S = (0, V.useMemo)(() => ({ turnSeconds: y, quanNon: b, quanValue: x }), [b, x, y]),
    C = e(t.localPlayer?.seat),
    w = e(n?.currentPlayer),
    T = n?.turnSecondsLeft ?? -1;
  return {
    ...t,
    selection: n?.selection || null,
    sendSelection: c,
    settings: S,
    position: h,
    scores: d(h, x),
    mySeat: C,
    currentPlayer: w,
    isMyTurn: t.matchStatus === `playing` && C !== null && C === w,
    winner: e(n?.winner),
    endReason: r.find((e) => e === n?.endReason) ?? null,
    lastCell: n?.lastCell ?? -1,
    lastDirection: n?.lastDirection === -1 ? -1 : 1,
    moveCount: n?.moveCount ?? 0,
    turnSecondsLeft: T >= 0 && y > 0 ? Math.min(T, y) : null,
    sow: g,
    resign: _,
    updateSettings: v,
  };
}
var Ue = m(),
  We = (e) => new je(e),
  Ge = (t) => {
    let r = e(t);
    return r ? n[r] : t;
  };
function Ke(e) {
  if (e.isMyTurn) return `Lượt của bạn`;
  if (e.mySeat) return `Lượt đối thủ`;
  let t = e.players.find((t) => t.seat === e.currentPlayer);
  return t ? `Lượt của ${t.name}` : `Đang xem Ô ăn quan`;
}
function qe({ player: e, onHome: n }) {
  let r = He(),
    [i, a] = (0, V.useState)(-1),
    o = r.moveCount !== i,
    c = Be(r, o),
    { showCounts: l } = s(),
    { insets: d, topRef: f, bottomRef: p } = ae(),
    m = U(),
    h = (0, V.useMemo)(() => (m ? { ...d, side: 176 } : d), [d, m]),
    {
      showResult: g,
      showLobby: _,
      peeking: v,
      dismissResult: y,
      peek: b,
      showResultAgain: x,
    } = oe(r, { hold: o }),
    S = (0, V.useMemo)(() => ue(r), [r]),
    E = _ ? r : S,
    D = C(r.chat.messages),
    ne = _ ? null : D,
    O = g ? ve(r) : null,
    [k, A] = (0, V.useState)(-1);
  !r.isMyTurn && k !== -1 && A(-1);
  let N = de(r.isMyTurn && k >= 0 ? String(k) : null, r.isMyTurn, r.sendSelection, r.selection),
    P = N !== null && /^\d+$/.test(N) ? Number(N) : -1,
    F = r.mySeat ?? j(E, t),
    I = (r.matchStatus === `won` || r.matchStatus === `draw`) && _,
    L = (0, V.useMemo)(
      () => ({
        position: I ? Ue : r.position,
        moveCount: r.moveCount,
        lastCell: I ? -1 : r.lastCell,
        lastDirection: r.lastDirection,
        bottomSeat: F,
        canPlay: r.isMyTurn,
        remoteCell: P,
        quanNon: r.settings.quanNon,
        quanValue: r.settings.quanValue,
        showCounts: l,
        insets: h,
      }),
      [
        F,
        I,
        h,
        P,
        r.isMyTurn,
        r.lastCell,
        r.lastDirection,
        r.moveCount,
        r.position,
        r.settings.quanNon,
        r.settings.quanValue,
        l,
      ],
    ),
    { sow: z } = r,
    B = (0, V.useMemo)(
      () => ({
        onSow: (e, t) => {
          (A(-1), z(e, t));
        },
        onSelect: (e) => {
          (A(e), e >= 0 && M() && R(`select`));
        },
        onEffect: c,
        onShown: a,
      }),
      [c, z],
    );
  return (0, H.jsx)(T, {
    dockRoomButtons: !0,
    session: r,
    player: e,
    onHome: n,
    seatLabel: Ge,
    rosterInCanvas: !0,
    playStatus: Ke(r),
    settings: (0, H.jsx)(u, { session: r }),
    canvas: (0, H.jsxs)(`div`, {
      className: `oaq-theme oaq-stage${_ || O ? ` is-lobby` : ``}`,
      children: [
        (0, H.jsx)(ie, {
          createScene: We,
          handlers: B,
          view: L,
          size: Ce,
          className: `oaq-board`,
          label: `Bàn Ô ăn quan`,
        }),
        (0, H.jsxs)(`div`, {
          className: `oaq-overlays`,
          children: [
            (0, H.jsx)(_e, { session: E, replaying: o, bubbles: ne, hudRef: f }),
            O && (0, H.jsx)(w, { result: O, onNext: y, onViewBoard: b }),
            _ && (0, H.jsx)(re, { session: r, bubbles: D }),
            (0, H.jsx)(te, {
              dockRef: p,
              className: `oaq-bottom`,
              children: r.isSpectator
                ? (0, H.jsx)(ee, { session: r, onShowResult: v ? x : null })
                : (0, H.jsx)(pe, { session: r, onShowResult: v ? x : null }),
            }),
          ],
        }),
      ],
    }),
  });
}
export { qe as default };
