import { a as e } from "./navigation-Cl6zZvYU.js";
import { t } from "./react-Cvdyeg_0.js";
import { a as n } from "./Icon-CZ0agIQm.js";
import { t as r } from "./jsx-runtime-NZYk81nU.js";
var i = t(),
  a = r();
function o({ src: e, tint: t, size: r = 20 }) {
  return t
    ? (0, a.jsx)(`span`, {
        className: `pixel-select-icon`,
        style: { color: t, width: r, height: r },
        children: (0, a.jsx)(n, { src: e, size: r, pixelated: !0 }),
      })
    : (0, a.jsx)(`img`, { className: `pixel-select-icon`, src: e, alt: ``, width: 20, height: 20 });
}
function s({ value: t, options: n, onChange: r, disabled: s = !1, labelledBy: c }) {
  let l = (0, i.useId)(),
    u = (0, i.useRef)(null),
    d = (0, i.useRef)(null),
    [f, p] = (0, i.useState)(!1);
  (0, i.useEffect)(
    () =>
      f
        ? e(() => {
            (p(!1), d.current?.focus());
          })
        : void 0,
    [f],
  );
  let [m, h] = (0, i.useState)(0),
    [g, _] = (0, i.useState)(null),
    v = Math.max(
      0,
      n.findIndex((e) => e.value === t),
    ),
    y = n[v],
    b = n.some((e) => e.icon);
  ((0, i.useLayoutEffect)(() => {
    if (!f) return;
    let e = () => {
      let e = d.current?.getBoundingClientRect();
      e && _({ left: e.left, top: e.bottom - 1, width: e.width });
    };
    return (
      e(),
      window.addEventListener(`resize`, e),
      window.addEventListener(`scroll`, e, !0),
      () => {
        (window.removeEventListener(`resize`, e), window.removeEventListener(`scroll`, e, !0));
      }
    );
  }, [f]),
    (0, i.useEffect)(() => {
      if (!f) return;
      let e = (e) => {
        u.current?.contains(e.target) ||
          (e.preventDefault(), e.stopPropagation(), p(!1), d.current?.focus());
      };
      return (
        document.addEventListener(`click`, e, !0),
        () => {
          document.removeEventListener(`click`, e, !0);
        }
      );
    }, [f]));
  function x() {
    (h(v), p(!0));
  }
  function S(e) {
    let i = n[e];
    i && !i.disabled && (p(!1), i.value !== t && r(i.value));
  }
  function C(e, t) {
    for (let r = e + t; r >= 0 && r < n.length; r += t) if (!n[r]?.disabled) return r;
    return e;
  }
  function w(e) {
    if (!f) {
      [`ArrowDown`, `ArrowUp`, `Enter`, ` `].includes(e.key) && (e.preventDefault(), x());
      return;
    }
    switch (e.key) {
      case `ArrowDown`:
      case `ArrowUp`:
        (e.preventDefault(), h((t) => C(t, e.key === `ArrowDown` ? 1 : -1)));
        break;
      case `Enter`:
      case ` `:
        (e.preventDefault(), S(m));
        break;
      case `Escape`:
        (e.preventDefault(), e.stopPropagation(), p(!1));
        break;
      case `Tab`:
        p(!1);
    }
  }
  return (0, a.jsxs)(`div`, {
    ref: u,
    className: `pixel-select-root`,
    children: [
      (0, a.jsxs)(`button`, {
        ref: d,
        type: `button`,
        role: `combobox`,
        className: `pixel-select`,
        "data-open": f || void 0,
        "data-icons": b || void 0,
        "aria-labelledby": c,
        "aria-haspopup": `listbox`,
        "aria-expanded": f,
        "aria-controls": l,
        "aria-activedescendant": f ? `${l}-${m}` : void 0,
        disabled: s,
        onClick: () => (f ? p(!1) : x()),
        onKeyDown: w,
        children: [
          y?.icon && (0, a.jsx)(o, { src: y.icon, tint: y.tint, size: y.iconSize }),
          y?.label,
        ],
      }),
      f &&
        g &&
        (0, a.jsx)(`ul`, {
          id: l,
          role: `listbox`,
          className: `pixel-select-list`,
          "data-icons": b || void 0,
          "aria-labelledby": c,
          style: { left: g.left, top: g.top, minWidth: g.width },
          children: n.map((e, t) =>
            (0, a.jsxs)(
              `li`,
              {
                id: `${l}-${t}`,
                role: `option`,
                "aria-selected": t === v,
                "aria-disabled": e.disabled || void 0,
                "data-active": t === m || void 0,
                onPointerEnter: () => !e.disabled && h(t),
                onClick: () => {
                  (S(t), d.current?.focus());
                },
                children: [
                  e.icon && (0, a.jsx)(o, { src: e.icon, tint: e.tint, size: e.iconSize }),
                  e.label,
                ],
              },
              String(e.value),
            ),
          ),
        }),
    ],
  });
}
export { s as t };
