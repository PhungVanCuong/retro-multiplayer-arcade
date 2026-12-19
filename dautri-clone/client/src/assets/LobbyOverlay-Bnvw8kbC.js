import { Dt as e } from "./dist-BHXiPZMe.js";
import {
  _ as t,
  c as n,
  d as r,
  f as i,
  g as a,
  h as o,
  p as s,
  s as c,
  v as l,
  y as u,
} from "./useGameSession-BmMjMxGP.js";
import { s as d } from "./ranked-CFpZhC6v.js";
import { t as f } from "./react-Cvdyeg_0.js";
import { t as p } from "./jsx-runtime-NZYk81nU.js";
import { _ as m, h, m as g, vt as _ } from "./index-CZ_B3WAM.js";
var v = f();
function y(e, t, n) {
  return e.players.map((r) => {
    let i = r.sessionId === e.ownerSessionId;
    return {
      id: r.sessionId,
      name: r.name,
      avatar: r.avatar,
      me: r.sessionId === e.sessionId,
      ...(r.level ? { level: r.level } : {}),
      status: r.left
        ? { label: `Đã rời phòng`, tone: `warn` }
        : r.connected === !1
          ? { label: `Mất kết nối`, tone: `warn` }
          : e.ranked
            ? { label: r.rating ? d(r.rating, r.rated ?? !0) : `` }
            : i
              ? { label: `Chủ phòng`, tone: `host` }
              : r.ready
                ? { label: `Sẵn sàng`, tone: `ready` }
                : { label: `Chưa sẵn sàng`, tone: `idle` },
      bubble: t?.[r.sessionId],
      ...(n ? { onSelect: () => n(r.sessionId) } : {}),
    };
  });
}
var b = p();
function x({ session: e, onFindMatch: t }) {
  return e.matchStatus !== `won` && e.matchStatus !== `draw`
    ? (0, b.jsx)(`div`, {
        className: `lobby-actions`,
        children: (0, b.jsx)(`p`, {
          className: `ranked-change`,
          role: `status`,
          children: `Đang chờ đối thủ vào trận…`,
        }),
      })
    : (0, b.jsx)(`div`, {
        className: `lobby-actions`,
        children:
          t &&
          (0, b.jsx)(`button`, {
            type: `button`,
            className: `btn btn--light`,
            "data-cue": !0,
            onClick: t,
            children: `Tìm trận mới`,
          }),
      });
}
function S({ secondsLeft: e, anchor: t, isHost: n }) {
  if (e <= 0) return null;
  let r = `${Math.floor(e / 60)}:${String(e % 60).padStart(2, `0`)}`;
  return (0, b.jsxs)(u, {
    anchor: t,
    children: [
      n ? `Bạn cần bắt đầu trong` : `Chủ phòng cần bắt đầu trong`,
      ` `,
      (0, b.jsx)(`span`, { className: `host-wait-clock`, children: r }),
    ],
  });
}
function C({ text: e, children: t }) {
  return e ? (0, b.jsx)(`span`, { className: `hint`, "data-hint": e, children: t }) : t;
}
var w = `SẴN SÀNG ĐI FEN ƠI`,
  T = 3e3;
