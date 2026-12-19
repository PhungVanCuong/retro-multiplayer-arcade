import {
  Ar as e,
  B as t,
  Cr as n,
  Dr as r,
  Fr as i,
  Ir as a,
  Lr as o,
  Mr as s,
  Nr as c,
  Or as l,
  Pr as u,
  jr as d,
  kr as f,
} from "./dist-BHXiPZMe.js";
import { V as ee } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as p,
  T as m,
  i as h,
  n as te,
  o as g,
  r as _,
  t as v,
  w as y,
} from "./useGameSession-BmMjMxGP.js";
import { t as b } from "./react-Cvdyeg_0.js";
import { t as x } from "./jsx-runtime-NZYk81nU.js";
import { t as S } from "./matchResult-htm9Q0XS.js";
import { b as C } from "./daoChinhArt-BWktG53T.js";
import { a as w, i as T, n as E, r as D, t as O } from "./meoNoArt-B8pgupng.js";
import { $t as k, at as ne, et as re, gn as ie, q as ae } from "./index-CZ_B3WAM.js";
import { t as A } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as oe } from "./phaser.esm-CTbIuaw5.js";
import { t as se } from "./PhaserCanvas-Kxp5X29a.js";
import { t as ce } from "./useOverlayInsets-K-HKllx1.js";
import { t as le } from "./useResultPanel-DC9PQ5a_.js";
import { t as j } from "./TableSeatCard-0CEO3fIC.js";
import { r as M } from "./useAwaySeconds-BYcLI_30.js";
import { i as N, n as ue, r as de } from "./boardFx-BKhpmnDw.js";
import { n as P } from "./sceneFx-CLnYWPzj.js";
import { t as F } from "./turnSound-DQ8asRmF.js";
import { t as I } from "./useCountdownTicks-wUqv8bi8.js";
import { c as L, d as R, n as z, o as B, r as V, u as H } from "./synthKit-BOeSF1tX.js";
/* empty css                    */ import { t as fe } from "./finishedMatch-RHCyBnOf.js";
import { t as pe } from "./musicLoop-DlZhHqWx.js";
import { t as me } from "./screenShake-Beo0oKDx.js";
import { n as U, r as W, t as he } from "./eventPlayer-CKDyjOyb.js";
import { t as ge } from "./MeoNoGuide-q9CAMU2E.js";
var G = b(),
  K = x();
function _e({ session: e, onShowResult: t }) {
  let {
      isMyTurn: n,
      canPlay: r,
      canDraw: i,
      picked: a,
      playLabel: o,
      playHint: s,
      feedback: c,
      mustDefuse: l,
      canDefuse: u,
      inWindow: d,
      canNope: f,
      canReflect: ee,
    } = e,
    p = e.matchStatus !== `playing` && t;
  return (0, K.jsxs)(`div`, {
    className: `meo-no-action-bar`,
    "data-empty": (!n && !l && !d && !c && !p) || void 0,
    children: [
      c && (0, K.jsx)(`p`, { className: `meo-no-action-error`, role: `alert`, children: c }),
      !c &&
        n &&
        s &&
        (0, K.jsx)(`p`, { className: `meo-no-action-error meo-no-action-hint`, children: s }),
      n &&
        (0, K.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn`,
          disabled: !i,
          onClick: e.draw,
          children: `Bốc bài`,
        }),
      n &&
        (0, K.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn meo-no-play`,
          disabled: !r || !a.length,
          onClick: e.beginPlay,
          children: o ?? `Đánh`,
        }),
      !c &&
        l &&
        !u &&
        (0, K.jsx)(`p`, {
          className: `meo-no-action-error meo-no-action-hint`,
          children: `Chọn lá Gỡ Bom trên tay.`,
        }),
      l &&
        (0, K.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn${u ? ` btn--primary meo-no-urgent` : ``}`,
          disabled: !u,
          onClick: e.defuse,
          children: `Gỡ Bom!`,
        }),
      d &&
        (0, K.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn${f ? ` btn--primary meo-no-urgent` : ``}`,
          disabled: !f,
          onClick: e.nope,
          children: `Chặn!`,
        }),
      d &&
        ee &&
        (0, K.jsx)(`button`, {
          type: `button`,
          className: `btn btn--primary game-btn meo-no-urgent`,
          onClick: e.reflect,
          children: `Phản Đòn!`,
        }),
      p && (0, K.jsx)(g, { className: `btn game-btn`, onClick: p }),
    ],
  });
}
function ve({ card: e, onPick: t }) {
  return (0, K.jsx)(`button`, {
    type: `button`,
    className: `meo-no-card-button`,
    "aria-label": d[e.kind],
    onClick: () => t(e.id),
    children: (0, K.jsx)(`img`, { src: w(e.kind), alt: `` }),
  });
}
function q({ session: e }) {
  let { pileCount: t } = e,
    [n, r] = (0, G.useState)(0),
    i = Math.min(n, t),
    a = i === 0 ? `Trên cùng` : i === t ? `Dưới cùng` : `Lá thứ ${i + 1} từ trên xuống`;
  return (0, K.jsxs)(`div`, {
    className: `meo-no-panel meo-no-hide`,
    children: [
      (0, K.jsx)(`h3`, { children: `Giấu bom vào chồng bài` }),
      (0, K.jsx)(`div`, {
        className: `meo-no-hide-strip`,
        style: { backgroundImage: `url(${E})` },
        children: (0, K.jsx)(`input`, {
          type: `range`,
          min: 0,
          max: t,
          step: 1,
          value: i,
          "aria-label": `Vị trí giấu bom`,
          onChange: (e) => r(Number(e.target.value)),
        }),
      }),
      (0, K.jsx)(`p`, { className: `meo-no-hide-where`, "aria-live": `polite`, children: a }),
      (0, K.jsx)(`button`, {
        type: `button`,
        className: `btn btn--primary game-btn`,
        onClick: () => e.hideBomb(i),
        children: `Giấu vào đây`,
      }),
    ],
  });
}
function ye({ session: t }) {
  let { choosing: n, inWindow: r, peek: i } = t;
  return n === `target`
    ? (0, K.jsxs)(`div`, {
        className: `meo-no-panel`,
        children: [
          (0, K.jsx)(`h3`, { children: `Nhắm vào ai?` }),
          (0, K.jsx)(`div`, {
            className: `meo-no-targets`,
            children: t.targets.map(({ seat: e, name: n, avatar: r }) =>
              (0, K.jsxs)(
                `button`,
                {
                  type: `button`,
                  className: `btn game-btn meo-no-target`,
                  "aria-label": n,
                  onClick: () => t.chooseTarget(e),
                  children: [
                    (0, K.jsx)(ie, {
                      className: `meo-no-target-avatar`,
                      seed: r,
                      fallback: n.charAt(0).toUpperCase(),
                    }),
                    (0, K.jsx)(`span`, { className: `meo-no-target-name`, children: n }),
                  ],
                },
                e,
              ),
            ),
          }),
          (0, K.jsx)(`button`, {
            type: `button`,
            className: `btn game-btn meo-no-cancel`,
            onClick: t.cancelChoice,
            children: `Thôi`,
          }),
        ],
      })
    : n === `named`
      ? (0, K.jsxs)(`div`, {
          className: `meo-no-panel meo-no-named`,
          children: [
            (0, K.jsx)(`h3`, {
              children: t.targetName ? `Đòi ${t.targetName} lá nào?` : `Đòi lá nào?`,
            }),
            (0, K.jsx)(`div`, {
              className: `meo-no-named-cards`,
              children: e
                .filter((e) => e !== `bomb` && (t.settings.expansion || !(e in f)))
                .map((e) =>
                  (0, K.jsxs)(
                    `button`,
                    {
                      type: `button`,
                      className: `meo-no-card-button meo-no-named-card`,
                      "aria-label": d[e],
                      onClick: () => t.chooseNamed(e),
                      children: [
                        (0, K.jsx)(`img`, { src: w(e), alt: `` }),
                        (0, K.jsx)(`span`, { children: d[e] }),
                      ],
                    },
                    e,
                  ),
                ),
            }),
            (0, K.jsx)(`button`, {
              type: `button`,
              className: `btn game-btn meo-no-cancel`,
              onClick: t.cancelChoice,
              children: `Thôi`,
            }),
          ],
        })
      : t.mustDefuse
        ? null
        : t.mustHide
          ? (0, K.jsx)(q, { session: t })
          : t.mustGive
            ? (0, K.jsxs)(`div`, {
                className: `meo-no-panel`,
                children: [
                  (0, K.jsx)(`h3`, { children: `Chọn 1 lá để đưa` }),
                  (0, K.jsx)(`div`, {
                    className: `meo-no-card-choices`,
                    children: t.hand.map((e) => (0, K.jsx)(ve, { card: e, onPick: t.give }, e.id)),
                  }),
                ],
              })
            : t.mustPick
              ? (0, K.jsxs)(`div`, {
                  className: `meo-no-panel`,
                  children: [
                    (0, K.jsx)(`h3`, { children: `Nhặt 1 lá từ chồng bỏ` }),
                    (0, K.jsx)(`div`, {
                      className: `meo-no-card-choices`,
                      children: t.discardChoices.map((e) =>
                        (0, K.jsx)(ve, { card: e, onPick: t.pickDiscard }, e.id),
                      ),
                    }),
                  ],
                })
              : r
                ? t.busy
                  ? null
                  : (0, K.jsxs)(`div`, {
                      className: `meo-no-panel meo-no-window`,
                      children: [
                        (0, K.jsx)(`h3`, {
                          children: t.waitingOnOthers ? `Chờ đối thủ...` : `Chặn không?`,
                        }),
                        (0, K.jsx)(`div`, {
                          className: `meo-no-bar`,
                          children: (0, K.jsx)(
                            `i`,
                            { style: { animationDuration: `${u}ms` } },
                            t.windowKey,
                          ),
                        }),
                      ],
                    })
                : i
                  ? (0, K.jsxs)(`div`, {
                      className: `meo-no-peek-stage`,
                      style: { "--n": i.length },
                      children: [
                        (0, K.jsxs)(`h3`, {
                          children: [i.length, ` lá trên cùng (lá trên cùng bên trái)`],
                        }),
                        (0, K.jsx)(`div`, {
                          className: `meo-no-peek-cards`,
                          children: i.map((e, t) =>
                            (0, K.jsx)(
                              `div`,
                              {
                                className: `meo-no-peek-card`,
                                style: { "--i": t },
                                children: (0, K.jsxs)(`div`, {
                                  className: `meo-no-peek-turn`,
                                  children: [
                                    (0, K.jsx)(`img`, {
                                      className: `meo-no-peek-back`,
                                      src: E,
                                      alt: ``,
                                    }),
                                    (0, K.jsx)(`img`, {
                                      className: `meo-no-peek-front`,
                                      src: w(e.kind),
                                      alt: d[e.kind],
                                    }),
                                  ],
                                }),
                              },
                              e.id,
                            ),
                          ),
                        }),
                        (0, K.jsx)(`button`, {
                          type: `button`,
                          className: `btn btn--primary game-btn`,
                          onClick: t.closePeek,
                          children: `Đã xem`,
                        }),
                      ],
                    })
                  : null;
}
var be = `#ffcb3d`;
function xe({ session: e, layout: t, opponents: n, bubbles: r }) {
  let i = e.turnSecondsLeft,
    a = [
      ...n.map((e, n) => ({ seat: e, at: t.opponents[n] })),
      ...(e.bottomSeat ? [{ seat: e.bottomSeat, at: t.mine }] : []),
    ],
    o = e.state?.promptSeat || e.state?.currentPlayer,
    s = p(),
    l = M(e.players, e.matchStatus),
    { phase: u } = e,
    d = u === `window` || u === `over` ? 0 : c[u];
  return (0, K.jsx)(`div`, {
    className: `meo-no-seats`,
    "data-compact": t.compact || void 0,
    children: a.map(({ seat: t, at: n }) => {
      let a = e.tablePlayers.find((e) => e.seat === t);
      if (!a || !n) return null;
      let c = e.state?.players?.[a.sessionId]?.alive ?? !a.left,
        u = e.matchStatus === `playing` && t === o,
        f = u && (e.state?.owed ?? 1) > 1 ? `${e.state.owed} lượt` : null;
      return (0, K.jsx)(
        `div`,
        {
          className: `meo-no-seat`,
          "data-out": !c || void 0,
          style: { left: n.x, top: n.y },
          children: (0, K.jsx)(j, {
            player: a,
            isYou: a.sessionId === e.sessionId,
            active: u,
            color: be,
            detail: a.left ? `Đã rời bàn` : c ? f : `Đã nổ`,
            timer:
              u && i !== null && d > 0 ? { left: i, total: d, turn: e.state?.revision ?? 0 } : null,
            bubble: r?.[a.sessionId] ?? null,
            awaySeconds: a.left ? null : (l[a.sessionId] ?? null),
            onOpen: s(a),
          }),
        },
        t,
      );
    }),
  });
}
var J = 870 / 600,
  Se = 700,
  Ce = 0.1,
  Y = 12,
  we = Math.sin((Y * Math.PI) / 180),
  Te = 32,
  Ee = 5,
  De = [[], [`top`], [`left`, `right`], [`left`, `top`, `right`], [`left`, `top`, `top`, `right`]];
