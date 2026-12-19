import { a as e, c as t, i as n, s as r } from "./account-DFZbjj06.js";
import {
  _c as i,
  bc as a,
  dc as o,
  fc as s,
  gc as c,
  hc as l,
  mc as u,
  pc as d,
  uc as f,
  vc as p,
  yc as m,
} from "./dist-BHXiPZMe.js";
import { o as h, p as g, r as _, t as v, w as y } from "./signIn-B_UlDNQN.js";
import { t as b } from "./react-Cvdyeg_0.js";
import { c as x } from "./Icon-CZ0agIQm.js";
import { t as S } from "./jsx-runtime-NZYk81nU.js";
import { t as C } from "./SettingsPanel-CEC--vbW.js";
import { t as ee } from "./native-D6ze-CHf.js";
import {
  D as w,
  I as te,
  O as T,
  _ as ne,
  b as re,
  g as E,
  h as D,
  k as O,
  o as k,
  r as A,
  t as j,
  v as ie,
  x as M,
} from "./accountApi-CMmFkIwL.js";
import { n as N, r as P, t as F } from "./Modal-D1yP-8ds.js";
import {
  a as I,
  f as L,
  g as R,
  i as z,
  n as B,
  s as V,
  u as ae,
} from "./PasswordSignIn-C2nGnp5G.js";
/* empty css                    */ import {
  Dn as oe,
  En as se,
  Tn as ce,
  _n as le,
  bn as ue,
  mn as H,
  n as U,
  nn as W,
  rn as G,
  t as K,
  vn as de,
  yn as q,
} from "./index-CZ_B3WAM.js";
import { t as J } from "./undo-pixel-DED6MFiM.js";
var Y = b(),
  fe = `Không tải được avatar ban đầu, hãy tải lại trang rồi vẽ lại.`;
function pe(e) {
  return { v: 1, start: e, ops: [] };
}
function me(e, t, n) {
  let r = { ...e, ops: [...e.ops] };
  if (f(r)) return r;
  let i = ge(e.start, t, n);
  return f(i) ? i : r;
}
async function he(e, t, n) {
  try {
    return await e(t);
  } catch (t) {
    let r = t;
    if (r?.code !== `avatar-not-drawn` || r.startUnknown !== !0) throw t;
    let i = await n().catch(() => null);
    if (!i) throw t;
    return e(i);
  }
}
function ge(e, t, n) {
  let r = [],
    i;
  n.forEach((e, n) => {
    t[n] === e ? (i ??= e) : r.push(n);
  });
  let a = [];
  if (r.length > 0) {
    let e = i ?? n[r[0]];
    a.push({ op: `pen`, color: e, cells: o(r) });
    let t = new Map();
    for (let i of r) {
      let r = n[i];
      if (r === e) continue;
      let a = t.get(r);
      a ? a.push(i) : t.set(r, [i]);
    }
    for (let [e, n] of t) a.push({ op: `pen`, color: e, cells: o(n) });
  }
  return { v: 1, start: e, ops: a };
}
var X = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAYklEQVR4nK2RUQ7AIAhDxXD/K9doTMamaJW9Hw1SWkNKQWRSw4WGFi97QIiHXg0Mef0HwJlWpElFJ8Ut1ky9B5b8mHPuvbkddsA12dypFNb99wSVZYqveyWcwLPz9smviqUASi4RLO5jVIkAAAAASUVORK5CYII=`,
  Z = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAUElEQVR42mNgwA3+o2GSAFgTDJBqCIpmcgz5jwsQMgDdz9hsx+kSuAYkSWw2Y/UOTtuIFMPtZ0KAegZQ6gWKA5Eq0UiVhES1pExxZiIpOwMA0ryGiHEyDR8AAAAASUVORK5CYII=`,
  _e = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAe0lEQVR4nKVTAQrAIAjsZP//smNstmbnLehAqPROu6i1TUDkfKUWiuR+b4GJ2w8sk4NER3pzngWcka/OuXsWMdEZKaiIibE9BZ3Eygs/RcqTX4EVHCpJno9PAF5YmjhyLJJEpDRxqEV4QEWYiSO5X0GJKPJnQbD0mbZxAgQbOBmMK6rdAAAAAElFTkSuQmCC`,
  ve = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAWElEQVR4nO2OUQ6AMAxCB/e/M0bdTG02U/RXvtq0D0DzpLQDLiydHugo38BxpgOP1NgAbnI02Vc6cNLhRAcO6dfAL/CygYrwzED54QleNqjCs4MKP7/aXRsbqSUUzGIYKgAAAABJRU5ErkJggg==`,
  ye = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAZUlEQVR4nO2RUQrAIAxDG/H+V86YY10J1tL/5UepvCRUWF8Md4wmuGDSPYhOagCfeMAqgy9qA9+aZbSAIpQ7eJOy2TiF7xoEGCcDKixNUDYg6ZCeW6ds81q5ZRCUfvfMHirwl7ku0IgiG44nXRMAAAAASUVORK5CYII=`,
  be = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAcUlEQVR42qWSSQ7AMAgDcf7/Z/eSRpSytpZyCh4hY8hTFF+QxgdJ3w8ghMCa97CmphA4ZjuU/q9gTao8YLdyAUGQlEJLfmoVl0EbsIOiMqI67w04ISnIeZl5VKTolBhU2e0DhqG/IPhwubD2I0inZC1ddSFADDX+uX4AAAAASUVORK5CYII=`,
  xe = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAb0lEQVR42p1SQQ7AIAySxf9/ubs4UzvaFEm8WEsQwDhhgwOjMTAzvg8gJUFcXo89a0kCshwflfOnIRNRlcckd9Y18FBwi6lEVipYRrEc03g/gm2SI9mnWpaKlEUJocq0DxBN/5HgIrm09hJJ8V0NL/TzPRH/nCIDAAAAAElFTkSuQmCC`,
  Q = S(),
  $ = 32,
  Se = (() => {
    let e = [],
      t = [];
    for (let n = 0; n <= $; n += 1) (n % 8 == 0 ? t : e).push(`M${n} 0V${$}M0 ${n}H${$}`);
    return { minor: e.join(``), major: t.join(``) };
  })(),
  Ce = 50,
  we = 2,
  Te = [
    `000000`,
    `3b3a4a`,
    `8b8aa0`,
    `ffffff`,
    `ef4444`,
    `fb923c`,
    `facc15`,
    `a3e635`,
    `22c55e`,
    `22d3ee`,
    `3b82f6`,
    `8b5cf6`,
    `ff2e88`,
    `ffd5dc`,
    `b6e3f4`,
    `c7f0d8`,
    `ffdfbf`,
    `f5c9a6`,
    `e0a37a`,
    `b07850`,
    `7a4a2c`,
    `4a2a18`,
  ],
  Ee = [
    { id: `pen`, label: `Bút`, icon: ve, hint: `Bút: chạm hoặc kéo trên lưới để tô từng ô` },
    {
      id: `fill`,
      label: `Đổ màu`,
      icon: X,
      hint: `Đổ màu: chạm một ô để tô cả vùng cùng màu quanh nó`,
    },
    {
      id: `pick`,
      label: `Hút màu`,
      icon: ye,
      hint: `Hút màu: chạm một ô để lấy màu của nó, rồi quay lại bút`,
    },
    {
      id: `move`,
      label: `Di chuyển`,
      icon: Z,
      hint: `Di chuyển: kéo trên lưới để dời cả hình, phần ra khỏi mép này hiện lại ở mép kia`,
    },
  ];
