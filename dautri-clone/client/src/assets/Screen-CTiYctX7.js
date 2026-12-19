import {
  Bo as e,
  Fo as t,
  Go as n,
  Ho as r,
  Io as i,
  Jo as a,
  Ko as o,
  Lo as s,
  Mo as c,
  No as l,
  Ro as u,
  Uo as d,
  Vo as f,
  Wo as p,
  Xo as m,
  Yo as h,
  jo as g,
  qo as _,
  zo as v,
} from "./dist-BHXiPZMe.js";
import { F as y, I as b, L as x, cn as S } from "./gameCatalog-Bd1Q9Qsu.js";
import { C, S as w, i as T, n as E, o as D, r as O, t as k } from "./useGameSession-BmMjMxGP.js";
import { t as A } from "./react-Cvdyeg_0.js";
import { t as j } from "./jsx-runtime-NZYk81nU.js";
import { n as M } from "./artPacks-D-YXwl1A.js";
import { t as N } from "./matchResult-htm9Q0XS.js";
import { b as P } from "./daoChinhArt-BWktG53T.js";
import {
  Bt as F,
  G as ee,
  W as I,
  at as L,
  en as R,
  et as z,
  gn as te,
  q as ne,
} from "./index-CZ_B3WAM.js";
import { t as re } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as B } from "./phaser.esm-CTbIuaw5.js";
import { t as ie } from "./PhaserCanvas-Kxp5X29a.js";
import { t as ae } from "./useOverlayInsets-K-HKllx1.js";
import { t as oe } from "./useResultPanel-DC9PQ5a_.js";
import { t as se } from "./SeatAvatarButton-CyJy5GvZ.js";
import { r as ce, t as V } from "./useAwaySeconds-BYcLI_30.js";
import { i as H, r as le } from "./boardFx-BKhpmnDw.js";
import { t as ue } from "./turnSound-DQ8asRmF.js";
import { t as de } from "./useCountdownTicks-wUqv8bi8.js";
import { t as fe } from "./finishedMatch-RHCyBnOf.js";
import { t as pe } from "./screenShake-Beo0oKDx.js";
import { r as U, t as me } from "./rotation3d-BkJgz-75.js";
var W = A(),
  he = 128,
  G = 64,
  ge = 255,
  K = -1,
  _e = 0,
  ve = 1,
  ye = 2,
  be = 3,
  xe = 0.5,
  Se = 0.55;
function Ce(e) {
  let t = document.createElement(`canvas`);
  ((t.width = e.width), (t.height = e.height));
  let n = t.getContext(`2d`);
  return (
    n.drawImage(e, 0, 0),
    { width: e.width, height: e.height, data: n.getImageData(0, 0, e.width, e.height).data }
  );
}
function we(e, t, n) {
  let r = t.width,
    i = new Int8Array(r * r),
    a = new Uint8ClampedArray(r * r * 3);
  for (let e = 0; e < r * r; e++) {
    let [n, r, o, s] = [t.data[e * 4], t.data[e * 4 + 1], t.data[e * 4 + 2], t.data[e * 4 + 3]],
      c = _e;
    (s === 0
      ? (c = K)
      : n === r && r === o && n === he
        ? (c = ve)
        : n === r && r === o && n === G
          ? (c = ye)
          : n === r && r === o && n === ge && (c = be),
      (i[e] = c),
      a.set([n, r, o], e * 3));
  }
  let o = n.width / 10,
    s = [];
  for (let e = 0; e < 10; e++) {
    let t = [],
      r = 0;
    for (let i = 0; i < n.height; i++)
      for (let a = 0; a < o; a++) {
        let s = (i * n.width + e * o + a) * 4;
        n.data[s + 3] !== 0 &&
          (t.push({ x: a, y: i, rgb: [n.data[s], n.data[s + 1], n.data[s + 2]] }),
          (r = Math.max(r, a + 1)));
      }
    s.push({ width: r, ink: t });
  }
  return {
    size: r,
    skins: e,
    skinWidth: e.width / 4,
    skinHeight: e.height / 4,
    bands: i,
    fixed: a,
    digits: s,
    digitHeight: n.height,
  };
}
function Te(e, t) {
  return t === ye
    ? [e[0] * 0.69, e[1] * 0.69, e[2] * 0.69]
    : t === be
      ? [e[0] + (255 - e[0]) * xe, e[1] + (255 - e[1]) * xe, e[2] + (255 - e[2]) * xe]
      : e;
}
function Ee(e, t, n, r, i = {}) {
  let { size: a, skins: o, skinWidth: s, skinHeight: c, bands: l } = e,
    u = i.upright ?? !1,
    d = (t % 4) * s,
    f = Math.floor(t / 4) * c,
    p = n,
    m = a / 2,
    h = new Int32Array(a * a).fill(-1);
  r.fill(0);
  for (let t = 0; t < a; t++) {
    let n = (t + 0.5 - m) / m;
    for (let g = 0; g < a; g++) {
      let _ = t * a + g,
        v = l[_];
      if (v === K) continue;
      let y = _ * 4;
      if (((r[y + 3] = 255), v === _e)) {
        ((r[y] = e.fixed[_ * 3]), (r[y + 1] = e.fixed[_ * 3 + 1]), (r[y + 2] = e.fixed[_ * 3 + 2]));
        continue;
      }
      let b = (g + 0.5 - m) / m,
        x = Math.sqrt(Math.max(0, 1 - b * b - n * n)),
        S = u ? -n : b,
        C = u ? b : n,
        w = p[0] * S + p[3] * C + p[6] * x,
        T = p[1] * S + p[4] * C + p[7] * x,
        E = p[2] * S + p[5] * C + p[8] * x,
        D = i.plain ? Math.PI / 2 : Math.atan2(w, E),
        O = Math.asin(Math.max(-1, Math.min(1, T))),
        k = Math.min(s - 1, Math.floor((D / (2 * Math.PI) + 0.5) * s)),
        A = ((f + Math.min(c - 1, Math.floor((O / Math.PI + 0.5) * c))) * o.width + d + k) * 4,
        j = [o.data[A], o.data[A + 1], o.data[A + 2]];
      h[_] = (j[0] << 16) | (j[1] << 8) | j[2];
      let [M, N, P] = Te(j, v);
      ((r[y] = M), (r[y + 1] = N), (r[y + 2] = P));
    }
  }
  t > 0 && !i.plain && De(e, t, p, u, r, h);
}
function De(e, t, n, r, i, a) {
  let o = n[8] >= 0 ? 1 : -1;
  if (n[8] * o < Se) return;
  let { size: s, skins: c, skinWidth: l, skinHeight: u } = e,
    d = ((Math.floor(t / 4) * u + u / 2) * c.width + (t % 4) * l + l / 2) * 4,
    f = (c.data[d] << 16) | (c.data[d + 1] << 8) | c.data[d + 2],
    p = n[2] * o,
    m = n[5] * o,
    h = r ? m : p,
    g = r ? -p : m,
    _ = String(t)
      .split(``)
      .map((t) => e.digits[Number(t)]),
    v = _.reduce((e, t) => e + t.width, 0) + _.length - 1,
    y = s / 2,
    b = Math.round(y + h * y - v / 2),
    x = Math.round(y + g * y - e.digitHeight / 2),
    S = [],
    C = b;
  for (let e of _) {
    for (let t of e.ink) {
      let e = C + t.x,
        n = x + t.y;
      if (e < 0 || n < 0 || e >= s || n >= s) return;
      let r = n * s + e;
      if (a[r] !== f) return;
      S.push({ p: r, rgb: t.rgb });
    }
    C += e.width + 1;
  }
  for (let { p: t, rgb: n } of S) {
    let r = e.bands[t],
      [a, o, s] = Te(n, r === be ? ve : r);
    ((i[t * 4] = a), (i[t * 4 + 1] = o), (i[t * 4 + 2] = s));
  }
}
function Oe(e) {
  let t = new Image();
  return ((t.src = e), t.decode().then(() => t));
}
function ke(e, t, n) {
  let r = document.createElement(`canvas`);
  ((r.width = e.size), (r.height = e.size));
  let i = new ImageData(e.size, e.size);
  return (Ee(e, t, me, i.data, n), r.getContext(`2d`).putImageData(i, 0, 0), r.toDataURL());
}
function Ae(e) {
  let [t, n] = (0, W.useState)(null);
  return (
    (0, W.useEffect)(() => {
      let t = !0;
      return (
        Promise.all([Oe(e.skins), Oe(e.light), Oe(e.digits)])
          .then(([r, i, a]) => {
            if (!t) return;
            let o = we(Ce(r), Ce(i), Ce(a));
            n({
              set: e,
              icons: Object.fromEntries(
                Array.from({ length: 15 }, (e, t) => [t + 1, ke(o, t + 1, { plain: !0 })]),
              ),
            });
          })
          .catch(() => void 0),
        () => {
          t = !1;
        }
      );
    }, [e]),
    t?.set === e ? t.icons : null
  );
}
var q = j(),
  je = 0.38;
function Me(e, t) {
  let n = Math.hypot(e, t);
  return (
    n > 1 && ((e /= n), (t /= n)),
    { side: Math.round(e * 100) / 100, height: Math.round(t * 100) / 100 }
  );
}
var Ne = 0.06,
  Pe = 6,
  Fe = (e) => (Math.hypot(e.side, e.height) < Ne ? { side: 0, height: 0 } : e);