function Oe({ width: e, height: t, opponents: n, handCards: r, insets: i }) {
  let a = e < Se,
    o = a ? Math.min(74, (e - 8) / Math.max(1, n)) : 170,
    s = a ? 68 : 74,
    c = i.top + 8,
    l = a ? Math.min(96, e / 3.8) : Math.min(132, t * 0.19),
    u = l * J,
    d = t - i.bottom - u / 2 - (l * we) / 2 - 4,
    f = e - 16 - l,
    ee = r > 1 ? Math.min(l * 0.72, f / (r - 1)) : 0,
    p = a ? Math.max(56, Math.min(64, e * 0.17)) : Math.min(84, t * 0.12),
    m = p * J,
    h = De[Math.min(n, 4)] ?? [],
    te = h.filter((e) => e === `top`).length,
    g = i.top + m / 2 - s * 0.35,
    _ = te ? g + s + 10 : c + 10,
    v = d - u * 0.6 - 14,
    y = v - s - 4,
    b = Math.max(36, Math.min(a ? 88 : 124, (y - _ - 24) / J)),
    x = b * J,
    S = { x: e / 2, y: _ + (y - _) / 2 },
    C = b * 0.62 + (a ? 6 : 16),
    w = Math.min(a ? e * 0.56 : 230, ((t - i.bottom - c) * 0.5) / J),
    T = { x: e / 2, y: v - s },
    E = a ? 2 : 16,
    D = _ + Te,
    O = v - s - 8,
    k = h.map((t, n) => {
      if (t === `top`) {
        let r = e / te,
          a = r * ((te === 2 ? n - 1 : 0) + 0.5);
        return {
          seat: { x: a, y: g },
          fan: { x: a, y: i.top, side: t, span: Math.min(r - 8, p * 6) },
        };
      }
      let r = t === `left`,
        a = (D + O) / 2;
      return {
        seat: { x: r ? o / 2 + E : e - o / 2 - E, y: a - s / 2 },
        fan: { x: r ? 0 : e, y: a, side: t, span: Math.max(p, O - D) },
      };
    });
  return {
    width: e,
    height: t,
    compact: a,
    cardW: b,
    cardH: x,
    pile: { x: S.x - C, y: S.y },
    discard: { x: S.x + C, y: S.y },
    center: S,
    showScale: a ? 1.5 : 1.7,
    opponents: k.map((e) => e.seat),
    fans: k.map((e) => e.fan),
    statusY: _,
    fanCardW: p,
    fanCardH: m,
    seatW: o,
    seatH: s,
    mine: T,
    handCardW: l,
    handCardH: u,
    handY: d,
    handStep: ee,
    handLift: u * 0.2,
    zoom: { x: S.x, y: Math.max(c + w * J * 0.5, S.y) },
    zoomW: w,
  };
}
function ke(e, t, n) {
  let r = t - (n - 1) / 2,
    i = r / Math.max(1, (n - 1) / 2);
  return {
    x: e.width / 2 + r * e.handStep,
    y: e.handY - e.handCardH * Ce * (1 - i * i) * (n > 1),
    angle: i * Math.min(Y, n * 1.6) * +(n > 1),
  };
}
function Ae(e, t, n) {
  let r = e.fans[t];
  if (!r) return [];
  let i = Math.max(0, r.span - e.fanCardW),
    a = n > 1 ? Math.min(e.fanCardW * 0.55, i / (n - 1)) : 0,
    o = r.side === `top` ? 180 : r.side === `left` ? 90 : -90;
  return Array.from({ length: n }, (e, t) => {
    let i = (t - (n - 1) / 2) * a,
      s = r.span > 0 ? i / (r.span / 2) : 0,
      c = o + s * Ee * (r.side === `left` ? 1 : -1);
    return r.side === `top` ? { x: r.x + i, y: r.y, angle: c } : { x: r.x, y: r.y + i, angle: c };
  });
}
function je(e, t) {
  return e + (((((t - e) % 360) + 540) % 360) - 180);
}
function Me(e, t) {
  let n = e.fans[t];
  if (!n) return e.center;
  let r = e.fanCardH * 0.25;
  return n.side === `top`
    ? { x: n.x, y: n.y + r }
    : { x: n.x + (n.side === `left` ? r : -r), y: n.y };
}
function Ne(e, t) {
  let n = e.cardW * (t > 3 ? 0.12 : 0.22);
  return Array.from({ length: t }, (r, i) => {
    let a = i - (t - 1) / 2;
    return { x: e.discard.x + a * n, y: e.discard.y, angle: a * 5 };
  });
}
var Pe = (e, t = !1) => (t ? 31 : 20) + e * 0.01;
function Fe(e, t) {
  let n = t.length - 1,
    r = Math.min(e.cardW * 0.2, (e.cardW * 0.42) / Math.max(1, n)),
    i = Math.min(e.cardH * 0.16, (e.cardH * 0.3) / Math.max(1, n));
  return t.flatMap((t, a) =>
    Ne(e, t).map((e) => ({ ...e, x: e.x + (n - a) * r, y: e.y - (n - a) * i })),
  );
}
function Ie(e, t, n) {
  let r = t.x === e.pile.x ? 0 : t.x > e.pile.x ? 1 : -1;
  return Array.from({ length: n }, (t, i) => {
    let a = i - (n - 1) / 2;
    return {
      x: Math.max(e.cardW / 2, e.pile.x + a * e.cardW * 0.3 + r * e.cardW * 0.12),
      y: e.pile.y - e.cardH * 0.28 + Math.abs(a) * e.cardH * 0.03,
      angle: r * 12 + a * 8,
    };
  });
}
var Le = 40,
  X = 50,
  Re = 55,
  ze = `"Be Vietnam Pro", system-ui, sans-serif`,
  Be = { lift: 350, hold: 750, back: 350 },
  Z = { lift: 200, tremble: 400, flip: 200, hold: 450, fly: 380 },
  Ve = (e, t, n) => n / e.textures.get(t).getSourceImage().width;
