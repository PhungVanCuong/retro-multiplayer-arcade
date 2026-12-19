// Pure deterministic 3D Bowling & Lane Oil Physics Engine (extracted 1:1 from dist-BHXiPZMe.js:680-1304)
var wt = 0.527,
  Tt = 0.5,
  Et = (2 * wt) / 20,
  Dt = { full: 11.7, end: 13.7 },
  Ot = { width: 0.21, edge: 0.45 },
  kt = 0.025,
  At = 0.3,
  jt = 0.3,
  Mt = 1295;
function Nt() {
  let e = new Float64Array(640);
  for (let t = 0; t < 32; t++) {
    let n = (t + 0.5) * Tt,
      r = n <= Dt.full ? 1 : n >= Dt.end ? 0 : (Dt.end - n) / (Dt.end - Dt.full);
    for (let n = 0; n < 20; n++) {
      let i = Math.abs(-0.527 + (n + 0.5) * Et),
        a = 1 - Math.max(0, (i - Ot.width) / (wt - Ot.width)) * (1 - Ot.edge);
      e[t * 20 + n] = Vt(r * a);
    }
  }
  return e;
}
function Pt(e) {
  let t = ``;
  for (let n of e)
    t += Math.round(Bt(n) * Mt)
      .toString(36)
      .padStart(2, `0`);
  return t;
}
function Ft(e) {
  if (e.length !== 1280 || !/^[0-9a-z]+$/.test(e)) return null;
  let t = new Float64Array(640);
  for (let n = 0; n < t.length; n++) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 36) / Mt;
  return t;
}
var It = Pt(Nt());
function Lt(e, t) {
  if (t < 0 || t >= 16) return null;
  let n = Math.min(19, Math.max(0, (e + wt) / Et - 0.5)),
    r = Math.floor(n);
  return { left: r, right: Math.min(19, r + 1), weight: n - r, row: Math.floor(t / Tt) };
}
function Rt(e, t, n) {
  if (n < 0 || n >= 16) return 0;
  let r = Math.min(31, Math.max(0, n / Tt - 0.5)),
    i = Math.floor(r),
    a = Math.min(31, i + 1),
    o = r - i,
    s = Lt(t, n),
    c = (t) => e[t * 20 + s.left] * (1 - s.weight) + e[t * 20 + s.right] * s.weight;
  return c(i) * (1 - o) + c(a) * o;
}
function zt(e, t, n, r, i) {
  let a = Lt(t, n);
  if (!a) return i;
  let o = 0,
    s = i * Math.min(1, jt * r);
  for (let [t, n] of [
    [a.left, 1 - a.weight],
    [a.right, a.weight],
  ]) {
    if (n <= 0) continue;
    let i = a.row * 20 + t,
      c = e[i],
      l = c * Math.min(1, kt * r) * n;
    ((e[i] = Math.min(1, c - l + s * n)), (o += l));
  }
  return i - s + o * At;
}
function Bt(e) {
  return Math.min(1, Math.max(0, e));
}
function Vt(e) {
  return Math.round(Bt(e) * Mt) / Mt;
}
var Ht = 9.81,
  x = {
    halfWidth: 0.527,
    gutterWidth: 0.235,
    headPin: 18.29,
    pitStart: 19.29,
    pitEnd: 20.14,
    arrows: 4.6,
  },
  Ut = 0.108,
  Wt = 7,
  Gt = 0.3,
  Kt = 0.381,
  qt = 0.3048,
  Jt = qt * 0.8660254037844386,
  Yt = 1.55,
  S = 0.145,
  Xt = Yt * 0.0125,
  Zt = Yt * 0.0013,
  Qt = [
    { h: 0, r: 0.026 },
    { h: 0.04, r: 0.046 },
    { h: 0.114, r: 0.0605 },
    { h: 0.19, r: 0.048 },
    { h: 0.254, r: 0.0228 },
    { h: 0.343, r: 0.032 },
    { h: 0.381, r: 0.01 },
  ],
  $t = [
    { h: 0.035, r: 0.035 },
    { h: 0.08, r: 0.056 },
    { h: 0.12, r: 0.0605 },
    { h: 0.165, r: 0.054 },
    { h: 0.21, r: 0.04 },
    { h: 0.255, r: 0.026 },
    { h: 0.3, r: 0.03 },
    { h: 0.345, r: 0.032 },
  ],
  en = 0.004,
  tn = 0.27,
  C = 1 / 240,
  nn = 14,
  rn = 0.35,
  an = 0.15,
  on = 2.2,
  sn = 0.5,
  cn = 3.5,
  ln = 0.03,
  un = 20,
  dn = {
    ball: { e: 0.6, mu: 0.18 },
    pin: { e: 0.5, mu: 0.3 },
    deck: { e: 0.2, mu: 0.25 },
    wall: { e: 0.5, mu: 0.2 },
  },
  fn = 8,
  pn = 0.001,
  mn = 0.4,
  hn = 1.2,
  gn = 0.4,
  _n = 90,
  vn = 0.978,
  yn = 0.2,
  bn = [
    { id: 1, x: 0, y: x.headPin },
    { id: 2, x: -0.5 * qt, y: x.headPin + Jt },
    { id: 3, x: 0.5 * qt, y: x.headPin + Jt },
    { id: 4, x: -0.3048, y: x.headPin + 2 * Jt },
    { id: 5, x: 0, y: x.headPin + 2 * Jt },
    { id: 6, x: qt, y: x.headPin + 2 * Jt },
    { id: 7, x: -1.5 * qt, y: x.headPin + 3 * Jt },
    { id: 8, x: -0.5 * qt, y: x.headPin + 3 * Jt },
    { id: 9, x: 0.5 * qt, y: x.headPin + 3 * Jt },
    { id: 10, x: 1.5 * qt, y: x.headPin + 3 * Jt },
  ],
  xn = class {
    ball;
    pins;
    time = 0;
    done = !1;
    decidedAt = 0;
    upright = 0;
    events = [];
    oil;
    restFor = 0;
    carriedOil = 0;
    constructor({ shot: e, pins: t, oil: n }) {
      this.oil = (n === void 0 ? null : Ft(n)) ?? Nt();
      let r = e.speed / Math.sqrt(1 + e.aim * e.aim),
        i = r / e.speed,
        a = e.aim * i,
        o = e.spin * on,
        s = sn * e.speed;
      this.ball = {
        x: e.x,
        y: Gt,
        vx: r * e.aim,
        vy: r,
        slip: i * o - a * s,
        skid: -a * o - i * s,
        topSpin: -e.spin * un,
        rolled: 0,
        inGutter: !1,
        inPit: !1,
      };
      let c = Sn(e);
      this.pins = t.map((e) => ({
        id: e.id,
        px: e.x + (c() - 0.5) * 2 * en,
        py: e.y + (c() - 0.5) * 2 * en,
        pz: S,
        vx: 0,
        vy: 0,
        vz: 0,
        ax: 0,
        ay: 0,
        az: 1,
        wx: 0,
        wy: 0,
        wz: 0,
        out: !1,
      }));
    }
    static STEP = C;
    step() {
      if (this.done) return;
      this.moveBall();
      let e = this.pins.filter((e) => !e.out);
      for (let t of e) t.vz -= Ht * C;
      let t = this.findContacts(e);
      this.solve(t);
      for (let n of e) Ln(n, t);
      Rn(t, this.ball);
      for (let e of this.pins) this.leavePlay(e);
      this.time += C;
      let n = this.standingCount();
      (n !== this.upright || !this.ball.inPit) &&
        ((this.upright = n), (this.decidedAt = this.time));
      let r = this.ball.inPit && this.pins.every(Vn);
      ((this.restFor = r ? this.restFor + C : 0),
        (this.restFor >= rn || this.time >= nn) && (this.done = !0));
    }
    finish() {
      for (; !this.done;) this.step();
    }
    oilAfter() {
      return Pt(this.oil);
    }
    standingCount() {
      let e = 0;
      for (let t of this.pins) !t.out && t.az > vn && e++;
      return e;
    }
    standing() {
      return this.pins
        .filter((e) => !e.out && e.az > vn)
        .map((e) => {
          let t = Hn(e);
          return { id: e.id, x: zn(t.x), y: zn(t.y) };
        });
    }
    moveBall() {
      let e = this.ball;
      if (e.inPit) ((e.vx *= 0.9), (e.vy = e.y < x.pitEnd - 0.108 ? Math.max(e.vy * 0.98, 1) : 0));
      else if (e.inGutter)
        e.vx = ((e.x < 0 ? -1 : 1) * (x.halfWidth + x.gutterWidth / 2) - e.x) * 8;
      else {
        let t = an - 0.13 * Rt(this.oil, e.x, e.y),
          n = Math.sqrt(e.slip * e.slip + e.skid * e.skid);
        if (n > 1e-9) {
          let r = Math.min(n / cn, t * Ht * C),
            i = e.slip / n,
            a = e.skid / n;
          ((e.vx += i * r), (e.vy += a * r), (e.slip -= i * r * cn), (e.skid -= a * r * cn));
        }
        e.vy = Math.max(0.5, e.vy - ln * C);
      }
      ((e.x += e.vx * C), (e.y += e.vy * C));
      let t = Math.sqrt(e.vx * e.vx + e.vy * e.vy) * C;
      ((e.rolled += t),
        !e.inPit && !e.inGutter && (this.carriedOil = zt(this.oil, e.x, e.y, t, this.carriedOil)),
        !e.inPit &&
          !e.inGutter &&
          (e.x > x.halfWidth || e.x < -x.halfWidth) &&
          ((e.inGutter = !0), (e.slip = 0), (e.skid = 0)),
        !e.inPit && e.y > x.pitStart && (e.inPit = !0));
    }
    findContacts(e) {
      let t = [],
        n = this.ball,
        r = !n.inGutter && !n.inPit,
        i = x.halfWidth + x.gutterWidth;
      for (let a of e) {
        let e = { x: a.az * a.ax, y: a.az * a.ay, z: a.az * a.az - 1 },
          o = Math.sqrt(e.x * e.x + e.y * e.y + e.z * e.z),
          s = o > 1e-9 ? 1 / o : 0;
        for (let { h: n, r } of Qt) {
          let i = n - S,
            o = { x: a.ax * i + e.x * s * r, y: a.ay * i + e.y * s * r, z: a.az * i + e.z * s * r },
            c = a.pz + o.z;
          c < pn && t.push(Tn(null, a, Cn, o, wn, -c, dn.deck.mu, `deck`));
        }
        for (let { h: e, r: n } of $t) {
          let r = e - S,
            o = a.px + a.ax * r,
            s = o < 0 ? -1 : 1,
            c = o * s + n - i;
          if (c > 0) {
            let e = { x: -s, y: 0, z: 0 },
              i = { x: a.ax * r + s * n, y: a.ay * r, z: a.az * r };
            t.push(Tn(null, a, Cn, i, e, c, dn.wall.mu, `wall`));
          }
        }
        if (r) {
          let e = a.px - n.x,
            r = a.py - n.y,
            i = 0.378;
          if (e * e + r * r < i * i) {
            let e = En({ x: n.x, y: n.y, z: Ut }, null, a);
            e && t.push(Tn(`ball`, a, e.ra, e.rb, e.n, e.depth, dn.ball.mu, `ball-pin`));
          }
        }
      }
      for (let n = 0; n < e.length; n++) {
        let r = e[n];
        for (let i = n + 1; i < e.length; i++) {
          let n = e[i],
            a = n.px - r.px,
            o = n.py - r.py,
            s = n.pz - r.pz;
          if (a * a + o * o + s * s >= 4 * tn * tn) continue;
          let c = En(null, r, n);
          c && t.push(Tn(r, n, c.ra, c.rb, c.n, c.depth, dn.pin.mu, `pin-pin`));
        }
      }
      for (let e of t) {
        let t = Dn(Mn(e, n), e.n),
          r =
            e.kind === `ball-pin`
              ? dn.ball.e
              : e.kind === `pin-pin`
                ? dn.pin.e
                : e.kind === `wall`
                  ? dn.wall.e
                  : dn.deck.e;
        e.target = t < -0.3 ? -r * t : 0;
      }
      return t;
    }
    solve(e) {
      let t = this.ball;
      for (let n = 0; n < fn; n++)
        for (let n of e) {
          let e = Mn(n, t),
            r = Dn(e, n.n),
            i = Nn(n, n.n),
            a = (n.target - r) / i,
            o = Math.max(0, n.jn + a);
          ((a = o - n.jn), (n.jn = o));
          let s = { x: e.x - r * n.n.x, y: e.y - r * n.n.y, z: e.z - r * n.n.z },
            c = Math.sqrt(Dn(s, s)),
            l = n.jt;
          if (c > 1e-9) {
            let e = { x: s.x / c, y: s.y / c, z: s.z / c },
              t = c / Nn(n, e);
            l = { x: n.jt.x - e.x * t, y: n.jt.y - e.y * t, z: n.jt.z - e.z * t };
            let r = Math.sqrt(Dn(l, l)),
              i = n.mu * n.jn;
            if (r > i) {
              let e = i / r;
              l = { x: l.x * e, y: l.y * e, z: l.z * e };
            }
          }
          let u = {
            x: n.n.x * a + l.x - n.jt.x,
            y: n.n.y * a + l.y - n.jt.y,
            z: n.n.z * a + l.z - n.jt.z,
          };
          ((n.jt = l), Fn(n, u, t));
        }
      for (let t of e)
        t.kind === `deck` ||
          t.target <= 0 ||
          t.jn <= 0.05 ||
          this.events.push({ kind: t.kind, strength: t.jn, x: t.b.px, y: t.b.py });
    }
    leavePlay(e) {
      let t = e.px < 0 ? -1 : 1,
        n = x.halfWidth + x.gutterWidth;
      if (!e.out) {
        if (!(e.px * t > x.halfWidth + 0.02 && e.pz < yn) && e.py <= x.pitStart) return;
        e.out = !0;
        let n = e.ax,
          r = e.ay,
          i = Math.sqrt(n * n + r * r);
        (i < 1e-6 && ((n = 0), (r = 1), (i = 1)),
          (e.ax = n / i),
          (e.ay = r / i),
          (e.az = 0),
          (e.pz = 0.06),
          (e.vz = 0),
          (e.wx = 0),
          (e.wy = 0),
          (e.wz = 0));
      }
      (e.py < x.pitStart
        ? ((e.px = t * Math.min(n - 0.04, Math.max(x.halfWidth + 0.06, e.px * t))),
          (e.vx = 0),
          (e.vy = Bn(e.vy, 0.2 * Ht * C)))
        : ((e.vx *= 1 - 4 * C), (e.vy *= 1 - 4 * C)),
        (e.px += e.vx * C),
        (e.py += e.vy * C),
        e.py > x.pitEnd - 0.05 &&
          ((e.py = x.pitEnd - 0.05), e.vy > 0 && (e.vy = -e.vy * dn.wall.e)));
    }
  };
