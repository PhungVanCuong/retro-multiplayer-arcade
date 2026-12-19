import { en as e } from "./index-CZ_B3WAM.js";
import { t } from "./phaser.esm-CTbIuaw5.js";
import { t as n } from "./fonts-CL3vIUaA.js";
import { i as r, n as i } from "./boardFx-BKhpmnDw.js";
import { n as a } from "./sceneFx-CLnYWPzj.js";
var o = [`float`, `flash`, `stamp`, `pop`, `wave`, `banner`, `burst`],
  s = {
    float: `Bay lên`,
    flash: `Bật nhanh`,
    stamp: `Đóng dấu`,
    pop: `Bật từng chữ`,
    wave: `Gợn sóng`,
    banner: `Băng rôn`,
    burst: `Bùng nổ`,
  },
  c = `#1c1f26`;
function l(e, t, r = e.o.size) {
  let { scene: a, stage: o, o: s } = e;
  return a.add
    .text(0, 0, t, {
      fontFamily: n,
      fontSize: `${r * o.unit}px`,
      fontStyle: `900`,
      color: s.color,
      stroke: c,
      strokeThickness: Math.max(2, r * 0.2) * o.unit,
      shadow: {
        offsetX: 0,
        offsetY: Math.max(1.5, r * 0.09) * o.unit,
        color: `rgba(10, 14, 20, 0.55)`,
        blur: 0,
        stroke: !0,
        fill: !0,
      },
      ...i,
    })
    .setOrigin(0.5)
    .setDepth(s.depth);
}
function u(e) {
  return typeof Intl < `u` && `Segmenter` in Intl
    ? [...new Intl.Segmenter(`vi`, { granularity: `grapheme` }).segment(e)].map((e) => e.segment)
    : [...e];
}
function d(e) {
  let t = u(e.text).map((t) => l(e, t)),
    n = e.o.size * e.stage.unit * 0.08,
    r = t.map((e) => e.width - n),
    i = r.reduce((e, t) => e + t, 0),
    a = e.x - i / 2;
  return (
    t.forEach((t, n) => {
      (t.setPosition(a + r[n] / 2, e.y), (a += r[n]));
    }),
    t
  );
}
var f = (e, t) =>
    new Promise((n) => e.tweens.add({ ...t, onComplete: () => n(), onStop: () => n() })),
  p = (e, t) => new Promise((n) => e.time.delayedCall(t, () => n()));