function Ie() {
  let e = [`touchstart`, `mousedown`, `click`],
    t = (e) => {
      (e.stopPropagation(), e.cancelable && e.preventDefault());
    },
    n = () => {
      (window.removeEventListener(`pointerup`, n, !0),
        window.removeEventListener(`pointercancel`, n, !0),
        window.setTimeout(() => {
          for (let n of e) window.removeEventListener(n, t, !0);
        }));
    };
  for (let n of e) window.addEventListener(n, t, { capture: !0, passive: !1 });
  (window.addEventListener(`pointerup`, n, !0), window.addEventListener(`pointercancel`, n, !0));
}
var Le = (e) => `ngang ${Math.round(e.side * 100)}, dọc ${Math.round(e.height * 100)}`,
  Re = (e) => ({ left: `${50 + e.side * je * 100}%`, top: `${50 - e.height * je * 100}%` });
function ze({ spin: e, onChange: t, disabled: n }) {
  let r = (0, W.useRef)(null),
    i = (0, W.useRef)(null),
    [a, o] = (0, W.useState)(!1);
  return (
    n && a && o(!1),
    (0, W.useEffect)(() => {
      if (!a) return;
      let e = (e) => {
          let t = e.target;
          i.current?.contains(t) ||
            r.current?.contains(t) ||
            (e.preventDefault(), e.stopPropagation(), Ie(), o(!1));
        },
        t = (e) => e.key === `Escape` && o(!1);
      return (
        window.addEventListener(`pointerdown`, e, !0),
        document.addEventListener(`keydown`, t),
        () => {
          (window.removeEventListener(`pointerdown`, e, !0),
            document.removeEventListener(`keydown`, t));
        }
      );
    }, [a]),
    (0, q.jsxs)(`div`, {
      className: `pl-spin-wrap`,
      children: [
        (0, q.jsx)(`div`, {
          ref: r,
          className: `pl-spin${a ? ` is-open` : ``}`,
          role: `slider`,
          "aria-label": `Điểm chạm bi cái (xoáy)`,
          "aria-valuetext": Le(e),
          "aria-haspopup": `dialog`,
          "aria-expanded": a,
          "aria-disabled": n || void 0,
          tabIndex: n ? -1 : 0,
          onPointerDown: () => !n && o((e) => !e),
          onKeyDown: (e) => {
            n || (e.key !== `Enter` && e.key !== ` `) || (e.preventDefault(), o((e) => !e));
          },
          children: (0, q.jsx)(`i`, { style: Re(e) }),
        }),
        a && (0, q.jsx)(Be, { ref: i, spin: e, onChange: t }),
      ],
    })
  );
}
function Be({ ref: e, spin: t, onChange: n }) {
  let r = (0, W.useRef)(null),
    i = (0, W.useRef)(null),
    a = () => r.current?.getBoundingClientRect(),
    o = (e) => (e?.width || 200) * je;
  return (0, q.jsx)(`div`, {
    ref: e,
    className: `pl-spin-panel`,
    role: `dialog`,
    "aria-label": `Chỉnh xoáy bi cái`,
    children: (0, q.jsxs)(`div`, {
      ref: r,
      className: `pl-spin-big`,
      role: `slider`,
      "aria-label": `Chạm hoặc kéo để chỉnh điểm chạm bi cái`,
      "aria-valuetext": Le(t),
      onPointerDown: (e) => {
        (e.currentTarget.setPointerCapture(e.pointerId),
          (i.current = { x: e.clientX, y: e.clientY, from: t, moved: !1 }));
      },
      onPointerMove: (e) => {
        let t = i.current;
        if (!t) return;
        let r = e.clientX - t.x,
          s = e.clientY - t.y;
        if (!t.moved) {
          if (Math.hypot(r, s) < Pe) return;
          t.moved = !0;
        }
        let c = o(a());
        n(Fe(Me(t.from.side + r / c, t.from.height - s / c)));
      },
      onPointerUp: () => {
        let e = i.current;
        if (((i.current = null), !e || e.moved)) return;
        let t = a();
        if (!t) return;
        let r = o(t);
        n(Fe(Me((e.x - (t.left + t.width / 2)) / r, -(e.y - (t.top + t.height / 2)) / r)));
      },
      onPointerCancel: () => (i.current = null),
      children: [
        (0, q.jsx)(`span`, { className: `pl-spin-cross`, "aria-hidden": `true` }),
        (0, q.jsx)(`i`, { style: Re(t) }),
      ],
    }),
  });
}
function Ve({ power: e, onPower: t, onRelease: n, disabled: r }) {
  let i = (0, W.useRef)(null),
    a = (0, W.useRef)(null),
    o = (e) => {
      let t = i.current?.getBoundingClientRect();
      return !t || a.current === null
        ? 0
        : Math.max(0, Math.min(1, Math.abs(e.clientX - a.current) / (t.width * 0.9)));
    };
  return (0, q.jsxs)(`div`, {
    ref: i,
    className: `pl-power${e >= 0.98 ? ` is-max` : ``}`,
    role: `slider`,
    "aria-label": `Lực đánh: kéo rồi thả để đánh`,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": Math.round(e * 100),
    "aria-disabled": r || void 0,
    onPointerDown: (e) => {
      r || (e.currentTarget.setPointerCapture(e.pointerId), (a.current = e.clientX), t(0));
    },
    onPointerMove: (e) => a.current !== null && t(o(e)),
    onPointerUp: (e) => {
      if (a.current === null) return;
      let t = o(e);
      ((a.current = null), n(t));
    },
    onPointerCancel: () => {
      ((a.current = null), t(0));
    },
    children: [
      (0, q.jsx)(`span`, { className: `pl-power-fill`, style: { width: `${e * 100}%` } }),
      (0, q.jsx)(`span`, {
        className: `pl-power-label`,
        children: e > 0 ? `${Math.round(e * 100)}%` : `Kéo để lấy lực, thả để đánh`,
      }),
    ],
  });
}
var He = `/assets/ball-hit-0-BPG7KSpn.wav`,
  Ue = `/assets/ball-hit-1-l4yJdhg0.wav`,
  We = `/assets/ball-hit-2-DWpcNmP1.wav`,
  Ge = `/assets/ball-hit-3-CoeoaKxQ.wav`,
  Ke = `/assets/ball-hit-4-Bb-Qx04z.wav`,
  qe = `/assets/ball-hit-5-CCz5K3-K.wav`,
  Je = `/assets/cushion-0-CRoHnfWy.wav`,
  Ye = `/assets/cushion-1-BA2eXoVp.wav`,
  Xe = `/assets/cushion-2-DKMZ6BUN.wav`,
  Ze = `/assets/cue-0-_amkn4pW.wav`,
  Qe = `/assets/cue-1-1LRezzd7.wav`,
  $e = `/assets/cue-2-DEOBTe4C.wav`,
  et = `/assets/cue-3-Pec028zD.wav`,
  tt = `/assets/pocket-DvLG4a_U.wav`,
  nt = 0.06,
  rt = 1.3;
function it(e) {
  return Math.min(rt, 1 + Math.max(0, e) * nt);
}
var at = d * 1.6;
function ot(e, t) {
  return _.findIndex((n) => Math.hypot(e - n.x, t - n.y) < n.r + at);
}
function st(e) {
  let t = e.potted.length;
  return e.isBreak && t >= 2
    ? `Phá bi đẹp!`
    : e.foul
      ? null
      : t >= 2
        ? `x${t}!`
        : t === 1 && e.banked.length > 0
          ? `Băng!`
          : t === 0 && e.rattled.length > 0
            ? `Suýt!`
            : null;
}
var ct = 0.35,
  lt = d * 5;
function ut(e) {
  if (!e || e.potted || Math.hypot(e.vx, e.vy) < 0.05) return 1;
  for (let t of _) {
    let n = t.x - e.x,
      r = t.y - e.y;
    if (Math.hypot(n, r) < t.r + lt && n * e.vx + r * e.vy > 0) return ct;
  }
  return 1;
}
var dt = (e) => Object.values(e),
  ft = dt(
    Object.assign({
      "../../assets/pool/sounds/ball-hit-0.wav": He,
      "../../assets/pool/sounds/ball-hit-1.wav": Ue,
      "../../assets/pool/sounds/ball-hit-2.wav": We,
      "../../assets/pool/sounds/ball-hit-3.wav": Ge,
      "../../assets/pool/sounds/ball-hit-4.wav": Ke,
      "../../assets/pool/sounds/ball-hit-5.wav": qe,
    }),
  ),
  pt = dt(
    Object.assign({
      "../../assets/pool/sounds/cushion-0.wav": Je,
      "../../assets/pool/sounds/cushion-1.wav": Ye,
      "../../assets/pool/sounds/cushion-2.wav": Xe,
    }),
  ),
  mt = dt(
    Object.assign({
      "../../assets/pool/sounds/cue-0.wav": Ze,
      "../../assets/pool/sounds/cue-1.wav": Qe,
      "../../assets/pool/sounds/cue-2.wav": $e,
      "../../assets/pool/sounds/cue-3.wav": et,
    }),
  ),
  ht = (e) => e[Math.floor(Math.random() * e.length)],
  gt = { win: L.win, lose: L.lose, turn: ue },
  _t = { win: `win`, lose: `loss` },
  vt = 10,
  yt = 18,
  bt = 2.5;
