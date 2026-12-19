import {
  An as e,
  B as t,
  Bn as n,
  Dn as r,
  Gn as i,
  Hn as a,
  In as o,
  Kn as s,
  Ln as c,
  Nn as l,
  On as u,
  Pn as d,
  Qn as f,
  Rn as p,
  Un as m,
  Vn as h,
  Wn as g,
  Yn as _,
  Zn as v,
  er as y,
  kn as b,
  qn as x,
  tr as S,
} from "./dist-BHXiPZMe.js";
import { B as ee } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as te,
  T as C,
  i as w,
  n as T,
  o as E,
  r as D,
  t as O,
  w as ne,
} from "./useGameSession-BmMjMxGP.js";
import { t as k } from "./react-Cvdyeg_0.js";
import { t as re } from "./jsx-runtime-NZYk81nU.js";
import { b as A } from "./daoChinhArt-BWktG53T.js";
import { d as ie, f as ae, l as oe, o as se, s as ce, u as le } from "./ltLook-_Efa3tZb.js";
import { gn as ue, q as de, r as fe } from "./index-CZ_B3WAM.js";
import { t as pe } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as me } from "./useResultPanel-DC9PQ5a_.js";
import { r as he } from "./useAwaySeconds-BYcLI_30.js";
import { t as ge } from "./card_draw_1-BrH9ZIKQ.js";
import { n as _e, t as ve } from "./card_draw_3-Ch6P7_Dg.js";
import { t as ye } from "./turnSound-DQ8asRmF.js";
import { t as be } from "./useCountdownTicks-wUqv8bi8.js";
import { c as j, d as M, n as N, o as P, r as xe, u as F } from "./synthKit-BOeSF1tX.js";
import { t as Se } from "./baiBipSynth-CkLJPNEL.js";
import { t as Ce } from "./useElementSize-DP6gf3lu.js";
import { t as we } from "./musicLoop-DlZhHqWx.js";
import { t as Te } from "./bot-remove-Ck0P3hOJ.js";
import { t as Ee } from "./SeatMenu-t-WeDp9k.js";
import { a as I, i as De, n as L, r as Oe, t as R } from "./LtGuide-Cyl19JoQ.js";
var z = k(),
  B = {
    C2: 65.41,
    D2: 73.42,
    F2: 87.31,
    G2: 98,
    A2: 110,
    C3: 130.81,
    D3: 146.83,
    F3: 174.61,
    G3: 196,
    A3: 220,
    C4: 261.63,
    D4: 293.66,
    F4: 349.23,
    G4: 392,
    A4: 440,
    C5: 523.25,
    D5: 587.33,
  },
  ke = 8,
  Ae = [
    { root: B.D2, tones: [B.D3, B.A3, B.D4, B.F4] },
    { root: B.D2, tones: [B.D3, B.G3, B.C4, B.D4] },
    { root: B.C2, tones: [B.C3, B.G3, B.C4, B.D4] },
    { root: B.F2, tones: [B.F3, B.A3, B.C4, B.F4] },
    { root: B.G2, tones: [B.G3, B.C4, B.D4, B.G4] },
    { root: B.F2, tones: [B.F3, B.A3, B.C4, B.D4] },
    { root: B.A2, tones: [B.A3, B.C4, B.D4, B.A4] },
    { root: B.D2, tones: [B.D3, B.A3, B.D4, B.A4] },
  ],
  je = (e) => Ae.flatMap((t) => Array.from({ length: ke }, (n, r) => e(t, r))),
  Me = [0, -1, 1, 2, 3, -1, 2, -1],
  Ne = [
    [B.A4, 0, 0, B.G4, B.A4, 0, B.C5, 0],
    [B.D5, 0, 0, 0, B.C5, 0, B.A4, 0],
    [B.G4, 0, 0, B.A4, B.G4, 0, B.D4, 0],
    [B.F4, 0, 0, 0, 0, 0, 0, 0],
    [B.G4, 0, B.A4, 0, B.C5, 0, B.D5, 0],
    [B.C5, 0, B.A4, 0, B.G4, 0, B.F4, 0],
    [B.A4, 0, 0, B.G4, B.F4, 0, B.D4, 0],
    [B.D4, 0, 0, 0, 0, 0, 0, 0],
  ].flat(),
  Pe = {
    bpm: 76,
    stepsPerBeat: 2,
    voices: [
      {
        layer: 0,
        sound: `triangle`,
        length: 6,
        level: 0.3,
        steps: je((e, t) => (t === 0 ? e.root : 0)),
      },
      {
        layer: 0,
        sound: `sine`,
        length: 3,
        level: 0.1,
        steps: je((e, t) => (t === 4 ? e.root * 2 : 0)),
      },
      {
        layer: 0,
        sound: `triangle`,
        length: 2,
        level: 0.09,
        steps: je((e, t) => (Me[t] >= 0 ? e.tones[Me[t]] : 0)),
      },
      { layer: 1, sound: `sine`, length: 3, level: 0.12, steps: Ne },
      {
        layer: 2,
        sound: `kick`,
        length: 1,
        level: 0.32,
        steps: je((e, t) => +(t === 0 || t === 6)),
      },
      { layer: 2, sound: `hat`, length: 1, level: 0.035, steps: je((e, t) => +(t % 2 == 0)) },
    ],
    layers: [
      [0.2, 0.55],
      [0.6, 0.95],
    ],
    level: 0.15,
  };
function Fe(e) {
  if (e.length === 0) return 0;
  let t = e.filter((e) => !e.alive).length / Math.max(1, e.length - 2),
    n = e.find((e) => e.role === `hoang-de`),
    r = n ? (n.alive ? 1 - (n.favour - 1) / Math.max(1, n.maxFavour - 1) : 1) : 0;
  return Math.max(0, Math.min(1, Math.max(t, r * 0.9)));
}
function Ie(e, t, n) {
  return e !== null && (e.roomId !== t?.roomId || e.revision <= n);
}
function Le(e) {
  try {
    let t = JSON.parse(e || `[]`);
    return Array.isArray(t)
      ? t.filter(
          (e) => typeof e?.kind == `string` && Object.prototype.hasOwnProperty.call(b, e.kind),
        )
      : [];
  } catch {
    return [];
  }
}
var Re = (e) => ({
    order: e.table.map((e) => e.seat),
    alive: Object.fromEntries(e.table.map((e) => [e.seat, e.alive])),
    gear: Object.fromEntries(e.table.map((e) => [e.seat, e.gear])),
  }),
  V = (e, t) => e.table.find((e) => e.seat === t),
  ze = (e) => e.playing && e.me !== null && e.phase === `turn` && e.turnSeat === e.me,
  Be = (e) => e.playing && e.me !== null && e.phase === `respond` && e.waiting.includes(e.me),
  Ve = (e) => e.playing && e.me !== null && e.phase === `pick` && e.waiting[0] === e.me,
  He = (e) => e.playing && e.me !== null && e.phase === `check` && e.waiting[0] === e.me,
  Ue = (e) =>
    e.playing &&
    e.me !== null &&
    e.phase === `keep` &&
    e.turnSeat === e.me &&
    (e.peek?.length ?? 0) > 0,
  We = (e) => Be(e) && e.escortFor !== `` && e.escortFor !== e.me,
  Ge = (e) =>
    Be(e) &&
    e.role === `hoang-de` &&
    e.crown === `ho-gia` &&
    e.pendingKind === `hac-toi` &&
    !e.escortUsed
      ? e.table
          .filter((t) => t.alive && t.seat !== e.me && t.seat !== e.pendingFrom && t.cards > 0)
          .map((e) => e.seat)
      : [],
  Ke = (e) => e.playing && e.me !== null && e.phase === `save` && e.waiting[0] === e.me,
  qe = (e) => (e.me ? (V(e, e.me)?.character ?? ``) : ``),
  Je = (e) => s(e?.gear ?? [], e?.character ?? ``);
function Ye(e) {
  return qe(e) !== `thai-y` || e.table.filter((e) => e.alive).length <= 2
    ? []
    : e.table
        .filter((t) => t.seat !== e.me && t.alive && t.favour < t.maxFavour)
        .map((e) => e.seat);
}
function Xe(e) {
  if (qe(e) !== `thai-y`) return [];
  let t = (e) => (e.kind === `ban-thuong` ? 2 : +(e.kind === `bien-minh`));
  return e.hand.filter(i).sort((e, n) => t(e) - t(n));
}
var Ze = (e) => e.table.filter((t) => t.seat !== e.me && t.alive).map((e) => e.seat),
  H = (e) => (e.phase === `save` ? e.table.find((e) => e.alive && e.favour <= 0) : void 0);
function Qe(e) {
  let t = e.me ? V(e, e.me) : void 0;
  return t ? Math.max(0, e.hand.length - t.favour) : 0;
}
var $e = (e) => (e.me ? V(e, e.me)?.character : void 0);
function et(e) {
  if (!Be(e) || !e.pendingKind) return [];
  let t = u[e.pendingKind],
    n = e.hand.filter((n) => h($e(e), n.kind, t));
  return [...n.filter((e) => e.kind === t), ...n.filter((e) => e.kind !== t)];
}
function tt(e, t) {
  return t.kind === `bien-minh` && h($e(e), t.kind, `hac-toi`) ? `hac-toi` : t.kind;
}
function nt(e, t) {
  let n = o[t],
    r = e.me;
  if (!n || !r) return [];
  let i = Re(e),
    s = Je(V(e, r));
  return e.table
    .filter((e) => {
      if (e.seat === r || !e.alive) return !1;
      let o = a(i, r, e.seat);
      switch (n) {
        case `reach`:
          return o <= s;
        case `near`:
          return o <= 1 && (e.cards > 0 || e.gear.length > 0);
        case `any`:
          return t !== `vach-mat` || e.cards > 0 || e.gear.length > 0;
        case `jail`:
          return e.role !== `hoang-de` && !e.gear.some((e) => e.kind === `cam-tuc`);
      }
    })
    .map((e) => e.seat);
}
var rt = `Ân sủng đang đầy`;
function it(e, t) {
  let n = e.me ? V(e, e.me) : void 0;
  if (!n || !ze(e)) return `Chưa tới lượt bạn`;
  let r = tt(e, t),
    i = f[r];
  switch (r) {
    case `bien-minh`:
      return `Chỉ dùng khi bị hặc tội`;
    case `hac-toi`:
      if (e.hacToiUsed > 0 && !x(n.gear)) return `Mỗi lượt chỉ hặc tội một lần`;
      break;
    case `ban-thuong`:
      if (n.favour >= n.maxFavour && Ye(e).length === 0) return rt;
      if (e.table.filter((e) => e.alive).length <= 2) return `Còn hai người thì không dùng được`;
  }
  return (i.type === `gear` || r === `thu-nac-danh`) && n.gear.some((e) => e.kind === r)
    ? `Đã có lá này trước mặt`
    : o[r] && nt(e, r).length === 0
      ? `Không có ai để nhắm`
      : null;
}
var at = {
    full: { width: 168, height: 184, face: 78 },
    compact: { width: 96, height: 134, face: 48 },
    mini: { width: 142, height: 58, face: 40 },
  },
  ot = { width: 104, height: 142, face: 56 },
  st = 1.5;
function ct(e, t, n, r, i) {
  let a = [],
    o = 0;
  for (let e = 0; e <= 720; e++) {
    let s = Math.PI / 2 + (e * 2 * Math.PI) / 720,
      c = { x: t + r * Math.cos(s), y: n + i * Math.sin(s) },
      l = a[a.length - 1];
    (l && (o += Math.hypot(c.x - l.x, c.y - l.y)), a.push({ ...c, at: o }));
  }
  let s = 0;
  return Array.from({ length: e }, (t, n) => {
    let r = (o * n) / Math.max(1, e);
    for (; s < 720 && a[s + 1].at <= r;) s++;
    let i = a[s];
    return { x: Math.round(i.x), y: Math.round(i.y) };
  });
}
function lt(e, t, n, r = 0) {
  let i = n - r,
    a = i < 340 ? `mini` : t < 640 || i < 460 ? `compact` : `full`,
    o = a === `compact` && e < 7 ? ot : at[a],
    { width: s, height: c } = o,
    l = t / 2,
    u = r + i / 2,
    d = Math.max(10, i / 2 - c / 2 - 6),
    f = Math.max(10, t / 2 - s / 2 - 6),
    p = (e) =>
      e.every((t, n) =>
        e.slice(n + 1).every((e) => Math.abs(t.x - e.x) >= s || Math.abs(t.y - e.y) >= c),
      ),
    m = Math.min(f, Math.max(10, d * st)),
    h = ct(e, l, u, m, d);
  for (; m < f && !p(h);) ((m = Math.min(f, m + 8)), (h = ct(e, l, u, m, d)));
  let g = (s - o.face) / 4,
    _ = h.map((e) =>
      a !== `compact` || Math.abs(e.x - l) <= s / 2 ? null : e.x < l ? `left` : `right`,
    ),
    v = h.map((e, n) => {
      let r = _[n];
      return r === `left`
        ? { x: Math.round(Math.min(e.x, Math.max(16 + o.face / 2, e.x - g))), y: e.y }
        : r === `right`
          ? { x: Math.round(Math.max(e.x, Math.min(t - 16 - o.face / 2, e.x + g))), y: e.y }
          : e;
    }),
    y = v.map((e, n) => {
      let r = _[n];
      return r === `left`
        ? Math.max(0, 16 - (e.x - s / 2))
        : r === `right`
          ? Math.max(0, e.x + s / 2 - (t - 16))
          : 0;
    });
  return {
    compact: a !== `full`,
    size: a,
    seatWidth: s,
    seatHeight: c,
    centres: v,
    edges: _,
    over: y,
    radius: { x: m, y: d },
    face: o.face,
  };
}
function ut(e) {
  let t = e.table.findIndex((t) => t.seat === e.me);
  return t <= 0 ? e.table : [...e.table.slice(t), ...e.table.slice(0, t)];
}
function dt(e, t, n = null) {
  let r = [...e],
    i = (e, t) => {
      r = r.map((n) => (n.seat === e ? { ...n, ...t } : n));
    },
    a = (e, t) => {
      let n = r.find((t) => t.seat === e);
      n?.gear.some((e) => e.id === t) && i(e, { gear: n.gear.filter((e) => e.id !== t) });
    },
    o = (e, t) => {
      let n = r.find((t) => t.seat === e)?.gear.find((e) => e.kind === t);
      n && a(e, n.id);
    };
  for (let e of t)
    switch (e.kind) {
      case `hit`:
      case `heal`:
        i(e.seat, { favour: e.favour });
        break;
      case `out`:
        i(e.seat, { alive: !1, favour: 0, role: e.role });
        break;
      case `left`:
        i(e.seat, { left: !0 });
        break;
      case `equip`: {
        if (e === n) break;
        let t = r.find((t) => t.seat === e.on);
        t &&
          i(e.on, {
            gear: [...t.gear.filter((t) => t.id !== e.replaced?.id && t.id !== e.card.id), e.card],
          });
        break;
      }
      case `take`:
        e.card && e !== n && a(e.from, e.card.id);
        break;
      case `trash`:
        e !== n && a(e.seat, e.card.id);
        break;
      case `check`:
        if (e === n) break;
        ((e.cause === `cam-tuc` && e.good) || (e.cause === `thu-nac-danh` && !e.good)) &&
          o(e.seat, e.cause);
        break;
      case `skip`:
        e !== n && o(e.seat, `cam-tuc`);
        break;
      case `pass`: {
        if (e === n) break;
        a(e.from, e.card.id);
        let t = r.find((t) => t.seat === e.to);
        t && i(e.to, { gear: [...t.gear, e.card] });
        break;
      }
    }
  return r;
}
function ft(e, t) {
  let n = e;
  for (let e of t) e.kind === `turn` && (n = e.seat);
  return n;
}
function pt(e, t) {
  let n = e;
  for (let e of t)
    switch (e.kind) {
      case `play`:
      case `check`:
      case `rescue`:
      case `trash`:
      case `keep`:
        n = e.card;
        break;
      case `answer`:
        n = e.card;
        break;
      case `discard`:
        n = e.cards[e.cards.length - 1] ?? n;
        break;
      case `equip`:
        e.replaced && (n = e.replaced);
    }
  return n;
}
function mt(e, t, n) {
  let r = e;
  for (let e of t)
    e.kind === `store`
      ? (r = e === n ? [] : e.cards)
      : e.kind === `pick` && (r = r.filter((t) => t.id !== e.card.id));
  return r;
}
function ht(e, t, n = 0) {
  if (!t) return 0;
  switch (e.kind) {
    case `deal`:
      return n;
    case `draw`:
    case `reward`:
      return e.seat === t ? e.count : 0;
    case `pick`:
      return +(e.seat === t);
    case `keep`:
      return e.seat === t ? 2 : 0;
    case `take`:
      return +(e.to === t);
    case `give`:
      return +(e.to === t);
    default:
      return 0;
  }
}
function gt(e, t, n, r, i, a = 0) {
  let o = e.filter((e) => !t.some((t) => t.id === e.id)).map((e) => e.id),
    s = 0;
  for (let e of n) e !== r && (s += ht(e, i, a));
  let c = r ? ht(r, i, a) : 0;
  return { hidden: new Set(o.slice(s)), flying: o.slice(s, s + c), landed: new Set(o.slice(0, s)) };
}
var _t = 56;
function vt(e, t, n, r) {
  if (e === 0) return { width: r, slots: [] };
  let i = (e) => Math.min(r, Math.floor((n - 8 * (e - 1)) / e)),
    a = e > 1 && i(e) < _t ? Math.ceil(e / 2) : e,
    o = i(a),
    s = Math.round(o * 1.5),
    c = Math.ceil(e / a),
    l = t.y - (c * s + (c - 1) * 8) / 2;
  return {
    width: o,
    slots: Array.from({ length: e }, (n, r) => {
      let i = Math.floor(r / a),
        c = Math.min(a, e - i * a),
        u = r - i * a;
      return { x: t.x + (u - (c - 1) / 2) * (o + 8), y: l + i * (s + 8) + s / 2 };
    }),
  };
}
function U(e, t) {
  let n = Math.round(e * (t ? 0.27 : 0.34));
  return { fly: n, drop: Math.round(e * (t ? 0.2 : 0.25)), arrive: n + Math.round((e - n) * 0.3) };
}
var yt = (e) => (e <= 1 ? 0 : Math.min(8, Math.ceil(e / 10))),
  bt = new Set([`ca-trieu`, `loi-don`, `dai-xa`, `chia-loc`]);