function Q(e, t, n, r) {
  return e.scene.add
    .image(n.x, n.y, t)
    .setScale(Ve(e.scene, t, r))
    .setDepth(Le);
}
async function He(e, t, n, r, i) {
  let a = e.scene;
  (await U(a, { targets: t, scaleX: 0, duration: i / 2, ease: `Sine.easeIn` }),
    t.active &&
      (t.setTexture(n),
      t.setScale(0, Ve(a, n, r)),
      await U(a, { targets: t, scaleX: Ve(a, n, r), duration: i / 2, ease: `Sine.easeOut` })));
}
function $(e, t, n, r, i, a = `Cubic.easeOut`, o = 0) {
  let s = Ve(e.scene, t.texture.key, r);
  return U(e.scene, { targets: t, x: n.x, y: n.y, scale: s, angle: o, duration: i, ease: a });
}
async function Ue(e, t, n, r, i, a) {
  (await $(e, n, r, r.width, i, a, r.angle), e.settleInHand(t));
}
function We(e, t, n, r) {
  let i = e.layout(),
    [a] = e.takeFromHand(t, [n]);
  e.bumpFan(t, -1);
  let o = a ?? Q(e, T(n), e.seatAt(t), i.cardW * 0.5);
  return (
    o.setDepth(X),
    $(e, o, i.discard, i.cardW, r, `Cubic.easeIn`).then(() => {
      (o.destroy(), e.pushDiscard(n));
    })
  );
}
function Ge(e, t, n, r, i, a) {
  let { scene: o } = e;
  for (let e = 0; e < n; e++) {
    let n = Math.random() * Math.PI * 2,
      s = i * (0.4 + Math.random() * 0.6),
      c = 2 + Math.random() * 5,
      l = o.add.rectangle(t.x, t.y, c, c, r[e % r.length]).setDepth(Re);
    o.tweens.add({
      targets: l,
      x: t.x + Math.cos(n) * s,
      y: t.y + Math.sin(n) * s,
      alpha: 0,
      angle: Math.random() * 360,
      duration: a * (0.6 + Math.random() * 0.4),
      ease: `Cubic.easeOut`,
      onComplete: () => l.destroy(),
    });
  }
}
function Ke(e, t, n, r, i) {
  let a = e.scene.add.circle(t.x, t.y, 10).setStrokeStyle(8, r).setDepth(Re);
  e.scene.tweens.add({
    targets: a,
    scale: n / 10,
    alpha: 0,
    duration: i,
    ease: `Cubic.easeOut`,
    onComplete: () => a.destroy(),
  });
}
async function qe(e, t, n, r, i) {
  let { scene: a } = e,
    o = Math.atan2(n.y - t.y, n.x - t.x),
    s = { x: -Math.sin(o), y: Math.cos(o) };
  await Promise.all(
    [-1, 0, 1].map(async (e, o) => {
      let c = a.add.graphics().setDepth(Re),
        l = { t: 0 };
      (await W(a, o * 40),
        await U(a, {
          targets: l,
          t: 1,
          duration: i,
          ease: `Quad.easeIn`,
          onUpdate: () => {
            let i = { x: t.x + (n.x - t.x) * l.t, y: t.y + (n.y - t.y) * l.t },
              a = Math.max(0, l.t - 0.35);
            (c.clear(),
              c.lineStyle(5, r, 1),
              c.lineBetween(
                t.x + (n.x - t.x) * a + s.x * e * 12,
                t.y + (n.y - t.y) * a + s.y * e * 12,
                i.x + s.x * e * 12,
                i.y + s.y * e * 12,
              ));
          },
        }),
        c.destroy());
    }),
  );
}
function Je(e, t, n, r, i, a = 0) {
  return e.scene.add
    .text(t.x, t.y, n, {
      fontFamily: ze,
      fontStyle: `900`,
      fontSize: `${r}px`,
      color: i,
      stroke: `#1a1230`,
      strokeThickness: Math.round(r / 7),
    })
    .setOrigin(0.5)
    .setDepth(Re)
    .setAngle(a);
}
var Ye = {
  deal: async (e) => {
    let { scene: t } = e,
      n = e.layout();
    (e.cue(`riffle`), await Xe(e, 700));
    let i = e.opponents();
    e.clearFans();
    let a = e.myHand(),
      o = a.length || 3,
      s = Math.min(70, (r.deal - 700 - 260 - 120) / Math.max(1, o * (i.length + 1) - 1)),
      c = 0,
      l = [];
    for (let r = 0; r < o; r++) {
      for (let r of i) {
        let i = c++ * s;
        l.push(
          W(t, i).then(async () => {
            let t = Q(e, O, n.pile, n.cardW);
            (await $(e, t, e.seatAt(r), n.fanCardW, 260), t.destroy(), e.bumpFan(r, 1));
          }),
        );
      }
      let o = a[r];
      if (!o) continue;
      let u = c++ * s;
      l.push(
        W(t, u).then(async () => {
          let t = Q(e, O, n.pile, n.cardW),
            i = e.joinHand(o, t);
          if ((e.cue(`place`, 1 + r * 0.02), !i)) {
            t.destroy();
            return;
          }
          (await $(e, t, i, i.width, 260, `Cubic.easeOut`, i.angle),
            o.id >= 0 && (await He(e, t, T(o.kind), i.width, 120)),
            e.settleInHand(o));
        }),
      );
    }
    await Promise.all(l);
  },
  play: async (e, t) => {
    let { scene: n } = e,
      r = e.layout(),
      i = e.seatAt(t.seat),
      o = e.takeFromHand(t.seat, t.cards);
    e.bumpFan(t.seat, -t.cards.length);
    let s = r.cardW * r.showScale,
      c = t.cards.length,
      l = (e) => ({ x: r.center.x + (e - (c - 1) / 2) * s * (c > 2 ? 0.5 : 0.7), y: r.center.y }),
      u = t.cards.map((t, n) => {
        let a = o[n];
        return a ? a.setDepth(X + n) : Q(e, T(t), i, r.cardW * 0.5).setDepth(X + n);
      });
    (await Promise.all(u.map((t, n) => $(e, t, l(n), s, 220))),
      e.cue(`place`),
      c > 1 &&
        t.cards.every(a) &&
        (e.cue(c === 2 ? `meowHigh` : `meowLow`),
        u.forEach((e, t) =>
          n.tweens.add({
            targets: e,
            y: e.y - 16,
            duration: 90,
            yoyo: !0,
            delay: t * 50,
            ease: `Quad.easeOut`,
          }),
        ),
        Ge(e, r.center, 12, [16763709, 16777215], s, 400)),
      await W(n, 240));
    let d = Ne(r, c);
    (await Promise.all(u.map((t, n) => $(e, t, d[n], r.cardW, 170, `Cubic.easeIn`, d[n].angle))),
      e.setDiscardSet(t.cards),
      u.forEach((e) => e.destroy()),
      n.cameras.main.shake(40, 0.002));
  },
  nope: async (e, t) => {
    let n = e.layout(),
      { scene: r } = e;
    await We(e, t.seat, `nope`, 200);
    let i = t.depth % 2 == 0,
      a = Math.min(64, 30 + t.depth * 9) * (n.compact ? 0.8 : 1),
      o = {
        x: n.discard.x + (t.depth - 1) * 6,
        y: n.discard.y + (t.depth - 1) * 12 - n.cardH * 0.1,
      },
      s = Je(
        e,
        o,
        i ? `KHÔNG! KHÔNG!` : `KHÔNG!`,
        i ? a * 0.6 : a,
        i ? `#7be0a0` : `#ff5a4e`,
        -12 + t.depth * 5,
      );
    (s.setScale(3).setAlpha(0),
      e.held.stamps.push(s),
      await U(r, { targets: s, scale: 1, alpha: 1, duration: 130, ease: `Cubic.easeIn` }),
      e.cue(`stamp`, 1 + t.depth * 0.06),
      e.shake(0.3 + t.depth * 0.1),
      Ge(e, o, 12, [16734798, 16777215], 90, 350));
  },
  reflect: async (e, t) => {
    (e.cue(`shield`), We(e, t.seat, `reflect`, 240));
    let n = e.seatAt(t.seat),
      r = Je(e, n, `PHẢN ĐÒN!`, 28, `#8fc3ff`);
    (e.scene.tweens.add({
      targets: r,
      y: n.y - 26,
      alpha: 0,
      delay: 350,
      duration: 300,
      onComplete: () => r.destroy(),
    }),
      Ge(e, n, 16, [9421823, 16777215], 90, 400),
      await qe(e, n, e.seatAt(t.target), 9421823, 420),
      e.shake(0.25));
  },
  fizzle: async (e) => {
    (e.cue(`fizzle`), e.clearStamps());
    let t = e.layout().discard;
    e.float(t, `Không có tác dụng`);
  },
  attack: async (e, t) => {
    (e.clearStamps(), e.cue(`claw`));
    let n = e.seatAt(t.to);
    (await qe(e, e.seatAt(t.from), n, 16734798, 480),
      e.shake(0.35),
      Ge(e, n, 18, [16734798, 16763709], 80, 400),
      e.float(n, `+${t.owed} lượt`, !0));
  },
  skip: async (e, t) => {
    (e.clearStamps(), e.cue(`whistle`), e.float(e.seatAt(t.seat), `Bỏ lượt`));
  },
  shuffle: async (e) => {
    (e.clearStamps(), e.cue(`riffle`), await Xe(e, 800));
  },
  peek: async (e, t) => {
    if (
      (e.clearStamps(),
      e.cue(`peek`),
      e.float(e.seatAt(t.seat), `Đang nhìn lén...`),
      t.seat === e.mySeat())
    )
      return;
    let n = e.layout(),
      r = Ie(n, e.seatAt(t.seat), Math.min(3, e.pileCount())),
      i = r.map(() => Q(e, O, n.pile, n.cardW));
    (await Promise.all(
      i.map((t, i) => $(e, t, r[i], n.cardW, Be.lift, `Back.easeOut`, r[i].angle)),
    ),
      await W(e.scene, Be.hold),
      await Promise.all(i.map((t) => $(e, t, n.pile, n.cardW, Be.back, `Cubic.easeIn`))),
      i.forEach((e) => e.destroy()),
      e.bumpPile());
  },
  reverse: async (e, t) => {
    (e.clearStamps(),
      e.cue(`reverse`),
      e.spinArrow(t.clockwise),
      e.float(e.layout().center, `Đảo chiều!`));
  },
  transfer: async (e, t) => {
    e.clearStamps();
    let n = e.layout(),
      r = t.to === e.mySeat(),
      i = e.received(),
      [a] = t.from === e.mySeat() ? e.takeGone() : [],
      o = a ?? Q(e, `meo-no-back`, e.seatAt(t.from), n.fanCardW);
    if (
      (e.bumpFan(t.from, -1),
      o.setDepth(X),
      e.cue(`place`),
      a &&
        !r &&
        (await $(e, o, n.center, n.cardW * 1.5, 420, `Cubic.easeOut`), await W(e.scene, 1e3)),
      r && i)
    ) {
      await He(e, o, T(i.kind), n.cardW * 0.7, 200);
      let t = e.joinHand(i, o);
      if (t) {
        (await Ue(e, i, o, t, 540, `Cubic.easeInOut`), e.cue(`place`, 1.1));
        return;
      }
    }
    (await $(e, o, e.seatAt(t.to), n.fanCardW, 620, `Cubic.easeInOut`),
      e.cue(`place`, 1.1),
      o.destroy(),
      e.bumpFan(t.to, 1));
  },
  miss: async (e, t) => {
    (e.clearStamps(), e.cue(`fizzle`), e.float(e.seatAt(t.target), `Không có!`));
  },
  pickDiscard: async (e, t) => {
    e.clearStamps();
    let n = e.layout(),
      r = Q(e, T(t.card), n.discard, n.cardW);
    e.cue(`place`);
    let i = t.seat === e.mySeat() ? e.received() : null,
      a = i && e.joinHand(i, r);
    if (i && a) {
      await Ue(e, i, r, a, 620, `Cubic.easeInOut`);
      return;
    }
    (await $(e, r, e.seatAt(t.seat), n.fanCardW, 620, `Cubic.easeInOut`),
      r.destroy(),
      e.bumpFan(t.seat, 1));
  },
  draw: async (e, t, n) => {
    let { scene: r } = e,
      i = e.layout();
    e.clearStamps();
    let a = Q(e, O, { x: i.pile.x, y: i.pile.y + (t.fromBottom ? 10 : 0) }, i.cardW);
    (a.setDepth(X),
      e.cue(`heartbeat`),
      await U(r, {
        targets: a,
        y: i.pile.y - i.cardH * 0.22,
        scale: a.scale * 1.08,
        duration: Z.lift,
        ease: `Back.easeOut`,
      }));
    let o = r.tweens.add({
      targets: a,
      angle: { from: -2.5, to: 2.5 },
      duration: 55,
      yoyo: !0,
      repeat: -1,
    });
    if ((await W(r, Z.tremble), o.stop(), a.setAngle(0), n?.kind === `bomb`)) {
      ((e.held.draw = a), await He(e, a, T(`bomb`), i.cardW * 1.08, Z.flip));
      return;
    }
    let s = t.seat === e.mySeat(),
      c = e.received();
    (s && c ? await He(e, a, T(c.kind), i.cardW * 1.08, Z.flip) : await W(r, Z.flip),
      await W(r, Z.hold),
      e.cue(`relief`));
    let l = s && c ? e.joinHand(c, a) : null;
    if (c && l) {
      await Ue(e, c, a, l, Z.fly, `Cubic.easeInOut`);
      return;
    }
    (await $(e, a, e.seatAt(t.seat), i.fanCardW, Z.fly, `Cubic.easeInOut`),
      a.destroy(),
      e.bumpFan(t.seat, 1));
  },
  bomb: async (e) => {
    let { scene: t } = e,
      n = e.layout();
    (e.cue(`bombHit`), e.dim(0.72, 220), e.flash(16722474, 0.5, 260), e.shake(0.5));
    let r = T(`bomb`),
      i = e.held.draw ?? Q(e, `meo-no-back`, n.pile, n.cardW);
    ((e.held.draw = null), i.setDepth(X));
    let a = Math.min(n.width * 0.5, n.cardW * 2.2);
    (i.texture.key !== r && (await He(e, i, r, n.cardW * 1.2, 160)),
      await $(e, i, n.center, a, 320, `Back.easeOut`),
      (e.held.bomb = i),
      e.setRedPulse(!0),
      t.tweens.add({
        targets: i,
        angle: { from: -1.5, to: 1.5 },
        duration: 120,
        yoyo: !0,
        repeat: 3,
      }));
  },
  defused: async (e, t) => {
    let { scene: n } = e,
      r = e.layout(),
      i = e.held.bomb,
      [a] = e.takeFromHand(t.seat, [`defuse`]);
    e.bumpFan(t.seat, -1);
    let o = a ?? Q(e, T(`defuse`), e.seatAt(t.seat), r.cardW * 0.6);
    (o.setDepth(52),
      await $(e, o, { x: r.center.x + r.cardW * 0.7, y: r.center.y }, r.cardW, 300),
      e.cue(`snip`),
      e.setRedPulse(!1),
      e.dim(0.4, 300),
      await W(n, 120),
      e.cue(`sizzle`),
      Ge(e, r.center, 16, [16763709, 12303291, 8947848], 110, 700),
      e.setDiscard(`defuse`),
      await $(e, o, r.discard, r.cardW, 300, `Cubic.easeIn`),
      o.destroy(),
      i?.active && (await U(n, { targets: i, scale: i.scale * 0.8, duration: 200 })));
  },
  hidden: async (e) => {
    let t = e.layout(),
      { scene: n } = e;
    (e.cue(`slide`), e.dim(0, 300));
    let r = e.held.bomb ?? Q(e, `meo-no-back`, t.center, t.cardW);
    ((e.held.bomb = null),
      await He(e, r, O, t.cardW * 1.2, 200),
      await $(e, r, t.pile, t.cardW, 340, `Cubic.easeIn`),
      r.destroy(),
      e.bumpPile(),
      await W(n, 60),
      e.setRedPulse(!1));
  },
  exploded: async (e, t) => {
    let { scene: n } = e,
      r = e.layout(),
      i = e.held.bomb;
    ((e.held.bomb = null), e.setRedPulse(!1), e.cue(`boom`), e.flash(16777215, 1, 180), e.shake(1));
    let a = i ? { x: i.x, y: i.y } : e.seatAt(t.seat);
    (i?.destroy(),
      Ke(e, a, Math.max(r.width, r.height), 16763709, 650),
      Ke(e, a, Math.max(r.width, r.height) * 0.7, 16734798, 500),
      Ge(
        e,
        a,
        70,
        [16734798, 16763709, 16777215, 4864632],
        Math.max(r.width, r.height) * 0.6,
        1e3,
      ));
    let o = Je(e, a, `BÙM!`, r.compact ? 72 : 110, `#ffcb3d`, -6).setScale(0.3);
    (n.tweens.add({ targets: o, scale: 1, duration: 200, ease: `Back.easeOut` }),
      n.tweens.add({
        targets: o,
        alpha: 0,
        scale: 1.25,
        delay: 800,
        duration: 400,
        onComplete: () => o.destroy(),
      }));
    for (let r of e.takeFromHand(t.seat, [])) {
      let e = Math.random() * Math.PI * 2;
      n.tweens.add({
        targets: r,
        x: r.x + Math.cos(e) * 700,
        y: r.y + Math.sin(e) * 700,
        angle: Math.random() * 720 - 360,
        duration: 800,
        ease: `Cubic.easeOut`,
        onComplete: () => r.destroy(),
      });
    }
    (e.dim(0, 900), await W(n, 1200), e.float(e.seatAt(t.seat), `Bị loại`, !0));
  },
  left: async (e, t) => {
    e.float(e.seatAt(t.seat), `Rời bàn`, !0);
  },
};
async function Xe(e, t) {
  let { scene: n } = e,
    r = e.layout();
  e.setPileHidden(!0);
  let i = Array.from({ length: 6 }, () => Q(e, O, r.pile, r.cardW).setDepth(X)),
    a = t / 2 / 2;
  for (let e = 0; e < 2; e++)
    (await Promise.all(
      i.map((e, t) =>
        U(n, {
          targets: e,
          x: r.pile.x + (t % 2 ? 1 : -1) * r.cardW * 0.55,
          angle: (t % 2 ? 1 : -1) * 6,
          duration: a,
          ease: `Quad.easeOut`,
        }),
      ),
    ),
      await Promise.all(
        i.map((e, t) =>
          U(n, {
            targets: e,
            x: r.pile.x,
            angle: 0,
            duration: a,
            delay: t * 8,
            ease: `Quad.easeIn`,
          }),
        ),
      ));
  (i.forEach((e) => e.destroy()), e.setPileHidden(!1));
}
var Ze = [`attack`, `skip`, `shuffle`, `peek`, `favor`, `reverse`, `bottom`, `steal`],
  Qe = { pair: `Đánh đôi`, triple: `Đánh ba`, five: `Đánh năm` };
