import {
  B as e,
  Cn as t,
  Sn as n,
  V as r,
  dn as i,
  fn as a,
  gn as o,
  mn as s,
  pn as c,
  wn as l,
  xn as u,
  yn as d,
} from "./dist-BHXiPZMe.js";
import { S as f } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as p,
  T as m,
  i as h,
  n as g,
  o as _,
  r as v,
  t as y,
  w as b,
} from "./useGameSession-BmMjMxGP.js";
import { t as x } from "./react-Cvdyeg_0.js";
import { a as S, c as C } from "./Icon-CZ0agIQm.js";
import { t as w } from "./jsx-runtime-NZYk81nU.js";
import { n as T, t as E } from "./Modal-D1yP-8ds.js";
import { K as D, gn as O, nt as k, q as A, yt as j } from "./index-CZ_B3WAM.js";
import { t as M } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as N } from "./useOverlayInsets-K-HKllx1.js";
import { t as ee } from "./useResultPanel-DC9PQ5a_.js";
import { t as P } from "./TableSeatCard-0CEO3fIC.js";
import { r as F } from "./useAwaySeconds-BYcLI_30.js";
import { t as te } from "./turnSound-DQ8asRmF.js";
import { t as ne } from "./useCountdownTicks-wUqv8bi8.js";
import { c as I, d as L, n as R, r as z, s as B, u as V } from "./synthKit-BOeSF1tX.js";
/* empty css                    */ import { t as re } from "./musicLoop-DlZhHqWx.js";
import {
  S as ie,
  _ as ae,
  a as H,
  b as oe,
  c as U,
  d as W,
  f as se,
  g as G,
  h as K,
  i as ce,
  l as le,
  m as ue,
  n as de,
  o as q,
  p as fe,
  r as pe,
  s as me,
  t as he,
  u as J,
  v as ge,
  x as _e,
  y as ve,
} from "./VeDoanGuide-DRQlbNT3.js";
import { t as ye } from "./pencil-pixel-BAk12KOb.js";
var Y = x(),
  be = 1.5,
  xe = class {
    config = null;
    live = null;
    get drawing() {
      return this.live !== null;
    }
    down(e, t) {
      let n = this.config;
      n &&
        ((this.live = {
          id: n.newStrokeId(),
          color: n.color,
          size: n.size,
          count: 1,
          unsent: [e, t],
          lastX: e,
          lastY: t,
        }),
        n.drawLocal({
          kind: `stroke`,
          id: this.live.id,
          color: n.color,
          size: n.size,
          points: [e, t],
        }));
    }
    move(e, t) {
      let n = this.config,
        r = this.live;
      n &&
        r &&
        (Math.hypot(e - r.lastX, t - r.lastY) < be ||
          (r.count >= 4e3 &&
            (this.flush(),
            (r = this.live = { ...r, id: n.newStrokeId(), count: 1, unsent: [r.lastX, r.lastY] }),
            n.drawLocal({
              kind: `stroke`,
              id: r.id,
              color: r.color,
              size: r.size,
              points: [r.lastX, r.lastY],
            })),
          r.unsent.push(e, t),
          r.count++,
          (r.lastX = e),
          (r.lastY = t),
          n.drawLocal({ kind: `stroke`, id: r.id, color: r.color, size: r.size, points: [e, t] }),
          r.unsent.length >= 240 && this.flush()));
    }
    flush() {
      let e = this.live;
      e &&
        e.unsent.length !== 0 &&
        this.config &&
        (this.config.sendOp({
          kind: `stroke`,
          id: e.id,
          color: e.color,
          size: e.size,
          points: e.unsent,
        }),
        (e.unsent = []));
    }
    up() {
      (this.flush(), (this.live = null));
    }
    drop() {
      this.live = null;
    }
  },
  Se = 12,
  Ce = 16,
  we = 96,
  Te = (e, t) => [
    Math.min(a.width, Math.max(0, Math.round(e))),
    Math.min(a.height, Math.max(0, Math.round(t))),
  ];
function Ee(e, t, n, r, i) {
  if (t === r && n === i) return [];
  if (e === `line`) return [t, n, r, i];
  if (e === `rect`) return [t, n, r, n, r, i, t, i, t, n];
  let a = (t + r) / 2,
    o = (n + i) / 2,
    s = Math.abs(r - t) / 2,
    c = Math.abs(i - n) / 2,
    l = Math.PI * (3 * (s + c) - Math.sqrt((3 * s + c) * (s + 3 * c))),
    u = Math.min(we, Math.max(Ce, Math.round(l / Se))),
    d = [];
  for (let e = 0; e <= u; e++) {
    let t = (e / u) * Math.PI * 2,
      [n, r] = Te(a + s * Math.cos(t), o + c * Math.sin(t));
    (d.length && d.at(-2) === n && d.at(-1) === r) || d.push(n, r);
  }
  return d;
}
var De = 300,
  Oe = {
    now: () => performance.now(),
    frame: (e) => requestAnimationFrame(e),
    cancel: (e) => cancelAnimationFrame(e),
    hidden: () => document.hidden,
  },
  ke = class {
    queue = [];
    lastEnd = 0;
    lastArrival = -1 / 0;
    handle = null;
    picture;
    clock;
    constructor(e, t = Oe) {
      ((this.picture = e), (this.clock = t));
    }
    receive(e, t) {
      this.turnTo(e);
      let n = this.clock.now();
      (this.clock.hidden() || this.lastEnd - n > De) && this.flush();
      let r = Math.min(100, n - this.lastArrival);
      this.lastArrival = n;
      for (let e of t) {
        if (this.clock.hidden()) {
          this.picture.apply(e);
          continue;
        }
        let t = Math.max(n, this.lastEnd),
          i = e.kind === `stroke` ? t + r : t;
        ((this.lastEnd = i), this.queue.push({ op: e, start: t, end: i, done: 0 }));
      }
      this.schedule();
    }
    turnTo(e) {
      this.picture.key !== e && (this.drop(), this.picture.turnTo(e));
    }
    replace(e, t) {
      (this.drop(), this.picture.replace(e, t));
    }
    flush() {
      (this.step(1 / 0), (this.lastEnd = 0));
    }
    dispose() {
      this.drop();
    }
    drop() {
      ((this.queue = []),
        (this.lastEnd = 0),
        this.handle !== null && this.clock.cancel(this.handle),
        (this.handle = null));
    }
    schedule() {
      this.handle === null &&
        this.queue.length !== 0 &&
        (this.handle = this.clock.frame(() => {
          ((this.handle = null), this.step(this.clock.now()), this.schedule());
        }));
    }
    step(e) {
      for (; this.queue.length > 0;) {
        let t = this.queue[0];
        if (t.start > e) return;
        let { op: n } = t;
        if (n.kind !== `stroke`) {
          (this.picture.apply(n), this.queue.shift());
          continue;
        }
        let r = n.points.length / 2,
          i = t.end <= e ? r : Math.ceil((r * (e - t.start)) / (t.end - t.start));
        if (
          (i > t.done &&
            (this.picture.apply({ ...n, points: n.points.slice(t.done * 2, i * 2) }), (t.done = i)),
          t.done < r)
        )
          return;
        this.queue.shift();
      }
    }
  },
  X = w(),
  Ae = 100,
  je = (e) => e !== `pen` && e !== `fill`;