function xt(e, t) {
  if (!e.playing) return null;
  let n = t.table.filter((e) => e.alive).map((e) => e.seat),
    r = (e, t, r) => new Set(bt.has(e) ? n : r ? [t, r] : [t]);
  if (t.chosen && e.me) return r(t.chosen, e.me);
  if (t.lagging) {
    for (let e = t.played.length - 1; e >= 0; e--) {
      let n = t.played[e];
      if (n.kind === `turn`) return new Set([n.seat]);
      if (n.kind === `play`) return r(n.as ?? n.card.kind, n.seat, n.target);
      if (n.kind === `equip`) return new Set([n.seat, n.on]);
    }
    return t.turnSeat ? new Set([t.turnSeat]) : null;
  }
  switch (e.phase) {
    case `turn`:
      return e.turnSeat ? new Set([e.turnSeat]) : null;
    case `respond`:
      return new Set([...e.waiting, ...(e.pendingFrom ? [e.pendingFrom] : [])]);
    case `pick`:
      return e.waiting[0] ? new Set([e.waiting[0]]) : null;
    case `keep`:
      return e.turnSeat ? new Set([e.turnSeat]) : null;
    case `save`: {
      let t = H(e);
      return new Set([...e.waiting, ...(t ? [t.seat] : [])]);
    }
    default:
      return null;
  }
}
function St(e, t) {
  switch (o[t]) {
    case `reach`:
      return `Chọn người trong tầm ${Je(V(e, e.me ?? ``))}`;
    case `near`:
      return `Chọn người ngồi sát bạn`;
    case `jail`:
      return `Chọn người (trừ Hoàng đế)`;
    default:
      return `Chọn một người`;
  }
}
function Ct(e, t, n) {
  let r = o[t],
    i = V(e, n),
    s = e.me;
  if (!r || !i || !s || n === s || !i.alive || nt(e, t).includes(n)) return null;
  let c = a(Re(e), s, n),
    l = i.cards === 0 && i.gear.length === 0;
  switch (r) {
    case `reach`:
      return `${i.name} xa ${c}, tầm của bạn ${Je(V(e, s))}`;
    case `near`:
      return c > 1 ? `${i.name} không ngồi sát bạn` : `${i.name} không có lá nào`;
    case `any`:
      return l ? `${i.name} không có lá nào` : null;
    case `jail`:
      return i.role === `hoang-de` ? `Không cấm túc được Hoàng đế` : `${i.name} đã bị cấm túc`;
  }
}
var wt = 1e3,
  Tt = 1e3,
  Et = { seat: 0.55, pile: 0.7 },
  W = (e, t, n) => Math.round(t + (e - t) * (n ? Et.pile : Et.seat));
function Dt(e, t, n) {
  let r =
    e === `deal`
      ? { ms: Math.min(t, 800 + n * 90), delay: n * 90 }
      : e === `draw` || e === `reward` || e === `keep`
        ? { ms: t, delay: n * 180 }
        : { ms: t, delay: 0 };
  return { ...r, open: W(r.ms, r.delay, !0) - r.delay };
}
function Ot(e, t) {
  let { drop: n } = U(e, t),
    r = Math.round(e * 0.15);
  return { stay: r, leave: e - n - r };
}
function kt(t, r, i) {
  let a = t / n(r, i),
    o = r === `kim-bai` || r === `quy-phi` ? 0 : e.blink,
    s = o + e.wait,
    c = s + e.que,
    l = (e) => Math.round(e * a);
  return {
    blink: 0,
    blinkFor: l(o),
    say: l(o),
    show: l(s),
    flip: l(s + 400),
    flipFor: l(300),
    verdict: l(s + 900),
    off: l(c - 200),
    offFor: l(200),
    settle: l(c),
    act: l(500),
  };
}
function At(e) {
  let t = e / b.mirror,
    n = b.play * t,
    r = Math.round(n - U(n, !0).fly),
    i = Math.round(1600 * t);
  return { start: i, for: r, arrive: i + Math.round(r * 0.3) };
}
var jt = (e) => Math.round(1600 * (e / b.offer)),
  Mt = {
    "kim-bai": { good: `Thoát`, bad: `Không thoát` },
    "cam-tuc": { good: `Thoát Cấm túc`, bad: null },
    "thu-nac-danh": { good: `Chuyền thư`, bad: `Thư nổ` },
    "quy-phi": { good: null, bad: null },
  };
function Nt(e) {
  let t = f[e.kind];
  if (t.reach) return `Tầm ${t.reach}`;
  switch (e.kind) {
    case `cam-tuc`:
      return `Bị cấm túc`;
    case `kim-bai`:
      return `Kim bài`;
    case `cao-benh`:
      return `Cáo bệnh`;
    case `tai-mat`:
      return `Tai mắt`;
    default:
      return t.name;
  }
}
function Pt(e, t) {
  let n = Math.round(wt * (t / b[e.kind]));
  switch (e.kind) {
    case `draw`:
    case `reward`: {
      let n = Math.min(3, e.count) - 1,
        r = e.kind === `draw` ? `Rút ${e.count}` : `+${e.count} lá`;
      return [{ seat: e.seat, text: r, tone: `gold`, delay: W(t, n * 180, !1) }];
    }
    case `pick`:
      return [{ seat: e.seat, text: `Lấy 1 lá`, tone: `gold`, delay: W(t, 0, !1) }];
    case `keep`:
      return [{ seat: e.seat, text: `Lấy 2 lá`, tone: `gold`, delay: W(t, 180, !1) }];
    case `take`: {
      let n = W(t, 0, !1);
      return [
        { seat: e.from, text: `Mất 1 lá`, tone: `bad`, delay: n },
        { seat: e.to, text: `Lấy 1 lá`, tone: `gold`, delay: n },
      ];
    }
    case `trash`:
      return [{ seat: e.seat, text: `Mất 1 lá`, tone: `bad`, delay: W(t, 0, !0) }];
    case `pass`:
      return [{ seat: e.to, text: `Nhận thư`, tone: `plain`, delay: W(t, 0, !1) }];
    case `discard`: {
      let n = Math.min(4, e.cards.length) - 1;
      return [
        { seat: e.seat, text: `Bỏ ${e.cards.length} lá`, tone: `plain`, delay: W(t, n * 60, !0) },
      ];
    }
    case `equip`: {
      let n = e.on !== e.seat,
        r = Ot(t, n).leave + U(t, n).drop;
      return [
        {
          seat: e.on,
          text: Nt(e.card),
          tone: e.card.kind === `cam-tuc` ? `bad` : `gold`,
          delay: r,
        },
      ];
    }
    case `check`: {
      let n = kt(t, e.cause, e.good),
        r = Mt[e.cause][e.good ? `good` : `bad`];
      return [
        { seat: e.seat, text: `Xin quẻ`, tone: `plain`, delay: n.say },
        ...(r ? [{ seat: e.seat, text: r, tone: e.good ? `good` : `bad`, delay: n.settle }] : []),
      ];
    }
    case `answer`:
      return [
        {
          seat: e.seat,
          text: e.for ? `Đỡ thay!` : (e.as ?? e.card.kind) === `hac-toi` ? `Bỏ 1` : `Đỡ!`,
          tone: `gold`,
          delay: U(t, !1).fly,
        },
      ];
    case `skill`:
      return [{ seat: e.seat, text: _[e.character].skill, tone: `gold`, delay: n }];
    case `offer`:
      return [{ seat: e.seat, text: `Ngự giá`, tone: `gold`, delay: n }];
    case `crown`:
      return [{ seat: e.seat, text: v[e.skill].name, tone: `gold`, delay: 0 }];
    case `escort`:
      return [
        { seat: e.seat, text: `Hộ giá!`, tone: `gold`, delay: n },
        { seat: e.target, text: `Được nhờ`, tone: `plain`, delay: n + Math.round(t * 0.18) },
      ];
    case `decline`:
      return [{ seat: e.seat, text: `Không đỡ`, tone: `plain`, delay: 0 }];
    case `mirror`:
      return [
        { seat: e.seat, text: `Minh giám`, tone: `gold`, delay: n },
        ...e.targets.map((e) => ({ seat: e, text: `Bị soi`, tone: `plain`, delay: At(t).arrive })),
      ];
    case `listen`:
      return [{ seat: e.target, text: `Bị nghe lén`, tone: `plain`, delay: Math.round(t * 0.75) }];
    case `give`: {
      let n = W(t, 0, !1);
      return [
        { seat: e.from, text: `Đưa 1 lá`, tone: `plain`, delay: n },
        { seat: e.to, text: `Nhận 1 lá`, tone: `gold`, delay: n },
      ];
    }
    case `hit`:
      return [{ seat: e.seat, text: `−${e.amount}`, tone: `bad`, pip: !0, delay: 0 }];
    case `heal`:
      return [{ seat: e.seat, text: `+${e.amount ?? 1}`, tone: `good`, pip: !0, delay: 0 }];
    case `penalty`:
      return [{ seat: e.seat, text: `Mất hết bài`, tone: `bad`, delay: 0 }];
    case `duel`:
      return [{ seat: e.seat, text: `Đơn đấu`, tone: `gold`, delay: 0 }];
    case `left`:
      return [{ seat: e.seat, text: `Rời bàn`, tone: `plain`, delay: 0 }];
    default:
      return [];
  }
}
function Ft(e, t, n, r, i, a, o, s) {
  let c = n + i;
  for (let [n, i, l] of [
    [1, 1, 0.08],
    [1.52, 0.5, 0.04],
    [2.17, 0.35, 0.02],
    [2.9, 0.22, 0.01],
    [4.1, 0.12, 0.005],
  ])
    for (let u of [-4, 4]) {
      let d = e.createOscillator();
      ((d.type = `sine`), d.frequency.setValueAtTime(a * n * r, c), (d.detune.value = u * n));
      let f = e.createGain(),
        p = c + o / Math.sqrt(n);
      (f.gain.setValueAtTime(1e-4, c),
        f.gain.exponentialRampToValueAtTime((s * i) / 2, c + l + 0.005),
        f.gain.exponentialRampToValueAtTime(1e-4, p),
        d.connect(f).connect(t),
        d.start(c),
        d.stop(p + 0.02));
    }
}
var It = {
    card: _e,
    cardAlt: ve,
    place: ge,
    pick: Se.pick,
    unpick: Se.unpick,
    myTurn: ye,
    turn: j((e, t, n, r) => {
      (F(e, t, n, r, 0, 900, 700, 0.05, 0.22), F(e, t, n, r, 0, 420, 320, 0.06, 0.18));
    }),
    draw: j((e, t, n, r) => {
      (N(e, t, n, r, {
        at: 0,
        length: 0.12,
        level: 0.3,
        filter: `bandpass`,
        freq: 2600,
        sweepTo: 1400,
        q: 0.8,
        attack: 0.02,
      }),
        N(e, t, n, r, {
          at: 0.1,
          length: 0.1,
          level: 0.24,
          filter: `bandpass`,
          freq: 2400,
          sweepTo: 1300,
          q: 0.8,
          attack: 0.02,
        }));
    }),
    play: j((e, t, n, r) => {
      (N(e, t, n, r, {
        at: 0,
        length: 0.08,
        level: 0.34,
        filter: `bandpass`,
        freq: 2200,
        sweepTo: 900,
        q: 0.9,
        attack: 0.01,
      }),
        F(e, t, n, r, 0.06, 240, 120, 0.06, 0.22));
    }),
    accuse: P((e, t, n, r) => {
      (N(e, t, n, r, {
        at: 0,
        length: 0.18,
        level: 0.3,
        filter: `bandpass`,
        freq: 1200,
        sweepTo: 3200,
        q: 0.7,
        attack: 0.05,
      }),
        F(e, t, n, r, 0.2, 120, 55, 0.4, 0.8),
        N(e, t, n, r, { at: 0.2, length: 0.06, level: 0.25, filter: `lowpass`, freq: 900 }));
    }),
    equip: j((e, t, n, r) => {
      (F(e, t, n, r, 0, 700, 420, 0.05, 0.3), F(e, t, n, r, 0.06, 520, 330, 0.06, 0.24));
    }),
    trap: j((e, t, n, r) => {
      (M(e, t, n, r, 0, 1250, 0.18, 0.22),
        F(e, t, n, r, 0.05, 300, 150, 0.08, 0.25),
        M(e, t, n, r, 0.1, 980, 0.2, 0.16));
    }),
    flip: j((e, t, n, r) => {
      N(e, t, n, r, {
        at: 0,
        length: 0.1,
        level: 0.3,
        filter: `highpass`,
        freq: 1800,
        sweepTo: 4200,
        q: 0.7,
        attack: 0.03,
      });
    }),
    good: P((e, t, n, r) => {
      (M(e, t, n, r, 0, 784, 1.4, 0.3), M(e, t, n, r, 0.12, 1175, 1, 0.2));
    }),
    bad: P((e, t, n, r) => {
      (xe(e, t, n, r, 0, 150, 90, 0.9, 0.3), F(e, t, n, r, 0, 90, 50, 0.6, 0.4));
    }),
    answer: j((e, t, n, r) => {
      (N(e, t, n, r, {
        at: 0,
        length: 0.16,
        level: 0.38,
        filter: `bandpass`,
        freq: 900,
        sweepTo: 3600,
        q: 0.6,
        attack: 0.08,
      }),
        F(e, t, n, r, 0.16, 800, 500, 0.04, 0.22));
    }),
    hit: P((e, t, n, r) => {
      (F(e, t, n, r, 0, 140, 50, 0.35, 0.9),
        N(e, t, n, r, { at: 0, length: 0.07, level: 0.4, filter: `bandpass`, freq: 1400, q: 0.8 }));
    }),
    heal: j((e, t, n, r) => {
      (M(e, t, n, r, 0, 1047, 0.5, 0.22),
        M(e, t, n, r, 0.08, 1319, 0.5, 0.22),
        M(e, t, n, r, 0.16, 1568, 0.7, 0.24));
    }),
    tear: j((e, t, n, r) => {
      (N(e, t, n, r, {
        at: 0,
        length: 0.22,
        level: 0.4,
        filter: `bandpass`,
        freq: 3200,
        sweepTo: 800,
        q: 1.4,
        attack: 0.01,
      }),
        N(e, t, n, r, { at: 0.08, length: 0.12, level: 0.3, filter: `highpass`, freq: 2600 }));
    }),
    boom: P((e, t, n, r) => {
      for (let i = 0; i < 9; i++)
        (N(e, t, n, r, {
          at: i * 0.06 + Math.random() * 0.03,
          length: 0.06,
          level: 0.6,
          filter: `bandpass`,
          freq: 900 + Math.random() * 1500,
          q: 0.7,
        }),
          F(e, t, n, r, i * 0.06, 160, 60, 0.08, 0.35));
    }),
    slide: j((e, t, n, r) => {
      N(e, t, n, r, {
        at: 0,
        length: 0.25,
        level: 0.26,
        filter: `lowpass`,
        freq: 3e3,
        sweepTo: 900,
        q: 0.6,
        attack: 0.06,
      });
    }),
    locked: j((e, t, n, r) => {
      (N(e, t, n, r, {
        at: 0,
        length: 0.14,
        level: 0.3,
        filter: `bandpass`,
        freq: 1500,
        sweepTo: 700,
        q: 2,
      }),
        F(e, t, n, r, 0.14, 260, 110, 0.12, 0.45));
    }),
    proclaim: P((e, t, n, r) => {
      (F(e, t, n, r, 0, 110, 70, 0.35, 0.75),
        N(e, t, n, r, { at: 0, length: 0.05, level: 0.3, filter: `lowpass`, freq: 1200 }),
        Ft(e, t, n, r, 0, 196, 2.4, 0.6));
    }),
    out: P((e, t, n, r) => {
      (F(e, t, n, r, 0, 110, 45, 1.2, 0.9),
        xe(e, t, n, r, 0, 220, 140, 1.6, 0.18),
        M(e, t, n, r, 0.02, 330, 2.2, 0.18));
    }),
    reward: j((e, t, n, r) => {
      for (let i = 0; i < 8; i++) M(e, t, n, r, i * 0.045, 1800 + i * 120, 0.2, 0.15);
    }),
    loc: P((e, t, n, r) => {
      (M(e, t, n, r, 0, 587, 1.8, 0.26),
        M(e, t, n, r, 0.04, 880, 1.5, 0.16),
        M(e, t, n, r, 0.08, 1175, 1.2, 0.1));
    }),
    rise: j((e, t, n, r) => {
      N(e, t, n, r, {
        at: 0,
        length: 0.22,
        level: 0.22,
        filter: `bandpass`,
        freq: 900,
        sweepTo: 3800,
        q: 0.9,
        attack: 0.12,
      });
    }),
    glint: P((e, t, n, r) => {
      (M(e, t, n, r, 0, 1568, 0.5, 0.18), M(e, t, n, r, 0.02, 2349, 0.4, 0.1));
    }),
    penalty: j((e, t, n, r) => {
      xe(e, t, n, r, 0, 330, 110, 0.7, 0.22);
    }),
    win: P((e, t, n, r) => {
      (F(e, t, n, r, 0, 110, 50, 0.9, 0.7),
        [523, 659, 784, 1047, 1319].forEach((i, a) =>
          M(e, t, n, r, 0.25 + a * 0.11, i, 0.9, 0.24),
        ));
    }),
    lose: P((e, t, n, r) => {
      (F(e, t, n, r, 0, 90, 40, 1.4, 0.8), xe(e, t, n, r, 0.1, 160, 80, 1.4, 0.2));
    }),
  },
  Lt = {
    turn: null,
    myTurn: `turn`,
    pick: `select`,
    unpick: `select`,
    play: `place`,
    accuse: `heavy`,
    hit: `heavy`,
    boom: `heavy`,
    out: `heavy`,
    win: `win`,
    lose: `loss`,
  },
  G = 0.2,
  Rt = 60,
  zt = 200,
  Bt = 160,
  Vt = (e) => 2 ** (Math.min(e, 6) / 12),
  Ht = (e, t) =>
    Array.from({ length: e }, (e, n) => ({
      name: n % 2 ? `cardAlt` : `card`,
      delay: n * t,
      rate: Vt(n),
      volume: 0.32,
    })),
  K = (e) =>
    Array.from({ length: e }, (e, t) => ({
      name: `card`,
      delay: t * 180,
      rate: Vt(t * 2),
      volume: 0.55,
    })),
  q = (e, t) =>
    Array.from({ length: Math.min(5, e) }, (e, n) => ({
      name: `place`,
      delay: W(t, n * 60, !0),
      rate: Vt(n * 2),
      volume: 0.34,
    }));
