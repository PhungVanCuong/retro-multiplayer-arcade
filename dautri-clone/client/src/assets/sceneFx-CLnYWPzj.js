import { t as e } from "./phaser.esm-CTbIuaw5.js";
function t(e, t) {
  if (e.textures.exists(t)) return t;
  let n = document.createElement(`canvas`);
  ((n.width = 128), (n.height = 128));
  let r = n.getContext(`2d`),
    i = r.createRadialGradient(64, 64, 0, 64, 64, 64);
  return (
    i.addColorStop(0, `rgba(255, 255, 255, 1)`),
    i.addColorStop(0.45, `rgba(255, 255, 255, 0.45)`),
    i.addColorStop(1, `rgba(255, 255, 255, 0)`),
    (r.fillStyle = i),
    r.fillRect(0, 0, 128, 128),
    e.textures.addCanvas(t, n),
    t
  );
}
var n = { glow: 16726570, core: 16734778, heart: 16773568, depth: 34 };
function r(t, r, i, a = n) {
  let o = t.add.graphics().setDepth(a.depth),
    s = Math.hypot(i.x - r.x, i.y - r.y),
    c = { x: -(i.y - r.y) / (s || 1), y: (i.x - r.x) / (s || 1) },
    l = Math.max(6, Math.round(s / 40)),
    u = () =>
      Array.from({ length: l + 1 }, (t, n) => {
        let a = n / l,
          o = n === 0 || n === l ? 0 : (Math.random() - 0.5) * Math.min(46, s * 0.12);
        return new e.Math.Vector2(r.x + (i.x - r.x) * a + c.x * o, r.y + (i.y - r.y) * a + c.y * o);
      }),
    d = (e, t) => {
      let n = e.slice(0, Math.max(2, Math.ceil(t * e.length)));
      (o.clear(),
        o.lineStyle(14, a.glow, 0.25).strokePoints(n),
        o.lineStyle(7, a.core, 0.6).strokePoints(n),
        o.lineStyle(3, a.heart, 1).strokePoints(n));
    },
    f = u(),
    p = { t: 0 };
  t.tweens.add({ targets: p, t: 1, duration: 260, ease: `Quad.easeIn`, onUpdate: () => d(f, p.t) });
  for (let e = 1; e <= 3; e++)
    t.time.delayedCall(260 + e * 120, () => {
      ((f = u()), d(f, 1));
    });
  return (
    t.tweens.add({
      targets: o,
      alpha: 0,
      delay: 700,
      duration: 450,
      onComplete: () => o.destroy(),
    }),
    260
  );
}
function i(e, t, n, r = 1, i = 16777215, a) {
  (e.tweens.pauseAll(),
    e.tweens.killTweensOf(t),
    t.setFillStyle(i, 1).setAlpha(r),
    e.time.delayedCall(n, () => {
      (e.tweens.resumeAll(),
        e.tweens.add({ targets: t, alpha: 0, duration: 450, ease: `Cubic.easeOut` }),
        a?.());
    }));
}
export { t as n, i as r, r as t };