function Me({
  picture: e,
  pen: t,
  canDraw: n,
  newStrokeId: r,
  drawLocal: i,
  sendOp: s,
  onShape: c,
  children: l,
  label: u,
}) {
  let d = (0, Y.useRef)(null),
    f = (0, Y.useRef)(null),
    p = (0, Y.useRef)(null),
    m = (0, Y.useRef)(null);
  ((0, Y.useLayoutEffect)(() => {
    let t = d.current;
    if (!t) return;
    let n = () => {
      let n = Math.min(3, window.devicePixelRatio || 1),
        r = Math.max(1, Math.round(t.clientWidth * n)),
        i = Math.round((r * a.height) / a.width);
      for (let e of [t, f.current])
        e && (e.width !== r || e.height !== i) && ((e.width = r), (e.height = i));
      K(t, e.all);
    };
    if ((n(), typeof ResizeObserver > `u`)) return;
    let r = new ResizeObserver(n);
    return (r.observe(t), () => r.disconnect());
  }, [e]),
    (0, Y.useEffect)(
      () =>
        e.subscribe((t) => {
          let n = d.current;
          n &&
            (t.kind === `redraw`
              ? K(n, e.all)
              : G(n, t.stroke, t.stroke.points.length / 2 - t.added));
        }),
      [e],
    ));
  let h = (0, Y.useRef)(new xe());
  ((0, Y.useLayoutEffect)(() => {
    h.current.config = { color: t.color, size: t.size, newStrokeId: r, drawLocal: i, sendOp: s };
  }, [i, r, t.color, t.size, s]),
    (0, Y.useEffect)(() => {
      let e = window.setInterval(() => h.current.flush(), Ae);
      return () => window.clearInterval(e);
    }, []));
  let g = () => {
      let e = p.current;
      if (!e || !je(t.tool)) return null;
      let n = Ee(t.tool, e.x0, e.y0, e.x1, e.y1);
      return n.length ? { id: 0, color: t.color, size: t.size, points: n } : null;
    },
    _ = () => {
      let e = f.current,
        t = e?.getContext(`2d`);
      if (!e || !t) return;
      t.clearRect(0, 0, e.width, e.height);
      let n = g();
      n && G(e, n);
    },
    v = () => {
      ((p.current = null), _());
    };
  (0, Y.useEffect)(() => {
    if (n) return;
    (h.current.drop(), (m.current = null), (p.current = null));
    let e = f.current;
    e?.getContext(`2d`)?.clearRect(0, 0, e.width, e.height);
  }, [n]);
  let y = (0, Y.useRef)(null),
    b = (e) => {
      let r = y.current;
      if (!r) return;
      if (!n || e.pointerType === `touch`) {
        delete r.dataset.shown;
        return;
      }
      let i = e.currentTarget.getBoundingClientRect(),
        o = t.size * (i.width / a.width);
      (r.style.setProperty(`--vd-dot`, `${Math.max(8, Math.round(o))}px`),
        (r.style.transform = `translate(${e.clientX - i.left}px, ${e.clientY - i.top}px)`),
        (r.dataset.shown = ``));
    },
    x = () => {
      m.current === null && y.current && delete y.current.dataset.shown;
    },
    S = (e) => {
      let t = d.current.getBoundingClientRect(),
        n = Math.round(((e.clientX - t.left) / t.width) * a.width),
        r = Math.round(((e.clientY - t.top) / t.height) * a.height);
      return [Math.min(a.width, Math.max(0, n)), Math.min(a.height, Math.max(0, r))];
    },
    C = (a) => {
      if (n && a.button === 0 && (a.preventDefault(), m.current === null)) {
        if (t.tool === `fill`) {
          let [n, o] = S(a);
          if (!e.wouldFill(n, o, t.color)) return;
          let c = { kind: `fill`, id: r(), color: t.color, x: n, y: o };
          (i(c), s(c));
          return;
        }
        if (
          (a.currentTarget.setPointerCapture(a.pointerId), (m.current = a.pointerId), je(t.tool))
        ) {
          let [e, t] = S(a);
          p.current = { x0: e, y0: t, x1: e, y1: t };
          return;
        }
        h.current.down(...S(a));
      }
    },
    w = (e) => {
      if ((b(e), !n || e.pointerId !== m.current)) return;
      if (p.current) {
        (([p.current.x1, p.current.y1] = S(e)), _());
        return;
      }
      if (!h.current.drawing) return;
      let t = e.nativeEvent.getCoalescedEvents?.() ?? [];
      for (let n of t.length ? t : [e.nativeEvent]) h.current.move(...S(n));
    },
    T = (e) => {
      if (e.pointerId !== m.current) return;
      m.current = null;
      let t = g();
      if ((p.current && v(), t)) {
        let e = { kind: `stroke`, ...t, id: r() };
        (i(e), s(e), c?.());
        return;
      }
      h.current.up();
    };
  return (0, X.jsxs)(`div`, {
    className: `ve-doan-board`,
    "data-drawing": n || void 0,
    "data-tool": t.tool,
    children: [
      (0, X.jsx)(`canvas`, {
        ref: d,
        className: `ve-doan-canvas`,
        role: `img`,
        "aria-label": u,
        onPointerDown: C,
        onPointerMove: w,
        onPointerUp: T,
        onPointerCancel: (e) => {
          e.pointerId === m.current && ((m.current = null), v(), h.current.up());
        },
        onLostPointerCapture: (e) => {
          (T(e), x());
        },
        onPointerEnter: b,
        onPointerLeave: x,
      }),
      (0, X.jsx)(`canvas`, { ref: f, className: `ve-doan-preview`, "aria-hidden": `true` }),
      (0, X.jsxs)(`div`, {
        ref: y,
        className: `ve-doan-cursor`,
        "data-tool": t.tool === `fill` ? `fill` : `pen`,
        style: { "--vd-cursor-ink": o[t.color] },
        "aria-hidden": `true`,
        children: [
          (0, X.jsx)(`span`, { className: `ve-doan-cursor-dot` }),
          t.tool === `fill` &&
            (0, X.jsx)(`img`, {
              className: `ve-doan-cursor-bucket`,
              src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAApklEQVR4nGNgoBAwoguIi8r8x6fh5esnGHqI1oxNDSMpmrG5hAWmWTP/ACn6GRgmOvwHGcKIbDvMkOsTHYh2BSPMgPrGFoZV72zAEmFCR3BqklJSYXh27w5DY30N2AAmBgoBE8wpIBMJAXTb4QZQApiQOTC/TzjGRZTtIMCIrAgWnZpPZ2G1bd2aZRgpkQWXQmIBVgNArgClBbzpHhcAeYPUZE0RAAA5005Cyf4g/AAAAABJRU5ErkJggg==`,
              alt: ``,
            }),
        ],
      }),
      l,
    ],
  });
}
var Ne = [-2.5, 1.5, -1, 2.5, -2, 1, 2, -1.5],
  Pe = 240,
  Fe = 960;
function Ie({ picture: e, width: t, label: n }) {
  let r = (0, Y.useRef)(null);
  return (
    (0, Y.useLayoutEffect)(() => {
      let n = r.current;
      n && ((n.width = t), (n.height = Math.round((t * a.height) / a.width)), K(n, e.strokes));
    }, [e, t]),
    (0, X.jsx)(`canvas`, {
      ref: r,
      className: `ve-doan-print-canvas`,
      role: `img`,
      "aria-label": n,
    })
  );
}
function Le({ pictures: e, nameOf: t }) {
  let [n, r] = (0, Y.useState)(null),
    i = (e) => e.artist?.name ?? t(e.drawer);
  if (e.length === 0) return null;
  let a = n === null ? null : e[n],
    o = (t) => r((n) => (n === null ? null : (n + t + e.length) % e.length));
  return (0, X.jsxs)(X.Fragment, {
    children: [
      (0, X.jsx)(`p`, {
        className: `ve-doan-gallery-count`,
        children: e.length > 3 ? `${e.length} tranh của ván` : `Tranh của ván`,
      }),
      (0, X.jsx)(`ol`, {
        className: `ve-doan-gallery`,
        "aria-label": `Tranh của ván`,
        onWheel: (e) => {
          Math.abs(e.deltaX) < Math.abs(e.deltaY) && (e.currentTarget.scrollLeft += e.deltaY);
        },
        children: e.map((e, t) =>
          (0, X.jsx)(
            `li`,
            {
              style: { "--tilt": `${Ne[t % Ne.length]}deg`, "--i": t },
              children: (0, X.jsxs)(`button`, {
                type: `button`,
                className: `ve-doan-print`,
                onClick: () => r(t),
                children: [
                  (0, X.jsx)(Ie, { picture: e, width: Pe, label: `Tranh "${e.word}"` }),
                  (0, X.jsx)(`span`, { className: `ve-doan-print-word`, children: e.word }),
                  (0, X.jsx)(`span`, {
                    className: `ve-doan-print-by`,
                    style: { color: J(e.drawer) },
                    children: i(e),
                  }),
                ],
              }),
            },
            e.key,
          ),
        ),
      }),
      (0, X.jsx)(T, {
        open: a != null,
        onClose: () => r(null),
        label: `Xem tranh`,
        title: a ? `${a.word}` : ``,
        closeButton: !0,
        size: `lg`,
        footer:
          e.length > 1
            ? (0, X.jsxs)(`div`, {
                className: `ve-doan-print-steps`,
                children: [
                  (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `btn`,
                    onClick: () => o(-1),
                    children: `Tranh trước`,
                  }),
                  (0, X.jsxs)(`span`, { children: [(n ?? 0) + 1, `/`, e.length] }),
                  (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `btn`,
                    onClick: () => o(1),
                    children: `Tranh sau`,
                  }),
                ],
              })
            : void 0,
        children:
          a &&
          (0, X.jsxs)(`figure`, {
            className: `ve-doan-print-full`,
            children: [
              (0, X.jsx)(Ie, { picture: a, width: Fe, label: `Tranh "${a.word}" của ${i(a)}` }),
              (0, X.jsxs)(`figcaption`, {
                className: `ve-doan-print-artist`,
                style: { "--seat": J(a.drawer) },
                children: [
                  (0, X.jsx)(O, {
                    className: `ve-doan-print-avatar`,
                    seed: a.artist?.avatar ?? a.drawer,
                    fallback: i(a).charAt(0).toUpperCase() || `?`,
                  }),
                  (0, X.jsx)(`b`, { children: i(a) }),
                ],
              }),
            ],
          }),
      }),
    ],
  });
}
var Re = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAU0lEQVR4nGNgGGjAiEtCXFTmPzL/5esnWNUyEtKIDtANYsSlGV0hLjkmYmzB5wUUGwg5H5s6JgYKAdOAG0BSOGCTZ8KlkBgx6ickBjwGEUwHAwYAWQ4qSHnjb54AAAAASUVORK5CYII=`,
  ze = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAR0lEQVR4nGNgoBAwkqpBXFTmP4z98vUTRiZybNXMP0CeC8SRbIe5gIEUzegGjGoeNgHGCNMIEyApcTAwMMCTMnLypKsLKAYAaHMnKdyQCI8AAAAASUVORK5CYII=`;
function Be(e) {
  return e.phase === `draw` ? e.settings.drawSeconds : e.phase === `choose` ? 10 : 6;
}
var Ve = 12;
function He({ hint: e }) {
  let t = Array.from(e).length,
    n = t > Ve,
    r = [[]];
  for (let t of pe(e)) t.kind === `gap` ? r.push([]) : r.at(-1).push(t);
  return (0, X.jsx)(`span`, {
    className: `ve-doan-hint`,
    "data-wrap": n || void 0,
    style: { "--len": n ? Math.ceil(t / 2) : t },
    "aria-label": `Từ gồm ${ce(e)} chữ cái`,
    children: r.map((e, t) =>
      (0, X.jsx)(
        `span`,
        {
          className: `ve-doan-hint-word`,
          children: e.map((e, t) =>
            (0, X.jsx)(
              `b`,
              {
                className: `ve-doan-hint-cell`,
                "data-shown": e.char ? !0 : void 0,
                children: e.char,
              },
              t,
            ),
          ),
        },
        t,
      ),
    ),
  });
}
function Ue({ session: e }) {
  let { phase: t, hint: n, myWord: r, word: i, tier: a, secondsLeft: o, round: s, settings: c } = e,
    l = t === `reveal` || t === `over` ? i : r,
    u = o === null || e.matchStatus !== `playing`,
    d = u ? 1 : Math.min(1, (o ?? 0) / Be(e));
  return (0, X.jsxs)(`div`, {
    className: `ve-doan-top`,
    children: [
      (0, X.jsxs)(`span`, {
        className: `ve-doan-round`,
        children: [`Vòng `, Math.max(1, s), `/`, c.rounds],
      }),
      (0, X.jsx)(`div`, {
        className: `ve-doan-tape-slot`,
        children: (0, X.jsxs)(`div`, {
          className: `ve-doan-tape`,
          "aria-live": `polite`,
          children: [
            l
              ? (0, X.jsx)(
                  `span`,
                  {
                    className: `ve-doan-word-known`,
                    style: { "--len": Array.from(l).length },
                    children: l,
                  },
                  l,
                )
              : t === `draw` && n
                ? (0, X.jsx)(He, { hint: n })
                : (0, X.jsx)(`span`, {
                    className: `ve-doan-word-wait`,
                    children: t === `choose` ? `đang chọn từ…` : ``,
                  }),
            a &&
              t !== `choose` &&
              (0, X.jsx)(`span`, { className: `ve-doan-tier`, "data-tier": a, children: fe(a) }),
          ],
        }),
      }),
      (0, X.jsxs)(`span`, {
        className: `ve-doan-pencil`,
        style: { "--left": d },
        "data-idle": u || void 0,
        "data-urgent": (!u && (o ?? 99) <= 10) || void 0,
        role: `timer`,
        "aria-label": u ? `Không tính giờ` : `Còn ${o} giây`,
        children: [
          (0, X.jsx)(`i`, { className: `ve-doan-pencil-tip` }),
          (0, X.jsx)(`i`, {
            className: `ve-doan-pencil-body`,
            children: (0, X.jsx)(`b`, { children: u ? `` : `${o}s` }),
          }),
          (0, X.jsx)(`i`, { className: `ve-doan-pencil-end` }),
        ],
      }),
    ],
  });
}
function We({ session: e, bubbles: t }) {
  let n = F(e.players, e.matchStatus),
    r = e.state?.order ?? [],
    i = e.players
      .filter((t) => t.seat && e.state?.players?.[t.sessionId]?.inGame)
      .sort((e, t) => r.indexOf(e.seat) - r.indexOf(t.seat)),
    a = le(e),
    o = p();
  return (0, X.jsx)(`ol`, {
    className: `ve-doan-seats`,
    "aria-label": `Người chơi`,
    children: i.map((r) => {
      let i = e.state?.players?.[r.sessionId],
        s = e.matchStatus === `playing` && r.seat === e.drawer,
        c = e.phase === `reveal` ? (i?.gained ?? 0) : 0,
        l = a.get(r.seat ?? ``);
      return (0, X.jsxs)(
        `li`,
        {
          className: `ve-doan-seat`,
          "data-seat": r.seat,
          "data-guessed": i?.guessed || void 0,
          "data-left": r.left || void 0,
          children: [
            (0, X.jsx)(P, {
              player: r,
              isYou: r.sessionId === e.sessionId,
              active: s,
              color: J(r.seat ?? ``),
              detail: `${i?.score ?? 0} điểm`,
              bubble: t?.[r.sessionId] ?? null,
              awaySeconds: n[r.sessionId] ?? null,
              onOpen: o(r),
            }),
            (s || i?.guessed) &&
              (0, X.jsx)(`span`, {
                className: `ve-doan-seat-badge`,
                "data-kind": s ? `pen` : `check`,
                role: `img`,
                "aria-label": s ? `Đang vẽ` : `Đã đoán đúng`,
                children: (0, X.jsx)(S, {
                  src: s
                    ? `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAFhJREFUOI3VkjEOACAIA4v//3NdNEFFBCftSHJtCQBfiU16Jhl4AEUEAMoNnGpgwT39aHCCXYMIvDWIwqZBBsZ8BZJcdnTgJVk/ine6IWBXPZpsPlK49hOqnBM7+sxZ9wEAAAAASUVORK5CYII=`
                    : `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAMCAYAAABSgIzaAAAAQElEQVR42q3QMQ4AMAgCQOj//0wnl6YkVcpoDBclmpEkAFgYhl2pMheriSRfpNrLxbPRzfMb3S1OisXrF53+RdxmHCQCzBI5+gAAAABJRU5ErkJggg==`,
                  width: s ? 12 : 11,
                  height: s ? 12 : 9,
                  pixelated: !0,
                }),
              }),
            l &&
              (0, X.jsx)(
                `span`,
                {
                  className: `ve-doan-seat-rank`,
                  "data-rank": l,
                  role: `img`,
                  "aria-label": `Hạng ${l}`,
                  children: l,
                },
                `rank-${l}`,
              ),
            c > 0 &&
              (0, X.jsxs)(
                `span`,
                { className: `ve-doan-seat-gain`, children: [`+`, c] },
                `gain-${e.turn}`,
              ),
          ],
        },
        r.sessionId,
      );
    }),
  });
}
function Ge({ session: e, line: t }) {
  let n = (0, X.jsx)(`b`, { style: { color: J(t.seat) }, children: U(e, t.seat) });
  switch (t.kind) {
    case `turn`:
      return (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(S, { src: ye, width: 12, height: 12, pixelated: !0 }), ` `, n, ` vẽ`],
      });
    case `guess`:
      return (0, X.jsxs)(X.Fragment, { children: [n, `: `, t.text] });
    case `close`:
      return (0, X.jsxs)(X.Fragment, { children: [`"`, t.text, `" gần đúng rồi!`] });
    case `right`:
      return (0, X.jsxs)(X.Fragment, {
        children: [
          n,
          ` đoán đúng! `,
          (0, X.jsxs)(`span`, { className: `ve-doan-feed-points`, children: [`+`, t.points] }),
        ],
      });
    case `word`:
      return (0, X.jsxs)(X.Fragment, {
        children: [
          `Từ là `,
          (0, X.jsx)(`b`, { className: `ve-doan-feed-word`, children: t.text }),
          t.points > 0 && (0, X.jsxs)(X.Fragment, { children: [` (`, n, ` +`, t.points, `)`] }),
        ],
      });
    case `flagged`:
      return (0, X.jsxs)(X.Fragment, {
        children: [
          `Tranh bị ẩn. Từ là `,
          (0, X.jsx)(`b`, { className: `ve-doan-feed-word`, children: t.text }),
        ],
      });
    case `left`:
      return (0, X.jsxs)(X.Fragment, { children: [n, ` đã rời phòng`] });
    default:
      return null;
  }
}
var Ke = 12;
function qe({ session: e }) {
  let t = (0, Y.useRef)(null),
    n = (0, Y.useRef)(!0),
    r = e.feed.at(-1)?.id;
  return (
    (0, Y.useLayoutEffect)(() => {
      let e = t.current;
      (e && (e.scrollTop = e.scrollHeight), (n.current = !0));
    }, [r]),
    (0, Y.useEffect)(() => {
      let e = t.current;
      if (!e || typeof ResizeObserver > `u`) return;
      let r = new ResizeObserver(() => {
        n.current && (e.scrollTop = e.scrollHeight);
      });
      return (r.observe(e), () => r.disconnect());
    }, []),
    (0, X.jsx)(`ol`, {
      ref: t,
      className: `ve-doan-feed`,
      "aria-label": `Lượt đoán`,
      "aria-live": `polite`,
      onScroll: (e) => {
        let t = e.currentTarget;
        n.current = t.scrollHeight - t.scrollTop - t.clientHeight < Ke;
      },
      children: e.feed.map((t) =>
        (0, X.jsx)(
          `li`,
          {
            className: `ve-doan-feed-line`,
            "data-kind": t.kind,
            "data-mine": t.seat === e.mySeat || void 0,
            children: (0, X.jsx)(Ge, { session: e, line: t }),
          },
          t.id,
        ),
      ),
    })
  );
}
function Je({ session: e }) {
  let [t, n] = (0, Y.useState)(``),
    r = (0, Y.useRef)(null),
    { canGuess: i, turn: a } = e;
  (0, Y.useEffect)(() => {
    i && window.matchMedia?.(`(pointer: fine)`).matches && r.current?.focus({ preventScroll: !0 });
  }, [i, a]);
  let o = (r) => {
      r.preventDefault();
      let a = t.trim();
      a && i && (e.guess(a), n(``));
    },
    s = e.isSpectator
      ? `Người xem không đoán`
      : e.inGame
        ? e.guessed
          ? `Bạn đã đoán đúng, chờ mọi người`
          : e.phase === `choose`
            ? `${U(e, e.drawer)} đang chọn từ`
            : e.phase === `reveal`
              ? `Hết lượt`
              : ``
        : `Chờ ván sau để chơi`;
  return (0, X.jsxs)(`form`, {
    className: `ve-doan-guess`,
    onSubmit: o,
    children: [
      (0, X.jsx)(`input`, {
        ref: r,
        className: `ve-doan-guess-input`,
        value: t,
        onChange: (e) => n(e.target.value),
        maxLength: 40,
        disabled: !i,
        "aria-label": `Từ bạn đoán`,
        placeholder: i ? `Gõ từ bạn đoán…` : s,
        autoComplete: `off`,
        autoCorrect: `off`,
        autoCapitalize: `none`,
        spellCheck: !1,
        enterKeyHint: `send`,
        lang: `vi`,
      }),
      (0, X.jsx)(`button`, {
        type: `submit`,
        className: `btn btn--primary ve-doan-guess-send`,
        disabled: !i || !t.trim(),
        children: `Đoán`,
      }),
    ],
  });
}
var Ye = 0.6,
  Xe = 4,
  Ze = [
    { shape: `line`, icon: ze, label: `Đường thẳng` },
    { shape: `rect`, icon: ge, label: `Hình chữ nhật` },
    { shape: `ellipse`, icon: Re, label: `Hình tròn` },
  ],
  Qe = [1, 3, 9, 6, 5];
