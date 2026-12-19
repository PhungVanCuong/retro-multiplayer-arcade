import "./dist-BHXiPZMe.js";
import { t as e } from "./dailyApi-CNFb5PGz.js";
async function t(t) {
  let n = await e(null, t),
    r = n.mine?.best;
  return {
    today: n.today,
    ready: n.stars !== null,
    players: n.players,
    runs: 3,
    used: n.mine?.attempts ?? 0,
    playing: n.mine?.exploring ?? !1,
    best: r ? { rank: r.rank, score: r.score } : null,
    stars: n.stars,
    ...(n.canPlay === void 0 ? {} : { canPlay: n.canPlay }),
  };
}
export { t as scoundrelDailyCard };
