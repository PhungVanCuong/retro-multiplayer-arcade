import { en as e } from "./index-CZ_B3WAM.js";
import { t } from "./phaser.esm-CTbIuaw5.js";
import { t as n } from "./fonts-CL3vIUaA.js";
var r = { testString: `|MÉqsẮẪỄỖỮỸgjpy`, padding: { top: 6, bottom: 2 } },
  i = { delayMs: 650, dim: 0.38 },
  a = [16436245, 7323530, 15680580, 9537504, 15921124, 3718648],
  o = { rise: 34, riseMs: 760, durationMs: 1250 },
  s = {
    chunksPerSide: 5,
    burst: [50, 130],
    push: 90,
    lift: 110,
    gravity: 1100,
    durationMs: 560,
    shakeMs: 110,
    shake: 0.006,
  },
  c = (e) => Math.max(1, Math.ceil(3 / e.unit)),
  l = {
    small: { size: 16, weight: `800`, durationMs: 1200 },
    money: { size: 22, weight: `800`, durationMs: 1300 },
    big: { size: 30, weight: `900`, durationMs: 1700 },
  },
  u = new WeakMap();
function d(i, a, s, d, f, p, m = {}) {
  let { unit: h } = a,
    g = m.tier ? l[m.tier] : null,
    _ = m.size ?? g?.size ?? 26,
    v = m.durationMs ?? g?.durationMs ?? o.durationMs,
    y = i.add
      .text(s, d, f, {
        fontFamily: n,
        fontSize: `${_ * h}px`,
        fontStyle: g?.weight ?? `800`,
        color: m.color ?? (p === `warn` ? `#ff5a4e` : `#fff7e0`),
        align: `center`,
        stroke: `#1c1f26`,
        strokeThickness: Math.max(2, _ * 0.2) * h,
        shadow: {
          offsetX: 0,
          offsetY: Math.max(1.5, _ * 0.08) * h,
          color: `rgba(10, 14, 20, 0.55)`,
          blur: 0,
          stroke: !0,
          fill: !0,
        },
        resolution: c(a),
        ...r,
      })
      .setOrigin(0.5)
      .setDepth(m.depth ?? 10);
  y.texture.setFilter(t.Textures.FilterMode.LINEAR);
  let b = y.width / 2 + 6 * h;
  y.setX(t.Math.Clamp(s, b, a.width - b));
  let x = u.get(i) ?? [];
  u.set(i, x);
  let S = x
    .filter((e) => e.label.active && Math.abs(e.x - s) < 40 * h && Math.abs(e.y - d) < 60 * h)
    .reduce((e, t) => e + t.height * 0.8, 0);
  y.setY(y.y - S);
  let C = { x: s, y: d, height: y.height, label: y };
  x.push(C);
  let w = () => {
    let e = x.indexOf(C);
    (e >= 0 && x.splice(e, 1), y.destroy());
  };
  if (e()) {
    i.time.delayedCall(v, w);
    return;
  }
  let T = m.tier === `big`,
    E = T ? 240 : 160,
    D = o.riseMs,
    O = Math.max(0, v - E - D);
  if (
    (y.setScale(T ? 1.7 : 0.6).setAlpha(0),
    i.tweens.add({ targets: y, scale: 1, alpha: 1, duration: E, ease: `Back.easeOut` }),
    m.motion === `pop`)
  ) {
    i.tweens.add({
      targets: y,
      scale: 0,
      alpha: 0,
      delay: Math.max(E, v - 180),
      duration: 180,
      ease: `Back.easeIn`,
      onComplete: w,
    });
    return;
  }
  (T && i.time.delayedCall(E * 0.6, () => i.cameras.main.shake(90, 0.003)),
    i.tweens.add({
      targets: y,
      y: y.y - o.rise * h * (_ / 26),
      delay: E + O,
      duration: D,
      ease: `Quad.easeOut`,
    }),
    i.tweens.add({
      targets: y,
      alpha: 0,
      delay: E + O + D * 0.35,
      duration: D * 0.65,
      ease: `Quad.easeIn`,
      onComplete: w,
    }));
}
function f(e, n, r, i, a, o = !0) {
  let { unit: c } = n,
    l = (e) => (o ? e.setTint(16777215).setTintMode(t.TintModes.FILL) : e);
  (l(r),
    e.time.delayedCall(a, () => {
      let { x: n, y: a, scaleX: u } = r,
        d = r.texture.key,
        { width: f, height: p } = r.frame;
      r.destroy();
      let m = Math.max(4, Math.round(Math.max(f, p) / s.chunksPerSide)),
        h = [];
      for (let r = 0; r < p; r += m)
        for (let o = 0; o < f; o += m) {
          let g = (o + m / 2 - f / 2) * u,
            _ = (r + m / 2 - p / 2) * u,
            v = Math.hypot(g, _) || 1,
            y = t.Math.Between(s.burst[0], s.burst[1]) * c;
          h.push({
            image: l(e.add.image(n, a, d).setScale(u).setCrop(o, r, m, m).setDepth(5)),
            vx: (g / v) * y + i.x * s.push * c,
            vy: (_ / v) * y + i.y * s.push * c - s.lift * c,
            spin: t.Math.Between(-240, 240),
          });
        }
      let g = { t: 0 };
      (e.tweens.add({
        targets: g,
        t: 1,
        duration: s.durationMs,
        onUpdate: () => {
          let e = (g.t * s.durationMs) / 1e3;
          for (let t of h)
            (t.image.setPosition(
              Math.round(n + t.vx * e),
              Math.round(a + t.vy * e + 0.5 * s.gravity * c * e * e),
            ),
              t.image.setAngle(t.spin * e).setAlpha(1 - g.t * g.t),
              o && g.t > 0.12 && t.image.clearTint());
        },
        onComplete: () => h.forEach((e) => e.image.destroy()),
      }),
        e.cameras.main.shake(s.shakeMs, s.shake));
    }));
}
var p = {
    squash: 0.14,
    heavySquash: 0.24,
    ms: 150,
    dust: 5,
    heavyDust: 9,
    dustMs: 300,
    hitstopMs: 70,
  },
  m = [15258800, 13809806, 12558454];
