import { t as e } from "./react-Cvdyeg_0.js";
import { t } from "./jsx-runtime-NZYk81nU.js";
var n = e(),
  r = t();
function i({ label: e, children: t }) {
  let i = (0, n.useRef)(null);
  return (
    (0, n.useLayoutEffect)(() => {
      let e = i.current,
        t = e?.offsetParent;
      if (!e || !(t instanceof HTMLElement)) return;
      let n = document.documentElement.clientWidth - 4,
        r = t.getBoundingClientRect().left,
        a = getComputedStyle(e).translate;
      if (a && a !== `none`) {
        let i = r + t.offsetWidth / 2,
          a = e.offsetWidth / 2;
        i + a > n ? (e.dataset.end = ``) : i - a < 4 && (e.dataset.start = ``);
        return;
      }
      r + e.offsetLeft + e.offsetWidth > n && (e.dataset.end = ``);
    }, []),
    (0, r.jsx)(`p`, {
      ref: i,
      className: `seat-card-bubble`,
      "aria-live": `polite`,
      "aria-label": e,
      children: t,
    })
  );
}
export { i as t };
