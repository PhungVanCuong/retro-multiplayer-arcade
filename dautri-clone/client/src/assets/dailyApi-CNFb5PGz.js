import { n as e, t } from "./colyseusClient-W0DDQj7-.js";
async function n(n, r) {
  let i = t.auth.token,
    a = n ? `?day=${encodeURIComponent(n)}` : ``,
    o = await fetch(`${e}/api/scoundrel/daily${a}`, {
      signal: r,
      headers: i ? { Authorization: `Bearer ${i}` } : {},
    });
  if (!o.ok) throw Error(`Daily board request failed (${o.status})`);
  return o.json();
}
export { n as t };
