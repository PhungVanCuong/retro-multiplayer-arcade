import { kt as e } from "./dist-BHXiPZMe.js";
function t(e) {
  let t = {};
  for (let [n, r] of Object.entries(e)) {
    let e = /([^/]+)\/([^/]+)\.[^./]+$/.exec(n);
    if (!e) continue;
    let [, i, a] = e;
    (t[i] ??= {})[a] = r;
  }
  return t;
}
function n(e, t, n) {
  let r = e[t] ?? {},
    i = n.filter((e) => !r[e]);
  if (i.length > 0) throw Error(`Art folder "${t}" is missing: ${i.join(`, `)}`);
  return Object.fromEntries(n.map((e) => [e, r[e]]));
}
function r(t, n, r, i) {
  return r[e(t, n, i)];
}
export { r as n, n as r, t };
