import { t as e } from "./react-Cvdyeg_0.js";
import { t } from "./jsx-runtime-NZYk81nU.js";
import { n, t as r } from "./useAwaySeconds-BYcLI_30.js";
var i = e(),
  a = t();
function o(e) {
  let t = [];
  for (let n = e.parentElement; n && t.length < 4; n = n.parentElement)
    getComputedStyle(n).display !== `inline` && t.push(n);
  return t;
}
function s({ away: e }) {
  let t = (0, i.useRef)(null),
    [s, c] = (0, i.useState)(!1),
    l = r(e);
  return (
    (0, i.useLayoutEffect)(() => {
      let e = t.current;
      if (!e) return;
      let n = o(e),
        r = () => c(n.some((e) => e.scrollWidth > e.clientWidth));
      r();
      let i = !0;
      document.fonts?.ready.then(() => {
        i && r();
      });
      let a = typeof ResizeObserver > `u` ? null : new ResizeObserver(r);
      for (let e of n) a?.observe(e);
      return () => {
        ((i = !1), a?.disconnect());
      };
    }, [l]),
    (0, a.jsxs)(`span`, {
      className: `away-text`,
      "data-short": s || void 0,
      children: [
        (0, a.jsx)(`span`, {
          ref: t,
          className: `away-text-full`,
          "aria-hidden": s || void 0,
          children: l,
        }),
        s && (0, a.jsx)(`span`, { className: `away-text-short`, children: n(e) }),
      ],
    })
  );
}
export { s as t };