function $e(e) {
  if (e.length === 1) return Ze.includes(e[0]) ? `Đánh` : null;
  let t = o(e);
  return t ? Qe[t] : null;
}
function et(e, t) {
  return e
    ? JSON.parse(e).map(
        (e) =>
          t.find((t) => t.seat === e.seat) ?? {
            sessionId: `left:${e.seat}`,
            seat: e.seat,
            name: e.name,
            avatar: e.avatar,
            ready: !1,
            connected: !0,
            left: !0,
          },
      )
    : t;
}
function tt(e) {
  return e.length
    ? e.every(a)
      ? e.length === 1
        ? `Lá mèo phải đánh theo bộ, ít nhất một đôi.`
        : `Các lá mèo này chưa thành bộ.`
      : e[0] === `defuse`
        ? `Gỡ Bom chỉ dùng khi bốc trúng bom.`
        : e[0] === `nope`
          ? `Lá Không dùng khi có người vừa đánh bài.`
          : e[0] === `reflect`
            ? `Phản Đòn dùng khi bạn bị tấn công.`
            : `Chưa đánh được lúc này.`
    : null;
}
var nt = (e, t) => e.downElement === t && e.upElement === t;
function rt(e, t, n) {
  let r = (e) => n.find((t) => t.id === e)?.kind,
    i = [...e, t].map(r);
  if (!i.every((e) => e !== void 0 && a(e))) return !1;
  let o = i.filter((e) => e !== `wild`);
  if (!(new Set(o).size > 1) && i.length <= 3) return !0;
  if (new Set(o).size !== o.length) return !1;
  let s = n.filter((n) => n.id !== t && !e.includes(n.id) && a(n.kind)),
    c = new Set(s.filter((e) => e.kind !== `wild` && !o.includes(e.kind)).map((e) => e.kind)).size,
    l = s.filter((e) => e.kind === `wild`).length;
  return i.length + c + l >= 5;
}
function it(e, t, n) {
  if (e.includes(t)) return e.filter((e) => e !== t);
  if (e.length && rt(e, t, n)) return [...e, t];
  let r = n.find((e) => e.id === t)?.kind,
    i = r && r !== `wild` && a(r) ? n.find((e) => e.kind === r && e.id !== t) : void 0;
  return i ? [t, i.id] : [t];
}
var at = [
    `bomb`,
    `defuse`,
    `nope`,
    `reflect`,
    `attack`,
    `skip`,
    `shuffle`,
    `peek`,
    `favor`,
    `reverse`,
    `bottom`,
    `steal`,
    ...l,
    `wild`,
  ],
  ot = (e) => [...e].sort((e, t) => at.indexOf(e.kind) - at.indexOf(t.kind) || e.id - t.id);
function st(e) {
  let t = (t) => e.filter((e) => e.kind === t).length;
  return e.filter((e) => e.kind !== `wild` && a(e.kind) && t(e.kind) >= 2).map((e) => e.id);
}
var ct = (e) => Array.from({ length: e }, (e, t) => ({ id: -1 - t, kind: `pho` })),
  lt = (e) => e.filter((e) => e.kind === `defuse`).map((e) => e.id);
