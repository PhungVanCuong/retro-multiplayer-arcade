import { t as e } from "./react-Cvdyeg_0.js";
import { t } from "./native-D6ze-CHf.js";
var n = e(),
  r = `/assets/`,
  i = new Set(),
  a = new Set(),
  o = !1;
function s() {
  if (!o) {
    o = !0;
    for (let e of a) e();
  }
}
function c(e) {
  if (o || !e || t()) return;
  let n;
  try {
    n = new URL(e, window.location.href);
  } catch {
    return;
  }
  n.origin === window.location.origin &&
    n.pathname.startsWith(r) &&
    !i.has(n.pathname) &&
    (i.add(n.pathname),
    fetch(n.href, { cache: `no-store` }).then(
      (e) => {
        e.ok && e.headers.get(`content-type`)?.includes(`text/html`) && s();
      },
      () => i.delete(n.pathname),
    ));
}
function l() {
  let e = (e) => {
    e.target instanceof HTMLImageElement && c(e.target.currentSrc || e.target.src);
  };
  return (
    window.addEventListener(`error`, e, !0), () => window.removeEventListener(`error`, e, !0)
  );
}
function u(e) {
  return (a.add(e), () => a.delete(e));
}
function d() {
  return (0, n.useSyncExternalStore)(
    u,
    () => o,
    () => !1,
  );
}
export { d as n, l as r, c as t };
