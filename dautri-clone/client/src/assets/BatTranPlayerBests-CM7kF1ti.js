import { Vt as e } from "./dist-BHXiPZMe.js";
import { t } from "./react-Cvdyeg_0.js";
import { t as n } from "./jsx-runtime-NZYk81nU.js";
import { t as r } from "./durations-BjkD03jh.js";
import { n as i } from "./bestsApi-DJNhWTCe.js";
var a = t(),
  o = n();
function s({ username: t }) {
  let [n, s] = (0, a.useState)(null);
  return (
    (0, a.useEffect)(() => {
      let e = new AbortController();
      return (
        i(t, e.signal)
          .then((e) => s(e ? { username: t, bests: e.bests } : null))
          .catch(() => {
            e.signal.aborted || s(null);
          }),
        () => e.abort()
      );
    }, [t]),
    n?.username === t
      ? (0, o.jsx)(`dl`, {
          className: `player-sheet-facts bt-player-bests`,
          "aria-label": `Kỷ lục Bát Trận`,
          children: e.map((e) => {
            let t = n.bests[`${e}`];
            return (0, o.jsxs)(
              `div`,
              {
                className: `player-fact`,
                children: [
                  (0, o.jsxs)(`dt`, { children: [`Kỷ lục `, r[e]] }),
                  (0, o.jsx)(`dd`, { children: t ? t.score.toLocaleString(`vi-VN`) : `-` }),
                ],
              },
              e,
            );
          }),
        })
      : null
  );
}
export { s as default };
