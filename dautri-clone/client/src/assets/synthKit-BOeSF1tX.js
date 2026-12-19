import { $ as e, J as t, Q as n, Y as r } from "./index-CZ_B3WAM.js";
var i = new WeakMap();
function a(e) {
  let t = i.get(e);
  if (!t) {
    t = e.createBuffer(1, e.sampleRate, e.sampleRate);
    let n = t.getChannelData(0);
    for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
    i.set(e, t);
  }
  return t;
}
function o(e, t, n, r, i) {
  let o = n + i.at,
    s = e.createBufferSource();
  s.buffer = a(e);
  let c = e.createBiquadFilter();
  ((c.type = i.filter),
    c.frequency.setValueAtTime(i.freq * r, o),
    i.sweepTo && c.frequency.exponentialRampToValueAtTime(i.sweepTo * r, o + i.length),
    (c.Q.value = i.q ?? 1));
  let l = e.createGain(),
    u = i.attack ?? 0.002;
  (l.gain.setValueAtTime(1e-4, o),
    l.gain.exponentialRampToValueAtTime(i.level, o + u),
    l.gain.exponentialRampToValueAtTime(1e-4, o + i.length),
    s.connect(c).connect(l).connect(t),
    s.start(o, Math.random() * 0.8),
    s.stop(o + i.length + 0.02));
}
function s(e, t, n, r) {
  let i = e.createGain();
  i.gain.value = n;
  let a = e.createWaveShaper(),
    o = new Float32Array(1024);
  for (let e = 0; e < o.length; e++) o[e] = Math.tanh(((e / (o.length - 1)) * 2 - 1) * 2);
  ((a.curve = o), (a.oversample = `2x`));
  let s = e.createGain();
  return ((s.gain.value = r), i.connect(a).connect(s).connect(t), i);
}
function c(e, t, n, r, i, a, o, s, c) {
  let l = n + i,
    u = e.createOscillator();
  ((u.type = `sine`),
    u.frequency.setValueAtTime(a * r, l),
    u.frequency.exponentialRampToValueAtTime(o * r, l + s));
  let d = e.createGain();
  (d.gain.setValueAtTime(1e-4, l),
    d.gain.exponentialRampToValueAtTime(c, l + 0.004),
    d.gain.exponentialRampToValueAtTime(1e-4, l + s),
    u.connect(d).connect(t),
    u.start(l),
    u.stop(l + s + 0.02));
}
function l(e, t, n, r, i, a, o, s) {
  let c = n + i;
  for (let [n, i] of [
    [1, 1],
    [2.76, 0.35],
  ]) {
    let l = e.createOscillator();
    ((l.type = `sine`), l.frequency.setValueAtTime(a * n * r, c));
    let u = e.createGain();
    (u.gain.setValueAtTime(1e-4, c),
      u.gain.exponentialRampToValueAtTime(s * i, c + 0.003),
      u.gain.exponentialRampToValueAtTime(1e-4, c + o / n),
      l.connect(u).connect(t),
      l.start(c),
      l.stop(c + o + 0.02));
  }
}
function u(e, t, n, r, i, a, o, s, c) {
  let l = n + i,
    u = e.createOscillator();
  ((u.type = `sawtooth`),
    u.frequency.setValueAtTime(a * r, l),
    u.frequency.exponentialRampToValueAtTime(o * r, l + s));
  let d = e.createBiquadFilter();
  ((d.type = `lowpass`),
    (d.Q.value = 6),
    d.frequency.setValueAtTime(2400, l),
    d.frequency.exponentialRampToValueAtTime(260, l + s));
  let f = e.createGain();
  (f.gain.setValueAtTime(1e-4, l),
    f.gain.exponentialRampToValueAtTime(c, l + 0.006),
    f.gain.exponentialRampToValueAtTime(1e-4, l + s),
    u.connect(d).connect(f).connect(t),
    u.start(l),
    u.stop(l + s + 0.02));
}
function d(e, t, n, r, i, a, o, s, c = {}) {
  let l = n + i,
    u = e.createBiquadFilter();
  ((u.type = `lowpass`), (u.Q.value = 1.2));
  let d = c.bright ?? 1800;
  (u.frequency.setValueAtTime(300, l),
    u.frequency.exponentialRampToValueAtTime(d, l + 0.05),
    u.frequency.exponentialRampToValueAtTime(d * 0.45, l + o));
  let f = e.createGain();
  (f.gain.setValueAtTime(1e-4, l),
    f.gain.exponentialRampToValueAtTime(s, l + 0.02),
    f.gain.setValueAtTime(s * 0.8, l + Math.min(0.12, o * 0.4)),
    f.gain.exponentialRampToValueAtTime(1e-4, l + o),
    u.connect(f).connect(t));
  let p = null;
  if (c.vibrato) {
    let t = e.createOscillator();
    ((t.frequency.value = 5.5),
      (p = e.createGain()),
      p.gain.setValueAtTime(0, l),
      p.gain.linearRampToValueAtTime(a * r * 0.018, l + Math.min(0.4, o * 0.5)),
      t.connect(p),
      t.start(l),
      t.stop(l + o + 0.05));
  }
  for (let t of [-7, 7]) {
    let n = e.createOscillator();
    ((n.type = `sawtooth`),
      (n.detune.value = t),
      n.frequency.setValueAtTime(a * r, l),
      c.slideTo && n.frequency.exponentialRampToValueAtTime(c.slideTo * r, l + o),
      p && p.connect(n.frequency),
      n.connect(u),
      n.start(l),
      n.stop(l + o + 0.05));
  }
}
function f(t, r, i, a) {
  let o = t.createGain();
  if ((o.connect(r), e(t, o, r, i, a))) return o;
  let s = t.createConvolver();
  s.buffer = n(t, i);
  let c = t.createGain();
  return ((c.gain.value = a), o.connect(s).connect(c).connect(r), o);
}
var p = (e) => (t, n, i) => e(t, f(t, n, r, 0.22), i),
  m = (e) => (n, r, i) => e(n, f(n, r, t, 0.3), i),
  h = (e) => p((t, n, { start: r, pitch: i }) => e(t, n, r, i)),
  g = (e) => m((t, n, { start: r, pitch: i }) => e(t, n, r, i));
export { m as a, h as c, l as d, s as i, p as l, o as n, g as o, u as r, a as s, d as t, c as u };