function Ut(e, t, n, r = 0) {
  let i = (e, t = 0) => [{ name: e, delay: Math.max(0, Math.round(t)) }],
    a = { name: `card`, delay: 0, volume: 0.4 };
  switch (e.kind) {
    case `roles`:
      return [];
    case `deal`:
      return Ht(8, 90);
    case `turn`:
      return i(e.seat === t ? `myTurn` : `turn`);
    case `draw`:
      return K(Math.min(3, e.count));
    case `pick`:
      return K(1);
    case `discard`:
      return q(e.cards.length, r);
    case `play`: {
      let t = !!e.target,
        n = U(r, t),
        o = e.as ?? e.card.kind;
      return o === `hac-toi` || o === `ca-trieu`
        ? [...i(`accuse`, (t ? n.arrive : n.fly) - zt), a]
        : o === `chia-loc`
          ? [...i(`play`, n.fly - Rt), { name: `loc`, delay: Math.max(0, r - 40), volume: 0.8 }, a]
          : [...i(`play`, n.fly - Rt), a];
    }
    case `equip`: {
      let t = e.on !== e.seat;
      return [...i(t ? `trap` : `equip`, Ot(r, t).leave + U(r, t).drop), a];
    }
    case `check`: {
      let t = kt(r, e.cause, e.good);
      return [
        ...(e.cause === `kim-bai` || e.cause === `quy-phi` ? [] : i(`trap`, t.blink)),
        { name: `flip`, delay: t.flip },
        { name: e.good ? `good` : `bad`, delay: t.verdict },
      ];
    }
    case `guard`:
      return i(`equip`, 0);
    case `answer`:
      return [...i(`answer`, U(r, !1).fly - Bt), a];
    case `hit`:
      return i(`hit`);
    case `heal`:
      return i(`heal`);
    case `rescue`:
      return [...i(`play`, U(r, !1).fly - Rt), a];
    case `take`:
      return K(1);
    case `give`:
      return i(`slide`, W(r, 0, !1));
    case `skill`:
      return i(`equip`);
    case `crown`:
      return i(`proclaim`, r * G);
    case `escort`:
      return i(`proclaim`);
    case `decline`:
      return [];
    case `mirror`: {
      let n = At(r);
      return [
        ...i(`proclaim`),
        { name: `rise`, delay: n.start },
        { name: `glint`, delay: n.arrive },
        ...(e.seat === t ? i(`flip`, r * 0.58) : []),
      ];
    }
    case `listen`:
      return i(`flip`);
    case `offer`:
      return [...i(`proclaim`), ...i(`draw`, jt(r))];
    case `keep`:
      return K(2);
    case `trash`:
      return i(`tear`);
    case `pass`:
      return i(`slide`);
    case `skip`:
      return i(`locked`);
    case `store`:
      return Ht(Math.min(5, e.cards.length), 60);
    case `out`:
      return i(`out`);
    case `reward`:
      return i(`reward`);
    case `penalty`:
      return i(`penalty`);
    case `duel`:
      return i(`proclaim`);
    case `left`:
      return i(`slide`);
    case `over`:
      return i(n && p[n] === e.team ? `win` : `lose`);
  }
}
var Wt = (e, t) => e.kind === `hit` && t?.kind === `check` && t.cause === `thu-nac-danh` && !t.good,
  J = re();
function Y(e, t) {
  let n = e.x - t.x,
    r = e.y - t.y,
    i = Math.hypot(n, r);
  return { "--dx0": `${n}px`, "--dy0": `${r}px`, "--r0": `${i ? Math.round((12 * n) / i) : 0}deg` };
}
function X({
  from: e,
  to: t,
  ms: n,
  delay: r = 0,
  land: i = null,
  held: a = !1,
  start: o = 1,
  children: s,
}) {
  let c = {
    left: t.x,
    top: t.y,
    ...Y(e, t),
    "--ms": `${n - r}ms`,
    "--delay": `${r}ms`,
    "--s0": o,
    "--s1": i ?? 1,
  };
  return (0, J.jsx)(`div`, {
    className: `lt-fx-toss`,
    "data-land": i !== null || void 0,
    "data-held": a || void 0,
    style: c,
    children: (0, J.jsx)(`div`, { className: `lt-fx-toss-card`, children: s }),
  });
}
var Gt = null;
function Kt(e, t) {
  if (Gt?.key === e) return Gt.slots;
  let n = typeof document > `u` ? null : document.querySelector(`.lt-offer`),
    r = t;
  if (n && n.children.length === t.length && n.offsetWidth > 0) {
    let e = n.getBoundingClientRect(),
      t = e.width / n.offsetWidth;
    r = Array.from(n.children, (n) => {
      let r = n.getBoundingClientRect();
      return { x: (r.left + r.width / 2 - e.left) / t, y: (r.top + r.height / 2 - e.top) / t };
    });
  }
  return ((Gt = { key: e, slots: r }), r);
}
function qt({ from: e, to: t, onto: n, children: r }) {
  return (0, J.jsxs)(`div`, {
    className: `lt-fx-resize`,
    "data-onto": n,
    children: [
      r(t),
      (0, J.jsx)(`div`, {
        className: `lt-fx-resize-from`,
        style: { scale: t / e },
        children: r(e),
      }),
    ],
  });
}
function Jt({ card: e, width: t, turn: n, delay: r }) {
  return (0, J.jsxs)(`div`, {
    className: `lt-fx-turn`,
    style: { "--turn": `${n}ms`, "--delay": `${r}ms` },
    children: [
      (0, J.jsx)(`div`, { children: (0, J.jsx)(De, { width: t }) }),
      (0, J.jsx)(`div`, {
        className: `lt-fx-turn-face`,
        children: (0, J.jsx)(I, { card: e, width: t }),
      }),
    ],
  });
}
function Z({
  from: e,
  spot: t,
  kind: n,
  ms: r,
  index: i,
  faceUp: a = null,
  held: o = !1,
  fromWidth: s = null,
}) {
  let c = Dt(n, r, i),
    l = a ?? t.card;
  return s && l
    ? (0, J.jsx)(X, {
        from: e,
        to: t,
        ms: c.ms,
        delay: c.delay,
        land: 1,
        held: o,
        start: s / t.width,
        children: (0, J.jsx)(qt, {
          from: s,
          to: t.width,
          onto: `hand`,
          children: (e) => (0, J.jsx)(I, { card: l, width: e }),
        }),
      })
    : (0, J.jsx)(X, {
        from: e,
        to: t,
        ms: c.ms,
        delay: c.delay,
        land: 1,
        held: o,
        children:
          a || !l
            ? l
              ? (0, J.jsx)(I, { card: l, width: t.width })
              : (0, J.jsx)(De, { width: t.width })
            : (0, J.jsx)(Jt, { card: l, width: t.width, turn: c.open, delay: c.delay }),
      });
}
function Q({
  from: e,
  centre: t,
  land: n,
  ms: r,
  aimed: i,
  width: a,
  landWidth: o,
  fade: s = !1,
  startScale: c,
  flip: l,
  card: u,
  text: d = !1,
}) {
  let { fly: f, drop: p } = U(r, i),
    m = s ? Ot(r, i).leave : r - p,
    h = {
      left: t.x,
      top: t.y,
      ...Y(e, t),
      "--s0": c,
      "--ddx": `${n.x - t.x}px`,
      "--ddy": `${n.y - t.y}px`,
      "--s1": o / a,
      "--fly": `${f}ms`,
      "--drop": `${p}ms`,
      "--drop-at": `${m}ms`,
      "--ms": `${r}ms`,
    },
    g = (0, J.jsx)(I, { card: u, width: a, text: d });
  return (0, J.jsx)(`div`, {
    className: `lt-fx-play`,
    "data-fade": s || void 0,
    style: h,
    children: (0, J.jsx)(`div`, {
      className: `lt-fx-play-drop`,
      children: (0, J.jsx)(`div`, {
        className: `lt-fx-play-card`,
        children: l
          ? (0, J.jsxs)(`div`, {
              className: `lt-fx-play-flip`,
              children: [
                (0, J.jsx)(`div`, {
                  className: `lt-fx-play-back`,
                  children: (0, J.jsx)(De, { width: a }),
                }),
                (0, J.jsx)(`div`, { className: `lt-fx-play-face`, children: g }),
              ],
            })
          : g,
      }),
    }),
  });
}
function Yt({ items: e, at: t, width: n }) {
  return (0, J.jsx)(`div`, {
    className: `lt-fx-floats`,
    "aria-hidden": `true`,
    style: { "--fx-hall": `${n}px` },
    children: e.map(({ id: e, float: n, ms: r }) =>
      (0, J.jsxs)(
        `div`,
        {
          className: `lt-fx-float`,
          "data-tone": n.tone,
          style: {
            left: t(n.seat).x,
            top: t(n.seat).y,
            "--fx-x": `${t(n.seat).x}px`,
            "--fx-ms": `${r}ms`,
          },
          children: [n.text, n.pip && (0, J.jsx)(`i`, { className: `lt-fx-pip` })],
        },
        e,
      ),
    ),
  });
}
function Xt({ at: e, ms: t, delay: n = 0, children: r, tone: i = `red` }) {
  return (0, J.jsx)(`div`, {
    className: `lt-fx-stamp`,
    "data-tone": i,
    style: {
      left: e.x,
      top: e.y,
      "--fx-ms": `${t - n}ms`,
      animationDelay: `${n}ms`,
      animationFillMode: `both`,
    },
    children: r,
  });
}
function Zt({
  shown: e,
  at: t,
  centre: n,
  width: r,
  me: i,
  cardWidth: a,
  faceGap: o,
  seats: s,
  pile: l,
  preview: u,
  previewAt: d,
  fromHand: f,
  storeCards: p,
  storeSlots: m,
  storeWidth: h,
  offerSlots: g,
  offerWidth: _,
  offerFaces: v,
  flying: y,
  handAt: b,
}) {
  if (!e) return null;
  let { event: x, ms: S, key: ee, previous: te } = e,
    C = (e, t = a) => (0, J.jsx)(I, { card: e, width: t }),
    w = (e = a * 0.7) => (0, J.jsx)(De, { width: e }),
    T = y.flatMap((e) => {
      let t = b(e);
      return t ? [t] : [];
    }),
    E = { x: 2 * n.x - l.x, y: l.y },
    D = (e) => ({ x: Math.min(Math.max(e.x, 112), r - 112), y: e.y }),
    O = null;
  switch (x.kind) {
    case `deal`:
      O = (0, J.jsxs)(J.Fragment, {
        children: [
          Array.from({ length: s.length * 3 }, (e, n) => {
            let r = s[n % s.length];
            return r === i && T.length
              ? null
              : (0, J.jsx)(
                  X,
                  {
                    from: E,
                    to: t(r),
                    ms: Math.min(S, 700 + n * 45),
                    delay: n * 45,
                    children: w(),
                  },
                  n,
                );
          }),
          T.map((e, t) =>
            (0, J.jsx)(Z, { from: E, spot: e, kind: `deal`, ms: S, index: t }, `hand-${t}`),
          ),
        ],
      });
      break;
    case `mirror`: {
      let e = At(S);
      O = x.targets.map((n) =>
        (0, J.jsx)(
          `div`,
          { className: `lt-fx-arrow`, style: Qt(t(x.seat), t(n), e.for, o, e.start) },
          n,
        ),
      );
      break;
    }
    case `turn`:
      O = (0, J.jsx)(`div`, {
        className: `lt-fx-ping`,
        style: { left: t(x.seat).x, top: t(x.seat).y, "--fx-ms": `${S}ms` },
      });
      break;
    case `draw`:
    case `reward`:
      O = T.length
        ? T.map((e, t) => (0, J.jsx)(Z, { from: E, spot: e, kind: x.kind, ms: S, index: t }, t))
        : Array.from({ length: Math.min(3, x.count) }, (e, n) =>
            (0, J.jsx)(X, { from: E, to: t(x.seat), ms: S, delay: n * 180, children: w() }, n),
          );
      break;
    case `play`: {
      let e = x.seat === i,
        r = e && f?.id === x.card.id ? f : null,
        s = !!x.target,
        { fly: c } = U(S, s),
        p = e ? u : a * 1.8;
      O = (0, J.jsxs)(J.Fragment, {
        children: [
          x.target &&
            (0, J.jsx)(`div`, {
              className: `lt-fx-arrow`,
              style: Qt(t(x.seat), t(x.target), S - c, o, c),
            }),
          (0, J.jsx)(Q, {
            from: r ?? (e ? d : t(x.seat)),
            centre: n,
            land: l,
            ms: S,
            aimed: s,
            width: p,
            landWidth: a,
            startScale: r ? r.width / p : e ? 1 : 0.45,
            flip: !e,
            card: x.card,
            text: e,
          }),
        ],
      });
      break;
    }
    case `equip`: {
      let e = x.seat === i,
        r = e && f?.id === x.card.id ? f : null,
        s = x.on !== x.seat,
        { fly: c } = U(S, s),
        l = e ? u : a * 1.8;
      O = (0, J.jsxs)(J.Fragment, {
        children: [
          s &&
            (0, J.jsx)(`div`, {
              className: `lt-fx-arrow`,
              style: Qt(t(x.seat), t(x.on), S - c, o, c),
            }),
          (0, J.jsx)(Q, {
            from: r ?? (e ? d : t(x.seat)),
            centre: n,
            land: t(x.on),
            ms: S,
            aimed: s,
            width: l,
            landWidth: a * 0.6,
            fade: !0,
            startScale: r ? r.width / l : e ? 1 : 0.45,
            flip: !e,
            card: x.card,
            text: e,
          }),
        ],
      });
      break;
    }
    case `check`: {
      let e = kt(S, x.cause, x.good),
        r = e.settle + e.act;
      O = (0, J.jsxs)(J.Fragment, {
        children: [
          (0, J.jsx)(`div`, {
            className: `lt-fx-check`,
            style: {
              left: n.x,
              top: n.y,
              "--show": `${e.show}ms`,
              "--flip": `${e.flip}ms`,
              "--flip-for": `${e.flipFor}ms`,
              "--verdict": `${e.verdict}ms`,
              "--off": `${e.off}ms`,
              "--off-for": `${e.offFor}ms`,
            },
            children: (0, J.jsxs)(`div`, {
              className: `lt-fx-flip`,
              children: [
                (0, J.jsx)(`div`, { className: `lt-fx-flip-back`, children: w(a * 1.5) }),
                (0, J.jsxs)(`div`, {
                  className: `lt-fx-flip-face`,
                  children: [
                    (0, J.jsx)(I, { card: x.card, width: a * 1.5, className: `lt-fx-check-card` }),
                    (0, J.jsx)(`span`, {
                      className: `lt-fx-word`,
                      "data-good": x.good || void 0,
                      children: x.good ? `CÁT` : `HUNG`,
                    }),
                  ],
                }),
              ],
            }),
          }),
          (x.cause === `kim-bai` || (x.cause === `cam-tuc` && x.good)) &&
            (0, J.jsx)(`div`, {
              className: `lt-fx-glow`,
              "data-good": x.good || void 0,
              style: { left: t(x.seat).x, top: t(x.seat).y, "--at": `${r}ms`, "--fx-ms": `${S}ms` },
            }),
          x.cause === `cam-tuc` &&
            x.good &&
            (0, J.jsx)(X, {
              from: t(x.seat),
              to: l,
              ms: S,
              delay: r,
              land: 0.5,
              children: C({ id: -1, kind: `cam-tuc`, suit: `co`, rank: 1 }, a * 0.5),
            }),
          x.cause === `cam-tuc` &&
            !x.good &&
            (0, J.jsx)(Xt, {
              at: D(t(x.seat)),
              ms: S,
              delay: e.settle,
              tone: `ink`,
              children: `MẤT LƯỢT`,
            }),
        ],
      });
      break;
    }
    case `answer`: {
      let e = x.seat === i,
        r = e && f?.id === x.card.id ? f : null,
        o = a * 1.15,
        s = t(x.seat);
      O = (0, J.jsx)(Q, {
        from: r ?? s,
        centre: n,
        land: l,
        ms: S,
        aimed: !1,
        width: o,
        landWidth: a,
        startScale: r ? r.width / o : 0.45,
        flip: !e,
        card: x.card,
      });
      break;
    }
    case `hit`:
      O = (0, J.jsx)(J.Fragment, {
        children:
          Wt(x, te) &&
          (0, J.jsx)(`div`, {
            className: `lt-fx-boom`,
            style: { left: t(x.seat).x, top: t(x.seat).y },
          }),
      });
      break;
    case `rescue`:
      O = (0, J.jsx)(J.Fragment, {
        children: (0, J.jsx)(Q, {
          from: t(x.seat),
          centre: n,
          land: l,
          ms: S,
          aimed: !1,
          width: a * 1.15,
          landWidth: a,
          startScale: 0.45,
          flip: x.seat !== i,
          card: x.card,
        }),
      });
      break;
    case `take`:
      O = (0, J.jsx)(J.Fragment, {
        children: T[0]
          ? (0, J.jsx)(Z, {
              from: t(x.from),
              spot: T[0],
              kind: `take`,
              ms: S,
              index: 0,
              faceUp: x.card ?? null,
            })
          : (0, J.jsx)(X, {
              from: t(x.from),
              to: t(x.to),
              ms: S,
              children: x.card ? C(x.card) : w(),
            }),
      });
      break;
    case `give`:
      O = T[0]
        ? (0, J.jsx)(Z, {
            from: t(x.from),
            spot: T[0],
            kind: `take`,
            ms: S,
            index: 0,
            faceUp: null,
          })
        : (0, J.jsx)(X, { from: t(x.from), to: t(x.to), ms: S, children: w() });
      break;
    case `trash`:
      O = (0, J.jsx)(J.Fragment, {
        children: (0, J.jsx)(X, { from: t(x.seat), to: l, ms: S, land: 1, children: C(x.card) }),
      });
      break;
    case `pass`:
      O = (0, J.jsx)(J.Fragment, {
        children: (0, J.jsx)(X, { from: t(x.from), to: t(x.to), ms: S, children: C(x.card) }),
      });
      break;
    case `skip`:
      O =
        te?.kind === `check` && te.cause === `cam-tuc`
          ? null
          : (0, J.jsx)(Xt, { at: D(t(x.seat)), ms: S, tone: `ink`, children: `MẤT LƯỢT` });
      break;
    case `store`: {
      let e = m(x.cards);
      O = x.cards.map((t, r) =>
        (0, J.jsx)(
          X,
          { from: E, to: e[r] ?? n, ms: S, delay: r * 60, land: 1, children: w(h) },
          t.id,
        ),
      );
      break;
    }
    case `offer`:
      O = Array.from({ length: x.count }, (e, t) => {
        let r = jt(S) + t * 60,
          i = v[t];
        return (0, J.jsx)(
          X,
          {
            from: E,
            to: g[t] ?? n,
            ms: S,
            delay: r,
            land: 1,
            children: i
              ? (0, J.jsx)(Jt, { card: i, width: _, turn: W(S, r, !0) - r, delay: r })
              : w(_),
          },
          t,
        );
      });
      break;
    case `keep`: {
      let e = Kt(ee, g),
        r = e.filter((e, t) => t !== x.slot);
      O = (0, J.jsxs)(J.Fragment, {
        children: [
          (0, J.jsx)(X, {
            from: e[x.slot] ?? n,
            to: l,
            ms: S,
            land: 1,
            held: !0,
            start: _ / a,
            children: (0, J.jsx)(qt, {
              from: _,
              to: a,
              onto: `pile`,
              children: (e) =>
                x.seat === i
                  ? C(x.card, e)
                  : (0, J.jsx)(Jt, { card: x.card, width: e, turn: W(S, 0, !0), delay: 0 }),
            }),
          }),
          r.map((e, n) =>
            T[n]
              ? (0, J.jsx)(
                  Z,
                  {
                    from: e,
                    spot: T[n],
                    kind: `keep`,
                    ms: S,
                    index: n,
                    faceUp: T[n].card,
                    held: !0,
                    fromWidth: _,
                  },
                  n,
                )
              : (0, J.jsx)(
                  X,
                  { from: e, to: t(x.seat), ms: S, delay: n * 180, held: !0, children: w(_) },
                  n,
                ),
          ),
        ],
      });
      break;
    }
    case `pick`: {
      let e = p.findIndex((e) => e.id === x.card.id),
        r = e >= 0 ? (m(p)[e] ?? n) : n;
      O = T[0]
        ? (0, J.jsx)(Z, { from: r, spot: T[0], kind: `pick`, ms: S, index: 0, faceUp: x.card })
        : (0, J.jsx)(X, { from: r, to: t(x.seat), ms: S, children: C(x.card, h) });
      break;
    }
    case `discard`:
      O = x.cards
        .slice(-4)
        .map((e, n) =>
          (0, J.jsx)(
            X,
            { from: t(x.seat), to: l, ms: S, delay: n * 60, land: 1, children: C(e) },
            e.id,
          ),
        );
      break;
    case `out`:
      O = (0, J.jsx)(Xt, { at: D(t(x.seat)), ms: S, children: `PHẾ TRUẤT` });
      break;
    case `over`:
      O = (0, J.jsxs)(`div`, {
        className: `lt-fx-over`,
        style: { "--fx-ms": `${S}ms` },
        children: [c[x.team], ` thắng`],
      });
  }
  return (0, J.jsx)(`div`, { className: `lt-fx`, "aria-hidden": `true`, children: O }, ee);
}
function Qt(e, t, n, r, i = 0) {
  let a = t.x - e.x,
    o = t.y - e.y;
  return {
    left: e.x,
    top: e.y,
    width: Math.max(0, Math.hypot(a, o) - r),
    transform: `rotate(${Math.atan2(o, a)}rad)`,
    "--fx-ms": `${n}ms`,
    animationDelay: `${i}ms`,
  };
}
var $t = {
    "kim-bai": `Kim bài`,
    "cam-tuc": `Cấm túc`,
    "thu-nac-danh": `Thư nặc danh`,
    "quy-phi": `Quẻ`,
  },
  en = {
    "kim-bai": { good: `thoát, không cần Biện minh`, bad: `không thoát` },
    "cam-tuc": { good: `thoát Cấm túc`, bad: `mất lượt` },
    "thu-nac-danh": { good: `chuyền thư đi`, bad: `thư nổ` },
    "quy-phi": { good: `rút 1 lá`, bad: `không được gì` },
  };
