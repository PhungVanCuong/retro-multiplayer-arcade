import { m as e } from "./useGameSession-BmMjMxGP.js";
import { t } from "./react-Cvdyeg_0.js";
var n = t();
function r(t, { hold: r = !1, delayMs: i = 0 } = {}) {
  let { matchStatus: a } = t,
    o = e(a) !== null,
    [s, c] = (0, n.useState)(a === `playing`);
  a === `playing` && !s && c(!0);
  let l = s && o && a !== `waiting` ? (t.matchStartedAt ?? 0) : null,
    [u, d] = (0, n.useState)(null),
    [f, p] = (0, n.useState)(null),
    [m, h] = (0, n.useState)(null),
    [g, _] = (0, n.useState)(null);
  if (t.isSpectator) {
    let e = t.queuePosition > 0 ? null : l;
    g !== e && _(e);
  } else g !== null && (_(null), g === l && p(l));
  a === `playing` && (u !== null || f !== null || m !== null) && (d(null), p(null), h(null));
  let v = l !== null && !r && i > 0;
  (0, n.useEffect)(() => {
    if (!v) return;
    let e = window.setTimeout(() => d(l), i);
    return () => window.clearTimeout(e);
  }, [v, i, l]);
  let y = r || (l !== null && i > 0 && u !== l),
    b = l !== null && !y && f !== l,
    x = b && m === l,
    S = b && !x,
    C = o && !y && !b;
  return {
    inLobby: o,
    watched: s,
    showResult: S,
    showLobby: C,
    peeking: x,
    covered: S || C,
    dismissResult: () => p(l),
    peek: () => h(l),
    showResultAgain: () => h(null),
  };
}
export { r as t };
