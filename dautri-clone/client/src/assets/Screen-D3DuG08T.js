import {
  B as e,
  Si as t,
  _i as n,
  bi as r,
  di as i,
  fi as a,
  gi as o,
  hi as s,
  li as c,
  pi as l,
  vi as u,
  xi as d,
  yi as f,
} from "./dist-BHXiPZMe.js";
import { M as p } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  E as m,
  S as h,
  T as g,
  i as _,
  n as v,
  o as y,
  r as ee,
  t as te,
  w as ne,
} from "./useGameSession-BmMjMxGP.js";
import { s as b } from "./ranked-CFpZhC6v.js";
import { t as re } from "./react-Cvdyeg_0.js";
import { t as x } from "./jsx-runtime-NZYk81nU.js";
import { i as S, n as C, r as w, t as T } from "./matchResult-htm9Q0XS.js";
import { b as E } from "./daoChinhArt-BWktG53T.js";
import { i as D, n as O, t as k } from "./battleshipArt-Co_XHiZq.js";
import { t as A } from "./native-D6ze-CHf.js";
import { At as j, at as M, en as N, gn as P, q as F, st as I, tt as L } from "./index-CZ_B3WAM.js";
import { t as ie } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as R } from "./phaser.esm-CTbIuaw5.js";
import { t as ae } from "./PhaserCanvas-Kxp5X29a.js";
import { t as oe } from "./useOverlayInsets-K-HKllx1.js";
import { t as se } from "./useResultPanel-DC9PQ5a_.js";
import { t as ce } from "./SeatAvatarButton-CyJy5GvZ.js";
/* empty css                 */ import { r as z, t as le } from "./useAwaySeconds-BYcLI_30.js";
import { t as B } from "./fonts-CL3vIUaA.js";
import { n as V } from "./boardFx-BKhpmnDw.js";
import { t as ue } from "./turnSound-DQ8asRmF.js";
import { t as de } from "./useCountdownTicks-wUqv8bi8.js";
import { t as fe } from "./finishedMatch-RHCyBnOf.js";
import { t as pe } from "./BsGuide-DZKLQ9uB.js";
var H = re();
function me(e) {
  return e === null ? `∞` : `${Math.floor(e / 60)}:${String(e % 60).padStart(2, `0`)}`;
}
function he(e, t) {
  return e.players.find((e) => e.seat === t) ?? null;
}
function U(e, t) {
  return he(e, t)?.name ?? `Đối thủ`;
}
var ge = { A: `Bắn trước`, B: `Bắn sau` },
  _e = l * 1e3,
  W = () => (N() ? 0 : _e),
  G = x();
function ve({ session: e, inLobby: t, bubbles: n, hudRef: r }) {
  let { currentPlayer: i, secondsLeft: o, phase: s } = e,
    c = e.matchStatus === `playing`,
    l = z(e.players, e.matchStatus),
    u = h(),
    d = (t, r) => {
      let a = he(e, t),
        d = a?.sessionId === e.sessionId,
        f = t === e.shownSeat ? e.mine : e.theirs,
        p = c && (s === `battle` ? i === t : !f.placed),
        m = a ? l[a.sessionId] : void 0,
        h = a ? u(a) : null;
      return (0, G.jsxs)(`div`, {
        className: `bs-player-slot seat-card-slot is-${r}${r === `right` ? ` seat-card-slot--end` : ``}`,
        children: [
          (0, G.jsxs)(`div`, {
            className: `bs-player-card is-${r}${p ? ` is-active` : ``}`,
            "data-empty": !a || void 0,
            "data-away": m !== void 0 || void 0,
            children: [
              a
                ? (0, G.jsx)(ce, {
                    name: a.name,
                    onOpen: h,
                    children: (0, G.jsx)(P, {
                      className: `bs-player-avatar`,
                      seed: a.avatar || a.sessionId,
                      fallback: a.name.slice(0, 1).toUpperCase(),
                    }),
                  })
                : (0, G.jsx)(`span`, { className: `bs-player-avatar`, "aria-hidden": `true` }),
              (0, G.jsxs)(`div`, {
                className: `bs-player-body`,
                children: [
                  (0, G.jsx)(`span`, {
                    className: `bs-player-name${d ? ` is-me` : ``}`,
                    title: a?.name,
                    children: a?.name ?? `Ghế trống`,
                  }),
                  e.ranked && w.ratings && a?.rating
                    ? (0, G.jsx)(`small`, {
                        className: `bs-player-rating`,
                        children: b(a.rating, a.rated ?? !0),
                      })
                    : null,
                  m !== void 0 &&
                    (0, G.jsx)(`span`, {
                      className: `bs-player-away`,
                      "data-waiting": m.waiting || void 0,
                      role: `status`,
                      children: le(m),
                    }),
                ],
              }),
              m === void 0 &&
                p &&
                o !== null &&
                (0, G.jsx)(`span`, {
                  className: `bs-player-clock`,
                  "data-urgent": o <= 5 || void 0,
                  children: me(o),
                }),
            ],
          }),
          a &&
            n?.[a.sessionId] &&
            (0, G.jsx)(
              `p`,
              {
                className: `seat-card-bubble`,
                "aria-live": `polite`,
                "aria-label": `${a.name}: ${n[a.sessionId]?.text}`,
                children: (0, G.jsx)(j, { text: n[a.sessionId]?.text ?? ``, big: !0 }),
              },
              n[a.sessionId]?.id,
            ),
        ],
      });
    };
  return (0, G.jsxs)(`div`, {
    ref: r,
    className: `bs-hud${t ? ` is-dimmed` : ``}`,
    children: [d(a[0], `left`), d(a[1], `right`)],
  });
}
var ye = { fill: !0, resolution: `device` },
  be = 10274532,
  xe = 7316428,
  Se = 2904692,
  Ce = 14702413,
  K = 14702413,
  we = 14214896,
  q = 15251504,
  Te = 2764598,
  Ee = 924198,
  De = 1977144,
  Oe = { fontFamily: B, fontSize: `14px`, fontStyle: `600`, color: `#a9c6dc`, ...V },
  ke = { fontFamily: B, fontSize: `14px`, fontStyle: `bold`, align: `center`, ...V },
  Ae = { fontFamily: B, fontSize: `17px`, fontStyle: `bold`, ...V },
  J = 10,
  Y = 14,
  je = 4,
  Me = 26,
  Ne = 16,
  Pe = 42,
  Fe = 12,
  Ie = 54,
  Le = 0.62,
  Re = 460,
  ze = 6,
  Be = 650,
  Ve = 600,
  He = 200,
  Ue = 260,
  We = 85,
  Ge = 1700,
  X = {
    water: 1,
    grid: 2,
    shadow: 3,
    ship: 4,
    mark: 5,
    flame: 6,
    smoke: 7,
    overlay: 8,
    particles: 9,
    text: 10,
    dim: 12,
  },
  Ke = { mine: `Hạm đội của bạn`, theirs: `Vùng biển đối thủ` },
  qe = 1 - 200 / _e,
  Je = {
    gridSize: 0,
    mode: `battle`,
    myShips: [],
    misplaced: new Set(),
    editing: !1,
    canLock: !1,
    myWaters: [],
    theirWaters: [],
    theirSunk: [],
    theirReveal: [],
    lastShot: null,
    canFire: !1,
    underFire: !1,
    status: null,
    tone: `info`,
    notice: null,
    insets: { top: 0, bottom: 0 },
    dimmed: !1,
  },
  Ye = (e, t) => `bs-${t ? `wreck` : `ship`}-${e}`,
  Xe = (e, t, n) => t >= e.x && n >= e.y && t <= e.x + e.w && n <= e.y + e.h,
  Ze = (e, t) => e.x === t.x && e.y === t.y && e.horizontal === t.horizontal,
  Qe = 9,
  $e = 26;