function tn(e, t) {
  let n = (e) => f[e.card.kind].name,
    r = t,
    i = (e) => (t(e) === `Bạn` ? `bạn` : t(e));
  switch (e.kind) {
    case `roles`:
      return `Mọi người đang xem vai`;
    case `deal`:
    case `draw`:
      return null;
    case `turn`:
      return `Lượt của ${i(e.seat)}`;
    case `play`: {
      let t = e.as ? `${n(e)} làm ${f[e.as].name}` : n(e);
      return e.target ? `${r(e.seat)}: ${t} → ${i(e.target)}` : `${r(e.seat)}: ${t}`;
    }
    case `equip`:
      return e.on === e.seat
        ? `${r(e.seat)} đặt ${n(e)}`
        : `${r(e.seat)} đặt ${n(e)} trước ${i(e.on)}`;
    case `guard`:
      return `${r(e.seat)} giơ ${n(e)}`;
    case `check`: {
      let t = en[e.cause];
      return `${$t[e.cause]} của ${i(e.seat)}: ${y[e.card.suit]}${S(e.card.rank)}, ${e.good ? t.good : t.bad}`;
    }
    case `answer`:
      return e.for
        ? `${r(e.seat)} đỡ thay Hoàng đế`
        : e.as
          ? `${r(e.seat)} dùng ${n(e)} làm ${f[e.as].name}`
          : e.card.kind === `hac-toi`
            ? `${r(e.seat)} bỏ 1 Hặc tội`
            : `${r(e.seat)} đỡ bằng ${n(e)}`;
    case `hit`:
      return `${r(e.seat)} mất ${e.amount} Ân sủng`;
    case `heal`:
      return `${r(e.seat)} hồi ${e.amount ?? 1} Ân sủng`;
    case `rescue`:
      return e.by ? `${r(e.by)} cứu ${i(e.seat)}, hồi 1` : `${r(e.seat)} dùng ${n(e)}, hồi 1`;
    case `skill`:
      return `${r(e.seat)}: ${_[e.character].skill}`;
    case `crown`:
      return `Kỹ năng Hoàng đế: ${v[e.skill].name}`;
    case `escort`:
      return `${r(e.seat)} nhờ ${i(e.target)} hộ giá`;
    case `decline`:
      return `${r(e.seat)} không đỡ thay`;
    case `mirror`:
      return `${r(e.seat)} dùng Minh giám với ${i(e.targets[0])} và ${i(e.targets[1])}`;
    case `give`:
      return `${r(e.from)} đưa 1 lá cho ${i(e.to)}`;
    case `offer`:
      return `${r(e.seat)} rút ${e.count} lá, chọn giữ 2`;
    case `keep`:
      return `${r(e.seat)} giữ 2 lá, bỏ ${n(e)}`;
    case `listen`:
      return `${r(e.seat)} nghe lén ${i(e.target)}`;
    case `take`:
      return e.card
        ? `${r(e.to)} lấy ${n({ card: e.card })} của ${i(e.from)}`
        : `${r(e.to)} lấy 1 lá trên tay ${i(e.from)}`;
    case `trash`:
      return `${r(e.by)} bỏ ${n(e)} của ${i(e.seat)}`;
    case `pass`:
      return `Thư nặc danh sang ${i(e.to)}`;
    case `skip`:
      return `${r(e.seat)} mất lượt`;
    case `store`:
      return `Chia lộc: lật ${e.cards.length} lá`;
    case `pick`:
      return `${r(e.seat)} lấy ${n(e)}`;
    case `discard`:
      return `${r(e.seat)} bỏ ${e.cards.length} lá`;
    case `out`:
      return `${r(e.seat)} bị phế truất: ${d[e.role]}`;
    case `reward`:
      return `${r(e.seat)} được thưởng ${e.count} lá`;
    case `penalty`:
      return `${r(e.seat)} phế nhầm Trung thần, mất hết bài`;
    case `duel`:
      return `Đơn đấu: ${r(e.seat)} hồi đầy Ân sủng và bốc 2 lá`;
    case `left`:
      return `${r(e.seat)} rời bàn`;
    case `over`:
      return `${c[e.team]} thắng`;
  }
}
function nn(e) {
  return e.kind === `rescue`
    ? [
        { event: e, share: 0.65 },
        { event: { kind: `heal`, seat: e.seat, favour: e.favour }, share: 0.35, quiet: !0 },
      ]
    : [{ event: e, share: 1 }];
}
var rn = 14;
function an(e, t, n, r = 1) {
  let i = n[0]?.kind === `roles`,
    a = (0, z.useRef)({ game: e, seq: i ? t - 1 : t }),
    o = (0, z.useRef)([]),
    s = (0, z.useRef)(0),
    c = (0, z.useRef)(null),
    [l, u] = (0, z.useState)(null),
    [d, f] = (0, z.useState)(0),
    [p, h] = (0, z.useState)([]),
    [g, _] = (0, z.useState)([]),
    [v, y] = (0, z.useState)({ game: e, seq: i ? t - 1 : t }),
    b = (v.game !== e || v.seq !== t) && n.length > 0;
  return (
    (0, z.useEffect)(() => {
      (a.current.game !== e &&
        ((a.current = { game: e, seq: 0 }),
        (o.current = []),
        (c.current = null),
        u(null),
        h([]),
        _([])),
        t !== a.current.seq &&
          ((a.current.seq = t),
          y({ game: e, seq: t }),
          n.forEach((e, t) => {
            for (let r of nn(e))
              o.current.push({
                event: r.event,
                previous: n[t - 1],
                next: n[t + 1],
                beat: m(e) * r.share,
                ...(r.quiet ? { quiet: !0 } : {}),
              });
          }),
          (o.current.length > rn || (typeof document < `u` && document.hidden)) &&
            (o.current = o.current
              .filter(({ event: e }) => e.kind === `over` || e.kind === `out`)
              .slice(-2)),
          f(o.current.length)));
    }, [e, t, n]),
    (0, z.useEffect)(() => {
      if (l || c.current) return;
      if (o.current.length === 0) {
        h((e) => (e.length ? [] : e));
        return;
      }
      let e = o.current.shift(),
        t = e.beat / r,
        n = { key: ++s.current, event: e.event, previous: e.previous, next: e.next, ms: t };
      ((c.current = n),
        u(n),
        h((t) => [...t, e.event]),
        e.quiet || _((e) => [...e, n].slice(-10)),
        f(o.current.length));
    }, [l, d, r]),
    (0, z.useEffect)(() => {
      if (!l) return;
      let e = setTimeout(() => {
        ((c.current = null), u(null));
      }, l.ms);
      return () => clearTimeout(e);
    }, [l]),
    { shown: l, busy: b || l !== null || d > 0 || p.length > 0, played: p, log: g }
  );
}
function on(e, t) {
  let n = e?.event;
  if (!n) return null;
  switch (n.kind) {
    case `hit`:
      return n.seat === t ? `hit` : null;
    case `heal`:
      return n.seat === t ? `heal` : null;
    case `rescue`:
      return n.seat === t ? `acting` : null;
    case `equip`:
      return n.on !== n.seat && n.on === t ? `aimed` : n.seat === t ? `acting` : null;
    case `out`:
      return n.seat === t ? `out` : null;
    case `skip`:
      return n.seat === t ? `locked` : null;
    case `play`:
      return n.target === t ? `aimed` : n.seat === t ? `acting` : null;
    case `answer`:
      return n.seat === t ? `answer` : null;
    default:
      return null;
  }
}
var sn = {
    "hac-toi": (e) => (e ? `${e} hặc tội bạn` : `Bị hặc tội`),
    "ca-trieu": () => `Cả triều hặc tội: cần Biện minh`,
    "loi-don": () => `Lời đồn: bỏ 1 Hặc tội`,
    "doi-chat": (e) => (e ? `Đối chất với ${e}: tới bạn` : `Đối chất: tới bạn`),
  },
  cn = {
    "hac-toi": `Biện minh`,
    "ca-trieu": `Biện minh`,
    "loi-don": `Bỏ 1 Hặc tội`,
    "doi-chat": `Bỏ 1 Hặc tội`,
  },
  ln = { "hoang-de": `gold`, "trung-than": `jade`, "phan-than": `red`, "gian-than": `violet` },
  un = 30;