function ut(e, t, n = !1) {
  return n
    ? t.filter((e) => e.kind !== `defuse`).map((e) => e.id)
    : e.length > 0 &&
        e.every((e) => {
          let n = t.find((t) => t.id === e)?.kind;
          return n !== void 0 && a(n);
        })
      ? t.filter((n) => !e.includes(n.id) && !rt(e, n.id, t)).map((e) => e.id)
      : [];
}
var dt = (e, t, n) => (t && n > 0 ? e : null);
function ft(e, t) {
  let n = e.filter((e) => e !== t).sort((e, t) => Number(e) - Number(t)),
    r = t ? n.findIndex((e) => Number(e) > Number(t)) : 0,
    i = Math.max(0, r);
  return [...n.slice(i), ...n.slice(0, i)];
}
function pt(e) {
  return e.matchStatus === `playing` ? (e.state?.lastAction ?? ``) : ``;
}
function mt(e) {
  let t = e.state?.winner || null,
    n = e.players
      .flatMap((e) => (e.seat ? [e.seat] : []))
      .sort((e, n) => Number(n === t) - Number(e === t));
  return S({
    session: e,
    seats: n,
    keepOrder: !0,
    winner: t,
    mySeat: e.mySeat,
    reason: e.state?.endReason ?? ``,
  });
}
var ht = { fill: !0, backgroundColor: `#171229` },
  gt = {
    hand: [],
    picked: [],
    dimmedCards: [],
    litCards: [],
    setCards: [],
    canDraw: !1,
    mySeat: null,
    watching: !1,
    opponents: [],
    cardCounts: {},
    pileCount: 0,
    startingPile: 0,
    bombsLeft: 0,
    discardTop: ``,
    clockwise: !0,
    phase: `turn`,
    inMatch: !1,
    stepSeq: 0,
    steps: [],
    received: null,
    celebrate: !1,
    insets: { top: 0, bottom: 0 },
  },
  _t = `"Be Vietnam Pro", system-ui, sans-serif`,
  vt = 8,
  yt = class extends oe.Scene {
    view = gt;
    ready = !1;
    handlers;
    layoutNow;
    shaker = new me();
    player;
    light;
    redPulse;
    dimmer;
    flashRect;
    pileCards = [];
    pileHidden = !1;
    glowKey = ``;
    litGlows = new Map();
    setRims = new Map();
    pileGlow;
    pileText;
    bombText;
    discardCard;
    discardLayers = [];
    discardUnder = [];
    discardDrawn = ``;
    arrow;
    zoomCard;
    handImages = new Map();
    hovered = null;
    fans = new Map();
    fanCounts = new Map();
    flying = new Set();
    held = { draw: null, bomb: null, stamps: [] };
    shownCelebrate = !1;
    celebrationBits = [];
    fx;
    constructor(e) {
      (super(`MeoNoScene`),
        (this.handlers = e),
        (this.fx = {
          scene: this,
          layout: () => this.layoutNow,
          mySeat: () => (this.view.watching ? null : this.view.mySeat),
          seatAt: (e) => this.seatAt(e),
          takeFromHand: (e, t) => this.takeFromHand(e, t),
          takeGone: () => this.takeGone(),
          opponents: () => this.view.opponents,
          bumpFan: (e, t) => {
            e !== this.view.mySeat &&
              (this.fanCounts.set(e, Math.max(0, (this.fanCounts.get(e) ?? 0) + t)),
              this.layoutFans());
          },
          clearFans: () => {
            (this.fanCounts.clear(), this.layoutFans());
          },
          myHand: () => this.view.hand,
          pileCount: () => this.view.pileCount,
          joinHand: (e, t) => this.joinHand(e, t),
          settleInHand: (e) => {
            (this.flying.delete(e.id), this.layoutHand());
          },
          received: () => this.view.received,
          setDiscard: (e) => this.showDiscard(e),
          setDiscardSet: (e) => {
            ((this.discardLayers = [e]), this.showDiscard(e[e.length - 1]));
          },
          pushDiscard: (e) => this.pushDiscard(e),
          setPileHidden: (e) => {
            ((this.pileHidden = e), this.redraw());
          },
          bumpPile: () =>
            this.tweens.add({ targets: this.pileCards, y: `-=4`, duration: 70, yoyo: !0 }),
          spinArrow: (e) => {
            (this.arrow.setText(e ? `↻` : `↺`),
              this.tweens.add({
                targets: this.arrow,
                angle: this.arrow.angle + (e ? 360 : -360),
                scale: { from: 1.8, to: 1 },
                duration: 700,
                ease: `Cubic.easeOut`,
              }));
          },
          flash: (e, t, n) => {
            (this.flashRect.setFillStyle(e).setAlpha(t),
              this.tweens.add({
                targets: this.flashRect,
                alpha: 0,
                duration: n,
                ease: `Quad.easeOut`,
              }));
          },
          shake: (e) => this.shaker.add(e),
          dim: (e, t) => {
            this.tweens.add({ targets: this.dimmer, alpha: e, duration: t });
          },
          float: (e, t, n) =>
            N(this, this.stage(), e.x, e.y, t, n ? `warn` : `info`, { size: 20, durationMs: 1200 }),
          cue: (e, t) => this.handlers.onCue(e, t),
          held: this.held,
          clearStamps: () => this.clearStamps(),
          setRedPulse: (e) => this.setRedPulse(e),
        }));
    }
    preload() {
      for (let { key: e, url: t } of D) this.textures.exists(e) || this.load.image(e, t);
    }
    create() {
      this.game.loop.smoothStep = !1;
      let e = P(this, `meo-no-glow`);
      ((this.glowKey = e),
        (this.light = this.add.image(0, 0, e).setTint(6968744).setAlpha(0.95).setDepth(0)),
        (this.pileGlow = this.add.image(0, 0, e).setTint(16763709).setAlpha(0).setDepth(2)),
        (this.redPulse = this.add
          .rectangle(0, 0, 10, 10, 16722474, 1)
          .setOrigin(0)
          .setAlpha(0)
          .setDepth(30)),
        (this.dimmer = this.add
          .rectangle(0, 0, 10, 10, 657174, 1)
          .setOrigin(0)
          .setAlpha(0)
          .setDepth(30)),
        (this.flashRect = this.add
          .rectangle(0, 0, 10, 10, 16777215, 1)
          .setOrigin(0)
          .setAlpha(0)
          .setDepth(70)));
      for (let e = 0; e < 3; e++) this.pileCards.push(this.add.image(0, 0, O).setDepth(3 + e));
      (this.pileCards[2].setInteractive({ useHandCursor: !0 }).on(`pointerup`, (e) => {
        nt(e, this.game.canvas) && this.view.canDraw && !this.player.busy && this.handlers.onDraw();
      }),
        (this.discardCard = this.add.image(0, 0, O).setDepth(3.5).setVisible(!1)));
      let t = { fontFamily: _t, fontStyle: `700`, color: `#f2edff`, fontSize: `15px`, ...ue };
      ((this.pileText = this.add.text(0, 0, ``, t).setOrigin(0.5, 0).setDepth(6)),
        (this.bombText = this.add
          .text(0, 0, ``, { ...t, color: `#ffcb3d` })
          .setOrigin(0.5, 0)
          .setDepth(6)),
        (this.arrow = this.add
          .text(0, 0, `↻`, { fontFamily: _t, fontSize: `30px`, color: `#cfc7ea` })
          .setOrigin(0.5)
          .setAlpha(0.55)
          .setDepth(2)),
        (this.zoomCard = this.add.image(0, 0, O).setDepth(35).setVisible(!1)));
      let n = this.add.zone(0, 0, 10, 10).setOrigin(0).setDepth(1).setInteractive();
      (n.on(`pointerup`, (e) => {
        nt(e, this.game.canvas) && this.handlers.onClearPick();
      }),
        this.scale.on(`resize`, () => {
          (n.setSize(this.scale.width, this.scale.height), this.redraw());
        }),
        n.setSize(this.scale.width, this.scale.height),
        (this.player = new he({
          play: async (e, t) => {
            for (let n = 0; n < e.length && t(); n++) {
              let t = e[n],
                i = Ye[t.kind];
              await Promise.all([i(this.fx, t, e[n + 1]), W(this, r[t.kind])]);
            }
          },
          snap: () => this.redraw(),
        })),
        (this.ready = !0),
        this.redraw(),
        this.player.receive(this.view.stepSeq, this.view.steps, !1));
    }
    setView(e) {
      let t = e.stepSeq !== this.view.stepSeq;
      ((this.view = e),
        this.ready &&
          (t && this.player.receive(e.stepSeq, e.steps, !k().reduceMotion),
          this.redraw(),
          e.celebrate &&
            !this.shownCelebrate &&
            ((this.shownCelebrate = !0),
            this.time.delayedCall(1200, () => {
              this.celebrationBits = de(this, this.stage());
            })),
          !e.celebrate &&
            this.shownCelebrate &&
            ((this.shownCelebrate = !1),
            this.celebrationBits.forEach((e) => e.destroy()),
            (this.celebrationBits = []))));
    }
    update(e, t) {
      let n = this.shaker.update(t / 1e3);
      this.cameras.main.setScroll(-n.x, -n.y);
    }
    stage() {
      return { width: this.scale.width, height: this.scale.height, unit: 1 };
    }
    scaleOf(e, t) {
      return t / this.textures.get(e).getSourceImage().width;
    }
    seatAt(e) {
      let t = this.layoutNow;
      return e === this.view.mySeat
        ? { x: t.mine.x, y: t.mine.y + t.seatH / 2 }
        : Me(t, this.view.opponents.indexOf(e));
    }
    takeFromHand(e, t) {
      if (e !== this.view.mySeat) {
        if (t.length) return [];
        let n = this.fans.get(e) ?? [];
        (this.fans.delete(e), this.fanCounts.set(e, 0));
        for (let e of n) (this.tweens.killTweensOf(e), e.setDepth(40));
        return n;
      }
      let n = [];
      if (!t.length) {
        for (let [e, t] of this.handImages) (n.push(t), this.handImages.delete(e));
        return n;
      }
      let r = new Set(this.view.hand.map((e) => e.id));
      for (let e of t) {
        let t = T(e),
          i = [...this.handImages].filter(([, e]) => e.texture.key === t),
          a = i.find(([e]) => !r.has(e)) ?? i[0];
        a && (n.push(a[1]), this.handImages.delete(a[0]));
      }
      return n;
    }
    takeGone() {
      let e = new Set(this.view.hand.map((e) => e.id)),
        t = [...this.handImages].filter(([t]) => !e.has(t));
      for (let [e] of t) this.handImages.delete(e);
      return t.map(([, e]) => e);
    }
    joinHand(e, t) {
      if (this.handImages.has(e.id) || !this.view.hand.some((t) => t.id === e.id)) return null;
      (this.handImages.set(e.id, t), this.flying.add(e.id), this.layoutHand());
      let n = this.view.hand.filter((e) => this.handImages.has(e.id)),
        r = this.layoutNow;
      return {
        ...ke(
          r,
          n.findIndex((t) => t.id === e.id),
          n.length,
        ),
        width: r.handCardW,
      };
    }
    bindHandCard(e, t) {
      (t.setInteractive({ useHandCursor: !0 }),
        t.on(`pointerup`, (t, n, r, i) => {
          nt(t, this.game.canvas) && (i.stopPropagation(), this.handlers.onPick(e.id));
        }),
        t.on(`pointerover`, () => {
          ((this.hovered = e.id), this.handlers.onHover(), this.layoutHand());
        }),
        t.on(`pointerout`, () => {
          (this.hovered === e.id && (this.hovered = null), this.layoutHand());
        }));
    }
    showDiscard(e) {
      this.discardLayers.flat().at(-1) !== e && (this.discardLayers = []);
      let t = this.discardLayers.flat(),
        n = t.join();
      if (
        (n !== this.discardDrawn &&
          ((this.discardDrawn = n),
          this.discardUnder.forEach((e) => e.destroy()),
          (this.discardUnder = t.slice(0, -1).map((e, t) => {
            let n = T(e);
            return this.add
              .image(0, 0, n)
              .setScale(this.scaleOf(n, this.layoutNow.cardW))
              .setDepth(3 + t * 0.01);
          }))),
        !e)
      ) {
        this.discardCard.setVisible(!1);
        return;
      }
      let r = T(e);
      (this.discardCard
        .setTexture(r)
        .setScale(this.scaleOf(r, this.layoutNow.cardW))
        .setVisible(!0),
        this.placeDiscard());
    }
    placeDiscard() {
      let e = [...this.discardUnder, this.discardCard],
        t = this.discardLayers.length ? this.discardLayers.map((e) => e.length) : [1],
        n = Fe(this.layoutNow, t);
      e.forEach((e, t) => {
        let r = n[t];
        r && e.setPosition(r.x, r.y).setAngle(r.angle);
      });
    }
    pushDiscard(e) {
      let t = [...this.discardUnder, this.discardCard].map((e) => ({ x: e.x, y: e.y }));
      ((this.discardLayers = [...this.discardLayers, [e]]),
        this.showDiscard(e),
        this.discardUnder.forEach((e, n) => {
          let r = t[n];
          if (!r) return;
          let i = { x: e.x, y: e.y };
          (e.setPosition(r.x, r.y),
            this.tweens.add({ targets: e, x: i.x, y: i.y, duration: 260, ease: `Back.easeOut` }));
        }));
    }
    clearStamps() {
      for (let e of this.held.stamps)
        this.tweens.add({ targets: e, alpha: 0, duration: 160, onComplete: () => e.destroy() });
      this.held.stamps.length = 0;
    }
    setRedPulse(e) {
      (this.tweens.killTweensOf(this.redPulse),
        this.redPulse.setAlpha(0),
        e &&
          this.tweens.add({
            targets: this.redPulse,
            alpha: 0.2,
            duration: 420,
            yoyo: !0,
            repeat: -1,
            ease: `Sine.easeInOut`,
          }));
    }
    redraw() {
      if (!this.ready) return;
      let { view: e } = this,
        { width: t, height: n } = this.scale,
        r = Oe({
          width: t,
          height: n,
          opponents: e.opponents.length,
          handCards: e.hand.length,
          insets: e.insets,
        });
      ((this.layoutNow = r), this.handlers.onLayout(r));
      for (let e of [this.dimmer, this.redPulse, this.flashRect]) e.setSize(t, n);
      let i = e.startingPile ? e.pileCount / e.startingPile : 1,
        a = Math.max(t, n) * (0.75 + 0.75 * i);
      this.light.setPosition(r.center.x, r.center.y).setDisplaySize(a, a);
      let o = e.inMatch;
      this.player.busy || (this.pileHidden = !1);
      let s = this.scaleOf(O, r.cardW);
      if (
        (this.pileCards.forEach((t, n) => {
          let i = o && e.pileCount > n && !this.pileHidden;
          t.setVisible(i)
            .setScale(s)
            .setPosition(r.pile.x + (2 - n) * 1.5, r.pile.y + (2 - n) * 2);
        }),
        this.pileGlow.setPosition(r.pile.x, r.pile.y).setDisplaySize(r.cardW * 2.2, r.cardH * 2),
        this.tweens.killTweensOf(this.pileGlow),
        e.canDraw && !this.player.busy
          ? (this.pileGlow.setAlpha(0.15),
            this.tweens.add({
              targets: this.pileGlow,
              alpha: 0.55,
              duration: 700,
              yoyo: !0,
              repeat: -1,
              ease: `Sine.easeInOut`,
            }))
          : this.pileGlow.setAlpha(0),
        this.pileText
          .setText(o ? `Còn ${e.pileCount} lá` : ``)
          .setPosition(r.pile.x, r.pile.y + r.cardH / 2 + 6),
        this.bombText
          .setText(o ? `${e.bombsLeft} bom` : ``)
          .setPosition(r.discard.x, r.discard.y + r.cardH / 2 + 6),
        this.arrow
          .setText(e.clockwise ? `↻` : `↺`)
          .setPosition(r.center.x, r.center.y)
          .setVisible(o),
        this.player.busy ||
          (this.showDiscard(o ? e.discardTop : ``),
          this.settleBomb(),
          e.phase !== `window` && this.clearStamps()),
        this.placeDiscard(),
        !this.player.busy)
      ) {
        this.fanCounts.clear();
        for (let t of e.opponents) this.fanCounts.set(t, e.cardCounts[t] ?? 0);
      }
      (this.layoutFans(), this.layoutHand(), this.showZoom());
    }
    settleBomb() {
      (this.held.draw?.destroy(), (this.held.draw = null));
      let e = this.view.phase === `defuse` || this.view.phase === `hide`;
      if (e && !this.held.bomb) {
        let e = this.layoutNow,
          t = T(`bomb`);
        ((this.held.bomb = this.add
          .image(e.center.x, e.center.y, t)
          .setScale(this.scaleOf(t, e.cardW * 1.8))
          .setDepth(50)),
          this.dimmer.setAlpha(0.6),
          this.view.phase === `defuse` && this.setRedPulse(!0));
      } else
        !e && this.held.bomb
          ? (this.held.bomb.destroy(),
            (this.held.bomb = null),
            this.dimmer.setAlpha(0),
            this.setRedPulse(!1))
          : e || this.dimmer.setAlpha(0);
    }
    layoutFans() {
      let e = this.layoutNow,
        { opponents: t } = this.view;
      for (let [e, n] of this.fans)
        t.includes(e) || (n.forEach((e) => e.destroy()), this.fans.delete(e));
      let n = this.scaleOf(O, e.fanCardW);
      t.forEach((t, r) => {
        let i = Ae(e, r, this.fanCounts.get(t) ?? 0),
          a = this.fans.get(t) ?? [];
        for (this.fans.set(t, a); a.length > i.length;) a.pop().destroy();
        i.forEach((e, t) => {
          let r = a[a.length - 1],
            i =
              a[t] ??
              this.add
                .image(r?.x ?? e.x, r?.y ?? e.y, `meo-no-back`)
                .setScale(n)
                .setAngle(e.angle);
          ((a[t] = i),
            i.setDepth(vt + t * 0.01),
            this.tweens.killTweensOf(i),
            this.tweens.add({
              targets: i,
              x: e.x,
              y: e.y,
              angle: je(i.angle, e.angle),
              scale: n,
              duration: 200,
              ease: `Cubic.easeOut`,
            }));
        });
      });
    }
    layoutHand() {
      let { view: e } = this,
        t = this.layoutNow,
        n = this.player.busy,
        r = n ? e.hand.filter((e) => this.handImages.has(e.id)) : e.hand;
      if (!n) {
        this.flying.clear();
        let e = new Set(r.map((e) => e.id));
        for (let [t, n] of this.handImages) e.has(t) || (n.destroy(), this.handImages.delete(t));
      }
      let i = r.length;
      r.forEach((n, r) => {
        if (this.flying.has(n.id)) return;
        let a = bt(n),
          o = ke(t, r, i),
          s = this.handImages.get(n.id);
        (s ||
          ((s = this.add
            .image(o.x, o.y, a)
            .setScale(this.scaleOf(a, t.handCardW))
            .setAngle(o.angle)),
          this.handImages.set(n.id, s)),
          !s.input && n.id >= 0 && this.bindHandCard(n, s));
        let c = e.picked.includes(n.id),
          l = this.hovered === n.id,
          u = e.setCards.includes(n.id) ? this.setRim(n.id, t, s) : null;
        (this.tweens.killTweensOf(s), u && this.tweens.killTweensOf(u));
        let d = o.y - (c ? t.handLift : l ? t.handLift * 0.3 : 0);
        this.tweens.add({
          targets: s,
          x: o.x,
          y: d,
          angle: o.angle,
          scale: this.scaleOf(a, t.handCardW),
          alpha: e.dimmedCards.includes(n.id) ? 0.45 : 1,
          duration: 170,
          ease: `Back.easeOut`,
        });
        let f = e.litCards.includes(n.id);
        (s.setDepth(Pe(r, f)),
          u &&
            (u.setDepth(Pe(r, f) + 0.005),
            this.tweens.add({
              targets: u,
              x: o.x,
              y: d,
              angle: o.angle,
              duration: 170,
              ease: `Back.easeOut`,
            })),
          f &&
            this.showLitGlow(
              n.id,
              o.x,
              o.y - (c ? t.handLift : l ? t.handLift * 0.3 : 0),
              Pe(r, !0) - 0.005,
            ));
      });
      for (let [t, n] of this.litGlows)
        (e.litCards.includes(t) && this.handImages.has(t)) ||
          (n.destroy(), this.litGlows.delete(t));
      for (let [t, r] of this.setRims)
        (n || !e.setCards.includes(t) || !this.handImages.has(t) || this.flying.has(t)) &&
          (r.destroy(), this.setRims.delete(t));
    }
    setRim(e, t, n) {
      let r = this.setRims.get(e);
      r ||
        ((r = this.add.graphics().setPosition(n.x, n.y).setAngle(n.angle)), this.setRims.set(e, r));
      let i = t.handCardW + 3,
        a = t.handCardH + 3;
      return (
        r
          .clear()
          .lineStyle(3, 16763709, 1)
          .strokeRoundedRect(-i / 2, -a / 2, i, a, t.handCardW * 0.07),
        r
      );
    }
    showLitGlow(e, t, n, r) {
      let i = this.layoutNow,
        a = this.litGlows.get(e);
      (a ||
        ((a = this.add
          .image(t, n, this.glowKey)
          .setTint(16763709)
          .setDisplaySize(i.handCardW * 2, i.handCardH * 1.7)
          .setAlpha(0.9)),
        this.litGlows.set(e, a),
        k().reduceMotion ||
          this.tweens.add({
            targets: a,
            alpha: 0.45,
            duration: 600,
            yoyo: !0,
            repeat: -1,
            ease: `Sine.easeInOut`,
          })),
        a.setPosition(t, n).setDepth(r));
    }
    showZoom() {
      let { view: e } = this,
        t = e.picked[e.picked.length - 1],
        n = e.hand.find((e) => e.id === t);
      if (!n || this.player.busy || e.litCards.length) {
        this.zoomCard.setVisible(!1);
        return;
      }
      let r = this.layoutNow,
        i = T(n.kind);
      this.zoomCard
        .setTexture(i)
        .setPosition(r.zoom.x, r.zoom.y)
        .setScale(this.scaleOf(i, r.zoomW))
        .setVisible(!0);
    }
  },
  bt = (e) => (e.id < 0 ? O : T(e.kind));
