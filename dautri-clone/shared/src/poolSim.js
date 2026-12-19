// Pure deterministic 2D Billiards Physics Engine (extracted 1:1 from dist-BHXiPZMe.js:1611-1935)
var T = { length: 2.54, width: 1.27 },
  oi = 0.028575,
  si = 9.81,
  ci = T.length / 4,
  li = { x: T.length / 4, y: T.width / 2 },
  ui = { x: (T.length * 3) / 4, y: T.width / 2 },
  di = 0.084,
  fi = 0.068,
  pi = [
    { x: -0.018, y: -0.018, r: 0.058 },
    { x: T.length / 2, y: -0.034, r: 0.052 },
    { x: T.length + 0.018, y: -0.018, r: 0.058 },
    { x: -0.018, y: T.width + 0.018, r: 0.058 },
    { x: T.length / 2, y: T.width + 0.034, r: 0.052 },
    { x: T.length + 0.018, y: T.width + 0.018, r: 0.058 },
  ];
function mi() {
  let e = T.length,
    t = T.width,
    n = di,
    r = fi,
    i = 0.04,
    a = [],
    o = (e, t, n, r) => a.push({ ax: e, ay: t, bx: n, by: r });
  (o(n, 0, e / 2 - r, 0),
    o(e / 2 + r, 0, e - n, 0),
    o(n, t, e / 2 - r, t),
    o(e / 2 + r, t, e - n, t),
    o(0, n, 0, t - n),
    o(e, n, e, t - n));
  let s = 0.03535533905932738;
  (o(n, 0, 0.04864466094067262, -0.03535533905932738),
    o(0, n, -0.03535533905932738, 0.04864466094067262),
    o(e - n, 0, e - n + s, -0.03535533905932738),
    o(e, n, e + s, 0.04864466094067262),
    o(n, t, 0.04864466094067262, t + s),
    o(0, t - n, -0.03535533905932738, t - n + s),
    o(e - n, t, e - n + s, t + s),
    o(e, t - n, e + s, t - n + s));
  let c = i * 0.34,
    l = i * 0.94;
  return (
    o(e / 2 - r, 0, e / 2 - r + c, -0.0376),
    o(e / 2 + r, 0, e / 2 + r - c, -0.0376),
    o(e / 2 - r, t, e / 2 - r + c, t + l),
    o(e / 2 + r, t, e / 2 + r - c, t + l),
    a
  );
}
var hi = mi(),
  E = 1 / 1e3,
  gi = 30,
  _i = 0.2,
  vi = 0.012,
  yi = 0.022,
  bi = 0.78,
  xi = 0.22,
  Si = 0.5,
  Ci = { min: 0.4, max: 8 },
  wi = class {
    balls;
    time = 0;
    done = !1;
    events = [];
    summary = { firstContact: null, railAfterContact: !1, potted: [], cushionedBalls: 0 };
    cushioned = new Set();
    static STEP = E;
    constructor(e, t) {
      this.balls = e.map(({ id: e, x: t, y: n }) => ({
        id: e,
        x: t,
        y: n,
        vx: 0,
        vy: 0,
        wx: 0,
        wy: 0,
        wz: 0,
        potted: !1,
        pocket: -1,
      }));
      let n = this.balls.find((e) => e.id === 0);
      if (!n) {
        this.done = !0;
        return;
      }
      let r = Math.sqrt(t.dx * t.dx + t.dy * t.dy);
      if (r < 1e-9) {
        this.done = !0;
        return;
      }
      let i = t.dx / r,
        a = t.dy / r,
        o = Ci.min + Ei(t.power) * (Ci.max - Ci.min);
      ((n.vx = i * o), (n.vy = a * o));
      let s = (2.5 * Di(t.height) * Si * o) / oi;
      ((n.wx = -a * s), (n.wy = i * s), (n.wz = (-2.5 * Di(t.side) * Si * o) / oi));
    }
    step() {
      if (!this.done) {
        for (let e of this.balls) e.potted || this.move(e);
        this.collideBalls();
        for (let e of this.balls) e.potted || this.collideCushions(e);
        for (let e of this.balls) e.potted || this.checkPocket(e);
        if (((this.time += E), this.balls.every((e) => e.potted || Ti(e)) || this.time >= gi)) {
          for (let e of this.balls) ((e.vx = 0), (e.vy = 0), (e.wx = 0), (e.wy = 0), (e.wz = 0));
          ((this.summary.cushionedBalls = this.cushioned.size), (this.done = !0));
        }
      }
    }
    finish() {
      for (; !this.done;) this.step();
    }
    onTable() {
      return this.balls.filter((e) => !e.potted).map((e) => ({ id: e.id, x: Oi(e.x), y: Oi(e.y) }));
    }
    move(e) {
      let t = oi,
        n = e.vx - t * e.wy,
        r = e.vy + t * e.wx,
        i = Math.sqrt(n * n + r * r);
      if (i > 3.5 * _i * si * E) {
        let a = (-0.2 * si * n) / i,
          o = (-0.2 * si * r) / i;
        ((e.vx += a * E),
          (e.vy += o * E),
          (e.wx += ((2.5 * o) / t) * E),
          (e.wy -= ((2.5 * a) / t) * E));
      } else {
        let n = Math.sqrt(e.vx * e.vx + e.vy * e.vy),
          r = vi * si * E;
        (n <= r ? ((e.vx = 0), (e.vy = 0)) : ((e.vx -= (e.vx / n) * r), (e.vy -= (e.vy / n) * r)),
          (e.wx = -e.vy / t),
          (e.wy = e.vx / t));
      }
      let a = ((2.5 * yi * si) / t) * E;
      ((e.wz = e.wz > a ? e.wz - a : e.wz < -0.018881889763779525 ? e.wz + a : 0),
        (e.x += e.vx * E),
        (e.y += e.vy * E));
    }
    collideBalls() {
      let e = this.balls,
        t = 2 * oi;
      for (let n = 0; n < e.length; n++) {
        let r = e[n];
        if (!r.potted)
          for (let i = n + 1; i < e.length; i++) {
            let n = e[i];
            if (n.potted) continue;
            let a = n.x - r.x,
              o = n.y - r.y,
              s = a * a + o * o;
            if (s >= t * t || s < 1e-18) continue;
            let c = Math.sqrt(s),
              l = a / c,
              u = o / c,
              d = (t - c) / 2;
            ((r.x -= l * d), (r.y -= u * d), (n.x += l * d), (n.y += u * d));
            let f = (r.vx - n.vx) * l + (r.vy - n.vy) * u;
            if (f <= 0) continue;
            let p = (1.94 / 2) * f;
            ((r.vx -= l * p),
              (r.vy -= u * p),
              (n.vx += l * p),
              (n.vy += u * p),
              this.events.push({ kind: `ball`, a: r.id, b: n.id, speed: f }),
              this.summary.firstContact === null &&
                (r.id === 0 || n.id === 0) &&
                (this.summary.firstContact = r.id === 0 ? n.id : r.id));
          }
      }
    }
    collideCushions(e) {
      let t = oi;
      for (let n of hi) {
        let r = n.bx - n.ax,
          i = n.by - n.ay,
          a = r * r + i * i,
          o = ((e.x - n.ax) * r + (e.y - n.ay) * i) / a;
        o = o < 0 ? 0 : o > 1 ? 1 : o;
        let s = n.ax + r * o,
          c = n.ay + i * o,
          l = e.x - s,
          u = e.y - c,
          d = l * l + u * u;
        if (d >= t * t || d < 1e-18) continue;
        let f = Math.sqrt(d),
          p = l / f,
          m = u / f;
        ((e.x += p * (t - f)), (e.y += m * (t - f)));
        let h = e.vx * p + e.vy * m;
        if (h >= 0) continue;
        let ee = Math.hypot(e.vx, e.vy),
          g = { x: e.vx / ee, y: e.vy / ee },
          te = -m,
          ne = p,
          re = e.vx * te + e.vy * ne,
          ie = re + xi * (t * e.wz - re),
          _ = -h * bi;
        ((e.vx = p * _ + te * ie),
          (e.vy = m * _ + ne * ie),
          (e.wz *= 0.6),
          this.events.push({ kind: `cushion`, ball: e.id, speed: -h, direction: g }),
          this.summary.firstContact !== null && (this.summary.railAfterContact = !0),
          e.id !== 0 && this.cushioned.add(e.id));
      }
    }
    checkPocket(e) {
      for (let t = 0; t < pi.length; t++) {
        let n = pi[t],
          r = e.x - n.x,
          i = e.y - n.y;
        if (r * r + i * i < n.r * n.r) {
          this.pot(e, t);
          return;
        }
      }
      let t = 0.09;
      if (e.x < -0.09 || e.y < -0.09 || e.x > T.length + t || e.y > T.width + t) {
        let t = 0,
          n = 1 / 0;
        (pi.forEach((r, i) => {
          let a = (e.x - r.x) * (e.x - r.x) + (e.y - r.y) * (e.y - r.y);
          a < n && ((n = a), (t = i));
        }),
          this.pot(e, t));
      }
    }
    pot(e, t) {
      ((e.potted = !0),
        (e.pocket = t),
        (e.vx = 0),
        (e.vy = 0),
        this.summary.potted.push(e.id),
        this.events.push({ kind: `pocket`, ball: e.id, pocket: t }));
    }
  };
