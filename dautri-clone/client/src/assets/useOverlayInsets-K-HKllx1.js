import { t as e } from "./react-Cvdyeg_0.js";
var t = e();
function n() {
  let [e, n] = (0, t.useState)({ top: 0, bottom: 0 }),
    r = (0, t.useCallback)((e, t) => {
      let r = (e) => n((n) => (n[t] === e ? n : { ...n, [t]: e })),
        i = e?.offsetParent;
      if (!e || !i) return;
      let a = () => {
        let n = t === `top` ? e.offsetTop + e.offsetHeight : i.clientHeight - e.offsetTop;
        r(Math.max(0, Math.round(n)));
      };
      a();
      let o = typeof ResizeObserver > `u` ? null : new ResizeObserver(a);
      return (
        o?.observe(e),
        o?.observe(i),
        () => {
          (o?.disconnect(), r(0));
        }
      );
    }, []);
  return {
    insets: e,
    topRef: (0, t.useCallback)((e) => r(e, `top`), [r]),
    bottomRef: (0, t.useCallback)((e) => r(e, `bottom`), [r]),
  };
}
export { n as t };
