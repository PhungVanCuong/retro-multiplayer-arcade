const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/avatarArt-3YBn30wh.js",
      "assets/rolldown-runtime-hePW80VL.js",
      "assets/dist-BHXiPZMe.js",
    ]),
) => i.map((i) => d[i]);
import { t as e } from "./preload-helper-BZ1Pz5am.js";
import {
  A as t,
  C as n,
  D as r,
  E as i,
  F as a,
  I as o,
  L as s,
  N as c,
  O as l,
  P as u,
  S as d,
  T as f,
  _ as p,
  b as m,
  bc as h,
  io as g,
  j as _,
  no as v,
  oo as y,
  so as b,
  to as x,
  v as S,
  w as C,
  x as w,
  y as T,
} from "./dist-BHXiPZMe.js";
import {
  At as E,
  Dt as D,
  Et as O,
  Ft as k,
  It as A,
  Mt as j,
  Nt as M,
  Ot as N,
  Pt as P,
  Tt as ee,
  jt as te,
  kt as ne,
} from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as F,
  T as re,
  d as ie,
  i as ae,
  n as I,
  o as oe,
  r as se,
  t as ce,
  w as le,
} from "./useGameSession-BmMjMxGP.js";
import { t as ue } from "./react-Cvdyeg_0.js";
import { t as de } from "./jsx-runtime-NZYk81nU.js";
import { t as fe } from "./matchResult-htm9Q0XS.js";
import { b as L } from "./daoChinhArt-BWktG53T.js";
import { t as pe } from "./Modal-D1yP-8ds.js";
import {
  at as me,
  en as R,
  et as z,
  gn as he,
  q as ge,
  st as B,
  yn as _e,
} from "./index-CZ_B3WAM.js";
import { t as ve } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as V } from "./phaser.esm-CTbIuaw5.js";
import { t as ye } from "./PhaserCanvas-Kxp5X29a.js";
import { t as be } from "./useOverlayInsets-K-HKllx1.js";
import { t as xe } from "./useResultPanel-DC9PQ5a_.js";
import { t as Se } from "./TableSeatCard-0CEO3fIC.js";
import { r as Ce } from "./useAwaySeconds-BYcLI_30.js";
import { t as we } from "./fonts-CL3vIUaA.js";
import { i as Te, n as Ee, r as De } from "./boardFx-BKhpmnDw.js";
import { t as Oe } from "./turnSound-DQ8asRmF.js";
import { t as ke } from "./useCountdownTicks-wUqv8bi8.js";
/* empty css                    */ import { t as Ae } from "./finishedMatch-RHCyBnOf.js";
import { t as je } from "./useElementSize-DP6gf3lu.js";
import { a as H, i as U } from "./rotation3d-BkJgz-75.js";
import { n as Me, t as Ne } from "./bot-remove-Ck0P3hOJ.js";
import { t as W } from "./SeatMenu-t-WeDp9k.js";
import { n as Pe, t as Fe } from "./pin-clack-1-DT92qL9-.js";
import { n as G, r as Ie, t as Le } from "./dice3d-b7yNazqZ.js";
var K = ue();
function Re(e, t, r) {
  let i = n[e];
  return !s(i) && i.kind !== `tax` ? !1 : !t || r;
}
function ze(e) {
  let t = n[e];
  return t.kind === `property`
    ? r[t.group]
    : t.kind === `port`
      ? `#5b6b84`
      : t.kind === `utility`
        ? `#c98a1c`
        : `#2a2730`;
}
function Be(e) {
  return e.rollAgain ? `Bỏ qua` : `Kết thúc lượt`;
}
var q = de(),
  Ve = (e) => (e.card ? f[e.card.deck] : ``);