function De({ ref: e, pixels: t, onChange: n, onStep: r }) {
  let [i, a] = (0, Y.useState)(`000000`),
    [f, p] = (0, Y.useState)(`pen`),
    [m, h] = (0, Y.useState)(!1),
    [g, _] = (0, Y.useState)(!1),
    [v, y] = (0, Y.useState)(null),
    b = (0, Y.useRef)([]),
    S = (0, Y.useRef)([]),
    [C, ee] = (0, Y.useState)(!1),
    [w, te] = (0, Y.useState)(!1),
    T = (0, Y.useRef)(t),
    [ne, re] = (0, Y.useState)(null),
    [E, D] = (0, Y.useState)(!1),
    O = (0, Y.useRef)(null),
    k = (0, Y.useRef)(null),
    A = (0, Y.useRef)(new Map()),
    j = (0, Y.useRef)(null),
    ie = (0, Y.useRef)(!1),
    M = (0, Y.useRef)(null),
    N = (0, Y.useRef)(null),
    P = (0, Y.useRef)(null);
  ((0, Y.useLayoutEffect)(() => {
    T.current = t;
  }, [t]),
    (0, Y.useEffect)(() => {
      let e = O.current?.getContext(`2d`);
      e &&
        t.forEach((t, n) => {
          ((e.fillStyle = `#${t}`), e.fillRect(n % $, Math.floor(n / $), 1, 1));
        });
    }, [t]));
  let F = (0, Y.useMemo)(() => de(t), [t]),
    I = (0, Y.useMemo)(() => [...new Set(t)], [t]);
  function L(e) {
    ((T.current = e), n(e));
  }
  let R = () => {
    (ee(b.current.length > 0), te(S.current.length > 0));
  };
  function z(e, t, n) {
    ((b.current = [...b.current.slice(-Ce + 1), e]), (S.current = []), R(), r?.(t, n));
  }
  function B() {
    let e = P.current;
    ((P.current = null),
      e &&
        (e.dx || e.dy) &&
        z(e.before, { op: `move`, dx: e.dx, dy: e.dy }, c(e.before, e.dx, e.dy)));
    let t = N.current;
    ((N.current = null),
      t &&
        t.current !== t.before &&
        z(t.before, { op: `pen`, color: t.color, cells: o(t.cells) }, t.current));
  }
  function V(e, t) {
    (B(), z(T.current, t, e), L(e));
  }
  (0, Y.useImperativeHandle)(e, () => ({
    load: (e, t) => {
      (y(null), V(t, { op: `load`, avatar: e }));
    },
    reset: () => {
      ((b.current = []), (S.current = []), R());
    },
    commit: () => (B(), T.current),
  }));
  function ae() {
    B();
    let e = b.current.at(-1);
    e &&
      ((b.current = b.current.slice(0, -1)),
      (S.current = [...S.current, T.current]),
      R(),
      y(null),
      r?.({ op: `undo` }, e),
      L(e));
  }
  function oe() {
    B();
    let e = S.current.at(-1);
    e &&
      ((S.current = S.current.slice(0, -1)),
      (b.current = [...b.current.slice(-Ce + 1), T.current]),
      R(),
      y(null),
      r?.({ op: `redo` }, e),
      L(e));
  }
  function se(e, t) {
    let n = K(e);
    return { x: ((t.x - n.left) / n.width) * $, y: ((t.y - n.top) / n.height) * $ };
  }
  function le(e, t) {
    let n = se(e, t),
      r = Math.floor(n.x),
      i = Math.floor(n.y);
    return r >= 0 && r < $ && i >= 0 && i < $ ? i * $ + r : null;
  }
  function W(e, t) {
    return !e.includes(t) && s(e) >= 64;
  }
  function G(e) {
    let t = N.current;
    if (!t) return;
    let n = u(t.last, e);
    t.last = e;
    let r = m ? n.flatMap((e) => [e, l(e)]) : n;
    if (r.every((e) => t.current[e] === t.color)) return;
    if (W(t.current, t.color)) {
      y(`Tối đa 64 màu. Hãy dùng lại một màu đang có.`);
      return;
    }
    let i = [...t.current];
    for (let e of r) i[e] = t.color;
    ((t.current = i), t.cells.push(...r), L(i));
  }
  function q() {
    let e = 0,
      t = 0;
    for (let n of A.current.values()) ((e += n.x), (t += n.y));
    let n = A.current.size;
    return { x: e / n, y: t / n };
  }
  function fe(e) {
    let t = O.current,
      n = U(e, t);
    if (!t || !n || n.button !== 0) return;
    if ((t.setPointerCapture(n.id), A.current.set(n.id, { x: n.x, y: n.y }), A.current.size > 1)) {
      let e = N.current;
      ((N.current = null), e && e.current !== e.before && L(e.before));
      let t = P.current;
      ((P.current = null),
        t && (t.dx || t.dy) && L(t.before),
        (M.current = null),
        (ie.current = !0),
        (j.current = q()));
      return;
    }
    ie.current = !1;
    let r = le(t, n);
    if (r !== null) {
      if ((y(null), f === `move`)) {
        let e = se(t, n);
        P.current = { before: T.current, x: e.x, y: e.y, dx: 0, dy: 0 };
        return;
      }
      if (f !== `pen`) {
        M.current = r;
        return;
      }
      ((N.current = { before: T.current, current: T.current, last: r, color: i, cells: [] }), G(r));
    }
  }
  function pe(e) {
    let t = O.current,
      n = U(e, t);
    if (!t || !n) return;
    if ((A.current.has(n.id) && A.current.set(n.id, { x: n.x, y: n.y }), j.current)) {
      let e = q(),
        t = k.current;
      (t && ((t.scrollLeft -= e.x - j.current.x), (t.scrollTop -= e.y - j.current.y)),
        (j.current = e));
      return;
    }
    let r = P.current;
    if (r) {
      let e = se(t, n),
        i = Math.round(e.x - r.x),
        a = Math.round(e.y - r.y);
      (i !== r.dx || a !== r.dy) && ((r.dx = i), (r.dy = a), L(c(r.before, i, a)));
      return;
    }
    let i = le(t, n);
    (re(n.kind === `mouse` ? i : null), i !== null && N.current && G(i));
  }
  function me(e) {
    let t = T.current;
    if (f === `pick`) {
      (a(t[e]), p(`pen`));
      return;
    }
    if (t[e] === i) return;
    let n = d(t, e, i);
    if (s(n) > 64) {
      y(`Tối đa 64 màu. Hãy dùng lại một màu đang có.`);
      return;
    }
    V(n, { op: `fill`, cell: e, color: i });
  }
  function he(e) {
    let t = U(e, O.current);
    if (!t) return;
    if ((A.current.delete(t.id), A.current.size > 0)) {
      j.current = A.current.size > 1 ? q() : null;
      return;
    }
    j.current = null;
    let n = M.current;
    ((M.current = null), n !== null && !ie.current && t.type === `pointerup` && me(n), B());
  }
  function ge() {
    (D(!E),
      requestAnimationFrame(() => {
        let e = k.current;
        e &&
          ((e.scrollLeft = (e.scrollWidth - e.clientWidth) / 2),
          (e.scrollTop = (e.scrollHeight - e.clientHeight) / 2));
      }));
  }
  async function X() {
    (_(!0), y(null));
    try {
      let e = ce();
      V(await ue(e), { op: `load`, avatar: e });
    } catch {
      y(`Không tạo được avatar ngẫu nhiên.`);
    } finally {
      _(!1);
    }
  }
  let Z =
    ne === null || f === `pick` || f === `move`
      ? void 0
      : {
          left: `${((ne % $) / $) * 100}%`,
          top: `${(Math.floor(ne / $) / $) * 100}%`,
          background: f === `pen` ? `#${i}` : void 0,
        };
  return (0, Q.jsxs)(`div`, {
    className: `pxe`,
    children: [
      (0, Q.jsxs)(`div`, {
        className: `pxe-main`,
        children: [
          (0, Q.jsxs)(`div`, {
            className: `pxe-toolbar`,
            role: `group`,
            "aria-label": `Công cụ vẽ`,
            children: [
              Ee.map((e) =>
                (0, Q.jsx)(
                  `button`,
                  {
                    type: `button`,
                    className: `pxe-tool`,
                    "aria-pressed": f === e.id,
                    "aria-label": e.label,
                    title: e.hint,
                    onClick: () => p(e.id),
                    children: (0, Q.jsx)(x, { src: e.icon, size: 32 }),
                  },
                  e.id,
                ),
              ),
              (0, Q.jsx)(`button`, {
                type: `button`,
                className: `pxe-tool pxe-tool--toggle`,
                "aria-pressed": m,
                "aria-label": `Đối xứng`,
                title: `Đối xứng: vẽ một bên, bên kia tự vẽ theo`,
                onClick: () => h((e) => !e),
                children: (0, Q.jsx)(x, { src: _e, size: 32 }),
              }),
              (0, Q.jsx)(`span`, {
                className: `pxe-seat`,
                title: `Avatar trong phòng chơi`,
                children: (0, Q.jsx)(`img`, {
                  src: F,
                  alt: `Xem thử avatar`,
                  width: 40,
                  height: 40,
                  className: `pxe-preview-img`,
                }),
              }),
            ],
          }),
          (0, Q.jsx)(`div`, {
            ref: k,
            className: `pxe-view`,
            "data-zoomed": E || void 0,
            children: (0, Q.jsxs)(`div`, {
              className: `pxe-board`,
              "data-tool": f,
              "data-mirror": m || void 0,
              style: { "--pxe-grid": $, "--pxe-zoom": E ? we : 1 },
              children: [
                (0, Q.jsx)(`canvas`, {
                  ref: O,
                  className: `pxe-canvas`,
                  width: $,
                  height: $,
                  "aria-label": `Avatar ${$}×${$}`,
                  onPointerDown: fe,
                  onPointerMove: pe,
                  onPointerLeave: () => re(null),
                  onPointerUp: he,
                  onPointerCancel: he,
                }),
                (0, Q.jsxs)(`svg`, {
                  className: `pxe-lines`,
                  viewBox: `0 0 ${$} ${$}`,
                  preserveAspectRatio: `none`,
                  "aria-hidden": `true`,
                  children: [
                    (0, Q.jsx)(`path`, { d: Se.minor, stroke: `rgba(0, 0, 0, 0.09)` }),
                    (0, Q.jsx)(`path`, { d: Se.major, stroke: `rgba(0, 0, 0, 0.22)` }),
                  ],
                }),
                Z &&
                  (0, Q.jsx)(`span`, { className: `pxe-hover`, style: Z, "aria-hidden": `true` }),
              ],
            }),
          }),
          (0, Q.jsxs)(`div`, {
            className: `pxe-actions`,
            children: [
              (0, Q.jsx)(`button`, {
                type: `button`,
                className: `pxe-btn`,
                onClick: ae,
                disabled: !C,
                "aria-label": `Hoàn tác`,
                title: `Hoàn tác`,
                children: (0, Q.jsx)(x, { src: J, size: 32 }),
              }),
              (0, Q.jsx)(`button`, {
                type: `button`,
                className: `pxe-btn`,
                onClick: oe,
                disabled: !w,
                "aria-label": `Làm lại`,
                title: `Làm lại`,
                children: (0, Q.jsx)(`span`, {
                  className: `pxe-flip-icon`,
                  "aria-hidden": `true`,
                  children: (0, Q.jsx)(x, { src: J, size: 32 }),
                }),
              }),
              (0, Q.jsx)(`button`, {
                type: `button`,
                className: `pxe-btn`,
                onClick: () => void X(),
                disabled: g,
                "aria-label": `Ngẫu nhiên`,
                title: `Ngẫu nhiên`,
                children: (0, Q.jsx)(x, { src: H, size: 32 }),
              }),
              (0, Q.jsx)(`button`, {
                type: `button`,
                className: `pxe-btn`,
                onClick: ge,
                "aria-pressed": E,
                "aria-label": E ? `Thu nhỏ` : `Phóng to`,
                title: E
                  ? `Thu nhỏ`
                  : `Phóng to: dùng hai ngón tay hoặc con lăn chuột để di chuyển`,
                children: (0, Q.jsx)(x, { src: E ? xe : be, size: 32 }),
              }),
            ],
          }),
        ],
      }),
      (0, Q.jsxs)(`div`, {
        className: `pxe-side`,
        children: [
          (0, Q.jsxs)(`div`, {
            className: `pxe-now`,
            children: [
              (0, Q.jsxs)(`div`, {
                className: `pxe-current`,
                children: [
                  (0, Q.jsx)(`span`, {
                    className: `pxe-current-swatch`,
                    style: { background: `#${i}` },
                    "aria-hidden": `true`,
                  }),
                  (0, Q.jsxs)(`span`, {
                    className: `pxe-current-text`,
                    children: [
                      (0, Q.jsx)(`span`, { className: `pxe-label`, children: `Màu đang chọn` }),
                      (0, Q.jsxs)(`span`, { className: `pxe-hex`, children: [`#`, i] }),
                    ],
                  }),
                ],
              }),
              (0, Q.jsx)(`div`, {
                className: `pxe-preview`,
                "aria-label": `Xem thử avatar`,
                children: (0, Q.jsx)(`img`, {
                  src: F,
                  alt: ``,
                  width: 64,
                  height: 64,
                  className: `pxe-preview-img`,
                }),
              }),
            ],
          }),
          (0, Q.jsxs)(`div`, {
            className: `pxe-group`,
            children: [
              (0, Q.jsx)(`span`, { className: `pxe-label`, children: `Bảng màu` }),
              (0, Q.jsxs)(`div`, {
                className: `pxe-swatches`,
                children: [
                  Te.map((e) =>
                    (0, Q.jsx)(
                      `button`,
                      {
                        type: `button`,
                        className: `pxe-swatch`,
                        style: { background: `#${e}` },
                        "aria-label": `Màu #${e}`,
                        "aria-pressed": e === i,
                        onClick: () => {
                          (a(e), f === `pick` && p(`pen`));
                        },
                      },
                      e,
                    ),
                  ),
                  (0, Q.jsx)(`label`, {
                    className: `pxe-swatch pxe-swatch--custom`,
                    style: { background: Te.includes(i) ? void 0 : `#${i}` },
                    "data-selected": !Te.includes(i) || void 0,
                    title: `Màu khác`,
                    children: (0, Q.jsx)(`input`, {
                      type: `color`,
                      "aria-label": `Màu khác`,
                      value: `#${i}`,
                      onChange: (e) => a(e.target.value.slice(1).toLowerCase()),
                    }),
                  }),
                ],
              }),
            ],
          }),
          (0, Q.jsxs)(`div`, {
            className: `pxe-group`,
            children: [
              (0, Q.jsxs)(`span`, {
                className: `pxe-label`,
                children: [
                  `Đang dùng `,
                  (0, Q.jsxs)(`span`, {
                    className: `pxe-count`,
                    "data-full": I.length >= 64 || void 0,
                    children: [I.length, `/`, 64],
                  }),
                ],
              }),
              (0, Q.jsx)(`div`, {
                className: `pxe-swatches`,
                children: I.map((e) =>
                  (0, Q.jsx)(
                    `button`,
                    {
                      type: `button`,
                      className: `pxe-swatch`,
                      style: { background: `#${e}` },
                      "aria-label": `Màu đang dùng #${e}`,
                      "aria-pressed": e === i,
                      onClick: () => {
                        (a(e), f === `pick` && p(`pen`));
                      },
                    },
                    e,
                  ),
                ),
              }),
            ],
          }),
          v && (0, Q.jsx)(`p`, { className: `pxe-notice`, role: `status`, children: v }),
        ],
      }),
    ],
  });
}
var Oe = [
    { value: `everyone`, label: `Mọi người` },
    { value: `friends`, label: `Chỉ bạn bè` },
    { value: `self`, label: `Chỉ mình tôi` },
  ],
  ke = [
    { value: `everyone`, label: `Mọi người` },
    { value: `nobody`, label: `Không ai` },
  ],
  Ae = [
    { label: 90, control: `select` },
    { label: 120, control: `select` },
    { label: 110, control: `select` },
    { label: 150, control: `switch` },
    { label: 170, control: `switch` },
  ];
