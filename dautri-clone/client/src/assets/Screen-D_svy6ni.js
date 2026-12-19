const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/unoFloorPatch-BrdZdgzQ.js", "assets/dist-BHXiPZMe.js"]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-hePW80VL.js";
import { t } from "./preload-helper-BZ1Pz5am.js";
import {
  B as n,
  Bs as r,
  Hs as i,
  Js as a,
  Ls as o,
  Rs as s,
  Us as c,
  V as l,
  Vs as u,
  Xs as d,
  Ys as f,
  Zs as p,
  qs as m,
  zs as h,
} from "./dist-BHXiPZMe.js";
import { G as g, J as _, K as v, U as y, W as b, en as x, q as S } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as C,
  T as w,
  i as T,
  n as E,
  r as D,
  t as O,
  w as ee,
} from "./useGameSession-BmMjMxGP.js";
import { t as k } from "./react-Cvdyeg_0.js";
import { t as A } from "./jsx-runtime-NZYk81nU.js";
import { n as te } from "./artPacks-D-YXwl1A.js";
import { t as j } from "./matchResult-htm9Q0XS.js";
import { b as M } from "./daoChinhArt-BWktG53T.js";
import { t as ne } from "./native-D6ze-CHf.js";
import { n as re } from "./Modal-D1yP-8ds.js";
import { at as N, en as P, q as ie, tn as ae, tt as oe } from "./index-CZ_B3WAM.js";
import { t as se } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as F } from "./phaser.esm-CTbIuaw5.js";
import { t as ce } from "./PhaserCanvas-Kxp5X29a.js";
import { t as le } from "./useOverlayInsets-K-HKllx1.js";
import { t as ue } from "./useResultPanel-DC9PQ5a_.js";
import { t as I } from "./TableSeatCard-0CEO3fIC.js";
import { r as de } from "./useAwaySeconds-BYcLI_30.js";
import { t as fe } from "./fonts-CL3vIUaA.js";
import { i as pe, r as me } from "./boardFx-BKhpmnDw.js";
import { t as L } from "./tableSeat-BybRhx9h.js";
import { t as he } from "./turnSound-DQ8asRmF.js";
import { t as ge } from "./useCountdownTicks-wUqv8bi8.js";
import { n as R, u as _e } from "./synthKit-BOeSF1tX.js";
/* empty css                    */ import { t as ve } from "./finishedMatch-RHCyBnOf.js";
import { t as ye } from "./musicLoop-DlZhHqWx.js";
import { n as be, t as xe } from "./bot-remove-Ck0P3hOJ.js";
import { t as Se } from "./SeatMenu-t-WeDp9k.js";
var z = k();
function Ce({ isMyTurn: e, top: t, hand: n, pendingDraw: r, drew: i, noActionFinish: a }) {
  if (!e || !t) return { playableIds: new Set(), finishBlocked: !1 };
  let o = d(n, t, r, a);
  i && (o = o.filter((e) => e.id === n.at(-1)?.id));
  let s = !i && a && f(n) && d(n, t, r).length > 0;
  return { playableIds: new Set(o.map((e) => e.id)), finishBlocked: s };
}
function B(e) {
  return `Không thể về đích bằng lá chức năng hay đổi màu: ${e > 0 ? `hãy nhận +${e} lá` : `hãy rút bài`}.`;
}
function V(e) {
  let t = e.players
      .filter((e) => e.seat && i.includes(e.seat))
      .map((t) => {
        let n = e.state?.players?.[t.sessionId];
        return {
          seat: t.seat,
          name: t.name,
          player: t,
          bot: !1,
          cardCount: n?.cardCount ?? 0,
          score: n?.score ?? 0,
          revealed: Array.from(n?.revealed ?? [], (e) => ({
            id: e.id,
            color: e.color || null,
            value: e.value,
          })),
        };
      }),
    n = new Set(t.map((e) => e.seat)),
    r = e.botSeats
      .filter((e) => !n.has(e.seat))
      .map((e) => ({ ...e, player: null, bot: !0, revealed: [...e.revealed] }));
  return [...t, ...r].sort((e, t) => Number(e.seat) - Number(t.seat));
}
function we(e) {
  let t = V(e),
    n = t.findIndex((t) => t.player?.sessionId === e.sessionId),
    r = t.length
      ? M(
          e,
          t.map((e) => e.seat),
        )
      : null,
    i = Math.max(0, n >= 0 ? n : t.findIndex((e) => e.seat === r));
  return [...t.slice(i), ...t.slice(0, i)].map((t) => ({
    seat: t.seat,
    name: t.name,
    cardCount: t.cardCount,
    revealed: t.revealed,
    isMe: !!t.player && t.player?.sessionId === e.sessionId,
    isTurn: e.matchStatus === `playing` && t.seat === e.state?.currentPlayer,
    exposed: e.exposed === t.seat,
    left: t.player?.left === !0,
  }));
}
function Te(e) {
  return e
    ? e.revealed.length
      ? e.revealed.map((e) => ({ card: e }))
      : Array.from({ length: e.cardCount }, (e, t) => ({
          card: { id: -1 - t, color: null, value: `0` },
        }))
    : [];
}
function Ee(e) {
  let t = e.event;
  if (!t) return null;
  let n = (t) =>
    t === e.mySeat
      ? `Bạn`
      : (e.players.find((e) => e.seat === t)?.name ??
        e.botSeats.find((e) => e.seat === t)?.name ??
        `Ghế ${t}`);
  switch (t.kind) {
    case `skip`:
      return `${n(t.seat)} cấm ${n(t.target)}: mất lượt`;
    case `reverse`:
      return t.target
        ? `${n(t.seat)} đảo chiều: ${n(t.target)} mất lượt`
        : `${n(t.seat)} đảo chiều`;
    case `draw`:
      return t.seat === t.target
        ? `${n(t.target)} nhận ${t.count} lá, mất lượt`
        : `${n(t.target)} rút ${t.count} lá, mất lượt`;
    case `color`:
      return `${n(t.seat)} đổi sang ${t.color ? h[t.color] : `màu mới`}`;
    case `caught`:
      return `${n(t.seat)} bắt ${n(t.target)} quên hô Chót: +${t.count} lá`;
    default:
      return null;
  }
}
var De = (e) => e !== `` && !/^\d$/.test(e);
function Oe(e, t, n) {
  return !e || n || !t || t !== e.color
    ? null
    : e.card.value === `wild` || e.card.value === `wild4`
      ? t
      : null;
}
var ke = (e, t, n) => !!(e && t && n.some((t) => t.id === e.id)),
  H = A();
function Ae({ session: e, playPicked: t = null, onDraw: n = e.draw, busy: r = !1 }) {
  let { isMyTurn: i, drew: a, hand: o, playableIds: s, exposed: c, mySeat: l, pendingDraw: u } = e,
    d = i && !a,
    f = i && a && s.size > 0,
    p = (i && o.length === 2 && s.size > 0) || (c !== null && c === l),
    m = c && c !== l && l ? e.players.find((e) => e.seat === c) : null,
    h = e.feedback,
    g = e.finishBlocked && !h,
    _ = !t && !d && !f && !p && !m && !h && !g,
    v = (0, z.useRef)(null),
    y = (0, z.useRef)(null),
    b = !!t?.ready,
    x = (0, z.useRef)(!1);
  return (
    (0, z.useEffect)(() => {
      if (b || !x.current) return;
      x.current = !1;
      let e = document.activeElement;
      (e && e !== document.body && e !== y.current) ||
        (
          [...(v.current?.querySelectorAll(`button`) ?? [])].find((e) => !e.disabled) ?? v.current
        )?.focus();
    }, [b]),
    (0, H.jsxs)(`div`, {
      ref: v,
      className: `uno-action-bar`,
      "data-empty": _ || void 0,
      tabIndex: -1,
      children: [
        h && (0, H.jsx)(`p`, { className: `uno-action-error`, role: `alert`, children: h }),
        g && (0, H.jsx)(`p`, { className: `uno-action-hint`, role: `status`, children: B(u) }),
        d &&
          (0, H.jsx)(`button`, {
            type: `button`,
            className: `btn game-btn${u ? ` uno-take` : ``}`,
            disabled: r,
            onClick: n,
            children: u ? `Nhận +${u} lá` : `Rút bài`,
          }),
        f &&
          (0, H.jsx)(`button`, {
            type: `button`,
            className: `btn game-btn`,
            onClick: e.pass,
            children: `Bỏ lượt`,
          }),
        p &&
          (0, H.jsx)(`button`, {
            type: `button`,
            className: `btn btn--primary game-btn uno-call`,
            onClick: e.callUno,
            children: `Chót!`,
          }),
        m &&
          (0, H.jsx)(`button`, {
            type: `button`,
            className: `btn btn--primary game-btn uno-catch`,
            onClick: () => e.catchUno(c),
            children: (0, H.jsxs)(`span`, {
              className: `uno-catch-text`,
              children: [`Bắt `, m.name, `!`],
            }),
          }),
        t &&
          (0, H.jsx)(`button`, {
            ref: y,
            type: `button`,
            className: `btn btn--primary game-btn`,
            disabled: !b,
            onFocus: () => {
              x.current = !0;
            },
            onBlur: () => {
              y.current && !y.current.disabled && (x.current = !1);
            },
            onClick: t.onPlay,
            children: `Đánh`,
          }),
      ],
    })
  );
}
var je = 2400;
function Me({ session: e }) {
  let t = e.event?.seq ?? 0,
    n = Ee(e),
    [r, i] = (0, z.useState)(t),
    [a, o] = (0, z.useState)(null);
  t !== r && (i(t), o(t));
  let s = e.event,
    c = !!s && s?.kind !== `caught` && (s?.kind !== `draw` || s.seat !== s.target);
  return (
    (0, z.useEffect)(() => {
      if (a === null) return;
      let e = setTimeout(() => o(null), je + (c ? 950 : 0));
      return () => clearTimeout(e);
    }, [c, a]),
    a !== t || !n
      ? null
      : (0, H.jsx)(
          `p`,
          {
            className: `uno-notice`,
            "data-kind": e.event?.kind,
            "data-later": c || void 0,
            role: `status`,
            children: n,
          },
          t,
        )
  );
}
var U = { x: 300, y: 336, w: 64, h: 48 },
  Ne = 280,
  Pe = 2;
function Fe({ onPick: e, onCancel: n, table: r = v.arena }) {
  let { reduceMotion: i } = ae(),
    [a, o] = (0, z.useState)(null),
    [c, l] = (0, z.useState)(null),
    u = (0, z.useRef)({}),
    [d, f] = (0, z.useState)(!1),
    p = (0, z.useRef)(null),
    m = (0, z.useRef)(null);
  (0, z.useEffect)(
    () => () => {
      p.current !== null && window.clearTimeout(p.current);
    },
    [],
  );
  let g = (0, z.useRef)(n);
  (0, z.useEffect)(() => {
    g.current = n;
  }, [n]);
  let _ = (0, z.useCallback)(() => {
    p.current === null && g.current();
  }, []);
  ((0, z.useEffect)(() => {
    if (ne()) return;
    m.current?.querySelector(`button`)?.focus();
    let e = (e) => {
      e.key === `Escape` && _();
    };
    return (window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e));
  }, [_]),
    (0, z.useEffect)(() => {
      if (typeof WebGLRenderingContext > `u`) return;
      let e = null,
        n = 0,
        a = !1,
        o = performance.now(),
        c = (t) => {
          if (e) {
            for (let n of s) {
              let r = u.current[n]?.getContext(`2d`);
              r && e.draw(n, i ? 0 : (t - o) / 1e3, r);
            }
            !i && !a && (n = requestAnimationFrame(c));
          }
        };
      return (
        t(
          async () => {
            let { UnoFloorPatch: e } = await import(`./unoFloorPatch-BrdZdgzQ.js`);
            return { UnoFloorPatch: e };
          },
          __vite__mapDeps([0, 1]),
        )
          .then(({ UnoFloorPatch: e }) => e.create(r, U))
          .then((t) => {
            if (a) {
              t?.dispose();
              return;
            }
            ((e = t), f(!!t), c(performance.now()));
          })
          .catch(() => void 0),
        () => {
          ((a = !0), cancelAnimationFrame(n), e?.dispose());
        }
      );
    }, [r, i]));
  let y = (t) => {
      if (!a) {
        if (i) {
          e(t);
          return;
        }
        (o(t),
          (p.current = window.setTimeout(() => {
            ((p.current = null), e(t));
          }, Ne)));
      }
    },
    { x: b, y: x, w: S, h: C } = U,
    w = (0, H.jsx)(`div`, {
      ref: m,
      className: `uno-picker-swatches`,
      "data-chosen": a ?? void 0,
      children: s.map((e) =>
        (0, H.jsxs)(
          `button`,
          {
            type: `button`,
            className: `uno-swatch`,
            "data-color": e,
            "data-pressed": c === e || void 0,
            "data-chosen": a === e || void 0,
            style: { "--tint": r.tint[e] },
            onPointerDown: () => l(e),
            onPointerUp: () => l(null),
            onPointerLeave: () => l(null),
            onPointerCancel: () => l(null),
            onClick: () => y(e),
            children: [
              (0, H.jsx)(`span`, {
                className: `uno-swatch-floor`,
                "aria-hidden": `true`,
                style: {
                  backgroundImage: [d ? null : `url(${r.floors[e][0]})`, `url(${r.table})`]
                    .filter(Boolean)
                    .join(`, `),
                  backgroundSize: `${480 * Pe}px ${480 * Pe}px`,
                  backgroundPosition: `${-b * Pe}px ${-x * Pe}px`,
                },
              }),
              (0, H.jsx)(`canvas`, {
                ref: (t) => {
                  u.current[e] = t;
                },
                className: `uno-swatch-live`,
                "data-on": d || void 0,
                width: S,
                height: C,
                "aria-hidden": `true`,
              }),
              (0, H.jsx)(`img`, {
                className: `uno-swatch-spirit`,
                src: r.spirits[e],
                alt: ``,
                draggable: !1,
              }),
              (0, H.jsx)(`span`, { className: `uno-swatch-name`, children: h[e] }),
            ],
          },
          e,
        ),
      ),
    });
  return ne()
    ? (0, H.jsx)(re, {
        open: !0,
        onClose: _,
        label: `Chọn hệ`,
        title: `Chọn hệ`,
        closeButton: !0,
        closeOnOutsideClick: !1,
        size: `sm`,
        children: (0, H.jsx)(`div`, {
          className: `uno-theme uno-picker-sheet`,
          "data-calm": i || void 0,
          children: w,
        }),
      })
    : (0, H.jsxs)(`div`, {
        className: `uno-picker`,
        role: `dialog`,
        "aria-modal": `true`,
        "aria-label": `Chọn hệ`,
        "data-calm": i || void 0,
        children: [
          (0, H.jsx)(`p`, { className: `uno-picker-title`, children: `Chọn hệ` }),
          w,
          (0, H.jsx)(`button`, {
            type: `button`,
            className: `uno-picker-cancel`,
            disabled: a !== null,
            onClick: _,
            children: `Hủy`,
          }),
        ],
      });
}
var Ie = {
    MATCH_NOT_PLAYING: `Ván chưa bắt đầu.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    INVALID_CARD: `Bạn không có lá này.`,
    CANNOT_PLAY: `Lá này không hợp màu hay số.`,
    CHOOSE_COLOR: `Hãy chọn màu cho lá đổi màu.`,
    WILD4_HAS_COLOR: `Chỉ được đánh +4 khi không còn lá cùng màu.`,
    ALREADY_DREW: `Bạn đã rút rồi: đánh lá vừa rút hoặc bỏ lượt.`,
    ONLY_DRAWN_CARD: `Sau khi rút, chỉ được đánh lá vừa rút.`,
    DRAW_FIRST: `Hãy rút một lá trước khi bỏ lượt.`,
    NOTHING_TO_CATCH: `Không có ai để bắt.`,
    MUST_STACK_OR_DRAW: `Đang bị cộng dồn: đỡ bằng +2/+4 hoặc nhận hết.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng được đổi luật.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
    ACTION_FINISH: `Không thể về đích bằng lá chức năng hay đổi màu.`,
    TABLE_FULL: `Bàn đã đủ người.`,
    NO_BOT: `Không còn máy này.`,
  },
  W = (e) => `elementia ${e}`,
  Le = [],
  Re = (e, t) => Object.values(e ?? {}).find((e) => e?.seat === t)?.cardCount ?? -1;