function $e({ className: e, current: t, disabled: n, onPick: r }) {
  return (0, X.jsx)(`div`, {
    className: e,
    role: `group`,
    "aria-label": `Màu nhanh`,
    children: Qe.map((e, i) =>
      (0, X.jsx)(
        `button`,
        {
          type: `button`,
          className: `ve-doan-quick-swatch`,
          "aria-pressed": t === e,
          "aria-label": `Màu ${e}`,
          disabled: n,
          style: { "--swatch": o[e], "--i": i },
          onClick: () => r(e),
        },
        e,
      ),
    ),
  });
}
function et({ label: e, width: t, color: n, onWidth: r, sound: i, children: a }) {
  let o = (0, Y.useRef)(t),
    s = (t - l.min) / (l.max - l.min);
  return (0, X.jsxs)(`div`, {
    className: `ve-doan-pop ve-doan-width`,
    role: `group`,
    "aria-label": e,
    children: [
      (0, X.jsx)(`span`, {
        className: `ve-doan-width-sample`,
        "aria-hidden": `true`,
        children: (0, X.jsx)(`i`, {
          style: { "--w": `${Math.max(2, Math.round(t * Ye))}px`, "--swatch": n },
        }),
      }),
      (0, X.jsx)(`input`, {
        type: `range`,
        className: `ve-doan-width-range`,
        min: l.min,
        max: l.max,
        step: 1,
        value: t,
        "aria-label": e,
        style: { "--fill": `${s * 100}%` },
        onChange: (e) => {
          let t = Number(e.target.value);
          (Math.abs(t - o.current) >= Xe &&
            ((o.current = t), i(`nib`, { rate: 1.3 - ((t - l.min) / (l.max - l.min)) * 0.6 })),
            r(t));
        },
      }),
      a,
    ],
  });
}
function tt({ count: e, color: t }) {
  return e > 0
    ? (0, X.jsx)(
        `i`,
        { className: `ve-doan-splat`, style: { "--splat": t }, "aria-hidden": `true` },
        e,
      )
    : null;
}
function nt({ session: e, pen: t, onPen: n, sound: r = () => void 0 }) {
  let [i, a] = (0, Y.useState)(null),
    s = (e) => {
      (i !== e && r(`flip`), a(i === e ? null : e));
    },
    c = (0, Y.useRef)(null);
  (0, Y.useEffect)(() => {
    if (!i) return;
    let e = (e) => {
      c.current?.contains(e.target) || a(null);
    };
    return (
      document.addEventListener(`pointerdown`, e),
      () => document.removeEventListener(`pointerdown`, e)
    );
  }, [i]);
  let [l, u] = (0, Y.useState)({ pen: 10, eraser: 30 }),
    [d, f] = (0, Y.useState)(!1),
    [p, m] = (0, Y.useState)({ dab: 0, undo: 0, clear: 0 }),
    h = (e) => m((t) => ({ ...t, [e]: t[e] + 1 })),
    g = t.tool === `pen` && t.color === 0,
    _ = t.tool === `fill`,
    v = t.tool === `pen` && !g,
    [y, b] = (0, Y.useState)(`rect`),
    x = t.tool !== `pen` && t.tool !== `fill`,
    S = Ze.find((e) => e.shape === y),
    [w, T] = (0, Y.useState)(1),
    D = (e, i) => {
      ((e.tool !== t.tool || e.color !== t.color) && r(`pick`, { rate: i }), n(e));
    },
    O = (e) => {
      (b(e), D({ ...t, tool: e, color: w, size: l.pen }, 1.05), a(null));
    },
    k = (e) => {
      (r(`dab`, { rate: 1 + e * 0.04 }),
        h(`dab`),
        T(e),
        n({ ...t, color: e, ...(g ? { size: l.pen } : {}) }),
        a(null));
    },
    A = (e, r) => {
      (u((t) => ({ ...t, [e]: r })), n({ ...t, size: r }));
    },
    j = (e) => {
      ((e === `pen` ? v : g) ||
        D({ ...t, tool: `pen`, color: e === `pen` ? w : 0, size: l[e] }, e === `pen` ? 1 : 0.9),
        s(e));
    },
    M = !e.canDraw;
  return (0, X.jsxs)(`div`, {
    ref: c,
    className: `ve-doan-tools`,
    role: `toolbar`,
    "aria-label": `Bút vẽ`,
    children: [
      (0, X.jsxs)(`div`, {
        className: `ve-doan-pick`,
        children: [
          (0, X.jsx)(`button`, {
            type: `button`,
            className: `ve-doan-tool ve-doan-color`,
            style: { "--swatch": o[w] },
            "aria-expanded": i === `color`,
            "aria-label": `Chọn màu`,
            disabled: M,
            onClick: () => s(`color`),
            children: (0, X.jsx)(tt, { count: p.dab, color: o[w] }),
          }),
          i === `color` &&
            (0, X.jsx)(`div`, {
              className: `ve-doan-pop ve-doan-palette`,
              role: `listbox`,
              "aria-label": `Màu`,
              children: o.map((e, t) =>
                t === 0
                  ? null
                  : (0, X.jsx)(
                      `button`,
                      {
                        type: `button`,
                        role: `option`,
                        "aria-selected": w === t,
                        "aria-label": `Màu ${t}`,
                        className: `ve-doan-swatch`,
                        style: { "--swatch": e, "--i": t },
                        onClick: () => k(t),
                      },
                      e,
                    ),
              ),
            }),
        ],
      }),
      (0, X.jsx)($e, { className: `ve-doan-quick`, current: g ? null : w, disabled: M, onPick: k }),
      (0, X.jsxs)(`div`, {
        className: `ve-doan-pick`,
        "data-group": `hand`,
        children: [
          (0, X.jsx)(`button`, {
            type: `button`,
            className: `ve-doan-tool`,
            "aria-pressed": v,
            "aria-expanded": i === `pen`,
            "aria-label": `Bút`,
            disabled: M,
            onClick: () => j(`pen`),
            children: (0, X.jsx)(C, { src: ve, size: 32 }),
          }),
          i === `pen` &&
            (0, X.jsx)(et, {
              label: `Cỡ bút`,
              width: l.pen,
              color: o[w],
              onWidth: (e) => A(`pen`, e),
              sound: r,
              children: (0, X.jsx)($e, {
                className: `ve-doan-width-colors`,
                current: w,
                onPick: k,
              }),
            }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: `ve-doan-pick`,
        children: [
          (0, X.jsx)(`button`, {
            type: `button`,
            className: `ve-doan-tool`,
            "aria-pressed": g,
            "aria-expanded": i === `eraser`,
            "aria-label": `Tẩy`,
            disabled: M,
            onClick: () => j(`eraser`),
            children: (0, X.jsx)(C, { src: _e, size: 32 }),
          }),
          i === `eraser` &&
            (0, X.jsx)(et, {
              label: `Cỡ tẩy`,
              width: l.eraser,
              color: o[0],
              onWidth: (e) => A(`eraser`, e),
              sound: r,
            }),
        ],
      }),
      (0, X.jsx)(`button`, {
        type: `button`,
        className: `ve-doan-tool`,
        "aria-pressed": _,
        "aria-label": `Đổ màu`,
        disabled: M,
        onClick: () => D({ ...t, tool: _ ? `pen` : `fill`, color: w, size: l.pen }, 1.12),
        children: (0, X.jsx)(C, { src: oe, size: 32 }),
      }),
      (0, X.jsxs)(`div`, {
        className: `ve-doan-pick`,
        children: [
          (0, X.jsx)(`button`, {
            type: `button`,
            className: `ve-doan-tool`,
            "aria-pressed": x,
            "aria-expanded": i === `shape`,
            "aria-label": `Vẽ hình: ${S.label.toLowerCase()}`,
            disabled: M,
            onClick: () => {
              (x || D({ ...t, tool: y, color: w, size: l.pen }, 1.05), s(`shape`));
            },
            children: (0, X.jsx)(C, { src: S.icon, size: 32 }),
          }),
          i === `shape` &&
            (0, X.jsx)(`div`, {
              className: `ve-doan-pop ve-doan-shapes`,
              role: `listbox`,
              "aria-label": `Hình`,
              children: Ze.map((e, t) =>
                (0, X.jsx)(
                  `button`,
                  {
                    type: `button`,
                    role: `option`,
                    "aria-selected": y === e.shape,
                    "aria-label": e.label,
                    className: `ve-doan-swatch ve-doan-shape`,
                    style: { "--i": t },
                    onClick: () => O(e.shape),
                    children: (0, X.jsx)(C, { src: e.icon, size: 32 }),
                  },
                  e.shape,
                ),
              ),
            }),
        ],
      }),
      (0, X.jsx)(`button`, {
        type: `button`,
        className: `ve-doan-tool`,
        "data-group": `undo`,
        "aria-label": `Hoàn tác`,
        disabled: M,
        onClick: () => {
          (h(`undo`), e.undo());
        },
        children: (0, X.jsx)(
          `span`,
          {
            className: `ve-doan-tool-icon`,
            "data-spin": p.undo > 0 || void 0,
            children: (0, X.jsx)(C, { src: ae, size: 32 }),
          },
          p.undo,
        ),
      }),
      (0, X.jsx)(`button`, {
        type: `button`,
        className: `ve-doan-tool`,
        "data-group": `clear`,
        "aria-label": `Xóa hết`,
        disabled: M,
        onClick: () => {
          (h(`clear`), r(`flip`), f(!0));
        },
        children: (0, X.jsx)(
          `span`,
          {
            className: `ve-doan-tool-icon`,
            "data-shake": p.clear > 0 || void 0,
            children: (0, X.jsx)(C, { src: ie, size: 32 }),
          },
          p.clear,
        ),
      }),
      (0, X.jsx)(E, {
        open: d && e.canDraw,
        message: `Xóa cả bức tranh?`,
        cancelLabel: `Thôi`,
        confirmLabel: `Xóa`,
        tone: `danger`,
        onCancel: () => f(!1),
        onConfirm: () => {
          (f(!1), e.clear());
        },
      }),
    ],
  });
}
var rt = 700;
function it({ session: e }) {
  let r = `${e.game}:${e.turn}`,
    i = e.phase === `choose` && e.matchStatus === `playing`,
    a = e.canChoose ? e.choices : null,
    [o, s] = (0, Y.useState)(null);
  i &&
    (o?.key !== r || o.choices !== a || o.drawer !== e.drawer) &&
    s({ key: r, drawer: e.drawer, choices: a });
  let [c, l] = (0, Y.useState)(null),
    d = !i && e.phase === `draw` && o?.key === r && c !== r ? o : null,
    f = d?.key ?? null;
  if (
    ((0, Y.useEffect)(() => {
      if (!f) return;
      let e = setTimeout(() => l(f), rt);
      return () => clearTimeout(e);
    }, [f]),
    !i && !d)
  )
    return null;
  let p = d?.drawer ?? e.drawer,
    m = (t) => (d && t === e.tier) || void 0,
    h = d ? d.choices : a;
  if (!h) {
    let t = e.players.find((e) => e.seat === p);
    return (0, X.jsxs)(`div`, {
      className: `ve-doan-cover`,
      "data-waiting": !0,
      "data-picked": d ? !0 : void 0,
      style: { "--seat": J(p) },
      children: [
        (0, X.jsxs)(`div`, {
          className: `ve-doan-wait`,
          "aria-hidden": `true`,
          children: [
            t &&
              (0, X.jsx)(O, {
                className: `ve-doan-wait-avatar`,
                seed: t.avatar,
                fallback: t.name.charAt(0).toUpperCase(),
              }),
            (0, X.jsx)(`div`, {
              className: `ve-doan-wait-cards`,
              children: u.map((e, t) =>
                (0, X.jsx)(
                  `span`,
                  {
                    className: `ve-doan-wait-card`,
                    "data-tier": e,
                    "data-picked": m(e),
                    style: { "--i": t },
                    children: `?`,
                  },
                  e,
                ),
              ),
            }),
          ],
        }),
        (0, X.jsxs)(`p`, {
          className: `ve-doan-cover-line`,
          children: [
            (0, X.jsx)(`b`, { style: { color: J(p) }, children: U(e, p) }),
            ` đang chọn từ…`,
          ],
        }),
      ],
    });
  }
  return (0, X.jsxs)(`div`, {
    className: `ve-doan-cover`,
    "data-choose": !0,
    "data-picked": d ? !0 : void 0,
    children: [
      (0, X.jsx)(`p`, { className: `ve-doan-cover-line`, children: `Chọn từ để vẽ` }),
      (0, X.jsx)(`div`, {
        className: `ve-doan-choices`,
        children: h.map((r, i) =>
          (0, X.jsxs)(
            `button`,
            {
              type: `button`,
              className: `ve-doan-choice`,
              "data-tier": r.tier,
              "data-picked": m(r.tier),
              onClick: d ? void 0 : () => e.choose(i),
              children: [
                (0, X.jsx)(`span`, { className: `ve-doan-choice-word`, children: r.word }),
                (0, X.jsxs)(`span`, {
                  className: `ve-doan-choice-tier`,
                  children: [t[r.tier], ` ×`, n[r.tier]],
                }),
              ],
            },
            r.word,
          ),
        ),
      }),
    ],
  });
}
var at = 1700;
function ot(e) {
  for (let t = e.feed.length - 1; t >= 0; t--) {
    let n = e.feed[t];
    if (n.kind === `right` && n.seat === e.mySeat) return n;
  }
  return null;
}
function st({ session: e }) {
  let t = ot(e),
    [n] = (0, Y.useState)(() => t?.id ?? null),
    [r, i] = (0, Y.useState)(null),
    a = t && t.id !== n && t.id !== r ? t : null,
    o = a?.id ?? null;
  return (
    (0, Y.useEffect)(() => {
      if (!o) return;
      let e = setTimeout(() => i(o), at);
      return () => clearTimeout(e);
    }, [o]),
    a
      ? (0, X.jsxs)(
          `div`,
          {
            className: `ve-doan-stamp`,
            "aria-hidden": `true`,
            children: [
              (0, X.jsx)(`span`, { className: `ve-doan-stamp-mark`, children: `Đúng!` }),
              a.points > 0 &&
                (0, X.jsxs)(`b`, { className: `ve-doan-stamp-points`, children: [`+`, a.points] }),
            ],
          },
          a.id,
        )
      : null
  );
}
var ct = 4e3;
function lt({ session: e }) {
  let t = e.drawRefused?.at ?? null,
    [n, r] = (0, Y.useState)(null);
  return (
    (0, Y.useEffect)(() => {
      if (t === null) return;
      let e = setTimeout(() => r(t), ct);
      return () => clearTimeout(e);
    }, [t]),
    t === null || n === t
      ? null
      : (0, X.jsx)(`p`, {
          className: `ve-doan-refused ve-doan-tape`,
          role: `status`,
          children: `Mọi người chưa thấy nét vừa vẽ. Thử xóa bảng rồi vẽ lại.`,
        })
  );
}
var ut = () => window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches ?? !1;
function dt(e, t) {
  let [n, r] = (0, Y.useState)(0),
    i = e > 0 && !ut();
  return (
    (0, Y.useEffect)(() => {
      if (!i) return;
      let n = performance.now() + t,
        a = requestAnimationFrame(function t(i) {
          let o = Math.min(1, Math.max(0, (i - n) / 500));
          (r(Math.round(e * (1 - (1 - o) ** 3))), o < 1 && (a = requestAnimationFrame(t)));
        });
      return () => cancelAnimationFrame(a);
    }, [i, t, e]),
    i ? n : e
  );
}
var ft = [-3, 2, -1.5, 3, -2, 1.5, 2.5, -2.5];
function pt({ card: e, index: t, count: n }) {
  let r = H(t, n),
    i = dt(e.gained, r),
    { player: a } = e;
  return (0, X.jsxs)(`li`, {
    className: `ve-doan-tally-card`,
    "data-scored": e.gained > 0 || void 0,
    "data-me": e.me || void 0,
    style: {
      "--seat": J(a.seat ?? ``),
      "--tilt": `${ft[t % ft.length]}deg`,
      "--lands": `${r}ms`,
      "--counted": `${r + 500}ms`,
    },
    children: [
      e.drawer &&
        (0, X.jsx)(`span`, {
          className: `ve-doan-tally-pen`,
          role: `img`,
          "aria-label": `Người vẽ`,
          children: (0, X.jsx)(S, {
            src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAFhJREFUOI3VkjEOACAIA4v//3NdNEFFBCftSHJtCQBfiU16Jhl4AEUEAMoNnGpgwT39aHCCXYMIvDWIwqZBBsZ8BZJcdnTgJVk/ine6IWBXPZpsPlK49hOqnBM7+sxZ9wEAAAAASUVORK5CYII=`,
            width: 12,
            height: 12,
            pixelated: !0,
          }),
        }),
      (0, X.jsx)(O, {
        className: `ve-doan-tally-avatar`,
        seed: a.avatar,
        fallback: a.name.charAt(0).toUpperCase(),
      }),
      (0, X.jsx)(`span`, { className: `ve-doan-tally-name`, children: e.me ? `Bạn` : a.name }),
      (0, X.jsxs)(`b`, {
        className: `ve-doan-tally-points`,
        "aria-label": `${e.gained} điểm`,
        children: [`+`, i],
      }),
    ],
  });
}
function mt({ session: e }) {
  if (e.phase !== `reveal` || e.matchStatus !== `playing`) return null;
  let t = q(e.feed),
    n = t ? [] : se(e),
    r = !n.some((e) => e.gained > 0),
    i = n.length <= 6 ? n.length : Math.ceil(n.length / 2);
  return (0, X.jsxs)(`div`, {
    className: `ve-doan-cover`,
    "data-reveal": !0,
    "data-flagged": t || void 0,
    children: [
      t && (0, X.jsx)(`p`, { className: `ve-doan-cover-line`, children: `Tranh đã bị ẩn. Từ là` }),
      (0, X.jsx)(`p`, { className: `ve-doan-reveal-word`, children: e.word }),
      r &&
        !t &&
        (0, X.jsx)(`p`, {
          className: `ve-doan-cover-line ve-doan-nobody`,
          children: `Không ai đoán ra`,
        }),
      n.length > 0 &&
        (0, X.jsx)(
          `ol`,
          {
            className: `ve-doan-tally`,
            "aria-label": `Điểm lượt này`,
            style: { "--cols": i, "--rows": Math.ceil(n.length / Math.max(1, i)) },
            children: n.map((e, t) =>
              (0, X.jsx)(pt, { card: e, index: t, count: n.length }, e.player.sessionId),
            ),
          },
          `${e.game}:${e.turn}`,
        ),
    ],
  });
}
function ht({ session: e }) {
  return e.phase !== `draw` || e.amDrawer || !e.inGame || e.matchStatus !== `playing`
    ? null
    : (0, X.jsxs)(`button`, {
        type: `button`,
        className: `btn game-btn ve-doan-flag`,
        "aria-pressed": e.flagged,
        title: `Tranh không phù hợp: quá nửa người đoán bấm thì lượt này dừng`,
        onClick: () => e.flag(!e.flagged),
        children: [
          (0, X.jsx)(S, { src: j, width: 12, height: 12, pixelated: !0 }),
          e.flagged ? `Đã báo` : `Báo tranh`,
        ],
      });
}
var Z = {
    F2: 87.31,
    G2: 98,
    A2: 110,
    Bb2: 116.54,
    C3: 130.81,
    D3: 146.83,
    E3: 164.81,
    F3: 174.61,
    A3: 220,
    Bb3: 233.08,
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    G4: 392,
    A4: 440,
    Bb4: 466.16,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
  },
  gt = [
    { root: Z.F2, fifth: Z.C3, chord: [Z.A3, Z.C4, Z.F4] },
    { root: Z.D3, fifth: Z.A2, chord: [Z.A3, Z.D4, Z.F4] },
    { root: Z.Bb2, fifth: Z.F3, chord: [Z.Bb3, Z.D4, Z.F4] },
    { root: Z.C3, fifth: Z.G2, chord: [Z.Bb3, Z.C4, Z.E4] },
    { root: Z.F2, fifth: Z.C3, chord: [Z.A3, Z.C4, Z.F4] },
    { root: Z.A2, fifth: Z.E3, chord: [Z.A3, Z.C4, Z.E4] },
    { root: Z.Bb2, fifth: Z.F3, chord: [Z.Bb3, Z.D4, Z.F4] },
    { root: Z.C3, fifth: Z.G2, chord: [Z.Bb3, Z.C4, Z.E4] },
  ],
  _t = 16,
  vt = gt.length * _t,
  yt = (e) => gt.flatMap((t) => Array.from({ length: _t }, (n, r) => e(t, r))),
  Q = (e) => Array.from({ length: vt }, (t, n) => +(e[n % e.length] === `x`)),
  bt = [
    [
      [0, Z.C5],
      [4, Z.A4],
      [6, Z.C5],
      [8, Z.F5],
      [12, Z.E5],
    ],
    [
      [0, Z.D5],
      [4, Z.A4],
      [8, Z.F4],
      [12, Z.A4],
    ],
    [
      [0, Z.Bb4],
      [4, Z.D5],
      [6, Z.C5],
      [8, Z.Bb4],
      [12, Z.A4],
    ],
    [
      [0, Z.G4],
      [4, Z.A4],
      [6, Z.Bb4],
      [8, Z.C5],
    ],
    [
      [0, Z.A4],
      [4, Z.C5],
      [8, Z.F5],
      [10, Z.E5],
      [12, Z.D5],
    ],
    [
      [0, Z.C5],
      [4, Z.E5],
      [8, Z.A4],
      [12, Z.C5],
    ],
    [
      [0, Z.D5],
      [4, Z.Bb4],
      [8, Z.F4],
      [10, Z.G4],
      [12, Z.A4],
    ],
    [
      [0, Z.G4],
      [6, Z.E4],
      [8, Z.G4],
      [12, Z.C5],
    ],
  ].flatMap((e) => Array.from({ length: _t }, (t, n) => e.find(([e]) => e === n)?.[1] ?? 0)),
  xt = (e) => ({
    layer: 0,
    sound: `triangle`,
    length: 2,
    level: 0.035,
    steps: yt((t, n) => (n === 4 || n === 12 || n === 14 ? t.chord[e] : 0)),
  }),
  St = {
    bpm: 104,
    stepsPerBeat: 4,
    voices: [
      {
        layer: 0,
        sound: `triangle`,
        length: 3,
        level: 0.26,
        steps: yt((e, t) => (t === 0 ? e.root : t === 6 ? e.root * 2 : t === 8 ? e.fifth : 0)),
      },
      xt(0),
      xt(1),
      xt(2),
      { layer: 0, sound: `hat`, length: 1, level: 0.009, steps: Q(`x.x.x.x.x.x.x.x.`) },
      { layer: 1, sound: `sine`, length: 3, level: 0.12, steps: bt },
      { layer: 1, sound: `square`, length: 2, level: 0.006, steps: bt },
      { layer: 2, sound: `kick`, length: 1, level: 0.22, steps: Q(`x...x...x...x...`) },
      { layer: 2, sound: `snare`, length: 1, level: 0.02, steps: Q(`....x.......x...`) },
      { layer: 2, sound: `hat`, length: 1, level: 0.007, steps: Q(`.x.x.x.x.x.x.x.x`) },
    ],
    layers: [
      [0.4, 0.55],
      [0.75, 0.9],
    ],
    level: 0.15,
  };
function Ct(e, t, n) {
  return e !== `draw` || t === null || n <= 0 ? 0 : Math.max(0, Math.min(1, 1 - t / n));
}
var $ = { width: 2, hz: 3800 },
  wt = { width: 60, hz: 1900 },
  Tt = 1100,
  Et = 1.6,
  Dt = 0.09,
  Ot = 800,
  kt = 2400,
  At = 18e3,
  jt = class {
    voice = null;
    last = { x: 0, y: 0, id: -1, at: 0 };
    idleTimer = null;
    grow(e, t, n, r, i = !1) {
      let a = k();
      if (!a.enabled.game || a.volume === 0) return;
      let o = !this.voice,
        s = this.voice ?? this.start();
      if (!s) return;
      let c = performance.now(),
        { points: l } = e,
        u = Math.max(0, l.length / 2 - t),
        d = this.last.id === e.id ? this.last.x : l[u * 2],
        f = this.last.id === e.id ? this.last.y : l[u * 2 + 1],
        p = 0;
      for (let e = u; e < l.length / 2; e++)
        ((p += Math.hypot(l[e * 2] - d, l[e * 2 + 1] - f)), (d = l[e * 2]), (f = l[e * 2 + 1]));
      let m = this.last.id === e.id ? Math.max(8, c - this.last.at) : 50;
      this.last = { x: d, y: f, id: e.id, at: c };
      let h = r * (0.25 + 0.75 * Math.min(1, p / m / Et)) * (0.85 + Math.random() * 0.3),
        g = s.ctx.currentTime;
      s.master.gain.setTargetAtTime(a.volume / 100, g, 0.05);
      let _ = Math.min(1, Math.max(0, (e.size - $.width) / (wt.width - $.width))),
        v = (n ? Tt : $.hz + (wt.hz - $.hz) * _) * (0.94 + Math.random() * 0.12),
        y = (e, t, n) => {
          o ? e.setValueAtTime(t, g) : e.setTargetAtTime(t, g, n);
        };
      (y(s.filter.frequency, v, 0.03),
        y(s.filter.Q, n ? 1.1 : 0.7, 0.03),
        y(s.body.frequency, n ? 700 : 900 - _ * 400, 0.05),
        y(s.tone.frequency, i ? kt : At, 0.05),
        s.env.gain.cancelScheduledValues(g),
        s.env.gain.setTargetAtTime(h, g, 0.025),
        s.env.gain.setTargetAtTime(0, g + Dt, 0.045),
        this.idleTimer && clearTimeout(this.idleTimer),
        (this.idleTimer = setTimeout(() => this.stop(), Ot)));
    }
    stop() {
      (this.idleTimer && clearTimeout(this.idleTimer), (this.idleTimer = null));
      let e = this.voice;
      ((this.voice = null),
        (this.last.id = -1),
        e &&
          (e.env.gain.setTargetAtTime(0, e.ctx.currentTime, 0.02),
          e.source.stop(e.ctx.currentTime + 0.1)));
    }
    start() {
      let e = D();
      if (!e) return null;
      let t = e.createBufferSource();
      ((t.buffer = B(e)), (t.loop = !0));
      let n = e.createBiquadFilter();
      n.type = `bandpass`;
      let r = e.createBiquadFilter();
      r.type = `lowpass`;
      let i = e.createGain();
      i.gain.value = 0.25;
      let a = e.createGain();
      a.gain.value = 0;
      let o = e.createBiquadFilter();
      ((o.type = `lowpass`), (o.frequency.value = At), (o.Q.value = 0.5));
      let s = e.createGain();
      return (
        (s.gain.value = k().volume / 100),
        t.connect(n).connect(a),
        t.connect(r).connect(i).connect(a),
        a.connect(o).connect(s).connect(e.destination),
        t.start(e.currentTime, Math.random() * 0.8),
        (this.voice = { ctx: e, source: t, filter: n, body: r, env: a, tone: o, master: s }),
        this.voice
      );
    }
  };
function Mt(e, t, n, r, i, a, o, s) {
  let c = n + i;
  for (let n of a) {
    let i = e.createOscillator();
    ((i.type = `sine`), i.frequency.setValueAtTime(n * r, c));
    let a = e.createGain();
    (a.gain.setValueAtTime(1e-4, c),
      a.gain.exponentialRampToValueAtTime(s, c + 0.12),
      a.gain.exponentialRampToValueAtTime(1e-4, c + o),
      i.connect(a).connect(t),
      i.start(c),
      i.stop(c + o + 0.02));
  }
}
var Nt = {
    start: I((e, t, n, r) => {
      R(e, t, n, r, {
        at: 0,
        length: 0.22,
        level: 0.16,
        filter: `bandpass`,
        freq: 900,
        sweepTo: 2600,
        q: 0.8,
        attack: 0.08,
      });
      for (let i of [0.26, 0.38])
        (V(e, t, n, r, i, 1400, 900, 0.035, 0.18),
          R(e, t, n, r, { at: i, length: 0.03, level: 0.14, filter: `highpass`, freq: 4e3 }));
    }),
    hint: I((e, t, n, r) => {
      L(e, t, n, r, 0, 1760, 0.35, 0.09);
    }),
    right: I((e, t, n, r) => {
      (L(e, t, n, r, 0, 1318.5, 0.5, 0.12), L(e, t, n, r, 0.08, 1760, 0.7, 0.12));
    }),
    mine: I((e, t, n, r) => {
      ([1046.5, 1318.5, 1568, 2093].forEach((i, a) => L(e, t, n, r, a * 0.06, i, 0.8, 0.13)),
        R(e, t, n, r, {
          at: 0.2,
          length: 0.4,
          level: 0.05,
          filter: `highpass`,
          freq: 7e3,
          attack: 0.05,
        }));
    }),
    close: I((e, t, n, r) => {
      (V(e, t, n, r, 0, 660, 600, 0.09, 0.32), V(e, t, n, r, 0.1, 880, 820, 0.12, 0.32));
    }),
    guess: I((e, t, n, r) => {
      (R(e, t, n, r, { at: 0, length: 0.04, level: 0.12, filter: `highpass`, freq: 3500 }),
        V(e, t, n, r, 0, 1e3, 700, 0.03, 0.08));
    }),
    reveal: I((e, t, n, r) => {
      (R(e, t, n, r, {
        at: 0,
        length: 0.16,
        level: 0.2,
        filter: `bandpass`,
        freq: 1500,
        sweepTo: 5500,
        q: 1.4,
        attack: 0.05,
      }),
        R(e, t, n, r, { at: 0.22, length: 0.09, level: 0.45, filter: `lowpass`, freq: 1600 }),
        V(e, t, n, r, 0.22, 200, 70, 0.14, 0.5),
        [1046.5, 1318.5, 1568].forEach((i) => L(e, t, n, r, 0.25, i, 0.9, 0.08)));
    }),
    tally: I((e, t, n, r) => {
      (L(e, t, n, r, 0, 1568, 0.45, 0.13), L(e, t, n, r, 0.05, 2349, 0.5, 0.08));
    }),
    nobody: I((e, t, n, r) => {
      z(e, t, n, r, 0.22, 330, 180, 0.6, 0.12);
    }),
    flagged: I((e, t, n, r) => {
      (V(e, t, n, r, 0, 150, 60, 0.2, 0.5), z(e, t, n, r, 0.05, 140, 110, 0.35, 0.08));
    }),
    choose: I((e, t, n, r) => {
      (R(e, t, n, r, {
        at: 0,
        length: 0.07,
        level: 0.16,
        filter: `bandpass`,
        freq: 1400,
        sweepTo: 3800,
        q: 0.9,
        attack: 0.015,
      }),
        V(e, t, n, r, 0.05, 760, 540, 0.05, 0.24),
        L(e, t, n, r, 0.06, 1568, 0.25, 0.05));
    }),
    pick: I((e, t, n, r) => {
      (V(e, t, n, r, 0, 900, 650, 0.05, 0.28), V(e, t, n, r, 0.045, 1300, 1200, 0.03, 0.1));
    }),
    flip: I((e, t, n, r) => {
      R(e, t, n, r, {
        at: 0,
        length: 0.08,
        level: 0.14,
        filter: `bandpass`,
        freq: 1800,
        sweepTo: 4200,
        q: 1,
        attack: 0.02,
      });
    }),
    dab: I((e, t, n, r) => {
      (V(e, t, n, r, 0, 420, 820, 0.07, 0.26),
        R(e, t, n, r, { at: 0.02, length: 0.06, level: 0.06, filter: `lowpass`, freq: 1800 }));
    }),
    nib: I((e, t, n, r) => {
      (V(e, t, n, r, 0, 1100, 800, 0.035, 0.22),
        R(e, t, n, r, { at: 0, length: 0.02, level: 0.1, filter: `highpass`, freq: 3e3 }));
    }),
    fill: I((e, t, n, r) => {
      (V(e, t, n, r, 0, 280, 620, 0.1, 0.35),
        R(e, t, n, r, {
          at: 0.05,
          length: 0.16,
          level: 0.1,
          filter: `lowpass`,
          freq: 2200,
          sweepTo: 600,
        }));
    }),
    undo: I((e, t, n, r) => {
      (R(e, t, n, r, {
        at: 0,
        length: 0.07,
        level: 0.16,
        filter: `bandpass`,
        freq: 2600,
        sweepTo: 1500,
        q: 1.2,
      }),
        R(e, t, n, r, {
          at: 0.08,
          length: 0.07,
          level: 0.12,
          filter: `bandpass`,
          freq: 2200,
          sweepTo: 1300,
          q: 1.2,
        }));
    }),
    clear: I((e, t, n, r) => {
      (R(e, t, n, r, {
        at: 0,
        length: 0.2,
        level: 0.22,
        filter: `bandpass`,
        freq: 1200,
        sweepTo: 4200,
        q: 0.9,
        attack: 0.04,
      }),
        [0.24, 0.29, 0.33, 0.4, 0.46].forEach((i, a) =>
          R(e, t, n, r, {
            at: i,
            length: 0.05,
            level: 0.16 - a * 0.02,
            filter: `highpass`,
            freq: 2500 + a * 400,
          }),
        ));
    }),
    snap: I((e, t, n, r) => {
      (V(e, t, n, r, 0, 1900, 1300, 0.035, 0.2),
        R(e, t, n, r, { at: 0, length: 0.025, level: 0.12, filter: `highpass`, freq: 4500 }));
    }),
    pop: I((e, t, n, r) => {
      V(e, t, n, r, 0, 520, 880, 0.05, 0.14);
    }),
    shuffle: I((e, t, n, r) => {
      for (let i = 0; i < 7; i++)
        R(e, t, n, r, {
          at: i * 0.035,
          length: 0.03,
          level: 0.07 + i * 0.006,
          filter: `bandpass`,
          freq: 2400 + i * 150,
          q: 1.3,
        });
      V(e, t, n, r, 0.27, 700, 500, 0.05, 0.16);
    }),
    roll: I((e, t, n, r) => {
      for (let i = 0; i < 28; i++) {
        let a = Math.sin((i / 27) * Math.PI);
        R(e, t, n, r, {
          at: i * 0.045,
          length: 0.05,
          level: 0.02 + a * 0.07,
          filter: `bandpass`,
          freq: 2200,
          q: 0.8,
        });
      }
    }),
    turn: te,
    win: I((e, t, n, r) => {
      ([523.25, 659.25, 783.99, 1046.5].forEach((i, a) => L(e, t, n, r, a * 0.08, i, 0.7, 0.11)),
        [659.25, 783.99, 1046.5, 1318.5].forEach((i, a) =>
          L(e, t, n, r, 0.4 + a * 0.06, i, 0.8, 0.12),
        ),
        Mt(e, t, n, r, 0.66, [261.63, 329.63, 392, 523.25], 1.5, 0.05),
        [1568, 2093].forEach((i) => L(e, t, n, r, 0.68, i, 1.4, 0.1)),
        R(e, t, n, r, {
          at: 0.66,
          length: 0.9,
          level: 0.05,
          filter: `highpass`,
          freq: 7e3,
          attack: 0.08,
        }));
    }),
    lose: I((e, t, n, r) => {
      ([
        [0, 784],
        [0.16, 659.25],
        [0.32, 523.25],
        [0.52, 587.33],
      ].forEach(([i, a]) => L(e, t, n, r, i, a, 0.9, 0.11)),
        Mt(e, t, n, r, 0.7, [174.61, 220, 261.63, 349.23], 1.4, 0.05),
        L(e, t, n, r, 0.72, 698.46, 1.2, 0.09));
    }),
  },
  Pt = {
    mine: `win`,
    right: `place`,
    win: `win`,
    lose: `loss`,
    pick: `select`,
    choose: `select`,
    dab: `select`,
    nib: `select`,
  },
  Ft = {
    start: 0.5,
    hint: 0.45,
    right: 0.5,
    mine: 0.55,
    close: 0.45,
    guess: 0.35,
    reveal: 0.55,
    tally: 0.4,
    nobody: 0.45,
    flagged: 0.5,
    fill: 0.5,
    undo: 0.45,
    clear: 0.5,
    choose: 0.5,
    pick: 0.4,
    flip: 0.35,
    dab: 0.4,
    nib: 0.4,
    snap: 0.4,
    pop: 0.3,
    shuffle: 0.4,
    roll: 0.35,
  },
  It = 0.12,
  Lt = 0.5,
  Rt = 0.67,
  zt = 3;
function Bt(e, { music: t = !0 } = {}) {
  let n = A(Nt, Pt),
    r = e.state !== void 0,
    { feed: i, game: a, phase: o, mySeat: s, roomId: c, canChoose: l, hint: u } = e,
    d = e.matchStatus ?? ``,
    f = d === `playing`,
    p = (0, Y.useRef)(null),
    m = i.at(-1)?.id ?? ``,
    h = Array.from(u).filter((e) => e === `_`).length,
    g = re(St, {
      on: t && r && f,
      intensity: Ct(o, e.secondsLeft, e.settings.drawSeconds),
      muffle: o === `reveal` ? 0.55 : 0,
    }),
    _ = (0, Y.useCallback)(
      (e, t = {}) => {
        n(e, {
          pitchJitter: e === `guess` || e === `undo` || e === `flip` || e === `pop` ? 0.06 : 0,
          ...t,
          volume: (Ft[e] ?? 0.5) * (t.volume ?? 1),
        });
      },
      [n],
    ),
    { picture: v, amDrawer: y } = e,
    b = (0, Y.useRef)(null),
    x = f && o === `draw`;
  ((0, Y.useEffect)(() => {
    if (!x) return;
    let e = (b.current ??= new jt()),
      t = v.subscribe((t) => {
        if (t.kind !== `grow`) return;
        let { stroke: n } = t;
        if (n.fill) {
          y || _(`fill`, { volume: Lt });
          return;
        }
        e.grow(n, t.added, n.color === 0, It * (y ? 1 : Rt), !y);
      });
    return () => {
      (t(), e.stop());
    };
  }, [y, _, x, v]),
    (0, Y.useEffect)(() => {
      if (!r) {
        p.current = null;
        return;
      }
      let t = `${c}:${a}`,
        u = p.current;
      if (((p.current = { key: t, lastId: m, phase: o, status: d, hidden: h }), u && u.key === t)) {
        if (m !== u.lastId) {
          let e = i.findIndex((e) => e.id === u.lastId),
            t = 0;
          i.slice(e + 1).forEach((n, r) => {
            if (n.kind === `right`) {
              let t = i.findLastIndex((t, n) => n <= e + 1 + r && t.kind === `turn`),
                a = i.slice(t + 1, e + 2 + r).filter((e) => e.kind === `right`).length - 1;
              _(n.seat === s ? `mine` : `right`, { rate: 2 ** ((Math.min(a, 6) * 2) / 12) });
            } else
              n.kind === `close`
                ? _(`close`)
                : n.kind === `guess` && n.seat !== s && t++ < zt && _(`pop`, { delay: t * 0.05 });
          });
        }
        if (
          (o === `choose` &&
            u.phase !== `choose` &&
            !l &&
            (_(`shuffle`), _(`roll`, { delay: 0.35 })),
          o === `draw` && u.phase === `choose`
            ? _(`start`)
            : o === `draw` && h > 0 && h < u.hidden && _(`hint`),
          o === `reveal` && u.phase !== `reveal`)
        ) {
          g.current?.duck(0.5, 1);
          let t = q(i),
            n = t ? [] : se(e),
            r = n.filter((e) => e.gained > 0).length;
          (_(t ? `flagged` : `reveal`), !t && r === 0 && _(`nobody`, { delay: 0.35 }));
          let a = 0;
          n.forEach((e, t) => {
            e.gained <= 0 ||
              _(`tally`, { rate: 2 ** (a++ / 12), delay: (H(t, n.length) + 500) / 1e3 });
          });
        }
        if (u.status === `playing` && d === `won`) {
          let t = e.state?.players?.[e.sessionId ?? ``],
            r = Math.max(
              0,
              ...Object.values(e.state?.players ?? {}).map((e) => (e?.inGame ? (e.score ?? 0) : 0)),
            );
          n(e.isSpectator || (t?.inGame && r > 0 && (t.score ?? 0) === r) ? `win` : `lose`, {
            volume: 0.5,
            delay: 0.4,
          });
        }
      }
    }, [a, h, m, s, o, n, c, d, r]));
  let S = (0, Y.useRef)(l);
  return (
    (0, Y.useEffect)(() => {
      let e = S.current;
      ((S.current = l),
        l && !e && (n(`turn`, { volume: 0.6, category: `game` }), _(`shuffle`, { delay: 0.3 })));
    }, [l, _, n]),
    ne(r && e.phase === `draw` && f ? e.secondsLeft : null, 5, 10),
    { cue: _ }
  );
}
function Vt(e, t) {
  return {
    ...e,
    choose: (n) => {
      (t(`choose`), e.choose(n));
    },
    guess: (n) => {
      (t(`guess`), e.guess(n));
    },
    undo: () => {
      (t(`undo`), e.undo());
    },
    clear: () => {
      (t(`clear`), e.clear());
    },
    sendOp: (n) => {
      (n.kind === `fill` && t(`fill`), e.sendOp(n));
    },
  };
}
var Ht = 8,
  Ut = 700;
function Wt(e) {
  return e instanceof HTMLTextAreaElement
    ? !0
    : e instanceof HTMLInputElement
      ? ![`range`, `checkbox`, `radio`, `button`, `submit`, `color`].includes(e.type)
      : e instanceof HTMLElement && e.isContentEditable;
}
function Gt(e, t) {
  (0, Y.useLayoutEffect)(() => {
    let n = e.current,
      r = n?.parentElement;
    if (!t || !n || !r || typeof ResizeObserver > `u`) return;
    let i = { width: r.clientWidth, stage: r.clientHeight, layout: n.clientHeight },
      a = !1,
      o = null,
      s = () => {
        a &&
          ((a = !1),
          delete n.dataset.held,
          n.style.removeProperty(`--vd-held-h`),
          n.style.removeProperty(`--vd-lift`));
      },
      c = () => {
        i = { width: r.clientWidth, stage: r.clientHeight, layout: n.clientHeight };
      },
      l = () => {
        let e = document.activeElement,
          t = r.clientHeight < i.stage - 1;
        if (r.clientWidth !== i.width || !t) {
          (s(), c());
          return;
        }
        if (!a && !Wt(e)) {
          c();
          return;
        }
        if (
          ((a = !0),
          (n.dataset.held ??= ``),
          n.style.setProperty(`--vd-held-h`, `${i.layout}px`),
          Wt(e) && n.contains(e))
        ) {
          let t = e.getBoundingClientRect().bottom - n.getBoundingClientRect().top + n.offsetTop;
          (n.style.setProperty(
            `--vd-lift`,
            `${Math.max(0, Math.round(t + Ht - r.clientHeight))}px`,
          ),
            (n.dataset.held = `lift`));
        }
        r.scrollTop = 0;
      },
      u = () => {
        (o && clearTimeout(o),
          (o = setTimeout(() => {
            Wt(document.activeElement) || (s(), c());
          }, Ut)));
      },
      d = () => {
        a && (r.scrollTop = 0);
      },
      f = new ResizeObserver(l);
    return (
      f.observe(r),
      document.addEventListener(`focusin`, l),
      document.addEventListener(`focusout`, u),
      r.addEventListener(`scroll`, d),
      () => {
        (f.disconnect(),
          document.removeEventListener(`focusin`, l),
          document.removeEventListener(`focusout`, u),
          r.removeEventListener(`scroll`, d),
          o && clearTimeout(o),
          s());
      }
    );
  }, [e, t]);
}
var Kt = [],
  qt = class {
    items = Kt;
    listeners = new Set();
    keep(e) {
      if (!this.items.some((t) => t.key === e.key)) {
        this.items = [...this.items.filter((t) => t.game === e.game), e];
        for (let e of this.listeners) e();
      }
    }
    subscribe = (e) => (
      this.listeners.add(e),
      () => {
        this.listeners.delete(e);
      }
    );
    snapshot = () => this.items;
  };
function Jt({
  game: e,
  turn: t,
  phase: n,
  word: r,
  drawer: i,
  mySeat: a,
  players: o,
  feed: s,
  picture: c,
}) {
  let [l] = (0, Y.useState)(() => new qt()),
    u = q(s);
  (0, Y.useEffect)(() => {
    if (n !== `reveal` || !r || u || c.all.length === 0) return;
    let s = o.find((e) => e.seat === i),
      d = s ? { name: i === a ? `Bạn` : s.name, avatar: s.avatar } : void 0;
    l.keep({
      key: `${e}:${t}`,
      game: e,
      word: r,
      drawer: i,
      artist: d,
      strokes: c.all.map((e) => ({ ...e, points: [...e.points] })),
    });
  }, [i, u, l, e, a, n, c, o, t, r]);
  let d = (0, Y.useSyncExternalStore)(l.subscribe, l.snapshot);
  return d.length > 0 && d[0].game === e ? d : Kt;
}
var Yt = 96,
  Xt = 384;
function Zt(e) {
  let t = Number.parseInt(e.slice(1), 16);
  return [(t >> 16) & 255, (t >> 8) & 255, t & 255];
}
var Qt = (e, t, n) => Math.abs(e[t] - n[0]) + Math.abs(e[t + 1] - n[1]) + Math.abs(e[t + 2] - n[2]);
function $t(e, t, n, r, i) {
  return Qt(e, (r * t + n) * 4, i) <= Yt;
}
function en(e, t, n, r, i) {
  let a = t * n,
    o = i * t + r,
    s = [e[o * 4], e[o * 4 + 1], e[o * 4 + 2]],
    c = new Uint8Array(a),
    l = new Int32Array(a),
    u = 0;
  ((c[o] = 1), (l[u++] = o));
  let d = (t) => {
    c[t] || Qt(e, t * 4, s) > Yt || ((c[t] = 1), (l[u++] = t));
  };
  for (; u;) {
    let e = l[--u],
      n = e % t;
    (n > 0 && d(e - 1), n < t - 1 && d(e + 1), e >= t && d(e - t), e < a - t && d(e + t));
  }
  for (let n = 0; n < a; n++) {
    if (c[n]) continue;
    let r = n % t;
    ((r > 0 && c[n - 1] === 1) ||
      (r < t - 1 && c[n + 1] === 1) ||
      (n >= t && c[n - t] === 1) ||
      (n < a - t && c[n + t] === 1)) &&
      Qt(e, n * 4, s) <= Xt &&
      (c[n] = 2);
  }
  let f = [];
  for (let e = 0; e < n; e++) {
    let n = -1;
    for (let r = 0; r <= t; r++) {
      let i = r < t && c[e * t + r] !== 0;
      i && n < 0 ? (n = r) : !i && n >= 0 && (f.push(e, n, r - 1), (n = -1));
    }
  }
  return f;
}
var tn = class e {
    static create() {
      if (typeof document > `u` || typeof Path2D > `u`) return null;
      let t = document.createElement(`canvas`);
      ((t.width = a.width), (t.height = a.height));
      let n = t.getContext(`2d`, { willReadFrequently: !0 });
      return n ? new e(t, n) : null;
    }
    canvas;
    context;
    constructor(e, t) {
      ((this.canvas = e), (this.context = t));
    }
    redraw(e) {
      ue(this.canvas);
      for (let t of e) this.draw(t);
    }
    draw(e, t = 0) {
      (e.fill && (e.area ??= this.areaOf(e.points[0], e.points[1])), G(this.canvas, e, t));
    }
    wouldFill(e, t, n) {
      let [r, i] = this.pixelOf(e, t),
        a = this.context.getImageData(r, i, 1, 1).data;
      return !$t(a, 1, 0, 0, Zt(o[n] ?? o[1]));
    }
    pixelOf(e, t) {
      return [Math.min(this.canvas.width - 1, e), Math.min(this.canvas.height - 1, t)];
    }
    areaOf(e, t) {
      let { width: n, height: r } = this.canvas,
        [i, a] = this.pixelOf(e, t),
        o = en(this.context.getImageData(0, 0, n, r).data, n, r, i, a),
        s = new Path2D();
      for (let e = 0; e < o.length; e += 3) s.rect(o[e + 1], o[e], o[e + 2] - o[e + 1] + 1, 1);
      return s;
    }
  },
  nn = class {
    strokes = [];
    listeners = new Set();
    paper;
    key = ``;
    makePaper;
    constructor(e = tn.create) {
      this.makePaper = e;
    }
    get all() {
      return this.strokes;
    }
    subscribe(e) {
      return (this.listeners.add(e), () => this.listeners.delete(e));
    }
    emit(e) {
      for (let t of this.listeners) t(e);
    }
    paperFor() {
      return (
        this.paper === void 0 &&
          ((this.paper = this.makePaper()), this.paper?.redraw(this.strokes)),
        this.paper
      );
    }
    redraw() {
      (this.strokes.some((e) => e.fill) && this.paperFor(),
        this.paper?.redraw(this.strokes),
        this.emit({ kind: `redraw` }));
    }
    turnTo(e) {
      this.key !== e && ((this.key = e), (this.strokes = []), this.redraw());
    }
    replace(e, t) {
      ((this.key = e),
        (this.strokes = t.map((e) => ({ ...e, points: [...e.points] }))),
        this.redraw());
    }
    wouldFill(e, t, n) {
      return this.paperFor()?.wouldFill(e, t, n) ?? !0;
    }
    apply(e) {
      switch (e.kind) {
        case `clear`:
          ((this.strokes = []), this.redraw());
          return;
        case `undo`:
          (this.strokes.pop(), this.redraw());
          return;
        case `fill`: {
          if (this.strokes.some((t) => t.id === e.id)) return;
          let t = { id: e.id, color: e.color, size: 0, points: [e.x, e.y], fill: !0 };
          this.strokes.push(t);
          let n = this.paper === void 0,
            r = this.paperFor();
          (r && !n && r.draw(t), this.emit({ kind: `grow`, stroke: t, added: 1 }));
          return;
        }
        case `stroke`: {
          let t = this.strokes.at(-1),
            n = e.points.length / 2;
          if (t && t.id === e.id && !t.fill)
            (t.points.push(...e.points),
              this.paper?.draw(t, t.points.length / 2 - n),
              this.emit({ kind: `grow`, stroke: t, added: n }));
          else {
            if (this.strokes.some((t) => t.id === e.id)) return;
            let t = { id: e.id, color: e.color, size: e.size, points: [...e.points] };
            (this.strokes.push(t),
              this.paper?.draw(t),
              this.emit({ kind: `grow`, stroke: t, added: n }));
          }
        }
      }
    }
  },
  rn = {
    MATCH_NOT_PLAYING: `Chưa phải lúc này.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng được đổi luật.`,
    WRONG_PHASE: `Chưa phải lúc này.`,
    NOT_DRAWER: `Bạn không phải người vẽ.`,
    DRAWER_CANNOT_GUESS: `Người vẽ không đoán.`,
    ALREADY_GUESSED: `Bạn đã đoán đúng rồi.`,
    GUESS_TOO_LONG: `Câu đoán dài quá.`,
    PICTURE_FULL: `Tranh đã kín, hãy xóa bớt.`,
    INVALID_STROKE: `Nét vẽ không hợp lệ.`,
  },
  an = [`NOT_DRAWER`, `PICTURE_FULL`, `INVALID_STROKE`],
  on = (e, t) => `${e}:${t}`;
function sn() {
  let t = y({ gameId: `ve-doan`, rejectionText: rn }),
    { room: n, state: a, send: o } = t,
    [l, u] = (0, Y.useState)(null),
    [f, p] = (0, Y.useState)([]),
    [m] = (0, Y.useState)(() => new nn()),
    [h] = (0, Y.useState)(() => new ke(m)),
    [g, _] = (0, Y.useState)(null),
    v = a?.game ?? 0,
    b = a?.turn ?? 0,
    x = on(v, b),
    S = (0, Y.useRef)({ game: v, turn: b, lastFeedId: 0 }),
    C = a?.feed,
    w = C?.length ? C[C.length - 1].id : 0;
  ((0, Y.useLayoutEffect)(() => {
    S.current = { game: v, turn: b, lastFeedId: w };
  }, [v, w, b]),
    (0, Y.useEffect)(() => {
      b > 0 && h.turnTo(x);
    }, [x, h, b]),
    (0, Y.useEffect)(() => {
      if (!n) return;
      let t = n.onMessage(d, (e) => u({ ...e, roomId: n.roomId })),
        i = n.onMessage(s, (e) => {
          let t = S.current;
          if (e.game < t.game || (e.game === t.game && e.turn < t.turn)) return;
          let n = on(e.game, e.turn);
          if (e.sync) return h.replace(n, e.strokes);
          h.receive(n, e.ops);
        }),
        a = n.onMessage(c, (e) => {
          let t = S.current;
          p((n) => [
            ...n.filter((n) => n.game === t.game && n.turn === e.turn).slice(-4),
            { ...e, after: t.lastFeedId, game: t.game },
          ]);
        }),
        o = n.onMessage(r, ({ reason: e }) => {
          if (!an.includes(e)) return;
          let t = S.current;
          _({ key: on(t.game, t.turn), reason: e, at: Date.now() });
        }),
        l = () => n.send(e, { type: `REQUEST_PRIVATE` });
      return (
        n.onReconnect(l),
        l(),
        () => {
          (t(), i(), a(), o(), n.onReconnect.remove(l), h.dispose());
        }
      );
    }, [h, n]));
  let T = t.localPlayer?.seat ?? null,
    E = t.localPlayer ? a?.players?.[t.localPlayer.sessionId] : void 0,
    D = t.matchStatus === `playing`,
    O = t.connectionStatus === `connected`,
    k = a?.phase ?? `choose`,
    A = a?.drawer ?? ``,
    j = E?.inGame ?? !1,
    M = D && T !== null && A === T,
    N = E?.guessed ?? !1,
    ee = M && O && k === `draw`,
    P = D && O && j && k === `draw` && !M && !N,
    F = M && O && k === `choose`,
    te = l && l.roomId === n?.roomId && l.game === v && l.turn === b ? l : null,
    ne = F ? (te?.choices ?? null) : null,
    I = te?.word ?? null,
    L = (0, Y.useMemo)(() => {
      let e = [],
        t = f.filter((e) => e.game === v);
      for (let n of C ?? []) {
        e.push({ id: String(n.id), kind: n.kind, seat: n.seat, text: n.text, points: n.points });
        let r =
          n.kind === `guess` && n.seat === T && n.id > 0
            ? t.findIndex((e) => e.turn === b && e.after <= n.id && e.text === n.text)
            : -1;
        if (r < 0) continue;
        let [i] = t.splice(r, 1);
        e.push({ id: `close-${n.id}`, kind: `close`, seat: T ?? ``, text: i.text, points: 0 });
      }
      return e;
    }, [f, C, v, T, b]),
    R = (0, Y.useMemo)(
      () => ({
        rounds: a?.rounds ?? i.rounds,
        drawSeconds: a?.drawSeconds ?? i.drawSeconds,
        hints: a?.hints ?? i.hints,
      }),
      [a?.drawSeconds, a?.hints, a?.rounds],
    ),
    z = (0, Y.useRef)(1);
  (0, Y.useEffect)(() => {
    z.current = 1;
  }, [x]);
  let B = (0, Y.useCallback)(
      (e) => {
        (h.turnTo(x), m.apply(e));
      },
      [x, m, h],
    ),
    V = (0, Y.useCallback)(
      (e) => {
        e.kind === `stroke`
          ? o({ type: `STROKE`, id: e.id, color: e.color, size: e.size, points: e.points })
          : e.kind === `fill`
            ? o({ type: `FILL`, id: e.id, color: e.color, x: e.x, y: e.y })
            : o({ type: e.kind === `undo` ? `UNDO` : `CLEAR` });
      },
      [o],
    ),
    re = (0, Y.useCallback)(() => {
      (B({ kind: `undo` }), V({ kind: `undo` }));
    }, [B, V]),
    ie = (0, Y.useCallback)(() => {
      (B({ kind: `clear` }), V({ kind: `clear` }));
    }, [B, V]),
    ae = (0, Y.useCallback)(() => z.current++, []),
    H = (0, Y.useCallback)((e) => o({ type: `CHOOSE`, index: e }), [o]),
    oe = (0, Y.useCallback)((e) => o({ type: `GUESS`, text: e }), [o]),
    U = (0, Y.useCallback)((e) => o({ type: `FLAG`, on: e }), [o]),
    W = a?.secondsLeft ?? -1;
  return {
    ...t,
    mySeat: T,
    phase: k,
    drawer: A,
    game: v,
    turn: b,
    inGame: j,
    settings: R,
    feed: L,
    picture: m,
    choices: ne,
    myWord: I,
    round: a?.round ?? 0,
    tier: a?.tier || null,
    hint: a?.hint ?? ``,
    word: a?.word ?? ``,
    amDrawer: M,
    guessed: N,
    canDraw: ee,
    canGuess: P,
    canChoose: F,
    flagged: E?.flagged ?? !1,
    drawRefused: ee && g?.key === x ? g : null,
    secondsLeft: W >= 0 ? W : null,
    drawLocal: B,
    sendOp: V,
    undo: re,
    clear: ie,
    newStrokeId: ae,
    choose: H,
    guess: oe,
    flag: U,
  };
}
var cn = {
    "người đã biết từ": `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAQ0lEQVR4nGNgIBIwElLw7MW7/yCaiRhFeBUiK5KSEGJkAgkgC2JThGIiTBKbIrBCZA66ycgAbCKyYmymYfUAPlOJAgAPfyq1tpxwsAAAAABJRU5ErkJggg==`,
  },
  ln = 1500;
function un({ player: e, onHome: t }) {
  let n = sn(),
    { cue: r } = Bt(n),
    i = Vt(n, r),
    { insets: a, bottomRef: o } = N(),
    s = i.matchStatus === `won` || i.matchStatus === `draw`,
    {
      showResult: c,
      showLobby: l,
      peeking: u,
      covered: d,
      dismissResult: p,
      peek: y,
      showResultAgain: x,
    } = ee(i, { delayMs: s ? ln : 0 }),
    S = m(i.chat.messages),
    C = de(i),
    [w, T] = (0, Y.useState)(0);
  i.matchStatus === `playing` && i.isSpectator && w !== i.game && T(i.game);
  let E = i.matchStatus === `playing` || (s && !l && (i.inGame || w === i.game)),
    [D, O] = (0, Y.useState)({ color: 1, size: 10, tool: `pen` }),
    k = W(i),
    A = i.amDrawer && i.matchStatus === `playing`,
    j = U(i, i.drawer),
    P = (0, Y.useRef)(null);
  Gt(P, E);
  let F = Jt(i);
  return (0, X.jsx)(g, {
    session: i,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    chatChannelIcons: cn,
    music: !0,
    playStatus:
      i.matchStatus === `playing`
        ? k
        : i.isSpectator
          ? `Đang xem Họa Thánh`
          : `Đang chơi Họa Thánh`,
    settings: (0, X.jsx)(f, { session: i }),
    guide: (0, X.jsx)(he, { settings: i.settings }),
    canvas: (0, X.jsxs)(`div`, {
      className: `ve-doan-theme ve-doan-stage`,
      children: [
        E &&
          (0, X.jsxs)(`div`, {
            ref: P,
            className: `ve-doan-layout`,
            style: { bottom: a.bottom },
            "data-covered": d || void 0,
            "data-drawer": i.amDrawer || void 0,
            children: [
              (0, X.jsx)(Ue, { session: i }),
              (0, X.jsx)(`div`, {
                className: `ve-doan-board-slot`,
                children: (0, X.jsxs)(Me, {
                  picture: i.picture,
                  pen: D,
                  canDraw: i.canDraw,
                  newStrokeId: i.newStrokeId,
                  drawLocal: i.drawLocal,
                  sendOp: i.sendOp,
                  onShape: () => r(`snap`),
                  label: i.amDrawer ? `Bảng vẽ của bạn` : `Tranh của ${j}`,
                  children: [
                    (0, X.jsx)(it, { session: i }),
                    (0, X.jsx)(mt, { session: i }),
                    (0, X.jsx)(st, { session: i }),
                    (0, X.jsx)(lt, { session: i }),
                  ],
                }),
              }),
              (0, X.jsx)(`div`, {
                className: `ve-doan-row`,
                children: A
                  ? (0, X.jsx)(nt, { session: i, pen: D, onPen: O, sound: r })
                  : (0, X.jsx)(Je, { session: i }, `${i.game}:${i.turn}`),
              }),
              (0, X.jsxs)(`div`, {
                className: `ve-doan-side`,
                children: [
                  (0, X.jsx)(We, { session: C, bubbles: S }),
                  (0, X.jsx)(qe, { session: C }),
                ],
              }),
            ],
          }),
        (0, X.jsxs)(`div`, {
          className: `ve-doan-overlays`,
          children: [
            c &&
              (0, X.jsx)(h, {
                result: me(C),
                onNext: p,
                onViewBoard: y,
                viewBoardLabel: `Xem tranh`,
                art: (0, X.jsx)(Le, { pictures: F, nameOf: (e) => U(C, e) }),
              }),
            l && (0, X.jsx)(M, { session: i, bubbles: S }),
            (0, X.jsx)(b, {
              dockRef: o,
              className: `ve-doan-bottom`,
              children: i.isSpectator
                ? (0, X.jsx)(v, {
                    session: i,
                    onShowResult: u && i.matchStatus !== `playing` ? x : null,
                  })
                : (0, X.jsxs)(`div`, {
                    className: `ve-doan-action-bar`,
                    "data-empty":
                      (!u &&
                        !(
                          i.phase === `draw` &&
                          !i.amDrawer &&
                          i.inGame &&
                          i.matchStatus === `playing`
                        )) ||
                      void 0,
                    children: [
                      (0, X.jsx)(ht, { session: i }),
                      u &&
                        i.matchStatus !== `playing` &&
                        (0, X.jsx)(_, { className: `btn game-btn`, onClick: x }),
                    ],
                  }),
            }),
          ],
        }),
      ],
    }),
  });
}
export { un as default };