function He(e) {
  let t = n[e];
  return t && `price` in t ? t.price : 0;
}
function Ue(e) {
  let t = (t) => e.ctpPlayers.find((e) => e.seat === t)?.name ?? `người chơi`,
    r = t(e.actorSeat);
  if (e.trade) return `${t(e.trade.to)} đang cân nhắc giao dịch…`;
  if (e.composingSeat) return `${t(e.composingSeat)} đang soạn giao dịch…`;
  switch (e.phase) {
    case `awaitRoll`:
      return `${r} đang đổ xúc xắc…`;
    case `jail`:
      return `${r} đang tìm cách ra tù…`;
    case `buyDecision`:
      return `${r} đang cân nhắc mua ${n[e.offerTile]?.name ?? `đất`}…`;
    case `buyout`:
      return `${r} đang cân nhắc mua lại ${n[e.buyout?.tile ?? -1]?.name ?? `đất`}…`;
    case `payRent`:
      return `${r} đang đóng tiền thuê ${n[e.rent?.tile ?? -1]?.name ?? `đất`}…`;
    case `raiseFunds`:
      return `${r} đang xoay tiền trả nợ…`;
    case `manage`:
      return `${r} đang tính nước tiếp…`;
    case `auction`:
      return `Đang đấu giá…`;
    case `card`: {
      if (!e.card?.open) return `${r} đang rút thẻ ${Ve(e)}…`;
      let t = C[e.card.id]?.effect,
        n = t ? c(t) : null;
      return n === `choice`
        ? `${r} đang chọn…`
        : n === `target`
          ? `${r} đang chọn người…`
          : `${r} đang xem thẻ ${Ve(e)}…`;
    }
    default:
      return ``;
  }
}
function We({ session: e, act: t }) {
  let n = C[e.card?.id ?? -1]?.effect,
    r = n ? c(n) : null;
  if (n?.kind === `choice`)
    return n.options.map((e, n) =>
      (0, q.jsx)(
        `button`,
        {
          type: `button`,
          className: `btn game-btn${n ? `` : ` btn--primary`}`,
          onClick: () => t({ type: `APPLY_CARD`, choice: +!!n }),
          children: e.label,
        },
        e.label,
      ),
    );
  let i = n && r === `target` ? e.ctpPlayers.filter((e) => !e.isMe && u(n, e)) : [];
  return i.length
    ? (0, q.jsxs)(q.Fragment, {
        children: [
          (0, q.jsx)(`span`, { className: `ctp-action-ask`, children: `Chọn:` }),
          i.map((e) =>
            (0, q.jsx)(
              `button`,
              {
                type: `button`,
                className: `btn game-btn ctp-card-target`,
                style: { "--ctp-seat": v[e.seat] },
                title: e.name,
                onClick: () => t({ type: `APPLY_CARD`, target: e.seat }),
                children: (0, q.jsx)(`span`, { children: e.name }),
              },
              e.seat,
            ),
          ),
        ],
      })
    : (0, q.jsx)(`button`, {
        type: `button`,
        className: `btn btn--primary game-btn ctp-card-done`,
        onClick: () => t({ type: `APPLY_CARD` }),
        children: `Đóng thẻ`,
      });
}
function Ge({
  session: e,
  busy: t,
  managing: n,
  onManage: r,
  onTrade: i,
  onShowRent: a,
  onShowResult: o,
}) {
  let { phase: s, me: c } = e,
    [l, u] = (0, K.useState)(-1),
    [d, p] = (0, K.useState)(!1),
    m = l === e.step.seq && !e.feedback,
    h = (t) => {
      (u(e.step.seq), e.act(t));
    },
    g = e.isMyMove && !t && !m && !e.trade && s !== `auction`,
    _ = e.feedback,
    v = e.matchStatus !== `playing` && o,
    y = c?.cash ?? 0,
    x = e.debt,
    C = !!x && !!e.mySeat && y + S(e.deeds, e.mySeat) >= x.amount,
    w = g && s === `raiseFunds` && !!x && !C;
  d && !w && p(!1);
  let T =
      e.matchStatus === `playing` && !e.isMyMove && !t && s !== `auction` && !e.trade ? Ue(e) : ``,
    E =
      g &&
      s !== `over` &&
      s !== `card` &&
      s !== `payRent` &&
      s !== `buyout` &&
      (0, q.jsx)(`button`, {
        type: `button`,
        className: `btn game-btn ctp-manage${n ? ` is-on` : ``}`,
        onClick: r,
        "aria-pressed": n,
        children: n ? `Xong` : `Quản lý`,
      });
  return (0, q.jsxs)(`div`, {
    className: `ctp-action-bar`,
    "data-busy": t || void 0,
    children: [
      _ && (0, q.jsx)(`p`, { className: `ctp-action-error`, role: `alert`, children: _ }),
      T && (0, q.jsx)(`p`, { className: `ctp-action-wait`, role: `status`, children: T }),
      g &&
        s === `jail` &&
        (0, q.jsxs)(q.Fragment, {
          children: [
            (0, q.jsxs)(`button`, {
              type: `button`,
              className: `btn game-btn`,
              disabled: t || y < 50,
              onClick: () => h({ type: `PAY_JAIL` }),
              children: [`Nộp `, 50],
            }),
            (c?.jailCards ?? 0) > 0 &&
              (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn game-btn`,
                disabled: t,
                onClick: () => h({ type: `USE_JAIL_CARD` }),
                children: `Dùng thẻ`,
              }),
          ],
        }),
      g &&
        s === `card` &&
        e.card &&
        (e.card.open
          ? (0, q.jsx)(We, { session: e, act: h })
          : (0, q.jsxs)(`button`, {
              type: `button`,
              className: `btn btn--primary game-btn ctp-card-open`,
              onClick: () => h({ type: `OPEN_CARD` }),
              children: [`Mở thẻ `, f[e.card.deck]],
            })),
      g &&
        s === `buyDecision` &&
        (0, q.jsxs)(q.Fragment, {
          children: [
            (0, q.jsxs)(`button`, {
              type: `button`,
              className: `btn btn--primary game-btn`,
              disabled: t || y < He(e.offerTile),
              onClick: () => h({ type: `BUY` }),
              children: [`Mua `, b(He(e.offerTile))],
            }),
            (0, q.jsx)(`button`, {
              type: `button`,
              className: `btn game-btn`,
              disabled: t,
              onClick: () => h({ type: `DECLINE` }),
              children: Be(e),
            }),
          ],
        }),
      g &&
        s === `buyout` &&
        e.buyout &&
        (0, q.jsxs)(q.Fragment, {
          children: [
            a &&
              (0, q.jsxs)(`button`, {
                type: `button`,
                className: `btn btn--primary game-btn`,
                onClick: a,
                children: [`Mua lại `, b(e.buyout.price)],
              }),
            (0, q.jsx)(`button`, {
              type: `button`,
              className: `btn game-btn`,
              onClick: () => h({ type: `DECLINE` }),
              children: Be(e),
            }),
          ],
        }),
      g &&
        s === `payRent` &&
        e.rent &&
        a &&
        (0, q.jsxs)(`button`, {
          type: `button`,
          className: `btn btn--primary game-btn`,
          onClick: a,
          children: [`Tiền thuê `, b(e.rent.amount)],
        }),
      g &&
        s === `manage` &&
        !e.rollAgain &&
        (0, q.jsx)(`button`, {
          type: `button`,
          className: `btn btn--primary game-btn`,
          disabled: t,
          onClick: () => h({ type: `END_TURN` }),
          children: `Kết thúc lượt`,
        }),
      g &&
        s === `raiseFunds` &&
        x &&
        (0, q.jsxs)(q.Fragment, {
          children: [
            (0, q.jsxs)(`button`, {
              type: `button`,
              className: `btn btn--primary game-btn ctp-pay-debt`,
              disabled: t || y < x.amount,
              onClick: () => h({ type: `PAY_DEBT` }),
              children: [`Trả nợ `, b(x.amount)],
            }),
            y < x.amount &&
              C &&
              (0, q.jsx)(`p`, {
                className: `ctp-action-wait`,
                role: `status`,
                children: `Bán nhà hoặc cầm cố đất để trả nợ`,
              }),
            !C &&
              (0, q.jsx)(`button`, {
                type: `button`,
                className: `btn game-btn ctp-bankrupt`,
                disabled: t,
                onClick: () => p(!0),
                children: `Phá sản`,
              }),
          ],
        }),
      (0, q.jsx)(pe, {
        open: d && w,
        message: `Phá sản sẽ loại bạn khỏi ván: nhà và đất được bán, toàn bộ số tiền trả cho chủ nợ, đất về ngân hàng. Bạn có chắc không?`,
        cancelLabel: `Xoay tiền tiếp`,
        confirmLabel: `Phá sản`,
        tone: `danger`,
        onCancel: () => p(!1),
        onConfirm: () => {
          (p(!1), h({ type: `DECLARE_BANKRUPTCY` }));
        },
      }),
      E,
      g &&
        i &&
        (0, q.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn`,
          onClick: i,
          children: `Giao dịch`,
        }),
      v && (0, q.jsx)(oe, { className: `btn game-btn`, onClick: v }),
    ],
  });
}
function Ke(e, t = 550) {
  let [n, r] = (0, K.useState)(e),
    [i, a] = (0, K.useState)(null),
    o = (0, K.useRef)(e);
  return (
    (0, K.useEffect)(() => {
      let n = o.current;
      if (n === e) return;
      let i = R(),
        s = performance.now(),
        c = 0,
        l,
        u = (d) => {
          let f = i ? 1 : Math.min(1, (d - s) / t),
            p = 1 - (1 - f) ** 3,
            m = Math.round(n + (e - n) * p);
          ((o.current = m),
            r(m),
            a(i || f >= 1 ? null : e > n ? `up` : `down`),
            f < 1
              ? (c = requestAnimationFrame(u))
              : i || (a(e > n ? `up` : `down`), (l = setTimeout(() => a(null), 350))));
        };
      return (
        (c = requestAnimationFrame(u)),
        () => {
          (cancelAnimationFrame(c), clearTimeout(l));
        }
      );
    }, [t, e]),
    { value: n, trend: i }
  );
}
function qe({ session: e, player: t, cash: n, turn: r, bubble: i, awaySeconds: a }) {
  let o = e.players.find((e) => e.sessionId === t.sessionId) ?? null,
    s =
      o ??
      (t.bot
        ? { sessionId: t.sessionId, name: t.name, avatar: t.avatar, seat: t.seat, ready: !1 }
        : null),
    { value: c, trend: l } = Ke(n),
    u = F(),
    d = e.matchStatus === `playing`,
    f = d && t.seat === e.actorSeat,
    p = e.turnSecondsLeft,
    m = e.settings.turnSeconds || 30,
    h = [
      t.jailCards > 0 && (t.jailCards > 1 ? `${t.jailCards} thẻ tù` : `thẻ tù`),
      t.rentCards > 0 && (t.rentCards > 1 ? `${t.rentCards} thẻ thuê` : `thẻ thuê`),
    ]
      .filter(Boolean)
      .join(`, `),
    g = t.gone
      ? `Đã rời`
      : t.bankrupt
        ? `Phá sản`
        : `${b(c)}${t.inJail ? ` · trong tù` : ``}${h ? ` (${h})` : ``}`;
  return s
    ? (0, q.jsx)(`div`, {
        className: `ctp-seat`,
        "data-seat": t.seat,
        "data-trend": l ?? void 0,
        "data-out": t.bankrupt || void 0,
        "data-turn": (d && t.seat === r) || void 0,
        children: (0, q.jsx)(Se, {
          player: s,
          isYou: t.isMe,
          active: f,
          color: v[t.seat],
          detail: g,
          timer: f && !t.bot && p !== null ? { left: p, total: m, turn: e.step.seq } : null,
          bubble: i,
          awaySeconds: a,
          onOpen: o ? u(o) : null,
        }),
      })
    : null;
}
function Je({ session: e, cash: t, turn: n, bubbles: r, hudRef: i, side: a, dimmed: o }) {
  let s = Ce(e.players, e.matchStatus),
    c = n || e.turnSeat,
    l =
      e.mySeat ??
      (e.ctpPlayers.length
        ? L(
            e,
            e.ctpPlayers.map((e) => e.seat),
          )
        : null),
    u = e.ctpPlayers.findIndex((e) => e.seat === l),
    d = u > 0 ? [...e.ctpPlayers.slice(u), ...e.ctpPlayers.slice(0, u)] : e.ctpPlayers;
  return (0, q.jsx)(`div`, {
    ref: i,
    className: `ctp-hud${a ? ` is-side` : ``}${o ? ` is-dimmed` : ``}`,
    "data-count": d.length,
    children: d.map((n) =>
      (0, q.jsx)(
        qe,
        {
          session: e,
          player: n,
          cash: t?.[n.seat] ?? n.cash,
          turn: c,
          bubble: r?.[n.sessionId] ?? null,
          awaySeconds: s[n.sessionId] ?? null,
        },
        n.sessionId,
      ),
    ),
  });
}
function Ye(e) {
  let t = [...e.ctpPlayers].sort(
      (e, t) => (e.rank || 99) - (t.rank || 99) || t.netWorth - e.netWorth,
    ),
    n = e.state?.endReason ?? ``;
  return fe({
    session: e,
    seats: t.map((e) => e.seat),
    keepOrder: !0,
    standIn: (e) => t.find((t) => t.seat === e && t.bot) ?? null,
    winner: e.state?.winner || null,
    mySeat: e.mySeat,
    reason: n ? n.charAt(0).toUpperCase() + n.slice(1) : `Kết thúc ván`,
    detail: (e) => {
      let n = t.find((t) => t.seat === e);
      return n
        ? n.gone
          ? `#${n.rank} (đã rời)`
          : n.bankrupt
            ? `#${n.rank} (phá sản)`
            : `#${n.rank} (${b(n.netWorth)})`
        : ``;
    },
  });
}
var Xe = new Map();
function Ze(t) {
  let n = Xe.get(t);
  return (
    n ||
      ((n = h(t)
        ? Promise.resolve(_e(t))
        : e(
            async () => {
              let { renderAvatar: e } = await import(`./avatarArt-3YBn30wh.js`);
              return { renderAvatar: e };
            },
            __vite__mapDeps([0, 1, 2]),
          )
            .then(({ renderAvatar: e }) => e(t))
            .catch(() => null)),
      Xe.set(t, n)),
    n
  );
}
async function Qe(e, t, n = 32) {
  let r = `avatar:${t}:${n}`;
  if (e.textures.exists(r)) return r;
  let i = await Ze(t);
  if (!i || !e.sys?.textures) return null;
  let a = new Image();
  a.decoding = `async`;
  let o = new Promise((e) => {
    ((a.onload = () => e(!0)), (a.onerror = () => e(!1)));
  });
  if (((a.src = i), !(await o) || !e.sys?.textures)) return null;
  if (e.textures.exists(r)) return r;
  let s = document.createElement(`canvas`);
  ((s.width = n), (s.height = n));
  let c = s.getContext(`2d`);
  return c
    ? ((c.imageSmoothingEnabled = !1), c.drawImage(a, 0, 0, n, n), e.textures.addCanvas(r, s), r)
    : null;
}
var $e = 1.6,
  et = 1.4;
function tt(e, t = e) {
  let n = e / 12.2,
    r = n * $e,
    i = r + Math.max(0, t - e) / 4,
    a = (t - 2 * i) / 9,
    o = r * 0.22,
    s = [];
  for (let c = 0; c < 40; c++) {
    let l = [`bottom`, `left`, `top`, `right`][Math.floor(c / 10)],
      u = c % 10,
      d = u === 0,
      f;
    switch (l) {
      case `bottom`:
        f = d ? { x: e - r, y: t - i, w: r, h: i } : { x: e - r - u * n, y: t - i, w: n, h: i };
        break;
      case `left`:
        f = d ? { x: 0, y: t - i, w: r, h: i } : { x: 0, y: t - i - u * a, w: r, h: a };
        break;
      case `top`:
        f = d ? { x: 0, y: 0, w: r, h: i } : { x: r + (u - 1) * n, y: 0, w: n, h: i };
        break;
      case `right`:
        f = d ? { x: e - r, y: 0, w: r, h: i } : { x: e - r, y: i + (u - 1) * a, w: r, h: a };
    }
    let { x: p, y: m, w: h, h: g } = f,
      _ =
        l === `bottom`
          ? { x: p, y: m, w: h, h: o }
          : l === `top`
            ? { x: p, y: m + g - o, w: h, h: o }
            : l === `left`
              ? { x: p + h - o, y: m, w: o, h: g }
              : { x: p, y: m, w: o, h: g },
      v = d
        ? f
        : l === `bottom`
          ? { x: p, y: m + o, w: h, h: g - o }
          : l === `top`
            ? { x: p, y: m, w: h, h: g - o }
            : l === `left`
              ? { x: p, y: m, w: h - o, h: g }
              : { x: p + o, y: m, w: h - o, h: g };
    s.push({
      ...f,
      index: c,
      cx: p + h / 2,
      cy: m + g / 2,
      side: l,
      corner: d,
      band: _,
      content: v,
    });
  }
  return {
    width: e,
    height: t,
    unit: n,
    tiles: s,
    inner: { x: r, y: i, w: e - 2 * r, h: t - 2 * i, cx: e / 2, cy: t / 2 },
  };
}
function nt(e, t, n, r) {
  let i = e.content.x + e.content.w / 2,
    a = e.content.y + e.content.h / 2;
  if (n <= 1) return { x: i, y: a };
  let o = n <= 4 ? 2 : 3,
    s = Math.ceil(n / o),
    c = r * 0.62,
    l = t % o,
    u = Math.floor(t / o);
  return { x: i + (l - (o - 1) / 2) * c, y: a + (u - (s - 1) / 2) * c };
}
function rt(e, t, n) {
  let r = Math.max(6, Math.round(Math.min(e, t) * 0.015)),
    i = n.top + r,
    a = t - n.bottom - r,
    o = e - n.right - r,
    s = Math.max(160, o - r),
    c = Math.max(160, a - i),
    l = Math.floor(Math.min(s, c)),
    u = Math.floor(c > s ? Math.min(c, l * et) : l);
  return { x: Math.round(r + (s - l) / 2), y: Math.round(i + (c - u) / 2), w: l, h: u };
}
var it = Object.assign({
  "../../assets/co-ty-phu/landmarks/airport.png": k,
  "../../assets/co-ty-phu/landmarks/can-tho.png": `/assets/can-tho-DDgRITXS.webp`,
  "../../assets/co-ty-phu/landmarks/cao-bang.png": `/assets/cao-bang-BHH7Gw55.webp`,
  "../../assets/co-ty-phu/landmarks/chance.png": P,
  "../../assets/co-ty-phu/landmarks/chest.png": M,
  "../../assets/co-ty-phu/landmarks/corner-go-to-jail.png": te,
  "../../assets/co-ty-phu/landmarks/corner-go.png": j,
  "../../assets/co-ty-phu/landmarks/corner-jail.png": E,
  "../../assets/co-ty-phu/landmarks/corner-parking.png": ne,
  "../../assets/co-ty-phu/landmarks/da-lat.png": `/assets/da-lat-Bw_4n412.webp`,
  "../../assets/co-ty-phu/landmarks/da-nang.png": `/assets/da-nang-Ds5Errni.webp`,
  "../../assets/co-ty-phu/landmarks/dien-bien.png": `/assets/dien-bien-e0OS-CsI.webp`,
  "../../assets/co-ty-phu/landmarks/ha-giang.png": `/assets/ha-giang-CV85p2ua.webp`,
  "../../assets/co-ty-phu/landmarks/ha-long.png": `/assets/ha-long-BrLJFScn.webp`,
  "../../assets/co-ty-phu/landmarks/ha-noi.png": N,
  "../../assets/co-ty-phu/landmarks/hoi-an.png": `/assets/hoi-an-BA9VKzy8.webp`,
  "../../assets/co-ty-phu/landmarks/hue.png": D,
  "../../assets/co-ty-phu/landmarks/lang-son.png": `/assets/lang-son-CJ-POhUu.webp`,
  "../../assets/co-ty-phu/landmarks/nghe-an.png": `/assets/nghe-an-Ca2wXT11.webp`,
  "../../assets/co-ty-phu/landmarks/nha-trang.png": `/assets/nha-trang-jGExtzMK.webp`,
  "../../assets/co-ty-phu/landmarks/ninh-binh.png": `/assets/ninh-binh-Di2XOkIB.webp`,
  "../../assets/co-ty-phu/landmarks/phu-quoc.png": `/assets/phu-quoc-EfIIN0nN.webp`,
  "../../assets/co-ty-phu/landmarks/quang-binh.png": `/assets/quang-binh-DV9hnmM2.webp`,
  "../../assets/co-ty-phu/landmarks/quy-nhon.png": `/assets/quy-nhon-CnUOMifn.webp`,
  "../../assets/co-ty-phu/landmarks/sa-pa.png": `/assets/sa-pa-By67NknW.webp`,
  "../../assets/co-ty-phu/landmarks/seaport.png": `/assets/seaport-ChiZTsca.webp`,
  "../../assets/co-ty-phu/landmarks/son-la.png": `/assets/son-la-CyScPZf7.webp`,
  "../../assets/co-ty-phu/landmarks/tax-income.png": O,
  "../../assets/co-ty-phu/landmarks/tax-luxury.png": `/assets/tax-luxury-6HsKycSk.webp`,
  "../../assets/co-ty-phu/landmarks/thanh-hoa.png": `/assets/thanh-hoa-2wejDwEL.webp`,
  "../../assets/co-ty-phu/landmarks/tp-ho-chi-minh.png": `/assets/tp-ho-chi-minh-MAdZyt4m.webp`,
  "../../assets/co-ty-phu/landmarks/utility-electric.png": ee,
  "../../assets/co-ty-phu/landmarks/utility-water.png": `/assets/utility-water-C_bW0bnk.webp`,
  "../../assets/co-ty-phu/landmarks/vung-tau.png": `/assets/vung-tau-DCef1AGk.webp`,
});
function at(e) {
  return e
    .replace(/Đ/g, `D`)
    .replace(/đ/g, `d`)
    .normalize(`NFD`)
    .replace(/\p{Mn}/gu, ``)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ` `)
    .trim()
    .split(` `)
    .join(`-`);
}
var ot = new Map(Object.entries(it).map(([e, t]) => [e.slice(e.lastIndexOf(`/`) + 1, -4), t])),
  st = {
    go: `corner-go`,
    jail: `corner-jail`,
    parking: `corner-parking`,
    goToJail: `corner-go-to-jail`,
  };
function ct(e) {
  switch (e.kind) {
    case `port`:
      return e.name.startsWith(`Cảng`) ? `seaport` : `airport`;
    case `utility`:
      return e.name === `Cấp nước` ? `utility-water` : `utility-electric`;
    case `tax`:
      return e.name === `Thuế xa xỉ` ? `tax-luxury` : `tax-income`;
    case `chance`:
      return `chance`;
    case `chest`:
      return `chest`;
    default:
      return;
  }
}
var lt = new Map(
    n.flatMap((e, t) => {
      let n = st[e.kind],
        r = e.kind === `property` ? at(e.name) : (n ?? ct(e)),
        i = r ? ot.get(r) : void 0;
      return i ? [[t, { url: i, size: n ? 32 : 24 }]] : [];
    }),
  ),
  ut = { fill: !0, resolution: `device` },
  J = 2762544,
  dt = 14238522,
  ft = 3895257,
  pt = (e) => `ctp-landmark-${e}`,
  mt = 16183260,
  ht = 15129275,
  gt = 2059095,
  _t = 1529158,
  Y = 15909434,
  vt = 1187882,
  yt = 300,
  bt = 1.75,
  xt = 2.1,
  St = 1.12,
  Ct = 0.92,
  wt = {
    rent: `Thuê`,
    tax: `Thuế`,
    salary: `Lương`,
    card: `Thẻ`,
    jail: `Phạt`,
    build: `Xây`,
    sell: `Bán`,
    mortgage: `Cầm cố`,
    unmortgage: `Chuộc`,
    buy: `Mua`,
    debt: `Trả nợ`,
  },
  Tt = 700,
  Et = 1200,
  Dt = 1.6,
  Ot = 650,
  kt = 5e3,
  At = 4e3,
  jt = 2,
  Mt = 400,
  Nt = {
    matchKey: ``,
    players: [],
    deeds: [],
    step: { seq: 0, events: [] },
    turnSeat: ``,
    actorSeat: ``,
    phase: `awaitRoll`,
    offerTile: -1,
    mySeat: null,
    dice: [0, 0],
    highlight: null,
    tradeMarks: [],
    selected: null,
    card: null,
    cardMine: !1,
    canRoll: !1,
    insets: { top: 0, bottom: 0, right: 0 },
    dimmed: !1,
  };
function Pt(e, t) {
  (e.beginPath(), e.moveTo(t[0].x, t[0].y));
  for (let n of t.slice(1)) e.lineTo(n.x, n.y);
  (e.closePath(), e.fillPath());
}
var Ft = (e) => V.Display.Color.HexStringToColor(e).color,
  X = (e) => Ft(v[e] ?? `#ffffff`),
  It = class extends V.Scene {
    view = Nt;
    ready = !1;
    handlers;
    place = { x: 0, y: 0, w: 300, h: 300 };
    layout = tt(300);
    perCss = 1;
    board;
    ui;
    tilesG;
    artLayer;
    emblemSpots = new Map();
    tagsG;
    ownersG;
    buildingsG;
    marksG;
    diceG;
    dim;
    curtains = [];
    labels = [];
    tokens = new Map();
    camera = { zoom: 1, fx: 150, fy: 150 };
    cameraTween = null;
    dieMats = [Le(1, 0.2), Le(1, -0.15)];
    diceSpot = null;
    grab = null;
    thrown = null;
    diceHint = null;
    markPulse = { t: 0 };
    stormTiles = new Set();
    shownAuction = null;
    diceHop = { h: 0 };
    idleSince = null;
    inviteDice = !1;
    diceParticleEvent = null;
    shown = { turn: ``, position: {}, cash: {}, inJail: {}, bankrupt: {}, deeds: [] };
    queue = [];
    lastSeq = 0;
    relayoutLater = !1;
    lastShown = ``;
    playing = !1;
    arrivalTile = null;
    generation = 0;
    glowDeck = null;
    sparkTimer = null;
    cardHolder = null;
    cardTapped = !1;
    constructor(e) {
      (super(`CtpScene`), (this.handlers = e));
    }
    create() {
      (this.makeTextures(),
        this.loadLandmarks(),
        (this.board = this.add.container(0, 0).setDepth(1)),
        (this.ui = this.add.container(0, 0).setDepth(20)),
        (this.dim = this.add.rectangle(0, 0, 1, 1, 66e4, 1).setOrigin(0).setDepth(30).setAlpha(0)),
        (this.curtains = Array.from({ length: 4 }, () =>
          this.add.rectangle(0, 0, 1, 1, vt, 1).setOrigin(0).setDepth(5),
        )),
        this.scale.on(`resize`, () => {
          this.stageKey() !== this.laidOutFor && this.relayout();
        }),
        R() ||
          this.tweens.add({
            targets: this.markPulse,
            t: 1,
            duration: 700,
            yoyo: !0,
            repeat: -1,
            ease: `Sine.easeInOut`,
            onUpdate: () => {
              (this.drawMarks(), this.idleDice() && this.drawDice());
            },
          }),
        this.input.on(`pointerdown`, (e) => this.onDicePointerDown(e)),
        this.input.on(`pointermove`, (e) => this.onDicePointerMove(e)),
        this.input.on(`pointerup`, () => this.onDicePointerUp()),
        this.input.on(`pointerupoutside`, () => this.onDicePointerUp()),
        this.time.addEvent({
          delay: At,
          loop: !0,
          callback: () => {
            this.idleDice() &&
              this.idleSince !== null &&
              this.time.now - this.idleSince >= kt &&
              this.nudgeDice(0.3, 2);
          },
        }));
      let e = () => {
        !document.hidden &&
          this.ready &&
          (this.playing || this.queue.length) &&
          (this.cancelPlayback(), this.snap(), this.redrawAll(), this.updateActiveToken());
      };
      (document.addEventListener(`visibilitychange`, e),
        this.events.once(V.Scenes.Events.DESTROY, () =>
          document.removeEventListener(`visibilitychange`, e),
        ),
        (this.ready = !0),
        this.snap(),
        this.rebuild());
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), this.ready)) {
        if (e.matchKey !== t.matchKey) {
          (this.cancelPlayback(), this.snap(), this.rebuild());
          return;
        }
        if (
          ((e.insets.top !== t.insets.top ||
            e.insets.bottom !== t.insets.bottom ||
            e.insets.right !== t.insets.right) &&
            this.relayout(),
          e.step.seq !== this.lastSeq)
        ) {
          this.cardTapped = !1;
          let t =
            !document.hidden &&
            e.step.seq === this.lastSeq + 1 &&
            this.queue.length < 2 &&
            e.step.events.length > 0;
          ((this.lastSeq = e.step.seq),
            t
              ? (this.queue.push(e.step), this.pump())
              : (this.cancelPlayback(), this.snap(), this.redrawAll()));
        } else this.playing || (this.snap(), this.redrawAll());
        (e.players !== t.players && this.syncTokens(),
          (e.highlight !== t.highlight ||
            e.tradeMarks !== t.tradeMarks ||
            e.selected !== t.selected ||
            e.offerTile !== t.offerTile) &&
            this.drawMarks(),
          e.dimmed !== t.dimmed && this.renderDim(!0),
          this.updateActiveToken());
      }
    }
    relayout() {
      if (this.playing || this.grab || this.thrown) {
        this.relayoutLater = !0;
        return;
      }
      (this.snap(), this.rebuild());
    }
    snap() {
      let e = {
        turn: this.view.turnSeat,
        position: {},
        cash: {},
        inJail: {},
        bankrupt: {},
        deeds: this.view.deeds.map((e) => ({ ...e })),
      };
      for (let t of this.view.players)
        ((e.position[t.seat] = t.position),
          (e.cash[t.seat] = t.cash),
          (e.inJail[t.seat] = t.inJail),
          (e.bankrupt[t.seat] = t.bankrupt));
      ((this.shown = e),
        (this.shownAuction =
          this.view.phase === `auction` && this.view.offerTile >= 0
            ? { tile: this.view.offerTile, open: !0, result: null }
            : null),
        (this.lastSeq = this.view.step.seq),
        this.emitShown());
    }
    emitShown() {
      let e = {
          cash: { ...this.shown.cash },
          busy: this.playing,
          seq: this.lastSeq,
          turn: this.shown.turn,
          auction: this.shownAuction,
        },
        t = JSON.stringify(e);
      t !== this.lastShown && ((this.lastShown = t), this.handlers.onShown(e));
    }
    cancelPlayback() {
      (this.generation++,
        (this.relayoutLater = !1),
        (this.queue = []),
        (this.playing = !1),
        (this.arrivalTile = null),
        this.cameraTween?.stop(),
        (this.cameraTween = null),
        (this.camera = { zoom: 1, fx: this.layout.width / 2, fy: this.layout.height / 2 }),
        this.applyCamera());
    }
    stage() {
      return { width: this.scale.width, height: this.scale.height, unit: this.place.w / 480 };
    }
    laidOutFor = ``;
    stageKey() {
      let { width: e, height: t } = this.scale.gameSize;
      return `${e}x${t}@${this.scale.zoom}`;
    }
    rebuild() {
      this.laidOutFor = this.stageKey();
      let { width: e, height: t } = this.scale.gameSize;
      this.perCss = 1 / this.scale.zoom;
      let { insets: n } = this.view;
      ((this.place = rt(e, t, {
        top: n.top * this.perCss,
        bottom: n.bottom * this.perCss,
        right: n.right * this.perCss,
      })),
        (this.layout = tt(this.place.w, this.place.h)),
        (this.camera = { zoom: 1, fx: this.layout.width / 2, fy: this.layout.height / 2 }));
      for (let e of this.tokens.values()) e.body.getData(`bob`)?.stop();
      (this.board.removeAll(!0),
        this.ui.removeAll(!0),
        (this.cardHolder = null),
        (this.grab = null),
        (this.diceHint = null),
        this.diceParticleEvent?.destroy(),
        (this.diceParticleEvent = null),
        this.sparkTimer?.destroy(),
        (this.sparkTimer = null),
        (this.labels = []),
        this.tokens.clear(),
        (this.tilesG = this.add.graphics()),
        (this.artLayer = this.add.container(0, 0)),
        (this.tagsG = this.add.graphics()),
        (this.ownersG = this.add.graphics()),
        (this.buildingsG = this.add.graphics()),
        (this.marksG = this.add.graphics()),
        (this.diceG = this.add.graphics()),
        this.board.add([this.tilesG, this.artLayer, this.tagsG, this.ownersG]),
        this.drawTiles(),
        this.board.add([this.buildingsG, this.marksG, this.diceG]),
        this.addHitZones(),
        this.hangCurtains(),
        this.applyCamera(),
        this.emitFrame(),
        this.syncTokens(),
        this.redrawAll(),
        this.renderDim(!1));
    }
    emitFrame() {
      let e = (e) => Math.round(e * this.scale.zoom),
        { inner: t, tiles: n } = this.layout;
      this.handlers.onFrame({
        inner: { x: e(this.place.x + t.x), y: e(this.place.y + t.y), w: e(t.w), h: e(t.h) },
        tiles: n.map((t) => ({ x: e(this.place.x + t.cx), y: e(this.place.y + t.cy) })),
      });
    }
    hangCurtains() {
      let { width: e, height: t } = this.scale.gameSize,
        n = Math.max(2, this.place.w / 200),
        { x: r, y: i, w: a, h: o } = this.place,
        [s, c, l, u] = this.curtains;
      (s.setPosition(0, 0).setSize(e, Math.max(0, i - n)),
        c.setPosition(0, i + o + n).setSize(e, Math.max(0, t - i - o - n)),
        l.setPosition(0, i - n).setSize(Math.max(0, r - n), o + n * 2),
        u.setPosition(r + a + n, i - n).setSize(Math.max(0, e - r - a - n), o + n * 2));
    }
    redrawAll() {
      (this.syncCard(),
        this.drawOwners(),
        this.drawBuildings(),
        this.drawMarks(),
        this.drawDice(),
        this.placeTokens(!1),
        this.updateActiveToken());
    }
    applyCamera() {
      if (!this.board) return;
      let { zoom: e, fx: t, fy: n } = this.camera,
        r = this.place.x + this.place.w / 2,
        i = this.place.y + this.place.h / 2;
      (this.board.setScale(e), this.board.setPosition(r - t * e, i - n * e));
    }
    toScreen(e) {
      return {
        x: this.board.x + e.x * this.board.scaleX,
        y: this.board.y + e.y * this.board.scaleY,
      };
    }
    moveCamera(e, t, n) {
      let { width: r, height: i } = this.layout,
        a = {
          zoom: e,
          fx: V.Math.Clamp(t.x, r / 2 / e, r - r / 2 / e),
          fy: V.Math.Clamp(t.y, i / 2 / e, i - i / 2 / e),
        };
      return (
        this.cameraTween?.stop(),
        R() || n <= 0
          ? ((this.camera = a), this.applyCamera(), Promise.resolve())
          : new Promise((e) => {
              this.cameraTween = this.tweens.add({
                targets: this.camera,
                ...a,
                duration: n,
                ease: `Sine.easeInOut`,
                onUpdate: () => this.applyCamera(),
                onComplete: () => e(),
                onStop: () => e(),
              });
            })
      );
    }
    overview(e = 450) {
      return this.moveCamera(1, { x: this.layout.width / 2, y: this.layout.height / 2 }, e);
    }
    restCamera(e = 450) {
      let t = this.view.card;
      if (this.view.cardMine && t && !t.open) {
        let { x: n, y: r } = this.deckRect(t.deck);
        return this.moveCamera(xt, { x: n, y: r }, e);
      }
      return this.overview(e);
    }
    makeTextures() {
      if (this.textures.exists(`ctp-coin`)) return;
      let e = this.make.graphics({}, !1);
      (e.fillStyle(8014608, 1).fillCircle(8, 8, 8),
        e.fillStyle(16238659, 1).fillCircle(8, 8, 6.5),
        e.fillStyle(16770442, 1).fillCircle(6.5, 6.5, 3),
        e.fillStyle(13208092, 1).fillRect(7, 4, 2, 8),
        e.generateTexture(`ctp-coin`, 16, 16),
        e.clear(),
        e.fillStyle(14273968, 1).fillCircle(4, 4, 4),
        e.generateTexture(`ctp-dust`, 8, 8),
        e.clear(),
        e
          .fillStyle(16777215, 1)
          .fillTriangle(8, 0, 10, 8, 6, 8)
          .fillTriangle(8, 16, 10, 8, 6, 8)
          .fillTriangle(0, 8, 8, 6, 8, 10)
          .fillTriangle(16, 8, 8, 6, 8, 10),
        e.generateTexture(`ctp-spark`, 16, 16),
        e.destroy());
    }
    text(e, t, n, r, i = `#2a2730`, a = `700`) {
      let o = this.add
        .text(e, t, n, {
          fontFamily: we,
          fontSize: `${Math.max(6, r)}px`,
          fontStyle: a,
          color: i,
          align: `center`,
          resolution: 2.5,
          ...Ee,
        })
        .setOrigin(0.5);
      return (o.texture.setFilter(V.Textures.FilterMode.LINEAR), o);
    }
    drawTiles() {
      let { width: e, height: t, unit: i, inner: a, tiles: o } = this.layout,
        s = this.tilesG.clear(),
        c = Math.max(1, e / 420);
      (s.fillStyle(J, 1).fillRect(-c * 2, -c * 2, e + c * 4, t + c * 4),
        s.fillStyle(gt, 1).fillRect(a.x, a.y, a.w, a.h));
      let l = Math.max(6, Math.round(i / 2));
      s.fillStyle(_t, 1);
      for (let e = a.y, t = 0; e < a.y + a.h; e += l, t++)
        for (let n = a.x + (t % 2 ? l : 0); n < a.x + a.w; n += l * 2)
          s.fillRect(n, e, Math.min(l, a.x + a.w - n), Math.min(l, a.y + a.h - e));
      let u = i * 0.32,
        d = i * 0.26,
        p = i * 0.06,
        m = Math.min(o[1].h, o[11].w) * 0.1,
        h = this.tagsG.clear();
      this.emblemSpots.clear();
      for (let e of o) {
        let t = n[e.index],
          a = t.kind === `chance` ? dt : t.kind === `chest` ? ft : null;
        s.fillStyle(a ?? (e.corner ? ht : mt), 1).fillRect(e.x, e.y, e.w, e.h);
        let o =
          t.kind === `property` || t.kind === `port` || t.kind === `utility` || t.kind === `tax`;
        if (o) {
          let n = t.kind === `property` ? r[t.group] : ze(e.index);
          (s.fillStyle(Ft(n), 1).fillRect(e.band.x, e.band.y, e.band.w, e.band.h),
            h.lineStyle(c, J, 1).strokeRect(e.band.x, e.band.y, e.band.w, e.band.h));
        }
        if ((h.lineStyle(c, J, 1).strokeRect(e.x, e.y, e.w, e.h), e.corner)) {
          this.drawCorner(e);
          continue;
        }
        let l = {
            x: e.content.x + (e.side === `left` ? m : 0),
            y: e.content.y + (e.side === `top` ? m : 0),
            w: e.content.w - (e.side === `left` || e.side === `right` ? m : 0),
            h: e.content.h - (e.side === `top` || e.side === `bottom` ? m : 0),
          },
          f = l.x + l.w / 2,
          g = l.w - p * 2,
          _ = `price` in t ? b(t.price) : t.kind === `tax` ? b(t.amount) : ``,
          v = t.kind !== `chance` && t.kind !== `chest`,
          y = lt.has(e.index),
          x = l.y + p,
          S = l.y + l.h - c;
        if (o) {
          let { band: t } = e,
            n = e.side === `left` || e.side === `right`,
            r = this.text(
              t.x + t.w / 2,
              t.y + t.h / 2,
              _,
              Math.min(d, (n ? t.w : t.h) * 0.85),
              `#ffffff`,
              `700`,
            )
              .setStroke(`#1c1f26`, d * 0.2)
              .setAngle(e.side === `left` ? 90 : e.side === `right` ? -90 : 0),
            i = (n ? t.h : t.w) - c * 4;
          r.width > i && r.setScale(i / r.width);
          let { ascent: a } = r.getTextMetrics();
          (r.setOrigin(0.5, ((r.padding.top ?? 0) + a * 0.62) / r.height), this.addLabel(r));
        } else
          v ||
            (this.addLabel(
              this.text(f, S, t.name, d * 0.85, `#fff7e0`, `800`)
                .setStroke(`#1c1f26`, d * 0.2)
                .setOrigin(0.5, 1),
            ),
            (S -= d * 1.25));
        if (v) {
          let e = this.text(f, x, t.short, u, `#2a2730`, `900`).setOrigin(0.5, 0),
            n = y ? Math.min(l.w * 0.62, (S - x) * 0.5) : 0;
          (this.fitName(e, u, g, (S - x - n) * 0.88), this.addLabel(e), (x += e.height * 0.82));
        }
        let C = Math.min(S - x, l.w * 0.9);
        y && C > i * 0.18
          ? this.emblemSpots.set(e.index, {
              x: f,
              y: (x + S) / 2,
              size: Math.max(C * 0.92, Math.min(l.w, l.h) * 0.4),
            })
          : t.kind !== `property` &&
            C > i * 0.3 &&
            this.drawIcon(t.kind, { x: f, y: (x + S) / 2 }, C / 2, t.name);
      }
      this.drawLandmarks();
      for (let e of [`chance`, `chest`]) {
        let { x: t, y: n, w: r, h: a } = this.deckRect(e),
          o = e === `chance` ? dt : ft;
        for (let e = 2; e >= 0; e--)
          (s
            .fillStyle(J, 1)
            .fillRect(
              t - r / 2 + e * c * 1.5 - c,
              n - a / 2 - e * c * 1.5 - c,
              r + c * 2,
              a + c * 2,
            ),
            s.fillStyle(o, 1).fillRect(t - r / 2 + e * c * 1.5, n - a / 2 - e * c * 1.5, r, a));
        (s
          .lineStyle(c, 16777215, 0.5)
          .strokeRect(t - r / 2 + c * 2, n - a / 2 + c * 2, r - c * 4, a - c * 4),
          this.addLabel(this.text(t, n, f[e], i * 0.3, `#fff7e0`, `800`)));
      }
    }
    loadLandmarks() {
      let e = Array.from(lt).filter(([e]) => !this.textures.exists(pt(e)));
      if (e.length) {
        for (let [t, { url: n }] of e) this.load.image(pt(t), n);
        (this.load.once(V.Loader.Events.COMPLETE, () => {
          for (let [t] of e)
            this.textures.exists(pt(t)) &&
              this.textures.get(pt(t)).setFilter(V.Textures.FilterMode.NEAREST);
          this.artLayer?.active && this.drawLandmarks();
        }),
          this.load.start());
      }
    }
    drawLandmarks() {
      this.artLayer.removeAll(!0);
      for (let [e, t] of this.emblemSpots) {
        let n = pt(e);
        this.textures.exists(n) &&
          this.artLayer.add(this.add.image(t.x, t.y, n).setDisplaySize(t.size, t.size));
      }
    }
    fitName(e, t, n, r) {
      let i = t,
        a = e.text,
        o = Math.max(...a.split(` `).map((t) => e.setText(t).width));
      (e.setText(a),
        o > n && ((i = (n / o) * t), e.setFontSize(i)),
        e.width > n && e.setWordWrapWidth(n, !1).setLineSpacing(-i * 0.22));
      for (let t = 0; t < 6 && e.height * 0.82 > r; t++) ((i *= 0.9), e.setFontSize(i));
    }
    deckRect(e) {
      let { inner: t, unit: n } = this.layout,
        r = e === `chance` ? -1 : 1;
      return {
        x: t.cx + r * t.w * 0.24,
        y: t.cy + r * t.h * 0.27,
        w: Math.min(n * 1.7, t.w * 0.32),
        h: Math.min(n * 1.15, t.w * 0.22),
      };
    }
    addLabel(e) {
      (this.labels.push(e), this.board.add(e));
    }
    drawCorner(e) {
      let { unit: t } = this.layout,
        n = t * 0.28,
        r = Math.min(e.w, e.h),
        i = (t, r, i = `#2a2730`, a = 1) => {
          let o = this.text(e.cx, e.y + e.h * r, t, n * a, i, `900`),
            s = e.w * 0.9;
          (o.width > s && o.setScale(s / o.width), this.addLabel(o));
        },
        a = (t, n) => this.emblemSpots.set(e.index, { x: e.cx, y: e.y + e.h * t, size: r * n });
      switch (e.index) {
        case 0:
          (i(`XUẤT PHÁT`, 0.17, `#d9433a`), a(0.5, 0.5), i(`+200`, 0.85, `#2e7d4f`, 0.9));
          break;
        case 10:
          (a(0.43, 0.62), i(`THĂM TÙ`, 0.86));
          break;
        case 20:
          (a(0.43, 0.62), i(`NGHỈ CHÂN`, 0.86));
          break;
        default:
          (a(0.43, 0.62), i(`VÀO TÙ`, 0.86, `#d9433a`));
      }
    }
    drawIcon(e, t, n, r) {
      let i = this.tilesG;
      switch (e) {
        case `chance`:
          this.addLabel(
            this.text(t.x, t.y, `?`, n * 2.6, `#d9433a`, `900`).setStroke(`#2a2730`, n * 0.25),
          );
          break;
        case `chest`:
          (i.fillStyle(3895257, 1).fillRect(t.x - n, t.y - n * 0.5, n * 2, n * 1.3),
            i
              .fillStyle(Y, 1)
              .fillRect(t.x - n, t.y - n * 0.5, n * 2, n * 0.35)
              .fillRect(t.x - n * 0.18, t.y - n * 0.2, n * 0.36, n * 0.5),
            i.lineStyle(1, J, 1).strokeRect(t.x - n, t.y - n * 0.5, n * 2, n * 1.3));
          break;
        case `tax`:
          (i.fillStyle(13208092, 1).fillCircle(t.x, t.y, n),
            i.fillStyle(16238659, 1).fillCircle(t.x, t.y, n * 0.78),
            this.addLabel(this.text(t.x, t.y, `₫`, n * 1.3, `#7a4b10`, `900`)));
          break;
        case `port`: {
          let e = r.startsWith(`Sân bay`);
          if ((i.fillStyle(J, 1), e)) {
            let e = (e, n) => ({
                x: t.x + e * Math.cos(0) - n * Math.sin(0),
                y: t.y + e * Math.sin(0) + n * Math.cos(0),
              }),
              r = (t) =>
                Pt(
                  i,
                  t.map(([t, r]) => e(t * n, r * n)),
                );
            (r([
              [-0.15, -1.1],
              [0.15, -1.1],
              [0.2, 1],
              [-0.2, 1],
            ]),
              r([
                [-1.1, 0.1],
                [1.1, 0.1],
                [1.1, 0.4],
                [-1.1, 0.4],
              ]),
              r([
                [-0.5, 0.85],
                [0.5, 0.85],
                [0.5, 1.05],
                [-0.5, 1.05],
              ]));
          } else
            (i.fillStyle(3895257, 1).fillRect(t.x - n, t.y + n * 0.2, n * 2, n * 0.5),
              i
                .fillStyle(J, 1)
                .fillTriangle(
                  t.x - n * 0.9,
                  t.y + n * 0.2,
                  t.x + n * 0.9,
                  t.y + n * 0.2,
                  t.x + n * 0.6,
                  t.y + n * 0.7,
                ),
              i.fillRect(t.x - n * 0.4, t.y - n * 0.5, n * 0.8, n * 0.7),
              i.fillStyle(14238522, 1).fillRect(t.x - n * 0.1, t.y - n, n * 0.25, n * 0.5));
          break;
        }
        case `utility`:
          r === `Điện lực`
            ? (i.fillStyle(Y, 1),
              Pt(i, [
                { x: t.x + n * 0.2, y: t.y - n },
                { x: t.x - n * 0.6, y: t.y + n * 0.15 },
                { x: t.x, y: t.y + n * 0.15 },
                { x: t.x - n * 0.25, y: t.y + n },
                { x: t.x + n * 0.6, y: t.y - n * 0.2 },
                { x: t.x, y: t.y - n * 0.2 },
              ]))
            : (i.fillStyle(3906265, 1).fillCircle(t.x, t.y + n * 0.25, n * 0.65),
              i.fillTriangle(
                t.x - n * 0.6,
                t.y + n * 0.1,
                t.x + n * 0.6,
                t.y + n * 0.1,
                t.x,
                t.y - n,
              ));
      }
    }
    addHitZones() {
      for (let e of this.layout.tiles) {
        let t = this.add.zone(e.cx, e.cy, e.w, e.h).setInteractive({ useHandCursor: !0 });
        (t.on(`pointerup`, (t) => {
          t.getDistance() > 12 * this.perCss || this.handlers.onTile(e.index);
        }),
          this.board.add(t));
      }
      for (let e of [`chance`, `chest`]) {
        let { x: t, y: n, w: r, h: i } = this.deckRect(e),
          a = this.add.zone(t, n, r * 1.2, i * 1.3).setInteractive({ useHandCursor: !0 });
        (a.on(`pointerup`, (t) => {
          t.getDistance() > 12 * this.perCss || this.glowDeck !== e || this.tapCard();
        }),
          this.board.add(a));
      }
    }
    tapCard() {
      !this.view.cardMine ||
        this.playing ||
        this.cardTapped ||
        ((this.cardTapped = !0), this.handlers.onCard());
    }
    drawOwners() {
      let e = this.ownersG.clear(),
        t = Math.min(this.layout.tiles[1].h, this.layout.tiles[11].w),
        n = t * 0.1;
      for (let r of this.layout.tiles) {
        let i = this.shown.deeds[r.index];
        if (!i?.owner) continue;
        let a = X(i.owner),
          o =
            r.side === `bottom`
              ? { x: r.x, y: r.y + r.h - n, w: r.w, h: n }
              : r.side === `top`
                ? { x: r.x, y: r.y, w: r.w, h: n }
                : r.side === `left`
                  ? { x: r.x, y: r.y, w: n, h: r.h }
                  : { x: r.x + r.w - n, y: r.y, w: n, h: r.h };
        (e.fillStyle(a, 1).fillRect(o.x, o.y, o.w, o.h),
          i.mortgaged &&
            (e.fillStyle(2762544, 0.45).fillRect(r.x, r.y, r.w, r.h),
            e.lineStyle(Math.max(1, t * 0.03), 14238522, 0.9),
            e.lineBetween(r.x + 2, r.y + 2, r.x + r.w - 2, r.y + r.h - 2),
            e.lineBetween(r.x + r.w - 2, r.y + 2, r.x + 2, r.y + r.h - 2)));
      }
    }
    drawBuildings(e = null) {
      let t = this.buildingsG.clear();
      for (let n of this.layout.tiles) {
        let r = this.shown.deeds[n.index]?.houses ?? 0;
        if (r && n.index !== e)
          for (let e of this.buildingSpots(n, r)) this.drawBuilding(t, e.x, e.y, e.size, r === 5);
      }
    }
    buildingSpots(e, t) {
      let n = e.band,
        r = e.side === `bottom` || e.side === `top` ? n.w : n.h,
        i = e.side === `bottom` || e.side === `top` ? n.h : n.w,
        a = n.x + n.w / 2,
        o = n.y + n.h / 2;
      if (t === 5) return [{ x: a, y: o, size: Math.min(i * 0.95, r * 0.5) }];
      let s = Math.min(i * 0.8, r / 4.6);
      return Array.from({ length: t }, (n, r) => {
        let i = (r - (t - 1) / 2) * s * 1.12;
        return e.side === `bottom` || e.side === `top`
          ? { x: a + i, y: o, size: s }
          : { x: a, y: o + i, size: s };
      });
    }
    drawBuilding(e, t, n, r, i) {
      let a = i ? r * 1.5 : r,
        o = r;
      (e.fillStyle(J, 1).fillRect(t - a / 2 - 1, n - o * 0.15 - 1, a + 2, o * 0.65 + 2),
        e.fillStyle(i ? 14238522 : 3057738, 1).fillRect(t - a / 2, n - o * 0.15, a, o * 0.65),
        e
          .fillStyle(J, 1)
          .fillTriangle(t - a / 2 - 1, n - o * 0.12, t + a / 2 + 1, n - o * 0.12, t, n - o * 0.62),
        e
          .fillStyle(i ? 10365476 : 2062903, 1)
          .fillTriangle(t - a / 2 + 1, n - o * 0.15, t + a / 2 - 1, n - o * 0.15, t, n - o * 0.52),
        e.fillStyle(16774064, 1).fillRect(t - a * 0.12, n + o * 0.05, a * 0.24, o * 0.2));
    }
    drawMarks() {
      if (!this.marksG) return;
      let e = this.marksG.clear(),
        { view: t } = this,
        n = Math.max(2, this.layout.width / 160),
        r = 0.55 + 0.45 * this.markPulse.t;
      for (let { tile: i, color: a } of t.tradeMarks) {
        let t = this.layout.tiles[i];
        t &&
          (e.fillStyle(Ft(a), 0.18 + 0.12 * this.markPulse.t).fillRect(t.x, t.y, t.w, t.h),
          e
            .lineStyle(n * 1.6, Ft(a), r)
            .strokeRect(t.x + n * 0.8, t.y + n * 0.8, t.w - n * 1.6, t.h - n * 1.6));
      }
      if (t.highlight) {
        let i = new Set(t.highlight);
        for (let t of this.layout.tiles)
          i.has(t.index) || e.fillStyle(66e4, 0.55).fillRect(t.x, t.y, t.w, t.h);
        e.lineStyle(n, Y, r);
        for (let t of i) {
          let r = this.layout.tiles[t];
          e.strokeRect(r.x + n / 2, r.y + n / 2, r.w - n, r.h - n);
        }
      }
      if (t.offerTile >= 0 && !this.playing) {
        let i = this.layout.tiles[t.offerTile];
        e.lineStyle(n * 1.4, Y, r).strokeRect(i.x - n / 2, i.y - n / 2, i.w + n, i.h + n);
      }
      if (t.selected !== null) {
        let r = this.layout.tiles[t.selected];
        e.lineStyle(n * 1.2, 16777215, 1).strokeRect(r.x, r.y, r.w, r.h);
      }
    }
    setGlow(e) {
      e !== this.glowDeck &&
        ((this.glowDeck = e),
        this.sparkTimer?.destroy(),
        (this.sparkTimer = null),
        this.drawMarks(),
        e &&
          !R() &&
          (this.sparkle(e, 4),
          (this.sparkTimer = this.time.addEvent({
            delay: 130,
            loop: !0,
            callback: () => this.sparkle(e, 1 + +(Math.random() < 0.5)),
          }))));
    }
    sparkle(e, t) {
      let { x: n, y: r, w: i, h: a } = this.deckRect(e),
        { unit: o } = this.layout,
        { size: s } = this.diceRest(),
        c = [15909434, 16773280, 16769126, 16766720];
      for (let e = 0; e < t; e++) {
        let e = n + V.Math.FloatBetween(-0.45, 0.45) * i,
          t = r + V.Math.FloatBetween(-0.45, 0.45) * a,
          l = s * (0.06 + Math.random() * 0.07),
          u = c[Math.floor(Math.random() * c.length)],
          d = this.add.circle(e, t, l, u, 0.9).setDepth(6);
        this.board.add(d);
        let f = (Math.random() - 0.5) * o * 0.35,
          p = -o * V.Math.FloatBetween(0.25, 0.55),
          m = { t: 0 },
          h = V.Math.Between(550, 850);
        this.tweens.add({
          targets: m,
          t: 1,
          duration: h,
          ease: `Quad.easeOut`,
          onUpdate: () => {
            let n = (m.t * h) / 1e3;
            (d.setPosition(e + f * n, t + p * n),
              d.setAlpha(1 - m.t * m.t),
              d.setScale(1 - m.t * 0.5));
          },
          onComplete: () => d.destroy(),
        });
      }
    }
    syncCard() {
      let e = this.view.card;
      if ((this.setGlow(e && !e.open ? e.deck : null), e?.open && e.id >= 0)) {
        if (this.cardHolder?.id !== e.id) {
          this.cardHolder?.holder.destroy();
          let { holder: t } = this.makeCard(e.deck, e.id),
            { cx: n, cy: r } = this.cardCentre();
          (t.setPosition(n, r), (this.cardHolder = { holder: t, id: e.id }));
        }
      } else this.cardHolder &&= (this.cardHolder.holder.destroy(), null);
    }
    diceRest() {
      let { inner: e, unit: t } = this.layout,
        n = t * 0.95;
      if (this.diceSpot) {
        let [t, r] = this.diceSpot;
        return {
          size: n,
          at: [
            { x: e.x + t.x * e.w, y: e.y + t.y * e.h },
            { x: e.x + r.x * e.w, y: e.y + r.y * e.h },
          ],
        };
      }
      let r = e.cy + e.h * 0.02;
      return {
        size: n,
        at: [
          { x: e.cx - n * 0.85, y: r },
          { x: e.cx + n * 0.85, y: r },
        ],
      };
    }
    drawDice(e = this.dieMats, t, n = [0, 0]) {
      if (!this.diceG) return;
      let r = this.diceG.clear();
      if (!this.view.matchKey) return;
      let i = this.diceRest(),
        a = t ?? i.at,
        o = !t && this.idleDice(),
        s = o ? 1 + 0.05 * this.markPulse.t : 1;
      for (let t = 0; t < 2; t++) {
        let c = a[t],
          l = n[t] + (o ? i.size * (0.06 * this.markPulse.t + this.diceHop.h * (t ? 0.85 : 1)) : 0),
          u = i.size * (1 + l / (i.size * 3)) * s;
        (r
          .fillStyle(0, 0.25 - Math.min(0.12, l / (i.size * 6)))
          .fillEllipse(c.x + u * 0.1, c.y + u * 0.55, u * (1.1 + (l / i.size) * 0.3), u * 0.4),
          Ie(r, c.x, c.y - l, u, e[t]));
      }
      (this.placeDiceHint(o, i),
        this.syncDiceParticles(o),
        o ? (this.idleSince ??= this.time.now) : (this.idleSince = null));
    }
    nudgeDice(e, t) {
      R() ||
        (this.tweens.killTweensOf(this.diceHop),
        (this.diceHop.h = 0),
        this.tweens.add({
          targets: this.diceHop,
          h: e,
          duration: 170,
          ease: `Quad.easeOut`,
          yoyo: !0,
          repeat: t - 1,
          onUpdate: () => this.drawDice(),
          onComplete: () => {
            ((this.diceHop.h = 0), this.drawDice());
          },
        }));
    }
    syncDiceParticles(e) {
      R() ||
        (e && !this.diceParticleEvent
          ? (this.diceParticleEvent = this.time.addEvent({
              delay: 150,
              callback: () => this.emitDiceSparks(),
              repeat: -1,
            }))
          : !e &&
            this.diceParticleEvent &&
            (this.diceParticleEvent.destroy(), (this.diceParticleEvent = null)));
    }
    emitDiceSparks() {
      if (!this.idleDice()) return;
      let { size: e, at: t } = this.diceRest(),
        n = t[Math.random() < 0.5 ? 0 : 1],
        r = [15909434, 16773280, 16769126, 16766720],
        i = 1 + Math.floor(Math.random() * 2);
      for (let t = 0; t < i; t++) {
        let t = Math.random() * Math.PI * 2,
          i = e * (0.4 + Math.random() * 0.7),
          a = n.x + Math.cos(t) * i,
          o = n.y + Math.sin(t) * i,
          s = e * (0.06 + Math.random() * 0.07),
          c = (Math.random() - 0.5) * e * 0.8,
          l = -(e * 0.4 + Math.random() * e * 0.5),
          u = r[Math.floor(Math.random() * r.length)],
          d = this.add.circle(a, o, s, u, 0.9).setDepth(6);
        this.board.add(d);
        let f = { t: 0 },
          p = 500 + Math.random() * 200;
        this.tweens.add({
          targets: f,
          t: 1,
          duration: p,
          ease: `Quad.easeOut`,
          onUpdate: () => {
            let e = (f.t * p) / 1e3;
            (d.setPosition(a + c * e, o + l * e),
              d.setAlpha(1 - f.t * f.t),
              d.setScale(1 - f.t * 0.5));
          },
          onComplete: () => d.destroy(),
        });
      }
    }
    idleDice() {
      return this.view.canRoll && !this.playing && !this.grab && !this.thrown && !this.view.dimmed;
    }
    placeDiceHint(e, t) {
      if (!e) {
        this.diceHint?.setVisible(!1);
        return;
      }
      (!this.diceHint || !this.diceHint.active) &&
        ((this.diceHint = this.text(
          0,
          0,
          `Kéo xúc xắc rồi thả để ném`,
          this.layout.unit * 0.27,
          `#fff7e0`,
          `800`,
        )),
        this.diceHint.setStroke(`#0d2a22`, this.layout.unit * 0.08).setOrigin(0.5, 0),
        this.board.add(this.diceHint));
      let n = (t.at[0].x + t.at[1].x) / 2,
        r = Math.max(t.at[0].y, t.at[1].y) + t.size * 0.85;
      this.diceHint
        .setVisible(!0)
        .setPosition(n, r)
        .setAlpha(0.65 + 0.35 * this.markPulse.t);
    }
    boardPoint(e) {
      return {
        x: (e.x - this.board.x) / this.board.scaleX,
        y: (e.y - this.board.y) / this.board.scaleY,
      };
    }
    diceBounds() {
      let { inner: e } = this.layout,
        t = this.diceRest().size * 0.75;
      return { x0: e.x + t, y0: e.y + t, x1: e.x + e.w - t, y1: e.y + e.h - t };
    }
    onDicePointerDown(e) {
      if (!this.idleDice()) return;
      let t = this.boardPoint(e),
        { size: n, at: r } = this.diceRest();
      if (!r.some((e) => Math.hypot(e.x - t.x, e.y - t.y) < n * 1.6)) return;
      let i = () => {
        let e = { x: Math.random() - 0.5, y: Math.random() - 0.5, z: Math.random() - 0.5 },
          t = Math.hypot(e.x, e.y, e.z) || 1;
        return { x: e.x / t, y: e.y / t, z: e.z / t };
      };
      ((this.grab = {
        at: this.clampDice(t),
        samples: [{ ...t, t: this.time.now }],
        axes: [i(), i()],
        lastClack: 0,
      }),
        this.handlers.onSound(`dice0`, { volume: 0.3, rate: 2.4, pitchJitter: 0.15 }),
        this.drawHeld());
    }
    clampDice(e) {
      let t = this.diceBounds();
      return { x: Math.min(t.x1, Math.max(t.x0, e.x)), y: Math.min(t.y1, Math.max(t.y0, e.y)) };
    }
    onDicePointerMove(e) {
      let t = this.grab;
      if (!t) return;
      let n = this.boardPoint(e),
        r = this.time.now,
        i = t.samples.at(-1),
        a = Math.max(1, r - i.t) / 1e3,
        o = Math.hypot(n.x - i.x, n.y - i.y) / a / this.layout.unit,
        s = (2 + o * 0.9) * a;
      this.dieMats = [
        U(H(t.axes[0], s), this.dieMats[0]),
        U(H(t.axes[1], s * 1.15), this.dieMats[1]),
      ];
      let c = t.samples.at(-2);
      if (c && o > 4 && r - t.lastClack > 120) {
        let e = Math.atan2(i.y - c.y, i.x - c.x),
          a = Math.atan2(n.y - i.y, n.x - i.x);
        Math.abs(V.Math.Angle.Wrap(a - e)) > Math.PI / 2 &&
          ((t.lastClack = r),
          this.handlers.onSound(Math.random() < 0.5 ? `dice0` : `dice1`, {
            volume: 0.22,
            rate: 2.4,
            pitchJitter: 0.2,
          }));
      }
      for (t.samples.push({ ...n, t: r }); t.samples.length > 2 && r - t.samples[0].t > 160;)
        t.samples.shift();
      ((t.at = this.clampDice(n)), this.drawHeld());
    }
    drawHeld() {
      let e = this.thrown?.at ?? this.grab?.at;
      if (!e) return;
      let t = this.diceRest().size,
        n = t * 0.5;
      this.drawDice(
        this.dieMats,
        [
          { x: e.x - t * 0.6, y: e.y },
          { x: e.x + t * 0.6, y: e.y + t * 0.1 },
        ],
        [n, n],
      );
    }
    onDicePointerUp() {
      let e = this.grab;
      if (!e) return;
      this.grab = null;
      let { inner: t } = this.layout,
        n = this.time.now,
        r = e.samples.find((e) => n - e.t <= 110) ?? e.samples.at(-1),
        i = e.samples.at(-1),
        a = Math.max(16, i.t - r.t) / 1e3,
        o = (i.x - r.x) / a / t.w,
        s = (i.y - r.y) / a / t.h,
        c = e.at;
      if (Math.hypot(o, s) < 0.5) {
        let e = t.cx - c.x,
          n = t.cy - c.y,
          r =
            Math.hypot(e, n) > this.layout.unit * 0.5
              ? Math.atan2(n, e)
              : Math.random() * Math.PI * 2;
        ((o = Math.cos(r) * 0.7), (s = Math.sin(r) * 0.7));
      }
      let l = Math.hypot(o, s);
      l > 3 && ((o *= 3 / l), (s *= 3 / l));
      let u = {
          x: Math.min(1, Math.max(0, (c.x - t.x) / t.w)),
          y: Math.min(1, Math.max(0, (c.y - t.y) / t.h)),
          vx: o,
          vy: s,
        },
        d = this.dieMats,
        f = this.time.delayedCall(1500, () => {
          this.thrown &&
            ((this.thrown = null),
            (this.dieMats = d),
            this.relayoutLater && !this.playing
              ? ((this.relayoutLater = !1), this.rebuild())
              : this.drawDice());
        });
      ((this.thrown = { at: c, axes: e.axes, timer: f, before: d }),
        this.spinThrown(),
        this.handlers.onRoll(u));
    }
    spinThrown() {
      let e = this.thrown;
      e &&
        ((this.dieMats = [
          U(H(e.axes[0], 0.35), this.dieMats[0]),
          U(H(e.axes[1], 0.4), this.dieMats[1]),
        ]),
        this.drawHeld(),
        this.time.delayedCall(16, () => this.spinThrown()));
    }
    renderDim(e) {
      let { width: t, height: n } = this.scale.gameSize;
      this.dim.setSize(t, n);
      let r = this.view.dimmed ? 0.55 : 0;
      e && !R()
        ? this.tweens.add({ targets: this.dim, alpha: r, duration: 220 })
        : this.dim.setAlpha(r);
    }
    tokenSize() {
      return this.layout.unit * 0.62;
    }
    syncTokens() {
      if (!this.board) return;
      let e = new Set(this.view.matchKey ? this.view.players.map((e) => e.seat) : []);
      for (let [t, n] of this.tokens) e.has(t) || (n.root.destroy(), this.tokens.delete(t));
      let t = [];
      for (let n of this.view.players) {
        if (!e.has(n.seat) || this.tokens.has(n.seat)) continue;
        let r = this.makeToken(n);
        (this.tokens.set(n.seat, r), t.push(r));
      }
      if (!this.playing) {
        this.placeTokens(!1);
        return;
      }
      for (let e of t) {
        let t = this.spotFor(e.seat);
        e.root.setPosition(t.x, t.y);
      }
    }
    makeToken(e) {
      let t = this.tokenSize(),
        n = X(e.seat),
        r = Math.max(2, t * 0.14),
        i = Math.max(1, t * 0.04),
        a = t + r * 2,
        o = this.add.ellipse(0, t * 0.55, t * 1.05, t * 0.32, 0, 0.35),
        s = this.add.rectangle(0, 0, a + t * 0.3, a + t * 0.3, n, 0).setVisible(!1),
        c = this.add.rectangle(0, 0, a + i * 2, a + i * 2, J),
        l = this.add.rectangle(0, 0, a, a, n),
        u = this.add.rectangle(0, 0, t, t, 16183260),
        d = this.text(0, 0, e.name.charAt(0).toUpperCase(), t * 0.6, `#2a2730`, `900`),
        f = this.add.graphics(),
        p = this.add.container(0, 0, [s, c, l, u, d, f]),
        m = this.add.container(0, 0, [p]),
        h = this.add.container(0, 0, [o, m]);
      this.board.add(h);
      let g = {
        seat: e.seat,
        root: h,
        stand: m,
        body: p,
        glow: s,
        shadow: o,
        bars: f,
        avatar: null,
        letter: d,
      };
      return (
        this.avatarKey(e.avatar, t).then((e) => {
          if (!e || !p.active) return;
          let n = this.add.image(0, 0, e).setDisplaySize(t, t);
          (p.addAt(n, 4), (g.avatar = n), d.setVisible(!1));
        }),
        g
      );
    }
    async avatarKey(e, t) {
      let n = 32 * V.Math.Clamp(Math.ceil((t * 2.5) / 32), 1, 8),
        r = await Qe(this, e, n);
      return (
        r && this.sys?.textures && this.textures.get(r).setFilter(V.Textures.FilterMode.LINEAR), r
      );
    }
    spotFor(e) {
      let t = this.shown.position[e] ?? 0,
        n = Array.from(this.tokens.keys()).filter(
          (e) => !this.shown.bankrupt[e] && (this.shown.position[e] ?? 0) === t,
        ),
        r = Math.max(0, n.indexOf(e));
      return nt(this.layout.tiles[t], r, n.length, this.tokenSize());
    }
    placeTokens(e) {
      for (let [t, n] of this.tokens) {
        let r = this.shown.bankrupt[t] ?? !1;
        if ((n.root.setVisible(!r), r)) continue;
        let i = this.spotFor(t);
        (this.tweens.killTweensOf(n.root),
          e && !R()
            ? this.tweens.add({
                targets: n.root,
                x: i.x,
                y: i.y,
                scale: 1,
                alpha: 1,
                duration: 160,
                ease: `Sine.easeOut`,
              })
            : n.root.setPosition(i.x, i.y).setScale(1).setAlpha(1),
          this.drawBars(n));
      }
      let t = this.tokens.get(this.shown.turn);
      t && this.board.bringToTop(t.root);
    }
    drawBars(e) {
      let t = e.bars.clear();
      if (!this.shown.inJail[e.seat]) return;
      let n = this.tokenSize();
      t.lineStyle(Math.max(1.5, n * 0.08), 1842982, 0.9);
      for (let e = -1; e <= 1; e++) t.lineBetween(e * n * 0.28, -n / 2, e * n * 0.28, n / 2);
    }
    updateActiveToken() {
      let e = this.view.matchKey !== `` && this.view.phase !== `over`;
      for (let [t, n] of this.tokens) {
        let r = e && t === this.shown.turn,
          i = e ? (r ? St : Ct) : 1;
        n.stand.getData(`scale`) !== i &&
          (n.stand.setData(`scale`, i),
          this.tweens.killTweensOf(n.stand),
          R()
            ? n.stand.setScale(i)
            : this.tweens.add({ targets: n.stand, scale: i, duration: 220, ease: `Back.easeOut` }));
        let a = n.glow.getData(`pulse`);
        r && !a
          ? (n.glow.setVisible(!0).setFillStyle(X(t), 0.55),
            R() ||
              n.glow.setData(
                `pulse`,
                this.tweens.add({
                  targets: n.glow,
                  alpha: { from: 0.25, to: 0.9 },
                  scale: { from: 0.92, to: 1.08 },
                  duration: 620,
                  yoyo: !0,
                  repeat: -1,
                  ease: `Sine.easeInOut`,
                }),
              ))
          : !r &&
            n.glow.visible &&
            (a?.stop(),
            n.glow.setData(`pulse`, void 0),
            n.glow.setVisible(!1).setAlpha(1).setScale(1));
        let o = n.body.getData(`bob`);
        r && !o && !R()
          ? n.body.setData(
              `bob`,
              this.tweens.add({
                targets: n.body,
                y: -this.tokenSize() * 0.12,
                duration: 420,
                yoyo: !0,
                repeat: -1,
                ease: `Sine.easeInOut`,
              }),
            )
          : !r && o && (o.stop(), n.body.setData(`bob`, void 0), n.body.setY(0));
      }
    }
    wait(e) {
      return e <= 0 ? Promise.resolve() : new Promise((t) => this.time.delayedCall(e, () => t()));
    }
    tween(e) {
      return new Promise((t) => {
        this.tweens.add({ ...e, onComplete: () => t(), onStop: () => t() });
      });
    }
    async pump() {
      if (this.playing) return;
      ((this.playing = !0), (this.arrivalTile = null), this.emitShown());
      let e = this.generation;
      try {
        for (;;) {
          for (; this.queue.length && e === this.generation;) {
            let t = this.queue.shift();
            await this.playStep(t, e);
          }
          if (e !== this.generation || (await this.restCamera(), e !== this.generation)) return;
          if (!this.queue.length) break;
        }
      } catch (t) {
        if ((console.error(`Cờ Tỷ Phú: a move failed to play back`, t), e !== this.generation))
          return;
        ((this.inviteDice = !1), this.cancelPlayback(), this.snap(), this.redrawAll());
        return;
      }
      ((this.playing = !1),
        this.snap(),
        this.relayoutLater ? ((this.relayoutLater = !1), this.rebuild()) : this.redrawAll());
      let t = this.arrivalTile;
      ((this.arrivalTile = null),
        t !== null && this.handlers.onArrive(t),
        this.inviteDice && ((this.inviteDice = !1), this.idleDice() && this.nudgeDice(0.7, 1)));
    }
    async playStep(e, t) {
      for (let n of e.events) {
        if (t !== this.generation) return;
        await this.playEvent(n, t);
      }
    }
    nameOf(e) {
      return e === this.view.mySeat
        ? `Bạn`
        : (this.view.players.find((t) => t.seat === e)?.name ?? `Ghế ${e}`);
    }
    partyPoint(e) {
      if (e === `bank`) return { x: this.layout.inner.cx, y: this.layout.inner.cy };
      let t = this.tokens.get(e);
      return t && t.root.visible
        ? { x: t.root.x, y: t.root.y }
        : this.layout.tiles[this.shown.position[e] ?? 0];
    }
    float(e, t, n, r = {}) {
      let i = this.toScreen(e);
      Te(this, this.stage(), i.x, i.y - this.tokenSize() * this.board.scaleX * 0.6, t, n, {
        tier: `money`,
        ...r,
      });
    }
    async playEvent(e, t) {
      let n = !R();
      switch (e.kind) {
        case `turn`:
          ((this.arrivalTile = null),
            (this.shown.turn = e.seat),
            this.emitShown(),
            this.updateActiveToken(),
            e.seat === this.view.mySeat &&
              (this.handlers.onSound(`turn`, { volume: 0.6, category: `game` }),
              z(30),
              this.turnRibbon(e.seat),
              (this.inviteDice = !0)),
            await this.wait(n ? 350 : 0));
          break;
        case `roll`:
          (await this.rollDice(e.dice, e.toss),
            e.dice[0] === e.dice[1] && this.handlers.onSound(`doubles`, { volume: 0.55 }));
          break;
        case `move`: {
          let n = e.path.at(-1);
          if (n === void 0) break;
          (e.jump ? await this.jump(e.seat, n) : await this.walk(e.seat, e.path, t),
            t === this.generation && (this.arrivalTile = n));
          break;
        }
        case `pay`:
          await this.pay(e.from, e.to, e.amount, e.reason);
          break;
        case `buy`:
          ((this.shown.cash[e.seat] = (this.shown.cash[e.seat] ?? 0) - e.price),
            this.emitShown(),
            this.handlers.onSound(`buy`, { volume: 0.55 }),
            this.coins(this.partyPoint(e.seat), this.partyPoint(`bank`), e.price),
            this.float(this.partyPoint(e.seat), `-${b(e.price)}`, `warn`),
            await this.plantFlag(e.seat, e.tile));
          break;
        case `buyout`:
          (this.handlers.onSound(`buy`, { volume: 0.55 }), await this.plantFlag(e.seat, e.tile));
          break;
        case `decline`:
          (this.handlers.onSound(`decline`, { volume: 0.35 }),
            this.float(this.layout.tiles[e.tile], `Bỏ qua`, `info`, { tier: `small` }),
            await this.wait(n ? 250 : 0));
          break;
        case `cardWait`:
          (this.handlers.onSound(`card`, { volume: 0.4, rate: 0.85 }),
            this.setGlow(e.deck),
            await this.wait(n ? g.cardWaitMs : 0));
          break;
        case `card`:
          (this.setGlow(null), this.overview(), await this.showCard(e.deck, e.card));
          break;
        case `cardDone`:
          await this.putCardAway();
          break;
        case `jailCard`:
          (this.float(
            this.partyPoint(e.seat),
            e.gained ? `+1 thẻ ra tù` : `Dùng thẻ ra tù`,
            `info`,
            { tier: `small` },
          ),
            await this.wait(n ? 300 : 0));
          break;
        case `rentCard`:
          (this.float(
            this.partyPoint(e.seat),
            e.gained ? `+1 thẻ miễn thuê` : `Miễn thuê!`,
            `info`,
            { tier: `small` },
          ),
            await this.wait(n ? 300 : 0));
          break;
        case `cardTarget`: {
          let t = this.partyPoint(e.target);
          (this.float(
            { x: t.x, y: t.y - this.tokenSize() * 1.1 },
            `${this.nameOf(e.seat)} chọn ${e.target === this.view.mySeat ? `bạn` : this.nameOf(e.target)}`,
            `warn`,
            { tier: `small`, durationMs: g.targetMs + 100 },
          ),
            await this.wait(n ? g.targetMs : 0));
          break;
        }
        case `festival`: {
          let t = { x: this.layout.inner.cx, y: this.layout.inner.cy };
          (e.on
            ? (this.handlers.onSound(`monopoly`, { volume: 0.5 }),
              this.float(t, `${i[e.group]}\nNhóm ${l[e.group]} thuê ×2!`, `info`, { tier: `big` }))
            : this.float(t, `Hết lễ hội`, `info`, { tier: `small` }),
            await this.wait(n ? (e.on ? g.eventMs : 400) : 0));
          break;
        }
        case `storm`:
          for (let t of e.tiles) this.stormTiles.add(t);
          (this.handlers.onSound(`debt`, { volume: 0.55 }),
            n && this.cameras.main.shake(400, 0.008),
            this.float(
              { x: this.layout.inner.cx, y: this.layout.inner.cy },
              `${_[e.group]}\n${e.tiles.length ? `Nhóm ${l[e.group]} −1 tầng!` : `Chưa ai có nhà`}`,
              `warn`,
              { tier: `big` },
            ),
            await this.wait(n ? g.eventMs : 0));
          break;
        case `toJail`: {
          this.shown.inJail[e.seat] = !0;
          let t = this.tokens.get(e.seat);
          (t && this.drawBars(t),
            this.handlers.onSound(`jail`, { volume: 0.6 }),
            n && this.cameras.main.shake(180, 0.006),
            this.float(this.partyPoint(e.seat), `Vào tù!`, `warn`, { tier: `big` }),
            await this.wait(n ? 500 : 0));
          break;
        }
        case `leaveJail`: {
          this.shown.inJail[e.seat] = !1;
          let t = this.tokens.get(e.seat);
          (t && this.drawBars(t),
            this.handlers.onSound(`free`, { volume: 0.45 }),
            this.float(
              this.partyPoint(e.seat),
              e.how === `doubles` ? `Đổ đôi · ra tù!` : `Ra tù!`,
              `info`,
              { tier: `big` },
            ),
            await this.wait(n ? 350 : 0));
          break;
        }
        case `stayJail`:
          (this.float(this.partyPoint(e.seat), `Ở lại tù (${e.tries}/3)`, `warn`, {
            tier: `small`,
          }),
            await this.wait(n ? 450 : 0));
          break;
        case `build`:
          await this.build(e.tile, e.houses);
          break;
        case `sell`:
          await this.sell(e.tile, e.houses);
          break;
        case `mortgage`: {
          let t = this.shown.deeds[e.tile];
          (t && (t.mortgaged = e.mortgaged),
            this.handlers.onSound(e.mortgaged ? `mortgage` : `unmortgage`, { volume: 0.45 }),
            this.drawOwners(),
            this.float(this.layout.tiles[e.tile], e.mortgaged ? `Cầm cố` : `Chuộc lại`, `info`, {
              tier: `small`,
            }),
            await this.wait(n ? 250 : 0));
          break;
        }
        case `debt`:
          (this.handlers.onSound(`debt`, { volume: 0.5 }),
            n && this.cameras.main.shake(200, 0.005),
            this.float(this.partyPoint(e.seat), `Thiếu ${b(e.amount)}!`, `warn`, { tier: `big` }),
            await this.wait(n ? 600 : 0));
          break;
        case `bankrupt`:
          await this.goBankrupt(e.seat);
          break;
        case `auction`:
          await this.openAuction(e.tile);
          break;
        case `bid`:
          (this.handlers.onSound(`bid`, { volume: 0.4 }),
            this.float(this.partyPoint(e.seat), b(e.amount), `info`, {
              tier: `money`,
              color: `#f2c23a`,
            }));
          break;
        case `passBid`:
          this.float(this.partyPoint(e.seat), `Bỏ`, `info`, { tier: `small` });
          break;
        case `sold`:
          if ((await this.closeAuction(e.tile, e.seat, e.amount), !e.seat)) break;
          ((this.shown.cash[e.seat] = (this.shown.cash[e.seat] ?? 0) - e.amount),
            this.emitShown(),
            e.amount > 0 && this.coins(this.partyPoint(e.seat), this.partyPoint(`bank`), e.amount),
            await this.plantFlag(e.seat, e.tile));
          break;
        case `tradeOffer`:
          (this.handlers.onSound(`card`, { volume: 0.35 }),
            this.float(this.partyPoint(e.from), `Giao dịch?`, `info`, {
              tier: `small`,
              color: `#f2c23a`,
            }));
          break;
        case `trade`:
          await this.playTrade(e.trade, e.accepted);
          break;
        case `end`:
          (await this.overview(500),
            e.winner && e.winner === this.view.mySeat
              ? (n && De(this, this.stage()), this.handlers.onSound(`win`, { volume: 0.5 }))
              : this.view.mySeat && this.handlers.onSound(`lose`, { volume: 0.5 }),
            e.winner && this.banner(`${this.nameOf(e.winner)} thắng!`, Y, 1800));
      }
    }
    async openAuction(e) {
      let t = this.layout.tiles[e],
        n = () => {
          ((this.shownAuction = { tile: e, open: !0, result: null }), this.emitShown());
        };
      if (R() || !this.ui) {
        (this.handlers.onSound(`gavel`, { volume: 0.5 }), n());
        return;
      }
      this.moveCamera(Dt, { x: t.cx, y: t.cy }, 260);
      let r = this.add
        .rectangle(t.cx, t.cy, t.w, t.h)
        .setStrokeStyle(Math.max(3, t.w * 0.08), Y, 1);
      (this.board.add(r),
        this.tweens.add({
          targets: r,
          alpha: 0.2,
          duration: 140,
          yoyo: !0,
          repeat: 3,
          onComplete: () => r.destroy(),
        }));
      let i = this.stamp(`ĐẤU GIÁ!`, 14238522);
      (await this.tween({ targets: i, scale: 1, alpha: 1, duration: 180, ease: `Quad.easeIn` }),
        this.handlers.onSound(`gavel`, { volume: 0.65 }),
        this.cameras.main.shake(120, 0.006),
        z(20),
        await this.wait(Tt),
        n(),
        await this.tween({ targets: i, alpha: 0, scale: 0.9, duration: 250 }),
        i.destroy());
    }
    async closeAuction(e, t, n) {
      let r = !R();
      (this.handlers.onSound(`gavel`, { volume: 0.7 }),
        r && this.cameras.main.shake(110, 0.005),
        z(25),
        (this.shownAuction = { tile: e, open: !0, result: { seat: t, amount: n } }),
        this.emitShown(),
        await this.wait(r ? Et : 0),
        (this.shownAuction = { tile: e, open: !1, result: { seat: t, amount: n } }),
        this.emitShown(),
        await this.wait(r ? 400 : 0),
        (this.shownAuction = null),
        this.emitShown());
    }
    stamp(e, t) {
      let n = this.place.w / 480,
        r = this.text(0, 0, e, 40 * n, `#fff7e0`, `900`).setStroke(`#1c1f26`, 8 * n),
        i = this.add
          .rectangle(0, 0, r.width + 60 * n, r.height + 16 * n, t, 0.95)
          .setStrokeStyle(4 * n, J),
        a = this.add.graphics(),
        o = 34 * n,
        s = 18 * n;
      (a
        .fillStyle(7028514, 1)
        .fillRect(-4 * n, 0, 8 * n, 44 * n)
        .fillStyle(9067051, 1)
        .fillRect(-o / 2, -s / 2, o, s)
        .fillStyle(Y, 1)
        .fillRect(-o / 2 + 5 * n, -s / 2, 4 * n, s)
        .fillRect(o / 2 - 9 * n, -s / 2, 4 * n, s)
        .lineStyle(3 * n, J, 1)
        .strokeRect(-o / 2, -s / 2, o, s),
        a.setPosition(-i.width / 2 + 6 * n, -i.height / 2 - 6 * n),
        a.setAngle(-35));
      let c = this.add
        .container(this.boardCentreX(), this.place.y + this.place.h * 0.42, [i, r, a])
        .setScale(2.2)
        .setAlpha(0)
        .setAngle(-4);
      return (
        this.ui.add(c),
        this.tweens.add({ targets: a, angle: 10, duration: 180, ease: `Quad.easeIn`, yoyo: !0 }),
        c
      );
    }
    turnRibbon(e) {
      if (!this.ui) return;
      let { width: t } = this.scale.gameSize,
        n = this.place.w / 480,
        r = 62 * n,
        i = this.place.y + this.place.h * 0.42,
        a = this.add.rectangle(0, 0, t * 2, r, X(e), 0.96).setStrokeStyle(4 * n, J),
        o = this.add.rectangle(0, -r * 0.28, t * 2, r * 0.16, 16777215, 0.22),
        s = this.text(0, 0, `LƯỢT CỦA BẠN`, 30 * n, `#fff7e0`, `900`).setStroke(`#1c1f26`, 7 * n),
        c = r * 0.74;
      s.setX(c * 0.6);
      let l = this.boardCentreX(),
        u = this.add.container(l, i, [a, o, s]);
      this.ui.add(u);
      let d = this.view.players.find((t) => t.seat === e);
      if (
        (d &&
          this.avatarKey(d.avatar, c).then((e) => {
            if (!e || !u.active) return;
            let t = s.x - s.width / 2 - c * 0.75;
            u.add([
              this.add.rectangle(t, 0, c + 6 * n, c + 6 * n, J),
              this.add.image(t, 0, e).setDisplaySize(c, c),
            ]);
          }),
        R())
      ) {
        this.time.delayedCall(950, () => u.destroy());
        return;
      }
      (u.setX(l - t * 1.5),
        this.tweens.chain({
          targets: u,
          tweens: [
            { x: l, duration: 230, ease: `Cubic.easeOut` },
            { x: l + t * 1.5, delay: Ot, duration: 220, ease: `Cubic.easeIn` },
          ],
          onComplete: () => u.destroy(),
        }),
        s.setScale(0.8),
        this.tweens.add({ targets: s, scale: 1, delay: 150, duration: 260, ease: `Back.easeOut` }));
    }
    banner(e, t, n = 900) {
      if (!this.ui) return;
      let r = this.place.y + this.place.h * 0.42,
        i = this.place.w / 480,
        a = this.text(0, 0, e, 26 * i, `#fff7e0`, `900`);
      a.setStroke(`#1c1f26`, 7 * i);
      let o = this.add
          .rectangle(0, 0, a.width + 40 * i, a.height + 12 * i, t, 0.92)
          .setStrokeStyle(3 * i, J),
        s = this.add.container(this.boardCentreX(), r, [o, a]);
      if ((this.ui.add(s), R())) {
        this.time.delayedCall(n, () => s.destroy());
        return;
      }
      (s.setAlpha(0).setScale(1, 0.4),
        this.tweens.add({ targets: s, alpha: 1, scaleY: 1, duration: 160, ease: `Back.easeOut` }),
        this.tweens.add({
          targets: s,
          alpha: 0,
          delay: n,
          duration: 260,
          onComplete: () => s.destroy(),
        }));
    }
    async rollDice(e, t) {
      let n = [Le(e[0], V.Math.FloatBetween(-0.4, 0.4)), Le(e[1], V.Math.FloatBetween(-0.4, 0.4))],
        r = this.thrown;
      (r && (r.timer.remove(), (this.thrown = null)),
        (this.grab = null),
        (this.dieMats = n),
        t ? await this.throwDice(n, t, r?.axes) : await this.tumbleDice(n));
      let i = this.diceRest().at,
        a = e[0] === e[1],
        o = `${e[0] + e[1]}${a ? ` (ĐÔI!)` : ``}`;
      (this.float(
        { x: (i[0].x + i[1].x) / 2, y: Math.min(i[0].y, i[1].y) - this.layout.unit * 0.6 },
        o,
        `info`,
        a ? { tier: `big`, color: `#f2c23a` } : { tier: `money`, color: `#ffffff` },
      ),
        await this.wait(g.rollResultMs));
    }
    randomAxis() {
      let e = { x: Math.random() - 0.5, y: Math.random() - 0.5, z: Math.random() - 0.5 },
        t = Math.hypot(e.x, e.y, e.z) || 1;
      return { x: e.x / t, y: e.y / t, z: e.z / t };
    }
    async tumbleDice(e) {
      if (((this.diceSpot = null), R())) {
        this.drawDice();
        return;
      }
      let t = [this.randomAxis(), this.randomAxis()],
        n = [V.Math.FloatBetween(2.2, 3.2), V.Math.FloatBetween(2.4, 3.4)],
        { unit: r } = this.layout,
        i = this.diceRest().at,
        a = [
          { x: -r * 2.6, y: r * 1.6 },
          { x: r * 2.8, y: r * 1.9 },
        ],
        o = { t: 0 },
        s = 0,
        c = g.rollMs - g.rollResultMs;
      (await this.tween({
        targets: o,
        t: 1,
        duration: c,
        onUpdate: () => {
          let c = o.t,
            l = 1 - (1 - Math.min(1, c * 1.6)) ** 2,
            u = Math.abs(Math.sin(c * Math.PI * 3.2)) * (1 - c) * r * 0.9,
            d = [0, 1].map((e) => ({ x: i[e].x + a[e].x * (1 - l), y: i[e].y + a[e].y * (1 - l) }));
          this.drawDice([G(e[0], t[0], n[0], c), G(e[1], t[1], n[1], c)], d, [u, u]);
          let f = Math.floor(c * 3.2 + 0.5);
          f > s &&
            f <= 3 &&
            ((s = f),
            this.handlers.onSound(Math.random() < 0.5 ? `dice0` : `dice1`, {
              volume: 0.5 / f,
              rate: 2.2,
              pitchJitter: 0.15,
            }));
        },
      }),
        this.drawDice());
    }
    async throwDice(e, t, n) {
      let { inner: r, unit: i } = this.layout,
        a = this.diceRest().size,
        o = this.diceBounds(),
        s = { x: r.x + t.x * r.w, y: r.y + t.y * r.h },
        c = { x: t.vx * r.w, y: t.vy * r.h },
        l = Math.hypot(t.vx, t.vy),
        u = l > 0 ? { x: t.vx / l, y: t.vy / l } : { x: 1, y: 0 },
        d = { x: -u.y, y: u.x },
        f = V.Math.DegToRad(10),
        p = {
          x: (c.x * Math.cos(f) - c.y * Math.sin(f)) * 0.9,
          y: (c.x * Math.sin(f) + c.y * Math.cos(f)) * 0.9,
        },
        m = [
          { x: s.x - d.x * a * 0.6, y: s.y - d.y * a * 0.6 },
          { x: s.x + d.x * a * 0.6, y: s.y + d.y * a * 0.6 },
        ],
        h = [c, p],
        _ = (g.rollMs - g.rollResultMs) / 1e3,
        v = (e, t, n) => {
          let r = n - t;
          if (r <= 0) return { at: t, hits: 0 };
          let i = (e - t) / r,
            a = Math.floor(Math.abs(i)),
            o = ((i % 2) + 2) % 2;
          return { at: t + (o > 1 ? 2 - o : o) * r, hits: Math.abs(i) >= 1 ? a : 0 };
        },
        y = (e, t) => {
          let n = _ * (t - (t * t) / 2),
            r = v(m[e].x + h[e].x * n, o.x0, o.x1),
            i = v(m[e].y + h[e].y * n, o.y0, o.y1);
          return { at: { x: r.at, y: i.at }, hits: r.hits + i.hits };
        },
        b = [y(0, 1).at, y(1, 1).at],
        x = { x: 0, y: 0 },
        S = Math.hypot(b[1].x - b[0].x, b[1].y - b[0].y);
      if (S < a * 1.25) {
        let e = S > 1 ? { x: (b[1].x - b[0].x) / S, y: (b[1].y - b[0].y) / S } : d;
        x = { x: e.x * (a * 1.25 - S), y: e.y * (a * 1.25 - S) };
      }
      let C = (e, t) => {
          let n = y(e, t).at;
          if (e === 0) return n;
          let r = t * t * (3 - 2 * t);
          return this.clampDice({ x: n.x + x.x * r, y: n.y + x.y * r });
        },
        w = [C(0, 1), C(1, 1)];
      if (((this.diceSpot = w.map((e) => ({ x: (e.x - r.x) / r.w, y: (e.y - r.y) / r.h }))), R())) {
        this.drawDice();
        return;
      }
      let T = n ?? [this.randomAxis(), this.randomAxis()],
        E = [1.6 + l * 0.7, 1.8 + l * 0.75],
        D = { t: 0 },
        O = 0,
        k = 0,
        A = 0,
        j = (e) => {
          let t = this.time.now;
          t - A < 60 ||
            ((A = t),
            this.handlers.onSound(Math.random() < 0.5 ? `dice0` : `dice1`, {
              volume: e,
              rate: 2.2,
              pitchJitter: 0.15,
            }));
        };
      (await this.tween({
        targets: D,
        t: 1,
        duration: _ * 1e3,
        onUpdate: () => {
          let t = D.t,
            n =
              Math.abs(Math.sin(t * Math.PI * 3)) * (1 - t) ** 1.5 * i * 0.7 +
              (1 - Math.min(1, t * 6)) * a * 0.5;
          this.drawDice(
            [G(e[0], T[0], E[0], t), G(e[1], T[1], E[1], t)],
            [C(0, t), C(1, t)],
            [n, n * 0.95],
          );
          let r = Math.floor(t * 3 + 0.5);
          r > O && r <= 3 && ((O = r), j(0.5 / O));
          let o = y(0, t).hits + y(1, t).hits;
          o > k && ((k = o), j(0.35), z(8));
        },
      }),
        this.drawDice());
    }
    async walk(e, t, n) {
      let r = this.tokens.get(e);
      if (!r || !t.length) return;
      let i = !R();
      (this.board.bringToTop(r.root),
        i &&
          (await this.moveCamera(bt, { x: r.root.x, y: r.root.y }, g.moveFocusMs),
          await this.wait(g.moveStartPauseMs)));
      for (let a = 0; a < t.length; a++) {
        if (n !== this.generation) return;
        let o = t[a];
        this.shown.position[e] = o;
        let s = nt(this.layout.tiles[o], 0, 1, this.tokenSize());
        if (!i) continue;
        let c = this.tokenSize() * 0.55,
          l = { x: r.root.x, y: r.root.y },
          u = { t: 0 };
        (this.handlers.onSound(`hop`, { volume: 0.32, rate: 0.9 + Math.min(0.6, a * 0.06) }),
          this.moveCamera(bt, s, g.hopMs),
          await this.tween({
            targets: u,
            t: 1,
            duration: g.hopMs,
            ease: `Linear`,
            onUpdate: () => {
              let e = u.t;
              r.root.setPosition(
                l.x + (s.x - l.x) * e,
                l.y + (s.y - l.y) * e - Math.sin(e * Math.PI) * c,
              );
              let t = Math.sin(e * Math.PI);
              (r.body.setScale(1 - t * 0.08, 1 + t * 0.12), r.shadow.setScale(1 - t * 0.35));
            },
          }),
          o === 0 && this.handlers.onSound(`passGo`, { volume: 0.45 }));
      }
      n === this.generation &&
        (this.handlers.onSound(`land`, { volume: 0.5 }),
        i &&
          (r.body.setScale(1.18, 0.8),
          this.tweens.add({
            targets: r.body,
            scaleX: 1,
            scaleY: 1,
            duration: 220,
            ease: `Back.easeOut`,
          }),
          this.dust(r.root.x, r.root.y + this.tokenSize() * 0.45, 5)),
        this.placeTokens(!0),
        await this.wait(i ? g.landMs : 0));
    }
    async jump(e, t) {
      let n = this.tokens.get(e);
      if (((this.shown.position[e] = t), !n || R())) {
        this.placeTokens(!1);
        return;
      }
      let r = this.spotFor(e),
        i = { x: n.root.x, y: n.root.y },
        a = { t: 0 };
      (this.board.bringToTop(n.root),
        await this.overview(250),
        await this.tween({
          targets: a,
          t: 1,
          duration: g.jumpMs - 250,
          ease: `Sine.easeInOut`,
          onUpdate: () => {
            let e = a.t,
              t = Math.sin(e * Math.PI) * this.layout.width * 0.18;
            (n.root.setPosition(i.x + (r.x - i.x) * e, i.y + (r.y - i.y) * e - t),
              n.body.setScale(1 + Math.sin(e * Math.PI) * 0.5).setAngle(e * 360));
          },
        }),
        n.body.setScale(1).setAngle(0),
        this.placeTokens(!1));
    }
    async pay(e, t, n, r) {
      let i = !R();
      (e !== `bank` && (this.shown.cash[e] = (this.shown.cash[e] ?? 0) - n),
        t !== `bank` && (this.shown.cash[t] = (this.shown.cash[t] ?? 0) + n),
        this.emitShown());
      let a = this.partyPoint(e),
        o = this.partyPoint(t),
        s = wt[r] ?? ``,
        c = (e) => `${s ? `${s} ` : ``}${e}${b(n)}`;
      (e !== `bank` && this.float(a, c(`-`), `warn`),
        t !== `bank` && this.float(o, c(`+`), `info`, { color: `#7ee08a` }),
        r === `salary` && this.handlers.onSound(`passGo`, { volume: 0.45 }),
        r === `rent` &&
          n >= yt &&
          (this.handlers.onSound(`rentBig`, { volume: 0.55 }),
          i && this.cameras.main.shake(320, 0.012),
          z(60)),
        i && (await this.coins(a, o, n)));
    }
    coins(e, t, n) {
      if (R()) return Promise.resolve();
      let r = V.Math.Clamp(Math.round(Math.sqrt(n) / 2.2), 3, 16),
        i = this.layout.unit * 0.42,
        a = [];
      for (let n = 0; n < r; n++) {
        let r = this.add.image(e.x, e.y, `ctp-coin`).setDisplaySize(i, i);
        this.board.add(r);
        let o = { t: 0 },
          s = this.layout.unit * V.Math.FloatBetween(1, 2.2),
          c = {
            x: V.Math.FloatBetween(-0.5, 0.5) * this.layout.unit,
            y: V.Math.FloatBetween(-0.5, 0.5) * this.layout.unit,
          };
        a.push(
          new Promise((a) => {
            this.tweens.add({
              targets: o,
              t: 1,
              delay: n * 40,
              duration: g.payMs - 150,
              ease: `Sine.easeIn`,
              onUpdate: () => {
                let n = o.t,
                  a = Math.sin(n * Math.PI);
                (r.setPosition(
                  e.x + (t.x - e.x) * n + c.x * a,
                  e.y + (t.y - e.y) * n + c.y * a - a * s,
                ),
                  r.setScale(
                    (i / 16) * (1 + a * 0.4),
                    (i / 16) * (0.6 + 0.4 * Math.abs(Math.cos(n * Math.PI * 4))),
                  ));
              },
              onComplete: () => {
                (r.destroy(),
                  n % 2 == 0 && this.handlers.onSound(`coin`, { volume: 0.22, pitchJitter: 0.08 }),
                  a());
              },
            });
          }),
        );
      }
      return Promise.all(a).then(() => void 0);
    }
    dust(e, t, n) {
      if (!R())
        for (let r = 0; r < n; r++) {
          let n = this.add.image(e, t, `ctp-dust`).setAlpha(0.85),
            r = this.layout.unit * 0.025 * V.Math.FloatBetween(0.8, 1.4);
          (n.setScale(r), this.board.add(n));
          let i = V.Math.FloatBetween(Math.PI * 0.9, Math.PI * 2.1),
            a = this.layout.unit * V.Math.FloatBetween(0.3, 0.7);
          this.tweens.add({
            targets: n,
            x: e + Math.cos(i) * a,
            y: t + Math.sin(i) * a * 0.5,
            alpha: 0,
            scale: r * 2.2,
            duration: 420,
            ease: `Quad.easeOut`,
            onComplete: () => n.destroy(),
          });
        }
    }
    async plantFlag(e, t) {
      let n = this.layout.tiles[t],
        r = this.shown.deeds[t];
      if ((r && (r.owner = e), R())) {
        (this.drawOwners(),
          this.completesGroup(e, t) && this.handlers.onSound(`monopoly`, { volume: 0.5 }));
        return;
      }
      this.moveCamera(jt, { x: n.cx, y: n.cy }, 220);
      let i = this.dodgeTokens(t),
        a = this.add.rectangle(n.cx, n.cy, n.w, n.h, X(e), 0.85).setScale(0, 1);
      this.board.add(a);
      let o = this.layout.unit * 0.9,
        s = this.add.container(n.cx, n.cy - this.layout.width * 0.25),
        c = this.add.rectangle(0, -o / 2, Math.max(2, o * 0.08), o, J),
        l = this.add
          .triangle(0, -o, 0, 0, o * 0.6, o * 0.2, 0, o * 0.4, X(e))
          .setOrigin(0, 0)
          .setStrokeStyle(1, J);
      (s.add([c, l]),
        s.setAlpha(0),
        this.board.add(s),
        this.tweens.add({ targets: a, scaleX: 1, duration: 260, ease: `Quad.easeOut` }));
      let u = n.cy + o * 0.4;
      (await this.wait(120),
        await this.tween({ targets: s, y: u, alpha: 1, duration: 220, ease: `Quad.easeIn` }),
        s.setScale(1.3, 0.65),
        this.tweens.add({ targets: s, scaleX: 1, scaleY: 1, duration: 260, ease: `Back.easeOut` }),
        this.cameras.main.shake(90, 0.004),
        z(15),
        this.dustRing(n.cx, u, 10),
        this.drawOwners(),
        this.tweens.add({ targets: a, alpha: 0, duration: 300, onComplete: () => a.destroy() }),
        this.tweens.add({
          targets: s,
          alpha: 0,
          delay: 350,
          duration: 250,
          onComplete: () => s.destroy(),
        }),
        this.completesGroup(e, t) && this.groupWave(e, t),
        this.time.delayedCall(Mt, i),
        await this.wait(g.buyMs - 120 - 220));
    }
    dodgeTokens(e) {
      let t = this.layout.tiles[e],
        n = t.side === `bottom` || t.side === `top` ? t.h : t.w,
        r = {
          bottom: { x: 0, y: -1 },
          top: { x: 0, y: 1 },
          left: { x: 1, y: 0 },
          right: { x: -1, y: 0 },
        }[t.side],
        i = Array.from(this.tokens.values()).filter(
          (t) => !this.shown.bankrupt[t.seat] && this.shown.position[t.seat] === e,
        );
      for (let e of i)
        (this.tweens.killTweensOf(e.root),
          this.tweens.add({
            targets: e.root,
            x: e.root.x + r.x * n * 0.75,
            y: e.root.y + r.y * n * 0.75,
            scale: 0.55,
            alpha: 0.45,
            duration: 260,
            ease: `Quad.easeOut`,
          }));
      return () => {
        for (let e of i) {
          if (!e.root.active) continue;
          let t = this.spotFor(e.seat);
          (this.tweens.killTweensOf(e.root),
            this.tweens.add({
              targets: e.root,
              x: t.x,
              y: t.y,
              scale: 1,
              alpha: 1,
              duration: 320,
              ease: `Back.easeOut`,
            }));
        }
      };
    }
    dustRing(e, t, n) {
      let { unit: r } = this.layout;
      for (let i = 0; i < n; i++) {
        let a = this.add.image(e, t, `ctp-dust`).setAlpha(0.9),
          o = r * 0.03 * V.Math.FloatBetween(0.8, 1.3);
        (a.setScale(o), this.board.add(a));
        let s = (i / n) * Math.PI * 2 + V.Math.FloatBetween(-0.2, 0.2),
          c = r * V.Math.FloatBetween(0.5, 0.8);
        this.tweens.add({
          targets: a,
          x: e + Math.cos(s) * c,
          y: t + Math.sin(s) * c * 0.45,
          alpha: 0,
          scale: o * 2.4,
          duration: 460,
          ease: `Quad.easeOut`,
          onComplete: () => a.destroy(),
        });
      }
    }
    completesGroup(e, t) {
      let r = n[t];
      return r.kind === `property` && d(this.shown.deeds, r, e);
    }
    async groupWave(e, t) {
      let r = n[t];
      if (r.kind !== `property`) return;
      this.handlers.onSound(`monopoly`, { volume: 0.5 });
      let i = X(e),
        { unit: o } = this.layout,
        s = a(r.group);
      await Promise.all(
        s.map(async (e, t) => {
          await this.wait(t * 120);
          let n = this.layout.tiles[e],
            r = this.add
              .rectangle(n.cx, n.cy, n.w, n.h, i, 0.55)
              .setStrokeStyle(Math.max(2, o * 0.12), 16777215, 1);
          (this.board.add(r),
            await this.tween({
              targets: r,
              scale: 1.18,
              duration: 160,
              ease: `Quad.easeOut`,
              yoyo: !0,
            }),
            this.dust(n.cx, n.cy, 4),
            this.tweens.add({
              targets: r,
              alpha: 0,
              duration: 380,
              onComplete: () => r.destroy(),
            }));
        }),
      );
    }
    async build(e, t) {
      let n = this.layout.tiles[e],
        r = this.shown.deeds[e],
        i = t === 5;
      if ((this.handlers.onSound(i ? `hotel` : `house`, { volume: 0.55 }), !r)) return;
      if (R()) {
        ((r.houses = t), this.drawBuildings());
        return;
      }
      let a = this.buildingSpots(n, t),
        o = i ? a[0] : a[a.length - 1],
        s = this.add.graphics();
      this.drawBuilding(s, 0, 0, o.size, i);
      let c = this.add.container(o.x, i ? o.y : o.y - this.layout.unit * 2.4, [s]).setAlpha(0);
      (i && c.setScale(1, 0), this.board.add(c), (r.houses = t), this.drawBuildings(e));
      let l = this.add.graphics();
      for (let e of a) e !== o && !i && this.drawBuilding(l, e.x, e.y, e.size, !1);
      (this.board.add(l),
        await this.tween(
          i
            ? { targets: c, scaleY: 1, alpha: 1, duration: 420, ease: `Back.easeOut` }
            : { targets: c, y: o.y, alpha: 1, duration: 320, ease: `Bounce.easeOut` },
        ),
        this.dust(o.x, o.y + o.size * 0.4, i ? 8 : 5),
        c.destroy(),
        l.destroy(),
        this.drawBuildings(),
        await this.wait(g.buildMs - 420));
    }
    async sell(e, t) {
      let n = this.shown.deeds[e],
        r = this.stormTiles.delete(e);
      (this.handlers.onSound(r ? `debt` : `mortgage`, { volume: 0.4 }), n && (n.houses = t));
      let i = this.layout.tiles[e];
      (this.dust(i.band.x + i.band.w / 2, i.band.y + i.band.h / 2, r ? 12 : 6),
        this.drawBuildings(),
        this.float(i, r ? `Sập một tầng` : `Bán nhà`, r ? `warn` : `info`, { tier: `small` }),
        await this.wait(R() ? 0 : 250));
    }
    cardCentre() {
      return { cx: this.boardCentreX(), cy: this.place.y + this.place.h / 2 };
    }
    boardCentreX() {
      return this.place.x + this.place.w / 2;
    }
    makeCard(e, t) {
      let n = C[t],
        { width: r } = this.scale.gameSize,
        i = this.place.w / 480,
        a = Math.min(r * 0.86, 330 * i),
        o = a * 0.64,
        s = e === `chance` ? dt : ft,
        c = this.add.container(0, 0);
      (c.add(this.add.rectangle(0, 0, a + 6 * i, o + 6 * i, J)),
        c.add(this.add.rectangle(0, 0, a, o, s)),
        c.add(
          this.add.rectangle(0, 0, a - 16 * i, o - 16 * i).setStrokeStyle(3 * i, 16777215, 0.6),
        ),
        c.add(
          this.text(0, 0, e === `chance` ? `?` : `★`, 70 * i, `#fff7e0`, `900`).setStroke(
            `#2a2730`,
            6 * i,
          ),
        ));
      let l = this.add.container(0, 0);
      (l.add(this.add.rectangle(0, 0, a + 6 * i, o + 6 * i, J)),
        l.add(this.add.rectangle(0, 0, a, o, 16775136)),
        l.add(this.add.rectangle(0, -o / 2 + 22 * i, a, 44 * i, s)),
        l.add(
          this.text(0, -o / 2 + 22 * i, f[e].toUpperCase(), 24 * i, `#fff7e0`, `900`).setStroke(
            `#2a2730`,
            5 * i,
          ),
        ));
      let u = this.text(0, 16 * i, n.text, 22 * i, `#2a2730`, `800`);
      (u.setWordWrapWidth(a - 36 * i, !0), l.add(u), l.setVisible(!0), c.setVisible(!1));
      let d = this.add.container(0, 0, [c, l]);
      return (
        d.setSize(a, o).setInteractive({ useHandCursor: !0 }),
        d.on(`pointerup`, () => this.tapCard()),
        this.ui.add(d),
        { holder: d, back: c, face: l }
      );
    }
    async showCard(e, t) {
      if (!C[t]) return;
      (this.cardHolder?.holder.destroy(), this.handlers.onSound(`card`, { volume: 0.5 }));
      let { holder: n, back: r, face: i } = this.makeCard(e, t);
      this.cardHolder = { holder: n, id: t };
      let { cx: a, cy: o } = this.cardCentre();
      if (R()) {
        n.setPosition(a, o);
        return;
      }
      let s = this.toScreen(this.deckRect(e));
      (r.setVisible(!0),
        i.setVisible(!1),
        n.setPosition(s.x, s.y).setScale(0.25).setAngle(-12),
        await this.tween({
          targets: n,
          x: a,
          y: o,
          scale: 1,
          angle: 0,
          duration: 380,
          ease: `Back.easeOut`,
        }),
        await this.tween({ targets: n, scaleX: 0, duration: 130, ease: `Sine.easeIn` }),
        r.setVisible(!1),
        i.setVisible(!0),
        this.handlers.onSound(`card`, { volume: 0.35, rate: 1.3 }),
        await this.tween({ targets: n, scaleX: 1, duration: 160, ease: `Back.easeOut` }));
    }
    async putCardAway() {
      let e = this.cardHolder;
      if (((this.cardHolder = null), e)) {
        if ((e.holder.disableInteractive(), !R())) {
          let t = this.place.w / 480;
          await this.tween({
            targets: e.holder,
            y: e.holder.y - 30 * t,
            alpha: 0,
            scale: 0.85,
            duration: 220,
            ease: `Sine.easeIn`,
          });
        }
        e.holder.destroy();
      }
    }
    async playTrade(e, t) {
      let n = !R();
      if (!t) {
        (this.handlers.onSound(`decline`, { volume: 0.35 }),
          this.float(this.partyPoint(e.to), `Không thành`, `info`, { tier: `small` }));
        return;
      }
      this.handlers.onSound(`buy`, { volume: 0.5 });
      let r = e.take.cash - e.give.cash;
      ((this.shown.cash[e.from] = (this.shown.cash[e.from] ?? 0) + r),
        (this.shown.cash[e.to] = (this.shown.cash[e.to] ?? 0) - r),
        this.emitShown());
      let i = [];
      (e.give.cash &&
        i.push(this.coins(this.partyPoint(e.from), this.partyPoint(e.to), e.give.cash)),
        e.take.cash &&
          i.push(this.coins(this.partyPoint(e.to), this.partyPoint(e.from), e.take.cash)));
      let a = [...e.give.tiles.map((t) => [t, e.to]), ...e.take.tiles.map((t) => [t, e.from])];
      for (let [e, t] of a) {
        let r = this.shown.deeds[e];
        if ((r && (r.owner = t), !n)) continue;
        let a = this.layout.tiles[e],
          o = this.add.rectangle(a.cx, a.cy, a.w, a.h, X(t), 0.85).setScale(0, 1);
        (this.board.add(o),
          i.push(
            this.tween({ targets: o, scaleX: 1, duration: 280, ease: `Quad.easeOut` })
              .then(() => this.tween({ targets: o, alpha: 0, duration: 300 }))
              .then(() => o.destroy()),
          ));
      }
      (this.drawOwners(), await Promise.all(i));
    }
    async goBankrupt(e) {
      let t = this.tokens.get(e);
      if (
        (this.handlers.onSound(`bankrupt`, { volume: 0.55 }),
        this.float(this.partyPoint(e), `PHÁ SẢN`, `warn`, { tier: `big`, size: 34 }),
        t && !R())
      ) {
        this.cameras.main.shake(300, 0.01);
        let n = { x: t.root.x, y: t.root.y };
        for (let t = 0; t < 14; t++) {
          let r = this.add.rectangle(
            n.x,
            n.y,
            this.tokenSize() * 0.2,
            this.tokenSize() * 0.2,
            t % 2 ? X(e) : J,
          );
          this.board.add(r);
          let i = V.Math.FloatBetween(0, Math.PI * 2),
            a = this.layout.unit * V.Math.FloatBetween(0.8, 2);
          this.tweens.add({
            targets: r,
            x: n.x + Math.cos(i) * a,
            y: n.y + Math.sin(i) * a + this.layout.unit,
            angle: V.Math.Between(-360, 360),
            alpha: 0,
            duration: 700,
            ease: `Quad.easeOut`,
            onComplete: () => r.destroy(),
          });
        }
        (await this.tween({
          targets: t.root,
          scale: 0,
          angle: 180,
          duration: 380,
          ease: `Back.easeIn`,
        }),
          t.root.setScale(1).setAngle(0));
      }
      this.shown.bankrupt[e] = !0;
      for (let t of this.shown.deeds)
        t.owner === e && ((t.houses = 0), (t.owner = null), (t.mortgaged = !1));
      (this.drawOwners(),
        this.drawBuildings(),
        this.placeTokens(!0),
        await this.wait(R() ? 0 : g.bankruptMs - 400));
    }
  },
  Lt = 523.25,
  Rt = 659.25,
  Z = 783.99,
  zt = 1046.5,
  Bt = 1318.5,
  Vt = 1568,
  Ht = 440,
  Ut = 261.63,
  Wt = {
    dice0: Pe,
    dice1: Fe,
    hop: B([{ freq: 520, slideTo: 880, at: 0, length: 0.06, wave: `triangle`, level: 0.32 }]),
    land: B([{ freq: 220, slideTo: 110, at: 0, length: 0.09, wave: `sine`, level: 0.5 }]),
    passGo: B([
      { freq: zt, at: 0, length: 0.09, wave: `square`, level: 0.16 },
      { freq: Bt, at: 0.07, length: 0.09, wave: `square`, level: 0.16 },
      { freq: Vt, at: 0.14, length: 0.22, wave: `square`, level: 0.16 },
      { freq: Z, at: 0.14, length: 0.22, wave: `triangle`, level: 0.25 },
    ]),
    coin: B([
      { freq: 1975, at: 0, length: 0.05, wave: `square`, level: 0.12 },
      { freq: 2637, at: 0.045, length: 0.12, wave: `square`, level: 0.12 },
    ]),
    rentBig: B([
      { freq: 130.81, slideTo: 60, at: 0, length: 0.35, wave: `sawtooth`, level: 0.28 },
      { freq: 164.81, at: 0.02, length: 0.25, wave: `square`, level: 0.12 },
    ]),
    buy: B([
      { freq: 196, slideTo: 98, at: 0, length: 0.08, wave: `triangle`, level: 0.5 },
      { freq: Lt, at: 0.08, length: 0.1, wave: `square`, level: 0.14 },
      { freq: Rt, at: 0.16, length: 0.1, wave: `square`, level: 0.14 },
      { freq: Z, at: 0.24, length: 0.18, wave: `square`, level: 0.14 },
    ]),
    monopoly: B([
      { freq: Lt, at: 0, length: 0.4, wave: `triangle`, level: 0.22 },
      { freq: Rt, at: 0.12, length: 0.36, wave: `triangle`, level: 0.22 },
      { freq: Z, at: 0.24, length: 0.32, wave: `triangle`, level: 0.22 },
      { freq: zt, at: 0.36, length: 0.4, wave: `square`, level: 0.12 },
      { freq: Ut, at: 0.36, length: 0.4, wave: `sine`, level: 0.3 },
    ]),
    house: B([
      { freq: 330, slideTo: 180, at: 0, length: 0.07, wave: `triangle`, level: 0.55 },
      { freq: 660, at: 0, length: 0.03, wave: `square`, level: 0.08 },
    ]),
    doubles: B([
      { freq: Z, at: 0, length: 0.08, wave: `square`, level: 0.15 },
      { freq: Z, at: 0.1, length: 0.08, wave: `square`, level: 0.15 },
      { freq: zt, at: 0.2, length: 0.32, wave: `square`, level: 0.15 },
      { freq: Bt, at: 0.2, length: 0.32, wave: `triangle`, level: 0.18 },
      { freq: Vt, at: 0.2, length: 0.32, wave: `triangle`, level: 0.12 },
      { freq: Ut, at: 0.2, length: 0.3, wave: `sine`, level: 0.3 },
    ]),
    hotel: B([
      { freq: Lt, at: 0, length: 0.1, wave: `square`, level: 0.14 },
      { freq: Rt, at: 0.07, length: 0.1, wave: `square`, level: 0.14 },
      { freq: Z, at: 0.14, length: 0.1, wave: `square`, level: 0.14 },
      { freq: zt, at: 0.21, length: 0.3, wave: `square`, level: 0.14 },
    ]),
    card: B([
      { freq: 1800, slideTo: 600, at: 0, length: 0.12, wave: `sawtooth`, level: 0.05 },
      { freq: 900, slideTo: 1400, at: 0.1, length: 0.1, wave: `triangle`, level: 0.12 },
    ]),
    jail: B([
      { freq: 140, slideTo: 70, at: 0, length: 0.22, wave: `square`, level: 0.3 },
      { freq: 2200, slideTo: 1600, at: 0.01, length: 0.15, wave: `square`, level: 0.05 },
      { freq: 110, at: 0.18, length: 0.25, wave: `square`, level: 0.18 },
    ]),
    free: B([
      { freq: Z, at: 0, length: 0.08, wave: `square`, level: 0.14 },
      { freq: zt, at: 0.08, length: 0.2, wave: `square`, level: 0.14 },
    ]),
    mortgage: me.deselect,
    unmortgage: me.select,
    debt: B([
      { freq: Ht, slideTo: 330, at: 0, length: 0.16, wave: `square`, level: 0.14 },
      { freq: 330, slideTo: 220, at: 0.16, length: 0.24, wave: `square`, level: 0.14 },
    ]),
    bankrupt: B([
      { freq: 880, slideTo: 110, at: 0, length: 0.9, wave: `sawtooth`, level: 0.18 },
      { freq: Ut, slideTo: 65, at: 0.3, length: 0.8, wave: `square`, level: 0.12 },
    ]),
    decline: me.deselect,
    bid: B([{ freq: 700, slideTo: 1050, at: 0, length: 0.07, wave: `square`, level: 0.12 }]),
    gavel: B([
      { freq: 300, slideTo: 150, at: 0, length: 0.08, wave: `triangle`, level: 0.6 },
      { freq: 300, slideTo: 150, at: 0.16, length: 0.12, wave: `triangle`, level: 0.7 },
    ]),
    win: me.win,
    lose: me.lose,
    turn: Oe,
  },
  Gt = {
    dice0: `place`,
    dice1: `place`,
    land: `place`,
    doubles: `place`,
    buy: `place`,
    house: `place`,
    rentBig: `heavy`,
    hotel: `heavy`,
    jail: `heavy`,
    monopoly: `heavy`,
    debt: `heavy`,
    bankrupt: `heavy`,
    card: `select`,
    bid: `select`,
    decline: `select`,
    gavel: `place`,
    win: `win`,
    lose: `loss`,
  },
  Kt = {
    go: `Đi qua hoặc dừng ở đây nhận lương 200.`,
    chance: `Rút một thẻ Cơ hội và làm theo.`,
    chest: `Rút một thẻ Khí vận và làm theo.`,
    jail: `Đi ngang là thăm tù. Trong tù: nộp 50, dùng thẻ ra tù, hoặc đổ đôi (tối đa 3 lần).`,
    parking: `Nghỉ chân: không có gì xảy ra.`,
    goToJail: `Vào tù ngay, không đi qua Xuất phát.`,
  };
