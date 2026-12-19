import { t as e } from "./react-Cvdyeg_0.js";
import { t } from "./native-D6ze-CHf.js";
import { W as n, at as r, tt as i } from "./index-CZ_B3WAM.js";
var a = e();
function o(e, o, s = 1 / 0) {
  let c = (0, a.useRef)(null);
  (0, a.useEffect)(() => {
    let a = c.current;
    ((c.current = e),
      !(e === null || a === null || e === a || e <= 0 || e > s) &&
        (e <= o
          ? (n(r.tick, { volume: 0.65, category: `game` }), t() && i(`place`))
          : n(e % 2 ? r.clockTick : r.clockTock, { volume: 0.55, category: `game` })));
  }, [s, e, o]);
}
export { o as t };