function ze() {
  let e = O({ gameId: `uno`, rejectionText: Ie }),
    { room: t, state: r, send: i } = e,
    [a, s] = (0, z.useState)(null);
  (0, z.useEffect)(() => {
    if (!t) return;
    let e = t.onMessage(u, (e) => s({ ...e, roomId: t.roomId })),
      r = () => t.send(n, { type: `REQUEST_PRIVATE` });
    return (
      t.onReconnect(r),
      r(),
      () => {
        (e(), t.onReconnect.remove(r));
      }
    );
  }, [t]);
  let [d, f] = (0, z.useState)({ roomId: ``, bySeat: {} }),
    p = (0, z.useRef)(r);
  ((0, z.useEffect)(() => {
    p.current = r;
  }, [r]),
    (0, z.useEffect)(
      () =>
        t?.onMessage(c, (e) => {
          let n = { cardCount: Re(p.current?.players, e.seat) };
          f((r) => ({
            roomId: t.roomId,
            bySeat: {
              ...(r.roomId === t.roomId ? r.bySeat : {}),
              [e.seat]: { index: e.index, count: n.cardCount },
            },
          }));
        }),
      [t],
    ));
  let [h, g] = (0, z.useState)(0);
  (0, z.useEffect)(() => t?.onMessage(l, () => g((e) => e + 1)), [t]);
  let _ = !!(
      a &&
      t &&
      r &&
      a.roomId === t.roomId &&
      a.game === r.game &&
      a.revision === r.revision
    ),
    [v, y] = (0, z.useState)(null),
    b = `${t?.roomId}:${r?.game}:${r?.round}`;
  _ && a && (v?.key !== b || v.hand !== a.hand) && y({ key: b, hand: a.hand });
  let x = _ && a ? a.hand : v?.key === b ? v.hand : Le,
    S = r?.topId ?? -1,
    C = r?.topColor ?? ``,
    w = r?.topValue ?? ``,
    T = r?.color || null,
    E = (0, z.useMemo)(
      () => (S < 0 || !T ? null : { card: { id: S, color: C || null, value: w }, color: T }),
      [T, C, S, w],
    ),
    D = e.localPlayer?.seat ?? null,
    ee = e.matchStatus === `playing`,
    k = r?.phase === `roundOver` ? `roundOver` : `turn`,
    A = r?.pendingDraw ?? 0,
    te = ee && k === `turn` && D !== null && D === r?.currentPlayer,
    j = _ && e.connectionStatus === `connected` && te,
    M = r?.drew ?? !1,
    ne = r?.noActionFinish ?? o.noActionFinish,
    { playableIds: re, finishBlocked: N } = (0, z.useMemo)(
      () => Ce({ isMyTurn: j, top: E, hand: x, pendingDraw: A, drew: M, noActionFinish: ne }),
      [M, x, j, ne, A, E],
    ),
    P = r?.unoExposed || null,
    ie = (0, z.useCallback)(
      (e, t) => i({ type: `PLAY`, id: e.id, ...(m(e) && t ? { color: t } : {}) }),
      [i],
    ),
    ae = (0, z.useCallback)(() => i({ type: `DRAW` }), [i]),
    oe = (0, z.useCallback)(() => i({ type: `PASS` }), [i]),
    se = (0, z.useCallback)(() => i({ type: `CALL_UNO` }), [i]),
    F = (0, z.useCallback)((e) => i({ type: `CATCH`, seat: e }), [i]),
    ce = (0, z.useCallback)(
      (e) => {
        t?.send(c, { index: e });
      },
      [t],
    ),
    le = (0, z.useMemo)(() => {
      let e = {};
      if (d.roomId !== t?.roomId) return e;
      for (let [t, n] of Object.entries(d.bySeat))
        n.index >= 0 && n.count >= 0 && Re(r?.players, t) === n.count && (e[t] = n.index);
      return e;
    }, [d, t?.roomId, r]),
    ue = r?.bots,
    I = ue?.length ?? 0,
    de = (0, z.useMemo)(() => Array.from(ue ?? []), [ue, I]),
    fe = r?.botSeats,
    pe = (0, z.useMemo)(
      () =>
        Object.entries(fe ?? {}).map(([e, t]) => ({
          seat: e,
          name: t.name,
          cardCount: t.cardCount,
          score: t.score,
          revealed: Array.from(t.revealed ?? [], (e) => ({
            id: e.id,
            color: e.color || null,
            value: e.value,
          })),
        })),
      [fe],
    ),
    me = (0, z.useCallback)(() => i({ type: `ADD_BOT` }), [i]),
    L = (0, z.useCallback)((e) => i({ type: `REMOVE_BOT`, index: e }), [i]),
    he = r?.eventSeq ?? 0,
    ge = r?.eventKind ?? ``,
    R = r?.eventSeat ?? ``,
    _e = r?.eventTarget ?? ``,
    ve = r?.eventCount ?? 0,
    ye = r?.eventColor ?? ``,
    be = (0, z.useMemo)(
      () => (he ? { seq: he, kind: ge, seat: R, target: _e, count: ve, color: ye || null } : null),
      [ye, ve, ge, R, he, _e],
    );
  return {
    ...e,
    hand: x,
    handSynced: _,
    top: E,
    color: T,
    mySeat: D,
    onTurn: te,
    isMyTurn: j,
    drew: M,
    playableIds: re,
    finishBlocked: N,
    exposed: P,
    phase: k,
    pendingDraw: A,
    event: be,
    refusals: h,
    round: r?.round ?? 0,
    targetScore: r?.targetScore ?? o.targetScore,
    play: ie,
    draw: ae,
    pass: oe,
    callUno: se,
    catchUno: F,
    select: ce,
    nudges: le,
    bots: de,
    botSeats: pe,
    addBot: me,
    removeBot: L,
    direction: r?.direction ?? 1,
    stockCount: r?.stockCount ?? 0,
    turnSecondsLeft: (r?.secondsLeft ?? -1) >= 0 ? r.secondsLeft : null,
    settings: {
      turnSeconds: r?.turnSeconds ?? o.turnSeconds,
      targetScore: r?.targetScore ?? o.targetScore,
      stacking: r?.stacking ?? o.stacking,
      noActionFinish: ne,
    },
  };
}
var Be = (e) => (e.state?.discardCount ?? 0) * 10 + Number(e.state?.currentPlayer ?? 0);
function Ve({ clock: e }) {
  let t = e ? Math.max(0, (e.left - 1) / e.total) : 0;
  return (0, H.jsx)(`span`, {
    className: `uno-timebar`,
    "aria-hidden": `true`,
    children:
      e &&
      (0, H.jsx)(
        `span`,
        {
          className: `uno-timebar-fill`,
          "data-urgent": e.left <= 3 || void 0,
          style: { transform: `scaleX(${t})` },
        },
        e.turn,
      ),
  });
}
function He({ session: e, anchors: t, bubbles: n, element: r, turnSeat: i, ticks: a }) {
  let o = de(e.players, e.matchStatus),
    s = C(),
    c = e.turnSecondsLeft,
    l = e.state?.turnSeconds ?? 0,
    u = Be(e),
    d = e.matchStatus === `playing` && e.phase === `turn` && !!i,
    f = e.matchStatus === `playing` && e.phase === `turn` ? (e.state?.currentPlayer ?? ``) : ``,
    p = V(e);
  return (0, H.jsx)(`div`, {
    className: `uno-seats`,
    style: { "--uno-element": r },
    children: t.map((t) => {
      let m = p.find((e) => e.seat === t.seat);
      if (!m) return null;
      let h = m.player ?? {
          sessionId: `bot:${m.seat}`,
          seat: m.seat,
          name: m.name,
          ready: !0,
          avatar: W(m.name),
        },
        g = d && m.seat === i,
        _ = m.score,
        v = f && m.seat === f && c !== null && l > 0 ? { left: c, total: l, turn: u } : null,
        y = a[m.seat] ?? 0;
      return (0, H.jsx)(
        `div`,
        {
          className: `uno-seat`,
          "data-place": t.place,
          "data-side": t.side,
          "data-compact": (t.compact && t.place !== `mine`) || void 0,
          "data-active": g || void 0,
          "data-waiting": (d && !g && !v) || void 0,
          "data-urgent": (v && v.left <= 3) || void 0,
          "data-left": h.left || void 0,
          style: { left: t.x, top: t.y },
          children: (0, H.jsxs)(`div`, {
            className: `uno-plate`,
            "data-clock": l > 0 || void 0,
            children: [
              (0, H.jsx)(I, {
                player: h,
                isYou: h.sessionId === e.sessionId,
                active: g,
                color: r,
                detail: h.left
                  ? (0, H.jsx)(`span`, { children: `Đã rời phòng` })
                  : (0, H.jsxs)(H.Fragment, {
                      children: [
                        (0, H.jsxs)(`span`, { children: [m.cardCount, ` lá`] }),
                        e.targetScore > 0 && (0, H.jsxs)(`span`, { children: [_, ` điểm`] }),
                      ],
                    }),
                bubble: n?.[h.sessionId] ?? null,
                awaySeconds: h.left ? null : (o[h.sessionId] ?? null),
                onOpen: m.player ? s(m.player) : null,
              }),
              l > 0 && (0, H.jsx)(Ve, { clock: v }),
              y > 0 &&
                (0, H.jsxs)(
                  `span`,
                  { className: `uno-seat-tick`, "aria-hidden": `true`, children: [`+`, y] },
                  y,
                ),
            ],
          }),
        },
        t.seat,
      );
    }),
  });
}
function Ue(e) {
  let t = V(e),
    n = (e) => t.find((t) => t.seat === e),
    r = (e) => {
      let t = n(e);
      return t?.bot ? { name: t.name, avatar: W(t.name) } : null;
    },
    i = e.state?.winner || null;
  if (e.targetScore > 0) {
    let a = (e) => n(e)?.score ?? 0,
      o = t.map((e) => e.seat).sort((e, t) => a(t) - a(e));
    return j({
      session: e,
      seats: o,
      keepOrder: !0,
      winner: i,
      mySeat: e.mySeat,
      standIn: r,
      detail: (e) => `${a(e)} điểm`,
    });
  }
  let a = (e) => n(e)?.revealed ?? [],
    o = (e) => a(e).reduce((e, t) => e + p(t), 0),
    s = t.map((e) => e.seat).sort((e, t) => Number(t === i) - Number(e === i) || o(e) - o(t));
  return j({
    session: e,
    seats: s,
    keepOrder: !0,
    winner: i,
    mySeat: e.mySeat,
    standIn: r,
    detail: (e) => (e === i ? `Hết bài` : `${o(e)} điểm`),
  });
}
var We = (e) => `uno-spirit-${e}`,
  Ge = 1100,
  Ke = class {
    objects = new Set();
    timers = new Set();
    scene;
    constructor(e) {
      this.scene = e;
    }
    later(e, t) {
      let n = this.scene.time.delayedCall(e, () => {
        (this.timers.delete(n), t());
      });
      this.timers.add(n);
    }
    drawPenalty(e, t, n, r) {
      if (P()) {
        (r(e), this.later(1100, () => r(0)));
        return;
      }
      for (let i = 1; i <= e; i++) this.later((i - 1) * t + n, () => r(i));
      this.later((e - 1) * t + n + 700, () => r(0));
    }
    elementChange(e, t, n, r) {
      let i = this.scene.add.image(t.x, t.y, We(e)).setDepth(26);
      this.objects.add(i);
      let a = () => {
        (this.objects.delete(i), this.scene.tweens.killTweensOf(i), i.destroy());
      };
      if (P()) {
        (i.setScale(n), r(), this.later(Ge, a));
        return;
      }
      (i.setScale(0),
        this.later(260, r),
        this.scene.tweens.chain({
          targets: i,
          tweens: [
            { scale: n * 1.12, duration: 200, ease: `Back.easeOut` },
            { scale: n, duration: 90 },
            { y: t.y - n * 4, duration: 300, yoyo: !0, ease: `Sine.easeInOut` },
            { scale: 0, duration: 210, ease: `Back.easeIn`, onComplete: a },
          ],
        }));
    }
    clear() {
      for (let e of this.timers) e.remove();
      this.timers.clear();
      for (let e of this.objects) (this.scene.tweens.killTweensOf(e), e.destroy());
      this.objects.clear();
    }
  },
  G = 480,
  qe = 1e3,
  Je = 260,
  K = 28,
  Ye = 1e4,
  q = 289,
  J = Math.PI * 2,
  Y = 9,
  Xe = 120,
  Ze = 60,
  Qe = 19,
  $e = 150,
  et = 32,
  tt = `uno-floor-live`,
  nt = `uno-floor-levels`,
  rt = `uno-floor-ramps`,
  it = (e, t) => `uno-floor-${e}-${t}`,
  at = {
    red: [`#291c25`, `#422325`, `#642f26`, `#8c4228`, `#b2572b`, `#cf7034`, `#f5762f`, `#ffd166`],
    blue: [`#15283d`, `#1d3954`, `#284e70`, `#35658a`, `#1e7bc4`, `#49bfe3`, `#b8f2ff`, `#b8f2ff`],
    green: [`#152924`, `#1f3f31`, `#2d5b3e`, `#3e784c`, `#54915b`, `#72c957`, `#968e80`, `#c9bfa9`],
    yellow: [
      `#222342`,
      `#2e2d57`,
      `#3e3c73`,
      `#514d8c`,
      `#8566cf`,
      `#baa4f5`,
      `#eef0ff`,
      `#eef0ff`,
    ],
  },
  ot = { red: 6, blue: 4, green: 5, yellow: 4 },
  st = { red: 0, blue: 1, green: 2, yellow: 3 },
  ct = [
    0.8 / J,
    1.1 / J,
    0.9 / J,
    1.3 / J,
    1.7 / J,
    0.6 / J,
    0.3 / J,
    1 / 7,
    0.22 / q,
    7 / (14 * q),
    0.05 / q,
    0.25 / q,
    0.17 / q,
    0.2 / q,
    0.12 / q,
    0.03 / q,
    0.02 / q,
    2.5 / (11 * q),
    1.2 / (11 * q),
    Ze / 3840,
    $e / 608,
    0,
    0,
    0,
  ],
  lt = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#define TAU 6.2831853
#define LATTICE ${q}.0
uniform sampler2D uLevels;
uniform sampler2D uRamps;
uniform vec4 uClock0;
uniform vec4 uClock1;
uniform vec4 uClock2;
uniform vec4 uClock3;
uniform vec4 uClock4;
uniform vec4 uClock5;
uniform float uFrom;
uniform float uTo;
uniform float uSpread;
varying vec2 outTexCoord;

// "Hash without sine": the same on every GPU for the small ids it is given.
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
// Value noise repeating every \`period\` cells across and LATTICE down.
float noiseP(vec2 p, float period) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 wrap = vec2(period, LATTICE);
  float a = hash(mod(i, wrap));
  float b = hash(mod(i + vec2(1.0, 0.0), wrap));
  float c = hash(mod(i + vec2(0.0, 1.0), wrap));
  float d = hash(mod(i + vec2(1.0, 1.0), wrap));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float noise(vec2 p) {
  return noiseP(p, LATTICE);
}
// Whole-number octave scales and offsets, so it repeats every LATTICE cells too.
float fbm(vec2 p) {
  return noise(p) * 0.57 + noise(p * 2.0 + 17.0) * 0.29 + noise(p * 4.0 + 31.0) * 0.14;
}
// A 4x4 ordered dither threshold for an art pixel.
float bayer2(vec2 a) {
  a = floor(a);
  return fract(dot(a, vec2(0.5, a.y * 0.75)));
}
float bayer(vec2 a) {
  return bayer2(0.5 * a) * 0.25 + bayer2(a);
}
// Textures are read bottom row first, so their rows (top first, like the art) are flipped.
vec3 ramp(float element, float shade) {
  return texture2D(uRamps, vec2((shade + 0.5) / 8.0, 1.0 - (element + 0.5) / 4.0)).rgb;
}
// One sparse pixel per cell, lit for part of its own cycle (phase in radians): 0..1.
float spark(vec2 p, float cell, float chance, float phase) {
  vec2 id = mod(floor(p / cell), LATTICE);
  float h = hash(id);
  vec2 at = floor(vec2(h, fract(h * 13.7)) * cell);
  if (h < 1.0 - chance || floor(mod(p, cell)) != at) return 0.0;
  return pow(max(0.0, sin(phase + h * 40.0)), 12.0);
}

