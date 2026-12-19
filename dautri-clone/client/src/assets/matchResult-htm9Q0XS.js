import { un as e } from "./dist-BHXiPZMe.js";
import { c as t, s as n } from "./ranked-CFpZhC6v.js";
var r = `lo-to`,
  i = e(r),
  a = { signIn: !0, ranked: !0, ratings: !0, disabledGames: [] },
  o = a.ratings ? `Trận xếp hạng` : `Trận ghép đối thủ`;
function s(e) {
  return !a.disabledGames.includes(e) && !i.includes(e);
}
function c(e) {
  return e ? `Trận chơi nhanh` : o;
}
var l = { resignation: `đầu hàng`, timeout: `hết giờ`, forfeit: `bỏ cuộc` };
function u(e, t, n) {
  let r = l[n],
    i = (e.matchPlayers ?? e.players).find((e) => e.seat === t)?.name;
  return r && i ? `${i} ${r}` : null;
}
function d({
  session: e,
  seats: t,
  keepOrder: n = !1,
  winner: r,
  mySeat: i,
  reason: o,
  detail: s,
  standIn: c,
}) {
  let l = e.matchPlayers ?? e.players,
    u = (e) => {
      let t = l.find((t) => t.seat === e);
      if (t) return t;
      let n = c?.(e);
      return n
        ? {
            sessionId: `seat-${e}`,
            name: n.name,
            avatar: n.avatar,
            seat: e,
            level: void 0,
            rated: void 0,
          }
        : null;
    },
    d = e.matchPlayers
      ? (e.matchPlayers.find((t) => t.sessionId === e.sessionId)?.seat ?? null)
      : i,
    p = r ? (d ? (r === d ? `Bạn thắng` : `Bạn thua`) : `${u(r)?.name ?? `Đối thủ`} thắng`) : `Hòa`,
    m = d ? (r ? (r === d ? `win` : `lose`) : `draw`) : void 0;
  return {
    headline: p,
    entries: (!n && d && t.includes(d) ? [d, ...t.filter((e) => e !== d)] : t).flatMap((t) => {
      let n = u(t);
      if (!n) return [];
      let i = {
        id: n.sessionId,
        name: n.name,
        avatar: n.avatar,
        me: n.sessionId === e.sessionId,
        ...(n.level ? { level: n.level } : {}),
      };
      (e.ranked ||
        (r
          ? r === t && (i.nameMark = { label: `Thắng`, tone: `ready` })
          : (i.nameMark = { label: `Hòa` })),
        s && (i.detail = s(t)));
      let o = e.ranked && !e.unrated && a.ratings ? f(e.ratingResult, t, n.rated !== !1) : null;
      return (o && (i.status = o), [i]);
    }),
    ...(o ? { reason: o } : {}),
    ...(m ? { outcome: m } : {}),
  };
}
function f(e, r, i) {
  if (!e) return { label: `Elo: …` };
  let a = e.changes[r];
  if (!a) return null;
  let o = n(a.after);
  if (!i) return { label: `Elo: ${o}` };
  let s = Math.round(a.after) - Math.round(a.before);
  return { label: `Elo: ${o} (${t(a)})`, tone: s > 0 ? `ready` : s < 0 ? `warn` : `neutral` };
}
export { s as a, o as i, u as n, c as o, a as r, i as s, d as t };