function Ti(e) {
  return e.vx * e.vx + e.vy * e.vy < 1e-8 && Math.abs(e.wz) < 0.5;
}
function Ei(e) {
  return e < 0 ? 0 : e > 1 ? 1 : e;
}
function Di(e) {
  return e < -1 ? -1 : e > 1 ? 1 : e;
}
function Oi(e) {
  return Math.round(e * 1e5) / 1e5;
}
function ki(e) {
  let t = [];
  for (let e = 0; e < 5; e++)
    for (let n = 0; n <= e; n++)
      t.push({ x: ui.x + e * 0.04966655690703755, y: ui.y + (n - e / 2) * 0.05735 });
  let n = e.filter((e) => e !== 8),
    r = n.find((e) => e < 8),
    i = n.find((e) => e > 8),
    a = n.filter((e) => e !== r && e !== i),
    o = [],
    s = 0;
  for (let e = 0; e < 15; e++)
    e === 4 ? o.push(8) : e === 10 ? o.push(r) : e === 14 ? o.push(i) : o.push(a[s++]);
  return t.map((e, t) => ({ id: o[t], x: Oi(e.x), y: Oi(e.y) }));
}
var Ai = [`1`, `2`];
function ji(e) {
  return Ai.find((t) => t === e) ?? null;
}
var Mi = [0, 30, 45, 60],
  Ni = { turnSeconds: 45, aimGuide: !0 };