function xt(e) {
  return (t, n, { start: r, pitch: i }) => {
    let a = e * i,
      o = t.createOscillator(),
      s = t.createBiquadFilter(),
      c = t.createGain();
    ((o.type = `sawtooth`),
      o.frequency.setValueAtTime(a * 0.8, r),
      o.frequency.linearRampToValueAtTime(a * 1.3, r + 0.12),
      o.frequency.linearRampToValueAtTime(a * 0.75, r + 0.38),
      (s.type = `bandpass`),
      (s.Q.value = 3),
      s.frequency.setValueAtTime(700, r),
      s.frequency.linearRampToValueAtTime(1800, r + 0.12),
      s.frequency.linearRampToValueAtTime(600, r + 0.38),
      c.gain.setValueAtTime(1e-4, r),
      c.gain.exponentialRampToValueAtTime(0.5, r + 0.04),
      c.gain.setValueAtTime(0.5, r + 0.26),
      c.gain.exponentialRampToValueAtTime(1e-4, r + 0.4),
      o.connect(s).connect(c).connect(n),
      o.start(r),
      o.stop(r + 0.42));
  };
}
var St = {
    place: L((e, t, n, r) => {
      (z(e, t, n, r, { at: 0, length: 0.03, level: 0.45, filter: `bandpass`, freq: 1900, q: 1 }),
        H(e, t, n, r, 0, 240, 110, 0.05, 0.3));
    }),
    heartbeat: L((e, t, n, r) => {
      (H(e, t, n, r, 0, 90, 45, 0.12, 0.8), H(e, t, n, r, 0.2, 75, 40, 0.14, 0.6));
    }),
    relief: L((e, t, n, r) => {
      (z(e, t, n, r, { at: 0, length: 0.04, level: 0.3, filter: `highpass`, freq: 2200, q: 0.7 }),
        R(e, t, n, r, 0.05, 880, 0.14, 0.3),
        R(e, t, n, r, 0.13, 1320, 0.2, 0.3));
    }),
    bombHit: B((e, t, n, r) => {
      (H(e, t, n, r, 0, 130, 32, 0.5, 1), V(e, t, n, r, 0.02, 400, 90, 0.7, 0.5));
    }),
    snip: L((e, t, n, r) => {
      (z(e, t, n, r, { at: 0, length: 0.025, level: 0.5, filter: `highpass`, freq: 3500, q: 1 }),
        z(e, t, n, r, {
          at: 0.09,
          length: 0.04,
          level: 0.7,
          filter: `highpass`,
          freq: 2800,
          q: 1,
        }));
    }),
    sizzle: L((e, t, n, r) => {
      (z(e, t, n, r, { at: 0, length: 0.6, level: 0.3, filter: `highpass`, freq: 4500, q: 0.5 }),
        R(e, t, n, r, 0.35, 1046, 0.25, 0.25));
    }),
    slide: L((e, t, n, r) => {
      (z(e, t, n, r, { at: 0, length: 0.22, level: 0.3, filter: `bandpass`, freq: 1200, q: 0.8 }),
        H(e, t, n, r, 0.2, 170, 80, 0.07, 0.4));
    }),
    boom: B((e, t, n, r) => {
      (H(e, t, n, r, 0, 150, 26, 0.9, 1.2),
        z(e, t, n, r, { at: 0, length: 0.9, level: 1, filter: `lowpass`, freq: 2400, q: 0.5 }),
        z(e, t, n, r, {
          at: 0.02,
          length: 0.14,
          level: 0.6,
          filter: `highpass`,
          freq: 3e3,
          q: 0.5,
        }));
    }),
    stamp: L((e, t, n, r) => {
      (H(e, t, n, r, 0, 210, 60, 0.13, 1),
        z(e, t, n, r, { at: 0, length: 0.05, level: 0.6, filter: `bandpass`, freq: 900, q: 0.8 }));
    }),
    claw: L((e, t, n, r) => {
      for (let i of [0, 0.07, 0.14])
        z(e, t, n, r, {
          at: i,
          length: 0.07,
          level: 0.5,
          filter: `bandpass`,
          freq: 3400 - i * 6e3,
          q: 1.6,
        });
      H(e, t, n, r, 0.22, 200, 70, 0.12, 0.7);
    }),
    shield: L((e, t, n, r) => {
      (R(e, t, n, r, 0, 1560, 0.3, 0.45),
        R(e, t, n, r, 0, 2340, 0.2, 0.25),
        H(e, t, n, r, 0, 300, 140, 0.08, 0.5));
    }),
    whistle: L((e, t, n, r) => {
      (V(e, t, n, r, 0, 900, 1500, 0.22, 0.25),
        z(e, t, n, r, { at: 0, length: 0.2, level: 0.12, filter: `highpass`, freq: 3e3, q: 0.5 }));
    }),
    riffle: L((e, t, n, r) => {
      let i = 0;
      for (let a = 0; a < 14; a++)
        (z(e, t, n, r, {
          at: i,
          length: 0.02,
          level: 0.3,
          filter: `bandpass`,
          freq: 1500 + Math.random() * 900,
          q: 1.1,
        }),
          (i += 0.028));
      H(e, t, n, r, i, 210, 90, 0.05, 0.35);
    }),
    peek: L((e, t, n, r) => {
      (R(e, t, n, r, 0, 660, 0.14, 0.2), R(e, t, n, r, 0.1, 990, 0.2, 0.2));
    }),
    reverse: L((e, t, n, r) => {
      (V(e, t, n, r, 0, 300, 700, 0.18, 0.3), V(e, t, n, r, 0.18, 700, 300, 0.18, 0.3));
    }),
    fizzle: L((e, t, n, r) => {
      V(e, t, n, r, 0, 330, 165, 0.25, 0.3);
    }),
    hover: L((e, t, n, r) => {
      z(e, t, n, r, { at: 0, length: 0.012, level: 0.15, filter: `highpass`, freq: 3200, q: 0.7 });
    }),
    pick: L((e, t, n, r) => {
      (z(e, t, n, r, { at: 0, length: 0.02, level: 0.3, filter: `bandpass`, freq: 2400, q: 1 }),
        R(e, t, n, r, 0, 740, 0.08, 0.2));
    }),
    meowHigh: xt(760),
    meowLow: xt(520),
  },
  Ct = {
    bpm: 92,
    stepsPerBeat: 2,
    voices: [
      {
        layer: 0,
        sound: `triangle`,
        steps: [
          110, 0, 0, 0, 82.41, 0, 0, 0, 110, 0, 130.81, 0, 164.81, 0, 130.81, 0, 87.31, 0, 0, 0,
          130.81, 0, 0, 0, 82.41, 0, 98, 0, 123.47, 0, 98, 0,
        ],
        length: 2,
        level: 0.8,
      },
      {
        layer: 1,
        sound: `square`,
        steps: [
          0, 0, 440, 0, 0, 523.25, 0, 0, 0, 659.25, 0, 0, 587.33, 0, 0, 0, 0, 0, 349.23, 0, 0, 440,
          0, 0, 0, 392, 0, 0, 493.88, 0, 0, 0,
        ],
        length: 1,
        level: 0.28,
      },
      {
        layer: 2,
        sound: `kick`,
        steps: [
          1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0,
          1, 0,
        ],
        length: 1,
        level: 0.7,
      },
      {
        layer: 2,
        sound: `hat`,
        steps: [
          0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0,
          1, 1,
        ],
        length: 1,
        level: 0.3,
      },
    ],
    layers: [
      [0.25, 0.5],
      [0.6, 0.85],
    ],
    level: 0.2,
  },
  wt = { ...St, turn: F, win: ne.win, lose: ne.lose },
  Tt = {
    place: `place`,
    pick: `select`,
    snip: `place`,
    shield: `place`,
    bombHit: `heavy`,
    stamp: `heavy`,
    claw: `heavy`,
    win: `win`,
    lose: `loss`,
  },
  Et = 5,
  Dt = { boom: 0.9, bombHit: 0.85, stamp: 0.8, heartbeat: 0.8, hover: 0.5 };