function xt(e) {
  let t = ne(gt, _t),
    n = (0, W.useRef)(0);
  (0, W.useEffect)(() => ee([...ft, ...pt, ...mt, tt]), []);
  let r = (0, W.useCallback)((e) => {
      (I(ht(mt), { volume: 0.6, pitchJitter: 0.05 }), z(10 + 20 * e));
    }, []),
    i = (0, W.useCallback)((e, t) => {
      if (e.kind === `pocket`) {
        let n = e.ball === 0;
        (I(tt, { volume: 0.7, pitchJitter: 0.04, rate: n ? 0.8 : it(t?.streak ?? 0) }),
          z(n ? 45 : 25));
        return;
      }
      let r = performance.now();
      if (r - n.current < yt) return;
      n.current = r;
      let i = Math.min(1, e.speed / 3);
      i < 0.03 ||
        (I(ht(e.kind === `ball` ? ft : pt), { volume: 0.15 + i * 0.7, pitchJitter: 0.06 }),
        e.kind === `ball` && e.speed > bt && z(8));
    }, []),
    { matchStatus: a, winner: o, mySeat: s, roomId: c } = e,
    l = (0, W.useRef)(null);
  (0, W.useEffect)(() => {
    let e = l.current;
    ((l.current = { roomId: c, status: a }),
      e &&
        e.roomId === c &&
        e.status === `playing` &&
        a === `won` &&
        t(!s || o === s ? `win` : `lose`, { volume: 0.5, delay: 0.3 }));
  }, [a, s, t, c, o]);
  let u = e.isMyTurn,
    d = (0, W.useRef)(u);
  return (
    (0, W.useEffect)(() => {
      (u && !d.current && t(`turn`, { volume: 0.6, delay: 0.2, category: `game` }),
        (d.current = u));
    }, [u, t]),
    de(u ? e.secondsLeft : null, 5, vt),
    { onShotStart: r, onImpact: i }
  );
}
function St({ session: e, icons: t, part: n }) {
  let r = e.matchStatus === `playing`,
    i = ce(e.players, e.matchStatus),
    a = w(),
    [o, s] = l,
    c = e.mySeat ?? P(e, l),
    u = n === `bottom` ? c : c === o ? s : o,
    d = e.poolPlayers.find((e) => e.seat === u);
  if (!d) return (0, q.jsx)(Ct, {});
  let f = r && d.seat === e.turnSeat && e.phase === `aim` ? e.secondsLeft : null,
    p =
      r && e.settings.turnSeconds > 0
        ? { seconds: f ?? e.settings.turnSeconds, running: f !== null }
        : null;
  return (0, q.jsx)(Dt, {
    player: d,
    openCard: a({ sessionId: d.sessionId }),
    me: d.sessionId === e.sessionId,
    awaySeconds: i[d.sessionId] ?? null,
    icons: t,
    clock: p,
  });
}
function Ct() {
  return (0, q.jsxs)(`div`, {
    className: `pl-card is-empty`,
    children: [
      (0, q.jsx)(`div`, { className: `pl-avatar` }),
      (0, q.jsx)(`span`, { className: `pl-name`, children: `Đang chờ…` }),
    ],
  });
}
var wt = (e, t) => (e === 8 ? 1 : t === 8 ? -1 : e - t);
function Tt(e) {
  let t = e.join(`,`),
    [n, r] = (0, W.useState)(t),
    [i, a] = (0, W.useState)([]);
  if (n !== t) {
    let i = (n === `` ? [] : n.split(`,`).map(Number)).filter((t) => !e.includes(t) && t !== 8);
    (r(t), i.length > 0 && a((e) => [...e, ...i.filter((t) => !e.includes(t))]));
  }
  return { ids: i, done: (e) => a((t) => t.filter((t) => t !== e)) };
}
function Et(e) {
  return `${Math.floor(e / 60)}:${String(e % 60).padStart(2, `0`)}`;
}
function Dt({ player: e, openCard: t, me: n, awaySeconds: r, icons: i, clock: a }) {
  let o = e.group === null ? [] : e.left.length > 0 ? e.left : [8],
    s = Tt(o);
  return (0, q.jsxs)(`div`, {
    className: `pl-card`,
    "data-away": r !== null || void 0,
    children: [
      (0, q.jsx)(se, {
        name: e.name,
        onOpen: t,
        children: (0, q.jsx)(te, {
          seed: e.avatar || e.sessionId,
          fallback: e.name.slice(0, 1).toUpperCase(),
          className: `pl-avatar`,
        }),
      }),
      (0, q.jsx)(`span`, { className: `pl-name${n ? ` is-me` : ``}`, children: e.name }),
      (0, q.jsx)(`span`, {
        className: `pl-balls`,
        role: `img`,
        "aria-label": o.length > 0 ? `Cần đánh bi ${o.join(`, `)}` : `Chưa chia nhóm bi`,
        children:
          i &&
          [...o, ...s.ids]
            .sort(wt)
            .map((e) =>
              s.ids.includes(e)
                ? (0, q.jsx)(
                    `img`,
                    { className: `is-potted`, src: i[e], alt: ``, onAnimationEnd: () => s.done(e) },
                    e,
                  )
                : (0, q.jsx)(`img`, { src: i[e], alt: `` }, e),
            ),
      }),
      r === null
        ? a &&
          (0, q.jsx)(`span`, {
            className: `pl-clock`,
            "data-active": a.running || void 0,
            "data-urgent": (a.running && a.seconds <= 5) || void 0,
            "aria-label": `${e.name} còn ${a.seconds} giây`,
            children: Et(a.seconds),
          })
        : (0, q.jsx)(`span`, {
            className: `pl-away`,
            "data-waiting": r.waiting || void 0,
            role: `status`,
            children: V(r),
          }),
    ],
  });
}
var Ot = `(orientation: landscape) and (max-height: 500px)`,
  kt = () => F(Ot),
  J = (e) => `pool-ball-3d-${e}`,
  At = `pool-ball-skins`,
  jt = `pool-ball-digits`,
  Mt = `pool-ball-digits-small`,
  Y = `pool-ball-shadow`,
  Nt = 72,
  Pt = 0.55,
  Ft = 0.4,
  It = 18,
  Lt = [20, 18, 24],
  Rt = 0.5;