function Pi(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Mi.includes(t.turnSeconds) && typeof t.aimGuide == `boolean`;
}
var Fi = (e) => typeof e == `number` && Number.isFinite(e),
  Ii = (e, t, n) => Math.min(n, Math.max(t, e)),
  Li = (e, t) => Math.round(e / t) * t;
function Ri(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Fi(t.dx) && Fi(t.dy) && Fi(t.power) && Fi(t.side) && Fi(t.height);
}
function zi(e) {
  return {
    dx: Li(Ii(e.dx, -1, 1), 1e-5),
    dy: Li(Ii(e.dy, -1, 1), 1e-5),
    power: Li(Ii(e.power, 0, 1), 0.001),
    side: Li(Ii(e.side, -1, 1), 0.01),
    height: Li(Ii(e.height, -1, 1), 0.01),
  };
}
function Bi(e) {
  return { x: Li(e.x, 1e-4), y: Li(e.y, 1e-4) };
}
function Vi(e, t, n) {
  let r = oi;
  return e.x < r || e.y < r || e.x > T.length - r || e.y > T.width - r || (n && e.x > ci)
    ? !1
    : t.every((t) => t.id === 0 || (t.x - e.x) ** 2 + (t.y - e.y) ** 2 >= (2 * r) ** 2);
}
var Hi = `pool:aim`;
function Ui(e) {
  let t = 0.16 - 0.1 * Math.max(0, Math.min(1, e));
  return {
    back: 0.3,
    hold: 0.08,
    forward: t,
    contact: 0.38 + t,
    pull: 0.04 + 0.24 * Math.max(0, Math.min(1, e)),
  };
}
Ui(0).contact + 0.15;
function Wi(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Number.isInteger(t.id) && Fi(t.x) && Fi(t.y);
}
function Gi(e) {
  try {
    let t = JSON.parse(e);
    return Array.isArray(t) && t.every(Wi) ? t : [];
  } catch {
    return [];
  }
}
export {
  T as POOL_TABLE,
  oi as BALL_RADIUS,
  ci as KITCHEN_X,
  li as CUE_DEFAULT_POS,
  wi as PoolSim,
  ki as createRackBalls,
  zi as clampPoolShot,
  Ri as isValidPoolShot,
  Bi as roundPlace,
  Vi as isValidCuePlacement,
  Gi as parsePoolBalls,
};