void main() {
  // Art pixels, top left first (WebGL's texture coordinates start at the bottom left), sampled at their centres.
  vec2 px = floor(vec2(outTexCoord.x, 1.0 - outTexCoord.y) * ${G}.0) + 0.5;
  vec2 c = px - ${G / 2}.0;
  float r = length(c);

  float dither = bayer(px);

  // Inside the spreading circle the new element, outside it the old; across its edge the two are dithered together.
  // With no spread running the radius is past every pixel.
  float element = r < uSpread + (dither - 0.5) * ${K}.0 ? uTo : uFrom;

  vec2 at = (vec2(mod(element, 2.0), floor(element / 2.0)) * ${G}.0 + px) / ${G * 2}.0;
  vec4 lv = texture2D(uLevels, vec2(at.x, 1.0 - at.y)) * 255.0 / 32.0;
  // The three approved frames, each in turn and never swapped: cosine weights going round.
  vec3 w = max(vec3(0.0), cos(uClock0.x * TAU - vec3(0.0, 2.094, 4.189)));
  w = w * w;
  w /= dot(w, vec3(1.0));
  vec3 present = step(0.5, lv.rgb);
  float coverage = dot(present, w);
  float level = dot(max(lv.rgb - 1.0, 0.0), w) / max(coverage, 0.001);

  // The stone between the cracks: off the middle platform and inside the outer ring.
  vec2 platform = max(abs(c) - vec2(60.0, 30.0), 0.0);
  float stone = smoothstep(30.0, 40.0, length(platform)) * (1.0 - smoothstep(205.0, 222.0, r));
  // Most of the picture is neither: the platform, the bushes. Nothing to work out there.
  if (coverage <= 0.0 && stone <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float shift = 0.0;
  float top = 5.0;
  vec3 tone = vec3(0.0);
  float glow = 0.0;
  if (element < 0.5) {
    // Fire: lava creeping along the cracks, now and then a bright run; embers rising off the stone.
    float flow = fbm(px / 26.0 + vec2(0.0, uClock2.x * LATTICE));
    shift = (flow - 0.5) * 3.0 + 0.35 * sin(uClock0.y * TAU + r * 0.05);
    top = 7.0;
    float ember = spark(px + vec2(0.0, uClock2.y * 14.0 * LATTICE), 14.0, 0.08, uClock0.z * TAU);
    tone = ramp(element, 6.0);
    glow = ember * 0.7;
  } else if (element < 1.5) {
    // Water: waves running through the channels, caustics wavering on the stone, glints winking.
    shift = 1.3 * sin(dot(px, vec2(0.86, 0.5)) / 7.0 - uClock0.w * TAU + fbm(px / 40.0 + uClock2.z * LATTICE) * 3.0);
    top = 5.0;
    float n = noise(px / 14.0 + vec2(uClock2.w, uClock3.x) * LATTICE) + noise(px / 9.0 + vec2(1.0 - uClock3.y, uClock3.z) * LATTICE);
    float caustic = smoothstep(0.84, 0.97, 1.0 - abs(n - 1.0) * 2.0);
    float glint = spark(px, 9.0, 0.06, uClock1.x * TAU);
    tone = mix(ramp(element, 3.0), ramp(element, 6.0), step(0.01, glint));
    glow = max(caustic * 0.14, glint * 0.8);
  } else if (element < 2.5) {
    // Earth: the moss slowly brightening and dimming in broad patches, dust drifting over the stone.
    shift = (fbm(px / 48.0 + vec2(uClock3.w, 1.0 - uClock4.x) * LATTICE) - 0.5) * 2.6;
    top = 5.0;
    vec2 drift = vec2(uClock4.y, uClock4.z) * 11.0 * LATTICE + vec2(0.0, 3.0 * sin(uClock1.z * TAU + px.x * 0.02));
    float dust = spark(px + drift, 11.0, 0.1, uClock1.y * TAU);
    tone = ramp(element, 7.0);
    glow = dust * 0.4;
  } else {
    // Wind blowing across the table, a little downhill to the right: thin long streaks racing along curving
    // lanes, far apart; now and then a gust sweeps through, thicker with streaks and brighter; a few specks
    // (leaves, dust) carried along. The cracks' own swirls hold still but for a gust passing over them.
    vec2 dir = vec2(0.992, 0.124);
    float u = dot(c, dir);
    float v = dot(c, vec2(-dir.y, dir.x));
    float lanes = v + 7.0 * sin(u / 95.0 + floor(v / 45.0) * 1.7);
    float lane = floor(lanes / ${Y}.0);
    float onLane = step(floor(mod(lanes, ${Y}.0)), 0.0);
    float laneHash = hash(vec2(mod(lane, LATTICE), 5.0));
    // The gust's front crosses the table left to right, then the air is still a while before the next.
    float front = -300.0 + uClock1.w * 900.0;
    float gust = step(u, front) * max(0.0, 1.0 - (front - u) / 150.0);
    float q = u / ${Xe}.0 - uClock4.w * ${et}.0 * (2.0 + step(0.5, laneHash));
    float id = mod(floor(q), ${et}.0);
    float h = hash(vec2(id, mod(lane, LATTICE)));
    float reach = 0.4 + 0.45 * fract(h * 7.3);
    float x = fract(q);
    // Head bright, the tail fading out behind it.
    float streak = onLane * step(h, 0.07 + 0.38 * gust) * step(x, reach) * (x / reach);
    vec2 sp = vec2(u / ${Qe}.0 - uClock5.x * ${et}.0, (v + 3.0 * sin(u / 23.0)) / ${Qe}.0);
    vec2 cell = vec2(mod(floor(sp.x), ${et}.0), mod(floor(sp.y), LATTICE));
    float sh = hash(cell + 11.0);
    float speck = step(0.965, sh) * step(floor(fract(sp.x) * ${Qe}.0), 0.0) * step(floor(fract(sp.y) * ${Qe}.0), 0.0);
    shift = gust * step(0.5, streak) * 1.5;
    top = 5.0;
    tone = ramp(element, speck > 0.0 ? 6.0 : 5.0);
    glow = max(streak * (0.32 + 0.35 * gust), speck * 0.6);
  }

  if (coverage + (dither - 0.5) * 0.5 > 0.5) {
    float shade = clamp(floor(level + shift + dither), 0.0, top);
    gl_FragColor = vec4(ramp(element, shade), 1.0);
    return;
  }
  // Light on the stone in whole eighths, never a smooth gradient; not dithered, so a current is a clean line, not a crawl.
  float alpha = floor(glow * stone * 8.0 + 0.5) / 8.0;
  gl_FragColor = vec4(tone * alpha, alpha);
}
`,
  ut = class {
    scene;
    art;
    depth;
    still;
    shader = null;
    live = null;
    placed = null;
    element = null;
    spread = null;
    time = 0;
    clocks = Array.from({ length: ct.length / 4 }, () => [0, 0, 0, 0]);
    calm = !1;
    hidden = !1;
    constructor(e, t, n) {
      ((this.scene = e),
        (this.art = t),
        (this.depth = n),
        (this.still = e.add.image(0, 0, it(`red`, 0)).setOrigin(0).setDepth(n).setVisible(!1)));
      let r = e.game.renderer;
      (r instanceof F.Renderer.WebGL.WebGLRenderer && this.makeTextures() && this.makeShader(),
        (this.calm = P()));
      let i = () => this.dropShader(),
        a = () => {
          (!this.shader && this.makeTextures() && this.makeShader(), this.paint());
        },
        o = () => this.setHidden(!0),
        s = () => this.setHidden(!1);
      (r.on(F.Renderer.Events.LOSE_WEBGL, i),
        r.on(F.Renderer.Events.RESTORE_WEBGL, a),
        e.game.events.on(F.Core.Events.HIDDEN, o),
        e.game.events.on(F.Core.Events.VISIBLE, s));
      let c = !0,
        l = () => {
          c &&
            ((c = !1),
            r.off(F.Renderer.Events.LOSE_WEBGL, i),
            r.off(F.Renderer.Events.RESTORE_WEBGL, a),
            e.game.events.off(F.Core.Events.HIDDEN, o),
            e.game.events.off(F.Core.Events.VISIBLE, s));
        };
      (e.events.once(F.Scenes.Events.SHUTDOWN, l),
        e.events.once(F.Scenes.Events.DESTROY, l),
        this.paint());
    }
    layout(e, t, n) {
      this.placed = { x: e, y: t, scale: n };
      for (let r of [this.still, this.live]) r?.setPosition(e, t).setScale(n);
    }
    show(e, t) {
      let n = this.element;
      if (((this.element = e), this.stopSpread(), t && this.shader && n && e && n !== e && !P())) {
        let e = { from: n, progress: 0 };
        ((this.spread = e),
          this.scene.tweens.add({
            targets: e,
            progress: 1,
            duration: qe,
            ease: `Sine.easeOut`,
            onComplete: () => {
              this.spread === e && ((this.spread = null), this.paint());
            },
          }));
      }
      this.paint();
    }
    update(e) {
      let t = P();
      (t !== this.calm && ((this.calm = t), t && this.stopSpread(), this.paint()),
        !t && !this.hidden && (this.time += e / 1e3));
    }
    stopSpread() {
      (this.spread && this.scene.tweens.killTweensOf(this.spread), (this.spread = null));
    }
    setHidden(e) {
      ((this.hidden = e), this.paint());
    }
    paint() {
      let e = this.element !== null;
      if (
        (this.element && this.still.setTexture(it(this.element, 0)), !this.shader || !this.live)
      ) {
        this.still.setVisible(e);
        return;
      }
      (this.still.setVisible(!1),
        this.live.setVisible(e),
        this.shader.setVisible(e && !this.calm && !this.hidden),
        e && this.calm && this.shader.renderImmediate());
    }
    makeShader() {
      let e = this.scene;
      ((this.shader = e.add
        .shader(
          {
            name: `uno-floor`,
            fragmentSource: lt,
            setupUniforms: (e) => {
              let t = this.spread;
              (e(`uLevels`, 0),
                e(`uRamps`, 1),
                ft(this.time, this.clocks).forEach((t, n) => e(`uClock${n}`, t)),
                e(`uTo`, st[this.element ?? `red`]),
                e(`uFrom`, st[t?.from ?? this.element ?? `red`]),
                e(`uSpread`, t ? t.progress * Je - K / 2 : Ye));
            },
          },
          0,
          0,
          G,
          G,
          [nt, rt],
        )
        .setOrigin(0)
        .setVisible(!1)),
        e.textures.exists(tt) && e.textures.remove(tt),
        this.shader.setRenderToTexture(tt),
        e.textures.get(tt).setFilter(F.Textures.FilterMode.NEAREST),
        (this.live = e.add.image(0, 0, tt).setOrigin(0).setDepth(this.depth).setVisible(!1)),
        this.placed &&
          this.live.setPosition(this.placed.x, this.placed.y).setScale(this.placed.scale));
    }
    dropShader() {
      (this.shader?.destroy(),
        this.live?.destroy(),
        (this.shader = null),
        (this.live = null),
        this.stopSpread(),
        this.paint());
    }
    makeTextures() {
      let { textures: e } = this.scene,
        t = this.art.floors;
      if (e.exists(nt) && e.exists(rt)) return !0;
      let n = s.map((e) => [0, 1, 2].map((n) => it(e, Math.min(n, t[e].length - 1))));
      if (s.some((e) => t[e].length === 0) || n.flat().some((t) => !e.exists(t))) return !1;
      let r = e.createCanvas(rt, 8, 4),
        i = e.createCanvas(nt, G * 2, G * 2),
        a =
          r && i && pt(i.context, r.context, (t, r) => e.get(n[s.indexOf(t)][r]).getSourceImage());
      if (!r || !i || !a) {
        for (let t of [rt, nt]) e.exists(t) && e.remove(t);
        return !1;
      }
      for (let e of [i, r]) (e.refresh(), e.setFilter(F.Textures.FilterMode.NEAREST));
      return !0;
    }
  },
  dt = st;
function ft(e, t = Array.from({ length: ct.length / 4 }, () => [0, 0, 0, 0])) {
  return (
    t.forEach((t, n) => {
      for (let r = 0; r < 4; r++) {
        let i = e * ct[n * 4 + r];
        t[r] = i - Math.floor(i);
      }
    }),
    t
  );
}
function pt(e, t, n) {
  let r = document.createElement(`canvas`);
  r.width = r.height = G;
  let i = r.getContext(`2d`, { willReadFrequently: !0 });
  if (!i) return !1;
  let a = e.createImageData(G * 2, G * 2);
  return (
    s.forEach((e) => {
      let r = at[e].map((e) => F.Display.Color.HexStringToColor(e));
      r.forEach((n, r) => {
        ((t.fillStyle = `rgb(${n.red},${n.green},${n.blue})`), t.fillRect(r, st[e], 1, 1));
      });
      let o = (st[e] % 2) * G,
        s = Math.floor(st[e] / 2) * G;
      for (let t = 0; t < 3; t++) {
        (i.clearRect(0, 0, G, G), i.drawImage(n(e, t), 0, 0));
        let c = i.getImageData(0, 0, G, G).data;
        for (let n = 0; n < G * G; n++) {
          let i = ((s + Math.floor(n / G)) * G * 2 + o + (n % G)) * 4;
          c[n * 4 + 3] < 128 ||
            ((a.data[i + t] = (mt(r, ot[e], c, n * 4) + 1) * 32), (a.data[i + 3] = 255));
        }
      }
    }),
    e.putImageData(a, 0, 0),
    !0
  );
}
function mt(e, t, n, r) {
  let i = 0,
    a = 1 / 0;
  for (let o = 0; o < t; o++) {
    let t = e[o],
      s = (t.red - n[r]) ** 2 + (t.green - n[r + 1]) ** 2 + (t.blue - n[r + 2]) ** 2;
    s < a && ((i = o), (a = s));
  }
  return i;
}
var ht = [
  ...`M85.61,0.50 L85.62,6.08 L85.61,11.71 L85.60,17.43 L85.32,23.23 L84.28,28.94 L82.64,34.52 L80.10,39.76 L76.21,44.21 L71.29,47.80 L65.75,50.57 L59.94,52.63 L53.99,53.99 L48.14,54.82 L42.61,55.38 L37.50,55.88 L32.60,56.10 L27.92,56.10 L23.53,56.09 L19.37,56.08 L15.40,56.09 L11.56,56.08 L7.82,56.10 L4.14,56.11 L0.50,56.09 L-3.14,56.11 L-6.82,56.10 L-10.56,56.08 L-14.40,56.09 L-18.37,56.08 L-22.53,56.09 L-26.93,56.12 L-31.61,56.12 L-36.49,55.86 L-41.60,55.36 L-47.14,54.82 L-52.99,53.99 L-58.94,52.63 L-64.75,50.57 L-70.31,47.81 L-75.24,44.23 L-79.11,39.76 L-81.63,34.52 L-83.28,28.94 L-84.32,23.23 L-84.60,17.43 L-84.61,11.71 L-84.62,6.08 L-84.63,0.50 L-84.62,-5.08 L-84.61,-10.71 L-84.60,-16.43 L-84.32,-22.23 L-83.28,-27.94 L-81.64,-33.52 L-79.10,-38.76 L-75.21,-43.21 L-70.29,-46.80 L-64.75,-49.57 L-58.94,-51.63 L-52.99,-52.99 L-47.14,-53.82 L-41.61,-54.38 L-36.50,-54.88 L-31.60,-55.10 L-26.92,-55.10 L-22.53,-55.09 L-18.37,-55.08 L-14.40,-55.09 L-10.56,-55.08 L-6.82,-55.10 L-3.14,-55.11 L0.50,-55.10 L4.14,-55.11 L7.82,-55.10 L11.56,-55.08 L15.40,-55.09 L19.37,-55.08 L23.53,-55.09 L27.93,-55.12 L32.61,-55.12 L37.49,-54.86 L42.60,-54.36 L48.14,-53.82 L53.99,-52.99 L59.94,-51.63 L65.75,-49.57 L71.31,-46.81 L76.24,-43.23 L80.11,-38.76 L82.63,-33.52 L84.28,-27.94 L85.32,-22.23 L85.60,-16.43 L85.61,-10.71 L85.62,-5.08 Z`.matchAll(
    /(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g,
  ),
].map(([, e, t]) => ({ x: Number(e), y: Number(t) }));
ht.push(ht[0]);
var gt = ht.reduce(
    (e, t, n) => (e.push(n ? e[n - 1] + Math.hypot(t.x - ht[n - 1].x, t.y - ht[n - 1].y) : 0), e),
    [],
  ),
  X = gt.at(-1),
  _t = { x: 0.5, y: -55.1 },
  vt = 16e3,
  yt = 450,
  bt = 0.11,
  xt = 0.04,
  St = 3.6,
  Ct = 0.6,
  wt = 0.75,
  Tt = 10,
  Et = (e) => `uno-arrow-${e}`;
function Dt(e) {
  let t = ((e % X) + X) % X,
    n = 1;
  for (; n < gt.length - 1 && gt[n] < t;) n++;
  let r = ht[n - 1],
    i = ht[n],
    a = (t - gt[n - 1]) / Math.max(1e-6, gt[n] - gt[n - 1]);
  return { x: r.x + (i.x - r.x) * a, y: r.y + (i.y - r.y) * a };
}
function Ot(e) {
  let t = 0,
    n = 1 / 0;
  for (let r = 0; r < X; r += 0.5) {
    let i = Dt(r),
      a = Math.hypot(i.x - e.x, i.y - e.y);
    a < n && ((t = r), (n = a));
  }
  return t;
}
var kt = Ot(_t),
  At = class {
    scene;
    tails;
    arrows;
    center = { x: 0, y: 0 };
    scale = 1;
    arrowScale = 2;
    tint = 16777215;
    shown = !1;
    flow = { offset: kt, speed: X / vt, facing: 1 };
    direction = 1;
    samples = [];
    clear = new Float32Array();
    drawnAt = NaN;
    still = P();
    constructor(e, t) {
      ((this.scene = e),
        (this.tails = e.add.graphics().setDepth(t)),
        (this.arrows = [
          e.add.image(0, 0, `__DEFAULT`).setDepth(t + 0.01),
          e.add.image(0, 0, `__DEFAULT`).setDepth(t + 0.01),
        ]));
      for (let e of this.arrows) e.setVisible(!1);
    }
    layout(e, t, n) {
      ((this.center = e), (this.scale = t));
      let r = Math.ceil(X);
      ((this.samples = Array.from({ length: r + 1 }, (e, t) =>
        this.toScreen(Dt(Math.min(t, X - 1e-6))),
      )),
        (this.arrowScale = Math.min(3, Math.max(2, t))));
      let i = { w: (14 * this.arrowScale) / 2 + 2, h: (12 * this.arrowScale) / 2 + 2 },
        a = this.samples.map((e) =>
          n.some(
            (t) => e.x + i.w > t.x0 && e.x - i.w < t.x1 && e.y + i.h > t.y0 && e.y - i.h < t.y1,
          ),
        );
      if (((this.clear = new Float32Array(r + 1).fill(1)), a.some(Boolean)))
        for (let e = 0; e <= r; e++) {
          let t = Tt;
          for (let n = 0; n < Tt && t === Tt; n++)
            (a[(e + n) % r] || a[(e - n + r) % r]) && (t = n);
          this.clear[e] = t / Tt;
        }
      this.draw(!0);
    }
    setElement(e, t) {
      ((this.shown = e !== null), (this.tint = t));
      for (let t of this.arrows) e && t.setTexture(Et(e));
      this.draw(!0);
    }
    setDirection(e, t) {
      if (e === this.direction && t) return;
      this.direction = e;
      let n = (e * X) / vt;
      (this.scene.tweens.killTweensOf(this.flow),
        t && !P()
          ? this.scene.tweens.add({
              targets: this.flow,
              speed: n,
              facing: e,
              duration: yt,
              ease: `Sine.easeInOut`,
              onUpdate: () => this.draw(!0),
            })
          : ((this.flow.speed = n), (this.flow.facing = e), this.draw(!0)));
    }
    update(e) {
      let t = P();
      (t !== this.still && ((this.still = t), this.draw(!0)),
        this.shown &&
          !t &&
          ((this.flow.offset = (((this.flow.offset + this.flow.speed * e) % X) + X) % X),
          this.draw()));
    }
    toScreen(e) {
      return { x: this.center.x + e.x * this.scale, y: this.center.y + e.y * this.scale };
    }
    sampleAt(e) {
      let t = ((e % X) + X) % X,
        n = Math.min(this.samples.length - 2, Math.floor(t)),
        r = this.samples[n],
        i = this.samples[n + 1],
        a = t - n;
      return { x: r.x + (i.x - r.x) * a, y: r.y + (i.y - r.y) * a };
    }
    clearAt(e) {
      let t = ((e % X) + X) % X;
      return this.clear[Math.round(t)] ?? 1;
    }
    draw(e = !1) {
      let t = P(),
        n = t ? kt : this.flow.offset,
        r = Math.round(n * this.scale);
      if (!e && r === this.drawnAt) return;
      ((this.drawnAt = r), this.tails.clear());
      let i = this.shown && this.samples.length > 1;
      for (let e of this.arrows) e.setVisible(i);
      if (!i) return;
      let a = (t ? xt : bt) * X;
      (this.streak(this.arrows[0], n, a), this.streak(this.arrows[1], n + X / 2, a));
    }
    streak(e, t, n) {
      let r = this.flow.facing,
        i = this.clearAt(t),
        a = this.sampleAt(t),
        o = this.sampleAt(t + 1),
        s = this.sampleAt(t - 1);
      e.setPosition(Math.round(a.x), Math.round(a.y))
        .setRotation(Math.atan2(o.y - s.y, o.x - s.x))
        .setScale(this.arrowScale * r, this.arrowScale)
        .setAlpha(i * wt);
      let c = n * Math.abs(r),
        l = r >= 0 ? -1 : 1,
        u = Math.ceil(c);
      if (u < 1 || i <= 0) return;
      let d = this.tails,
        f = a,
        p = this.edge(t, l, 0);
      for (let e = 1; e <= u; e++) {
        let n = Math.min(e, c),
          r = t + l * n,
          a = this.sampleAt(r),
          o = this.edge(r, l, n / c),
          s = 1 - (e - 0.5) / u;
        (d.fillStyle(this.tint, Ct * i * s ** 1.5),
          d.beginPath(),
          d.moveTo(f.x + p.x, f.y + p.y),
          d.lineTo(a.x + o.x, a.y + o.y),
          d.lineTo(a.x - o.x, a.y - o.y),
          d.lineTo(f.x - p.x, f.y - p.y),
          d.closePath(),
          d.fillPath(),
          (f = a),
          (p = o));
      }
    }
    edge(e, t, n) {
      let r = this.sampleAt(e),
        i = this.sampleAt(e + t),
        a = i.x - r.x,
        o = i.y - r.y,
        s = Math.hypot(a, o) || 1,
        c = (St * this.scale * (1 - n) ** 0.8 + 0.3 * this.scale) / 2;
      return { x: (-o / s) * c, y: (a / s) * c };
    }
  },
  jt = { fill: !0 },
  Z = { x: 4, top: 10, bottom: 4 },
  Mt = 8,
  Nt = 22,
  Pt = 8,
  Ft = 40,
  It = 70,
  Lt = 700,
  Rt = 6,
  zt = 150,
  Bt = 190,
  Vt = (e) => (e > 1 ? Math.min(It, Lt / (e - 1)) : 0),
  Ht = 10,
  Ut = 8,
  Wt = 7,
  Gt = 10,
  Kt = 440,
  qt = 90,
  Jt = 230,
  Yt = 830,
  Xt = 1550,
  Zt = 110,
  Qt = 300,
  $t = 500,
  en = 340,
  tn = 5,
  nn = `uno-draw-particle`,
  rn = 480,
  an = { x: 1.5, y: 2.5 },
  on = 12,
  sn = { w: 60, h: 32 },
  cn = 6,
  ln = 16,
  un = 2.5,
  Q = 4,
  dn = 1.08,
  fn = 0.5,
  pn = 96,
  mn = 3,
  hn = (e) => F.Display.Color.HexStringToColor(e).color,
  gn = {
    dealKey: ``,
    top: null,
    playedBy: ``,
    direction: 1,
    hand: [],
    canPick: !1,
    canDraw: !1,
    pickedId: null,
    seats: [],
    stockCount: 0,
    drawSeq: 0,
    drawSeat: ``,
    drawCount: 0,
    pendingDraw: 0,
    event: null,
    roundOver: null,
    celebrate: !1,
    insets: { top: 0, bottom: 0 },
    dimmed: !1,
  },
  _n = class extends F.Scene {
    view = gn;
    ready = !1;
    handlers;
    art;
    frame;
    spots = [];
    effects;
    tableImage;
    floor = null;
    rim;
    dim;
    element = null;
    stockImages = [];
    pileImages = [];
    handImages = new Map();
    seatFans = new Map();
    drawQueue = [];
    drawTimer = null;
    drawStep = 260;
    arriving = new Set();
    hovered = null;
    press = null;
    stockPress = null;
    dropRing;
    handZone;
    order = null;
    orderDeal = ``;
    orderRound = ``;
    dealing = !1;
    dealStarted = 0;
    dealTimers = [];
    dealObjects = [];
    dragOrder = null;
    pending = null;
    turnWait = null;
    deferral = null;
    elementTimer = null;
    elementComing = !1;
    turnShown = null;
    litIndex = -1;
    waves = new Map();
    shownEvent = 0;
    bobbing = null;
    drawParticles = null;
    showcaseText = null;
    pendingLabel;
    elementLabel;
    constructor(e, t) {
      (super(`UnoScene`), (this.handlers = e), (this.art = t));
    }
    preload() {
      let { deck: e, table: t } = this.art,
        n = new Map();
      for (let e of a()) n.set(S(e), e);
      for (let [t, r] of n) this.load.image(t, e.face(r));
      (this.load.image(b, e.back), this.load.image(`uno-table`, t.table));
      for (let e of s)
        (t.floors?.[e].forEach((t, n) => this.load.image(it(e, n), t)),
          this.load.image(Et(e), t.arrows[e]),
          this.load.image(We(e), t.spirits[e]));
    }
    create() {
      if (!this.textures.exists(nn)) {
        let e = this.add.graphics();
        (e.fillStyle(16777215, 0.1).fillCircle(8, 8, 8),
          e.fillStyle(16777215, 0.28).fillCircle(8, 8, 5),
          e.fillStyle(16777215, 1).fillCircle(8, 8, 2),
          e.generateTexture(nn, 16, 16),
          e.destroy());
      }
      ((this.effects = new Ke(this)),
        (this.tableImage = this.add.image(0, 0, `uno-table`).setOrigin(0).setDepth(0.1)),
        (this.floor = new ut(this, this.art.table, 0.2)),
        (this.rim = new At(this, 0.6)),
        (this.pendingLabel = this.add
          .text(0, 0, ``, {
            padding: Z,
            fontFamily: fe,
            fontStyle: `900`,
            color: `#f2c23a`,
            stroke: `#3a1408`,
            strokeThickness: 4,
          })
          .setOrigin(0.5, 1)
          .setDepth(21)
          .setVisible(!1)),
        (this.elementLabel = this.add
          .text(0, 0, ``, {
            padding: Z,
            fontFamily: fe,
            fontStyle: `800`,
            stroke: `#0a1220`,
            strokeThickness: 3,
          })
          .setOrigin(0.5, 0)
          .setDepth(1.9)
          .setAlpha(0.7)
          .setVisible(!1)),
        (this.dim = this.add.rectangle(0, 0, 1, 1, 66e4, 1).setOrigin(0).setDepth(30).setAlpha(0)),
        (this.dropRing = this.add
          .ellipse(0, 0, 1, 1)
          .setStrokeStyle(3, 16777215, 0.5)
          .setFillStyle(16777215, 0.08)
          .setDepth(1.8)
          .setVisible(!1)),
        (this.handZone = this.add
          .rectangle(0, 0, 1, 1)
          .setOrigin(0)
          .setStrokeStyle(2, 16777215, 0.3)
          .setFillStyle(16777215, 0.04)
          .setDepth(9)
          .setVisible(!1)),
        this.input.on(`pointermove`, (e) => this.dragCard(e)),
        this.input.on(`pointerup`, (e, t) => {
          (t.length || (this.hovered = null), (this.stockPress = null));
          let n = this.press;
          if (((this.press = null), !n)) return;
          if (n.dragging) {
            this.dropCard(n.id, e);
            return;
          }
          let r = this.handImages.get(n.id);
          r && t.includes(r) && this.tapCard(n.id);
        }),
        this.input.on(`pointerupoutside`, () => {
          this.stockPress = null;
          let e = this.press;
          ((this.press = null),
            this.endDragZones(),
            e?.dragging && ((this.dragOrder = null), this.layHand(), this.restCard(e.id)));
        }),
        this.scale.on(`resize`, () => this.rebuild(!1)));
      let e = () => {
        this.dealing && ((this.dealing = !1), this.handlers.onDealing?.(!1));
      };
      (this.events.once(F.Scenes.Events.SHUTDOWN, e),
        this.events.once(F.Scenes.Events.DESTROY, e),
        (this.ready = !0),
        this.rebuild(!1));
    }
    update(e, t) {
      this.ready && (this.rim.update(t), this.floor?.update(t));
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), !this.ready)) return;
      if (e.dealKey !== t.dealKey) {
        this.rebuild(!!(e.dealKey && e.freshDeal));
        return;
      }
      if (
        e.insets.top !== t.insets.top ||
        e.insets.bottom !== t.insets.bottom ||
        e.seats.length !== t.seats.length
      ) {
        this.rebuild(!1);
        return;
      }
      let n = e.drawSeq !== t.drawSeq && e.drawCount > 0 ? e.drawSeat : null,
        r = e.seats[0]?.seat;
      (this.syncPile(t) &&
        (this.deferral?.timer.remove(),
        (this.deferral = {
          timer: this.time.delayedCall(950, () => this.land()),
          drew: null,
          pendingBefore: t.pendingDraw,
          roundOver: !1,
        })),
        this.syncStock());
      let i = this.deferral;
      (i
        ? (n && (i.drew = n),
          i.drew !== r && this.syncHand(!1),
          this.syncSeats(null, !1, i.drew),
          e.roundOver && !t.roundOver && (i.roundOver = !0))
        : (this.syncHand(n !== null && r === n),
          this.syncSeats(n, !1),
          n && this.countDraw(n),
          this.syncPending(t.pendingDraw),
          this.syncElement(n ? e.drawCount : 0),
          this.rim.setDirection(e.direction, !0),
          this.tellEvent(),
          e.roundOver && !t.roundOver && this.showRoundOver(e.roundOver)),
        this.syncTurn(),
        e.celebrate && !t.celebrate && !P() && me(this, this.frame.stage),
        e.dimmed !== t.dimmed && this.renderDim(!0),
        bn(e.nudges, t.nudges) ||
          (this.syncSeats(null, !1, this.deferral?.drew ?? null),
          this.view.seats[0]?.isMe || this.layHand()),
        this.syncElementLabel());
    }
    land() {
      let e = this.deferral;
      if (!e) return;
      this.deferral = null;
      let t = this.view.seats[0]?.seat;
      (this.syncHand(e.drew !== null && e.drew === t),
        this.syncSeats(e.drew, !1),
        e.drew && this.countDraw(e.drew),
        this.syncPending(e.pendingBefore),
        this.syncElement(e.drew ? this.view.drawCount : 0),
        this.rim.setDirection(this.view.direction, !0),
        this.tellEvent(),
        e.roundOver && this.view.roundOver && this.showRoundOver(this.view.roundOver));
      let n = this.view.drawCount;
      (e.drew && n > 0 && !P() && this.holdTurn((n - 1) * 260 + en),
        this.syncTurn(),
        this.syncElementLabel());
    }
    holdTurn(e) {
      (this.turnWait?.remove(),
        (this.turnWait = this.time.delayedCall(e, () => {
          ((this.turnWait = null), this.syncTurn());
        })));
    }
    turnHeld() {
      return !!(
        this.dealing ||
        this.deferral ||
        this.turnWait ||
        this.elementTimer ||
        this.elementComing
      );
    }
    tellEvent() {
      let e = this.view.event;
      e && e.seq !== this.shownEvent && ((this.shownEvent = e.seq), this.showEvent(e));
    }
    computeFrame(e = !1, t = !1) {
      let { width: n, height: r } = this.scale.gameSize,
        { insets: i } = this.view,
        a = i.top + 6,
        o = r - i.bottom - 6,
        s = Math.max(160, o - a),
        c = Math.max(0.6, Math.min(n, s) / 480),
        l = Math.max(1, Math.floor(Math.min(2, (s * 0.22) / 68, n / 354.2))),
        u = o - (68 * l) / 2 - 2,
        d = { x0: 8, x1: n - 8, y0: a, y1: u - (68 * l) / 2 - 10, cx: Math.round(n / 2), cy: 0 };
      d.cy = Math.round((d.y0 + d.y1) / 2 + 6);
      let f = d.y1 - d.y0,
        p = Math.max(1, Math.floor(Math.min(2, l, (f * 0.34) / 68))),
        m = t && p >= 2 && (f * 0.34) / 68 >= un ? un : t && p < 2 ? p + 1 : p,
        h = 44 * m,
        g = 68 * m,
        _ = h + an.x * 3,
        v = F.Math.DegToRad(on),
        y = h * Math.cos(v) + g * Math.sin(v),
        b = e ? cn : Math.max(10, Math.round(h * 0.3)),
        x = d.cx - (_ + y + b) / 2,
        S = { x: Math.round(x + _ / 2 + (an.x * 3) / 2), y: Math.round(d.cy + (an.y * 3) / 2) },
        C = { x: Math.round(x + _ + b + y / 2), y: d.cy },
        w = m >= 2 && n >= 1e3 ? 2 : 1,
        T = r - i.bottom,
        E = Math.max(2 * Math.max(d.cx, n - d.cx), 2 * Math.max(d.cy, T - d.cy)),
        D = Math.max(1, Math.ceil(E / rn));
      return {
        width: n,
        height: r,
        board: d,
        hand: { scale: l, y: u, x0: 12, x1: n - 12 },
        pileScale: m,
        stock: S,
        discard: C,
        seatScale: w,
        narrow: n < 700,
        compact: e,
        table: { scale: D, x: d.cx - (rn * D) / 2, y: d.cy - (rn * D) / 2 },
        stage: { width: n, height: r, unit: c },
      };
    }
    seatCard() {
      return this.frame.compact ? sn : L(this.frame.width);
    }
    plateBoxes() {
      let e = this.seatCard(),
        t = this.frame.compact ? 1 : dn,
        n = { w: e.w * t, h: e.h * t },
        r = this.spots.flatMap((e) => {
          if (!e) return [];
          let { x: t, y: r, place: i } = e.anchor,
            a = i === `below` ? t - n.w / 2 : i === `after` || i === `edgeStart` ? t : t - n.w,
            o = i === `after` || i === `before` ? r - n.h / 2 : r;
          return [{ x0: a - Q, y0: o - Q, x1: a + n.w + Q, y1: o + n.h + 10 + Q }];
        }),
        i = L(this.frame.width),
        a = { w: i.w * dn, h: i.h * dn },
        o = this.mineAnchorY();
      return (
        r.push({
          x0: this.frame.width / 2 - a.w / 2 - Q,
          y0: o - a.h - 14 - Q,
          x1: this.frame.width / 2 + a.w / 2 + Q,
          y1: o + Q,
        }),
        r
      );
    }
    stackFont() {
      return Math.round(Math.max(13, 16 * this.frame.stage.unit));
    }
    elementFont() {
      return Math.round(Math.max(11, 13 * this.frame.stage.unit));
    }
    stackLabelAt() {
      let { stock: e, pileScale: t } = this.frame,
        n = an.y * 3;
      return { x: Math.round(e.x - (an.x * 3) / 2), y: Math.round(e.y - n - (68 * t) / 2 - 4) };
    }
    elementLabelAt() {
      let { discard: e, pileScale: t } = this.frame,
        n = F.Math.DegToRad(on),
        r = (68 * t * Math.cos(n) + 44 * t * Math.sin(n)) / 2;
      return { x: e.x, y: Math.round(e.y + r + 2 - Z.top) };
    }
    groupBox() {
      let { stock: e, discard: t, pileScale: n } = this.frame,
        r = 44 * n,
        i = F.Math.DegToRad(on),
        a = (r * Math.cos(i) + 68 * n * Math.sin(i)) / 2;
      return {
        x0: e.x - r / 2 - an.x * 3 - 4,
        x1: t.x + a + 4,
        y0: this.stackLabelAt().y - this.stackFont() - Z.top,
        y1: this.elementLabelAt().y + Z.top + this.elementFont() + 4,
      };
    }
    roomy() {
      let { width: e, board: t, pileScale: n } = this.frame,
        r = this.groupBox();
      return n !== un && (r.x1 - r.x0 > e * 0.7 || 68 * n > (t.y1 - t.y0) * 0.3)
        ? !1
        : !this.plateBoxes().some(
            (e) => e.x0 < r.x1 + ln && r.x0 - ln < e.x1 && e.y0 < r.y1 + ln && r.y0 - ln < e.y1,
          );
    }
    crowded() {
      let e = this.plateBoxes(),
        t = this.groupBox(),
        n = (e, t) => e.x0 < t.x1 && t.x0 < e.x1 && e.y0 < t.y1 && t.y0 < e.y1;
      return e.some((r, i) => n(r, t) || e.some((e, t) => t > i && n(r, e)));
    }
    fanDepth() {
      return Math.round(68 * this.frame.seatScale * fn);
    }
    mineAnchorY() {
      let { hand: e } = this.frame;
      return e.y - (68 * e.scale) / 2 - 38 * e.scale - 6;
    }
    computeSpots() {
      let { width: e, board: t, narrow: n, stock: r, pileScale: i, seatScale: a } = this.frame,
        o = this.view.seats.length,
        s = this.fanDepth(),
        c = this.seatCard(),
        l = this.view.insets.top,
        u = (68 * a) / 2 - s,
        d = t.cy - (68 * i) / 2 - 10,
        f = t.cy + (68 * i) / 2 + 10,
        p = l + s + 4 + c.h,
        m = this.mineAnchorY() - c.h - 14,
        h = s + 6 + c.w > r.x - (44 * i) / 2 - 8;
      return this.view.seats.map((r, i) => {
        if (i === 0) return null;
        let a = Math.PI / 2 + (i * Math.PI * 2) / o,
          g = Math.cos(a),
          _ = Math.sin(a),
          v =
            _ < 0 && (Math.abs(_) >= Math.abs(g) * 0.9 || (n && o === 3))
              ? `top`
              : g < 0
                ? `left`
                : `right`;
        if (v === `top`) {
          let n = (t.x1 - t.x0) / 2 - c.w / 2,
            r = Math.round(Math.min(e - c.w / 2 - 6, Math.max(c.w / 2 + 6, t.cx + g * n)));
          return {
            side: v,
            fan: { x: r, y: l - u },
            anchor: { x: r, y: l + s + 4, place: `below`, side: v },
            focus: { x: r, y: l + s + 4 + c.h / 2 },
          };
        }
        let y = v === `left` ? 1 : -1,
          b = v === `left` ? 0 : e,
          x = b - y * u,
          S = _ < 0.01;
        if (!n) {
          let e = t.cy + _ * ((t.y1 - t.y0) / 2) * 0.8;
          (h && (e = S ? Math.min(e, d - c.h / 2) : Math.max(e, f + c.h / 2)), (e = Math.round(e)));
          let n = b + y * (s + 6);
          return {
            side: v,
            fan: { x, y: e },
            anchor: { x: n, y: e, place: v === `left` ? `after` : `before`, side: v },
            focus: { x: n + (y * c.w) / 2, y: e },
          };
        }
        let C = 100 + c.h,
          w = S ? p + 8 : f,
          T = Math.round(Math.max(w, (w + (S ? d : m)) / 2 - C / 2)),
          E = v === `left` ? 4 : e - 4,
          D = T + pn + 4;
        return {
          side: v,
          fan: { x, y: T + pn / 2 },
          anchor: { x: E, y: D, place: v === `left` ? `edgeStart` : `edgeEnd`, side: v },
          focus: { x: E + (y * c.w) / 2, y: D + c.h / 2 },
        };
      });
    }
    emitSeats() {
      let { hand: e } = this.frame,
        t = this.view.seats.map((t, n) => {
          let r = this.spots[n];
          return r
            ? { seat: t.seat, ...r.anchor, compact: this.frame.compact }
            : {
                seat: t.seat,
                x: (e.x0 + e.x1) / 2,
                y: this.mineAnchorY(),
                place: `mine`,
                side: `bottom`,
              };
        });
      this.handlers.onSeats?.(t);
    }
    rebuild(e) {
      let t = this.computeFrame();
      ((this.frame = this.computeFrame(!1, !0)),
        (this.spots = this.computeSpots()),
        this.frame.pileScale > t.pileScale &&
          !this.roomy() &&
          ((this.frame = t), (this.spots = this.computeSpots())),
        this.frame.narrow &&
          this.crowded() &&
          ((this.frame = this.computeFrame(!0)), (this.spots = this.computeSpots())),
        this.clearPending(),
        this.deferral?.timer.remove(),
        (this.deferral = null),
        this.elementTimer?.remove(),
        (this.elementTimer = null),
        (this.elementComing = !1),
        this.turnWait?.remove(),
        (this.turnWait = null),
        (this.press = null),
        (this.dragOrder = null),
        this.endDragZones());
      let n = this.view.dealKey.split(`:`)[0] ?? ``;
      (n === this.orderDeal
        ? this.view.dealKey !== this.orderRound && this.order && (this.order = [])
        : ((this.order = null), (this.orderDeal = n)),
        (this.orderRound = this.view.dealKey),
        this.rim.setDirection(this.view.direction, !1),
        this.effects.clear(),
        this.handlers.onDrawTick?.(null),
        this.clearShowcaseText(),
        this.bobbing && this.tweens.killTweensOf(this.bobbing),
        (this.bobbing = null),
        (this.shownEvent = this.view.event?.seq ?? 0),
        this.drawTable());
      for (let { image: e } of this.pileImages) this.discard(e);
      ((this.pileImages = []),
        this.view.top &&
          this.pileImages.push({
            id: this.view.top.card.id,
            image: this.pileImage(this.view.top.card, 0),
          }));
      for (let e of this.handImages.values()) this.discard(e);
      (this.handImages.clear(),
        this.arriving.clear(),
        (this.drawQueue = []),
        this.drawTimer?.remove(),
        (this.drawTimer = null));
      for (let e of this.seatFans.values()) this.discardFan(e);
      (this.seatFans.clear(), this.resetDrawParticles());
      let r = this.dealing && this.time.now - this.dealStarted < $t;
      (this.stopDealShow(), this.syncStock());
      let i = (e || r) && !P() && this.view.seats.length > 0 && !!this.view.top;
      (this.syncHand(!1),
        this.syncSeats(null, !1),
        this.setElement(this.view.top?.color ?? null, !1),
        i ? this.dealShow() : this.syncTurn(),
        this.syncPending(null),
        this.renderDim(!1),
        this.emitSeats());
    }
    dealShow() {
      let { board: e, stock: t, discard: n, pileScale: r } = this.frame,
        i = this.view.seats;
      ((this.dealing = !0),
        (this.dealStarted = this.time.now),
        this.handlers.onDealing?.(!0),
        this.handlers.onTurnShown?.(``),
        (this.litIndex = -1),
        this.layHand(),
        this.syncSeats(null, !1),
        this.setElement(null, !1));
      let a = [...this.handSlots().keys()].map((e) => this.handImages.get(e)).filter((e) => !!e),
        o = i.map((e, t) => (t === 0 ? a : (this.seatFans.get(e.seat)?.cards ?? []))),
        s = [...o.flat(), ...this.stockImages, ...this.pileImages.map(({ image: e }) => e)];
      for (let e of s) e.setVisible(!1);
      this.syncDrawParticles(!1);
      let c = Array.from({ length: 4 }, (t, n) =>
          this.dealImage(
            this.add
              .image(e.cx - n * 1.5, e.cy - n * 2.5, b)
              .setScale(r * 0.6)
              .setAlpha(0)
              .setDepth(24 + n * 0.01),
          ),
        ),
        l = (e, t) => this.dealTimers.push(this.time.delayedCall(e, t));
      this.tweens.add({ targets: c, scale: r, alpha: 1, duration: 200, ease: `Back.easeOut` });
      let u = 44 * r * 0.7;
      [0, 1].forEach((t) => {
        l(Jt + t * 280, () =>
          c.forEach((n, r) =>
            this.tweens.add({
              targets: n,
              x: e.cx + (r % 2 ? u : -u),
              angle: r % 2 ? 6 : -6,
              duration: 130,
              yoyo: !0,
              ease: `Sine.easeInOut`,
              onYoyo: () => n.setDepth(24 + ((r + 1 + t) % 4) * 0.01),
            }),
          ),
        );
      });
      let d = o.reduce((e, t) => e + t.length, 0),
        f = i.map((e, t) => (t === 0 ? a.length : e.cardCount)),
        p = Math.max(0, ...f),
        m = Math.min(Zt, Xt / Math.max(1, p * i.length)),
        h = 0;
      for (let e = 0; e < p; e++)
        for (let t = 1; t <= i.length; t++) {
          let n = t % i.length;
          if (e >= f[n]) continue;
          let r = o[n][Math.min(e, o[n].length - 1)],
            a = Yt + h * m,
            s = d <= 24 || h % 2 == 0;
          (h++, !(!r || e >= o[n].length) && l(a, () => this.dealCard(r, n === 0 && i[0].isMe, s)));
        }
      let g = Yt + h * m + en;
      (l(g, () =>
        c.forEach((e, n) =>
          this.tweens.add({
            targets: e,
            x: t.x - n * 1.5,
            y: t.y - n * 2.5,
            angle: 0,
            duration: 260,
            ease: `Cubic.easeInOut`,
          }),
        ),
      ),
        l(g + 280, () => {
          for (let e of c) e.destroy();
          for (let e of this.stockImages) e.setVisible(!0);
          let e = this.pileImages.at(-1)?.image;
          if (!e) return;
          let i = this.dealImage(this.add.image(t.x, t.y, b).setScale(r).setDepth(25));
          (this.handlers.onDealCard?.(),
            this.tweens.chain({
              targets: i,
              tweens: [
                {
                  x: (t.x + n.x) / 2,
                  y: n.y - 10,
                  scaleX: 0,
                  duration: 150,
                  ease: `Sine.easeIn`,
                  onComplete: () => i.setTexture(e.texture.key),
                },
                {
                  x: e.x,
                  y: e.y,
                  angle: e.angle,
                  scaleX: r,
                  duration: 170,
                  ease: `Sine.easeOut`,
                  onComplete: () => {
                    (i.destroy(),
                      e.setVisible(!0),
                      this.setElement(this.view.top?.color ?? null, !1));
                  },
                },
              ],
            }));
        }),
        l(g + 280 + 340, () => this.endDealShow()));
    }
    dealCard(e, t, n) {
      let { board: r, pileScale: i } = this.frame,
        a = this.dealImage(this.add.image(r.cx, r.cy, b).setScale(i).setDepth(26));
      (n && this.handlers.onDealCard?.(),
        this.tweens.add({
          targets: a,
          x: e.x,
          y: e.y,
          angle: yn(0, e.angle),
          scale: e.scaleY,
          duration: Qt,
          ease: `Cubic.easeOut`,
          onComplete: () => {
            if ((a.destroy(), e.setVisible(!0), !t)) return;
            let n = e.scaleY;
            (e.setScale(0, n),
              this.tweens.add({ targets: e, scaleX: n, duration: 140, ease: `Sine.easeOut` }));
          },
        }));
    }
    dealImage(e) {
      return (this.dealObjects.push(e), e);
    }
    endDealShow() {
      (this.stopDealShow(),
        this.element !== (this.view.top?.color ?? null) &&
          this.setElement(this.view.top?.color ?? null, !1),
        this.syncElementLabel(),
        this.syncStock(),
        this.syncTurn());
    }
    stopDealShow() {
      for (let e of this.dealTimers) e.remove();
      this.dealTimers = [];
      for (let e of this.dealObjects) (this.tweens.killTweensOf(e), e.destroy());
      if (((this.dealObjects = []), this.dealing)) {
        ((this.dealing = !1), this.handlers.onDealing?.(!1));
        for (let e of [
          ...this.handImages.values(),
          ...[...this.seatFans.values()].flatMap((e) => e.cards),
          ...this.stockImages,
          ...this.pileImages.map(({ image: e }) => e),
        ])
          e.setVisible(!0);
        this.layHand();
      }
    }
    drawTable() {
      let { table: e } = this.frame;
      (this.tableImage.setPosition(Math.round(e.x), Math.round(e.y)).setScale(e.scale),
        this.floor?.layout(Math.round(e.x), Math.round(e.y), e.scale));
      let t = this.plateBoxes(),
        n = { x: Math.round(e.x) + (rn * e.scale) / 2, y: Math.round(e.y) + (rn * e.scale) / 2 };
      (this.rim.layout(n, e.scale, t), this.syncElementLabel());
    }
    setElement(e, t) {
      ((this.element = e),
        this.rim.setElement(
          e && this.view.top ? e : null,
          e ? hn(this.art.table.tint[e]) : 16777215,
        ),
        this.floor?.show(e, t),
        this.syncElementLabel());
    }
    syncElementLabel() {
      let e = !!(this.dealing || this.deferral || this.elementTimer || this.elementComing),
        t = Oe(this.view.top, this.element, e);
      if (!t) {
        this.elementLabel.setVisible(!1);
        return;
      }
      let n = this.elementLabelAt();
      this.elementLabel
        .setVisible(!0)
        .setText(h[t])
        .setColor(this.art.table.tint[t])
        .setFontSize(this.elementFont())
        .setPosition(n.x, n.y);
    }
    syncElement(e) {
      let t = this.view.top?.color ?? null;
      if (this.elementTimer || this.elementComing || t === this.element) return;
      let n = this.view.top?.card;
      if (!t || !n || this.element === null || (n.value !== `wild` && n.value !== `wild4`)) {
        this.setElement(t, !0);
        return;
      }
      let r = () => {
          this.elementTimer = null;
          let e = this.view.top?.color ?? null;
          if (!e || e === this.element) return;
          let t = this.view.top?.card.value;
          if (t !== `wild` && t !== `wild4`) {
            this.setElement(e, !0);
            return;
          }
          let { board: n, stage: r } = this.frame,
            i = Math.max(2, Math.min(6, Math.floor((Math.min(r.width, r.height) * 0.3) / 32)));
          ((this.elementComing = !0),
            this.syncElementLabel(),
            this.effects.elementChange(e, { x: n.cx, y: n.cy }, i, () => {
              ((this.elementComing = !1),
                this.setElement(this.view.top?.color ?? e, !0),
                P() ? this.syncTurn() : this.holdTurn(Ge - 260));
            }));
        },
        i = e > 0 && !P() ? (e - 1) * 260 + en : 0;
      i
        ? ((this.elementTimer = this.time.delayedCall(i, () => {
            ((this.elementTimer = null), r(), this.syncTurn());
          })),
          this.syncElementLabel())
        : r();
    }
    countDraw(e) {
      let t = this.view.drawCount;
      t < 2 ||
        this.effects.drawPenalty(t, 260, en, (t) =>
          this.handlers.onDrawTick?.({ seat: e, count: t }),
        );
    }
    turnIndex() {
      return this.view.top ? this.view.seats.findIndex((e) => e.isTurn) : -1;
    }
    seatFocus(e) {
      let t = this.spots[e];
      return t
        ? t.focus
        : { x: this.frame.width / 2, y: this.mineAnchorY() - this.seatCard().h / 2 };
    }
    syncTurn() {
      if (this.dealing || (this.turnHeld() && this.turnShown?.frame === this.frame)) return;
      let e = this.turnIndex();
      (this.turnShown?.index !== e || this.turnShown.frame !== this.frame) &&
        ((this.turnShown = { index: e, frame: this.frame }),
        this.handlers.onTurnShown?.(e >= 0 ? this.view.seats[e].seat : ``),
        this.light(e));
    }
    light(e) {
      if (!(this.litIndex === e && e >= 0)) {
        this.litIndex = e;
        for (let [e, t] of this.waves)
          (!e.active || this.time.now >= t.until) && this.waves.delete(e);
        (this.deferral?.drew !== this.view.seats[0]?.seat && this.layHand(!0),
          this.syncSeats(null, !1, this.deferral?.drew ?? null, !0));
      }
    }
    renderDim(e) {
      let { width: t, height: n } = this.frame;
      (this.dim.setSize(t, n), this.tweens.killTweensOf(this.dim));
      let r = this.view.dimmed ? 0.35 : 0;
      e && !P()
        ? this.tweens.add({ targets: this.dim, alpha: r, duration: 300 })
        : this.dim.setAlpha(r);
    }
    discard(e) {
      (this.tweens.killTweensOf(e), this.waves.delete(e), e.destroy());
    }
    discardFan(e) {
      for (let t of e.cards) this.discard(t);
      (this.tweens.killTweensOf(e.uno), e.uno.destroy());
    }
    syncPending(e) {
      let t = this.view.pendingDraw;
      if ((this.tweens.killTweensOf(this.pendingLabel), !t)) {
        this.pendingLabel.setVisible(!1);
        return;
      }
      let n = this.stackLabelAt();
      (this.pendingLabel
        .setVisible(!0)
        .setText(`+${t}`)
        .setScale(1)
        .setOrigin(0.5, 1)
        .setFontSize(this.stackFont())
        .setPosition(n.x, n.y),
        !P() &&
          e !== null &&
          e !== t &&
          this.tweens.add({
            targets: this.pendingLabel,
            scale: { from: 1.35, to: 1 },
            duration: 240,
            ease: `Back.easeOut`,
          }));
    }
    seatSpot(e) {
      let t = this.view.seats.findIndex((t) => t.seat === e),
        n = this.seatFocus(Math.max(0, t));
      return t > 0 ? n : { x: n.x, y: n.y - 34 * this.frame.stage.unit };
    }
    stamp(e, t, n, r = 1, i = 0) {
      let { stage: a } = this.frame,
        o = this.add
          .text(t.x, t.y, e, {
            padding: Z,
            fontFamily: fe,
            fontStyle: `900`,
            color: n,
            stroke: `#1a0d08`,
            strokeThickness: Math.round(6 * r),
          })
          .setOrigin(0.5)
          .setDepth(28)
          .setAngle(-8)
          .setFontSize(Math.round(Math.max(20, 26 * a.unit) * r));
      if ((o.setX(F.Math.Clamp(t.x, o.width / 2 + 4, a.width - o.width / 2 - 4)), P())) {
        this.time.delayedCall(1300 + i, () => o.destroy());
        return;
      }
      (o.setScale(0.3).setAlpha(0),
        this.tweens.add({
          targets: o,
          scale: 1,
          alpha: 1,
          delay: i,
          duration: 220,
          ease: `Back.easeOut`,
        }),
        this.tweens.add({
          targets: o,
          alpha: 0,
          y: t.y - 14,
          delay: i + 1150,
          duration: 380,
          onComplete: () => o.destroy(),
        }));
    }
    flush(e) {
      let t = this.view.seats[0]?.seat,
        n = e === t ? [...this.handImages.values()] : (this.seatFans.get(e)?.cards ?? []);
      for (let e of n) e.setTint(16743018);
      this.time.delayedCall(450, () => {
        for (let e of n) e.active && e.clearTint();
        e === t ? this.layHand() : this.syncSeats(null, !1, this.deferral?.drew ?? null);
      });
    }
    showEvent(e) {
      let t = !P(),
        n = this.view.seats[0]?.seat;
      switch (e.kind) {
        case `skip`:
          this.flush(e.target);
          break;
        case `reverse`:
          e.target && this.flush(e.target);
          break;
        case `draw`:
          (this.flush(e.target), e.target === n && t && this.cameras.main.shake(220, 0.008));
          break;
        case `color`:
          break;
        case `caught`:
          (this.stamp(`BỊ BẮT! +2 LÁ`, this.seatSpot(e.target), `#ff9a3c`, 1.1),
            this.flush(e.target));
      }
    }
    showRoundOver(e) {
      let t = this.seatSpot(e.winner);
      pe(this, this.frame.stage, t.x, t.y, `+${e.points}`, `info`, {
        size: 34,
        color: `#f2c23a`,
        durationMs: 2600,
      });
    }
    pileImage(e, t) {
      let { discard: n, pileScale: r } = this.frame,
        i = ((e.id * 37) % 25) - 12;
      return this.add
        .image(n.x, n.y, S(e))
        .setScale(r)
        .setAngle(i)
        .setDepth(2 + t * 0.01);
    }
    clearShowcaseText() {
      this.showcaseText &&=
        (this.tweens.killTweensOf(this.showcaseText), this.showcaseText.destroy(), null);
    }
    showCardFunction(e, t) {
      let n =
        e === `skip`
          ? `BỎ LƯỢT`
          : e === `reverse`
            ? `ĐẢO CHIỀU`
            : e === `draw2`
              ? `+2 LÁ`
              : e === `wild`
                ? `ĐỔI MÀU`
                : e === `wild4`
                  ? `ĐỔI MÀU
+4 LÁ`
                  : ``;
      if (!n) return;
      this.clearShowcaseText();
      let { board: r, stage: i } = this.frame,
        a = r.cx + (44 * t) / 2 + Math.max(8, 10 * i.unit),
        o = Math.max(64, r.x1 - a - 4),
        s = this.add
          .text(a - 8, r.cy, n, {
            padding: Z,
            fontFamily: fe,
            fontStyle: `900`,
            fontSize: `${Math.round(Math.max(16, Math.min(28 * i.unit, o / 4)))}px`,
            color: `#fff2a8`,
            stroke: `#1a0d08`,
            strokeThickness: 6,
            align: `left`,
            wordWrap: { width: o },
          })
          .setOrigin(0, 0.5)
          .setDepth(27)
          .setAlpha(0)
          .setScale(0.82);
      ((this.showcaseText = s),
        this.tweens.chain({
          targets: s,
          tweens: [
            { alpha: 1, x: a, scale: 1, delay: 160, duration: 180, ease: `Back.easeOut` },
            { alpha: 1, duration: 390 },
            {
              alpha: 0,
              x: a + 8,
              duration: 180,
              ease: `Sine.easeIn`,
              onComplete: () => {
                (this.showcaseText === s && (this.showcaseText = null), s.destroy());
              },
            },
          ],
        }));
    }
    syncPile(e) {
      let t = this.view.top;
      if (!t || t.card.id === e.top?.card.id) return !1;
      let n = !P(),
        r = this.pileImage(t.card, this.pileImages.length),
        i = { x: r.x, y: r.y, angle: r.angle, scale: r.scaleX },
        a = this.flightStart(t.card, this.view.playedBy);
      for (this.pileImages.push({ id: t.card.id, image: r }); this.pileImages.length > tn;)
        this.discard(this.pileImages.shift().image);
      if (!n) return !1;
      r.setPosition(a.x, a.y).setAngle(a.angle).setScale(a.scale).setDepth(25);
      let o = t.card.value === `wild4` || t.card.value === `draw2`,
        s = () => {
          (r.setDepth(2 + this.pileImages.length * 0.01),
            this.tweens.add({ targets: r, scale: i.scale, duration: 110, ease: `Back.easeOut` }),
            o && this.cameras.main.shake(160, 0.006));
        };
      if (!De(t.card.value))
        return (
          this.tweens.add({
            targets: r,
            x: i.x,
            y: i.y,
            angle: i.angle,
            scale: i.scale * 1.15,
            duration: 330,
            ease: `Cubic.easeOut`,
            onComplete: s,
          }),
          this.holdTurn(Kt),
          !1
        );
      let { board: c, stage: l } = this.frame,
        u = Math.min(i.scale * 2, (l.height * 0.42) / 68, (l.width * 0.4) / 44);
      return (
        this.showCardFunction(t.card.value, u),
        this.tweens.chain({
          targets: r,
          tweens: [
            { x: c.cx, y: c.cy, angle: 0, scale: u, duration: 280, ease: `Back.easeOut` },
            { scale: u * 1.04, duration: 210, yoyo: !0, ease: `Sine.easeInOut` },
            {
              x: i.x,
              y: i.y,
              angle: i.angle,
              scale: i.scale * 1.12,
              duration: 240,
              ease: `Cubic.easeIn`,
              onComplete: s,
            },
          ],
        }),
        !0
      );
    }
    flightStart(e, t) {
      let n = this.handImages.get(e.id);
      if (n) {
        let t = { x: n.x, y: n.y, angle: n.angle, scale: n.scaleX };
        return (
          this.discard(n),
          this.handImages.delete(e.id),
          this.arriving.delete(e.id),
          this.pending?.id === e.id && this.clearPending(),
          t
        );
      }
      let r = this.view.seats.findIndex((e) => e.seat === t),
        { hand: i } = this.frame;
      if (r === 0) return { x: (i.x0 + i.x1) / 2, y: i.y, angle: 0, scale: i.scale };
      let a = this.spots[r];
      return a
        ? { ...this.fanShown(a), angle: vn(a.side), scale: this.frame.seatScale }
        : { ...this.frame.stock, angle: 0, scale: this.frame.seatScale };
    }
    fanShown(e) {
      let t = this.fanDepth();
      return e.side === `top`
        ? { x: e.fan.x, y: this.view.insets.top + t / 2 }
        : { x: e.side === `left` ? t / 2 : this.frame.width - t / 2, y: e.fan.y };
    }
    syncStock() {
      let { stock: e, pileScale: t } = this.frame,
        { stockCount: n, canDraw: r } = this.view,
        i = Math.min(4, Math.ceil(n / 8));
      for (; this.stockImages.length > i;) this.discard(this.stockImages.pop());
      for (let n = 0; n < i; n++) {
        let r = this.stockImages[n];
        (r ||
          ((r = this.add.image(0, 0, b).setDepth(3 + n * 0.01)),
          r.on(`pointerdown`, (e) => {
            this.stockPress = { x: e.x, y: e.y };
          }),
          r.on(`pointerup`, (e) => {
            let t = this.stockPress;
            ((this.stockPress = null),
              !(!t || this.press?.dragging || Math.hypot(e.x - t.x, e.y - t.y) >= Gt) &&
                this.view.canDraw &&
                this.handlers.onDraw());
          }),
          this.stockImages.push(r)),
          r === this.bobbing
            ? r.setX(e.x - n * 1.5).setScale(t)
            : r.setPosition(e.x - n * 1.5, e.y - n * 2.5).setScale(t));
      }
      for (let e of this.stockImages)
        r ? e.setInteractive({ cursor: `pointer` }) : e.disableInteractive();
      this.syncDrawParticles(r && i > 0);
      let a = r && !P() ? (this.stockImages.at(-1) ?? null) : null;
      if (a !== this.bobbing) {
        if (this.bobbing?.active) {
          this.tweens.killTweensOf(this.bobbing);
          let t = this.stockImages.indexOf(this.bobbing);
          t >= 0 &&
            this.tweens.add({
              targets: this.bobbing,
              y: e.y - t * 2.5,
              duration: 200,
              ease: `Sine.easeOut`,
            });
        }
        if (((this.bobbing = a), a)) {
          let t = e.y - (this.stockImages.length - 1) * 2.5;
          (a.setY(t),
            this.tweens.add({
              targets: a,
              y: t - 4,
              duration: 800,
              yoyo: !0,
              repeat: -1,
              ease: `Sine.easeInOut`,
            }));
        }
      }
    }
    resetDrawParticles() {
      this.drawParticles?.destroy();
      let e = 44 * this.frame.pileScale,
        t = 68 * this.frame.pileScale;
      this.drawParticles = this.add
        .particles(0, 0, nn, {
          x: { min: -e * 0.42, max: e * 0.42 },
          y: { min: -t * 0.36, max: t * 0.36 },
          lifespan: { min: 900, max: 1600 },
          frequency: 190,
          speedX: { min: -8, max: 8 },
          speedY: { min: -30, max: -14 },
          scale: { start: 0.7, end: 0.12 },
          alpha: { start: 0.85, end: 0 },
          tint: [16777215, 16773018, 15909434],
          blendMode: F.BlendModes.ADD,
          emitting: !1,
        })
        .setDepth(5);
    }
    syncDrawParticles(e) {
      let t = this.drawParticles;
      if (!t) return;
      t.setPosition(this.frame.stock.x, this.frame.stock.y);
      let n = e && !P();
      n && !t.emitting ? t.start() : !n && t.emitting && t.stop();
    }
    handMood() {
      return !this.view.seats[0] || !this.view.top ? `idle` : this.litIndex === 0 ? `turn` : `wait`;
    }
    handSlots() {
      let { hand: e } = this.frame,
        t = this.handCards().filter((e) => !this.drawQueue.includes(e.card.id)),
        n = 44 * e.scale,
        r = e.x1 - e.x0,
        i = n * 1.08,
        a = t.length > 1 && t.length * i > r ? Math.max(n * 0.26, (r - n) / (t.length - 1)) : i,
        o = (e.x0 + e.x1) / 2,
        s = o - ((t.length - 1) * a) / 2,
        c = e.y - (this.handMood() === `turn` ? Pt * e.scale : 0),
        l = Math.max(((t.length - 1) * a) / 2, n * 4);
      return new Map(
        t.map((t, n) => {
          let r = s + n * a,
            i = (r - o) / l;
          return [
            t.card.id,
            {
              x: r,
              y: c - Ut * e.scale * (1 - i * i),
              angle: i * Wt,
              depth: 10 + n * 0.01,
              index: n,
            },
          ];
        }),
      );
    }
    handRest(e, t) {
      let { scale: n } = this.frame.hand,
        r = e.card.id >= 0,
        i = r && this.view.pickedId === e.card.id,
        a = r && this.view.canPick && this.hovered === e.card.id,
        o = this.view.seats[0],
        s = !r && o && !o.isMe && t.index === this.view.nudges?.[o.seat],
        c = i ? Nt : a ? Mt : s ? Ht : 0,
        l =
          r &&
          this.view.pickedId !== null &&
          this.view.hand.some((e) => e.card.id === this.view.pickedId),
        u = i ? `none` : l ? `unpicked` : this.handMood() === `wait` ? `wait` : `none`,
        d = F.Math.DegToRad(t.angle);
      return {
        x: t.x + Math.sin(d) * c * n,
        y: t.y - Math.cos(d) * c * n,
        angle: t.angle,
        tint: u,
        depth: t.depth,
      };
    }
    handCards() {
      let e = this.dragOrder ?? this.order;
      if (!e) return [...this.view.hand].sort((e, t) => Cn(e.card) - Cn(t.card));
      let t = new Map(this.view.hand.map((e) => [e.card.id, e])),
        n = new Set(e);
      return [
        ...e.flatMap((e) => t.get(e) ?? []),
        ...this.view.hand.filter((e) => !n.has(e.card.id)),
      ];
    }
    heldCard(e) {
      return this.pending?.id === e || (this.press?.dragging === !0 && this.press.id === e);
    }
    entry(e) {
      return this.view.hand.find((t) => t.card.id === e) ?? null;
    }
    syncHand(e, t = 260) {
      let n = new Set(this.view.hand.map((e) => e.card.id));
      this.drawQueue = this.drawQueue.filter((e) => n.has(e));
      for (let [e, t] of this.handImages)
        n.has(e) ||
          this.pending?.id === e ||
          (this.discard(t), this.handImages.delete(e), this.arriving.delete(e));
      if (e && !P()) {
        for (let e of n)
          !this.handImages.has(e) && !this.drawQueue.includes(e) && this.drawQueue.push(e);
        this.drawStep = t;
      }
      (this.layHand(), this.drawQueue.length && !this.drawTimer && this.drawNext());
    }
    layHand(e = !1) {
      let t = this.handSlots(),
        { scale: n } = this.frame.hand,
        r = !P(),
        i = [...t.keys()],
        a = e && this.handMood() === `turn`;
      for (let o of this.view.hand) {
        let s = o.card.id,
          c = t.get(s);
        if (!c || this.heldCard(s) || this.arriving.has(s)) continue;
        let l = this.handRest(o, c),
          u = this.handImages.get(s);
        if (
          (u ||
            ((u = this.add.image(l.x, l.y, wn(o.card)).setScale(n).setAngle(l.angle)),
            this.handImages.set(s, u),
            this.wireCard(u, s)),
          u.setTexture(wn(o.card)).setDepth(l.depth),
          (u.input.cursor = this.view.canPick && s >= 0 ? `pointer` : `default`),
          !a && this.riding(u, l.x, l.y, l.angle))
        )
          continue;
        this.tweens.killTweensOf(u);
        let d = u,
          f = a ? i.indexOf(s) * Vt(i.length) : e && r ? i.indexOf(s) * Ft : 0;
        if ((f || Tn(d, l.tint), a)) {
          let e = F.Math.DegToRad(l.angle),
            t = Rt * n;
          (this.waves.set(d, {
            x: l.x,
            y: l.y,
            angle: l.angle,
            until: this.time.now + f + zt + Bt,
          }),
            this.tweens.chain({
              targets: d,
              tweens: [
                {
                  x: l.x + Math.sin(e) * t,
                  y: l.y - Math.cos(e) * t,
                  scale: n,
                  angle: l.angle,
                  delay: f,
                  duration: zt,
                  ease: `Sine.easeOut`,
                  onStart: () => Tn(d, l.tint),
                },
                { x: l.x, y: l.y, duration: Bt, ease: `Sine.easeInOut` },
              ],
            }));
        } else
          r
            ? this.tweens.add({
                targets: d,
                x: l.x,
                y: l.y,
                scale: n,
                angle: l.angle,
                delay: f,
                duration: f ? 170 : 200,
                ease: `Sine.easeOut`,
                onStart: () => {
                  f && Tn(d, l.tint);
                },
              })
            : d.setPosition(l.x, l.y).setScale(n).setAngle(l.angle);
      }
    }
    riding(e, t, n, r) {
      let i = this.waves.get(e);
      return i
        ? Math.abs(i.x - t) < 0.5 &&
          Math.abs(i.y - n) < 0.5 &&
          Math.abs(F.Math.Angle.ShortestBetween(i.angle, r)) < 0.5 &&
          this.time.now < i.until &&
          e.active
          ? !0
          : (this.waves.delete(e), !1)
        : !1;
    }
    drawNext() {
      this.drawTimer = null;
      let e = this.drawQueue.shift(),
        t = e === void 0 ? null : this.entry(e);
      if (e === void 0 || !t) return;
      let { stock: n, hand: r, pileScale: i } = this.frame,
        a = this.add.image(n.x, n.y, b).setScale(i).setDepth(25);
      (this.handImages.set(e, a), this.wireCard(a, e), this.layHand());
      let o = this.handSlots().get(e),
        s = this.handRest(t, o);
      (this.arriving.add(e),
        this.tweens.add({
          targets: a,
          x: s.x,
          y: s.y,
          angle: s.angle,
          scale: r.scale,
          duration: en,
          ease: `Cubic.easeOut`,
          onUpdate: (e) => {
            e.progress > 0.55 && a.texture.key === `uno-back` && a.setTexture(wn(t.card));
          },
          onComplete: () => {
            (this.arriving.delete(e), this.restCard(e));
          },
        }),
        this.drawQueue.length &&
          (this.drawTimer = this.time.delayedCall(this.drawStep, () => this.drawNext())));
    }
    restCard(e) {
      let t = this.entry(e),
        n = this.handImages.get(e),
        r = this.handSlots().get(e);
      if (!t || !n || !r || this.arriving.has(e) || this.heldCard(e)) return;
      let i = this.handRest(t, r);
      (n.setTexture(wn(t.card)).setDepth(i.depth),
        Tn(n, i.tint),
        this.tweens.killTweensOf(n),
        this.tweens.add({
          targets: n,
          x: i.x,
          y: i.y,
          angle: i.angle,
          scale: this.frame.hand.scale,
          duration: 150,
          ease: `Sine.easeOut`,
        }));
    }
    wireCard(e, t) {
      (e.setInteractive({
        hitArea: new F.Geom.Rectangle(0, 0, 44, 68 + Nt + 1),
        hitAreaCallback: F.Geom.Rectangle.Contains,
        cursor: `default`,
      }),
        e.on(`pointerover`, (e) => {
          e.wasTouch || this.press?.dragging || ((this.hovered = t), this.restCard(t));
        }),
        e.on(`pointerout`, () => {
          this.hovered === t && ((this.hovered = null), this.restCard(t));
        }),
        e.on(`pointerdown`, (e) => {
          this.view.canPick &&
            t >= 0 &&
            !this.pending &&
            !this.dealing &&
            (this.press = { id: t, x: e.x, y: e.y, dragging: !1 });
        }));
    }
    tapCard(e) {
      let t = this.entry(e);
      !t ||
        !this.view.canPick ||
        e < 0 ||
        this.handlers.onPick(this.view.pickedId === e ? null : t.card);
    }
    dragCard(e) {
      let t = this.press;
      if (!t || !e.isDown) return;
      let n = this.handImages.get(t.id);
      if (!n || this.arriving.has(t.id)) return;
      if (!t.dragging) {
        if (Math.hypot(e.x - t.x, e.y - t.y) < Gt) return;
        ((t.dragging = !0),
          (this.hovered = null),
          this.tweens.killTweensOf(n),
          n.setDepth(26).setAngle(0).clearTint());
        let { discard: r, pileScale: i, hand: a, board: o, height: s } = this.frame;
        this.dropRing
          .setPosition(r.x, r.y)
          .setSize(44 * i * 1.9, 68 * i * 1.45)
          .setVisible(!0);
        let c = o.y1 + 4;
        this.handZone
          .setPosition(a.x0 - 4, c)
          .setSize(
            a.x1 - a.x0 + 8,
            Math.min(s - this.view.insets.bottom, a.y + (68 * a.scale) / 2 + 4) - c,
          )
          .setVisible(!0);
      }
      n.setPosition(e.x, e.y);
      let r = e.y < this.frame.board.y1;
      (this.dropRing
        .setStrokeStyle(3, 16777215, r ? 0.9 : 0.35)
        .setFillStyle(16777215, r ? 0.14 : 0.05),
        this.handZone
          .setStrokeStyle(2, 16777215, r ? 0.2 : 0.7)
          .setFillStyle(16777215, r ? 0.02 : 0.08));
      let i = r ? null : this.orderWith(t.id, e.x);
      String(i) !== String(this.dragOrder) && ((this.dragOrder = i), this.layHand());
    }
    orderWith(e, t) {
      let n = this.handSlots(),
        r = [...n.keys()].filter((t) => t !== e),
        i = r.filter((e) => n.get(e).x < t).length;
      return [...r.slice(0, i), e, ...r.slice(i)];
    }
    endDragZones() {
      (this.dropRing.setVisible(!1), this.handZone.setVisible(!1));
    }
    dropCard(e, t) {
      this.endDragZones();
      let n = this.entry(e),
        r = t.y < this.frame.board.y1,
        i = this.dragOrder;
      if (((this.dragOrder = null), !r && i)) {
        ((this.order = i), this.layHand(), this.restCard(e));
        return;
      }
      (i && this.layHand(),
        n && r && this.handlers.onDrop(n.card) && n?.card.color ? this.hold(e) : this.restCard(e));
    }
    hold(e) {
      let t = this.time.delayedCall(1500, () => {
        this.pending?.id === e && ((this.pending = null), this.restCard(e));
      });
      this.pending = { id: e, timer: t };
    }
    clearPending() {
      (this.pending?.timer.remove(), (this.pending = null));
    }
    syncSeats(e, t, n = null, r = !1) {
      let i = !P(),
        { seatScale: a, stock: o, stage: s, narrow: c } = this.frame,
        l = 44 * a;
      this.view.seats.forEach((u, d) => {
        let f = this.spots[d];
        if (!f || u.seat === n) return;
        let p = this.seatFans.get(u.seat);
        p ||
          ((p = {
            cards: [],
            uno: this.add
              .text(0, 0, `Chót?`, {
                padding: Z,
                fontFamily: fe,
                fontStyle: `900`,
                color: `#f2c23a`,
                stroke: `#3a1408`,
                strokeThickness: 5,
              })
              .setOrigin(0.5)
              .setDepth(9)
              .setVisible(!1),
          }),
          this.seatFans.set(u.seat, p));
        let m = u.revealed.length > 0,
          h = m ? u.revealed.length : u.cardCount,
          g = Math.min(12, h),
          _ = p.cards.length;
        for (; p.cards.length > g;) this.discard(p.cards.pop());
        let v = f.side === `top` ? l * 4 : c ? pn - l : this.view.seats.length >= 5 ? l * 2 : l * 4,
          y = Math.min(l * 0.55, v / Math.max(1, g - 1)),
          x = vn(f.side),
          C = this.litIndex === d,
          w = C ? Pt * a : 0,
          T = u.left ? `off` : C || !this.view.top ? `none` : `fan`,
          E = xn(this.view.nudges?.[u.seat], u.cardCount, Math.min(12, u.cardCount)),
          D = y / F.Math.DegToRad(mn),
          O = 0;
        for (let n = 0; n < g; n++) {
          let s = (n - (g - 1) / 2) * mn,
            c = D * Math.sin(F.Math.DegToRad(s)),
            l = D * (1 - Math.cos(F.Math.DegToRad(s))),
            d = w + (!m && E >= 0 && n === E ? Ht * a : 0),
            h = f.side === `top` ? f.fan.x + c : f.fan.x + (f.side === `left` ? d - l : l - d),
            v = f.side === `top` ? f.fan.y - l + d : f.fan.y + c,
            y = x + (f.side === `left` ? s : -s),
            ee = m ? S(u.revealed[n]) : b,
            k = p.cards[n];
          if (
            !k &&
            ((k = this.add
              .image(h, v, ee)
              .setScale(a)
              .setAngle(y)
              .setDepth(6 + n * 0.01)),
            Tn(k, T),
            p.cards.push(k),
            i && (t || (e === u.seat && n >= _)))
          ) {
            (k.setPosition(o.x, o.y).setScale(this.frame.pileScale).setAngle(0),
              this.tweens.add({
                targets: k,
                x: h,
                y: v,
                angle: yn(0, y),
                scale: a,
                delay: O,
                duration: en,
                ease: `Cubic.easeOut`,
              }),
              (O += t ? qt / 2 : 260));
            continue;
          }
          k.setTexture(ee);
          let A = r && C;
          if (!A && this.riding(k, h, v, y)) continue;
          this.tweens.killTweensOf(k);
          let te = yn(k.angle, y),
            j = A ? n * Vt(g) : r && i ? n * Ft : 0,
            M = k;
          if ((j || Tn(M, T), A)) {
            let e = Rt * a,
              t = f.side === `top` ? h : h + (f.side === `left` ? e : -e),
              n = f.side === `top` ? v + e : v;
            (this.waves.set(M, { x: h, y: v, angle: y, until: this.time.now + j + zt + Bt }),
              this.tweens.chain({
                targets: M,
                tweens: [
                  {
                    x: t,
                    y: n,
                    angle: te,
                    scale: a,
                    delay: j,
                    duration: zt,
                    ease: `Sine.easeOut`,
                    onStart: () => Tn(M, T),
                  },
                  { x: h, y: v, duration: Bt, ease: `Sine.easeInOut` },
                ],
              }));
          } else
            i
              ? this.tweens.add({
                  targets: M,
                  x: h,
                  y: v,
                  angle: te,
                  scale: a,
                  delay: j,
                  duration: j ? 170 : 220,
                  ease: `Sine.easeOut`,
                  onStart: () => {
                    j && Tn(M, T);
                  },
                })
              : M.setPosition(h, v).setAngle(y).setScale(a);
        }
        let ee = u.exposed;
        if (ee && !p.uno.visible) {
          let e = this.fanShown(f);
          (p.uno
            .setVisible(!0)
            .setFontSize(Math.round(Math.max(14, 18 * s.unit)))
            .setPosition(F.Math.Clamp(e.x, 30, s.width - 30), e.y),
            i &&
              this.tweens.add({
                targets: p.uno,
                scale: { from: 0.6, to: 1.08 },
                duration: 380,
                yoyo: !0,
                repeat: -1,
                ease: `Sine.easeInOut`,
              }));
        } else
          !ee &&
            p.uno.visible &&
            (this.tweens.killTweensOf(p.uno), p.uno.setVisible(!1).setScale(1));
      });
      for (let [e, t] of this.seatFans)
        this.view.seats.some((t, n) => t.seat === e && n > 0) ||
          (this.discardFan(t), this.seatFans.delete(e));
    }
  },
  vn = (e) => (e === `top` ? 180 : e === `left` ? 90 : -90),
  yn = (e, t) => e + F.Math.Angle.WrapDegrees(t - e),
  bn = (e, t) => JSON.stringify(e ?? {}) === JSON.stringify(t ?? {}),
  xn = (e, t, n) => (e === void 0 || e < 0 || e >= t ? -1 : Math.floor((e * n) / Math.max(t, n))),
  Sn = [`0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `skip`, `reverse`, `draw2`];
function Cn(e) {
  if (e.id < 0) return -e.id;
  let t = (e.id % 1e5) * 1e-6;
  return e.color
    ? s.indexOf(e.color) * 100 + Sn.indexOf(e.value) + t
    : 1e3 + (e.value === `wild4` ? 100 : 0) + t;
}
var wn = (e) => (e.id < 0 ? b : S(e));
function Tn(e, t) {
  t === `off`
    ? e.setTint(7304838)
    : t === `wait`
      ? e.setTint(11778244)
      : t === `fan`
        ? e.setTint(9344162)
        : t === `unpicked`
          ? e.setTint(9870507)
          : e.clearTint();
}
var $ = {
    F2: 87.31,
    G2: 98,
    A2: 110,
    Bb2: 116.54,
    C3: 130.81,
    D3: 146.83,
    E3: 164.81,
    F3: 174.61,
    C4: 261.63,
    Cs4: 277.18,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    G4: 392,
    A4: 440,
    Bb4: 466.16,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
  },
  En = [
    { root: $.D3, fifth: $.A2, tones: [$.D4, $.F4, $.A4, $.D5] },
    { root: $.Bb2, fifth: $.F3, tones: [$.D4, $.F4, $.Bb4, $.D5] },
    { root: $.C3, fifth: $.G2, tones: [$.C4, $.E4, $.G4, $.C5] },
    { root: $.A2, fifth: $.E3, tones: [$.C4, $.E4, $.A4, $.C5] },
    { root: $.D3, fifth: $.A2, tones: [$.D4, $.F4, $.A4, $.D5] },
    { root: $.F2, fifth: $.C3, tones: [$.C4, $.F4, $.A4, $.C5] },
    { root: $.G2, fifth: $.D3, tones: [$.D4, $.G4, $.Bb4, $.D5] },
    { root: $.A2, fifth: $.E3, tones: [$.Cs4, $.E4, $.A4, $.E5] },
  ],
  Dn = 8,
  On = (e) => En.flatMap((t) => Array.from({ length: Dn }, (n, r) => e(t, r))),
  kn = (e) => Array.from({ length: En.length * Dn }, (t, n) => +(e[n % e.length] === `x`)),
  An = [
    [$.A4, 0, 0, $.D5, 0, 0, $.C5, $.A4],
    [$.Bb4, 0, 0, 0, $.F4, 0, 0, 0],
    [$.G4, 0, $.C5, 0, $.E5, 0, $.D5, $.C5],
    [$.A4, 0, 0, 0, 0, 0, $.E4, 0],
    [$.F4, 0, $.A4, 0, $.D5, 0, $.F5, 0],
    [$.E5, 0, 0, $.C5, 0, 0, $.A4, 0],
    [$.Bb4, 0, $.D5, 0, $.G4, 0, $.Bb4, 0],
    [$.A4, 0, 0, 0, 0, 0, 0, 0],
  ].flat(),
  jn = {
    bpm: 84,
    stepsPerBeat: 2,
    voices: [
      {
        layer: 0,
        sound: `triangle`,
        length: 3,
        level: 0.4,
        steps: On((e, t) => (t === 0 ? e.root : t === 4 ? e.fifth : 0)),
      },
      {
        layer: 0,
        sound: `sine`,
        length: 8,
        level: 0.06,
        steps: On((e, t) => (t === 0 ? e.tones[1] : 0)),
      },
      {
        layer: 0,
        sound: `triangle`,
        length: 2,
        level: 0.08,
        steps: On((e, t) => e.tones[[0, 1, 2, 3, 2, 1, 2, 1][t]]),
      },
      { layer: 1, sound: `sine`, length: 2, level: 0.12, steps: An },
      { layer: 1, sound: `square`, length: 2, level: 0.01, steps: An },
      { layer: 2, sound: `kick`, length: 1, level: 0.3, steps: kn(`x.....x.x.......`) },
      { layer: 2, sound: `hat`, length: 1, level: 0.025, steps: kn(`..x...x...x...x.`) },
    ],
    layers: [
      [0.2, 0.5],
      [0.6, 0.95],
    ],
    level: 0.12,
  };
function Mn(e) {
  return e <= 1 ? 1 : e <= 3 ? 0.5 : 0;
}
var Nn = {
    card: (e, t, { start: n, pitch: r }) => {
      (_e(e, t, n, r, 0, 210, 95, 0.075, 0.5),
        R(e, t, n, r, { at: 0, length: 0.03, level: 0.3, filter: `bandpass`, freq: 1900, q: 1.1 }),
        R(e, t, n, r, {
          at: 0.003,
          length: 0.055,
          level: 0.12,
          filter: `lowpass`,
          freq: 700,
          q: 0.8,
        }));
    },
    draw: (e, t, { start: n, pitch: r }) => {
      (R(e, t, n, r, {
        at: 0,
        length: 0.11,
        level: 0.22,
        filter: `bandpass`,
        freq: 1300,
        sweepTo: 2300,
        q: 0.9,
        attack: 0.035,
      }),
        R(e, t, n, r, {
          at: 0.004,
          length: 0.09,
          level: 0.08,
          filter: `lowpass`,
          freq: 900,
          q: 0.7,
          attack: 0.03,
        }),
        R(e, t, n, r, {
          at: 0.095,
          length: 0.025,
          level: 0.07,
          filter: `bandpass`,
          freq: 3e3,
          q: 1.6,
        }));
    },
    uno: N.start,
    skip: N.deselect,
    reverse: N.copy,
    color: N.select,
    caught: N.capture,
    win: N.win,
    lose: N.lose,
    turn: he,
  },
  Pn = {
    card: `place`,
    draw: `select`,
    uno: `place`,
    skip: `heavy`,
    caught: `heavy`,
    reverse: `select`,
    color: `select`,
    win: `win`,
    lose: `loss`,
  },
  Fn = 0.3,
  In = 950 / 1e3;
function Ln(e) {
  let t = ie(Nn, Pn),
    n = e.state !== void 0,
    r = e.state?.game ?? 0,
    i = e.state?.topId ?? -1,
    a = e.state?.topValue ?? ``,
    o = e.state?.drawSeq ?? 0,
    s = e.state?.drawCount ?? 0,
    c = e.state?.unoSeq ?? 0,
    l = e.event?.seq ?? 0,
    u = e.event?.kind ?? ``,
    d = e.matchStatus ?? ``,
    f = e.state?.winner ?? ``,
    { mySeat: p, roomId: m } = e,
    h = (0, z.useRef)(null),
    g = [
      ...(e.players ?? []).map((t) => e.state?.players?.[t.sessionId]?.cardCount ?? 0),
      ...(e.botSeats ?? []).map((e) => e.cardCount),
    ].filter((e) => e > 0);
  (ye(jn, { on: n && d === `playing`, intensity: Mn(g.length ? Math.min(...g) : 7) }),
    (0, z.useEffect)(() => {
      if (!n) {
        h.current = null;
        return;
      }
      let e = `${m}:${r}`,
        g = h.current;
      if (
        ((h.current = { key: e, topId: i, drawSeq: o, unoSeq: c, eventSeq: l, status: d }),
        !g || g.key !== e)
      )
        return;
      let _ = i !== g.topId && i >= 0,
        v = _ && De(a),
        y = v ? In : Fn;
      if (_) {
        let e = a === `draw2` || a === `wild4`;
        t(`card`, { volume: e ? 0.75 : 0.55, rate: e ? 0.85 : 1, pitchJitter: 0.07, delay: y });
      }
      if (o !== g.drawSeq) {
        let e = v ? y + 0.1 : 0;
        for (let n = 0; n < Math.min(s, 6); n++)
          t(`draw`, { volume: 0.5, pitchJitter: 0.12, delay: e + (n * 260) / 1e3 });
      }
      if ((c !== g.unoSeq && t(`uno`, { volume: 0.55 }), l !== g.eventSeq)) {
        let e =
          u === `caught`
            ? `caught`
            : u === `reverse`
              ? `reverse`
              : u === `color`
                ? `color`
                : u === `skip` || u === `draw`
                  ? `skip`
                  : null;
        e && t(e, { volume: 0.45, delay: u === `caught` ? 0 : y + 0.15 });
      }
      g.status === `playing` &&
        d === `won` &&
        t(!p || f === p ? `win` : `lose`, { volume: 0.5, delay: 0.6 });
    }, [s, o, u, l, r, p, t, m, d, n, i, a, c, f]));
  let _ = n && d === `playing` ? (e.state?.currentPlayer ?? ``) : ``,
    v = !!p && _ === p,
    y = (0, z.useRef)({ mine: v, topId: i });
  return (
    (0, z.useEffect)(() => {
      let e = y.current;
      if (((y.current = { mine: v, topId: i }), !v || e.mine)) return;
      let n = i === e.topId ? 0.45 : 1 + (De(a) ? In - Fn : 0);
      t(`turn`, { volume: 0.6, delay: n, category: `game` });
    }, [v, t, i, a]),
    ge(n && e.isMyTurn ? e.turnSecondsLeft : null, 5, 5),
    { dealCard: (0, z.useCallback)(() => t(`draw`, { volume: 0.4, pitchJitter: 0.14 }), [t]) }
  );
}
var Rn = 4e3;
function zn(e, t) {
  let n = (0, z.useRef)(null),
    [r, i] = (0, z.useState)(null),
    a = (n, r) => n !== null && n.key === e && n.refusals === t && r - n.at < 4e3;
  return (
    (0, z.useEffect)(() => {
      if (r === null) return;
      let e = window.setTimeout(() => i(null), Rn);
      return () => window.clearTimeout(e);
    }, [r]),
    {
      busy: r !== null && r.key === e && r.refusals === t,
      free: () => !a(n.current, Date.now()),
      mark: () => {
        let r = { key: e, refusals: t, at: Date.now() };
        ((n.current = r), i(r));
      },
    }
  );
}
function Bn(e, t) {
  return t === null ? -1 : e.findIndex((e) => e.id === t);
}
function Vn(e, t) {
  let n = (0, z.useRef)(-1),
    r = (0, z.useRef)(-1 / 0),
    i = (0, z.useRef)(t),
    a = (0, z.useRef)(null);
  ((0, z.useEffect)(() => {
    i.current = t;
    let o = () => {
      ((a.current = null),
        i.current !== n.current &&
          ((n.current = i.current), (r.current = Date.now()), e(i.current)));
    };
    if (a.current !== null) return;
    let s = r.current + 150 - Date.now();
    s <= 0 ? o() : (a.current = window.setTimeout(o, s));
  }, [t, e]),
    (0, z.useEffect)(
      () => () => {
        a.current !== null && window.clearTimeout(a.current);
      },
      [],
    ));
}
var Hn = e({ default: () => Gn }),
  Un = `#f2c23a`,
  Wn = 1800;
function Gn({ player: e, onHome: t }) {
  let n = ze(),
    { dealCard: r } = Ln(n),
    { insets: i, bottomRef: a } = le(),
    o = n.matchStatus === `won` || n.matchStatus === `draw`,
    { showResult: s, showLobby: c, covered: l, dismissResult: u } = ue(n, { delayMs: o ? Wn : 0 }),
    d = (0, z.useMemo)(() => ve(n), [n]),
    f = w(n.chat.messages),
    [p, h] = (0, z.useState)([]),
    b = p.find((e) => e.place === `mine`)?.y ?? 0,
    [S, C] = (0, z.useState)(null),
    [O, k] = (0, z.useState)(null),
    [A, j] = (0, z.useState)(``),
    [M, ne] = (0, z.useState)({}),
    re = (0, z.useCallback)((e) => {
      ne((t) => (e ? { ...t, [e.seat]: e.count } : {}));
    }, []),
    { reduceMotion: N } = ae(),
    P = te(`uno`, `deck`, g, n.art),
    ie = te(`uno`, `background`, v, n.art),
    se = (0, z.useCallback)((e) => new _n(e, { deck: P, table: ie }), [P, ie]),
    {
      state: F,
      hand: I,
      top: de,
      isMyTurn: fe,
      drew: pe,
      playableIds: me,
      mySeat: L,
      stockCount: he,
      play: ge,
      event: R,
      pendingDraw: _e,
      phase: ye,
      round: be,
      direction: xe,
    } = n,
    [Se, Ce] = (0, z.useState)(!1);
  (0, z.useEffect)(() => () => Ce(!1), [se]);
  let B = fe && !Se,
    V = n.isSpectator,
    Ee = !!L && A === L && B,
    [De, Oe] = (0, z.useState)({ on: !1, count: 0 });
  De.on !== Ee && Oe({ on: Ee, count: De.count + +!!Ee });
  let je = de ? ie.tint[de.color] : Un,
    U = O && !V && I.some((e) => e.id === O.id) ? O : null;
  (O && !U && k(null), S && !ke(S, B, I) && (C(null), O?.id === S.id && k(null)));
  let Ne = B && pe ? (I.at(-1)?.id ?? null) : null,
    [Pe, Ie] = (0, z.useState)(null);
  if (Ne !== Pe) {
    Ie(Ne);
    let e = I.at(-1);
    Ne !== null && e && me.has(Ne) ? k(e) : Pe !== null && O?.id === Pe && k(null);
  }
  let {
      busy: W,
      free: Le,
      mark: Re,
    } = zn(`${de?.card.id ?? -1}:${F?.currentPlayer ?? ``}:${I.length}`, n.refusals),
    Be = (e) => B && !S && !W && me.has(e.id),
    Ve = (e) => {
      Le() && (m(e) ? (k(e), C(e)) : (k(null), Re(), ge(e)));
    },
    We = () => {
      Le() && !W && B && !S && (Re(), n.draw());
    },
    Ge = (e) => (Be(e) ? (Ve(e), !0) : !1),
    Ke = (0, z.useCallback)((e) => {
      (k(e), e && oe(`select`));
    }, []),
    G = (e) => {
      (S && Le() && (k(null), Re(), ge(S, e)), C(null));
    };
  Vn(n.select, Bn(I, U?.id ?? null));
  let qe = (0, z.useMemo)(() => we(d), [d]),
    Je = (0, z.useMemo)(() => (V ? Te(qe[0]) : I.map((e) => ({ card: e }))), [I, qe, V]),
    K = n.matchStatus === `playing` || (o && !c),
    Ye = F?.roundWinner ?? ``,
    q = F?.roundPoints ?? 0,
    J = n.targetScore,
    Y = K ? `${F?.game ?? 0}:${be}` : ``,
    Xe = n.state !== void 0,
    [Ze, Qe] = (0, z.useState)({ key: Xe ? Y : null, fresh: !1 }),
    $e = (F?.secondsLeft ?? -1) < 0 || (F?.secondsLeft ?? 0) >= (F?.turnSeconds ?? 0);
  Xe && Ze.key !== Y && Qe({ key: Y, fresh: Ze.key !== null && Y !== `` && $e });
  let et = (0, z.useMemo)(
    () => ({
      dealKey: Y,
      freshDeal: Ze.fresh,
      top: K ? de : null,
      playedBy: F?.playedBy ?? ``,
      direction: xe,
      hand: K ? Je : [],
      canPick: !V && !S,
      canDraw: B && !pe && !S && !W,
      pickedId: U?.id ?? null,
      seats: K ? qe : [],
      stockCount: K ? he : 0,
      drawSeq: F?.drawSeq ?? 0,
      drawSeat: F?.drawSeat ?? ``,
      drawCount: F?.drawCount ?? 0,
      pendingDraw: K ? _e : 0,
      event: K ? R : null,
      roundOver: K && ye === `roundOver` && Ye && J > 0 ? { winner: Ye, points: q } : null,
      celebrate: o && !!L && F?.winner === L,
      insets: i,
      dimmed: l,
      nudges: K ? n.nudges : void 0,
    }),
    [
      U,
      l,
      Y,
      Ze.fresh,
      xe,
      pe,
      R,
      o,
      Je,
      K,
      i,
      B,
      L,
      _e,
      ye,
      qe,
      V,
      F?.drawCount,
      F?.drawSeat,
      F?.drawSeq,
      F?.playedBy,
      q,
      Ye,
      F?.winner,
      he,
      J,
      de,
      S,
      W,
      n.nudges,
    ],
  );
  return (0, H.jsx)(E, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    music: !0,
    playStatus: n.isMyTurn ? `Đến lượt bạn` : V ? `Đang xem Elementia` : `Đang chơi Elementia`,
    settings: (0, H.jsx)(_, { session: n, art: (0, H.jsx)(x, { session: n, slots: y }) }),
    canvas: (0, H.jsxs)(`div`, {
      className: `uno-theme uno-stage`,
      "data-calm": N || void 0,
      style: b ? { "--uno-picker-room": `${b}px` } : void 0,
      children: [
        (0, H.jsx)(ce, {
          createScene: se,
          handlers: {
            onPick: Ke,
            onDrop: Ge,
            onDraw: We,
            onSeats: h,
            onDrawTick: re,
            onTurnShown: j,
            onDealing: Ce,
            onDealCard: r,
          },
          view: et,
          size: jt,
          className: `uno-board`,
          label: `Bàn Elementia`,
        }),
        (0, H.jsxs)(`div`, {
          className: `uno-overlays`,
          children: [
            K &&
              !l &&
              (0, H.jsx)(He, {
                session: d,
                anchors: p,
                bubbles: f,
                element: je,
                turnSeat: A,
                ticks: M,
              }),
            K &&
              !l &&
              De.count > 0 &&
              Ee &&
              !N &&
              (0, H.jsx)(`div`, { className: `uno-edge-flash`, "aria-hidden": `true` }, De.count),
            K && !l && (0, H.jsx)(Me, { session: n }),
            S && B && (0, H.jsx)(Fe, { onPick: G, onCancel: () => C(null), table: ie }),
            s && (0, H.jsx)(T, { result: Ue(ve(n)), onNext: u }),
            c && (0, H.jsx)(Kn, { session: n, bubbles: f }),
            (0, H.jsx)(ee, {
              dockRef: a,
              className: `uno-bottom`,
              children: V
                ? (0, H.jsx)(D, { session: n })
                : (0, H.jsx)(Ae, {
                    session: n,
                    onDraw: We,
                    busy: W || Se || !!S,
                    playPicked:
                      K && n.matchStatus === `playing` && ye === `turn`
                        ? {
                            ready: !!(U && Be(U)),
                            onPlay: () => {
                              U && Be(U) && Ve(U);
                            },
                          }
                        : null,
                  }),
            }),
          ],
        }),
      ],
    }),
  });
}
function Kn({ session: e, bubbles: t }) {
  let [n, i] = (0, z.useState)(null),
    a = (0, z.useCallback)(() => i(null), []),
    o = !!(e.sessionId && e.sessionId === e.ownerSessionId) && e.matchStatus !== `playing`,
    s = e.players.length + e.bots.length,
    c = e.bots.map((t, n) => ({
      id: `bot:${t}`,
      name: t,
      avatar: W(t),
      status: { label: `Máy` },
      ...(o
        ? {
            onSelect: (t) =>
              i({
                anchor: t,
                items: [
                  { label: `Bỏ máy`, icon: xe, tone: `danger`, onPick: () => e.removeBot(n) },
                ],
              }),
          }
        : {}),
    }));
  return (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsx)(se, {
        session: e,
        bubbles: t,
        startBlockedReason: s < 2 ? `Cần ít nhất 2 người: chạm một chỗ trống để thêm máy.` : null,
        extraEntries: c,
        ...(o && s < r
          ? {
              onEmptySelect: (t) =>
                i({ anchor: t, items: [{ label: `Thêm máy`, icon: be, onPick: e.addBot }] }),
            }
          : {}),
      }),
      n && o && (0, H.jsx)(Se, { anchor: n.anchor, items: n.items, onClose: a }),
    ],
  });
}
export { ft as a, Gn as default, pt as i, lt as n, dt as r, Hn as t };
