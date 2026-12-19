import { n as e, t } from "./colyseusClient-W0DDQj7-.js";
async function n(n, r, i) {
  let a = t.auth.token,
    o = await fetch(`${e}/api/bat-tran/bests?mode=${n}${r === null ? `` : `&month=${r}`}`, {
      signal: i,
      headers: a ? { Authorization: `Bearer ${a}` } : {},
    });
  if (!o.ok) throw Error(`Bát Trận board request failed (${o.status})`);
  return o.json();
}
async function r(t, n) {
  let r = await fetch(`${e}/api/bat-tran/bests/${encodeURIComponent(t)}`, { signal: n });
  if (r.status === 404) return null;
  if (!r.ok) throw Error(`Bát Trận bests request failed (${r.status})`);
  return r.json();
}
export { r as n, n as t };
