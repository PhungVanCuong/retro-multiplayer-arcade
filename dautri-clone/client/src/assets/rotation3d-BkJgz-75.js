var e = [1, 0, 0, 0, 1, 0, 0, 0, 1];
function t(e, t) {
  return {
    x: e[0] * t.x + e[1] * t.y + e[2] * t.z,
    y: e[3] * t.x + e[4] * t.y + e[5] * t.z,
    z: e[6] * t.x + e[7] * t.y + e[8] * t.z,
  };
}
function n(e, t) {
  let n = [];
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < 3; i++)
      n.push(e[r * 3] * t[i] + e[r * 3 + 1] * t[3 + i] + e[r * 3 + 2] * t[6 + i]);
  return n;
}
function r(e, t) {
  let n = Math.cos(t),
    r = Math.sin(t),
    i = 1 - n,
    { x: a, y: o, z: s } = e;
  return [
    i * a * a + n,
    i * a * o - r * s,
    i * a * s + r * o,
    i * a * o + r * s,
    i * o * o + n,
    i * o * s - r * a,
    i * a * s - r * o,
    i * o * s + r * a,
    i * s * s + n,
  ];
}
function i(e, t, i) {
  let a = Math.hypot(t.x, t.y, t.z);
  return a * i < 1e-9 ? e : n(r({ x: t.x / a, y: t.y / a, z: t.z / a }, a * i), e);
}
export { r as a, n as i, t as n, i as r, e as t };