function zt(e, t) {
  let n = e.textures.get(t).getSourceImage(),
    r = document.createElement(`canvas`);
  ((r.width = n.width), (r.height = n.height));
  let i = r.getContext(`2d`);
  return (
    i.drawImage(n, 0, 0),
    { width: n.width, height: n.height, data: i.getImageData(0, 0, n.width, n.height).data }
  );
}
function Bt(e) {
  let t = new Int8Array(e * e).fill(-1),
    n = e / 2,
    r = (t, r) =>
      t >= 0 &&
      r >= 0 &&
      t < e &&
      r < e &&
      (t + 0.5 - n) ** 2 + (r + 0.5 - n) ** 2 < (n - 0.2) ** 2;
  for (let i = 0; i < e; i++)
    for (let a = 0; a < e; a++) {
      if (!r(a, i)) continue;
      let o = (a + 0.5 - n) / n,
        s = (i + 0.5 - n) / n,
        c = !(r(a + 1, i) && r(a - 1, i) && r(a, i + 1) && r(a, i - 1));
      t[i * e + a] = c ? 1 : (o + 0.16) ** 2 + (s + 0.16) ** 2 > 0.8 ? 2 : 0;
    }
  let i = Math.max(1, Math.round(e / 10)),
    a = Math.round(n * 0.55),
    o = Math.round(n * 0.5);
  for (let n = 0; n < i; n++)
    for (let r = 0; r < i + +(n === 0); r++) {
      let i = (o + n) * e + a + r;
      (t[i] === 0 || t[i] === 2) && (t[i] = 3);
    }
  return t;
}
var Vt = class {
  scene;
  skins = new Map();
  numbers = new Map();
  size = 0;
  lights = new Map();
  painted = new Map();
  constructor(e) {
    this.scene = e;
    let t = zt(e, At),
      n = Ut(zt(e, jt)),
      r = Ut(zt(e, Mt));
    for (let i = 0; i <= 15; i++) {
      let a = Ht(t, i);
      (this.skins.set(i, a),
        i > 0 && this.numbers.set(i, { big: Wt(String(i), n, a), small: Wt(String(i), r, a) }));
      let o = J(i);
      (e.textures.exists(o) && e.textures.remove(o), e.textures.createCanvas(o, 1, 1));
    }
    (e.textures.exists(`pool-ball-shadow`) && e.textures.remove(Y),
      e.textures.createCanvas(Y, 1, 1));
  }
  lightFor(e) {
    let t = this.lights.get(e);
    return (t || ((t = Bt(e)), this.lights.set(e, t)), t);
  }
  resize(e) {
    let t = Math.max(4, Math.round(e));
    return t !== this.size && ((this.size = t), this.paintShadow(t), this.painted.clear(), !0);
  }
  paintShadow(e) {
    let t = this.scene.textures.get(Y);
    t.setSize(e, e);
    let n = t.getContext(),
      r = n.createImageData(e, e),
      i = this.lightFor(e);
    for (let t = 0; t < e * e; t++) i[t] >= 0 && (r.data[t * 4 + 3] = Nt);
    (n.putImageData(r, 0, 0), t.refresh(), t.setFilter(B.Textures.FilterMode.NEAREST));
  }
  get pixels() {
    return this.size;
  }
  paint(e, t, n, r = this.size) {
    r = Math.max(1, Math.round(r));
    let i = this.painted.get(e);
    if (i && i.orientation === t && i.upright === n && i.size === r) return r;
    let a = this.scene.textures.get(J(e));
    ((!i || i.size !== r) && a.setSize(r, r),
      this.painted.set(e, { orientation: t, upright: n, size: r }));
    let o = this.skins.get(e);
    if (!o) return r;
    let s = a.getContext(),
      c = s.createImageData(r, r),
      l = c.data,
      u = this.lightFor(r),
      d = t,
      f = r / 2;
    for (let e = 0; e < r; e++) {
      let t = (e + 0.5 - f) / f;
      for (let i = 0; i < r; i++) {
        let a = u[e * r + i];
        if (a < 0) continue;
        let s = (e * r + i) * 4;
        if (((l[s + 3] = 255), a === 1)) {
          ((l[s] = Lt[0]), (l[s + 1] = Lt[1]), (l[s + 2] = Lt[2]));
          continue;
        }
        let c = (i + 0.5 - f) / f,
          p = Math.sqrt(Math.max(0, 1 - c * c - t * t)),
          m = n ? -t : c,
          h = n ? c : t,
          g = d[0] * m + d[3] * h + d[6] * p,
          _ = d[1] * m + d[4] * h + d[7] * p,
          v = d[2] * m + d[5] * h + d[8] * p,
          y = Math.atan2(g, v),
          b = Math.asin(Math.max(-1, Math.min(1, _))),
          x = Math.min(o.width - 1, Math.floor((y / (2 * Math.PI) + 0.5) * o.width)),
          S =
            (Math.min(o.height - 1, Math.floor((b / Math.PI + 0.5) * o.height)) * o.width + x) * 4,
          C = o.data[S],
          w = o.data[S + 1],
          T = o.data[S + 2];
        (a === 2
          ? ((C *= 0.69), (w *= 0.69), (T *= 0.69))
          : a === 3 && ((C += (255 - C) * Rt), (w += (255 - w) * Rt), (T += (255 - T) * Rt)),
          (l[s] = C),
          (l[s + 1] = w),
          (l[s + 2] = T));
      }
    }
    let p = this.numbers.get(e),
      m = r < It ? p?.small : p?.big;
    return (
      m && Gt(l, u, r, m, t, n),
      s.putImageData(c, 0, 0),
      a.refresh(),
      a.setFilter(B.Textures.FilterMode.NEAREST),
      r
    );
  }
};
function Ht(e, t) {
  let n = Math.floor(e.width / 4),
    r = Math.floor(e.height / 4),
    i = (t % 4) * n,
    a = Math.floor(t / 4) * r,
    o = new Uint8ClampedArray(n * r * 4);
  for (let t = 0; t < r; t++) {
    let r = ((a + t) * e.width + i) * 4;
    o.set(e.data.subarray(r, r + n * 4), t * n * 4);
  }
  return { width: n, height: r, data: o };
}
function Ut(e) {
  let t = Math.floor(e.width / 10),
    n = [];
  for (let r = 0; r < 10; r++) {
    let i = [];
    for (let n = 0; n < e.height; n++)
      for (let a = 0; a < t; a++) {
        let o = (n * e.width + r * t + a) * 4;
        e.data[o + 3] > 0 && i.push({ x: a, y: n, rgb: [e.data[o], e.data[o + 1], e.data[o + 2]] });
      }
    let a = i.length ? Math.min(...i.map((e) => e.x)) : 0,
      o = i.length ? Math.max(...i.map((e) => e.x)) : 0;
    n.push({ width: o - a + 1, ink: i.map((e) => ({ ...e, x: e.x - a })) });
  }
  return { glyphs: n, height: e.height };
}
function Wt(e, t, n) {
  let r = (Math.floor(n.height / 2) * n.width + Math.floor(n.width / 2)) * 4,
    i = [n.data[r], n.data[r + 1], n.data[r + 2]],
    a = [...e].map((e) => t.glyphs[Number(e)]),
    o = a.reduce((e, t) => e + t.width, 0) + a.length - 1 + 2,
    s = t.height + 2,
    c = new Map(),
    l = 1;
  for (let e of a) {
    for (let t of e.ink) c.set((t.y + 1) * o + l + t.x, t.rgb);
    l += e.width + 1;
  }
  let u = [];
  for (let e = 0; e < s; e++)
    for (let t = 0; t < o; t++) {
      let n = c.get(e * o + t);
      n
        ? u.push({ x: t, y: e, rgb: n })
        : [-1, 0, 1].some((n) =>
            [-1, 0, 1].some((r) => c.has((e + n) * o + t + r) && t + r >= 0 && t + r < o),
          ) && u.push({ x: t, y: e, rgb: i });
    }
  return { width: o, height: s, digitHeight: t.height, pixels: u };
}
function Gt(e, t, n, r, i, a) {
  let o = i[8] >= 0 ? 1 : -1;
  if (i[8] * o < Pt) return;
  let s = i[2] * o,
    c = i[5] * o,
    l = a ? c : s,
    u = a ? -s : c,
    d = Math.max(1, Math.floor((n * Ft) / r.digitHeight)),
    f = r.width * d,
    p = r.height * d,
    m = n / 2,
    h = Math.round(m + l * m - f / 2),
    g = Math.round(m + u * m - p / 2);
  for (let e = g; e < g + p; e++)
    for (let r = h; r < h + f; r++) {
      if (r < 0 || e < 0 || r >= n || e >= n) return;
      let i = t[e * n + r];
      if (i < 0 || i === 1) return;
    }
  for (let t of r.pixels)
    for (let r = 0; r < d; r++)
      for (let i = 0; i < d; i++) {
        let a = ((g + t.y * d + r) * n + h + t.x * d + i) * 4;
        ((e[a] = t.rgb[0]), (e[a + 1] = t.rgb[1]), (e[a + 2] = t.rgb[2]));
      }
}
var Kt = 6,
  qt = [16777215, 15909424, 2776023, 14170670, 7094197, 15759903, 3119692, 9382442, 2763306],
  Jt = (e) => qt[e === 0 ? 0 : e === 8 ? 8 : ((e - 1) % 8) + 1] ?? 16777215;
function Yt(e, t, n, r, i, a) {
  if (R() || i < 0.15) return;
  let o = r * (0.42 + 0.18 * i),
    s = e.add.graphics({ x: t, y: n }).setDepth(Kt);
  s.fillStyle(16777215, 0.45 + 0.35 * i);
  let c = [],
    l = (e, t, n, r) => {
      for (let i = 0; i <= 8; i += 1) {
        let a = i / 8,
          s = 1 - a;
        c.push(
          new B.Math.Vector2(
            o * (s * s * s * e[0] + 3 * s * s * a * t[0] + 3 * s * a * a * n[0] + a * a * a * r[0]),
            o * (s * s * s * e[1] + 3 * s * s * a * t[1] + 3 * s * a * a * n[1] + a * a * a * r[1]),
          ),
        );
      }
    };
  (l([0.35, -1], [-0.8, -0.72], [-0.8, 0.72], [0.35, 1]),
    l([0.35, 1], [-0.12, 0.42], [-0.12, -0.42], [0.35, -1]),
    s.fillPoints(c, !0),
    s.setRotation(Math.atan2(a.y, a.x)),
    e.tweens.add({
      targets: s,
      scaleX: 1.35 + 0.35 * i,
      scaleY: 1.05 + 0.15 * i,
      alpha: 0,
      duration: 150 + 70 * i,
      ease: `Quad.easeOut`,
      onComplete: () => s.destroy(),
    }));
}
function Xt(e, t, n, r, i, a, o) {
  if (R()) return;
  let s = o ? 16730685 : a === 8 ? 16773808 : Jt(a);
  for (let t = 0; t < 2; t++) {
    let a = e.add
      .circle(n, r, i * 0.8)
      .setStrokeStyle(Math.max(2, i * 0.16), s, 0.9)
      .setDepth(Kt);
    e.tweens.add({
      targets: a,
      scale: 2.4 + t * 0.8,
      alpha: 0,
      delay: t * 90,
      duration: 380,
      ease: `Cubic.easeOut`,
      onComplete: () => a.destroy(),
    });
  }
  let c = o ? 10 : 7;
  for (let a = 0; a < c; a++) {
    let o = (a / c) * Math.PI * 2 + Math.random() * 0.6,
      l = Math.round(B.Math.Between(3, 5) * t.unit),
      u = e.add.rectangle(n, r, l, l, a % 2 ? 16777215 : s).setDepth(Kt),
      d = i * B.Math.FloatBetween(1.4, 2.4);
    e.tweens.add({
      targets: u,
      x: n + Math.cos(o) * d,
      y: r + Math.sin(o) * d,
      alpha: 0,
      angle: B.Math.Between(-180, 180),
      duration: B.Math.Between(320, 460),
      ease: `Quad.easeOut`,
      onComplete: () => u.destroy(),
    });
  }
}
function Zt(e, t, n = 0.28) {
  if (R()) return;
  let r = e.add.rectangle(0, 0, t.width, t.height, 16777215, n).setOrigin(0).setDepth(9);
  e.tweens.add({
    targets: r,
    alpha: 0,
    duration: 260,
    ease: `Quad.easeOut`,
    onComplete: () => r.destroy(),
  });
}
var Qt = 1.5,
  $t = 0.035;
function en(e, t, n, r) {
  if (!R())
    for (let i of t) {
      let t = Math.hypot(i.vx, i.vy);
      if (i.potted || t < Qt) continue;
      let a = n(i.x, i.y),
        o = Math.min(1, (t - Qt) / 3),
        s = Jt(i.id);
      for (let t = 0; t < 3; t++) {
        let c = n(i.x - i.vx * $t * t, i.y - i.vy * $t * t),
          l = n(i.x - i.vx * $t * (t + 1), i.y - i.vy * $t * (t + 1));
        (e.lineStyle(r * (0.7 - t * 0.18), s, (0.32 - t * 0.09) * (0.5 + o / 2)),
          e.lineBetween(t === 0 ? a.x : c.x, t === 0 ? a.y : c.y, l.x, l.y));
      }
    }
}
var X = {
    strike(e, t) {
      return t ? 0.35 + 0.4 * e : e > 0.5 ? 0.45 * ((e - 0.5) / 0.5) : 0;
    },
    kick(e, t) {
      return t ? 0.6 + 0.4 * e : e > 0.3 ? e * 0.7 : 0;
    },
    ballHit(e) {
      return e > 3 ? Math.min(0.25, (e - 3) / 6) : 0;
    },
    scratch: 0.3,
    decider: 0.5,
  },
  Z = 0.13,
  tn = a.length + Z * 2,
  nn = a.width + Z * 2,
  rn = 0.85;
