import { _r as e, cr as t } from "./dist-BHXiPZMe.js";
var n = `/assets/am-tra-DJE4yAvf.svg`,
  r = `/assets/ba-toong-BKuMBCq0.svg`,
  i = `/assets/ban-cong-CUqadrjt.svg`,
  a = `/assets/bay-Dhi_yflv.svg`,
  o = `/assets/bep-BHtCfw4w.svg`,
  s = `/assets/chuong-ngua-D4HR-ulD.svg`,
  c = `/assets/dao-roc-giay-CMGMb3Fv.svg`,
  l = `/assets/gac-xep-BA4E-aVB.svg`,
  u = `/assets/ham-ruou-DhFTFdRB.svg`,
  d = `/assets/huong-DAS8Xgjz.svg`,
  f = `/assets/keo-DKA16IVP.svg`,
  p = `/assets/khan-lua-Cp0dy4mm.svg`,
  m = `/assets/khanh-ZaolrLSs.svg`,
  h = `/assets/mai-2ryK_PFx.svg`,
  g = `/assets/minh-CtcLBJht.svg`,
  _ = `/assets/nha-kinh-CogHbwLh.svg`,
  v = `/assets/nha-xe-nHLkEawx.svg`,
  y = `/assets/ong-tiem-BNs9dvSe.svg`,
  b = `/assets/phong-an-DWY5j5Cd.svg`,
  x = `/assets/phong-khach-BGbq0aQ5.svg`,
  S = `/assets/phong-piano-D4UWmOgU.svg`,
  C = `/assets/phong-tranh-Dh-RK3Ap.svg`,
  w = `/assets/phuc-qRInE3Cc.svg`,
  T = `/assets/quan-_lvfQOXc.svg`,
  E = `/assets/ruou-vang-Bhn6Iajl.svg`,
  D = `/assets/sung-san-BPZMnVZr.svg`,
  O = `/assets/thu-phong-BPkRbNL7.svg`,
  k = `/assets/tung-DO8wk2zn.svg`,
  A = `/assets/tuong-dong-Dh-InqRu.svg`,
  j = `/assets/vuon-thong-DYtcbmcX.svg`,
  M = `/assets/vy-CfyPy3ng.svg`,
  N = { suspect: `#b33a2e`, place: `#2a7d7a`, weapon: `#8a6420` },
  P = [`#d94a3a`, `#8e5cc4`, `#2f6db5`, `#2e8b57`, `#d98a2b`, `#2a7d7a`];
function F(e) {
  return e ? e.avatar || `${e.bot ? `hsm-bot` : `hsm`}:${e.name}` : ``;
}
function I(e) {
  return e
    .split(/\s+/)
    .slice(0, 2)
    .map((e) => e[0]?.toUpperCase() ?? ``)
    .join(``);
}
function L(e, t, n) {
  if (t) return `Bạn`;
  let r = n ? /\d+$/.exec(e)?.[0] : void 0;
  if (r) return `M${r}`;
  let i = e.trim().split(/\s+/).at(-1) ?? e;
  return Array.from(i).slice(0, 4).join(``);
}
function R(n) {
  return t.flatMap((t) =>
    e(t)
      .filter((e) => n.includes(e.id))
      .map((e) => e.id),
  );
}
export {
  l as A,
  g as C,
  f as D,
  p as E,
  i as F,
  r as I,
  n as L,
  s as M,
  o as N,
  d as O,
  a as P,
  _ as S,
  m as T,
  S as _,
  L as a,
  y as b,
  j as c,
  O as d,
  D as f,
  C as g,
  w as h,
  I as i,
  c as j,
  u as k,
  A as l,
  T as m,
  P as n,
  R as o,
  E as p,
  F as r,
  M as s,
  N as t,
  k as u,
  x as v,
  h as w,
  v as x,
  b as y,
};
