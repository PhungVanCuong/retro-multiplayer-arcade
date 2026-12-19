import { t as e } from "./react-Cvdyeg_0.js";
var t = e();
function n() {
  let [e, n] = (0, t.useState)(null);
  return [
    (0, t.useCallback)((e) => {
      if (!e) return;
      let t = () => {
        let t = e.clientWidth,
          r = e.clientHeight;
        n((e) => (e?.width === t && e.height === r ? e : { width: t, height: r }));
      };
      t();
      let r = typeof ResizeObserver > `u` ? null : new ResizeObserver(t);
      return (r?.observe(e), () => r?.disconnect());
    }, []),
    e,
  ];
}
export { n as t };
