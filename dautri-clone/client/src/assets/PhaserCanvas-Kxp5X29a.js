import { b as e } from "./useGameSession-BmMjMxGP.js";
import { t } from "./react-Cvdyeg_0.js";
import { t as n } from "./jsx-runtime-NZYk81nU.js";
import { o as r } from "./Modal-D1yP-8ds.js";
import { t as i } from "./staleAssets-BDXG87NR.js";
import { t as a } from "./phaser.esm-CTbIuaw5.js";
var o = t(),
  s = 7,
  c = 60;
function l() {
  return typeof window < `u` && (window.matchMedia?.(`(pointer: coarse)`).matches ?? !1);
}
function u(e) {
  return l() ? e : () => c;
}
function d(e) {
  return e.frameRate ? u(() => e.frameRate()) : l() ? () => c : null;
}
function f(e, t) {
  let n = e.step,
    r = 0,
    i = null;
  e.step = function (e, a) {
    if (((r += a), (i ??= e - a), e - i < 1e3 / t() - s)) return;
    i = e;
    let o = r;
    ((r = 0), n.call(this, e, o));
  };
}
function p(e, t = (e) => console.error(`Board frame failed`, e)) {
  let n = e.step,
    r = new Set();
  e.step = function (e, i) {
    try {
      n.call(this, e, i);
    } catch (e) {
      let n = e instanceof Error ? `${e.name}: ${e.message}` : String(e);
      r.has(n) || (r.add(n), t(e));
    }
  };
}
function m(e) {
  let t = (t) => {
    let n = new Set(Array.from(t.changedTouches, (e) => e.identifier)),
      r = new Set(Array.from(t.touches, (e) => e.identifier).filter((e) => !n.has(e)));
    for (let t of e.input.pointers.slice(1))
      t.active &&
        !r.has(t.identifier) &&
        ((t.active = !1), (t.isDown = !1), (t.primaryDown = !1), (t.buttons = 0));
  };
  return (
    window.addEventListener(`touchstart`, t, { capture: !0, passive: !0 }),
    () => window.removeEventListener(`touchstart`, t, { capture: !0 })
  );
}
function h(e, t) {
  let n = (0, o.useRef)(null),
    r = (0, o.useRef)(null);
  return (
    (0, o.useEffect)(() => {
      let i = n.current;
      if (!i) return;
      let a = e(i);
      r.current = a;
      let o = new ResizeObserver(() => {
        (a.game.scale.getParentBounds(), a.game.scale.refresh());
      });
      o.observe(i);
      let s = () => a.game.scale.updateBounds(),
        c = [`pointerdown`, `pointermove`, `touchstart`, `mousedown`];
      for (let e of c) i.addEventListener(e, s, { capture: !0, passive: !0 });
      return (
        window.addEventListener(`scroll`, s, { capture: !0, passive: !0 }),
        () => {
          for (let e of c) i.removeEventListener(e, s, { capture: !0 });
          (window.removeEventListener(`scroll`, s, { capture: !0 }),
            o.disconnect(),
            t(a),
            (r.current = null));
        }
      );
    }, [e, t]),
    { containerRef: n, handleRef: r }
  );
}
var g = n();
function _(e) {
  return Object.fromEntries(Object.keys(e.current).map((t) => [t, (...n) => e.current[t]?.(...n)]));
}
function v({
  createScene: t,
  handlers: n,
  view: s,
  size: c,
  pixelArt: l = !0,
  className: u,
  label: p,
}) {
  let v = (0, o.useRef)(n),
    y = (0, o.useContext)(e),
    C = (0, o.useRef)(y);
  (0, o.useEffect)(() => {
    ((v.current = n), (C.current = y));
  });
  let E = `fill` in c,
    M = E && c.resolution === `device`,
    N = (`maxRatio` in c && c.maxRatio) || 1 / 0,
    P = !E && `pixelFit` in c,
    F = `minWidth` in c ? c.minWidth : 0,
    I = `maxWidth` in c ? c.maxWidth : 0,
    L = `width` in c ? c.width : 0,
    R = `height` in c ? c.height : 0,
    z = c.backgroundColor ?? (E ? void 0 : `#101010`),
    B = (0, o.useCallback)(
      (e) => {
        let n = t(_(v)),
          r = M ? w(N) : (P && window.devicePixelRatio) || 1,
          o = P ? D(e, L, R) : 1,
          s = I > 0 ? k(e, R, F, I) : L,
          c = b({
            parent: e,
            width: E ? Math.max(1, Math.round(e.clientWidth * r)) : Math.max(1, Math.round(s * o)),
            height: E
              ? Math.max(1, Math.round(e.clientHeight * r))
              : Math.max(1, Math.round(R * o)),
            ...(z ? { backgroundColor: z } : { transparent: !0 }),
            pixelArt: l,
            scale:
              M || P
                ? { mode: a.Scale.NONE, zoom: 1 / r }
                : E
                  ? { mode: a.Scale.RESIZE }
                  : { mode: a.Scale.FIT, autoCenter: a.Scale.CENTER_BOTH },
            scene: [n],
          }),
          u = d(n);
        u && f(c, u);
        let p = M ? T(c, e, N) : P ? O(c, n, e, L, R) : I > 0 ? A(c, e, R, F, I) : void 0;
        return (
          c.events.once(a.Core.Events.READY, () => {
            (n.load?.on(a.Loader.Events.FILE_LOAD_ERROR, (e) => i(e.src)),
              n.load?.on(a.Loader.Events.FILE_LOAD, (e) => {
                e.xhrLoader?.getResponseHeader(`content-type`)?.includes(`text/html`) && i(e.src);
              }));
            let e = () => C.current?.();
            n.sys.settings.status >= a.Scenes.RUNNING
              ? e()
              : n.events.once(a.Scenes.Events.CREATE, e);
          }),
          { game: c, scene: n, unfollow: p, unrelease: m(c) }
        );
      },
      [z, t, M, E, R, N, I, F, l, P, L],
    ),
    { containerRef: V, handleRef: H } = h(
      B,
      (0, o.useCallback)((e) => {
        (e.unfollow?.(), e.unrelease(), x(e.game), S(e.game), e.game.destroy(!0));
      }, []),
    ),
    U = r();
  return (
    (0, o.useEffect)(() => {
      let e = H.current?.game;
      e && j(e, !U);
    }, [B, H, U]),
    (0, o.useEffect)(() => {
      H.current?.scene.setView(s);
    }, [B, H, s]),
    (0, g.jsx)(`div`, {
      ref: V,
      className: `game-container${P ? ` game-container--pixel-fit` : ``}${u ? ` ${u}` : ``}`,
      "aria-label": p,
    })
  );
}
var y = 32;
function b(e) {
  let t = { ...e, loader: { maxParallelDownloads: y } },
    n;
  try {
    n = new a.Game({ ...t, type: a.AUTO });
  } catch (e) {
    if (!(e instanceof Error && /webgl/i.test(e.message))) throw e;
    n = new a.Game({ ...t, type: a.CANVAS });
  }
  return (p(n), n);
}
function x(e) {
  let t = e.renderer;
  if (!(t instanceof a.Renderer.WebGL.WebGLRenderer)) return;
  let n = t.gl;
  e.events.once(a.Core.Events.DESTROY, () => {
    queueMicrotask(() => n.getExtension(`WEBGL_lose_context`)?.loseContext());
  });
}
function S(e) {
  e.events.once(a.Core.Events.DESTROY, () => {
    let e = a.GameObjects.Graphics.TargetCamera;
    e.renderList && (e.renderList.length = 0);
  });
}
function C(e, t, n, r) {
  (e.scale.resize(t, n), e.scale.setZoom(r));
}
function w(e) {
  return Math.min(window.devicePixelRatio || 1, e);
}
function T(e, t, n) {
  let r = ``,
    i = () => {
      if (!e.isBooted) return;
      let i = w(n),
        a = Math.max(1, Math.round(t.clientWidth * i)),
        o = Math.max(1, Math.round(t.clientHeight * i)),
        s = `${a}x${o}@${i}`;
      s !== r && ((r = s), C(e, a, o, 1 / i));
    };
  e.events.once(a.Core.Events.READY, i);
  let o = new ResizeObserver(i);
  return (
    o.observe(t),
    window.addEventListener(`resize`, i),
    () => {
      (o.disconnect(), window.removeEventListener(`resize`, i));
    }
  );
}
var E = 0.85;
function D(e, t, n) {
  let r = window.devicePixelRatio || 1,
    i = Math.min((e.clientWidth * r) / t, (e.clientHeight * r) / n);
  if (!(i > 0)) return 1;
  let a = Math.floor(i);
  return a >= 1 && a / i >= E ? a : i;
}
function O(e, t, n, r, i) {
  let o = ``,
    s = () => {
      if (!e.isBooted) return;
      let s = window.devicePixelRatio || 1,
        c = D(n, r, i),
        l = `${c}@${s}`;
      (l !== o &&
        ((o = l), C(e, Math.max(1, Math.round(r * c)), Math.max(1, Math.round(i * c)), 1 / s)),
        t.sys.settings.status >= a.Scenes.RUNNING &&
          t.cameras.main.setZoom(c).centerOn(r / 2, i / 2));
    };
  e.events.once(a.Core.Events.READY, () => {
    (s(), t.events.once(a.Scenes.Events.CREATE, s));
  });
  let c = new ResizeObserver(s);
  return (
    c.observe(n),
    window.addEventListener(`resize`, s),
    () => {
      (c.disconnect(), window.removeEventListener(`resize`, s));
    }
  );
}
function k(e, t, n, r) {
  if (!(e.clientWidth > 0 && e.clientHeight > 0)) return n;
  let i = e.clientWidth / e.clientHeight;
  return Math.max(n, Math.min(r, Math.round(t * i)));
}
function A(e, t, n, r, i) {
  let o = () => {
    if (!e.isBooted) return;
    let a = k(t, n, r, i);
    e.scale.width !== a && e.scale.setGameSize(a, n);
  };
  e.events.once(a.Core.Events.READY, o);
  let s = new ResizeObserver(o);
  return (s.observe(t), () => s.disconnect());
}
function j(e, t) {
  ((e.input.enabled = t), e.input.keyboard && (e.input.keyboard.enabled = t));
}
export { v as t };