function Q({ label: e, value: t, now: n = !1 }) {
  return (0, q.jsxs)(`div`, {
    className: `ctp-deed-row`,
    "data-now": n || void 0,
    children: [(0, q.jsx)(`dt`, { children: e }), (0, q.jsx)(`dd`, { children: t })],
  });
}
function qt({ tile: e, deeds: r }) {
  let i = n[e];
  if (!s(i)) return null;
  let a = r[e],
    c = a?.houses ?? 0,
    l = i.kind === `property` && !!a?.owner && d(r, i, a.owner);
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsxs)(`dl`, {
        className: `ctp-deed-table`,
        children: [
          i.kind === `property` &&
            (0, q.jsxs)(q.Fragment, {
              children: [
                (0, q.jsx)(Q, {
                  label: `Đất trống`,
                  value: b(i.rent[0]),
                  now: !!a?.owner && c === 0 && !l,
                }),
                (0, q.jsx)(Q, { label: `Đủ nhóm`, value: b(i.rent[0] * 2), now: c === 0 && l }),
                [1, 2, 3, 4].map((e) =>
                  (0, q.jsx)(Q, { label: `${e} nhà`, value: b(i.rent[e]), now: c === e }, e),
                ),
                (0, q.jsx)(Q, { label: `Khách sạn`, value: b(i.rent[5]), now: c === 5 }),
              ],
            }),
          i.kind === `port` &&
            [1, 2, 3, 4].map((e) => (0, q.jsx)(Q, { label: `Có ${e} bến`, value: b(t[e]) }, e)),
          i.kind === `utility` &&
            (0, q.jsxs)(q.Fragment, {
              children: [
                (0, q.jsx)(Q, { label: `Có 1 công ty`, value: `4 × xúc xắc` }),
                (0, q.jsx)(Q, { label: `Có cả 2`, value: `10 × xúc xắc` }),
              ],
            }),
        ],
      }),
      (0, q.jsxs)(`p`, {
        className: `ctp-deed-foot`,
        children: [
          i.kind === `property` &&
            (0, q.jsxs)(q.Fragment, { children: [`Nâng cấp: `, b(i.houseCost), ` - `] }),
          `Cầm cố: `,
          b(o(i)),
        ],
      }),
    ],
  });
}
function Jt({ session: e, tile: t, frame: r, onClose: i }) {
  (0, K.useEffect)(() => {
    let e = (e) => {
      e.key === `Escape` && i();
    };
    return (window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e));
  }, [i]);
  let a = n[t],
    o = e.deeds[t],
    c = o?.owner ? (e.ctpPlayers.find((e) => e.seat === o.owner) ?? null) : null,
    l = e.tileOptions(t),
    u = o?.houses ?? 0,
    d = ze(t),
    f = lt.get(t)?.url,
    { inner: p } = r,
    m = r.tiles[t] ?? { x: p.x + p.w / 2, y: p.y + p.h / 2 },
    h = l.build || l.sell || l.mortgage || l.unmortgage,
    g = s(a) && !c && e.isMyMove && e.phase === `buyDecision` && e.offerTile === t ? a : null,
    _ = e.isMyMove && e.phase === `buyout` && e.buyout?.tile === t ? e.buyout : null,
    y = e.isMyMove && e.phase === `payRent` && e.rent?.tile === t ? e.rent : null;
  return (0, q.jsx)(`div`, {
    className: `ctp-deed-area`,
    style: { left: p.x, top: p.y, width: p.w, height: p.h },
    onClick: (e) => {
      e.target === e.currentTarget && i();
    },
    children: (0, q.jsxs)(
      `div`,
      {
        className: `ctp-deed`,
        role: `dialog`,
        "aria-label": a.name,
        style: {
          "--ctp-band": d,
          "--ctp-from-x": `${m.x - (p.x + p.w / 2)}px`,
          "--ctp-from-y": `${m.y - (p.y + p.h / 2)}px`,
        },
        children: [
          (0, q.jsxs)(`header`, {
            className: `ctp-deed-head`,
            children: [
              f &&
                (0, q.jsx)(`span`, {
                  className: `ctp-deed-emblem`,
                  children: (0, q.jsx)(`img`, { src: f, alt: ``, draggable: !1 }),
                }),
              (0, q.jsx)(`strong`, { children: a.name }),
            ],
          }),
          s(a)
            ? (0, q.jsxs)(q.Fragment, {
                children: [
                  (0, q.jsx)(`p`, {
                    className: `ctp-deed-owner`,
                    children: c
                      ? (0, q.jsxs)(q.Fragment, {
                          children: [
                            (0, q.jsx)(`b`, {
                              style: { color: v[c.seat] },
                              children: c.isMe ? `Của bạn` : `Của ${c.name}`,
                            }),
                            o?.mortgaged && ` (đang cầm cố)`,
                          ],
                        })
                      : (0, q.jsxs)(q.Fragment, {
                          children: [
                            `Chưa có chủ - giá `,
                            (0, q.jsx)(`b`, { children: b(a.price) }),
                          ],
                        }),
                  }),
                  a.kind === `property` &&
                    e.festival?.group === a.group &&
                    (0, q.jsx)(`p`, {
                      className: `ctp-deed-festival`,
                      children: `Lễ hội: tiền thuê gấp đôi`,
                    }),
                  (0, q.jsx)(qt, { tile: t, deeds: e.deeds }),
                ],
              })
            : (0, q.jsx)(`p`, {
                className: `ctp-deed-about`,
                children: a.kind === `tax` ? `Nộp ${b(a.amount)} cho ngân hàng.` : Kt[a.kind],
              }),
          (0, q.jsxs)(`div`, {
            className: `ctp-deed-primary`,
            "data-buy": g ? !0 : void 0,
            children: [
              y &&
                (0, q.jsxs)(`button`, {
                  type: `button`,
                  className: `btn game-btn ctp-deed-buy ctp-deed-pay`,
                  onClick: () => e.act({ type: `PAY_RENT` }),
                  children: [`Đóng tiền `, b(y.amount)],
                }),
              y &&
                (e.me?.rentCards ?? 0) > 0 &&
                (0, q.jsx)(`button`, {
                  type: `button`,
                  className: `btn btn--primary game-btn ctp-deed-buy`,
                  onClick: () => e.act({ type: `USE_RENT_CARD` }),
                  children: `Dùng thẻ miễn thuê`,
                }),
              _ &&
                (0, q.jsxs)(`button`, {
                  type: `button`,
                  className: `btn game-btn ctp-deed-buy`,
                  disabled: (e.me?.cash ?? 0) < _.price,
                  onClick: () => e.act({ type: `BUYOUT` }),
                  children: [`Mua lại · `, b(_.price)],
                }),
              g &&
                (0, q.jsx)(`button`, {
                  type: `button`,
                  className: `btn game-btn ctp-deed-buy`,
                  disabled: (e.me?.cash ?? 0) < g.price,
                  onClick: () => e.act({ type: `BUY` }),
                  children: `Mua`,
                }),
              s(a) &&
                h &&
                (0, q.jsxs)(q.Fragment, {
                  children: [
                    l.build &&
                      a.kind === `property` &&
                      (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn btn--primary game-btn`,
                        onClick: () => e.act({ type: `BUILD`, tile: t }),
                        children: u === 4 ? `Xây khách sạn` : `Xây nhà`,
                      }),
                    l.sell &&
                      a.kind === `property` &&
                      (0, q.jsxs)(`button`, {
                        type: `button`,
                        className: `btn game-btn`,
                        onClick: () => e.act({ type: `SELL_BUILDING`, tile: t }),
                        children: [`Bán `, u === 5 ? `khách sạn` : `nhà`],
                      }),
                    l.mortgage &&
                      (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn game-btn`,
                        onClick: () => e.act({ type: `MORTGAGE`, tile: t }),
                        children: `Cầm cố`,
                      }),
                    l.unmortgage &&
                      (0, q.jsx)(`button`, {
                        type: `button`,
                        className: `btn game-btn`,
                        onClick: () => e.act({ type: `UNMORTGAGE`, tile: t }),
                        children: `Chuộc`,
                      }),
                  ],
                }),
              !y &&
                (0, q.jsx)(`button`, {
                  type: `button`,
                  className: `btn game-btn`,
                  onClick: i,
                  children: `Đóng`,
                }),
            ],
          }),
        ],
      },
      t,
    ),
  });
}
var Yt = [10, 50, 100],
  Xt = 450,
  Zt = 400,
  Qt = (e) => typeof e.animate == `function` && !R(),
  $t = (e) => v[e] ?? `#2a2730`;