function et(e, t, n) {
  let r = e.insets.top + je + Me + Ne,
    i = Math.max(0, t - 20),
    a = e.gridSize || 1,
    o = (e, t, n) => {
      let r = Math.max(1, Math.floor(n / a));
      return { x: Math.round(e), y: Math.round(t), size: r * a, cell: r };
    };
  if (e.mode !== `battle`) {
    let t = Math.max(0, n - e.insets.bottom - r - J - Ie),
      a = Math.min(i, t, Re);
    return { mine: o(J + (i - a) / 2, r + (t - a) / 2, a), theirs: null };
  }
  let s = Math.max(0, n - e.insets.bottom - r - J);
  if (i > s * 1.6) {
    let e = $e,
      t = Math.min((i - Y) / 2, s - e, Re),
      n = J + (i - (t * 2 + Y)) / 2,
      a = r + e + (s - e - t) / 2;
    return { theirs: o(n, a, t), mine: o(n + t + Y, a, t) };
  }
  let c = $e,
    l = Math.min(i, (s - Y - 52) / 1.62, Re),
    u = l * Le,
    d = l + u + Y + 52,
    f = r + Math.max(0, (s - d) / 2) + c;
  return { theirs: o(J + (i - l) / 2, f, l), mine: o(J + (i - u) / 2, f + l + Y + c, u) };
}
function tt(e, t, n, r) {
  if (!e) return null;
  let i = Math.floor((t - e.x) / e.cell),
    a = Math.floor((n - e.y) / e.cell);
  return i >= 0 && a >= 0 && i < r && a < r ? { x: i, y: a } : null;
}
var nt = class extends R.Scene {
  view = Je;
  boards = { mine: null, theirs: null };
  isReady = !1;
  handlers;
  get calm() {
    return N();
  }
  ratio = 1;
  grid;
  layer;
  dim;
  water;
  emitters;
  sprites = [];
  spritesUsed = 0;
  theirLabel;
  myLabel;
  banner;
  bannerShown = null;
  shuffleLabel;
  lockLabel;
  hover = null;
  target = null;
  drag = null;
  pressedButton = null;
  fx = [];
  shells = [];
  held = { mine: null, theirs: null };
  pop = null;
  constructor(e) {
    (super(`BattleshipScene`), (this.handlers = e));
  }
  preload() {
    for (let e of O)
      (this.load.image(Ye(e, !1), k.ships[e].whole), this.load.image(Ye(e, !0), k.ships[e].wreck));
    (this.load.image(`bs-miss`, k.miss),
      this.load.image(`bs-crater`, k.crater),
      this.load.spritesheet(`bs-flame`, k.flame, { frameWidth: 16, frameHeight: 16 }),
      this.load.image(`bs-puff`, k.puff),
      this.load.image(`bs-spark`, k.spark),
      this.load.image(`bs-water`, k.water));
  }
  create() {
    let e = this.cameras.main;
    (e.setBackgroundColor(Ee),
      e.setOrigin(0, 0),
      (this.water = {
        theirs: this.add.tileSprite(0, 0, 1, 1, `bs-water`).setOrigin(0).setDepth(X.water),
        mine: this.add.tileSprite(0, 0, 1, 1, `bs-water`).setOrigin(0).setDepth(X.water),
      }));
    for (let e of this.textures.getTextureKeys())
      e.startsWith(`bs-`) && this.textures.get(e).setFilter(R.Textures.FilterMode.NEAREST);
    ((this.grid = this.add.graphics().setDepth(X.grid)),
      (this.layer = this.add.graphics().setDepth(X.overlay)),
      (this.dim = this.add.graphics().setDepth(X.dim)));
    let t = () => ({
      smoke: this.add.particles(0, 0, `bs-puff`, { emitting: !1 }).setDepth(X.particles),
      foam: this.add.particles(0, 0, `bs-puff`, { emitting: !1 }).setDepth(X.particles),
      fire: this.add.particles(0, 0, `bs-puff`, { emitting: !1 }).setDepth(X.particles),
      spray: this.add.particles(0, 0, `bs-puff`, { emitting: !1 }).setDepth(X.particles),
      sparks: this.add.particles(0, 0, `bs-spark`, { emitting: !1 }).setDepth(X.particles),
    });
    ((this.emitters = { theirs: t(), mine: t() }),
      (this.theirLabel = this.add
        .text(0, 0, Ke.theirs, Oe)
        .setOrigin(0.5, 1)
        .setDepth(X.text)
        .setVisible(!1)),
      (this.myLabel = this.add
        .text(0, 0, Ke.mine, Oe)
        .setOrigin(0.5, 1)
        .setDepth(X.text)
        .setVisible(!1)),
      (this.banner = this.add.text(0, 0, ``, ke).setOrigin(0.5).setDepth(X.text).setVisible(!1)),
      (this.shuffleLabel = this.add
        .text(0, 0, `Ngẫu nhiên`, Ae)
        .setOrigin(0.5)
        .setDepth(X.text)
        .setVisible(!1)),
      (this.lockLabel = this.add
        .text(0, 0, `Sẵn sàng`, Ae)
        .setOrigin(0.5)
        .setDepth(X.text)
        .setVisible(!1)),
      document.fonts?.load(`bold 16px ${B}`).then(() => {
        if (this.sys.isActive()) for (let e of this.texts()) e.updateText();
      }),
      this.input.on(`pointerdown`, (e) => this.press(e)),
      this.input.on(`pointermove`, (e) => this.moveTo(e)),
      this.input.on(`pointerup`, (e) => this.release(e)),
      this.input.on(`gameout`, () => {
        this.hover = null;
      }),
      this.scale.on(`resize`, () => this.rebuild()),
      (this.isReady = !0),
      this.rebuild());
  }
  update() {
    if (!this.isReady) return;
    let e = this.time.now;
    (this.landShells((t) => e >= t.start + t.fall), this.render());
  }
  setView(e) {
    let t = this.view;
    if (((this.view = e), this.isReady)) {
      if (
        (this.playNewShots(t, e),
        t.mode !== `battle` &&
          e.mode === `battle` &&
          t.gridSize === e.gridSize &&
          !e.dimmed &&
          this.kick(0, 0, !0),
        (e.theirWaters !== t.theirWaters || !e.canFire) && (this.target = null),
        (e.mode !== `placing` || !e.editing) && ((this.drag = null), (this.pressedButton = null)),
        e.gridSize !== t.gridSize ||
          e.mode !== t.mode ||
          e.insets.top !== t.insets.top ||
          e.insets.bottom !== t.insets.bottom)
      ) {
        this.rebuild();
        return;
      }
      (this.applyLabels(), this.refreshChrome());
    }
  }
  applyLabels() {
    let { mine: e, theirs: t } = this.view.labels ?? Ke;
    (this.myLabel.text !== e && this.myLabel.setText(e),
      this.theirLabel.text !== t && this.theirLabel.setText(t));
  }
  size() {
    return { width: this.scale.width / this.ratio, height: this.scale.height / this.ratio };
  }
  texts() {
    return [this.theirLabel, this.myLabel, this.banner, this.shuffleLabel, this.lockLabel];
  }
  rebuild() {
    ((this.ratio = 1 / (this.scale.zoom || 1)),
      this.cameras.main.setZoom(this.ratio).setScroll(0, 0));
    for (let e of this.texts()) e.setResolution(this.ratio);
    let { width: e, height: t } = this.size();
    this.boards = et(this.view, e, t);
    let { theirs: n, mine: r } = this.boards;
    (this.applyLabels(),
      this.theirLabel.setVisible(!!n),
      this.myLabel.setVisible(this.view.mode === `battle` && !!r),
      n && this.theirLabel.setPosition(n.x + n.size / 2, n.y - Qe),
      r && this.myLabel.setPosition(r.x + r.size / 2, r.y - Qe));
    for (let e of [`mine`, `theirs`]) {
      let t = this.boards[e];
      (this.water[e].setVisible(!!t),
        t &&
          (this.water[e]
            .setPosition(t.x, t.y)
            .setSize(t.size, t.size)
            .setTileScale(t.cell / 16),
          this.configureEmitters(e, t.cell)));
    }
    this.refreshChrome();
  }
  bannerText() {
    return this.view.notice
      ? this.view.notice
      : this.target && this.view.canFire
        ? `Chạm lần nữa để bắn!`
        : this.view.status;
  }
  bannerColors() {
    return this.view.notice
      ? { fill: K, text: `#ffffff` }
      : (this.target && this.view.canFire) || this.view.tone === `you`
        ? { fill: q, text: `#0e1a26` }
        : { fill: De, text: `#d7eaf7` };
  }
  bannerRect() {
    let { width: e } = this.size(),
      t = Math.min(e - 20, this.banner.displayWidth + 28),
      n = Math.max(Me, this.banner.displayHeight + 4);
    return { x: e / 2 - t / 2, y: this.view.insets.top + je, w: t, h: n };
  }
  refreshChrome() {
    let { view: e } = this,
      t = this.bannerText(),
      n = !!t && !e.dimmed;
    if (
      (this.banner.setVisible(n),
      t &&
        t !== this.bannerShown &&
        (this.banner.setText(t),
        this.banner.setWordWrapWidth(Math.max(120, this.size().width - 20 - 32)),
        this.calm ||
          (this.banner.setScale(1.14),
          this.tweens.add({
            targets: this.banner,
            scale: 1,
            duration: 180,
            ease: `Back.easeOut`,
          }))),
      (this.bannerShown = t),
      n)
    ) {
      let e = this.bannerColors(),
        t = this.bannerRect(),
        n = (V.padding.top - V.padding.bottom) / 2;
      this.banner.setColor(e.text).setPosition(t.x + t.w / 2, t.y + t.h / 2 - n);
    }
    let r = this.buttonRects(),
      i = !!r && !e.dimmed;
    (this.shuffleLabel.setVisible(i),
      this.lockLabel.setVisible(i),
      r &&
        (this.shuffleLabel.setPosition(
          r.shuffle.x + r.shuffle.w / 2,
          r.shuffle.y + r.shuffle.h / 2,
        ),
        this.lockLabel.setPosition(r.lock.x + r.lock.w / 2, r.lock.y + r.lock.h / 2),
        this.lockLabel.setColor(e.canLock ? `#0e1a26` : `#7d8da0`),
        this.shuffleLabel.setColor(`#ececf1`)));
  }
  buttonRects() {
    let e = this.boards.mine;
    if (!e || !this.view.editing || this.view.mode !== `placing`) return null;
    let t = Math.min(160, (e.size - 8) / 2),
      n = e.y + e.size + Fe,
      r = e.x + e.size / 2;
    return { shuffle: { x: r - 4 - t, y: n, w: t, h: Pe }, lock: { x: r + 4, y: n, w: t, h: Pe } };
  }
  press(e) {
    let { view: t } = this;
    if (!t.editing || t.mode !== `placing`) return;
    let { worldX: n, worldY: i } = e,
      a = this.buttonRects();
    if (a) {
      for (let e of [`shuffle`, `lock`])
        if (Xe(a[e], n, i)) {
          (e === `shuffle` || t.canLock) && (this.pressedButton = e);
          return;
        }
    }
    let o = tt(this.boards.mine, n, i, t.gridSize);
    if (o)
      for (let e = t.myShips.length - 1; e >= 0; e--) {
        let a = t.myShips[e];
        if (r(a).some((e) => e.x === o.x && e.y === o.y)) {
          this.drag = {
            index: e,
            offsetX: o.x - a.x,
            offsetY: o.y - a.y,
            startX: n,
            startY: i,
            moved: !1,
          };
          return;
        }
      }
  }
  moveTo(e) {
    let { view: t } = this,
      { worldX: n, worldY: r } = e,
      i = this.drag;
    if (i && e.isDown) {
      if (!i.moved && Math.hypot(n - i.startX, r - i.startY) < ze) return;
      i.moved = !0;
      let e = this.boards.mine;
      if (!e) return;
      let a = t.myShips[i.index];
      if (!a) return;
      let o = Math.floor((n - e.x) / e.cell),
        s = Math.floor((r - e.y) / e.cell);
      this.place(i.index, o - i.offsetX, s - i.offsetY, a.horizontal);
      return;
    }
    this.hover = t.canFire ? tt(this.boards.theirs, n, r, t.gridSize) : null;
  }
  release(e) {
    let { view: t } = this,
      { worldX: n, worldY: r } = e,
      i = this.pressedButton;
    if (((this.pressedButton = null), i)) {
      let e = this.buttonRects();
      e && Xe(e[i], n, r) && (i === `shuffle` ? this.handlers.onShuffle() : this.handlers.onLock());
      return;
    }
    let a = this.drag;
    if (((this.drag = null), a)) {
      let e = t.myShips[a.index];
      !a.moved && e
        ? (this.place(a.index, e.x, e.y, !e.horizontal), this.handlers.onCue(`turn`))
        : ((this.pop = { index: a.index, at: this.time.now }), this.handlers.onCue(`drop`));
      return;
    }
    if (!t.canFire) return;
    let o = tt(this.boards.theirs, n, r, t.gridSize);
    if (o && t.theirWaters[o.y * t.gridSize + o.x] === 0) {
      if (this.target?.x === o.x && this.target.y === o.y) {
        ((this.target = null), this.refreshChrome(), this.handlers.onFire(o.x, o.y));
        return;
      }
      ((this.target = o), this.refreshChrome(), this.handlers.onCue(`aim`));
    }
  }
  place(e, t, n, r) {
    let { view: i } = this,
      a = i.myShips[e];
    if (!a) return;
    let o = i.gridSize - (r ? a.length : 1),
      s = i.gridSize - (r ? 1 : a.length),
      c = R.Math.Clamp(t, 0, o),
      l = R.Math.Clamp(n, 0, s);
    (c !== a.x || l !== a.y || r !== a.horizontal) &&
      (r !== a.horizontal && (this.pop = { index: e, at: this.time.now }),
      this.handlers.onDraftChange(
        i.myShips.map((t, n) =>
          n === e ? { x: c, y: l, horizontal: r } : { x: t.x, y: t.y, horizontal: t.horizontal },
        ),
      ));
  }
  configureEmitters(e, t) {
    let n = this.emitters[e],
      r = t / this.textures.get(`bs-puff`).getSourceImage().width,
      i = t / this.textures.get(`bs-spark`).getSourceImage().width;
    (n.fire.setConfig({
      emitting: !1,
      lifespan: { min: 260, max: 520 },
      speed: { min: t * 0.3, max: t * 1.5 },
      angle: { min: 0, max: 360 },
      scale: { start: r * 0.55, end: r * 1.3 },
      alpha: { start: 1, end: 0 },
      color: [16774336, 16757575, 15224874, 5907476],
      colorEase: `Quad.easeOut`,
      blendMode: R.BlendModes.ADD,
    }),
      n.smoke.setConfig({
        emitting: !1,
        lifespan: { min: 900, max: 1500 },
        speed: { min: t * 0.15, max: t * 0.6 },
        angle: { min: 0, max: 360 },
        gravityY: -t * 0.7,
        scale: { start: r * 0.5, end: r * 1.5 },
        alpha: { start: 0.55, end: 0 },
        tint: [2501168, 3488579, 4870233],
      }),
      n.sparks.setConfig({
        emitting: !1,
        lifespan: { min: 350, max: 750 },
        speed: { min: t * 1.4, max: t * 3.4 },
        angle: { min: 0, max: 360 },
        gravityY: t * 4,
        scale: { start: i * 0.13, end: i * 0.03 },
        alpha: { start: 1, end: 0.2 },
        tint: [16777215, 16769162, 16753968],
        blendMode: R.BlendModes.ADD,
      }),
      n.spray.setConfig({
        emitting: !1,
        lifespan: { min: 450, max: 800 },
        speed: { min: t * 0.9, max: t * 2.1 },
        angle: { min: 205, max: 335 },
        gravityY: t * 6,
        scale: { start: r * 0.24, end: r * 0.1 },
        alpha: { start: 0.95, end: 0 },
        tint: [16777215, 14873339, 11853042],
      }),
      n.foam.setConfig({
        emitting: !1,
        lifespan: { min: 600, max: 950 },
        speed: { min: t * 0.08, max: t * 0.4 },
        angle: { min: 0, max: 360 },
        scale: { start: r * 0.35, end: r * 0.85 },
        alpha: { start: 0.55, end: 0 },
        tint: 15267067,
      }));
  }
  playNewShots(e, t) {
    if (!e.gridSize || e.gridSize !== t.gridSize) {
      ((this.shells = []), (this.held = { mine: null, theirs: null }));
      return;
    }
    for (let n of [`mine`, `theirs`]) {
      let r = n === `mine` ? e.myWaters : e.theirWaters,
        i = n === `mine` ? t.myWaters : t.theirWaters;
      r.length !== 0 &&
        r.length === i.length &&
        i.forEach((t, i) => {
          r[i] === 0 && t !== 0 && this.shotFired(n, i, t, e);
        });
    }
  }
  cellCenter(e, t) {
    let n = this.boards[e];
    if (!n) return null;
    let r = this.view.gridSize;
    return {
      x: n.x + ((t % r) + 0.5) * n.cell,
      y: n.y + (Math.floor(t / r) + 0.5) * n.cell,
      cell: n.cell,
    };
  }
  shotFired(e, t, n, r) {
    let i = W();
    if (!i) {
      this.shotLanded(e, t, n);
      return;
    }
    (this.landShells((t) => t.side === e),
      (this.held[e] = r),
      this.shells.push({ side: e, index: t, state: n, start: this.time.now, fall: i }));
  }
  landShells(e) {
    let t = this.shells.filter(e);
    if (t.length !== 0) {
      this.shells = this.shells.filter((e) => !t.includes(e));
      for (let e of t)
        (this.shells.some((t) => t.side === e.side) || (this.held[e.side] = null),
          this.shotLanded(e.side, e.index, e.state));
    }
  }
  shotLanded(e, t, n) {
    let i = this.time.now;
    if (n === 1) {
      this.fx.push({ kind: `splash`, side: e, index: t, start: i, fired: !1 });
      return;
    }
    if (n !== 3) {
      (this.fx.push({ kind: `boom`, side: e, index: t, start: i, power: 1, fired: !1 }),
        this.kick(e === `mine` ? 0.003 : 0.0015, 120, !1, e === `mine`));
      return;
    }
    let a = this.view.gridSize,
      o = (e === `mine` ? this.view.myShips : this.view.theirSunk).find((e) =>
        r(e).some((e) => e.y * a + e.x === t),
      );
    ((o ? r(o).map((e) => e.y * a + e.x) : [t]).forEach((t, n) => {
      this.fx.push({ kind: `boom`, side: e, index: t, start: i + n * 90, power: 1.4, fired: !1 });
    }),
      this.kick(e === `mine` ? 0.006 : 0.004, 260, !0, !0));
  }
  kick(e, t, n, r = !1) {
    this.calm ||
      (e > 0 && this.cameras.main.shake(t, e),
      n
        ? this.cameras.main.flash(r ? 220 : 160, 255, r ? 90 : 210, r ? 70 : 90)
        : r && this.cameras.main.flash(120, 224, 87, 77));
  }
  drawEffects(e) {
    let { layer: t } = this;
    this.fx = this.fx.filter((t) => e - t.start < (t.kind === `splash` ? Be : Ve));
    for (let n of this.fx) {
      if (e < n.start) continue;
      let r = this.cellCenter(n.side, n.index);
      if (!r) continue;
      let { x: i, y: a, cell: o } = r,
        s = this.emitters[n.side];
      if (
        (n.fired ||
          ((n.fired = !0),
          !this.calm && n.kind === `splash`
            ? (s.spray.explode(16, i, a), s.foam.explode(6, i, a))
            : !this.calm &&
              n.kind === `boom` &&
              (s.smoke.explode(Math.round(6 * n.power), i, a),
              s.fire.explode(Math.round(14 * n.power), i, a),
              s.sparks.explode(Math.round(12 * n.power), i, a))),
        n.kind === `splash`)
      ) {
        let r = (e - n.start) / Be;
        for (let e of [0, 0.22]) {
          let n = (r - e) / (1 - e);
          n <= 0 ||
            t
              .lineStyle(Math.max(1.5, o * 0.045), we, (1 - n) * 0.8)
              .strokeCircle(i, a, o * (0.12 + 0.75 * (1 - (1 - n) ** 2)));
        }
        continue;
      }
      let c = (e - n.start) / Ve,
        l = 1 - (1 - c) ** 3,
        u = o / 2;
      (c < 0.16 && t.fillStyle(16774876, (1 - c / 0.16) * 0.8).fillRect(i - u, a - u, o, o),
        t
          .lineStyle(Math.max(2, o * 0.06 * (1 - c)), 16769696, (1 - c) * 0.75)
          .strokeCircle(i, a, o * n.power * (0.2 + 0.9 * l)));
    }
  }
  drawShells(e) {
    let { layer: t } = this;
    for (let n of this.shells) {
      let r = this.cellCenter(n.side, n.index);
      if (!r) continue;
      let { x: i, y: a, cell: o } = r,
        s = R.Math.Clamp((e - n.start) / n.fall, 0, 1),
        c = Math.floor((e - n.start) / 150);
      if (c < 4 && c % 2 == 0) {
        let e = o * 0.36;
        (t.fillStyle(K, 0.2).fillRect(i - o / 2, a - o / 2, o, o),
          t.lineStyle(Math.max(2, o * 0.06), K, 1).strokeCircle(i, a, e),
          t
            .lineBetween(i - e * 1.45, a, i - e * 0.45, a)
            .lineBetween(i + e * 0.45, a, i + e * 1.45, a),
          t
            .lineBetween(i, a - e * 1.45, i, a - e * 0.45)
            .lineBetween(i, a + e * 0.45, i, a + e * 1.45));
      }
      let l = (s - qe) / (1 - qe);
      if (l <= 0) continue;
      let u = a - o * 8 * (1 - l),
        d = o * 0.55,
        f = Math.max(3, o * 0.14);
      (t.lineStyle(Math.max(2, o * 0.1), 16757575, 0.5).lineBetween(i, u - d - o * 2.2, i, u - d),
        t.lineStyle(Math.max(2, o * 0.05), 16773832, 0.9).lineBetween(i, u - d - o * 0.9, i, u - d),
        t.fillStyle(14212579, 1).fillRect(i - f / 2, u - d, f, d * 0.8),
        t.fillStyle(K, 1).fillTriangle(i - f / 2, u - d * 0.2, i + f / 2, u - d * 0.2, i, u),
        t
          .fillStyle(7042176, 1)
          .fillTriangle(i - f * 1.3, u - d, i - f / 2, u - d, i - f / 2, u - d * 0.65),
        t.fillTriangle(i + f * 1.3, u - d, i + f / 2, u - d, i + f / 2, u - d * 0.65));
    }
  }
  sprite(e, t, n) {
    let r = this.sprites[this.spritesUsed];
    return (
      r || ((r = this.add.image(0, 0, e)), this.sprites.push(r)),
      this.spritesUsed++,
      r.setTexture(e, n).setVisible(!0).setDepth(t).setAlpha(1).setAngle(0).setScale(1).clearTint()
    );
  }
  render() {
    let { view: e, layer: t } = this;
    (t.clear(), this.grid.clear(), this.dim.clear(), (this.spritesUsed = 0));
    let { mine: n, theirs: i } = this.boards;
    if (e.gridSize) {
      let t = this.time.now,
        a = { mine: this.held.mine ?? e, theirs: this.held.theirs ?? e };
      if ((i && this.drawWaters(`theirs`, i, t), n && this.drawWaters(`mine`, n, t), n)) {
        let i = e.gridSize,
          o = D(e.myShips);
        (e.myShips.forEach((s, c) => {
          let l = r(s).every((e) => a.mine.myWaters[e.y * i + e.x] === 3);
          this.drawShip(n, s, o[c], {
            index: c,
            wreck: l,
            bad: e.misplaced.has(c),
            alpha: 1,
            now: t,
          });
        }),
          this.drawShots(n, a.mine.myWaters, t, !0));
      }
      if (i) {
        let { theirReveal: e, theirSunk: n, theirWaters: r } = a.theirs,
          o = D(e);
        e.forEach((e, r) => {
          n.some((t) => Ze(t, e)) || this.drawShip(i, e, o[r], { alpha: 0.6, now: t });
        });
        let s = D(n);
        (n.forEach((n, r) => {
          let a = e.findIndex((e) => Ze(e, n)),
            c = a >= 0 ? o[a] : s[r];
          this.drawShip(i, n, c, { wreck: !0, alpha: 1, now: t });
        }),
          this.drawShots(i, r, t, !1),
          this.drawTargeting(i, t));
      }
      this.drawFrames(t);
      let { lastShot: o } = this.held.mine ?? this.held.theirs ?? e;
      if (o) {
        let e = o.onMine ? n : i;
        e && this.drawLastShot(e, o.index, t);
      }
      (this.drawEffects(t), this.drawShells(t), this.drawChrome(t));
    }
    for (let e = this.spritesUsed; e < this.sprites.length; e++) this.sprites[e].setVisible(!1);
    if (e.dimmed) {
      let { width: e, height: t } = this.size();
      this.dim.fillStyle(Ee, 0.7).fillRect(0, 0, e, t);
    }
  }
  drawWaters(e, t, n) {
    let { grid: r } = this,
      i = this.view.gridSize;
    if (!this.calm) {
      let t = Math.floor(n / Ue);
      this.water[e].setTilePosition(e === `mine` ? t : -t, Math.floor(t / 4));
    }
    r.fillStyle(0, 0.12);
    for (let e = 0; e < i; e++)
      for (let n = 0; n < i; n++)
        (n + e) % 2 == 0 && r.fillRect(t.x + n * t.cell, t.y + e * t.cell, t.cell, t.cell);
    r.lineStyle(1, be, 0.2);
    for (let e = 1; e < i; e++)
      (r.lineBetween(t.x + e * t.cell, t.y, t.x + e * t.cell, t.y + t.size),
        r.lineBetween(t.x, t.y + e * t.cell, t.x + t.size, t.y + e * t.cell));
  }
  drawFrames(e) {
    let { view: t, layer: n } = this,
      r = this.calm ? 1 : 0.5 + 0.5 * Math.sin(e * 0.005),
      { mine: i, theirs: a } = this.boards,
      o = (e, t) => {
        let i = t === null ? 2 : 3;
        (n.lineStyle(i, t ?? xe, t === null ? 0.9 : 0.65 + 0.35 * r),
          n.strokeRect(e.x - i / 2, e.y - i / 2, e.size + i, e.size + i));
      };
    (a && o(a, t.canFire ? q : null), i && o(i, t.underFire ? K : null));
  }
  drawShip(e, t, n, r) {
    let { cell: i } = e,
      { index: a, wreck: o = !1, bad: s = !1, alpha: c, now: l } = r,
      u = e === this.boards.mine && a !== void 0,
      d = u && this.drag?.moved === !0 && this.drag.index === a,
      f =
        1 +
        (u && this.pop?.index === a
          ? Math.sin(Math.min(1, (l - this.pop.at) / He) * Math.PI) * 0.06
          : 0) +
        (d ? 0.05 : 0),
      p = t.length * i,
      m = e.x + (t.x + (t.horizontal ? t.length / 2 : 0.5)) * i,
      h = e.y + (t.y + (t.horizontal ? 0.5 : t.length / 2)) * i,
      g = t.horizontal ? 0 : -90,
      _ = Ye(n, o),
      v = i * (d ? 0.16 : 0.06);
    this.sprite(_, X.shadow)
      .setPosition(m + v * 0.6, h + v)
      .setDisplaySize(p * f, i * f)
      .setAngle(g)
      .setTint(0)
      .setAlpha((o ? 0.25 : 0.38) * c);
    let y = this.sprite(_, X.ship)
      .setPosition(m, h)
      .setDisplaySize(p * f, i * f)
      .setAngle(g)
      .setAlpha(c);
    if (s) {
      y.setTint(16751248);
      let e = this.calm ? 0.6 : 0.5 + 0.5 * Math.sin(l * 0.01),
        n = (t.horizontal ? t.length : 1) * i,
        r = (t.horizontal ? 1 : t.length) * i;
      (this.layer
        .fillStyle(Ce, 0.14 + 0.1 * e)
        .fillRoundedRect(m - n / 2 + 2, h - r / 2 + 2, n - 4, r - 4, i * 0.25),
        this.layer
          .lineStyle(2, Ce, 0.6 + 0.4 * e)
          .strokeRoundedRect(m - n / 2 + 2, h - r / 2 + 2, n - 4, r - 4, i * 0.25));
    }
  }
  drawShots(e, t, n, r) {
    let i = this.view.gridSize,
      { cell: a } = e;
    t.forEach((t, o) => {
      if (t === 0) return;
      let s = e.x + ((o % i) + 0.5) * a,
        c = e.y + (Math.floor(o / i) + 0.5) * a;
      if (t === 1) {
        this.sprite(`bs-miss`, X.mark).setPosition(s, c).setDisplaySize(a, a);
        return;
      }
      if (
        (!r && t === 2 && this.grid.fillStyle(K, 0.22).fillRect(s - a / 2, c - a / 2, a, a),
        this.sprite(`bs-crater`, X.mark)
          .setPosition(s, c)
          .setDisplaySize(a, a)
          .setAlpha(t === 3 ? 0.85 : 1),
        t === 2)
      ) {
        let e = this.calm ? 0 : Math.floor(n / We + o * 3) % 8;
        this.sprite(`bs-flame`, X.flame, e)
          .setPosition(s, c - a * 0.25)
          .setDisplaySize(a, a);
      }
      this.drawSmoke(s, c, a, o, n, t === 3 ? 2 : 1);
    });
  }
  drawSmoke(e, t, n, r, i, a) {
    let o = a === 2 ? 0.5 : 0.32;
    for (let s = 0; s < a; s++) {
      let c = this.calm ? 0.35 + s * 0.3 : (i / Ge + r * 0.37 + s / a) % 1,
        l = n * (0.3 + 0.7 * c);
      this.sprite(`bs-puff`, X.smoke)
        .setPosition(e + c * n * 0.3 + Math.sin(c * 4 + r) * n * 0.06, t - n * 0.15 - c * n * 0.85)
        .setDisplaySize(l, l)
        .setTint(Te)
        .setAlpha(o * Math.sin(c * Math.PI));
    }
  }
  drawTargeting(e, t) {
    let { view: n, layer: r } = this;
    if (
      n.canFire &&
      (this.hover &&
        ((e) => n.theirWaters[e.y * n.gridSize + e.x] === 0)(this.hover) &&
        r
          .fillStyle(16777215, 0.14)
          .fillRect(e.x + this.hover.x * e.cell, e.y + this.hover.y * e.cell, e.cell, e.cell),
      this.target)
    ) {
      let n = e.x + (this.target.x + 0.5) * e.cell,
        i = e.y + (this.target.y + 0.5) * e.cell,
        a = this.calm ? 0.5 : 0.5 + 0.5 * Math.sin(t * 0.012),
        o = e.cell * (0.5 - 0.1 * a),
        s = e.cell * 0.22;
      (r.fillStyle(q, 0.18 + 0.14 * a).fillRect(n - e.cell / 2, i - e.cell / 2, e.cell, e.cell),
        r.lineStyle(3, q, 1));
      for (let [e, t] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ])
        (r.lineBetween(n + e * o, i + t * o, n + e * (o - s), i + t * o),
          r.lineBetween(n + e * o, i + t * o, n + e * o, i + t * (o - s)));
      let c = e.cell * 0.2;
      (r.lineStyle(2, 16777215, 0.95).strokeCircle(n, i, c),
        r.lineBetween(n - c * 1.5, i, n - c * 0.5, i).lineBetween(n + c * 0.5, i, n + c * 1.5, i),
        r.lineBetween(n, i - c * 1.5, n, i - c * 0.5).lineBetween(n, i + c * 0.5, n, i + c * 1.5),
        r.fillStyle(K, 1).fillCircle(n, i, Math.max(1.5, e.cell * 0.035)));
    }
  }
  drawLastShot(e, t, n) {
    let r = this.view.gridSize,
      { cell: i } = e,
      a = e.x + (t % r) * i,
      o = e.y + Math.floor(t / r) * i,
      s = this.calm ? 1 : 0.7 + 0.3 * Math.sin(n * 0.008),
      c = i * 0.28;
    this.layer.lineStyle(Math.max(2, i * 0.06), q, s);
    for (let [e, t, n, r] of [
      [a, o, 1, 1],
      [a + i, o, -1, 1],
      [a, o + i, 1, -1],
      [a + i, o + i, -1, -1],
    ])
      this.layer.lineBetween(e, t, e + n * c, t).lineBetween(e, t, e, t + r * c);
  }
  drawChrome(e) {
    let { view: t, layer: n } = this;
    if (t.dimmed) return;
    if (this.banner.visible) {
      let r = this.bannerRect(),
        i = this.bannerColors(),
        a = r.h / 2,
        o = t.tone === `you` || this.target ? 0.5 + 0.5 * Math.sin(e * 0.007) : 0;
      (n.fillStyle(0, 0.35).fillRoundedRect(r.x, r.y + 3, r.w, r.h, a),
        o &&
          n
            .fillStyle(i.fill, 0.18 + 0.14 * o)
            .fillRoundedRect(r.x - 4, r.y - 4, r.w + 8, r.h + 8, a + 4),
        n.fillStyle(i.fill, 1).fillRoundedRect(r.x, r.y, r.w, r.h, a),
        n.lineStyle(1, 16777215, 0.2).strokeRoundedRect(r.x, r.y, r.w, r.h, a));
    }
    let r = this.buttonRects();
    if (!r) return;
    let i = (e, t, i, a) => {
      let o = r[e],
        s = this.pressedButton === e ? 2 : 0;
      (n.fillStyle(0, 0.35).fillRoundedRect(o.x, o.y + 3, o.w, o.h, 10),
        n.fillStyle(t, a).fillRoundedRect(o.x, o.y + s, o.w, o.h, 10),
        n.lineStyle(2, i, a).strokeRoundedRect(o.x, o.y + s, o.w, o.h, 10));
    };
    if ((i(`shuffle`, De, xe, 1), t.canLock)) {
      let t = this.calm ? 0.5 : 0.5 + 0.5 * Math.sin(e * 0.008),
        a = r.lock;
      (n
        .fillStyle(13625077, 0.12 + 0.18 * t)
        .fillRoundedRect(a.x - 4, a.y - 4, a.w + 8, a.h + 8, 14),
        i(`lock`, 13625077, 16777215, 1));
    } else i(`lock`, De, Se, 0.7);
    let a = (e) => (this.pressedButton === e ? 2 : 0);
    ((this.shuffleLabel.y = r.shuffle.y + r.shuffle.h / 2 + a(`shuffle`)),
      (this.lockLabel.y = r.lock.y + r.lock.h / 2 + a(`lock`)));
  }
};
function rt(e) {
  let { matchStatus: t, winner: n, mySeat: r } = e,
    [i, a] = (0, H.useState)(t),
    [o, s] = (0, H.useState)(null);
  return (
    t !== i &&
      (a(t),
      i === `playing` && m(t)
        ? s({ id: (o?.id ?? 0) + 1, outcome: !r || n === r ? `win` : `lose` })
        : o && s(null)),
    o
  );
}
function it(e, t, n) {
  let r = n === `A` ? `B` : n === `B` ? `A` : null,
    i = (t) => (t ? U(e, t) : ``);
  switch (t) {
    case `fleet-sunk`:
      return [
        `Bạn đã đánh chìm hạm đội địch`,
        `Hạm đội của bạn đã bị đánh chìm`,
        `${i(n)} đã đánh chìm hạm đội của ${i(r)}`,
      ];
    case `forfeit`:
      return [`Đối thủ bỏ cuộc`, `Bạn đã bỏ cuộc`, (r && C(e, r, t)) || `${i(r)} bỏ cuộc`];
    case `timeout`:
      return [
        `Đối thủ hết giờ quá nhiều lượt`,
        `Bạn hết giờ quá nhiều lượt`,
        `${i(r)} hết giờ quá nhiều lượt`,
      ];
  }
}
function at(e) {
  let { winner: t, mySeat: n, endReason: r } = e,
    i = r ? it(e, r, t) : null,
    o = i ? (n ? (t && t !== n ? i[1] : i[0]) : i[2]) : void 0;
  return T({ session: e, seats: a, winner: t, mySeat: n, ...(o ? { reason: o } : {}) });
}
var ot = new WeakMap();
function st(e) {
  let t = ot.get(e);
  if (!t) {
    t = e.createBuffer(1, e.sampleRate, e.sampleRate);
    let n = t.getChannelData(0);
    for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
    ot.set(e, t);
  }
  return t;
}
function Z(...e) {
  return (t, n, r) => e.forEach((e) => e(t, n, r));
}
function Q({ at: e = 0, length: t, from: n, peak: r, level: i }) {
  return (a, o, { start: s, pitch: c }) => {
    let l = s + e,
      u = a.createBufferSource();
    ((u.buffer = st(a)), (u.loop = !0));
    let d = a.createBiquadFilter();
    ((d.type = `lowpass`),
      (d.Q.value = 0.8),
      d.frequency.setValueAtTime(n * c, l),
      d.frequency.exponentialRampToValueAtTime(r * c, l + t * 0.35),
      d.frequency.exponentialRampToValueAtTime(n * c, l + t));
    let f = a.createGain();
    (f.gain.setValueAtTime(1e-4, l),
      f.gain.exponentialRampToValueAtTime(i, l + t * 0.3),
      f.gain.exponentialRampToValueAtTime(1e-4, l + t),
      u.connect(d).connect(f).connect(o),
      u.start(l, Math.random() * 0.5),
      u.stop(l + t + 0.05));
  };
}
function $({ at: e = 0, freq: t, length: n = 0.12, level: r }) {
  return (i, a, { start: o, pitch: s }) => {
    let c = o + e,
      l = i.createOscillator();
    ((l.type = `sine`),
      l.frequency.setValueAtTime(t * s, c),
      l.frequency.exponentialRampToValueAtTime(t * 2.2 * s, c + n));
    let u = i.createGain();
    (u.gain.setValueAtTime(0, c),
      u.gain.linearRampToValueAtTime(r, c + 0.008),
      u.gain.exponentialRampToValueAtTime(1e-4, c + n),
      l.connect(u).connect(a),
      l.start(c),
      l.stop(c + n + 0.02));
  };
}
function ct({ level: e }) {
  return Z(
    Q({ length: 0.12, from: 900, peak: 2600, level: e * 0.55 }),
    (t, n, { start: r, pitch: i }) => {
      let a = t.createOscillator();
      ((a.type = `sine`),
        a.frequency.setValueAtTime(240 * i, r),
        a.frequency.exponentialRampToValueAtTime(70 * i, r + 0.07),
        a.frequency.exponentialRampToValueAtTime(150 * i, r + 0.26));
      let o = t.createGain();
      (o.gain.setValueAtTime(0, r),
        o.gain.linearRampToValueAtTime(e, r + 0.006),
        o.gain.setValueAtTime(e, r + 0.06),
        o.gain.exponentialRampToValueAtTime(1e-4, r + 0.3),
        a.connect(o).connect(n),
        a.start(r),
        a.stop(r + 0.32));
    },
    Q({ at: 0.05, length: 0.4, from: 160, peak: 700, level: e * 0.25 }),
    $({ at: 0.24, freq: 190, length: 0.08, level: e * 0.3 }),
    $({ at: 0.36, freq: 260, length: 0.07, level: e * 0.2 }),
  );
}
function lt({ freq: e, level: t, attack: n = 0.01 }) {
  let r =
    (t, r, i) =>
    (a, o, { start: s, pitch: c }) => {
      let l = s + t,
        u = a.createOscillator();
      ((u.type = `sine`), (u.frequency.value = e * c));
      let d = a.createGain();
      (d.gain.setValueAtTime(0, l),
        d.gain.linearRampToValueAtTime(r, l + n),
        d.gain.exponentialRampToValueAtTime(1e-4, l + i),
        u.connect(d).connect(o),
        u.start(l),
        u.stop(l + i + 0.02));
    };
  return Z(r(0, t, 0.45), r(0.22, t * 0.3, 0.35));
}
function ut({ at: e = 0, freq: t, length: n, level: r }) {
  return (i, a, { start: o, pitch: s }) => {
    let c = o + e,
      l = i.createBiquadFilter();
    ((l.type = `lowpass`), (l.frequency.value = 520));
    let u = i.createGain();
    (u.gain.setValueAtTime(1e-4, c),
      u.gain.exponentialRampToValueAtTime(r, c + 0.08),
      u.gain.setValueAtTime(r, c + n * 0.7),
      u.gain.exponentialRampToValueAtTime(1e-4, c + n),
      l.connect(u).connect(a));
    for (let e of [1, 1.5]) {
      let r = i.createOscillator();
      ((r.type = `sawtooth`),
        (r.frequency.value = t * e * s),
        r.connect(l),
        r.start(c),
        r.stop(c + n + 0.05));
    }
  };
}
var dt = {
  lock: I(
    Array.from({ length: 2 }, (e, t) => ({
      freq: 880,
      at: (t * 2 * 150) / 1e3,
      length: 0.11,
      wave: `triangle`,
      level: 0.3,
    })),
  ),
  missile: I([
    {
      freq: 320,
      slideTo: 70,
      at: (_e - 200) / 1e3,
      length: 200 / 1e3,
      wave: `sawtooth`,
      level: 0.18,
    },
    { freq: 140, slideTo: 50, at: (_e - 200) / 1e3, length: 200 / 1e3, wave: `sine`, level: 0.45 },
  ]),
  miss: ct({ level: 0.6 }),
  hit: M.capture,
  sunk: I([
    { freq: 200, slideTo: 50, at: 0, length: 0.32, wave: `sawtooth`, level: 0.4 },
    { freq: 120, slideTo: 40, at: 0.05, length: 0.5, wave: `sine`, level: 0.5 },
    { freq: 1400, slideTo: 300, at: 0, length: 0.08, wave: `triangle`, level: 0.25 },
  ]),
  win: M.win,
  lose: M.lose,
  turn: ue,
  drop: Z(
    $({ freq: 110, length: 0.16, level: 0.55 }),
    Q({ length: 0.22, from: 180, peak: 900, level: 0.25 }),
  ),
  turnShip: Z(
    Q({ length: 0.26, from: 250, peak: 1400, level: 0.3 }),
    $({ at: 0.08, freq: 160, length: 0.1, level: 0.3 }),
  ),
  shuffle: Z(
    Q({ length: 0.75, from: 150, peak: 1200, level: 0.4 }),
    $({ at: 0.12, freq: 120, level: 0.25 }),
    $({ at: 0.24, freq: 170, level: 0.2 }),
    $({ at: 0.38, freq: 140, level: 0.22 }),
    $({ at: 0.52, freq: 200, level: 0.16 }),
  ),
  ready: Z(
    ut({ freq: 73, length: 0.7, level: 0.35 }),
    Q({ at: 0.05, length: 0.6, from: 150, peak: 600, level: 0.15 }),
  ),
  aim: lt({ freq: 440, level: 0.14, attack: 0.04 }),
  battle: Z(
    ut({ freq: 65, length: 0.5, level: 0.4 }),
    ut({ at: 0.65, freq: 65, length: 0.9, level: 0.4 }),
  ),
};
function ft(e, t = 0) {
  A() && (t > 0 ? window.setTimeout(() => L(e), t * 1e3) : L(e));
}
var pt = 0.45;
function mt(e) {
  let t = F(dt),
    n = (0, H.useRef)(null),
    {
      moveCount: r,
      roomId: i,
      matchStatus: a,
      winner: o,
      mySeat: s,
      shownSeat: c,
      lastShot: l,
      lastShotSeat: u,
      mine: d,
      theirs: f,
      phase: p,
    } = e,
    m = e.state !== void 0,
    h = d.sunk.length + f.sunk.length;
  (0, H.useEffect)(() => {
    if (!m) {
      n.current = null;
      return;
    }
    let e = n.current;
    if (((n.current = { roomId: i, moves: r, status: a, sunk: h, phase: p }), !e || e.roomId !== i))
      return;
    a === `playing` && e.phase === `placing` && p === `battle` && t(`battle`, { volume: 0.6 });
    let g = W() / 1e3;
    if (r > e.moves) {
      let n = u === c ? d.waters : f.waters,
        r = h > e.sunk ? `sunk` : n[l] === 1 ? `miss` : `hit`;
      (g && (t(`lock`, { volume: 0.45 }), t(`missile`, { volume: 0.5, pitchJitter: 0.05 })),
        t(r, { volume: 0.7, pitchJitter: 0.05, delay: g }),
        ft(r === `miss` ? `place` : `heavy`, g));
    }
    if (e.status === `playing` && (a === `won` || a === `draw`)) {
      let e = !s || o === s;
      (t(e ? `win` : `lose`, { volume: 0.5, delay: pt + g }), ft(e ? `win` : `loss`, pt + g));
    }
  }, [l, u, a, d.waters, r, s, p, t, i, c, h, m, f.waters, o]);
  let g = m && e.isMyTurn,
    _ = (0, H.useRef)(g);
  return (
    (0, H.useEffect)(() => {
      (g && !_.current && t(`turn`, { volume: 0.6, delay: 0.25 + W() / 1e3, category: `game` }),
        (_.current = g));
    }, [g, t]),
    de(g || e.editing ? e.secondsLeft : null, 5, 5),
    t
  );
}
var ht = {
    MATCH_NOT_PLAYING: `Ván đấu chưa bắt đầu.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật được giữa các ván.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng mới đổi được luật.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    WRONG_PHASE: `Chưa phải lúc này.`,
    ALREADY_PLACED: `Bạn đã xếp tàu xong rồi.`,
    BAD_FLEET: `Cách xếp tàu này không hợp lệ.`,
    ALREADY_FIRED: `Bạn đã bắn ô này rồi.`,
    OUT_OF_BOUNDS: `Ô này nằm ngoài lưới.`,
    RANKED_RULES: `${S} chơi theo luật cố định.`,
  },
  gt = [`fleet-sunk`, `forfeit`, `timeout`],
  _t = [],
  vt = [],
  yt = { waters: _t, sunk: vt, reveal: vt, placed: !1 };
function bt() {
  let r = te({ gameId: `battleship`, rejectionText: ht }),
    { room: l, state: u, send: p } = r,
    [m, h] = (0, H.useState)(null);
  (0, H.useEffect)(() => {
    if (!l) return;
    let t = l.onMessage(i, (e) => {
        h({ roomId: l.roomId, fleet: e.fleet });
      }),
      n = () => l.send(e, { type: `REQUEST_PRIVATE` });
    return (
      l.onReconnect(n),
      n(),
      () => {
        (t(), l.onReconnect.remove(n));
      }
    );
  }, [l]);
  let g = m && l && m.roomId === l.roomId ? m.fleet : null,
    _ = u?.gridSize ?? s.gridSize,
    v = u?.shootAgainOnHit ?? s.shootAgainOnHit,
    y = u?.allowTouching ?? s.allowTouching,
    ee = u?.turnSeconds ?? s.turnSeconds,
    ne = (0, H.useMemo)(
      () => ({ gridSize: _, shootAgainOnHit: v, allowTouching: y, turnSeconds: ee }),
      [y, _, v, ee],
    ),
    b = d(r.localPlayer?.seat),
    re = b === `A` ? `B` : b === `B` ? `A` : null,
    x = b ?? E(r, a),
    S = r.matchStatus === `playing`,
    C = u?.phase === `battle` ? `battle` : `placing`,
    w = d(u?.currentPlayer),
    T = (0, H.useMemo)(() => fe(r), [r]),
    D = (0, H.useCallback)(
      (e) => {
        let t = T.players.find((t) => t.seat === e),
          n = t ? T.state?.players[t.sessionId] : void 0;
        return n
          ? { waters: n.waters, sunk: o(n.sunk), reveal: o(n.reveal), placed: n.placed }
          : yt;
      },
      [T],
    ),
    O = (0, H.useMemo)(() => D(x), [x, D]),
    k = (0, H.useMemo)(() => D(x === `A` ? `B` : `A`), [x, D]),
    A = `${l?.roomId}:${u?.matchStartedAt}:${_}:${y}`,
    [j, M] = (0, H.useState)(null);
  S &&
    C === `placing` &&
    b !== null &&
    !O.placed &&
    j?.key !== A &&
    M({ key: A, ships: f({ gridSize: _, allowTouching: y }) });
  let N = j?.key === A ? j.ships : null,
    P = N ? t(N, _) : null,
    F = P !== null && n(P, { gridSize: _, allowTouching: y }),
    I = (0, H.useCallback)((e) => M({ key: A, ships: e }), [A]),
    L = (0, H.useCallback)(() => {
      M({ key: A, ships: f({ gridSize: _, allowTouching: y }) });
    }, [y, _, A]),
    ie = (0, H.useCallback)(() => {
      N && F && p({ type: `PLACE_FLEET`, fleet: N });
    }, [N, F, p]),
    R = (0, H.useCallback)((e, t) => p({ type: `FIRE`, x: e, y: t }), [p]),
    ae = (0, H.useCallback)((e) => p({ type: `UPDATE_SETTINGS`, settings: e }), [p]),
    oe = r.connectionStatus === `connected`,
    se = S && C === `placing` && b !== null && !O.placed && N !== null,
    ce = se ? (P ?? vt) : b ? (g ?? vt) : O.reveal.length > 0 ? O.reveal : O.sunk,
    z = S && C === `placing` && b !== null && O.placed;
  return {
    ...r,
    settings: ne,
    mySeat: b,
    opponentSeat: re,
    shownSeat: x,
    currentPlayer: w,
    phase: C,
    mine: O,
    theirs: k,
    myShips: ce,
    editing: se,
    waiting: z,
    draftValid: F,
    isMyTurn: S && C === `battle` && oe && b !== null && b === w,
    winner: d(u?.winner),
    endReason: gt.find((e) => e === u?.endReason) ?? null,
    lastShotSeat: d(u?.lastShotSeat),
    lastShot: u?.lastShot ?? -1,
    moveCount: u?.moveCount ?? 0,
    secondsLeft: u && u.secondsLeft >= 0 ? u.secondsLeft : null,
    shipCount: c[_].length,
    placingSeconds: 60,
    changeDraft: I,
    shuffleDraft: L,
    lockIn: ie,
    fire: R,
    updateSettings: ae,
  };
}
function xt(e) {
  let { moveCount: t, roomId: n, currentPlayer: r, isMyTurn: i, secondsLeft: a } = e,
    [o, s] = (0, H.useState)(null),
    c = (0, H.useRef)(null);
  return (
    (0, H.useEffect)(() => {
      let e = c.current;
      if (!e || e.roomId !== n || t <= e.moveCount) return;
      let r = W();
      if (!r) return;
      s({ roomId: n, move: t, turn: e.turn });
      let i = setTimeout(() => s(null), r);
      return () => clearTimeout(i);
    }, [t, n]),
    (0, H.useEffect)(() => {
      c.current = {
        roomId: n,
        moveCount: t,
        turn: { currentPlayer: r, isMyTurn: i, secondsLeft: a },
      };
    }),
    o && o.roomId === n && o.move === t
      ? { ...o.turn, landing: !0 }
      : { currentPlayer: r, isMyTurn: i, secondsLeft: a, landing: !1 }
  );
}
var St = (e) => new nt(e),
  Ct = 1200,
  wt = [],
  Tt = [];
function Et(e, t) {
  return e.isSpectator
    ? `Đang xem Bắn Tàu`
    : e.phase === `placing`
      ? `Xếp tàu, còn ${me(t.secondsLeft)}`
      : t.isMyTurn
        ? `Tới lượt bạn, còn ${me(t.secondsLeft)}`
        : `Lượt của ${t.currentPlayer ? U(e, t.currentPlayer) : `-`}`;
}
function Dt(e, t) {
  return e.editing
    ? { status: `Kéo để dời tàu, chạm để xoay`, tone: `you` }
    : e.waiting
      ? { status: `Chờ đối thủ xếp tàu...`, tone: `info` }
      : e.matchStatus === `playing`
        ? e.isSpectator
          ? e.phase === `placing`
            ? { status: `Hai bên đang xếp tàu...`, tone: `info` }
            : {
                status: t.currentPlayer ? `${U(e, t.currentPlayer)} đang ngắm...` : null,
                tone: `them`,
              }
          : e.mySeat === null
            ? { status: null, tone: `info` }
            : t.isMyTurn
              ? {
                  status: e.settings.shootAgainOnHit
                    ? `Lượt bạn: chạm ô để ngắm, trúng thì bắn tiếp`
                    : `Lượt bạn: chạm ô để ngắm`,
                  tone: `you`,
                }
              : {
                  status: t.currentPlayer ? `${U(e, t.currentPlayer)} đang ngắm...` : null,
                  tone: `them`,
                }
        : { status: null, tone: `info` };
}
function Ot({ player: e, onHome: t, onFindMatch: n }) {
  let r = bt(),
    i = xt(r),
    a = mt(r),
    { insets: o, topRef: s, bottomRef: c } = oe(),
    l = rt(r),
    {
      showResult: d,
      showLobby: f,
      peeking: m,
      covered: h,
      dismissResult: te,
      peek: b,
      showResultAgain: re,
    } = se(r, { delayMs: l ? Ct + W() : 0 }),
    x = (0, H.useMemo)(() => fe(r), [r]),
    S = f ? r : x,
    C = g(r.chat.messages),
    {
      settings: w,
      mine: T,
      theirs: E,
      myShips: D,
      mySeat: O,
      shownSeat: k,
      lastShot: A,
      lastShotSeat: j,
    } = r,
    M = (0, H.useMemo)(() => (r.editing ? u(D, w) : new Set()), [D, r.editing, w]),
    N = r.matchStatus === `playing`,
    P = N && r.phase === `placing` ? (r.editing ? `placing` : `waiting`) : `battle`,
    { status: F, tone: I } = Dt(r, i),
    L = N && r.phase === `battle` && (O === null ? i.currentPlayer !== k : !i.isMyTurn),
    R = i.isMyTurn && !i.landing,
    ce = r.isSpectator ? U(S, k) : null,
    z = r.isSpectator ? U(S, k === `A` ? `B` : `A`) : null,
    le = (0, H.useMemo)(
      () =>
        ce !== null && z !== null
          ? { mine: `Vùng biển của ${ce}`, theirs: `Vùng biển của ${z}` }
          : void 0,
      [z, ce],
    ),
    B = (r.matchStatus === `won` || r.matchStatus === `draw`) && f,
    V = (0, H.useMemo)(
      () => ({
        gridSize: w.gridSize,
        mode: P,
        myShips: B ? Tt : D,
        misplaced: M,
        editing: r.editing,
        canLock: r.draftValid,
        myWaters: B ? wt : T.waters,
        theirWaters: B ? wt : E.waters,
        theirSunk: B ? Tt : E.sunk,
        theirReveal: B ? Tt : E.reveal,
        lastShot: !B && A >= 0 && j ? { onMine: j === k, index: A } : null,
        canFire: R,
        underFire: L,
        status: F,
        tone: I,
        notice: r.feedback,
        insets: o,
        dimmed: h,
        ...(le ? { labels: le } : {}),
      }),
      [
        R,
        B,
        h,
        o,
        le,
        A,
        j,
        T.waters,
        M,
        P,
        D,
        k,
        r.draftValid,
        r.editing,
        r.feedback,
        w.gridSize,
        F,
        E.reveal,
        E.sunk,
        E.waters,
        I,
        L,
      ],
    ),
    ue = n
      ? () => {
          (r.leave(), n(`battleship`));
        }
      : void 0;
  return (0, G.jsx)(v, {
    dockRoomButtons: !0,
    session: r,
    player: e,
    onHome: t,
    ...(n ? { onFindMatch: n } : {}),
    rosterInCanvas: !0,
    playStatus: Et(r, i),
    seatLabel: (e) => (e === `A` || e === `B` ? ge[e] : e),
    settings: (0, G.jsx)(p, { session: r }),
    guide: (0, G.jsx)(pe, { settings: w }),
    canvas: (0, G.jsxs)(`div`, {
      className: `bs-theme bs-stage`,
      children: [
        (0, G.jsx)(ae, {
          createScene: St,
          handlers: {
            onFire: r.fire,
            onDraftChange: r.changeDraft,
            onShuffle: () => {
              (r.shuffleDraft(), a(`shuffle`, { volume: 0.6 }), ft(`place`));
            },
            onLock: () => {
              (r.lockIn(), a(`ready`, { volume: 0.6 }), ft(`place`));
            },
            onCue: (e) => {
              (a(e === `turn` ? `turnShip` : e, { volume: 0.55, pitchJitter: 0.06 }),
                ft(e === `drop` ? `place` : `select`));
            },
          },
          view: V,
          size: ye,
          pixelArt: !1,
          className: `bs-board`,
          label: `Vùng biển ${w.gridSize}×${w.gridSize}`,
        }),
        (0, G.jsxs)(`div`, {
          className: `bs-overlays`,
          children: [
            (0, G.jsx)(ve, {
              session: { ...S, ...i },
              inLobby: h,
              bubbles: f ? null : C,
              hudRef: s,
            }),
            d &&
              (0, G.jsx)(_, {
                result: at(r),
                onNext: te,
                onFindMatch: r.ranked ? ue : void 0,
                onViewBoard: b,
              }),
            f && (0, G.jsx)(ie, { session: r, bubbles: C, ...(ue ? { onFindMatch: ue } : {}) }),
            (0, G.jsx)(ne, {
              dockRef: c,
              className: `bs-bottom`,
              children: r.isSpectator
                ? (0, G.jsx)(ee, { session: r, onShowResult: m ? re : null })
                : m
                  ? (0, G.jsx)(`div`, {
                      children: (0, G.jsx)(y, { className: `bs-btn bs-btn--primary`, onClick: re }),
                    })
                  : null,
            }),
          ],
        }),
      ],
    }),
  });
}
export { Ot as default };