async function m(e, t, n) {
  await Promise.all(
    t.map((t, r) =>
      f(e, {
        targets: t,
        scale: 0,
        alpha: 0,
        y: t.y + n,
        delay: r * 40,
        duration: 200,
        ease: `Back.easeIn`,
        easeParams: [2],
      }),
    ),
  );
  for (let e of t) e.destroy();
}
async function h(e) {
  let { scene: t, o: n } = e,
    r = l(e, e.text).setPosition(e.x, e.y).setScale(0);
  (await f(t, { targets: r, scale: 1.25, duration: 110, ease: `Quad.easeOut` }),
    n.onImpact?.(),
    await f(t, { targets: r, scale: 1, duration: 90, ease: `Quad.easeIn` }),
    await p(t, n.holdMs),
    await f(t, { targets: r, scale: 1.15, duration: 60, ease: `Quad.easeOut` }),
    await f(t, { targets: r, scale: 0, duration: 120, ease: `Back.easeIn`, easeParams: [2] }),
    r.destroy());
}
async function g(e) {
  let { scene: t, o: n } = e,
    r = l(e, e.text).setPosition(e.x, e.y).setScale(3.2).setAlpha(0).setAngle(-14);
  (await f(t, { targets: r, scale: 1, alpha: 1, angle: -6, duration: 190, ease: `Quad.easeIn` }),
    n.onImpact?.());
  let i = l(e, e.text).setPosition(e.x, e.y).setAngle(-6).setAlpha(0.5);
  (t.tweens.add({
    targets: i,
    scale: 1.5,
    alpha: 0,
    duration: 420,
    ease: `Cubic.easeOut`,
    onComplete: () => i.destroy(),
  }),
    await f(t, {
      targets: r,
      scaleX: 1.12,
      scaleY: 0.9,
      duration: 70,
      yoyo: !0,
      ease: `Quad.easeOut`,
    }),
    await p(t, n.holdMs),
    await f(t, { targets: r, alpha: 0, scale: 0.92, duration: 280, ease: `Quad.easeIn` }),
    r.destroy());
}
async function _(e) {
  let { scene: t, stage: n, o: r } = e,
    i = d(e),
    a = r.size * n.unit * 0.6;
  (await Promise.all(
    i.map((e, n) => {
      let r = e.y;
      return (
        e.setScale(0).setY(r + a),
        f(t, {
          targets: e,
          scale: 1,
          y: r,
          delay: n * 55,
          duration: 320,
          ease: `Back.easeOut`,
          easeParams: [3],
        })
      );
    }),
  ),
    await p(t, r.holdMs),
    await m(t, i, r.size * n.unit * 0.4));
}
async function v(e) {
  let { scene: t, stage: n, o: r } = e,
    i = d(e),
    a = r.size * n.unit * 0.28,
    o = i.map((e) => e.y);
  (i.forEach((e) => e.setAlpha(0)), await f(t, { targets: i, alpha: 1, duration: 200 }));
  let s = { t: 0 },
    c = 700 + r.holdMs;
  (await f(t, {
    targets: s,
    t: 1,
    duration: c,
    onUpdate: () => {
      let e = s.t * c;
      i.forEach((t, n) => {
        let r = 1 - s.t * s.t;
        (t.setY(o[n] - Math.sin(e * 0.011 - n * 0.6) * a * r),
          t.setAngle(Math.cos(e * 0.011 - n * 0.6) * 6 * r));
      });
    },
  }),
    await m(t, i, 0));
}
var y = {
  info: { top: 13121839, bottom: 8264983, tail: 6165520, trim: 15909434 },
  warn: { top: 4864600, bottom: 2365998, tail: 1577247, trim: 16747130 },
};
async function b(e) {
  let { scene: t, stage: n, o: r } = e,
    i = n.unit,
    a = l(e, e.text).setPosition(e.x, e.y),
    o = a.height * 1.55,
    s = Math.min(t.scale.width * 0.9, a.width + r.size * i * 3.2),
    c = y[r.tone],
    u = o * 0.75,
    d = o * 0.22,
    m = o * 0.3,
    h = t.add
      .graphics()
      .setDepth(r.depth - 0.2)
      .setPosition(e.x, e.y);
  for (let e of [-1, 1]) {
    let t = e * (s / 2 - u * 0.35),
      n = e * (s / 2 + u);
    (h.fillStyle(c.tail, 1),
      h.fillPoints(
        [
          { x: t, y: -o / 2 + d },
          { x: n, y: -o / 2 + d },
          { x: n - e * m, y: d },
          { x: n, y: o / 2 + d },
          { x: t, y: o / 2 + d },
        ],
        !0,
      ),
      h.lineStyle(Math.max(1.5, 2 * i), 1840914, 1),
      h.strokePoints(
        [
          { x: t, y: -o / 2 + d },
          { x: n, y: -o / 2 + d },
          { x: n - e * m, y: d },
          { x: n, y: o / 2 + d },
          { x: t, y: o / 2 + d },
        ],
        !0,
      ),
      h.fillStyle(0, 0.45),
      h.fillTriangle(
        (s / 2) * e,
        o / 2,
        e * (s / 2 - u * 0.35),
        o / 2 + d,
        e * (s / 2 - u * 0.35),
        o / 2,
      ));
  }
  h.setAlpha(0);
  let g = t.add
    .graphics()
    .setDepth(r.depth - 0.1)
    .setPosition(e.x, e.y);
  (g.fillStyle(0, 0.3),
    g.fillRect(-s / 2 + 3 * i, -o / 2 + 5 * i, s, o),
    g.fillGradientStyle(c.top, c.top, c.bottom, c.bottom, 1),
    g.fillRect(-s / 2, -o / 2, s, o),
    g.fillStyle(16777215, 0.12),
    g.fillRect(-s / 2, -o / 2, s, o * 0.32),
    g.lineStyle(Math.max(1.5, 2 * i), c.trim, 1),
    g.lineBetween(-s / 2 + 4 * i, -o / 2 + 5 * i, s / 2 - 4 * i, -o / 2 + 5 * i),
    g.lineBetween(-s / 2 + 4 * i, o / 2 - 5 * i, s / 2 - 4 * i, o / 2 - 5 * i),
    g.lineStyle(Math.max(1.5, 2.5 * i), 1840914, 1),
    g.strokeRect(-s / 2, -o / 2, s, o));
  for (let e of [-1, 1]) {
    let t = e * (a.width / 2 + r.size * i * 0.7),
      n = r.size * i * 0.18;
    (g.fillStyle(c.trim, 1),
      g.fillPoints(
        [
          { x: t, y: -n },
          { x: t + n, y: 0 },
          { x: t, y: n },
          { x: t - n, y: 0 },
        ],
        !0,
      ));
  }
  (g.setScale(0, 1),
    a.setScale(0.7).setAlpha(0),
    await f(t, { targets: g, scaleX: 1, duration: 340, ease: `Back.easeOut`, easeParams: [1.4] }),
    t.tweens.add({ targets: h, alpha: 1, duration: 160 }),
    await f(t, {
      targets: a,
      scale: 1,
      alpha: 1,
      duration: 220,
      ease: `Back.easeOut`,
      easeParams: [2.5],
    }),
    r.onImpact?.(),
    await p(t, r.holdMs),
    t.tweens.add({ targets: [a, h], alpha: 0, duration: 160 }),
    await f(t, {
      targets: g,
      scaleX: 0,
      alpha: 0.6,
      duration: 260,
      ease: `Back.easeIn`,
      easeParams: [1.2],
    }));
  for (let e of [h, g, a]) e.destroy();
}
async function x(e) {
  let { scene: n, stage: r, o: i } = e,
    o = a(n, `text-fx-glow`),
    s = i.size * r.unit * 4,
    c = n.add
      .graphics()
      .setDepth(i.depth - 0.2)
      .setBlendMode(t.BlendModes.ADD)
      .setPosition(e.x, e.y),
    u = t.Display.Color.HexStringToColor(i.color).color;
  for (let e = 0; e < 12; e++) {
    let t = (Math.PI * 2 * e) / 12;
    (c.fillStyle(u, 0.35),
      c.fillTriangle(
        0,
        0,
        Math.cos(t - 0.09) * s,
        Math.sin(t - 0.09) * s,
        Math.cos(t + 0.09) * s,
        Math.sin(t + 0.09) * s,
      ));
  }
  c.setScale(0);
  let d = n.add
      .image(e.x, e.y, o)
      .setTint(u)
      .setBlendMode(t.BlendModes.ADD)
      .setDepth(i.depth - 0.1)
      .setScale(0)
      .setAlpha(0.8),
    m = l(e, e.text).setPosition(e.x, e.y).setScale(0);
  (n.tweens.add({
    targets: c,
    scale: 1,
    angle: 70,
    duration: 1100 + i.holdMs,
    ease: `Sine.easeOut`,
  }),
    n.tweens.add({ targets: d, scale: (s * 1.4) / 128, duration: 300, ease: `Quad.easeOut` }),
    await f(n, {
      targets: m,
      scale: 1,
      duration: 480,
      ease: `Elastic.easeOut`,
      easeParams: [1.1, 0.5],
    }),
    i.onImpact?.());
  for (let a = 0; a < 10; a++) {
    let a = Math.random() * Math.PI * 2,
      c = n.add
        .image(e.x, e.y, o)
        .setTint(16773568)
        .setBlendMode(t.BlendModes.ADD)
        .setDepth(i.depth)
        .setScale((8 * r.unit) / 128);
    n.tweens.add({
      targets: c,
      x: e.x + Math.cos(a) * s * 0.8,
      y: e.y + Math.sin(a) * s * 0.8,
      alpha: 0,
      duration: 650,
      ease: `Quad.easeOut`,
      onComplete: () => c.destroy(),
    });
  }
  (await p(n, i.holdMs),
    n.tweens.killTweensOf([c, d]),
    await f(n, {
      targets: [c, d, m],
      scale: 0,
      duration: 220,
      ease: `Back.easeIn`,
      easeParams: [2.5],
    }),
    c.destroy(),
    d.destroy(),
    m.destroy());
}
var S = { float: 0, flash: 650, stamp: 800, pop: 700, wave: 500, banner: 900, burst: 800 };
function C(t, n, i, a, o, s, c = {}) {
  let l = c.tone ?? `info`,
    u = {
      size: c.size ?? 26,
      color: c.color ?? (l === `warn` ? `#ff5a4e` : `#fff7e0`),
      tone: l,
      holdMs: c.holdMs ?? S[i],
      depth: c.depth ?? 22,
      onImpact: c.onImpact,
    };
  if (i === `float` || e())
    return (
      r(t, n, a, o, s, l, {
        size: u.size,
        color: u.color,
        depth: u.depth,
        durationMs: 1200 + u.holdMs,
      }),
      u.onImpact?.(),
      p(t, 1200 + u.holdMs)
    );
  let d = { scene: t, stage: n, x: a, y: o, text: s, o: u },
    f = { flash: h, stamp: g, pop: _, wave: v, banner: b, burst: x }[i];
  return f(d);
}
export { o as n, C as r, s as t };