function Sn(e) {
  let t = 2654435769;
  for (let n of [e.x, e.speed, e.aim, e.spin])
    t = Math.imul(t ^ Math.round(n * 1e4), 2246822507) ^ (t >>> 13);
  return () => ((t ^= t << 13), (t ^= t >>> 17), (t ^= t << 5), (t >>> 0) / 4294967296);
}
var Cn = { x: 0, y: 0, z: 0 },
  wn = { x: 0, y: 0, z: 1 };
function Tn(e, t, n, r, i, a, o, s) {
  return { a: e, b: t, ra: n, rb: r, n: i, depth: a, mu: o, target: 0, jn: 0, jt: Cn, kind: s };
}
function En(e, t, n) {
  let r = null,
    i = t ? $t : [{ h: 0, r: Ut }];
  for (let a of i) {
    let i = t ? { x: t.ax * (a.h - S), y: t.ay * (a.h - S), z: t.az * (a.h - S) } : Cn,
      o = (t ? t.px : e.x) + i.x,
      s = (t ? t.py : e.y) + i.y,
      c = (t ? t.pz : e.z) + i.z;
    for (let e of $t) {
      let t = e.h - S,
        l = { x: n.ax * t, y: n.ay * t, z: n.az * t },
        u = n.px + l.x - o,
        d = n.py + l.y - s,
        f = n.pz + l.z - c,
        p = a.r + e.r,
        m = u * u + d * d + f * f;
      if (m >= p * p) continue;
      let h = Math.sqrt(m),
        ee = p - h;
      if (r && ee <= r.depth) continue;
      let g = h > 1e-9 ? { x: u / h, y: d / h, z: f / h } : { x: 0, y: 1, z: 0 };
      r = {
        ra: { x: i.x + g.x * a.r, y: i.y + g.y * a.r, z: i.z + g.z * a.r },
        rb: { x: l.x - g.x * e.r, y: l.y - g.y * e.r, z: l.z - g.z * e.r },
        n: g,
        depth: ee,
      };
    }
  }
  return r;
}
function Dn(e, t) {
  return e.x * t.x + e.y * t.y + e.z * t.z;
}
function On(e, t) {
  return { x: e.y * t.z - e.z * t.y, y: e.z * t.x - e.x * t.z, z: e.x * t.y - e.y * t.x };
}
function kn(e, t) {
  let n = e.ax * t.x + e.ay * t.y + e.az * t.z,
    r = { x: t.x - n * e.ax, y: t.y - n * e.ay, z: t.z - n * e.az };
  return {
    x: (n * e.ax) / Zt + r.x / Xt,
    y: (n * e.ay) / Zt + r.y / Xt,
    z: (n * e.az) / Zt + r.z / Xt,
  };
}
function An(e, t) {
  let n = On({ x: e.wx, y: e.wy, z: e.wz }, t);
  return { x: e.vx + n.x, y: e.vy + n.y, z: e.vz + n.z };
}
function jn(e, t) {
  return { x: e.vx - e.topSpin * t.y, y: e.vy + e.topSpin * t.x, z: 0 };
}
function Mn(e, t) {
  let n = An(e.b, e.rb),
    r = e.a === null ? Cn : e.a === `ball` ? jn(t, e.ra) : An(e.a, e.ra);
  return { x: n.x - r.x, y: n.y - r.y, z: n.z - r.z };
}
function Nn(e, t) {
  let n = Pn(e.b, e.rb, t);
  return (e.a === `ball` ? (n += (t.x * t.x + t.y * t.y) / Wt) : e.a && (n += Pn(e.a, e.ra, t)), n);
}
function Pn(e, t, n) {
  return 1 / Yt + Dn(On(kn(e, On(t, n)), t), n);
}
function Fn(e, t, n) {
  (In(e.b, e.rb, t, 1),
    e.a === `ball`
      ? ((n.vx -= t.x / Wt), (n.vy -= t.y / Wt), (n.slip += t.x / Wt), (n.skid += t.y / Wt))
      : e.a && In(e.a, e.ra, t, -1));
}
function In(e, t, n, r) {
  let i = { x: n.x * r, y: n.y * r, z: n.z * r };
  ((e.vx += i.x / Yt), (e.vy += i.y / Yt), (e.vz += i.z / Yt));
  let a = kn(e, On(t, i));
  ((e.wx += a.x), (e.wy += a.y), (e.wz += a.z));
}
function Ln(e, t) {
  let n = Math.sqrt(e.wx * e.wx + e.wy * e.wy + e.wz * e.wz);
  if (n > _n) {
    let t = _n / n;
    ((e.wx *= t), (e.wy *= t), (e.wz *= t));
  }
  let r = !1;
  for (let n of t) n.kind === `deck` && n.b === e && (r = !0);
  (r &&
    ((e.wx *= 1 - hn * C),
    (e.wy *= 1 - hn * C),
    (e.wz *= 1 - hn * C),
    (e.vx *= 1 - gn * C),
    (e.vy *= 1 - gn * C)),
    (e.px += e.vx * C),
    (e.py += e.vy * C),
    (e.pz += e.vz * C));
  let i = On({ x: e.wx, y: e.wy, z: e.wz }, { x: e.ax, y: e.ay, z: e.az }),
    a = e.ax + i.x * C,
    o = e.ay + i.y * C,
    s = e.az + i.z * C,
    c = Math.sqrt(a * a + o * o + s * s);
  ((e.ax = a / c), (e.ay = o / c), (e.az = s / c));
}
function Rn(e, t) {
  for (let n of e) {
    let e = n.depth - pn;
    if (!(e <= 0)) {
      if (n.kind === `pin-pin` && n.a && n.a !== `ball`) {
        let t = (e * mn) / 2;
        ((n.a.px -= n.n.x * t),
          (n.a.py -= n.n.y * t),
          (n.a.pz -= n.n.z * t),
          (n.b.px += n.n.x * t),
          (n.b.py += n.n.y * t),
          (n.b.pz += n.n.z * t));
      } else if (n.a === `ball`) {
        let r = (e * mn * Wt) / 8.55;
        ((n.b.px += n.n.x * r),
          (n.b.py += n.n.y * r),
          (n.b.pz += n.n.z * r),
          (t.x -= n.n.x * (e * mn - r)),
          (t.y -= n.n.y * (e * mn - r)));
      } else ((n.b.px += n.n.x * e * mn), (n.b.py += n.n.y * e * mn), (n.b.pz += n.n.z * e * mn));
    }
  }
}
function zn(e) {
  return Math.round(e * 1e4) / 1e4;
}
function Bn(e, t) {
  return e > t ? e - t : e < -t ? e + t : 0;
}
function Vn(e) {
  return e.vx * e.vx + e.vy * e.vy + e.vz * e.vz > 9e-4
    ? !1
    : e.out
      ? !0
      : e.wx * e.wx + e.wy * e.wy + e.wz * e.wz < 0.04;
}
function Hn(e) {
  return { x: e.px - e.ax * S, y: e.py - e.ay * S, z: e.pz - e.az * S };
}
function Un(e) {
  let t = Math.sqrt(e.vx * e.vx + e.vy * e.vy);
  return t < 1e-9 ? 0 : (e.slip * e.vy - e.skid * e.vx) / t;
}
var Wn = 1.2,
  Gn = [`1`, `2`, `3`, `4`];
