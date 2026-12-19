import { Dt as e } from "./dist-BHXiPZMe.js";
import {
  S as t,
  T as n,
  f as r,
  i,
  o as a,
  p as o,
  r as s,
  v as c,
  w as l,
} from "./useGameSession-BmMjMxGP.js";
import { s as u } from "./ranked-CFpZhC6v.js";
import { t as d } from "./react-Cvdyeg_0.js";
import { t as f } from "./jsx-runtime-NZYk81nU.js";
import { b as p } from "./daoChinhArt-BWktG53T.js";
import { t as m } from "./native-D6ze-CHf.js";
import { n as h, t as g } from "./Modal-D1yP-8ds.js";
import { at as _, q as v, tt as y, zt as b } from "./index-CZ_B3WAM.js";
import { r as x, t as S } from "./useMatchClock-Bx24esCf.js";
import { n as C, r as w, t as T } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as E } from "./phaser.esm-CTbIuaw5.js";
import { t as D } from "./useResultPanel-DC9PQ5a_.js";
import { r as O } from "./useAwaySeconds-BYcLI_30.js";
import { o as k, s as A } from "./boardFx-BKhpmnDw.js";
import { t as j } from "./turnSound-DQ8asRmF.js";
import { c as M, d as N, n as P, o as F, u as I } from "./synthKit-BOeSF1tX.js";
/* empty css                    */ import { t as ee } from "./finishedMatch-RHCyBnOf.js";
import { t as L } from "./SeatCard-DoL-JMnL.js";
var R = d(),
  z = f();