function h(e, n, r, i, a = !1) {
  let o = a ? p.heavySquash : p.squash;
  (r.setScale(i * (1 + o), i * (1 - o)),
    e.tweens.add({ targets: r, scaleX: i, scaleY: i, duration: p.ms, ease: `Back.easeOut` }));
  let { unit: s } = n,
    c = r.y + r.displayHeight * 0.4,
    l = a ? p.heavyDust : p.dust;
  for (let n = 0; n < l; n++) {
    let i = n % 2 == 0 ? -1 : 1,
      o = Math.max(1, Math.round(t.Math.Between(2, 4) * s)),
      l = e.add
        .rectangle(
          Math.round(r.x + i * r.displayWidth * t.Math.FloatBetween(0.15, 0.4)),
          Math.round(c),
          o,
          o,
          t.Utils.Array.GetRandom(m),
        )
        .setDepth(4),
      u = i * t.Math.Between(10, a ? 30 : 20) * s;
    e.tweens.add({
      targets: l,
      x: l.x + u,
      y: l.y - t.Math.Between(4, 12) * s,
      alpha: 0,
      duration: p.dustMs + t.Math.Between(0, 120),
      ease: `Quad.easeOut`,
      onComplete: () => l.destroy(),
    });
  }
  a &&
    (e.tweens.pauseAll(),
    window.setTimeout(() => e.sys.settings.active && e.tweens.resumeAll(), p.hitstopMs));
}
function g(e, t, n) {
  if ((e.tweens.killTweensOf(t), t.setTint(10132134), n)) {
    t.setAngle(90);
    return;
  }
  e.tweens.add({ targets: t, angle: 90, duration: 520, ease: `Bounce.easeOut` });
}
function _(e, t, n) {
  e.tweens.add({
    targets: n,
    y: n.y - 10 * t.unit,
    duration: 160,
    yoyo: !0,
    repeat: 1,
    ease: `Quad.easeOut`,
  });
}
function v(e, n, { from: r, depth: i = 8 } = {}) {
  let { unit: o, width: s, height: c } = n,
    l = r ? r.y : c + 10 * o,
    u = Array.from({ length: 70 }, () => {
      let n = e.add
          .rectangle(
            r ? r.x : t.Math.Between(40 * o, s - 40 * o),
            l,
            6 * o,
            t.Math.Between(4, 9) * o,
            t.Utils.Array.GetRandom(a),
          )
          .setDepth(i),
        c = t.Math.DegToRad(t.Math.Between(-160, -20)),
        u = t.Math.Between(150, 680);
      return {
        rect: n,
        x: n.x,
        vx: (r ? Math.cos(c) * u * 0.7 : t.Math.Between(-90, 90)) * o,
        vy: (r ? Math.sin(c) * u : -t.Math.Between(420, 720)) * o,
        spin: t.Math.Between(-540, 540),
      };
    }),
    d = { t: 0 },
    f = 1900;
  return (
    e.tweens.add({
      targets: d,
      t: 1,
      duration: f,
      onUpdate: () => {
        let e = (d.t * f) / 1e3;
        for (let t of u)
          (t.rect.setPosition(
            Math.round(t.x + t.vx * e + Math.sin(e * 6 + t.x) * 6 * o),
            Math.round(l + t.vy * e + 310 * o * e * e),
          ),
            t.rect.setAngle(t.spin * e).setAlpha(d.t < 0.75 ? 1 : (1 - d.t) * 4));
      },
      onComplete: () => u.forEach((e) => e.rect.destroy()),
    }),
    u.map((e) => e.rect)
  );
}
export { _ as a, g as c, d as i, r as n, h as o, v as r, f as s, i as t };