function Kn(e) {
  return Gn.find((t) => t === e) ?? null;
}
var qn = [3, 5, 10],
  Jn = [0, 20, 30, 60],
  Yn = { frames: 5, turnSeconds: 30 };
function Xn(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return qn.includes(t.frames) && Jn.includes(t.turnSeconds);
}
var Zn = { x: x.halfWidth - Ut, speed: { min: 3, max: 11 }, aim: 0.85, spin: 1 },
  Qn = (e) => typeof e == `number` && Number.isFinite(e),
  $n = (e, t, n) => Math.min(n, Math.max(t, e)),
  er = (e, t) => Math.round(e / t) * t;
function tr(e) {
  let t = Zn;
  return {
    x: er($n(e.x, -t.x, t.x), 0.001),
    speed: er($n(e.speed, t.speed.min, t.speed.max), 0.01),
    aim: er($n(e.aim, -t.aim, t.aim), 1e-4),
    spin: er($n(e.spin, -t.spin, t.spin), 0.01),
  };
}
function nr(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Qn(t.x) && Qn(t.speed) && Qn(t.aim) && Qn(t.spin);
}
function rr(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Number.isInteger(t.id) && Qn(t.x) && Qn(t.y);
}
function ir(e) {
  try {
    let t = JSON.parse(e);
    return Array.isArray(t) && t.every(rr) ? t : [];
  } catch {
    return [];
  }
}
function ar(e) {
  return typeof e == `string` && Ft(e) ? e : It;
}
function or(e) {
  if (!e) return null;
  try {
    let t = JSON.parse(e),
      n = Kn(t.seat);
    if (
      !n ||
      !Number.isInteger(t.seq) ||
      !Qn(t.knocked) ||
      !Array.isArray(t.before) ||
      !t.before.every(rr) ||
      !Array.isArray(t.after) ||
      !t.after.every(rr)
    )
      return null;
    let r = t.shot === null ? null : nr(t.shot) ? tr(t.shot) : void 0;
    return r === void 0
      ? null
      : {
          seq: t.seq,
          seat: n,
          shot: r,
          before: t.before,
          after: t.after,
          knocked: t.knocked,
          oil: ar(t.oil),
        };
  } catch {
    return null;
  }
}
export {
  Nt as createInitialOil,
  Pt as encodeOil,
  Ft as decodeOil,
  It as DEFAULT_OIL_STR,
  bn as INITIAL_PINS,
  xn as BowlingSim,
  tr as clampBowlingShot,
  nr as isValidBowlingShot,
  ir as parseRack,
  or as parseLastRoll,
  ar as normalizeOilStr,
  Zn as BOWLING_LIMITS,
};
