import { a as e, i as t, n } from "./rotation3d-BkJgz-75.js";
var r = {
    1: { x: 0, y: 0, z: 1 },
    6: { x: 0, y: 0, z: -1 },
    2: { x: 0, y: 1, z: 0 },
    5: { x: 0, y: -1, z: 0 },
    3: { x: 1, y: 0, z: 0 },
    4: { x: -1, y: 0, z: 0 },
  },
  i = {
    1: [[0, 0]],
    2: [
      [-0.5, -0.5],
      [0.5, 0.5],
    ],
    3: [
      [-0.5, -0.5],
      [0, 0],
      [0.5, 0.5],
    ],
    4: [
      [-0.5, -0.5],
      [0.5, -0.5],
      [-0.5, 0.5],
      [0.5, 0.5],
    ],
    5: [
      [-0.5, -0.5],
      [0.5, -0.5],
      [0, 0],
      [-0.5, 0.5],
      [0.5, 0.5],
    ],
    6: [
      [-0.5, -0.55],
      [0.5, -0.55],
      [-0.5, 0],
      [0.5, 0],
      [-0.5, 0.55],
      [0.5, 0.55],
    ],
  },
  a = (e, t) => ({ x: e.y * t.z - e.z * t.y, y: e.z * t.x - e.x * t.z, z: e.x * t.y - e.y * t.x }),
  o = (e, t) => e.x * t.x + e.y * t.y + e.z * t.z;
function s(e) {
  let t = a(Math.abs(e.z) > 0.5 ? { x: 1, y: 0, z: 0 } : { x: 0, y: 0, z: 1 }, e);
  return [t, a(e, t)];
}
function c(n, i = 0, s = 0.32) {
  let c = r[n] ?? r[1],
    l = { x: 0, y: 0, z: 1 },
    u = a(c, l),
    d = Math.hypot(u.x, u.y, u.z),
    f = o(c, l),
    p;
  return (
    (p =
      d < 1e-6
        ? f > 0
          ? e({ x: 0, y: 0, z: 1 }, 0)
          : e({ x: 1, y: 0, z: 0 }, Math.PI)
        : e({ x: u.x / d, y: u.y / d, z: u.z / d }, Math.atan2(d, f))),
    t(e({ x: 1, y: 0, z: 0 }, -s), t(e({ x: 0, y: 0, z: 1 }, i), p))
  );
}
function l(n, r, i, a) {
  let o = 1 - (1 - Math.min(1, Math.max(0, a))) ** 3;
  return t(n, e(r, i * Math.PI * 2 * (1 - o)));
}
function u(e, t, n) {
  (e.beginPath(), e.moveTo(t[0].x, t[0].y));
  for (let n of t.slice(1)) e.lineTo(n.x, n.y);
  (e.closePath(), n ? e.fillPath() : e.strokePath());
}
var d = { body: 16447210, edge: 2762544, pip: 13116972 },
  f = (e, t) => {
    let n = Math.round(((e >> 16) & 255) * t),
      r = Math.round(((e >> 8) & 255) * t),
      i = Math.round((e & 255) * t);
    return (Math.min(255, n) << 16) | (Math.min(255, r) << 8) | Math.min(255, i);
  };
function p(e, t, a, c, l, p = d) {
  let m = c / 2,
    h = (e) => ({ x: t + e.x * m, y: a - e.y * m }),
    g = Object.entries(r)
      .map(([e, t]) => ({ value: Number(e), normal: t, turned: n(l, t) }))
      .filter((e) => e.turned.z > 0.02)
      .sort((e, t) => e.turned.z - t.turned.z);
  for (let t of g) {
    let [r, a] = s(t.normal),
      d = (e, i) =>
        h(
          n(l, {
            x: t.normal.x + r.x * e + a.x * i,
            y: t.normal.y + r.y * e + a.y * i,
            z: t.normal.z + r.z * e + a.z * i,
          }),
        ),
      m = [d(-1, -1), d(1, -1), d(1, 1), d(-1, 1)],
      g = 0.62 + 0.38 * Math.max(0, o(t.turned, { x: -0.35, y: 0.45, z: 0.82 }));
    (e.fillStyle(f(p.body, g), 1),
      u(e, m, !0),
      e.lineStyle(Math.max(1, c * 0.05), p.edge, 1),
      u(e, m, !1));
    let _ = c * 0.09 * Math.sqrt(t.turned.z);
    e.fillStyle(t.value === 1 ? p.pip : p.edge, 1);
    for (let [n, r] of i[t.value]) {
      let t = d(n * 0.9, r * 0.9);
      e.fillCircle(t.x, t.y, Math.max(0.8, _));
    }
  }
}
export { l as n, p as r, c as t };