function B(e) {
  let t = [];
  for (let n = 0; n < e.length; n += 2)
    t.push({ number: n / 2 + 1, first: e[n], second: e[n + 1] ?? null });
  return t;
}
function te({ history: e, seatNames: t, review: n }) {
  let [r, i] = (0, R.useState)(!1),
    a = B(e),
    o = n?.ply ?? e.length,
    s = (e, t) =>
      n
        ? (0, z.jsx)(`button`, {
            type: `button`,
            className: `duel-move-pick`,
            "aria-current": e === o || void 0,
            onClick: () => {
              (n.show(e), i(!1));
            },
            children: t,
          })
        : t;
  return (0, z.jsxs)(z.Fragment, {
    children: [
      (0, z.jsx)(`button`, {
        type: `button`,
        className: `duel-move-strip`,
        "aria-label": e.length ? `Các nước đã đi, ${e.length} nước` : `Các nước đã đi`,
        "aria-haspopup": `dialog`,
        onClick: () => i(!0),
        children:
          e.length === 0
            ? (0, z.jsx)(`span`, {
                className: `duel-move-strip-empty`,
                children: `Chưa có nước đi`,
              })
            : (0, z.jsx)(`span`, {
                className: `duel-move-strip-moves`,
                children: a.map((t) =>
                  (0, z.jsxs)(
                    `span`,
                    {
                      className: `duel-move-strip-pair`,
                      children: [
                        (0, z.jsxs)(`span`, {
                          className: `duel-move-strip-number`,
                          children: [t.number, `.`],
                        }),
                        (0, z.jsx)(`span`, {
                          "data-last":
                            (t.second === null && t.number * 2 - 1 === e.length) || void 0,
                          children: t.first,
                        }),
                        t.second !== null &&
                          (0, z.jsx)(`span`, {
                            "data-last": t.number * 2 === e.length || void 0,
                            children: t.second,
                          }),
                      ],
                    },
                    t.number,
                  ),
                ),
              }),
      }),
      (0, z.jsx)(h, {
        open: r,
        onClose: () => i(!1),
        label: `Các nước đã đi`,
        title: `Các nước đã đi`,
        children:
          a.length === 0
            ? (0, z.jsx)(`p`, {
                className: `duel-move-list-empty`,
                children: `Ván này chưa có nước đi nào.`,
              })
            : (0, z.jsxs)(`table`, {
                className: `duel-move-list`,
                children: [
                  (0, z.jsx)(`thead`, {
                    children: (0, z.jsxs)(`tr`, {
                      children: [
                        (0, z.jsx)(`th`, { scope: `col`, children: `#` }),
                        (0, z.jsx)(`th`, { scope: `col`, children: t[0] }),
                        (0, z.jsx)(`th`, { scope: `col`, children: t[1] }),
                      ],
                    }),
                  }),
                  (0, z.jsx)(`tbody`, {
                    children: a.map((e) =>
                      (0, z.jsxs)(
                        `tr`,
                        {
                          children: [
                            (0, z.jsx)(`th`, { scope: `row`, children: e.number }),
                            (0, z.jsx)(`td`, { children: s(e.number * 2 - 1, e.first) }),
                            (0, z.jsx)(`td`, {
                              children: e.second !== null && s(e.number * 2, e.second),
                            }),
                          ],
                        },
                        e.number,
                      ),
                    ),
                  }),
                ],
              }),
      }),
    ],
  });
}
function ne({ history: e, seatNames: t, review: n, lines: r = !1, seatColors: i }) {
  let a = B(e),
    o = (0, R.useRef)(null),
    s = n?.ply ?? e.length;
  (0, R.useEffect)(() => {
    let e = o.current;
    if (!e) return;
    let t = e.querySelector(`[aria-current]`);
    n?.ply != null && t ? t.scrollIntoView({ block: `nearest` }) : (e.scrollTop = e.scrollHeight);
  }, [e.length, n?.ply]);
  let c = (t, r) =>
    n
      ? (0, z.jsx)(`button`, {
          type: `button`,
          className: `duel-move-pick`,
          "aria-current": t === s || void 0,
          onClick: () => n.show(t),
          children: r,
        })
      : (0, z.jsx)(`span`, { "data-last": t === e.length || void 0, children: r });
  return (0, z.jsxs)(`section`, {
    className: `duel-move-panel`,
    "aria-label": `Các nước đã đi`,
    children: [
      r
        ? (0, z.jsxs)(`div`, {
            className: `duel-move-panel-head duel-move-panel-head--lines`,
            "aria-hidden": `true`,
            children: [
              (0, z.jsx)(`span`, { children: `#` }),
              (0, z.jsx)(`span`, { children: `Nước đi` }),
            ],
          })
        : (0, z.jsxs)(`div`, {
            className: `duel-move-panel-head`,
            "aria-hidden": `true`,
            children: [
              (0, z.jsx)(`span`, { children: `#` }),
              (0, z.jsx)(`span`, { children: t[0] }),
              (0, z.jsx)(`span`, { children: t[1] }),
            ],
          }),
      (0, z.jsx)(`div`, {
        className: `duel-move-panel-rows`,
        ref: o,
        children:
          a.length === 0
            ? (0, z.jsx)(`p`, { className: `duel-move-panel-empty`, children: `Chưa có nước đi` })
            : r
              ? e.map((e, n) =>
                  (0, z.jsxs)(
                    `div`,
                    {
                      className: `duel-move-panel-row duel-move-panel-row--line`,
                      children: [
                        (0, z.jsx)(`span`, {
                          className: `duel-move-panel-number`,
                          children: n % 2 == 0 ? `${n / 2 + 1}.` : ``,
                        }),
                        (0, z.jsx)(`span`, {
                          className: `duel-move-panel-side`,
                          style: {
                            background: `var(--duel-move-mark-${n % 2}, ${i?.[n % 2] ?? `currentColor`})`,
                          },
                          title: t[n % 2],
                          "aria-label": t[n % 2],
                        }),
                        c(n + 1, e),
                      ],
                    },
                    n,
                  ),
                )
              : a.map((e) =>
                  (0, z.jsxs)(
                    `div`,
                    {
                      className: `duel-move-panel-row`,
                      children: [
                        (0, z.jsxs)(`span`, {
                          className: `duel-move-panel-number`,
                          children: [e.number, `.`],
                        }),
                        c(e.number * 2 - 1, e.first),
                        e.second === null ? (0, z.jsx)(`span`, {}) : c(e.number * 2, e.second),
                      ],
                    },
                    e.number,
                  ),
                ),
      }),
      n &&
        e.length > 0 &&
        (0, z.jsxs)(`div`, {
          className: `duel-move-panel-nav`,
          children: [
            (0, z.jsx)(`button`, {
              type: `button`,
              "aria-label": `Về đầu ván`,
              disabled: s === 0,
              onClick: () => n.show(0),
              children: `«`,
            }),
            (0, z.jsx)(`button`, {
              type: `button`,
              "aria-label": `Nước trước`,
              disabled: s === 0,
              onClick: () => n.show(s - 1),
              children: `‹`,
            }),
            (0, z.jsx)(`button`, {
              type: `button`,
              "aria-label": `Nước sau`,
              disabled: n.ply === null,
              onClick: () => n.show(s + 1),
              children: `›`,
            }),
            (0, z.jsx)(`button`, {
              type: `button`,
              "aria-label": `Về nước mới nhất`,
              disabled: n.ply === null,
              onClick: () => n.show(null),
              children: `»`,
            }),
          ],
        }),
    ],
  });
}
var V = 1800;
function H({
  className: e,
  board: t,
  boardAspect: r = 1,
  boardPixelStep: a,
  children: o,
  lean: c,
  history: u,
  review: d,
  moveLines: f,
  ...p
}) {
  let h = b(),
    [g] = (0, R.useState)(m),
    _ = g && u !== void 0,
    v = !!c && !_ && u !== void 0,
    y = h || !!c,
    [x, S, C] = U(),
    [w, E] = (0, R.useState)(null),
    k = G(w, C, r, a),
    A = n(p.session.chat.messages),
    j = D(p.session, { delayMs: c?.resultId == null ? 0 : V }),
    M = c && j.showResult ? c.result : null,
    N = c?.onPeekChange;
  (0, R.useEffect)(() => N?.(j.peeking), [N, j.peeking]);
  let P = !!c && (j.showLobby || (j.showResult && !c?.result)),
    F = P || M !== null,
    I = c?.onLobbyChange;
  (0, R.useEffect)(() => I?.(P), [I, P]);
  let L = O(p.session.players, p.session.matchStatus),
    B = (0, R.useMemo)(() => ee(p.session), [p.session]),
    H = {
      ...p,
      session: P ? p.session : B,
      bubbles: P ? null : A,
      lean: !!c,
      awaySeconds: L,
      inLobby: P,
    };
  return (0, z.jsxs)(`div`, {
    ref: E,
    className: `duel-layout ${e}${c ? ` duel-layout--lean` : ``}${v ? ` duel-layout--panel` : ``}${_ ? ` duel-layout--strip` : ``}${F ? ` is-lobby` : ``}`,
    style: {
      "--duel-board-aspect": r,
      ...(S ? { "--duel-board-w": `${S}px` } : {}),
      ...(C ? { "--duel-area-h": `${C}px` } : {}),
      ...(k ? { "--duel-board-col": `${k}px` } : {}),
    },
    children: [
      _ &&
        (0, z.jsx)(te, {
          history: u,
          review: d,
          seatNames: [p.seatInfo[p.seats[0]].name, p.seatInfo[p.seats[1]].name],
        }),
      (0, z.jsx)(J, { ...H, part: y ? `top` : `full` }),
      (0, z.jsxs)(`div`, {
        className: `duel-board-area`,
        ref: x,
        children: [
          t,
          d?.ply != null &&
            u &&
            (0, z.jsxs)(`div`, {
              className: `duel-review-bar`,
              role: `status`,
              children: [
                (0, z.jsxs)(`span`, { children: [`Đang xem nước `, d.ply, `/`, u.length] }),
                (0, z.jsx)(`button`, {
                  type: `button`,
                  onClick: () => d.show(null),
                  children: `Về ván đang chơi`,
                }),
              ],
            }),
          M &&
            (0, z.jsx)(i, {
              result: M,
              onNext: j.dismissResult,
              onFindMatch: p.session.ranked ? c?.onFindMatch : void 0,
              onViewBoard: j.peek,
            }),
          P &&
            (0, z.jsx)(T, {
              session: p.session,
              bubbles: A,
              ...(c?.onFindMatch ? { onFindMatch: c.onFindMatch } : {}),
            }),
        ],
      }),
      y && (0, z.jsx)(J, { ...H, part: `bottom` }),
      v &&
        u &&
        (0, z.jsx)(ne, {
          history: u,
          review: d,
          lines: f,
          seatColors: [p.seatInfo[p.seats[0]].color, p.seatInfo[p.seats[1]].color],
          seatNames: [p.seatInfo[p.seats[0]].name, p.seatInfo[p.seats[1]].name],
        }),
      (0, z.jsx)(l, {
        flow: !0,
        edge: !0,
        className: `duel-dock`,
        children: p.session.isSpectator
          ? (0, z.jsx)(s, {
              session: p.session,
              onShowResult: c?.result && j.peeking ? j.showResultAgain : null,
            })
          : (0, z.jsx)(X, {
              session: p.session,
              lean: !!c,
              onShowResult: c?.result && j.peeking ? j.showResultAgain : null,
            }),
      }),
      o,
    ],
  });
}
function U() {
  let [e, t] = (0, R.useState)(null),
    [n, r] = (0, R.useState)(null),
    [i, a] = (0, R.useState)(null);
  return (
    (0, R.useEffect)(() => {
      if (!e) return;
      let t = null,
        n = () => {
          let n = t?.getBoundingClientRect().width ?? 0;
          r(n > 0 ? Math.round(n) : null);
          let i = e.getBoundingClientRect().height;
          a(i > 0 ? Math.round(i) : null);
        },
        i = new ResizeObserver(n);
      i.observe(e);
      let o = () => {
          let r = e.querySelector(`.duel-board canvas`);
          r !== t && (t && i.unobserve(t), (t = r), t && i.observe(t), n());
        },
        s = new MutationObserver(o);
      return (
        s.observe(e, { childList: !0, subtree: !0 }),
        o(),
        () => {
          (s.disconnect(), i.disconnect());
        }
      );
    }, [e]),
    [t, n, i]
  );
}
var W = 0.75;
function G(e, t, n, r) {
  let [i, a] = (0, R.useState)(null);
  return (
    (0, R.useEffect)(() => {
      if (!e || !t || !r) return;
      let i = () => {
        let i = getComputedStyle(e),
          o = parseFloat(i.getPropertyValue(`--duel-side-w`)),
          s = parseFloat(i.getPropertyValue(`--duel-side-gap`));
        if (!Number.isFinite(o) || !Number.isFinite(s)) return a(null);
        let c = e.clientWidth - parseFloat(i.paddingLeft) - parseFloat(i.paddingRight),
          l = Math.min(t * n, c - o - s),
          u = window.devicePixelRatio || 1,
          d = (Math.floor((l * u) / r) * r) / u;
        a(d >= l * W ? d : null);
      };
      i();
      let o = new ResizeObserver(i);
      return (o.observe(e), () => o.disconnect());
    }, [e, t, n, r]),
    i
  );
}
var K = 3e4;
function q(e) {
  let t = Math.ceil(e / 1e3);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`;
}
function J({
  session: e,
  seats: n,
  seatInfo: r,
  captures: i,
  part: a,
  bubbles: o,
  lean: s,
  awaySeconds: c,
  inLobby: l,
}) {
  let d = e.matchStatus === `playing`,
    f = (e.matchStatus === `won` || e.matchStatus === `draw`) && !l,
    m = t(),
    h = (t, n) => {
      let a = e.players.find((e) => e.seat === t) ?? null,
        l = e.clockMs[t],
        p = e.timeLimitMinutes > 0 && (d || f),
        h = r[t];
      return (0, z.jsx)(L, {
        side: h.name,
        color: h.color,
        player: a,
        isYou: a?.sessionId === e.sessionId,
        isHost: a?.sessionId === e.ownerSessionId,
        active: d && e.currentPlayer === t,
        showReady: !d && !s,
        rating: a?.rating ? u(a.rating, a.rated ?? !0) : null,
        tag: a?.username || null,
        captured: i?.[t] ?? null,
        clock: p ? { text: q(l), urgent: d && l < K } : null,
        align: n,
        bubble: a ? (o?.[a.sessionId] ?? null) : null,
        awaySeconds: a ? (c[a.sessionId] ?? null) : null,
        lean: s,
        onOpen: a ? m(a) : null,
      });
    },
    [g, _] = n,
    v = e.mySeat ?? p(e, n),
    y = v === g ? _ : g;
  return a === `bottom`
    ? (0, z.jsx)(`div`, {
        className: `duel-hud duel-hud--bottom${s ? ` duel-hud--lean` : ``}`,
        children: h(v, `start`),
      })
    : (0, z.jsxs)(`div`, {
        className: `duel-hud duel-hud--${a}${s ? ` duel-hud--lean` : ``}`,
        children: [
          h(a === `full` ? g : y, `start`),
          a === `full` &&
            !s &&
            (0, z.jsx)(`div`, {
              className: `duel-hud-turn`,
              "data-mine": (d && e.mySeat === e.currentPlayer) || void 0,
              children: (0, z.jsx)(Y, { session: e }),
            }),
          a === `full` && h(_, `end`),
        ],
      });
}
function Y({ session: e, inline: t = !1 }) {
  let n = e.matchStatus === `playing`,
    r = x(e.matchStartedAt, n),
    i = S(e.matchStatus === `waiting` ? 0 : r);
  return (0, z.jsxs)(`span`, {
    className: `duel-match-time${t ? ` duel-match-time--inline` : ``}`,
    children: [
      (0, z.jsx)(`span`, { className: `duel-hud-total-label`, children: `Thời gian` }),
      (0, z.jsx)(`span`, {
        className: `duel-hud-total`,
        "aria-label": `Thời gian ván ${i}`,
        children: i,
      }),
    ],
  });
}
function X({ session: e, lean: t, onShowResult: n }) {
  let r = e.matchStatus === `playing`,
    i = t && !n && (!r || e.mySeat === null);
  return (0, z.jsx)(`div`, {
    className: `duel-action-bar`,
    "data-empty": i || void 0,
    children: r
      ? (0, z.jsx)(re, { session: e, lean: t })
      : n
        ? (0, z.jsx)(a, { className: `btn btn--primary game-btn`, onClick: n })
        : !t && (0, z.jsx)(ie, { session: e }),
  });
}
function re({ session: e, lean: t }) {
  let [n, r] = (0, R.useState)(!1),
    i = b(),
    a = e.mySeat !== null,
    o = e.drawOffer !== null && e.drawOffer !== e.mySeat,
    s = a
      ? o
        ? `Đối thủ xin cầu hòa.`
        : e.drawOffer
          ? `Đã gửi lời cầu hòa.`
          : null
      : `Đang xem ván đấu.`;
  return (0, z.jsxs)(z.Fragment, {
    children: [
      !t &&
        (0, z.jsx)(`div`, {
          className: `duel-action-text`,
          children: s
            ? (0, z.jsx)(`p`, { className: `duel-action-status`, role: `status`, children: s })
            : i && (0, z.jsx)(Y, { session: e, inline: !0 }),
        }),
      a &&
        (0, z.jsx)(`div`, {
          className: `duel-action-buttons`,
          children: o
            ? (0, z.jsxs)(z.Fragment, {
                children: [
                  (0, z.jsx)(`button`, {
                    type: `button`,
                    className: `btn game-btn`,
                    onClick: () => e.respondDraw(!1),
                    children: `Từ chối`,
                  }),
                  (0, z.jsx)(`button`, {
                    type: `button`,
                    className: `btn btn--primary game-btn`,
                    "data-cue": !0,
                    onClick: () => e.respondDraw(!0),
                    children: `Đồng ý hòa`,
                  }),
                ],
              })
            : (0, z.jsxs)(z.Fragment, {
                children: [
                  !e.drawOffer &&
                    (0, z.jsx)(`button`, {
                      type: `button`,
                      className: `btn game-btn`,
                      onClick: e.offerDraw,
                      children: `Cầu hòa`,
                    }),
                  (0, z.jsx)(`button`, {
                    type: `button`,
                    className: `btn btn--danger game-btn`,
                    onClick: () => r(!0),
                    children: `Đầu hàng`,
                  }),
                ],
              }),
        }),
      (0, z.jsx)(g, {
        open: n,
        message: `Bạn có chắc muốn đầu hàng ván này?`,
        cancelLabel: `Chơi tiếp`,
        confirmLabel: `Đầu hàng`,
        tone: `danger`,
        onCancel: () => r(!1),
        onConfirm: () => {
          (r(!1), e.resign());
        },
      }),
    ],
  });
}
function ie({ session: t }) {
  let { minimumPlayers: n } = e[t.gameId],
    i = r({
      players: t.players,
      minimumPlayers: n,
      sessionId: t.sessionId,
      ownerSessionId: t.ownerSessionId,
    }),
    a = t.matchStatus === `won` || t.matchStatus === `draw`,
    s = o(i, n),
    l = (0, R.useRef)(null);
  return (0, z.jsxs)(z.Fragment, {
    children: [
      (0, z.jsx)(`div`, {
        className: `duel-action-text`,
        children: (0, z.jsx)(c, {
          roomId: t.roomId,
          cue: s === `invite`,
          gameTitle: e[t.gameId].title,
        }),
      }),
      i.isOwner
        ? (0, z.jsx)(C, {
            readiness: i,
            className: `btn btn--primary game-btn`,
            cue: s === `start`,
            buttonRef: l,
            onStart: t.startMatch,
            onChat: t.chat.send,
            children:
              i.playerCount < n ? `Chờ ${n - i.playerCount} người` : a ? `Ván mới` : `Bắt đầu`,
          })
        : (0, z.jsx)(`button`, {
            ref: l,
            type: `button`,
            className: `btn game-btn${i.isReady ? `` : ` btn--primary`}`,
            "data-cue": s === `ready` || void 0,
            "data-sfx": `none`,
            onClick: () => t.setReady(!i.isReady),
            children: i.isReady ? `Hủy` : `Sẵn sàng`,
          }),
      (0, z.jsx)(w, { secondsLeft: t.hostStartLeft, anchor: l, isHost: i.isOwner }),
    ],
  });
}
function ae(e) {
  let [t, n] = (0, R.useState)(null),
    [r, i] = (0, R.useState)(e);
  return (
    r !== e && (i(e), n(null)),
    {
      ply: t,
      show: (0, R.useCallback)((t) => n(t === null || t >= e ? null : Math.max(0, t)), [e]),
    }
  );
}
function oe(e, t, n) {
  let r = 0;
  for (let n = 0; n < t.length; n++) e[n] !== t[n] && r++;
  return r > 0 && r <= 4 && !!e[n] && !t[n];
}
var se = class {
    images = new Map();
    sliding = new Set();
    scene;
    stage;
    options;
    constructor(e, t, n) {
      ((this.scene = e), (this.stage = t), (this.options = n));
    }
    get(e) {
      return this.images.get(e);
    }
    forEach(e) {
      this.images.forEach(e);
    }
    isSliding(e) {
      return this.sliding.has(e);
    }
    sync(e, t, n) {
      let { scene: r, options: i } = this,
        a = i.scale,
        o = t ? (e[t.to] ?? ``).charAt(0) : ``,
        s = [],
        c = t ? this.images.get(t.to) : void 0,
        l = c !== void 0 && o !== `` && c.texture.key.charAt(0) !== o,
        u = (e, n) => {
          let r = e.texture.key.charAt(0);
          o && r !== o && n !== t?.from ? s.push(e) : e.destroy();
        };
      for (let o = 0; o < e.length; o++) {
        let s = e[o] ?? ``,
          c = this.images.get(o);
        if (!s || !r.textures.exists(s)) {
          (c && u(c, o), this.images.delete(o));
          continue;
        }
        let [d, f] = i.center(o);
        if (c?.texture.key === s) {
          this.sliding.has(c) || c.setPosition(d, f);
          continue;
        }
        c && u(c, o);
        let p = r.add.image(d, f, s).setScale(a);
        if ((this.images.set(o, p), t?.dropped && o === t.to && !n)) {
          k(r, this.stage, p, a, l);
          continue;
        }
        if (t && o === t.to && !n) {
          let [e, n] = i.center(t.from);
          (p.setPosition(e, n).setDepth(3),
            this.sliding.add(p),
            r.tweens.add({
              targets: p,
              x: d,
              y: f,
              duration: i.slideMs,
              ease: `Quad.easeOut`,
              onComplete: () => {
                (this.sliding.delete(p), p.setDepth(0), p.active && k(r, this.stage, p, a, l));
              },
            }));
          continue;
        }
        (p.setAlpha(0).setScale(a * 0.7),
          r.tweens.add({ targets: p, alpha: 1, scale: a, duration: 120, ease: `Back.easeOut` }));
      }
      if (s.length === 0) return;
      if (n || !t) {
        s.forEach((e) => e.destroy());
        return;
      }
      let [d, f] = i.center(t.from),
        [p, m] = i.center(t.to),
        h = Math.hypot(p - d, m - f) || 1,
        g = { x: (p - d) / h, y: (m - f) / h },
        _ = t.dropped ? 0 : i.slideMs - 20;
      for (let e of s) A(r, this.stage, e, g, _, i.captureFlash);
    }
  },
  Z = { threshold: 6, grow: 0.14, maxTilt: 14, tiltPerPx: 1.2, returnMs: 140, waitMs: 1500 },
  ce = class {
    press = null;
    pending = null;
    scene;
    stage;
    options;
    constructor(e, t, n) {
      ((this.scene = e), (this.stage = t), (this.options = n));
      let r = e.input;
      (r.on(`pointermove`, (e) => this.move(e)),
        r.on(`pointerup`, (e) => this.release(e)),
        r.on(`pointerupoutside`, (e) => this.release(e)));
    }
    down(e) {
      let t = this.options.cellAt(e.worldX, e.worldY);
      if (!t) return;
      let n = this.options.draggable(t);
      if (!n || this.pending) {
        this.options.tap(t);
        return;
      }
      let r = this.options.isSelected(t);
      (r || this.options.tap(t),
        (this.press = {
          cell: t,
          image: n,
          wasSelected: r,
          x: e.worldX,
          y: e.worldY,
          dragging: !1,
          lastX: e.worldX,
        }));
    }
    holds(e) {
      return (this.press?.dragging === !0 && this.press.image === e) || this.pending?.image === e;
    }
    takeDrop(e) {
      let t = this.pending;
      return t
        ? (t.timer.remove(),
          (this.pending = null),
          e !== null && e.from === t.from && e.to === t.to)
        : !1;
    }
    move(e) {
      let t = this.press;
      if (!t || !e.isDown) return;
      if (!t.image.active) {
        this.press = null;
        return;
      }
      let { worldX: n, worldY: r } = e;
      if (!t.dragging) {
        if (Math.hypot(n - t.x, r - t.y) < Z.threshold * this.stage.unit) return;
        ((t.dragging = !0),
          this.options.onPickUp?.(t.image),
          this.scene.tweens.killTweensOf(t.image),
          t.image.setDepth(5).setScale(this.options.scale * (1 + Z.grow)));
      }
      let i = t.image;
      i.setPosition(Math.round(n), Math.round(r - i.displayHeight * 0.3));
      let a = E.Math.Clamp(((n - t.lastX) * Z.tiltPerPx) / this.stage.unit, -Z.maxTilt, Z.maxTilt);
      (i.setAngle(i.angle * 0.6 + a * 0.4), (t.lastX = n));
    }
    release(e) {
      let t = this.press;
      if (!t) return;
      if (((this.press = null), !t.dragging)) {
        t.wasSelected && this.options.tap(t.cell);
        return;
      }
      let n = t.image;
      if (!n.active) return;
      n.setAngle(0).setScale(this.options.scale).setDepth(3);
      let r = this.options.cellAt(e.worldX, e.worldY);
      if (r && r !== t.cell && this.options.canDrop(t.cell, r)) {
        n.setPosition(...this.options.rest(r));
        let e = this.scene.time.delayedCall(Z.waitMs, () => {
          this.pending?.image === n && ((this.pending = null), this.goHome(n, t.cell));
        });
        ((this.pending = { image: n, from: t.cell, to: r, timer: e }),
          this.options.dropped?.(),
          this.options.tap(r));
        return;
      }
      (this.goHome(n, t.cell), r && r !== t.cell && this.options.tap(r));
    }
    goHome(e, t) {
      if (!e.active) return;
      let [n, r] = this.options.rest(t);
      this.scene.tweens.add({
        targets: e,
        x: n,
        y: r,
        duration: Z.returnMs,
        ease: `Quad.easeOut`,
        onComplete: () => e.setDepth(0),
      });
    }
  },
  le = `/assets/piece-move-To8Cjwn-.mp3`,
  ue = M((e, t, n, r) => {
    (P(e, t, n, r, {
      at: 0,
      length: 0.035,
      level: 0.12,
      filter: `bandpass`,
      freq: 2600,
      q: 1.2,
      attack: 0.008,
    }),
      I(e, t, n, r, 0.012, 820, 640, 0.05, 0.22),
      P(e, t, n, r, { at: 0.012, length: 0.012, level: 0.3, filter: `highpass`, freq: 3800 }));
  }),
  de = M((e, t, n, r) => {
    (I(e, t, n, r, 0, 420, 300, 0.06, 0.26),
      P(e, t, n, r, { at: 0, length: 0.016, level: 0.18, filter: `bandpass`, freq: 1500, q: 1.5 }));
  }),
  Q = {
    move: le,
    capture: M((e, t, n, r) => {
      (P(e, t, n, r, { at: 0, length: 0.03, level: 0.6, filter: `bandpass`, freq: 1900, q: 2 }),
        I(e, t, n, r, 0, 320, 120, 0.12, 0.55),
        I(e, t, n, r, 0.005, 130, 60, 0.2, 0.35),
        P(e, t, n, r, {
          at: 0.035,
          length: 0.02,
          level: 0.25,
          filter: `bandpass`,
          freq: 2700,
          q: 2.5,
        }));
    }),
    check: F((e, t, n, r) => {
      (P(e, t, n, r, { at: 0, length: 0.025, level: 0.45, filter: `bandpass`, freq: 1400, q: 1.6 }),
        I(e, t, n, r, 0, 180, 80, 0.3, 0.6),
        N(e, t, n, r, 0.01, 392, 0.7, 0.16));
    }),
    select: ue,
    deselect: de,
    turn: j,
    win: _.win,
    lose: _.lose,
    draw: _.draw,
  },
  $ = 0.13,
  fe = 0.2,
  pe = 0.7,
  me = 2e3;
function he() {
  let e = (0, R.useRef)(0);
  return {
    onPieceDropped: (0, R.useCallback)(() => {
      e.current = Date.now();
    }, []),
    takeDropped: (0, R.useCallback)(() => {
      let t = Date.now() - e.current < me;
      return ((e.current = 0), t);
    }, []),
  };
}
function ge(e, t = Q) {
  let n = v(t),
    r = (0, R.useCallback)(
      (e, t) => {
        (n(e, t), e === `select` && m() && y(`select`));
      },
      [n],
    ),
    {
      roomId: i,
      synced: a,
      moves: o,
      captures: s,
      matchStatus: c,
      mySeat: l,
      winner: u,
      currentPlayer: d,
      inCheck: f = !1,
      takeDropped: p,
    } = e,
    h = (0, R.useRef)(null);
  (0, R.useEffect)(() => {
    if (!a) {
      h.current = null;
      return;
    }
    let e = h.current;
    if (((h.current = { roomId: i, moves: o, captures: s }), e && e.roomId === i && o > e.moves)) {
      n(`move`, { volume: 0.8, pitchJitter: 0.04 });
      let t = s > e.captures,
        r = p?.() ?? !1;
      (t && n(`capture`, { volume: 0.7, pitchJitter: 0.05, delay: r ? 0 : $ }),
        f && n(`check`, { volume: 0.6, delay: (r ? 0 : $) + fe }),
        m() && y(t ? `heavy` : `place`));
    }
  }, [s, o, n, i, a, f, p]);
  let g = c === `won` || c === `draw`,
    _ = (0, R.useRef)(c === `playing`);
  (0, R.useEffect)(() => {
    let e = _.current && g && a;
    if (((_.current = c === `playing`), !e)) return;
    let t = u ? (!l || u === l ? `win` : `lose`) : `draw`;
    (n(t, { volume: 0.5, delay: 0.65 }), m() && t !== `draw` && y(t === `win` ? `win` : `loss`));
  }, [g, n, c, l, u, a]);
  let b = a && c === `playing` && l !== null && d === l,
    x = (0, R.useRef)(b);
  return (
    (0, R.useEffect)(() => {
      (b && !x.current && n(`turn`, { volume: 0.6, delay: pe, category: `game` }), (x.current = b));
    }, [b, n]),
    r
  );
}
export { oe as a, se as i, ge as n, ae as o, ce as r, H as s, he as t };