function an(e, t, n, r) {
  let i = Math.max(1, e - n.side * 2),
    o = Math.max(1, t - n.top - n.bottom),
    s = o > i,
    c = Math.round(tn * r),
    l = Math.round(nn * r),
    u = s ? Math.min(i / l, o / c) : Math.min(i / c, o / l),
    d = Math.floor(u),
    f = d >= 1 && d / u >= rn ? d : u,
    p = r * f,
    m = (s ? l : c) * f,
    h = (s ? c : l) * f,
    g = Math.round(n.side + (i - m) / 2),
    _ = Math.round(n.top + (o - h) / 2);
  return s
    ? {
        scale: p,
        unit: f,
        upright: s,
        gridX: g,
        gridY: _,
        originX: g + Z * p,
        originY: _ + (Z + a.length) * p,
      }
    : { scale: p, unit: f, upright: s, gridX: g, gridY: _, originX: g + Z * p, originY: _ + Z * p };
}
function Q(e, t, n) {
  return e.upright
    ? { x: e.originX + n * e.scale, y: e.originY - t * e.scale }
    : { x: e.originX + t * e.scale, y: e.originY + n * e.scale };
}
function on(e, t, n) {
  return e.upright
    ? { x: (e.originY - n) / e.scale, y: (t - e.originX) / e.scale }
    : { x: (t - e.originX) / e.scale, y: (n - e.originY) / e.scale };
}
function sn(e, t, n) {
  return e.upright ? Math.atan2(-t, n) : Math.atan2(n, t);
}
function cn(e, t, n, r) {
  let i = e.x - n.x,
    a = e.y - n.y,
    o = i * t.x + a * t.y,
    s = i * i + a * a - r * r,
    c = o * o - s;
  if (c < 0) return null;
  let l = -o - Math.sqrt(c);
  return l > 1e-6 ? l : null;
}
function ln(e, t, n) {
  let r = d,
    i = null,
    a = (e) => {
      e !== null && e > 1e-6 && (i === null || e < i) && (i = e);
    };
  (a(cn(e, t, { x: n.ax, y: n.ay }, r)), a(cn(e, t, { x: n.bx, y: n.by }, r)));
  let o = n.bx - n.ax,
    s = n.by - n.ay,
    c = Math.sqrt(o * o + s * s),
    l = -s / c,
    u = o / c;
  (e.x - n.ax) * l + (e.y - n.ay) * u < 0 && ((l = -l), (u = -u));
  let f = t.x * l + t.y * u;
  if (f < 0) {
    let i = (r - ((e.x - n.ax) * l + (e.y - n.ay) * u)) / f,
      d = e.x + t.x * i - n.ax,
      p = e.y + t.y * i - n.ay,
      m = (d * o + p * s) / (c * c);
    m >= 0 && m <= 1 && a(i);
  }
  return i;
}
function un(e, t, n) {
  let r = 1 / 0,
    i = null;
  for (let a of e) {
    if (a.id === 0) continue;
    let e = cn(t, n, a, 2 * d);
    e !== null && e < r && ((r = e), (i = a));
  }
  for (let e of p) {
    let a = ln(t, n, e);
    a !== null && a < r && ((r = a), (i = null));
  }
  Number.isFinite(r) || (r = 3);
  let a = { x: t.x + n.x * r, y: t.y + n.y * r };
  if (!i) return { contact: a, ball: null };
  let o = i.x - a.x,
    s = i.y - a.y,
    c = Math.sqrt(o * o + s * s) || 1,
    l = { x: o / c, y: s / c },
    u = n.x * l.x + n.y * l.y,
    f = n.x - l.x * u,
    m = n.y - l.y * u,
    h = Math.sqrt(f * f + m * m) || 1;
  return { contact: a, ball: { id: i.id, x: i.x, y: i.y, dir: l, cueDir: { x: f / h, y: m / h } } };
}
var dn = { fill: !0, resolution: `device` },
  fn = 1,
  pn = 0.22,
  mn = 8,
  hn = 160,
  gn = 2,
  $ = 0.012,
  _n = 0.25,
  vn = (e) => 1 - (1 - e) * (1 - e),
  yn = 3200,
  bn = 0.85,
  xn = 0.06,
  Sn = 0.45,
  Cn = `pool-table`;
