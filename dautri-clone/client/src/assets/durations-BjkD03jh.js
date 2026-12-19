import { Bt as e } from "./dist-BHXiPZMe.js";
var t = { 120: `2 phút`, 180: `3 phút`, 300: `5 phút`, 0: `Không giới hạn` },
  n = 700,
  r = 60,
  i = 240,
  a = { sweepMs: 180, popMs: 220 };
function o(e) {
  let t = (7 * a.sweepMs) / 8 + a.popMs;
  return (Math.max(0, e - t) * 8) / 7;
}
var s = { openMs: 160, lettersAt: 130, stepMs: 32, dropMs: 120, swapAt: 140 };
function c(e, t) {
  let { lettersAt: n, stepMs: r, dropMs: i, swapAt: a } = s;
  return (t ? n : a) + ([...e].length - 1) * r + i;
}
function l({ stuck: e, win: t, record: n, alone: r }) {
  let i = e ? 650 : 200,
    a = t && n && !r,
    o = i + (a ? 1400 : 1050),
    s = n ? o + (a ? 1600 : 1750) : i + (t ? 2100 : 1650);
  return { word: i, record: o, hurry: i + 600, close: s - 200, result: s };
}
var u = {
    clearPop: 60,
    clearPopBig: 130,
    clearStep: 16,
    stoneLand: 200,
    burstBlow: 90,
    trayStagger: r,
    trayPop: i,
    burstWindup: n,
    burstLate: 150,
    burstTrayIn: 250,
    burstTrayColour: i,
    burstRefill: a,
    burstFlashes: [0, 0.45, 0.75],
    burstRowStep: o(e.stunMs - n) / 8,
    readyCount: 1e3,
    readyNumber: { drop: 110, rowStep: 18, stand: 820 },
  },
  d = { step: 18, drop: 90, hold: 600, rollDelay: 60, roll: 220, settle: 620, fly: 420 };
function f(e) {
  let t = d;
  return (e >= 100 ? t.rollDelay + t.roll + t.settle : t.hold) + t.fly;
}
export { l as a, o as c, d as i, s as n, c as o, u as r, f as s, t };
