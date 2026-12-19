const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/web-DjcKQL8f.js", "assets/dist-Dhrj-3P3.js"]),
) => i.map((i) => d[i]);
import { i as e } from "./dist-Dhrj-3P3.js";
import { t } from "./preload-helper-BZ1Pz5am.js";
var n = e(`Share`, {
  web: () =>
    t(() => import(`./web-DjcKQL8f.js`).then((e) => new e.ShareWeb()), __vite__mapDeps([0, 1])),
});
async function r(e, t) {
  try {
    return (
      await n.share({
        title: `Vào phòng ${t}`,
        text: `Vào chơi ${t} với mình trên Đấu Trí`,
        url: e,
        dialogTitle: `Mời bạn vào phòng`,
      }),
      !0
    );
  } catch {
    return !1;
  }
}
async function i(e, t) {
  try {
    return (
      await n.share({
        title: t,
        text: `${t} trên Đấu Trí`,
        url: e,
        dialogTitle: `Chia sẻ trang người chơi`,
      }),
      !0
    );
  } catch {
    return !1;
  }
}
export { r as n, i as t };