function Ot(e) {
  let t = ae(wt, Tt),
    { phase: n, pileCount: r, isMyTurn: i, mySeat: a } = e,
    o = e.matchStatus ?? ``,
    s = e.state?.startingPile ?? 0,
    c = e.state?.winner ?? ``,
    l = pe(Ct, {
      on: o === `playing`,
      intensity: s ? Math.max(0, Math.min(1, 1 - r / s)) : 0,
      muffle: +(n === `defuse` || n === `hide`),
    }),
    u = (0, G.useCallback)(
      (e, n = 1) => {
        (t(e, { volume: Dt[e] ?? 0.6, rate: n, pitchJitter: 0.03 }), e === `boom` && re(300));
      },
      [t],
    ),
    d = e.state?.currentPlayer,
    f = (0, G.useRef)(i);
  (0, G.useEffect)(() => {
    i && !f.current
      ? ((f.current = !0), t(`turn`, { volume: 0.6, category: `game` }))
      : !i && d !== a && (f.current = !1);
  }, [d, i, a, t]);
  let ee = (0, G.useRef)(o);
  return (
    (0, G.useEffect)(() => {
      let e = ee.current;
      ((ee.current = o),
        e === `playing` &&
          o === `won` &&
          t(!a || c === a ? `win` : `lose`, { volume: 0.5, delay: 1.2 }));
    }, [a, t, o, c]),
    I(i ? e.turnSecondsLeft : null, Et, Et),
    { cue: u, hover: (0, G.useCallback)(() => u(`hover`), [u]), music: l }
  );
}
function kt(e, t) {
  let [n, r] = (0, G.useState)(e),
    i = e !== n;
  return (
    (0, G.useEffect)(() => {
      if (!i) return;
      let n = setTimeout(() => r(e), t);
      return () => clearTimeout(n);
    }, [i, t, e]),
    i && t > 0
  );
}
var At = {
    MATCH_NOT_PLAYING: `Chưa phải lúc này.`,
    BUSY: `Chờ một chút.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    WRONG_PHASE: `Chưa phải lúc này.`,
    INVALID_CARDS: `Không đánh được lá này.`,
    INVALID_TARGET: `Chọn người khác còn bài.`,
    INVALID_POSITION: `Vị trí này không có trong chồng bài.`,
    NOTHING_TO_REACT: `Không có gì để phản ứng.`,
    ALREADY_PASSED: `Bạn đã cho qua.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng được đổi luật.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
  },
  jt = [];