function en(e) {
  let t = e.getBoundingClientRect(),
    n = (e.offsetParent ?? e.parentElement)?.getBoundingClientRect();
  return { x: t.left - (n?.left ?? 0) + t.width / 2, y: t.top - (n?.top ?? 0) + t.height / 2 };
}
function tn({ session: e, auction: t, shown: r, tileAt: i }) {
  let a = (0, K.useRef)(null),
    o = (0, K.useRef)(null),
    s = n[t.tile],
    c = `price` in s ? s.price : 0,
    l = ze(t.tile),
    u = lt.get(t.tile)?.url,
    d = e.ctpPlayers.find((e) => e.seat === t.leader) ?? null,
    f = e.me,
    p = r.result,
    m = !(!f || f.bankrupt || t.out.includes(f.seat)) && e.matchStatus === `playing` && !p,
    h = e.turnSecondsLeft ?? 8,
    g = f?.cash ?? 0,
    _ = !p && !!d && h <= 3,
    { open: v } = r,
    y = (0, K.useRef)(i);
  ((0, K.useLayoutEffect)(() => {
    y.current = i;
  }, [i]),
    (0, K.useLayoutEffect)(() => {
      let e = a.current;
      if (!e || !Qt(e)) return;
      let t = y.current,
        n = t ? en(e) : null,
        r = [
          {
            transform:
              n && t
                ? `translate(calc(-50% + ${t.x - n.x}px), calc(-50% + ${t.y - n.y}px)) scale(0.12)`
                : `translate(-50%, -50%) scale(0.9)`,
            opacity: 0,
          },
          { transform: `translate(-50%, -50%) scale(1)`, opacity: 1 },
        ],
        i = e.animate(v ? r : [...r].reverse(), {
          duration: v ? Xt : Zt,
          easing: v ? `cubic-bezier(0.2, 0.9, 0.3, 1.15)` : `cubic-bezier(0.5, 0, 0.8, 0.4)`,
          fill: `forwards`,
        });
      return () => i.cancel();
    }, [v]));
  let x = (0, K.useRef)(t.bid);
  (0, K.useLayoutEffect)(() => {
    let e = x.current;
    x.current = t.bid;
    let n = t.leader,
      r = o.current;
    if (!n || t.bid <= e || !r || !Qt(r)) return;
    let i = document.querySelector(`.ctp-seat[data-seat="${n}"]`);
    if (!i) return;
    let a = i.getBoundingClientRect(),
      s = r.getBoundingClientRect(),
      c = document.createElement(`div`);
    ((c.className = `ctp-bid-chip`),
      (c.textContent = `+${b(t.bid - e)}`),
      c.style.setProperty(`--ctp-seat`, $t(n)),
      document.body.appendChild(c));
    let l = (e, t, n) => `translate(${e}px, ${t}px) translate(-50%, -50%) scale(${n})`,
      u = c.animate(
        [
          { transform: l(a.left + a.width / 2, a.top + a.height / 2, 0.6), opacity: 0 },
          {
            transform: l(a.left + a.width / 2, a.top + a.height / 2 + 6, 1.1),
            opacity: 1,
            offset: 0.2,
          },
          { transform: l(s.left + s.width / 2, s.top + s.height / 2, 0.8), opacity: 1 },
        ],
        { duration: 600, easing: `cubic-bezier(0.4, 0, 0.2, 1)` },
      );
    return (
      (u.onfinish = () => c.remove()),
      () => {
        (u.cancel(), c.remove());
      }
    );
  }, [t.bid, t.leader]);
  let S = p?.seat ? (e.ctpPlayers.find((e) => e.seat === p.seat) ?? null) : null;
  return (0, q.jsxs)(`div`, {
    ref: a,
    className: `ctp-auction`,
    role: `dialog`,
    "aria-label": `Đấu giá ${s.name}`,
    "data-urgent": _ || void 0,
    style: { "--ctp-band": l },
    children: [
      d &&
        !p &&
        (0, q.jsx)(
          `span`,
          { className: `ctp-auction-flash`, style: { "--ctp-seat": $t(d.seat) } },
          d.seat,
        ),
      (0, q.jsxs)(`header`, {
        className: `ctp-auction-head`,
        children: [
          u &&
            (0, q.jsx)(`span`, {
              className: `ctp-deed-emblem`,
              children: (0, q.jsx)(`img`, { src: u, alt: ``, draggable: !1 }),
            }),
          (0, q.jsx)(`span`, { children: `ĐẤU GIÁ` }),
          (0, q.jsx)(`strong`, { children: s.name }),
          (0, q.jsxs)(`small`, { children: [`Giá gốc `, b(c)] }),
        ],
      }),
      (0, q.jsx)(`div`, {
        className: `ctp-auction-details`,
        children: (0, q.jsx)(qt, { tile: t.tile, deeds: e.deeds }),
      }),
      (0, q.jsxs)(`footer`, {
        className: `ctp-auction-footer`,
        children: [
          (0, q.jsx)(`div`, {
            className: `ctp-auction-bid`,
            "aria-live": `polite`,
            children: d
              ? (0, q.jsxs)(q.Fragment, {
                  children: [
                    (0, q.jsx)(`b`, { ref: o, children: b(t.bid) }, t.bid),
                    (0, q.jsxs)(
                      `span`,
                      {
                        className: `ctp-auction-leader`,
                        style: { "--ctp-seat": $t(d.seat) },
                        children: [
                          (0, q.jsx)(he, {
                            className: `ctp-auction-leader-face`,
                            seed: d.avatar,
                            fallback: d.name.charAt(0),
                          }),
                          d.isMe ? `Bạn đang dẫn` : `${d.name} đang dẫn`,
                        ],
                      },
                      d.seat,
                    ),
                  ],
                })
              : (0, q.jsx)(`span`, { children: `Chưa ai trả giá` }),
          }),
          (0, q.jsx)(`span`, {
            className: `ctp-auction-clock`,
            "aria-hidden": `true`,
            children: (0, q.jsx)(
              `span`,
              {
                style: { transform: `scaleX(${Math.min(1, Math.max(0, (h - 1) / 8))})` },
                "data-urgent": h <= 3 || void 0,
              },
              `${t.bid}:${t.leader}`,
            ),
          }),
          m
            ? (0, q.jsxs)(`div`, {
                className: `ctp-auction-actions`,
                children: [
                  Yt.map((n) => {
                    let r = t.bid + n;
                    return (0, q.jsx)(
                      `button`,
                      {
                        type: `button`,
                        className: `btn btn--primary game-btn`,
                        disabled: r > g,
                        onClick: () => e.act({ type: `BID`, amount: r }),
                        children: b(r),
                      },
                      n,
                    );
                  }),
                  (0, q.jsx)(`button`, {
                    type: `button`,
                    className: `btn game-btn`,
                    disabled: t.leader === f?.seat,
                    onClick: () => e.act({ type: `PASS_BID` }),
                    children: `Bỏ`,
                  }),
                ],
              })
            : !p &&
              (0, q.jsx)(`p`, {
                className: `ctp-auction-out`,
                children: f ? `Bạn đã bỏ cuộc đấu giá này.` : `Đang đấu giá…`,
              }),
        ],
      }),
      p &&
        (0, q.jsxs)(`div`, {
          className: `ctp-auction-stamp`,
          "data-none": !S || void 0,
          style: { "--ctp-seat": S ? $t(S.seat) : `#6b6372` },
          children: [
            (0, q.jsx)(`b`, { children: S ? `BÁN!` : `KHÔNG AI MUA` }),
            S && (0, q.jsxs)(`span`, { children: [S.isMe ? `Bạn` : S.name, ` · `, b(p.amount)] }),
          ],
        }),
    ],
  });
}
var $ = (e) => v[e] ?? `#2a2730`;
function nn(e) {
  return [
    ...e.give.tiles.map((t) => ({ tile: t, color: $(e.from) })),
    ...e.take.tiles.map((t) => ({ tile: t, color: $(e.to) })),
  ];
}
var rn = [50, 100, 500],
  an = { cash: 0, tiles: [] };
