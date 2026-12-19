function e(e) {
  let t = e.matchStatus === `won` || e.matchStatus === `draw`,
    n = e.matchPlayers;
  if (!t || !n) return e;
  let r = e.state?.players ?? {},
    i = e.knownPlayers ?? {},
    a = {};
  for (let e of n) {
    let t = r[e.sessionId],
      n = t && t.seat === e.seat ? t : i[e.sessionId];
    n && (a[e.sessionId] = n);
  }
  return { ...e, players: n, state: { ...e.state, players: a } };
}
export { e as t };
