import { t as e } from "./rolldown-runtime-hePW80VL.js";
import { t } from "./dist-Dhrj-3P3.js";
import { a as n, n as r } from "./navigation-Cl6zZvYU.js";
import { t as i } from "./react-Cvdyeg_0.js";
import { t as a } from "./jsx-runtime-NZYk81nU.js";
import { t as o } from "./native-D6ze-CHf.js";
var s = e((e) => {
    var t = i();
    function n(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function r() {}
    var a = {
        d: {
          f: r,
          r: function () {
            throw Error(n(522));
          },
          D: r,
          C: r,
          L: r,
          m: r,
          X: r,
          S: r,
          M: r,
        },
        p: 0,
        findDOMNode: null,
      },
      o = Symbol.for(`react.portal`),
      s = Symbol.for(`react.recoverable`),
      c = Symbol.for(`react.optimistic_key`);
    function l(e, t, n) {
      var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: o,
        key: r == null ? null : r === c ? c : `` + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    var u = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function d(e, t) {
      if (e === `font`) return ``;
      if (typeof t == `string`) return t === `use-credentials` ? t : ``;
    }
    ((e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a),
      (e.browser = function (e) {
        return { $$typeof: s, _reason: e };
      }),
      (e.createPortal = function (e, t) {
        var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)) throw Error(n(299));
        return l(e, t, null, r);
      }),
      (e.flushSync = function (e) {
        var t = u.T,
          n = a.p;
        try {
          if (((u.T = null), (a.p = 2), e)) return e();
        } finally {
          ((u.T = t), (a.p = n), a.d.f());
        }
      }),
      (e.preconnect = function (e, t) {
        typeof e == `string` &&
          (t
            ? ((t = t.crossOrigin),
              (t = typeof t == `string` ? (t === `use-credentials` ? t : ``) : void 0))
            : (t = null),
          a.d.C(e, t));
      }),
      (e.prefetchDNS = function (e) {
        typeof e == `string` && a.d.D(e);
      }),
      (e.preinit = function (e, t) {
        if (typeof e == `string` && t && typeof t.as == `string`) {
          var n = t.as,
            r = d(n, t.crossOrigin),
            i = typeof t.integrity == `string` ? t.integrity : void 0,
            o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
          n === `style`
            ? a.d.S(e, typeof t.precedence == `string` ? t.precedence : void 0, {
                crossOrigin: r,
                integrity: i,
                fetchPriority: o,
              })
            : n === `script` &&
              a.d.X(e, {
                crossOrigin: r,
                integrity: i,
                fetchPriority: o,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
        }
      }),
      (e.preinitModule = function (e, t) {
        if (typeof e == `string`) {
          if (typeof t == `object` && t) {
            if (t.as == null || t.as === `script`) {
              var n = d(t.as, t.crossOrigin);
              a.d.M(e, {
                crossOrigin: n,
                integrity: typeof t.integrity == `string` ? t.integrity : void 0,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
                fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
              });
            }
          } else t ?? a.d.M(e);
        }
      }),
      (e.preload = function (e, t) {
        if (typeof e == `string` && typeof t == `object` && t && typeof t.as == `string`) {
          var n = t.as,
            r = d(n, t.crossOrigin);
          a.d.L(e, n, {
            crossOrigin: r,
            integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            nonce: typeof t.nonce == `string` ? t.nonce : void 0,
            type: typeof t.type == `string` ? t.type : void 0,
            fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            referrerPolicy: typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
            imageSrcSet: typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
            imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
            media: typeof t.media == `string` ? t.media : void 0,
          });
        }
      }),
      (e.preloadModule = function (e, t) {
        if (typeof e == `string`) {
          if (t) {
            var n = d(t.as, t.crossOrigin);
            a.d.m(e, {
              as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
              crossOrigin: n,
              integrity: typeof t.integrity == `string` ? t.integrity : void 0,
              nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            });
          } else a.d.m(e);
        }
      }),
      (e.requestFormReset = function (e) {
        a.d.r(e);
      }),
      (e.unstable_batchedUpdates = function (e, t) {
        return e(t);
      }),
      (e.useFormState = function (e, t, n) {
        return u.H.useFormState(e, t, n);
      }),
      (e.useFormStatus = function () {
        return u.H.useHostTransitionStatus();
      }),
      (e.version = `19.3.0`));
  }),
  c = e((e, t) => {
    function n() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = s()));
  }),
  l = c(),
  u = i(),
  d = 0,
  f = new Set();
