import { ds as e, st as t, us as n } from "./dist-BHXiPZMe.js";
import { $t as r, Qt as i, Xt as a, Yt as o, Zt as s } from "./gameCatalog-Bd1Q9Qsu.js";
import { n as c, t as l } from "./useGameSession-BmMjMxGP.js";
import { t as u } from "./react-Cvdyeg_0.js";
import { t as d } from "./jsx-runtime-NZYk81nU.js";
import { n as ee } from "./artPacks-D-YXwl1A.js";
import { i as f, n as p, t as te } from "./matchResult-htm9Q0XS.js";
import { b as ne } from "./daoChinhArt-BWktG53T.js";
import { t as re } from "./native-D6ze-CHf.js";
import { n as ie } from "./Modal-D1yP-8ds.js";
import { en as m, tt as ae } from "./index-CZ_B3WAM.js";
import { t as h } from "./phaser.esm-CTbIuaw5.js";
import { t as oe } from "./PhaserCanvas-Kxp5X29a.js";
import { t as g } from "./fonts-CL3vIUaA.js";
import { a as _, c as v, i as y, r as se, t as b } from "./boardFx-BKhpmnDw.js";
import { t as ce } from "./useLiveSelection-A0z67N0z.js";
import {
  a as le,
  i as ue,
  n as x,
  o as de,
  r as fe,
  s as pe,
  t as me,
} from "./useDuelSounds-n8V0aqVN.js";
var S = u();
function he(e) {
  return e === null ? { variations: [] } : { comment: e, variations: [] };
}
function ge(e, t, n, r, i) {
  let a = { move: e, variations: i };
  return (t && (a.suffix = t), n && (a.nag = n), r !== null && (a.comment = r), a);
}
function _e(...e) {
  let [t, ...n] = e,
    r = t;
  for (let e of n)
    e !== null && ((r.variations = [e, ...e.variations]), (e.variations = []), (r = e));
  return t;
}
function ve(e, t) {
  if (t.marker && t.marker.comment) {
    let e = t.root;
    for (;;) {
      let n = e.variations[0];
      if (!n) {
        e.comment = t.marker.comment;
        break;
      }
      e = n;
    }
  }
  return { headers: e, root: t.root, result: (t.marker && t.marker.result) ?? void 0 };
}
function ye(e, t) {
  function n() {
    this.constructor = e;
  }
  ((n.prototype = t.prototype), (e.prototype = new n()));
}
function C(e, t, n, r) {
  var i = Error.call(this, e);
  return (
    Object.setPrototypeOf && Object.setPrototypeOf(i, C.prototype),
    (i.expected = t),
    (i.found = n),
    (i.location = r),
    (i.name = `SyntaxError`),
    i
  );
}
ye(C, Error);
function w(e, t, n) {
  return ((n ||= ` `), e.length > t ? e : ((t -= e.length), (n += n.repeat(t)), e + n.slice(0, t)));
}
((C.prototype.format = function (e) {
  var t = `Error: ` + this.message;
  if (this.location) {
    for (var n = null, r = 0; r < e.length; r++)
      if (e[r].source === this.location.source) {
        n = e[r].text.split(/\r\n|\n|\r/g);
        break;
      }
    var i = this.location.start,
      a =
        this.location.source && typeof this.location.source.offset == `function`
          ? this.location.source.offset(i)
          : i,
      o = this.location.source + `:` + a.line + `:` + a.column;
    if (n) {
      var s = this.location.end,
        c = w(``, a.line.toString().length, ` `),
        l = n[i.line - 1],
        u = (i.line === s.line ? s.column : l.length + 1) - i.column || 1;
      t +=
        `
 --> ` +
        o +
        `
` +
        c +
        ` |
` +
        a.line +
        ` | ` +
        l +
        `
` +
        c +
        ` | ` +
        w(``, i.column - 1, ` `) +
        w(``, u, `^`);
    } else
      t +=
        `
 at ` + o;
  }
  return t;
}),
  (C.buildMessage = function (e, t) {
    var n = {
      literal: function (e) {
        return `"` + i(e.text) + `"`;
      },
      class: function (e) {
        var t = e.parts.map(function (e) {
          return Array.isArray(e) ? a(e[0]) + `-` + a(e[1]) : a(e);
        });
        return `[` + (e.inverted ? `^` : ``) + t.join(``) + `]`;
      },
      any: function () {
        return `any character`;
      },
      end: function () {
        return `end of input`;
      },
      other: function (e) {
        return e.description;
      },
    };
    function r(e) {
      return e.charCodeAt(0).toString(16).toUpperCase();
    }
    function i(e) {
      return e
        .replace(/\\/g, `\\\\`)
        .replace(/"/g, `\\"`)
        .replace(/\0/g, `\\0`)
        .replace(/\t/g, `\\t`)
        .replace(/\n/g, `\\n`)
        .replace(/\r/g, `\\r`)
        .replace(/[\x00-\x0F]/g, function (e) {
          return `\\x0` + r(e);
        })
        .replace(/[\x10-\x1F\x7F-\x9F]/g, function (e) {
          return `\\x` + r(e);
        });
    }
    function a(e) {
      return e
        .replace(/\\/g, `\\\\`)
        .replace(/\]/g, `\\]`)
        .replace(/\^/g, `\\^`)
        .replace(/-/g, `\\-`)
        .replace(/\0/g, `\\0`)
        .replace(/\t/g, `\\t`)
        .replace(/\n/g, `\\n`)
        .replace(/\r/g, `\\r`)
        .replace(/[\x00-\x0F]/g, function (e) {
          return `\\x0` + r(e);
        })
        .replace(/[\x10-\x1F\x7F-\x9F]/g, function (e) {
          return `\\x` + r(e);
        });
    }
    function o(e) {
      return n[e.type](e);
    }
    function s(e) {
      var t = e.map(o),
        n,
        r;
      if ((t.sort(), t.length > 0)) {
        for (n = 1, r = 1; n < t.length; n++) t[n - 1] !== t[n] && ((t[r] = t[n]), r++);
        t.length = r;
      }
      switch (t.length) {
        case 1:
          return t[0];
        case 2:
          return t[0] + ` or ` + t[1];
        default:
          return t.slice(0, -1).join(`, `) + `, or ` + t[t.length - 1];
      }
    }
    function c(e) {
      return e ? `"` + i(e) + `"` : `end of input`;
    }
    return `Expected ` + s(e) + ` but ` + c(t) + ` found.`;
  }));
function be(e, t) {
  t = t === void 0 ? {} : t;
  var n = {},
    r = t.grammarSource,
    i = { pgn: Qe },
    a = Qe,
    o = `[`,
    s = `"`,
    c = `]`,
    l = `.`,
    u = `O-O-O`,
    d = `O-O`,
    ee = `0-0-0`,
    f = `0-0`,
    p = `$`,
    te = `{`,
    ne = `}`,
    re = `;`,
    ie = `(`,
    m = `)`,
    ae = `1-0`,
    h = `0-1`,
    oe = `1/2-1/2`,
    g = `*`,
    _ = /^[a-zA-Z]/,
    v = /^[^"]/,
    y = /^[0-9]/,
    se = /^[.]/,
    b = /^[a-zA-Z1-8\-=]/,
    ce = /^[+#]/,
    le = /^[!?]/,
    ue = /^[^}]/,
    x = /^[^\r\n]/,
    de = /^[ \t\r\n]/,
    fe = Y(`tag pair`),
    pe = q(`[`, !1),
    me = q(`"`, !1),
    S = q(`]`, !1),
    ye = Y(`tag name`),
    w = J(
      [
        [`a`, `z`],
        [`A`, `Z`],
      ],
      !1,
      !1,
    ),
    be = Y(`tag value`),
    T = J([`"`], !0, !1),
    xe = Y(`move number`),
    E = J([[`0`, `9`]], !1, !1),
    Se = q(`.`, !1),
    D = J([`.`], !1, !1),
    Ce = Y(`standard algebraic notation`),
    we = q(`O-O-O`, !1),
    O = q(`O-O`, !1),
    k = q(`0-0-0`, !1),
    Te = q(`0-0`, !1),
    A = J([[`a`, `z`], [`A`, `Z`], [`1`, `8`], `-`, `=`], !1, !1),
    j = J([`+`, `#`], !1, !1),
    M = Y(`suffix annotation`),
    N = J([`!`, `?`], !1, !1),
    Ee = Y(`NAG`),
    De = q(`$`, !1),
    Oe = Y(`brace comment`),
    P = q(`{`, !1),
    ke = J([`}`], !0, !1),
    Ae = q(`}`, !1),
    je = Y(`rest of line comment`),
    Me = q(`;`, !1),
    Ne = J(
      [
        `\r`,
        `
`,
      ],
      !0,
      !1,
    ),
    Pe = Y(`variation`),
    Fe = q(`(`, !1),
    Ie = q(`)`, !1),
    Le = Y(`game termination marker`),
    Re = q(`1-0`, !1),
    ze = q(`0-1`, !1),
    Be = q(`1/2-1/2`, !1),
    F = q(`*`, !1),
    Ve = Y(`whitespace`),
    He = J(
      [
        ` `,
        `	`,
        `\r`,
        `
`,
      ],
      !1,
      !1,
    ),
    I = function (e, t) {
      return ve(e, t);
    },
    L = function (e) {
      return Object.fromEntries(e);
    },
    Ue = function (e, t) {
      return [e, t];
    },
    R = function (e, t) {
      return { root: e, marker: t };
    },
    z = function (e, t) {
      return _e(he(e), ...t.flat());
    },
    We = function (e, t, n, r, i) {
      return ge(e, t, n, r, i);
    },
    Ge = function (e) {
      return e;
    },
    B = function (e) {
      return e.replace(/[\r\n]+/g, ` `);
    },
    Ke = function (e) {
      return e.trim();
    },
    qe = function (e) {
      return e;
    },
    Je = function (e, t) {
      return { result: e, comment: t };
    },
    V = t.peg$currPos | 0,
    H = [{ line: 1, column: 1 }],
    U = V,
    W = t.peg$maxFailExpected || [],
    G = t.peg$silentFails | 0,
    K;
  if (t.startRule) {
    if (!(t.startRule in i)) throw Error(`Can't start parsing from rule "` + t.startRule + `".`);
    a = i[t.startRule];
  }
  function q(e, t) {
    return { type: `literal`, text: e, ignoreCase: t };
  }
  function J(e, t, n) {
    return { type: `class`, parts: e, inverted: t, ignoreCase: n };
  }
  function Ye() {
    return { type: `end` };
  }
  function Y(e) {
    return { type: `other`, description: e };
  }
  function Xe(t) {
    var n = H[t],
      r;
    if (n) return n;
    if (t >= H.length) r = H.length - 1;
    else for (r = t; !H[--r];);
    for (n = H[r], n = { line: n.line, column: n.column }; r < t;)
      (e.charCodeAt(r) === 10 ? (n.line++, (n.column = 1)) : n.column++, r++);
    return ((H[t] = n), n);
  }
  function X(e, t, n) {
    var i = Xe(e),
      a = Xe(t);
    return {
      source: r,
      start: { offset: e, line: i.line, column: i.column },
      end: { offset: t, line: a.line, column: a.column },
    };
  }
  function Z(e) {
    V < U || (V > U && ((U = V), (W = [])), W.push(e));
  }
  function Ze(e, t, n) {
    return new C(C.buildMessage(e, t), e, t, n);
  }
  function Qe() {
    var e = V;
    return ((e = I($e(), rt())), e);
  }
  function $e() {
    for (var e = V, t = [], r = et(); r !== n;) (t.push(r), (r = et()));
    return ((r = $()), (e = L(t)), e);
  }
  function et() {
    var t, r, i, a, l, u, d;
    return (
      G++,
      (t = V),
      $(),
      e.charCodeAt(V) === 91 ? ((r = o), V++) : ((r = n), G === 0 && Z(pe)),
      r === n
        ? ((V = t), (t = n))
        : ($(),
          (i = tt()),
          i === n
            ? ((V = t), (t = n))
            : ($(),
              e.charCodeAt(V) === 34 ? ((a = s), V++) : ((a = n), G === 0 && Z(me)),
              a === n
                ? ((V = t), (t = n))
                : ((l = nt()),
                  e.charCodeAt(V) === 34 ? ((u = s), V++) : ((u = n), G === 0 && Z(me)),
                  u === n
                    ? ((V = t), (t = n))
                    : ($(),
                      e.charCodeAt(V) === 93 ? ((d = c), V++) : ((d = n), G === 0 && Z(S)),
                      d === n ? ((V = t), (t = n)) : (t = Ue(i, l)))))),
      G--,
      t === n && G === 0 && Z(fe),
      t
    );
  }
  function tt() {
    var t, r, i;
    if (
      (G++,
      (t = V),
      (r = []),
      (i = e.charAt(V)),
      _.test(i) ? V++ : ((i = n), G === 0 && Z(w)),
      i !== n)
    )
      for (; i !== n;) (r.push(i), (i = e.charAt(V)), _.test(i) ? V++ : ((i = n), G === 0 && Z(w)));
    else r = n;
    return ((t = r === n ? r : e.substring(t, V)), G--, t === n && ((r = n), G === 0 && Z(ye)), t);
  }
  function nt() {
    var t, r, i;
    for (
      G++, t = V, r = [], i = e.charAt(V), v.test(i) ? V++ : ((i = n), G === 0 && Z(T));
      i !== n;
    )
      (r.push(i), (i = e.charAt(V)), v.test(i) ? V++ : ((i = n), G === 0 && Z(T)));
    return ((t = e.substring(t, V)), G--, (r = n), G === 0 && Z(be), t);
  }
  function rt() {
    var e = V,
      t = it(),
      r;
    return ($(), (r = pt()), r === n && (r = null), $(), (e = R(t, r)), e);
  }
  function it() {
    var e = V,
      t = Q(),
      r,
      i;
    for (t === n && (t = null), r = [], i = at(); i !== n;) (r.push(i), (i = at()));
    return ((e = z(t, r)), e);
  }
  function at() {
    var e = V,
      t,
      r,
      i,
      a,
      o,
      s,
      c;
    if (($(), ot(), $(), (t = st()), t !== n)) {
      for (r = ct(), r === n && (r = null), i = [], a = lt(); a !== n;) (i.push(a), (a = lt()));
      for (a = $(), o = Q(), o === n && (o = null), s = [], c = ft(); c !== n;)
        (s.push(c), (c = ft()));
      e = We(t, r, i, o, s);
    } else ((V = e), (e = n));
    return e;
  }
  function ot() {
    var t, r, i, a, o, s;
    for (
      G++, t = V, r = [], i = e.charAt(V), y.test(i) ? V++ : ((i = n), G === 0 && Z(E));
      i !== n;
    )
      (r.push(i), (i = e.charAt(V)), y.test(i) ? V++ : ((i = n), G === 0 && Z(E)));
    if ((e.charCodeAt(V) === 46 ? ((i = l), V++) : ((i = n), G === 0 && Z(Se)), i !== n)) {
      for (
        a = $(), o = [], s = e.charAt(V), se.test(s) ? V++ : ((s = n), G === 0 && Z(D));
        s !== n;
      )
        (o.push(s), (s = e.charAt(V)), se.test(s) ? V++ : ((s = n), G === 0 && Z(D)));
      ((r = [r, i, a, o]), (t = r));
    } else ((V = t), (t = n));
    return (G--, t === n && ((r = n), G === 0 && Z(xe)), t);
  }
  function st() {
    var t, r, i, a, o, s;
    if (
      (G++,
      (t = V),
      (r = V),
      e.substr(V, 5) === u ? ((i = u), (V += 5)) : ((i = n), G === 0 && Z(we)),
      i === n &&
        (e.substr(V, 3) === d ? ((i = d), (V += 3)) : ((i = n), G === 0 && Z(O)),
        i === n &&
          (e.substr(V, 5) === ee ? ((i = ee), (V += 5)) : ((i = n), G === 0 && Z(k)),
          i === n &&
            (e.substr(V, 3) === f ? ((i = f), (V += 3)) : ((i = n), G === 0 && Z(Te)), i === n))))
    ) {
      if (((i = V), (a = e.charAt(V)), _.test(a) ? V++ : ((a = n), G === 0 && Z(w)), a !== n)) {
        if (((o = []), (s = e.charAt(V)), b.test(s) ? V++ : ((s = n), G === 0 && Z(A)), s !== n))
          for (; s !== n;)
            (o.push(s), (s = e.charAt(V)), b.test(s) ? V++ : ((s = n), G === 0 && Z(A)));
        else o = n;
        o === n ? ((V = i), (i = n)) : ((a = [a, o]), (i = a));
      } else ((V = i), (i = n));
    }
    return (
      i === n
        ? ((V = r), (r = n))
        : ((a = e.charAt(V)),
          ce.test(a) ? V++ : ((a = n), G === 0 && Z(j)),
          a === n && (a = null),
          (i = [i, a]),
          (r = i)),
      (t = r === n ? r : e.substring(t, V)),
      G--,
      t === n && ((r = n), G === 0 && Z(Ce)),
      t
    );
  }
  function ct() {
    var t, r, i;
    for (
      G++, t = V, r = [], i = e.charAt(V), le.test(i) ? V++ : ((i = n), G === 0 && Z(N));
      i !== n;
    )
      (r.push(i),
        r.length >= 2
          ? (i = n)
          : ((i = e.charAt(V)), le.test(i) ? V++ : ((i = n), G === 0 && Z(N))));
    return (
      r.length < 1 ? ((V = t), (t = n)) : (t = r), G--, t === n && ((r = n), G === 0 && Z(M)), t
    );
  }
  function lt() {
    var t, r, i, a, o;
    if (
      (G++,
      (t = V),
      $(),
      e.charCodeAt(V) === 36 ? ((r = p), V++) : ((r = n), G === 0 && Z(De)),
      r !== n)
    ) {
      if (
        ((i = V),
        (a = []),
        (o = e.charAt(V)),
        y.test(o) ? V++ : ((o = n), G === 0 && Z(E)),
        o !== n)
      )
        for (; o !== n;)
          (a.push(o), (o = e.charAt(V)), y.test(o) ? V++ : ((o = n), G === 0 && Z(E)));
      else a = n;
      ((i = a === n ? a : e.substring(i, V)), i === n ? ((V = t), (t = n)) : (t = Ge(i)));
    } else ((V = t), (t = n));
    return (G--, t === n && G === 0 && Z(Ee), t);
  }
  function Q() {
    var e = ut();
    return (e === n && (e = dt()), e);
  }
  function ut() {
    var t, r, i, a, o;
    if (
      (G++,
      (t = V),
      e.charCodeAt(V) === 123 ? ((r = te), V++) : ((r = n), G === 0 && Z(P)),
      r !== n)
    ) {
      for (i = V, a = [], o = e.charAt(V), ue.test(o) ? V++ : ((o = n), G === 0 && Z(ke)); o !== n;)
        (a.push(o), (o = e.charAt(V)), ue.test(o) ? V++ : ((o = n), G === 0 && Z(ke)));
      ((i = e.substring(i, V)),
        e.charCodeAt(V) === 125 ? ((a = ne), V++) : ((a = n), G === 0 && Z(Ae)),
        a === n ? ((V = t), (t = n)) : (t = B(i)));
    } else ((V = t), (t = n));
    return (G--, t === n && ((r = n), G === 0 && Z(Oe)), t);
  }
  function dt() {
    var t, r, i, a, o;
    if (
      (G++,
      (t = V),
      e.charCodeAt(V) === 59 ? ((r = re), V++) : ((r = n), G === 0 && Z(Me)),
      r !== n)
    ) {
      for (i = V, a = [], o = e.charAt(V), x.test(o) ? V++ : ((o = n), G === 0 && Z(Ne)); o !== n;)
        (a.push(o), (o = e.charAt(V)), x.test(o) ? V++ : ((o = n), G === 0 && Z(Ne)));
      ((i = e.substring(i, V)), (t = Ke(i)));
    } else ((V = t), (t = n));
    return (G--, t === n && ((r = n), G === 0 && Z(je)), t);
  }
  function ft() {
    var t, r, i, a;
    return (
      G++,
      (t = V),
      $(),
      e.charCodeAt(V) === 40 ? ((r = ie), V++) : ((r = n), G === 0 && Z(Fe)),
      r === n
        ? ((V = t), (t = n))
        : ((i = it()),
          i === n
            ? ((V = t), (t = n))
            : ($(),
              e.charCodeAt(V) === 41 ? ((a = m), V++) : ((a = n), G === 0 && Z(Ie)),
              a === n ? ((V = t), (t = n)) : (t = qe(i)))),
      G--,
      t === n && G === 0 && Z(Pe),
      t
    );
  }
  function pt() {
    var t, r, i;
    return (
      G++,
      (t = V),
      e.substr(V, 3) === ae ? ((r = ae), (V += 3)) : ((r = n), G === 0 && Z(Re)),
      r === n &&
        (e.substr(V, 3) === h ? ((r = h), (V += 3)) : ((r = n), G === 0 && Z(ze)),
        r === n &&
          (e.substr(V, 7) === oe ? ((r = oe), (V += 7)) : ((r = n), G === 0 && Z(Be)),
          r === n && (e.charCodeAt(V) === 42 ? ((r = g), V++) : ((r = n), G === 0 && Z(F))))),
      r === n ? ((V = t), (t = n)) : ($(), (i = Q()), i === n && (i = null), (t = Je(r, i))),
      G--,
      t === n && ((r = n), G === 0 && Z(Le)),
      t
    );
  }
  function $() {
    var t, r;
    for (G++, t = [], r = e.charAt(V), de.test(r) ? V++ : ((r = n), G === 0 && Z(He)); r !== n;)
      (t.push(r), (r = e.charAt(V)), de.test(r) ? V++ : ((r = n), G === 0 && Z(He)));
    return (G--, (r = n), G === 0 && Z(Ve), t);
  }
  if (((K = a()), t.peg$library))
    return {
      peg$result: K,
      peg$currPos: V,
      peg$FAILED: n,
      peg$maxFailExpected: W,
      peg$maxFailPos: U,
    };
  if (K !== n && V === e.length) return K;
  throw (
    K !== n && V < e.length && Z(Ye()),
    Ze(W, U < e.length ? e.charAt(U) : null, U < e.length ? X(U, U + 1) : X(U, U))
  );
}
var T = 18446744073709551615n;
function xe(e, t) {
  return ((e << t) | (e >> (64n - t))) & 18446744073709551615n;
}
function E(e, t) {
  return (e * t) & T;
}
function Se(e) {
  return function () {
    let t = BigInt(e & T),
      n = BigInt((e >> 64n) & T),
      r = E(xe(E(t, 5n), 7n), 9n);
    return (
      (n ^= t), (t = (xe(t, 24n) ^ n ^ (n << 16n)) & T), (n = xe(n, 37n)), (e = (n << 64n) | t), r
    );
  };
}
var D = Se(214711438343225530594246349426526445598n),
  Ce = Array.from({ length: 2 }, () =>
    Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => D())),
  ),
  we = Array.from({ length: 8 }, () => D()),
  O = Array.from({ length: 16 }, () => D()),
  k = D(),
  Te = `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`,
  A = class {
    color;
    from;
    to;
    piece;
    captured;
    promotion;
    flags;
    san;
    lan;
    before;
    after;
    constructor(e, t) {
      let { color: n, piece: r, from: i, to: a, flags: o, captured: s, promotion: c } = t,
        l = R(i),
        u = R(a);
      ((this.color = n),
        (this.piece = r),
        (this.from = l),
        (this.to = u),
        (this.san = e._moveToSan(t, e._moves({ legal: !0 }))),
        (this.lan = l + u),
        (this.before = e.fen()),
        e._makeMove(t),
        (this.after = e.fen()),
        e._undoMove(),
        (this.flags = ``));
      for (let e in N) N[e] & o && (this.flags += M[e]);
      (s && (this.captured = s), c && ((this.promotion = c), (this.lan += c)));
    }
    isCapture() {
      return this.flags.indexOf(M.CAPTURE) > -1;
    }
    isPromotion() {
      return this.flags.indexOf(M.PROMOTION) > -1;
    }
    isEnPassant() {
      return this.flags.indexOf(M.EP_CAPTURE) > -1;
    }
    isKingsideCastle() {
      return this.flags.indexOf(M.KSIDE_CASTLE) > -1;
    }
    isQueensideCastle() {
      return this.flags.indexOf(M.QSIDE_CASTLE) > -1;
    }
    isBigPawn() {
      return this.flags.indexOf(M.BIG_PAWN) > -1;
    }
  },
  j = -1,
  M = {
    NORMAL: `n`,
    CAPTURE: `c`,
    BIG_PAWN: `b`,
    EP_CAPTURE: `e`,
    PROMOTION: `p`,
    KSIDE_CASTLE: `k`,
    QSIDE_CASTLE: `q`,
    NULL_MOVE: `-`,
  },
  N = {
    NORMAL: 1,
    CAPTURE: 2,
    BIG_PAWN: 4,
    EP_CAPTURE: 8,
    PROMOTION: 16,
    KSIDE_CASTLE: 32,
    QSIDE_CASTLE: 64,
    NULL_MOVE: 128,
  },
  Ee = {
    Event: `?`,
    Site: `?`,
    Date: `????.??.??`,
    Round: `?`,
    White: `?`,
    Black: `?`,
    Result: `*`,
  },
  De = {
    WhiteTitle: null,
    BlackTitle: null,
    WhiteElo: null,
    BlackElo: null,
    WhiteUSCF: null,
    BlackUSCF: null,
    WhiteNA: null,
    BlackNA: null,
    WhiteType: null,
    BlackType: null,
    EventDate: null,
    EventSponsor: null,
    Section: null,
    Stage: null,
    Board: null,
    Opening: null,
    Variation: null,
    SubVariation: null,
    ECO: null,
    NIC: null,
    Time: null,
    UTCTime: null,
    UTCDate: null,
    TimeControl: null,
    SetUp: null,
    FEN: null,
    Termination: null,
    Annotator: null,
    Mode: null,
    PlyCount: null,
  },
  Oe = { ...Ee, ...De },
  P = {
    a8: 0,
    b8: 1,
    c8: 2,
    d8: 3,
    e8: 4,
    f8: 5,
    g8: 6,
    h8: 7,
    a7: 16,
    b7: 17,
    c7: 18,
    d7: 19,
    e7: 20,
    f7: 21,
    g7: 22,
    h7: 23,
    a6: 32,
    b6: 33,
    c6: 34,
    d6: 35,
    e6: 36,
    f6: 37,
    g6: 38,
    h6: 39,
    a5: 48,
    b5: 49,
    c5: 50,
    d5: 51,
    e5: 52,
    f5: 53,
    g5: 54,
    h5: 55,
    a4: 64,
    b4: 65,
    c4: 66,
    d4: 67,
    e4: 68,
    f4: 69,
    g4: 70,
    h4: 71,
    a3: 80,
    b3: 81,
    c3: 82,
    d3: 83,
    e3: 84,
    f3: 85,
    g3: 86,
    h3: 87,
    a2: 96,
    b2: 97,
    c2: 98,
    d2: 99,
    e2: 100,
    f2: 101,
    g2: 102,
    h2: 103,
    a1: 112,
    b1: 113,
    c1: 114,
    d1: 115,
    e1: 116,
    f1: 117,
    g1: 118,
    h1: 119,
  },
  ke = { b: [16, 32, 17, 15], w: [-16, -32, -17, -15] },
  Ae = {
    n: [-18, -33, -31, -14, 18, 33, 31, 14],
    b: [-17, -15, 17, 15],
    r: [-16, 1, 16, -1],
    q: [-17, -16, -15, 1, 17, 16, 15, -1],
    k: [-17, -16, -15, 1, 17, 16, 15, -1],
  },
  je = [
    20, 0, 0, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 0, 20, 0, 0, 20, 0, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 20,
    0, 0, 0, 0, 20, 0, 0, 0, 0, 24, 0, 0, 0, 0, 20, 0, 0, 0, 0, 0, 0, 20, 0, 0, 0, 24, 0, 0, 0, 20,
    0, 0, 0, 0, 0, 0, 0, 0, 20, 0, 0, 24, 0, 0, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 2, 24, 2, 20,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 53, 56, 53, 2, 0, 0, 0, 0, 0, 0, 24, 24, 24, 24, 24, 24, 56,
    0, 56, 24, 24, 24, 24, 24, 24, 0, 0, 0, 0, 0, 0, 2, 53, 56, 53, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 20, 2, 24, 2, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 0, 0, 24, 0, 0, 20, 0, 0, 0, 0, 0, 0, 0,
    0, 20, 0, 0, 0, 24, 0, 0, 0, 20, 0, 0, 0, 0, 0, 0, 20, 0, 0, 0, 0, 24, 0, 0, 0, 0, 20, 0, 0, 0,
    0, 20, 0, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 20, 0, 0, 20, 0, 0, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 0,
    20,
  ],
  Me = [
    17, 0, 0, 0, 0, 0, 0, 16, 0, 0, 0, 0, 0, 0, 15, 0, 0, 17, 0, 0, 0, 0, 0, 16, 0, 0, 0, 0, 0, 15,
    0, 0, 0, 0, 17, 0, 0, 0, 0, 16, 0, 0, 0, 0, 15, 0, 0, 0, 0, 0, 0, 17, 0, 0, 0, 16, 0, 0, 0, 15,
    0, 0, 0, 0, 0, 0, 0, 0, 17, 0, 0, 16, 0, 0, 15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 17, 0, 16, 0, 15,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 17, 16, 15, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, -1,
    -1, -1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, -15, -16, -17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    -15, 0, -16, 0, -17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -15, 0, 0, -16, 0, 0, -17, 0, 0, 0, 0, 0, 0,
    0, 0, -15, 0, 0, 0, -16, 0, 0, 0, -17, 0, 0, 0, 0, 0, 0, -15, 0, 0, 0, 0, -16, 0, 0, 0, 0, -17,
    0, 0, 0, 0, -15, 0, 0, 0, 0, 0, -16, 0, 0, 0, 0, 0, -17, 0, 0, -15, 0, 0, 0, 0, 0, 0, -16, 0, 0,
    0, 0, 0, 0, -17,
  ],
  Ne = { p: 1, n: 2, b: 4, r: 8, q: 16, k: 32 },
  Pe = `pnbrqkPNBRQK`,
  Fe = [`n`, `b`, `r`, `q`],
  Ie = 7,
  Le = 6,
  Re = 1,
  ze = 0,
  Be = { k: N.KSIDE_CASTLE, q: N.QSIDE_CASTLE },
  F = {
    w: [
      { square: P.a1, flag: N.QSIDE_CASTLE },
      { square: P.h1, flag: N.KSIDE_CASTLE },
    ],
    b: [
      { square: P.a8, flag: N.QSIDE_CASTLE },
      { square: P.h8, flag: N.KSIDE_CASTLE },
    ],
  },
  Ve = { b: Re, w: Le },
  He = `--`;
function I(e) {
  return e >> 4;
}
function L(e) {
  return e & 15;
}
function Ue(e) {
  return `0123456789`.indexOf(e) !== -1;
}
function R(e) {
  let t = L(e),
    n = I(e);
  return `abcdefgh`.substring(t, t + 1) + `87654321`.substring(n, n + 1);
}
function z(e) {
  return e === `w` ? `b` : `w`;
}
function We(e) {
  let t = e.split(/\s+/);
  if (t.length !== 6)
    return { ok: !1, error: `Invalid FEN: must contain six space-delimited fields` };
  let n = parseInt(t[5], 10);
  if (isNaN(n) || n <= 0)
    return { ok: !1, error: `Invalid FEN: move number must be a positive integer` };
  let r = parseInt(t[4], 10);
  if (isNaN(r) || r < 0)
    return {
      ok: !1,
      error: `Invalid FEN: half move counter number must be a non-negative integer`,
    };
  if (!/^(-|[abcdefgh][36])$/.test(t[3]))
    return { ok: !1, error: `Invalid FEN: en-passant square is invalid` };
  if (/[^kKqQ-]/.test(t[2]))
    return { ok: !1, error: `Invalid FEN: castling availability is invalid` };
  if (!/^(w|b)$/.test(t[1])) return { ok: !1, error: `Invalid FEN: side-to-move is invalid` };
  let i = t[0].split(`/`);
  if (i.length !== 8)
    return { ok: !1, error: `Invalid FEN: piece data does not contain 8 '/'-delimited rows` };
  for (let e = 0; e < i.length; e++) {
    let t = 0,
      n = !1;
    for (let r = 0; r < i[e].length; r++)
      if (Ue(i[e][r])) {
        if (n) return { ok: !1, error: `Invalid FEN: piece data is invalid (consecutive number)` };
        ((t += parseInt(i[e][r], 10)), (n = !0));
      } else {
        if (!/^[prnbqkPRNBQK]$/.test(i[e][r]))
          return { ok: !1, error: `Invalid FEN: piece data is invalid (invalid piece)` };
        ((t += 1), (n = !1));
      }
    if (t !== 8)
      return { ok: !1, error: `Invalid FEN: piece data is invalid (too many squares in rank)` };
  }
  if ((t[3][1] == `3` && t[1] == `w`) || (t[3][1] == `6` && t[1] == `b`))
    return { ok: !1, error: `Invalid FEN: illegal en-passant square` };
  for (let { color: e, regex: n } of [
    { color: `white`, regex: /K/g },
    { color: `black`, regex: /k/g },
  ]) {
    if (!n.test(t[0])) return { ok: !1, error: `Invalid FEN: missing ${e} king` };
    if ((t[0].match(n) || []).length > 1)
      return { ok: !1, error: `Invalid FEN: too many ${e} kings` };
  }
  return Array.from(i[0] + i[7]).some((e) => e.toUpperCase() === `P`)
    ? { ok: !1, error: `Invalid FEN: some pawns are on the edge rows` }
    : { ok: !0 };
}
function Ge(e, t) {
  let n = e.from,
    r = e.to,
    i = e.piece,
    a = 0,
    o = 0,
    s = 0;
  for (let e = 0, c = t.length; e < c; e++) {
    let c = t[e].from,
      l = t[e].to;
    i === t[e].piece && n !== c && r === l && (a++, I(n) === I(c) && o++, L(n) === L(c) && s++);
  }
  return a > 0 ? (o > 0 && s > 0 ? R(n) : s > 0 ? R(n).charAt(1) : R(n).charAt(0)) : ``;
}
function B(e, t, n, r, i, a = void 0, o = N.NORMAL) {
  let s = I(r);
  if (i === `p` && (s === Ie || s === ze))
    for (let s = 0; s < Fe.length; s++) {
      let c = Fe[s];
      e.push({
        color: t,
        from: n,
        to: r,
        piece: i,
        captured: a,
        promotion: c,
        flags: o | N.PROMOTION,
      });
    }
  else e.push({ color: t, from: n, to: r, piece: i, captured: a, flags: o });
}
function Ke(e) {
  let t = e.charAt(0);
  return t >= `a` && t <= `h`
    ? e.match(/[a-h]\d.*[a-h]\d/)
      ? void 0
      : `p`
    : ((t = t.toLowerCase()), t === `o` ? `k` : t);
}
function qe(e) {
  return e.replace(/=/, ``).replace(/[+#]?[?!]*$/, ``);
}
var Je = class {
  _board = Array(128);
  _turn = `w`;
  _header = {};
  _kings = { w: j, b: j };
  _epSquare = -1;
  _halfMoves = 0;
  _moveNumber = 0;
  _history = [];
  _comments = {};
  _castling = { w: 0, b: 0 };
  _hash = 0n;
  _positionCount = new Map();
  constructor(e = Te, { skipValidation: t = !1 } = {}) {
    this.load(e, { skipValidation: t });
  }
  clear({ preserveHeaders: e = !1 } = {}) {
    ((this._board = Array(128)),
      (this._kings = { w: j, b: j }),
      (this._turn = `w`),
      (this._castling = { w: 0, b: 0 }),
      (this._epSquare = j),
      (this._halfMoves = 0),
      (this._moveNumber = 1),
      (this._history = []),
      (this._comments = {}),
      (this._header = e ? this._header : { ...Oe }),
      (this._hash = this._computeHash()),
      (this._positionCount = new Map()),
      (this._header.SetUp = null),
      (this._header.FEN = null));
  }
  load(e, { skipValidation: t = !1, preserveHeaders: n = !1 } = {}) {
    let r = e.split(/\s+/);
    if (
      (r.length >= 2 &&
        r.length < 6 &&
        (e = r.concat([`-`, `-`, `0`, `1`].slice(-(6 - r.length))).join(` `)),
      (r = e.split(/\s+/)),
      !t)
    ) {
      let { ok: t, error: n } = We(e);
      if (!t) throw Error(n);
    }
    let i = r[0],
      a = 0;
    this.clear({ preserveHeaders: n });
    for (let e = 0; e < i.length; e++) {
      let t = i.charAt(e);
      if (t === `/`) a += 8;
      else if (Ue(t)) a += parseInt(t, 10);
      else {
        let e = t < `a` ? `w` : `b`;
        (this._put({ type: t.toLowerCase(), color: e }, R(a)), a++);
      }
    }
    ((this._turn = r[1]),
      r[2].indexOf(`K`) > -1 && (this._castling.w |= N.KSIDE_CASTLE),
      r[2].indexOf(`Q`) > -1 && (this._castling.w |= N.QSIDE_CASTLE),
      r[2].indexOf(`k`) > -1 && (this._castling.b |= N.KSIDE_CASTLE),
      r[2].indexOf(`q`) > -1 && (this._castling.b |= N.QSIDE_CASTLE),
      (this._epSquare = r[3] === `-` ? j : P[r[3]]),
      (this._halfMoves = parseInt(r[4], 10)),
      (this._moveNumber = parseInt(r[5], 10)),
      (this._hash = this._computeHash()),
      this._updateSetup(e),
      this._incPositionCount());
  }
  fen({ forceEnpassantSquare: e = !1 } = {}) {
    let t = 0,
      n = ``;
    for (let e = P.a8; e <= P.h1; e++) {
      if (this._board[e]) {
        t > 0 && ((n += t), (t = 0));
        let { color: r, type: i } = this._board[e];
        n += r === `w` ? i.toUpperCase() : i.toLowerCase();
      } else t++;
      (e + 1) & 136 && (t > 0 && (n += t), e !== P.h1 && (n += `/`), (t = 0), (e += 8));
    }
    let r = ``;
    (this._castling.w & N.KSIDE_CASTLE && (r += `K`),
      this._castling.w & N.QSIDE_CASTLE && (r += `Q`),
      this._castling.b & N.KSIDE_CASTLE && (r += `k`),
      this._castling.b & N.QSIDE_CASTLE && (r += `q`),
      (r ||= `-`));
    let i = `-`;
    if (this._epSquare !== j) {
      if (e) i = R(this._epSquare);
      else {
        let e = this._epSquare + (this._turn === `w` ? 16 : -16),
          t = [e + 1, e - 1];
        for (let e of t) {
          if (e & 136) continue;
          let t = this._turn;
          if (this._board[e]?.color === t && this._board[e]?.type === `p`) {
            this._makeMove({
              color: t,
              from: e,
              to: this._epSquare,
              piece: `p`,
              captured: `p`,
              flags: N.EP_CAPTURE,
            });
            let n = !this._isKingAttacked(t);
            if ((this._undoMove(), n)) {
              i = R(this._epSquare);
              break;
            }
          }
        }
      }
    }
    return [n, this._turn, r, i, this._halfMoves, this._moveNumber].join(` `);
  }
  _pieceKey(e) {
    if (!this._board[e]) return 0n;
    let { color: t, type: n } = this._board[e],
      r = { w: 0, b: 1 }[t],
      i = { p: 0, n: 1, b: 2, r: 3, q: 4, k: 5 }[n];
    return Ce[r][i][e];
  }
  _epKey() {
    return this._epSquare === j ? 0n : we[this._epSquare & 7];
  }
  _castlingKey() {
    return O[(this._castling.w >> 5) | (this._castling.b >> 3)];
  }
  _computeHash() {
    let e = 0n;
    for (let t = P.a8; t <= P.h1; t++) {
      if (t & 136) {
        t += 7;
        continue;
      }
      this._board[t] && (e ^= this._pieceKey(t));
    }
    return ((e ^= this._epKey()), (e ^= this._castlingKey()), this._turn === `b` && (e ^= k), e);
  }
  _updateSetup(e) {
    this._history.length > 0 ||
      (e === `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`
        ? ((this._header.SetUp = null), (this._header.FEN = null))
        : ((this._header.SetUp = `1`), (this._header.FEN = e)));
  }
  reset() {
    this.load(Te);
  }
  get(e) {
    return this._board[P[e]];
  }
  findPiece(e) {
    let t = [];
    for (let n = P.a8; n <= P.h1; n++) {
      if (n & 136) {
        n += 7;
        continue;
      }
      this._board[n] &&
        this._board[n]?.color === e.color &&
        this._board[n].color === e.color &&
        this._board[n].type === e.type &&
        t.push(R(n));
    }
    return t;
  }
  put({ type: e, color: t }, n) {
    return this._put({ type: e, color: t }, n)
      ? (this._updateCastlingRights(),
        this._updateEnPassantSquare(),
        this._updateSetup(this.fen()),
        !0)
      : !1;
  }
  _set(e, t) {
    ((this._hash ^= this._pieceKey(e)), (this._board[e] = t), (this._hash ^= this._pieceKey(e)));
  }
  _put({ type: e, color: t }, n) {
    if (Pe.indexOf(e.toLowerCase()) === -1 || !(n in P)) return !1;
    let r = P[n];
    if (e == `k` && this._kings[t] != j && this._kings[t] != r) return !1;
    let i = this._board[r];
    return (
      i && i.type === `k` && (this._kings[i.color] = j),
      this._set(r, { type: e, color: t }),
      e === `k` && (this._kings[t] = r),
      !0
    );
  }
  _clear(e) {
    ((this._hash ^= this._pieceKey(e)), delete this._board[e]);
  }
  remove(e) {
    let t = this.get(e);
    return (
      this._clear(P[e]),
      t && t.type === `k` && (this._kings[t.color] = j),
      this._updateCastlingRights(),
      this._updateEnPassantSquare(),
      this._updateSetup(this.fen()),
      t
    );
  }
  _updateCastlingRights() {
    this._hash ^= this._castlingKey();
    let e = this._board[P.e1]?.type === `k` && this._board[P.e1]?.color === `w`,
      t = this._board[P.e8]?.type === `k` && this._board[P.e8]?.color === `b`;
    ((!e || this._board[P.a1]?.type !== `r` || this._board[P.a1]?.color !== `w`) &&
      (this._castling.w &= -65),
      (!e || this._board[P.h1]?.type !== `r` || this._board[P.h1]?.color !== `w`) &&
        (this._castling.w &= -33),
      (!t || this._board[P.a8]?.type !== `r` || this._board[P.a8]?.color !== `b`) &&
        (this._castling.b &= -65),
      (!t || this._board[P.h8]?.type !== `r` || this._board[P.h8]?.color !== `b`) &&
        (this._castling.b &= -33),
      (this._hash ^= this._castlingKey()));
  }
  _updateEnPassantSquare() {
    if (this._epSquare === j) return;
    let e = this._epSquare + (this._turn === `w` ? -16 : 16),
      t = this._epSquare + (this._turn === `w` ? 16 : -16),
      n = [t + 1, t - 1];
    if (
      this._board[e] !== null ||
      this._board[this._epSquare] !== null ||
      this._board[t]?.color !== z(this._turn) ||
      this._board[t]?.type !== `p`
    ) {
      ((this._hash ^= this._epKey()), (this._epSquare = j));
      return;
    }
    n.some(
      (e) => !(e & 136) && this._board[e]?.color === this._turn && this._board[e]?.type === `p`,
    ) || ((this._hash ^= this._epKey()), (this._epSquare = j));
  }
  _attacked(e, t, n) {
    let r = [];
    for (let i = P.a8; i <= P.h1; i++) {
      if (i & 136) {
        i += 7;
        continue;
      }
      if (this._board[i] === void 0 || this._board[i].color !== e) continue;
      let a = this._board[i],
        o = i - t;
      if (o === 0) continue;
      let s = o + 119;
      if (je[s] & Ne[a.type]) {
        if (a.type === `p`) {
          if ((o > 0 && a.color === `w`) || (o <= 0 && a.color === `b`)) {
            if (n) r.push(R(i));
            else return !0;
          }
          continue;
        }
        if (a.type === `n` || a.type === `k`) {
          if (n) {
            r.push(R(i));
            continue;
          }
          return !0;
        }
        let e = Me[s],
          c = i + e,
          l = !1;
        for (; c !== t;) {
          if (this._board[c] != null) {
            l = !0;
            break;
          }
          c += e;
        }
        if (!l) {
          if (n) {
            r.push(R(i));
            continue;
          }
          return !0;
        }
      }
    }
    return n ? r : !1;
  }
  attackers(e, t) {
    return t ? this._attacked(t, P[e], !0) : this._attacked(this._turn, P[e], !0);
  }
  _isKingAttacked(e) {
    let t = this._kings[e];
    return t !== -1 && this._attacked(z(e), t);
  }
  hash() {
    return this._hash.toString(16);
  }
  isAttacked(e, t) {
    return this._attacked(t, P[e]);
  }
  isCheck() {
    return this._isKingAttacked(this._turn);
  }
  inCheck() {
    return this.isCheck();
  }
  isCheckmate() {
    return this.isCheck() && this._moves().length === 0;
  }
  isStalemate() {
    return !this.isCheck() && this._moves().length === 0;
  }
  isInsufficientMaterial() {
    let e = { b: 0, n: 0, r: 0, q: 0, k: 0, p: 0 },
      t = [],
      n = 0,
      r = 0;
    for (let i = P.a8; i <= P.h1; i++) {
      if (((r = (r + 1) % 2), i & 136)) {
        i += 7;
        continue;
      }
      let a = this._board[i];
      a && ((e[a.type] = a.type in e ? e[a.type] + 1 : 1), a.type === `b` && t.push(r), n++);
    }
    if (n === 2 || (n === 3 && (e.b === 1 || e.n === 1))) return !0;
    if (n === e.b + 2) {
      let e = 0,
        n = t.length;
      for (let r = 0; r < n; r++) e += t[r];
      if (e === 0 || e === n) return !0;
    }
    return !1;
  }
  isThreefoldRepetition() {
    return this._getPositionCount(this._hash) >= 3;
  }
  isDrawByFiftyMoves() {
    return this._halfMoves >= 100;
  }
  isDraw() {
    return (
      this.isDrawByFiftyMoves() ||
      this.isStalemate() ||
      this.isInsufficientMaterial() ||
      this.isThreefoldRepetition()
    );
  }
  isGameOver() {
    return this.isCheckmate() || this.isDraw();
  }
  moves({ verbose: e = !1, square: t = void 0, piece: n = void 0 } = {}) {
    let r = this._moves({ square: t, piece: n });
    return e ? r.map((e) => new A(this, e)) : r.map((e) => this._moveToSan(e, r));
  }
  _moves({ legal: e = !0, piece: t = void 0, square: n = void 0 } = {}) {
    let r = n ? n.toLowerCase() : void 0,
      i = t?.toLowerCase(),
      a = [],
      o = this._turn,
      s = z(o),
      c = P.a8,
      l = P.h1,
      u = !1;
    if (r) {
      if (r in P) ((c = l = P[r]), (u = !0));
      else return [];
    }
    for (let e = c; e <= l; e++) {
      if (e & 136) {
        e += 7;
        continue;
      }
      if (!this._board[e] || this._board[e].color === s) continue;
      let { type: t } = this._board[e],
        n;
      if (t === `p`) {
        if (i && i !== t) continue;
        ((n = e + ke[o][0]),
          this._board[n] ||
            (B(a, o, e, n, `p`),
            (n = e + ke[o][1]),
            Ve[o] === I(e) && !this._board[n] && B(a, o, e, n, `p`, void 0, N.BIG_PAWN)));
        for (let t = 2; t < 4; t++)
          ((n = e + ke[o][t]),
            !(n & 136) &&
              (this._board[n]?.color === s
                ? B(a, o, e, n, `p`, this._board[n].type, N.CAPTURE)
                : n === this._epSquare && B(a, o, e, n, `p`, `p`, N.EP_CAPTURE)));
      } else {
        if (i && i !== t) continue;
        for (let r = 0, i = Ae[t].length; r < i; r++) {
          let i = Ae[t][r];
          for (n = e; (n += i), !(n & 136);) {
            if (!this._board[n]) B(a, o, e, n, t);
            else {
              if (this._board[n].color === o) break;
              B(a, o, e, n, t, this._board[n].type, N.CAPTURE);
              break;
            }
            if (t === `n` || t === `k`) break;
          }
        }
      }
    }
    if ((i === void 0 || i === `k`) && (!u || l === this._kings[o])) {
      if (this._castling[o] & N.KSIDE_CASTLE) {
        let e = this._kings[o],
          t = e + 2;
        !this._board[e + 1] &&
          !this._board[t] &&
          !this._attacked(s, this._kings[o]) &&
          !this._attacked(s, e + 1) &&
          !this._attacked(s, t) &&
          B(a, o, this._kings[o], t, `k`, void 0, N.KSIDE_CASTLE);
      }
      if (this._castling[o] & N.QSIDE_CASTLE) {
        let e = this._kings[o],
          t = e - 2;
        !this._board[e - 1] &&
          !this._board[e - 2] &&
          !this._board[e - 3] &&
          !this._attacked(s, this._kings[o]) &&
          !this._attacked(s, e - 1) &&
          !this._attacked(s, t) &&
          B(a, o, this._kings[o], t, `k`, void 0, N.QSIDE_CASTLE);
      }
    }
    if (!e || this._kings[o] === -1) return a;
    let d = [];
    for (let e = 0, t = a.length; e < t; e++)
      (this._makeMove(a[e]), this._isKingAttacked(o) || d.push(a[e]), this._undoMove());
    return d;
  }
  move(e, { strict: t = !1 } = {}) {
    let n = null;
    if (typeof e == `string`) n = this._moveFromSan(e, t);
    else if (e === null) n = this._moveFromSan(He, t);
    else if (typeof e == `object`) {
      let t = this._moves();
      for (let r = 0, i = t.length; r < i; r++)
        if (
          e.from === R(t[r].from) &&
          e.to === R(t[r].to) &&
          (!(`promotion` in t[r]) || e.promotion === t[r].promotion)
        ) {
          n = t[r];
          break;
        }
    }
    if (!n)
      throw Error(
        typeof e == `string` ? `Invalid move: ${e}` : `Invalid move: ${JSON.stringify(e)}`,
      );
    if (this.isCheck() && n.flags & N.NULL_MOVE) throw Error(`Null move not allowed when in check`);
    let r = new A(this, n);
    return (this._makeMove(n), this._incPositionCount(), r);
  }
  _push(e) {
    this._history.push({
      move: e,
      kings: { b: this._kings.b, w: this._kings.w },
      turn: this._turn,
      castling: { b: this._castling.b, w: this._castling.w },
      epSquare: this._epSquare,
      halfMoves: this._halfMoves,
      moveNumber: this._moveNumber,
    });
  }
  _movePiece(e, t) {
    ((this._hash ^= this._pieceKey(e)),
      (this._board[t] = this._board[e]),
      delete this._board[e],
      (this._hash ^= this._pieceKey(t)));
  }
  _makeMove(e) {
    let t = this._turn,
      n = z(t);
    if ((this._push(e), e.flags & N.NULL_MOVE)) {
      (t === `b` && this._moveNumber++, this._halfMoves++, (this._turn = n), (this._epSquare = j));
      return;
    }
    if (
      ((this._hash ^= this._epKey()),
      (this._hash ^= this._castlingKey()),
      e.captured && (this._hash ^= this._pieceKey(e.to)),
      this._movePiece(e.from, e.to),
      e.flags & N.EP_CAPTURE &&
        (this._turn === `b` ? this._clear(e.to - 16) : this._clear(e.to + 16)),
      e.promotion && (this._clear(e.to), this._set(e.to, { type: e.promotion, color: t })),
      this._board[e.to].type === `k`)
    ) {
      if (((this._kings[t] = e.to), e.flags & N.KSIDE_CASTLE)) {
        let t = e.to - 1,
          n = e.to + 1;
        this._movePiece(n, t);
      } else if (e.flags & N.QSIDE_CASTLE) {
        let t = e.to + 1,
          n = e.to - 2;
        this._movePiece(n, t);
      }
      this._castling[t] = 0;
    }
    if (this._castling[t]) {
      for (let n = 0, r = F[t].length; n < r; n++)
        if (e.from === F[t][n].square && this._castling[t] & F[t][n].flag) {
          this._castling[t] ^= F[t][n].flag;
          break;
        }
    }
    if (this._castling[n]) {
      for (let t = 0, r = F[n].length; t < r; t++)
        if (e.to === F[n][t].square && this._castling[n] & F[n][t].flag) {
          this._castling[n] ^= F[n][t].flag;
          break;
        }
    }
    if (((this._hash ^= this._castlingKey()), e.flags & N.BIG_PAWN)) {
      let r;
      ((r = t === `b` ? e.to - 16 : e.to + 16),
        (!((e.to - 1) & 136) &&
          this._board[e.to - 1]?.type === `p` &&
          this._board[e.to - 1]?.color === n) ||
        (!((e.to + 1) & 136) &&
          this._board[e.to + 1]?.type === `p` &&
          this._board[e.to + 1]?.color === n)
          ? ((this._epSquare = r), (this._hash ^= this._epKey()))
          : (this._epSquare = j));
    } else this._epSquare = j;
    (e.piece === `p` || e.flags & (N.CAPTURE | N.EP_CAPTURE)
      ? (this._halfMoves = 0)
      : this._halfMoves++,
      t === `b` && this._moveNumber++,
      (this._turn = n),
      (this._hash ^= k));
  }
  undo() {
    let e = this._hash,
      t = this._undoMove();
    if (t) {
      let n = new A(this, t);
      return (this._decPositionCount(e), n);
    }
    return null;
  }
  _undoMove() {
    let e = this._history.pop();
    if (e === void 0) return null;
    ((this._hash ^= this._epKey()), (this._hash ^= this._castlingKey()));
    let t = e.move;
    ((this._kings = e.kings),
      (this._turn = e.turn),
      (this._castling = e.castling),
      (this._epSquare = e.epSquare),
      (this._halfMoves = e.halfMoves),
      (this._moveNumber = e.moveNumber),
      (this._hash ^= this._epKey()),
      (this._hash ^= this._castlingKey()),
      (this._hash ^= k));
    let n = this._turn,
      r = z(n);
    if (t.flags & N.NULL_MOVE) return t;
    if (
      (this._movePiece(t.to, t.from),
      t.piece && (this._clear(t.from), this._set(t.from, { type: t.piece, color: n })),
      t.captured)
    ) {
      if (t.flags & N.EP_CAPTURE) {
        let e;
        ((e = n === `b` ? t.to - 16 : t.to + 16), this._set(e, { type: `p`, color: r }));
      } else this._set(t.to, { type: t.captured, color: r });
    }
    if (t.flags & (N.KSIDE_CASTLE | N.QSIDE_CASTLE)) {
      let e, n;
      (t.flags & N.KSIDE_CASTLE
        ? ((e = t.to + 1), (n = t.to - 1))
        : ((e = t.to - 2), (n = t.to + 1)),
        this._movePiece(n, e));
    }
    return t;
  }
  pgn({
    newline: e = `
`,
    maxWidth: t = 0,
  } = {}) {
    let n = [],
      r = !1;
    for (let t in this._header)
      (this._header[t] && n.push(`[${t} "${this._header[t]}"]` + e), (r = !0));
    r && this._history.length && n.push(e);
    let i = (e) => {
        let t = this._comments[this.fen()];
        if (t !== void 0) {
          let n = e.length > 0 ? ` ` : ``;
          e = `${e}${n}{${t}}`;
        }
        return e;
      },
      a = [];
    for (; this._history.length > 0;) a.push(this._undoMove());
    let o = [],
      s = ``;
    for (a.length === 0 && o.push(i(``)); a.length > 0;) {
      s = i(s);
      let e = a.pop();
      if (!e) break;
      if (!this._history.length && e.color === `b`) {
        let e = `${this._moveNumber}. ...`;
        s = s ? `${s} ${e}` : e;
      } else e.color === `w` && (s.length && o.push(s), (s = this._moveNumber + `.`));
      ((s = s + ` ` + this._moveToSan(e, this._moves({ legal: !0 }))), this._makeMove(e));
    }
    if ((s.length && o.push(i(s)), o.push(this._header.Result || `*`), t === 0))
      return n.join(``) + o.join(` `);
    let c = function () {
        return n.length > 0 && n[n.length - 1] === ` ` && (n.pop(), !0);
      },
      l = function (r, i) {
        for (let a of i.split(` `))
          if (a) {
            if (r + a.length > t) {
              for (; c();) r--;
              (n.push(e), (r = 0));
            }
            (n.push(a), (r += a.length), n.push(` `), r++);
          }
        return (c() && r--, r);
      },
      u = 0;
    for (let r = 0; r < o.length; r++) {
      if (u + o[r].length > t && o[r].includes(`{`)) {
        u = l(u, o[r]);
        continue;
      }
      (u + o[r].length > t && r !== 0
        ? (n[n.length - 1] === ` ` && n.pop(), n.push(e), (u = 0))
        : r !== 0 && (n.push(` `), u++),
        n.push(o[r]),
        (u += o[r].length));
    }
    return n.join(``);
  }
  header(...e) {
    for (let t = 0; t < e.length; t += 2)
      typeof e[t] == `string` && typeof e[t + 1] == `string` && (this._header[e[t]] = e[t + 1]);
    return this._header;
  }
  setHeader(e, t) {
    return ((this._header[e] = t ?? Ee[e] ?? null), this.getHeaders());
  }
  removeHeader(e) {
    return e in this._header && ((this._header[e] = Ee[e] || null), !0);
  }
  getHeaders() {
    let e = {};
    for (let [t, n] of Object.entries(this._header)) n !== null && (e[t] = n);
    return e;
  }
  loadPgn(
    e,
    {
      strict: t = !1,
      newlineChar: n = `\r?
`,
    } = {},
  ) {
    n !==
      `\r?
` &&
      (e = e.replace(
        new RegExp(n, `g`),
        `
`,
      ));
    let r = be(e);
    this.reset();
    let i = r.headers,
      a = ``;
    for (let e in i) (e.toLowerCase() === `fen` && (a = i[e]), this.header(e, i[e]));
    if (!t) a && this.load(a, { preserveHeaders: !0 });
    else if (i.SetUp === `1`) {
      if (!(`FEN` in i)) throw Error(`Invalid PGN: FEN tag must be supplied with SetUp tag`);
      this.load(i.FEN, { preserveHeaders: !0 });
    }
    let o = r.root;
    for (; o;) {
      if (o.move) {
        let e = this._moveFromSan(o.move, t);
        if (e == null) throw Error(`Invalid move in PGN: ${o.move}`);
        (this._makeMove(e), this._incPositionCount());
      }
      (o.comment !== void 0 && (this._comments[this.fen()] = o.comment), (o = o.variations[0]));
    }
    let s = r.result;
    s &&
      Object.keys(this._header).length &&
      this._header.Result !== s &&
      this.setHeader(`Result`, s);
  }
  _moveToSan(e, t) {
    let n = ``;
    if (e.flags & N.KSIDE_CASTLE) n = `O-O`;
    else if (e.flags & N.QSIDE_CASTLE) n = `O-O-O`;
    else if (e.flags & N.NULL_MOVE) return He;
    else {
      if (e.piece !== `p`) {
        let r = Ge(e, t);
        n += e.piece.toUpperCase() + r;
      }
      (e.flags & (N.CAPTURE | N.EP_CAPTURE) && (e.piece === `p` && (n += R(e.from)[0]), (n += `x`)),
        (n += R(e.to)),
        e.promotion && (n += `=` + e.promotion.toUpperCase()));
    }
    return (
      this._makeMove(e),
      this.isCheck() && (this.isCheckmate() ? (n += `#`) : (n += `+`)),
      this._undoMove(),
      n
    );
  }
  _moveFromSan(e, t = !1) {
    let n = qe(e);
    if ((t || (n === `0-0` ? (n = `O-O`) : n === `0-0-0` && (n = `O-O-O`)), n == He))
      return { color: this._turn, from: 0, to: 0, piece: `k`, flags: N.NULL_MOVE };
    let r = Ke(n),
      i = this._moves({ legal: !0, piece: r });
    for (let e = 0, t = i.length; e < t; e++) if (n === qe(this._moveToSan(i[e], i))) return i[e];
    if (t) return null;
    let a,
      o,
      s,
      c,
      l,
      u = !1;
    if (
      ((o = n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/)),
      o
        ? ((a = o[1]), (s = o[2]), (c = o[3]), (l = o[4]), s.length == 1 && (u = !0))
        : ((o = n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/)),
          o && ((a = o[1]), (s = o[2]), (c = o[3]), (l = o[4]), s.length == 1 && (u = !0))),
      (r = Ke(n)),
      (i = this._moves({ legal: !0, piece: a || r })),
      !c)
    )
      return null;
    for (let e = 0, t = i.length; e < t; e++)
      if (!s) {
        if (n === qe(this._moveToSan(i[e], i)).replace(`x`, ``)) return i[e];
      } else if (
        (!a || a.toLowerCase() == i[e].piece) &&
        P[s] == i[e].from &&
        P[c] == i[e].to &&
        (!l || l.toLowerCase() == i[e].promotion)
      )
        return i[e];
      else if (u) {
        let t = R(i[e].from);
        if (
          (!a || a.toLowerCase() == i[e].piece) &&
          P[c] == i[e].to &&
          (s == t[0] || s == t[1]) &&
          (!l || l.toLowerCase() == i[e].promotion)
        )
          return i[e];
      }
    return null;
  }
  ascii() {
    let e = `   +------------------------+
`;
    for (let t = P.a8; t <= P.h1; t++) {
      if ((L(t) === 0 && (e += ` ` + `87654321`[I(t)] + ` |`), this._board[t])) {
        let n = this._board[t].type,
          r = this._board[t].color === `w` ? n.toUpperCase() : n.toLowerCase();
        e += ` ` + r + ` `;
      } else e += ` . `;
      (t + 1) & 136 &&
        ((e += `|
`),
        (t += 8));
    }
    return (
      (e += `   +------------------------+
`),
      (e += `     a  b  c  d  e  f  g  h`),
      e
    );
  }
  perft(e) {
    let t = this._moves({ legal: !1 }),
      n = 0,
      r = this._turn;
    for (let i = 0, a = t.length; i < a; i++)
      (this._makeMove(t[i]),
        this._isKingAttacked(r) || (e - 1 > 0 ? (n += this.perft(e - 1)) : n++),
        this._undoMove());
    return n;
  }
  setTurn(e) {
    return this._turn != e && (this.move(`--`), !0);
  }
  turn() {
    return this._turn;
  }
  board() {
    let e = [],
      t = [];
    for (let n = P.a8; n <= P.h1; n++)
      (this._board[n] == null
        ? t.push(null)
        : t.push({ square: R(n), type: this._board[n].type, color: this._board[n].color }),
        (n + 1) & 136 && (e.push(t), (t = []), (n += 8)));
    return e;
  }
  squareColor(e) {
    if (e in P) {
      let t = P[e];
      return (I(t) + L(t)) % 2 == 0 ? `light` : `dark`;
    }
    return null;
  }
  history({ verbose: e = !1 } = {}) {
    let t = [],
      n = [];
    for (; this._history.length > 0;) t.push(this._undoMove());
    for (;;) {
      let r = t.pop();
      if (!r) break;
      (e ? n.push(new A(this, r)) : n.push(this._moveToSan(r, this._moves())), this._makeMove(r));
    }
    return n;
  }
  _getPositionCount(e) {
    return this._positionCount.get(e) ?? 0;
  }
  _incPositionCount() {
    this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
  }
  _decPositionCount(e) {
    let t = this._positionCount.get(e) ?? 0;
    t === 1 ? this._positionCount.delete(e) : this._positionCount.set(e, t - 1);
  }
  _pruneComments() {
    let e = [],
      t = {},
      n = (e) => {
        e in this._comments && (t[e] = this._comments[e]);
      };
    for (; this._history.length > 0;) e.push(this._undoMove());
    for (n(this.fen()); ;) {
      let t = e.pop();
      if (!t) break;
      (this._makeMove(t), n(this.fen()));
    }
    this._comments = t;
  }
  getComment() {
    return this._comments[this.fen()];
  }
  setComment(e) {
    this._comments[this.fen()] = e.replace(`{`, `[`).replace(`}`, `]`);
  }
  deleteComment() {
    return this.removeComment();
  }
  removeComment() {
    let e = this._comments[this.fen()];
    return (delete this._comments[this.fen()], e);
  }
  getComments() {
    return (
      this._pruneComments(),
      Object.keys(this._comments).map((e) => ({ fen: e, comment: this._comments[e] }))
    );
  }
  deleteComments() {
    return this.removeComments();
  }
  removeComments() {
    return (
      this._pruneComments(),
      Object.keys(this._comments).map((e) => {
        let t = this._comments[e];
        return (delete this._comments[e], { fen: e, comment: t });
      })
    );
  }
  setCastlingRights(e, t) {
    for (let n of [`k`, `q`])
      t[n] !== void 0 && (t[n] ? (this._castling[e] |= Be[n]) : (this._castling[e] &= ~Be[n]));
    this._updateCastlingRights();
    let n = this.getCastlingRights(e);
    return (t.k === void 0 || t.k === n.k) && (t.q === void 0 || t.q === n.q);
  }
  getCastlingRights(e) {
    return { k: (this._castling[e] & Be.k) !== 0, q: (this._castling[e] & Be.q) !== 0 };
  }
  moveNumber() {
    return this._moveNumber;
  }
};
function V(e) {
  return (8 - Number(e[1])) * 8 + e.charCodeAt(0) - 97;
}
function H(e) {
  return `${String.fromCharCode(97 + (e % 8))}${8 - Math.floor(e / 8)}`;
}
function U(e) {
  return !e || !/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(e)
    ? null
    : { from: e.slice(0, 2), to: e.slice(2, 4) };
}
var W = { w: `Trắng`, b: `Đen` },
  G = { q: `Hậu`, r: `Xe`, b: `Tượng`, n: `Mã` },
  K = {
    checkmate: `Chiếu hết`,
    resignation: `Đầu hàng`,
    timeout: `Hết giờ`,
    agreement: `Thỏa thuận hòa`,
    stalemate: `Hết nước đi (stalemate)`,
    "insufficient material": `Không đủ quân để chiếu hết`,
    "threefold repetition": `Lặp lại thế cờ 3 lần`,
    "fifty-move rule": `Luật 50 nước`,
    draw: `Hòa`,
    forfeit: `Bỏ cuộc`,
  };
function q(e) {
  return K[e] ?? e;
}
var J = d(),
  Ye = [`q`, `r`, `b`, `n`];
function Y({ open: e, side: t, pieces: n, onPick: r, onClose: i }) {
  return (0, J.jsx)(ie, {
    open: e,
    onClose: i,
    label: `Phong cấp`,
    title: `Phong cấp`,
    size: `sm`,
    children: (0, J.jsx)(`div`, {
      className: `chess-promotion`,
      children: Ye.map((e) =>
        (0, J.jsxs)(
          `button`,
          {
            type: `button`,
            className: `chess-promotion-option`,
            onClick: () => r(e),
            children: [
              (0, J.jsx)(`img`, {
                src: n.files[`${t}${e}`],
                alt: ``,
                width: 40,
                height: 40,
                style: { imageRendering: n.pixelArt ? `pixelated` : `auto` },
              }),
              (0, J.jsx)(`span`, { children: G[e] }),
            ],
          },
          e,
        ),
      ),
    }),
  });
}
var Xe = { width: 480, height: 480 },
  X = { width: 480, height: 480, unit: 1 },
  Z = 16436245,
  Ze = 16766554,
  Qe = 16777215,
  $e = 7257720,
  et = 13780538,
  tt = 9182746,
  nt = 0.35,
  rt = 0.12,
  it = 0.49,
  at = 0.5,
  ot = 0.85,
  st = 4,
  ct = { color: 1313286, alpha: 0.35, liftedAlpha: 0.2, height: 8 },
  lt = 15680580,
  Q = { pulseMs: 520, alpha: [0.22, 0.6], shakePx: 3, shakeMs: 380, every: 1800 },
  ut = 3,
  dt = { min: 2, max: 6 },
  ft = 150,
  pt = 10,
  $ = 110,
  mt = { degrees: 10, duration: 380, firstDelay: 1200, every: 2200 },
  ht = {
    board: [],
    flipped: !1,
    selected: null,
    possibleMoves: [],
    lastMove: null,
    cueSide: null,
    checkSquare: null,
    checkText: null,
    toast: null,
    result: null,
    peeking: !1,
  },
  gt = class extends h.Scene {
    view = ht;
    pieces;
    hoveredSquare = null;
    isReady = !1;
    layerLastMove;
    layerHover;
    layerMoves;
    layerShadows;
    rising = null;
    drag;
    layerBrackets;
    bracketTween = null;
    cueTween = null;
    layerCheck;
    checkTweens = [];
    layerDim;
    coordinates = [];
    resultObjects = [];
    handlers;
    art;
    boardScale;
    boardX;
    boardY;
    cell;
    constructor(e, t) {
      (super(`ChessScene`),
        (this.handlers = e),
        (this.art = t),
        (this.boardScale = Xe.width / t.board.size),
        (this.boardX = this.boardY = t.board.border * this.boardScale),
        (this.cell = t.board.cell * this.boardScale));
    }
    preload() {
      this.load.image(`chess-board`, this.art.board.url);
      for (let [e, t] of Object.entries(this.art.pieces.files)) this.load.image(e, t);
    }
    create() {
      ((this.rising = null),
        this.add.image(240, 240, `chess-board`).setScale(this.boardScale),
        (this.layerLastMove = this.add.graphics()),
        (this.layerCheck = this.add.graphics()),
        (this.layerHover = this.add.graphics()),
        (this.layerMoves = this.add.graphics()),
        (this.layerShadows = this.add.graphics()),
        (this.layerBrackets = this.add.graphics()),
        (this.layerDim = this.add.rectangle(240, 240, 480, 480, 328970, 0).setDepth(6)));
      let e = this.add
        .rectangle(this.boardX, this.boardY, 8 * this.cell, 8 * this.cell, 0, 0)
        .setOrigin(0)
        .setInteractive({ cursor: `pointer` });
      (e.on(`pointermove`, (e, t, n) => {
        let r = this.localToSquare(t, n);
        r !== this.hoveredSquare && ((this.hoveredSquare = r), this.renderHover());
      }),
        e.on(`pointerout`, () => {
          ((this.hoveredSquare = null), this.renderHover());
        }),
        e.on(`pointerdown`, (e) => this.drag.down(e)),
        (this.pieces = new ue(this, X, {
          center: (e) => this.indexCenter(e),
          scale: this.art.pieces.scale,
          slideMs: ft,
          captureFlash: this.art.pieces.pixelArt,
        })),
        (this.drag = new fe(this, X, {
          cellAt: (e, t) => this.localToSquare(e - this.boardX, t - this.boardY),
          draggable: (e) => {
            let { cueSide: t, board: n, result: r } = this.view,
              i = V(e);
            return t && !r && n[i]?.startsWith(t) ? (this.pieces.get(i) ?? null) : null;
          },
          rest: (e) => this.indexCenter(V(e)),
          isSelected: (e) => this.view.selected === e,
          canDrop: (e, t) =>
            this.view.selected === e && this.view.possibleMoves.some((e) => e.to === t),
          tap: (e) => this.handlers.onSquareSelected(e),
          dropped: () => this.handlers.onPieceDropped?.(),
          onPickUp: (e) => {
            this.rising?.image === e && (this.rising.tween.stop(), (this.rising = null));
          },
          scale: this.art.pieces.scale,
        })),
        (this.isReady = !0),
        this.renderAll());
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), this.isReady)) {
        if (e.flipped !== t.flipped) {
          (this.renderAll(), e.result?.id !== t.result?.id && this.renderResult(e.result));
          return;
        }
        if (e.board !== t.board) {
          let n =
            e.lastMove !== t.lastMove &&
            e.lastMove !== null &&
            le(t.board, e.board, V(e.lastMove.from));
          this.renderPieces(n ? e.lastMove : null);
        }
        ((e.board !== t.board || e.cueSide !== t.cueSide || e.selected !== t.selected) &&
          this.renderTurnCue(),
          (e.board !== t.board || e.checkSquare !== t.checkSquare) &&
            this.renderCheck(e.checkSquare !== t.checkSquare),
          e.checkSquare &&
            e.checkText &&
            e.checkSquare !== t.checkSquare &&
            this.time.delayedCall(ft, () => this.floatText(e.checkText, e.checkSquare, `warn`)),
          e.toast &&
            e.toast.id !== t.toast?.id &&
            this.floatText(e.toast.text, e.toast.square, e.toast.tone),
          e.result?.id === t.result?.id
            ? e.peeking !== t.peeking && this.renderPeek()
            : this.renderResult(e.result),
          e.lastMove !== t.lastMove && this.renderLastMove(),
          e.selected !== t.selected && this.renderHover(),
          (e.selected !== t.selected || e.possibleMoves !== t.possibleMoves) &&
            this.renderSelection());
      }
    }
    renderAll() {
      (this.renderCoordinates(),
        this.renderLastMove(),
        this.renderSelection(),
        this.renderHover(),
        this.renderPieces(),
        this.renderTurnCue(),
        this.renderCheck(!1));
    }
    fillSquare(e, t, n, r) {
      let [i, a] = this.squareToDisplay(t);
      (e.fillStyle(n, r),
        e.fillRect(this.boardX + i * this.cell, this.boardY + a * this.cell, this.cell, this.cell));
    }
    captureSquare(e) {
      this.fillSquare(this.layerMoves, e, et, at);
      let [t, n] = this.squareToDisplay(e),
        r = st / 2;
      (this.layerMoves.lineStyle(st, tt, ot),
        this.layerMoves.strokeRect(
          this.boardX + t * this.cell + r,
          this.boardY + n * this.cell + r,
          this.cell - st,
          this.cell - st,
        ));
    }
    update() {
      if (!this.isReady) return;
      let e = this.layerShadows.clear();
      this.pieces.forEach((t, n) => {
        let r = this.pieces.isSliding(t) || this.drag.holds(t),
          [i, a] = r ? [t.x, t.y] : this.indexCenter(n),
          o = !r && t.y < a,
          s = t.displayWidth * (o ? 0.7 : 0.85);
        (e.fillStyle(ct.color, o ? ct.liftedAlpha : ct.alpha),
          e.fillEllipse(i, a + t.displayHeight / 2 - 2, s, ct.height));
      });
    }
    renderLastMove() {
      this.layerLastMove.clear();
      let { lastMove: e } = this.view;
      e &&
        (this.fillSquare(this.layerLastMove, e.from, Ze, nt),
        this.fillSquare(this.layerLastMove, e.to, Ze, nt));
    }
    renderHover() {
      (this.layerHover.clear(),
        this.hoveredSquare &&
          this.hoveredSquare !== this.view.selected &&
          this.fillSquare(this.layerHover, this.hoveredSquare, Qe, rt));
    }
    renderSelection() {
      (this.bracketTween?.stop(), (this.bracketTween = null));
      let e = this.layerBrackets.clear();
      this.layerMoves.clear();
      let { selected: t, possibleMoves: n } = this.view;
      if (!t) return;
      for (let e of n)
        e.isCapture ? this.captureSquare(e.to) : this.fillSquare(this.layerMoves, e.to, $e, it);
      let r = (n) => {
        (e.clear(), this.drawBrackets(e, t, Z, n));
      };
      if (m()) {
        r(dt.min);
        return;
      }
      let i = { inset: dt.min };
      (r(i.inset),
        (this.bracketTween = this.tweens.add({
          targets: i,
          inset: dt.max,
          duration: 480,
          ease: `Stepped`,
          easeParams: [dt.max - dt.min],
          yoyo: !0,
          repeat: -1,
          onUpdate: () => r(Math.round(i.inset)),
        })));
    }
    drawBrackets(e, t, n, r) {
      let [i, a] = this.squareToDisplay(t),
        o = Math.round(this.cell * 0.26),
        s = ut,
        c = this.boardX + i * this.cell + r,
        l = this.boardY + a * this.cell + r,
        u = this.boardX + (i + 1) * this.cell - r,
        d = this.boardY + (a + 1) * this.cell - r;
      (e.fillStyle(n, 0.95),
        e.fillRect(c, l, o, s),
        e.fillRect(c, l, s, o),
        e.fillRect(u - o, l, o, s),
        e.fillRect(u - s, l, s, o),
        e.fillRect(c, d - s, o, s),
        e.fillRect(c, d - o, s, o),
        e.fillRect(u - o, d - s, o, s),
        e.fillRect(u - s, d - o, s, o));
    }
    renderPieces(e = null) {
      let t = this.drag.takeDrop(e),
        n = e ? { from: V(e.from), to: V(e.to), dropped: t } : null;
      this.pieces.sync(this.view.board, n, m());
    }
    renderCheck(e) {
      (this.checkTweens.forEach((e) => e.stop()), (this.checkTweens = []), this.layerCheck.clear());
      let t = this.view.checkSquare;
      if (!t) return;
      let n = V(t),
        r = this.pieces.get(n),
        [i] = this.indexCenter(n);
      r && !this.pieces.isSliding(r) && r.setX(i);
      let a = (e) => {
        let n = this.layerCheck.clear();
        this.fillSquare(n, t, lt, e);
        let [r, i] = this.squareToDisplay(t);
        (n.lineStyle(ut, lt, Math.min(1, e + 0.35)),
          n.strokeRect(
            this.boardX + r * this.cell + 1.5,
            this.boardY + i * this.cell + 1.5,
            this.cell - 3,
            this.cell - 3,
          ));
      };
      if (m()) {
        a(Q.alpha[1]);
        return;
      }
      let o = { alpha: Q.alpha[0] };
      if (
        (a(o.alpha),
        this.checkTweens.push(
          this.tweens.add({
            targets: o,
            alpha: Q.alpha[1],
            duration: Q.pulseMs,
            ease: `Sine.easeInOut`,
            yoyo: !0,
            repeat: -1,
            onUpdate: () => a(o.alpha),
          }),
        ),
        !r)
      )
        return;
      let s = { t: 0 };
      this.checkTweens.push(
        this.tweens.add({
          targets: s,
          t: 1,
          duration: Q.shakeMs,
          delay: e ? ft : Q.every,
          repeat: -1,
          repeatDelay: Q.every,
          onUpdate: () => {
            r.setX(i + Math.round(Math.sin(s.t * Math.PI * 6) * Q.shakePx * (1 - s.t)));
          },
          onRepeat: () => r.setX(i),
        }),
      );
    }
    renderPeek() {
      this.layerDim.fillAlpha !== 0 &&
        (this.tweens.killTweensOf(this.layerDim),
        this.tweens.add({
          targets: this.layerDim,
          alpha: this.view.peeking ? 0 : b.dim,
          duration: m() ? 0 : 300,
        }));
    }
    renderResult(e) {
      if (
        (this.resultObjects.forEach((e) => e.destroy()),
        (this.resultObjects = []),
        this.tweens.killTweensOf(this.layerDim),
        this.layerDim.setFillStyle(328970, 0),
        !e)
      ) {
        this.pieces.forEach((e) => e.setAngle(0).setAlpha(1).clearTint());
        return;
      }
      let t = m();
      this.time.delayedCall(t ? 0 : b.delayMs, () => {
        if (this.view.result?.id !== e.id) return;
        e.outcome === `lose` &&
          (this.layerDim.setFillStyle(328970, 1).setAlpha(0),
          this.tweens.add({
            targets: this.layerDim,
            alpha: this.view.peeking ? 0 : b.dim,
            duration: t ? 0 : 500,
          }));
        let n = (e) => (e ? this.pieces.get(V(e)) : void 0),
          r = n(e.fallenKing);
        if ((r && v(this, r, t), !t))
          for (let t of e.hoppingKings) {
            let e = n(t);
            e && _(this, X, e);
          }
        e.outcome === `win` && !t && this.resultObjects.push(...se(this, X));
      });
    }
    floatText(e, t, n) {
      let [r, i] = [240, 240];
      if (t) {
        let [e, n] = this.squareToDisplay(t);
        ((r = this.boardX + e * this.cell + this.cell / 2),
          (i = this.boardY + n * this.cell + this.cell / 2 - this.cell * 0.35));
      }
      y(this, X, r, i, e, n);
    }
    renderCoordinates() {
      for (let e of this.coordinates) e.destroy();
      this.coordinates = [];
      let e = this.boardX;
      if (e < 12) return;
      let t = {
          fontFamily: g,
          fontSize: `11px`,
          fontStyle: `bold`,
          color: `#e8cfa4`,
          resolution: 3,
        },
        n = (e, n, r) => {
          this.coordinates.push(
            this.add.text(e, n, r, t).setOrigin(0.5).setAlpha(0.75).setDepth(1),
          );
        },
        r = this.boardY + 8 * this.cell + e / 2;
      for (let e = 0; e < 8; e++) {
        let [t] = this.orient(e, 0);
        n(this.boardX + t * this.cell + this.cell / 2, r, String.fromCharCode(97 + e));
      }
      for (let t = 0; t < 8; t++) {
        let [, r] = this.orient(0, t);
        n(e / 2, this.boardY + r * this.cell + this.cell / 2, String(8 - t));
      }
    }
    indexCenter(e) {
      let [t, n] = this.displayForIndex(e);
      return [
        this.boardX + t * this.cell + this.cell / 2,
        this.boardY + n * this.cell + this.cell / 2,
      ];
    }
    renderTurnCue() {
      (this.cueTween?.stop(), (this.cueTween = null));
      let { selected: e, cueSide: t } = this.view,
        n = [];
      if (
        (this.pieces.forEach((r, i) => {
          let [, a] = this.displayForIndex(i),
            o = this.boardY + a * this.cell + this.cell / 2;
          if (this.pieces.isSliding(r) || this.drag.holds(r)) return;
          let s = e === this.indexToSquare(i);
          if ((r.setAngle(0), this.rising?.image === r)) {
            if (s) return;
            (this.rising.tween.stop(), (this.rising = null));
          }
          if (s && r.y !== o - pt && !m()) {
            r.setY(o);
            let e = this.tweens.add({
              targets: r,
              y: o - pt,
              duration: $,
              ease: `Back.easeOut`,
              onComplete: () => {
                this.rising?.tween === e && (this.rising = null);
              },
            });
            this.rising = { image: r, tween: e };
          } else r.setY(s ? o - pt : o);
          let c = this.indexToSquare(i) === this.view.checkSquare;
          !e && !c && t && this.view.board[i]?.startsWith(t) && n.push(r);
        }),
        n.length === 0 || m())
      )
        return;
      let r = { t: 0 };
      this.cueTween = this.tweens.add({
        targets: r,
        t: 1,
        duration: mt.duration,
        delay: mt.firstDelay,
        repeat: -1,
        repeatDelay: mt.every,
        onUpdate: () => {
          let e = Math.sin(r.t * Math.PI * 3) * mt.degrees * (1 - r.t);
          for (let t of n) t.setAngle(e);
        },
        onRepeat: () => n.forEach((e) => e.setAngle(0)),
      });
    }
    indexToSquare(e) {
      return `${String.fromCharCode(97 + (e % 8))}${8 - Math.floor(e / 8)}`;
    }
    localToSquare(e, t) {
      let n = Math.floor(e / this.cell),
        r = Math.floor(t / this.cell);
      if (n < 0 || n > 7 || r < 0 || r > 7) return null;
      let i = this.view.flipped ? 7 - n : n,
        a = this.view.flipped ? 7 - r : r;
      return `${String.fromCharCode(97 + i)}${8 - a}`;
    }
    squareToDisplay(e) {
      return this.orient(e.charCodeAt(0) - 97, 8 - Number(e[1]));
    }
    displayForIndex(e) {
      return this.orient(e % 8, Math.floor(e / 8));
    }
    orient(e, t) {
      return this.view.flipped ? [7 - e, 7 - t] : [e, t];
    }
  };
