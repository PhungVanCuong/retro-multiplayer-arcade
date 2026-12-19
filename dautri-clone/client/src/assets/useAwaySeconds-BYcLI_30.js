import { yt as e } from "./dist-BHXiPZMe.js";
import { t } from "./react-Cvdyeg_0.js";
var n = t();
function r(e) {
  return `${e.waiting ? `Đang chờ` : `Giữ ghế`} ${e.left}s`;
}
function i(e) {
  return `${e.waiting ? `Chờ` : `Giữ`} ${e.left}s`;
}
var a = {};
function o(t, r) {
  let i = (0, n.useMemo)(
      () =>
        t
          .filter((e) => e.connected === !1)
          .map((e) => `${e.sessionId}:${e.awayWait ?? 0}`)
          .join(`,`),
      [t],
    ),
    [o, s] = (0, n.useState)(a),
    c = (0, n.useRef)(new Map());
  return (
    (0, n.useEffect)(() => {
      let t = i
          ? i.split(`,`).map((e) => {
              let [t, n] = e.split(`:`);
              return { id: t, wait: Number(n) || 0 };
            })
          : [],
        n = c.current,
        o = Date.now();
      for (let e of n.keys()) t.some((t) => t.id === e) || n.delete(e);
      for (let { id: i, wait: a } of t) {
        let t = e(r);
        n.has(i) || n.set(i, { at: o, wait: Math.min(a, t), hold: t });
      }
      let l = () => {
          let e = Date.now();
          s(
            t.length === 0
              ? a
              : Object.fromEntries(
                  t.map(({ id: t }) => {
                    let r = n.get(t),
                      i = Math.floor((e - r.at) / 1e3),
                      a = i < r.wait;
                    return [t, { left: Math.max(0, (a ? r.wait : r.hold) - i), waiting: a }];
                  }),
                ),
          );
        },
        u = window.setTimeout(l, 0),
        d = t.length > 0 ? window.setInterval(l, 1e3) : void 0;
      return () => {
        (window.clearTimeout(u), window.clearInterval(d));
      };
    }, [i, r]),
    o
  );
}
export { i as n, o as r, r as t };