function p() {
  for (let e of f) e();
}
function m() {
  ((d += 1), p());
  let e = !1;
  return () => {
    e || ((e = !0), --d, p());
  };
}
function h(e) {
  (0, u.useEffect)(() => (e ? m() : void 0), [e]);
}
function g(e) {
  return (f.add(e), () => f.delete(e));
}
function _() {
  return (0, u.useSyncExternalStore)(
    g,
    () => d > 0,
    () => !1,
  );
}
var v = (0, u.createContext)(!0),
  y = a(),
  b = 160,
  x = 80;
function S(e, t) {
  let n = (0, u.useRef)(null);
  if (!e) return {};
  let r = (e) => e.currentTarget.closest(`.modal`),
    i = (e, t) => {
      e && (e.style.transform = t > 0 ? `translateY(${t}px)` : ``);
    },
    a = (e) => {
      let t = r(e);
      return (t?.classList.remove(`modal--dragging`), t);
    };
  return {
    onPointerDown: (e) => {
      e.target.closest(`button, a, input, select, textarea`) ||
        ((n.current = { y: e.clientY, id: e.pointerId }),
        e.currentTarget.setPointerCapture?.(e.pointerId),
        r(e)?.classList.add(`modal--dragging`));
    },
    onPointerMove: (e) => {
      n.current?.id === e.pointerId && i(r(e), e.clientY - n.current.y);
    },
    onPointerUp: (e) => {
      let r = n.current;
      n.current = null;
      let o = a(e);
      r && (e.clientY - r.y > Math.max(x, (o?.offsetHeight ?? 0) / 4) ? t() : i(o, 0));
    },
    onPointerCancel: (e) => {
      ((n.current = null), i(a(e), 0));
    },
  };
}
function C({
  open: e,
  onClose: t,
  label: r,
  title: i,
  titleAside: a,
  closeButton: s = !1,
  closeOnOutsideClick: c = !0,
  footer: d,
  footerOnlyCloses: f = !1,
  id: p,
  role: m = `dialog`,
  size: g = `md`,
  initialFocusRef: _,
  keepMounted: x = !1,
  presentation: C = `auto`,
  children: w,
}) {
  let T = (0, u.useRef)(null),
    E = (0, u.useRef)(t);
  ((0, u.useEffect)(() => {
    E.current = t;
  }, [t]),
    (0, u.useEffect)(() => (e ? n(() => E.current()) : void 0), [e]));
  let D = C === `sheet` || (C === `auto` && m === `dialog` && o()),
    O = S(D && c, () => E.current()),
    k = D && c;
  ((0, u.useEffect)(() => {
    (e && (_?.current ?? T.current)?.focus(), e && T.current && (T.current.style.transform = ``));
  }, [_, e]),
    h(e));
  let [A, j] = (0, u.useState)(e),
    [M, N] = (0, u.useState)(!1);
  return (
    e && !A && j(!0),
    e && M && N(!1),
    !e && A && (j(!1), D && N(!0)),
    (0, u.useEffect)(() => {
      if (!M) return;
      let e = setTimeout(() => N(!1), b);
      return () => clearTimeout(e);
    }, [M]),
    !e && !M && !x
      ? null
      : (0, l.createPortal)(
          (0, y.jsx)(`div`, {
            className: `modal-overlay${D ? ` modal-overlay--sheet` : ``}${M ? ` modal-overlay--leaving` : ``}`,
            hidden: !e && !M,
            "aria-hidden": M || void 0,
            onClick: (e) => {
              c && e.target === e.currentTarget && t();
            },
            onKeyDown: (e) => {
              e.key === `Escape` && (t(), e.stopPropagation());
            },
            children: (0, y.jsxs)(`div`, {
              ref: T,
              id: p,
              className: `modal modal--${g}${D ? ` modal--sheet` : ``}${M ? ` modal--leaving` : ``}`,
              role: m,
              "aria-modal": `true`,
              "aria-label": r,
              tabIndex: -1,
              children: [
                D &&
                  (0, y.jsx)(`div`, {
                    className: `modal-grip`,
                    "data-testid": `modal-grip`,
                    "aria-hidden": `true`,
                    ...O,
                    children: (0, y.jsx)(`span`, {}),
                  }),
                i &&
                  (0, y.jsxs)(`header`, {
                    className: `modal-header`,
                    ...O,
                    children: [
                      (0, y.jsx)(`h2`, {
                        className: `modal-title`,
                        "data-aside": a ? `` : void 0,
                        children: i,
                      }),
                      a,
                      s &&
                        !k &&
                        (0, y.jsx)(`button`, {
                          type: `button`,
                          className: `modal-close`,
                          "aria-label": `Đóng`,
                          onClick: t,
                          children: `×`,
                        }),
                    ],
                  }),
                (0, y.jsx)(`div`, {
                  className: `modal-body`,
                  children: (0, y.jsx)(v.Provider, { value: e, children: w }),
                }),
                d && !(f && k) && (0, y.jsx)(`footer`, { className: `modal-footer`, children: d }),
              ],
            }),
          }),
          document.body,
        )
  );
}
function w({
  open: e,
  message: t,
  confirmLabel: n,
  cancelLabel: r,
  tone: i = `default`,
  onConfirm: a,
  onCancel: o,
}) {
  let s = (0, u.useRef)(null);
  return (0, y.jsx)(C, {
    open: e,
    onClose: o,
    label: t,
    role: `alertdialog`,
    size: `sm`,
    initialFocusRef: s,
    footer: (0, y.jsxs)(`div`, {
      className: `modal-actions`,
      children: [
        (0, y.jsx)(`button`, { ref: s, type: `button`, className: `btn`, onClick: o, children: r }),
        (0, y.jsx)(`button`, {
          type: `button`,
          className: `btn btn--${i === `danger` ? `danger` : `primary`}`,
          onClick: a,
          children: n,
        }),
      ],
    }),
    children: (0, y.jsx)(`p`, { className: `modal-message`, children: t }),
  });
}
function T({ open: e, message: n, link: i, action: a, onClose: o }) {
  let s = (0, u.useRef)(null),
    [c, l] = (0, u.useState)(!1);
  return (0, y.jsxs)(C, {
    open: e,
    onClose: o,
    label: n,
    role: `alertdialog`,
    size: `sm`,
    initialFocusRef: s,
    footer: (0, y.jsxs)(`div`, {
      className: a ? `modal-actions` : `modal-actions modal-actions--fit`,
      children: [
        i &&
          (0, y.jsx)(`a`, {
            className: `btn`,
            href: i.href,
            target: `_blank`,
            rel: `noopener noreferrer`,
            onClick: (e) => {
              t.isNativePlatform() && (e.preventDefault(), l(!1), r(i.href).catch(() => l(!0)));
            },
            children: i.label,
          }),
        (0, y.jsx)(`button`, {
          ref: s,
          type: `button`,
          className: `btn`,
          onClick: o,
          children: `OK`,
        }),
        a &&
          (0, y.jsx)(`button`, {
            type: `button`,
            className: `btn btn--primary`,
            onClick: a.onClick,
            children: a.label,
          }),
      ],
    }),
    children: [
      (0, y.jsx)(`p`, { className: `modal-message`, children: n }),
      c &&
        (0, y.jsx)(`p`, {
          role: `alert`,
          children: `Không mở được trình duyệt. Hãy sao chép link và mở trong trình duyệt của bạn.`,
        }),
    ],
  });
}
export { h as a, v as i, C as n, _ as o, T as r, c as s, w as t };
