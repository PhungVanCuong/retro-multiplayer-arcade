import { t as e } from "./react-Cvdyeg_0.js";
var t = e();
function n(e, n) {
  let [r, i] = (0, t.useState)({ start: null, now: 0 });
  (0, t.useEffect)(() => {
    if (!n) return;
    let e = Date.now(),
      t = () => i({ start: e, now: Date.now() }),
      r = window.setTimeout(t, 0),
      a = window.setInterval(t, 250);
    return () => {
      (window.clearTimeout(r), window.clearInterval(a));
    };
  }, [n]);
  let { start: a, now: o } = r;
  return e && e <= o ? o - e : a === null ? 0 : Math.max(0, o - a);
}
function r(e) {
  let t = Math.floor(e / 1e3),
    n = Math.floor(t / 3600),
    r = Math.floor((t % 3600) / 60),
    i = String(t % 60).padStart(2, `0`);
  return n ? `${n}:${String(r).padStart(2, `0`)}:${i}` : `${r}:${i}`;
}
function i(e) {
  let t = Math.floor(e / 6e4);
  if (t < 1) return `Mới mở`;
  let n = Math.floor(t / 60);
  return n ? (t % 60 ? `${n} giờ ${t % 60} phút` : `${n} giờ`) : `${t} phút`;
}
export { i as n, n as r, r as t };