function E({
  readiness: e,
  onStart: t,
  onChat: n,
  className: r,
  cue: i,
  blockedReason: a = null,
  buttonRef: s,
  children: c,
}) {
  let l = (0, v.useRef)(0),
    u = !e.canStart || a !== null;
  return (0, b.jsx)(C, {
    text: o(e) ?? a,
    children: (0, b.jsx)(`button`, {
      ref: s,
      type: `button`,
      className: `${r} start-btn`,
      "aria-disabled": u || void 0,
      "data-cue": i || void 0,
      "data-sfx": `none`,
      onClick: () => {
        if (!u) {
          t();
          return;
        }
        if (e.playerCount < e.minimumPlayers || e.canStart) return;
        let r = Date.now();
        r - l.current < T || ((l.current = r), n(w));
      },
      children: c,
    }),
  });
}
function D({
  session: e,
  bubbles: i,
  onFindMatch: o,
  startBlockedReason: s = null,
  note: u,
  matchXp: d = !1,
  extraEntries: f = [],
  onEmptySelect: p,
  emptyActionLabel: S,
}) {
  let C = r(e),
    w =
      !e.ranked && e.matchStatus !== `playing` && !!e.sessionId && e.sessionId === e.ownerSessionId,
    [T, E] = (0, v.useState)(null),
    [D, k] = (0, v.useState)(null),
    A = e.safety,
    j = n(y(e, i, E), d),
    M = e.players.find((e) => e.sessionId === T) ?? null;
  T !== null && !M && E(null);
  let N = M !== null && M.sessionId === e.sessionId,
    P = !!e.players.find((t) => t.sessionId === e.sessionId)?.username,
    F = e.players.flatMap((e) => (e.username ? [e.username] : [])).join(` `);
  return (
    (0, v.useEffect)(() => {
      F && h(F.split(` `));
    }, [F]),
    (0, b.jsxs)(`div`, {
      className: `lobby-panel`,
      children: [
        !e.ranked &&
          (0, b.jsxs)(`div`, {
            className: `lobby-heading`,
            children: [
              (0, b.jsx)(`span`, { children: a(e.isPublic) }),
              (0, b.jsxs)(`span`, {
                className: `lobby-heading-side`,
                children: [
                  e.roomId &&
                    e.matchStatus !== `playing` &&
                    e.players.length < C &&
                    (0, b.jsx)(t, { roomId: e.roomId }),
                  e.players.length + f.length,
                  `/`,
                  C,
                ],
              }),
            ],
          }),
        (0, b.jsx)(c, {
          entries: f.length > 0 ? [...j, ...f] : j,
          capacity: e.ranked ? e.players.length : C,
          ...(p
            ? { onEmptySelect: p, emptyActionLabel: S }
            : !e.ranked && w && !e.isSpectator && e.players.length + f.length < C && e.addRoomBot
              ? { onEmptySelect: () => e.addRoomBot(), emptyActionLabel: `+ Bot` }
              : {}),
        }),
        u,
        e.ranked
          ? (0, b.jsx)(x, { session: e, ...(o ? { onFindMatch: o } : {}) })
          : e.isSpectator
            ? (0, b.jsx)(`div`, {
                className: `lobby-actions`,
                children: (0, b.jsx)(l, { roomId: e.roomId, cue: !1 }),
              })
            : (0, b.jsx)(O, { session: e, startBlockedReason: s, capacity: C, hasNativeEmpty: !!p }),
        (0, b.jsx)(g, {
          player: M,
          gameId: e.gameId,
          me: N,
          onKick:
            M && w && !N
              ? () => {
                  (e.kickPlayer(M.sessionId), E(null));
                }
              : void 0,
          onPassHost:
            M && w && !N && e.passHost && M.connected !== !1 && !M.left
              ? () => {
                  (e.passHost?.(M.sessionId), E(null));
                }
              : void 0,
          muted: M !== null && A?.muted.has(M.sessionId),
          onToggleMute:
            M && A && !N ? () => A.setMuted(M.sessionId, !A.muted.has(M.sessionId)) : void 0,
          blocked: M !== null && A?.accountBlocked.has(M.sessionId),
          onToggleBlock:
            M && A && !N && M.username && P
              ? () => A.setBlocked(M.sessionId, !A.accountBlocked.has(M.sessionId))
              : void 0,
          onReport:
            M && A && !N
              ? () => {
                  (k({ sessionId: M.sessionId, name: M.name }), E(null));
                }
              : void 0,
          volumeKey: m(e.voice, M, e.sessionId),
          onClose: () => E(null),
        }),
        (0, b.jsx)(_, {
          name: D?.name ?? null,
          onSubmit: (e) => (D && A ? A.report(D.sessionId, e) : Promise.resolve(!1)),
          onClose: () => k(null),
        }),
      ],
    })
  );
}
function O({ session: t, startBlockedReason: n, capacity: C = 8, hasNativeEmpty: hasNativeEmpty = !1 }) {
  let { minimumPlayers: r } = e[t.gameId],
    w = !t.ranked && t.matchStatus !== `playing` && !!t.sessionId && t.sessionId === t.ownerSessionId && !hasNativeEmpty,
    a = i({
      players: t.players,
      minimumPlayers: r,
      sessionId: t.sessionId,
      ownerSessionId: t.ownerSessionId,
    }),
    o = s(a, r),
    c = t.matchStatus === `won` || t.matchStatus === `draw`,
    u = (0, v.useRef)(null);
  return (0, b.jsxs)(b.Fragment, {
    children: [
      (0, b.jsxs)(`div`, {
        className: `lobby-actions`,
        children: [
          (0, b.jsx)(l, {
            roomId: t.roomId,
            cue: t.players.length < 2,
            gameTitle: e[t.gameId].title,
          }),
          w &&
            !t.ranked &&
            !t.isSpectator &&
            t.players.length < C &&
            t.addRoomBot &&
            (0, b.jsx)(`button`, {
              type: `button`,
              className: `btn`,
              onClick: () => t.addRoomBot(),
              children: `+ Bot`,
            }),
          a.isOwner
            ? (0, b.jsx)(E, {
                readiness: a,
                blockedReason: n,
                className: `btn btn--light`,
                cue: o === `start`,
                buttonRef: u,
                onStart: t.startMatch,
                onChat: t.chat.send,
                children:
                  a.playerCount < r ? `Chờ ${r - a.playerCount} người` : c ? `Chơi lại` : `Bắt đầu`,
              })
            : (0, b.jsxs)(`button`, {
                ref: u,
                type: `button`,
                className: `btn btn--light lobby-btn--steady`,
                "data-cue": o === `ready` || void 0,
                "data-sfx": `none`,
                onClick: () => t.setReady(!a.isReady),
                children: [
                  (0, b.jsx)(`span`, {
                    className: `lobby-btn-sizer`,
                    "aria-hidden": `true`,
                    children: `Sẵn sàng`,
                  }),
                  (0, b.jsx)(`span`, { children: a.isReady ? `Hủy` : `Sẵn sàng` }),
                ],
              }),
        ],
      }),
      (0, b.jsx)(S, { secondsLeft: t.hostStartLeft, anchor: u, isHost: a.isOwner }),
    ],
  });
}
export { E as n, S as r, D as t };
