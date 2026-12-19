import "./dist-BHXiPZMe.js";
import { f as e } from "./signIn-B_UlDNQN.js";
import { a as t, r as n, t as r } from "./ranked-CFpZhC6v.js";
import { t as i } from "./react-Cvdyeg_0.js";
import { r as a } from "./matchResult-htm9Q0XS.js";
import { r as o, t as s } from "./colyseusClient-W0DDQj7-.js";
import { Xt as c } from "./index-CZ_B3WAM.js";
var l = `quick_play`,
  u = `quick:matched`,
  d = `quick:offer`,
  f = `quick:answer`,
  p = `quick:offer-gone`,
  m = `quick:found`,
  h = i(),
  g = Promise.resolve();
function _(i, _ = null) {
  let [v, y] = (0, h.useState)({ phase: `joining` });
  return (
    (0, h.useEffect)(() => {
      let h = !0,
        v,
        b = g;
      g = new Promise((e) => {
        v = e;
      });
      let x = null,
        S = !1,
        C = !1;
      return (
        b.then(async () => {
          if (!h) {
            v();
            return;
          }
          let g = () =>
              _
                ? s.joinOrCreate(l, { gameId: i, ..._, presenceId: c() })
                : s.joinOrCreate(t, { gameId: i }),
            b = !!s.auth.token,
            w = !1;
          try {
            try {
              x = await g();
            } catch (t) {
              if (!b || t?.code !== 401 || ((w = !0), await e().catch(() => {}), !_ || !h)) throw t;
              x = await g();
            }
          } catch (e) {
            if ((v(), !h)) return;
            let { code: t, message: n } = e ?? {};
            y({
              phase: `error`,
              message: w
                ? `Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.`
                : t === 401
                  ? a.ratings
                    ? `Đăng nhập để chơi xếp hạng.`
                    : `Đăng nhập để tìm đối thủ.`
                  : t === 403 && typeof n == `string` && n
                    ? n
                    : `Không vào được hàng chờ. Hãy thử lại.`,
            });
            return;
          }
          if (
            (x.onLeave((e) => {
              if (((S = !0), v(), h && !C)) {
                if (e === 4002) {
                  y({ phase: `missed` });
                  return;
                }
                y({
                  phase: `error`,
                  message:
                    e === 4001
                      ? `Bạn đang tìm trận ở một tab khác.`
                      : e === o.SERVER_SHUTDOWN
                        ? `Máy chủ bảo trì nên hàng chờ đã đóng. Hãy quay lại sau ít phút.`
                        : `Mất kết nối với hàng chờ.`,
                });
              }
            }),
            !h)
          ) {
            x.leave();
            return;
          }
          if (
            (y({ phase: `waiting`, status: null, playBot: () => x?.send(`queue:bot`) }),
            x.onMessage(n, (e) => {
              h &&
                y((t) =>
                  t.phase === `offered`
                    ? t
                    : {
                        phase: `waiting`,
                        status: e,
                        roomGone: t.phase === `waiting` && t.roomGone,
                      },
                );
            }),
            x.onMessage(_ ? u : r, ({ opponent: e, reservation: t }) => {
              h &&
                ((C = !0),
                y({ phase: `matched`, opponent: e, startsAt: Date.now() + 1e4, reservation: t }));
            }),
            _)
          ) {
            let e = x;
            (e.onMessage(d, ({ players: t, capacity: n }) => {
              if (!h) return;
              let r = Date.now();
              y({
                phase: `offered`,
                players: t,
                capacity: n,
                offeredAt: r,
                expiresAt: r + 1e4,
                answer: (t) => {
                  (e.send(f, { accept: t }), t || y({ phase: `waiting`, status: null }));
                },
              });
            }),
              e.onMessage(p, () => {
                h && y({ phase: `waiting`, status: null, roomGone: !0 });
              }),
              x.onMessage(m, ({ reservation: e }) => {
                h && ((C = !0), y({ phase: `found`, reservation: e }));
              }));
          }
        }),
        () => {
          ((h = !1), x && !S && x.leave());
        }
      );
    }, [i]),
    v
  );
}
export { _ as t };