function wn(e) {
  let t = { x: e.x, y: e.y },
    n = 1 / 0;
  for (let r of p) {
    let i = r.bx - r.ax,
      a = r.by - r.ay,
      o = i * i + a * a,
      s = Math.max(0, Math.min(1, ((e.x - r.ax) * i + (e.y - r.ay) * a) / o)),
      c = { x: r.ax + i * s, y: r.ay + a * s },
      l = (e.x - c.x) ** 2 + (e.y - c.y) ** 2;
    l < n && ((t = c), (n = l));
  }
  return t;
}
var Tn = class extends B.Scene {
    view = {
      balls: [],
      lastShot: null,
      phase: `idle`,
      canShoot: !1,
      ballInHand: !1,
      isBreak: !1,
      aimGuide: !0,
      insets: { top: 0, bottom: 0 },
      dimmed: !1,
      strikeSeq: 0,
      notice: null,
      remoteAim: null,
      power: 0,
      mySeat: null,
    };
    handlers;
    ready = !1;
    layout = an(800, 400, { top: 0, bottom: 0, side: 0 }, 280);
    table;
    painter;
    art;
    orientations = new Map();
    shadows = new Map();
    spriteSizes = new Map();
    guide;
    streaks;
    dim;
    cue;
    sprites = new Map();
    seenSeq = null;
    replay = null;
    aim = { dx: 1, dy: 0 };
    place = null;
    dragging = null;
    touch = null;
    strikeAt = null;
    strikePower = 0;
    pendingNotice = null;
    now = 0;
    streak = 0;
    streakSeat = null;
    shake = new pe();
    constructor(e, t) {
      (super(`PoolScene`), (this.handlers = e), (this.art = t));
    }
    setView(e) {
      let t = this.view;
      ((this.view = e),
        e.strikeSeq !== t.strikeSeq && ((this.strikeAt = this.now), (this.strikePower = t.power)),
        e.notice && e.notice.key !== t.notice?.key && (this.pendingNotice = e.notice));
      let n = e.lastShot?.seq ?? 0;
      if (
        (this.seenSeq === null
          ? (this.seenSeq = n)
          : n !== this.seenSeq &&
            ((this.seenSeq = n), e.lastShot?.shot && this.startReplay(e.lastShot, t.isBreak)),
        e.canShoot && e.ballInHand && (!t.canShoot || !t.ballInHand))
      ) {
        let t = e.balls.find((e) => e.id === 0);
        ((this.place = t ? { x: t.x, y: t.y } : null), this.reportAim());
      }
      ((!e.canShoot || !e.ballInHand) && (this.place = null),
        e.canShoot || (this.dragging = null),
        this.ready && t.insets !== e.insets && this.relayout());
    }
    preload() {
      (this.load.image(Cn, this.art.board.url),
        this.load.image(At, this.art.pieces.skins),
        this.load.image(jt, this.art.pieces.digits),
        this.load.image(Mt, this.art.pieces.digitsSmall),
        this.load.image(`pool-cue`, this.art.pieces.cue));
    }
    create() {
      (this.art.board.pixelArt && this.textures.get(Cn).setFilter(B.Textures.FilterMode.NEAREST),
        this.art.pieces.pixelArt &&
          this.textures.get(`pool-cue`).setFilter(B.Textures.FilterMode.NEAREST),
        (this.table = this.add.image(0, 0, Cn).setOrigin(0.5)),
        (this.painter = new Vt(this)));
      for (let e = 0; e <= 15; e++) this.shadows.set(e, this.add.image(0, 0, Y).setVisible(!1));
      ((this.streaks = this.add.graphics()), (this.guide = this.add.graphics()));
      for (let e = 0; e <= 15; e++) this.sprites.set(e, this.add.image(0, 0, J(e)).setVisible(!1));
      ((this.cue = this.add.image(0, 0, `pool-cue`).setOrigin(0, 0.5).setVisible(!1)),
        (this.dim = this.add.rectangle(0, 0, 1, 1, 0, 0.35).setOrigin(0).setVisible(!1)),
        (this.ready = !0),
        this.scale.on(`resize`, () => this.relayout()),
        this.input.on(B.Input.Events.POINTER_DOWN, (e) => this.pointerDown(e)),
        this.input.on(B.Input.Events.POINTER_MOVE, (e) => this.pointerMove(e)),
        this.input.on(B.Input.Events.POINTER_UP, () => this.pointerUp(!0)),
        this.input.on(B.Input.Events.POINTER_UP_OUTSIDE, () => this.pointerUp(!1)),
        this.relayout(),
        this.reportAim());
    }
    update(e, t) {
      if (!this.ready) return;
      let n = Math.min(0.1, t / 1e3);
      ((this.now += n),
        this.advanceReplay(n),
        this.applyShake(n),
        this.showNotice(),
        this.drawBalls(),
        this.drawAim());
    }
    applyShake(e) {
      let t = this.cameras.main;
      if (R()) {
        t.setScroll(0, 0);
        return;
      }
      let n = this.shake.update(e),
        r = 1 / this.scale.zoom;
      t.setScroll(Math.round(-n.x * r), Math.round(-n.y * r));
    }
    showNotice() {
      let e = this.pendingNotice;
      if (!e) return;
      this.pendingNotice = null;
      let t = this.tableCentre(),
        n = e.text.length > 40 ? 17 : 22;
      H(this, this.stage(), t.x, t.y, e.text, e.tone, { size: n, durationMs: yn });
    }
    stage() {
      let { width: e, height: t } = this.scale.gameSize;
      return { width: e, height: t, unit: Math.max(0.6, Math.min(e, t) / 480) };
    }
    tableCentre() {
      return Q(this.layout, a.length / 2, a.width / 2);
    }
    ballPx() {
      return 2 * d * this.layout.scale;
    }
    relayout() {
      let { width: e, height: t } = this.scale.gameSize,
        n = Math.round(Math.min(e, t) * 0.03),
        r = 1 / this.scale.zoom,
        i = {
          top: (this.view.insets.top + 3) * r,
          bottom: (this.view.insets.bottom + 3) * r,
          side: n,
        };
      if (
        ((this.layout = an(e, t, i, this.art.board.pxPerMetre)),
        this.dim.setSize(e, t),
        this.placeTable(),
        this.painter.resize((0.05715 * this.layout.scale) / this.ballUnit()))
      ) {
        for (let [e, t] of this.sprites) t.setTexture(J(e));
        for (let e of this.shadows.values()) e.setTexture(Y);
        this.spriteSizes.clear();
      }
    }
    ballUnit() {
      return Math.max(1, Math.round(this.layout.unit / gn));
    }
    placeTable() {
      let e = this.layout,
        t = this.art.board.pxPerMetre,
        n = Math.round(tn * t) * e.unit,
        r = Math.round(nn * t) * e.unit;
      this.table
        .setPosition(e.gridX + (e.upright ? r : n) / 2, e.gridY + (e.upright ? n : r) / 2)
        .setDisplaySize(n, r)
        .setRotation(e.upright ? -Math.PI / 2 : 0);
    }
    cuePosition() {
      if (this.place) return this.place;
      let e = this.view.remoteAim?.place;
      if (e && this.view.ballInHand && !this.view.canShoot) return e;
      let t = this.view.balls.find((e) => e.id === 0);
      return t ? { x: t.x, y: t.y } : null;
    }
    canAim() {
      return this.view.canShoot && !this.replay && this.strikeAt === null;
    }
    pointerDown(e) {
      if (!this.canAim()) return;
      let t = on(this.layout, e.x, e.y),
        n = this.cuePosition();
      if (this.view.ballInHand && n && (t.x - n.x) ** 2 + (t.y - n.y) ** 2 < 0.06858 ** 2) {
        this.dragging = `place`;
        return;
      }
      ((this.dragging = `turn`),
        (this.touch = { startX: e.x, startY: e.y, x: e.x, y: e.y, moved: !1 }));
    }
    pointerUp(e) {
      let t = this.touch;
      (e &&
        this.dragging === `turn` &&
        t &&
        !t.moved &&
        this.canAim() &&
        this.aimAt(on(this.layout, t.startX, t.startY)),
        (this.dragging = null),
        (this.touch = null));
    }
    dragTurn(e) {
      let t = this.touch,
        n = this.cuePosition();
      if (!t || !n) return;
      let r = this.scale.zoom;
      if (!t.moved) {
        if (Math.hypot(e.x - t.startX, e.y - t.startY) * r < mn) return;
        t.moved = !0;
      }
      let i = Q(this.layout, n.x, n.y),
        a = { x: t.x - i.x, y: t.y - i.y },
        o = { x: e.x - i.x, y: e.y - i.y };
      ((t.x = e.x), (t.y = e.y));
      let s = Math.hypot(o.x, o.y) * r;
      if (s < 1 || (a.x === 0 && a.y === 0)) return;
      let c = Math.atan2(a.x * o.y - a.y * o.x, a.x * o.x + a.y * o.y);
      this.rotateAim(c * Math.min(1, s / hn));
    }
    pointerMove(e) {
      if (!this.dragging || !this.canAim()) return;
      let n = on(this.layout, e.x, e.y);
      if (this.dragging === `turn`) {
        this.dragTurn(e);
        return;
      }
      let r = i({ x: n.x, y: n.y });
      t(r, this.view.balls, this.view.isBreak) && ((this.place = r), this.reportAim());
    }
    aimAt(e) {
      let t = this.cuePosition();
      if (!t) return;
      let n = t.x - e.x,
        r = t.y - e.y,
        i = Math.sqrt(n * n + r * r);
      i < 0.028575 || ((this.aim = { dx: n / i, dy: r / i }), this.reportAim());
    }
    rotateAim(e) {
      let t = Math.cos(e),
        n = Math.sin(e);
      ((this.aim = {
        dx: this.aim.dx * t - this.aim.dy * n,
        dy: this.aim.dx * n + this.aim.dy * t,
      }),
        this.reportAim());
    }
    reportAim() {
      this.handlers.onAim(this.aim, this.place);
    }
    startReplay(t, n) {
      if (!t.shot) return;
      t.seat !== this.streakSeat && ((this.streak = 0), (this.streakSeat = t.seat));
      let r = e(t.shot.power),
        i = this.strikeAt !== null && t.seat === this.view.mySeat;
      ((this.replay = {
        record: t,
        sim: new h(t.before, t.shot),
        elapsed: i ? r.back + r.hold : 0,
        stroke: r,
        struck: !1,
        pots: [],
        isBreak: n,
        decisive: t.potted.includes(8),
        rate: fn,
        slowSpent: 0,
        cushions: new Map(),
        potted: [],
        banked: [],
        rattled: new Set(),
        told: !1,
        crashed: !1,
        freeze: 0,
      }),
        (this.strikeAt = null),
        (this.dragging = null));
    }
    advanceReplay(e) {
      this.strikeAt !== null &&
        !this.replay &&
        this.now - this.strikeAt > 2 &&
        (this.strikeAt = null);
      let t = this.replay;
      if (!t) return;
      let { sim: n } = t,
        r = this.view.phase !== `roll`;
      if (t.freeze > 0 && ((t.freeze = r ? 0 : t.freeze - e), t.freeze > 0)) return;
      if (!r && t.decisive && t.struck && !n.done) {
        let r = t.slowSpent < 0.6 ? ut(n.balls.find((e) => e.id === 8)) : 1;
        ((t.rate += (r * fn - t.rate) * Math.min(1, e * 12)),
          (t.slowSpent += e * Math.max(0, 1 - t.rate)));
      } else t.rate = fn;
      t.elapsed += e * (r ? 8 : t.rate);
      let i = t.elapsed - t.stroke.contact;
      if (!(i < 0)) {
        if (!t.struck) {
          t.struck = !0;
          let e = t.record.shot,
            n = e?.power ?? 0;
          if ((this.handlers.onShotStart(n), this.shake.add(X.strike(n, t.isBreak)), e)) {
            let r = sn(this.layout, e.dx, e.dy);
            this.shake.knock(Math.cos(r), Math.sin(r), X.kick(n, t.isBreak));
          }
        }
        for (; !n.done && n.time + h.STEP <= i;) {
          n.step();
          for (let e of n.balls) {
            if (e.potted || (e.wx === 0 && e.wy === 0 && e.wz === 0)) continue;
            let t = { x: e.wx * Sn, y: e.wy * Sn, z: e.wz * Sn };
            this.orientations.set(e.id, U(this.orientation(e.id), t, h.STEP));
          }
          for (let e of n.events) this.impact(t, e);
          if (((n.events = []), t.freeze > 0)) {
            t.elapsed = t.stroke.contact + n.time;
            break;
          }
        }
        (n.done && !t.told && this.tell(t), n.done && r && i > n.time + pn && (this.replay = null));
      }
    }
    impact(e, t) {
      let { sim: n } = e,
        r = this.layout,
        i = this.ballPx();
      if (t.kind === `ball`) {
        (e.isBreak &&
          !e.crashed &&
          (t.a === 0 || t.b === 0) &&
          ((e.crashed = !0), R() || (e.freeze = xn)),
          e.isBreak || this.shake.add(X.ballHit(t.speed)),
          this.handlers.onImpact(t));
        return;
      }
      let a = n.balls.find((e) => e.id === t.ball);
      if (!a) return;
      if (t.kind === `cushion`) {
        (e.cushions.set(a.id, (e.cushions.get(a.id) ?? 0) + 1),
          a.id !== 0 && ot(a.x, a.y) >= 0 && e.rattled.add(a.id));
        let n = wn(a),
          o = Q(r, n.x, n.y);
        (Yt(this, o.x, o.y, i, Math.min(1, t.speed / 2.5), t.direction), this.handlers.onImpact(t));
        return;
      }
      e.pots.push({ ball: t.ball, pocket: t.pocket, at: n.time, from: { x: a.x, y: a.y } });
      let o = _[t.pocket],
        s = Q(r, o.x, o.y),
        c = a.id === 0;
      if ((Xt(this, this.stage(), s.x, s.y, o.r * r.scale, a.id, c), c)) {
        (this.shake.add(X.scratch), this.handlers.onImpact(t));
        return;
      }
      (e.potted.push(a.id),
        e.rattled.delete(a.id),
        (e.cushions.get(a.id) ?? 0) > 0 && e.banked.push(a.id),
        this.handlers.onImpact(t, { streak: this.streak }),
        (this.streak += 1));
      let l = this.tableCentre(),
        u = Math.min(1, (i * 1.6) / (Math.hypot(l.x - s.x, l.y - s.y) || 1));
      (H(this, this.stage(), s.x + (l.x - s.x) * u, s.y + (l.y - s.y) * u, String(a.id), `info`, {
        size: 18,
        durationMs: 900,
      }),
        a.id === 8 && e.record.ends && (Zt(this, this.stage(), 0.22), this.shake.add(X.decider)));
    }
    tell(e) {
      e.told = !0;
      let { record: t } = e;
      t.continues || (this.streak = 0);
      let n = st({
          isBreak: e.isBreak,
          potted: e.potted,
          banked: e.banked,
          rattled: [...e.rattled],
          foul: t.foul !== null,
        }),
        r = this.tableCentre();
      if (
        (n &&
          H(this, this.stage(), r.x, r.y - this.ballPx() * 3, n, `info`, {
            size: 30,
            durationMs: 1300,
          }),
        !t.ends)
      )
        return;
      let i = t.ends === `win`;
      (this.view.mySeat === null ? i : (t.seat === this.view.mySeat) === i) &&
        !R() &&
        le(this, this.stage());
    }
    drawBalls() {
      let e = this.layout,
        t = this.painter.pixels,
        n = this.ballUnit();
      for (let e of this.sprites.values()) e.setVisible(!1);
      for (let e of this.shadows.values()) e.setVisible(!1);
      let r = (e, t, r) => {
          let i = (t * n) / 2;
          return r + Math.round((e - i - r) / n) * n + i;
        },
        i = (i, a, o, s = 1) => {
          let c = this.sprites.get(i);
          if (!c) return;
          let l = Q(e, a, o),
            u = this.painter.paint(i, this.orientation(i), e.upright, t * s);
          if (
            (this.spriteSizes.get(i) !== u && (c.setTexture(J(i)), this.spriteSizes.set(i, u)),
            c
              .setPosition(r(l.x, u, e.gridX), r(l.y, u, e.gridY))
              .setDisplaySize(u * n, u * n)
              .setVisible(!0),
            s === 1)
          ) {
            let a = Math.max(1, Math.round(t * 0.1)) * n;
            this.shadows
              .get(i)
              .setPosition(r(l.x, t, e.gridX) + a, r(l.y, t, e.gridY) + a)
              .setDisplaySize(t * n, t * n)
              .setVisible(!0);
          }
        },
        a = this.replay;
      if ((this.streaks.clear(), a)) {
        en(this.streaks, a.sim.balls, (t, n) => Q(e, t, n), this.ballPx());
        for (let e of a.sim.balls) e.potted || i(e.id, e.x, e.y);
        for (let e of a.pots) {
          let t = Math.min(1, (a.sim.time - e.at) / pn);
          if (t >= 1) continue;
          let n = _[e.pocket];
          i(e.ball, e.from.x + (n.x - e.from.x) * t, e.from.y + (n.y - e.from.y) * t, 1 - t * 0.6);
        }
      } else {
        let e = this.cuePosition();
        for (let t of this.view.balls) (t.id === 0 && e) || i(t.id, t.x, t.y);
        e && i(0, e.x, e.y);
      }
      this.dim.setVisible(this.view.dimmed);
    }
    orientation(e) {
      return this.orientations.get(e) ?? me;
    }
    drawAim() {
      let t = this.guide;
      if ((t.clear(), this.replay)) {
        this.drawStroke(this.replay);
        return;
      }
      let n = this.layout,
        r = this.canAim() || this.strikeAt !== null,
        i = !r && this.view.phase === `aim` ? this.view.remoteAim : null,
        s = this.cuePosition();
      if (!s || (!r && !i)) {
        this.cue.setVisible(!1);
        return;
      }
      if (i) {
        this.placeCue(s, { x: i.dx, y: i.dy }, $);
        return;
      }
      let c = n.scale,
        l = d,
        u = { x: this.aim.dx, y: this.aim.dy },
        f = Q(n, s.x, s.y);
      if (this.view.ballInHand && this.view.canShoot) {
        t.lineStyle(Math.max(1.5, c * 0.004), 16777215, 0.75);
        let e = l * c * 1.7;
        for (let n = 0; n < 12; n += 2)
          (t.beginPath(),
            t.arc(f.x, f.y, e, (n * Math.PI) / 6, ((n + 1) * Math.PI) / 6),
            t.strokePath());
        if (this.view.isBreak) {
          let e = Q(n, o, 0),
            r = Q(n, o, a.width);
          (t.lineStyle(Math.max(1, c * 0.004), 16777215, 0.5), t.lineBetween(e.x, e.y, r.x, r.y));
        }
      }
      if (this.dragging === `place`) {
        this.cue.setVisible(!1);
        return;
      }
      if (this.strikeAt === null) {
        let e = un(
            this.view.balls.filter((e) => e.id !== 0),
            s,
            u,
          ),
          r = Q(n, e.contact.x, e.contact.y),
          i = this.view.aimGuide,
          a = i ? r : Q(n, s.x + u.x * 0.35, s.y + u.y * 0.35);
        if (
          (t.lineStyle(Math.max(1.5, c * 0.004), 16777215, 0.85),
          t.lineBetween(f.x, f.y, a.x, a.y),
          i &&
            (t.lineStyle(Math.max(1.5, c * 0.004), 16777215, 0.9),
            t.strokeCircle(r.x, r.y, l * c),
            e.ball))
        ) {
          let i = e.ball,
            a = Q(n, i.x, i.y),
            o = Q(n, i.x + i.dir.x * 0.22, i.y + i.dir.y * 0.22);
          (t.lineStyle(Math.max(1.5, c * 0.004), 16769902, 0.95),
            t.lineBetween(a.x, a.y, o.x, o.y));
          let s = Q(n, e.contact.x + i.cueDir.x * 0.12, e.contact.y + i.cueDir.y * 0.12);
          (t.lineStyle(Math.max(1, c * 0.003), 16777215, 0.5), t.lineBetween(r.x, r.y, s.x, s.y));
        }
      }
      let p = this.strikeAt !== null,
        m = p ? this.strikePower : this.view.power,
        h = m > 0 ? e(m).pull : 0,
        g = s;
      if (!p && m > bn && !R()) {
        let e = (1.5 * (((m - bn) / 0.15000000000000002) * (Math.random() * 2 - 1))) / n.scale;
        g = { x: s.x - u.y * e, y: s.y + u.x * e };
      }
      this.placeCue(g, u, $ + h);
    }
    drawStroke(e) {
      let t = e.record.shot,
        n = e.record.before.find((e) => e.id === 0),
        { back: r, hold: i, forward: a, contact: o, pull: s } = e.stroke,
        c = e.elapsed;
      if (!t || !n || c > o + _n) {
        this.cue.setVisible(!1);
        return;
      }
      let l = Math.sqrt(t.dx * t.dx + t.dy * t.dy) || 1,
        u = { x: t.dx / l, y: t.dy / l },
        d;
      ((d =
        c < r
          ? $ + s * vn(c / r)
          : c < r + i
            ? $ + s
            : c < o
              ? ($ + s) * (1 - ((c - r - i) / a) ** 2)
              : -0.035 * Math.min(1, (c - o) / 0.08)),
        this.placeCue(n, u, d));
    }
    placeCue(e, t, n) {
      let r = this.layout,
        i = d,
        a = Q(r, e.x - t.x * (i + n), e.y - t.y * (i + n)),
        o = this.art.pieces,
        s = this.textures.get(`pool-cue`).getSourceImage(),
        c = r.scale / o.cuePxPerMetre;
      this.cue
        .setVisible(!0)
        .setPosition(a.x, a.y)
        .setRotation(sn(r, -t.x, -t.y))
        .setDisplaySize(s.width * c, s.height * c);
    }
  },
  En = {
    MATCH_NOT_PLAYING: `Ván chưa bắt đầu.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật được giữa các ván.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng mới đổi được luật.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    BALLS_MOVING: `Bi đang lăn, chờ chút nhé.`,
    BAD_PLACEMENT: `Không đặt bi cái ở đó được.`,
  },
  Dn = [`idle`, `aim`, `roll`];
function On(e, t) {
  let n = [];
  for (let [i, a] of Object.entries(e ?? {})) {
    let e = r(a.seat);
    if (!e) continue;
    let o = f(a.group);
    n.push({
      seat: e,
      sessionId: i,
      name: a.name,
      avatar: a.avatar,
      group: o,
      left: o
        ? t
            .filter((e) => S(e.id) === o)
            .map((e) => e.id)
            .sort((e, t) => e - t)
        : [],
    });
  }
  return n.sort((e, t) => e.seat.localeCompare(t.seat));
}
function kn() {
  let e = k({ gameId: `pool`, rejectionText: En }),
    { state: t, send: n } = e,
    i = t?.turnSeconds ?? g.turnSeconds,
    a = t?.aimGuide ?? g.aimGuide,
    o = (0, W.useMemo)(() => ({ turnSeconds: i, aimGuide: a }), [a, i]),
    s = t?.balls ?? ``,
    l = (0, W.useMemo)(() => u(s), [s]),
    d = t?.lastShot ?? ``,
    f = (0, W.useMemo)(() => v(d), [d]),
    p = t?.players,
    { matchStatus: m, matchPlayers: h, knownPlayers: _ } = e,
    y = (0, W.useMemo)(
      () =>
        fe({
          matchStatus: m,
          players: e.players,
          matchPlayers: h,
          knownPlayers: _,
          state: { players: p },
        }).state.players,
      [_, p, h, m, e.players],
    ),
    b = (0, W.useMemo)(() => On(y, l), [l, y]),
    x = (0, W.useCallback)(
      (e, t) => n({ type: `SHOOT`, shot: e, ...(t ? { place: t } : {}) }),
      [n],
    ),
    S = (0, W.useCallback)((e) => n({ type: `UPDATE_SETTINGS`, settings: e }), [n]),
    { room: C } = e,
    w = (0, W.useCallback)((e) => C?.send(c, e), [C]),
    T = t?.aimDx ?? 1,
    E = t?.aimDy ?? 0,
    D = t?.aimPlaceX ?? -1,
    O = t?.aimPlaceY ?? -1,
    A = (0, W.useMemo)(
      () => ({ dx: T, dy: E, place: D >= 0 && O >= 0 ? { x: D, y: O } : null }),
      [T, E, D, O],
    ),
    j = r(e.localPlayer?.seat),
    M = r(t?.turnSeat),
    N = Dn.find((e) => e === t?.phase) ?? `idle`,
    P = e.matchStatus === `playing`,
    F = b.find((e) => e.seat === j) ?? null;
  return {
    ...e,
    settings: o,
    balls: l,
    lastShot: f,
    poolPlayers: b,
    phase: N,
    mySeat: j,
    myGroup: F?.group ?? null,
    turnSeat: M,
    turnName: b.find((e) => e.seat === M)?.name ?? null,
    isMyTurn: P && j !== null && j === M && N === `aim`,
    ballInHand: t?.ballInHand ?? !1,
    isBreak: t?.isBreak ?? !1,
    winner: r(t?.winner),
    secondsLeft: t && t.secondsLeft >= 0 ? t.secondsLeft : null,
    liveAim: A,
    shoot: x,
    sendAim: w,
    updateSettings: S,
  };
}
var An = 1500,
  jn = [{ id: 0, ...n }, ...m([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])],
  Mn = { solids: `Bi trơn`, stripes: `Bi sọc` };
function Nn(e) {
  return N({
    session: e,
    seats: e.poolPlayers.map((e) => e.seat),
    winner: e.winner,
    mySeat: e.mySeat,
    detail: (t) => {
      let n = e.poolPlayers.find((e) => e.seat === t)?.group;
      return n ? Mn[n] : ``;
    },
  });
}
var Pn = 50,
  Fn = 0.03,
  In = {
    "no-contact": `bi cái không chạm bi nào`,
    "wrong-ball": `chạm sai bi trước`,
    "no-rail": `không bi nào chạm băng`,
    scratch: `bi cái rơi lỗ`,
    timeout: `hết giờ`,
  };
function Ln(e) {
  return e.phase === `roll`
    ? `Bi đang lăn…`
    : e.isMyTurn
      ? e.ballInHand
        ? `Tới lượt bạn: đặt bi cái rồi đánh`
        : `Tới lượt bạn`
      : `Lượt của ${e.turnName ?? `-`}`;
}
function Rn(e) {
  if (e.matchStatus !== `playing` || e.phase !== `aim`) return null;
  let t = e.lastShot,
    n = `${e.matchStartedAt ?? 0}:${t?.seq ?? 0}`,
    r = t?.foul ? `Phạm lỗi: ${In[t.foul]}` : null;
  if (e.isMyTurn) {
    if (e.isBreak)
      return {
        key: n,
        text: `Phá bi!
Kéo bi cái để đặt sau vạch`,
        tone: `info`,
      };
    if (e.ballInHand)
      return {
        key: n,
        text: `${r ? `${r}\n` : ``}Bạn được đặt bi tự do`,
        tone: r ? `warn` : `info`,
      };
  }
  return r
    ? { key: n, text: `${r}\n${e.turnName ?? `Đối thủ`} được đặt bi tự do`, tone: `warn` }
    : null;
}
function zn({ player: e, onHome: t }) {
  let n = kn(),
    r = xt(n),
    {
      showResult: i,
      showLobby: a,
      peeking: o,
      covered: c,
      dismissResult: l,
      peek: u,
      showResultAgain: d,
    } = oe(n, { delayMs: An }),
    f = n.matchStatus === `playing`,
    p = n.matchStatus === `won` || n.matchStatus === `draw`,
    m = f || (p && !a),
    h = (0, W.useMemo)(
      () =>
        m
          ? fe(n)
          : {
              ...n,
              poolPlayers: On(n.state?.players, []).map((e) => ({ ...e, group: null, left: [] })),
            },
      [m, n],
    ),
    g = f && n.isMyTurn,
    { insets: _, topRef: v, bottomRef: S } = ae(),
    w = kt(),
    k = M(`pool`, `board`, x, n.art),
    A = M(`pool`, `pieces`, b, n.art),
    j = (0, W.useMemo)(() => ({ board: k, pieces: A }), [k, A]),
    N = (0, W.useCallback)((e) => new Tn(e, j), [j]),
    P = Ae(A),
    [F, ee] = (0, W.useState)(0),
    [I, L] = (0, W.useState)({ side: 0, height: 0 }),
    [R, z] = (0, W.useState)(g);
  g !== R && (z(g), g && L({ side: 0, height: 0 }));
  let [te, ne] = (0, W.useState)(0),
    B = (0, W.useRef)({ dx: 1, dy: 0, place: null }),
    { shoot: se } = n,
    ce = (0, W.useCallback)(
      (e) => {
        if (e < Fn || !n.isMyTurn) {
          ee(0);
          return;
        }
        let { dx: t, dy: r, place: i } = B.current;
        (se(s({ dx: t, dy: r, power: e, side: I.side, height: I.height }), i ?? void 0),
          ne((e) => e + 1),
          ee(0),
          L({ side: 0, height: 0 }));
      },
      [n.isMyTurn, se, I.height, I.side],
    ),
    V = Rn(n),
    H = V?.key,
    le = V?.text,
    ue = V?.tone,
    de = (0, W.useMemo)(() => (H && le && ue ? { key: H, text: le, tone: ue } : null), [H, le, ue]),
    pe = (0, W.useMemo)(
      () => ({
        balls: m ? n.balls : jn,
        lastShot: m ? n.lastShot : null,
        phase: m ? n.phase : `idle`,
        canShoot: n.isMyTurn,
        ballInHand: !m || n.ballInHand,
        isBreak: !m || n.isBreak,
        aimGuide: n.settings.aimGuide,
        insets: _,
        dimmed: c,
        strikeSeq: te,
        notice: de,
        remoteAim: f && !n.isMyTurn && n.phase === `aim` ? n.liveAim : null,
        power: F,
        mySeat: n.mySeat,
      }),
      [
        de,
        m,
        f,
        n.liveAim,
        F,
        n.mySeat,
        c,
        _,
        n.ballInHand,
        n.balls,
        n.isBreak,
        n.isMyTurn,
        n.lastShot,
        n.phase,
        n.settings.aimGuide,
        te,
      ],
    ),
    { isMyTurn: U, sendAim: me } = n,
    he = (0, W.useRef)(``),
    G = (0, W.useRef)(null),
    ge = (0, W.useCallback)(() => {
      G.current = null;
      let { dx: e, dy: t, place: n } = B.current,
        r = `${e.toFixed(4)},${t.toFixed(4)},${n ? `${n.x},${n.y}` : ``}`;
      r !== he.current && ((he.current = r), me({ dx: e, dy: t, place: n }));
    }, [me]),
    K = (0, W.useCallback)(() => {
      G.current === null && (G.current = window.setTimeout(ge, Pn));
    }, [ge]);
  ((0, W.useEffect)(() => {
    U && ((he.current = ``), K());
  }, [U, K]),
    (0, W.useEffect)(
      () => () => {
        G.current !== null && window.clearTimeout(G.current);
      },
      [],
    ));
  let _e = (0, W.useRef)(U);
  (0, W.useEffect)(() => {
    _e.current = U;
  }, [U]);
  let ve = (0, W.useMemo)(
    () => ({
      onAim: (e, t) => {
        ((B.current = { dx: e.dx, dy: e.dy, place: t }), _e.current && K());
      },
      onShotStart: r.onShotStart,
      onImpact: r.onImpact,
    }),
    [K, r.onImpact, r.onShotStart],
  );
  return (0, q.jsx)(E, {
    dockRoomButtons: !0,
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    playStatus: Ln(n),
    settings: (0, q.jsx)(y, { session: n }),
    canvas: (0, q.jsxs)(`div`, {
      className: `pool-theme pl-stage`,
      style: { "--app-sheet-bottom": `${_.bottom}px` },
      children: [
        (0, q.jsx)(ie, {
          createScene: N,
          handlers: ve,
          view: pe,
          size: dn,
          pixelArt: !1,
          className: `pl-canvas`,
          label: `Bàn bi-a`,
        }),
        (0, q.jsxs)(`div`, {
          className: `pl-overlays`,
          children: [
            (0, q.jsxs)(`div`, {
              ref: v,
              className: `pl-top${w ? ` pl-top--pair` : ``}${c ? ` is-dimmed` : ``}`,
              children: [
                (0, q.jsx)(St, { session: h, icons: P, part: `top` }),
                w && (0, q.jsx)(St, { session: h, icons: P, part: `bottom` }),
              ],
            }),
            i && (0, q.jsx)(T, { result: Nn(n), onNext: l, onViewBoard: u }),
            a && (0, q.jsx)(re, { session: n }),
            (0, q.jsxs)(`div`, {
              ref: S,
              className: `pl-bottom`,
              children: [
                !w &&
                  (0, q.jsx)(`div`, {
                    className: `pl-seat${c ? ` is-dimmed` : ``}`,
                    children: (0, q.jsx)(St, { session: h, icons: P, part: `bottom` }),
                  }),
                (0, q.jsxs)(`div`, {
                  className: `pl-controls`,
                  children: [
                    o && (0, q.jsx)(D, { className: `lobby-btn lobby-btn--primary`, onClick: d }),
                    n.isSpectator
                      ? (0, q.jsx)(O, { session: n })
                      : (0, q.jsxs)(q.Fragment, {
                          children: [
                            (0, q.jsx)(ze, { spin: I, onChange: L, disabled: !g }),
                            (0, q.jsx)(Ve, { power: F, onPower: ee, onRelease: ce, disabled: !g }),
                          ],
                        }),
                    (0, q.jsx)(C, {}),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
export { zn as default };
