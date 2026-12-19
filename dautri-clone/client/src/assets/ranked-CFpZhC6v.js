var e = `ranked_queue`,
  t = `queue:status`,
  n = `queue:matched`,
  r = 4001,
  i = `ranked:result`,
  a = `ranked:cancelled`,
  o = 252e5;
function s(e = Date.now()) {
  let t = new Date(new Date(e).getTime() + o);
  return Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 1) - o;
}
function c(e, t = !0) {
  return t ? String(Math.round(e)) : `?`;
}
function l(e) {
  let t = Math.round(e.after) - Math.round(e.before);
  return t === 0 ? `±0` : t > 0 ? `+${t}` : `−${-t}`;
}
export { e as a, l as c, a as i, s as l, r as n, i as o, t as r, c as s, n as t };