function Mt() {
  let e = v({ gameId: `meo-no`, rejectionText: At }),
    { room: r, state: a, send: c } = e,
    [l, u] = (0, G.useState)(null),
    [d, f] = (0, G.useState)(null),
    [ee, p] = (0, G.useState)(null);
  (0, G.useEffect)(() => {
    if (!r) return;
    let e = r.onMessage(s, (e) => {
        (u({ ...e, roomId: r.roomId }),
          e.peek && f(e.peek),
          e.received && p({ key: e.revision, card: e.received.card }));
      }),
      n = () => r.send(t, { type: `REQUEST_PRIVATE` });
    return (
      r.onReconnect(n),
      n(),
      () => {
        (e(), r.onReconnect.remove(n));
      }
    );
  }, [r]);
  let m = !!(
      l &&
      r &&
      a &&
      l.roomId === r.roomId &&
      l.game === a.game &&
      l.revision === a.revision
    ),
    [h, te] = (0, G.useState)(null),
    g = `${r?.roomId}:${a?.game}`;
  m && l && (h?.key !== g || h.hand !== l.hand) && te({ key: g, hand: l.hand });
  let _ = m && l ? l.hand : h?.key === g ? h.hand : jt,
    y = (0, G.useMemo)(() => ot(_), [_]),
    b = a?.stepSeq ?? 0,
    x = a?.stepEvents ?? `[]`,
    S = (0, G.useMemo)(() => JSON.parse(x), [x]),
    w = (0, G.useMemo)(() => i(S), [S]),
    T = kt(b, w),
    E = e.localPlayer?.seat ?? null,
    D = a?.tableSeats ?? ``,
    O = e.matchPlayers ?? e.players,
    k = (0, G.useMemo)(() => et(D, O), [O, D]),
    ne = k.flatMap((e) => (e.seat ? [e.seat] : [])),
    re = E ?? (e.isSpectator && ne.length ? C(e, ne) : null),
    ie = e.matchStatus === `playing`,
    ae = e.connectionStatus === `connected`,
    A = a?.phase ?? `turn`,
    oe = e.sessionId ? a?.players?.[e.sessionId] : void 0,
    se = ie && ae && !!E && oe?.alive !== !1,
    ce = se && !T,
    le = A === `turn` && E === a?.currentPlayer,
    j = ce && m && le,
    M = se && A === `window`,
    N = ce && a?.promptSeat === E,
    ue = M && a?.windowOwner === E,
    de = (e) => y.some((t) => t.kind === e),
    [P, F] = (0, G.useState)([]),
    I = P.filter((e) => y.some((t) => t.id === e));
  I.length !== P.length && F(I);
  let L = N && A === `defuse`,
    R = (0, G.useCallback)(
      (e) => {
        (L && y.find((t) => t.id === e)?.kind !== `defuse`) || F((t) => it(t, e, y));
      },
      [L, y],
    ),
    z = (0, G.useCallback)(() => F([]), []),
    B = (0, G.useMemo)(() => P.flatMap((e) => y.find((t) => t.id === e)?.kind ?? []), [y, P]),
    V = a?.players,
    H = e.players,
    fe = (0, G.useMemo)(
      () =>
        H.flatMap((e) => {
          let t = V?.[e.sessionId];
          return !e.seat || e.seat === E || !t?.alive || !t.cardCount
            ? []
            : [{ seat: e.seat, name: e.name, avatar: e.avatar }];
        }),
      [E, V, H],
    ),
    pe = a?.discardTop ?? ``,
    me = o(B),
    U = B.length ? $e(B) : null,
    W =
      me === `pair` ||
      me === `triple` ||
      (B.length === 1 && (B[0] === `favor` || B[0] === `steal`)),
    he = U && (me !== `five` || pe) && (!W || fe.length) ? U : null,
    [ge, K] = (0, G.useState)(null),
    [_e, ve] = (0, G.useState)(null),
    q = (0, G.useCallback)(
      (e, t) => {
        (c({ type: `PLAY`, ids: [...P], ...(e ? { target: e } : {}), ...(t ? { named: t } : {}) }),
          F([]),
          K(null),
          ve(null));
      },
      [P, c],
    ),
    ye = (0, G.useCallback)(() => {
      W ? K(`target`) : q(null, null);
    }, [W, q]),
    be = (0, G.useCallback)(
      (e) => {
        me === `triple` ? (ve(e), K(`named`)) : q(e, null);
      },
      [q, me],
    ),
    xe = (0, G.useCallback)((e) => q(_e, e), [q, _e]),
    J = (0, G.useCallback)(() => {
      (K(null), ve(null));
    }, []),
    Se = (0, G.useCallback)(() => f(null), []),
    Ce = a?.windowSeq ?? 0,
    Y = a?.pileCount ?? 0,
    we = (0, G.useRef)(Y);
  (0, G.useEffect)(() => {
    d === null
      ? (we.current = Y)
      : (Y !== we.current || S.some((e) => e.kind === `shuffle`)) && f(null);
  }, [d, Y, S]);
  let Te = (0, G.useCallback)(() => c({ type: `NOPE` }), [c]),
    Ee = (0, G.useCallback)(() => c({ type: `REFLECT` }), [c]),
    De = (0, G.useCallback)(() => {
      (F([]), c({ type: `DRAW` }));
    }, [c]),
    Oe = (0, G.useCallback)(() => {
      (F([]), c({ type: `DEFUSE` }));
    }, [c]),
    ke = (0, G.useCallback)((e) => c({ type: `HIDE_BOMB`, position: e }), [c]),
    Ae = (0, G.useCallback)((e) => c({ type: `GIVE`, id: e }), [c]),
    je = (0, G.useCallback)((e) => c({ type: `PICK_DISCARD`, id: e }), [c]);
  return {
    ...e,
    hand: y,
    handSynced: m,
    mySeat: E,
    bottomSeat: re,
    tablePlayers: k,
    phase: A,
    busy: T,
    steps: S,
    stepSeq: b,
    stepMs: w,
    received: ee,
    peek: d,
    closePeek: Se,
    picked: P,
    pickedKinds: B,
    togglePick: R,
    clearPick: z,
    playLabel: he,
    playHint: he ? null : tt(B),
    choosing: dt(ge, j, P.length),
    targets: fe,
    targetName: fe.find((e) => e.seat === _e)?.name ?? null,
    beginPlay: ye,
    chooseTarget: be,
    chooseNamed: xe,
    cancelChoice: J,
    isMyTurn: j,
    canPlay: j && !!he,
    canDraw: j,
    inWindow: M,
    canNope: ce && M && !ue && de(`nope`),
    canReflect: ce && M && de(`reflect`) && a?.attackTarget === E,
    waitingOnOthers: ue && a?.attackTarget !== E,
    mustDefuse: L,
    canDefuse: L && B.includes(`defuse`),
    mustHide: N && A === `hide`,
    mustGive: N && A === `give`,
    mustPick: N && A === `pick`,
    discardChoices: l?.discard ?? jt,
    nope: Te,
    reflect: Ee,
    draw: De,
    defuse: Oe,
    hideBomb: ke,
    give: Ae,
    pickDiscard: je,
    pileCount: Y,
    bombsLeft: a?.bombsLeft ?? 0,
    discardTop: pe,
    clockwise: a?.clockwise ?? !0,
    windowKey: Ce,
    turnSecondsLeft: (a?.secondsLeft ?? -1) >= 0 ? a.secondsLeft : null,
    settings: { expansion: a?.expansion ?? n.expansion },
  };
}
var Nt = 4800;
function Pt({ player: e, onHome: t }) {
  let n = Mt(),
    r = Ot(n),
    i = (0, G.useCallback)((e) => new yt(e), []),
    { insets: a, bottomRef: o } = ce(),
    s = n.matchStatus === `won` || n.matchStatus === `draw`,
    {
      showResult: c,
      showLobby: l,
      peeking: u,
      covered: d,
      dismissResult: f,
      peek: p,
      showResultAgain: g,
    } = le(n, { delayMs: s ? Nt : 0 }),
    v = (0, G.useMemo)(() => fe(n), [n]),
    b = m(n.chat.messages),
    [x, S] = (0, G.useState)(null),
    C = n.matchStatus === `playing` || (s && !l),
    {
      hand: w,
      picked: T,
      mySeat: E,
      bottomSeat: D,
      canDraw: O,
      pileCount: k,
      bombsLeft: ne,
      discardTop: re,
      clockwise: ie,
      phase: ae,
      stepSeq: oe,
      steps: j,
      received: M,
    } = n,
    N = v.players,
    { tablePlayers: ue } = n,
    de = (0, G.useMemo)(
      () =>
        ft(
          ue.flatMap((e) => (e.seat ? [e.seat] : [])),
          D,
        ),
      [D, ue],
    ),
    P = v.state?.players,
    F = N.map((e) => {
      let t = P?.[e.sessionId];
      return `${e.seat}:${t?.alive === !1 ? 0 : (t?.cardCount ?? 0)}`;
    }).join(`,`),
    I = n.isSpectator,
    L = P?.[ue.find((e) => e.seat === D)?.sessionId ?? ``],
    R = L?.alive === !1 ? 0 : (L?.cardCount ?? 0),
    z = (0, G.useMemo)(() => (I ? ct(R) : w), [R, w, I]),
    B = (0, G.useMemo)(
      () => ({
        hand: C ? z : [],
        picked: T,
        dimmedCards: ut(T, w, n.mustDefuse),
        litCards: n.mustDefuse ? lt(w) : [],
        setCards: n.isMyTurn && !T.length ? st(w) : [],
        canDraw: O,
        mySeat: D,
        watching: I,
        opponents: C ? de : [],
        cardCounts: Object.fromEntries(
          F.split(`,`)
            .map((e) => e.split(`:`))
            .map(([e, t]) => [e, Number(t)]),
        ),
        pileCount: C ? k : 0,
        startingPile: n.state?.startingPile ?? 0,
        bombsLeft: ne,
        discardTop: C ? re : ``,
        clockwise: ie,
        phase: ae,
        inMatch: C,
        stepSeq: oe,
        steps: j,
        received: M?.card ?? null,
        celebrate: s && !!E && n.state?.winner === E,
        insets: a,
      }),
      [
        ne,
        D,
        O,
        ie,
        F,
        re,
        s,
        w,
        C,
        a,
        E,
        de,
        ae,
        T,
        k,
        M,
        n.isMyTurn,
        n.mustDefuse,
        n.state?.startingPile,
        n.state?.winner,
        z,
        oe,
        j,
        I,
      ],
    ),
    V = pt(n),
    H = (0, G.useMemo)(
      () => ({
        onPick: n.togglePick,
        onDraw: n.draw,
        onHover: r.hover,
        onClearPick: n.clearPick,
        onLayout: S,
        onCue: r.cue,
      }),
      [n.clearPick, n.draw, n.togglePick, r.cue, r.hover],
    );
  return (0, K.jsx)(te, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    music: !0,
    playStatus: n.isMyTurn
      ? `Đến lượt bạn`
      : n.mustDefuse
        ? `Bạn bốc phải Mèo Nổ!`
        : I
          ? `Đang xem Mèo Nổ`
          : `Đang chơi Mèo Nổ`,
    settings: (0, K.jsx)(ee, { session: n }),
    guide: (0, K.jsx)(ge, { expansion: n.settings.expansion }),
    canvas: (0, K.jsxs)(`div`, {
      className: `meo-no-theme meo-no-stage`,
      children: [
        (0, K.jsx)(se, {
          createScene: i,
          handlers: H,
          view: B,
          size: ht,
          pixelArt: !1,
          className: `meo-no-board`,
          label: `Bàn Mèo Nổ`,
        }),
        (0, K.jsxs)(`div`, {
          className: `meo-no-overlays`,
          "data-compact": x?.compact || void 0,
          children: [
            C && !d && x && (0, K.jsx)(xe, { session: v, layout: x, opponents: de, bubbles: b }),
            C &&
              !d &&
              V &&
              (0, K.jsx)(`p`, {
                className: `meo-no-status`,
                role: `status`,
                style: x ? { top: x.statusY } : void 0,
                children: V,
              }),
            n.matchStatus === `playing` && (0, K.jsx)(ye, { session: n }),
            c && (0, K.jsx)(h, { result: mt(fe(n)), onNext: f, onViewBoard: p }),
            l && (0, K.jsx)(A, { session: n, bubbles: b }),
            (0, K.jsx)(y, {
              dockRef: o,
              className: `meo-no-bottom`,
              children: I
                ? (0, K.jsx)(_, { session: n, onShowResult: u ? g : null })
                : (0, K.jsx)(_e, { session: n, onShowResult: u ? g : null }),
            }),
          ],
        }),
      ],
    }),
  });
}
export { Pt as default };
