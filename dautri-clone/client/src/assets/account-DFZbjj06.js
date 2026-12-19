var e = [
    `Mèo`,
    `Chó`,
    `Gà`,
    `Vịt`,
    `Thỏ`,
    `Gấu`,
    `Cọp`,
    `Rồng`,
    `Cá`,
    `Heo`,
    `Khỉ`,
    `Nai`,
    `Sóc`,
    `Cú`,
  ],
  t = [`Ngầu`, `Lạnh`, `Xinh`, `Lầy`, `Khỏe`, `Vui`, `Bựa`, `Tinh`, `Hiền`, `Lì`, `Cute`, `Mập`];
function n(n = Math.random) {
  let r = (e) => e[Math.floor(n() * e.length)],
    i = 10 + Math.floor(n() * 90);
  return `${r(e)} ${r(t)} ${i}`;
}
var r = 9999,
  i = `presence:standing`,
  a = /^[a-z0-9_.]+$/,
  o = new Set([
    `admin`,
    `administrator`,
    `dautri`,
    `guest`,
    `mod`,
    `moderator`,
    `root`,
    `support`,
    `system`,
  ]);
function s(e) {
  if (typeof e != `string`) return null;
  let t = e.trim().replace(/^@/, ``).toLowerCase();
  return t.length < 3 ||
    t.length > 15 ||
    !a.test(t) ||
    t.startsWith(`.`) ||
    t.endsWith(`.`) ||
    t.includes(`..`) ||
    o.has(t)
    ? null
    : t;
}
function c(e) {
  return typeof e == `string` && e.length >= 8 && e.length <= 72;
}
var l = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function u(e) {
  if (typeof e != `string`) return null;
  let t = e.trim().toLowerCase();
  return t.length <= 254 && l.test(t) ? t : null;
}
function d(e) {
  if (typeof e != `string`) return null;
  let t = e.replace(/\s+/g, ` `).trim();
  return Array.from(t).length > 12 || !/^[\p{L}\p{M}\p{Nd} ]*$/u.test(t) || /\p{Nd}{5}/u.test(t)
    ? null
    : t === `` || /\p{L}/u.test(t)
      ? t
      : null;
}
function f(e) {
  if (typeof e != `string` || /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(e)) return null;
  let t = e
    .replace(
      /\r\n?/g,
      `
`,
    )
    .split(`
`)
    .map((e) => e.replace(/[^\S\n]+/g, ` `).trim())
    .join(`
`)
    .replace(
      /\n{3,}/g,
      `

`,
    )
    .trim();
  return Array.from(t).length <= 160 ? t : null;
}
function p(e) {
  return e.displayName.trim() || `@${e.username}`;
}
export { d as a, s as c, c as i, n as l, i as n, u as o, p as r, f as s, r as t };
