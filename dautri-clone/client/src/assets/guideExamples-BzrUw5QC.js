import { r as e, t, u as n } from "./dist-BHXiPZMe.js";
function r(e) {
  if (e.length !== 8 || e.some((e) => e.length !== 8)) throw Error(`A guide board is 8 rows of 8`);
  return e.flatMap((e) => [...e].map((e) => (e === `.` ? 0 : e === `s` ? 8 : Number(e))));
}
function i(r, i = !1) {
  let a = { ...t(1), board: [...r.board], tray: [...r.tray], score: r.score ?? 0 },
    o = r.gold,
    s = [],
    c = [],
    l = 0,
    u = null,
    d = 0;
  for (let t of r.moves) {
    let r = e(a, t, {
      seed: 1,
      mode: `timed`,
      now: 0,
      sprint: i,
      ...(o === void 0 ? {} : { gold: o }),
    });
    if (!r.ok) throw Error(`A guide move was refused: ${r.reason}`);
    ((a = r.next), s.push(r.points));
    let f = 0,
      p = !1;
    for (let e of r.events)
      (e.kind === `clear` && (c.push(e), (f = e.rows.length + e.cols.length)),
        e.kind === `gold` && ((l += e.points), (o = void 0)),
        e.kind === `boardClear` && (p = !0),
        e.kind === `burst` && (u = e.lost));
    d = n({ lines: f, boardCleared: p });
  }
  return { board: a.board, points: s, clears: c, gold: l, burst: u, score: a.score, attack: d };
}
var a = {
    board: r([
      `22...5..`,
      `33..555.`,
      `33......`,
      `4.......`,
      `44.66...`,
      `....66.1`,
      `.....777`,
      `..222777`,
    ]),
    tray: [`L4a`, `O2`, `I3h`],
    moves: [{ slot: 0, row: 5, col: 0 }],
  },
  o = {
    board: r([
      `........`,
      `........`,
      `........`,
      `33......`,
      `33....5.`,
      `2222.555`,
      `66.77744`,
      `s66777.4`,
    ]),
    tray: [`I1`, `I1`, `I1`],
    moves: [
      { slot: 0, row: 7, col: 6 },
      { slot: 1, row: 6, col: 2 },
      { slot: 2, row: 5, col: 4 },
    ],
    rows: [3, 7],
  },
  s = {
    board: r([
      `222.3355`,
      `4.1.3355`,
      `44.66.77`,
      `.2222.77`,
      `33.s.666`,
      `33.55..1`,
      `7.555.44`,
      `7.22.s4.`,
    ]),
    tray: [`I1`, `O3`, `I5h`],
    moves: [{ slot: 0, row: 1, col: 1 }],
    score: 499,
  },
  c = {
    board: r([
      `........`,
      `........`,
      `........`,
      `........`,
      `........`,
      `........`,
      `77.s...4`,
      `77ss..44`,
    ]),
    tray: [`I2h`, `I1`, `I1`],
    moves: [{ slot: 0, row: 7, col: 4 }],
    rows: [5, 7],
  },
  l = { cells: [45, 53, 54] },
  u = {
    board: r([
      `........`,
      `........`,
      `........`,
      `........`,
      `......5.`,
      `.2222555`,
      `.6677744`,
      `.s667774`,
    ]),
    tray: [`I3v`, `I1`, `I1`],
    moves: [{ slot: 0, row: 5, col: 0 }],
    rows: [4, 7],
  },
  d = {
    board: r([
      `........`,
      `........`,
      `.....33.`,
      `..222334`,
      `......44`,
      `........`,
      `........`,
      `........`,
    ]),
    tray: [`I2h`, `I1`, `I1`],
    moves: [{ slot: 0, row: 3, col: 0 }],
    gold: 29,
    rows: [2, 4],
  };
export { c as a, i as c, d as i, s as n, l as o, a as r, o as s, u as t };