function on(e, t) {
  return n.flatMap((r, i) =>
    !s(r) ||
    e[i]?.owner !== t ||
    (r.kind === `property` &&
      n.some(
        (n, i) =>
          n.kind === `property` &&
          n.group === r.group &&
          e[i]?.owner === t &&
          (e[i]?.houses ?? 0) > 0,
      ))
      ? []
      : [i],
  );
}
function sn(e, t) {
  let r = n[t];
  if (!s(r)) return 0;
  let i = e[t];
  return (
    (i?.mortgaged ? r.price - o(r) : r.price) +
    (r.kind === `property` ? (i?.houses ?? 0) * r.houseCost : 0)
  );
}
var cn = (e, t) => t.tiles.reduce((t, n) => t + sn(e, n), t.cash);
function ln({ tile: e, deeds: t, on: r, onToggle: i }) {
  let a = n[e],
    o = t[e],
    s = o?.houses ?? 0,
    c = lt.get(e)?.url,
    l = (0, q.jsxs)(q.Fragment, {
      children: [
        c && (0, q.jsx)(`img`, { src: c, alt: ``, draggable: !1 }),
        (0, q.jsx)(`b`, { children: a.short }),
        (0, q.jsxs)(`small`, {
          children: [
            b(sn(t, e)),
            s > 0 && ` · ${s === 5 ? `KS` : `${s} nhà`}`,
            o?.mortgaged && ` · cầm cố`,
          ],
        }),
      ],
    }),
    u = { "--ctp-band": ze(e) };
  return i
    ? (0, q.jsx)(`button`, {
        type: `button`,
        className: `ctp-trade-tile`,
        "data-on": r || void 0,
        "aria-pressed": r,
        onClick: i,
        style: u,
        children: l,
      })
    : (0, q.jsx)(`span`, { className: `ctp-trade-tile`, style: u, children: l });
}
function un({ value: e, max: t, onChange: n, label: r }) {
  let i = (e) => n(Math.max(0, Math.min(t, Math.round(e) || 0)));
  return (0, q.jsxs)(`div`, {
    className: `ctp-trade-cash`,
    role: `group`,
    "aria-label": r,
    children: [
      (0, q.jsxs)(`label`, {
        children: [
          (0, q.jsx)(`span`, { children: `Tiền` }),
          (0, q.jsx)(`input`, {
            type: `number`,
            inputMode: `numeric`,
            min: 0,
            max: t,
            step: 10,
            value: e || ``,
            placeholder: `0`,
            "aria-label": r,
            onChange: (e) => i(Number(e.target.value)),
          }),
        ],
      }),
      (0, q.jsxs)(`div`, {
        className: `ctp-trade-cash-steps`,
        children: [
          rn.map((n) =>
            (0, q.jsxs)(
              `button`,
              { type: `button`, disabled: e >= t, onClick: () => i(e + n), children: [`+`, b(n)] },
              n,
            ),
          ),
          (0, q.jsx)(`button`, {
            type: `button`,
            disabled: e >= t || t <= 0,
            onClick: () => i(t),
            children: `Hết`,
          }),
          (0, q.jsx)(`button`, {
            type: `button`,
            disabled: !e,
            onClick: () => i(0),
            "aria-label": `Không đưa tiền`,
            children: `0`,
          }),
        ],
      }),
    ],
  });
}
function dn({ give: e, take: t }) {
  let n = e + t,
    r = t - e;
  return (0, q.jsxs)(`div`, {
    className: `ctp-trade-balance`,
    children: [
      (0, q.jsxs)(`div`, {
        className: `ctp-trade-balance-sums`,
        children: [
          (0, q.jsxs)(`span`, { children: [`Bạn đưa `, (0, q.jsx)(`b`, { children: b(e) })] }),
          (0, q.jsx)(`span`, {
            "data-net": r > 0 ? `up` : r < 0 ? `down` : void 0,
            children: r > 0 ? `Lời +${b(r)}` : r < 0 ? `Lỗ ${b(r)}` : `Ngang giá`,
          }),
          (0, q.jsxs)(`span`, { children: [`Bạn nhận `, (0, q.jsx)(`b`, { children: b(t) })] }),
        ],
      }),
      (0, q.jsxs)(`div`, {
        className: `ctp-trade-balance-bar`,
        "aria-hidden": `true`,
        children: [
          (0, q.jsx)(`span`, { style: { flexGrow: n ? e : 1 }, "data-side": `give` }),
          (0, q.jsx)(`span`, { style: { flexGrow: n ? t : 1 }, "data-side": `take` }),
        ],
      }),
    ],
  });
}
function fn({ title: e, who: t, children: n }) {
  return (0, q.jsxs)(`section`, {
    className: `ctp-trade-col`,
    style: { "--ctp-seat": $(t?.seat ?? ``) },
    children: [(0, q.jsx)(`h3`, { children: e }), n],
  });
}
function pn({ session: e, onClose: t, onMarks: n }) {
  let r = e.me,
    i = e.ctpPlayers.filter((e) => !e.isMe && !e.bankrupt),
    [a, o] = (0, K.useState)(i[0]?.seat ?? null),
    [s, c] = (0, K.useState)(an),
    [l, u] = (0, K.useState)(an),
    d = i.find((e) => e.seat === a) ?? null,
    f = (e, t) => ({
      ...e,
      tiles: e.tiles.includes(t) ? e.tiles.filter((e) => e !== t) : [...e.tiles, t],
    }),
    p = !s.cash && !l.cash && !s.tiles.length && !l.tiles.length,
    m = on(e.deeds, r.seat),
    h = d ? on(e.deeds, d.seat) : [],
    { act: g } = e;
  return (
    (0, K.useEffect)(
      () => (g({ type: `COMPOSE_TRADE`, open: !0 }), () => g({ type: `COMPOSE_TRADE`, open: !1 })),
      [g],
    ),
    (0, K.useEffect)(() => {
      n([
        ...s.tiles.map((e) => ({ tile: e, color: $(r.seat) })),
        ...l.tiles.map((e) => ({ tile: e, color: $(a ?? ``) })),
      ]);
    }, [s.tiles, r.seat, n, l.tiles, a]),
    (0, K.useEffect)(() => () => n([]), [n]),
    (0, q.jsxs)(`div`, {
      className: `ctp-trade`,
      role: `dialog`,
      "aria-label": `Giao dịch`,
      children: [
        (0, q.jsxs)(`header`, {
          className: `ctp-trade-head`,
          children: [
            (0, q.jsx)(`strong`, { children: `Giao dịch với` }),
            (0, q.jsx)(`div`, {
              className: `ctp-trade-partners`,
              children: i.map((e) =>
                (0, q.jsxs)(
                  `button`,
                  {
                    type: `button`,
                    className: `ctp-partner`,
                    "data-on": e.seat === a || void 0,
                    "aria-pressed": e.seat === a,
                    style: { "--ctp-seat": $(e.seat) },
                    onClick: () => {
                      (o(e.seat), u(an));
                    },
                    children: [
                      (0, q.jsx)(he, {
                        className: `ctp-partner-face`,
                        seed: e.avatar,
                        fallback: e.name.charAt(0),
                      }),
                      e.name,
                    ],
                  },
                  e.seat,
                ),
              ),
            }),
            (0, q.jsx)(`button`, {
              type: `button`,
              className: `ctp-close`,
              onClick: t,
              "aria-label": `Đóng`,
              children: `×`,
            }),
          ],
        }),
        (0, q.jsxs)(`div`, {
          className: `ctp-trade-body`,
          children: [
            (0, q.jsxs)(fn, {
              title: `Bạn đưa`,
              who: r,
              children: [
                (0, q.jsx)(`div`, {
                  className: `ctp-trade-tiles`,
                  children: m.length
                    ? m.map((t) =>
                        (0, q.jsx)(
                          ln,
                          {
                            tile: t,
                            deeds: e.deeds,
                            on: s.tiles.includes(t),
                            onToggle: () => c(f(s, t)),
                          },
                          t,
                        ),
                      )
                    : (0, q.jsx)(`p`, {
                        className: `ctp-trade-none`,
                        children: `Không có đất để đổi`,
                      }),
                }),
                (0, q.jsx)(un, {
                  label: `Tiền bạn đưa`,
                  value: s.cash,
                  max: r.cash,
                  onChange: (e) => c({ ...s, cash: e }),
                }),
              ],
            }),
            (0, q.jsx)(`span`, {
              className: `ctp-trade-swap`,
              "aria-hidden": `true`,
              children: `⇄`,
            }),
            (0, q.jsxs)(fn, {
              title: d ? `Bạn nhận từ ${d.name}` : `Bạn nhận`,
              who: d,
              children: [
                (0, q.jsx)(`div`, {
                  className: `ctp-trade-tiles`,
                  children: h.length
                    ? h.map((t) =>
                        (0, q.jsx)(
                          ln,
                          {
                            tile: t,
                            deeds: e.deeds,
                            on: l.tiles.includes(t),
                            onToggle: () => u(f(l, t)),
                          },
                          t,
                        ),
                      )
                    : (0, q.jsx)(`p`, {
                        className: `ctp-trade-none`,
                        children: `Không có đất để đổi`,
                      }),
                }),
                (0, q.jsx)(un, {
                  label: `Tiền bạn nhận`,
                  value: l.cash,
                  max: d?.cash ?? 0,
                  onChange: (e) => u({ ...l, cash: e }),
                }),
              ],
            }),
          ],
        }),
        (0, q.jsxs)(`footer`, {
          className: `ctp-trade-foot`,
          children: [
            (0, q.jsx)(dn, { give: cn(e.deeds, s), take: cn(e.deeds, l) }),
            (0, q.jsxs)(`div`, {
              className: `ctp-trade-actions`,
              children: [
                (0, q.jsxs)(`span`, {
                  className: `ctp-trade-hold`,
                  children: [`Đồng hồ tạm dừng (tối đa `, 60, ` giây)`],
                }),
                (0, q.jsx)(`button`, {
                  type: `button`,
                  className: `btn btn--primary game-btn`,
                  disabled: !a || p,
                  onClick: () => {
                    a && (e.act({ type: `PROPOSE_TRADE`, to: a, give: s, take: l }), t());
                  },
                  children: `Gửi đề nghị`,
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
function mn({ session: e, trade: t }) {
  let n = (t) => e.ctpPlayers.find((e) => e.seat === t) ?? null,
    r = (e) => n(e)?.name ?? `Ghế ${e}`,
    i = n(t.from),
    a = t.from === e.mySeat,
    o = t.to === e.mySeat,
    s = e.turnSecondsLeft,
    c = o ? t.take : t.give,
    l = o ? t.give : t.take,
    u = o ? t.to : t.from,
    d = o ? t.from : t.to,
    f = (t) =>
      (0, q.jsxs)(q.Fragment, {
        children: [
          (0, q.jsxs)(`div`, {
            className: `ctp-trade-tiles`,
            children: [
              t.tiles.map((t) => (0, q.jsx)(ln, { tile: t, deeds: e.deeds }, t)),
              !t.tiles.length &&
                !t.cash &&
                (0, q.jsx)(`p`, { className: `ctp-trade-none`, children: `Không gì` }),
            ],
          }),
          t.cash > 0 &&
            (0, q.jsxs)(`p`, { className: `ctp-trade-sum`, children: [`+ `, b(t.cash), ` tiền`] }),
        ],
      });
  return (0, q.jsxs)(`div`, {
    className: `ctp-trade is-offer`,
    role: `dialog`,
    "aria-label": `Đề nghị giao dịch`,
    children: [
      (0, q.jsxs)(`header`, {
        className: `ctp-trade-head`,
        children: [
          i &&
            (0, q.jsx)(he, {
              className: `ctp-trade-face`,
              seed: i.avatar,
              fallback: i.name.charAt(0),
            }),
          (0, q.jsx)(`strong`, {
            children: o
              ? `${r(t.from)} đề nghị giao dịch`
              : a
                ? `Đề nghị gửi ${r(t.to)}`
                : `${r(t.from)} ↔ ${r(t.to)}`,
          }),
          s !== null && (0, q.jsxs)(`span`, { className: `ctp-trade-clock`, children: [s, `s`] }),
        ],
      }),
      (0, q.jsxs)(`div`, {
        className: `ctp-trade-body`,
        children: [
          (0, q.jsx)(fn, { title: o || a ? `Bạn đưa` : `${r(u)} đưa`, who: n(u), children: f(c) }),
          (0, q.jsx)(`span`, { className: `ctp-trade-swap`, "aria-hidden": `true`, children: `⇄` }),
          (0, q.jsx)(fn, { title: o || a ? `Bạn nhận` : `${r(d)} đưa`, who: n(d), children: f(l) }),
        ],
      }),
      (0, q.jsxs)(`footer`, {
        className: `ctp-trade-foot`,
        children: [
          (o || a) && (0, q.jsx)(dn, { give: cn(e.deeds, c), take: cn(e.deeds, l) }),
          o &&
            (0, q.jsxs)(`div`, {
              className: `ctp-trade-actions`,
              children: [
                (0, q.jsx)(`button`, {
                  type: `button`,
                  className: `btn game-btn`,
                  onClick: () => e.act({ type: `REJECT_TRADE` }),
                  children: `Từ chối`,
                }),
                (0, q.jsx)(`button`, {
                  type: `button`,
                  className: `btn btn--primary game-btn`,
                  onClick: () => e.act({ type: `ACCEPT_TRADE` }),
                  children: `Đồng ý`,
                }),
              ],
            }),
          a &&
            (0, q.jsxs)(`div`, {
              className: `ctp-trade-actions`,
              children: [
                (0, q.jsxs)(`span`, {
                  className: `ctp-trade-hold`,
                  children: [`Đang chờ `, r(t.to), ` trả lời…`],
                }),
                (0, q.jsx)(`button`, {
                  type: `button`,
                  className: `btn game-btn`,
                  onClick: () => e.act({ type: `CANCEL_TRADE` }),
                  children: `Rút lại`,
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
var hn = {
    MATCH_NOT_PLAYING: `Ván chưa bắt đầu.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    WRONG_PHASE: `Chưa làm được việc này lúc này.`,
    NOT_ENOUGH_CASH: `Không đủ tiền.`,
    NOT_OWNER: `Ô này không phải của bạn.`,
    NOT_BUILDABLE: `Phải sở hữu cả nhóm (không ô nào cầm cố) mới được xây.`,
    UNEVEN_BUILD: `Xây và bán đều tay: các ô trong nhóm chênh nhau tối đa một nhà.`,
    MAX_BUILDINGS: `Ô này đã có khách sạn.`,
    NO_BUILDINGS: `Ô này không có nhà để bán.`,
    HAS_BUILDINGS: `Hãy bán hết nhà trong nhóm trước khi cầm cố.`,
    ALREADY_MORTGAGED: `Ô này đã cầm cố.`,
    NOT_MORTGAGED: `Ô này chưa cầm cố.`,
    NO_JAIL_CARD: `Bạn không có thẻ ra tù.`,
    NO_RENT_CARD: `Bạn không có thẻ miễn thuê.`,
    NEEDS_CHOICE: `Chọn một trong hai cách của thẻ.`,
    BAD_TARGET: `Không chọn được người này.`,
    CAN_STILL_PAY: `Bạn vẫn xoay đủ tiền trả nợ: hãy bán nhà hoặc cầm cố đất.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng được đổi luật.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
    BID_TOO_LOW: `Giá phải cao hơn giá đang dẫn.`,
    OUT_OF_AUCTION: `Bạn đã bỏ cuộc đấu giá này.`,
    TRADE_PENDING: `Đang chờ trả lời một đề nghị giao dịch.`,
    NO_TRADE: `Không có đề nghị giao dịch nào.`,
    BAD_TRADE: `Đề nghị giao dịch không hợp lệ.`,
    TRADES_OFF: `Phòng này tắt giao dịch.`,
    TABLE_FULL: `Phòng đã đủ chỗ.`,
    NO_BOT: `Không có máy này trong phòng.`,
  },
  gn = (e) => `co-ty-phu ${e}`,
  _n = [`awaitRoll`, `jail`, `buyDecision`, `manage`],
  vn = [];
function yn(e, t, n, r, i, a) {
  let o = { build: !1, sell: !1, mortgage: !1, unmortgage: !1 };
  if (!t || !n || !e.length || r === `over`) return o;
  let s = r === `raiseFunds`,
    c = _n.includes(r),
    l = a === i && !p(e, a, n, !0);
  return {
    build: c && (!p(e, a, n) || l),
    sell: !m(e, a, n),
    mortgage: !T(e, a, n),
    unmortgage: !s && !w(e, a, n),
  };
}
function bn(e) {
  return {
    seat: e.seat,
    sessionId: `bot-${e.seat}`,
    name: e.name,
    avatar: e.left ? e.avatar : gn(e.name),
    cash: e.cash,
    position: e.position,
    inJail: e.inJail,
    jailCards: e.jailCards,
    rentCards: e.rentCards,
    bankrupt: e.bankrupt,
    netWorth: e.netWorth,
    rank: e.rank,
    isMe: !1,
    bot: !0,
    gone: e.left,
  };
}
function xn(e, t, n, r) {
  let i = Object.values(r ?? {}).filter((e) => x.includes(e.seat));
  return [
    ...e
      .filter((e) => x.includes(e.seat ?? ``) && !i.some((t) => t.seat === e.seat))
      .map((e) => {
        let r = t?.[e.sessionId];
        return {
          seat: e.seat,
          sessionId: e.sessionId,
          name: e.name,
          avatar: e.avatar,
          cash: r?.cash ?? 0,
          position: r?.position ?? 0,
          inJail: r?.inJail ?? !1,
          jailCards: r?.jailCards ?? 0,
          rentCards: r?.rentCards ?? 0,
          bankrupt: r?.bankrupt ?? !1,
          netWorth: r?.netWorth ?? 0,
          rank: r?.rank ?? 0,
          isMe: e.sessionId === n,
        };
      }),
    ...i.map(bn),
  ].sort((e, t) => Number(e.seat) - Number(t.seat));
}
function Sn() {
  let e = ce({ gameId: `co-ty-phu`, rejectionText: hn }),
    { state: t, send: n } = e,
    r = e.localPlayer?.seat ?? null,
    i = e.matchStatus === `playing`,
    { matchStatus: a, matchPlayers: o, knownPlayers: s } = e,
    c = t?.players,
    l = t?.botSeats,
    u = (0, K.useMemo)(() => {
      let t = Ae({
        matchStatus: a,
        players: e.players,
        matchPlayers: o,
        knownPlayers: s,
        state: { players: c },
      });
      return xn(t.players, t.state.players, e.sessionId, a === `waiting` ? void 0 : l);
    }, [l, s, c, o, a, e.players, e.sessionId]),
    d = t?.deeds,
    f = (0, K.useMemo)(
      () =>
        Array.from(d ?? [], (e) => ({
          owner: e.owner || null,
          houses: e.houses,
          mortgaged: e.mortgaged,
        })),
      [d],
    ),
    p = t?.stepSeq ?? 0,
    m = t?.stepEvents ?? `[]`,
    h = (0, K.useMemo)(() => {
      try {
        let e = JSON.parse(m);
        return { seq: p, events: Array.isArray(e) ? e : vn };
      } catch {
        return { seq: p, events: vn };
      }
    }, [m, p]),
    g = t?.phase ?? `awaitRoll`,
    _ = t?.actorSeat || null,
    v = t?.turnSeat || null,
    b = i && e.connectionStatus === `connected` && r !== null && _ === r,
    x = u.find((e) => e.isMe) ?? null,
    S = t?.upgradeTile ?? -1,
    C = (0, K.useCallback)((e) => yn(f, b, r, g, S, e), [f, b, r, g, S]),
    w = (0, K.useCallback)((e) => n(e), [n]),
    T = t?.bots,
    E = T?.length ?? 0,
    D = (0, K.useMemo)(() => Array.from(T ?? []), [T, E]),
    O = (0, K.useCallback)(() => n({ type: `ADD_BOT` }), [n]),
    k = (0, K.useCallback)((e) => n({ type: `REMOVE_BOT`, index: e }), [n]),
    A = t?.auction?.tile ?? -1,
    j = t?.auction?.bid ?? 0,
    M = t?.auction?.leader ?? ``,
    N = t?.auction?.out ?? ``,
    P = (0, K.useMemo)(
      () =>
        g !== `auction` || A < 0
          ? null
          : { tile: A, bid: j, leader: M || null, out: N ? N.split(`,`) : [] },
      [j, M, N, A, g],
    ),
    ee = t?.trade ?? ``,
    te = (0, K.useMemo)(() => {
      if (!ee) return null;
      try {
        return JSON.parse(ee);
      } catch {
        return null;
      }
    }, [ee]),
    ne = t?.cardDeck ?? ``,
    F = t?.cardId ?? -1,
    re = t?.cardOpen ?? !1,
    ie = (0, K.useMemo)(() => (ne ? { deck: ne, id: F, open: re } : null), [ne, F, re]),
    ae = t?.dice1 ?? 0,
    I = t?.dice2 ?? 0,
    oe = (0, K.useMemo)(() => [ae, I], [ae, I]);
  return {
    ...e,
    mySeat: r,
    me: x,
    ctpPlayers: u,
    deeds: f,
    step: h,
    phase: g,
    actorSeat: _,
    turnSeat: v,
    isMyMove: b,
    tileOptions: C,
    act: w,
    auction: P,
    trade: te,
    dice: oe,
    card: ie,
    bots: D,
    addBot: O,
    removeBot: k,
    rollAgain: t?.rollAgain ?? !1,
    festival: t?.festivalGroup ? { group: t.festivalGroup, seat: t.festivalSeat } : null,
    offerTile: t?.offerTile ?? -1,
    upgradeTile: S,
    composingSeat: t?.composingSeat || null,
    buyout:
      t?.buyoutOffer && t.buyoutOffer.tile >= 0
        ? { tile: t.buyoutOffer.tile, from: t.buyoutOffer.from, price: t.buyoutOffer.price }
        : null,
    rent:
      (t?.rentTile ?? -1) >= 0 ? { tile: t.rentTile, to: t.rentTo, amount: t.rentAmount } : null,
    debt: t?.debtSeat ? { seat: t.debtSeat, to: t.debtTo, amount: t.debtAmount } : null,
    round: t?.round ?? 0,
    endsAt: t?.endsAt ?? 0,
    turnSecondsLeft: (t?.secondsLeft ?? -1) >= 0 ? t.secondsLeft : null,
    settings: {
      turnSeconds: t?.turnSeconds ?? y.turnSeconds,
      endMode: t?.endMode ?? y.endMode,
      limitMinutes: t?.limitMinutes ?? y.limitMinutes,
      limitRounds: t?.limitRounds ?? y.limitRounds,
      startingCash: t?.startingCash ?? y.startingCash,
      auctions: t?.auctions ?? y.auctions,
      buildRule: t?.buildRule ?? y.buildRule,
      buyout: t?.buyout ?? y.buyout,
      trades: t?.trades ?? y.trades,
    },
  };
}
var Cn = (e) => new It(e),
  wn = 2200,
  Tn = new Set([
    `turn`,
    `roll`,
    `move`,
    `decline`,
    `cardWait`,
    `card`,
    `auction`,
    `buy`,
    `sold`,
    `buyout`,
    `end`,
  ]),
  En = 5;
function Dn({ session: e }) {
  let t = ge(Wt, Gt),
    { insets: i, topRef: o, bottomRef: s } = be(),
    [l, u] = je(),
    [d, f] = je(),
    [p, m] = (0, K.useState)(null),
    h = (p?.busy ?? !1) || (p !== null && e.step.seq > p.seq && e.step.events.length > 0),
    g = e.matchStatus === `won`,
    {
      showResult: _,
      showLobby: v,
      peeking: y,
      covered: b,
      dismissResult: x,
      peek: S,
      showResultAgain: w,
    } = xe(e, { hold: h, delayMs: g ? wn : 0 }),
    T = g && v,
    E = (0, K.useMemo)(
      () => (T ? { ...e, ctpPlayers: xn(e.players, void 0, e.sessionId) } : Ae(e)),
      [T, e],
    ),
    D = re(e.chat.messages),
    [O, k] = (0, K.useState)(!1),
    [A, j] = (0, K.useState)(null),
    [M, N] = (0, K.useState)(!1),
    [P, ee] = (0, K.useState)(null),
    [te, ne] = (0, K.useState)(e.step.seq);
  if (te !== e.step.seq) {
    ne(e.step.seq);
    let t =
      e.phase !== `buyout` &&
      e.step.events.some((e) => e.kind === `pay` && e.reason === `rent` && e.tile === A);
    A !== null && (t || e.step.events.some((e) => Tn.has(e.kind))) && j(null);
  }
  let F = !!(u && u.width >= 640 && u.width > u.height * 1.15),
    ie = (0, K.useCallback)(
      (e) => {
        let t = d(e),
          n = F ? void 0 : o(e);
        return () => {
          (t?.(), n?.());
        };
      },
      [d, F, o],
    ),
    I = e.matchStatus === `playing` || (g && !v),
    { isMyMove: oe, tileOptions: ce } = e,
    ue = O && oe && e.matchStatus === `playing`;
  O && !ue && k(!1);
  let de =
    e.settings.trades &&
    oe &&
    !e.trade &&
    [`awaitRoll`, `jail`, `manage`, `raiseFunds`].includes(e.phase) &&
    e.ctpPlayers.some((e) => !e.isMe && !e.bankrupt);
  M && !de && N(!1);
  let fe = (0, K.useMemo)(
      () =>
        ue
          ? n.flatMap((e, t) => {
              let n = ce(t);
              return n.build || n.sell || n.mortgage || n.unmortgage ? [t] : [];
            })
          : null,
      [ue, ce],
    ),
    L = I ? `${e.roomId}:${e.state?.game ?? 0}` : ``,
    [pe, me] = (0, K.useState)({ key: L, bottom: i.bottom });
  (pe.key !== L || i.bottom > pe.bottom) && me({ key: L, bottom: i.bottom });
  let R = pe.key === L ? Math.max(pe.bottom, i.bottom) : i.bottom,
    z = (0, K.useMemo)(
      () =>
        F
          ? { top: 8, bottom: R, right: (f?.width ?? 0) + 16 }
          : { top: i.top, bottom: R, right: 0 },
      [R, f?.width, i.top, F],
    ),
    [he, B] = (0, K.useState)([]),
    { trade: _e } = e,
    ve = I ? (e.festival?.group ?? null) : null,
    V = (0, K.useMemo)(() => {
      let e = M ? he : _e && I ? nn(_e) : [];
      return ve ? [...e, ...a(ve).map((e) => ({ tile: e, color: r[ve] }))] : e;
    }, [he, ve, I, _e, M]),
    Se =
      I &&
      e.matchStatus === `playing` &&
      e.isMyMove &&
      !e.trade &&
      (e.phase === `awaitRoll` || e.phase === `jail` || (e.phase === `manage` && e.rollAgain)),
    Ce = (0, K.useMemo)(
      () => ({
        matchKey: L,
        players: I ? e.ctpPlayers : [],
        deeds: I ? e.deeds : [],
        step: e.step,
        turnSeat: e.turnSeat ?? ``,
        actorSeat: e.actorSeat ?? ``,
        phase: e.phase,
        offerTile: I
          ? e.phase === `buyDecision`
            ? e.offerTile
            : (e.rent?.tile ?? e.buyout?.tile ?? e.auction?.tile ?? -1)
          : -1,
        mySeat: e.mySeat,
        dice: e.dice,
        highlight: fe,
        tradeMarks: V,
        selected: A,
        card: I ? e.card : null,
        cardMine: e.isMyMove && e.phase === `card`,
        canRoll: Se,
        insets: z,
        dimmed: b,
      }),
      [
        z,
        b,
        fe,
        V,
        I,
        L,
        A,
        e.actorSeat,
        e.card,
        e.isMyMove,
        Se,
        e.auction?.tile,
        e.ctpPlayers,
        e.deeds,
        e.dice,
        e.mySeat,
        e.offerTile,
        e.phase,
        e.rent?.tile,
        e.buyout?.tile,
        e.step,
        e.turnSeat,
      ],
    ),
    we = (0, K.useCallback)((e, n) => t(e, n), [t]),
    Te = (0, K.useCallback)((e) => j((t) => (t === e ? null : e)), []),
    Ee = (0, K.useCallback)(
      (e) => {
        Re(e, Se, ce(e).build) && j(e);
      },
      [Se, ce],
    ),
    De = (0, K.useCallback)(() => j(null), []),
    { act: Oe } = e,
    H = e.card?.open ?? !1,
    U = H && c(C[e.card?.id ?? -1]?.effect ?? { kind: `jail` }) !== null,
    Me = (0, K.useCallback)(() => {
      U || Oe({ type: H ? `APPLY_CARD` : `OPEN_CARD` });
    }, [U, H, Oe]),
    Ne = (0, K.useCallback)((e) => Oe({ type: `ROLL`, toss: e }), [Oe]);
  ke(e.isMyMove && !h ? e.turnSecondsLeft : null, En, En);
  let W = I ? (p?.auction ?? null) : null,
    [Pe, Fe] = (0, K.useState)(e.auction);
  e.auction && e.auction !== Pe && Fe(e.auction);
  let G = e.auction ?? Pe,
    Ie = !!(W && G && !b);
  return (
    ke(Ie && W?.open && !W.result ? e.turnSecondsLeft : null, 3, 3),
    (0, q.jsxs)(`div`, {
      ref: l,
      className: `ctp-theme ctp-stage`,
      style: { "--ctp-dock": `${i.bottom}px` },
      children: [
        (0, q.jsx)(ye, {
          createScene: Cn,
          handlers: {
            onTile: Te,
            onArrive: Ee,
            onShown: m,
            onSound: we,
            onFrame: ee,
            onCard: Me,
            onRoll: Ne,
          },
          view: Ce,
          size: ut,
          className: `ctp-board`,
          label: `Bàn Cờ Tỷ Phú`,
        }),
        (0, q.jsxs)(`div`, {
          className: `ctp-overlays`,
          style: P
            ? {
                "--ctp-board-x": `${P.inner.x + P.inner.w / 2}px`,
                "--ctp-board-y": `${P.inner.y + P.inner.h / 2}px`,
              }
            : void 0,
          children: [
            (0, q.jsx)(Je, {
              session: E,
              cash: I ? (p?.cash ?? null) : null,
              turn: I ? (p?.turn ?? null) : null,
              bubbles: v ? null : D,
              hudRef: ie,
              side: F,
              dimmed: b,
            }),
            A !== null &&
              P &&
              !b &&
              !M &&
              !e.auction &&
              !W &&
              (0, q.jsx)(Jt, { session: e, tile: A, frame: P, onClose: De }),
            Ie &&
              W &&
              G &&
              (0, q.jsx)(tn, {
                session: e,
                auction: G,
                shown: W,
                tileAt: P?.tiles[W.tile] ?? null,
              }),
            I && !b && e.trade && !h && (0, q.jsx)(mn, { session: e, trade: e.trade }),
            M && !b && (0, q.jsx)(pn, { session: e, onClose: () => N(!1), onMarks: B }),
            _ && (0, q.jsx)(ae, { result: Ye(e), onNext: x, onViewBoard: S }),
            v && (0, q.jsx)(On, { session: e, bubbles: D }),
            (0, q.jsx)(le, {
              dockRef: s,
              className: `ctp-bottom`,
              children: e.isSpectator
                ? (0, q.jsx)(se, { session: e, onShowResult: y ? w : null })
                : (0, q.jsx)(Ge, {
                    session: e,
                    busy: h,
                    managing: ue,
                    onManage: () => {
                      (k((e) => !e), j(null));
                    },
                    onTrade: de
                      ? () => {
                          (N(!0), k(!1), j(null));
                        }
                      : null,
                    onShowRent: (() => {
                      let t = e.rent?.tile ?? e.buyout?.tile;
                      return t !== void 0 && A !== t && !h ? () => j(t) : null;
                    })(),
                    onShowResult: y ? w : null,
                  }),
            }),
          ],
        }),
      ],
    })
  );
}
function On({ session: e, bubbles: t }) {
  let [n, r] = (0, K.useState)(null),
    i = (0, K.useCallback)(() => r(null), []),
    a = !!(e.sessionId && e.sessionId === e.ownerSessionId) && e.matchStatus !== `playing`,
    o = e.players.length + e.bots.length,
    s = e.bots.map((t, n) => ({
      id: `bot:${t}`,
      name: t,
      avatar: gn(t),
      status: { label: `Máy` },
      ...(a
        ? {
            onSelect: (t) =>
              r({
                anchor: t,
                items: [
                  { label: `Bỏ máy`, icon: Ne, tone: `danger`, onPick: () => e.removeBot(n) },
                ],
              }),
          }
        : {}),
    }));
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)(ve, {
        session: e,
        bubbles: t,
        startBlockedReason: o < 2 ? `Cần ít nhất 2 người: chạm một chỗ trống để thêm máy.` : null,
        extraEntries: s,
        ...(a && o < ie(e)
          ? {
              onEmptySelect: (t) =>
                r({ anchor: t, items: [{ label: `Thêm máy`, icon: Me, onPick: e.addBot }] }),
            }
          : {}),
      }),
      n && a && (0, q.jsx)(W, { anchor: n.anchor, items: n.items, onClose: i }),
    ],
  });
}
function kn({ player: e, onHome: t }) {
  let n = Sn();
  return (0, q.jsx)(I, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    playStatus: n.isMyMove
      ? `Đến lượt bạn`
      : n.isSpectator
        ? `Đang xem Cờ Tỷ Phú`
        : `Đang chơi Cờ Tỷ Phú`,
    settings: (0, q.jsx)(A, { session: n }),
    canvas: (0, q.jsx)(Dn, { session: n }),
  });
}
export { Dn as CtpStage, kn as default };
