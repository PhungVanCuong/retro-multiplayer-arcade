var e = 1024,
  t = [
    { prefix: `px2`, maxColors: 32, bits: 5 },
    { prefix: `px3`, maxColors: 64, bits: 6 },
  ].map((t) => ({
    ...t,
    pattern: RegExp(
      `^${t.prefix}\\.((?:[0-9a-f]{6}){1,${t.maxColors}})\\.([A-Za-z0-9_-]{${Math.ceil((e * t.bits) / 6)}})$`,
    ),
  })),
  n = 16,
  r = 256,
  i = RegExp(`^px1\\.((?:[0-9a-f]{6}){1,32})\\.([A-Za-z0-9_-]{${Math.ceil((r * 4) / 3)}})$`),
  a = /^[0-9a-f]{6}$/,
  o = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`;
function s(e, t) {
  let n = ``,
    r = 0,
    i = 0;
  for (let a of e) {
    for (r = (r << t) | a, i += t; i >= 6;) ((i -= 6), (n += o[(r >> i) & 63]));
    r &= (1 << i) - 1;
  }
  return (i > 0 && (n += o[(r << (6 - i)) & 63]), n);
}
function c(e, t, n) {
  let r = [],
    i = 0,
    a = 0;
  for (let s of e) {
    let e = o.indexOf(s);
    if (e < 0) return null;
    for (i = (i << 6) | e, a += 6; a >= t && r.length < n;)
      ((a -= t), r.push((i >> a) & ((1 << t) - 1)));
    i &= (1 << a) - 1;
  }
  return r.length === n ? r : null;
}
function l(n) {
  if (n.length !== e) return null;
  let r = [],
    i = [];
  for (let e of n) {
    let t = e.toLowerCase();
    if (!a.test(t)) return null;
    let n = r.indexOf(t);
    if (n < 0) {
      if (r.length === 64) return null;
      n = r.push(t) - 1;
    }
    i.push(n);
  }
  let o = t.find(({ maxColors: e }) => r.length <= e);
  return `${o.prefix}.${r.join(``)}.${s(i, o.bits)}`;
}
function u(t) {
  return Array.from({ length: e }, (e, r) => {
    let i = (r % 32) >> 1;
    return t[(Math.floor(r / 32) >> 1) * n + i];
  });
}
function d(n) {
  if (typeof n != `string`) return null;
  for (let r of t) {
    let t = r.pattern.exec(n);
    if (!t) continue;
    let i = t[1].match(/.{6}/g),
      a = c(t[2], r.bits, e);
    return !a || a.some((e) => e >= i.length) ? null : a.map((e) => i[e]);
  }
  let a = i.exec(n);
  if (!a) return null;
  let o = a[1].match(/.{6}/g),
    s = c(a[2], 8, r);
  return !s || s.some((e) => e >= o.length) ? null : u(s.map((e) => o[e]));
}
function f(e) {
  return d(e) !== null;
}
function p(e) {
  let t = d(e);
  return (t && l(t)) ?? e;
}
var m = 32;
function h(e) {
  let t = e % m;
  return e - t + (m - 1 - t);
}
function ee(e, t) {
  let n = e[t],
    r = new Set([t]),
    i = [t];
  for (; i.length > 0;) {
    let t = i.pop(),
      a = t % m,
      o = [
        a > 0 ? t - 1 : -1,
        a < m - 1 ? t + 1 : -1,
        t >= m ? t - m : -1,
        t < m * (m - 1) ? t + m : -1,
      ];
    for (let t of o) t >= 0 && !r.has(t) && e[t] === n && (r.add(t), i.push(t));
  }
  return [...r];
}
function g(e, t) {
  let n = e % m,
    r = Math.floor(e / m),
    i = t % m,
    a = Math.floor(t / m),
    o = Math.abs(i - n),
    s = -Math.abs(a - r),
    c = n < i ? 1 : -1,
    l = r < a ? 1 : -1,
    u = o + s,
    d = [r * m + n];
  for (; n !== i || r !== a;) {
    let e = 2 * u;
    (e >= s && ((u += s), (n += c)), e <= o && ((u += o), (r += l)), d.push(r * m + n));
  }
  return d;
}
function te(e, t, n) {
  let r = [...e];
  if (e[t] === n) return r;
  for (let i of ee(e, t)) r[i] = n;
  return r;
}
function ne(e, t, n) {
  let r = (e) => ((e % m) + m) % m;
  return e.map((i, a) => e[r(Math.floor(a / m) - n) * m + r((a % m) - t)]);
}
function re(e) {
  return new Set(e).size;
}
var ie = (e) => [0, 2, 4].map((t) => parseInt(e.slice(t, t + 2), 16));
function _(e, t) {
  let [n, r, i] = ie(e),
    [a, o, s] = ie(t);
  return (n - a) ** 2 + (r - o) ** 2 + (i - s) ** 2;
}
function ae(e, t = 64) {
  let n = [...e];
  for (;;) {
    let e = new Map();
    for (let t of n) e.set(t, (e.get(t) ?? 0) + 1);
    if (e.size <= t) return n;
    let [r] = [...e.entries()].sort((e, t) => e[1] - t[1])[0],
      i = ``,
      a = 1 / 0;
    for (let t of e.keys()) {
      if (t === r) continue;
      let e = _(t, r);
      e < a && ([a, i] = [e, t]);
    }
    for (let e = 0; e < n.length; e++) n[e] === r && (n[e] = i);
  }
}
var oe = 4096,
  se = 1024,
  ce = se,
  le = se * 4,
  ue = se * 8,
  de = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`,
  fe = /^[0-9a-fA-F]{6}$/,
  pe = RegExp(`^[^\\u0000-\\u001f\\u007f]{1,128}$`);
function me(e) {
  let t = new Set(),
    n = ``;
  for (let r of e) {
    if (!Number.isInteger(r) || r < 0 || r >= se) throw RangeError(`Not a grid cell: ${r}`);
    t.has(r) || (t.add(r), (n += de[r >> 6] + de[r & 63]));
  }
  return n;
}
function he(e) {
  if (e.length === 0 || e.length % 2 != 0) return null;
  let t = [];
  for (let n = 0; n < e.length; n += 2) {
    let r = de.indexOf(e[n]),
      i = de.indexOf(e[n + 1]);
    if (r < 0 || i < 0) return null;
    let a = r * 64 + i;
    if (a >= se) return null;
    t.push(a);
  }
  return t;
}
function ge(e) {
  return typeof e == `string` && (d(e) !== null || pe.test(e));
}
var _e = (e) => Number.isInteger(e) && Math.abs(e) <= oe,
  ve = (e) => Number.isInteger(e) && e >= 0 && e < se;
function ye(e) {
  if (typeof e != `object` || !e) return null;
  let { v: t, start: n, ops: r } = e;
  if (t !== 1 || !ge(n) || !Array.isArray(r) || r.length > 5e3) return null;
  let i = [],
    a = 0,
    o = 0,
    s = 0;
  for (let e of r) {
    if (typeof e != `object` || !e) return null;
    let t = e;
    if (
      ((s +=
        t.op === `fill` ? le : t.op === `load` ? ue : t.op === `undo` || t.op === `redo` ? 1 : ce),
      s > 25e5)
    )
      return null;
    switch (t.op) {
      case `pen`:
        if (
          typeof t.color != `string` ||
          !fe.test(t.color) ||
          typeof t.cells != `string` ||
          ((a += t.cells.length / 2), (s += t.cells.length / 2), a > 2e5 || !he(t.cells))
        )
          return null;
        i.push({ op: `pen`, color: t.color.toLowerCase(), cells: t.cells });
        break;
      case `fill`:
        if (typeof t.color != `string` || !fe.test(t.color) || !ve(t.cell)) return null;
        i.push({ op: `fill`, cell: t.cell, color: t.color.toLowerCase() });
        break;
      case `move`:
        if (!_e(t.dx) || !_e(t.dy)) return null;
        i.push({ op: `move`, dx: t.dx, dy: t.dy });
        break;
      case `load`:
        if (!ge(t.avatar) || ++o > 100) return null;
        i.push({ op: `load`, avatar: t.avatar });
        break;
      case `undo`:
      case `redo`:
        i.push({ op: t.op });
        break;
      default:
        return null;
    }
  }
  return { v: 1, start: n, ops: i };
}
function be(e) {
  return ye(e) !== null && JSON.stringify(e).length <= 1e6;
}
var xe = [`b6e3f4`, `c0aede`, `d1d4f9`, `ffd5dc`, `ffdfbf`, `c7f0d8`];
function Se(e) {
  return { seed: e, backgroundColor: [...xe], backgroundType: [`solid`] };
}
var Ce = 16,
  we = 32 / Ce,
  Te = () => new Float64Array(1024);
function v(e) {
  throw Error(`Avatar SVG: ${e}`);
}
var Ee = /<(\/?)([A-Za-z][\w:.-]*)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>/y,
  De = /([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
function Oe(e) {
  let t = e
      .replace(/^﻿?\s*(<\?xml[^>]*\?>)?/, ``)
      .replace(/<!--[\s\S]*?-->/g, ``)
      .replace(/<metadata[\s>][\s\S]*?<\/metadata>/g, ``),
    n = { name: ``, attributes: new Map(), children: [] },
    r = [n],
    i = 0;
  for (; i < t.length;) {
    let e = t.indexOf(`<`, i);
    if ((t.slice(i, e < 0 ? t.length : e).trim() !== `` && v(`text outside a tag`), e < 0)) break;
    Ee.lastIndex = e;
    let n = Ee.exec(t);
    (n || v(`unreadable tag`), (i = Ee.lastIndex));
    let [, a, o, s, c] = n;
    if (a) {
      ((r.length < 2 || r.at(-1).name !== o) && v(`unexpected </${o}>`), r.pop());
      continue;
    }
    let l = new Map();
    for (let [, e, t, n] of s.matchAll(De)) l.set(e, t ?? n ?? ``);
    let u = { name: o, attributes: l, children: [] };
    (r.at(-1).children.push(u), c || r.push(u));
  }
  return (
    r.length !== 1 && v(`unclosed tag`),
    (n.children.length !== 1 || n.children[0].name !== `svg`) && v(`not one <svg>`),
    n.children[0]
  );
}
var ke = /[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/y;
function y(e, t) {
  if (e === void 0) return (t === void 0 && v(`missing number`), t);
  let n = e.trim();
  ke.lastIndex = 0;
  let r = ke.exec(n);
  return ((!r || r[0].length !== n.length) && v(`not a number: ${e}`), Number(n));
}
function Ae(e) {
  let t = e.trim().toLowerCase();
  if (t === `none`) return null;
  let n = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(t)?.[1];
  return (
    n || v(`colour ${e}`),
    n.length === 3 && (n = [...n].map((e) => e + e).join(``)),
    [0, 2, 4].map((e) => parseInt(n.slice(e, e + 2), 16) / 255)
  );
}
function je(e) {
  let t = [],
    n = 0,
    r = 0,
    i = 0,
    a = 0,
    o = !1,
    s = (e, i) => {
      (e !== n && i !== r && v(`a slanted line`),
        e === n && i !== r && t.push({ x: n, y0: r, y1: i }),
        (n = e),
        (r = i));
    },
    c = () => {
      (o && s(i, a), (o = !1));
    },
    l = 0,
    u = ``,
    d = () => {
      for (; l < e.length && /[\s,]/.test(e[l]);) l++;
    },
    f = () => {
      (d(), (ke.lastIndex = l));
      let t = ke.exec(e);
      return (t || v(`path data ${e}`), (l = ke.lastIndex), Number(t[0]));
    };
  for (; d(), !(l >= e.length);) {
    let t = e[l];
    /[A-Za-z]/.test(t) ? ((u = t), l++) : (!u || u === `Z` || u === `z`) && v(`path data ${e}`);
    let d = u === u.toLowerCase();
    switch (u.toUpperCase()) {
      case `M`: {
        c();
        let e = f() + (d ? n : 0),
          t = f() + (d ? r : 0);
        ((n = i = e), (r = a = t), (o = !0), (u = d ? `l` : `L`));
        break;
      }
      case `L`:
        s(f() + (d ? n : 0), f() + (d ? r : 0));
        break;
      case `H`:
        s(f() + (d ? n : 0), r);
        break;
      case `V`:
        s(n, f() + (d ? r : 0));
        break;
      case `Z`:
        (c(), (n = i), (r = a));
        break;
      default:
        v(`path command ${u}`);
    }
  }
  return (c(), t);
}
function Me(e) {
  (y(e.get(`rx`), 0) !== 0 || y(e.get(`ry`), 0) !== 0) && v(`a rounded rect`);
  let t = y(e.get(`x`), 0),
    n = y(e.get(`y`), 0),
    r = y(e.get(`width`)),
    i = y(e.get(`height`));
  return r <= 0 || i <= 0
    ? []
    : [
        { x: t, y0: n, y1: n + i },
        { x: t + r, y0: n + i, y1: n },
      ];
}
function Ne(e, t) {
  let n = [];
  for (let r = 0; r < Ce; r++) {
    let i = r + 0.5;
    for (let r = 0; r < Ce; r++) {
      let a = r + 0.5,
        o = 0;
      for (let { x: t, y0: n, y1: r } of e)
        t > a && Math.min(n, r) <= i && i < Math.max(n, r) && (o += r > n ? 1 : -1);
      n.push(t ? o % 2 != 0 : o !== 0);
    }
  }
  return n;
}
var Pe = {
  svg: new Set([`xmlns`, `viewBox`, `fill`, `shape-rendering`, `width`, `height`]),
  g: new Set([`fill`, `fill-opacity`, `fill-rule`, `clip-rule`, `mask`, `opacity`]),
  path: new Set([`d`, `fill`, `fill-opacity`, `fill-rule`, `clip-rule`, `opacity`]),
  rect: new Set([
    `x`,
    `y`,
    `width`,
    `height`,
    `rx`,
    `ry`,
    `fill`,
    `fill-opacity`,
    `fill-rule`,
    `opacity`,
  ]),
  mask: new Set([`id`, `style`, `maskUnits`, `x`, `y`, `width`, `height`]),
};
function Fe(e) {
  let t = Pe[e.name];
  t || v(`<${e.name}>`);
  for (let n of e.attributes.keys())
    !t.has(n) && !n.startsWith(`xmlns:`) && v(`${n} on <${e.name}>`);
}
function Ie(e, t) {
  let n = e.attributes.get(`fill`),
    r = e.attributes.get(`fill-opacity`),
    i = e.attributes.get(`fill-rule`);
  return (
    i !== void 0 && i !== `evenodd` && i !== `nonzero` && v(`fill-rule ${i}`),
    {
      fill: n === void 0 ? t.fill : Ae(n),
      fillOpacity: r === void 0 ? t.fillOpacity : Math.min(1, Math.max(0, y(r))),
      evenOdd: i === void 0 ? t.evenOdd : i === `evenodd`,
    }
  );
}
function Le(e) {
  return Math.min(1, Math.max(0, y(e.attributes.get(`opacity`), 1)));
}
function Re(e, t, n, r, i, a) {
  let o = 1 - a;
  ((e[t] = n + e[t] * o),
    (e[t + 1] = r + e[t + 1] * o),
    (e[t + 2] = i + e[t + 2] * o),
    (e[t + 3] = a + e[t + 3] * o));
}
function ze(e, t) {
  let n = (e.attributes.get(`style`) ?? ``).replace(/\s/g, ``).replace(/;$/, ``);
  n !== `` && n !== `mask-type:luminance` && n !== `mask-type:alpha` && v(`mask style ${n}`);
  let r = n === `mask-type:alpha`,
    i = Te();
  Be(e.children, i, { fill: [0, 0, 0], fillOpacity: 1, evenOdd: !1 }, t);
  let a = e.attributes.get(`maskUnits`);
  a !== void 0 && a !== `userSpaceOnUse` && a !== `objectBoundingBox` && v(`maskUnits ${a}`);
  let o =
      a === `userSpaceOnUse`
        ? {
            x: y(e.attributes.get(`x`), -1 / 0),
            y: y(e.attributes.get(`y`), -1 / 0),
            width: y(e.attributes.get(`width`), 1 / 0),
            height: y(e.attributes.get(`height`), 1 / 0),
          }
        : null,
    s = [];
  for (let e = 0; e < 256; e++) {
    let t = (e % Ce) + 0.5,
      n = Math.floor(e / Ce) + 0.5;
    if (o && !(t >= o.x && t < o.x + o.width && n >= o.y && n < o.y + o.height)) {
      s.push(0);
      continue;
    }
    let a = e * 4;
    s.push(r ? i[a + 3] : 0.2125 * i[a] + 0.7154 * i[a + 1] + 0.0721 * i[a + 2]);
  }
  return s;
}
function Be(e, t, n, r) {
  for (let i of e) {
    if (i.name === `mask`) continue;
    Fe(i);
    let e = Ie(i, n),
      a = Le(i);
    if (i.name === `g`) {
      let n = i.attributes.get(`mask`);
      if (n === void 0 && a === 1) {
        Be(i.children, t, e, r);
        continue;
      }
      let o = Te();
      Be(i.children, o, e, r);
      let s = null;
      if (n !== void 0) {
        let e = /^url\(#([^)]+)\)$/.exec(n.trim())?.[1],
          t = e === void 0 ? void 0 : r.get(e);
        (t || v(`mask ${n}`), (s = ze(t, r)));
      }
      for (let e = 0; e < 256; e++) {
        let n = a * (s ? s[e] : 1),
          r = e * 4;
        Re(t, r, o[r] * n, o[r + 1] * n, o[r + 2] * n, o[r + 3] * n);
      }
      continue;
    }
    (i.children.length > 0 && v(`children in <${i.name}>`), i.name === `svg` && v(`nested <svg>`));
    let o = i.name === `path` ? je(i.attributes.get(`d`) ?? ``) : Me(i.attributes);
    if (!e.fill) continue;
    let s = e.fillOpacity * a;
    if (s === 0) continue;
    let [c, l, u] = e.fill,
      d = Ne(o, e.evenOdd);
    for (let e = 0; e < 256; e++) d[e] && Re(t, e * 4, c * s, l * s, u * s, s);
  }
}
function Ve(e, t) {
  for (let n of e.children) {
    if (n.name === `mask`) {
      Fe(n);
      let e = n.attributes.get(`id`);
      (e || v(`a mask without an id`), t.set(e, n));
    }
    Ve(n, t);
  }
  return t;
}
var He = (e) =>
  Math.round(Math.min(1, Math.max(0, e)) * 255)
    .toString(16)
    .padStart(2, `0`);
function Ue(e) {
  let t = Oe(e);
  Fe(t);
  let n = t.attributes
    .get(`viewBox`)
    ?.trim()
    .split(/[\s,]+/)
    .map(Number);
  (!n || n.join(` `) !== `0 0 ${Ce} ${Ce}`) && v(`viewBox ${t.attributes.get(`viewBox`)}`);
  let r = Te(),
    i = t.attributes.get(`fill`);
  Be(
    t.children,
    r,
    { fill: i === void 0 ? [0, 0, 0] : Ae(i), fillOpacity: 1, evenOdd: !1 },
    Ve(t, new Map()),
  );
  let a = [];
  for (let e = 0; e < r.length; e += 4) a.push(He(r[e]) + He(r[e + 1]) + He(r[e + 2]));
  return ae(
    Array.from({ length: 1024 }, (e, t) => {
      let n = Math.floor((t % 32) / we),
        r = Math.floor(Math.floor(t / 32) / we);
      return a[r * Ce + n];
    }),
  );
}
function We(e, t) {
  return Ue(t(e));
}
var Ge = [`board`, `pieces`, `deck`, `background`];
function b(e, t) {
  return { ...e, rules: t };
}
function Ke(e) {
  return (t) => (typeof t != `object` || !t ? !1 : e.includes(t.minutes));
}
var qe = [`1`, `2`, `3`, `4`],
  Je = `domino:hand`,
  Ye = [0, 15, 30, 60],
  Xe = [50, 100, 150],
  Ze = { turnSeconds: 30, targetScore: 100 };
function Qe(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Ye.includes(t.turnSeconds) && Xe.includes(t.targetScore);
}
var $e = (e) => e.a === e.b,
  et = (e, t) => (e.a === t.a && e.b === t.b) || (e.a === t.b && e.b === t.a);
function tt(e) {
  return e.length ? { left: e[0].a, right: e.at(-1).b } : null;
}
function nt(e, t) {
  if (!e) return [`right`];
  let n = [];
  return (
    (t.a === e.left || t.b === e.left) && n.push(`left`),
    (t.a === e.right || t.b === e.right) && n.push(`right`),
    n
  );
}
function rt(e, t, n) {
  return n
    ? t === `left`
      ? e.b === n.left
        ? { a: e.a, b: e.b }
        : { a: e.b, b: e.a }
      : e.a === n.right
        ? { a: e.a, b: e.b }
        : { a: e.b, b: e.a }
    : { a: e.a, b: e.b };
}
var it = b(
    { title: `Domino`, minimumPlayers: 2, playerCapacity: 4, ranked: !1, spectators: !0, art: {} },
    { defaults: Ze, isValid: Qe },
  ),
  at = [`1`, `2`, `3`, `4`, `5`, `6`],
  ot = at.length,
  st = [`red`, `blue`, `green`, `yellow`],
  ct = { red: `Lửa`, blue: `Nước`, green: `Đất`, yellow: `Gió` },
  lt = `uno:hand`,
  ut = `uno:select`,
  dt = [0, 15, 30, 60],
  ft = [0, 200, 500],
  pt = { turnSeconds: 30, targetScore: 200, stacking: !0, noActionFinish: !0 };
function mt(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return (
    dt.includes(t.turnSeconds) &&
    ft.includes(t.targetScore) &&
    typeof t.stacking == `boolean` &&
    typeof t.noActionFinish == `boolean`
  );
}
var ht = (e) => e.value === `wild` || e.value === `wild4`,
  gt = (e) => !/^\d$/.test(e.value),
  _t = (e) => e.length === 1 && gt(e[0]);
function vt(e, t) {
  return ht(e) || e.color === t.color || e.value === t.card.value;
}
function yt(e, t, n = 0, r = !1) {
  if (r && _t(e)) return [];
  if (n > 0)
    return e.filter(
      (e) => e.value === `wild4` || (e.value === `draw2` && t.card.value === `draw2`),
    );
  let i = e.some((e) => e.color === t.color);
  return e.filter((e) => vt(e, t) && (e.value !== `wild4` || !i));
}
function bt(e) {
  return ht(e)
    ? 50
    : e.value === `skip` || e.value === `reverse` || e.value === `draw2`
      ? 20
      : Number(e.value);
}
function xt() {
  let e = [],
    t = 0;
  for (let n of st) {
    e.push({ id: t++, color: n, value: `0` });
    for (let r of [`1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `skip`, `reverse`, `draw2`])
      e.push({ id: t++, color: n, value: r }, { id: t++, color: n, value: r });
  }
  for (let n = 0; n < 4; n++)
    e.push({ id: t++, color: null, value: `wild` }, { id: t++, color: null, value: `wild4` });
  return e;
}
function St(e) {
  let t = {
    0: `0`,
    1: `1`,
    2: `2`,
    3: `3`,
    4: `4`,
    5: `5`,
    6: `6`,
    7: `7`,
    8: `8`,
    9: `9`,
    skip: `Cấm`,
    reverse: `Đảo chiều`,
    draw2: `+2`,
    wild: `Đổi màu`,
    wild4: `Đổi màu +4`,
  };
  return e.color ? `${ct[e.color]} ${t[e.value]}` : t[e.value];
}
var Ct = b(
    {
      title: `Elementia`,
      minimumPlayers: 1,
      tableMinimum: 2,
      playerCapacity: ot,
      ranked: !1,
      spectators: !0,
      art: { deck: [`elementia`], background: [`arena`] },
    },
    { defaults: pt, isValid: mt },
  ),
  wt = 0.527,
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
var sr = b(
    {
      title: `Bowling`,
      patchMs: 50,
      minimumPlayers: 1,
      playerCapacity: 4,
      ranked: !0,
      quickPlay: !0,
      spectators: !0,
      art: { background: [`default`] },
    },
    { defaults: Yn, isValid: Xn },
  ),
  cr = { min: 3, max: 20 },
  lr = { min: 3, max: 6 },
  ur = [0, 10, 20, 30, 60, 120],
  dr = { boardSize: 15, winLength: 5, turnSeconds: 30, blockBothEnds: !1, swap1: !1 };
function fr(e, { min: t, max: n }) {
  return Number.isInteger(e) && e >= t && e <= n;
}
function pr(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return (
    fr(t.boardSize, cr) &&
    fr(t.winLength, lr) &&
    t.winLength <= t.boardSize &&
    ur.includes(t.turnSeconds) &&
    typeof t.blockBothEnds == `boolean` &&
    typeof t.swap1 == `boolean`
  );
}
var mr = [`X`, `O`, `X`];
function hr(e) {
  return e === `X` || e === `O` ? e : null;
}
var gr = b(
    {
      title: `Cờ Caro`,
      minimumPlayers: 2,
      playerCapacity: 2,
      ranked: !0,
      quickPlay: !0,
      spectators: !0,
      art: {},
    },
    { defaults: dr, isValid: pr },
  ),
  _r = [0, 1, 3, 5, 10, 15, 30];
function vr(e) {
  return e === `w` || e === `b` ? e : null;
}
function yr(e) {
  return e === `w` ? `Trắng` : e === `b` ? `Đen` : `-`;
}
var br = b(
    {
      title: `Cờ vua`,
      path: `co-vua`,
      minimumPlayers: 2,
      playerCapacity: 2,
      ranked: !0,
      quickPlay: !0,
      spectators: !0,
      art: { board: [`default`, `green`], pieces: [`default`] },
    },
    { defaults: { minutes: 10 }, isValid: Ke(_r) },
  ),
  xr = [`rk`, `ra`, `rb`, `rn`, `rr`, `rc`, `rp`, `bk`, `ba`, `bb`, `bn`, `br`, `bc`, `bp`],
  Sr = /^[a-i][0-9]$/;
function Cr(e) {
  return typeof e == `string` && Sr.test(e);
}
function wr(e) {
  return (9 - Number(e[1])) * 9 + e.charCodeAt(0) - 97;
}
function Tr(e) {
  return `${String.fromCharCode(97 + (e % 9))}${9 - Math.floor(e / 9)}`;
}
var Er = (e) => Math.floor(e / 9),
  Dr = (e) => e % 9,
  w = (e, t) => e * 9 + t,
  Or = (e, t) => e >= 0 && e < 10 && t >= 0 && t < 9,
  kr = (e) => (e === `r` ? `b` : `r`);
function Ar(e) {
  return e?.[0] === `r` ? `r` : e?.[0] === `b` ? `b` : null;
}
var jr = (e) => (e === `r` ? -1 : 1),
  Mr = (e, t, n) => n >= 3 && n <= 5 && (e === `r` ? t >= 7 : t <= 2),
  Nr = (e, t) => (e === `r` ? t >= 5 : t <= 4),
  Pr = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ],
  Fr = [
    [-1, -1],
    [-1, 1],
    [1, -1],
    [1, 1],
  ];
function Ir() {
  let e = Array(90).fill(``);
  [`r`, `n`, `b`, `a`, `k`, `a`, `b`, `n`, `r`].forEach((t, n) => {
    ((e[w(0, n)] = `b${t}`), (e[w(9, n)] = `r${t}`));
  });
  for (let t of [1, 7]) ((e[w(2, t)] = `bc`), (e[w(7, t)] = `rc`));
  for (let t of [0, 2, 4, 6, 8]) ((e[w(3, t)] = `bp`), (e[w(6, t)] = `rp`));
  return e;
}
var Lr = Object.freeze(Ir());
function Rr(e, t) {
  let n = e[t] ?? ``,
    r = Ar(n);
  if (!r) return [];
  let i = Er(t),
    a = Dr(t),
    o = [],
    s = (t, n) => {
      if (!Or(t, n)) return;
      let i = w(t, n);
      Ar(e[i]) !== r && o.push(i);
    },
    c = (t) => {
      for (let [n, s] of Pr) {
        let c = !1;
        for (let l = i + n, u = a + s; Or(l, u); l += n, u += s) {
          let n = e[w(l, u)];
          if (!n) {
            c || o.push(w(l, u));
            continue;
          }
          if (!t || c) {
            Ar(n) !== r && o.push(w(l, u));
            break;
          }
          c = !0;
        }
      }
    };
  switch (n[1]) {
    case `k`:
      for (let [e, t] of Pr) Mr(r, i + e, a + t) && s(i + e, a + t);
      break;
    case `a`:
      for (let [e, t] of Fr) Mr(r, i + e, a + t) && s(i + e, a + t);
      break;
    case `b`:
      for (let [t, n] of Fr) {
        let o = i + 2 * t;
        Nr(r, o) && Or(o, a + 2 * n) && !e[w(i + t, a + n)] && s(o, a + 2 * n);
      }
      break;
    case `n`:
      for (let [t, n] of Pr)
        Or(i + t, a + n) &&
          !e[w(i + t, a + n)] &&
          (t === 0
            ? (s(i - 1, a + 2 * n), s(i + 1, a + 2 * n))
            : (s(i + 2 * t, a - 1), s(i + 2 * t, a + 1)));
      break;
    case `r`:
      c(!1);
      break;
    case `c`:
      c(!0);
      break;
    case `p`:
      (s(i + jr(r), a), Nr(r, i) || (s(i, a - 1), s(i, a + 1)));
  }
  return o;
}
function zr(e, t, n) {
  let r = [...e];
  return ((r[n] = r[t] ?? ``), (r[t] = ``), r);
}
function Br(e) {
  let t = e.indexOf(`rk`),
    n = e.indexOf(`bk`);
  if (t < 0 || n < 0 || Dr(t) !== Dr(n)) return !1;
  for (let r = n + 9; r < t; r += 9) if (e[r]) return !1;
  return !0;
}
function Vr(e, t) {
  let n = e.indexOf(`${t}k`);
  if (n < 0) return !1;
  if (Br(e)) return !0;
  let r = kr(t);
  return e.some((t, i) => Ar(t) === r && Rr(e, i).includes(n));
}
function Hr(e, t) {
  let n = Ar(e[t]);
  return n ? Rr(e, t).filter((r) => !Vr(zr(e, t, r), n)) : [];
}
function Ur(e, t, n, r) {
  return Ar(e[n]) === t && Hr(e, n).includes(r);
}
function Wr(e, t) {
  return e.some((n, r) => Ar(n) === t && Hr(e, r).length > 0);
}
function Gr(e) {
  return !e.some((e) => e !== `` && `rncp`.includes(e[1]));
}
var Kr = { k: `Tướng`, a: `Sĩ`, b: `Tượng`, n: `Mã`, r: `Xe`, c: `Pháo`, p: `Tốt` },
  qr = (e, t) => (e === `r` ? 9 - t : t + 1);
function Jr(e, t, n) {
  let r = e[t] ?? ``,
    i = Ar(r) ?? `r`,
    a = r[1],
    o = Kr[a] ?? `?`,
    s = [];
  for (let n = Dr(t); n < e.length; n += 9) e[n] === r && s.push(n);
  i === `b` && s.reverse();
  let c = s.indexOf(t),
    l =
      s.length < 2 ? String(qr(i, Dr(t))) : c === 0 ? `trước` : c === s.length - 1 ? `sau` : `giữa`,
    u = (Er(t) - Er(n)) * -jr(i);
  return u === 0
    ? `${o} ${l} bình ${qr(i, Dr(n))}`
    : `${o} ${l} ${u > 0 ? `tiến` : `thoái`} ${`abn`.includes(a) ? qr(i, Dr(n)) : Math.abs(u)}`;
}
function Yr(e) {
  if (!e || e.length !== 4) return null;
  let t = e.slice(0, 2),
    n = e.slice(2);
  return Cr(t) && Cr(n) ? { from: wr(t), to: wr(n) } : null;
}
var Xr = { board: Lr, sideToMove: `r` };
function Zr(e, t = Xr) {
  let n = [...t.board],
    r = t.sideToMove,
    i = [],
    a = [Qr(n, r)],
    o = [!1],
    s = 0;
  for (let t of e) {
    let e = Yr(t);
    if (!e || !Ur(n, r, e.from, e.to)) return null;
    (i.push(Jr(n, e.from, e.to)),
      n[e.to] && (s = i.length),
      (n = zr(n, e.from, e.to)),
      (r = kr(r)),
      a.push(Qr(n, r)),
      o.push(Vr(n, r)));
  }
  return { board: n, sideToMove: r, history: i, outcome: $r(n, r, a, o, s) };
}
var Qr = (e, t) => `${t}:${e.join(`,`)}`;
function $r(e, t, n, r, i) {
  if (!Wr(e, t))
    return { status: `won`, winner: kr(t), reason: Vr(e, t) ? `checkmate` : `stalemate` };
  let a = n.length - 1,
    o = n[a],
    s = n.indexOf(o);
  if (n.filter((e) => e === o).length >= 3) {
    let e = (e) => ((a - e) % 2 == 0 ? kr(t) : t),
      n = (t) => {
        for (let n = s + 1; n <= a; n++) if (e(n) === t && !r[n]) return !1;
        return !0;
      },
      i = n(`r`);
    return i === n(`b`)
      ? { status: `draw`, reason: `repetition` }
      : { status: `won`, winner: i ? `b` : `r`, reason: `perpetual-check` };
  }
  return a - i >= 120
    ? { status: `draw`, reason: `move-limit` }
    : Gr(e)
      ? { status: `draw`, reason: `insufficient-material` }
      : { status: `playing` };
}
var ei = [0, 5, 10, 15, 20, 30];
function ti(e) {
  return e === `r` || e === `b` ? e : null;
}
function ni(e) {
  return e === `r` ? `Đỏ` : e === `b` ? `Đen` : `-`;
}
var ri = {
  checkmate: `chiếu bí`,
  stalemate: `hết nước đi`,
  "perpetual-check": `chiếu dai`,
  repetition: `lặp lại thế cờ`,
  "move-limit": `60 nước không ăn quân`,
  "insufficient-material": `không còn quân tấn công`,
  resignation: `đầu hàng`,
  timeout: `hết giờ`,
  agreement: `thỏa thuận hòa`,
  forfeit: `bỏ cuộc`,
};
function ii(e) {
  return ri[e] ?? e;
}
var ai = b(
    {
      title: `Cờ tướng`,
      minimumPlayers: 2,
      playerCapacity: 2,
      ranked: !0,
      quickPlay: !0,
      spectators: !0,
      art: { board: [`default`], pieces: [`default`] },
    },
    { defaults: { minutes: 15 }, isValid: Ke(ei) },
  ),
  T = { length: 2.54, width: 1.27 },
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
function Ki(e) {
  if (!e) return null;
  try {
    let t = JSON.parse(e),
      n = ji(t.seat);
    if (
      !n ||
      !Number.isInteger(t.seq) ||
      !Array.isArray(t.before) ||
      !t.before.every(Wi) ||
      !Array.isArray(t.after) ||
      !t.after.every(Wi) ||
      !Array.isArray(t.potted) ||
      !t.potted.every((e) => Number.isInteger(e))
    )
      return null;
    let r = t.shot === null ? null : Ri(t.shot) ? zi(t.shot) : void 0;
    return r === void 0
      ? null
      : {
          seq: t.seq,
          seat: n,
          shot: r,
          before: t.before,
          after: t.after,
          potted: t.potted,
          foul: t.foul ?? null,
          continues: t.continues === !0,
          claims: qi(t.claims),
          ends: t.ends === `win` || t.ends === `lose` ? t.ends : null,
          respotEight: t.respotEight === !0,
        };
  } catch {
    return null;
  }
}
function qi(e) {
  return e === `solids` || e === `stripes` ? e : null;
}
var Ji = b(
    {
      title: `Bi-a lỗ`,
      patchMs: 50,
      path: `bi-a`,
      minimumPlayers: 2,
      playerCapacity: 2,
      ranked: !1,
      spectators: !0,
      art: { board: [`default`], pieces: [`default`] },
    },
    { defaults: Ni, isValid: Pi },
  ),
  Yi = [`S`, `N`],
  Xi = { S: `Đi trước`, N: `Đi sau` },
  Zi = [0, 15, 30, 45, 60, 90, 120],
  Qi = [10, 5],
  $i = { turnSeconds: 45, quanNon: !0, quanValue: 10 };
function ea(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Zi.includes(t.turnSeconds) && typeof t.quanNon == `boolean` && Qi.includes(t.quanValue);
}
var ta = [`quan`, `no-stones`, `timeout`, `resignation`];
function na(e) {
  return e === `S` || e === `N` ? e : null;
}
var ra = b(
    {
      title: `Ô ăn quan`,
      minimumPlayers: 2,
      playerCapacity: 2,
      ranked: !1,
      spectators: !0,
      art: {},
    },
    { defaults: $i, isValid: ea },
  ),
  ia = [`1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`],
  aa = [
    `soi`,
    `soi-nguyen`,
    `soi-tien-tri`,
    `dan-lang`,
    `tien-tri`,
    `tham-tu`,
    `bao-ve`,
    `phu-thuy`,
    `tho-san`,
    `gia-lang`,
    `than-tinh-yeu`,
    `thay-dong`,
    `phap-su-cam`,
    `thang-kho`,
    `giao-chu`,
    `phong-hoa`,
  ],
  oa = [
    `soi-nguyen`,
    `soi-tien-tri`,
    `tien-tri`,
    `tham-tu`,
    `bao-ve`,
    `phu-thuy`,
    `tho-san`,
    `gia-lang`,
    `than-tinh-yeu`,
    `thay-dong`,
    `phap-su-cam`,
    `thang-kho`,
    `giao-chu`,
    `phong-hoa`,
  ],
  sa = {
    soi: {
      name: `Sói`,
      team: `wolves`,
      summary: `Mỗi đêm cả bầy chọn một người để cắn. Biết mặt đồng đội.`,
    },
    "soi-nguyen": {
      name: `Sói nguyền`,
      team: `wolves`,
      summary: `Cắn cùng bầy. Một lần trong ván, biến nạn nhân thành Sói thay vì loại; nếu nạn nhân vẫn bị loại hoặc được cứu thì giữ lại lời nguyền.`,
    },
    "soi-tien-tri": {
      name: `Sói Tiên tri`,
      team: `wolves`,
      summary: `Mỗi đêm soi một người để biết vai của họ, cả bầy cùng biết. Chỉ cắn khi là Sói cuối cùng.`,
    },
    "dan-lang": {
      name: `Dân làng`,
      team: `village`,
      summary: `Không có năng lực. Tìm và trục xuất hết Sói.`,
    },
    "tien-tri": {
      name: `Tiên tri`,
      team: `village`,
      summary: `Mỗi đêm soi một người để biết người đó có phải Sói không.`,
    },
    "tham-tu": {
      name: `Thám tử`,
      team: `village`,
      summary: `Mỗi đêm chọn hai người chưa bị điều tra để biết họ cùng phe hay khác phe.`,
    },
    "bao-ve": {
      name: `Bảo vệ`,
      team: `village`,
      summary: `Mỗi đêm bảo vệ một người khỏi Sói (được tự bảo vệ), không chọn một người hai đêm liền.`,
    },
    "phu-thuy": {
      name: `Phù thủy`,
      team: `village`,
      summary: `Biết ai bị Sói cắn. Có một bình cứu và một bình độc, mỗi đêm dùng tối đa một bình.`,
    },
    "tho-san": { name: `Thợ săn`, team: `village`, summary: `Khi bị loại được bắn một người.` },
    "gia-lang": {
      name: `Già làng`,
      team: `village`,
      summary: `Sống sót qua lần đầu bị Sói cắn trúng. Độc, trục xuất và súng vẫn loại được.`,
    },
    "than-tinh-yeu": {
      name: `Thần tình yêu`,
      team: `village`,
      summary: `Đêm đầu ghép đôi hai người. Một người bị loại thì người kia bị loại theo; đôi khác phe thắng nếu chỉ còn hai người họ.`,
    },
    "thay-dong": {
      name: `Thầy đồng`,
      team: `village`,
      summary: `Mỗi đêm gọi hồn một người bị loại để nói chuyện riêng tới sáng. Người bị loại có thể nói dối.`,
    },
    "phap-su-cam": {
      name: `Pháp sư câm`,
      team: `village`,
      summary: `Mỗi đêm yểm bùa một người: cả ngày hôm sau người đó không được nói, vẫn được bỏ phiếu. Không chọn một người hai đêm liền.`,
    },
    "thang-kho": {
      name: `Thằng khờ`,
      team: `fool`,
      summary: `Thắng một mình nếu bị dân làng trục xuất.`,
    },
    "giao-chu": {
      name: `Giáo chủ`,
      team: `cult`,
      summary: `Mỗi đêm chẵn thu nạp một người vào giáo phái, tín đồ không biết Giáo chủ là ai. Thắng khi mọi người còn sống đều là tín đồ.`,
    },
    "phong-hoa": {
      name: `Kẻ phóng hỏa`,
      team: `arsonist`,
      summary: `Mỗi đêm tẩm xăng một người, hoặc châm lửa thiêu hết người đã bị tẩm. Thắng khi hết Sói và còn tối đa một người khác.`,
    },
  },
  ca = {
    wolves: `Phe Sói`,
    village: `Phe Dân làng`,
    fool: `Thằng khờ`,
    lovers: `Đôi tình nhân`,
    cult: `Giáo phái`,
    arsonist: `Kẻ phóng hỏa`,
  },
  la = [60, 90, 120, 180, 240, 300, 600],
  ua = [20, 30, 45, 60, 90],
  da = [20, 30, 40, 60],
  fa = [`all`, `hanged`, `none`],
  pa = (e) => fa.includes(e),
  ma = Object.fromEntries(aa.map((e) => [e, 0]));
function ha(e) {
  let t = Math.min(14, Math.max(5, Math.round(e))),
    n = { ...ma, "tien-tri": 1, "bao-ve": 1 };
  return (
    (n.soi = t >= 14 ? 4 : t >= 10 ? 3 : t >= 7 ? 2 : 1),
    t >= 6 && (n[`phu-thuy`] = 1),
    t >= 8 && (n[`tho-san`] = 1),
    t >= 9 && (n[`thang-kho`] = 1),
    t >= 11 && (n[`thay-dong`] = 1),
    t >= 12 && (n[`phap-su-cam`] = 1),
    (n[`dan-lang`] = t - ga(n)),
    n
  );
}
function ga(e) {
  return aa.reduce((t, n) => t + e[n], 0);
}
function _a(e, t) {
  let n = ga(t);
  if (e < 5) return `Cần ít nhất 5 người chơi.`;
  if (n !== e) return `Có ${n} vai cho ${e} người: số vai phải bằng số người.`;
  if (t.soi < 1) return `Cần ít nhất một Sói.`;
  if ((t.soi + t[`soi-nguyen`] + t[`soi-tien-tri`]) * 2 >= e)
    return `Số Sói phải ít hơn một nửa số người chơi.`;
  for (let e of oa) if (t[e] > 1) return `Chỉ được có một ${sa[e].name}.`;
  return null;
}
var va = {
  roles: ha(5),
  autoRoles: !0,
  discussSeconds: 120,
  voteSeconds: 45,
  nightSeconds: 30,
  revealRoles: `hanged`,
  nightChat: !1,
  chief: !1,
};
function ya(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  if (!aa.every((e) => Number.isInteger(t[e]) && t[e] >= 0)) return !1;
  let n = t;
  return n.soi >= 1 && oa.every((e) => n[e] <= 1) && ga(n) <= 14;
}
function ba(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return (
    ya(t.roles) &&
    typeof t.autoRoles == `boolean` &&
    la.includes(t.discussSeconds) &&
    ua.includes(t.voteSeconds) &&
    da.includes(t.nightSeconds) &&
    pa(t.revealRoles) &&
    typeof t.nightChat == `boolean` &&
    typeof t.chief == `boolean`
  );
}
function xa(e) {
  return ia.includes(e);
}
function Sa(e) {
  return aa.includes(e);
}
var Ca = `ma_soi:private`;
function wa(e) {
  return `Ghế ${e}`;
}
var Ta = b(
    {
      title: `Ma Sói`,
      patchMs: 200,
      minimumPlayers: 5,
      playerCapacity: 14,
      ranked: !1,
      spectators: !0,
      hiddenInfo: !0,
      kickVoteMinimum: 4,
      roleNames: Object.fromEntries(Object.entries(sa).map(([e, t]) => [e, t.name])),
      art: { pieces: [`default`], background: [`default`] },
    },
    { defaults: va, isValid: ba },
  ),
  Ea = [`1`, `2`, `3`, `4`, `5`, `6`],
  Da = { 1: `#e5463d`, 2: `#2f6fe0`, 3: `#2ea84a`, 4: `#f2c23a`, 5: `#9b5de5`, 6: `#f07ab0` },
  Oa = [0, 20, 30, 45],
  ka = [`time`, `rounds`, `bankruptcy`],
  Aa = [20, 30, 45, 60],
  ja = [10, 15, 20, 30],
  Ma = [1500, 2e3, 2500],
  Na = [`landing`, `group`],
  Pa = {
    turnSeconds: 30,
    endMode: `time`,
    limitMinutes: 30,
    limitRounds: 20,
    startingCash: 1500,
    auctions: !0,
    buildRule: `landing`,
    buyout: !1,
    trades: !0,
  },
  Fa = (e, t) => e.includes(t);
function Ia(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return (
    Fa(Oa, t.turnSeconds) &&
    Fa(ka, t.endMode) &&
    Fa(Aa, t.limitMinutes) &&
    Fa(ja, t.limitRounds) &&
    Fa(Ma, t.startingCash) &&
    typeof t.auctions == `boolean` &&
    Fa(Na, t.buildRule) &&
    typeof t.buyout == `boolean` &&
    typeof t.trades == `boolean`
  );
}
var La = {
  rollMs: 1800,
  rollResultMs: 650,
  moveFocusMs: 320,
  moveStartPauseMs: 420,
  hopMs: 170,
  jumpMs: 650,
  landMs: 350,
  payMs: 650,
  cardWaitMs: 500,
  cardMs: 800,
  cardDoneMs: 250,
  buyMs: 1050,
  auctionMs: 1400,
  soldMs: 1600,
  buildMs: 600,
  bankruptMs: 1400,
  eventMs: 1200,
  targetMs: 800,
  otherMs: 250,
};
function Ra(e) {
  return (e < 0 ? `-` : ``) + String(Math.abs(Math.round(e))).replace(/\B(?=(\d{3})+(?!\d))/g, `.`);
}
var za = b(
    {
      title: `Cờ Tỷ Phú`,
      minimumPlayers: 1,
      tableMinimum: 2,
      playerCapacity: 6,
      ranked: !1,
      spectators: !0,
      art: {},
    },
    { defaults: Pa, isValid: Ia },
  ),
  Ba = [`wood`, `brick`, `wool`, `grain`, `ore`],
  Va = [`forest`, `hills`, `pasture`, `fields`, `mountains`, `desert`],
  Ha = {
    forest: `wood`,
    hills: `brick`,
    pasture: `wool`,
    fields: `grain`,
    mountains: `ore`,
    desert: null,
  },
  Ua = Math.sqrt(3),
  Wa = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, 0],
    [-1, 1],
    [0, 1],
  ];
function Ga(e) {
  let t = (Math.PI / 180) * (60 * e - 90);
  return { x: Math.cos(t), y: Math.sin(t) };
}
function Ka() {
  let e = [];
  for (let t = -2; t <= 2; t++)
    for (let n = -2; n <= 2; n++) Math.abs(n + t) <= 2 && e.push({ q: n, r: t });
  let t = new Map(),
    n = [],
    r = new Map(),
    i = [],
    a = e.map(({ q: e, r: a }, o) => {
      let s = Ua * (e + a / 2),
        c = 1.5 * a,
        l = Array.from({ length: 6 }, (e, r) => {
          let i = Ga(r),
            a = { x: s + i.x, y: c + i.y },
            l = `${Math.round(a.x * 1e3)},${Math.round(a.y * 1e3)}`,
            u = t.get(l);
          return (
            u === void 0 &&
              ((u = n.length), t.set(l, u), n.push({ ...a, tiles: [], edges: [], neighbors: [] })),
            n[u].tiles.push(o),
            u
          );
        });
      return {
        id: o,
        q: e,
        r: a,
        x: s,
        y: c,
        corners: l,
        sides: l.map((e, t) => {
          let a = l[(t + 1) % 6],
            s = e < a ? `${e}-${a}` : `${a}-${e}`,
            c = r.get(s);
          return (
            c === void 0 &&
              ((c = i.length),
              r.set(s, c),
              i.push({ a: Math.min(e, a), b: Math.max(e, a), tiles: [] }),
              n[e].edges.push(c),
              n[a].edges.push(c),
              n[e].neighbors.push(a),
              n[a].neighbors.push(e)),
            i[c].tiles.push(o),
            c
          );
        }),
      };
    }),
    o = new Map(e.map(({ q: e, r: t }, n) => [`${e},${t}`, n])),
    s = a.map((e) => ({
      ...e,
      neighbors: Wa.map(([t, n]) => o.get(`${e.q + t},${e.r + n}`)).filter((e) => e !== void 0),
    })),
    c = (e) => ({ x: (n[e.a].x + n[e.b].x) / 2, y: (n[e.a].y + n[e.b].y) / 2 }),
    l = i
      .map((e, t) => ({ id: t, edge: e }))
      .filter(({ edge: e }) => e.tiles.length === 1)
      .sort((e, t) => {
        let n = c(e.edge),
          r = c(t.edge);
        return Math.atan2(n.y, n.x) - Math.atan2(r.y, r.x);
      })
      .map(({ id: e }) => e);
  return {
    tiles: s,
    vertices: n.map((e, t) => ({ id: t, ...e })),
    edges: i.map((e, t) => ({ id: t, ...e })),
    coast: l,
  };
}
var qa = Ka(),
  Ja = [0, 3, 7, 10, 13, 17, 20, 23, 27],
  Ya = [`any`, `wool`, `any`, `any`, `brick`, `wood`, `any`, `grain`, `ore`];
[
  ...[, , , ,].fill(`forest`),
  ...[, , , ,].fill(`pasture`),
  ...[, , , ,].fill(`fields`),
  ...[, , ,].fill(`hills`),
  ...[, , ,].fill(`mountains`),
];
var Xa = {
    terrains: [
      `mountains`,
      `pasture`,
      `forest`,
      `fields`,
      `hills`,
      `pasture`,
      `hills`,
      `fields`,
      `forest`,
      `desert`,
      `forest`,
      `mountains`,
      `forest`,
      `mountains`,
      `fields`,
      `pasture`,
      `hills`,
      `fields`,
      `pasture`,
    ],
    numbers: [10, 2, 9, 12, 6, 4, 10, 9, 11, null, 3, 8, 8, 3, 4, 5, 5, 6, 11],
    ports: ((e) => Ja.map((t, n) => ({ edge: qa.coast[t], kind: e[n] })))(Ya),
  },
  Za = () => ({ wood: 0, brick: 0, wool: 0, grain: 0, ore: 0 }),
  Qa = {
    road: { wood: 1, brick: 1, wool: 0, grain: 0, ore: 0 },
    settlement: { wood: 1, brick: 1, wool: 1, grain: 1, ore: 0 },
    city: { wood: 0, brick: 0, wool: 0, grain: 2, ore: 3 },
    dev: { wood: 0, brick: 0, wool: 1, grain: 1, ore: 1 },
  },
  $a = { road: 15, settlement: 5, city: 4 },
  eo = [`knight`, `roads`, `plenty`, `monopoly`, `point`],
  to = { knight: 14, roads: 2, plenty: 2, monopoly: 2, point: 5 },
  no = (e) => Ba.reduce((t, n) => t + e[n], 0),
  ro = (e, t) => Ba.every((n) => e[n] >= t[n]),
  io = (e) => Ba.flatMap((t) => Array(e[t]).fill(t));
function ao(e, t, n, r) {
  let i = qa.vertices[n];
  return !i || e.vertices[n]
    ? `OCCUPIED`
    : i.neighbors.some((t) => e.vertices[t])
      ? `TOO_CLOSE`
      : !r && !i.edges.some((n) => e.edges[n] === t)
        ? `NOT_CONNECTED`
        : null;
}
function oo(e, t, n, r) {
  let i = qa.edges[n];
  if (!i || e.edges[n]) return `OCCUPIED`;
  if (r !== void 0) return i.a === r || i.b === r ? null : `NOT_CONNECTED`;
  let a = (r) => {
    let i = e.vertices[r];
    return i ? i.seat === t : qa.vertices[r].edges.some((r) => r !== n && e.edges[r] === t);
  };
  return a(i.a) || a(i.b) ? null : `NOT_CONNECTED`;
}
function so(e, t, n) {
  let r = e.vertices[n];
  return !r || r.seat !== t ? `NOT_YOURS` : r.city ? `OCCUPIED` : null;
}
var co = (e, t, n) => qa.vertices.filter((r) => !ao(e, t, r.id, n)).map((e) => e.id),
  lo = (e, t, n) => qa.edges.filter((r) => !oo(e, t, r.id, n)).map((e) => e.id),
  uo = (e, t) => qa.vertices.filter((n) => !so(e, t, n.id)).map((e) => e.id);
function fo(e, t) {
  let n = e.vertices.filter((e) => e?.seat === t);
  return {
    road: e.edges.filter((e) => e === t).length,
    settlement: n.filter((e) => !e.city).length,
    city: n.filter((e) => e.city).length,
  };
}
function po(e, t, n) {
  let r = { wood: 4, brick: 4, wool: 4, grain: 4, ore: 4 };
  for (let i of e.ports) {
    let e = qa.edges[i.edge];
    if (t.vertices[e.a]?.seat === n || t.vertices[e.b]?.seat === n)
      for (let e of Ba) {
        let t = i.kind === `any` ? 3 : i.kind === e ? 2 : 4;
        r[e] = Math.min(r[e], t);
      }
  }
  return r;
}
function mo(e, t) {
  return no(e) > 0 && no(t) > 0 && Ba.every((n) => !(e[n] > 0 && t[n] > 0));
}
function ho(e, t, n) {
  let r = 0;
  for (let i of Ba) if (t[i] % e[i] !== 0 || ((r += t[i] / e[i]), t[i] > 0 && n[i] > 0)) return !1;
  return r > 0 && r === no(n);
}
var go = [0, 30, 60, 90],
  _o = [8, 9, 10, 11, 12],
  vo = [`pixel`, `classic`],
  yo = { turnSeconds: 60, victoryPoints: 10, look: `classic` },
  bo = (e, t) => e.includes(t);
function xo(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return bo(go, t.turnSeconds) && bo(_o, t.victoryPoints) && (t.look === void 0 || bo(vo, t.look));
}
var So = `khai-hoang:hand`,
  Co = {
    knight: `Hiệp sĩ`,
    roads: `Mở đường`,
    plenty: `Được mùa`,
    monopoly: `Độc quyền`,
    point: `Điểm thưởng`,
  },
  wo = b(
    {
      title: `Khai Hoang`,
      minimumPlayers: 1,
      tableMinimum: 3,
      playerCapacity: 4,
      ranked: !1,
      spectators: !0,
      art: {},
    },
    { defaults: yo, isValid: xo },
  ),
  To = [`default`, `classic`, `hand-drawn`],
  Eo = [`C`, `D`, `H`, `S`],
  Do = [`2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `J`, `Q`, `K`, `A`],
  Oo = Eo.flatMap((e) => Do.map((t) => `${e}${t}`)),
  ko = (e) => e.slice(1),
  Ao = [`1`, `2`, `3`, `4`],
  jo = [`Q`, `K`, `A`],
  Mo = [`red`, `blue`, `yellow`, `green`, `white`, `purple`],
  No = {
    red: `đỏ`,
    blue: `xanh dương`,
    yellow: `vàng`,
    green: `xanh lá`,
    white: `trắng`,
    purple: `tím`,
  },
  Po = (e) => Array.from({ length: 6 }, (e, t) => t).filter((t) => (e >> t) & 1);
function Fo() {
  let e = [`S`, `H`, `D`, `C`, `S`, `H`],
    t = [],
    n = 0;
  for (let r of jo) for (let i of e) t.push({ id: n++, rank: r, art: `${i}${r}` });
  return (
    t.push({ id: n++, rank: `JOKER`, art: `JOKER` }, { id: n++, rank: `JOKER`, art: `JOKER` }), t
  );
}
var Io = (e, t) => e.rank === t || e.rank === `JOKER`,
  Lo = `bai-bip:hand`,
  Ro = [0, 20, 30, 45],
  zo = { turnSeconds: 30 };
function Bo(e) {
  return typeof e != `object` || !e ? !1 : Ro.includes(e.turnSeconds);
}
var Vo = { Q: `Q`, K: `K`, A: `A`, JOKER: `Joker` },
  Ho = b(
    {
      title: `Bài bịp`,
      minimumPlayers: 2,
      playerCapacity: 4,
      ranked: !1,
      spectators: !0,
      art: { deck: To },
    },
    { defaults: zo, isValid: Bo },
  ),
  Uo = [`1`, `2`, `3`, `4`],
  Wo = [0, 15, 20, 30],
  Go = { turnSeconds: 20 };
function Ko(e) {
  return typeof e != `object` || !e ? !1 : Wo.includes(e.turnSeconds);
}
var qo = { shuffleMs: 900, stepMs: 80, flightMs: 380 },
  Jo = `tien-len:hand`,
  Yo = b(
    {
      title: `Tiến lên`,
      minimumPlayers: 2,
      playerCapacity: 4,
      ranked: !1,
      spectators: !0,
      art: { deck: To },
    },
    { defaults: Go, isValid: Ko },
  ),
  Xo = [`1`, `2`, `3`, `4`, `5`, `6`],
  Zo = [1e3, 2e3, 5e3],
  Qo = [5, 8, 12],
  $o = [15, 20, 30, 45],
  es = [
    20, 30, 40, 60, 80, 100, 150, 200, 300, 400, 600, 800, 1e3, 1500, 2e3, 3e3, 4e3, 6e3, 8e3, 1e4,
  ];
function ts(e, t) {
  let n = es[Math.min(e, es.length - 1)],
    r = Math.round((n * t) / 1e3);
  return { small: Math.floor(r / 2), big: r };
}
var ns = { startingChips: 1e3, blindHands: 8, turnSeconds: 20 };
function rs(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Zo.includes(t.startingChips) && Qo.includes(t.blindHands) && $o.includes(t.turnSeconds);
}
var is = `poker:hand`,
  as = b(
    {
      title: `Poker`,
      minimumPlayers: 2,
      playerCapacity: 6,
      ranked: !1,
      spectators: !0,
      art: { deck: To },
    },
    { defaults: ns, isValid: rs },
  ),
  os = [`1`, `2`, `3`, `4`, `5`, `6`],
  ss = [`duke`, `assassin`, `captain`, `ambassador`, `contessa`],
  cs = {
    duke: `Tể Tướng`,
    assassin: `Thích Khách`,
    captain: `Tướng Quân`,
    ambassador: `Sứ Thần`,
    contessa: `Hoàng Hậu`,
  },
  ls = [`income`, `foreignAid`, `coup`, `tax`, `assassinate`, `steal`, `exchange`],
  us = {
    income: `Thu nhập`,
    foreignAid: `Xin viện trợ`,
    coup: `Đảo chính`,
    tax: `Thu thuế`,
    assassinate: `Ám sát`,
    steal: `Cướp`,
    exchange: `Đổi bài`,
  },
  ds = {
    income: null,
    foreignAid: null,
    coup: null,
    tax: `duke`,
    assassinate: `assassin`,
    steal: `captain`,
    exchange: `ambassador`,
  },
  fs = { income: 0, foreignAid: 0, coup: 7, tax: 0, assassinate: 3, steal: 0, exchange: 0 },
  ps = {
    income: [],
    foreignAid: [`duke`],
    coup: [],
    tax: [],
    assassinate: [`contessa`],
    steal: [`captain`, `ambassador`],
    exchange: [],
  },
  ms = (e) => e === `coup` || e === `assassinate` || e === `steal`,
  hs = `dao-chinh:hand`,
  gs = [30, 45, 60],
  _s = [10, 15, 20],
  vs = { turnSeconds: 45, reactSeconds: 15 };
function ys(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return gs.includes(t.turnSeconds) && _s.includes(t.reactSeconds);
}
var bs = {
    declare: 1100,
    coin: 190,
    coinFlight: 520,
    coinSettle: 650,
    income: 2e3,
    collect: 600,
    block: 1100,
    pass: 0,
    challengeStamp: 800,
    suspense: 1500,
    flip: 800,
    verdict: 1800,
    swap: 2050,
    assassinate: 1300,
    coup: 1900,
    lose: 1700,
    eliminate: 1600,
    exchange: 1200,
    win: 3500,
  },
  xs = {
    parade: 900,
    paradeStep: 430,
    shuffle: 4050,
    deal: 5500,
    dealSpan: 2400,
    reveal: 8400,
    coins: 9400,
    starter: 11100,
    total: 14100,
  },
  Ss = bs.challengeStamp + bs.suspense + bs.flip + bs.verdict;
function Cs(e) {
  let t = bs;
  switch (e.kind) {
    case `declare`:
      return e.move === `income` ? t.income + t.collect : t.declare;
    case `coins`:
      return Math.max(0, Math.abs(e.amount ?? 0) - 1) * t.coin + t.coinFlight + t.coinSettle;
    case `pass`:
      return t.pass;
    case `block`:
      return t.block;
    case `challenge`:
      return Ss;
    case `swap`:
      return t.swap;
    case `strike`:
      return e.move === `coup` ? t.coup : t.assassinate;
    case `blocked`:
      return 500;
    case `lose`:
      return t.lose;
    case `eliminated`:
      return t.eliminate;
    case `exchange`:
      return t.exchange;
    case `win`:
      return t.win;
  }
}
function ws(e) {
  return e.reduce((e, t) => e + Cs(t), 0);
}
var Ts = b(
    {
      title: `Đảo Chính`,
      minimumPlayers: 1,
      tableMinimum: 2,
      playerCapacity: 6,
      ranked: !1,
      spectators: !0,
      art: {},
    },
    { defaults: vs, isValid: ys },
  ),
  Es = 252e5,
  Ds = 864e5;
function Os(e = Date.now()) {
  return new Date(new Date(e).getTime() + Es).toISOString().slice(0, 10);
}
function ks(e) {
  return typeof e == `string` && /^\d{4}-\d{2}-\d{2}$/.test(e) && As(e) !== null;
}
function As(e) {
  let t = Date.parse(`${e}T00:00:00Z`);
  return Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== e ? null : t - Es;
}
function js(e) {
  return As(e) + Ds;
}
function Ms(e, t = 1) {
  return Os(As(e) - (t - 1) * Ds - 1);
}
var Ns = { J: 11, Q: 12, K: 13, A: 14 },
  Ps = (e) => Ns[ko(e)] ?? Number(ko(e));
function Fs(e) {
  return e[0] === `D` ? `weapon` : e[0] === `H` ? `potion` : `monster`;
}
var Is = Oo.filter((e) => Fs(e) === `monster` || Ps(e) <= 10);
function Ls(e, t, n) {
  if (!e) return !1;
  let r = t.at(-1);
  return r === void 0 || Ps(n) < Ps(r);
}
function Rs(e, t) {
  return Math.max(0, Ps(e) - (t ? Ps(t) : 0));
}
function zs(e, t, n) {
  switch (Fs(e)) {
    case `weapon`:
      return { kind: `equip`, value: Ps(e) };
    case `potion`:
      return t.potionUsed
        ? { kind: `waste` }
        : { kind: `heal`, amount: Math.min(20 - t.hp, Ps(e)) };
    case `monster`: {
      let r = n && Ls(t.weapon, t.slain, e);
      return { kind: `fight`, damage: Rs(e, r ? t.weapon : null), weapon: r };
    }
  }
}
var Bs = [`1`, `2`, `3`, `4`],
  Vs = {};
function Hs(e) {
  if (typeof e != `object` || !e || Array.isArray(e)) return !1;
  let { seed: t, daily: n, retryDay: r } = e;
  return (t === void 0 || Us(t)) && (n === void 0 || n === !0) && (r === void 0 || ks(r));
}
function Us(e) {
  return typeof e == `number` && Number.isInteger(e) && e >= 0 && e <= 4294967295;
}
var Ws = `scoundrel:run`,
  Gs = { monster: `Quái`, weapon: `Vũ khí`, potion: `Bình máu` },
  Ks = {
    deal: 85,
    dealFlight: 360,
    fight: 480,
    bigHit: 140,
    equip: 460,
    heal: 560,
    waste: 420,
    avoid: 620,
    death: 1700,
    clear: 1500,
  };
function qs(e) {
  switch (e.kind) {
    case `deal`:
      return Ks.deal * Math.max(0, e.cards.length - 1) + Ks.dealFlight;
    case `fight`:
      return Ks.fight + (e.damage >= 7 ? Ks.bigHit : 0);
    default:
      return Ks[e.kind];
  }
}
var Js = b(
    {
      title: `Scoundrel`,
      minimumPlayers: 1,
      playerCapacity: 4,
      ranked: !1,
      spectators: !0,
      daily: !0,
      art: { deck: To },
    },
    { defaults: Vs, isValid: Hs },
  ),
  Ys = [`A`, `B`];
function Xs(e) {
  return e === `A` || e === `B` ? e : null;
}
var Zs = [8, 10],
  Qs = [0, 10, 20, 30, 60],
  $s = 1.25,
  ec = { 8: [4, 3, 3, 2, 2], 10: [5, 4, 3, 3, 2] },
  tc = { gridSize: 10, shootAgainOnHit: !0, allowTouching: !1, turnSeconds: 30 };
function nc(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return (
    Zs.includes(t.gridSize) &&
    typeof t.shootAgainOnHit == `boolean` &&
    typeof t.allowTouching == `boolean` &&
    Qs.includes(t.turnSeconds)
  );
}
var rc = `battleship:fleet`;
function ic(e) {
  return Array.from({ length: e.length }, (t, n) => ({
    x: e.x + (e.horizontal ? n : 0),
    y: e.y + (e.horizontal ? 0 : n),
  }));
}
function ac(e, t) {
  let n = ec[t];
  return e.length === n.length ? e.map((e, t) => ({ ...e, length: n[t] })) : null;
}
function oc(e, t) {
  let { gridSize: n, allowTouching: r } = t,
    i = new Set(),
    a = new Map();
  for (let [t, r] of e.entries())
    for (let { x: e, y: o } of ic(r)) {
      if (e < 0 || o < 0 || e >= n || o >= n) {
        i.add(t);
        continue;
      }
      let r = a.get(o * n + e) ?? [];
      if (r.length > 0) {
        i.add(t);
        for (let e of r) i.add(e);
      }
      (r.push(t), a.set(o * n + e, r));
    }
  if (r) return i;
  for (let [e, t] of a) {
    let r = e % n,
      o = Math.floor(e / n);
    for (let e = -1; e <= 1; e++)
      for (let s = -1; s <= 1; s++)
        if (!(r + s < 0 || r + s >= n)) {
          for (let c of a.get((o + e) * n + (r + s)) ?? [])
            if (!t.includes(c)) for (let e of t) i.add(e);
        }
  }
  return i;
}
function sc(e, t) {
  return oc(e, t).size === 0;
}
function cc(e) {
  let t = [];
  for (let n = 0; n + 3 < e.length; n += 4)
    t.push({ x: e[n], y: e[n + 1], horizontal: e[n + 2] === 1, length: e[n + 3] });
  return t;
}
function lc(e, t = Math.random) {
  let { gridSize: n } = e;
  for (;;) {
    let r = [];
    for (let i of ec[n]) {
      let a = !1;
      for (let o = 0; o < 200 && !a; o++) {
        let o = t() < 0.5,
          s = {
            horizontal: o,
            length: i,
            x: Math.floor(t() * (n - (o ? i - 1 : 0))),
            y: Math.floor(t() * (n - (o ? 0 : i - 1))),
          };
        sc([...r, s], e) && (r.push(s), (a = !0));
      }
      if (!a) break;
    }
    if (r.length === ec[n].length) return r;
  }
}
var uc = b(
    {
      title: `Bắn Tàu`,
      path: `ban-tau`,
      minimumPlayers: 2,
      playerCapacity: 2,
      ranked: !0,
      spectators: !0,
      quickPlay: !0,
      art: {},
    },
    { defaults: tc, isValid: nc },
  ),
  dc = [`vi`, `en`],
  fc = { vi: `Tiếng Việt`, en: `English` },
  pc = [10, 15, 20, 30],
  mc = [1, 2, 3],
  hc = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  gc = (e) => Math.ceil(e / 2),
  _c = {
    language: `vi`,
    enLinkLetters: 1,
    turnSeconds: 15,
    speedUp: !0,
    lives: 2,
    seats: 6,
    blockDeadEnds: !1,
  };
function vc(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return (
    dc.includes(t.language) &&
    (t.enLinkLetters === 1 || t.enLinkLetters === 2) &&
    pc.includes(t.turnSeconds) &&
    typeof t.blockDeadEnds == `boolean` &&
    (t.speedUp === void 0 || typeof t.speedUp == `boolean`) &&
    (t.lives === void 0 || mc.includes(t.lives)) &&
    (t.seats === void 0 || hc.includes(t.seats))
  );
}
var yc = (e) => ({
    ...e,
    speedUp: e.speedUp ?? _c.speedUp,
    lives: e.lives ?? _c.lives,
    seats: e.seats ?? _c.seats,
  }),
  bc = b(
    { title: `Nối Từ`, minimumPlayers: 2, playerCapacity: 12, ranked: !1, spectators: !0, art: {} },
    { defaults: _c, isValid: vc },
  ),
  xc = [0, 30, 60, 90],
  Sc = { turnSeconds: 60, farmers: !0 };
function Cc(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return xc.includes(t.turnSeconds) && typeof t.farmers == `boolean`;
}
var wc = 80;
function Tc(e) {
  if (!e) return ``;
  let t = (e) => String(e + wc).padStart(3, `0`);
  return `${t(e.x)}${t(e.y)}${e.rot}`;
}
function Ec(e) {
  let t = /^(\d{3})(\d{3})([0-3])$/.exec(e);
  return t ? { x: Number(t[1]) - wc, y: Number(t[2]) - wc, rot: Number(t[3]) } : null;
}
var Dc = `carcassonne:ping`,
  Oc = 1e3,
  kc = {
    start: 1400,
    turn: 500,
    draw: 2200,
    discard: 1600,
    place: 1300,
    meeple: 800,
    scoreTrace: 900,
    scoreTile: 70,
    scoreShield: 250,
    scorePoints: 1500,
    scoreEmpty: 900,
    finalGlide: 700,
    finalCount: 1600,
    end: 3e3,
  },
  Ac = b(
    {
      title: `Lãnh Địa`,
      path: `lanh-dia`,
      minimumPlayers: 1,
      tableMinimum: 2,
      playerCapacity: 5,
      ranked: !1,
      spectators: !0,
      art: { board: [`default`, `cozy`, `medieval`] },
    },
    { defaults: Sc, isValid: Cc },
  ),
  jc = { civilian: `Dân thường`, undercover: `Gián điệp`, mrWhite: `Mr. White` },
  Mc = { civilians: `Dân thường`, undercover: `Phe Gián điệp`, mrWhite: `Mr. White` },
  Nc = [
    { id: `do-an`, name: `Đồ ăn` },
    { id: `dong-vat`, name: `Động vật` },
    { id: `nghe-nghiep`, name: `Nghề nghiệp` },
    { id: `dia-diem`, name: `Địa điểm` },
    { id: `do-vat`, name: `Đồ vật` },
    { id: `giai-tri`, name: `Giải trí` },
    { id: `the-thao`, name: `Thể thao` },
    { id: `thien-nhien`, name: `Thiên nhiên` },
    { id: `truong-hoc`, name: `Trường học` },
    { id: `thoi-trang`, name: `Thời trang` },
    { id: `co-tich`, name: `Cổ tích` },
  ],
  Pc = [20, 30, 45, 60],
  Fc = [30, 45, 60, 90, 120, 180],
  Ic = [20, 30, 45, 60];
function Lc(e) {
  let t = Math.min(12, Math.max(3, Math.round(e)));
  return { undercoverCount: t >= 12 ? 4 : t >= 9 ? 3 : t >= 7 ? 2 : 1, mrWhiteCount: +(t >= 5) };
}
function Rc(e, t) {
  if (e < 3) return `Cần ít nhất 3 người chơi.`;
  if (t.undercoverCount < 1) return `Cần ít nhất một Gián điệp.`;
  if (t.mrWhiteCount > 1) return `Chỉ được có một Mr. White.`;
  let n = t.undercoverCount + t.mrWhiteCount;
  return n >= e - n ? `Gián điệp và Mr. White phải ít hơn số Dân thường.` : null;
}
var zc = {
  theme: `random`,
  autoRoles: !0,
  ...Lc(3),
  clueSeconds: 20,
  discussSeconds: 45,
  voteSeconds: 20,
};
function Bc(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return (
    (t.theme === `random` || Nc.some((e) => e.id === t.theme)) &&
    typeof t.autoRoles == `boolean` &&
    Number.isInteger(t.undercoverCount) &&
    t.undercoverCount >= 1 &&
    t.undercoverCount <= 12 &&
    (t.mrWhiteCount === 0 || t.mrWhiteCount === 1) &&
    Pc.includes(t.clueSeconds) &&
    Fc.includes(t.discussSeconds) &&
    Ic.includes(t.voteSeconds)
  );
}
var Vc = `undercover:private`,
  Hc = b(
    {
      title: `Gián điệp`,
      patchMs: 200,
      path: `gian-diep`,
      minimumPlayers: 3,
      playerCapacity: 12,
      ranked: !1,
      spectators: !0,
      hiddenInfo: !0,
      kickVoteMinimum: 4,
      roleNames: jc,
      art: {},
    },
    { defaults: zc, isValid: Bc },
  ),
  Uc = [`banh-mi`, `tra-sua`, `pho`, `ca-phe`, `non-la`],
  Wc = [
    `bomb`,
    `defuse`,
    `nope`,
    `attack`,
    `skip`,
    `favor`,
    `shuffle`,
    `peek`,
    ...Uc,
    `reflect`,
    `reverse`,
    `bottom`,
    `steal`,
    `wild`,
  ],
  Gc = {
    bomb: 4,
    defuse: 6,
    nope: 5,
    attack: 4,
    skip: 4,
    favor: 4,
    shuffle: 4,
    peek: 5,
    "banh-mi": 4,
    "tra-sua": 4,
    pho: 4,
    "ca-phe": 4,
    "non-la": 4,
  },
  Kc = { reflect: 3, reverse: 4, bottom: 4, steal: 3, wild: 4 },
  qc = {
    bomb: `01-meo-no`,
    defuse: `02-go-bom`,
    nope: `03-khong`,
    attack: `05-tan-cong`,
    skip: `06-bo-luot`,
    favor: `07-xin-xo`,
    shuffle: `08-xao-bai`,
    peek: `09-xem-truoc`,
    "banh-mi": `10-meo-banh-mi`,
    "tra-sua": `11-meo-tra-sua`,
    pho: `12-meo-pho`,
    "ca-phe": `13-meo-ca-phe`,
    "non-la": `14-meo-non-la`,
    reflect: `15-phan-don`,
    reverse: `16-dao-chieu`,
    bottom: `17-boc-day`,
    steal: `18-trom-vat`,
    wild: `19-meo-lieu`,
  },
  Jc = `04-mat-sau`,
  Yc = {
    bomb: `Mèo Nổ`,
    defuse: `Gỡ Bom`,
    nope: `Không`,
    attack: `Tấn Công`,
    skip: `Bỏ Lượt`,
    favor: `Xin Xỏ`,
    shuffle: `Xáo Bài`,
    peek: `Xem Trước`,
    "banh-mi": `Mèo Bánh Mì`,
    "tra-sua": `Mèo Trà Sữa`,
    pho: `Mèo Phở`,
    "ca-phe": `Mèo Cà Phê`,
    "non-la": `Mèo Nón Lá`,
    reflect: `Phản Đòn`,
    reverse: `Đảo Chiều`,
    bottom: `Bốc Đáy`,
    steal: `Trộm Vặt`,
    wild: `Mèo Liều`,
  },
  Xc = (e) => e === `wild` || Uc.includes(e);
function Zc(e) {
  if (!e.every(Xc)) return null;
  let t = e.filter((e) => e !== `wild`);
  return e.length === 5
    ? new Set(t).size === t.length
      ? `five`
      : null
    : (e.length !== 2 && e.length !== 3) || new Set(t).size > 1
      ? null
      : e.length === 2
        ? `pair`
        : `triple`;
}
var Qc = { turn: 30, defuse: 10, hide: 10, give: 15, pick: 15 },
  $c = 5e3,
  el = { expansion: !1 };
function tl(e) {
  return typeof e == `object` && !!e && typeof e.expansion == `boolean`;
}
var nl = {
    deal: 2100,
    play: 700,
    nope: 700,
    reflect: 800,
    fizzle: 400,
    attack: 900,
    skip: 600,
    shuffle: 900,
    peek: 1500,
    reverse: 800,
    transfer: 800,
    miss: 700,
    pickDiscard: 800,
    draw: 1650,
    bomb: 1400,
    defused: 1100,
    hidden: 700,
    exploded: 2200,
    left: 800,
  },
  rl = (e) => e.reduce((e, t) => e + nl[t.kind], 0),
  il = `meo-no:private`,
  al = b(
    { title: `Mèo Nổ`, minimumPlayers: 2, playerCapacity: 5, ranked: !1, spectators: !0, art: {} },
    { defaults: el, isValid: tl },
  ),
  ol = [`classic`, `relaxed`],
  sl = [1, 2],
  cl = { ruleset: `classic`, diceCount: 2 };
function ll(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return ol.includes(t.ruleset) && sl.includes(t.diceCount);
}
var ul = {
    roll: 1300,
    noMove: 700,
    exit: 1e3,
    hopPerCell: 260,
    kick: 1800,
    home: 1200,
    extraRoll: 400,
    leave: 800,
    win: 5e3,
    turn: 900,
  },
  dl = b(
    {
      title: `Cờ Cá Ngựa`,
      minimumPlayers: 2,
      playerCapacity: 4,
      ranked: !1,
      spectators: !0,
      art: {},
    },
    { defaults: cl, isValid: ll },
  ),
  fl = `Biệt thự Đà Lạt`,
  pl = `ông Hải`,
  ml = `Ông Hải, chủ đồn điền chè`,
  hl = [
    {
      id: `huong`,
      kind: `suspect`,
      name: `Bà Hương`,
      color: `#c0392b`,
      bio: `Chủ tiệm vàng dưới chợ Đà Lạt, bạn làm ăn lâu năm của ông Hải, đang nợ ông một khoản lớn.`,
      motives: [
        `vì món nợ vàng không trả nổi`,
        `để lấy lại cuốn sổ nợ ông Hải giữ`,
        `vì ông Hải định tố tiệm vàng bán vàng giả`,
      ],
    },
    {
      id: `phuc`,
      kind: `suspect`,
      name: `Ông giáo Phúc`,
      color: `#2e8b57`,
      bio: `Thầy giáo già dạy chữ cho con cháu nhà ông Hải, người duy nhất giữ chìa khóa tủ giấy tờ.`,
      motives: [
        `để giấu bản di chúc đã bị sửa`,
        `vì bị đuổi việc sau hai mươi năm`,
        `để giữ kín một lá thư cũ`,
      ],
    },
    {
      id: `vy`,
      kind: `suspect`,
      name: `Cô Vy`,
      color: `#8e5cc4`,
      bio: `Ca sĩ phòng trà Sài Gòn, lên hát trong buổi tiệc tối nay, từng quen ông Hải từ nhiều năm trước.`,
      motives: [
        `vì bị dọa lộ một bí mật cũ`,
        `vì lời hứa cưới năm xưa bị phụ`,
        `để lấy lại chiếc nhẫn đã cầm cố`,
      ],
    },
    {
      id: `tung`,
      kind: `suspect`,
      name: `Anh Tùng`,
      color: `#2f6db5`,
      bio: `Tài xế riêng, giữ xe và chùm chìa khóa của cả biệt thự.`,
      motives: [`để lấy chìa khóa két sắt`, `vì món nợ cờ bạc`, `vì bị ông Hải vu oan ăn cắp`],
    },
    {
      id: `khanh`,
      kind: `suspect`,
      name: `Bác sĩ Khánh`,
      color: `#9a9284`,
      bio: `Bác sĩ gia đình, tuần nào cũng lên thăm bệnh cho ông Hải.`,
      motives: [
        `để che một ca mổ hỏng năm xưa`,
        `vì ông Hải biết chuyện thuốc bị đánh tráo`,
        `để được phần thừa kế đã hứa`,
      ],
    },
    {
      id: `bay`,
      kind: `suspect`,
      name: `Chú Bảy`,
      color: `#d98a2b`,
      bio: `Người làm vườn, sống ở mảnh đất này từ trước khi ông Hải mua lại.`,
      motives: [
        `vì mảnh đất bị ông chủ chiếm`,
        `để giữ ngôi mộ tổ dưới rừng thông`,
        `vì đứa con trai bị ông Hải đuổi đi`,
      ],
    },
    {
      id: `mai`,
      kind: `suspect`,
      name: `Vú Mai`,
      color: `#b8467a`,
      bio: `Vú nuôi đã bế ẵm hai đời con cháu nhà ông Hải, biết mọi ngóc ngách và mọi chuyện trong biệt thự.`,
      motives: [
        `để giữ kín đứa con riêng ông Hải bỏ rơi`,
        `vì bị hứa cho ở lại trọn đời rồi lại bị đuổi đi`,
        `để che chở cậu chủ mà bà nuôi từ tấm bé`,
      ],
    },
    {
      id: `minh`,
      kind: `suspect`,
      name: `Cậu Minh`,
      color: `#1f8a8a`,
      bio: `Con trai út của ông Hải, quen sống phóng túng ở Sài Gòn, vừa bị gọi lên Đà Lạt để nghe cha răn dạy.`,
      motives: [
        `vì sợ bị cha gạch tên khỏi di chúc`,
        `vì món nợ ở trường đua ngựa Phú Thọ`,
        `để được cưới cô gái mà cha cấm`,
      ],
    },
    {
      id: `quan`,
      kind: `suspect`,
      name: `Luật sư Quân`,
      color: `#6f8a2e`,
      bio: `Luật sư của gia đình, giữ bản di chúc và sổ sách đồn điền suốt mười năm qua.`,
      motives: [
        `để che chuyện tiêu lạm tiền đồn điền`,
        `để bản di chúc mới không kịp ký`,
        `vì ông Hải dọa đưa ông ra tòa`,
      ],
    },
  ],
  gl = [
    {
      id: `phong-khach`,
      kind: `place`,
      name: `Phòng khách`,
      color: `#b8875a`,
      at: `trong phòng khách`,
      to: `vào phòng khách`,
      trace: `chiếc gương mặt trời vỡ một góc`,
    },
    {
      id: `ham-ruou`,
      kind: `place`,
      name: `Hầm rượu`,
      color: `#8a4a4a`,
      at: `dưới hầm rượu`,
      to: `xuống hầm rượu`,
      trace: `một chai vang lăn dưới chân kệ`,
    },
    {
      id: `nha-kinh`,
      kind: `place`,
      name: `Nhà kính`,
      color: `#4f9a72`,
      at: `trong nhà kính`,
      to: `vào nhà kính`,
      trace: `chậu lan đổ, đất vương khắp sàn`,
    },
    {
      id: `phong-tranh`,
      kind: `place`,
      name: `Phòng tranh`,
      color: `#a8627c`,
      at: `trong phòng tranh`,
      to: `vào phòng tranh`,
      trace: `một bức tranh lệch khỏi đinh`,
    },
    {
      id: `bep`,
      kind: `place`,
      name: `Bếp`,
      color: `#7d9a52`,
      at: `dưới bếp`,
      to: `xuống bếp`,
      trace: `nồi nước sôi trào chưa ai tắt`,
    },
    {
      id: `ban-cong`,
      kind: `place`,
      name: `Ban công`,
      color: `#5f7fa8`,
      at: `ngoài ban công`,
      to: `ra ban công`,
      trace: `lan can ướt sương còn in dấu tay`,
    },
    {
      id: `gac-xep`,
      kind: `place`,
      name: `Gác xép`,
      color: `#8f7a5a`,
      at: `trên gác xép`,
      to: `lên gác xép`,
      trace: `chiếc rương gỗ bị cạy khóa`,
    },
    {
      id: `phong-piano`,
      kind: `place`,
      name: `Phòng piano`,
      color: `#6c64a0`,
      at: `trong phòng piano`,
      to: `vào phòng piano`,
      trace: `một phím đàn còn kẹt xuống`,
    },
    {
      id: `vuon-thong`,
      kind: `place`,
      name: `Vườn thông`,
      color: `#3f7a52`,
      at: `ngoài vườn thông`,
      to: `ra vườn thông`,
      trace: `vết giày lún trong đất ẩm`,
    },
    {
      id: `thu-phong`,
      kind: `place`,
      name: `Thư phòng`,
      color: `#5a6e8a`,
      at: `trong thư phòng`,
      to: `vào thư phòng`,
      trace: `két sắt mở hé, giấy tờ vương khắp bàn`,
    },
    {
      id: `phong-an`,
      kind: `place`,
      name: `Phòng ăn`,
      color: `#a85a3a`,
      at: `trong phòng ăn`,
      to: `vào phòng ăn`,
      trace: `một chiếc ghế kéo lệch và vệt rượu trên khăn bàn`,
    },
    {
      id: `nha-xe`,
      kind: `place`,
      name: `Nhà xe`,
      color: `#6a7a6a`,
      at: `trong nhà xe`,
      to: `ra nhà xe`,
      trace: `vệt dầu máy kéo dài ra tận cửa`,
    },
    {
      id: `chuong-ngua`,
      kind: `place`,
      name: `Chuồng ngựa`,
      color: `#9a7a3a`,
      at: `ngoài chuồng ngựa`,
      to: `ra chuồng ngựa`,
      trace: `chiếc móng sắt rơi giữa đống rơm`,
    },
  ],
  _l = [
    {
      id: `am-tra`,
      kind: `weapon`,
      name: `Ấm trà`,
      color: `#b5894a`,
      how: `bằng ấm trà đã bỏ thuốc độc`,
      item: `ấm trà bỏ thuốc độc`,
      trace: `mùi hạnh nhân đắng trong chén trà`,
    },
    {
      id: `keo`,
      kind: `weapon`,
      name: `Kéo tỉa cây`,
      color: `#7a8a8f`,
      how: `bằng chiếc kéo tỉa cây`,
      item: `chiếc kéo tỉa cây`,
      trace: `lưỡi kéo còn dính nhựa thông`,
    },
    {
      id: `khan-lua`,
      kind: `weapon`,
      name: `Khăn lụa`,
      color: `#c26a8a`,
      how: `bằng chiếc khăn lụa`,
      item: `chiếc khăn lụa`,
      trace: `một sợi tơ hồng vướng trên cổ áo`,
    },
    {
      id: `tuong-dong`,
      kind: `weapon`,
      name: `Tượng đồng`,
      color: `#a8742a`,
      how: `bằng bức tượng đồng`,
      item: `bức tượng đồng`,
      trace: `bức tượng hạc lệch khỏi bệ`,
    },
    {
      id: `ong-tiem`,
      kind: `weapon`,
      name: `Ống tiêm`,
      color: `#5a8fa8`,
      how: `bằng ống tiêm thuốc ngủ`,
      item: `ống tiêm thuốc ngủ`,
      trace: `vết kim nhỏ trên cổ tay`,
    },
    {
      id: `ruou-vang`,
      kind: `weapon`,
      name: `Chai rượu vang`,
      color: `#7a2f45`,
      how: `bằng chai rượu vang`,
      item: `chai rượu vang`,
      trace: `mảnh thủy tinh vụn và vết rượu đỏ`,
    },
    {
      id: `sung-san`,
      kind: `weapon`,
      name: `Súng săn`,
      color: `#5f6b3a`,
      how: `bằng khẩu súng săn`,
      item: `khẩu súng săn`,
      trace: `mùi thuốc súng còn vương trên rèm`,
    },
    {
      id: `ba-toong`,
      kind: `weapon`,
      name: `Ba toong`,
      color: `#6e4a6a`,
      how: `bằng cây ba toong đầu bạc`,
      item: `cây ba toong đầu bạc`,
      trace: `đầu gậy bạc móp một bên`,
    },
    {
      id: `dao-roc-giay`,
      kind: `weapon`,
      name: `Dao rọc giấy`,
      color: `#a05a5a`,
      how: `bằng con dao rọc giấy`,
      item: `con dao rọc giấy`,
      trace: `phong thư bị rạch dở trên bàn`,
    },
  ],
  vl = [...hl, ...gl, ..._l],
  yl = [`suspect`, `place`, `weapon`],
  bl = { suspect: `Nghi phạm`, place: `Địa điểm`, weapon: `Hung khí` },
  xl = new Map(vl.map((e) => [e.id, e]));
function Sl(e) {
  return xl.get(e);
}
var Cl = { suspect: 6, place: 9, weapon: 6 };
function wl(e, t) {
  let n = e === `suspect` ? hl : e === `place` ? gl : _l;
  return t && t.length > 0 ? n.filter((e) => t.includes(e.id)) : n;
}
function Tl(e) {
  return [e.suspect, e.place, e.weapon];
}
var El = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function Dl(e, t, n) {
  let r = e >>> 0;
  for (let e of t) r = Math.imul(r ^ e.charCodeAt(0), 2654435761) >>> 0;
  return r % n;
}
function Ol(e) {
  return hl.find((t) => t.id === e)?.bio ?? ``;
}
function kl(e, t = 0) {
  let n = hl.find((t) => t.id === e.suspect),
    r = gl.find((t) => t.id === e.place),
    i = _l.find((t) => t.id === e.weapon);
  if (!n || !r || !i) return ``;
  let a = `${e.suspect}:${e.place}:${e.weapon}`,
    o = n.motives[Dl(t, `${a}:motive`, n.motives.length)],
    s = [
      `Đêm mưa ấy, ${pl} gặp nạn ${r.at}. Thủ phạm là ${n.name}, ra tay ${i.how}, ${o}.`,
      `Người ta tìm thấy ${pl} ${r.at}, cạnh đó là ${r.trace}. ${n.name} đã ra tay ${i.how}, ${o}.`,
      `${El(i.trace)} đã tố cáo hung thủ. ${n.name} hẹn ${pl} ${r.at} rồi ra tay ${i.how}, ${o}.`,
      `Khi cả nhà còn mải dự tiệc, ${n.name} lặng lẽ theo ${pl} ${r.to}. ${El(i.item)} là hung khí, còn động cơ: ${o}.`,
    ];
  return s[Dl(t, a, s.length)];
}
function Al(e) {
  let t = [
    `Bữa tiệc ở biệt thự Đà Lạt kết thúc bằng một tiếng thét. ${El(pl)} đã chết, và hung thủ vẫn còn trong nhà.`,
    `Sáng sớm, người ta tìm thấy ${pl} nằm bất động. Cửa nẻo vẫn khóa, và ai cũng có lý do.`,
    `Mưa đêm Đà Lạt xóa sạch dấu chân ngoài vườn. Sáu người trong biệt thự, một kẻ nói dối.`,
  ];
  return t[Dl(e, `opening`, t.length)];
}
function jl(e, t) {
  return t ? `${El(e)} phá được vụ án!` : `${El(e)} đoán sai, bị loại.`;
}
var Ml = [30, 45, 60, 90],
  Nl = { turnSeconds: 45 };
function Pl(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Ml.includes(t.turnSeconds);
}
var Fl = [`notebook`, `suggest`, `accuse`, `card`];
function Il(e) {
  return e === `` || Fl.includes(e);
}
var Ll = `ho-so-mat:private`,
  Rl = b(
    {
      title: `Hồ Sơ Mật`,
      patchMs: 200,
      minimumPlayers: 1,
      tableMinimum: 3,
      playerCapacity: 6,
      ranked: !1,
      spectators: !0,
      hiddenInfo: !0,
      art: {},
    },
    { defaults: Nl, isValid: Pl },
  ),
  zl = { co: `♥`, ro: `♦`, chuon: `♣`, bich: `♠` },
  Bl = [
    `hac-toi`,
    `bien-minh`,
    `ban-thuong`,
    `dai-xa`,
    `ca-trieu`,
    `loi-don`,
    `doi-chat`,
    `mua-chuoc`,
    `vach-mat`,
    `chia-loc`,
    `bong-loc`,
    `mon-khach`,
    `mat-tham`,
    `ngu-su-dai`,
    `be-dang`,
    `thuong-phuong`,
    `kim-bai`,
    `cao-benh`,
    `tai-mat`,
    `cam-tuc`,
    `thu-nac-danh`,
  ],
  Vl = {
    "hac-toi": {
      name: `Dâng sớ hặc tội`,
      type: `action`,
      count: 24,
      text: `Một người trong tầm mất 1 Ân sủng, trừ khi Biện minh.`,
    },
    "bien-minh": { name: `Biện minh`, type: `action`, count: 12, text: `Đỡ một lần bị hặc tội.` },
    "ban-thuong": {
      name: `Được ban thưởng`,
      type: `action`,
      count: 6,
      text: `Hồi 1 Ân sủng. Lá có thể tự dùng khi bạn hết Ân sủng. Không dùng được khi chỉ còn 2 người.`,
    },
    "dai-xa": {
      name: `Đại xá thiên hạ`,
      type: `action`,
      count: 1,
      text: `Cả triều, mỗi người hồi 1 Ân sủng.`,
    },
    "ca-trieu": {
      name: `Cả triều hặc tội`,
      type: `action`,
      count: 1,
      text: `Mọi người khác phải Biện minh, không thì mất 1 Ân sủng.`,
    },
    "loi-don": {
      name: `Lời đồn trong cung`,
      type: `action`,
      count: 2,
      text: `Mọi người khác phải bỏ 1 lá Hặc tội, không thì mất 1 Ân sủng.`,
    },
    "doi-chat": {
      name: `Đối chất trước triều`,
      type: `action`,
      count: 3,
      text: `Hai người lần lượt bỏ lá Hặc tội. Ai hết trước mất 1 Ân sủng.`,
    },
    "mua-chuoc": {
      name: `Mua chuộc`,
      type: `action`,
      count: 4,
      text: `Lấy 1 lá của người ở khoảng cách 1.`,
    },
    "vach-mat": { name: `Vạch mặt`, type: `action`, count: 4, text: `Bỏ 1 lá của bất kỳ ai.` },
    "chia-loc": {
      name: `Chia lộc`,
      type: `action`,
      count: 2,
      text: `Lật bài bằng số người, mỗi người chọn 1 lá.`,
    },
    "bong-loc": { name: `Bổng lộc`, type: `action`, count: 4, text: `Rút 2 lá.` },
    "mon-khach": { name: `Môn khách`, type: `faction`, count: 3, reach: 2, text: `Tầm với 2.` },
    "mat-tham": { name: `Mật thám`, type: `faction`, count: 2, reach: 3, text: `Tầm với 3.` },
    "ngu-su-dai": { name: `Ngự sử đài`, type: `faction`, count: 1, reach: 4, text: `Tầm với 4.` },
    "be-dang": {
      name: `Bè đảng Tể tướng`,
      type: `faction`,
      count: 1,
      reach: 5,
      text: `Tầm với 5.`,
    },
    "thuong-phuong": {
      name: `Thượng phương bảo kiếm`,
      type: `faction`,
      count: 2,
      reach: 1,
      text: `Tầm với 1, hặc tội bao nhiêu lần cũng được.`,
    },
    "kim-bai": {
      name: `Kim bài miễn tử`,
      type: `gear`,
      count: 2,
      text: `Bị hặc tội thì xin quẻ: ra Cơ là thoát.`,
    },
    "cao-benh": {
      name: `Cáo bệnh lui về`,
      type: `gear`,
      count: 2,
      text: `Người khác thấy bạn xa hơn 1.`,
    },
    "tai-mat": {
      name: `Tai mắt khắp nơi`,
      type: `gear`,
      count: 1,
      text: `Bạn thấy người khác gần hơn 1.`,
    },
    "cam-tuc": {
      name: `Cấm túc`,
      type: `trap`,
      count: 3,
      text: `Đặt trước một người (trừ Hoàng đế). Đầu lượt họ xin quẻ: không ra Cơ là mất lượt.`,
    },
    "thu-nac-danh": {
      name: `Thư nặc danh`,
      type: `trap`,
      count: 1,
      text: `Đặt trước mình. Đầu lượt xin quẻ: ra Bích 2⁠–⁠9 thì mất 3 Ân sủng, không thì chuyền cho người kế tiếp.`,
    },
  };
function Hl(e) {
  return e === 1 ? `A` : e === 11 ? `J` : e === 12 ? `Q` : e === 13 ? `K` : String(e);
}
Bl.reduce((e, t) => e + Vl[t].count, 0);
var Ul = [`thai-hau`, `quy-phi`, `dai-tuong`, `ngu-su`, `thai-y`, `thai-giam`, `tham-hoa`],
  Wl = {
    "thai-hau": {
      name: `Thái hậu`,
      skill: `Buông rèm`,
      favour: 3,
      text: `Mỗi lượt 1 lần, đưa 1 lá cho người khác rồi rút 1 lá.`,
    },
    "quy-phi": {
      name: `Quý phi`,
      skill: `Được sủng ái`,
      favour: 4,
      text: `Mỗi lần mất Ân sủng, xin quẻ: ra Cơ hoặc Rô thì rút 1 lá.`,
    },
    "dai-tuong": {
      name: `Tướng quân`,
      skill: `Binh quyền`,
      favour: 4,
      text: `Tầm với luôn thêm 1.`,
    },
    "ngu-su": {
      name: `Ngự sử`,
      skill: `Can gián`,
      favour: 4,
      text: `Mỗi lượt 1 lần, khi Hặc tội của bạn bị Biện minh, rút 1 lá.`,
    },
    "thai-y": {
      name: `Thái y`,
      skill: `Bốc thuốc`,
      favour: 3,
      text: `Dùng Được ban thưởng hoặc lá Cơ hồi 1 Ân sủng cho người khác ở bất kỳ đâu, kể cả lúc họ sắp bị phế truất.`,
    },
    "thai-giam": {
      name: `Thái giám`,
      skill: `Nghe lén`,
      favour: 4,
      text: `Mỗi lượt 1 lần, xem bài trên tay 1 người trong tầm với.`,
    },
    "tham-hoa": {
      name: `Thám hoa`,
      skill: `Ứng biến`,
      favour: 3,
      text: `Dùng Hặc tội như Biện minh, và Biện minh như Hặc tội.`,
    },
  },
  Gl = [`ho-gia`, `ngu-gia`, `minh-giam`],
  Kl = {
    "ho-gia": {
      name: `Hộ giá`,
      text: `Khi bị Hặc tội, có thể chọn 1 người đánh Biện minh đỡ thay. Họ từ chối thì bạn tự đỡ.`,
    },
    "ngu-gia": { name: `Ngự giá`, text: `Đầu lượt rút 3 lá, giữ 2, bỏ lá còn lại.` },
    "minh-giam": {
      name: `Minh giám`,
      text: `Được một lần chọn soi 2 người: biết họ có cùng phe hay không.`,
    },
  },
  ql = {
    "hoang-de": `Hoàng đế`,
    "trung-than": `Trung thần`,
    "phan-than": `Phản thần`,
    "gian-than": `Gian thần`,
  },
  Jl = {
    4: [`hoang-de`, `trung-than`, `phan-than`, `phan-than`],
    5: [`hoang-de`, `trung-than`, `phan-than`, `phan-than`, `gian-than`],
    6: [`hoang-de`, `trung-than`, `phan-than`, `phan-than`, `phan-than`, `gian-than`],
    7: [`hoang-de`, `trung-than`, `trung-than`, `phan-than`, `phan-than`, `phan-than`, `gian-than`],
  },
  Yl = {
    "hoang-de": `trieu-dinh`,
    "trung-than": `trieu-dinh`,
    "phan-than": `phan-than`,
    "gian-than": `gian-than`,
  },
  Xl = { "trieu-dinh": `Triều đình`, "phan-than": `Phản thần`, "gian-than": `Gian thần` },
  Zl = (e, t) => (t ? Wl[t].favour : 4) + +(e === `hoang-de`),
  Ql = [30, 45, 60],
  $l = [`simple`, `full`],
  eu = { simple: `Đơn giản`, full: `Đầy đủ` },
  tu = { turnSeconds: 45, mode: `full` };
function nu(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Ql.includes(t.turnSeconds) && $l.includes(t.mode);
}
var ru = {
    "hac-toi": `bien-minh`,
    "ca-trieu": `bien-minh`,
    "loi-don": `hac-toi`,
    "doi-chat": `hac-toi`,
  },
  iu = (e) => e.kind === `ban-thuong` || e.suit === `co`,
  au = { "hac-toi": `bien-minh`, "bien-minh": `hac-toi` },
  ou = (e, t, n) => t === n || (e === `tham-hoa` && au[t] === n),
  su = (e, t, n) => (e.gear[t] ?? []).some((e) => e.kind === n);
function cu(e, t, n) {
  let r = e.order.filter((t) => e.alive[t]),
    i = r.indexOf(t),
    a = r.indexOf(n);
  if (i < 0 || a < 0 || i === a) return 0;
  let o = Math.abs(i - a),
    s = Math.min(o, r.length - o);
  return Math.max(1, s + +!!su(e, n, `cao-benh`) - +!!su(e, t, `tai-mat`));
}
function lu(e, t) {
  let n = e.find((e) => Vl[e.kind].type === `faction`);
  return (n ? (Vl[n.kind].reach ?? 1) : 1) + +(t === `dai-tuong`);
}
var uu = (e) => e.some((e) => e.kind === `thuong-phuong`),
  du = {
    "hac-toi": `reach`,
    "doi-chat": `any`,
    "mua-chuoc": `near`,
    "vach-mat": `any`,
    "cam-tuc": `jail`,
  },
  fu = {
    roles: 8e3,
    deal: 2e3,
    turn: 1e3,
    draw: 700,
    play: 1100,
    equip: 1400,
    guard: 1600,
    check: 4400,
    answer: 1050,
    hit: 1200,
    heal: 1e3,
    rescue: 1700,
    take: 900,
    trash: 900,
    pass: 900,
    skip: 1200,
    store: 1e3,
    pick: 700,
    discard: 700,
    out: 2500,
    reward: 1e3,
    penalty: 1300,
    duel: 2400,
    left: 900,
    over: 1800,
    skill: 1800,
    give: 900,
    listen: 1600,
    offer: 2600,
    keep: 1100,
    crown: 2400,
    escort: 2200,
    decline: 700,
    mirror: 5e3,
  },
  pu = (e) => (e.kind === `play` && !!e.target) || (e.kind === `equip` && e.on !== e.seat),
  mu = { blink: 900, wait: 650, que: 2500 };
function hu(e, t) {
  let n = e === `kim-bai` || e === `quy-phi` ? 0 : mu.blink,
    r = e === `thu-nac-danh` ? 600 : e === `cam-tuc` && !t ? 1e3 : 1300;
  return n + mu.wait + mu.que + r;
}
var gu = (e) => (e.kind === `check` ? hu(e.cause, e.good) : fu[e.kind] + (pu(e) ? 300 : 0)),
  _u = `loan-trieu:private`,
  vu = b(
    {
      title: `Loạn Triều`,
      patchMs: 200,
      minimumPlayers: 1,
      tableMinimum: 4,
      playerCapacity: 7,
      ranked: !1,
      spectators: !0,
      hiddenInfo: !0,
      roleNames: ql,
      art: {},
    },
    { defaults: tu, isValid: nu },
  ),
  yu = [`easy`, `medium`, `hard`],
  bu = { easy: `Dễ`, medium: `Vừa`, hard: `Khó` },
  xu = { easy: 1, medium: 1.25, hard: 1.5 },
  Su = { max: 100, min: 40, firstBonus: 20, secondBonus: 10, drawer: 100 },
  Cu = (e) => Math.round(e / 5) * 5;
function wu(e, t, n) {
  let r = Math.min(1, Math.max(0, t)),
    i = n === 0 ? Su.firstBonus : n === 1 ? Su.secondBonus : 0;
  return Cu((Su.min + (Su.max - Su.min) * r + i) * xu[e]);
}
function Tu(e, t) {
  return Array.from(e.normalize(`NFC`), (e, n) => (e === ` ` ? ` ` : t.includes(n) ? e : `_`)).join(
    ``,
  );
}
var Eu = [2, 3, 5],
  Du = [60, 80, 100, 120],
  Ou = { rounds: 2, drawSeconds: 80, hints: !0 };
function ku(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return Eu.includes(t.rounds) && Du.includes(t.drawSeconds) && typeof t.hints == `boolean`;
}
var Au = { width: 1e3, height: 750 },
  ju = [
    `#ffffff`,
    `#1d1b24`,
    `#7b7f8c`,
    `#e63b3b`,
    `#f58a2a`,
    `#f5d02f`,
    `#55c04a`,
    `#1f8a4c`,
    `#3ec4e6`,
    `#2f5fd6`,
    `#8a4fd6`,
    `#f27ab8`,
    `#8a5a32`,
    `#f2c9a0`,
  ],
  Mu = { min: 2, max: 60 },
  Nu = 4e3,
  Pu = `ve-doan:private`,
  Fu = `ve-doan:close`,
  Iu = `ve-doan:draw`,
  Lu = b(
    {
      title: `Họa Thánh`,
      minimumPlayers: 2,
      playerCapacity: 12,
      ranked: !1,
      spectators: !0,
      art: {},
    },
    { defaults: Ou, isValid: ku },
  ),
  Ru = [`lo-to`];
function zu(e) {
  let t = new Set(
    (e ?? ``)
      .split(`,`)
      .map((e) => e.trim())
      .filter(Boolean),
  );
  return Ru.filter((e) => !t.has(e));
}
var Bu = Ru.includes(`lo-to`),
  Vu = {
    shuffle: 4e3,
    grabCountdown: 3e3,
    grab: 1e4,
    charms: 4e3,
    holdWait: 4e3,
    holdMax: 5e3,
    choose: 7e3,
    callEach: 2500,
    mark: 12e3,
    doneGrace: 1e3,
    dark: 3e3,
    stun: 3e3,
    peek: 5e3,
  },
  Hu = {
    red: `đỏ`,
    orange: `cam`,
    yellow: `vàng`,
    green: `xanh lá`,
    teal: `ngọc`,
    blue: `xanh dương`,
    purple: `tím`,
    pink: `hồng`,
  },
  Uu = { charms: !0 };
function Wu(e) {
  return typeof e == `object` && !!e && typeof e.charms == `boolean`;
}
var Gu = `lo-to:private`,
  Ku = `lo-to:call`;
function qu(e) {
  for (let t of e) {
    if (t.kind === `throw`) return { charm: t.charm, by: t.thrower, on: t.target };
    if (t.kind === `table`) return { charm: t.charm, by: t.seat, on: `` };
    if (t.kind === `helped`) return { charm: `la-lanh`, by: t.seat, on: t.to };
  }
  return null;
}
var Ju = (e, t) => (e === `hold` || e === `choose` ? t : t + 1),
  Yu = (e, t, n) => e.some((e) => e.charm === t && e.from <= n && n <= e.until);
function Xu(e, t, n) {
  let r = Ju(t, n);
  switch (e) {
    case `di-hoa-vi-quy`:
      return { from: n, until: n + 1 };
    case `nuoc-den-chan`:
    case `toi-lua`:
      return { from: r, until: r };
    case `thuan-buom`:
      return { from: n + 1, until: n + 1 };
    default:
      return null;
  }
}
function Zu(e, t, n, r) {
  if (e.some((e) => e.played === r)) return `TABLE_CHARM_PLAYED`;
  let i = Xu(t, n, r);
  return i && e.some((e) => e.charm === t && e.from <= i.until && i.from <= e.until)
    ? `EFFECT_ON`
    : null;
}
function Qu({ id: e, use: t }, n) {
  switch (t) {
    case `self`:
      return n.phase === `mark`
        ? n.hasTicket
          ? e === `tha-con-tep` && n.handSize < 2
            ? `NO_DISCARD`
            : null
          : `NO_TICKET`
        : `WRONG_PHASE`;
    case `placed`:
      return n.defence ? `DEFENCE_FULL` : null;
    case `table`:
      return Zu(n.effects, e, n.phase, n.turn);
    case `target`:
      return Yu(n.effects, `di-hoa-vi-quy`, n.turn) ? `PEACE` : null;
  }
}
var $u = (e, t) => (Yu(e, `nuoc-den-chan`, t) ? Vu.mark / 2 : Vu.mark),
  ed = b(
    {
      title: `Lô Tô`,
      patchMs: 50,
      minimumPlayers: Bu ? 1 : 2,
      tableMinimum: 2,
      playerCapacity: 12,
      ranked: !1,
      spectators: !0,
      art: {},
    },
    { defaults: Uu, isValid: Wu },
  ),
  td = [`single`, `line`, `square`, `ell`, `tee`, `skew`, `rect`],
  nd = { small: 35, medium: 40, large: 25 },
  rd = {
    I1: [`single`, `small`, `#`],
    I2h: [`line`, `small`, `##`],
    I2v: [`line`, `small`, `#`, `#`],
    I3h: [`line`, `small`, `###`],
    I3v: [`line`, `small`, `#`, `#`, `#`],
    L3a: [`ell`, `small`, `#.`, `##`],
    L3b: [`ell`, `small`, `##`, `#.`],
    L3c: [`ell`, `small`, `##`, `.#`],
    L3d: [`ell`, `small`, `.#`, `##`],
    I4h: [`line`, `medium`, `####`],
    I4v: [`line`, `medium`, `#`, `#`, `#`, `#`],
    O2: [`square`, `medium`, `##`, `##`],
    L4a: [`ell`, `medium`, `#.`, `#.`, `##`],
    L4b: [`ell`, `medium`, `###`, `#..`],
    L4c: [`ell`, `medium`, `##`, `.#`, `.#`],
    L4d: [`ell`, `medium`, `..#`, `###`],
    L4e: [`ell`, `medium`, `.#`, `.#`, `##`],
    L4f: [`ell`, `medium`, `#..`, `###`],
    L4g: [`ell`, `medium`, `##`, `#.`, `#.`],
    L4h: [`ell`, `medium`, `###`, `..#`],
    T4a: [`tee`, `medium`, `###`, `.#.`],
    T4b: [`tee`, `medium`, `.#`, `##`, `.#`],
    T4c: [`tee`, `medium`, `.#.`, `###`],
    T4d: [`tee`, `medium`, `#.`, `##`, `#.`],
    S4h: [`skew`, `medium`, `.##`, `##.`],
    S4v: [`skew`, `medium`, `#.`, `##`, `.#`],
    Z4h: [`skew`, `medium`, `##.`, `.##`],
    Z4v: [`skew`, `medium`, `.#`, `##`, `#.`],
    I5h: [`line`, `large`, `#####`],
    I5v: [`line`, `large`, `#`, `#`, `#`, `#`, `#`],
    R23h: [`rect`, `large`, `###`, `###`],
    R23v: [`rect`, `large`, `##`, `##`, `##`],
    L9a: [`ell`, `large`, `#..`, `#..`, `###`],
    L9b: [`ell`, `large`, `###`, `#..`, `#..`],
    L9c: [`ell`, `large`, `###`, `..#`, `..#`],
    L9d: [`ell`, `large`, `..#`, `..#`, `###`],
    O3: [`square`, `large`, `###`, `###`, `###`],
  },
  id = Object.keys(rd);
function ad(e) {
  let [t, n, ...r] = rd[e];
  return {
    id: e,
    family: t,
    group: n,
    cells: r.flatMap((e, t) => [...e].flatMap((e, n) => (e === `#` ? [[t, n]] : []))),
  };
}
var D = Object.fromEntries(id.map((e) => [e, ad(e)])),
  od = { perCell: 1, perLineBase: 10, boardClear: 300, gold: 150 },
  sd = { step: 0.5, max: 3, missesToReset: 3 },
  cd = { penalty: 0.2, stunMs: 3e3 },
  ld = { lastMs: 3e4, factor: 2, everyMs: 1e4 },
  ud = 3e3,
  dd = [120, 180, 300, 0],
  fd = (e, t) => e * 8 + t;
function pd(e, t, n, r, i) {
  return D[t].cells.every(([t, a]) => {
    let o = n + t,
      s = r + a;
    if (o < 0 || o >= 8 || s < 0 || s >= 8) return !1;
    let c = fd(o, s);
    return e[c] === 0 && !i?.has(c);
  });
}
function md(e, t, n) {
  for (let r = 0; r < 8; r++) for (let i = 0; i < 8; i++) if (pd(e, t, r, i, n)) return !0;
  return !1;
}
function hd(e, t, n, r) {
  let i = [...e],
    { family: a, cells: o } = D[t],
    s = td.indexOf(a) + 1,
    c = o.map(([e, t]) => fd(n + e, r + t));
  for (let e of c) i[e] = s;
  let l = Array.from({ length: 8 }, (e, t) => t),
    u = l.filter((e) => l.every((t) => i[fd(e, t)] !== 0)),
    d = l.filter((e) => l.every((t) => i[fd(t, e)] !== 0)),
    f = new Set();
  for (let e of u) for (let t of l) f.add(fd(e, t));
  for (let e of d) for (let t of l) f.add(fd(t, e));
  for (let e of f) i[e] = 0;
  let p = [...f].sort((e, t) => e - t);
  return {
    board: i,
    filled: c,
    rows: u,
    cols: d,
    cleared: p,
    boardCleared: p.length > 0 && i.every((e) => e === 0),
  };
}
function gd(e, t) {
  if (t) return { streak: e.streak + 1, misses: 0 };
  let n = e.misses + 1;
  return n >= sd.missesToReset ? { streak: 0, misses: 0 } : { streak: e.streak, misses: n };
}
function _d(e) {
  return e <= 1 ? 1 : Math.min(sd.max, 1 + sd.step * (e - 1));
}
function vd(e) {
  let t = e.sprint ? ld.factor : 1,
    n = e.cells * od.perCell * t,
    r = e.lines ? Math.floor(od.perLineBase * e.lines * e.lines * _d(e.streak)) * t : 0,
    i = e.boardCleared ? od.boardClear * t : 0;
  return { cells: n, clear: r, bonus: i, total: n + r + i };
}
function yd(e) {
  return Math.max(0, e - ld.lastMs);
}
function bd(e) {
  return Math.floor(e * cd.penalty);
}
function xd(e) {
  let t = [...e].sort((e, t) => t.score - e.score || t.lines - e.lines),
    n = new Map();
  return (
    t.forEach((e, r) => {
      let i = t[r - 1],
        a = i && i.score === e.score && i.lines === e.lines;
      n.set(e.key, a ? n.get(i.key) : r + 1);
    }),
    n
  );
}
var Sd = Object.keys(nd),
  Cd = Sd.reduce((e, t) => e + nd[t], 0),
  wd = new Map();
for (let e of id) {
  let { group: t, family: n } = D[e],
    r = wd.get(t) ?? new Map();
  (r.set(n, [...(r.get(n) ?? []), e]), wd.set(t, r));
}
function Td(e, t, n) {
  let r = ((e >>> 0) ^ Math.imul(t + 1, 2654435761) ^ Math.imul(n + 1, 2246822519)) >>> 0;
  return () => {
    r = (r + 1831565813) >>> 0;
    let e = r;
    return (
      (e = Math.imul(e ^ (e >>> 15), e | 1)),
      (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
function Ed(e, t) {
  return e[Math.floor(t() * e.length)];
}
function Dd(e, t = !1) {
  let n = e() * Cd,
    r = t ? `small` : (Sd.find((e) => (n -= nd[e]) < 0) ?? Sd.at(-1)),
    i = wd.get(r);
  return Ed(i.get(Ed([...i.keys()], e)), e);
}
function Od(e) {
  return (
    e.filter((e) => D[e].group === `large`).length < 3 && e.filter((e) => e === `O3`).length < 2
  );
}
function kd(e, t = !1) {
  let n = [Dd(e, t), Dd(e, t), Dd(e, t)];
  return Od(n) ? n : null;
}
function Ad(e, t) {
  for (let n = 0; ; n++) {
    let r = kd(Td(e, t, n));
    if (r) return r;
  }
}
function jd(e) {
  return dd.includes(e);
}
var Md = `current`,
  Nd = { duration: 180, aimLeader: !1, comboAttack: !1, gold: !0 };
function Pd(e) {
  if (typeof e != `object` || !e || Array.isArray(e)) return !1;
  let t = e;
  return (
    jd(t.duration) &&
    typeof t.aimLeader == `boolean` &&
    typeof t.comboAttack == `boolean` &&
    typeof t.gold == `boolean` &&
    (t.daily === void 0 || t.daily === !0)
  );
}
var Fd = `bat-tran:tray`,
  Id = 3e4,
  O = {
    domino: it,
    uno: Ct,
    bowling: sr,
    caro: gr,
    chess: br,
    "co-tuong": ai,
    pool: Ji,
    "o-an-quan": ra,
    "ma-soi": Ta,
    "co-ty-phu": za,
    "khai-hoang": wo,
    "bai-bip": Ho,
    "tien-len": Yo,
    poker: as,
    "dao-chinh": Ts,
    scoundrel: Js,
    battleship: uc,
    "noi-tu": bc,
    carcassonne: Ac,
    undercover: Hc,
    "co-ca-ngua": dl,
    "meo-no": al,
    "ho-so-mat": Rl,
    "loan-trieu": vu,
    "ve-doan": Lu,
    "lo-to": ed,
    "bat-tran": b(
      {
        title: `Bát Trận`,
        patchMs: 50,
        minimumPlayers: 1,
        playerCapacity: 4,
        ranked: !1,
        spectators: !0,
        daily: !0,
        art: { pieces: [`default`], board: [`default`] },
      },
      { defaults: Nd, isValid: Pd },
    ),
  },
  Ld = Object.keys(O);
function Rd(e) {
  return O[e].ranked;
}
function zd(e) {
  return typeof e == `string` && Object.hasOwn(O, e);
}
function Bd(e, t) {
  return O[e].art[t] ?? [];
}
function Vd(e) {
  return Ge.filter((t) => Bd(e, t).length > 0);
}
function Hd(e, t, n) {
  let r = Bd(e, t),
    i = n?.[t];
  return i !== void 0 && r.includes(i) ? i : r[0];
}
function Ud(e) {
  return O[e].spectators === !0;
}
function Wd(e) {
  return O[e].quickPlay === !0;
}
var Gd = {
    "su-kien": `Sự kiện`,
    "thanh-tich": `Thành tích`,
    "cap-do": `Cấp độ`,
    "tham-nien": `Thâm niên`,
  },
  Kd = [
    {
      id: `thi-ve-avatar-2026`,
      category: `su-kien`,
      source: `admin`,
      notify: `push`,
      name: `Thi vẽ avatar 2026`,
      howTo: `Vào top 20 cuộc thi vẽ avatar năm 2026.`,
      tiers: [
        { id: `vang`, name: `Cọ Vàng 2026`, note: `Top 1` },
        { id: `bac`, name: `Cọ Bạc 2026`, note: `Top 2` },
        { id: `dong`, name: `Cọ Đồng 2026`, note: `Top 3` },
        { id: `sat`, name: `Cọ Sắt 2026`, note: `Top 4 đến 10` },
        { id: `go`, name: `Cọ Gỗ 2026`, note: `Top 11 đến 20` },
      ],
    },
    ...Object.entries(O).flatMap(([e, t]) => (t.badges ?? []).map((t) => ({ ...t, gameId: e }))),
  ];
function qd(e, t) {
  return Object.keys(Gd)
    .map((n) => ({ category: n, label: Gd[n], items: e.filter((e) => Jd(t(e))?.category === n) }))
    .filter(({ items: e }) => e.length > 0);
}
function Jd(e) {
  return Kd.find(({ id: t }) => t === e) ?? null;
}
function Yd(e, t) {
  return Jd(e)?.tiers.find(({ id: e }) => e === t) ?? null;
}
var Xd = `christmas-2026`,
  Zd = `2027-01-07T00:00:00.000Z`,
  Qd = Array.from({ length: 96 }, (e, t) => `ball-${t}`);
new Set(Qd);
function $d() {
  return { treeId: `tree-1`, lights: !0, items: [] };
}
var ef = 255,
  tf = 213,
  k;
((function (e) {
  ((e[(e.ADD = 128)] = `ADD`),
    (e[(e.REPLACE = 0)] = `REPLACE`),
    (e[(e.DELETE = 64)] = `DELETE`),
    (e[(e.DELETE_AND_MOVE = 96)] = `DELETE_AND_MOVE`),
    (e[(e.MOVE_AND_ADD = 160)] = `MOVE_AND_ADD`),
    (e[(e.DELETE_AND_ADD = 192)] = `DELETE_AND_ADD`),
    (e[(e.CLEAR = 10)] = `CLEAR`),
    (e[(e.REVERSE = 15)] = `REVERSE`),
    (e[(e.MOVE = 32)] = `MOVE`),
    (e[(e.DELETE_BY_REFID = 33)] = `DELETE_BY_REFID`),
    (e[(e.ADD_BY_REFID = 129)] = `ADD_BY_REFID`));
})((k ||= {})),
  (Symbol.metadata ??= Symbol.for(`Symbol.metadata`)));
function nf(e) {
  Object.defineProperty(e, Symbol.metadata, {
    value: void 0,
    writable: !0,
    configurable: !0,
    enumerable: !1,
  });
}
var rf = (function () {
  return typeof globalThis < `u`
    ? globalThis
    : typeof global < `u`
      ? global
      : typeof self < `u`
        ? self
        : typeof window < `u`
          ? window
          : {};
})();
if (typeof Symbol == `function` && typeof Symbol.for != `function`) {
  let e = `colyseus.symbolRegistry`,
    t = rf[e] || (rf[e] = Object.create(null));
  ((Symbol.for = function (e) {
    return t[e] || (t[e] = Symbol(e));
  }),
    (Symbol.keyFor = function (e) {
      for (let n in t) if (t[n] === e) return n;
    }));
}
var A = Symbol.for(`$refId`),
  af = `~track`,
  of = `~encoder`,
  j = `~decoder`,
  sf = `~filter`,
  M = `~getByIndex`,
  N = `~deleteByIndex`,
  cf = `~resyncPrune`,
  P = Symbol.for(`$changes`),
  F = Symbol.for(`$childType`),
  I = Symbol.for(`$proxyTarget`),
  lf = `~onEncodeEnd`,
  L = `~reset`,
  uf = `~onDecodeEnd`,
  R = Symbol.for(`$values`),
  df = `~builder`,
  z = `~descriptors`,
  ff = `~__encodeDescriptor`,
  pf = `~encoders`,
  mf = `~__numFields`,
  hf = `~__refTypeFieldIndexes`,
  B = `~__viewFieldIndexes`,
  gf = `$__fieldIndexesByViewTag`,
  _f = `~__unreliableFieldIndexes`,
  vf = `~__patchOnlyFieldIndexes`,
  yf = `~__fullSyncSkipIndexes`,
  bf = `~__fullStateOnlyFieldIndexes`,
  V = `~__streamFieldIndexes`,
  xf = `~__streamPriorities`;
try {
  new TextEncoder();
} catch {}
var Sf = new ArrayBuffer(8),
  Cf = new Int32Array(Sf),
  wf = new Float32Array(Sf),
  Tf = new Float64Array(Sf),
  Ef = new BigInt64Array(Sf);
function Df(e) {
  return e >= 56320 && e < 57344;
}
var Of = typeof Buffer < `u` && Buffer.byteLength;
function kf(e, t) {
  for (var n = 0, r = 0, i = 0, a = e.length; i < a; i++)
    ((n = e.charCodeAt(i)),
      n < 128
        ? (r += 1)
        : n < 2048
          ? (r += 2)
          : n >= 55296 && n < 56320 && Df(e.charCodeAt(i + 1))
            ? (i++, (r += 4))
            : (r += 3));
  return r;
}
var Af = Of ? Buffer.byteLength : kf;
function jf(e, t, n) {
  for (var r = 0, i = 0, a = t.length; i < a; i++)
    ((r = t.charCodeAt(i)),
      r < 128
        ? (e[n.offset++] = r)
        : r < 2048
          ? ((e[n.offset] = 192 | (r >> 6)), (e[n.offset + 1] = 128 | (r & 63)), (n.offset += 2))
          : r >= 55296 && r < 56320 && Df(t.charCodeAt(i + 1))
            ? (i++,
              (r = 65536 + (((r & 1023) << 10) | (t.charCodeAt(i) & 1023))),
              (e[n.offset] = 240 | (r >> 18)),
              (e[n.offset + 1] = 128 | ((r >> 12) & 63)),
              (e[n.offset + 2] = 128 | ((r >> 6) & 63)),
              (e[n.offset + 3] = 128 | (r & 63)),
              (n.offset += 4))
            : (r >= 55296 && r < 57344 && (r = 65533),
              (e[n.offset] = 224 | (r >> 12)),
              (e[n.offset + 1] = 128 | ((r >> 6) & 63)),
              (e[n.offset + 2] = 128 | (r & 63)),
              (n.offset += 3)));
}
function Mf(e, t, n) {
  e[n.offset++] = t & 255;
}
function Nf(e, t, n) {
  e[n.offset++] = t & 255;
}
function Pf(e, t, n) {
  ((e[n.offset++] = t & 255), (e[n.offset++] = (t >> 8) & 255));
}
function Ff(e, t, n) {
  ((e[n.offset++] = t & 255), (e[n.offset++] = (t >> 8) & 255));
}
function If(e, t, n) {
  ((e[n.offset++] = t & 255),
    (e[n.offset++] = (t >> 8) & 255),
    (e[n.offset++] = (t >> 16) & 255),
    (e[n.offset++] = (t >> 24) & 255));
}
function Lf(e, t, n) {
  let r = t >> 24,
    i = t >> 16,
    a = t >> 8,
    o = t;
  ((e[n.offset++] = o & 255),
    (e[n.offset++] = a & 255),
    (e[n.offset++] = i & 255),
    (e[n.offset++] = r & 255));
}
function Rf(e, t, n) {
  t = Math.trunc(t);
  let r = Math.floor(t / 2 ** 32);
  (Lf(e, t >>> 0, n), Lf(e, r, n));
}
function zf(e, t, n) {
  let r = (t / 2 ** 32) >> 0;
  (Lf(e, t >>> 0, n), Lf(e, r, n));
}
function Bf(e, t, n) {
  ((Ef[0] = BigInt.asIntN(64, t)), If(e, Cf[0], n), If(e, Cf[1], n));
}
function Vf(e, t, n) {
  ((Ef[0] = BigInt.asIntN(64, t)), If(e, Cf[0], n), If(e, Cf[1], n));
}
function Hf(e, t, n) {
  ((wf[0] = t), If(e, Cf[0], n));
}
function Uf(e, t, n) {
  ((Tf[0] = t), If(e, Cf[0], n), If(e, Cf[1], n));
}
function Wf(e, t, n) {
  e[n.offset++] = +!!t;
}
function Gf(e, t, n) {
  t ||= ``;
  let r = Af(t, `utf8`),
    i = 0;
  if (r < 32) ((e[n.offset++] = r | 160), (i = 1));
  else if (r < 256) ((e[n.offset++] = 217), (e[n.offset++] = r), (i = 2));
  else if (r < 65536) ((e[n.offset++] = 218), Ff(e, r, n), (i = 3));
  else if (r < 4294967296) ((e[n.offset++] = 219), Lf(e, r, n), (i = 5));
  else throw Error(`String too long`);
  return (jf(e, t, n), i + r);
}
function Kf(e, t, n) {
  return isNaN(t)
    ? Kf(e, 0, n)
    : isFinite(t)
      ? t === (t | 0)
        ? t >= 0
          ? t < 128
            ? ((e[n.offset++] = t & 255), 1)
            : t < 256
              ? ((e[n.offset++] = 204), (e[n.offset++] = t & 255), 2)
              : t < 65536
                ? ((e[n.offset++] = 205), Ff(e, t, n), 3)
                : t < 4294967296
                  ? ((e[n.offset++] = 206), Lf(e, t, n), 5)
                  : ((e[n.offset++] = 207), zf(e, t, n), 9)
          : t >= -32
            ? ((e[n.offset++] = 224 | (t + 32)), 1)
            : t >= -128
              ? ((e[n.offset++] = 208), Mf(e, t, n), 2)
              : t >= -32768
                ? ((e[n.offset++] = 209), Pf(e, t, n), 3)
                : t >= -2147483648
                  ? ((e[n.offset++] = 210), If(e, t, n), 5)
                  : ((e[n.offset++] = 211), Rf(e, t, n), 9)
        : Math.abs(t) <= 34028235e31 &&
            ((wf[0] = t), Math.abs(Math.abs(wf[0]) - Math.abs(t)) < 1e-4)
          ? ((e[n.offset++] = 202), Hf(e, t, n), 5)
          : ((e[n.offset++] = 203), Uf(e, t, n), 9)
      : Kf(e, t > 0 ? 2 ** 53 - 1 : -(2 ** 53 - 1), n);
}
var H = {
    int8: Mf,
    uint8: Nf,
    int16: Pf,
    uint16: Ff,
    int32: If,
    uint32: Lf,
    int64: Rf,
    uint64: zf,
    bigint64: Bf,
    biguint64: Vf,
    float32: Hf,
    float64: Uf,
    boolean: Wf,
    string: Gf,
    number: Kf,
    utf8Write: jf,
    utf8Length: Af,
  },
  qf = new ArrayBuffer(8),
  Jf = new Int32Array(qf),
  Yf = new Float32Array(qf),
  Xf = new Float64Array(qf),
  Zf = new BigUint64Array(qf),
  Qf = new BigInt64Array(qf);
function $f(e, t, n) {
  n > e.length - t.offset && (n = e.length - t.offset);
  for (var r = ``, i = 0, a = t.offset, o = t.offset + n; a < o; a++) {
    var s = e[a];
    if (!(s & 128)) {
      r += String.fromCharCode(s);
      continue;
    }
    if ((s & 224) == 192 && a + 1 < o) {
      r += String.fromCharCode(((s & 31) << 6) | (e[++a] & 63));
      continue;
    }
    if ((s & 240) == 224 && a + 2 < o) {
      r += String.fromCharCode(((s & 15) << 12) | ((e[++a] & 63) << 6) | ((e[++a] & 63) << 0));
      continue;
    }
    if ((s & 248) == 240 && a + 3 < o) {
      ((i = ((s & 7) << 18) | ((e[++a] & 63) << 12) | ((e[++a] & 63) << 6) | ((e[++a] & 63) << 0)),
        i >= 65536
          ? ((i -= 65536), (r += String.fromCharCode((i >>> 10) + 55296, (i & 1023) + 56320)))
          : (r += String.fromCharCode(i)));
      continue;
    }
    break;
  }
  return ((t.offset += n), r);
}
function ep(e, t) {
  return (tp(e, t) << 24) >> 24;
}
function tp(e, t) {
  return e[t.offset++];
}
function np(e, t) {
  return (rp(e, t) << 16) >> 16;
}
function rp(e, t) {
  return e[t.offset++] | (e[t.offset++] << 8);
}
function U(e, t) {
  return e[t.offset++] | (e[t.offset++] << 8) | (e[t.offset++] << 16) | (e[t.offset++] << 24);
}
function ip(e, t) {
  return U(e, t) >>> 0;
}
function ap(e, t) {
  return ((Jf[0] = U(e, t)), Yf[0]);
}
function op(e, t) {
  return ((Jf[0] = U(e, t)), (Jf[1] = U(e, t)), Xf[0]);
}
function sp(e, t) {
  let n = ip(e, t);
  return U(e, t) * 2 ** 32 + n;
}
function cp(e, t) {
  let n = ip(e, t);
  return ip(e, t) * 2 ** 32 + n;
}
function lp(e, t) {
  return ((Jf[0] = U(e, t)), (Jf[1] = U(e, t)), Qf[0]);
}
function up(e, t) {
  return ((Jf[0] = U(e, t)), (Jf[1] = U(e, t)), Zf[0]);
}
function dp(e, t) {
  return tp(e, t) > 0;
}
function fp(e, t) {
  let n = e[t.offset++],
    r;
  return (
    n < 192
      ? (r = n & 31)
      : n === 217
        ? (r = tp(e, t))
        : n === 218
          ? (r = rp(e, t))
          : n === 219 && (r = ip(e, t)),
    $f(e, t, r)
  );
}
function pp(e, t) {
  let n = e[t.offset++];
  if (n < 128) return n;
  if (n === 202) return ap(e, t);
  if (n === 203) return op(e, t);
  if (n === 204) return tp(e, t);
  if (n === 205) return rp(e, t);
  if (n === 206) return ip(e, t);
  if (n === 207) return cp(e, t);
  if (n === 208) return ep(e, t);
  if (n === 209) return np(e, t);
  if (n === 210) return U(e, t);
  if (n === 211) return sp(e, t);
  if (n > 223) return (255 - n + 1) * -1;
}
function mp(e, t) {
  let n = e[t.offset];
  return (n < 192 && n > 160) || n === 217 || n === 218 || n === 219;
}
var W = {
    utf8Read: $f,
    int8: ep,
    uint8: tp,
    int16: np,
    uint16: rp,
    int32: U,
    uint32: ip,
    float32: ap,
    float64: op,
    int64: sp,
    uint64: cp,
    bigint64: lp,
    biguint64: up,
    boolean: dp,
    string: fp,
    number: pp,
    stringCheck: mp,
  },
  hp = {},
  gp = new Map();
function _p(e, t) {
  (t.constructor &&
    (Object.prototype.hasOwnProperty.call(t, `constructor`) &&
      t.constructor[Symbol.metadata] == null &&
      nf(t.constructor),
    gp.set(t.constructor, e),
    (hp[e] = t)),
    t.encode && (H[e] = t.encode),
    t.decode && (W[e] = t.decode));
}
function vp(e) {
  return hp[e];
}
var yp =
  "ArraySchema does not support streaming — positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";
function bp() {
  return {
    pendingByView: new Map(),
    sentByView: new Map(),
    broadcastPending: new Set(),
    sentBroadcast: new Set(),
    broadcastDeletes: new Set(),
    maxPerTick: 32,
  };
}
function xp(e) {
  return (e._stream ??= bp());
}
function Sp(e, t, n) {
  t.activeViews.size === 0 && xp(e).broadcastPending.add(n);
}
function Cp(e, t, n, r) {
  let i = e._stream;
  if (i === void 0) return !0;
  let a = !1;
  return (
    i.broadcastPending.delete(r)
      ? (a = !0)
      : i.sentBroadcast.delete(r) && i.broadcastDeletes.add(r),
    t.forEachActiveView((e) => {
      let t = i.pendingByView.get(e.id);
      if (t?.has(r)) {
        (t.delete(r), (a = !0));
        return;
      }
      let o = i.sentByView.get(e.id);
      if (o?.has(r)) {
        o.delete(r);
        let t = e.changes.get(n);
        (t === void 0 && ((t = new Map()), e.changes.set(n, t)), t.set(r, k.DELETE));
      }
    }),
    a
  );
}
function wp(e, t, n) {
  let r = e._stream;
  if (r !== void 0) {
    r.broadcastPending.clear();
    for (let e of r.sentBroadcast) r.broadcastDeletes.add(e);
    (r.sentBroadcast.clear(),
      t.forEachActiveView((e) => {
        r.pendingByView.get(e.id)?.clear();
        let t = r.sentByView.get(e.id);
        if (t !== void 0 && t.size > 0) {
          let r = e.changes.get(n);
          r === void 0 && ((r = new Map()), e.changes.set(n, r));
          for (let e of t) r.set(e, k.DELETE);
          t.clear();
        }
      }));
  }
}
function Tp(e, t) {
  let n = e._stream?.pendingByView;
  if (n === void 0) return !1;
  for (let [e, r] of n) if (r.size > 0 && t.activeViews.get(e)?.deref() !== void 0) return !0;
  return !1;
}
function Ep(e) {
  let t = e._stream;
  return t !== void 0 && (t.broadcastPending.size > 0 || t.broadcastDeletes.size > 0);
}
function Dp(e, t, n) {
  let r = xp(e),
    i = r.pendingByView.get(t);
  (i === void 0 && ((i = new Set()), r.pendingByView.set(t, i)), i.add(n));
}
function Op(e, t) {
  let n = e._stream;
  n !== void 0 && (n.pendingByView.delete(t), n.sentByView.delete(t), n.priorityByView?.delete(t));
}
var kp = { 8: `uint8`, 16: `uint16`, 32: `uint32` };
function Ap(e) {
  if (typeof e != `object` || !e)
    throw Error(`t.quantized(): options object with { min, max } is required.`);
  let { min: t, max: n } = e;
  if (
    typeof t != `number` ||
    typeof n != `number` ||
    !(n > t) ||
    !Number.isFinite(t) ||
    !Number.isFinite(n)
  )
    throw Error(`t.quantized(): require finite min < max (got min=${t}, max=${n}).`);
  let r = e.bits ?? 16;
  if (r !== 8 && r !== 16 && r !== 32)
    throw Error(`t.quantized(): bits must be 8, 16 or 32 (got ${r}).`);
  let i = e.mode ?? `clamp`;
  if (i !== `clamp` && i !== `wrap`)
    throw Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(i)}).`);
  let a = i === `wrap`,
    o = 2 ** r;
  return {
    min: t,
    max: n,
    bits: r,
    wrap: a,
    wire: kp[r],
    range: n - t,
    span: a ? o : t === -n ? o - 2 : o - 1,
  };
}
function jp(e) {
  return typeof e == `object` && !!e && e.quantized !== void 0;
}
function Mp(e, t) {
  if (e.wrap) {
    if (!Number.isFinite(t)) return 0;
    let n = e.range,
      r = (t - e.min) % n;
    r < 0 && (r += n);
    let i = e.span;
    return Math.floor((r / n) * i + 0.5) % i;
  }
  if (t !== t) return 0;
  let n = t < e.min ? e.min : t > e.max ? e.max : t;
  return Math.floor(((n - e.min) / e.range) * e.span + 0.5);
}
function Np(e, t) {
  return e.min + (t / e.span) * e.range;
}
function Pp(e) {
  let t = H[e.wire];
  return (n, r, i) => t(n, Mp(e, r), i);
}
function Fp(e, t, n) {
  let r = W[e.wire];
  return Np(e, r(t, n));
}
var Ip = class e {
    types = {};
    schemas = new Map();
    hasFilters = !1;
    static inheritedTypes = new WeakMap();
    static cachedContexts = new WeakMap();
    static register(t) {
      let n = Object.getPrototypeOf(t);
      if (n !== X) {
        let r = e.inheritedTypes.get(n);
        (r || ((r = new Set()), e.inheritedTypes.set(n, r)), r.add(t));
      }
    }
    static cache(t) {
      let n = e.cachedContexts.get(t);
      return (n || ((n = new e(t)), e.cachedContexts.set(t, n)), n);
    }
    constructor(e) {
      e && this.discoverTypes(e);
    }
    has(e) {
      return this.schemas.has(e);
    }
    get(e) {
      return this.types[e];
    }
    add(e, t = this.schemas.size) {
      return (
        !this.schemas.has(e) &&
        ((this.types[t] = e), e[Symbol.metadata] ?? G.initialize(e), this.schemas.set(e, t), !0)
      );
    }
    getTypeId(e) {
      return this.schemas.get(e);
    }
    discoverTypes(t) {
      if (!this.add(t)) return;
      e.inheritedTypes.get(t)?.forEach((e) => {
        this.discoverTypes(e);
      });
      let n = t;
      for (; (n = Object.getPrototypeOf(n)) && n !== X && n !== Function.prototype;)
        this.discoverTypes(n);
      let r = t[Symbol.metadata];
      (r[B] || r[V]) && (this.hasFilters = !0);
      for (let e in r) {
        let t = r[e].type;
        if (typeof t != `string` && !jp(t)) {
          if (typeof t == `function`) this.discoverTypes(t);
          else {
            let e = Object.values(t)[0];
            if (typeof e == `string`) continue;
            this.discoverTypes(e);
          }
        }
      }
    }
    debug() {
      return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`;
    }
  },
  Lp = 63;
function Rp(e) {
  let t = Bp(e);
  return t ? { complexTypeKlass: hp[t], childType: e[t] } : { complexTypeKlass: !1, childType: e };
}
function zp(e, t) {
  let n = Vp(e),
    r = Bp(n),
    i = r && Bp(n[r]);
  if (i)
    throw Error(
      `${t ? `${t}: ` : ``}@colyseus/schema: nested collections are not supported ("${r}" of "${i}"). Collections can only hold primitive types or Schema classes, wrap the inner ${i} in a Schema class.`,
    );
  return n;
}
function Bp(e) {
  return typeof e == `object` && e ? Object.keys(e).find((e) => hp[e] !== void 0) : void 0;
}
function Vp(e) {
  if (typeof e != `object` || !e) return e;
  if (Array.isArray(e)) return { array: Vp(e[0]) };
  let t = Hp(e);
  if (t) return t;
  if (jp(e)) return typeof e.quantized.wire == `string` ? e : { quantized: Ap(e.quantized) };
  if (e.type !== void 0) return Vp(e.type);
  let n = Bp(e);
  return (n && (e[n] = Vp(e[n])), e);
}
function Hp(e) {
  let t = Object.keys(e),
    n = t.filter((e) => /\d+/.test(e));
  if (n.length > 0 && n.length === t.length / 2 && e[e[n[0]]] == n[0]) return `number`;
  if (t.length > 0 && t.every((t) => e[t] === t)) return `string`;
}
var Up = [hf, _f, vf, yf, bf, V, pf];
function Wp(e, t, n) {
  (e[t] ||
    Object.defineProperty(e, t, { value: [], enumerable: !1, configurable: !0, writable: !0 }),
    e[t].push(n));
}
var G = {
    addField(e, t, n, r, i) {
      if (t >= Lp)
        throw Error(
          `Can't define field '${n}'.\nSchema instances may only have up to ${Lp} fields.`,
        );
      ((e[t] = Object.assign(e[t] || {}, { type: r, index: t, name: n })),
        Object.defineProperty(e, z, { value: e[z] || {}, enumerable: !1, configurable: !0 }),
        i
          ? (e[z][n] = i)
          : (e[z][n] = { value: void 0, writable: !0, enumerable: !0, configurable: !0 }),
        Object.defineProperty(e, mf, { value: t, enumerable: !1, configurable: !0 }),
        Object.defineProperty(e, n, { value: t, enumerable: !1, configurable: !0 }),
        typeof e[t].type != `string` &&
          !jp(e[t].type) &&
          (e[`~__refTypeFieldIndexes`] === void 0 &&
            Object.defineProperty(e, hf, { value: [], enumerable: !1, configurable: !0 }),
          e[hf].push(t)));
      let a = e[t].type;
      if (a && typeof a == `object` && a.stream !== void 0) {
        if (a.array !== void 0) throw Error(yp);
        ((e[t].stream = !0),
          e[V] ||
            Object.defineProperty(e, V, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0,
            }),
          e[V].includes(t) || e[V].push(t));
        let i = r?.priority;
        typeof i == `function` && G.setStreamPriority(e, n, i);
      }
    },
    setTag(e, t, n) {
      let r = e[t],
        i = e[r];
      if (
        ((i.tag = n),
        e[B] ||
          (Object.defineProperty(e, B, { value: [], enumerable: !1, configurable: !0 }),
          Object.defineProperty(e, gf, { value: {}, enumerable: !1, configurable: !0 })),
        e[B].push(r),
        n < 0)
      )
        (e[gf][n] || (e[gf][n] = []), e[gf][n].push(r));
      else
        for (let t = n; t > 0; t &= t - 1) {
          let n = t & -t;
          (e[gf][n] || (e[gf][n] = []), e[gf][n].push(r));
        }
    },
    setUnreliable(e, t) {
      let n = e[t];
      if (typeof e[n].type != `string`)
        throw Error(
          `@unreliable cannot be applied to ref-type field "${t}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`,
        );
      ((e[n].unreliable = !0),
        e[_f] ||
          Object.defineProperty(e, _f, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0,
          }),
        e[_f].push(n));
    },
    setPatchOnly(e, t) {
      let n = e[t];
      if (e[n].fullStateOnly)
        throw Error(
          `field "${t}" cannot be both patchOnly and fullStateOnly — those are the only two delivery channels, so the field would never reach a client.`,
        );
      ((e[n].patchOnly = !0), Wp(e, vf, n), Wp(e, yf, n));
    },
    setDeprecated(e, t) {
      let n = e[t];
      ((e[n].deprecated = !0),
        Wp(e, yf, n),
        Object.defineProperty(e, n, { value: e[n], enumerable: !1, configurable: !0 }));
    },
    setFullStateOnly(e, t) {
      let n = e[t];
      if (e[n].patchOnly)
        throw Error(
          `field "${t}" cannot be both patchOnly and fullStateOnly — those are the only two delivery channels, so the field would never reach a client.`,
        );
      ((e[n].fullStateOnly = !0), Wp(e, bf, n));
    },
    setStream(e, t) {
      let n = e[t];
      ((e[n].stream = !0),
        e[V] ||
          Object.defineProperty(e, V, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0,
          }),
        e[V].push(n));
    },
    setStreamPriority(e, t, n) {
      let r = e[t];
      (e[xf] ||
        Object.defineProperty(e, xf, { value: {}, enumerable: !1, configurable: !0, writable: !0 }),
        (e[xf][r] = n));
    },
    getStreamPriority(e, t) {
      return e?.[xf]?.[t];
    },
    defineField(e, t, n, r, i) {
      let a = zp(i, `${e.name}.${r}`),
        { complexTypeKlass: o, childType: s } = Rp(a);
      (G.addField(t, n, r, a, Zh(r, n, s, o)),
        t[z][r] && Object.defineProperty(e.prototype, r, t[z][r]),
        (typeof a == `string` || jp(a)) &&
          (t[pf] ||
            Object.defineProperty(t, pf, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0,
            }),
          (t[pf][n] = typeof a == `string` ? H[a] : Pp(a.quantized))));
    },
    setFields(e, t) {
      let n = e.prototype.constructor;
      Ip.register(n);
      let r = Object.getPrototypeOf(n),
        i = r && r[Symbol.metadata],
        a = G.initialize(n);
      (n[`~track`] || (n[af] = X[af]),
        n[`~encoder`] || (n[of] = X[of]),
        n[`~decoder`] || (n[j] = X[j]),
        n.prototype.toJSON || (n.prototype.toJSON = X.prototype.toJSON));
      let o = a[`~__numFields`] ?? (i && i[`~__numFields`]) ?? -1;
      (o++,
        a[pf] ||
          Object.defineProperty(a, pf, {
            value: i?.[pf] ? [...i[pf]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0,
          }));
      for (let e in t) {
        if (a[e] !== void 0)
          throw Error(
            `@colyseus/schema: Duplicate '${e}' definition on '${n.name || `(anonymous)`}'.`,
          );
        (G.defineField(n, a, o, e, t[e]), o++);
      }
      return e;
    },
    isDeprecated(e, t) {
      return e[t].deprecated === !0;
    },
    initialize(e) {
      let t = Object.getPrototypeOf(e),
        n = t[Symbol.metadata],
        r = e[Symbol.metadata] ?? Object.create(null);
      if (t !== X && r === n && ((r = Object.create(null)), n)) {
        (Object.setPrototypeOf(r, n),
          Object.defineProperty(r, mf, {
            value: n[mf],
            enumerable: !1,
            configurable: !0,
            writable: !0,
          }),
          n[B] !== void 0 &&
            (Object.defineProperty(r, B, {
              value: [...n[B]],
              enumerable: !1,
              configurable: !0,
              writable: !0,
            }),
            Object.defineProperty(r, gf, {
              value: { ...n[gf] },
              enumerable: !1,
              configurable: !0,
              writable: !0,
            })));
        for (let e of Up) {
          let t = n[e];
          t !== void 0 &&
            Object.defineProperty(r, e, {
              value: [...t],
              enumerable: !1,
              configurable: !0,
              writable: !0,
            });
        }
        Object.defineProperty(r, z, {
          value: { ...n[z] },
          enumerable: !1,
          configurable: !0,
          writable: !0,
        });
      }
      return (
        Object.defineProperty(e, Symbol.metadata, { value: r, writable: !1, configurable: !0 }), r
      );
    },
    isValidInstance(e) {
      return (
        e.constructor[Symbol.metadata] &&
        Object.prototype.hasOwnProperty.call(e.constructor[Symbol.metadata], `~__numFields`)
      );
    },
    getFields(e) {
      let t = e[Symbol.metadata],
        n = {};
      for (let e = 0; e <= t[mf]; e++) n[t[e].name] = t[e].type;
      return n;
    },
    hasViewTagAtIndex(e, t) {
      return e?.[B]?.includes(t);
    },
    hasUnreliableAtIndex(e, t) {
      return e?.[_f]?.includes(t);
    },
    hasPatchOnlyAtIndex(e, t) {
      return e?.[vf]?.includes(t);
    },
    hasFullStateOnlyAtIndex(e, t) {
      return e?.[bf]?.includes(t);
    },
    hasStreamAtIndex(e, t) {
      return e?.[V]?.includes(t);
    },
  },
  Gp = (e, t, n) => e(t, n),
  Kp = class {
    dirtyLow = 0;
    dirtyHigh = 0;
    ops;
    constructor(e) {
      this.ops = new Uint8Array(Math.max(e + 1, 1));
    }
    record(e, t) {
      let n = this.ops[e];
      (n === 0
        ? (this.ops[e] = t)
        : (n === k.DELETE || (n === k.ADD && t === k.DELETE_AND_ADD)) &&
          (this.ops[e] = k.DELETE_AND_ADD),
        e < 32 ? (this.dirtyLow |= 1 << e) : (this.dirtyHigh |= 1 << (e - 32)));
    }
    recordDelete(e, t) {
      ((this.ops[e] = t), e < 32 ? (this.dirtyLow |= 1 << e) : (this.dirtyHigh |= 1 << (e - 32)));
    }
    recordRaw(e, t) {
      this.record(e, t);
    }
    operationAt(e) {
      let t = this.ops[e];
      return t === 0 ? void 0 : t;
    }
    setOperationAt(e, t) {
      this.ops[e] = t;
    }
    forEach(e) {
      this.forEachWithCtx(e, Gp);
    }
    forEachWithCtx(e, t) {
      let n = this.dirtyLow,
        r = this.dirtyHigh,
        i = this.ops;
      for (; n !== 0;) {
        let r = n & -n,
          a = 31 - Math.clz32(r);
        ((n ^= r), t(e, a, i[a]));
      }
      for (; r !== 0;) {
        let n = r & -r,
          a = 31 - Math.clz32(n) + 32;
        ((r ^= n), t(e, a, i[a]));
      }
    }
    size() {
      return Jp(this.dirtyLow) + Jp(this.dirtyHigh);
    }
    has() {
      return (this.dirtyLow | this.dirtyHigh) !== 0;
    }
    reset() {
      ((this.dirtyLow = 0), (this.dirtyHigh = 0), this.ops.fill(0));
    }
  },
  qp = class {
    dirty = new Map();
    pureOps = [];
    record(e, t) {
      let n = this.dirty.get(e);
      n === void 0
        ? this.dirty.set(e, t)
        : (n === k.DELETE || (n === k.ADD && t === k.DELETE_AND_ADD)) &&
          this.dirty.set(e, k.DELETE_AND_ADD);
    }
    recordDelete(e, t) {
      this.dirty.set(e, t);
    }
    recordRaw(e, t) {
      this.dirty.set(e, t);
    }
    recordPure(e) {
      this.pureOps.push([this.dirty.size, e]);
    }
    operationAt(e) {
      return this.dirty.get(e);
    }
    setOperationAt(e, t) {
      this.dirty.has(e) && this.dirty.set(e, t);
    }
    forEach(e) {
      this.forEachWithCtx(e, Gp);
    }
    forEachWithCtx(e, t) {
      let n = this.pureOps;
      if (n.length > 0) {
        let r = 0,
          i = 0;
        for (let [a, o] of this.dirty) {
          for (; r < n.length && n[r][0] <= i;) {
            let i = n[r++][1];
            t(e, -i, i);
          }
          (t(e, a, o), i++);
        }
        for (; r < n.length;) {
          let i = n[r++][1];
          t(e, -i, i);
        }
      } else for (let [n, r] of this.dirty) t(e, n, r);
    }
    size() {
      return this.dirty.size + this.pureOps.length;
    }
    has() {
      return this.dirty.size > 0 || this.pureOps.length > 0;
    }
    reset() {
      (this.dirty.clear(), (this.pureOps.length = 0));
    }
    shift(e) {
      let t = new Map();
      for (let [n, r] of this.dirty) t.set(n + e, r);
      this.dirty = t;
    }
  };
function Jp(e) {
  return (
    (e -= (e >>> 1) & 1431655765),
    (e = (e & 858993459) + ((e >>> 2) & 858993459)),
    (((e + (e >>> 4)) & 252645135) * 16843009) >>> 24
  );
}
function Yp(e) {
  if (e === void 0) return 0;
  let t = 0;
  for (let n = 0, r = e.length; n < r; n++) {
    let r = e[n];
    r < 32 && (t |= 1 << r);
  }
  return t;
}
function Xp(e) {
  let t = [],
    n = [],
    r = [],
    i = [],
    a = e?.[mf];
  if (a === void 0) return { names: t, types: n, tags: r, encoders: i };
  let o = e[pf];
  for (let s = 0; s <= a; s++) {
    let a = e[s];
    if (a === void 0) {
      ((t[s] = void 0), (n[s] = void 0), (r[s] = void 0), (i[s] = void 0));
      continue;
    }
    ((t[s] = a.name), (n[s] = a.type), (r[s] = a.tag), (i[s] = o?.[s]));
  }
  return { names: t, types: n, tags: r, encoders: i };
}
function Zp(e) {
  let t = e?.[hf];
  if (t === void 0) return;
  let n;
  for (let r of t) {
    let t = e[r];
    t.tag !== void 0 ||
      G.hasStreamAtIndex(e, r) ||
      (typeof Rp(t.type).childType == `string` && (n ??= []).push(r));
  }
  return n;
}
function Qp(e) {
  let t = e.constructor;
  if (Object.prototype.hasOwnProperty.call(t, ff)) return t[ff];
  let n = t[Symbol.metadata],
    r = G.isValidInstance(e),
    i = (n?.[B]?.length ?? 0) > 0,
    a = Xp(n),
    o = r && !i ? void 0 : t[sf],
    s = {
      encoder: t[of],
      filter: o,
      metadata: n,
      isSchema: r,
      filterBitmask: r ? Yp(n?.[B]) : 0,
      hasAnyFullStateOnly: (n?.[bf]?.length ?? 0) > 0,
      hasAnyUnreliable: (n?.[_f]?.length ?? 0) > 0,
      hasAnyStream: (n?.[V]?.length ?? 0) > 0,
      hasAnyView: i,
      hasViewRef: n?.[`~__refTypeFieldIndexes`]?.some((e) => n[e].tag !== void 0) ?? !1,
      fullStateOnlyBitmask: Yp(n?.[bf]),
      unreliableBitmask: Yp(n?.[_f]),
      streamBitmask: Yp(n?.[V]),
      names: a.names,
      types: a.types,
      tags: a.tags,
      encoders: a.encoders,
      viewInheritFields: Zp(n),
      accessorsChecked: !r,
    };
  return (
    Object.defineProperty(t, ff, { value: s, enumerable: !1, writable: !0, configurable: !0 }), s
  );
}
function $p(e, t, n) {
  return e.parentRef && (e.parentRef[P] === t[P] || rm(e, (e, n) => e[P] === t[P]))
    ? ((e._parentIndex = n), !0)
    : (e.parentRef === void 0
        ? ((e.parentRef = t), (e._parentIndex = n))
        : ((e.extraParents = { ref: e.parentRef, index: e._parentIndex, next: e.extraParents }),
          (e.parentRef = t),
          (e._parentIndex = n)),
      !1);
}
function em(e, t, n) {
  if (e.extraParents === void 0) {
    e._parentIndex = n;
    return;
  }
  if (e.parentRef[P] === t[P]) {
    e._parentIndex = n;
    return;
  }
  for (let r = e.extraParents; r !== void 0; r = r.next)
    if (r.ref[P] === t[P]) {
      r.index = n;
      return;
    }
}
function tm(e, t) {
  if (e.parentRef && e.parentRef[P] === t[P])
    return (
      e.extraParents
        ? ((e.parentRef = e.extraParents.ref),
          (e._parentIndex = e.extraParents.index),
          (e.extraParents = e.extraParents.next))
        : ((e.parentRef = void 0), (e._parentIndex = void 0)),
      !0
    );
  let n = e.extraParents,
    r = null;
  for (; n;) {
    if (n.ref[P] === t[P]) return (r ? (r.next = n.next) : (e.extraParents = n.next), !0);
    ((r = n), (n = n.next));
  }
  return e.parentRef === void 0;
}
function nm(e, t) {
  if (e.parentRef !== void 0 && t(e.parentRef, e._parentIndex))
    return { ref: e.parentRef, index: e._parentIndex };
  for (let n = e.extraParents; n !== void 0; n = n.next)
    if (t(n.ref, n.index)) return { ref: n.ref, index: n.index };
}
function rm(e, t) {
  if (e.parentRef !== void 0 && t(e.parentRef, e._parentIndex)) return !0;
  for (let n = e.extraParents; n !== void 0; n = n.next) if (t(n.ref, n.index)) return !0;
  return !1;
}
function im(e, t) {
  if (e.parentRef && e.parentRef[P] === t[P]) return e._parentIndex;
  for (let n = e.extraParents; n !== void 0; n = n.next) if (n.ref[P] === t[P]) return n.index;
}
function am(e) {
  let t = [];
  e.parentRef && t.push({ ref: e.parentRef, index: e._parentIndex });
  let n = e.extraParents;
  for (; n;) (t.push({ ref: n.ref, index: n.index }), (n = n.next));
  return t;
}
function om(e, t, n) {
  let r = t.refTarget;
  if (t.isArray) {
    let t = r.items,
      i = t[n];
    if (i !== void 0 && i[P] === e) return !0;
    for (let n = 0, r = t.length; n < r; n++) {
      let r = t[n];
      if (r !== void 0 && r[P] === e) return !0;
    }
    return !1;
  }
  return t.getValue(n)?.[P] === e;
}
var sm = (e, t) => {
    e.isFieldUnreliable(t) ? e.ensureUnreliableRecorder().record(t, k.ADD) : e.record(t, k.ADD);
  },
  cm = (e, t) => e(t);
function lm(e, t) {
  um(e, t, cm);
}
function um(e, t, n) {
  let r = e.refTarget;
  if (r[F] !== void 0) {
    if (e.isPatchOnly) return;
    if (Array.isArray(r.items)) {
      let e = r.items;
      for (let r = 0, i = e.length; r < i; r++) e[r] !== void 0 && n(t, r);
    } else if (r.journal !== void 0)
      for (let [e, i] of r.journal.keyByIndex) r.$items.has(i) && n(t, e);
    else if (r.$items !== void 0) for (let e of r.$items.keys()) n(t, e);
  } else {
    let i = e.metadata;
    if (!i) return;
    let a = i[`~__numFields`] ?? -1,
      o = i[yf],
      s = e.encDescriptor.names;
    for (let e = 0; e <= a; e++) {
      let i = s[e];
      i === void 0 || (o && o.includes(e)) || (r[i] != null && n(t, e));
    }
  }
}
function dm(e, t, n, r) {
  (fm(e, t, n),
    !e.isFullStateOnly &&
      (e.has() && e.root?.enqueueChangeTree(e),
      e.unreliableRecorder?.has() && e.root?.enqueueUnreliable(e),
      !e.has() && !e.unreliableRecorder?.has() && e.root?.enqueueChangeTree(e)));
}
function fm(e, t, n) {
  if (!t) return;
  let r = t[P],
    i = !r._isSchema,
    a;
  i ? ((t = r.parent), (n = r.parentIndex), (a = t?.[P].metadata)) : (a = r.metadata);
  let o = (a?.[vf]?.includes(n) ? Um : 0) | (a?.[bf]?.includes(n) ? Wm : 0),
    s = (r.flags & Xm) | o,
    c = e.flags;
  if (
    ((e.flags = c | s),
    s & ~c & Wm && (e.reset(), e.unreliableRecorder?.reset()),
    !e.root?.types?.hasFilters)
  )
    return;
  let l = a?.[B]?.includes(n) ?? !1,
    u = a?.[V]?.includes(n) ?? !1,
    d = r.isFiltered || l || u;
  if (((e.isFiltered = d), u && !i)) {
    e.isStreamCollection = !0;
    let t = xp(e.ref);
    if (t.priority === void 0) {
      let e = G.getStreamPriority(a, n);
      e !== void 0 && (t.priority = e);
    }
    e.root?.registerStream(e.ref);
  }
  if (d) {
    let t = ym(e),
      o = r.isFiltered && !u && (!l || (i && a[n].tag !== Hh));
    ((e.isVisibilitySharedWithParent = o && t), o && !t && pm(e, r));
  }
}
function pm(e, t) {
  let n = t.visibleViews;
  if (n === void 0) return;
  let r = e.visibleViews;
  if (r === void 0) {
    e.visibleViews = n.slice();
    return;
  }
  for (let e = 0; e < n.length; e++) r[e] |= n[e];
}
function mm(e, t) {
  return e.isFiltered || t.parent?.[P] === e;
}
function hm(e, t, n) {
  let r = e.visibleViews;
  if (r !== void 0) for (let e = 0; e < r.length; e++) t[e] |= r[e];
  if (!e.isVisibilitySharedWithParent || n.indexOf(e) !== -1) return;
  n.push(e);
  let i = e.parent?.[P];
  i !== void 0 && hm(i, t, n);
  for (let r = e.extraParents; r !== void 0; r = r.next) {
    let i = r.ref[P];
    mm(i, e) && hm(i, t, n);
  }
}
var gm = [];
function _m(e) {
  let t = e.pendingFilterRefresh,
    n = vm;
  for (let e = 0; e < t.length; e++) n[e] = t[e].isFiltered;
  for (let e = 0; e < t.length; e++) {
    let n = t[e];
    (n.flags & qm) !== 0 && bm(n);
  }
  for (let r = 0; r < t.length; r++) {
    let i = t[r];
    i.root === e && (i.isFiltered || n[r]) && e.moveSubtreeToTail(i);
  }
  t.length = 0;
}
var vm = [];
function ym(e) {
  return e._isSchema || typeof e.refTarget[F] != `string`;
}
function bm(e) {
  e.flags &= ~qm;
  let t = e.root;
  if (t === void 0 || e.parentRef === void 0) return;
  let n = ym(e),
    r = Tm(e, e.parentRef, e._parentIndex, n);
  for (let t = e.extraParents; t !== void 0 && r !== wm; t = t.next) r |= Tm(e, t.ref, t.index, n);
  if (r === 0) return;
  e.isVisibilitySharedWithParent = (r & Cm) !== 0;
  let i = (r & Sm) === 0;
  i !== e.isFiltered &&
    ((e.isFiltered = i),
    !i &&
      !e.isFullStateOnly &&
      (e.forEachLiveWithCtx(e, sm),
      e.has() && t.enqueueChangeTree(e),
      e.unreliableRecorder?.has() && t.enqueueUnreliable(e)),
    e.forEachChildWithCtx(e, Dm));
}
var xm = 1,
  Sm = 2,
  Cm = 4,
  wm = 7;
function Tm(e, t, n, r) {
  let i = t[P];
  if (i.root !== e.root || !om(e, i, n)) return 0;
  i.flags & qm && bm(i);
  let a = xm;
  return (
    i._isSchema
      ? i.encDescriptor.tags[n] !== void 0 ||
        i.isFieldStream(n) ||
        (i.isFiltered
          ? r
            ? (a |= Cm)
            : (hm(i, (e.visibleViews ??= []), gm), (gm.length = 0))
          : (a |= Sm))
      : i.isFiltered
        ? r && Em(i) && (a |= Cm)
        : (a |= Sm),
    a
  );
}
function Em(e) {
  if (e.isStreamCollection) return !1;
  let t = e.parent?.[P];
  return !t?._isSchema || t.encDescriptor.tags[e.parentIndex] !== Hh;
}
var Dm = (e, t, n) => {
  bm(t);
};
function Om(e, t, n, r) {
  let i = e.subscribedViews;
  if (i === void 0) return;
  let a = e.isStreamCollection,
    o = a ? e.ref : void 0,
    s = a ? void 0 : n[P];
  for (let e = 0, n = i.length; e < n; e++) {
    let n = i[e];
    for (; n !== 0;) {
      let c = n & -n;
      n ^= c;
      let l = e * 32 + (31 - Math.clz32(c)),
        u = r.activeViews.get(l)?.deref();
      if (u === void 0) {
        i[e] &= ~c;
        continue;
      }
      a ? Dp(o, l, t) : s !== void 0 && u.grantVisible(s);
    }
  }
}
function km(e, t) {
  e.root = t;
  let n = t.add(e);
  (dm(e, e.parent, e.parentIndex), n && Nm(e, t, Pm));
}
function Am(e, t, n, r) {
  let i = e.addParent(t, r);
  if (!n) return i;
  let a = n.add(e);
  n !== e.root && ((e.root = n), dm(e, t, r));
  let o = t?.[P];
  return (
    o !== void 0 && o.subscribedViews !== void 0 && t[F] !== void 0 && Om(o, r, e.ref, n),
    a && Nm(e, e, Fm),
    i
  );
}
function jm(e, t) {
  Nm(e, t, Mm);
}
function Mm(e, t, n) {
  e(t, n);
}
function Nm(e, t, n) {
  let r = e.refTarget;
  if (r[F]) {
    if (typeof r[F] != `string`) {
      let e = r.items;
      if (e !== void 0)
        for (let r = 0, i = e.length; r < i; r++) {
          let i = e[r];
          i && n(t, i[P], r);
        }
      else {
        let e = r.$items,
          i = r._collectionIndexes;
        for (let r of e.keys()) {
          let a = e.get(r);
          a && n(t, a[P], i?.[r] ?? r);
        }
      }
    }
  } else {
    let i = e.metadata?.[hf];
    if (!i) return;
    let a = e.encDescriptor.names;
    for (let e = 0, o = i.length; e < o; e++) {
      let o = i[e],
        s = r[a[o]];
      s && n(t, s[P], o);
    }
  }
}
function Pm(e, t, n) {
  t.root === e ? e.add(t) : t.setRoot(e);
}
function Fm(e, t, n) {
  let r = e.root;
  if (t.root === r) {
    (r.add(t), r.moveNextToParent(t));
    return;
  }
  t.setParent(e.ref, r, n);
}
function Im(e, t, n) {
  let r = (n & 3) << 3;
  return n < 4 ? (e >>> r) & 255 : (t >>> r) & 255;
}
var Lm = (e, t, n) => e(t, n);
function Rm() {
  return { next: void 0, tail: void 0, nextPosition: 0 };
}
var zm = 1,
  Bm = 2,
  Vm = 4,
  Hm = 8,
  Um = 16,
  Wm = 32,
  Gm = 64,
  Km = 128,
  qm = 256,
  Jm = 512,
  Ym = 1024,
  Xm = 48,
  Zm = class {
    ref;
    refTarget;
    get isArray() {
      return this.refTarget !== this.ref;
    }
    metadata;
    encDescriptor;
    root;
    parentRef;
    _parentIndex;
    extraParents;
    flags = Vm;
    refCount = 0;
    _fullSyncGen = 0;
    _isSchema = !1;
    dirtyLow = 0;
    dirtyHigh = 0;
    opsLow = 0;
    opsHigh = 0;
    ops;
    collDirty;
    collPureOps;
    unreliableRecorder;
    paused = !1;
    changesNode;
    unreliableChangesNode;
    visibleViews;
    tagViews;
    subscribedViews;
    get isFiltered() {
      return (this.flags & zm) !== 0;
    }
    set isFiltered(e) {
      this.flags = e ? this.flags | zm : this.flags & -2;
    }
    get isVisibilitySharedWithParent() {
      return (this.flags & Bm) !== 0;
    }
    set isVisibilitySharedWithParent(e) {
      this.flags = e ? this.flags | Bm : this.flags & -3;
    }
    get isNew() {
      return (this.flags & Vm) !== 0;
    }
    set isNew(e) {
      this.flags = e ? this.flags | Vm : this.flags & -5;
    }
    get isUnreliable() {
      return (this.flags & Hm) !== 0;
    }
    set isUnreliable(e) {
      this.flags = e ? this.flags | Hm : this.flags & -9;
    }
    get isPatchOnly() {
      return (this.flags & Um) !== 0;
    }
    set isPatchOnly(e) {
      this.flags = e ? this.flags | Um : this.flags & -17;
    }
    get isFullStateOnly() {
      return (this.flags & Wm) !== 0;
    }
    set isFullStateOnly(e) {
      this.flags = e ? this.flags | Wm : this.flags & -33;
    }
    get isStreamCollection() {
      return (this.flags & Gm) !== 0;
    }
    set isStreamCollection(e) {
      this.flags = e ? this.flags | Gm : this.flags & -65;
    }
    get needsRestage() {
      return (this.flags & Km) !== 0;
    }
    set needsRestage(e) {
      this.flags = e ? this.flags | Km : this.flags & -129;
    }
    get hasFilteredFields() {
      return this.isFiltered || this.encDescriptor.hasAnyView;
    }
    ensureUnreliableRecorder() {
      return (
        this.unreliableRecorder === void 0 &&
          (this.unreliableRecorder = this._isSchema
            ? new Kp(this.metadata?.[`~__numFields`] ?? 0)
            : new qp()),
        this.unreliableRecorder
      );
    }
    isFieldUnreliable(e) {
      let t = this.encDescriptor;
      return t.hasAnyUnreliable
        ? e < 32
          ? !!(t.unreliableBitmask & (1 << e))
          : G.hasUnreliableAtIndex(this.metadata, e)
        : !1;
    }
    isFieldFullStateOnly(e) {
      if (this.isFullStateOnly) return !0;
      let t = this.encDescriptor;
      return t.hasAnyFullStateOnly
        ? e < 32
          ? !!(t.fullStateOnlyBitmask & (1 << e))
          : G.hasFullStateOnlyAtIndex(this.metadata, e)
        : !1;
    }
    isFieldStream(e) {
      let t = this.encDescriptor;
      return t.hasAnyStream
        ? e < 32
          ? !!(t.streamBitmask & (1 << e))
          : G.hasStreamAtIndex(this.metadata, e)
        : !1;
    }
    constructor(e, t = e) {
      ((this.ref = e), (this.refTarget = t));
      let n = Qp(e);
      ((this.encDescriptor = n), (this.metadata = n.metadata));
      let r = n.isSchema;
      if (
        ((this._isSchema = r),
        (this.ops = void 0),
        (this.collDirty = void 0),
        (this.collPureOps = void 0),
        r)
      ) {
        let e = this.metadata?.[`~__numFields`] ?? 0;
        e > 7 && (this.ops = new Uint8Array(e + 1));
      } else this.collDirty = new Map();
    }
    _opAt(e) {
      let t = this.ops;
      if (t !== void 0) return t[e];
      let n = (e & 3) << 3;
      return e < 4 ? (this.opsLow >>> n) & 255 : (this.opsHigh >>> n) & 255;
    }
    _opPut(e, t) {
      let n = this.ops;
      if (n !== void 0) {
        n[e] = t;
        return;
      }
      let r = (e & 3) << 3,
        i = ~(255 << r);
      e < 4
        ? (this.opsLow = (this.opsLow & i) | (t << r))
        : (this.opsHigh = (this.opsHigh & i) | (t << r));
    }
    _markDirty(e) {
      e < 32 ? (this.dirtyLow |= 1 << e) : (this.dirtyHigh |= 1 << (e - 32));
    }
    record(e, t) {
      if (this._isSchema) {
        let n = this._opAt(e);
        (n === 0
          ? this._opPut(e, t)
          : (n === k.DELETE || (n === k.ADD && t === k.DELETE_AND_ADD)) &&
            this._opPut(e, k.DELETE_AND_ADD),
          this._markDirty(e));
      } else {
        let n = this.collDirty,
          r = n.get(e),
          i;
        ((i =
          r === void 0
            ? t
            : r === k.DELETE || (r === k.ADD && t === k.DELETE_AND_ADD)
              ? k.DELETE_AND_ADD
              : r === k.REPLACE && t === k.ADD && !this.isArray
                ? k.ADD
                : r),
          n.set(e, i));
      }
    }
    recordDelete(e, t) {
      this._isSchema ? (this._opPut(e, t), this._markDirty(e)) : this.collDirty.set(e, t);
    }
    recordRaw(e, t) {
      this._isSchema ? (this._opPut(e, t), this._markDirty(e)) : this.collDirty.set(e, t);
    }
    recordPure(e) {
      if (this._isSchema) throw Error(`ChangeTree (Schema): pure operations are not supported`);
      (this.collPureOps ??= []).push([this.collDirty.size, e]);
    }
    operationAt(e) {
      if (this._isSchema) {
        let t = this._opAt(e);
        return t === 0 ? void 0 : t;
      }
      return this.collDirty.get(e);
    }
    setOperationAt(e, t) {
      if (this._isSchema) this._opPut(e, t);
      else {
        let n = this.collDirty;
        n.has(e) && n.set(e, t);
      }
    }
    forEach(e) {
      this.forEachWithCtx(e, Lm);
    }
    forEachWithCtx(e, t) {
      if (this._isSchema) {
        let n = this.dirtyLow,
          r = this.dirtyHigh,
          i = this.ops;
        if (i !== void 0) {
          for (; n !== 0;) {
            let r = n & -n,
              a = 31 - Math.clz32(r);
            ((n ^= r), t(e, a, i[a]));
          }
          for (; r !== 0;) {
            let n = r & -r,
              a = 31 - Math.clz32(n) + 32;
            ((r ^= n), t(e, a, i[a]));
          }
        } else {
          let r = this.opsLow,
            i = this.opsHigh;
          for (; n !== 0;) {
            let a = n & -n,
              o = 31 - Math.clz32(a);
            ((n ^= a), t(e, o, Im(r, i, o)));
          }
        }
        return;
      }
      let n = this.collDirty,
        r = this.collPureOps;
      if (r !== void 0 && r.length > 0) {
        let i = 0,
          a = 0;
        for (let [o, s] of n) {
          for (; i < r.length && r[i][0] <= a;) {
            let n = r[i++][1];
            t(e, -n, n);
          }
          (t(e, o, s), a++);
        }
        for (; i < r.length;) {
          let n = r[i++][1];
          t(e, -n, n);
        }
      } else for (let [r, i] of n) t(e, r, i);
    }
    size() {
      return this._isSchema
        ? Jp(this.dirtyLow) + Jp(this.dirtyHigh)
        : this.collDirty.size + (this.collPureOps?.length ?? 0);
    }
    has() {
      return this._isSchema
        ? (this.dirtyLow | this.dirtyHigh) !== 0
        : this.collDirty.size > 0 || (this.collPureOps !== void 0 && this.collPureOps.length > 0);
    }
    reset() {
      if (this._isSchema) {
        ((this.dirtyLow = 0),
          (this.dirtyHigh = 0),
          this.ops === void 0 ? ((this.opsLow = 0), (this.opsHigh = 0)) : this.ops.fill(0));
        return;
      }
      (this.collDirty.clear(),
        this.collPureOps !== void 0 && (this.collPureOps.length = 0),
        (this.flags &= -513));
    }
    recycle() {
      if (this.root !== void 0)
        throw Error(
          `@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`,
        );
      (this.reset(),
        this.unreliableRecorder?.reset(),
        (this.flags = 132),
        (this._fullSyncGen = 0),
        (this.parentRef = void 0),
        (this._parentIndex = void 0),
        (this.extraParents = void 0),
        (this.changesNode = void 0),
        (this.unreliableChangesNode = void 0),
        (this.paused = !1),
        (this.visibleViews = void 0),
        (this.tagViews = void 0),
        (this.subscribedViews = void 0));
    }
    insertAt(e, t) {
      if (this._isSchema) throw Error(`ChangeTree (Schema): insertAt is not supported`);
      let n = this.collDirty,
        r = new Map(),
        i = !this.paused && !this.isFullStateOnly;
      if (e > 0) for (let [t, i] of n) t < e && r.set(t, i);
      if (i) for (let n = 0; n < t; n++) r.set(e + n, k.ADD);
      for (let [i, a] of n) i >= e && r.set(i + t, a);
      ((this.collDirty = r), i && this.root?.enqueueChangeTree(this));
    }
    removeAt(e, t) {
      if (this._isSchema) throw Error(`ChangeTree (Schema): removeAt is not supported`);
      let n = this.collDirty,
        r = e + t,
        i = !1;
      for (let e of n.keys())
        if (e >= r) {
          i = !0;
          break;
        }
      if (!i) {
        for (let t = e; t < r; t++) n.delete(t);
        return;
      }
      let a = new Map();
      for (let [i, o] of n) i < e ? a.set(i, o) : i >= r && a.set(i - t, o);
      this.collDirty = a;
    }
    setRoot(e) {
      km(this, e);
    }
    setParent(e, t, n) {
      return Am(this, e, t, n);
    }
    forEachChild(e) {
      jm(this, e);
    }
    forEachChildWithCtx(e, t) {
      Nm(this, e, t);
    }
    forEachLive(e) {
      lm(this, e);
    }
    forEachLiveWithCtx(e, t) {
      um(this, e, t);
    }
    operation(e) {
      this.paused ||
        this.isFullStateOnly ||
        (this.recordPure(e), this.root?.enqueueChangeTree(this));
    }
    _routeAndRecord(e, t, n) {
      if (!(this.paused || this.isFieldFullStateOnly(e))) {
        if (this.isFieldUnreliable(e) && !this.isNew) {
          let r = this.ensureUnreliableRecorder();
          (n ? r.recordRaw(e, t) : r.record(e, t), this.root?.enqueueUnreliable(this));
          return;
        }
        (n ? this.recordRaw(e, t) : this.record(e, t), this.root?.enqueueChangeTree(this));
      }
    }
    change(e, t = k.ADD) {
      this._routeAndRecord(e, t, !1);
    }
    indexedOperation(e, t) {
      this._routeAndRecord(e, t, !0);
    }
    getChange(e) {
      return this.operationAt(e);
    }
    pause() {
      this.paused = !0;
    }
    resume() {
      this.paused = !1;
    }
    untracked(e) {
      let t = this.paused;
      this.paused = !0;
      try {
        return e();
      } finally {
        this.paused = t;
      }
    }
    markDirty(e, t = k.ADD) {
      let n = this.paused;
      this.paused = !1;
      try {
        this.change(e, t);
      } finally {
        this.paused = n;
      }
    }
    getValue(e, t = !1) {
      return this.refTarget[M](e, t);
    }
    delete(e, t) {
      if (e === void 0) {
        try {
          throw Error(
            `@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${e}'`,
          );
        } catch (e) {
          console.warn(e);
        }
        return;
      }
      if (this.paused || this.isFieldFullStateOnly(e)) return this.getValue(e);
      let n = this.isFieldUnreliable(e) && !this.isNew;
      n
        ? this.ensureUnreliableRecorder().recordDelete(e, t ?? k.DELETE)
        : this.recordDelete(e, t ?? k.DELETE);
      let r = this.getValue(e);
      return (
        r && r[P] && this.root?.remove(r[P]),
        n ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this),
        r
      );
    }
    endEncode() {
      (this.reset(),
        (this.changesNode = void 0),
        this._isSchema || this.refTarget[lf]?.(),
        (this.isNew = !1));
    }
    endEncodeUnreliable() {
      (this.unreliableRecorder?.reset(),
        (this.unreliableChangesNode = void 0),
        this._isSchema || this.refTarget[lf]?.());
    }
    discard() {
      (this._isSchema || this.refTarget[lf]?.(), this.reset(), this.unreliableRecorder?.reset());
    }
    discardAll() {
      let e = (e) => {
        if (e < 0) return;
        let t = this.getValue(e);
        t && t[P] && t[P].discardAll();
      };
      (this.forEach(e), this.unreliableRecorder?.forEach(e), this.discard());
    }
    get changed() {
      return this.has() || (this.unreliableRecorder?.has() ?? !1);
    }
    get parent() {
      return this.parentRef;
    }
    get parentIndex() {
      return this._parentIndex;
    }
    addParent(e, t) {
      return $p(this, e, t);
    }
    setParentIndex(e, t) {
      em(this, e, t);
    }
    removeParent(e = this.parent) {
      return tm(this, e);
    }
    findParent(e) {
      return nm(this, e);
    }
    hasParent(e) {
      return rm(this, e);
    }
    indexInParent(e) {
      return im(this, e);
    }
    getAllParents() {
      return am(this);
    }
  },
  Qm = class {
    ref;
    root = void 0;
    parentRef = void 0;
    paused = !1;
    isNew = !1;
    flags = 0;
    constructor(e) {
      this.ref = e;
    }
    change() {}
    delete() {}
    indexedOperation() {}
    operation() {}
    setParent() {
      return !1;
    }
    addParent() {
      return !1;
    }
    setParentIndex() {}
    removeParent() {
      return !1;
    }
    getChange() {
      return 0;
    }
    discard() {}
    discardAll() {}
    pause() {}
    resume() {}
    untracked(e) {
      return e();
    }
    markDirty() {}
    forEachChild(e) {
      let t = this.ref;
      if (t[F]) {
        if (typeof t[F] != `string`)
          for (let [n, r] of t.entries()) r && e(r[P], t._collectionIndexes?.[n] ?? n);
        return;
      }
      let n = t.constructor?.[Symbol.metadata];
      if (!n) return;
      let r = n[`~__refTypeFieldIndexes`] ?? [];
      for (let i = 0; i < r.length; i++) {
        let a = r[i],
          o = t[n[a].name];
        o && e(o[P], a);
      }
    }
    forEachChildWithCtx(e, t) {
      this.forEachChild((n, r) => t(e, n, r));
    }
    forEachLive() {}
    forEachLiveWithCtx() {}
    forEach() {}
  };
function $m(e) {
  return new Qm(e);
}
function eh(e, t = e) {
  Object.defineProperty(e, P, { value: $m(t), enumerable: !1, writable: !0 });
}
function th(e, t, n, r, i, a, o) {
  o === void 0
    ? typeof n == `string`
      ? H[n]?.(t, r, a)
      : n[Symbol.metadata] == null
        ? H.number(t, r[A], a)
        : (H.number(t, r[A], a), (i & k.ADD) === k.ADD && e.tryEncodeTypeId(t, n, r.constructor, a))
    : o(t, r, a);
}
var nh = function (e, t, n, r, i, a, o, s) {
    let c = (r | i) & 255;
    if (
      (c === tf &&
        e.untypedRefEnd === a.offset &&
        ((t[a.offset++] = tf), H.number(t, e.untypedRefTypeId, a)),
      (t[a.offset++] = c),
      i === k.DELETE)
    )
      return;
    let l = n.encDescriptor,
      u = n.ref,
      d = u[R][r] ?? u[l.names[r]];
    th(e, t, l.types[r], d, i, a, l.encoders[r]);
  },
  rh = function (e, t, n, r, i, a) {
    if (((t[a.offset++] = i & 255), H.number(t, r, a), i === k.DELETE)) return;
    let o = n.ref;
    if ((i & k.ADD) === k.ADD) {
      let e = o.$indexes.get(r);
      H.string(t, e, a);
    }
    th(e, t, o[F], o[M](r), i, a);
  },
  ih = function (e, t, n, r, i, a) {
    if (((t[a.offset++] = i & 255), H.number(t, r, a), i === k.DELETE)) return;
    let o = n.ref;
    th(e, t, o[F], o[M](r), i, a);
  };
function ah(e, t) {
  return e.replacedItems?.[t] ?? e.tmpItems[t];
}
function oh(e, t, n) {
  let r = e.tmpItems.indexOf(t);
  if (r !== -1 && r < n) return !0;
  let i = e.replacedItems?.indexOf(t) ?? -1;
  return i !== -1 && i < n;
}
var sh = function (e, t, n, r, i, a, o, s) {
  let c = n.refTarget,
    l = c[F],
    u = typeof l != `string`,
    d = s && n.isFiltered && u,
    f;
  if (d) {
    let e = i === k.DELETE ? ah(c, r) : c.tmpItems[r];
    if (!e) return;
    if (((f = e[A]), i === k.DELETE)) i = k.DELETE_BY_REFID;
    else if ((i & k.ADD) === k.ADD) i = k.ADD_BY_REFID;
    else return;
  } else if (i === k.DELETE && u) {
    let e = ah(c, r);
    if (!e) return;
    (n.flags & Ym) !== 0 && e[P].root !== void 0 && oh(c, e, r)
      ? (f = r)
      : ((f = e[A]), (i = k.DELETE_BY_REFID));
  } else f = r;
  ((t[a.offset++] = i & 255),
    H.number(t, f, a),
    i !== k.DELETE && i !== k.DELETE_BY_REFID && th(e, t, l, c[M](r, o), i, a));
};
function ch(e, t, n, r, i, a, o) {
  let s = e.resyncVisited,
    c = s.get(e.currentRefId);
  if (
    (c === void 0 && s.set(e.currentRefId, (c = new Set())),
    c.add(r),
    i !== void 0 && n === k.ADD && i !== a)
  ) {
    let n = i[A];
    n !== void 0 &&
      (e.root.removeRef(n),
      o?.push({
        ref: t,
        refId: e.currentRefId,
        op: k.DELETE,
        dynamicIndex: r,
        value: void 0,
        previousValue: i,
      }));
  }
}
function lh(e, t) {
  let n = e.resyncVisited;
  n.has(t) || n.set(t, new Set());
}
function uh(e, t) {
  if (e.resyncDamaged) {
    console.warn(
      `@colyseus/schema: resync sweep skipped — parts of the payload could not be decoded. Stale entries may persist until the next resync.`,
    );
    return;
  }
  dh(e, e.state, new Set(), t);
}
function dh(e, t, n, r) {
  let i = t[A];
  if (i === void 0 || n.has(i)) return;
  n.add(i);
  let a = t.constructor[Symbol.metadata],
    o = a?.[hf];
  if (o === void 0) return;
  let s = a[vf];
  for (let i = 0; i < o.length; i++) {
    let c = o[i];
    if (s !== void 0 && s.includes(c)) continue;
    let l = a[c],
      u = t[l.name];
    u && (X.is(l.type) ? dh(e, u, n, r) : fh(e, u, n, r));
  }
}
function fh(e, t, n, r) {
  let i = t[I] ?? t,
    a = i[A];
  if (a === void 0 || n.has(a)) return;
  n.add(a);
  let o = e.resyncVisited.get(a);
  if (o === void 0) return;
  let s = e.root;
  i[cf](
    o,
    (e, n) => {
      r?.push({ ref: t, refId: a, op: k.DELETE, dynamicIndex: n, value: void 0, previousValue: e });
      let i = e?.[A];
      i !== void 0 && s.removeRef(i);
    },
    (t) => {
      X.isSchema(t) && dh(e, t, n, r);
    },
  );
}
var ph = -1,
  K = { Map: 1, Array: 2, Set: 3, Collection: 4, Stream: 5 };
function mh(e, t, n, r, i, a, o, s, c) {
  let l = e.root,
    u;
  if ((t & k.DELETE) === k.DELETE) {
    let e = i?.[A];
    (e !== void 0 && l.removeRef(e), t !== k.DELETE_AND_ADD && n[N](r), (u = void 0));
  }
  if (t !== k.DELETE) {
    if (typeof a == `string`) u = W[a](o, s);
    else if (jp(a)) u = Fp(a.quantized, o, s);
    else if (X.is(a)) {
      let n = W.number(o, s);
      if (((u = l.refs.get(n)), (t & k.ADD) === k.ADD)) {
        let r = e.getInstanceType(o, s, a);
        ((u ||= e.createInstanceOfType(r)),
          l.addRef(n, u, u !== i || (t === k.DELETE_AND_ADD && u === i)));
      }
    } else {
      let n = vp(Object.keys(a)[0]),
        r = W.number(o, s);
      e.resyncVisited !== null && lh(e, r);
      let d = l.refs.has(r) ? i || l.refs.get(r) : n.constructor.initializeForDecoder();
      if (((u = d.clone(!0)), (u[F] = Object.values(a)[0]), i)) {
        let e = i[A];
        if (e !== void 0 && r !== e) {
          (t & k.DELETE) !== k.DELETE && l.removeRef(e);
          let n = i.entries(),
            r;
          for (; (r = n.next()) && !r.done;) {
            let [t, n] = r.value;
            (typeof n == `object` && (e = n[A]),
              c?.push({
                ref: i,
                refId: e,
                op: k.DELETE,
                field: t,
                value: void 0,
                previousValue: n,
              }));
          }
        }
      }
      l.addRef(r, u, d !== i || (t === k.DELETE_AND_ADD && d === i));
    }
  }
  return u;
}
var hh = function (e, t, n, r, i) {
    let a = t[n.offset++],
      o = r.constructor[Symbol.metadata],
      s = (a >> 6) << 6,
      c = a % (s || 255),
      l = o[c];
    if (l === void 0) {
      if (e.strict)
        throw Error(`@colyseus/schema: field not defined at index ${c} on '${r.constructor.name}'`);
      return (
        console.warn(`@colyseus/schema: field not defined at`, {
          index: c,
          ref: r.constructor.name,
          metadata: o,
        }),
        ph
      );
    }
    let u = l.deprecated === !0,
      d = u ? void 0 : r[M](c),
      f = mh(e, s, r, c, d, l.type, t, n, i);
    u ||
      (f != null && (r[l.name] = f),
      d !== f &&
        i?.push({
          ref: r,
          refId: e.currentRefId,
          op: s,
          field: l.name,
          value: f,
          previousValue: d,
        }));
  },
  gh = function (e, t, n, r, i) {
    let a = r[I] ?? r,
      o = t[n.offset++];
    if (o === k.CLEAR) {
      (e.removeChildRefs(a, i), a.clear());
      return;
    }
    let s = W.number(t, n),
      c = a[F],
      l = a.constructor.COLLECTION_KIND,
      u;
    (o & k.ADD) === k.ADD
      ? l === K.Map
        ? ((u = W.string(t, n)), a.setIndex(s, u))
        : (u = s)
      : (u = a.getIndex(s));
    let d = a[M](s),
      f = mh(e, o, r, s, d, c, t, n, i);
    if ((e.resyncVisited !== null && ch(e, r, o, u, d, f, i), f != null))
      switch (l) {
        case K.Map:
          a.$items.set(u, f);
          break;
        case K.Array:
          a.$setAt(s, f, e.resyncVisited !== null && o === k.ADD ? k.REPLACE : o);
          break;
        case K.Set:
        case K.Collection:
        case K.Stream:
          a.$items.has(s) ||
            (a.$items.set(s, f),
            typeof a.$refId == `number` && s >= a.$refId && (a.$refId = s + 1));
          break;
        default:
          console.warn(
            `@colyseus/schema: missing COLLECTION_KIND on ${a.constructor?.name} — item at index ${s} was not stored.`,
          );
      }
    d !== f &&
      i?.push({
        ref: r,
        refId: e.currentRefId,
        op: o,
        dynamicIndex: u,
        value: f,
        previousValue: d,
      });
  },
  _h = function (e, t, n, r, i) {
    let a = r[I] ?? r,
      o = t[n.offset++],
      s;
    if (o === k.CLEAR) {
      (e.removeChildRefs(a, i), a.clear());
      return;
    }
    if (o === k.REVERSE) {
      a.items.reverse();
      return;
    }
    if (o === k.DELETE_BY_REFID) {
      let o = W.number(t, n),
        c = e.root.refs.get(o);
      if (c === void 0 || (e.root.removeRef(o), (s = a.findIndex((e) => e === c)), s === -1))
        return;
      (a[N](s),
        i?.push({
          ref: r,
          refId: e.currentRefId,
          op: k.DELETE,
          dynamicIndex: s,
          value: void 0,
          previousValue: c,
        }));
      return;
    }
    if (o === k.ADD_BY_REFID) {
      let r = W.number(t, n),
        i = e.root.refs.get(r);
      (i && (s = a.findIndex((e) => e === i)), (s === -1 || s === void 0) && (s = a.length));
    } else s = W.number(t, n);
    let c = a[F],
      l = s,
      u = a.items[s],
      d = mh(e, o, r, s, u, c, t, n, i);
    (e.resyncVisited !== null && ch(e, r, o, s, u, d, i),
      d != null &&
        d !== u &&
        a.$setAt(s, d, e.resyncVisited !== null && o === k.ADD ? k.REPLACE : o),
      u !== d &&
        i?.push({
          ref: r,
          refId: e.currentRefId,
          op: o,
          dynamicIndex: l,
          value: d,
          previousValue: u,
        }));
  },
  vh = class extends Error {};
function yh(e, t, n, r) {
  if (!(e instanceof t))
    throw new vh(
      `a '${t.name}' was expected, but '${e && e.constructor.name}' was provided in ${n.constructor.name}#${r}`,
    );
}
function bh(e) {
  let t = e.constructor,
    n = t[Symbol.metadata]?.[z];
  for (let r in n)
    if (n[r].get !== void 0 && Object.prototype.hasOwnProperty.call(e, r))
      return `@colyseus/schema: ${t.name}.${r} is an own property that hides its synced accessor, so its changes are never tracked. Set "useDefineForClassFields": false (TypeScript, esbuild); in plain JavaScript, assign it in the constructor instead of declaring a class field.`;
}
function xh(e) {
  let t = bh(e);
  if (t !== void 0) throw new vh(t);
}
function Sh(e) {
  let t = bh(e);
  t !== void 0 && console.warn(t);
}
var Ch = (e, t) => {
  let n = e.toString(),
    r = t.toString();
  return n < r ? -1 : +(n > r);
};
function wh(e) {
  if (typeof e == `symbol`) return !1;
  let t = e.charCodeAt(0);
  if (!(t >= 48 && t <= 57)) return !1;
  if (t === 48) return e.length === 1;
  for (let n = 1, r = e.length; n < r; n++)
    if (((t = e.charCodeAt(n)), t < 48 || t > 57)) return !1;
  return !0;
}
var Th = {
    get: (e, t) => (wh(t) ? e.items[t] : Reflect.get(e, t)),
    set: (e, t, n) => {
      if (wh(t)) {
        if (n == null) {
          let n = Number(t);
          n < e.items.length && e.splice(n, 1);
        } else {
          let r;
          if (n[P]) {
            yh(n, e[F], e, t);
            let i = e.items[t];
            (e.isMovingItems
              ? ((r = e.$wireIndex(Number(t))),
                i === void 0
                  ? n[P].isNew && e[P].indexedOperation(r, k.ADD)
                  : n[P].isNew
                    ? e[P].indexedOperation(r, k.MOVE_AND_ADD)
                    : (e[P].getChange(r) & k.DELETE) === k.DELETE
                      ? e[P].indexedOperation(r, k.DELETE_AND_MOVE)
                      : e[P].indexedOperation(r, k.MOVE),
                n[P].setParent(e, e[P].root, r))
              : (r = e.$changeAt(Number(t), n)),
              i !== void 0 && i[P].root?.remove(i[P]));
          } else r = e.$changeAt(Number(t), n);
          ((e.items[t] = n), r !== void 0 && (e.tmpItems[r] = n));
        }
        return !0;
      }
      return Reflect.set(e, t, n);
    },
    deleteProperty: (e, t) => (delete e[t], !0),
    has: (e, t) => (wh(t) ? Reflect.has(e.items, t) : Reflect.has(e, t)),
  },
  Eh = class e {
    [P];
    [A];
    [I];
    [F];
    items = [];
    tmpItems = [];
    deletedIndexes = [];
    replacedItems = void 0;
    isMovingItems = !1;
    _needsCompaction = !1;
    static [of] = sh;
    static [j] = _h;
    static COLLECTION_KIND = K.Array;
    static [sf](e, t, n) {
      if (!n) return !0;
      let r = e[I] ?? e;
      return typeof r[F] == `string` || n.isChangeTreeVisible(r.tmpItems[t]?.[P]);
    }
    static is(e) {
      return Array.isArray(e) || e.array !== void 0;
    }
    static from(t) {
      return new e(...Array.from(t));
    }
    constructor(...e) {
      ((this[F] = void 0), (this[I] = this));
      let t = new Proxy(this, Th);
      return (
        Object.defineProperty(this, P, { value: new Zm(t, this), enumerable: !1, writable: !0 }),
        e.length > 0 && this.push(...e),
        t
      );
    }
    static initializeForDecoder() {
      let t = Object.create(e.prototype);
      ((t.items = []),
        (t.isMovingItems = !1),
        (t._needsCompaction = !1),
        (t[F] = void 0),
        (t[I] = t));
      let n = new Proxy(t, Th);
      return (eh(t, n), n);
    }
    set length(e) {
      e === 0
        ? this.clear()
        : e < this.items.length
          ? this.splice(e, this.length - e)
          : console.warn(`ArraySchema: can't set .length to a higher value than its length.`);
    }
    get length() {
      return this.items.length;
    }
    pauseTracking() {
      this[P].pause();
    }
    resumeTracking() {
      this[P].resume();
    }
    untracked(e) {
      return this[P].untracked(e);
    }
    get isTrackingPaused() {
      return this[P].paused;
    }
    push(...e) {
      let t = this[I],
        n = t.items,
        r = t.tmpItems,
        i = t[P],
        a = t[F],
        o = r.length;
      for (let s = 0, c = e.length; s < c; s++, o++) {
        let c = e[s];
        if (c == null) return;
        (typeof c == `object` && a && yh(c, a, t, s),
          i.indexedOperation(o, k.ADD),
          n.push(c),
          r.push(c),
          c[P]?.setParent(this, i.root, o) && (i.flags |= Ym));
      }
      return o;
    }
    pop() {
      let e = this[I],
        t = e.tmpItems,
        n = e.deletedIndexes,
        r = -1;
      for (let e = t.length - 1; e >= 0; e--)
        if (n[e] !== !0) {
          r = e;
          break;
        }
      if (r < 0) return;
      if (e.$settleReorder(r)) return this.pop();
      let i = e.$isUnsentAdd(r);
      return (e[P].delete(r), i ? e.$cancelAdd(r) : (n[r] = !0), e.items.pop());
    }
    at(e) {
      return (e < 0 && (e += this.length), this.items[e]);
    }
    $wireIndex(e) {
      let t = this.deletedIndexes;
      if (t.length === 0) return e;
      let n = this.tmpItems,
        r = 0;
      for (let i = 0; i < n.length; i++)
        if (t[i] !== !0) {
          if (r === e) return i;
          r++;
        }
      return n.length + (e - r);
    }
    $canReorderInPlace() {
      if (this.deletedIndexes.length > 0) return !1;
      if (typeof this[F] == `string`) return !0;
      for (let e of this[P].collDirty.values()) if ((e & (k.ADD | k.DELETE)) !== 0) return !1;
      return !0;
    }
    $settleReorder(e) {
      if (typeof this[F] == `string`) return !1;
      let t = this[P];
      return t.paused || t.operationAt(e) !== k.REPLACE
        ? !1
        : (this.$restate(this.items.slice()), !0);
    }
    $restate(e) {
      let t = this[P].ref;
      (t.clear(), t.push(...e));
    }
    $isUnsentAdd(e) {
      let t = this[P];
      return !(t.flags & 576) && !t.paused && t.operationAt(e) === k.ADD;
    }
    $cancelAdd(e, t = !0) {
      let n = this[P],
        r = this.tmpItems[e];
      (this.tmpItems.splice(e, 1),
        this.deletedIndexes.length > 0 && this.deletedIndexes.splice(e, 1),
        n.removeAt(e, 1),
        this.replacedItems?.splice(e, 1));
      let i = r?.[P];
      (i !== void 0 && i.root === void 0 && i.removeParent(this), t && this.$reindexChildren(e));
    }
    $stashReplaced(e) {
      if (typeof this[F] == `string`) return;
      let t = this[P];
      if (t.paused || t.isFullStateOnly) return;
      let n = (this.replacedItems ??= []);
      n[e] === void 0 && (n[e] = this.tmpItems[e]);
    }
    $insertSlots(e, t, n) {
      let r = this[P],
        i = n.length;
      r.insertAt(t, i);
      for (let a = 0; a < i; a++) n[a]?.[P]?.setParent(e, r.root, t + a) && (r.flags |= Ym);
      (t === 0 ? this.tmpItems.unshift(...n) : this.tmpItems.splice(t, 0, ...n),
        this.deletedIndexes.length > 0 && this.deletedIndexes.splice(t, 0, ...Array(i).fill(!1)),
        this.replacedItems?.splice(t, 0, ...Array(i)),
        this.$reindexChildren(t + i));
    }
    $reindexChildren(e, t) {
      if (!this[P].hasFilteredFields || typeof this[F] == `string`) return;
      let n = this.tmpItems,
        r = n.length;
      if (t !== void 0) for (; e < r && n[e] === t[e];) e++;
      for (let t = e; t < r; t++) n[t]?.[P]?.setParentIndex(this, t);
    }
    $changeAt(e, t) {
      if (t == null) {
        console.error(
          "ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.",
        );
        return;
      }
      if (this.items[e] === t) return;
      let n = this.$wireIndex(e);
      if (this.$settleReorder(n)) return this.$changeAt(e, t);
      let r = this[P],
        i = this.items[e] !== void 0,
        a = k.ADD;
      return (
        i && typeof t != `object`
          ? (a = k.REPLACE)
          : i && r.operationAt(n) !== k.ADD && (this.$stashReplaced(n), (a = k.DELETE_AND_ADD)),
        r.change(n, a),
        t[P]?.setParent(this, r.root, n) && (r.flags |= Ym),
        n
      );
    }
    $setAt(e, t, n) {
      n === k.ADD && this.items[e] !== void 0
        ? this.items.splice(e, 0, t)
        : n === k.DELETE_AND_MOVE
          ? (this.items.splice(e, 1), (this.items[e] = t))
          : (e > this.items.length && (this._needsCompaction = !0), (this.items[e] = t));
    }
    clear() {
      let e = this[I];
      if (e.items.length === 0) return;
      let t = e[P];
      (t.forEachChild((n, r) => {
        (t.root?.remove(n), n.removeParent(e));
      }),
        (t.flags &= -1025),
        t.discard(),
        t.operation(k.CLEAR),
        (e.items.length = 0),
        (e.tmpItems.length = 0),
        (e.replacedItems = void 0));
    }
    [L]() {
      let e = this[I] ?? this,
        t = e[P];
      if (t.isStreamCollection)
        throw Error(
          `@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).`,
        );
      let n = e.items;
      for (let e = 0; e < n.length; e++) n[e]?.[L]?.();
      ((e.items.length = 0),
        (e.tmpItems.length = 0),
        (e.deletedIndexes.length = 0),
        (e.replacedItems = void 0),
        t.recycle(),
        (e[A] = void 0));
    }
    concat(...t) {
      return new e(...this.items.concat(...t));
    }
    join(e) {
      return this.items.join(e);
    }
    reverse() {
      let e = this[I],
        t = e[P];
      return t.paused
        ? (e.items.reverse(), this)
        : t.has() || e.deletedIndexes.length > 0
          ? (e.$restate(e.items.slice().reverse()), this)
          : (t.operation(k.REVERSE),
            e.items.reverse(),
            e.tmpItems.reverse(),
            e.$reindexChildren(0),
            this);
    }
    shift() {
      let e = this[I],
        t = e.items;
      if (t.length === 0) return;
      let n = e[P],
        r = e.deletedIndexes,
        i = 0;
      for (; r[i] === !0;) i++;
      if (e.$settleReorder(i)) return this.shift();
      let a = e.$isUnsentAdd(i);
      return (n.delete(i, k.DELETE), a ? e.$cancelAdd(i) : (r[i] = !0), t.shift());
    }
    slice(t, n) {
      let r = new e();
      return (r.push(...this.items.slice(t, n)), r);
    }
    sort(e = Ch) {
      let t = this[I],
        n = t.items,
        r = t[P];
      if (r.paused) return (n.sort(e), this);
      if (!t.$canReorderInPlace()) return (t.$restate(n.slice().sort(e)), this);
      let i = t.tmpItems,
        a = typeof t[F] == `string` && r.has();
      n.sort(e);
      let o = -1;
      for (let e = 0, t = n.length; e < t; e++) {
        let t = i[e] !== n[e];
        (t || a) && (t && o < 0 && (o = e), r.change(e, k.REPLACE), (i[e] = n[e]));
      }
      return (o >= 0 && t.$reindexChildren(o), this);
    }
    splice(e, t, ...n) {
      let r = this[I],
        i = r[P],
        a = r.items,
        o = r.tmpItems,
        s = r.deletedIndexes,
        c = a.length,
        l = o.length,
        u = n.length,
        d = Math.trunc(e) || 0;
      ((e = d < 0 ? Math.max(c + d, 0) : Math.min(d, c)),
        (t = arguments.length === 1 ? c - e : Math.min(Math.max(Math.trunc(t) || 0, 0), c - e)));
      let f = [];
      for (let e = 0; e < l; e++) s[e] !== !0 && f.push(e);
      let p,
        m = e + t;
      for (let i = e; i < m; i++) if (r.$settleReorder(f[i])) return this.splice(e, t, ...n);
      for (let t = e; t < m; t++) {
        let e = f[t],
          n = r.$isUnsentAdd(e);
        (i.delete(e, k.DELETE), n ? (p ??= []).push(e) : (s[e] = !0));
      }
      if (u > 0) {
        let a = f[e] ?? l,
          c = Math.min(u, t);
        for (let e = 0; e < c; e++) {
          let t = a + e,
            c = p === void 0 ? -1 : p.indexOf(t);
          c !== -1 && p.splice(c, 1);
          let l = k.ADD;
          (s[t] && (r.$stashReplaced(t), (l = k.DELETE_AND_ADD)),
            i.indexedOperation(t, l),
            (o[t] = n[e]),
            (s[t] = !1),
            n[e][P]?.setParent(this, i.root, t) && (i.flags |= Ym));
        }
        u > c && r.$insertSlots(this, a + c, n.slice(c));
      }
      if (p !== void 0 && p.length > 0) {
        for (let e = p.length - 1; e >= 0; e--) r.$cancelAdd(p[e], !1);
        r.$reindexChildren(p[0]);
      }
      return (i.root?.enqueueChangeTree(i), a.splice(e, t, ...n));
    }
    unshift(...e) {
      let t = this[I];
      return (t.$insertSlots(this, t.$wireIndex(0), e), t.items.unshift(...e));
    }
    indexOf(e, t) {
      return this.items.indexOf(e, t);
    }
    lastIndexOf(e, t = this.length - 1) {
      return this.items.lastIndexOf(e, t);
    }
    every(e, t) {
      return this.items.every(e, t);
    }
    some(e, t) {
      return this.items.some(e, t);
    }
    forEach(e, t) {
      return this.items.forEach(e, t);
    }
    map(e, t) {
      return this.items.map(e, t);
    }
    filter(e, t) {
      return this.items.filter(e, t);
    }
    reduce(e, t) {
      return this.items.reduce.apply(this.items, arguments);
    }
    reduceRight(e, t) {
      return this.items.reduceRight.apply(this.items, arguments);
    }
    find(e, t) {
      return this.items.find(e, t);
    }
    findIndex(e, t) {
      return this.items.findIndex(e, t);
    }
    fill(e, t, n) {
      throw Error(`ArraySchema#fill() not implemented`);
    }
    copyWithin(e, t, n) {
      throw Error(`ArraySchema#copyWithin() not implemented`);
    }
    toString() {
      return this.items.toString();
    }
    toLocaleString() {
      return this.items.toLocaleString();
    }
    [Symbol.iterator]() {
      return this.items[Symbol.iterator]();
    }
    static get [Symbol.species]() {
      return e;
    }
    [Symbol.unscopables];
    entries() {
      return this.items.entries();
    }
    keys() {
      return this.items.keys();
    }
    values() {
      return this.items.values();
    }
    includes(e, t) {
      return this.items.includes(e, t);
    }
    flatMap(e, t) {
      throw Error(`ArraySchema#flatMap() is not supported.`);
    }
    flat(e) {
      throw Error(`ArraySchema#flat() is not supported.`);
    }
    findLast() {
      return this.items.findLast.apply(this.items, arguments);
    }
    findLastIndex(...e) {
      return this.items.findLastIndex.apply(this.items, arguments);
    }
    with(t, n) {
      let r = this.items.slice();
      return (t < 0 && (t += this.length), (r[t] = n), new e(...r));
    }
    toReversed() {
      return this.items.slice().reverse();
    }
    toSorted(e) {
      return this.items.slice().sort(e);
    }
    toSpliced(e, t, ...n) {
      let r = this.items.slice();
      return (r.splice.apply(r, arguments), r);
    }
    shuffle() {
      return this.move((e) => {
        let t = this.items.length;
        for (; t != 0;) {
          let e = Math.floor(Math.random() * t);
          (t--, ([this[t], this[e]] = [this[e], this[t]]));
        }
      });
    }
    move(e) {
      return ((this.isMovingItems = !0), e(this), (this.isMovingItems = !1), this);
    }
    [M](e, t = !1) {
      let n = this[I] ?? this;
      return t || n.deletedIndexes[e] ? n.items[e] : n.tmpItems[e] || n.items[e];
    }
    [N](e) {
      let t = this[I] ?? this;
      ((t.items[e] = void 0), (t._needsCompaction = !0));
    }
    [lf]() {
      let e = this.tmpItems;
      ((this.tmpItems = this.items.slice()),
        (this.replacedItems = void 0),
        this.deletedIndexes.length > 0 &&
          (this.$reindexChildren(0, e), (this.deletedIndexes.length = 0)));
    }
    [uf]() {
      let e = this[I] ?? this;
      e._needsCompaction &&
        ((e._needsCompaction = !1), (e.items = e.items.filter((e) => e !== void 0)));
    }
    [cf](e, t, n) {
      let r = this[I] ?? this,
        i = r.items,
        a = !1;
      for (let o = 0; o < i.length; o++) {
        let s = i[o];
        if (e.has(o)) {
          n(s);
          continue;
        }
        ((a = !0), t(s, o), r[N](o));
      }
      a && r[uf]();
    }
    toArray() {
      return this.items.slice(0);
    }
    toJSON() {
      return this.toArray().map((e) => (typeof e.toJSON == `function` ? e.toJSON() : e));
    }
    clone(t) {
      let n;
      return (
        t
          ? ((n = new e()), n.push(...this.items))
          : (n = new e(...this.map((e) => (e[P] ? e.clone() : e)))),
        n
      );
    }
  };
_p(`array`, { constructor: Eh });
var Dh = class {
    keyByIndex = new Map();
    indexByKey = Object.create(null);
    nextIndex = 0;
    snapshots;
    indexOf(e) {
      let t = this.indexByKey[e];
      return t === void 0 ? void 0 : t;
    }
    assign(e) {
      let t = this.nextIndex++;
      return ((this.indexByKey[e] = t), this.keyByIndex.set(t, e), t);
    }
    snapshot(e, t) {
      (this.snapshots ??= new Map()).set(e, t);
    }
    forgetSnapshot(e) {
      this.snapshots?.delete(e);
    }
    snapshotAt(e) {
      return this.snapshots?.get(e);
    }
    setIndex(e, t) {
      (this.keyByIndex.set(e, t), (this.indexByKey[t] = e));
    }
    keyOf(e) {
      return this.keyByIndex.get(e);
    }
    cleanupAfterEncode() {
      if (this.snapshots !== void 0) {
        for (let [e] of this.snapshots) {
          let t = this.keyByIndex.get(e);
          t !== void 0 && (delete this.indexByKey[t], this.keyByIndex.delete(e));
        }
        this.snapshots.clear();
      }
    }
    reset() {
      ((this.indexByKey = Object.create(null)),
        this.keyByIndex.clear(),
        this.snapshots?.clear(),
        (this.nextIndex = 0));
    }
  },
  Oh = class e {
    [P];
    [A];
    childType;
    [F];
    $items = new Map();
    journal = new Dh();
    _stream;
    get maxPerTick() {
      return this._stream?.maxPerTick ?? 32;
    }
    set maxPerTick(e) {
      (this._stream ??= bp()).maxPerTick = e;
    }
    get priority() {
      return this._stream?.priority;
    }
    set priority(e) {
      (this._stream ??= bp()).priority = e;
    }
    get $indexes() {
      return this.journal.keyByIndex;
    }
    get _collectionIndexes() {
      return this.journal.indexByKey;
    }
    static [of] = rh;
    static [j] = gh;
    static COLLECTION_KIND = K.Map;
    static [sf](e, t, n) {
      if (!n || typeof e[F] == `string`) return !0;
      let r = e[`~getByIndex`](t) ?? e.journal.snapshotAt(t);
      return n.isChangeTreeVisible(r[P]);
    }
    static is(e) {
      return e.map !== void 0;
    }
    constructor(t) {
      if (
        (Object.defineProperty(this, P, { value: new Zm(this), enumerable: !1, writable: !0 }),
        (this[F] = void 0),
        t)
      ) {
        if (t instanceof Map || t instanceof e) t.forEach((e, t) => this.set(t, e));
        else for (let e in t) this.set(e, t[e]);
      }
    }
    static initializeForDecoder() {
      let t = Object.create(e.prototype);
      return ((t.$items = new Map()), (t.journal = new Dh()), (t[F] = void 0), eh(t), t);
    }
    [Symbol.iterator]() {
      return this.$items[Symbol.iterator]();
    }
    get [Symbol.toStringTag]() {
      return this.$items[Symbol.toStringTag];
    }
    static get [Symbol.species]() {
      return e;
    }
    set(e, t) {
      if (t == null)
        throw Error(`MapSchema#set('${e}', ${t}): trying to set ${t} value on '${e}'.`);
      (typeof t == `object` && this[F] && yh(t, this[F], this, e), (e = e.toString()));
      let n = this[P],
        r = t[P] !== void 0,
        i = this.journal,
        a = i.indexOf(e),
        o;
      if (a !== void 0) {
        o = k.REPLACE;
        let n = this.$items.get(e);
        if (n === t) return;
        (r && ((o = k.DELETE_AND_ADD), n !== void 0 && n[P].root?.remove(n[P])),
          i.snapshotAt(a) !== void 0 && i.forgetSnapshot(a));
      } else ((a = i.assign(e)), (o = k.ADD));
      return (
        this.$items.set(e, t),
        o === k.ADD && n.isStreamCollection
          ? n.root !== void 0 && Sp(this, n.root, a)
          : n.change(a, o),
        r && t[P].setParent(this, n.root, a),
        this
      );
    }
    get(e) {
      return this.$items.get(e);
    }
    getOrInsert(e, t) {
      return this.$items.has(e) ? this.$items.get(e) : (this.set(e, t), t);
    }
    getOrInsertComputed(e, t) {
      if (this.$items.has(e)) return this.$items.get(e);
      let n = t(e);
      return (this.set(e, n), n);
    }
    delete(e) {
      if (!this.$items.has(e)) return !1;
      let t = this.journal.indexOf(e),
        n = this.$items.get(e),
        r = this[P];
      if (r.isStreamCollection) {
        let i = r.root,
          a = !1;
        return (
          i !== void 0 && (a = Cp(this, i, this[A], t)),
          n?.[P] !== void 0 && i?.remove(n[P]),
          this.$items.delete(e),
          a || this.journal.snapshot(t, n),
          !0
        );
      }
      return (this.journal.snapshot(t, n), r.delete(t), this.$items.delete(e));
    }
    clear() {
      let e = this[P];
      (e.discard(),
        e.forEachChild((t, n) => {
          e.root?.remove(t);
        }),
        this.journal.reset(),
        this.$items.clear(),
        e.operation(k.CLEAR));
    }
    [L]() {
      let e = this[P];
      if (e.isStreamCollection)
        throw Error(`@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).`);
      (this.$items.forEach((e) => e?.[L]?.()),
        this.$items.clear(),
        this.journal.reset(),
        e.recycle(),
        (this[A] = void 0));
    }
    has(e) {
      return this.$items.has(e);
    }
    forEach(e) {
      this.$items.forEach(e);
    }
    entries() {
      return this.$items.entries();
    }
    keys() {
      return this.$items.keys();
    }
    values() {
      return this.$items.values();
    }
    get size() {
      return this.$items.size;
    }
    pauseTracking() {
      this[P].pause();
    }
    resumeTracking() {
      this[P].resume();
    }
    untracked(e) {
      return this[P].untracked(e);
    }
    get isTrackingPaused() {
      return this[P].paused;
    }
    setIndex(e, t) {
      this.journal.setIndex(e, t);
    }
    getIndex(e) {
      return this.journal.keyOf(e);
    }
    [M](e) {
      let t = this.journal.keyOf(e);
      return t === void 0 ? void 0 : this.$items.get(t);
    }
    [N](e) {
      let t = this.journal.keyOf(e);
      t !== void 0 && (this.$items.delete(t), this.journal.keyByIndex.delete(e));
    }
    [cf](e, t, n) {
      let r = null;
      if (
        (this.$items.forEach((i, a) => {
          if (e.has(a)) {
            n(i);
            return;
          }
          ((r ??= new Set()).add(a), t(i, a));
        }),
        r !== null)
      ) {
        r.forEach((e) => {
          (this.$items.delete(e), delete this.journal.indexByKey[e]);
        });
        let e = [];
        this.journal.keyByIndex.forEach((t, n) => {
          r.has(t) && e.push(n);
        });
        for (let t = 0; t < e.length; t++) this.journal.keyByIndex.delete(e[t]);
      }
    }
    [lf]() {
      this.journal.cleanupAfterEncode();
    }
    _dropView(e) {
      Op(this, e);
    }
    _unregister() {}
    toJSON() {
      return Object.fromEntries(
        Array.from(this, ([e, t]) => [e, typeof t.toJSON == `function` ? t.toJSON() : t]),
      );
    }
    clone(t) {
      let n;
      return (
        t
          ? (n = Object.assign(new e(), this))
          : ((n = new e()),
            this.forEach((e, t) => {
              e[P] ? n.set(t, e.clone()) : n.set(t, e);
            })),
        n
      );
    }
  };
_p(`map`, { constructor: Oh });
var kh = class e {
  [P];
  [A];
  [F];
  $items = new Map();
  deletedItems = {};
  $refId = 0;
  _stream;
  get maxPerTick() {
    return this._stream?.maxPerTick ?? 32;
  }
  set maxPerTick(e) {
    (this._stream ??= bp()).maxPerTick = e;
  }
  get priority() {
    return this._stream?.priority;
  }
  set priority(e) {
    (this._stream ??= bp()).priority = e;
  }
  static [of] = ih;
  static [j] = gh;
  static COLLECTION_KIND = K.Collection;
  static [sf](e, t, n) {
    return (
      !n ||
      typeof e[F] == `string` ||
      n.isChangeTreeVisible((e[`~getByIndex`](t) ?? e.deletedItems[t])[P])
    );
  }
  static is(e) {
    return e.collection !== void 0;
  }
  constructor(e) {
    (Object.defineProperty(this, P, { value: new Zm(this), enumerable: !1, writable: !0 }),
      (this[F] = void 0),
      e && e.forEach((e) => this.add(e)));
  }
  static initializeForDecoder() {
    let t = Object.create(e.prototype);
    return (
      (t.$items = new Map()), (t.deletedItems = {}), (t.$refId = 0), (t[F] = void 0), eh(t), t
    );
  }
  add(e) {
    let t = this.$refId++,
      n = this[P];
    return (
      this.$items.set(t, e),
      n.isStreamCollection ? n.root !== void 0 && Sp(this, n.root, t) : n.change(t),
      e[P] !== void 0 && e[P].setParent(this, n.root, t),
      t
    );
  }
  at(e) {
    let t = Array.from(this.$items.keys())[e];
    return this.$items.get(t);
  }
  entries() {
    return this.$items.entries();
  }
  delete(e) {
    let t = this.$items.entries(),
      n,
      r;
    for (; (r = t.next()) && !r.done;)
      if (e === r.value[1]) {
        n = r.value[0];
        break;
      }
    if (n === void 0) return !1;
    let i = this[P];
    if (i.isStreamCollection) {
      let e = i.root,
        t = this.$items.get(n);
      return (
        e !== void 0 && Cp(this, e, this[A], n),
        t?.[P] !== void 0 && e?.remove(t[P]),
        (this.deletedItems[n] = t),
        this.$items.delete(n)
      );
    }
    return ((this.deletedItems[n] = i.delete(n)), this.$items.delete(n));
  }
  clear() {
    let e = this[P];
    (e.discard(),
      e.forEachChild((t, n) => {
        e.root?.remove(t);
      }),
      this.$items.clear(),
      e.operation(k.CLEAR));
  }
  [L]() {
    let e = this[P];
    if (e.isStreamCollection)
      throw Error(
        `@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).`,
      );
    (this.$items.forEach((e) => e?.[L]?.()),
      this.$items.clear(),
      (this.deletedItems = {}),
      (this.$refId = 0),
      e.recycle(),
      (this[A] = void 0));
  }
  has(e) {
    return Array.from(this.$items.values()).some((t) => t === e);
  }
  forEach(e) {
    this.$items.forEach((t, n, r) => e(t, n, this));
  }
  values() {
    return this.$items.values();
  }
  get size() {
    return this.$items.size;
  }
  pauseTracking() {
    this[P].pause();
  }
  resumeTracking() {
    this[P].resume();
  }
  untracked(e) {
    return this[P].untracked(e);
  }
  get isTrackingPaused() {
    return this[P].paused;
  }
  [Symbol.iterator]() {
    return this.$items.values();
  }
  setIndex(e, t) {}
  getIndex(e) {
    return e;
  }
  [M](e) {
    return this.$items.get(e);
  }
  [N](e) {
    this.$items.delete(e);
  }
  [cf](e, t, n) {
    let r = null;
    if (
      (this.$items.forEach((i, a) => {
        if (e.has(a)) {
          n(i);
          return;
        }
        ((r ??= []).push(a), t(i, a));
      }),
      r !== null)
    )
      for (let e = 0; e < r.length; e++) this[N](r[e]);
  }
  [lf]() {
    for (let e in this.deletedItems) delete this.deletedItems[e];
  }
  _dropView(e) {
    Op(this, e);
  }
  _unregister() {}
  toArray() {
    return Array.from(this.$items.values());
  }
  toJSON() {
    let e = [];
    return (
      this.forEach((t, n) => {
        e.push(typeof t.toJSON == `function` ? t.toJSON() : t);
      }),
      e
    );
  }
  clone(t) {
    let n;
    return (
      t
        ? (n = Object.assign(new e(), this))
        : ((n = new e()),
          this.forEach((e) => {
            e[P] ? n.add(e.clone()) : n.add(e);
          })),
      n
    );
  }
};
_p(`collection`, { constructor: kh });
var Ah = class e {
  [P];
  [A];
  [F];
  $items = new Map();
  deletedItems = {};
  $refId = 0;
  _stream;
  get maxPerTick() {
    return this._stream?.maxPerTick ?? 32;
  }
  set maxPerTick(e) {
    (this._stream ??= bp()).maxPerTick = e;
  }
  get priority() {
    return this._stream?.priority;
  }
  set priority(e) {
    (this._stream ??= bp()).priority = e;
  }
  static [of] = ih;
  static [j] = gh;
  static COLLECTION_KIND = K.Set;
  static [sf](e, t, n) {
    return (
      !n || typeof e[F] == `string` || n.isVisible((e[`~getByIndex`](t) ?? e.deletedItems[t])[P])
    );
  }
  static is(e) {
    return e.set !== void 0;
  }
  constructor(e) {
    (Object.defineProperty(this, P, { value: new Zm(this), enumerable: !1, writable: !0 }),
      (this[F] = void 0),
      e && e.forEach((e) => this.add(e)));
  }
  static initializeForDecoder() {
    let t = Object.create(e.prototype);
    return (
      (t.$items = new Map()), (t.deletedItems = {}), (t.$refId = 0), (t[F] = void 0), eh(t), t
    );
  }
  add(e) {
    if (this.has(e)) return !1;
    let t = this.$refId++,
      n = this[P];
    return (
      this.$items.set(t, e),
      n.isStreamCollection ? n.root !== void 0 && Sp(this, n.root, t) : n.change(t, k.ADD),
      e[P] !== void 0 && e[P].setParent(this, n.root, t),
      t
    );
  }
  entries() {
    return this.$items.entries();
  }
  delete(e) {
    let t = this.$items.entries(),
      n,
      r;
    for (; (r = t.next()) && !r.done;)
      if (e === r.value[1]) {
        n = r.value[0];
        break;
      }
    if (n === void 0) return !1;
    let i = this[P];
    if (i.isStreamCollection) {
      let e = i.root,
        t = this.$items.get(n);
      return (
        e !== void 0 && Cp(this, e, this[A], n),
        t?.[P] !== void 0 && e?.remove(t[P]),
        (this.deletedItems[n] = t),
        this.$items.delete(n)
      );
    }
    return ((this.deletedItems[n] = i.delete(n)), this.$items.delete(n));
  }
  clear() {
    let e = this[P];
    (e.discard(), this.$items.clear(), e.operation(k.CLEAR));
  }
  [L]() {
    let e = this[P];
    if (e.isStreamCollection)
      throw Error(`@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).`);
    (this.$items.forEach((e) => e?.[L]?.()),
      this.$items.clear(),
      (this.deletedItems = {}),
      (this.$refId = 0),
      e.recycle(),
      (this[A] = void 0));
  }
  has(e) {
    let t = this.$items.values(),
      n = !1,
      r;
    for (; (r = t.next()) && !r.done;)
      if (e === r.value) {
        n = !0;
        break;
      }
    return n;
  }
  forEach(e) {
    this.$items.forEach((t, n, r) => e(t, n, this));
  }
  values() {
    return this.$items.values();
  }
  get size() {
    return this.$items.size;
  }
  pauseTracking() {
    this[P].pause();
  }
  resumeTracking() {
    this[P].resume();
  }
  untracked(e) {
    return this[P].untracked(e);
  }
  get isTrackingPaused() {
    return this[P].paused;
  }
  [Symbol.iterator]() {
    return this.$items.values();
  }
  setIndex(e, t) {}
  getIndex(e) {
    return e;
  }
  [M](e) {
    return this.$items.get(e);
  }
  [N](e) {
    this.$items.delete(e);
  }
  [cf](e, t, n) {
    let r = null;
    if (
      (this.$items.forEach((i, a) => {
        if (e.has(a)) {
          n(i);
          return;
        }
        ((r ??= []).push(a), t(i, a));
      }),
      r !== null)
    )
      for (let e = 0; e < r.length; e++) this[N](r[e]);
  }
  [lf]() {
    for (let e in this.deletedItems) delete this.deletedItems[e];
  }
  _dropView(e) {
    Op(this, e);
  }
  _unregister() {}
  toArray() {
    return Array.from(this.$items.values());
  }
  toJSON() {
    let e = [];
    return (
      this.forEach((t, n) => {
        e.push(typeof t.toJSON == `function` ? t.toJSON() : t);
      }),
      e
    );
  }
  clone(t) {
    let n;
    return (
      t
        ? (n = Object.assign(new e(), this))
        : ((n = new e()),
          this.forEach((e) => {
            e[P] ? n.add(e.clone()) : n.add(e);
          })),
      n
    );
  }
};
_p(`set`, { constructor: Ah });
var jh = class e {
  [P];
  [A];
  [F];
  $items = new Map();
  $nextPosition = 0;
  _itemIndex = new Map();
  _stream;
  get maxPerTick() {
    return this._stream?.maxPerTick ?? 32;
  }
  set maxPerTick(e) {
    (this._stream ??= bp()).maxPerTick = e;
  }
  get priority() {
    return this._stream?.priority;
  }
  set priority(e) {
    (this._stream ??= bp()).priority = e;
  }
  static $isStream = !0;
  static [of] = ih;
  static [j] = gh;
  static COLLECTION_KIND = K.Stream;
  static [sf](e, t, n) {
    if (!n) return !0;
    let r = e[M](t);
    return r !== void 0 && n.isVisible(r[P]);
  }
  static is(e) {
    return e && e.stream !== void 0;
  }
  constructor() {
    (Object.defineProperty(this, P, { value: new Zm(this), enumerable: !1, writable: !0 }),
      (this[F] = void 0));
  }
  static initializeForDecoder() {
    let t = Object.create(e.prototype);
    return (
      (t.$items = new Map()),
      (t.$nextPosition = 0),
      (t._itemIndex = new Map()),
      (t[F] = void 0),
      eh(t),
      t
    );
  }
  add(e) {
    if (this._itemIndex.has(e)) return -1;
    let t = this.$nextPosition++;
    (this.$items.set(t, e), this._itemIndex.set(e, t));
    let n = this[P].root;
    return (e[P] !== void 0 && e[P].setParent(this, n, t), n !== void 0 && Sp(this, n, t), t);
  }
  remove(e) {
    let t = this._itemIndex.get(e);
    if (t === void 0) return !1;
    (this._itemIndex.delete(e), this.$items.delete(t));
    let n = this[P].root;
    return (n !== void 0 && (Cp(this, n, this[A], t), e[P] !== void 0 && n.remove(e[P])), !0);
  }
  has(e) {
    return this._itemIndex.has(e);
  }
  clear() {
    let e = this[P].root;
    if (e !== void 0) {
      wp(this, e, this[A]);
      for (let t of this.$items.values()) t[P] !== void 0 && e.remove(t[P]);
    }
    (this.$items.clear(), this._itemIndex.clear());
  }
  forEach(e) {
    for (let [t, n] of this.$items) e(n, t, this);
  }
  values() {
    return this.$items.values();
  }
  entries() {
    return this.$items.entries();
  }
  [Symbol.iterator]() {
    return this.$items.values();
  }
  get size() {
    return this.$items.size;
  }
  get length() {
    return this.$items.size;
  }
  setIndex(e, t) {}
  getIndex(e) {
    return e;
  }
  [M](e) {
    return this.$items.get(e);
  }
  [N](e) {
    let t = this.$items.get(e);
    t !== void 0 && (this._itemIndex.delete(t), this.$items.delete(e));
  }
  [cf]() {}
  [lf]() {}
  toArray() {
    return Array.from(this.$items.values());
  }
  toJSON() {
    let e = [];
    return (
      this.forEach((t) => {
        e.push(typeof t?.toJSON == `function` ? t.toJSON() : t);
      }),
      e
    );
  }
  clone(t) {
    if (t) return Object.assign(new e(), this);
    let n = new e();
    return (
      (n.maxPerTick = this.maxPerTick),
      this.forEach((e) => {
        n.add(typeof e?.clone == `function` ? e.clone() : e);
      }),
      n
    );
  }
  _dropView(e) {
    Op(this, e);
  }
  _unregister() {}
};
_p(`stream`, { constructor: jh });
var Mh = class {
  [df] = !0;
  _type;
  _default = void 0;
  _hasDefault = !1;
  _view = void 0;
  _unreliable = !1;
  _patchOnly = !1;
  _deprecated = !1;
  _deprecatedThrows = !0;
  _fullStateOnly = !1;
  _stream = !1;
  _optional = !1;
  _noSync = !1;
  _streamPriority = void 0;
  constructor(e) {
    this._type = e;
  }
  default(e) {
    return ((this._default = e), (this._hasDefault = !0), this);
  }
  view(e) {
    return ((this._view = e ?? -1), this);
  }
  unreliable() {
    return ((this._unreliable = !0), this);
  }
  patchOnly() {
    return ((this._patchOnly = !0), this);
  }
  fullStateOnly() {
    return ((this._fullStateOnly = !0), this);
  }
  noSync() {
    return ((this._noSync = !0), this);
  }
  stream() {
    let e = this._type;
    if (e && typeof e == `object` && e.array !== void 0) throw Error(yp);
    return ((this._stream = !0), this);
  }
  priority(e) {
    return ((this._streamPriority = e), this);
  }
  deprecated(e = !0) {
    return ((this._deprecated = !0), (this._deprecatedThrows = e), this);
  }
  optional() {
    return ((this._optional = !0), this);
  }
  toDefinition() {
    return {
      type: this._type,
      default: this._default,
      hasDefault: this._hasDefault,
      view: this._view,
      unreliable: this._unreliable,
      patchOnly: this._patchOnly,
      deprecated: this._deprecated,
      deprecatedThrows: this._deprecatedThrows,
      fullStateOnly: this._fullStateOnly,
      stream: this._stream,
      optional: this._optional,
      noSync: this._noSync,
      streamPriority: this._streamPriority,
    };
  }
};
function Nh(e) {
  return e != null && e[df] === !0;
}
function q(e) {
  return () => new Mh(e);
}
function Ph(e) {
  if (Nh(e)) {
    let t = e._type,
      n =
        typeof t == `string`
          ? `use the type name instead: t.array("${t}")`
          : `collections accept a Schema class or a primitive type name ("string", "number", …)`;
    throw Error(`t.array/map/set/collection(): a t.* builder is not a valid element type — ${n}.`);
  }
  return e;
}
var Fh = (e) => new Mh({ array: Ph(e) }),
  Ih = (e) => new Mh({ map: Ph(e) }),
  Lh = (e) => new Mh({ set: Ph(e) }),
  Rh = (e) => new Mh({ collection: Ph(e) }),
  zh = (e) => {
    let t = new Mh({ stream: Ph(e) });
    return ((t._stream = !0), t);
  },
  Bh = (e) => new Mh(e);
function Vh(e) {
  return new Mh({ quantized: Ap(e) });
}
var J = Object.freeze({
    string: q(`string`),
    number: q(`number`),
    boolean: q(`boolean`),
    int8: q(`int8`),
    uint8: q(`uint8`),
    int16: q(`int16`),
    uint16: q(`uint16`),
    int32: q(`int32`),
    uint32: q(`uint32`),
    int64: q(`int64`),
    uint64: q(`uint64`),
    float32: q(`float32`),
    float64: q(`float64`),
    bigint64: q(`bigint64`),
    biguint64: q(`biguint64`),
    ref: Bh,
    array: Fh,
    map: Ih,
    set: Lh,
    collection: Rh,
    stream: zh,
    quantized: Vh,
    angle: (e) => Vh({ min: 0, max: Math.PI * 2, mode: `wrap`, bits: e?.bits ?? 16 }),
  }),
  Hh = -1;
function Uh(e = Hh) {
  return function (t, n) {
    let r = G.initialize(t.constructor);
    G.setTag(r, n, e);
  };
}
function Wh(e, t) {
  let n = G.initialize(e.constructor);
  G.setUnreliable(n, t);
}
function Gh(e, t) {
  let n = G.initialize(e.constructor);
  G.setPatchOnly(n, t);
}
var Kh = {
  number: `number`,
  int8: `number`,
  uint8: `number`,
  int16: `number`,
  uint16: `number`,
  int32: `number`,
  uint32: `number`,
  int64: `number`,
  uint64: `number`,
  float32: `number`,
  float64: `number`,
  bigint64: `bigint`,
  biguint64: `bigint`,
  string: `string`,
  boolean: `boolean`,
};
function qh(e, t, n) {
  let r = Kh[n],
    i = n === `string`,
    a = n === `boolean`;
  return function (n) {
    let o = this[R],
      s = o[t];
    if (n !== s) {
      if (n != null) {
        if (!a && r !== void 0 && typeof n !== r && !(i && n === null)) {
          let t = n && n.constructor ? ` (${n.constructor.name})` : ``;
          throw new vh(
            `a '${r}' was expected, but '${JSON.stringify(n)}'${t} was provided in ${this.constructor.name}#${e}`,
          );
        }
        this.constructor[af](this[P], t, k.ADD);
      } else s != null && this[P].delete(t);
      o[t] = n;
    }
  };
}
function Jh(e, t, n) {
  return function (r) {
    let i = this[R],
      a = i[t];
    if (r !== a) {
      if (r != null) {
        yh(r, n, this, e);
        let i = this[P],
          o = this.constructor;
        (a != null && a[P]
          ? (i.root?.remove(a[P]), o[af](i, t, k.DELETE_AND_ADD))
          : o[af](i, t, k.ADD),
          r[P]?.setParent(this, i.root, t));
      } else a != null && this[P].delete(t);
      i[t] = r;
    }
  };
}
function Yh(e, t, n, r) {
  let i = r.constructor === Eh,
    a = r.constructor === Oh;
  return function (e) {
    let r = this[R],
      o = r[t];
    if (e !== o) {
      if (e != null) {
        if (i && !(e instanceof Eh)) {
          let t = new Eh();
          ((t[F] = n), t.push(...e), (e = t));
        } else if (a && !(e instanceof Oh)) {
          let t = new Oh();
          if (((t[F] = n), e instanceof Map)) e.forEach((e, n) => t.set(n, e));
          else for (let n in e) t.set(n, e[n]);
          e = t;
        } else e[F] = n;
        let r = this[P],
          s = this.constructor;
        (o != null && o[P]
          ? (r.root?.remove(o[P]), s[af](r, t, k.DELETE_AND_ADD))
          : s[af](r, t, k.ADD),
          e[P]?.setParent(this, r.root, t));
      } else o != null && this[P].delete(t);
      r[t] = e;
    }
  };
}
function Xh(e, t, n) {
  return function (r) {
    let i = this[R],
      a = i[t];
    if (r != null) {
      if (typeof r != `number`)
        throw new vh(
          `a 'number' was expected, but '${JSON.stringify(r)}' was provided in ${this.constructor.name}#${e}`,
        );
      if (((r = Np(n, Mp(n, r))), r === a)) return;
      this.constructor[af](this[P], t, k.ADD);
    } else {
      if (r === a) return;
      a != null && this[P].delete(t);
    }
    i[t] = r;
  };
}
function Zh(e, t, n, r) {
  let i;
  return (
    (i = r
      ? Yh(e, t, n, r)
      : typeof n == `string`
        ? qh(e, t, n)
        : jp(n)
          ? Xh(e, t, n.quantized)
          : Jh(e, t, n)),
    {
      get: function () {
        return this[R][t];
      },
      set: i,
      enumerable: !0,
      configurable: !0,
    }
  );
}
function Qh(e = !0) {
  return function (t, n) {
    let r = G.initialize(t.constructor);
    (G.setDeprecated(r, n),
      e &&
        ((r[z] ??= {}),
        (r[z][n] = {
          get: function () {
            throw Error(`${n} is deprecated.`);
          },
          set: function (e) {},
          enumerable: !1,
          configurable: !0,
        }),
        Object.defineProperty(t, n, r[z][n])));
  };
}
function $h(e) {
  if (e && typeof e == `object`) {
    if (e.array !== void 0) return () => new Eh();
    if (e.map !== void 0) return () => new Oh();
    if (e.set !== void 0) return () => new Ah();
    if (e.collection !== void 0) return () => new kh();
    if (e.stream !== void 0) return () => new jh();
  } else if (
    typeof e == `function` &&
    X.is(e) &&
    (!e.prototype.initialize || e.prototype.initialize.length === 0)
  )
    return () => new e();
}
function Y(e, t, n = X) {
  if (typeof e != `object` || !e)
    throw Error(`schema(): first argument must be a fields object (got ${typeof e}).`);
  let r = {},
    i = {},
    a = {},
    o = {},
    s = (e, t) => {
      typeof t == `function`
        ? (o[e] = t)
        : t && typeof t.clone == `function`
          ? (o[e] = () => t.clone())
          : (a[e] = t);
    },
    c = (e, t) => {
      if (t.hasDefault) s(e, t.default);
      else if (!t.optional) {
        let n = $h(t.type);
        n && (o[e] = n);
      }
    },
    l = {},
    u = [],
    d = [],
    f = {},
    p = [],
    m = [],
    h = {},
    ee = [];
  for (let n in e) {
    let a = e[n],
      s = `schema(${t ? `'${t}'` : ``}): field '${n}'`;
    if (Nh(a)) {
      let e = a.toDefinition();
      if (e.noSync) {
        if (e.view !== void 0 || e.unreliable || e.patchOnly || e.fullStateOnly || e.stream)
          throw Error(
            `${s} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`,
          );
        c(n, e);
        continue;
      }
      if (e.patchOnly && e.fullStateOnly)
        throw Error(
          `${s} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client — use .noSync() if that is intended.`,
        );
      let t = zp(e.type, s);
      if (typeof t == `function` && !X.is(t))
        throw Error(
          `${s} is a synced ref to non-Schema class '${t.name || `(anonymous)`}' — use .noSync(), or Metadata.setFields().`,
        );
      ((r[n] = t),
        e.view !== void 0 && (l[n] = e.view),
        e.unreliable && u.push(n),
        e.patchOnly && d.push(n),
        e.deprecated && (f[n] = e.deprecatedThrows),
        e.fullStateOnly && p.push(n),
        e.stream && m.push(n),
        e.streamPriority !== void 0 && (h[n] = e.streamPriority),
        e.optional && ee.push(n),
        c(n, e));
    } else if (typeof a == `function`)
      X.is(a)
        ? ((r[n] = a),
          (!a.prototype.initialize || a.prototype.initialize.length === 0) &&
            (o[n] = () => new a()))
        : (i[n] = a);
    else throw Error(`${s} must be a t.* builder, Schema subclass, or method (got ${typeof a}).`);
  }
  let g = (e) => {
      for (let t in a) e[t] = a[t];
      for (let t in o) e[t] = o[t]();
    },
    te = () => {
      let e = {};
      return (g(e), e);
    },
    ne = (e) => {
      let t = Object.keys(r),
        n = {};
      for (let r in e) t.includes(r) || (n[r] = e[r]);
      return n;
    },
    re = typeof i.initialize == `function`,
    ie = i.initialize ?? n._initialize,
    _ = class extends n {
      constructor(...e) {
        let t = e[0];
        (t === void 0 ? (super(), g(this)) : super(Object.assign(te(), re ? ne(t) : t)),
          ie && new.target === _ && ie.apply(this, e));
      }
    };
  (t && Object.defineProperty(_, "name", { value: t }),
    G.setFields(_, r),
    (_._getDefaultValues = te),
    (_._initialize = ie),
    Object.assign(_.prototype, i));
  for (let e in l) Uh(l[e])(_.prototype, e);
  for (let e of u) Wh(_.prototype, e);
  for (let e of d) Gh(_.prototype, e);
  for (let e in f) Qh(f[e])(_.prototype, e);
  if (p.length > 0 || m.length > 0) {
    let e = _[Symbol.metadata];
    for (let t of p) G.setFullStateOnly(e, t);
    for (let t of m) G.setStream(e, t);
    for (let t in h) G.setStreamPriority(e, t, h[t]);
  }
  if (ee.length > 0) {
    let e = _[Symbol.metadata];
    for (let t of ee) e[e[t]].optional = !0;
  }
  return ((_.extend = (e, t) => Y(e, t, _)), _);
}
function eg(e) {
  return Array(e)
    .fill(0)
    .map((t, n) => (n === e - 1 ? `└─ ` : `   `))
    .join(``);
}
var X = class e {
  static [of] = nh;
  static [j] = hh;
  [A];
  [R];
  static initialize(e) {
    (Object.defineProperty(e, P, { value: new Zm(e), enumerable: !1, writable: !0 }), (e[R] = []));
  }
  static initializeForDecoder() {
    let e = Object.create(this.prototype);
    return (eh(e), (e[R] = []), e);
  }
  static reset(e) {
    let t = e?.[P];
    if (t === void 0 || typeof t.recycle != `function`)
      throw Error(`@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.`);
    if (t.extraParents !== void 0)
      throw Error(
        `@colyseus/schema: cannot reset a shared instance (${e.constructor.name}) with multiple parents.`,
      );
    e[L]();
  }
  [L]() {
    let e = this.constructor[Symbol.metadata]?.[`~__refTypeFieldIndexes`] ?? [],
      t = this[R];
    for (let n = 0; n < e.length; n++) t[e[n]]?.[L]?.();
    (this[P].recycle(), (this[A] = void 0));
  }
  static is(e) {
    let t = e[Symbol.metadata];
    return typeof t == `object` && !!t;
  }
  static isSchema(e) {
    return typeof e?.assign == `function`;
  }
  static [af](e, t, n = k.ADD) {
    e.change(t, n);
  }
  static [sf](e, t, n) {
    let r = e.constructor[Symbol.metadata][t]?.tag;
    if (n === void 0) return r === void 0;
    if (r === void 0) return !0;
    if (r === Hh) return n.isChangeTreeVisible(e[P]);
    {
      let i = e[P];
      return n.hasTagOnTree(i, r) || n.isFieldOpen(i, t);
    }
  }
  constructor(t) {
    (e.initialize(this), t && e.assignProps(this, t));
  }
  assign(t) {
    return (e.assignProps(this, t), this);
  }
  static assignProps(e, t) {
    let n = e.constructor[Symbol.metadata];
    if (n && n[`~__numFields`] !== void 0)
      for (let r = 0; r <= n[mf]; r++) {
        let i = n[r];
        if (!i) continue;
        let a = t[i.name];
        a !== void 0 && (e[i.name] = a);
      }
    let r = Object.keys(t);
    for (let i = 0; i < r.length; i++) {
      let a = r[i];
      (n && n[a] !== void 0) || (e[a] = t[a]);
    }
  }
  restore(t) {
    let n = this.constructor[Symbol.metadata];
    for (let r in n) {
      let i = n[r],
        a = i.name,
        o = i.type,
        s = t[a];
      if (s != null) {
        if (typeof o == `string`) this[a] = s;
        else if (e.is(o)) {
          let e = new o();
          (e.restore(s), (this[a] = e));
        } else if (typeof o == `object`) {
          let t = Object.keys(o)[0],
            n = o[t];
          if (t === `map`) {
            let t = this[a];
            for (let r in s)
              if (e.is(n)) {
                let e = new n();
                (e.restore(s[r]), t.set(r, e));
              } else t.set(r, s[r]);
          } else if (t === `array`) {
            let t = this[a];
            for (let r = 0; r < s.length; r++)
              if (e.is(n)) {
                let e = new n();
                (e.restore(s[r]), t.push(e));
              } else t.push(s[r]);
          }
        }
      }
    }
    return this;
  }
  setDirty(e, t) {
    let n = this.constructor[Symbol.metadata];
    this[P].change(n[n[e]].index, t);
  }
  pauseTracking() {
    this[P].pause();
  }
  resumeTracking() {
    this[P].resume();
  }
  untracked(e) {
    return this[P].untracked(e);
  }
  get isTrackingPaused() {
    return this[P].paused;
  }
  clone() {
    let t = Object.create(this.constructor.prototype);
    e.initialize(t);
    let n = this.constructor[Symbol.metadata];
    for (let e in n) {
      let r = n[e].name;
      t[r] =
        typeof this[r] == `object` && typeof this[r]?.clone == `function`
          ? this[r].clone()
          : this[r];
    }
    return t;
  }
  toJSON() {
    let e = {},
      t = this.constructor[Symbol.metadata];
    for (let n in t) {
      let r = t[n],
        i = r.name;
      !r.deprecated &&
        this[i] !== null &&
        this[i] !== void 0 &&
        (e[i] = typeof this[i].toJSON == `function` ? this[i].toJSON() : this[i]);
    }
    return e;
  }
  discardAllChanges() {
    this[P].discardAll();
  }
  [M](e) {
    let t = this.constructor[Symbol.metadata];
    return this[t[e].name];
  }
  [N](e) {
    let t = this.constructor[Symbol.metadata];
    this[t[e].name] = void 0;
  }
  static debugRefIds(e, t = !1, n = 0, r, i = ``) {
    let a = t ? ` - ${JSON.stringify(e.toJSON())}` : ``,
      o = e[P],
      s = e[A],
      c = r ? r.root.refCount[s] : o.refCount,
      l = c > 1 ? ` [×${c}]` : ``,
      u = `${eg(n)}${i}${e.constructor.name} (refId: ${s})${l}${a}\n`;
    return (
      o.forEachChild((i, a) => {
        let o = a;
        typeof a == `number` && e.$indexes && (o = e.$indexes.get(a) ?? a);
        let s = e.forEach !== void 0 && o !== void 0 ? `["${o}"]: ` : ``;
        u += this.debugRefIds(i.ref, t, n + 1, r, s);
      }),
      u
    );
  }
  static debugRefIdEncodingOrder(e, t = `allChanges`) {
    let n = [],
      r = e[P];
    if (t === `changes`) {
      let e = r.root.changes?.next;
      for (; e;) (e.changeTree && n.push(e.changeTree.ref[A]), (e = e.next));
      return n;
    }
    let i = t === `allFilteredChanges`,
      a = new Set(),
      o = (e) => {
        a.has(e) ||
          (a.add(e), e.isFiltered === i && n.push(e.ref[A]), e.forEachChild((e, t) => o(e)));
      };
    return (o(r), n);
  }
  static debugRefIdsFromDecoder(e) {
    return this.debugRefIds(e.state, !1, 0, e);
  }
  static debugChanges(e, t = !1) {
    let n = e[P],
      r = t ? `allChanges` : `changes`,
      i = `${e.constructor.name} (${e[A]}) -> .${r}:\n`;
    return (
      t
        ? n.forEachLive((e) => {
            i += `- [${e}]: ADD (${JSON.stringify(n.getValue(Number(e), !0))})\n`;
          })
        : n.forEach((e, t) => {
            e < 0 ||
              !t ||
              (i += `- [${e}]: ${k[t]} (${JSON.stringify(n.getValue(Number(e), !1))})\n`);
          }),
      i
    );
  }
};
nf(X);
var tg = { value: 0, enumerable: !1, writable: !0 },
  ng = new Set();
function rg(e, t) {
  ng.has(t) || (ng.add(t), e.moveToTail(t), t.forEachChildWithCtx(e, rg));
}
var ig = class {
  types;
  nextUniqueId = 0;
  changeTrees = {};
  get refCount() {
    let e = {};
    for (let t in this.changeTrees) e[t] = this.changeTrees[t].refCount;
    return e;
  }
  changes = Rm();
  unreliableChanges = Rm();
  pendingFilterRefresh = [];
  enqueueFilterRefresh(e) {
    this.types.hasFilters && (e.flags & qm || ((e.flags |= qm), this.pendingFilterRefresh.push(e)));
  }
  _nodePool = [];
  _nextViewId = 0;
  _freeViewIds = [];
  acquireViewId() {
    return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++;
  }
  releaseViewId(e) {
    this._freeViewIds.push(e);
  }
  activeViews = new Map();
  streamTrees = new Set();
  registerView(e) {
    this.activeViews.set(e.id, new WeakRef(e));
  }
  unregisterView(e) {
    this.activeViews.delete(e.id);
    let t = e.id;
    for (let e of this.streamTrees) e._dropView(t);
  }
  forEachActiveView(e) {
    for (let [t, n] of this.activeViews) {
      let r = n.deref();
      if (r === void 0) {
        this.activeViews.delete(t);
        for (let e of this.streamTrees) e._dropView(t);
        continue;
      }
      e(r);
    }
  }
  registerStream(e) {
    this.streamTrees.add(e);
  }
  unregisterStream(e) {
    this.streamTrees.delete(e);
  }
  constructor(e, t = 0) {
    ((this.types = e), (this.nextUniqueId = t));
  }
  add(e) {
    let t = e.ref;
    if (t[A] === void 0) {
      let n = e.encDescriptor;
      (n.accessorsChecked || ((n.accessorsChecked = !0), Sh(t)),
        (tg.value = this.nextUniqueId++),
        Object.defineProperty(t, A, tg));
    }
    let n = t[A],
      r = this.changeTrees[n] === void 0;
    (r && (this.changeTrees[n] = e),
      e.needsRestage && ((e.needsRestage = !1), e.forEachLiveWithCtx(e, sm)));
    let i = r ? 0 : e.refCount;
    return ((e.refCount = i + 1), i > 0 && this.enqueueFilterRefresh(e), r);
  }
  remove(e) {
    let t = e.refCount - 1;
    if (t <= 0) {
      if (((e.root = void 0), delete this.changeTrees[e.ref[A]], e.isStreamCollection)) {
        let t = e.ref;
        (t._unregister?.(), this.unregisterStream(t));
      }
      (this.removeFromQueue(e),
        this.removeFromUnreliableQueue(e),
        (e.refCount = 0),
        (e.needsRestage = !0),
        e.forEachChild((t, n) => {
          t.removeParent(e.ref) &&
            (t.parentRef === void 0 || t.refCount > 0 ? this.remove(t) : this.moveNextToParent(t));
        }));
    } else ((e.refCount = t), this.enqueueFilterRefresh(e), this.recursivelyMoveNextToParent(e));
    return t;
  }
  moveSubtreeToTail(e) {
    (rg(this, e), ng.clear());
  }
  moveToTail(e) {
    (e.changesNode !== void 0 && this._moveToTail(this.changes, e.changesNode),
      e.unreliableChangesNode !== void 0 &&
        this._moveToTail(this.unreliableChanges, e.unreliableChangesNode));
  }
  recursivelyMoveNextToParent(e) {
    (this.moveNextToParent(e), e.forEachChild((e, t) => this.recursivelyMoveNextToParent(e)));
  }
  moveNextToParent(e) {
    (e.changesNode && this._moveNextToParentInList(this.changes, e, e.changesNode, `changesNode`),
      e.unreliableChangesNode &&
        this._moveNextToParentInList(
          this.unreliableChanges,
          e,
          e.unreliableChangesNode,
          `unreliableChangesNode`,
        ));
  }
  _moveNextToParentInList(e, t, n, r) {
    let i = t.parent;
    if (!i || !i[P]) return;
    let a = i[P][r];
    a && a !== n && (n.position > a.position || this._moveToTail(e, n));
  }
  _moveToTail(e, t) {
    e.tail !== t &&
      (t.prev ? (t.prev.next = t.next) : (e.next = t.next),
      t.next ? (t.next.prev = t.prev) : (e.tail = t.prev),
      (t.prev = e.tail),
      (t.next = void 0),
      (e.tail.next = t),
      (e.tail = t),
      (t.position = e.nextPosition++));
  }
  enqueueChangeTree(e, t = e.changesNode) {
    t || (e.changesNode = this._appendToList(this.changes, e));
  }
  enqueueUnreliable(e, t = e.unreliableChangesNode) {
    t || (e.unreliableChangesNode = this._appendToList(this.unreliableChanges, e));
  }
  _appendToList(e, t) {
    let n = this._nodePool,
      r;
    return (
      n.length > 0
        ? ((r = n.pop()), (r.changeTree = t), (r.next = void 0), (r.prev = void 0))
        : (r = { changeTree: t, next: void 0, prev: void 0, position: 0 }),
      e.next
        ? ((r.prev = e.tail), (e.tail.next = r), (e.tail = r))
        : ((e.nextPosition = 0), (e.next = r), (e.tail = r)),
      (r.position = e.nextPosition++),
      r
    );
  }
  releaseNode(e) {
    ((e.changeTree = void 0), (e.prev = void 0), (e.next = void 0), this._nodePool.push(e));
  }
  removeFromQueue(e) {
    return this._removeNode(this.changes, e, e.changesNode, `changesNode`);
  }
  removeFromUnreliableQueue(e) {
    return this._removeNode(
      this.unreliableChanges,
      e,
      e.unreliableChangesNode,
      `unreliableChangesNode`,
    );
  }
  _removeNode(e, t, n, r) {
    return !n || n.changeTree !== t
      ? !1
      : (n.prev ? (n.prev.next = n.next) : (e.next = n.next),
        n.next ? (n.next.prev = n.prev) : (e.tail = n.prev),
        (t[r] = void 0),
        this.releaseNode(n),
        !0);
  }
};
function ag(e, t) {
  if (t === -1 || t >= e.length) return !1;
  let n = e.length - 1;
  for (let r = t; r < n; r++) e[r] = e[r + 1];
  return ((e.length = n), !0);
}
function og(e, t, n) {
  let r = ~n,
    i = e.changeTrees;
  for (let e in i) {
    let n = i[e],
      a = n.visibleViews;
    a !== void 0 && t < a.length && (a[t] &= r);
    let o = n.subscribedViews;
    o !== void 0 && t < o.length && (o[t] &= r);
    let s = n.tagViews;
    s !== void 0 &&
      s.forEach((e) => {
        t < e.length && (e[t] &= r);
      });
  }
}
new FinalizationRegistry(({ root: e, id: t, slot: n, bit: r }) => {
  (og(e, n, r), e.activeViews.delete(t));
  for (let n of e.streamTrees) n._dropView(t);
  e.releaseViewId(t);
});
var sg = -1;
function cg(e) {
  e.structSwitchEmitted ||=
    (e.shouldEmitSwitch && ((e.buffer[e.it.offset++] = 255), H.number(e.buffer, e.ref[A], e.it)),
    !0);
}
function lg(e, t) {
  gg(e, t, k.ADD);
}
function ug(e, t) {
  if (t._fullSyncGen === e.gen) return;
  t._fullSyncGen = e.gen;
  let n = !e.hasView || e.view.isChangeTreeVisible(t),
    r = t.encDescriptor,
    i = t.isFiltered;
  (n &&
    hg(e.emitFiltered, i, r) &&
    ((e.changeTree = t),
    (e.ref = t.ref),
    (e.encoder = r.encoder),
    (e.filter = r.filter),
    (e.metadata = r.metadata),
    (e.treeIsFiltered = i),
    (e.isSchema = r.isSchema),
    (e.filterBitmask = r.filterBitmask),
    (e.tags = r.tags),
    (e.structSwitchEmitted = !1),
    (e.shouldEmitSwitch = e.hasView || e.it.offset > e.initialOffset || t !== e.rootChangeTree),
    t.isArray && t.collDirty.size > 0 && (t.flags |= Jm),
    um(t, e, lg)),
    (!i || e.emitFiltered) &&
      (!(i || r.hasViewRef) || t.isStreamCollection ? Nm(t, e, fg) : dg(e, t, n)));
}
function dg(e, t, n) {
  ((e.walkParent = t), (e.walkParentVisible = n), Nm(t, e, pg));
}
function fg(e, t, n) {
  ug(e, t);
}
function pg(e, t, n) {
  let r = e.walkParent,
    i = e.walkParentVisible;
  mg(e, r, i, t, n) && (ug(e, t), (e.walkParent = r), (e.walkParentVisible = i));
}
function mg(e, t, n, r, i) {
  if (!t._isSchema) return n || !r.isFiltered;
  let a = t.encDescriptor.tags[i];
  if (!e.emitFiltered) return a === void 0;
  if (!r.isFiltered) return !0;
  if (!n) return !1;
  if (a === void 0 || a === Hh) return !0;
  let o = t.encDescriptor.filter;
  return o === void 0 || o(t.ref, i, e.view);
}
function hg(e, t, n) {
  return e ? t || n.hasAnyView : !t;
}
function gg(e, t, n) {
  if (t < 0) {
    if (e.treeIsFiltered !== e.emitFiltered) return;
    (cg(e), (e.buffer[e.it.offset++] = Math.abs(t) & 255));
    return;
  }
  if (
    (e.isSchema
      ? e.treeIsFiltered || (t < 32 ? !!(e.filterBitmask & (1 << t)) : e.tags[t] !== void 0)
      : e.treeIsFiltered) !== e.emitFiltered
  )
    return;
  let r = e.isEncodeAll ? k.ADD : n;
  r !== void 0 &&
    (e.filter === void 0 || e.filter(e.ref, t, e.view)) &&
    (cg(e),
    e.encoder(e.self, e.buffer, e.changeTree, t, r, e.it, e.isEncodeAll, e.hasView, e.metadata));
}
function _g(e, t) {
  let n = new Uint8Array(e.length + t.length);
  return (n.set(e, 0), n.set(t, e.length), n);
}
var vg = class e {
    static BUFFER_SIZE = 16384;
    sharedBuffer = new Uint8Array(e.BUFFER_SIZE);
    context;
    state;
    root;
    constructor(e, t) {
      ((this.context = Ip.cache(e.constructor)),
        (this.root = t ?? new ig(this.context)),
        this.setState(e));
    }
    setState(e) {
      ((this.state = e), xh(e), this.state[P].setRoot(this.root));
    }
    _encodeCtx = {
      self: void 0,
      buffer: void 0,
      it: void 0,
      changeTree: void 0,
      ref: void 0,
      encoder: void 0,
      filter: void 0,
      metadata: void 0,
      view: void 0,
      isEncodeAll: !1,
      hasView: !1,
      treeIsFiltered: !1,
      isSchema: !1,
      emitFiltered: !1,
      filterBitmask: 0,
      tags: void 0,
      structSwitchEmitted: !1,
      isRootTree: !1,
      shouldEmitSwitch: !1,
      gen: 0,
      walkParent: void 0,
      walkParentVisible: !1,
      initialOffset: 0,
      rootChangeTree: void 0,
    };
    _fullSyncGen = 0;
    encode(e = { offset: 0 }, t, n = this.sharedBuffer, r = e.offset) {
      return this._encodeChannel(e, t, n, r, !1);
    }
    encodeUnreliable(e = { offset: 0 }, t, n = this.sharedBuffer, r = e.offset) {
      return this._encodeChannel(e, t, n, r, !0);
    }
    _encodeChannel(e, t, n, r, i) {
      (this.root.pendingFilterRefresh.length > 0 && _m(this.root), (this.untypedRefEnd = -1));
      let a = t !== void 0,
        o = this.state[P],
        s = this._encodeCtx;
      ((s.self = this),
        (s.buffer = n),
        (s.it = e),
        (s.view = t),
        (s.isEncodeAll = !1),
        (s.hasView = a),
        (s.emitFiltered = a));
      let c = i ? this.root.unreliableChanges : this.root.changes;
      for (; (c = c.next);) {
        let n = c.changeTree;
        if (a && !t.isChangeTreeVisible(n)) continue;
        let l = i ? n.unreliableRecorder : n;
        if (!l || !l.has()) continue;
        let u = n.encDescriptor;
        ((s.changeTree = n),
          (s.ref = n.ref),
          (s.encoder = u.encoder),
          (s.filter = u.filter),
          (s.metadata = u.metadata),
          (s.treeIsFiltered = n.isFiltered),
          (s.isSchema = u.isSchema),
          (s.filterBitmask = u.filterBitmask),
          (s.tags = u.tags),
          (s.structSwitchEmitted = !1),
          (s.isRootTree = n === o),
          (s.shouldEmitSwitch = a || e.offset > r || !s.isRootTree),
          l.forEachWithCtx(s, gg));
      }
      return (
        !i && !a && this._isStreamBroadcastMode && this._emitStreamBroadcast(n, e),
        e.offset > n.byteLength
          ? ((n = this._resizeBuffer(n, e.offset)),
            (e.offset = r),
            this._encodeChannel(e, t, n, r, i))
          : n.subarray(0, e.offset)
      );
    }
    encodeFullSync(e, t, n, r, i = e.offset) {
      this.root.pendingFilterRefresh.length > 0 && _m(this.root);
      let a = r !== void 0,
        o = this.state[P],
        s = this._encodeCtx;
      return (
        (s.self = this),
        (s.buffer = t),
        (s.it = e),
        (s.view = r),
        (s.isEncodeAll = !0),
        (s.hasView = a),
        (s.emitFiltered = n),
        (s.gen = ++this._fullSyncGen),
        (s.initialOffset = i),
        (s.rootChangeTree = o),
        ug(s, o),
        e.offset > t.byteLength
          ? ((t = this._resizeBuffer(t, e.offset)),
            (e.offset = i),
            this.encodeFullSync(e, t, n, r, i))
          : t.subarray(0, e.offset)
      );
    }
    _resizeBuffer(t, n) {
      let r = Math.ceil(n / e.BUFFER_SIZE) * e.BUFFER_SIZE;
      console.warn(`@colyseus/schema buffer overflow. Encoded state is higher than default BUFFER_SIZE. Use the following to increase default BUFFER_SIZE:

    import { Encoder } from "@colyseus/schema";
    Encoder.BUFFER_SIZE = ${Math.round(r / 1024)} * 1024; // ${Math.round(r / 1024)} KB
`);
      let i = new Uint8Array(r);
      return (i.set(t), t === this.sharedBuffer && (this.sharedBuffer = i), i);
    }
    encodeAll(e = { offset: 0 }, t = this.sharedBuffer) {
      return this.encodeFullSync(e, t, !1);
    }
    encodeAllView(e, t, n, r = this.sharedBuffer) {
      let i = n.offset;
      return (
        (r = this.encodeFullSync(n, r, !0, e, i)), _g(r.subarray(0, t), r.subarray(i, n.offset))
      );
    }
    ensureCapacity(t, n) {
      if (n + e.BUFFER_SIZE <= t.byteLength) return t;
      let r = Math.ceil((n + e.BUFFER_SIZE) / e.BUFFER_SIZE) * e.BUFFER_SIZE,
        i = new Uint8Array(r);
      return (i.set(t.subarray(0, n)), t === this.sharedBuffer && (this.sharedBuffer = i), i);
    }
    encodeView(e, t, n, r = this.sharedBuffer) {
      let i = n.offset;
      this._emitStreamPriority(e);
      for (let t of e.changes.keys()) {
        let i = e.changes.get(t),
          a = this.root.changeTrees[t];
        if (a === void 0) {
          e.changes.delete(t);
          continue;
        }
        if (i.size === 0) continue;
        let o = a.encDescriptor,
          s = o.encoder,
          c = o.metadata,
          l = a.ref,
          u = a.refTarget;
        ((r = this.ensureCapacity(r, n.offset)), (r[n.offset++] = 255), H.number(r, l[A], n));
        for (let [t, o] of i) {
          let i;
          if (t === sg) {
            let e = u.tmpItems,
              t = u.deletedIndexes;
            for (let i = 0; i < e.length; i++)
              e[i] !== void 0 && t[i] !== !0 && s(this, r, a, i, k.ADD, n, !1, !0, c);
            continue;
          }
          if (typeof t == `number`) i = t;
          else {
            let n = t.indexInParent(l);
            if (n === void 0) continue;
            if (((i = n), o === k.ADD && a.getChange(i) === k.DELETE)) {
              e.changes.delete(t.ref[A]);
              continue;
            }
          }
          let d = (u[`~getByIndex`](i) != null && o) || k.DELETE;
          s(this, r, a, i, d, n, !1, !0, c);
        }
      }
      return (
        e.changes.clear(), (r = this.encode(n, e, r)), _g(r.subarray(0, t), r.subarray(i, n.offset))
      );
    }
    encodeUnreliableView(e, t, n, r = this.sharedBuffer) {
      let i = n.offset;
      return (
        (r = this.encodeUnreliable(n, e, r, i)), _g(r.subarray(0, t), r.subarray(i, n.offset))
      );
    }
    _emitStreamBroadcast(e, t) {
      let n = this.root.streamTrees;
      for (let r of n) {
        let n = r,
          i = n[P],
          a = n[A];
        if (a === void 0) continue;
        let o = n._stream,
          s = o.broadcastDeletes,
          c = o.broadcastPending,
          l = o.sentBroadcast,
          u = s.size > 0,
          d = c.size > 0,
          f = i.encDescriptor,
          p = f.encoder,
          m = f.metadata;
        if (u || d) {
          if (((e[t.offset++] = 255), H.number(e, a, t), u)) {
            for (let n of s) p(this, e, i, n, k.DELETE, t, !1, !1, m);
            s.clear();
          }
          let r = o.maxPerTick,
            d = [],
            f = 0,
            h = [];
          for (let a of c) {
            if (f >= r) break;
            let o = n[M](a);
            if (o === void 0) {
              h.push(a);
              continue;
            }
            (p(this, e, i, a, k.ADD, t, !1, !1, m), l.add(a), d.push(o), h.push(a), f++);
          }
          for (let e of h) c.delete(e);
          for (let n of d) {
            let r = n[P];
            if (r === void 0) continue;
            let i = n[A];
            if (i === void 0) continue;
            ((e[t.offset++] = 255), H.number(e, i, t));
            let a = r.encDescriptor,
              o = a.encoder,
              s = a.metadata;
            r.forEachLive((n) => {
              G.hasUnreliableAtIndex(s, n) || o(this, e, r, n, k.ADD, t, !1, !1, s);
            });
          }
        }
        for (let r of l) {
          let i = n[M](r);
          if (i === void 0) continue;
          let a = i[P];
          if (a === void 0 || !a.has()) continue;
          let o = i[A];
          if (o === void 0) continue;
          ((e[t.offset++] = 255), H.number(e, o, t));
          let s = a.encDescriptor,
            c = s.encoder,
            l = s.metadata;
          a.forEach((n, r) => {
            n < 0 || G.hasUnreliableAtIndex(l, n) || c(this, e, a, n, r, t, !1, !1, l);
          });
        }
      }
    }
    _emitStreamPriority(e) {
      let t = this.root.streamTrees;
      if (t.size === 0) return;
      let n = e.id;
      for (let r of t) {
        let t = r,
          i = t._stream,
          a = i.pendingByView.get(n);
        if (a === void 0 || a.size === 0) continue;
        let o = i.priorityByView?.get(n),
          s = o !== void 0,
          c = i.priority,
          l = i.maxPerTick,
          u = [],
          d = [];
        if (s || c !== void 0) {
          let n = [],
            r = [],
            i = 0;
          for (let u of a) {
            let a = t[M](u);
            if (a === void 0) {
              d.push(u);
              continue;
            }
            let f = s ? o(a) : c(e, a);
            if (i < l) {
              let e = i++;
              for (; e > 0 && r[e - 1] < f;) ((r[e] = r[e - 1]), (n[e] = n[e - 1]), e--);
              ((r[e] = f), (n[e] = u));
            } else if (f > r[l - 1]) {
              let e = l - 1;
              for (; e > 0 && r[e - 1] < f;) ((r[e] = r[e - 1]), (n[e] = n[e - 1]), e--);
              ((r[e] = f), (n[e] = u));
            }
          }
          for (let e = 0; e < i; e++) u.push(n[e]);
        } else
          for (let e of a) {
            if (u.length >= l) break;
            u.push(e);
          }
        for (let e of d) a.delete(e);
        let f = u.length,
          p = i.sentByView.get(n);
        p === void 0 && ((p = new Set()), i.sentByView.set(n, p));
        for (let n = 0; n < f; n++) {
          let r = u[n],
            i = t[M](r);
          if (i === void 0) {
            a.delete(r);
            continue;
          }
          e._addImmediate(i);
          let o = i[P];
          if (o !== void 0) {
            let t = i[A],
              n = e.changes.get(t);
            n === void 0 && ((n = new Map()), e.changes.set(t, n));
            let r = o.metadata;
            o.forEachLive((e) => {
              G.hasUnreliableAtIndex(r, e) || n.set(e, k.ADD);
            });
          }
          (a.delete(r), p.add(r));
        }
      }
    }
    discardChanges() {
      let e = this.root.changes,
        t = e.next,
        n = this.root;
      for (; t;) {
        let e = t.next;
        (t.changeTree.endEncode(), n.releaseNode(t), (t = e));
      }
      ((e.next = void 0), (e.tail = void 0));
    }
    discardUnreliableChanges() {
      let e = this.root.unreliableChanges,
        t = e.next,
        n = this.root;
      for (; t;) {
        let e = t.next;
        (t.changeTree.endEncodeUnreliable(), n.releaseNode(t), (t = e));
      }
      ((e.next = void 0), (e.tail = void 0));
    }
    tryEncodeTypeId(e, t, n, r) {
      let i = this.context.getTypeId(t),
        a = this.context.getTypeId(n);
      if (a === void 0) {
        console.warn(
          `@colyseus/schema WARNING: Class "${n.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`,
        );
        return;
      }
      i === a
        ? ((this.untypedRefEnd = r.offset), (this.untypedRefTypeId = a))
        : ((e[r.offset++] = 213), H.number(e, a, r));
    }
    untypedRefEnd = -1;
    untypedRefTypeId = 0;
    get hasChanges() {
      return this.root.changes.next !== void 0 || this._hasStreamBacklog();
    }
    get _isStreamBroadcastMode() {
      return this.root.activeViews.size === 0 && this.root.streamTrees.size > 0;
    }
    _hasStreamBacklog() {
      let e = this.root;
      if (e.streamTrees.size === 0) return !1;
      let t = e.activeViews.size === 0;
      for (let n of e.streamTrees) if (t ? Ep(n) : Tp(n, e)) return !0;
      return !1;
    }
    get hasUnreliableChanges() {
      return this.root.unreliableChanges.next !== void 0;
    }
  },
  yg = class extends Error {
    constructor(e) {
      (super(e), (this.name = `DecodingWarning`));
    }
  },
  bg = { value: 0, enumerable: !1, writable: !0 },
  xg = class {
    refs = new Map();
    refCount = {};
    deletedRefs = new Set();
    callbacks = {};
    nextUniqueId = 0;
    getNextUniqueId() {
      return this.nextUniqueId++;
    }
    addRef(e, t, n = !0) {
      (this.refs.set(e, t),
        t[A] === void 0
          ? ((bg.value = e), Object.defineProperty(t, A, bg))
          : t[A] !== e && (t[A] = e),
        n && (this.refCount[e] = (this.refCount[e] || 0) + 1),
        this.deletedRefs.has(e) && this.deletedRefs.delete(e));
    }
    removeRef(e) {
      let t = this.refCount[e];
      if (t === void 0) {
        try {
          throw new yg(`trying to remove refId that doesn't exist: ` + e);
        } catch (e) {
          console.warn(e);
        }
        return;
      }
      if (t === 0) {
        try {
          let t = this.refs.get(e);
          throw new yg(
            `trying to remove refId '${e}' with 0 refCount (${t.constructor.name}: ${JSON.stringify(t)})`,
          );
        } catch (e) {
          console.warn(e);
        }
        return;
      }
      (this.refCount[e] = t - 1) <= 0 && this.deletedRefs.add(e);
    }
    clearRefs() {
      (this.refs.clear(), this.deletedRefs.clear(), (this.callbacks = {}), (this.refCount = {}));
    }
    garbageCollectDeletedRefs() {
      (this.deletedRefs.forEach((e) => {
        if (this.refCount[e] > 0) return;
        let t = this.refs.get(e),
          n = t.constructor[Symbol.metadata];
        if (n != null)
          for (let e in n) {
            let r = t[n[e].name];
            if (typeof r == `object` && r) {
              let e = r[A];
              e !== void 0 && !this.deletedRefs.has(e) && this.removeRef(e);
            }
          }
        else
          typeof t[F] == `function` &&
            Array.from(t.values()).forEach((e) => {
              let t = e[A];
              t !== void 0 && !this.deletedRefs.has(t) && this.removeRef(t);
            });
        (this.refs.delete(e), delete this.refCount[e], delete this.callbacks[e]);
      }),
        this.deletedRefs.clear());
    }
    addCallback(e, t, n) {
      if (e === void 0) {
        let e = typeof t == `number` ? k[t] : t;
        throw Error(`Can't addCallback on '${e}' (refId is undefined)`);
      }
      return (
        this.callbacks[e] || (this.callbacks[e] = {}),
        this.callbacks[e][t] || (this.callbacks[e][t] = []),
        this.callbacks[e][t].push(n),
        () => this.removeCallback(e, t, n)
      );
    }
    removeCallback(e, t, n) {
      let r = this.callbacks?.[e]?.[t]?.indexOf(n);
      r !== void 0 && r !== -1 && ag(this.callbacks[e][t], r);
    }
  },
  Sg = class {
    context;
    state;
    root;
    currentRefId = 0;
    triggerChanges;
    resyncVisited = null;
    resyncDamaged = !1;
    strict = !1;
    constructor(e, t) {
      (this.setState(e), (this.context = t || new Ip(e.constructor)));
    }
    setState(e) {
      ((this.state = e), (this.root = new xg()), this.root.addRef(0, e));
    }
    decode(e, t = { offset: 0 }, n = this.state) {
      let r = this.triggerChanges === void 0 ? null : [],
        i = this.root,
        a = e.byteLength,
        o = n.constructor[j];
      for (this.currentRefId = 0; t.offset < a;) {
        if (e[t.offset] == ef) {
          (t.offset++, n[uf]?.());
          let r = W.number(e, t),
            s = i.refs.get(r);
          if (s) ((n = s), (o = n.constructor[j]), (this.currentRefId = r));
          else {
            if (this.strict) throw Error(`"refId" not found: ${r}`);
            (console.error(`"refId" not found: ${r}`, {
              previousRef: n,
              previousRefId: this.currentRefId,
            }),
              console.warn(`Please report this issue to the developers.`),
              this.skipCurrentStructure(e, t, a));
          }
          continue;
        }
        if (o(this, e, t, n, r) === ph) {
          (console.warn(`@colyseus/schema: definition mismatch`),
            this.skipCurrentStructure(e, t, a));
          continue;
        }
      }
      return (
        n[uf]?.(),
        this.resyncVisited !== null && uh(this, r),
        r !== null && this.triggerChanges?.(r),
        i.garbageCollectDeletedRefs(),
        r
      );
    }
    decodeResync(e, t = { offset: 0 }) {
      ((this.resyncVisited = new Map()), (this.resyncDamaged = !1));
      try {
        return this.decode(e, t);
      } finally {
        this.resyncVisited = null;
      }
    }
    skipCurrentStructure(e, t, n) {
      this.resyncVisited !== null && (this.resyncDamaged = !0);
      let r = { offset: t.offset };
      for (
        ;
        t.offset < n &&
        !(e[t.offset] === ef && ((r.offset = t.offset + 1), this.root.refs.has(W.number(e, r))));
      )
        t.offset++;
    }
    getInstanceType(e, t, n) {
      let r;
      if (e[t.offset] === tf) {
        t.offset++;
        let n = W.number(e, t);
        r = this.context.get(n);
      }
      return r || n;
    }
    createInstanceOfType(e) {
      return e.initializeForDecoder();
    }
    removeChildRefs(e, t) {
      let n = typeof e[F] != `string`,
        r = e[A];
      e.forEach((i, a) => {
        (t?.push({ ref: e, refId: r, op: k.DELETE, field: a, value: void 0, previousValue: i }),
          n && this.root.removeRef(i[A]));
      });
    }
  },
  Cg = Y(
    { min: J.float64(), max: J.float64(), bits: J.uint8(), mode: J.uint8() },
    `QuantizedDescriptor`,
  ),
  wg = Y(
    {
      name: J.string(),
      type: J.string(),
      referencedType: J.number(),
      childPrimitive: J.string(),
      quantized: J.ref(Cg).optional(),
    },
    `ReflectionField`,
  ),
  Tg = Y({ id: J.number(), extendsId: J.number(), fields: J.array(wg) }, `ReflectionType`),
  Eg = Y({ types: J.array(Tg), rootType: J.number() }, `Reflection`);
((Eg.encode = function (e, t = { offset: 0 }) {
  let n = e.context,
    r = new Eg(),
    i = new vg(r),
    a = n.schemas.get(e.state.constructor);
  a > 0 && (r.rootType = a);
  let o = new Set(),
    s = {},
    c = (e) => {
      if (e.extendsId === void 0 || o.has(e.extendsId)) {
        (o.add(e.id), r.types.push(e));
        let t = s[e.id];
        t !== void 0 && (delete s[e.id], t.forEach((e) => c(e)));
      } else (s[e.extendsId] === void 0 && (s[e.extendsId] = []), s[e.extendsId].push(e));
    };
  n.schemas.forEach((e, t) => {
    let r = new Tg();
    r.id = Number(e);
    let i = Object.getPrototypeOf(t);
    i !== X && (r.extendsId = n.schemas.get(i));
    let a = t[Symbol.metadata];
    if (a !== i[Symbol.metadata]) {
      let e = a[`~__numFields`] ?? -1;
      for (let t = 0; t <= e; t++) {
        let e = a[t];
        if (e === void 0) continue;
        let i = e.name;
        if (!Object.prototype.hasOwnProperty.call(a, i)) continue;
        let o = new wg();
        o.name = i;
        let s;
        if (typeof e.type == `string`) s = e.type;
        else if (jp(e.type)) {
          let t = e.type.quantized;
          s = `quantized`;
          let n = new Cg();
          ((n.min = t.min),
            (n.max = t.max),
            (n.bits = t.bits),
            (n.mode = +!!t.wrap),
            (o.quantized = n));
        } else {
          let t;
          (X.is(e.type)
            ? ((s = `ref`), (t = e.type))
            : ((s = Object.keys(e.type)[0]),
              typeof e.type[s] == `string` ? (o.childPrimitive = e.type[s]) : (t = e.type[s])),
            (o.referencedType = t ? n.getTypeId(t) : -1));
        }
        ((o.type = s), r.fields.push(o));
      }
    }
    c(r);
  });
  for (let e in s) s[e].forEach((e) => r.types.push(e));
  return i.encodeAll(t).slice(0, t.offset);
}),
  (Eg.decode = function (e, t) {
    let n = new Eg();
    new Sg(n).decode(e, t);
    let r = new Ip();
    n.types.forEach((e) => {
      let t = r.get(e.extendsId) ?? X,
        n = class extends t {};
      (Ip.register(n), r.add(n, e.id));
    }, {});
    let i = (e, t, n) => {
      t.fields.forEach((t, i) => {
        let a = n + i;
        if (t.quantized !== void 0) {
          let n = t.quantized;
          G.addField(e, a, t.name, {
            quantized: Ap({
              min: n.min,
              max: n.max,
              bits: n.bits,
              mode: n.mode === 1 ? `wrap` : `clamp`,
            }),
          });
        } else if (t.referencedType !== void 0) {
          let n = t.type,
            i = r.get(t.referencedType) ?? t.childPrimitive;
          n === `ref` ? G.addField(e, a, t.name, i) : G.addField(e, a, t.name, { [n]: i });
        } else G.addField(e, a, t.name, t.type);
      });
    };
    return (
      n.types.forEach((e) => {
        let t = r.get(e.id),
          a = G.initialize(t),
          o = [],
          s = e;
        do (o.push(s), (s = n.types.find((e) => e.id === s.extendsId)));
        while (s);
        let c = 0;
        o.reverse().forEach((e) => {
          (i(a, e, c), (c += e.fields.length));
        });
      }),
      new Sg(new (r.get(n.rootType || 0))(), r)
    );
  }),
  (Eg.makeEncodable = function (e) {
    let t = e[Symbol.metadata];
    if (!t) return e;
    let n = t[mf];
    if (n === void 0) return e;
    for (let r = 0; r <= n; r++) {
      let n = t[r];
      n && G.defineField(e, t, r, n.name, n.type);
    }
    return (Object.prototype.hasOwnProperty.call(e, ff) && delete e[ff], e);
  }),
  _p(`map`, { constructor: Oh }),
  _p(`array`, { constructor: Eh }),
  _p(`set`, { constructor: Ah }),
  _p(`collection`, { constructor: kh }));
var Dg = `room:ready`,
  Og = `room:start`,
  kg = `game:action`,
  Ag = `game:rejected`,
  jg = `room:art`,
  Mg = `room:kick`,
  Ng = `room:pass-host`,
  Pg = `room:visibility`,
  Fg = `room:accounts-only`,
  Ig = `room:sign-in`,
  Lg = `room:kicked`,
  Rg = `room:idle`,
  zg = `room:elsewhere`,
  Bg = `room:replaced`,
  Vg = `room:here`,
  Hg = `room:kick-vote`,
  Ug = `room:kick-ballot`,
  Wg = `room:voted-out`,
  Gg = { "treo-may": `Treo máy`, "pha-game": `Phá game`, "noi-bay": `Nói bậy` };
function Kg(e) {
  return e.kickVoteMinimum ?? 3;
}
function qg(e, t) {
  return t <= 3 ? 2 : Math.max(3, Math.ceil((e * 2) / 3));
}
var Jg = Y(
    {
      enabled: J.boolean().default(!1),
      target: J.string().default(``),
      reason: J.string().default(``),
      secondsLeft: J.number().default(0),
      yes: J.number().default(0),
      no: J.number().default(0),
      needed: J.number().default(0),
      voters: J.array(`string`),
      voted: J.array(`string`),
      called: J.array(`string`),
      spared: J.array(`string`),
      ended: J.string().default(``),
      endedOut: J.boolean().default(!1),
    },
    `KickVoteState`,
  ),
  Yg = Y(
    {
      kickVote: J.ref(Jg),
      seatCount: J.number().default(0),
      openedAt: J.number().default(0),
      spectatorVoice: J.boolean().default(!0),
    },
    `PlatformState`,
  ),
  Xg = (e, t) => (t?.seatCount && t.seatCount > 0 ? Math.min(t.seatCount, e) : e),
  Zg = `room:spectators`,
  Qg = `room:spectator-voice`,
  $g = `room:queue`,
  e_ = `room:spectators-closed`,
  t_ = `room:last-match`,
  n_ = Y(
    {
      name: J.string().default(`Guest`),
      avatar: J.string().default(``),
      username: J.string().default(``),
      queued: J.number().default(0),
    },
    `SpectatorState`,
  ),
  r_ = `room:drop-report`,
  i_ = `room:select`;
function a_() {
  return { selection: J.string().default(``) };
}
function o_(e) {
  return e === `playing` ? 90 : 30;
}
var s_ = 4403,
  c_ = 4401,
  l_ = 4409;
function Z() {
  return {
    seat: J.string(),
    name: J.string().default(`Guest`),
    ready: J.boolean().default(!1),
    avatar: J.string().default(``),
    connected: J.boolean().default(!0),
    awayWait: J.number().default(0),
    idleWarned: J.boolean().default(!1),
    left: J.boolean().default(!1),
    rating: J.number().default(0),
    rated: J.boolean().default(!1),
    level: J.number().default(0),
    username: J.string().default(``),
  };
}
function Q(e) {
  return {
    players: J.map(e),
    ownerSessionId: J.string().default(``),
    status: J.string().default(`waiting`),
    matchStartedAt: J.number().default(0),
    art: J.map(`string`),
    ranked: J.boolean().default(!1),
    unrated: J.boolean().default(!1),
    isPublic: J.boolean().default(!0),
    accountsOnly: J.boolean().default(!1),
    hostStartLeft: J.number().default(0),
    spectators: J.map(n_),
    spectating: J.string().default(``),
    hostIdleLeft: J.number().default(0),
    platform: J.ref(Yg),
  };
}
function u_(e) {
  return e.toUpperCase().replace(/[^A-Z0-9]/g, ``);
}
var d_ = Object.fromEntries(Ld.map((e) => [e, O[e].rules.defaults]));
function f_(e, t) {
  return O[e].rules.isValid(t) ? t : null;
}
(Y(
  {
    ...Q(
      Y(
        {
          ...Z(),
          waters: J.array(`number`),
          placed: J.boolean().default(!1),
          sunk: J.array(`number`),
          reveal: J.array(`number`),
        },
        `BattleshipPlayerState`,
      ),
    ),
    gridSize: J.number().default(tc.gridSize),
    shootAgainOnHit: J.boolean().default(tc.shootAgainOnHit),
    allowTouching: J.boolean().default(tc.allowTouching),
    turnSeconds: J.number().default(tc.turnSeconds),
    phase: J.string().default(`placing`),
    currentPlayer: J.string().default(`A`),
    winner: J.string().default(``),
    endReason: J.string().default(``),
    lastShotSeat: J.string().default(``),
    lastShot: J.number().default(-1),
    moveCount: J.number().default(0),
    secondsLeft: J.number().default(-1),
  },
  `BattleshipState`,
),
  Y(
    {
      ...Q(
        Y(
          { ...Z(), inGame: J.boolean().default(!1), rolls: J.array(`number`) },
          `BowlingPlayerState`,
        ),
      ),
      frames: J.number().default(Yn.frames),
      turnSeconds: J.number().default(Yn.turnSeconds),
      phase: J.string().default(`idle`),
      turnSeat: J.string().default(``),
      rack: J.string().default(``),
      oil: J.string().default(``),
      lastRoll: J.string().default(``),
      rollSeq: J.number().default(0),
      winner: J.string().default(``),
      secondsLeft: J.number().default(-1),
    },
    `BowlingState`,
  ));
var p_ = Y({ ...Z() }, `CarcPlayerState`),
  m_ = Y(
    {
      name: J.string().default(``),
      score: J.number().default(0),
      meeples: J.number().default(7),
      gone: J.boolean().default(!1),
      bot: J.boolean().default(!1),
    },
    `CarcSeatState`,
  );
Y(
  {
    ...Q(p_),
    ...a_(),
    seats: J.map(m_),
    seatOrder: J.string().default(``),
    bots: J.array(`string`),
    board: J.string().default(`[]`),
    meeples: J.string().default(`[]`),
    discarded: J.string().default(`[]`),
    phase: J.string().default(`place`),
    turnSeat: J.string().default(``),
    tile: J.number().default(-1),
    deckLeft: J.number().default(0),
    turnSeconds: J.number().default(60),
    farmers: J.boolean().default(!0),
    secondsLeft: J.number().default(-1),
    winner: J.string().default(``),
    endReason: J.string().default(``),
    game: J.number().default(0),
    lastAction: J.string().default(``),
    stepSeq: J.number().default(0),
    stepEvents: J.string().default(`[]`),
  },
  `CarcState`,
);
var h_ = Y({ ...Z() }, `CcnPlayerState`),
  g_ = Y({ name: J.string().default(``), gone: J.boolean().default(!1) }, `CcnSeatState`);
(Y(
  {
    ...Q(h_),
    seats: J.map(g_),
    ruleset: J.string().default(`classic`),
    diceCount: J.number().default(2),
    board: J.string().default(``),
    phase: J.string().default(`roll`),
    turnSeat: J.string().default(``),
    dice: J.string().default(`[]`),
    legalMoves: J.string().default(`[]`),
    secondsLeft: J.number().default(-1),
    winner: J.string().default(``),
    endReason: J.string().default(``),
    game: J.number().default(0),
    lastAction: J.string().default(``),
    stepSeq: J.number().default(0),
    stepEvents: J.string().default(`[]`),
  },
  `CcnState`,
),
  Y(
    {
      ...Q(Y(Z(), `CaroPlayerState`)),
      boardSize: J.number().default(dr.boardSize),
      winLength: J.number().default(dr.winLength),
      turnSeconds: J.number().default(dr.turnSeconds),
      blockBothEnds: J.boolean().default(dr.blockBothEnds),
      swap1: J.boolean().default(dr.swap1),
      board: J.array(`string`),
      currentPlayer: J.string().default(`X`),
      opening: J.string().default(``),
      winner: J.string().default(``),
      endReason: J.string().default(``),
      winLine: J.array(`number`),
      lastMove: J.number().default(-1),
      moveCount: J.number().default(0),
      turnSecondsLeft: J.number().default(-1),
    },
    `CaroState`,
  ),
  Y(
    {
      ...Q(Y(Z(), `ChessPlayerState`)),
      ...a_(),
      timeLimitMinutes: J.number().default(10),
      whiteTimeMs: J.number().default(6e5),
      blackTimeMs: J.number().default(6e5),
      board: J.array(`string`),
      moves: J.array(`string`),
      history: J.array(`string`),
      fen: J.string().default(``),
      currentPlayer: J.string().default(`w`),
      winner: J.string().default(``),
      reason: J.string().default(``),
      drawOffer: J.string().default(``),
    },
    `ChessState`,
  ),
  Y(
    {
      ...Q(Y(Z(), `CoTuongPlayerState`)),
      ...a_(),
      timeLimitMinutes: J.number().default(15),
      redTimeMs: J.number().default(9e5),
      blackTimeMs: J.number().default(9e5),
      board: J.array(`string`),
      moves: J.array(`string`),
      history: J.array(`string`),
      currentPlayer: J.string().default(`r`),
      winner: J.string().default(``),
      reason: J.string().default(``),
      drawOffer: J.string().default(``),
    },
    `CoTuongState`,
  ));
var __ = 0.1,
  v_ = {
    brown: `#9a5b34`,
    sky: `#8fd3f4`,
    pink: `#e05fa6`,
    orange: `#f39a2c`,
    red: `#e5463d`,
    yellow: `#f2d23a`,
    green: `#2ea84a`,
    navy: `#3355c9`,
  },
  $ = (e, t, n, r, i, a) => ({
    kind: `property`,
    name: e,
    short: t,
    group: n,
    price: r,
    houseCost: i,
    rent: a,
  }),
  y_ = (e, t) => ({ kind: `port`, name: e, short: t, price: 200 }),
  b_ = (e, t) => ({ kind: `utility`, name: e, short: t, price: 150 }),
  x_ = { kind: `chance`, name: `Cơ hội`, short: `Cơ hội` },
  S_ = { kind: `chest`, name: `Khí vận`, short: `Khí vận` },
  C_ = [
    { kind: `go`, name: `Xuất phát`, short: `Xuất phát` },
    $(`Hà Giang`, `Hà Giang`, `brown`, 60, 50, [2, 10, 30, 90, 160, 250]),
    S_,
    $(`Cao Bằng`, `Cao Bằng`, `brown`, 60, 50, [4, 20, 60, 180, 320, 450]),
    { kind: `tax`, name: `Thuế thu nhập`, short: `Thuế`, amount: 200 },
    y_(`Sân bay Nội Bài`, `Nội Bài`),
    $(`Lạng Sơn`, `Lạng Sơn`, `sky`, 100, 50, [6, 30, 90, 270, 400, 550]),
    x_,
    $(`Sơn La`, `Sơn La`, `sky`, 100, 50, [6, 30, 90, 270, 400, 550]),
    $(`Điện Biên`, `Điện Biên`, `sky`, 120, 50, [8, 40, 100, 300, 450, 600]),
    { kind: `jail`, name: `Nhà tù`, short: `Nhà tù` },
    $(`Ninh Bình`, `Ninh Bình`, `pink`, 140, 100, [10, 50, 150, 450, 625, 750]),
    b_(`Điện lực`, `Điện lực`),
    $(`Thanh Hóa`, `Thanh Hóa`, `pink`, 140, 100, [10, 50, 150, 450, 625, 750]),
    $(`Nghệ An`, `Nghệ An`, `pink`, 160, 100, [12, 60, 180, 500, 700, 900]),
    y_(`Cảng Hải Phòng`, `Hải Phòng`),
    $(`Quảng Bình`, `Q. Bình`, `orange`, 180, 100, [14, 70, 200, 550, 750, 950]),
    S_,
    $(`Hội An`, `Hội An`, `orange`, 180, 100, [14, 70, 200, 550, 750, 950]),
    $(`Huế`, `Huế`, `orange`, 200, 100, [16, 80, 220, 600, 800, 1e3]),
    { kind: `parking`, name: `Nghỉ chân`, short: `Nghỉ chân` },
    $(`Quy Nhơn`, `Quy Nhơn`, `red`, 220, 150, [18, 90, 250, 700, 875, 1050]),
    x_,
    $(`Nha Trang`, `Nha Trang`, `red`, 220, 150, [18, 90, 250, 700, 875, 1050]),
    $(`Đà Lạt`, `Đà Lạt`, `red`, 240, 150, [20, 100, 300, 750, 925, 1100]),
    y_(`Sân bay Cam Ranh`, `Cam Ranh`),
    $(`Cần Thơ`, `Cần Thơ`, `yellow`, 260, 150, [22, 110, 330, 800, 975, 1150]),
    $(`Vũng Tàu`, `Vũng Tàu`, `yellow`, 260, 150, [22, 110, 330, 800, 975, 1150]),
    b_(`Cấp nước`, `Cấp nước`),
    $(`Phú Quốc`, `Phú Quốc`, `yellow`, 280, 150, [24, 120, 360, 850, 1025, 1200]),
    { kind: `goToJail`, name: `Vào tù`, short: `Vào tù` },
    $(`Sa Pa`, `Sa Pa`, `green`, 300, 200, [26, 130, 390, 900, 1100, 1275]),
    $(`Hạ Long`, `Hạ Long`, `green`, 300, 200, [26, 130, 390, 900, 1100, 1275]),
    S_,
    $(`Đà Nẵng`, `Đà Nẵng`, `green`, 320, 200, [28, 150, 450, 1e3, 1200, 1400]),
    y_(`Sân bay Tân Sơn Nhất`, `T.S. Nhất`),
    x_,
    $(`TP. Hồ Chí Minh`, `TP.HCM`, `navy`, 350, 200, [35, 175, 500, 1100, 1300, 1500]),
    { kind: `tax`, name: `Thuế xa xỉ`, short: `Thuế`, amount: 100 },
    $(`Hà Nội`, `Hà Nội`, `navy`, 400, 200, [50, 200, 600, 1400, 1700, 2e3]),
  ];
function w_(e) {
  return e.kind === `property` || e.kind === `port` || e.kind === `utility`;
}
var T_ = (e) => e.price / 2;
function E_(e) {
  return C_.flatMap((t, n) => (t.kind === `property` && t.group === e ? [n] : []));
}
var D_ = [0, 25, 50, 100, 200],
  O_ = [0, 4, 10],
  k_ = { chance: `Cơ hội`, chest: `Khí vận` };
function A_(e) {
  return e.kind === `choice`
    ? `choice`
    : e.kind === `takeFrom` || e.kind === `swap`
      ? `target`
      : null;
}
function j_(e, t) {
  return t.bankrupt ? !1 : e.kind !== `swap` || !t.inJail;
}
var M_ = {
    brown: `Lễ hội hoa tam giác mạch`,
    sky: `Lễ hội hoa ban`,
    pink: `Lễ hội Tràng An`,
    orange: `Festival Huế`,
    red: `Festival hoa Đà Lạt`,
    yellow: `Lễ hội chợ nổi Cái Răng`,
    green: `Lễ hội pháo hoa Đà Nẵng`,
    navy: `Đường hoa Nguyễn Huệ`,
  },
  N_ = {
    brown: `Mưa đá Đông Bắc`,
    sky: `Sạt lở Tây Bắc`,
    pink: `Bão Bắc Trung Bộ`,
    orange: `Bão miền Trung`,
    red: `Lũ Nam Trung Bộ`,
    yellow: `Triều cường miền Tây`,
    green: `Siêu bão đổ bộ`,
    navy: `Ngập lụt đô thị`,
  },
  P_ = {
    brown: `nâu`,
    sky: `xanh nhạt`,
    pink: `hồng`,
    orange: `cam`,
    red: `đỏ`,
    yellow: `vàng`,
    green: `xanh lá`,
    navy: `xanh đậm`,
  },
  F_ = [
    { text: `Bay thẳng ra Hà Nội.`, effect: { kind: `advance`, tile: 39 } },
    { text: `Về Xuất phát, nhận lương 200.`, effect: { kind: `advance`, tile: 0 } },
    { text: `Đi nghỉ dưỡng ở Đà Lạt.`, effect: { kind: `advance`, tile: 24 } },
    { text: `Ghé thăm Tràng An, Ninh Bình.`, effect: { kind: `advance`, tile: 11 } },
    { text: `Ra bến gần nhất. Chủ bến thu gấp đôi.`, effect: { kind: `nearest`, target: `port` } },
    { text: `Ra bến gần nhất. Chủ bến thu gấp đôi.`, effect: { kind: `nearest`, target: `port` } },
    {
      text: `Tới công ty điện nước gần nhất. Trả 10 lần số xúc xắc.`,
      effect: { kind: `nearest`, target: `utility` },
    },
    { text: `Đòi nợ: chọn một người, họ trả bạn 100.`, effect: { kind: `takeFrom`, amount: 100 } },
    { text: `Thẻ ra tù miễn phí. Giữ lại khi cần.`, effect: { kind: `jailCard` } },
    { text: `Lạc đường! Lùi lại 3 ô.`, effect: { kind: `back`, steps: 3 } },
    { text: `Vượt đèn đỏ: vào tù ngay, không qua Xuất phát.`, effect: { kind: `jail` } },
    {
      text: `Sửa sang nhà cửa: 25 mỗi nhà, 100 mỗi khách sạn.`,
      effect: { kind: `repairs`, house: 25, hotel: 100 },
    },
    { text: `Đi phượt Hà Giang.`, effect: { kind: `advance`, tile: 1 } },
    { text: `Ra Sân bay Nội Bài.`, effect: { kind: `advance`, tile: 5 } },
    { text: `Bạn làm trưởng hội đồng: trả mỗi người 50.`, effect: { kind: `payEach`, amount: 50 } },
    { text: `Khoản vay xây dựng đáo hạn: nhận 150.`, effect: { kind: `collect`, amount: 150 } },
    {
      text: `Đổi chỗ: chọn một người (không ở tù) để đổi ô với họ. Không ai trả gì ở ô mới.`,
      effect: { kind: `swap` },
    },
    {
      text: `Ngã rẽ: nhận 100 ngay, hoặc tung xúc xắc thêm một lượt.`,
      effect: {
        kind: `choice`,
        options: [
          { label: `Nhận 100`, effect: { kind: `collect`, amount: 100 } },
          { label: `Tung thêm`, effect: { kind: `rollAgain` } },
        ],
      },
    },
    {
      text: `Khai trương cửa hàng: mỗi người mừng bạn 20.`,
      effect: { kind: `collectEach`, amount: 20 },
    },
    {
      text: `Đầu tư thành công: nhận 20 cho mỗi ô bạn có, trừ ô cầm cố.`,
      effect: { kind: `collectPerTile`, amount: 20 },
    },
    {
      text: `Thuế tài sản: trả 10 cho mỗi ô bạn sở hữu.`,
      effect: { kind: `payPerTile`, amount: 10 },
    },
    { text: `Hôm nay may mắn: tung xúc xắc thêm một lượt.`, effect: { kind: `rollAgain` } },
    {
      text: `Được tài trợ: người nhiều tiền nhất (ngoài bạn) đưa bạn 10% tiền mặt của họ.`,
      effect: { kind: `fromRichest`, percent: 10 },
    },
    {
      text: `Thẻ miễn thuê: bỏ qua một lần trả tiền thuê. Giữ lại khi cần.`,
      effect: { kind: `rentCard` },
    },
  ],
  I_ = [
    { text: `Về Xuất phát, nhận lương 200.`, effect: { kind: `advance`, tile: 0 } },
    {
      text: `Ngân hàng tính nhầm có lợi cho bạn: nhận 200.`,
      effect: { kind: `collect`, amount: 200 },
    },
    {
      text: `Bị phạt hành chính: nộp 100, hoặc vào tù.`,
      effect: {
        kind: `choice`,
        options: [
          { label: `Nộp 100`, effect: { kind: `pay`, amount: 100 } },
          { label: `Vào tù`, effect: { kind: `jail` } },
        ],
      },
    },
    { text: `Về quê ăn Tết: đi tới Huế.`, effect: { kind: `advance`, tile: 19 } },
    { text: `Thẻ ra tù miễn phí. Giữ lại khi cần.`, effect: { kind: `jailCard` } },
    { text: `Trốn thuế bị phát hiện: vào tù ngay.`, effect: { kind: `jail` } },
    { text: `Trúng chuyến nghỉ dưỡng: đi tới Phú Quốc.`, effect: { kind: `advance`, tile: 29 } },
    { text: `Đi nhờ xe: tiến thêm 3 ô.`, effect: { kind: `forward`, steps: 3 } },
    { text: `Lên Điện Biên ngắm hoa ban.`, effect: { kind: `advance`, tile: 9 } },
    {
      text: `Quỹ hỗ trợ: người ít tài sản nhất bàn nhận 150.`,
      effect: { kind: `toPoorest`, amount: 150 },
    },
    { text: `Đi du thuyền vịnh Hạ Long.`, effect: { kind: `advance`, tile: 32 } },
    {
      text: `Bị móc túi: mất 10% tiền mặt.`,
      effect: { kind: `payPercent`, percent: 10, of: `cash` },
    },
    {
      text: `Mua vé số 20: cứ 4 vé có 1 vé trúng 200.`,
      effect: { kind: `lottery`, cost: 20, prize: 200, odds: 4 },
    },
    {
      text: `Sửa đường trước nhà: 40 mỗi nhà, 115 mỗi khách sạn.`,
      effect: { kind: `repairs`, house: 40, hotel: 115 },
    },
    {
      text: `Mạnh thường quân: người nhiều tiền nhất bàn đãi mỗi người khác 25.`,
      effect: { kind: `richestPaysEach`, amount: 25 },
    },
    {
      text: `Mùa lễ hội: một vùng ngẫu nhiên thu tiền thuê gấp đôi tới lượt sau của bạn.`,
      effect: { kind: `festival` },
    },
    { text: `Lì xì Tết: mỗi người lì xì bạn 15.`, effect: { kind: `collectEach`, amount: 15 } },
    { text: `Đi đám cưới bạn thân: trả mỗi người 20.`, effect: { kind: `payEach`, amount: 20 } },
    { text: `Lãi tiết kiệm: nhận 5% tiền mặt.`, effect: { kind: `collectPercent`, percent: 5 } },
    {
      text: `Phí bảo trì tài sản: trả 5% tổng tài sản (tiền, đất, nhà).`,
      effect: { kind: `payPercent`, percent: 5, of: `worth` },
    },
    {
      text: `Cho thuê nhà dịp lễ: nhận 10 cho mỗi ô bạn có, trừ ô cầm cố.`,
      effect: { kind: `collectPerTile`, amount: 10 },
    },
    {
      text: `Tới ô Cơ hội gần nhất và rút một thẻ.`,
      effect: { kind: `nearest`, target: `chance` },
    },
    {
      text: `Thiên tai ập vào một vùng ngẫu nhiên đang có nhà: mỗi ô có nhà ở đó mất một tầng.`,
      effect: { kind: `storm` },
    },
    {
      text: `Thẻ miễn thuê: bỏ qua một lần trả tiền thuê. Giữ lại khi cần.`,
      effect: { kind: `rentCard` },
    },
  ],
  L_ = [
    ...F_.map((e, t) => ({ ...e, id: t, deck: `chance` })),
    ...I_.map((e, t) => ({ ...e, id: F_.length + t, deck: `chest` })),
  ],
  R_ = (e) => L_.filter((t) => t.deck === e);
function z_(e, t, n) {
  return E_(t.group).every((t) => e[t].owner === n);
}
var B_ = (e, t, n) => E_(t.group).filter((t) => e[t].owner === n);
function V_(e, t, n, r = !1) {
  let i = C_[t];
  if (i.kind !== `property`) return `NOT_BUILDABLE`;
  if (e[t].owner !== n) return `NOT_OWNER`;
  if (r) return e[t].mortgaged ? `NOT_BUILDABLE` : e[t].houses >= 5 ? `MAX_BUILDINGS` : null;
  if (!z_(e, i, n)) return `NOT_BUILDABLE`;
  let a = E_(i.group);
  if (a.some((t) => e[t].mortgaged)) return `NOT_BUILDABLE`;
  let o = e[t].houses;
  return o >= 5 ? `MAX_BUILDINGS` : a.some((t) => e[t].houses < o) ? `UNEVEN_BUILD` : null;
}
function H_(e, t, n) {
  let r = C_[t];
  if (r.kind !== `property`) return `NO_BUILDINGS`;
  if (e[t].owner !== n) return `NOT_OWNER`;
  let i = e[t].houses;
  return i === 0
    ? `NO_BUILDINGS`
    : B_(e, r, n).some((t) => e[t].houses > i)
      ? `UNEVEN_BUILD`
      : null;
}
function U_(e, t, n) {
  let r = C_[t];
  return !w_(r) || e[t].owner !== n
    ? `NOT_OWNER`
    : e[t].mortgaged
      ? `ALREADY_MORTGAGED`
      : r.kind === `property` && B_(e, r, n).some((t) => e[t].houses > 0)
        ? `HAS_BUILDINGS`
        : null;
}
function W_(e, t, n) {
  let r = C_[t];
  return !w_(r) || e[t].owner !== n ? `NOT_OWNER` : e[t].mortgaged ? null : `NOT_MORTGAGED`;
}
var G_ = (e) => e.houseCost / 2;
function K_(e, t) {
  let n = 0;
  return (
    C_.forEach((r, i) => {
      let a = e[i];
      w_(r) &&
        a.owner === t &&
        (a.mortgaged || (n += T_(r)), r.kind === `property` && (n += a.houses * G_(r)));
    }),
    n
  );
}
var q_ = Y(
    {
      ...Z(),
      cash: J.number().default(0),
      position: J.number().default(0),
      inJail: J.boolean().default(!1),
      jailTries: J.number().default(0),
      jailCards: J.number().default(0),
      rentCards: J.number().default(0),
      bankrupt: J.boolean().default(!1),
      netWorth: J.number().default(0),
      rank: J.number().default(0),
    },
    `CtpPlayerState`,
  ),
  J_ = Y(
    {
      owner: J.string().default(``),
      houses: J.number().default(0),
      mortgaged: J.boolean().default(!1),
    },
    `CtpDeedState`,
  ),
  Y_ = Y(
    { tile: J.number().default(-1), from: J.string().default(``), price: J.number().default(0) },
    `CtpBuyoutState`,
  ),
  X_ = Y(
    {
      tile: J.number().default(-1),
      bid: J.number().default(0),
      leader: J.string().default(``),
      endsAt: J.number().default(0),
      out: J.string().default(``),
    },
    `CtpAuctionState`,
  );
Y(
  {
    ...Q(q_),
    deeds: J.array(J_),
    phase: J.string().default(`awaitRoll`),
    turnSeat: J.string().default(``),
    actorSeat: J.string().default(``),
    dice1: J.number().default(0),
    dice2: J.number().default(0),
    rollAgain: J.boolean().default(!1),
    offerTile: J.number().default(-1),
    rentTile: J.number().default(-1),
    rentTo: J.string().default(``),
    rentAmount: J.number().default(0),
    debtSeat: J.string().default(``),
    debtTo: J.string().default(``),
    debtAmount: J.number().default(0),
    round: J.number().default(0),
    endsAt: J.number().default(0),
    turnSeconds: J.number().default(30),
    endMode: J.string().default(`time`),
    limitMinutes: J.number().default(30),
    limitRounds: J.number().default(20),
    startingCash: J.number().default(1500),
    auctions: J.boolean().default(!0),
    buildRule: J.string().default(`landing`),
    buyout: J.boolean().default(!1),
    trades: J.boolean().default(!0),
    upgradeTile: J.number().default(-1),
    buyoutOffer: J.ref(Y_),
    auction: J.ref(X_),
    composingSeat: J.string().default(``),
    trade: J.string().default(``),
    secondsLeft: J.number().default(-1),
    chanceCount: J.number().default(R_(`chance`).length),
    chestCount: J.number().default(R_(`chest`).length),
    cardDeck: J.string().default(``),
    cardId: J.number().default(-1),
    cardOpen: J.boolean().default(!1),
    festivalGroup: J.string().default(``),
    festivalSeat: J.string().default(``),
    winner: J.string().default(``),
    endReason: J.string().default(``),
    game: J.number().default(0),
    lastAction: J.string().default(``),
    stepSeq: J.number().default(0),
    stepEvents: J.string().default(`[]`),
    bots: J.array(`string`),
    botSeats: J.map(q_),
  },
  `CtpState`,
);
var Z_ = Y({ ...Z() }, `KhPlayerState`),
  Q_ = Y(
    {
      name: J.string().default(``),
      cards: J.number().default(0),
      devCards: J.number().default(0),
      knights: J.number().default(0),
      roadLength: J.number().default(0),
      points: J.number().default(0),
      gone: J.boolean().default(!1),
      bot: J.boolean().default(!1),
    },
    `KhSeatState`,
  );
Y(
  {
    ...Q(Z_),
    bots: J.array(`string`),
    seats: J.map(Q_),
    seatOrder: J.string().default(``),
    board: J.string().default(``),
    vertices: J.string().default(`[]`),
    edges: J.string().default(`[]`),
    robber: J.number().default(-1),
    phase: J.string().default(`setup`),
    turnSeat: J.string().default(``),
    actorSeats: J.string().default(``),
    setupSettlement: J.number().default(-1),
    owed: J.string().default(`{}`),
    victims: J.string().default(``),
    freeRoads: J.number().default(0),
    devPlayed: J.boolean().default(!1),
    dice1: J.number().default(0),
    dice2: J.number().default(0),
    round: J.number().default(0),
    turnNumber: J.number().default(0),
    longestRoad: J.string().default(``),
    largestArmy: J.string().default(``),
    devDeck: J.number().default(25),
    trade: J.string().default(``),
    bank: J.string().default(`{}`),
    turnSeconds: J.number().default(60),
    victoryPoints: J.number().default(10),
    look: J.string().default(`classic`),
    secondsLeft: J.number().default(-1),
    winner: J.string().default(``),
    endReason: J.string().default(``),
    game: J.number().default(0),
    lastAction: J.string().default(``),
    stepSeq: J.number().default(0),
    stepEvents: J.string().default(`[]`),
  },
  `KhState`,
);
var $_ = Y({ ...Z() }, `LoanTrieuPlayerState`),
  ev = Y(
    { id: J.number(), kind: J.string(), suit: J.string(), rank: J.number() },
    `LoanTrieuCardState`,
  ),
  tv = Y(
    {
      seat: J.string(),
      name: J.string().default(``),
      bot: J.boolean().default(!1),
      role: J.string().default(``),
      character: J.string().default(``),
      favour: J.number().default(0),
      maxFavour: J.number().default(0),
      cards: J.number().default(0),
      alive: J.boolean().default(!0),
      left: J.boolean().default(!1),
      gear: J.array(ev),
    },
    `LoanTrieuSeatState`,
  );
Y(
  {
    ...Q($_),
    turnSeconds: J.number().default(45),
    mode: J.string().default(`full`),
    bots: J.array(`string`),
    phase: J.string().default(``),
    table: J.array(tv),
    turnSeat: J.string().default(``),
    hacToiUsed: J.number().default(0),
    skillUsed: J.boolean().default(!1),
    crown: J.string().default(``),
    escortFor: J.string().default(``),
    escortUsed: J.boolean().default(!1),
    mirrorUsed: J.boolean().default(!1),
    pendingKind: J.string().default(``),
    pendingFrom: J.string().default(``),
    checkCause: J.string().default(``),
    saveNeed: J.number().default(0),
    waiting: J.array(`string`),
    store: J.array(ev),
    deckCount: J.number().default(0),
    discardTop: J.string().default(``),
    stepSeq: J.number().default(0),
    stepEvents: J.string().default(`[]`),
    winnerTeam: J.string().default(``),
    turnCount: J.number().default(0),
    game: J.number().default(0),
    revision: J.number().default(0),
    secondsLeft: J.number().default(-1),
    lastAction: J.string().default(``),
  },
  `LoanTrieuState`,
);
var nv = () => ({
    ticketColor: J.string().default(``),
    markedCount: J.number().default(0),
    charmCount: J.number().default(0),
    cho: J.boolean().default(!1),
    choNumber: J.number().default(0),
    choCalled: J.boolean().default(!1),
    out: J.boolean().default(!1),
    stunned: J.boolean().default(!1),
    kinh: J.boolean().default(!1),
    done: J.boolean().default(!1),
    winner: J.boolean().default(!1),
  }),
  rv = Y({ ...Z(), ...nv() }, `LoToPlayerState`),
  iv = Y({ seat: J.string().default(``), name: J.string().default(``), ...nv() }, `LoToBotState`);
Y(
  {
    ...Q(rv),
    charms: J.boolean().default(!0),
    bots: J.array(`string`),
    botTable: J.array(iv),
    order: J.string().default(``),
    phase: J.string().default(`shuffle`),
    decided: J.boolean().default(!1),
    turn: J.number().default(0),
    caller: J.string().default(``),
    numberSet: J.number().default(60),
    bagCount: J.number().default(0),
    effects: J.string().default(`[]`),
    recentCharms: J.string().default(`[]`),
    bagShaking: J.boolean().default(!1),
    grabOpen: J.boolean().default(!1),
    grabGrid: J.string().default(`[]`),
    secondsLeft: J.number().default(-1),
    phaseSeq: J.number().default(0),
    stepSeq: J.number().default(0),
    stepEvents: J.string().default(`[]`),
    endReason: J.string().default(``),
    endReveal: J.string().default(`[]`),
    endSummary: J.string().default(``),
    game: J.number().default(0),
  },
  `LoToState`,
);
var av = Y(
    {
      seq: J.number(),
      kind: J.string(),
      seat: J.string(),
      target: J.string().default(``),
      move: J.string().default(``),
      role: J.string().default(``),
      amount: J.number().default(0),
      truthful: J.boolean().default(!1),
    },
    `DaoChinhEventState`,
  ),
  ov = Y(
    {
      ...Z(),
      coins: J.number().default(0),
      influence: J.number().default(0),
      lost: J.array(`string`),
      alive: J.boolean().default(!0),
    },
    `DaoChinhPlayerState`,
  );
Y(
  {
    ...Q(ov),
    bots: J.array(`string`),
    botPlayers: J.map(ov),
    phase: J.string().default(`turn`),
    currentPlayer: J.string().default(``),
    move: J.string().default(``),
    target: J.string().default(``),
    claim: J.string().default(``),
    blocker: J.string().default(``),
    blockRole: J.string().default(``),
    waiting: J.array(`string`),
    passed: J.array(`string`),
    loser: J.string().default(``),
    deckCount: J.number().default(0),
    events: J.array(av),
    eventSeq: J.number().default(0),
    winner: J.string().default(``),
    endReason: J.string().default(``),
    game: J.number().default(0),
    revision: J.number().default(0),
    turnSeconds: J.number().default(45),
    reactSeconds: J.number().default(15),
    secondsLeft: J.number().default(-1),
    secondsTotal: J.number().default(0),
    lastAction: J.string().default(``),
  },
  `DaoChinhState`,
);
function sv(e) {
  let { seats: t, deck: n } = e,
    r = (e) => wl(e, n),
    i = yl.flatMap((e) => r(e)),
    a = new Map(t.map((e) => [e, new Map()])),
    o = !0,
    s = (e, t, n) => {
      let r = a.get(e);
      r && !r.has(t) && (r.set(t, n), (o = !0));
    },
    c = (e, t) => a.get(e)?.get(t);
  for (let [t, n] of Object.entries(e.hands))
    if (a.has(t)) for (let e of i) s(t, e.id, n.includes(e.id));
  for (let { seat: t, card: n } of e.known) s(t, n, !0);
  let l = new Set(e.open ?? []);
  for (let e of l) for (let n of t) s(n, e, !1);
  let u = [];
  for (let t of e.suggestions) {
    let e = Tl(t.guess);
    for (let n of t.passed) for (let t of e) s(n, t, !1);
    t.shownBy && u.push({ seat: t.shownBy, cards: e });
  }
  for (let n = 0; o && n < 64; n++) {
    o = !1;
    for (let e of i) {
      let n = t.find((t) => c(t, e.id) === !0);
      if (n) for (let r of t) r !== n && s(r, e.id, !1);
    }
    for (let e of u) {
      if (e.cards.some((t) => c(e.seat, t) === !0)) continue;
      let t = e.cards.filter((t) => c(e.seat, t) !== !1);
      t.length === 1 && s(e.seat, t[0], !0);
    }
    for (let n of t) {
      let t = e.handSizes[n] ?? 0,
        r = a.get(n),
        o = i.filter((e) => r.get(e.id) === !0).length,
        c = i.filter((e) => !r.has(e.id));
      if (o === t) for (let e of c) s(n, e.id, !1);
      else if (o + c.length === t) for (let e of c) s(n, e.id, !0);
    }
    for (let e of yl) {
      let n = r(e),
        i = (e) => t.some((t) => c(t, e) === !0),
        a = (e) => t.every((t) => c(t, e) === !1),
        o = n.find((e) => a(e.id) && !l.has(e.id)),
        u = n.filter((e) => !i(e.id) && !l.has(e.id));
      if (!o && u.length === 1) for (let e of t) s(e, u[0].id, !1);
      if (o)
        for (let e of n) {
          if (e.id === o.id || i(e.id) || l.has(e.id)) continue;
          let n = t.filter((t) => c(t, e.id) !== !1);
          n.length === 1 && s(n[0], e.id, !0);
        }
    }
  }
  let d = {},
    f = new Set();
  for (let e of i) {
    let n = {};
    for (let r of t) {
      let t = c(r, e.id);
      t === !0
        ? ((n[r] = `has`), f.add(e.id))
        : l.has(e.id)
          ? ((n[r] = `no`), f.add(e.id))
          : (n[r] =
              t === !1
                ? `no`
                : u.some(
                      (t) =>
                        t.seat === r &&
                        t.cards.includes(e.id) &&
                        !t.cards.some((e) => c(r, e) === !0),
                    )
                  ? `maybe`
                  : ``);
    }
    d[e.id] = n;
  }
  let p = {};
  for (let e of yl) {
    let n = t.length > 0 && r(e).find((e) => !l.has(e.id) && t.every((t) => d[e.id][t] === `no`));
    n && (p[e] = n.id);
  }
  return { deck: i.map((e) => e.id), marks: d, answer: p, ruledOut: f };
}
var cv = {
  ask: 1700,
  pass: 1e3,
  stop: 1400,
  nobody: 500,
  shown: 1500,
  result: 2500,
  accuse: 5e3,
  botThink: 3e3,
  botThinkSpan: 2e3,
};
function lv(e) {
  let t = cv,
    n = [{ kind: `ask`, seat: e.by, at: 0 }],
    r = t.ask;
  for (let i of e.passed) (n.push({ kind: `pass`, seat: i, at: r }), (r += t.pass));
  if (e.shownBy) {
    n.push({ kind: `stop`, seat: e.shownBy, at: r });
    let i = r + t.stop;
    return (
      n.push({ kind: `shown`, seat: e.shownBy, at: i }),
      { steps: n, chainMs: i, totalMs: i + t.shown + t.result }
    );
  }
  n.push({ kind: `nobody`, seat: e.by, at: r });
  let i = r + t.nobody;
  return { steps: n, chainMs: i, totalMs: i + t.result };
}
function uv(e, t, n) {
  return e === `intro` ? 25 : e === `show` || t ? 20 : n;
}
var dv = Y({ ...Z() }, `HoSoMatPlayerState`),
  fv = Y(
    {
      seat: J.string(),
      name: J.string().default(``),
      bot: J.boolean().default(!1),
      cards: J.number().default(0),
      accused: J.boolean().default(!1),
      left: J.boolean().default(!1),
      revealed: J.array(`string`),
    },
    `HoSoMatSeatState`,
  ),
  pv = Y(
    {
      kind: J.string().default(`suggest`),
      by: J.string(),
      suspect: J.string(),
      place: J.string(),
      weapon: J.string(),
      passed: J.array(`string`),
      shownBy: J.string().default(``),
      right: J.boolean().default(!1),
    },
    `HoSoMatEntryState`,
  );
Y(
  {
    ...Q(dv),
    turnSeconds: J.number().default(45),
    bots: J.array(`string`),
    phase: J.string().default(``),
    table: J.array(fv),
    currentSeat: J.string().default(``),
    responder: J.string().default(``),
    introReady: J.array(`string`),
    activity: J.string().default(``),
    suggested: J.boolean().default(!1),
    history: J.array(pv),
    cards: J.array(`string`),
    open: J.array(`string`),
    winner: J.string().default(``),
    answerSuspect: J.string().default(``),
    answerPlace: J.string().default(``),
    answerWeapon: J.string().default(``),
    turnCount: J.number().default(0),
    game: J.number().default(0),
    revision: J.number().default(0),
    secondsLeft: J.number().default(-1),
    lastAction: J.string().default(``),
  },
  `HoSoMatState`,
);
var mv = Y({ a: J.number(), b: J.number() }, `DominoTileState`);
Y(
  {
    ...Q(
      Y(
        {
          ...Z(),
          tileCount: J.number().default(0),
          score: J.number().default(0),
          revealed: J.array(mv),
        },
        `DominoPlayerState`,
      ),
    ),
    chain: J.array(mv),
    openerIndex: J.number().default(0),
    currentPlayer: J.string().default(``),
    phase: J.string().default(`turn`),
    mustOpen: J.string().default(``),
    handNumber: J.number().default(0),
    handWinner: J.string().default(``),
    handPoints: J.number().default(0),
    targetScore: J.number().default(100),
    winner: J.string().default(``),
    endReason: J.string().default(``),
    stockCount: J.number().default(0),
    game: J.number().default(0),
    revision: J.number().default(0),
    turnSeconds: J.number().default(30),
    secondsLeft: J.number().default(-1),
    lastAction: J.string().default(``),
  },
  `DominoState`,
);
var hv = Y(
    {
      ...Z(),
      inGame: J.boolean().default(!1),
      alive: J.boolean().default(!0),
      revealedRole: J.string().default(``),
      readyToVote: J.boolean().default(!1),
      ballot: J.string().default(``),
      silenced: J.boolean().default(!1),
      winner: J.boolean().default(!1),
    },
    `MaSoiPlayerState`,
  ),
  gv = Y(
    {
      role: J.string().default(``),
      alive: J.boolean().default(!0),
      winner: J.boolean().default(!1),
    },
    `MaSoiEndSeat`,
  );
(Y(
  {
    ...Q(hv),
    roleCounts: J.map(`number`),
    autoRoles: J.boolean().default(va.autoRoles),
    discussSeconds: J.number().default(va.discussSeconds),
    voteSeconds: J.number().default(va.voteSeconds),
    nightSeconds: J.number().default(va.nightSeconds),
    revealRoles: J.string().default(va.revealRoles),
    nightChat: J.boolean().default(va.nightChat),
    chiefRule: J.boolean().default(va.chief),
    game: J.number().default(0),
    phase: J.string().default(`idle`),
    day: J.number().default(0),
    secondsLeft: J.number().default(-1),
    deaths: J.array(`string`),
    hanged: J.string().default(``),
    hunterSeat: J.string().default(``),
    chief: J.string().default(``),
    badgeSeat: J.string().default(``),
    winnerTeam: J.string().default(``),
    endSeats: J.map(gv),
  },
  `MaSoiState`,
),
  Y(
    {
      ...Q(Y(Z(), `OAQPlayerState`)),
      ...a_(),
      turnSeconds: J.number().default($i.turnSeconds),
      quanNon: J.boolean().default($i.quanNon),
      quanValue: J.number().default($i.quanValue),
      cells: J.array(`number`),
      quan: J.array(`boolean`),
      captured: J.array(`number`),
      quanCaptured: J.array(`number`),
      borrowed: J.array(`number`),
      currentPlayer: J.string().default(`S`),
      winner: J.string().default(``),
      endReason: J.string().default(``),
      lastCell: J.number().default(-1),
      lastDirection: J.number().default(1),
      moveCount: J.number().default(0),
      turnSecondsLeft: J.number().default(-1),
    },
    `OAQState`,
  ),
  Y(
    {
      ...Q(
        Y(
          {
            ...Z(),
            chips: J.number().default(0),
            bet: J.number().default(0),
            inHand: J.boolean().default(!1),
            folded: J.boolean().default(!1),
            allIn: J.boolean().default(!1),
            out: J.boolean().default(!1),
            place: J.number().default(0),
            move: J.string().default(``),
            shown: J.array(`string`),
            handName: J.string().default(``),
            best: J.array(`string`),
            won: J.number().default(0),
          },
          `PokerPlayerState`,
        ),
      ),
      startingChips: J.number().default(ns.startingChips),
      blindHands: J.number().default(ns.blindHands),
      turnSeconds: J.number().default(ns.turnSeconds),
      phase: J.string().default(``),
      street: J.string().default(`preflop`),
      handNumber: J.number().default(0),
      level: J.number().default(0),
      smallBlind: J.number().default(0),
      bigBlind: J.number().default(0),
      handsToLevel: J.number().default(0),
      button: J.string().default(``),
      sbSeat: J.string().default(``),
      bbSeat: J.string().default(``),
      turnSeat: J.string().default(``),
      currentBet: J.number().default(0),
      minRaiseTo: J.number().default(0),
      pot: J.number().default(0),
      board: J.array(`string`),
      moveSeq: J.number().default(0),
      moveSeat: J.string().default(``),
      moveKind: J.string().default(``),
      moveAmount: J.number().default(0),
      collectSeq: J.number().default(0),
      resultSeq: J.number().default(0),
      foldWin: J.boolean().default(!1),
      game: J.number().default(0),
      revision: J.number().default(0),
      secondsLeft: J.number().default(-1),
      winner: J.string().default(``),
      endReason: J.string().default(``),
      lastAction: J.string().default(``),
    },
    `PokerState`,
  ),
  Y(
    {
      ...Q(Y({ ...Z(), group: J.string().default(``) }, `PoolPlayerState`)),
      turnSeconds: J.number().default(Ni.turnSeconds),
      aimGuide: J.boolean().default(Ni.aimGuide),
      phase: J.string().default(`idle`),
      turnSeat: J.string().default(``),
      balls: J.string().default(``),
      ballInHand: J.boolean().default(!1),
      isBreak: J.boolean().default(!1),
      lastShot: J.string().default(``),
      shotSeq: J.number().default(0),
      winner: J.string().default(``),
      aimDx: J.number().default(1),
      aimDy: J.number().default(0),
      aimPlaceX: J.number().default(-1),
      aimPlaceY: J.number().default(-1),
      secondsLeft: J.number().default(-1),
    },
    `PoolState`,
  ),
  Y(
    {
      ...Q(
        Y(
          {
            ...Z(),
            hp: J.number().default(20),
            weapon: J.number().default(0),
            cardsLeft: J.number().default(0),
            run: J.string().default(``),
            score: J.number().default(0),
            eventSeq: J.number().default(0),
            lastEvent: J.string().default(``),
            lastAmount: J.number().default(0),
            best: J.number().default(0),
            scored: J.boolean().default(!1),
          },
          `ScoundrelPlayerState`,
        ),
      ),
      winner: J.string().default(``),
      endReason: J.string().default(``),
      game: J.number().default(0),
      revision: J.number().default(0),
      seed: J.number().default(-1),
      daily: J.string().default(``),
    },
    `ScoundrelState`,
  ));
var _v = Y(
  {
    ...Z(),
    cardCount: J.number().default(0),
    passed: J.boolean().default(!1),
    place: J.number().default(0),
    cong: J.boolean().default(!1),
    left: J.boolean().default(!1),
    points: J.number().default(0),
    total: J.number().default(0),
    detail: J.string().default(``),
    shown: J.array(`number`),
  },
  `TienLenPlayerState`,
);
Y(
  {
    ...Q(_v),
    currentPlayer: J.string().default(``),
    departed: J.map(_v),
    arranging: J.boolean().default(!1),
    table: J.array(`number`),
    tableSeat: J.string().default(``),
    playSeq: J.number().default(0),
    playSeat: J.string().default(``),
    played: J.array(`number`),
    passSeq: J.number().default(0),
    passSeat: J.string().default(``),
    chopSeq: J.number().default(0),
    chopSeat: J.string().default(``),
    chopTarget: J.string().default(``),
    chopStake: J.number().default(0),
    roundSeq: J.number().default(0),
    openCard: J.number().default(-1),
    instantWin: J.string().default(``),
    winner: J.string().default(``),
    endReason: J.string().default(``),
    game: J.number().default(0),
    revision: J.number().default(0),
    turnSeconds: J.number().default(20),
    secondsLeft: J.number().default(-1),
    lastAction: J.string().default(``),
  },
  `TienLenState`,
);
var vv = Y({ id: J.number(), rank: J.string(), art: J.string() }, `BaiBipCardState`);
(Y(
  {
    ...Q(
      Y(
        {
          ...Z(),
          cardCount: J.number().default(0),
          wires: J.number().default(0),
          alive: J.boolean().default(!0),
        },
        `BaiBipPlayerState`,
      ),
    ),
    tableRank: J.string().default(``),
    phase: J.string().default(`turn`),
    currentPlayer: J.string().default(``),
    forcedCall: J.boolean().default(!1),
    round: J.number().default(0),
    pileCount: J.number().default(0),
    lastPlaySeat: J.string().default(``),
    lastPlayCount: J.number().default(0),
    playSeq: J.number().default(0),
    callSeq: J.number().default(0),
    callSeat: J.string().default(``),
    callTarget: J.string().default(``),
    revealCards: J.array(vv),
    revealLie: J.boolean().default(!1),
    bombSeat: J.string().default(``),
    cutSeq: J.number().default(0),
    cutSeat: J.string().default(``),
    cutWire: J.number().default(-1),
    exploded: J.boolean().default(!1),
    winner: J.string().default(``),
    endReason: J.string().default(``),
    game: J.number().default(0),
    revision: J.number().default(0),
    turnSeconds: J.number().default(30),
    secondsLeft: J.number().default(-1),
    lastAction: J.string().default(``),
  },
  `BaiBipState`,
),
  Y(
    {
      ...Q(
        Y(
          {
            ...Z(),
            cardCount: J.number().default(0),
            alive: J.boolean().default(!0),
            passed: J.boolean().default(!1),
          },
          `MeoNoPlayerState`,
        ),
      ),
      phase: J.string().default(`turn`),
      currentPlayer: J.string().default(``),
      owed: J.number().default(1),
      clockwise: J.boolean().default(!0),
      pileCount: J.number().default(0),
      bombsLeft: J.number().default(0),
      discardTop: J.string().default(``),
      promptSeat: J.string().default(``),
      attackTarget: J.string().default(``),
      windowOwner: J.string().default(``),
      windowSeq: J.number().default(0),
      stepSeq: J.number().default(0),
      stepEvents: J.string().default(`[]`),
      expansion: J.boolean().default(!1),
      tableSeats: J.string().default(``),
      startingPile: J.number().default(0),
      winner: J.string().default(``),
      endReason: J.string().default(``),
      game: J.number().default(0),
      revision: J.number().default(0),
      secondsLeft: J.number().default(-1),
      lastAction: J.string().default(``),
    },
    `MeoNoState`,
  ));
var yv = Y(
  {
    word: J.string(),
    seat: J.string().default(``),
    byVote: J.boolean().default(!1),
    outSeat: J.string().default(``),
    outReason: J.string().default(``),
    outLivesLeft: J.number().default(0),
    meaning: J.string().default(``),
  },
  `NoiTuWordState`,
);
Y(
  {
    ...Q(
      Y(
        {
          ...Z(),
          alive: J.boolean().default(!0),
          wordsPlayed: J.number().default(0),
          lives: J.number().default(0),
          votesLeft: J.number().default(0),
          outOrder: J.number().default(0),
          outReason: J.string().default(``),
        },
        `NoiTuPlayerState`,
      ),
    ),
    language: J.string().default(`vi`),
    enLinkLetters: J.number().default(1),
    turnSeconds: J.number().default(15),
    blockDeadEnds: J.boolean().default(!1),
    speedUp: J.boolean().default(!0),
    lives: J.number().default(2),
    turnLimit: J.number().default(15),
    phase: J.string().default(`typing`),
    turnOrder: J.array(`string`),
    currentPlayer: J.string().default(``),
    link: J.string().default(``),
    chain: J.array(yv),
    usedCount: J.number().default(0),
    draft: J.string().default(``),
    voteWord: J.string().default(``),
    voteSeat: J.string().default(``),
    votes: J.map(`boolean`),
    wordSeq: J.number().default(0),
    outSeq: J.number().default(0),
    outSeat: J.string().default(``),
    outReason: J.string().default(``),
    outLivesLeft: J.number().default(0),
    verdictSeq: J.number().default(0),
    verdictAccepted: J.boolean().default(!1),
    attemptSeq: J.number().default(0),
    attemptWord: J.string().default(``),
    attemptReason: J.string().default(``),
    winner: J.string().default(``),
    endReason: J.string().default(``),
    game: J.number().default(0),
    revision: J.number().default(0),
    secondsLeft: J.number().default(-1),
    lastAction: J.string().default(``),
  },
  `NoiTuState`,
);
var bv = Y(
    { round: J.number().default(1), seat: J.string(), text: J.string().default(``) },
    `UndercoverClueState`,
  ),
  xv = Y(
    {
      ...Z(),
      alive: J.boolean().default(!0),
      winner: J.boolean().default(!1),
      role: J.string().default(``),
      readyToVote: J.boolean().default(!1),
      hasVoted: J.boolean().default(!1),
      typing: J.boolean().default(!1),
    },
    `UndercoverPlayerState`,
  ),
  Sv = Y(
    {
      role: J.string().default(``),
      alive: J.boolean().default(!0),
      winner: J.boolean().default(!1),
    },
    `UndercoverEndSeat`,
  );
Y(
  {
    ...Q(xv),
    theme: J.string().default(`random`),
    autoRoles: J.boolean().default(!0),
    undercoverCount: J.number().default(1),
    mrWhiteCount: J.number().default(0),
    clueSeconds: J.number().default(20),
    discussSeconds: J.number().default(45),
    voteSeconds: J.number().default(20),
    phase: J.string().default(`reveal`),
    round: J.number().default(0),
    turnOrder: J.array(`string`),
    currentPlayer: J.string().default(``),
    isRunoff: J.boolean().default(!1),
    candidates: J.array(`string`),
    clues: J.array(bv),
    votes: J.map(`string`),
    eliminatedSeat: J.string().default(``),
    whiteGuess: J.string().default(``),
    whiteGuessRight: J.boolean().default(!1),
    winningSide: J.string().default(``),
    civilianWord: J.string().default(``),
    undercoverWord: J.string().default(``),
    verdictSeq: J.number().default(0),
    game: J.number().default(0),
    revision: J.number().default(0),
    secondsLeft: J.number().default(-1),
    lastAction: J.string().default(``),
    endSeats: J.map(Sv),
  },
  `UndercoverState`,
);
var Cv = Y({ id: J.number(), color: J.string().default(``), value: J.string() }, `UnoCardState`),
  wv = Y(
    {
      ...Z(),
      cardCount: J.number().default(0),
      score: J.number().default(0),
      revealed: J.array(Cv),
    },
    `UnoPlayerState`,
  ),
  Tv = Y(
    {
      name: J.string(),
      cardCount: J.number().default(0),
      score: J.number().default(0),
      revealed: J.array(Cv),
    },
    `UnoBotSeatState`,
  );
Y(
  {
    ...Q(wv),
    bots: J.array(`string`),
    botSeats: J.map(Tv),
    topId: J.number().default(-1),
    topColor: J.string().default(``),
    topValue: J.string().default(``),
    color: J.string().default(``),
    direction: J.number().default(1),
    currentPlayer: J.string().default(``),
    drew: J.boolean().default(!1),
    unoExposed: J.string().default(``),
    drawSeq: J.number().default(0),
    drawSeat: J.string().default(``),
    drawCount: J.number().default(0),
    unoSeq: J.number().default(0),
    unoSeat: J.string().default(``),
    pendingDraw: J.number().default(0),
    eventSeq: J.number().default(0),
    eventKind: J.string().default(``),
    eventSeat: J.string().default(``),
    eventTarget: J.string().default(``),
    eventCount: J.number().default(0),
    eventColor: J.string().default(``),
    phase: J.string().default(`turn`),
    round: J.number().default(0),
    targetScore: J.number().default(200),
    stacking: J.boolean().default(!0),
    noActionFinish: J.boolean().default(!0),
    roundWinner: J.string().default(``),
    roundPoints: J.number().default(0),
    playedBy: J.string().default(``),
    stockCount: J.number().default(0),
    discardCount: J.number().default(0),
    winner: J.string().default(``),
    endReason: J.string().default(``),
    game: J.number().default(0),
    revision: J.number().default(0),
    turnSeconds: J.number().default(30),
    secondsLeft: J.number().default(-1),
    lastAction: J.string().default(``),
  },
  `UnoState`,
);
var Ev = Y(
  {
    id: J.number(),
    kind: J.string(),
    seat: J.string().default(``),
    text: J.string().default(``),
    points: J.number().default(0),
  },
  `VeDoanFeedState`,
);
Y(
  {
    ...Q(
      Y(
        {
          ...Z(),
          score: J.number().default(0),
          gained: J.number().default(0),
          guessed: J.boolean().default(!1),
          flagged: J.boolean().default(!1),
          inGame: J.boolean().default(!1),
        },
        `VeDoanPlayerState`,
      ),
    ),
    rounds: J.number().default(2),
    drawSeconds: J.number().default(80),
    hints: J.boolean().default(!0),
    phase: J.string().default(`choose`),
    round: J.number().default(0),
    order: J.array(`string`),
    turn: J.number().default(0),
    drawer: J.string().default(``),
    tier: J.string().default(``),
    hint: J.string().default(``),
    word: J.string().default(``),
    feed: J.array(Ev),
    game: J.number().default(0),
    revision: J.number().default(0),
    secondsLeft: J.number().default(-1),
    lastAction: J.string().default(``),
    endScores: J.map(`number`),
  },
  `VeDoanState`,
);
var Dv = { firstMs: 2e4, everyMs: 2e4, telegraphMs: 2e3, untimedEvery: 8, untimedRamp: 3 },
  Ov = { linesForOne: 3, linesForTwo: 4, cooldownMs: 5e3 },
  kv = {
    1: [D.I1.cells],
    2: [D.I2h.cells, D.I2v.cells],
    3: [D.I3h.cells, D.I3v.cells, D.L3a.cells, D.L3b.cells, D.L3c.cells, D.L3d.cells],
  };
function Av(e, t) {
  let n = yd(t);
  return e >= n ? 3 : e < n / 2 ? 1 : 2;
}
function jv(e, t) {
  if (t === 1 || e.length < 2) return [];
  let n = Math.max(...e.map(({ score: e }) => e)),
    r = e.filter(({ score: e }) => e === n);
  return r.length === e.length ? [] : r.map(({ key: e }) => e);
}
Array.from({ length: 8 }, (e, t) => t);
function Mv(e) {
  let t = yd(e),
    n = (t) => t + Dv.telegraphMs < e,
    r = [];
  for (let e = Dv.firstMs; e < t && n(e); e += Dv.everyMs) r.push(e);
  for (let e = Math.max(t, Dv.firstMs); n(e); e += ld.everyMs) r.push(e);
  return r;
}
function Nv(e) {
  return e.boardCleared || e.lines >= Ov.linesForTwo ? 2 : +(e.lines >= Ov.linesForOne);
}
var Pv = {
  firstMs: 35e3,
  everyMs: 45e3,
  shiftMs: 5e3,
  lifeMs: 15e3,
  untimedEvery: 15,
  untimedLife: 5,
};
function Fv(e, t) {
  return e > 0 || t > 1;
}
var Iv = { draws: 24, smallDraws: 24, clearShare: 1 / 3 },
  Lv = (e) => {
    let t = 0,
      n = 0;
    for (let r of e) r < 32 ? (t |= 1 << r) : (n |= 1 << (r - 32));
    return [t, n];
  },
  Rv = Array.from({ length: 8 }, (e, t) => [
    Lv(Array.from({ length: 8 }, (e, n) => t * 8 + n)),
    Lv(Array.from({ length: 8 }, (e, n) => n * 8 + t)),
  ]).flat(),
  zv = Object.fromEntries(
    id.map((e) => {
      let { cells: t } = D[e],
        n = Math.max(...t.map(([e]) => e)) + 1,
        r = Math.max(...t.map(([, e]) => e)) + 1,
        i = [];
      for (let e = 0; e + n <= 8; e++)
        for (let n = 0; n + r <= 8; n++) i.push(Lv(t.map(([t, r]) => (e + t) * 8 + n + r)));
      return [e, i];
    }),
  );
function Bv(e, t) {
  let n = e[0] | t[0],
    r = e[1] | t[1],
    i = 0,
    a = 0;
  for (let e of Rv) (n & e[0]) === e[0] && (r & e[1]) === e[1] && ((i |= e[0]), (a |= e[1]));
  return { board: [n & ~i, r & ~a], cleared: i !== 0 || a !== 0 };
}
var Vv = (e, t) => (e[0] & t[0]) === 0 && (e[1] & t[1]) === 0;
function Hv(e, t) {
  return t.length <= 1
    ? t.every((t) => zv[t].some((t) => Vv(e, t)))
    : t.some((n, r) => {
        if (t.indexOf(n) !== r) return !1;
        let i = t.filter((e, t) => t !== r);
        return zv[n].some((t) => Vv(e, t) && Hv(Bv(e, t).board, i));
      });
}
var Uv = (e, t) => t.some((t) => zv[t].some((t) => Vv(e, t) && Bv(e, t).cleared)),
  Wv = (e) => {
    let t = [];
    return (
      e.forEach((e, n) => {
        e !== 0 && t.push(n);
      }),
      Lv(t)
    );
  };
function Gv(e, t, n) {
  let r = Wv(n),
    i = Td(e, t, -1)() < Iv.clearShare,
    a = null;
  for (let n = 0; n < Iv.draws + Iv.smallDraws; n++) {
    let o = n >= Iv.draws;
    if (o && a) break;
    let s = kd(Td(e, t, n), o);
    if (s && Hv(r, s)) {
      if (!i || Uv(r, s)) return s;
      a ??= s;
    }
  }
  return a ?? [`I1`, `I1`, `I1`];
}
var Kv = () => ({
    fromPlace: 0,
    fromClear: 0,
    fromBoard: 0,
    fromGold: 0,
    fromSprint: 0,
    lost: 0,
    bigClear: 0,
    boardClears: 0,
    stones: 0,
  }),
  qv = () => Array(64).fill(0);
function Jv(e) {
  return {
    board: qv(),
    tray: [...Ad(e, 0)],
    trayIndex: 0,
    score: 0,
    lines: 0,
    streak: 0,
    misses: 0,
    bestStreak: 0,
    bursts: 0,
    placements: 0,
    status: `playing`,
    stunnedUntil: 0,
    incoming: [],
    golds: 0,
    tally: Kv(),
  };
}
function Yv(e) {
  return new Set(e.incoming.flatMap((e) => e.cells));
}
function Xv(e) {
  let t = Yv(e);
  return e.tray.every((n) => n === null || !md(e.board, n, t));
}
function Zv(e, t, n) {
  (e.trayIndex++,
    (e.tray = t.kindTrays ? Gv(t.seed, e.trayIndex, e.board) : Ad(t.seed, e.trayIndex)),
    n.push({ kind: `refill`, trayIndex: e.trayIndex }));
}
function Qv(e, t, n) {
  if (e.status === `over`) return { ok: !1, reason: `RUN_OVER` };
  if (e.status === `stunned` && n.now < e.stunnedUntil) return { ok: !1, reason: `STUNNED` };
  let r = Number.isInteger(t.slot) && t.slot >= 0 && t.slot < 3 ? e.tray[t.slot] : null;
  if (!r) return { ok: !1, reason: `BAD_SLOT` };
  let i = new Set();
  for (let [e, n] of D[r].cells) {
    let r = t.row + e,
      a = t.col + n;
    r < 8 && a < 8 && i.add(r * 8 + a);
  }
  let a = e.incoming.filter((e) => e.cells.some((e) => i.has(e)));
  if (!a.every((e) => e.markedAt !== void 0 && n.now - e.markedAt <= 400))
    return { ok: !1, reason: `CELL_LOCKED` };
  if (!pd(e.board, r, t.row, t.col)) return { ok: !1, reason: `NO_FIT` };
  let o = a.length
      ? e.incoming
          .map((e) => ({ ...e, cells: e.cells.filter((e) => !i.has(e)) }))
          .filter((e) => e.cells.length)
      : [...e.incoming],
    s = {
      ...e,
      tray: [...e.tray],
      status: `playing`,
      stunnedUntil: 0,
      incoming: o,
      tally: { ...e.tally },
    },
    c = [{ kind: `place`, slot: t.slot, piece: r, row: t.row, col: t.col }],
    l = hd(e.board, r, t.row, t.col),
    u = l.rows.length + l.cols.length,
    d = gd(e, u > 0),
    f = vd({
      cells: D[r].cells.length,
      lines: u,
      streak: d.streak,
      boardCleared: l.boardCleared,
      sprint: n.sprint === !0,
    });
  ((s.board = l.board),
    (s.streak = d.streak),
    (s.misses = d.misses),
    (s.bestStreak = Math.max(e.bestStreak, d.streak)),
    (s.lines += u),
    (s.score += f.total),
    s.placements++,
    u &&
      c.push({
        kind: `clear`,
        rows: l.rows,
        cols: l.cols,
        multiplier: _d(d.streak),
        points: f.clear,
      }));
  let p = 0;
  (n.gold !== void 0 &&
    (l.rows.includes(Math.floor(n.gold / 8)) || l.cols.includes(n.gold % 8)) &&
    ((p = od.gold * (n.sprint ? ld.factor : 1)),
    (s.score += p),
    s.golds++,
    c.push({ kind: `gold`, cell: n.gold, points: p })),
    l.boardCleared && c.push({ kind: `boardClear`, points: f.bonus }));
  let m = s.tally;
  return (
    (m.fromPlace += f.cells),
    (m.fromClear += f.clear),
    (m.fromBoard += f.bonus),
    (m.fromGold += p),
    n.sprint && (m.fromSprint += f.total + p - (f.total + p) / ld.factor),
    (m.bigClear = Math.max(m.bigClear, u)),
    l.boardCleared && m.boardClears++,
    (s.tray[t.slot] = null),
    ey(s, (e) => `landsAfter` in e && e.landsAfter <= s.placements, c),
    s.tray.every((e) => e === null) && Zv(s, n, c),
    $v(s, n, c),
    { ok: !0, next: s, events: c, points: f.total + p }
  );
}
function $v(e, t, n) {
  if (!Xv(e)) return;
  if (t.mode === `untimed`) {
    ((e.status = `over`), n.push({ kind: `over` }));
    return;
  }
  let r = bd(e.score);
  ((e.score -= r),
    (e.tally = { ...e.tally, lost: e.tally.lost + r }),
    (e.board = qv()),
    (e.incoming = []),
    (e.streak = 0),
    (e.misses = 0),
    e.bursts++,
    (e.status = `stunned`),
    (e.stunnedUntil = t.now + cd.stunMs),
    n.push({ kind: `burst`, lost: r }),
    Zv(e, t, n));
}
function ey(e, t, n) {
  let r = e.incoming.filter(t);
  if (!r.length) return;
  e.incoming = e.incoming.filter((e) => !t(e));
  let i = [...e.board],
    a = r.flatMap((e) => e.cells);
  for (let e of a) i[e] = 8;
  let o = Array.from({ length: 8 }, (e, t) => t),
    s = o.filter((e) => o.every((t) => i[e * 8 + t] !== 0)),
    c = o.filter((e) => o.every((t) => i[t * 8 + e] !== 0));
  for (let e of s) for (let t of o) i[e * 8 + t] = 0;
  for (let e of c) for (let t of o) i[t * 8 + e] = 0;
  ((e.board = i),
    (e.tally = { ...e.tally, stones: e.tally.stones + r.length }),
    n.push({ kind: `land`, cells: a, rows: s, cols: c }));
}
var ty = Y(
    {
      ...Z(),
      board: J.string().default(`0`.repeat(64)),
      locked: J.string().default(`0`.repeat(64)),
      aimed: J.string().default(`0`.repeat(64)),
      score: J.number().default(0),
      lines: J.number().default(0),
      streak: J.number().default(0),
      status: J.string().default(``),
      best: J.number().default(0),
      personalBest: J.number().default(-1),
      placements: J.number().default(0),
      eventSeq: J.number().default(0),
      lastEvent: J.string().default(``),
      lastAmount: J.number().default(0),
      landSeq: J.number().default(0),
      landed: J.string().default(`0`.repeat(64)),
      landRows: J.string().default(`0`.repeat(8)),
      landCols: J.string().default(`0`.repeat(8)),
      attackSeq: J.number().default(0),
      bestStreak: J.number().default(0),
      bursts: J.number().default(0),
    },
    `BtPlayerState`,
  ),
  ny = Y(
    {
      seat: J.string().default(``),
      rank: J.number().default(0),
      score: J.number().default(0),
      lines: J.number().default(0),
      bestStreak: J.number().default(0),
      bursts: J.number().default(0),
      golds: J.number().default(0),
      left: J.boolean().default(!1),
      placements: J.number().default(0),
      fromPlace: J.number().default(0),
      fromClear: J.number().default(0),
      fromBoard: J.number().default(0),
      fromGold: J.number().default(0),
      fromSprint: J.number().default(0),
      lost: J.number().default(0),
      bigClear: J.number().default(0),
      boardClears: J.number().default(0),
      stones: J.number().default(0),
      sent: J.number().default(0),
      personalBest: J.number().default(-1),
      newBest: J.boolean().default(!1),
    },
    `BtStanding`,
  );
Y(
  {
    ...Q(ty),
    duration: J.number().default(Nd.duration),
    aimLeader: J.boolean().default(Nd.aimLeader),
    comboAttack: J.boolean().default(Nd.comboAttack),
    gold: J.boolean().default(Nd.gold),
    sprint: J.boolean().default(!1),
    goldCell: J.number().default(-1),
    goldLeft: J.number().default(0),
    goldSeq: J.number().default(0),
    goldTakenBy: J.string().default(``),
    countdown: J.number().default(0),
    secondsLeft: J.number().default(-1),
    game: J.number().default(0),
    daily: J.string().default(``),
    dailyAttempt: J.number().default(0),
    winner: J.string().default(``),
    endReason: J.string().default(``),
    standings: J.array(ny),
  },
  `BtState`,
);
export {
  Mg as $,
  Aa as $a,
  ws as $i,
  Bl as $n,
  ni as $o,
  Ec as $r,
  Je as $s,
  Uu as $t,
  D_ as A,
  Qa as Aa,
  Rs as Ai,
  mu as An,
  na as Ao,
  Wc as Ar,
  bn as As,
  Bd as At,
  kg as B,
  lo as Ba,
  fs as Bi,
  hu as Bn,
  Ui as Bo,
  Fc as Br,
  ot as Bs,
  cd as Bt,
  C_ as C,
  Oo as Ca,
  Ks as Ci,
  bu as Cn,
  ga as Co,
  el as Cr,
  ir as Cs,
  $d as Ct,
  v_ as D,
  So as Da,
  Us as Di,
  tu as Dn,
  Yi as Do,
  nl as Dr,
  xn as Ds,
  O as Dt,
  M_ as E,
  Co as Ea,
  Bs as Ei,
  Tu as En,
  Qi as Eo,
  Gc as Er,
  Ut as Es,
  qd as Et,
  E_ as F,
  ho as Fa,
  Ms as Fi,
  Jl as Fn,
  Vi as Fo,
  rl as Fr,
  Tt as Fs,
  Rd as Ft,
  jg as G,
  Xa as Ga,
  _s as Gi,
  iu as Gn,
  li as Go,
  Ic as Gr,
  dt as Gs,
  sd as Gt,
  Gg as H,
  fo as Ha,
  ls as Hi,
  cu as Hn,
  ji as Ho,
  jc as Hr,
  at as Hs,
  ud as Ht,
  T_ as I,
  ro as Ia,
  js as Ii,
  du as In,
  Bi as Io,
  Xc as Ir,
  Ft as Is,
  Fd as It,
  zg as J,
  Va as Ja,
  os as Ji,
  Ul as Jn,
  T as Jo,
  kc as Jr,
  xt as Js,
  _d as Jt,
  r_ as K,
  qa as Ka,
  ss as Ki,
  lu as Kn,
  ci as Ko,
  Lc as Kr,
  St as Ks,
  md as Kt,
  w_ as L,
  io as La,
  bs as Li,
  Xl as Ln,
  zi as Lo,
  Zc as Lr,
  pt as Ls,
  Md as Lt,
  O_ as M,
  to as Ma,
  Fs as Mi,
  eu as Mn,
  Hi as Mo,
  il as Mr,
  Hn as Ms,
  Ud as Mt,
  A_ as N,
  $a as Na,
  Ps as Ni,
  _u as Nn,
  Ai as No,
  Qc as Nr,
  Un as Ns,
  zd as Nt,
  P_ as O,
  go as Oa,
  qs as Oi,
  ru as On,
  Xi as Oo,
  Uc as Or,
  x as Os,
  Ld as Ot,
  j_ as P,
  Za as Pa,
  Ls as Pi,
  ql as Pn,
  Mi as Po,
  $c as Pr,
  It as Ps,
  Wd as Pt,
  Ug as Q,
  ka as Qa,
  ms as Qi,
  Vl as Qn,
  ii as Qo,
  Sc as Qr,
  Ze as Qs,
  D as Qt,
  d_ as R,
  no as Ra,
  ps as Ri,
  Yl as Rn,
  Gi as Ro,
  zc as Rr,
  st as Rs,
  Id as Rt,
  z_ as S,
  Io as Sa,
  ac as Si,
  xu as Sn,
  wa as So,
  cl as Sr,
  ar as Ss,
  Qd as St,
  k_ as T,
  yo as Ta,
  Gs as Ti,
  wu as Tn,
  ta as To,
  Jc as Tr,
  Kn as Ts,
  Yd as Tt,
  c_ as U,
  po as Ua,
  us as Ui,
  gu as Un,
  oi as Uo,
  Mc as Ur,
  ut as Us,
  od as Ut,
  Ag as V,
  co as Va,
  xs as Vi,
  ou as Vn,
  qi as Vo,
  Vc as Vr,
  lt as Vs,
  dd as Vt,
  Fg as W,
  mo as Wa,
  hs as Wi,
  Zl as Wn,
  hi as Wo,
  Nc as Wr,
  ft as Ws,
  ld as Wt,
  Rg as X,
  Ga as Xa,
  vs as Xi,
  Gl as Xn,
  ki as Xo,
  Dc as Xr,
  yt as Xs,
  xd as Xt,
  Vg as Y,
  Ha as Ya,
  gs as Yi,
  Wl as Yn,
  wi as Yo,
  Oc as Yr,
  _t as Ys,
  hd as Yt,
  Lg as Z,
  Na as Za,
  Cs as Zi,
  Kl as Zn,
  ei as Zo,
  xc as Zr,
  bt as Zs,
  td as Zt,
  V_ as _,
  Mo as _a,
  p as _c,
  sc as _i,
  Su as _n,
  ua as _o,
  wl as _r,
  hr as _s,
  u_ as _t,
  Fv as a,
  $o as aa,
  $e as ac,
  hc as ai,
  $u as an,
  Oa as ao,
  Il as ar,
  wr as as,
  s_ as at,
  H_ as b,
  Po as ba,
  f as bc,
  ic as bi,
  Eu as bn,
  xa as bo,
  kl as br,
  Yn as bs,
  Zd as bt,
  kv as c,
  qo as ca,
  Se as cc,
  yc as ci,
  Vu as cn,
  va as co,
  yl as cr,
  Zr as cs,
  Ig as ct,
  Mv as d,
  Wo as da,
  me as dc,
  rc as di,
  Ou as dn,
  Ca as do,
  hl as dr,
  vr as ds,
  Qg as dt,
  ns as ea,
  qe as ec,
  Tc as ei,
  Ku as en,
  ja as eo,
  zl as er,
  ti as es,
  Hg as et,
  Av as f,
  Lo as fa,
  re as fc,
  Ys as fi,
  Au as fn,
  fa as fo,
  ml as fr,
  cr as fs,
  Og as ft,
  sv as g,
  Ro as ga,
  ne as gc,
  cc as gi,
  ju as gn,
  oa as go,
  Sl as gr,
  dr as gs,
  qg as gt,
  lv as h,
  jo as ha,
  h as hc,
  tc as hi,
  Du as hn,
  ca as ho,
  Ol as hr,
  lr as hs,
  Kg as ht,
  Pv as i,
  Zo as ia,
  nt as ic,
  mc as ii,
  Yu as in,
  La as io,
  Ml as ir,
  Hr as is,
  Dg as it,
  N_ as j,
  eo as ja,
  zs as ji,
  $l as jn,
  Ni as jo,
  Yc as jr,
  Wn as js,
  Vd as jt,
  __ as k,
  _o as ka,
  Is as ki,
  fu as kn,
  Zi as ko,
  Kc as kr,
  Kt as ks,
  Hd as kt,
  jv as l,
  Jo as la,
  We as lc,
  ec as li,
  Bu as ln,
  la as lo,
  bl as lr,
  _r as ls,
  e_ as lt,
  uv as m,
  Ao as ma,
  g as mc,
  Qs as mi,
  Iu as mn,
  sa as mo,
  jl as mr,
  ur as ms,
  Wg as mt,
  Kv as n,
  is as na,
  Ye as nc,
  dc as ni,
  Qu as nn,
  Da as no,
  Nl as nr,
  xr as ns,
  Ng as nt,
  Ov as o,
  ts as oa,
  rt as oc,
  pc as oi,
  Ju as on,
  Pa as oo,
  fl as or,
  Vr as os,
  Bg as ot,
  cv as p,
  Vo as pa,
  te as pc,
  $s as pi,
  Fu as pn,
  aa as po,
  _l as pr,
  mr as ps,
  Pg as pt,
  l_ as q,
  Ba as qa,
  cs as qi,
  uu as qn,
  pi as qo,
  Rc as qr,
  ht as qs,
  pd as qt,
  Qv as r,
  Xo as ra,
  tt as rc,
  fc as ri,
  qu as rn,
  Ma as ro,
  Ll as rr,
  Tr as rs,
  $g as rt,
  Dv as s,
  Go as sa,
  et as sc,
  gc as si,
  Hu as sn,
  Ra as so,
  Cl as sr,
  Yr as ss,
  i_ as st,
  Jv as t,
  Qo as ta,
  Xe as tc,
  _c as ti,
  Gu as tn,
  Ea as to,
  Hl as tr,
  Lr as ts,
  t_ as tt,
  Nv as u,
  Uo as ua,
  be as uc,
  Zs as ui,
  zu as un,
  da as uo,
  gl as ur,
  yr as us,
  Zg as ut,
  K_ as v,
  No as va,
  d as vc,
  oc as vi,
  Nu as vn,
  pa as vo,
  Tl as vr,
  qn as vs,
  Xg as vt,
  L_ as w,
  ko as wa,
  Ws as wi,
  Mu as wn,
  $i as wo,
  qc as wr,
  or as ws,
  Jd as wt,
  W_ as x,
  Fo as xa,
  Xs as xi,
  yu as xn,
  _a as xo,
  ul as xr,
  tr as xs,
  Xd as xt,
  U_ as y,
  zo as ya,
  l as yc,
  lc as yi,
  Pu as yn,
  Sa as yo,
  Al as yr,
  Jn as ys,
  o_ as yt,
  f_ as z,
  uo as za,
  ds as zi,
  Ql as zn,
  Ki as zo,
  Pc as zr,
  ct as zs,
  Nd as zt,
};