function dn(e, t) {
  let n = e.size === `mini` ? e.seatWidth / 2 : e.face / 2 + (e.compact ? 36 : 38) + 4,
    r = 8,
    i = t - 8;
  for (let a of e.centres)
    if (!(a.y - e.seatHeight / 2 > 34)) {
      if (Math.abs(a.x - t / 2) < n) return null;
      a.x < t / 2 ? (r = Math.max(r, a.x + n)) : (i = Math.min(i, a.x - n));
    }
  return i - r >= 200 ? Math.floor(i - r) : null;
}
function fn({
  stage: e,
  actions: t,
  speed: n = 1,
  insets: r = { top: 0, bottom: 0 },
  bubbles: i,
  people: a,
  away: s,
  covered: c = !1,
  onShowResult: l = null,
  spectatorBar: p = null,
}) {
  let m = te(),
    h = (t) => e.table.find((e) => e.seat === t) ?? null,
    _ = (e) => {
      let t = a?.[e];
      return t ? m({ sessionId: t, left: h(e)?.left }) : null;
    },
    { shown: v, busy: y, played: b, log: x } = an(e.game, e.stepSeq, e.stepEvents, n),
    S = de(It, Lt),
    ee = (e) => S(e ? `pick` : `unpick`, { volume: 0.5 });
  (0, z.useEffect)(() => {
    if (v)
      for (let { name: t, delay: r, rate: i, volume: a } of Ut(v.event, e.me, e.role, v.ms * n))
        S(t, { delay: r / 1e3 / n, rate: i, volume: a });
  }, [v?.key]);
  let [C, w] = (0, z.useState)([]),
    T = (0, z.useRef)([]);
  ((0, z.useEffect)(() => () => T.current.forEach((e) => window.clearTimeout(e)), []),
    (0, z.useEffect)(() => {
      if (!v) return;
      let e = Tt / n;
      ((T.current = T.current.slice(-40)),
        Pt(v.event, v.ms).forEach((t, n) => {
          let r = v.key * 10 + n;
          (T.current.push(
            window.setTimeout(() => w((n) => [...n, { id: r, float: t, ms: e }]), t.delay),
          ),
            T.current.push(
              window.setTimeout(() => w((e) => e.filter((e) => e.id !== r)), t.delay + e),
            ));
        }));
    }, [v?.key]));
  let [D, O] = (0, z.useState)(-1);
  (0, z.useEffect)(() => {
    if (!v || v.event.kind !== `check`) return;
    let e = window.setTimeout(
      () => O(v.key),
      v.event.kind === `check` ? kt(v.ms, v.event.cause, v.event.good).verdict : 0,
    );
    return () => window.clearTimeout(e);
  }, [v]);
  let [k, re] = (0, z.useState)({
    game: e.game,
    table: e.table,
    turnSeat: e.turnSeat,
    discardTop: e.discardTop,
    store: e.store,
    hand: e.hand,
  });
  !y &&
    (k.game !== e.game ||
      k.table !== e.table ||
      k.turnSeat !== e.turnSeat ||
      k.discardTop !== e.discardTop ||
      k.store !== e.store ||
      k.hand !== e.hand) &&
    re({
      game: e.game,
      table: e.table,
      turnSeat: e.turnSeat,
      discardTop: e.discardTop,
      store: e.store,
      hand: e.hand,
    });
  let A = y && k.game === e.game,
    oe = v?.event ?? null,
    se = (0, z.useMemo)(() => (A ? dt(k.table, b, oe) : e.table), [A, k.table, b, oe, e.table]),
    ce = A ? ft(k.turnSeat, b) : e.turnSeat,
    [le, ue] = (0, z.useState)(null);
  (v?.event.kind === `listen` &&
    le?.key !== v.key &&
    ue({ key: v.key, seat: v.event.target, turn: v.event.seat }),
    v?.event.kind === `turn` && le && ue(null));
  let fe = A ? pt(k.discardTop, v ? b.slice(0, -1) : b) : e.discardTop,
    pe =
      y && (e.stepEvents.some((e) => e.kind === `deal`) || b.some((e) => e.kind === `deal`))
        ? gt(e.hand, [], b, oe, e.me, e.role ? g(e.role) : 0)
        : A
          ? gt(e.hand, k.hand, b, oe, e.me)
          : null,
    me = (0, z.useId)(),
    [he] = (0, z.useState)(() => new Map()),
    ge = (t) => {
      let n = he.get(`${v?.key}:${t}`);
      if (n) return n;
      let r = document.querySelector(`[data-lt-table="${me}"]`),
        i = r?.querySelector(`.lt-hall`),
        a = r?.querySelector(`.lt-hand-card[data-card="${t}"]`);
      if (!i || !a) return null;
      let o = (pe?.flying ?? [])
        .map((e) => r.querySelector(`.lt-hand-card[data-card="${e}"]`))
        .filter((e) => !!e);
      for (let e of o)
        ((e.style.width = `var(--lt-hand-w)`),
          (e.style.marginLeft = e.previousElementSibling ? `var(--lt-step)` : `0px`));
      let s = (a.querySelector(`.lt-card`) ?? a).getBoundingClientRect();
      for (let e of o) ((e.style.width = ``), (e.style.marginLeft = ``));
      let c = i.getBoundingClientRect(),
        l = {
          x: s.left + s.width / 2 - c.left,
          y: s.top + s.height / 2 - c.top,
          width: s.width,
          card: e.hand.find((e) => e.id === t) ?? null,
        };
      return (v && (he.size > 40 && he.clear(), he.set(`${v.key}:${t}`, l)), l);
    },
    _e = A ? mt(k.store, b, oe) : e.store,
    [ve, ye] = (0, z.useState)(null);
  v?.event.kind === `store` && ve?.key !== v.key && ye({ key: v.key, cards: v.event.cards });
  let j = ve && _e.every((e) => ve.cards.some((t) => t.id === e.id)) ? ve.cards : _e,
    M = !A,
    N = M && ze(e),
    P = M && Be(e),
    xe = M && Ve(e),
    F = M && He(e),
    Se = M && Ue(e),
    we = M && Ke(e),
    Te = N || P || xe || F || Se || we,
    Ee = qe(e);
  be(Te ? e.secondsLeft : null, 5, 10);
  let [L, R] = (0, z.useState)({ kind: `idle` }),
    B = e.heard?.seat ?? null,
    [ke, Ae] = (0, z.useState)({ seat: null, open: !1, round: 0 });
  ke.seat !== B && Ae({ seat: B, open: B !== null, round: ke.round + 1 });
  let [je, Me] = (0, z.useState)(null),
    [Ne, Pe] = (0, z.useState)(!1),
    [Fe, Ie] = (0, z.useState)(null),
    [Le, Re] = (0, z.useState)(null),
    [H, $e] = (0, z.useState)(null),
    [rt, at] = (0, z.useState)(null),
    [ot, st] = (0, z.useState)(e.game);
  ot !== e.game && (st(e.game), Me(null), Pe(!1), Ie(null), Re(null), $e(null), at(null));
  let [ct, ht] = (0, z.useState)(!1),
    [_t, bt] = (0, z.useState)(null),
    [wt, Et] = (0, z.useState)(null);
  (0, z.useEffect)(() => {
    if (!_t) return;
    let e = setTimeout(() => bt(null), 2500);
    return () => clearTimeout(e);
  }, [_t]);
  let W = `${e.game}:${e.turnSeat}:${e.phase}:${e.waiting.join()}:${e.hand.map((e) => e.id).join()}`,
    [Ot, At] = (0, z.useState)(W);
  Ot !== W && (At(W), L.kind !== `idle` && R({ kind: `idle` }));
  let [jt, Mt] = Ce(),
    [Nt, Ft] = Ce(),
    G = Ft?.width ?? 360,
    Rt = Ft?.height ?? 480,
    zt = e.me ?? e.watch ?? null,
    Bt = (0, z.useMemo)(() => ut({ table: se, me: zt }), [se, zt]),
    Vt = lt(Bt.length, G, Rt, 0),
    Ht = dn(Vt, G),
    K = Ht === null ? un : 0,
    q = K ? lt(Bt.length, G, Rt, K) : Vt,
    Wt = (0, z.useMemo)(() => new Map(Bt.map((e, t) => [e.seat, q.centres[t]])), [Bt, q.centres]),
    Y = G < 640 || (Mt?.height ?? 800) < 680,
    X = (Mt?.height ?? 800) < 560,
    Gt = q.size === `mini` ? 44 : G < 640 ? 52 : Y ? 60 : 84,
    Kt = Gt + 16,
    qt = K + 4,
    Jt = Rt - 4;
  for (let e of q.centres)
    Math.abs(e.x - G / 2) >= q.seatWidth / 2 + Kt ||
      (e.y < K + (Rt - K) / 2
        ? (qt = Math.max(qt, e.y + q.seatHeight / 2 + 4))
        : (Jt = Math.min(Jt, e.y - q.seatHeight / 2 - 4)));
  let Z = { x: G / 2, y: Math.round((qt + Jt) / 2) },
    Q = (e) => Wt.get(e) ?? Z,
    Xt = (t) => V(e, t)?.name ?? t,
    Qt = (t) => (t === e.me ? `Bạn` : Xt(t)),
    $t = yt(e.deckCount),
    en = zt && Bt[0]?.seat === zt ? q.centres[0].y - q.seatHeight / 2 - 6 : Rt - 6,
    nn = Math.max(84, Math.min(Y ? 128 : 164, Math.floor((en - Math.max(K, 30) - 4) / 1.5))),
    rn = { x: Z.x, y: Math.max(Math.max(K, 30) + 4 + nn * 0.75, Math.min(Z.y, en - nn * 0.75)) },
    sn = { x: Z.x + (Gt + 12) / 2, y: Z.y - 3 },
    fn = Y ? G - 24 : Math.min(G - 24, 2 * (q.radius.x - q.seatWidth / 2 - 8)),
    pn = vt(j.length, Z, fn, Y ? 72 : 84),
    mn = (e) => vt(e.length, Z, fn, Y ? 72 : 84).slots,
    Cn = vt(3, Z, fn, Y ? 72 : 84),
    En = !A || b.some((e) => e.kind === `offer` && e !== oe),
    kn = A && e.stepEvents.some((e) => e.kind === `keep`) && !b.some((e) => e.kind === `keep`),
    [An, jn] = (0, z.useState)([]),
    [Mn, Nn] = (0, z.useState)([]);
  e.phase === `keep` && e.peek?.length && e.peek !== An && (jn(e.peek), Nn([]));
  let Pn = e.playing && ((En && e.phase === `keep`) || kn),
    Fn = Array.from({ length: 3 }, () => null),
    In = Pn
      ? e.phase === `keep`
        ? e.peek?.length
          ? e.peek
          : Fn
        : e.stepEvents.some((t) => t.kind === `keep` && t.seat === e.me) && An.length
          ? An
          : Fn
      : [],
    $ =
      L.kind === `card` || L.kind === `from` || L.kind === `give` || L.kind === `medicine`
        ? (e.hand.find((e) => e.id === L.id) ?? null)
        : null,
    Ln = N && L.kind === `give` && !!$,
    Rn = !!(
      N &&
      L.kind === `card` &&
      $?.kind === `ban-thuong` &&
      it(e, $) === null &&
      Ye(e).length > 0
    ),
    zn = new Set(
      N && Ye(e).length > 0
        ? Xe(e)
            .filter((e) => e.kind !== `ban-thuong`)
            .map((e) => e.id)
        : [],
    ),
    Bn = N && L.kind === `medicine` && !!$,
    Vn = Ge(e),
    Hn = L.kind === `escort` && Vn.length > 0,
    Un =
      N && e.role === `hoang-de` && e.crown === `minh-giam` && !e.mirrorUsed && Ze(e).length >= 2,
    Wn = Un && L.kind === `mirror`,
    Gn = L.kind === `mirror` ? L.seats : [],
    Kn =
      N && Ee === `thai-giam` && !e.skillUsed
        ? nt(e, `hac-toi`).filter((t) => (V(e, t)?.cards ?? 0) > 0)
        : [],
    qn = L.kind === `listen` && Kn.length > 0,
    Jn = $ ? tt(e, $) : null,
    Yn = Hn || qn || Wn || Ln || Rn || Bn || !!($ && Jn && N && o[Jn] && it(e, $) === null),
    Xn = Hn
      ? Vn
      : qn
        ? Kn
        : Wn
          ? Ze(e).filter((e) => !Gn.includes(e))
          : Ln
            ? Ze(e)
            : Rn || Bn
              ? Ye(e)
              : Yn && Jn
                ? nt(e, Jn)
                : [],
    Zn = Vn.length > 0,
    Qn = We(e),
    $n = L.kind === `keep` ? L.ids : [],
    er = $n.length > 0 ? $n : Mn,
    tr = (e) => {
      (ee(!$n.includes(e)),
        R({
          kind: `keep`,
          ids: $n.includes(e) ? $n.filter((t) => t !== e) : [...$n, e].slice(-2),
        }));
    },
    nr = et(e),
    rr = !!(nr[0] && e.pendingKind && nr[0].kind !== u[e.pendingKind]),
    ir = Ke(e) ? Xe(e) : [],
    ar = e.saveNeed > 0 && ir.length >= e.saveNeed ? ir.slice(0, e.saveNeed) : [],
    or = Qe(e),
    sr = L.kind === `store` ? (e.store.find((e) => e.id === L.id) ?? null) : null,
    cr = N && e.hand.some((t) => it(e, t) === null),
    lr =
      Yn && e.me
        ? new Set([e.me, ...Xn])
        : xt(e, {
            table: se,
            played: b,
            lagging: A,
            turnSeat: ce,
            chosen: N && L.kind === `card` && Jn ? Jn : null,
          }),
    ur = !c && v?.event.kind === `mirror` ? { key: v.key, ms: v.ms, ...v.event } : null,
    dr = (t) => {
      let n = e.insight;
      if (!n || !n.seats.includes(t) || !V(e, t)?.alive || (v?.event.kind === `mirror` && !c))
        return null;
      let r = n.seats[0] === t ? n.seats[1] : n.seats[0];
      return { same: n.same, with: r === e.me ? `Bạn` : Xt(r) };
    },
    fr = (n) => {
      if (Hn) {
        (t.escort(n), R({ kind: `idle` }));
        return;
      }
      if (qn) {
        (t.listen(n), R({ kind: `idle` }));
        return;
      }
      if (Wn) {
        let [e] = Gn;
        e ? (t.mirror(e, n), R({ kind: `idle` })) : R({ kind: `mirror`, seats: [n] });
        return;
      }
      if (!$) return;
      if ((bt(null), Ln)) {
        (t.give($.id, n), R({ kind: `idle` }));
        return;
      }
      if (Rn) {
        (mr($.id), t.play($.id, n), R({ kind: `idle` }));
        return;
      }
      if (Bn) {
        (mr($.id), t.heal($.id, n), R({ kind: `idle` }));
        return;
      }
      let r = V(e, n);
      if (($.kind === `mua-chuoc` || $.kind === `vach-mat`) && r && r.gear.length > 0) {
        R({ kind: `from`, id: $.id, target: n });
        return;
      }
      (mr($.id),
        t.play($.id, n, $.kind === `mua-chuoc` || $.kind === `vach-mat` ? `hand` : void 0),
        R({ kind: `idle` }));
    },
    pr = (e, t) => {
      let n = e.closest(`.lt-table`),
        r = n?.querySelector(`[data-card="${t}"]`),
        i = n?.querySelector(`.lt-hall`);
      if (!r || !i) return;
      let a = r.getBoundingClientRect(),
        o = i.getBoundingClientRect();
      Et({
        id: t,
        x: a.left + a.width / 2 - o.left,
        y: a.top + a.height / 2 - o.top,
        width: a.width,
      });
    },
    mr = (e) => {
      let t = ge(e);
      t && Et({ id: e, ...t });
    },
    hr = e.hand.length - or,
    gr = (e, n) => {
      if ((bt(null), L.kind === `discard`)) {
        let t = L.keep ? hr : or;
        (ee(!L.ids.includes(e.id)),
          R({
            ...L,
            ids: L.ids.includes(e.id)
              ? L.ids.filter((t) => t !== e.id)
              : [...L.ids, e.id].slice(-t),
          }));
        return;
      }
      if (P && nr.some((t) => t.id === e.id)) {
        (pr(n, e.id), t.respond(e.id));
        return;
      }
      let r = L.kind === `card` && L.id === e.id;
      (ee(!r), R(r ? { kind: `idle` } : { kind: `card`, id: e.id }));
    },
    _r = () => {
      (bt(null),
        or === 0
          ? (t.endTurn([]), R({ kind: `idle` }))
          : R({ kind: `discard`, ids: [], keep: or > hr }));
    },
    vr =
      L.kind === `discard`
        ? L.keep
          ? e.hand.filter((e) => !L.ids.includes(e.id)).map((e) => e.id)
          : L.ids
        : [],
    yr = L.kind === `discard` && vr.length === or,
    br = !!(e.playing && e.me && V(e, e.me)?.alive === !1 && e.phase !== `over`),
    xr = Hn
      ? `Hộ giá: chạm người muốn nhờ đỡ`
      : qn
        ? `Nghe lén: chạm người muốn xem bài`
        : Wn
          ? Gn[0]
            ? `Minh giám: ${Xt(Gn[0])} và ai nữa?`
            : `Minh giám: chạm 2 người muốn soi`
          : Ln
            ? `Buông rèm: chạm người nhận lá`
            : Bn
              ? `Bốc thuốc: chạm người muốn hồi`
              : Rn
                ? `Chạm người muốn hồi, hoặc Đánh để tự hồi`
                : Jn && Yn
                  ? St(e, Jn)
                  : null,
    Sr = _t ?? (br ? `Bạn đã bị phế truất, đang xem tiếp` : M ? Dn(e, Qt, xr, L, or) : ``),
    Cr = X ? 56 : Y ? 70 : 96,
    wr = G - 20,
    Tr = !e.me && e.watch ? (se.find((t) => t.seat === e.watch) ?? null) : null,
    Er = e.me ? e.hand.length : (Tr?.cards ?? 0),
    Dr = Er > 0 ? Math.floor((wr - 6 * (Er - 1)) / Er) : Cr,
    Or = Math.max(Math.min(Cr, Dr), X ? 46 : 52),
    kr = Er > 1 ? Math.min(Or + 6, (wr - Or) / (Er - 1)) : 0,
    Ar = Er > 1 && kr < Or * 0.8,
    jr = Ar ? Or + 6 : kr,
    Mr = pe ? [...pe.hidden].join() : ``;
  (0, z.useEffect)(() => {
    if (!Mr || !Ar) return;
    let e = document.querySelector(`[data-lt-table="${me}"] .lt-hand`);
    e?.scrollTo?.({ left: e.scrollWidth, behavior: `smooth` });
  }, [Mr, Ar, me]);
  let Nr = N || P || xe || F || Se || we,
    Pr = x.flatMap((e) => {
      let t =
        e.event.kind === `check` && e.key === v?.key && D !== e.key
          ? `${Qt(e.event.seat)} xin quẻ`
          : tn(e.event, Qt);
      return t ? [{ key: e.key, text: t }] : [];
    }),
    Fr = Pr[Pr.length - 1],
    Ir =
      v &&
      ((v.event.kind === `play` && v.event.target) ||
        (v.event.kind === `equip` && v.event.on !== v.event.seat)),
    Lr = v && Ir ? U(v.ms, !0).arrive : null,
    Rr = sr ?? ($ && L.kind === `card` ? $ : null),
    zr = pn.slots.length ? Math.min(...pn.slots.map((e) => e.y)) - pn.width * 0.75 : Z.y,
    Br = pn.slots.length ? Math.max(...pn.slots.map((e) => e.y)) + pn.width * 0.75 : Z.y,
    Vr = zr - 10 - (Math.max(K, 30) + 4),
    Hr = Rt - 6 - (Br + 10),
    Ur = sr ? Math.min(nn, Math.floor(Math.max(Vr, Hr) / 1.5)) : nn,
    Wr = sr
      ? Vr >= Hr
        ? { x: Z.x, y: zr - 10 - Ur * 0.75 }
        : { x: Z.x, y: Br + 10 + Ur * 0.75 }
      : rn,
    Gr = X && G >= 640;
  return (0, J.jsxs)(`div`, {
    className: `lt-table`,
    "data-lt-table": me,
    ref: jt,
    style: { paddingTop: r.top, paddingBottom: r.bottom },
    children: [
      (0, J.jsxs)(`div`, {
        className: `lt-hall`,
        ref: Nt,
        children: [
          (0, J.jsx)(`p`, { className: `lt-sr`, "aria-live": `polite`, children: e.lastAction }),
          Fr &&
            (0, J.jsx)(`button`, {
              type: `button`,
              className: `lt-log`,
              "aria-expanded": ct,
              onClick: () => ht((e) => !e),
              style: Ht === null ? void 0 : { maxWidth: Ht },
              children: (0, J.jsx)(`span`, { children: Fr.text }, Fr.key),
            }),
          ct &&
            Pr.length > 0 &&
            (0, J.jsx)(`ol`, {
              className: `lt-log-list`,
              onClick: () => ht(!1),
              children: [...Pr].reverse().map((e) => (0, J.jsx)(`li`, { children: e.text }, e.key)),
            }),
          Y &&
            (_e.length > 0 ||
              v?.event.kind === `store` ||
              In.length > 0 ||
              v?.event.kind === `offer` ||
              v?.event.kind === `keep`) &&
            (0, J.jsx)(`div`, {
              className: `lt-store-veil`,
              "data-out": (v?.event.kind === `keep` && In.length === 0) || void 0,
            }),
          In.length > 0 &&
            (0, J.jsx)(`div`, {
              className: `lt-store lt-offer`,
              children: In.map((e, t) =>
                e
                  ? (0, J.jsx)(
                      `button`,
                      {
                        type: `button`,
                        className: `lt-store-card`,
                        "data-sfx": `none`,
                        style: { left: Cn.slots[t].x, top: Cn.slots[t].y, "--lt-float-i": t },
                        "data-chosen": er.includes(e.id) || void 0,
                        "data-pickable": (Se && !er.includes(e.id)) || void 0,
                        disabled: !Se || Mn.length > 0,
                        onClick: () => tr(e.id),
                        "aria-label": f[e.kind].name,
                        children: (0, J.jsx)(I, { card: e, width: Cn.width }),
                      },
                      e.id,
                    )
                  : (0, J.jsx)(
                      `span`,
                      {
                        className: `lt-offer-back`,
                        style: { left: Cn.slots[t].x, top: Cn.slots[t].y, "--lt-float-i": t },
                        children: (0, J.jsx)(De, { width: Cn.width }),
                      },
                      t,
                    ),
              ),
            }),
          _e.length > 0 &&
            (0, J.jsx)(`div`, {
              className: `lt-store`,
              children: j.map(
                (e, t) =>
                  _e.some((t) => t.id === e.id) &&
                  (0, J.jsx)(
                    `button`,
                    {
                      type: `button`,
                      className: `lt-store-card`,
                      "data-sfx": `none`,
                      style: { left: pn.slots[t].x, top: pn.slots[t].y, "--lt-float-i": t },
                      "data-chosen": (L.kind === `store` && L.id === e.id) || void 0,
                      "data-pickable": (xe && (L.kind !== `store` || L.id !== e.id)) || void 0,
                      disabled: !xe,
                      onClick: () => {
                        (ee(!0), R({ kind: `store`, id: e.id }));
                      },
                      "aria-label": f[e.kind].name,
                      children: (0, J.jsx)(I, { card: e, width: pn.width }),
                    },
                    e.id,
                  ),
              ),
            }),
          (0, J.jsx)(`div`, {
            className: `lt-middle`,
            style: { left: Z.x, top: Z.y },
            children:
              _e.length > 0 || In.length > 0
                ? null
                : (0, J.jsxs)(J.Fragment, {
                    children: [
                      (0, J.jsxs)(`div`, {
                        className: `lt-pile`,
                        title: `Bộ bài`,
                        children: [
                          Array.from({ length: $t }, (e, t) => {
                            let n = $t - t;
                            return (0, J.jsx)(
                              `span`,
                              {
                                className: `lt-pile-edge`,
                                style: { transform: `translate(${n}px, ${n * 2}px)` },
                              },
                              n,
                            );
                          }),
                          (0, J.jsx)(De, { width: Gt }),
                          (0, J.jsx)(`span`, { className: `lt-pile-count`, children: e.deckCount }),
                        ],
                      }),
                      (0, J.jsx)(`div`, {
                        className: `lt-pile lt-pile--discard`,
                        title: `Bài đã bỏ`,
                        children: fe
                          ? (0, J.jsx)(`button`, {
                              type: `button`,
                              onClick: () => Me(fe),
                              "aria-label": `Lá vừa bỏ`,
                              children: (0, J.jsx)(I, { card: fe, width: Gt }),
                            })
                          : (0, J.jsx)(`span`, {
                              className: `lt-pile-empty`,
                              style: { width: Gt, height: Math.round(Gt * 1.5) },
                            }),
                      }),
                    ],
                  }),
          }),
          Bt.map((t, n) => {
            let r = t.seat === e.me,
              a = Xn.includes(t.seat),
              o = Yn && Jn && !a && !Ln && !Rn && !Bn ? Ct(e, Jn, t.seat) : null,
              l =
                t.role === `hoang-de` && e.crown && (v?.event.kind !== `crown` || c)
                  ? e.crown
                  : null,
              u =
                e.secondsLeft !== null &&
                e.playing &&
                ((e.phase === `turn` && e.turnSeat === t.seat) ||
                  (e.phase !== `turn` && e.waiting.includes(t.seat))),
              d = q.centres[n],
              f = q.edges[n] ?? null,
              p = q.over[n] ?? 0,
              m = t.character,
              h = _(t.seat),
              g = a
                ? () => fr(t.seat)
                : o
                  ? () => bt(o)
                  : !Yn && m
                    ? () =>
                        Re({ character: m, name: r ? `Bạn` : t.name, role: t.role, seat: t.seat })
                    : !Yn && l
                      ? () => $e({ crown: l, name: r ? `Bạn` : t.name, seat: t.seat })
                      : !Yn && h
                        ? h
                        : void 0;
            return (0, J.jsx)(
              Oe,
              {
                row: t,
                me: r,
                compact: q.compact,
                mini: q.size === `mini`,
                reach: t.alive && e.playing ? Je(t) : null,
                turn: e.playing && ce === t.seat,
                waiting: e.playing && !A && e.waiting.includes(t.seat),
                targetable: a,
                dim: Yn && !a && !r && !Gn.includes(t.seat),
                shade: lr !== null && !lr.has(t.seat) && !(Yn && !a && !r),
                clock:
                  u && (!A || e.phase !== `turn`) && e.secondsLeft !== null
                    ? { left: e.secondsLeft, total: e.phase === `turn` ? e.turnSeconds : 12 }
                    : null,
                flash: on(v, t.seat),
                ...On(v, t.seat),
                lost: v?.event.kind === `hit` && v.event.seat === t.seat ? v.event.amount : 0,
                thinking:
                  !r &&
                  !y &&
                  e.playing &&
                  t.alive &&
                  !i?.[t.seat] &&
                  (e.phase === `turn` ? e.turnSeat === t.seat : e.waiting[0] === t.seat),
                style: {
                  left: d.x - q.seatWidth / 2,
                  top: d.y - q.seatHeight / 2,
                  ...(f ? { "--lt-over": `${p}px`, "--lt-slot": `${q.seatWidth}px` } : {}),
                  width: q.seatWidth,
                  height: q.seatHeight,
                  "--lt-face": `${q.face}px`,
                  "--lt-x": `${d.x}px`,
                  "--lt-hall": `${G}px`,
                  ...(Lr === null ? {} : { "--lt-aim-at": `${Lr}ms` }),
                },
                ...(g ? { onPick: g } : {}),
                onGear: Me,
                onAllGear: Ie,
                ...(t.character
                  ? { onSkill: () => at({ character: t.character, name: r ? `Bạn` : t.name }) }
                  : {}),
                ...(l
                  ? { crown: l, onSkill: () => $e({ crown: l, name: r ? `Bạn` : t.name }) }
                  : {}),
                edge: f,
                mirror: dr(t.seat),
                skillBlink: xn(v, t.seat),
                overheard:
                  le && le.seat === t.seat && ce === le.turn && t.alive
                    ? ae(`thai-giam`, !0, !1)
                    : null,
                bubble: i?.[t.seat] ?? null,
                awaySeconds: s?.[t.seat] ?? null,
                bubbleBelow: d.y < Z.y,
                badgeLeft: d.x > G / 2 + 1,
                ...(q.size === `mini`
                  ? {}
                  : { columnSpace: Math.min(q.seatHeight, Rt - (d.y - q.seatHeight / 2)) }),
              },
              t.seat,
            );
          }),
          !c &&
            (0, J.jsx)(Zt, {
              shown: v,
              at: Q,
              centre: Z,
              width: G,
              me: e.me,
              cardWidth: Gt,
              faceGap: q.face / 2 + 8,
              seats: Bt.map((e) => e.seat),
              pile: sn,
              preview: nn,
              previewAt: rn,
              fromHand: wt,
              storeCards: j,
              storeSlots: mn,
              storeWidth: pn.width,
              offerSlots: Cn.slots,
              offerWidth: Cn.width,
              offerFaces: e.phase === `keep` && e.turnSeat === e.me ? (e.peek ?? []) : [],
              flying: pe?.flying ?? [],
              handAt: ge,
            }),
          !c &&
            (0, J.jsx)(Yt, {
              items: C,
              width: G,
              at: (e) => ({ x: Q(e).x, y: Q(e).y - q.face / 2 - 6 }),
            }),
          Rr &&
            (0, J.jsx)(
              `div`,
              {
                className: `lt-selected`,
                style: { left: Wr.x, top: Wr.y },
                children: (0, J.jsx)(I, { card: Rr, width: Ur, text: !0 }),
              },
              Rr.id,
            ),
          !c &&
            v?.event.kind === `crown` &&
            (0, J.jsx)(
              `div`,
              {
                className: `lt-decree lt-crown-fly`,
                style: {
                  left: Z.x,
                  top: Z.y,
                  "--lt-decree-ms": `${v.ms}ms`,
                  "--lt-from-x": `${Q(v.event.seat).x - Z.x}px`,
                  "--lt-from-y": `${Q(v.event.seat).y - Z.y}px`,
                },
                children: (0, J.jsx)(`div`, {
                  className: `lt-crown-gleam`,
                  children: (0, J.jsx)(bn, { crown: v.event.skill }),
                }),
              },
              v.key,
            ),
          ur &&
            ur.seat === e.me &&
            e.insight &&
            (0, J.jsx)(
              `div`,
              {
                className: `lt-decree lt-mirror-late`,
                style: { left: Z.x, top: Z.y, "--lt-decree-ms": `${ur.ms}ms` },
                children: (0, J.jsxs)(`div`, {
                  className: `lt-mirror`,
                  "data-same": e.insight.same || void 0,
                  children: [
                    (0, J.jsx)(`span`, { className: `lt-mirror-title`, children: `Minh giám` }),
                    (0, J.jsxs)(`span`, {
                      className: `lt-mirror-who`,
                      children: [Xt(e.insight.seats[0]), ` và `, Xt(e.insight.seats[1])],
                    }),
                    (0, J.jsx)(`b`, {
                      className: `lt-mirror-verdict`,
                      children: e.insight.same ? `Cùng phe` : `Khác phe`,
                    }),
                  ],
                }),
              },
              ur.key,
            ),
          !c &&
            e.heard &&
            ke.open &&
            e.turnSeat === e.me &&
            le?.turn === e.me &&
            le.seat === e.heard.seat &&
            (0, J.jsx)(
              wn,
              {
                name: Xt(e.heard.seat),
                cards: e.heard.cards,
                seat: Q(e.heard.seat),
                onClose: () => Ae({ ...ke, open: !1 }),
              },
              ke.round,
            ),
          !c &&
            v?.event.kind === `listen` &&
            v.event.seat !== e.me &&
            (0, J.jsx)(
              `div`,
              {
                className: `lt-peeked`,
                style: {
                  left: Q(v.event.target).x,
                  top: Q(v.event.target).y,
                  "--lt-peek-ms": `${v.ms}ms`,
                },
                children: Sn(V(e, v.event.target)?.cards ?? 1).map((e, t) =>
                  (0, J.jsx)(De, { width: 30, style: { "--lt-peek-turn": `${e}deg` } }, t),
                ),
              },
              v.key,
            ),
          L.kind === `from` &&
            (0, J.jsx)(Tn, {
              stage: e,
              target: L.target,
              kind: $?.kind ?? `mua-chuoc`,
              onPick: (e) => {
                (mr(L.id), t.play(L.id, L.target, e), R({ kind: `idle` }));
              },
              onCancel: () => R({ kind: `idle` }),
            }),
        ],
      }),
      !e.me &&
        (0, J.jsxs)(`div`, {
          className: Tr ? `lt-mine` : `lt-mine lt-mine--watch`,
          "data-compact": (Tr && Y) || void 0,
          "data-low-wide": (Tr && Gr) || void 0,
          children: [
            (0, J.jsx)(`div`, {
              className: `lt-prompt-row`,
              children:
                Sr &&
                (0, J.jsx)(`div`, {
                  className: `lt-prompt`,
                  "data-muted": !0,
                  children: (0, J.jsx)(`span`, { className: `lt-prompt-text`, children: Sr }),
                }),
            }),
            Tr &&
              (0, J.jsx)(`div`, {
                className: `lt-hand`,
                role: `img`,
                "aria-label": `${Tr.name}: ${Tr.cards} lá trên tay`,
                style: {
                  "--lt-hand-w": `${Or}px`,
                  "--lt-hand-row": `${Math.round(Cr * 1.5 + 14)}px`,
                  "--lt-step": `${Math.round(kr - Or)}px`,
                },
                children: Array.from({ length: Tr.cards }, (e, t) =>
                  (0, J.jsx)(
                    `span`,
                    { className: `lt-hand-card`, children: (0, J.jsx)(De, { width: Or }) },
                    t,
                  ),
                ),
              }),
            (0, J.jsx)(ne, {
              flow: !0,
              className: `lt-dock`,
              children: (0, J.jsx)(`div`, {
                className: `lt-bar`,
                children:
                  p ?? (l && (0, J.jsx)(E, { className: `btn btn--primary game-btn`, onClick: l })),
              }),
            }),
          ],
        }),
      e.me &&
        (0, J.jsxs)(`div`, {
          className: `lt-mine`,
          "data-compact": Y || void 0,
          "data-low-wide": Gr || void 0,
          children: [
            (0, J.jsxs)(`div`, {
              className: `lt-prompt-row`,
              children: [
                e.role &&
                  (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `lt-role-token`,
                    "data-tone": ln[e.role],
                    onClick: () => Pe(!0),
                    "aria-label": `Vai của bạn: ${d[e.role]}`,
                    title: `Xem vai của bạn`,
                    children: (0, J.jsx)(`img`, { src: ie(e.role), alt: ``, draggable: !1 }),
                  }),
                Sr &&
                  (0, J.jsx)(
                    `div`,
                    {
                      className: `lt-prompt`,
                      "data-muted": !Nr || void 0,
                      "data-hint": _t ? !0 : void 0,
                      children: (0, J.jsx)(`span`, { className: `lt-prompt-text`, children: Sr }),
                    },
                    P ? e.stepSeq : `prompt`,
                  ),
                Te &&
                  e.secondsLeft !== null &&
                  (0, J.jsx)(`span`, {
                    className: `lt-prompt-clock`,
                    "data-urgent": e.secondsLeft <= 5 || void 0,
                    "aria-label": `Còn ${e.secondsLeft} giây`,
                    children: e.secondsLeft,
                  }),
              ],
            }),
            (0, J.jsx)(`div`, {
              className: `lt-hand`,
              "data-scroll": Ar || void 0,
              style: {
                "--lt-hand-w": `${Or}px`,
                "--lt-hand-row": `${Math.round(Cr * 1.5 + 14)}px`,
                "--lt-step": `${Math.round(jr - Or)}px`,
              },
              onWheel: Ar
                ? (e) => {
                    Math.abs(e.deltaY) > Math.abs(e.deltaX) &&
                      (e.currentTarget.scrollLeft += e.deltaY);
                  }
                : void 0,
              children: e.hand.map((t, n) => {
                let r = P
                    ? nr.some((e) => e.id === t.id)
                    : L.kind === `discard` ||
                      L.kind === `give` ||
                      it(e, t) === null ||
                      zn.has(t.id),
                  i =
                    ((L.kind === `card` ||
                      L.kind === `from` ||
                      L.kind === `give` ||
                      L.kind === `medicine`) &&
                      L.id === t.id) ||
                    (L.kind === `discard` && !!L.keep && L.ids.includes(t.id)),
                  a = L.kind === `discard` && !L.keep && L.ids.includes(t.id),
                  o = pe?.hidden.has(t.id) ?? !1,
                  s =
                    v && pe?.flying.includes(t.id)
                      ? Dt(v.event.kind, v.ms, pe.flying.indexOf(t.id))
                      : null,
                  c = !i && !a && ((N && L.kind === `discard`) || (P && r));
                return (0, J.jsx)(
                  `button`,
                  {
                    type: `button`,
                    className: `lt-hand-card`,
                    "data-sfx": `none`,
                    "data-coming": o || void 0,
                    "data-flying": s ? !0 : void 0,
                    tabIndex: o ? -1 : void 0,
                    "aria-hidden": o || void 0,
                    "data-dim": (Nr && !r && !i) || void 0,
                    "data-chosen": i || void 0,
                    "data-drop": a || void 0,
                    "data-pickable": c || void 0,
                    style: s
                      ? { "--lt-open-ms": `${s.open}ms`, "--lt-open-delay": `${s.delay}ms` }
                      : c
                        ? { "--lt-float-i": n }
                        : void 0,
                    onClick: (e) => gr(t, e.currentTarget),
                    "aria-label": f[t.kind].name,
                    "data-card": t.id,
                    children: (0, J.jsx)(I, { card: t, width: Or }),
                  },
                  t.id,
                );
              }),
            }),
            (0, J.jsx)(ne, {
              flow: !0,
              className: `lt-dock`,
              children: (0, J.jsxs)(`div`, {
                className: `lt-bar`,
                children: [
                  l && (0, J.jsx)(E, { className: `btn btn--primary game-btn`, onClick: l }),
                  Hn &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn game-btn`,
                      onClick: () => R({ kind: `idle` }),
                      children: `Thôi`,
                    }),
                  P &&
                    e.pendingKind &&
                    !Hn &&
                    (0, J.jsxs)(J.Fragment, {
                      children: [
                        Zn &&
                          (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn game-btn`,
                            onClick: () => R({ kind: `escort` }),
                            children: `Hộ giá`,
                          }),
                        nr[0] &&
                          (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn btn--primary game-btn`,
                            onClick: (e) => {
                              (pr(e.currentTarget, nr[0].id), t.respond(nr[0].id));
                            },
                            children: Qn ? `Đỡ thay` : rr ? `Ứng biến` : cn[e.pendingKind],
                          }),
                        Qn
                          ? (0, J.jsx)(`button`, {
                              type: `button`,
                              className: `btn game-btn${nr[0] ? `` : ` btn--primary`}`,
                              onClick: t.take,
                              children: `Không đỡ`,
                            })
                          : (0, J.jsx)(`button`, {
                              type: `button`,
                              className: `btn game-btn${nr[0] || Zn ? `` : ` btn--primary`}`,
                              onClick: t.take,
                              "aria-label": `Chịu mất 1 Ân sủng`,
                              children: (0, J.jsxs)(`span`, {
                                className: `lt-btn-cost`,
                                children: [
                                  `Chịu mất 1`,
                                  (0, J.jsx)(`i`, {
                                    className: `lt-btn-pip`,
                                    "aria-hidden": `true`,
                                  }),
                                ],
                              }),
                            }),
                      ],
                    }),
                  F &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn btn--primary game-btn`,
                      onClick: t.check,
                      children: `Xin quẻ`,
                    }),
                  Se &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn btn--primary game-btn`,
                      disabled: $n.length !== 2,
                      onClick: () => {
                        let e = In.find((e) => e && !$n.includes(e.id));
                        (e && t.keep(e.id), Nn($n), R({ kind: `idle` }));
                      },
                      children: `Lấy 2 lá`,
                    }),
                  we &&
                    (0, J.jsxs)(J.Fragment, {
                      children: [
                        (0, J.jsx)(`button`, {
                          type: `button`,
                          className: `btn game-btn${ar.length ? `` : ` btn--primary`}`,
                          onClick: () => t.save(),
                          children: `Không cứu`,
                        }),
                        ar.length > 0 &&
                          (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn btn--primary game-btn`,
                            onClick: () => {
                              t.save(ar.map((e) => e.id));
                            },
                            children: ar.length > 1 ? `Cứu x${ar.length}` : `Cứu`,
                          }),
                      ],
                    }),
                  xe &&
                    sr &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn btn--primary game-btn`,
                      onClick: () => {
                        (t.pick(sr.id), R({ kind: `idle` }));
                      },
                      children: `Lấy lá này`,
                    }),
                  N &&
                    L.kind === `card` &&
                    $ &&
                    Ee === `thai-hau` &&
                    !e.skillUsed &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn game-btn`,
                      onClick: () => R({ kind: `give`, id: $.id }),
                      children: `Đưa`,
                    }),
                  Ln &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn game-btn`,
                      onClick: () => R({ kind: `idle` }),
                      children: `Thôi`,
                    }),
                  N &&
                    L.kind === `card` &&
                    $ &&
                    zn.has($.id) &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn game-btn`,
                      onClick: () => R({ kind: `medicine`, id: $.id }),
                      children: `Bốc thuốc`,
                    }),
                  Bn &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn game-btn`,
                      onClick: () => R({ kind: `idle` }),
                      children: `Thôi`,
                    }),
                  Un &&
                    L.kind === `idle` &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn game-btn`,
                      onClick: () => R({ kind: `mirror`, seats: [] }),
                      children: `Minh giám`,
                    }),
                  Wn &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn game-btn`,
                      onClick: () => R({ kind: `idle` }),
                      children: `Thôi`,
                    }),
                  Kn.length > 0 &&
                    L.kind === `idle` &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn game-btn`,
                      onClick: () => R({ kind: `listen` }),
                      children: `Nghe lén`,
                    }),
                  qn &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn game-btn`,
                      onClick: () => R({ kind: `idle` }),
                      children: `Thôi`,
                    }),
                  N &&
                    L.kind === `idle` &&
                    e.heard &&
                    !ke.open &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn game-btn`,
                      onClick: () => Ae({ seat: B, open: !0, round: ke.round + 1 }),
                      children: `Xem lại bài`,
                    }),
                  N &&
                    L.kind === `card` &&
                    $ &&
                    (it(e, $)
                      ? zn.has($.id) || it(e, $) === `Ân sủng đang đầy`
                        ? null
                        : (0, J.jsx)(`span`, { className: `lt-bar-note`, children: it(e, $) })
                      : o[Jn] || (Rn && (V(e, e.me)?.favour ?? 0) >= (V(e, e.me)?.maxFavour ?? 0))
                        ? null
                        : (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `btn btn--primary game-btn`,
                            onClick: () => {
                              (mr($.id), t.play($.id), R({ kind: `idle` }));
                            },
                            children: `Đánh`,
                          })),
                  N &&
                    L.kind === `discard` &&
                    (0, J.jsxs)(J.Fragment, {
                      children: [
                        (0, J.jsx)(`button`, {
                          type: `button`,
                          className: `btn game-btn`,
                          onClick: () => R({ kind: `idle` }),
                          children: `Thôi`,
                        }),
                        (0, J.jsx)(`button`, {
                          type: `button`,
                          className: `btn btn--primary game-btn`,
                          disabled: !yr,
                          onClick: () => {
                            (t.endTurn(vr), R({ kind: `idle` }));
                          },
                          children: `Bỏ ${or} lá, hết lượt`,
                        }),
                      ],
                    }),
                  N &&
                    L.kind !== `discard` &&
                    L.kind !== `give` &&
                    L.kind !== `listen` &&
                    L.kind !== `mirror` &&
                    L.kind !== `medicine` &&
                    (0, J.jsx)(`button`, {
                      type: `button`,
                      className: `btn game-btn btn--primary lt-end-turn`,
                      "data-done": !cr || void 0,
                      onClick: _r,
                      children: `Hết lượt`,
                    }),
                ],
              }),
            }),
          ],
        }),
      je &&
        (0, J.jsx)(`button`, {
          type: `button`,
          className: `lt-detail`,
          onClick: () => Me(null),
          "aria-label": `Đóng`,
          children: (0, J.jsx)(I, { card: je, width: 180, text: !0 }),
        }),
      Ne &&
        e.role &&
        (0, J.jsx)(`button`, {
          type: `button`,
          className: `lt-detail`,
          onClick: () => Pe(!1),
          "aria-label": `Đóng`,
          children: (0, J.jsxs)(`span`, {
            className: `lt-detail-pair`,
            children: [
              (0, J.jsx)(hn, { role: e.role }),
              Ee && (0, J.jsx)(vn, { character: Ee, role: e.role }),
              e.role === `hoang-de` && e.crown && (0, J.jsx)(bn, { crown: e.crown }),
            ],
          }),
        }),
      H &&
        !H.seat &&
        (0, J.jsx)(`button`, {
          type: `button`,
          className: `lt-detail`,
          onClick: () => $e(null),
          "aria-label": `Đóng`,
          children: (0, J.jsx)(bn, { crown: H.crown, owner: H.name }),
        }),
      H?.seat &&
        (0, J.jsx)(gn, {
          row: h(H.seat),
          onPlayer: _(H.seat),
          onClose: () => $e(null),
          children: (0, J.jsx)(bn, { crown: H.crown, ...(_(H.seat) ? {} : { owner: H.name }) }),
        }),
      rt &&
        (0, J.jsx)(`button`, {
          type: `button`,
          className: `lt-detail`,
          onClick: () => at(null),
          "aria-label": `Đóng`,
          children: (0, J.jsx)(yn, { character: rt.character, owner: rt.name }),
        }),
      Fe &&
        (0, J.jsx)(`button`, {
          type: `button`,
          className: `lt-detail`,
          onClick: () => Ie(null),
          "aria-label": `Đóng`,
          children: (0, J.jsx)(`span`, {
            className: `lt-all-gear`,
            children: Fe.map((e) =>
              (0, J.jsx)(I, { card: e, width: Y ? 96 : 120, text: !0 }, e.id),
            ),
          }),
        }),
      Le &&
        (0, J.jsx)(_n, {
          open: Le,
          row: h(Le.seat),
          onPlayer: _(Le.seat),
          onClose: () => Re(null),
        }),
    ],
  });
}
var pn = {
  "hoang-de": `Giữ ngôi: phế hết Phản thần và Gian thần.`,
  "trung-than": `Bảo vệ Hoàng đế đến cùng.`,
  "phan-than": `Lật đổ Hoàng đế.`,
  "gian-than": `Là người cuối cùng còn lại trong triều.`,
};
function mn({ role: e, character: t = ``, ms: n = b.roles, onClose: r }) {
  return (
    (0, z.useEffect)(() => {
      let e = window.setTimeout(r, n);
      return () => window.clearTimeout(e);
    }, [n, r]),
    (0, J.jsxs)(`button`, {
      type: `button`,
      className: `lt-reveal`,
      onClick: r,
      children: [
        (0, J.jsx)(`span`, { className: `lt-reveal-title`, children: `Vai của bạn` }),
        (0, J.jsxs)(`span`, {
          className: `lt-detail-pair`,
          children: [(0, J.jsx)(hn, { role: e }), t && (0, J.jsx)(vn, { character: t, role: e })],
        }),
        (0, J.jsx)(`span`, {
          className: `lt-reveal-clock`,
          style: { "--lt-reveal-ms": `${n}ms` },
          "aria-hidden": `true`,
          children: (0, J.jsx)(`i`, {}),
        }),
        (0, J.jsx)(`span`, { className: `lt-reveal-hint`, children: `Chạm để vào triều` }),
      ],
    })
  );
}
function hn({ role: e }) {
  return (0, J.jsxs)(`div`, {
    className: `lt-role-card`,
    "data-tone": ln[e],
    children: [
      (0, J.jsx)(`img`, { className: `lt-role-card-art`, src: ie(e), alt: ``, draggable: !1 }),
      (0, J.jsx)(`span`, { className: `lt-role-card-title`, children: d[e] }),
      (0, J.jsx)(`span`, { className: `lt-role-card-goal`, children: pn[e] }),
    ],
  });
}
function gn({ row: e, onPlayer: t, onClose: n, children: r }) {
  return (0, J.jsxs)(`div`, {
    className: `lt-detail`,
    children: [
      (0, J.jsx)(`button`, {
        type: `button`,
        className: `lt-detail-close`,
        onClick: n,
        "aria-label": `Đóng`,
      }),
      (0, J.jsxs)(`div`, {
        className: `lt-detail-stack`,
        children: [
          e &&
            t &&
            (0, J.jsxs)(`button`, {
              type: `button`,
              className: `lt-char-player`,
              "aria-label": `Xem ${e.name}`,
              "aria-haspopup": `dialog`,
              onClick: () => {
                (n(), t());
              },
              children: [
                (0, J.jsx)(ue, {
                  seed: e.avatar || e.seat,
                  fallback: e.name.slice(0, 1),
                  className: `lt-char-player-avatar`,
                }),
                (0, J.jsx)(`span`, { children: e.name }),
              ],
            }),
          r,
        ],
      }),
    ],
  });
}
function _n({ open: e, row: t, onPlayer: n, onClose: r }) {
  return (0, J.jsx)(gn, {
    row: t,
    onPlayer: n,
    onClose: r,
    children:
      e.role && e.role !== `hoang-de`
        ? (0, J.jsxs)(`span`, {
            className: `lt-detail-pair`,
            children: [
              (0, J.jsx)(vn, {
                character: e.character,
                ...(n ? {} : { owner: e.name }),
                role: e.role,
              }),
              (0, J.jsx)(hn, { role: e.role }),
            ],
          })
        : (0, J.jsx)(vn, {
            character: e.character,
            ...(n ? {} : { owner: e.name }),
            ...(e.role ? { role: e.role } : {}),
          }),
  });
}
function vn({ character: e, role: t, owner: n }) {
  let r = _[e],
    i = t ? g(t, e) : r.favour,
    a = t === `hoang-de`;
  return (0, J.jsxs)(`div`, {
    className: `lt-role-card lt-char-card`,
    "data-tone": `gold`,
    children: [
      n && (0, J.jsx)(`span`, { className: `lt-char-card-owner`, children: n }),
      (0, J.jsx)(`img`, {
        className: `lt-role-card-art lt-char-card-art`,
        src: a ? ie(`hoang-de`) : oe(e),
        alt: ``,
        draggable: !1,
      }),
      (0, J.jsx)(`span`, { className: `lt-role-card-title`, children: a ? d[`hoang-de`] : r.name }),
      (0, J.jsx)(L, { favour: i, max: i }),
      (0, J.jsx)(`span`, { className: `lt-char-card-skill`, children: r.skill }),
      (0, J.jsx)(`span`, { className: `lt-role-card-goal`, children: r.text }),
    ],
  });
}
function yn({ character: e, owner: t }) {
  let n = _[e];
  return (0, J.jsxs)(`div`, {
    className: `lt-role-card lt-char-card`,
    "data-tone": `gold`,
    children: [
      t && (0, J.jsx)(`span`, { className: `lt-char-card-owner`, children: t }),
      (0, J.jsx)(`img`, {
        className: `lt-role-card-art lt-crown-card-art`,
        src: ae(e, !0, !0),
        alt: ``,
        draggable: !1,
      }),
      (0, J.jsx)(`span`, { className: `lt-role-card-title`, children: n.skill }),
      (0, J.jsx)(`span`, { className: `lt-role-card-goal`, children: n.text }),
    ],
  });
}
function bn({ crown: e, owner: t }) {
  let n = v[e];
  return (0, J.jsxs)(`div`, {
    className: `lt-role-card lt-char-card`,
    "data-tone": `gold`,
    children: [
      t && (0, J.jsx)(`span`, { className: `lt-char-card-owner`, children: t }),
      (0, J.jsx)(`img`, {
        className: `lt-role-card-art lt-crown-card-art`,
        src: le(e, !0),
        alt: ``,
        draggable: !1,
      }),
      (0, J.jsx)(`span`, { className: `lt-role-card-title`, children: n.name }),
      (0, J.jsx)(`span`, { className: `lt-role-card-goal`, children: n.text }),
    ],
  });
}
function xn(e, t) {
  let n = e?.event;
  return n &&
    (n.kind === `skill` || n.kind === `offer` || n.kind === `mirror` || n.kind === `escort`
      ? n.seat
      : null) === t
    ? { key: e.key, ms: Math.round(wt * (e.ms / b[n.kind])) }
    : null;
}
function Sn(e) {
  let t = Math.min(5, Math.max(1, e));
  return Array.from({ length: t }, (e, n) => (n - (t - 1) / 2) * 9);
}
var Cn = 780;
function wn({ name: e, cards: t, seat: n, onClose: r }) {
  let i = (0, z.useRef)(null),
    [a, o] = (0, z.useState)(!1),
    [s, c] = (0, z.useState)(!1);
  (0, z.useLayoutEffect)(() => {
    let e = i.current,
      t = e?.offsetParent?.getBoundingClientRect();
    if (e && t) {
      for (let r of e.querySelectorAll(`.lt-heard-card`)) {
        let e = r.getBoundingClientRect();
        (r.style.setProperty(`--lt-dx`, `${n.x - (e.left + e.width / 2 - t.left)}px`),
          r.style.setProperty(`--lt-dy`, `${n.y - (e.top + e.height / 2 - t.top)}px`));
      }
      c(!0);
    }
  }, [n.x, n.y, t.length]);
  let l = (0, z.useRef)(r);
  return (
    (0, z.useEffect)(() => {
      l.current = r;
    }),
    (0, z.useEffect)(() => {
      if (!a) return;
      let e = window.setTimeout(() => l.current(), Cn);
      return () => window.clearTimeout(e);
    }, [a]),
    (0, J.jsxs)(`div`, {
      ref: i,
      className: `lt-from lt-heard`,
      "data-ready": s || void 0,
      "data-leave": a || void 0,
      children: [
        (0, J.jsxs)(`p`, { children: [`Bài trên tay `, e] }),
        (0, J.jsx)(`div`, {
          className: `lt-from-row`,
          children:
            t.length > 0
              ? t.map((e, t) =>
                  (0, J.jsx)(
                    `div`,
                    {
                      className: `lt-heard-card`,
                      style: { "--lt-i": t },
                      children: (0, J.jsxs)(`div`, {
                        className: `lt-heard-flip`,
                        children: [
                          (0, J.jsx)(De, { width: 56, className: `lt-heard-back` }),
                          (0, J.jsx)(I, { card: e, width: 56, className: `lt-heard-face` }),
                        ],
                      }),
                    },
                    e.id,
                  ),
                )
              : (0, J.jsx)(`span`, { children: `Hết bài` }),
        }),
        (0, J.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn`,
          onClick: () => o(!0),
          disabled: a,
          children: `Đóng`,
        }),
      ],
    })
  );
}
function Tn({ stage: e, target: t, kind: n, onPick: r, onCancel: i }) {
  let a = V(e, t);
  return a
    ? (0, J.jsxs)(`div`, {
        className: `lt-from`,
        children: [
          (0, J.jsxs)(`p`, {
            children: [n === `vach-mat` ? `Bỏ` : `Lấy`, ` lá nào của `, a.name, `?`],
          }),
          (0, J.jsxs)(`div`, {
            className: `lt-from-row`,
            children: [
              a.cards > 0 &&
                (0, J.jsxs)(`button`, {
                  type: `button`,
                  className: `lt-from-card`,
                  onClick: () => r(`hand`),
                  children: [
                    (0, J.jsx)(De, { width: 60 }),
                    (0, J.jsx)(`span`, { children: `Trên tay` }),
                  ],
                }),
              a.gear.map((e) =>
                (0, J.jsx)(
                  `button`,
                  {
                    type: `button`,
                    className: `lt-from-card`,
                    onClick: () => r(e.id),
                    children: (0, J.jsx)(I, { card: e, width: 60 }),
                  },
                  e.id,
                ),
              ),
            ],
          }),
          (0, J.jsx)(`button`, {
            type: `button`,
            className: `btn game-btn`,
            onClick: i,
            children: `Thôi`,
          }),
        ],
      })
    : null;
}
var En = {
  "kim-bai": `Kim bài: ra Cơ là thoát`,
  "cam-tuc": `Cấm túc: ra Cơ mới được đi`,
  "thu-nac-danh": `Thư nặc danh: Bích 2⁠–⁠9 là nổ`,
  "quy-phi": ``,
};
function Dn(e, t, n, r, i) {
  if (!e.playing || e.phase === `over` || !e.phase) return ``;
  let a = () => {
    let n = e.waiting.map(t);
    return n.length > 2 ? `${n.slice(0, 2).join(`, `)}…` : n.join(`, `);
  };
  if (r.kind === `escort` && Be(e) && n) return n;
  if (Ke(e)) {
    let n = H(e);
    return e.saveNeed > 1
      ? n
        ? `Cứu ${t(n.seat)}? Cần ${e.saveNeed} lá`
        : `Cứu? Cần ${e.saveNeed} lá`
      : n
        ? `${t(n.seat)} sắp bị phế truất: cứu không?`
        : `Cứu không?`;
  }
  if (e.phase === `save`) return `Chờ ${a()}…`;
  if (Ue(e)) return `Ngự giá: chọn 2 lá để lấy`;
  if (e.phase === `keep`) return `${a()} đang chọn 2 trong 3 lá…`;
  if (Be(e) && e.pendingKind) {
    let n = e.pendingFrom && e.pendingFrom !== e.me ? t(e.pendingFrom) : ``;
    return We(e) ? `Hộ giá: đỡ Hặc tội thay Hoàng đế?` : sn[e.pendingKind](n);
  }
  return Ve(e)
    ? `Chia lộc: chạm một lá để xem`
    : He(e) && e.checkCause
      ? En[e.checkCause]
      : e.phase === `check`
        ? `${a()} đang xin quẻ…`
        : e.phase === `respond` && e.escortFor
          ? `Hộ giá: chờ ${a()}…`
          : e.phase === `respond`
            ? `Chờ ${a()} đáp…`
            : e.phase === `pick`
              ? `Chia lộc: ${a()} đang chọn`
              : ze(e)
                ? r.kind === `discard`
                  ? r.keep
                    ? `Bỏ ${i} lá: chạm ${e.hand.length - i} lá muốn giữ`
                    : `Bỏ ${i} lá: chạm lá muốn bỏ`
                  : n || `Chọn lá để đánh`
                : ``;
}
function On(e, t) {
  let n = { gearFx: null, jail: null, fxKey: e?.key ?? 0 },
    r = e?.event;
  if (!e || !r) return n;
  if (r.kind === `guard` && r.seat === t)
    return { ...n, gearFx: { kind: `kim-bai`, alarm: e.ms, tone: `gold` } };
  if (
    r.kind === `skip` &&
    r.seat === t &&
    e.previous?.kind === `check` &&
    e.previous.cause === `cam-tuc`
  )
    return { ...n, jail: { lift: Math.round(e.ms * 0.15) } };
  if (r.kind !== `check` || r.seat !== t || r.cause === `kim-bai` || r.cause === `quy-phi`)
    return n;
  let i = kt(e.ms, r.cause, r.good),
    a = i.settle + i.act,
    o = r.cause === `cam-tuc` && r.good;
  return {
    ...n,
    gearFx: { kind: r.cause, alarm: i.blinkFor, ...(o ? { away: { at: a, for: e.ms - a } } : {}) },
    jail:
      r.cause === `cam-tuc`
        ? r.good
          ? { lift: a }
          : { jolt: i.settle + Math.round(e.ms * 0.04) }
        : null,
  };
}
var kn = {
    MATCH_NOT_PLAYING: `Chưa phải lúc này.`,
    BUSY: `Đợi bàn chơi xong đã.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    WRONG_PHASE: `Chưa phải lúc này.`,
    NOT_IN_HAND: `Lá này không còn trên tay.`,
    CANNOT_PLAY_NOW: `Lá này chỉ dùng khi bị hặc tội.`,
    INVALID_TARGET: `Không nhắm được người này.`,
    OUT_OF_REACH: `Người này ngoài tầm với.`,
    ONE_HAC_TOI: `Mỗi lượt chỉ hặc tội một lần.`,
    NO_EFFECT: `Lá này không có tác dụng lúc này.`,
    ALREADY_EQUIPPED: `Bạn đã có lá này trước mặt.`,
    NOTHING_TO_TAKE: `Người này không còn lá nào.`,
    WRONG_ANSWER: `Không đỡ được bằng lá này.`,
    WRONG_DISCARD: `Hãy bỏ đúng số lá thừa.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng làm được việc này.`,
    MATCH_IN_PROGRESS: `Chỉ đổi được giữa các ván.`,
    TABLE_FULL: `Bàn đã kín chỗ.`,
    NO_BOT: `Không còn máy nào để bớt.`,
    NO_SKILL: `Nhân vật của bạn không làm được việc này.`,
    SKILL_USED: `Lượt này bạn đã dùng tài rồi.`,
  },
  An = (e) => ({ id: e.id, kind: e.kind, suit: e.suit, rank: e.rank });
function jn() {
  let e = O({ gameId: `loan-trieu`, rejectionText: kn }),
    { room: n, state: i, send: a } = e,
    [o, s] = (0, z.useState)(null);
  (0, z.useEffect)(() => {
    if (!n) return;
    let e = n.onMessage(l, (e) => s({ ...e, roomId: n.roomId })),
      r = () => n.send(t, { type: `REQUEST_PRIVATE` });
    return (
      n.onReconnect(r),
      r(),
      () => {
        (e(), n.onReconnect.remove(r));
      }
    );
  }, [n]);
  let c = i?.game ?? 0,
    u = i?.revision ?? 0,
    [d, f] = (0, z.useState)(null);
  o !== d && Ie(o, d, u) && f(o);
  let p = d && d.roomId === n?.roomId && d.game === c ? d : null,
    m = e.matchPlayers ?? e.players,
    [h, g] = (0, z.useState)({});
  m.some((e) => e.avatar && h[e.seat] !== e.avatar) &&
    g((e) => ({
      ...e,
      ...Object.fromEntries(m.filter((e) => e.avatar).map((e) => [e.seat, e.avatar])),
    }));
  let _ = i?.table,
    v = i?.revision ?? 0,
    y = (0, z.useMemo)(
      () =>
        Array.from(_ ?? [], (e) => ({
          seat: e.seat,
          name: e.name,
          bot: e.bot,
          avatar: e.bot ? `` : (h[e.seat] ?? ``),
          role: e.role,
          character: e.character ?? ``,
          favour: e.favour,
          maxFavour: e.maxFavour,
          cards: e.cards,
          alive: e.alive,
          left: e.left,
          gear: Array.from(e.gear ?? [], An),
        })),
      [h, _, v],
    ),
    b = i?.store,
    x = (0, z.useMemo)(() => Array.from(b ?? [], An), [b, v]),
    S = i?.waiting,
    ee = (0, z.useMemo)(() => Array.from(S ?? []), [S, v]),
    te = i?.stepEvents,
    C = (0, z.useMemo)(() => Le(te), [te]),
    w = i?.discardTop,
    T = (0, z.useMemo)(() => {
      try {
        return w ? JSON.parse(w) : null;
      } catch {
        return null;
      }
    }, [w]),
    E = (0, z.useMemo)(() => Array.from(i?.bots ?? []), [i?.bots, v]),
    D = e.localPlayer?.seat ?? null,
    ne =
      D !== null &&
      y.some((e) => e.seat === D) &&
      (!e.matchPlayers || e.matchPlayers.some((t) => t.sessionId === e.sessionId && t.seat === D)),
    k =
      !ne && y.length > 0
        ? A(
            e,
            y.map((e) => e.seat),
          )
        : null,
    re = e.matchStatus === `playing`,
    ie = i?.secondsLeft ?? -1,
    ae = {
      turnSeconds: i?.turnSeconds ?? r.turnSeconds,
      mode: i?.mode === `simple` ? `simple` : `full`,
    },
    oe = (0, z.useMemo)(
      () => ({
        game: c,
        playing: re,
        me: ne ? D : null,
        watch: k,
        role: p?.role ?? null,
        hand: p?.hand ?? [],
        received: p?.received ?? null,
        lost: p?.lost ?? null,
        table: y,
        phase: i?.phase ?? ``,
        turnSeat: i?.turnSeat ?? ``,
        hacToiUsed: i?.hacToiUsed ?? 0,
        skillUsed: i?.skillUsed ?? !1,
        peek: p?.peek ?? null,
        heard: p?.heard ?? null,
        crown: i?.crown ?? ``,
        escortFor: i?.escortFor ?? ``,
        escortUsed: i?.escortUsed ?? !1,
        mirrorUsed: i?.mirrorUsed ?? !1,
        insight: p?.insight ?? null,
        pendingKind: i?.pendingKind ?? ``,
        pendingFrom: i?.pendingFrom ?? ``,
        checkCause: i?.checkCause ?? ``,
        saveNeed: i?.saveNeed ?? 0,
        waiting: ee,
        store: x,
        deckCount: i?.deckCount ?? 0,
        discardTop: T,
        secondsLeft: re && ie >= 0 ? ie : null,
        turnSeconds: ae.turnSeconds,
        stepSeq: i?.stepSeq ?? 0,
        stepEvents: C,
        lastAction: i?.lastAction ?? ``,
        winnerTeam: i?.winnerTeam ?? ``,
      }),
      [
        T,
        c,
        ne,
        p,
        D,
        re,
        ie,
        ae.turnSeconds,
        i?.deckCount,
        i?.hacToiUsed,
        i?.skillUsed,
        i?.lastAction,
        i?.crown,
        i?.escortFor,
        i?.escortUsed,
        i?.mirrorUsed,
        i?.checkCause,
        i?.saveNeed,
        i?.pendingFrom,
        i?.pendingKind,
        i?.phase,
        i?.stepSeq,
        i?.turnSeat,
        i?.winnerTeam,
        C,
        x,
        y,
        ee,
        k,
      ],
    ),
    se = (0, z.useMemo)(
      () => ({
        play: (e, t, n) =>
          a({
            type: `PLAY`,
            id: e,
            ...(t ? { target: t } : {}),
            ...(n === void 0 ? {} : { pick: n }),
          }),
        respond: (e) => a({ type: `RESPOND`, id: e }),
        take: () => a({ type: `TAKE` }),
        pick: (e) => a({ type: `PICK`, id: e }),
        check: () => a({ type: `CHECK` }),
        endTurn: (e) => a({ type: `END_TURN`, discard: e }),
        give: (e, t) => a({ type: `GIVE`, id: e, target: t }),
        listen: (e) => a({ type: `LISTEN`, target: e }),
        keep: (e) => a({ type: `KEEP`, drop: e }),
        save: (e) => a(e === void 0 ? { type: `SAVE` } : { type: `SAVE`, ids: e }),
        heal: (e, t) => a({ type: `HEAL`, id: e, target: t }),
        escort: (e) => a({ type: `ESCORT`, target: e }),
        mirror: (e, t) => a({ type: `MIRROR`, a: e, b: t }),
      }),
      [a],
    ),
    ce = (0, z.useCallback)(() => a({ type: `ADD_BOT` }), [a]),
    le = (0, z.useCallback)(
      (e) => a(e === void 0 ? { type: `REMOVE_BOT` } : { type: `REMOVE_BOT`, index: e }),
      [a],
    ),
    ue = (0, z.useCallback)((e) => a({ type: `UPDATE_SETTINGS`, settings: e }), [a]);
  return {
    ...e,
    stage: oe,
    actions: se,
    bots: E,
    settings: ae,
    mySeat: D,
    inGame: ne,
    addBot: ce,
    removeBot: le,
    updateSettings: ue,
  };
}
var Mn = 2600;
function Nn({ player: e, onHome: t }) {
  let n = jn();
  (0, z.useEffect)(() => fe(se), []);
  let { stage: r } = n,
    i = n.matchStatus === `won` || n.matchStatus === `draw`,
    {
      watched: a,
      showResult: o,
      showLobby: s,
      peeking: c,
      dismissResult: l,
      peek: u,
      showResultAgain: d,
    } = me(n, { delayMs: i ? Mn : 0 }),
    f = C(n.chat.messages),
    p = Object.fromEntries(
      (n.matchPlayers ?? n.players).flatMap((e) =>
        f[e.sessionId] && e.seat ? [[e.seat, f[e.sessionId]]] : [],
      ),
    ),
    m = Object.fromEntries(
      (n.matchPlayers ?? n.players).flatMap((e) => (e.seat ? [[e.seat, e.sessionId]] : [])),
    ),
    h = he(n.players, n.matchStatus),
    g = Object.fromEntries(
      n.players.flatMap((e) =>
        e.seat && !e.left && h[e.sessionId] !== void 0 ? [[e.seat, h[e.sessionId]]] : [],
      ),
    ),
    _ = n.isSpectator,
    v = r.table.length > 0 && (n.matchStatus === `playing` || (i && !s && (n.inGame || _ || a))),
    y = `lt-role-seen:${n.roomId ?? ``}:${r.game}`,
    [b, x] = (0, z.useState)(``),
    S = n.matchStatus === `playing` && r.role !== null && b !== y && !$(y),
    te = (0, z.useCallback)(() => {
      (x(y), Ln(y));
    }, [y]);
  we(Pe, { on: n.matchStatus === `playing` && v, intensity: Fe(r.table), muffle: S ? 0.6 : 0 });
  let E = n.players.length + n.bots.length,
    [O, k] = (0, z.useState)(null),
    re = (0, z.useCallback)(() => k(null), []),
    A = Fn(n);
  return (0, J.jsx)(T, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    music: !0,
    playStatus:
      n.matchStatus === `playing` && r.lastAction
        ? r.lastAction
        : _
          ? `Đang xem Loạn Triều`
          : `Đang chơi Loạn Triều`,
    settings: (0, J.jsx)(ee, { session: n }),
    guide: (0, J.jsx)(R, {}),
    canvas: (0, J.jsxs)(`div`, {
      className: `lt-screen`,
      children: [
        v
          ? (0, J.jsx)(fn, {
              stage: r,
              actions: n.actions,
              bubbles: p,
              people: m,
              away: g,
              covered: o,
              onShowResult: c ? d : null,
              spectatorBar: _ ? (0, J.jsx)(D, { session: n, onShowResult: c ? d : null }) : null,
            })
          : (0, J.jsxs)(`div`, {
              className: `lt-table`,
              children: [
                (0, J.jsx)(`div`, { className: `lt-hall` }),
                (0, J.jsx)(ne, {
                  flow: !0,
                  className: `lt-dock lt-dock--lobby`,
                  children: (0, J.jsx)(`div`, {
                    className: `lt-bar`,
                    children: _ && (0, J.jsx)(D, { session: n }),
                  }),
                }),
              ],
            }),
        S &&
          (0, J.jsx)(mn, {
            role: r.role,
            character: r.table.find((e) => e.seat === r.me)?.character ?? ``,
            onClose: te,
          }),
        o && (0, J.jsx)(w, { result: In(n), onNext: l, onViewBoard: u }),
        s &&
          (0, J.jsxs)(`div`, {
            className: `lt-lobby`,
            children: [
              (0, J.jsx)(pe, {
                session: n,
                bubbles: f,
                startBlockedReason:
                  E < 4 ? `Cần ít nhất 4 người: chạm một chỗ trống để thêm máy.` : null,
                extraEntries: Pn(n, A ? (e, t) => k({ anchor: e, items: t }) : null),
                ...(A && E < 7
                  ? {
                      onEmptySelect: (e) =>
                        k({
                          anchor: e,
                          items: [
                            {
                              label: `Thêm máy`,
                              icon: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAASElEQVR4nGNgoBT8////Pz55JlINYiRkKiMjIyOGPC4NyOL/oWwUJ8EEsRnAyMjISJINDFDAgksBiolIAO4kdNMIBS/pGmgGABWcP9iXjBPQAAAAAElFTkSuQmCC`,
                              onPick: n.addBot,
                            },
                          ],
                        }),
                    }
                  : {}),
              }),
              O && A && (0, J.jsx)(Ee, { anchor: O.anchor, items: O.items, onClose: re }),
            ],
          }),
      ],
    }),
  });
}
function Pn(e, t) {
  return e.bots.map((n, r) => ({
    id: `bot:${n}`,
    name: n,
    image: ce(n),
    status: { label: `Máy` },
    ...(t
      ? {
          onSelect: (n) =>
            t(n, [{ label: `Bỏ máy`, icon: Te, tone: `danger`, onPick: () => e.removeBot(r) }]),
        }
      : {}),
  }));
}
var Fn = (e) => !!(e.sessionId && e.sessionId === e.ownerSessionId) && e.matchStatus !== `playing`;
function In(e) {
  let { stage: t } = e,
    n = t.winnerTeam || null,
    r = t.role ? p[t.role] : null,
    i = !n || !r ? void 0 : r === n ? `win` : `lose`;
  return {
    headline: n ? `${c[n]} thắng` : `Ván đã kết thúc`,
    ...(i ? { outcome: i } : {}),
    entries: t.table.map((e) => ({
      id: e.seat,
      name: e.name,
      ...(e.avatar ? { avatar: e.avatar } : {}),
      me: e.seat === t.me,
      ...(n && e.role && p[e.role] === n ? { nameMark: { label: `Thắng` } } : {}),
      detail: e.role ? d[e.role] : ``,
    })),
  };
}
function $(e) {
  try {
    return sessionStorage.getItem(e) === `1`;
  } catch {
    return !1;
  }
}
function Ln(e) {
  try {
    sessionStorage.setItem(e, `1`);
  } catch {}
}
export { Nn as default };