function je({ account: e }) {
  let [t, n] = (0, Y.useState)(null),
    [r, i] = (0, Y.useState)(`loading`),
    [a, o] = (0, Y.useState)(!1),
    s = (0, Y.useRef)(Promise.resolve()),
    c = (0, Y.useRef)(0),
    l = (0, Y.useCallback)((e) => {
      D(e).then(
        (e) => {
          (n(e), i(`ready`));
        },
        () => {
          e?.aborted || i(`failed`);
        },
      );
    }, []);
  (0, Y.useEffect)(() => {
    let e = new AbortController();
    return (l(e.signal), () => e.abort());
  }, [e, l]);
  let u = (e) => {
      if (!t) return;
      let r = { ...t, ...e },
        i = {
          history: r.history,
          friends: r.friends,
          online: r.online,
          friendRequests: r.friendRequests,
          suggestions: r.suggestions,
        };
      (n(r), o(!1));
      let a = c.current;
      s.current = s.current
        .then(() => (c.current === a ? M(i) : void 0))
        .catch(() => ((c.current += 1), o(!0), D().then(n, () => {})));
    },
    d = t?.friendRequests === `nobody`,
    f = t !== null && !t.editable;
  return (0, Q.jsxs)(`section`, {
    className: `profile-panel privacy-settings`,
    "aria-labelledby": `privacy-settings-title`,
    children: [
      (0, Q.jsx)(`h2`, {
        id: `privacy-settings-title`,
        className: `profile-panel-title`,
        children: `Quyền riêng tư`,
      }),
      t
        ? (0, Q.jsxs)(Q.Fragment, {
            children: [
              f &&
                (0, Q.jsx)(`p`, {
                  className: `profile-privacy-note profile-privacy-lock`,
                  children: `Cần xác thực email để chỉnh. Thêm Email xác thực ở mục Cách đăng nhập.`,
                }),
              (0, Q.jsxs)(`div`, {
                className: `profile-privacy-row`,
                "data-control": `select`,
                children: [
                  (0, Q.jsx)(`span`, { id: `privacy-history-label`, children: `Lịch sử đấu` }),
                  (0, Q.jsx)(C, {
                    value: t.history,
                    options: Oe,
                    labelledBy: `privacy-history-label`,
                    disabled: f,
                    onChange: (e) => u({ history: e }),
                  }),
                ],
              }),
              (0, Q.jsxs)(`div`, {
                className: `profile-privacy-row`,
                "data-control": `select`,
                children: [
                  (0, Q.jsx)(`span`, { id: `privacy-friends-label`, children: `Danh sách bạn bè` }),
                  (0, Q.jsx)(C, {
                    value: t.friends,
                    options: Oe,
                    labelledBy: `privacy-friends-label`,
                    disabled: f,
                    onChange: (e) => u({ friends: e }),
                  }),
                ],
              }),
              (0, Q.jsxs)(`div`, {
                className: `profile-privacy-row`,
                "data-control": `select`,
                children: [
                  (0, Q.jsx)(`span`, { id: `privacy-requests-label`, children: `Lời mời kết bạn` }),
                  (0, Q.jsx)(C, {
                    value: t.friendRequests,
                    options: ke,
                    labelledBy: `privacy-requests-label`,
                    disabled: f,
                    onChange: (e) => u({ friendRequests: e }),
                  }),
                ],
              }),
              (0, Q.jsxs)(`label`, {
                className: `profile-privacy-row`,
                "data-disabled": f || void 0,
                children: [
                  (0, Q.jsx)(`span`, { children: `Hiện trạng thái online` }),
                  (0, Q.jsx)(`input`, {
                    type: `checkbox`,
                    className: `settings-checkbox`,
                    checked: t.online,
                    disabled: f,
                    onChange: (e) => u({ online: e.target.checked }),
                  }),
                ],
              }),
              (0, Q.jsxs)(`label`, {
                className: `profile-privacy-row`,
                "data-disabled": d || f || void 0,
                children: [
                  (0, Q.jsx)(`span`, { children: `Hiện trong Gợi ý kết bạn` }),
                  (0, Q.jsx)(`input`, {
                    type: `checkbox`,
                    className: `settings-checkbox`,
                    checked: t.suggestions && !d,
                    disabled: d || f,
                    onChange: (e) => u({ suggestions: e.target.checked }),
                  }),
                ],
              }),
              a &&
                (0, Q.jsx)(`p`, {
                  className: `profile-privacy-note`,
                  "data-tone": `error`,
                  role: `alert`,
                  children: `Chưa lưu được thay đổi. Hãy thử lại.`,
                }),
              (0, Q.jsxs)(`p`, {
                className: `profile-privacy-note`,
                children: [
                  !f && `Thay đổi được lưu ngay. `,
                  `Điểm, cấp độ và số trận luôn công khai; trận của bạn vẫn hiện trong lịch sử của đối thủ. Ẩn online, bạn bè vẫn mời bạn vào phòng được (chỉnh ở Cài đặt).`,
                ],
              }),
            ],
          })
        : r === `failed`
          ? (0, Q.jsxs)(`div`, {
              className: `profile-privacy-failed`,
              children: [
                (0, Q.jsx)(`p`, {
                  className: `profile-privacy-note`,
                  "data-tone": `error`,
                  role: `alert`,
                  children: `Không tải được cài đặt.`,
                }),
                (0, Q.jsx)(`button`, {
                  type: `button`,
                  className: `profile-btn`,
                  onClick: () => {
                    (i(`loading`), l());
                  },
                  children: `Thử lại`,
                }),
              ],
            })
          : (0, Q.jsx)(`div`, {
              role: `status`,
              "aria-label": `Đang tải quyền riêng tư`,
              children: Ae.map(({ label: e, control: t }) =>
                (0, Q.jsxs)(
                  `div`,
                  {
                    className: `profile-privacy-row`,
                    "data-control": t === `select` ? `select` : void 0,
                    "aria-hidden": `true`,
                    children: [
                      (0, Q.jsx)(`i`, {
                        className: `profile-privacy-bone`,
                        style: { width: e, height: 12 },
                      }),
                      (0, Q.jsx)(`i`, { className: `profile-privacy-bone`, "data-control": t }),
                    ],
                  },
                  e,
                ),
              ),
            }),
    ],
  });
}
function Me({ worn: e, drawing: t, drawn: n, takeDrawing: r, redraw: i, onEdit: a, onWorn: o }) {
  let [s, c] = (0, Y.useState)(null),
    [l, u] = (0, Y.useState)(!1),
    [d, f] = (0, Y.useState)(!1),
    [m, h] = (0, Y.useState)(null),
    [g, _] = (0, Y.useState)(null),
    [v, y] = (0, Y.useState)(!1),
    [b, S] = (0, Y.useState)(null),
    C = (0, Y.useRef)(0),
    ee = (0, Y.useCallback)((e) => {
      let t = C.current;
      E(e).then(
        (n) => {
          e?.aborted || C.current !== t || (c(n), u(!1));
        },
        () => {
          e?.aborted || u(!0);
        },
      );
    }, []);
  (0, Y.useEffect)(() => {
    let e = new AbortController();
    return (ee(e.signal), () => e.abort());
  }, [e, ee]);
  async function w(e) {
    if (!d) {
      (f(!0), h(null), y(!1), S(null));
      try {
        await e();
      } catch (e) {
        h({ tone: `error`, text: ie(e) });
      } finally {
        f(!1);
      }
    }
  }
  let te = (e) =>
      w(async () => {
        let t = await e();
        ((C.current += 1), c(t));
      }),
    T = (e) => {
      let n = t ? r() : null;
      if (n) {
        if (s?.saved.includes(n.avatar)) {
          h({ text: `Hình này đã được lưu rồi.` });
          return;
        }
        if (!n.journal) {
          h({ tone: `error`, text: fe });
          return;
        }
        S({ kind: `save`, slot: e, avatar: n.avatar, journal: n.journal });
      }
    },
    D = (e) =>
      w(async () => {
        o(await ne({ avatar: e }));
        let t = p(e);
        t && a(e, t);
      });
  if (l && !s)
    return (0, Q.jsxs)(`div`, {
      className: `saved-avatars`,
      role: `group`,
      "aria-label": `Avatar đã lưu`,
      children: [
        (0, Q.jsx)(`span`, { className: `pxe-label`, children: `Avatar đã lưu` }),
        (0, Q.jsxs)(`div`, {
          className: `profile-privacy-failed`,
          children: [
            (0, Q.jsx)(`p`, {
              className: `profile-privacy-note`,
              "data-tone": `error`,
              role: `alert`,
              children: `Không tải được avatar đã lưu.`,
            }),
            (0, Q.jsx)(`button`, {
              type: `button`,
              className: `profile-btn`,
              onClick: () => {
                (u(!1), ee());
              },
              children: `Thử lại`,
            }),
          ],
        }),
      ],
    });
  let O = s ? [s.previous, ...s.saved] : Array.from({ length: 4 }, () => null),
    k = n && t !== null && !O.includes(t);
  return (0, Q.jsxs)(`div`, {
    className: `saved-avatars`,
    role: s ? `group` : `status`,
    "aria-label": s ? `Avatar đã lưu` : `Đang tải avatar đã lưu`,
    "data-loading": s ? void 0 : ``,
    children: [
      (0, Q.jsx)(`span`, { className: `pxe-label`, children: `Avatar đã lưu` }),
      (0, Q.jsx)(`div`, {
        className: `saved-avatars-row`,
        children: O.map((n, r) => {
          let i = r === 0 ? `Avatar trước` : `Ô ${r}`,
            a = n && q(n),
            o = n !== null && n === e;
          return (0, Q.jsxs)(
            `button`,
            {
              type: `button`,
              className: `saved-avatars-slot`,
              "data-empty": n ? void 0 : ``,
              "data-worn": o ? `` : void 0,
              disabled: !s || d || (!n && (r === 0 || !t)),
              "aria-label": n
                ? `${i}${o ? `, đang dùng` : ``}`
                : r === 0
                  ? `Avatar trước: chưa có`
                  : `Lưu hình đang vẽ vào ô ${r}`,
              title:
                r === 0
                  ? `Avatar bạn dùng trước lần đổi gần nhất`
                  : n
                    ? void 0
                    : `Lưu hình đang vẽ vào ô này`,
              onClick: () => {
                (h(null), n ? (_({ slot: r, avatar: n }), y(!0)) : T(r));
              },
              children: [
                (0, Q.jsx)(`span`, {
                  className: `saved-avatars-picture`,
                  children: a
                    ? (0, Q.jsx)(`img`, {
                        className: `saved-avatars-image`,
                        src: a,
                        alt: ``,
                        draggable: !1,
                      })
                    : s &&
                      r > 0 &&
                      (0, Q.jsx)(x, {
                        src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAALUlEQVR42mNgGMzgPxom3QAYGDoGoPsZ3QCCYfKfWEA7Ayj1wjCIRqonZfoAADq2u0XHys13AAAAAElFTkSuQmCC`,
                        size: 32,
                      }),
                }),
                o ? `Đang dùng` : i,
              ],
            },
            r,
          );
        }),
      }),
      m &&
        (0, Q.jsx)(`p`, {
          className: `profile-privacy-note`,
          "data-tone": m.tone,
          role: m.tone === `error` ? `alert` : `status`,
          children: m.text,
        }),
      (0, Q.jsx)(N, {
        open: v,
        onClose: () => y(!1),
        label: g?.slot === 0 ? `Avatar trước` : `Avatar đã lưu`,
        title: g?.slot === 0 ? `Avatar trước` : `Avatar đã lưu`,
        closeButton: !0,
        size: `sm`,
        footer:
          g &&
          (0, Q.jsxs)(`div`, {
            className: g.slot > 0 ? `modal-actions` : `modal-actions modal-actions--single`,
            children: [
              g.slot > 0 &&
                (0, Q.jsx)(`button`, {
                  type: `button`,
                  className: `btn btn--danger`,
                  onClick: () => {
                    (S({ ...g, kind: `remove` }), y(!1));
                  },
                  children: `Xoá`,
                }),
              (0, Q.jsx)(`button`, {
                type: `button`,
                className: `btn btn--primary`,
                disabled: !t || g.avatar === e,
                onClick: () => {
                  k ? (S({ ...g, kind: `wear` }), y(!1)) : D(g.avatar);
                },
                children: g.avatar === e ? `Đang dùng` : `Dùng`,
              }),
            ],
          }),
        children:
          g &&
          (0, Q.jsx)(`img`, {
            className: `saved-avatars-open`,
            src: q(g.avatar) ?? void 0,
            alt: ``,
            draggable: !1,
          }),
      }),
      (0, Q.jsx)(F, {
        open: b !== null,
        message:
          b?.kind === `wear`
            ? `Hình đang vẽ chưa lưu sẽ mất. Vẫn dùng avatar này?`
            : b?.kind === `save`
              ? `Lưu hình đang vẽ vào ô ${b.slot}?`
              : `Xoá avatar ở ô ${b?.slot ?? ``}? Xoá rồi không lấy lại được.`,
        confirmLabel: b?.kind === `wear` ? `Dùng` : b?.kind === `save` ? `Lưu` : `Xoá`,
        cancelLabel: `Huỷ`,
        tone: b?.kind === `save` ? `default` : `danger`,
        onConfirm: () => {
          if (!b) return;
          let { kind: e, slot: t, avatar: n, journal: r } = b;
          (S(null),
            e === `wear`
              ? D(n)
              : te(
                  e === `save` && r
                    ? () =>
                        he(
                          (e) => re(t, n, e),
                          r,
                          () => i(n),
                        )
                    : () => A(t),
                ));
        },
        onCancel: () => S(null),
      }),
    ],
  });
}
function Ne({ username: e, status: t, canRemove: n, onChange: r }) {
  let [i, a] = (0, Y.useState)(null),
    [o, s] = (0, Y.useState)(!1),
    [c, l] = (0, Y.useState)(null),
    [u, d] = (0, Y.useState)(!1),
    f = t.hasPassword && t.recovery;
  async function p() {
    d(!0);
    try {
      (r(await L()), l(z(t.email ?? ``)));
    } catch (e) {
      l(V(e));
    } finally {
      d(!1);
    }
  }
  async function m() {
    (s(!1), d(!0));
    try {
      r(await ae());
    } catch (e) {
      l(V(e));
    } finally {
      d(!1);
    }
  }
  return (0, Q.jsxs)(Q.Fragment, {
    children: [
      (0, Q.jsxs)(`div`, {
        className: `profile-sign-in-method`,
        children: [
          (0, Q.jsx)(`img`, {
            className: `profile-sign-in-method-mark`,
            src: G,
            alt: ``,
            width: 18,
            height: 18,
          }),
          `Mật khẩu`,
          (0, Q.jsxs)(`span`, {
            className: `profile-sign-in-method-end`,
            children: [
              (0, Q.jsx)(`button`, {
                type: `button`,
                className: `profile-btn profile-sign-in-method-action`,
                disabled: u,
                "aria-label": t.hasPassword ? `Đổi mật khẩu` : `Đặt mật khẩu`,
                onClick: () => a(`password`),
                children: t.hasPassword ? `Đổi` : `Đặt`,
              }),
              t.hasPassword &&
                n &&
                (0, Q.jsx)(`button`, {
                  type: `button`,
                  className: `profile-btn profile-sign-in-method-action`,
                  disabled: u,
                  "aria-label": `Gỡ mật khẩu`,
                  onClick: () => s(!0),
                  children: `Gỡ`,
                }),
            ],
          }),
        ],
      }),
      t.hasPassword &&
        (0, Q.jsx)(`p`, {
          className: `profile-field-hint profile-sign-in-method-note`,
          children: (0, Q.jsx)(`span`, {
            className: `profile-sign-in-method-value`,
            children: `Tên đăng nhập: ${e}`,
          }),
        }),
      (f || t.vouchedEmail) &&
        (0, Q.jsxs)(`div`, {
          className: `profile-sign-in-method`,
          children: [
            `Email xác thực`,
            f &&
              (0, Q.jsx)(`span`, {
                className: `profile-sign-in-method-end`,
                children: (0, Q.jsx)(`button`, {
                  type: `button`,
                  className: `profile-btn profile-sign-in-method-action`,
                  disabled: u,
                  "aria-label": t.email ? `Đổi email xác thực` : `Thêm email xác thực`,
                  onClick: () => a(`email`),
                  children: t.email ? `Đổi` : `Thêm`,
                }),
              }),
          ],
        }),
      f && t.email
        ? (0, Q.jsxs)(`p`, {
            className: `profile-field-hint profile-sign-in-method-note`,
            children: [
              (0, Q.jsx)(`span`, { className: `profile-sign-in-method-value`, children: t.email }),
              t.emailConfirmed ? `` : `, chờ xác nhận`,
              !t.emailConfirmed &&
                (0, Q.jsx)(`button`, {
                  type: `button`,
                  className: `profile-sign-in-method-resend`,
                  disabled: u,
                  onClick: () => void p(),
                  children: `Gửi lại`,
                }),
            ],
          })
        : t.vouchedEmail
          ? (0, Q.jsxs)(`p`, {
              className: `profile-field-hint profile-sign-in-method-note`,
              children: [
                (0, Q.jsx)(`span`, {
                  className: `profile-sign-in-method-value`,
                  children: t.vouchedEmail,
                }),
                `, từ Google/Apple`,
              ],
            })
          : null,
      t.hasPassword &&
        !t.email &&
        !t.vouchedEmail &&
        (0, Q.jsx)(`p`, {
          className: `profile-field-hint`,
          children: t.recovery
            ? `Thêm email xác thực để lấy lại mật khẩu khi quên và chơi Daily.`
            : `Quên mật khẩu thì không lấy lại được: nên liên kết thêm một cách đăng nhập.`,
        }),
      t.renameOnLink &&
        (0, Q.jsx)(`p`, {
          className: `profile-field-hint`,
          children: `Liên kết Google để được đổi username 1 lần.`,
        }),
      i === `password` &&
        (0, Q.jsx)(Pe, {
          hasPassword: t.hasPassword,
          username: e,
          onClose: () => a(null),
          onSaved: (n) => {
            (a(null),
              r(n),
              l(
                t.hasPassword
                  ? `Đã đổi mật khẩu. Các thiết bị khác đã được đăng xuất.`
                  : `Đã đặt mật khẩu. Từ giờ bạn có thể đăng nhập bằng tên @${e} và mật khẩu này.`,
              ));
          },
        }),
      i === `email` &&
        (0, Q.jsx)(W, {
          current: t.email,
          onClose: () => a(null),
          onSaved: (e) => {
            (a(null),
              r(e),
              e.email &&
                !e.emailConfirmed &&
                l(
                  e.mailed === !1
                    ? `Đã lưu ${e.email}. Hôm nay đã hết lượt gửi thư. Mai bạn bấm gửi lại nhé.`
                    : z(e.email),
                ));
          },
        }),
      (0, Q.jsx)(F, {
        open: o,
        message: `Gỡ mật khẩu? Bạn sẽ chỉ còn đăng nhập được bằng các cách đã liên kết.`,
        confirmLabel: `Gỡ`,
        cancelLabel: `Giữ lại`,
        tone: `danger`,
        onConfirm: () => void m(),
        onCancel: () => s(!1),
      }),
      (0, Q.jsx)(P, { open: c !== null, message: c ?? ``, onClose: () => l(null) }),
    ],
  });
}
function Pe({ hasPassword: e, username: t, onClose: r, onSaved: i }) {
  let [a, o] = (0, Y.useState)(``),
    [s, c] = (0, Y.useState)(``),
    [l, u] = (0, Y.useState)(``),
    [d, f] = (0, Y.useState)(!1),
    [p, m] = (0, Y.useState)(null),
    h = s !== `` && !n(s),
    g = l !== `` && l !== s,
    _ = !d && n(s) && l === s && (!e || a !== ``);
  async function v(t) {
    if ((t.preventDefault(), _)) {
      (f(!0), m(null));
      try {
        i(await B({ password: s, ...(e ? { currentPassword: a } : {}) }));
      } catch (e) {
        (m(V(e)), f(!1));
      }
    }
  }
  return (0, Q.jsx)(N, {
    open: !0,
    onClose: r,
    label: e ? `Đổi mật khẩu` : `Đặt mật khẩu`,
    title: e ? `Đổi mật khẩu` : `Đặt mật khẩu`,
    size: `sm`,
    closeButton: !0,
    closeOnOutsideClick: !1,
    children: (0, Q.jsxs)(`form`, {
      className: `password-form`,
      onSubmit: (e) => void v(e),
      children: [
        (0, Q.jsx)(`input`, {
          type: `text`,
          value: t,
          autoComplete: `username`,
          readOnly: !0,
          hidden: !0,
        }),
        e &&
          (0, Q.jsxs)(`label`, {
            className: `password-field`,
            children: [
              (0, Q.jsx)(`span`, {
                className: `password-field-label`,
                children: `Mật khẩu hiện tại`,
              }),
              (0, Q.jsx)(`input`, {
                type: `password`,
                value: a,
                autoComplete: `current-password`,
                maxLength: 1024,
                onChange: (e) => o(e.target.value),
              }),
            ],
          }),
        (0, Q.jsxs)(`label`, {
          className: `password-field`,
          children: [
            (0, Q.jsx)(`span`, { className: `password-field-label`, children: `Mật khẩu mới` }),
            (0, Q.jsx)(`input`, {
              type: `password`,
              value: s,
              autoComplete: `new-password`,
              maxLength: 72,
              "aria-invalid": h,
              "aria-describedby": `password-settings-hint`,
              onChange: (e) => c(e.target.value),
            }),
            (0, Q.jsxs)(`span`, {
              id: `password-settings-hint`,
              className: `password-field-hint`,
              "data-status": h ? `invalid` : void 0,
              children: [`Ít nhất `, 8, ` ký tự`],
            }),
          ],
        }),
        (0, Q.jsxs)(`label`, {
          className: `password-field`,
          children: [
            (0, Q.jsx)(`span`, {
              className: `password-field-label`,
              children: `Nhập lại mật khẩu mới`,
            }),
            (0, Q.jsx)(`input`, {
              type: `password`,
              value: l,
              autoComplete: `new-password`,
              maxLength: 72,
              "aria-invalid": g,
              "aria-describedby": `password-settings-repeat-hint`,
              onChange: (e) => u(e.target.value),
            }),
            (0, Q.jsx)(`span`, {
              id: `password-settings-repeat-hint`,
              className: `password-field-hint`,
              "data-status": g ? `invalid` : void 0,
              children: g ? `Chưa khớp` : ``,
            }),
          ],
        }),
        p && (0, Q.jsx)(`p`, { className: `password-form-error`, role: `alert`, children: p }),
        (0, Q.jsx)(`button`, {
          type: `submit`,
          className: `btn btn--primary`,
          disabled: !_,
          children: d ? `Đang lưu...` : `Lưu`,
        }),
      ],
    }),
  });
}
var Fe = [`google`, `facebook`, `apple`];
function Ie(e, t) {
  let n = v[t];
  if (e instanceof j)
    switch (e.code) {
      case `taken`:
        return `Tài khoản ${n} này đang dùng cho @${e.username ?? `khác`}. Cả hai tài khoản đều đã có dữ liệu nên không gộp được.`;
      case `has-provider`:
        return `Tài khoản đã có một ${n} khác. Gỡ nó trước rồi liên kết lại.`;
      case `in-room`:
        return `Hãy rời phòng đang chơi rồi liên kết lại.`;
      case `email-mismatch`:
        return `Email của tài khoản ${n} này khác với email của Google hoặc Apple đã liên kết. Hãy liên kết ${n} có cùng email đó.`;
      case `last-identity`:
        return `Phải giữ ít nhất một cách đăng nhập.`;
      case `link-expired`:
        return `Phiên liên kết đã hết hạn, hãy bấm Liên kết lần nữa.`;
      case `held`:
        return `Tài khoản ${n} này thuộc một tài khoản vừa xoá nên chưa liên kết được. Hãy thử lại sau 30 ngày kể từ lúc xoá.`;
    }
  return `Chưa xong, hãy thử lại.`;
}
function Le({ account: e, onAccountChange: t, onDeleteAccount: n = null }) {
  let r = g(),
    i = r?.providers ?? null,
    [a, o] = (0, Y.useState)(null),
    [s, c] = (0, Y.useState)(null),
    [l, u] = (0, Y.useState)(null),
    [d, f] = (0, Y.useState)(null),
    [p, m] = (0, Y.useState)(null);
  (0, Y.useEffect)(() => {
    let e = new AbortController();
    return (k(e.signal).then(o, () => {}), () => e.abort());
  }, [e.id]);
  let b = !!r?.password;
  if (
    ((0, Y.useEffect)(() => {
      if (!b) return;
      let e = new AbortController();
      return (I(e.signal).then(c, () => {}), () => e.abort());
    }, [e.id, b]),
    !a)
  )
    return null;
  let x = _() ? Fe.filter((e) => a.includes(e) || i?.includes(e)) : [];
  if (x.length === 0 && !s)
    return n
      ? (0, Q.jsx)(`button`, {
          type: `button`,
          className: `profile-btn profile-link-danger`,
          onClick: n,
          children: `Xoá tài khoản`,
        })
      : null;
  let S = a.length + +!!s?.hasPassword;
  async function C(n) {
    u(n);
    try {
      let r = await h(n);
      o(r.identities);
      let i = r.user.id !== e.id;
      (t(r.user),
        s && I().then(c, () => {}),
        r.outcome === `merged` &&
          m(
            i
              ? `Đã chuyển sang tài khoản @${r.user.username} của bạn. Tài khoản trống @${r.removedUsername} đã được gộp vào đó.`
              : `Đã liên kết ${v[n]}. Tài khoản trống @${r.removedUsername} đã được gộp vào đây.`,
          ));
    } catch (e) {
      y(e) || m(Ie(e, n));
    } finally {
      u(null);
    }
  }
  async function ee(e) {
    (f(null), u(e));
    try {
      o(await w(e));
    } catch (t) {
      m(Ie(t, e));
    } finally {
      u(null);
    }
  }
  return (0, Q.jsxs)(Q.Fragment, {
    children: [
      (0, Q.jsxs)(`section`, {
        className: `profile-panel sign-in-methods`,
        "aria-labelledby": `sign-in-methods-title`,
        children: [
          (0, Q.jsx)(`h2`, {
            id: `sign-in-methods-title`,
            className: `profile-panel-title`,
            children: `Cách đăng nhập`,
          }),
          x.map((e) =>
            (0, Q.jsxs)(
              `div`,
              {
                className: `profile-sign-in-method`,
                children: [
                  (0, Q.jsx)(R, { provider: e, className: `profile-sign-in-method-mark` }),
                  v[e],
                  (0, Q.jsx)(`span`, {
                    className: `profile-sign-in-method-end`,
                    children: a.includes(e)
                      ? (0, Q.jsxs)(Q.Fragment, {
                          children: [
                            `Đã liên kết`,
                            S > 1 &&
                              (0, Q.jsx)(`button`, {
                                type: `button`,
                                className: `profile-btn profile-sign-in-method-action`,
                                disabled: l !== null,
                                "aria-label": `Gỡ ${v[e]}`,
                                onClick: () => f(e),
                                children: l === e ? `Đang gỡ…` : `Gỡ`,
                              }),
                          ],
                        })
                      : (0, Q.jsx)(`button`, {
                          type: `button`,
                          className: `profile-btn profile-sign-in-method-action`,
                          disabled: l !== null,
                          "aria-label": `Liên kết ${v[e]}`,
                          onClick: () => void C(e),
                          children: l === e ? `Đang liên kết…` : `Liên kết`,
                        }),
                  }),
                ],
              },
              e,
            ),
          ),
          s &&
            (0, Q.jsx)(Ne, {
              username: e.username,
              status: s,
              canRemove: a.length > 0,
              onChange: c,
            }),
          S === 1 &&
            a.length === 1 &&
            x.length > 1 &&
            (0, Q.jsx)(`p`, {
              className: `profile-field-hint`,
              children: `Nên liên kết thêm một cách để không mất tài khoản khi mất cách kia.`,
            }),
          n &&
            (0, Q.jsx)(`button`, {
              type: `button`,
              className: `profile-btn profile-link-danger`,
              onClick: n,
              children: `Xoá tài khoản`,
            }),
        ],
      }),
      (0, Q.jsx)(F, {
        open: d !== null,
        message: d ? `Gỡ ${v[d]}? Lần sau đăng nhập bằng ${v[d]} sẽ tạo một tài khoản mới.` : ``,
        confirmLabel: `Gỡ`,
        cancelLabel: `Giữ lại`,
        tone: `danger`,
        onConfirm: () => {
          d && ee(d);
        },
        onCancel: () => f(null),
      }),
      (0, Q.jsx)(P, { open: p !== null, message: p ?? ``, onClose: () => m(null) }),
    ],
  });
}
var Re = {
    unchanged: `Chỉ đổi được 1 lần`,
    locked: `Username không đổi được`,
    invalid: `3–15 ký tự: chữ không dấu, số, _ hoặc .`,
    checking: ``,
    available: `Có thể dùng`,
    taken: `Đã có người dùng`,
    unknown: ``,
  },
  ze = Array.from({ length: 1024 }, () => `b6e3f4`),
  Be = [
    [`avatar`, `Avatar`, `.profile-avatar-panel`],
    [`info`, `Thông tin`, `.profile-form`],
    [`privacy`, `Riêng tư`, `.privacy-settings`],
    [`account`, `Tài khoản`, `.sign-in-methods`],
  ];
function Ve({ account: n, onAccountChange: o, onSaved: s, onDeleteAccount: c }) {
  let l = se(),
    [u, d] = (0, Y.useState)(n.displayName),
    [f, h] = (0, Y.useState)(n.username),
    [g, _] = (0, Y.useState)(n.bio),
    [v, y] = (0, Y.useState)(null),
    [b, x] = (0, Y.useState)(null),
    [S, C] = (0, Y.useState)(null),
    [w, re] = (0, Y.useState)(!1),
    [E, D] = (0, Y.useState)(null),
    [k, A] = (0, Y.useState)(null),
    [j, M] = (0, Y.useState)(!1),
    [N] = (0, Y.useState)(ee),
    [P, I] = (0, Y.useState)(`avatar`),
    L = (0, Y.useRef)(null),
    R = (0, Y.useRef)(null),
    z = (0, Y.useRef)(null),
    [B, V] = (0, Y.useState)(!1),
    ae = (0, Y.useRef)(null),
    [ue] = (0, Y.useState)(() => n.avatar ?? (a(l) ? ce() : l));
  (0, Y.useEffect)(() => {
    let e = !0;
    return (
      le(ue)
        .then((t) => {
          e && ((z.current = { steps: pe(ue), startPixels: t }), y(t), x(m(t)));
        })
        .catch(() => {
          e && (y(ze), V(!0), D({ kind: `error`, text: fe }));
        }),
      () => {
        e = !1;
      }
    );
  }, [ue]);
  let H = e(u),
    U = t(f),
    W = r(g),
    G = n.usernameChangeable && U !== n.username,
    K = (0, Y.useMemo)(() => (v ? m(v) : null), [v]),
    de = (0, Y.useMemo)(() => (n.avatar ? i(n.avatar) : null), [n.avatar]);
  (0, Y.useEffect)(() => {
    if (!G || !U) return;
    let e = new AbortController(),
      t = window.setTimeout(() => {
        (C({ name: U, status: `checking` }),
          T(U, e.signal)
            .then((e) => C({ name: U, status: e ? `available` : `taken` }))
            .catch(() => {
              e.signal.aborted || C({ name: U, status: `unknown` });
            }));
      }, 400);
    return () => {
      (window.clearTimeout(t), e.abort());
    };
  }, [U, G]);
  let q = n.usernameChangeable ? `unchanged` : `locked`;
  n.usernameChangeable && !U ? (q = `invalid`) : G && (q = S?.name === U ? S.status : `checking`);
  let J = {};
  (H !== null && H !== n.displayName && (J.displayName = H),
    G && U && (J.username = U),
    K && K !== de && !B && (J.avatar = K),
    W !== null && W !== n.bio && (J.bio = W));
  let X = Object.keys(J).length > 0,
    Z = O(n.profileLocked ?? null),
    _e = H === null || W === null || q === `invalid` || q === `taken`,
    [ve, ye] = (0, Y.useState)(null),
    be = (0, Y.useRef)(null);
  (0, Y.useEffect)(() => {
    if (!X || Z) return;
    let e = oe((e) => ye(() => e));
    return (
      (be.current = e),
      () => {
        (e(), be.current === e && (be.current = null));
      }
    );
  }, [X, Z]);
  let xe = (e) => {
    (ye(null), e());
  };
  function $(e, t) {
    let n = z.current;
    if (!n) {
      e.op === `load` &&
        ((z.current = { steps: pe(e.avatar), startPixels: t }),
        R.current?.reset(),
        x(m(t)),
        V(!1),
        D(null));
      return;
    }
    n.steps.ops.push(e);
  }
  function Se() {
    let e = R.current?.commit() ?? v,
      t = e && m(e);
    if (!e || !t) return null;
    let n = z.current;
    return { avatar: t, journal: n ? me(n.steps, n.startPixels, e) : null };
  }
  function Ce(e, t) {
    (R.current?.commit(),
      (z.current = { steps: pe(e), startPixels: t }),
      R.current?.reset(),
      y(t),
      x(m(t)),
      V(!1));
  }
  async function we(e) {
    let t = p(e);
    if (!t) throw Error(`Not a drawing`);
    let r = n.avatar ?? ue;
    return ge(r, await le(r), t);
  }
  async function Te(e = !1) {
    if (!X || _e || w || Z) return;
    if (J.username && !e) {
      A(J.username);
      return;
    }
    A(null);
    let t = { ...J };
    delete t.avatar;
    let n = Se(),
      r = z.current,
      i = r?.steps.ops.length ?? 0;
    if (B && n && n.avatar !== m(ze)) {
      D({ kind: `error`, text: fe });
      return;
    }
    if (n && n.avatar !== de && !B) {
      if (!n.journal) {
        D({ kind: `error`, text: fe });
        return;
      }
      ((t.avatar = n.avatar), (t.avatarJournal = n.journal));
    }
    if (Object.keys(t).length !== 0) {
      (re(!0), D(null));
      try {
        let e = t.avatar,
          n =
            e && t.avatarJournal
              ? await he(
                  (e) => ne({ ...t, avatarJournal: e }),
                  t.avatarJournal,
                  () => we(e),
                )
              : await ne(t),
          a = t.avatar ? n.avatar : null,
          c = a ? p(a) : null;
        (a &&
          c &&
          z.current === r &&
          r?.steps.ops.length === i &&
          ((z.current = { steps: pe(a), startPixels: c }), R.current?.reset()),
          o(n),
          d(n.displayName),
          h(n.username),
          _(n.bio),
          D({ kind: `ok`, text: `Đã lưu` }),
          be.current?.(),
          ye(null),
          s(n));
      } catch (e) {
        D({ kind: `error`, text: ie(e) });
      } finally {
        re(!1);
      }
    }
  }
  function Ee() {
    (d(n.displayName), h(n.username), _(n.bio), D(null));
    let e = n.avatar ?? ue;
    le(e).then(
      (t) => {
        if (z.current) {
          R.current?.load(e, t);
          return;
        }
        Ce(e, t);
      },
      () => D({ kind: `error`, text: fe }),
    );
  }
  let Oe = E?.kind === `ok` && X ? null : E;
  (0, Y.useEffect)(() => {
    if (!N) return;
    let e = (e) => L.current?.querySelector(`:scope > ${e}`) ?? null,
      t = () => {
        if (ae.current) return;
        let t = Be.map(([t, , n]) => [t, e(n)]),
          n = t[0][1],
          r = ((n && parseFloat(getComputedStyle(n).scrollMarginTop)) || 0) + 80,
          i =
            window.scrollY > 0 &&
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
              ? t[t.length - 1]
              : (t.filter(([, e]) => e && e.getBoundingClientRect().top <= r).pop() ?? t[0]);
        I(i[0]);
      },
      n = () => {
        ae.current = null;
      };
    return (
      t(),
      document.addEventListener(`scroll`, t, { capture: !0, passive: !0 }),
      window.addEventListener(`resize`, t),
      window.addEventListener(`touchstart`, n, { passive: !0 }),
      window.addEventListener(`wheel`, n, { passive: !0 }),
      () => {
        (document.removeEventListener(`scroll`, t, { capture: !0 }),
          window.removeEventListener(`resize`, t),
          window.removeEventListener(`touchstart`, n),
          window.removeEventListener(`wheel`, n));
      }
    );
  }, [N]);
  let ke = (0, Q.jsxs)(Q.Fragment, {
    children: [
      (0, Q.jsxs)(`div`, {
        className: `profile-actions`,
        children: [
          (0, Q.jsx)(`button`, {
            type: `button`,
            className: `profile-btn`,
            onClick: Ee,
            disabled: !X || w,
            children: `Huỷ`,
          }),
          (0, Q.jsx)(`button`, {
            type: `submit`,
            form: `profile-form`,
            className: `profile-btn profile-btn--primary`,
            disabled: !X || _e || w,
            children: w ? `Đang lưu…` : `Lưu`,
          }),
        ],
      }),
      (0, Q.jsx)(`span`, {
        className: `profile-status${Oe ? ` is-${Oe.kind}` : ``}`,
        role: `status`,
        children: Oe?.text,
      }),
    ],
  });
  return (0, Q.jsxs)(`section`, {
    className: `profile-page profile-edit`,
    "aria-labelledby": `profile-title`,
    children: [
      (0, Q.jsx)(`h1`, {
        id: `profile-title`,
        className: `profile-title page-title-in-bar`,
        children: `Chỉnh sửa hồ sơ`,
      }),
      Z &&
        (0, Q.jsxs)(`p`, {
          className: `profile-lock`,
          role: `status`,
          children: [
            (0, Q.jsx)(`img`, {
              src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAQUlEQVR4nJVQOQ4AMAgS4/+/TNd6JrCJCEEzEagESSYB0DRJ/B/UuWFasnBuInC5T11cTfDNbfuOnBATefWRE2Q8UQkj/ZwEqRgAAAAASUVORK5CYII=`,
              alt: ``,
            }),
            (0, Q.jsxs)(`span`, {
              children: [
                (0, Q.jsxs)(`strong`, { children: [`Hồ sơ bị khoá sửa `, te(Z)] }),
                Z.reason &&
                  (0, Q.jsxs)(`span`, {
                    className: `profile-lock-reason`,
                    children: [`Lý do: `, Z.reason],
                  }),
              ],
            }),
          ],
        }),
      N &&
        (0, Q.jsx)(`nav`, {
          className: `profile-edit-outline`,
          "aria-label": `Mục lục`,
          children: Be.map(([e, t, n]) =>
            (0, Q.jsx)(
              `a`,
              {
                href: `#${e}`,
                className: `profile-edit-outline-item`,
                "aria-current": P === e ? `location` : void 0,
                onClick: (t) => {
                  (t.preventDefault(),
                    (ae.current = e),
                    I(e),
                    L.current
                      ?.querySelector(`:scope > ${n}`)
                      ?.scrollIntoView({ behavior: `smooth`, block: `start` }));
                },
                children: t,
              },
              e,
            ),
          ),
        }),
      (0, Q.jsxs)(`div`, {
        ref: L,
        className: `profile-edit-columns`,
        "data-outlined": N || void 0,
        children: [
          (0, Q.jsxs)(`form`, {
            id: `profile-form`,
            className: `profile-panel profile-form`,
            "aria-labelledby": `profile-info-title`,
            onSubmit: (e) => {
              (e.preventDefault(), !(!X || _e || w || Z) && (J.username ? Te() : M(!0)));
            },
            children: [
              (0, Q.jsx)(`h2`, {
                id: `profile-info-title`,
                className: `profile-panel-title`,
                children: `Thông tin`,
              }),
              (0, Q.jsxs)(`fieldset`, {
                className: `profile-fieldset`,
                disabled: Z !== null,
                children: [
                  (0, Q.jsxs)(`label`, {
                    className: `profile-field`,
                    children: [
                      (0, Q.jsx)(`span`, {
                        className: `profile-field-label`,
                        children: `Tên hiển thị`,
                      }),
                      (0, Q.jsx)(`input`, {
                        value: u,
                        maxLength: 12,
                        placeholder: `@${n.username}`,
                        onChange: (e) => d(e.target.value),
                        "aria-invalid": H === null,
                        "aria-describedby": `profile-name-hint`,
                      }),
                      (0, Q.jsx)(`span`, {
                        id: `profile-name-hint`,
                        className: `profile-field-hint`,
                        "data-status": H === null ? `invalid` : void 0,
                        children: H === null ? `Chữ và số, tối đa 4 số liền nhau` : ``,
                      }),
                    ],
                  }),
                  (0, Q.jsxs)(`label`, {
                    className: `profile-field`,
                    children: [
                      (0, Q.jsx)(`span`, {
                        className: `profile-field-label`,
                        children: `Username`,
                      }),
                      (0, Q.jsxs)(`span`, {
                        className: `profile-handle-input`,
                        "data-status": q,
                        children: [
                          (0, Q.jsx)(`span`, { "aria-hidden": `true`, children: `@` }),
                          (0, Q.jsx)(`input`, {
                            value: f,
                            maxLength: 16,
                            autoCapitalize: `none`,
                            autoCorrect: `off`,
                            spellCheck: !1,
                            disabled: !n.usernameChangeable,
                            onChange: (e) => h(e.target.value.replace(/\s/g, ``)),
                            "aria-invalid": q === `invalid` || q === `taken`,
                            "aria-describedby": `profile-username-hint`,
                          }),
                        ],
                      }),
                      (0, Q.jsx)(`span`, {
                        id: `profile-username-hint`,
                        className: `profile-field-hint`,
                        "data-status": q,
                        children: Re[q],
                      }),
                    ],
                  }),
                  (0, Q.jsxs)(`label`, {
                    className: `profile-field`,
                    children: [
                      (0, Q.jsx)(`span`, { className: `profile-field-label`, children: `Tiểu sử` }),
                      (0, Q.jsx)(`textarea`, {
                        value: g,
                        maxLength: 160,
                        rows: 4,
                        placeholder: `Giới thiệu đôi chút về bạn`,
                        onChange: (e) => _(e.target.value),
                        "aria-invalid": W === null,
                        "aria-describedby": `profile-bio-hint`,
                      }),
                      (0, Q.jsx)(`span`, {
                        id: `profile-bio-hint`,
                        className: `profile-field-hint`,
                        "data-status": W === null ? `invalid` : void 0,
                        children: W === null ? `Tối đa 160 ký tự` : `${Array.from(g).length}/160`,
                      }),
                    ],
                  }),
                  !N && ke,
                ],
              }),
            ],
          }),
          (0, Q.jsxs)(`section`, {
            className: `profile-panel profile-avatar-panel`,
            "aria-labelledby": `profile-avatar-title`,
            inert: Z !== null,
            "data-locked": Z ? `` : void 0,
            children: [
              (0, Q.jsx)(`h2`, {
                id: `profile-avatar-title`,
                className: `profile-panel-title`,
                children: `Avatar`,
              }),
              v
                ? (0, Q.jsx)(De, { ref: R, pixels: v, onChange: y, onStep: $ })
                : (0, Q.jsx)(`div`, { className: `profile-editor-loading` }),
              (0, Q.jsx)(Me, {
                worn: de,
                drawing: K,
                drawn: K !== de && K !== b,
                takeDrawing: Se,
                redraw: we,
                onEdit: (e, t) => {
                  if (z.current) {
                    R.current?.load(e, t);
                    return;
                  }
                  (Ce(e, t), D(null));
                },
                onWorn: o,
              }),
            ],
          }),
          (0, Q.jsx)(je, { account: n }),
          (0, Q.jsx)(Le, { account: n, onAccountChange: o, onDeleteAccount: c ?? null }),
        ],
      }),
      N && (X || w) && !Z && (0, Q.jsx)(`div`, { className: `profile-save-bar`, children: ke }),
      (0, Q.jsx)(F, {
        open: k !== null,
        message: `Username chỉ đổi được 1 lần, và cũng là tên đăng nhập nếu bạn dùng mật khẩu. Đổi thành @${k ?? ``}?`,
        confirmLabel: `Đổi`,
        cancelLabel: `Huỷ`,
        onConfirm: () => void Te(!0),
        onCancel: () => A(null),
      }),
      (0, Q.jsx)(F, {
        open: j,
        message: `Lưu các thay đổi của hồ sơ?`,
        confirmLabel: `Lưu`,
        cancelLabel: `Xem lại`,
        onConfirm: () => {
          (M(!1), Te());
        },
        onCancel: () => M(!1),
      }),
      (0, Q.jsx)(F, {
        open: ve !== null,
        message: `Bạn có thay đổi chưa lưu. Rời trang mà không lưu?`,
        confirmLabel: `Không lưu`,
        cancelLabel: `Tiếp tục`,
        tone: `danger`,
        onConfirm: () => ve && xe(ve),
        onCancel: () => ye(null),
      }),
    ],
  });
}
export { Ve as ProfilePage };