function _t(e, t) {
  let n = (0, S.useMemo)(() => e.history.filter((e) => e.includes(`x`)).length, [e.history]);
  return x({
    ...e,
    synced: e.state !== void 0,
    moves: e.history.length,
    captures: n,
    inCheck: /[+#]$/.test(e.history.at(-1) ?? ``),
    takeDropped: t,
  });
}
var vt = {
    MATCH_NOT_PLAYING: `Ván đấu chưa bắt đầu.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật được giữa các ván.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng mới đổi được luật.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    ILLEGAL_MOVE: `Nước đi không hợp lệ.`,
    NO_DRAW_OFFER: `Không có lời cầu hòa nào.`,
    DRAW_OFFER_PENDING: `Đang chờ trả lời lời cầu hòa.`,
    RANKED_RULES: `${f} chơi theo luật cố định.`,
  },
  yt = Array(64).fill(``),
  bt = [];
function xt() {
  let n = l({ gameId: `chess`, rejectionText: vt }),
    { state: r, send: i, room: a } = n,
    o = (0, S.useCallback)((e) => a?.send(t, e), [a]),
    s = (0, S.useCallback)(
      (e, t, n) => {
        i({ type: `MOVE`, from: e, to: t, ...(n ? { promotion: n } : {}) });
      },
      [i],
    ),
    c = (0, S.useCallback)(() => i({ type: `RESIGN` }), [i]),
    u = (0, S.useCallback)(() => i({ type: `OFFER_DRAW` }), [i]),
    d = (0, S.useCallback)((e) => i({ type: `RESPOND_DRAW`, accept: e }), [i]),
    ee = (0, S.useCallback)((e) => i({ type: `SET_TIME_CONTROL`, minutes: e }), [i]),
    f = r?.moves,
    p = (0, S.useMemo)(() => U(f?.at(-1)), [f]),
    te = r?.whiteTimeMs ?? 0,
    ne = r?.blackTimeMs ?? 0,
    re = (0, S.useMemo)(() => ({ w: te, b: ne }), [te, ne]);
  return {
    ...n,
    selection: r?.selection || null,
    sendSelection: o,
    board: r?.board ?? yt,
    moves: f ?? bt,
    history: r?.history ?? bt,
    fen: r?.fen ?? ``,
    lastMove: p,
    mySeat: e(n.localPlayer?.seat),
    currentPlayer: e(r?.currentPlayer),
    winner: e(r?.winner),
    reason: r?.reason ?? ``,
    drawOffer: e(r?.drawOffer),
    timeLimitMinutes: r?.timeLimitMinutes ?? 0,
    clockMs: re,
    move: s,
    resign: c,
    offerDraw: u,
    respondDraw: d,
    setTimeControl: ee,
  };
}
var St = [`w`, `b`],
  Ct = {
    w: { name: W.w, color: `var(--chess-white)` },
    b: { name: W.b, color: `var(--chess-black)` },
  },
  wt = (e) => n(e === `w` || e === `b` ? e : null);
function Tt(e, t, n) {
  if (!e || !n) return null;
  try {
    if (!new Je(e).inCheck()) return null;
  } catch {
    return null;
  }
  let r = t.indexOf(`${n}k`);
  return r >= 0 ? H(r) : null;
}
function Et(e, t) {
  let { winner: n, mySeat: r, reason: i, board: a } = e,
    o = (e) => {
      let t = a.indexOf(`${e}k`);
      return t >= 0 ? H(t) : null;
    };
  if (!n) {
    let e = [o(`w`), o(`b`)].filter((e) => e !== null);
    return {
      id: t,
      outcome: `draw`,
      title: `HÒA`,
      subtitle: q(i),
      fallenKing: null,
      hoppingKings: e,
    };
  }
  let s = n === `w` ? `b` : `w`,
    c = o(s);
  if (!r)
    return {
      id: t,
      outcome: `win`,
      title: `${W[n].toUpperCase()} THẮNG`,
      subtitle: p(e, s, i) ?? q(i),
      fallenKing: c,
      hoppingKings: [],
    };
  let l = n === r,
    u =
      i === `resignation`
        ? l
          ? `Đối thủ đầu hàng`
          : `Bạn đã đầu hàng`
        : i === `timeout`
          ? l
            ? `Đối thủ hết giờ`
            : `Bạn hết giờ`
          : i === `forfeit`
            ? l
              ? `Đối thủ bỏ cuộc`
              : `Bạn bỏ cuộc`
            : i === `checkmate`
              ? l
                ? `Chiếu hết`
                : `Bị chiếu hết`
              : q(i);
  return {
    id: t,
    outcome: l ? `win` : `lose`,
    title: l ? `THẮNG!` : `THUA`,
    subtitle: u,
    fallenKing: c,
    hoppingKings: [],
  };
}
function Dt(e, t) {
  let n = new Je();
  try {
    for (let r of e.slice(0, t))
      n.move({ from: r.slice(0, 2), to: r.slice(2, 4), promotion: r[4] });
  } catch {
    return null;
  }
  let r = n
      .board()
      .flat()
      .map((e) => (e ? `${e.color}${e.type}` : ``)),
    i = n.inCheck() ? r.indexOf(`${n.turn()}k`) : -1;
  return { board: r, lastMove: U(e[t - 1]), checkSquare: i >= 0 ? H(i) : null };
}
var Ot = Dt([], 0) ?? { board: [], lastMove: null, checkSquare: null },
  kt = [];
function At(e, t) {
  try {
    return new Je(e)
      .moves({ square: t, verbose: !0 })
      .map((e) => ({ to: e.to, isCapture: e.captured !== void 0 }));
  } catch {
    return [];
  }
}
function jt(e) {
  return te({
    session: e,
    seats: St,
    winner: e.winner,
    mySeat: e.mySeat,
    reason: Et(e, 0).subtitle,
    ...(e.ranked ? {} : { detail: (e) => W[e] }),
  });
}
function Mt({ player: e, onHome: t, onFindMatch: n }) {
  let l = xt(),
    u = me(),
    d = _t(l, u.takeDropped),
    f = ee(`chess`, `board`, i, l.art),
    p = ee(`chess`, `pieces`, r, l.art),
    te = (0, S.useMemo)(() => ({ board: f, pieces: p }), [f, p]),
    ie = (0, S.useCallback)((e) => new gt(e, te), [te]),
    [m, h] = (0, S.useState)(null),
    [g, _] = (0, S.useState)(null),
    v = l.matchStatus === `playing` && l.mySeat === l.currentPlayer,
    y = v ? m : null,
    [se, b] = (0, S.useState)(!1),
    [le, ue] = (0, S.useState)(!1),
    x = (l.matchStatus === `won` || l.matchStatus === `draw`) && le,
    fe = ce(y, v, l.sendSelection, l.selection),
    he = y ?? fe,
    ge = (0, S.useMemo)(() => (y && l.fen ? At(l.fen, y) : []), [y, l.fen]),
    _e = v ? l.mySeat : null,
    [ve, ye] = (0, S.useState)(null),
    C = (e, t = null, n = `info`) =>
      ye((r) => ({ id: (r?.id ?? 0) + 1, text: e, square: t, tone: n })),
    [w, be] = (0, S.useState)(l.feedback);
  l.feedback !== w && (be(l.feedback), l.feedback && C(l.feedback, null, `warn`));
  let [T, xe] = (0, S.useState)(l.matchStatus),
    [E, Se] = (0, S.useState)(null);
  l.matchStatus !== T &&
    (xe(l.matchStatus),
    T === `playing` && (l.matchStatus === `won` || l.matchStatus === `draw`)
      ? Se(Et(l, (E?.id ?? 0) + 1))
      : l.matchStatus === `playing` && Se(null));
  let D = (0, S.useMemo)(() => {
      let e = x ? a(Ot.board, []) : a(l.board, l.moves),
        t = ({ pieces: e, advantage: t }) => ({
          pieces: e.map((e) => ({ src: p.files[e], name: o[e[1]], dark: e[0] === `b` })),
          advantage: t,
          native: p.pixelArt,
        });
      return { w: t(e.w), b: t(e.b) };
    }, [x, l.board, l.moves, p]),
    Ce = (0, S.useMemo)(
      () => Tt(l.fen, l.board, l.currentPlayer),
      [l.board, l.currentPlayer, l.fen],
    ),
    we = l.mySeat ?? ne(l, St),
    O = de(l.moves.length),
    k = (0, S.useMemo)(
      () => (x ? Ot : O.ply === null ? null : Dt(l.moves, O.ply)),
      [x, O.ply, l.moves],
    ),
    Te = (0, S.useMemo)(
      () =>
        k
          ? {
              board: k.board,
              flipped: we === `b`,
              selected: null,
              peeking: !1,
              possibleMoves: [],
              lastMove: k.lastMove,
              cueSide: null,
              checkSquare: k.checkSquare,
              checkText: null,
              toast: ve,
              result: null,
            }
          : {
              board: l.board,
              flipped: we === `b`,
              selected: he,
              peeking: se,
              possibleMoves: ge,
              lastMove: l.lastMove,
              cueSide: _e,
              checkSquare: Ce,
              checkText:
                l.matchStatus === `won` && l.reason === `checkmate` ? `Chiếu hết!` : `Chiếu tướng!`,
              toast: ve,
              result: E,
            },
      [k, E, he, se, Ce, _e, ge, l.matchStatus, l.reason, ve, l.board, l.lastMove, we],
    ),
    A = () => {
      re() && ae(`invalid`);
    };
  function j(e) {
    if (O.ply !== null) {
      O.show(null);
      return;
    }
    if (l.matchStatus === `playing` && l.mySeat && !v) {
      (C(`Chưa tới lượt bạn`, e), A());
      return;
    }
    if (v && l.mySeat) {
      if (e === m) {
        (h(null), d(`deselect`));
        return;
      }
      if ((l.board[V(e)] ?? ``).startsWith(l.mySeat)) {
        (h(e), d(`select`, { pitchJitter: 0.04 }));
        return;
      }
      if (m) {
        if (!ge.some((t) => t.to === e)) {
          (d(`deselect`), C(`Nước đi không hợp lệ`, e, `warn`), A(), h(null));
          return;
        }
        (l.board[V(m)] === `${l.mySeat}p` && (e[1] === `1` || e[1] === `8`)
          ? _({ from: m, to: e })
          : l.move(m, e),
          h(null));
      }
    }
  }
  function M(e) {
    (g && l.move(g.from, g.to, e), _(null));
  }
  let N = `Lượt: ${l.currentPlayer ? W[l.currentPlayer] : `-`}`;
  return (0, J.jsx)(c, {
    dockRoomButtons: !0,
    session: l,
    player: e,
    onHome: t,
    ...(n ? { onFindMatch: n } : {}),
    seatLabel: wt,
    rosterInCanvas: !0,
    playStatus: l.drawOffer ? `Đang chờ trả lời cầu hòa · ${N}` : N,
    canvas: (0, J.jsx)(pe, {
      className: `chess-theme`,
      boardPixelStep: Xe.width / p.scale,
      session: l,
      seats: St,
      seatInfo: Ct,
      captures: D,
      history: x ? kt : l.history,
      review: x ? void 0 : O,
      lean: {
        resultId: E?.id ?? null,
        onPeekChange: b,
        onLobbyChange: ue,
        result: l.matchStatus === `won` || l.matchStatus === `draw` ? jt(l) : null,
        ...(n
          ? {
              onFindMatch: () => {
                (l.leave(), n(`chess`));
              },
            }
          : {}),
      },
      board: (0, J.jsx)(oe, {
        createScene: ie,
        handlers: { onSquareSelected: j, onPieceDropped: u.onPieceDropped },
        view: Te,
        size: Xe,
        pixelArt: f.pixelArt,
        className: `duel-board`,
        label: `Chess board`,
      }),
      children: (0, J.jsx)(Y, {
        open: g !== null,
        side: l.mySeat ?? `w`,
        pieces: p,
        onPick: M,
        onClose: () => _(null),
      }),
    }),
    settings: (0, J.jsx)(s, { session: l }),
  });
}
export { Mt as default };
