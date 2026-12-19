import { st as e } from "./index-CZ_B3WAM.js";
import { c as t, d as n, l as r, n as i, r as a, u as o } from "./synthKit-BOeSF1tX.js";
var s = {
  shuffle: t((e, t, n, r) => {
    let a = 0;
    for (let s = 0; s < 8; s++)
      (i(e, t, n, r, {
        at: a,
        length: 0.022,
        level: 0.32 + Math.random() * 0.14,
        filter: `bandpass`,
        freq: 1600 + Math.random() * 800,
        q: 1.1,
      }),
        o(e, t, n, r, a, 330, 170, 0.026, 0.13),
        (a += 0.016 + Math.random() * 0.004));
    o(e, t, n, r, a, 210, 90, 0.035, 0.2);
  }),
  roll: t((e, t, n, r) => {
    (i(e, t, n, r, {
      at: 0,
      length: 0.12,
      level: 0.32,
      filter: `lowpass`,
      freq: 2400,
      sweepTo: 700,
      q: 0.7,
      attack: 0.03,
    }),
      o(e, t, n, r, 0.1, 180, 90, 0.06, 0.18),
      o(e, t, n, r, 0.1, 520, 400, 0.07, 0.1));
  }),
  hover: t((e, t, n, r) => {
    (i(e, t, n, r, { at: 0, length: 0.022, level: 0.14, filter: `highpass`, freq: 3200, q: 0.7 }),
      o(e, t, n, r, 0, 1900, 1500, 0.025, 0.04));
  }),
  pick: t((e, t, n, r) => {
    (i(e, t, n, r, { at: 0, length: 0.03, level: 0.45, filter: `bandpass`, freq: 3e3, q: 1.2 }),
      o(e, t, n, r, 0.004, 700, 1150, 0.07, 0.2));
  }),
  unpick: t((e, t, n, r) => {
    (i(e, t, n, r, { at: 0, length: 0.03, level: 0.35, filter: `bandpass`, freq: 2400, q: 1.2 }),
      o(e, t, n, r, 0.004, 620, 400, 0.07, 0.18));
  }),
  deny: t((e, t, n, r) => {
    (a(e, t, n, r, 0, 150, 120, 0.07, 0.12), a(e, t, n, r, 0.09, 140, 110, 0.09, 0.12));
  }),
  zap: t((e, t, n, r) => {
    for (let a = 0; a < 9; a++)
      i(e, t, n, r, {
        at: a * 0.022 + Math.random() * 0.01,
        length: 0.03,
        level: 0.5,
        filter: `bandpass`,
        freq: 2500 + Math.random() * 3e3,
        q: 1.5,
      });
    (o(e, t, n, r, 0, 1400, 180, 0.22, 0.18),
      i(e, t, n, r, {
        at: 0.2,
        length: 0.35,
        level: 0.15,
        filter: `highpass`,
        freq: 3e3,
        attack: 0.01,
      }));
  }),
  flip: t((e, t, n, r) => {
    (i(e, t, n, r, { at: 0, length: 0.035, level: 0.4, filter: `highpass`, freq: 2200, q: 0.7 }),
      o(e, t, n, r, 0.008, 420, 260, 0.04, 0.12),
      o(e, t, n, r, 0.008, 880, 840, 0.09, 0.12));
  }),
  tableCard: r(
    e([
      { freq: 1046.5, at: 0, length: 0.12, wave: `sine`, level: 0.2 },
      { freq: 1318.5, at: 0.06, length: 0.12, wave: `sine`, level: 0.2 },
      { freq: 1568, at: 0.12, length: 0.14, wave: `sine`, level: 0.2 },
      { freq: 2093, at: 0.18, length: 0.7, wave: `sine`, level: 0.16 },
      { freq: 523.25, at: 0.18, length: 0.8, wave: `triangle`, level: 0.22 },
      { freq: 783.99, at: 0.18, length: 0.8, wave: `triangle`, level: 0.16 },
    ]),
  ),
  checkTrue: t((e, t, r, a) => {
    (i(e, t, r, a, { at: 0, length: 0.03, level: 0.25, filter: `highpass`, freq: 2600, q: 0.7 }),
      n(e, t, r, a, 0, 1046.5, 0.4, 0.3));
  }),
  checkLie: t((e, t, n, r) => {
    (o(e, t, n, r, 0, 150, 60, 0.18, 0.45), a(e, t, n, r, 0, 220, 130, 0.32, 0.22));
  }),
  truth: t((e, t, r, i) => {
    (n(e, t, r, i, 0, 1046.5, 0.35, 0.3),
      n(e, t, r, i, 0.08, 1318.5, 0.35, 0.3),
      n(e, t, r, i, 0.16, 1568, 0.6, 0.32));
  }),
  lie: t((e, t, n, r) => {
    (o(e, t, n, r, 0, 160, 55, 0.3, 0.6),
      i(e, t, n, r, {
        at: 0,
        length: 0.08,
        level: 0.35,
        filter: `lowpass`,
        freq: 1800,
        sweepTo: 400,
      }),
      a(e, t, n, r, 0, 233, 110, 0.6, 0.26),
      a(e, t, n, r, 0, 349.5, 165, 0.45, 0.1));
  }),
  bombDrop: t((e, t, n, r) => {
    (o(e, t, n, r, 0, 120, 45, 0.25, 0.7),
      i(e, t, n, r, {
        at: 0,
        length: 0.08,
        level: 0.35,
        filter: `lowpass`,
        freq: 900,
        sweepTo: 250,
      }),
      i(e, t, n, r, { at: 0.01, length: 0.12, level: 0.18, filter: `bandpass`, freq: 1900, q: 9 }));
  }),
  tick: t((e, t, n, r) => {
    (i(e, t, n, r, { at: 0, length: 0.025, level: 0.7, filter: `bandpass`, freq: 3200, q: 2.5 }),
      o(e, t, n, r, 0, 1500, 1100, 0.03, 0.15));
  }),
  snip: t((e, t, n, r) => {
    (i(e, t, n, r, {
      at: 0,
      length: 0.04,
      level: 0.35,
      filter: `highpass`,
      freq: 3500,
      q: 0.7,
      attack: 0.02,
    }),
      i(e, t, n, r, { at: 0.05, length: 0.03, level: 0.9, filter: `bandpass`, freq: 4200, q: 2 }),
      o(e, t, n, r, 0.05, 2400, 1800, 0.08, 0.12),
      i(e, t, n, r, {
        at: 0.08,
        length: 0.3,
        level: 0.12,
        filter: `highpass`,
        freq: 5e3,
        q: 0.5,
        attack: 0.02,
      }));
  }),
  boom: t((e, t, n, r) => {
    (i(e, t, n, r, { at: 0, length: 0.06, level: 0.4, filter: `highpass`, freq: 1500, q: 0.5 }),
      o(e, t, n, r, 0, 90, 24, 0.9, 0.55),
      i(e, t, n, r, {
        at: 0.005,
        length: 1.3,
        level: 0.42,
        filter: `lowpass`,
        freq: 2600,
        sweepTo: 120,
        q: 0.6,
      }),
      i(e, t, n, r, {
        at: 0.3,
        length: 1.1,
        level: 0.14,
        filter: `lowpass`,
        freq: 500,
        sweepTo: 90,
        attack: 0.2,
      }));
    for (let a = 0; a < 6; a++)
      i(e, t, n, r, {
        at: 0.35 + a * 0.09 + Math.random() * 0.05,
        length: 0.04,
        level: 0.12,
        filter: `bandpass`,
        freq: 1800 + Math.random() * 1500,
        q: 3,
      });
  }),
  defused: t((t, r, i, a) => {
    (e([
      { freq: 1318.5, at: 0, length: 0.08, wave: `square`, level: 0.12 },
      { freq: 987.77, at: 0.1, length: 0.12, wave: `square`, level: 0.12 },
      { freq: 523.25, at: 0.28, length: 0.6, wave: `sine`, level: 0.24 },
      { freq: 659.25, at: 0.28, length: 0.6, wave: `sine`, level: 0.18 },
      { freq: 783.99, at: 0.28, length: 0.6, wave: `sine`, level: 0.14 },
    ])(t, r, { start: i, pitch: a }),
      [1046.5, 1318.5, 1568, 2093].forEach((e, o) => n(t, r, i, a, 0.28 + o * 0.06, e, 0.4, 0.16)));
  }),
};
export { s as t };
