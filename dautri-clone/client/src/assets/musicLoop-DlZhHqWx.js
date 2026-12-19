import { t as e } from "./react-Cvdyeg_0.js";
import { K as t, nt as n } from "./index-CZ_B3WAM.js";
var r = e(),
  i = 0.15,
  a = 30,
  o = 0.01,
  s = 1,
  c = 0.015,
  l = new WeakMap();
function u(e) {
  let t = l.get(e);
  if (!t) {
    t = e.createBuffer(1, e.sampleRate / 2, e.sampleRate);
    let n = t.getChannelData(0);
    for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
    l.set(e, t);
  }
  return t;
}
var d = (e, t, n) => {
    let r = Math.max(0, Math.min(1, (n - e) / (t - e || 1)));
    return r * r * (3 - 2 * r);
  },
  f = class {
    ctx = null;
    master = null;
    duckGain = null;
    lowpass = null;
    highpass = null;
    dim = null;
    layerGains = [];
    audibleUntil = [];
    timer = null;
    step = 0;
    nextTime = 0;
    intensity = 0;
    muffle = 0;
    steps;
    track;
    constructor(e) {
      ((this.track = e), (this.steps = Math.max(...e.voices.map((e) => e.steps.length))));
    }
    start() {
      this.timer === null && ((this.timer = window.setInterval(() => this.tick(), a)), this.tick());
    }
    stop() {
      (this.timer !== null && window.clearInterval(this.timer), (this.timer = null));
      let { ctx: e, master: t } = this;
      (e &&
        t &&
        (t.gain.cancelScheduledValues(e.currentTime),
        t.gain.setTargetAtTime(0, e.currentTime, 0.12),
        window.setTimeout(() => t.disconnect(), 800)),
        (this.ctx = null),
        (this.master = this.duckGain = this.lowpass = this.highpass = this.dim = null),
        (this.layerGains = []),
        (this.audibleUntil = []));
    }
    setIntensity(e) {
      ((this.intensity = Math.max(0, Math.min(1, e))), this.applyMix(0.6));
    }
    setMuffle(e) {
      ((this.muffle = Math.max(0, Math.min(1, e))), this.applyMix(0.4));
    }
    duck(e, t = 0.5) {
      let { ctx: n, duckGain: r } = this;
      if (!n || !r) return;
      let i = n.currentTime,
        a = r.gain;
      (a.cancelScheduledValues(i),
        a.setValueAtTime(a.value, i),
        a.linearRampToValueAtTime(Math.max(0.05, 1 - e), i + c),
        a.setTargetAtTime(1, i + 0.06, t / 3));
    }
    build(e) {
      ((this.ctx = e),
        (this.master = e.createGain()),
        (this.master.gain.value = 0),
        (this.duckGain = e.createGain()),
        (this.lowpass = e.createBiquadFilter()),
        (this.lowpass.type = `lowpass`),
        (this.lowpass.Q.value = 0.7),
        this.lowpass.connect(this.duckGain).connect(this.master).connect(e.destination));
      let t = this.lowpass;
      this.track.muffleLows &&
        ((this.highpass = e.createBiquadFilter()),
        (this.highpass.type = `highpass`),
        (this.highpass.Q.value = 0.7),
        (this.highpass.frequency.value = 20),
        (this.dim = e.createGain()),
        this.highpass.connect(this.dim).connect(this.lowpass),
        (t = this.highpass));
      let n = 1 + this.track.layers.length;
      ((this.layerGains = Array.from({ length: n }, () => {
        let n = e.createGain();
        return ((n.gain.value = 0), n.connect(t), n);
      })),
        (this.audibleUntil = this.layerGains.map(() => 0)),
        (this.nextTime = e.currentTime + 0.05),
        (this.step = 0),
        this.applyMix(0.01));
    }
    applyMix(e) {
      let { ctx: t, lowpass: n } = this;
      if (!t || !n) return;
      let r = t.currentTime;
      (this.layerGains.forEach((t, n) => {
        let i = n === 0 ? null : this.track.layers[n - 1],
          a = i ? d(i[0], i[1], this.intensity) : 1;
        (t.gain.setTargetAtTime(a, r, e / 3),
          (this.audibleUntil[n] = a > o ? 1 / 0 : Math.min(this.audibleUntil[n] ?? 0, r + e + s)));
      }),
        n.frequency.setTargetAtTime(9e3 * (500 / 9e3) ** this.muffle, r, e / 3));
      let { highpass: i, dim: a } = this;
      i &&
        a &&
        this.track.muffleLows &&
        (i.frequency.setTargetAtTime(20 * (this.track.muffleLows / 20) ** this.muffle, r, e / 3),
        a.gain.setTargetAtTime(1 - 0.5 * this.muffle, r, e / 3));
    }
    tick() {
      let e = this.ctx ?? t();
      if (!e) return;
      this.master || this.build(e);
      let r = n(),
        a = typeof document < `u` && document.visibilityState === `hidden`,
        o = r.enabled.music && !a ? (r.volume / 100) * this.track.level : 0;
      (this.master.gain.setTargetAtTime(o, e.currentTime, 0.15),
        this.nextTime < e.currentTime - 0.25 && (this.nextTime = e.currentTime + 0.05));
      let s = 60 / this.track.bpm / this.track.stepsPerBeat;
      for (; this.nextTime < e.currentTime + i;) {
        if (o > 0)
          for (let t of this.track.voices)
            this.nextTime < (this.audibleUntil[t.layer] ?? 1 / 0) &&
              this.play(e, t, this.step, this.nextTime, s);
        ((this.nextTime += s), (this.step = (this.step + 1) % this.steps));
      }
    }
    play(e, t, n, r, i) {
      let a = t.steps[n % t.steps.length] ?? 0;
      if (!a) return;
      let o = this.layerGains[t.layer] ?? this.layerGains[0],
        s = t.length * i,
        c = e.createGain();
      if ((c.connect(o), t.sound === `kick`)) {
        let n = e.createOscillator();
        (n.frequency.setValueAtTime(140, r),
          n.frequency.exponentialRampToValueAtTime(45, r + 0.12),
          c.gain.setValueAtTime(t.level, r),
          c.gain.exponentialRampToValueAtTime(1e-4, r + 0.18),
          n.connect(c),
          n.start(r),
          n.stop(r + 0.2));
        return;
      }
      if (t.sound === `snare` || t.sound === `hat`) {
        let n = e.createBufferSource();
        n.buffer = u(e);
        let i = e.createBiquadFilter();
        ((i.type = t.sound === `hat` ? `highpass` : `bandpass`),
          (i.frequency.value = t.sound === `hat` ? 7e3 : 1800));
        let a = t.sound === `hat` ? 0.04 : 0.13;
        (c.gain.setValueAtTime(t.level, r),
          c.gain.exponentialRampToValueAtTime(1e-4, r + a),
          n.connect(i).connect(c),
          n.start(r, Math.random() * 0.3),
          n.stop(r + a + 0.02));
        return;
      }
      let l = e.createOscillator();
      ((l.type = t.sound),
        l.frequency.setValueAtTime(a, r),
        c.gain.setValueAtTime(0, r),
        c.gain.linearRampToValueAtTime(t.level, r + 0.008),
        c.gain.setTargetAtTime(t.level * 0.6, r + 0.02, s / 3),
        c.gain.setTargetAtTime(0, r + s * 0.85, 0.03),
        l.connect(c),
        l.start(r),
        l.stop(r + s + 0.2));
    }
  };
function p(e, { on: t, intensity: n = 0, muffle: i = 0 }) {
  let a = (0, r.useRef)(null);
  return (
    (0, r.useEffect)(() => {
      if (!t) return;
      let n = new f(e);
      return (
        (a.current = n),
        n.start(),
        () => {
          (n.stop(), a.current === n && (a.current = null));
        }
      );
    }, [t, e]),
    (0, r.useEffect)(() => {
      a.current?.setIntensity(n);
    }, [n, t]),
    (0, r.useEffect)(() => {
      a.current?.setMuffle(i);
    }, [i, t]),
    a
  );
}
export { p as t };
