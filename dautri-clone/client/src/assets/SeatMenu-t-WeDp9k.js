import { t as e } from "./react-Cvdyeg_0.js";
import { a as t } from "./Icon-CZ0agIQm.js";
import { t as n } from "./jsx-runtime-NZYk81nU.js";
import { s as r } from "./Modal-D1yP-8ds.js";
var i = e(),
  a = r(),
  o = n(),
  s = 168,
  c = 40;
function l({ anchor: e, items: n, onClose: r }) {
  let l = (0, i.useRef)(null),
    u = (0, i.useMemo)(() => {
      let t = e.getBoundingClientRect(),
        r = Math.max(8, Math.min(t.left + 8, window.innerWidth - s - 8)),
        i = t.bottom + 4,
        a = n.length * c + 8;
      return { left: r, top: i + a > window.innerHeight - 8 ? Math.max(8, t.top - a - 4) : i };
    }, [e, n.length]);
  return (
    (0, i.useEffect)(() => l.current?.focus({ preventScroll: !0 }), []),
    (0, i.useEffect)(() => {
      let e = (e) => {
        e.key === `Escape` && r();
      };
      return (
        window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e)
      );
    }, [r]),
    (0, a.createPortal)(
      (0, o.jsx)(`div`, {
        className: `seat-menu-veil`,
        onPointerDown: r,
        children: (0, o.jsx)(`div`, {
          className: `seat-menu`,
          role: `menu`,
          style: { top: u.top, left: u.left, width: s },
          onPointerDown: (e) => e.stopPropagation(),
          children: n.map((e, n) =>
            (0, o.jsxs)(
              `button`,
              {
                ref: n === 0 ? l : void 0,
                type: `button`,
                role: `menuitem`,
                className: `seat-menu-item`,
                "data-tone": e.tone,
                onClick: () => {
                  (r(), e.onPick());
                },
                children: [
                  (0, o.jsx)(t, { src: e.icon, size: 24, pixelated: !0 }),
                  (0, o.jsx)(`span`, { children: e.label }),
                ],
              },
              e.label,
            ),
          ),
        }),
      }),
      document.body,
    )
  );
}
export { l as t };
