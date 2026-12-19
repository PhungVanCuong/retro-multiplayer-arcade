import { B as e, Hr as t, Rr as n, Ur as r, Vr as i, Wr as a } from "./dist-BHXiPZMe.js";
import { T as o } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as s,
  T as c,
  i as l,
  n as u,
  o as d,
  r as f,
  t as p,
  w as m,
} from "./useGameSession-BmMjMxGP.js";
import { t as h } from "./react-Cvdyeg_0.js";
import { a as g } from "./Icon-CZ0agIQm.js";
import { t as _ } from "./jsx-runtime-NZYk81nU.js";
import { en as v, et as y, q as b, r as x, st as S } from "./index-CZ_B3WAM.js";
import { t as C } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as w } from "./phaser.esm-CTbIuaw5.js";
import { t as T } from "./PhaserCanvas-Kxp5X29a.js";
import { t as E } from "./useOverlayInsets-K-HKllx1.js";
import { t as D } from "./useResultPanel-DC9PQ5a_.js";
import { t as O } from "./TableSeatCard-0CEO3fIC.js";
import { r as k } from "./useAwaySeconds-BYcLI_30.js";
import { r as A } from "./boardFx-BKhpmnDw.js";
import { t as j } from "./turnSound-DQ8asRmF.js";
import { t as M } from "./useCountdownTicks-wUqv8bi8.js";
import { n as N, o as P, t as F, u as I } from "./synthKit-BOeSF1tX.js";
/* empty css                    */ import { t as ee } from "./UndercoverGuide-Cvw016It.js";
var L = h(),
  R = {
    civilian: `/assets/civilian-B_lB7cmG.webp`,
    undercover: `/assets/undercover-CDlqzzHu.webp`,
    mrWhite: `/assets/mr-white-C0Jm9l74.webp`,
  },
  z = (e) => R[e] ?? null,
  B = _(),
  V = 3e3,
  H = 2e3;
function U({
  resetKey: e,
  label: t,
  placeholder: n,
  maxLength: r,
  sendLabel: i,
  onSend: a,
  sendsEmpty: o = !1,
  onTyping: s,
  call: c = !1,
}) {
  let [l, u] = (0, L.useState)({ key: e, text: `` });
  l.key !== e && u({ key: e, text: `` });
  let d = (0, L.useRef)(null),
    f = (0, L.useRef)({ on: !1, sentAt: 0, idle: 0 }),
    p = (0, L.useCallback)(
      (e) => {
        ((f.current.on = e), (f.current.sentAt = Date.now()), s(e));
      },
      [s],
    ),
    m = (0, L.useCallback)(
      (e) => {
        let t = f.current;
        (window.clearTimeout(t.idle),
          e && (t.idle = window.setTimeout(() => t.on && p(!1), V)),
          !(e === t.on && (!e || Date.now() - t.sentAt < H)) && p(e));
      },
      [p],
    );
  ((0, L.useEffect)(() => () => m(!1), [m]),
    (0, L.useEffect)(() => d.current?.focus({ preventScroll: !0 }), [e]));
  let h = l.key === e ? l.text : ``;
  return (0, B.jsxs)(`form`, {
    className: `undercover-form`,
    onSubmit: (e) => {
      (e.preventDefault(), (h.trim() || o) && (m(!1), a(h)));
    },
    children: [
      (0, B.jsx)(`input`, {
        ref: d,
        className: `undercover-input`,
        "data-call": c || void 0,
        value: h,
        onChange: (t) => {
          (u({ key: e, text: t.target.value }), m(!0));
        },
        onFocus: () => m(!0),
        onBlur: () => m(!1),
        maxLength: r,
        "aria-label": t,
        placeholder: n,
        autoComplete: `off`,
        spellCheck: !1,
        enterKeyHint: `send`,
      }),
      (0, B.jsx)(`button`, {
        type: `submit`,
        className: `btn btn--primary game-btn`,
        disabled: !h.trim() && !o,
        children: i,
      }),
    ],
  });
}
function te({ session: e, onShowWord: t, onShowResult: n }) {
  let {
      phase: r,
      alive: i,
      isMyTurn: a,
      canVote: o,
      canGuess: s,
      matchStatus: c,
      submitClue: l,
      readyToVote: u,
      guessWord: f,
      myVote: p,
      state: m,
      round: h,
    } = e,
    _ = c === `playing`,
    v = !!(e.localPlayer && m?.players?.[e.localPlayer.sessionId]?.readyToVote),
    y = e.feedback,
    b = !_ && n,
    x = _ && !i && !s;
  return (0, B.jsxs)(`div`, {
    className: `undercover-action-bar`,
    "data-empty":
      (!t && !a && !s && !x && !y && !b && (!_ || !i || (r !== `discuss` && r !== `vote`))) ||
      void 0,
    children: [
      y && (0, B.jsx)(`p`, { className: `undercover-action-error`, role: `alert`, children: y }),
      t &&
        (0, B.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn undercover-see-word`,
          onClick: t,
          "aria-label": `Xem từ`,
          title: `Xem từ`,
          children: (0, B.jsx)(g, {
            src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAOUlEQVR4nGNgGJ7gPw5AtEay5LFJ4NKAIYZPM0FDCNlM0BBibKfIFVQJB4KaCWkgVh6n84nWODQBALW+2yUbQ9HCAAAAAElFTkSuQmCC`,
            size: 32,
            pixelated: !0,
          }),
        }),
      a &&
        (0, B.jsx)(U, {
          resetKey: `clue:${e.game}:${h}`,
          label: `Gợi ý của bạn`,
          placeholder: `Một gợi ý ngắn…`,
          maxLength: 40,
          sendLabel: `Gửi`,
          sendsEmpty: !0,
          call: !0,
          onTyping: e.setTyping,
          onSend: l,
        }),
      s &&
        (0, B.jsx)(U, {
          resetKey: `guess:${e.game}:${h}`,
          label: `Từ của Dân thường`,
          placeholder: `Từ của Dân thường là…`,
          maxLength: 40,
          sendLabel: `Đoán`,
          onTyping: e.setTyping,
          onSend: f,
        }),
      _ &&
        i &&
        r === `discuss` &&
        (0, B.jsx)(B.Fragment, {
          children: (0, B.jsx)(`button`, {
            type: `button`,
            className: v ? `btn game-btn` : `btn btn--primary game-btn`,
            "aria-pressed": v,
            onClick: () => u(!v),
            children: v ? `Hủy sẵn sàng` : `Sẵn sàng`,
          }),
        }),
      o &&
        !p &&
        (0, B.jsx)(`p`, {
          className: `undercover-action-hint`,
          children: `Bấm Bầu để loại một người.`,
        }),
      x &&
        (0, B.jsx)(`p`, {
          className: `undercover-action-hint`,
          children: `Bạn đã bị loại. Đừng mách nước nhé!`,
        }),
      b && (0, B.jsx)(d, { className: `btn game-btn`, onClick: b }),
    ],
  });
}
var ne = { fill: !0 },
  re = { celebrate: !1, insets: { top: 0, bottom: 0 }, dimmed: !1 },
  ie = class extends w.Scene {
    view = re;
    isReady = !1;
    dim;
    celebrated = !1;
    constructor() {
      super(`UndercoverScene`);
    }
    create() {
      ((this.dim = this.add.rectangle(0, 0, 1, 1, 658452, 1).setOrigin(0).setDepth(20).setAlpha(0)),
        (this.isReady = !0),
        this.scale.on(`resize`, () => this.fitDim()),
        (this.celebrated = this.view.celebrate),
        this.fitDim());
    }
    setView(e) {
      ((this.view = e),
        this.isReady &&
          (this.tweens.add({ targets: this.dim, alpha: e.dimmed ? 0.55 : 0, duration: 250 }),
          e.celebrate && !this.celebrated && this.celebrate(),
          (this.celebrated = e.celebrate)));
    }
    fitDim() {
      this.dim.setSize(this.scale.width, this.scale.height);
    }
    celebrate() {
      let { width: e, height: t } = this.scale;
      A(this, { width: e, height: t, unit: Math.max(0.6, Math.min(e, t) / 480) });
    }
  };
function ae(e) {
  let t = {};
  for (let { round: n, seat: r, text: i } of e) (t[r] ??= []).push({ round: n, text: i });
  return t;
}
function oe(e) {
  let t = {};
  for (let n of Object.values(e)) t[n] = (t[n] ?? 0) + 1;
  let n = Math.max(0, ...Object.values(t));
  return { counts: t, top: Object.keys(t).filter((e) => t[e] === n) };
}
function se(e, t, n) {
  return e && e.roomId === t && e.game === n ? e.word : void 0;
}
var W = (e) => t[e] ?? ``;
function G(e, t) {
  return (
    (e.matchStatus !== `won` && e.matchStatus !== `draw`) || !!(t && e.state?.players?.[t]?.role)
  );
}
function ce(e) {
  let t = e.matchStatus === `won` || e.matchStatus === `draw`,
    n = e.state?.endSeats,
    r = e.matchPlayers;
  if (!t || !r || !n || Object.keys(n).length === 0) return e;
  let i = e.state?.players ?? {},
    a = r.filter((e) => n[e.seat]),
    o = Object.fromEntries(
      a.map((e) => {
        let t = i[e.sessionId],
          r = n[e.seat];
        return [
          e.sessionId,
          t && t.seat === e.seat
            ? t
            : {
                ...e,
                role: r.role,
                alive: r.alive,
                winner: r.winner,
                readyToVote: !1,
                hasVoted: !1,
                typing: !1,
              },
        ];
      }),
    );
  return { ...e, players: a, state: { ...e.state, players: o } };
}
function le(e) {
  let t = e?.undercoverCount ?? 0,
    n = e?.mrWhiteCount ?? 0,
    r = Object.values(e?.players ?? {}).filter((e) => e.seat).length;
  return { civilian: Math.max(0, r - t - n), undercover: t, mrWhite: n };
}
var K = (e) => (e === `civilian` ? `Dân` : W(e)),
  q = (e) => a.find((t) => t.id === e)?.name ?? null,
  J = [
    `#5ec8e5`,
    `#ff8fab`,
    `#a98bff`,
    `#7be0a0`,
    `#ff9f5a`,
    `#c9e265`,
    `#ffd166`,
    `#6fa8ff`,
    `#e58bd8`,
    `#58d6b5`,
    `#ff7a7a`,
    `#b7b7ff`,
  ],
  Y = (e) => J[Math.max(0, Number(e) - 1) % J.length];
function ue(e, t) {
  return t && t === e.mySeat ? `Bạn` : (e.players.find((e) => e.seat === t)?.name ?? `Ghế ${t}`);
}
function de(e, t = null) {
  let { phase: n, state: i } = e;
  if (t && (t.step === `counting` || t.step === `hold`) && (n === `verdict` || n === `whiteGuess`))
    return `Kiểm phiếu…`;
  let a = (t) => ue(e, t ?? ``);
  return {
    reveal: () =>
      e.isSpectator ? `Mọi người đang xem từ của mình` : `Xem từ của bạn và đừng để lộ`,
    clue: () => (e.isMyTurn ? `Đến lượt bạn gợi ý` : `${a(i?.currentPlayer)} đang gợi ý`),
    discuss: () => `Thảo luận: ai là kẻ có từ khác?`,
    vote: () =>
      e.isRunoff ? `Hòa phiếu: bầu lại giữa những người hòa` : `Bỏ phiếu loại một người`,
    verdict: () => {
      let n = e.players.find((e) => e.seat === i?.eliminatedSeat),
        r = t?.step === `slam` ? `` : W(n ? i?.players?.[n.sessionId]?.role : void 0);
      return `${a(i?.eliminatedSeat)} ${n?.left ? `đã rời phòng` : `bị loại`}${r ? `: ${r}` : ``}`;
    },
    whiteGuess: () =>
      e.eliminatedSeat === e.mySeat
        ? `Đoán từ của Dân để thắng ván`
        : `${a(i?.eliminatedSeat)} đang đoán từ`,
    over: () => `${r[i?.winningSide] ?? ``} thắng`,
  }[n]();
}
function fe(e) {
  let t = Math.max(1, Math.ceil(e / 5));
  return Math.max(1, Math.ceil(e / t));
}
function pe(e, t, n) {
  let r = Math.ceil(t / n);
  return `${1 + (n - (Math.floor(e / n) === r - 1 ? t - n * (r - 1) : n)) + (e % n) * 2} / span 2`;
}
function me({
  phase: e,
  round: t,
  isRunoff: n,
  canVote: r,
  canGuess: i,
  out: a,
  seated: o,
  guesser: s,
  wrongGuess: c = ``,
}) {
  let l = a ? `Bạn đã bị loại, chỉ xem` : null;
  switch (e) {
    case `clue`:
      return c
        ? {
            title: `Mr. White đoán sai`,
            subtitle: `"${c}" không phải từ của Dân`,
            tone: `red`,
            sound: `bad`,
          }
        : {
            title: `Vòng ${t}`,
            subtitle: l ?? (o ? `Lần lượt gợi ý về từ của mình` : `Cả bàn lần lượt gợi ý`),
            tone: `blue`,
            sound: `round`,
          };
    case `discuss`:
      return {
        title: `Thảo luận`,
        subtitle: l ?? (o ? `Ai là kẻ có từ khác?` : `Cả bàn đang thảo luận`),
        tone: `green`,
        sound: `discuss`,
      };
    case `vote`:
      return {
        title: n ? `Hòa phiếu` : `Bỏ phiếu`,
        subtitle: r
          ? n
            ? `Bầu lại giữa những người hòa`
            : `Chọn người bạn nghi ngờ nhất`
          : (l ?? `Cả bàn đang bỏ phiếu`),
        tone: `gold`,
        sound: n ? null : `vote`,
      };
    case `whiteGuess`:
      return {
        title: `Mr. White đoán từ`,
        subtitle: i
          ? `Đoán đúng từ của Dân để thắng cả ván!`
          : `${s} đang đoán, đúng là thắng cả ván`,
        tone: `red`,
        sound: `guess`,
      };
    default:
      return null;
  }
}
function he(e) {
  let t = e?.winningSide;
  if (!t || !r[t]) return null;
  let n = t === `civilians` ? `green` : t === `undercover` ? `red` : `gold`,
    i = e?.whiteGuess
      ? e.whiteGuessRight
        ? `Đoán đúng "${e.whiteGuess}"`
        : `Mr. White đoán sai "${e.whiteGuess}"`
      : ``;
  return {
    title: `${r[t]} thắng!`,
    subtitle: i,
    tone: n,
    sound: null,
    words: { civilian: e?.civilianWord ?? ``, undercover: e?.undercoverWord ?? `` },
  };
}
function ge(e, t = K) {
  let n = e.state,
    i = (e) => n?.players?.[e],
    a = (e) => !!(e && i(e)?.role),
    o = e.players
      .flatMap((e) => (e.seat && a(e.sessionId) ? [e] : []))
      .sort((e, t) => Number(!!i(t.sessionId)?.winner) - Number(!!i(e.sessionId)?.winner))
      .map((n) => {
        let r = i(n.sessionId);
        return {
          id: n.sessionId,
          name: n.name,
          avatar: n.avatar,
          me: n.sessionId === e.sessionId,
          detail: t(r?.role),
          ...(r?.winner ? { nameMark: { label: `Thắng`, tone: `ready` } } : {}),
        };
      }),
    s = !!(e.sessionId && i(e.sessionId)?.winner);
  return {
    headline: `${r[n?.winningSide] ?? ``} thắng`,
    ...(n?.whiteGuess
      ? { reason: `Mr. White đoán ${n.whiteGuessRight ? `đúng` : `sai`} "${n.whiteGuess}"` }
      : {}),
    entries: o,
    ...(e.mySeat && a(e.sessionId) ? { outcome: s ? `win` : `lose` } : {}),
  };
}
function _e({ typing: e }) {
  return (0, B.jsxs)(`span`, {
    className: `undercover-typing`,
    "data-typing": e || void 0,
    role: `status`,
    "aria-label": e ? `Đang gõ` : `Đang nghĩ`,
    children: [
      e ? `đang gõ` : `đang nghĩ`,
      (0, B.jsx)(`i`, { "aria-hidden": `true` }),
      (0, B.jsx)(`i`, { "aria-hidden": `true` }),
      (0, B.jsx)(`i`, { "aria-hidden": `true` }),
    ],
  });
}
function ve({ left: e, total: t }) {
  let [n, r] = (0, L.useState)({ left: e, fresh: !0 });
  (n.left !== e && r({ left: e, fresh: e !== null && (n.left === null || e > n.left) }),
    (0, L.useEffect)(() => {
      if (!n.fresh) return;
      let e = requestAnimationFrame(() => {
        e = requestAnimationFrame(() => r((e) => (e === n ? { ...e, fresh: !1 } : e)));
      });
      return () => cancelAnimationFrame(e);
    }, [n]));
  let i = (n) => (e === null || t <= 0 ? 1 : Math.min(1, Math.max(0, n / t))),
    a = e === null ? 1 : n.fresh ? i(e) : i(e - 1);
  return (0, B.jsx)(`svg`, {
    className: `undercover-turn-ring`,
    "data-urgent": (e !== null && e <= 5) || void 0,
    "aria-hidden": `true`,
    children: (0, B.jsx)(`rect`, {
      x: `0`,
      y: `0`,
      width: `100%`,
      height: `100%`,
      rx: `9`,
      pathLength: 100,
      style: { strokeDashoffset: -(1 - a) * 100, transition: n.fresh ? `none` : void 0 },
    }),
  });
}
function ye({ clues: e, name: t }) {
  let n = (0, L.useRef)(null),
    [r, i] = (0, L.useState)(!1);
  return (
    (0, L.useLayoutEffect)(() => {
      let e = n.current;
      if (!e) return;
      let t = () => {
        ((e.scrollTop = e.scrollHeight), i(e.scrollHeight > e.clientHeight + 1));
      };
      if ((t(), typeof ResizeObserver > `u`)) return;
      let r = new ResizeObserver(t);
      r.observe(e);
      for (let t of e.children) r.observe(t);
      return () => r.disconnect();
    }, [e.length]),
    (0, B.jsx)(`ul`, {
      ref: n,
      className: `undercover-clues`,
      "aria-label": `Gợi ý của ${t}`,
      "data-more": r || void 0,
      children: e.map((e, t) =>
        (0, B.jsxs)(
          `li`,
          {
            className: `undercover-clue`,
            "data-spoken": !e.text || void 0,
            children: [
              (0, B.jsxs)(`span`, { className: `undercover-clue-round`, children: [`V`, e.round] }),
              ` `,
              e.text || `nói qua voice`,
            ],
          },
          t,
        ),
      ),
    })
  );
}
function be({ session: e, bubbles: t, verdict: n }) {
  let r = k(e.players, e.matchStatus),
    i = s(),
    a = ae(e.clues),
    o = e.players
      .filter((t) => t.seat && G(e, t.sessionId))
      .sort((e, t) => Number(e.seat) - Number(t.seat)),
    c = fe(o.length),
    l = (t) => t.sessionId === e.sessionId,
    u = oe(e.votes),
    d =
      e.matchStatus === `playing` && (e.phase === `verdict` || e.phase === `whiteGuess`)
        ? e.eliminatedSeat
        : ``,
    f = e.players.find((e) => e.seat === d)?.left ? `` : d,
    p = f ? n : null,
    m = p !== null && (p.step === `counting` || p.step === `hold`),
    h = f !== `` && !m,
    _ = p !== null && p.step !== `role` ? f : ``,
    v = d === f ? (m ? p.counts : u.counts) : {},
    y = (0, L.useRef)(null),
    b =
      e.phase === `clue`
        ? (e.state?.currentPlayer ?? ``)
        : f || (e.phase === `whiteGuess` ? e.eliminatedSeat : ``);
  (0, L.useEffect)(() => {
    b &&
      y.current
        ?.querySelector(`[data-seat="${b}"]`)
        ?.scrollIntoView({ block: `nearest`, behavior: `smooth` });
  }, [b]);
  let x = e.matchStatus === `playing` && e.phase === `clue` ? (e.state?.currentPlayer ?? ``) : ``,
    S = `${e.game}:${e.round}:${e.clues.length}`,
    C = e.matchStatus === `won`;
  return (0, B.jsx)(`ol`, {
    ref: y,
    className: `undercover-table`,
    "aria-label": `Người chơi`,
    style: { "--undercover-tracks": c * 2 },
    "data-verdict": h ? f : void 0,
    "data-step": m ? p.step : void 0,
    "data-ended": C || void 0,
    "data-turn-on": x || void 0,
    children: o.map((n, s) => {
      let u = n.seat,
        d = e.state?.players?.[n.sessionId],
        y = d?.alive ?? !0,
        b = e.canVote && u !== e.mySeat && y && (!e.isRunoff || e.candidates.includes(u)),
        w = W(d?.role),
        T = z(d?.role),
        E = v[u] ?? 0,
        D =
          !l(n) &&
          ((e.phase === `clue` && e.state?.currentPlayer === u) ||
            (e.phase === `whiteGuess` && e.eliminatedSeat === u)),
        k = y && ((e.phase === `discuss` && d?.readyToVote) || (e.phase === `vote` && d?.hasVoted));
      return (0, B.jsxs)(
        `li`,
        {
          className: `undercover-seat`,
          "data-seat": u,
          style: { "--seat-col": pe(s, o.length, c), "--seat-i": s, "--seat-tint": Y(u) },
          "data-turn": (u === x && y) || void 0,
          "data-out": (!y && u !== _) || void 0,
          "data-left": n.left || void 0,
          "data-winner": (C && d?.winner) || void 0,
          "data-picked": e.myVote === u || void 0,
          "data-verdict": (h && u === f) || void 0,
          "data-leading": (m && p.leaders.includes(u)) || void 0,
          "data-tied": (e.isRunoff && e.phase === `vote` && e.candidates.includes(u)) || void 0,
          children: [
            (0, B.jsx)(O, {
              player: n,
              isYou: n.sessionId === e.sessionId,
              active: e.state?.currentPlayer === u,
              color: Y(u),
              detail: D
                ? (0, B.jsx)(_e, { typing: !!d?.typing })
                : u !== _ && T
                  ? (0, B.jsxs)(`span`, {
                      className: `undercover-seat-role`,
                      title: n.left ? `Đã rời phòng: ${w}` : w,
                      children: [(0, B.jsx)(`img`, { src: T, alt: `` }), K(d?.role)],
                    })
                  : n.left
                    ? `Đã rời phòng`
                    : (0, B.jsx)(`span`, { "aria-hidden": `true`, children: `\xA0` }),
              bubble: t?.[n.sessionId] ?? null,
              awaySeconds: r[n.sessionId] ?? null,
              onOpen: i(n),
            }),
            (0, B.jsx)(ye, { clues: a[u] ?? [], name: n.name }),
            u === x &&
              y &&
              (0, B.jsx)(ve, { left: e.secondsLeft, total: e.settings.clueSeconds }, S),
            h &&
              u === f &&
              (0, B.jsxs)(`span`, {
                className: `undercover-stamp`,
                "aria-hidden": `true`,
                children: [
                  (0, B.jsx)(`b`, { children: `Bị loại` }),
                  u === _
                    ? (0, B.jsx)(`span`, { "data-pending": `true`, children: `…` })
                    : w &&
                      (0, B.jsxs)(
                        `span`,
                        {
                          className: `undercover-stamp-role`,
                          children: [T && (0, B.jsx)(`img`, { src: T, alt: `` }), w],
                        },
                        `role`,
                      ),
                ],
              }),
            (k || E > 0) &&
              (0, B.jsxs)(`div`, {
                className: `undercover-seat-badges`,
                children: [
                  k &&
                    (0, B.jsx)(`span`, {
                      className: `undercover-badge`,
                      "data-kind": `check`,
                      role: `img`,
                      "aria-label": e.phase === `vote` ? `Đã bầu` : `Sẵn sàng`,
                      children: (0, B.jsx)(g, {
                        src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAMCAYAAABSgIzaAAAAQElEQVR42q3QMQ4AMAgCQOj//0wnl6YkVcpoDBclmpEkAFgYhl2pMheriSRfpNrLxbPRzfMb3S1OisXrF53+RdxmHCQCzBI5+gAAAABJRU5ErkJggg==`,
                        width: 12,
                        height: 10,
                        pixelated: !0,
                      }),
                    }),
                  E > 0 &&
                    (0, B.jsx)(
                      `span`,
                      {
                        className: `undercover-badge`,
                        "data-kind": `votes`,
                        role: `img`,
                        "aria-label": `${E} phiếu`,
                        children: E,
                      },
                      E,
                    ),
                ],
              }),
            (0, B.jsx)(`div`, {
              className: `undercover-seat-marks`,
              children:
                b &&
                (0, B.jsx)(`button`, {
                  type: `button`,
                  className: `btn game-btn undercover-vote${e.myVote === u ? `` : ` btn--primary`}`,
                  "aria-pressed": e.myVote === u,
                  onClick: () => e.vote(e.myVote === u ? null : u),
                  children:
                    e.myVote === u
                      ? (0, B.jsxs)(B.Fragment, {
                          children: [
                            (0, B.jsx)(`span`, {
                              className: `undercover-vote-full`,
                              children: `Đã chọn`,
                            }),
                            (0, B.jsx)(`span`, {
                              className: `undercover-vote-short`,
                              children: `Hủy`,
                            }),
                          ],
                        })
                      : `Bầu`,
                }),
            }),
          ],
        },
        n.sessionId,
      );
    }),
  });
}
function X(e, t, n, r, i, a) {
  (I(e, t, n, r, i, 140, 40, 0.5, a),
    N(e, t, n, r, {
      at: i,
      length: 0.18,
      level: a * 0.5,
      filter: `lowpass`,
      freq: 600,
      sweepTo: 120,
    }));
}
function Z(e, t, n, r, i, a, o, s, c) {
  for (let l of a) F(e, t, n, r, i, l, o, s / a.length, c);
}
var xe = P((e, t, n, r) => {
    (X(e, t, n, r, 0, 0.8),
      Z(e, t, n, r, 0, [220, 261.63, 329.63], 0.28, 0.5),
      X(e, t, n, r, 0.34, 0.8),
      Z(e, t, n, r, 0.34, [207.65, 261.63, 311.13], 0.28, 0.5),
      X(e, t, n, r, 0.68, 1),
      Z(e, t, n, r, 0.68, [146.83, 174.61, 220], 1.4, 0.6, { vibrato: !0 }));
  }),
  Q = {
    clue: S([{ freq: 880, slideTo: 700, at: 0, length: 0.07, wave: `triangle`, level: 0.22 }]),
    vote: S([
      { freq: 150, slideTo: 80, at: 0, length: 0.12, wave: `sine`, level: 0.7 },
      { freq: 520, at: 0.14, length: 0.1, wave: `triangle`, level: 0.32 },
      { freq: 700, at: 0.26, length: 0.1, wave: `triangle`, level: 0.32 },
      { freq: 880, at: 0.38, length: 0.22, wave: `triangle`, level: 0.34 },
    ]),
    reveal: S([
      { freq: 620, slideTo: 140, at: 0, length: 0.32, wave: `square`, level: 0.18 },
      { freq: 110, slideTo: 55, at: 0.3, length: 0.25, wave: `sine`, level: 0.55 },
    ]),
    round: S([
      { freq: 392, at: 0, length: 0.09, wave: `triangle`, level: 0.28 },
      { freq: 523, at: 0.1, length: 0.09, wave: `triangle`, level: 0.28 },
      { freq: 659, at: 0.2, length: 0.2, wave: `triangle`, level: 0.3 },
    ]),
    discuss: S([
      { freq: 880, at: 0, length: 0.45, wave: `sine`, level: 0.3 },
      { freq: 1320, at: 0, length: 0.3, wave: `sine`, level: 0.14 },
    ]),
    guess: S([
      { freq: 110, slideTo: 240, at: 0, length: 0.5, wave: `triangle`, level: 0.4 },
      { freq: 660, at: 0.45, length: 0.08, wave: `square`, level: 0.2 },
      { freq: 880, at: 0.56, length: 0.16, wave: `square`, level: 0.2 },
    ]),
    tick: S([{ freq: 520, at: 0, length: 0.05, wave: `square`, level: 0.16 }]),
    beat: S([
      { freq: 80, slideTo: 50, at: 0, length: 0.14, wave: `sine`, level: 0.7 },
      { freq: 70, slideTo: 45, at: 0.15, length: 0.18, wave: `sine`, level: 0.55 },
    ]),
    good: S([
      { freq: 523, at: 0, length: 0.12, wave: `triangle`, level: 0.26 },
      { freq: 659, at: 0.075, length: 0.12, wave: `triangle`, level: 0.26 },
      { freq: 784, at: 0.15, length: 0.12, wave: `triangle`, level: 0.26 },
      { freq: 1047, at: 0.225, length: 0.22, wave: `triangle`, level: 0.26 },
    ]),
    bad: S([
      { freq: 260, slideTo: 230, at: 0, length: 0.18, wave: `triangle`, level: 0.3 },
      { freq: 196, slideTo: 150, at: 0.2, length: 0.3, wave: `triangle`, level: 0.3 },
    ]),
    flip: S([
      { freq: 300, slideTo: 900, at: 0, length: 0.12, wave: `triangle`, level: 0.2 },
      { freq: 520, at: 0.12, length: 0.05, wave: `sine`, level: 0.3 },
    ]),
    refused: S([
      { freq: 180, at: 0, length: 0.08, wave: `square`, level: 0.16 },
      { freq: 150, at: 0.1, length: 0.12, wave: `square`, level: 0.16 },
    ]),
    turn: j,
    win: S([
      { freq: 392, at: 0, length: 0.08, wave: `square`, level: 0.18 },
      { freq: 392, at: 0.1, length: 0.08, wave: `square`, level: 0.18 },
      { freq: 392, at: 0.2, length: 0.08, wave: `square`, level: 0.18 },
      { freq: 523.25, at: 0.3, length: 0.28, wave: `square`, level: 0.2 },
      { freq: 329.63, at: 0.3, length: 0.28, wave: `triangle`, level: 0.3 },
      { freq: 392, at: 0.6, length: 0.09, wave: `square`, level: 0.18 },
      { freq: 523.25, at: 0.7, length: 0.09, wave: `square`, level: 0.18 },
      { freq: 659.25, at: 0.8, length: 0.09, wave: `square`, level: 0.18 },
      { freq: 783.99, at: 0.9, length: 0.09, wave: `square`, level: 0.18 },
      { freq: 1046.5, at: 1, length: 0.7, wave: `square`, level: 0.2 },
      { freq: 659.25, at: 1, length: 0.7, wave: `triangle`, level: 0.26 },
      { freq: 261.63, at: 1, length: 0.7, wave: `triangle`, level: 0.4 },
    ]),
    lose: xe,
  },
  $ = {
    clue: `select`,
    turn: `select`,
    vote: `select`,
    flip: `select`,
    reveal: `place`,
    good: `place`,
    bad: `heavy`,
    refused: `invalid`,
    win: `win`,
    lose: `loss`,
  },
  Se = 5;
function Ce(e) {
  let t = b(Q, $),
    n = e.state !== void 0,
    { game: r, phase: i, roomId: a, isMyTurn: o, feedback: s } = e,
    c = e.clues.length,
    l = e.matchStatus ?? ``,
    u = !!(e.localPlayer && e.state?.players?.[e.localPlayer.sessionId]?.winner),
    d = (0, L.useRef)(null);
  (0, L.useEffect)(() => {
    if (!n) {
      d.current = null;
      return;
    }
    let e = `${a}:${r}`,
      o = d.current;
    ((d.current = { key: e, phase: i, status: l, clueCount: c }),
      o &&
        o.key === e &&
        (c > o.clueCount && t(`clue`, { volume: 0.5, pitchJitter: 0.05 }),
        o.status === `playing` &&
          l === `won` &&
          t(u ? `win` : `lose`, { volume: 0.5, delay: 0.5 })));
  }, [c, r, u, i, t, a, l, n]);
  let f = (0, L.useRef)(o);
  ((0, L.useEffect)(() => {
    let e = f.current;
    ((f.current = o), o && !e && t(`turn`, { volume: 0.6, category: `game` }));
  }, [o, t]),
    M(n && (o || e.canVote || e.canGuess) ? e.secondsLeft : null, Se, Se),
    (0, L.useEffect)(() => {
      s && t(`refused`, { volume: 0.4 });
    }, [s, t]));
}
function we({ civilian: e, undercover: t }) {
  return (0, B.jsxs)(`span`, {
    className: `undercover-words`,
    children: [
      (0, B.jsxs)(`span`, {
        children: [(0, B.jsx)(`img`, { src: R.civilian, alt: `Dân:`, title: `Từ của Dân` }), e],
      }),
      (0, B.jsxs)(`span`, {
        children: [
          (0, B.jsx)(`img`, { src: R.undercover, alt: `Gián điệp:`, title: `Từ của Gián điệp` }),
          t,
        ],
      }),
    ],
  });
}
function Te({ role: e }) {
  let t = z(e);
  if (!t) return null;
  let n = W(e);
  return (0, B.jsx)(`img`, { className: `undercover-role-icon`, src: t, alt: n, title: n });
}
function Ee({ call: e }) {
  return e
    ? (0, B.jsxs)(
        `div`,
        {
          className: `undercover-call`,
          "data-tone": e.tone,
          style: { animationDuration: `${e.durationMs}ms` },
          "aria-hidden": `true`,
          children: [
            (0, B.jsx)(`strong`, { children: e.title }),
            e.subtitle && (0, B.jsx)(`span`, { children: e.subtitle }),
            e.words &&
              (0, B.jsx)(we, { civilian: e.words.civilian, undercover: e.words.undercover }),
          ],
        },
        e.key,
      )
    : null;
}
var De = 3e3,
  Oe = 5200,
  ke = 120;
function Ae(e, t = 0) {
  let n = b(Q, $),
    {
      state: r,
      roomId: i,
      game: a,
      round: o,
      phase: s,
      verdictSeq: c,
      isRunoff: l,
      candidates: u,
      canVote: d,
      canGuess: f,
      alive: p,
      mySeat: m,
      matchStatus: h,
    } = e,
    g = r !== void 0,
    _ = h === `won` || h === `draw`,
    v = r?.whiteGuessRight ? `` : (r?.whiteGuess ?? ``),
    x =
      h === `playing`
        ? me({
            phase: s,
            round: o,
            isRunoff: l,
            canVote: d,
            canGuess: f,
            out: m !== null && !p,
            seated: m !== null,
            guesser: ue(e, e.eliminatedSeat),
            wrongGuess: v,
          })
        : _
          ? he(r)
          : null,
    S = x ? `${i}:${a}:${_ ? `over` : `${o}:${c}:${s}:${l ? u.join(`-`) : `all`}`}:${t}` : ``,
    [C, w] = (0, L.useState)(null);
  g && C === null && w(S);
  let [T, E] = (0, L.useState)(``),
    D = S !== `` && S !== C && S !== T,
    O = _ ? Oe : De;
  (0, L.useEffect)(() => {
    if (!D) return;
    let e = window.setTimeout(() => E(S), O);
    return () => window.clearTimeout(e);
  }, [D, S, O]);
  let k = (0, L.useRef)(``);
  return (
    (0, L.useEffect)(() => {
      D &&
        x &&
        k.current !== S &&
        ((k.current = S),
        x.sound && n(x.sound, { volume: 0.7 }),
        ((s === `vote` && d) || (s === `whiteGuess` && f)) && y(ke));
    }, [f, d, S, D, s, n, x]),
    !D || !x
      ? null
      : {
          key: S,
          title: x.title,
          subtitle: x.subtitle,
          tone: x.tone,
          words: x.words,
          durationMs: O,
        }
  );
}
var je = 1900,
  Me = 120,
  Ne = 320;
function Pe(e) {
  let t = e >>> 0 || 1;
  return () => {
    t = (t + 1831565813) >>> 0;
    let e = t;
    return (
      (e = Math.imul(e ^ (e >>> 15), e | 1)),
      (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
function Fe(e, t) {
  let n = Object.keys(e)
    .sort((e, t) => Number(e) - Number(t))
    .map((t) => e[t]);
  if (n.length === 0) return null;
  let r = Pe(t);
  for (let e = n.length - 1; e > 0; e--) {
    let t = Math.floor(r() * (e + 1));
    [n[e], n[t]] = [n[t], n[e]];
  }
  let i = Math.min(Ne, Math.max(Me, Math.floor(je / n.length))),
    a = 300 + n.length * i,
    o = a + 800;
  return { order: n, ballotMs: i, holdAt: a, slamAt: o, roleAt: o + 700 };
}
function Ie(e, t) {
  let n = t < 300 ? 0 : Math.min(e.order.length, Math.floor((t - 300) / e.ballotMs) + 1),
    r = {};
  for (let t of e.order.slice(0, n)) r[t] = (r[t] ?? 0) + 1;
  let i = Math.max(0, ...Object.values(r)),
    a = i === 0 ? [] : Object.keys(r).filter((e) => r[e] === i);
  return {
    step: t >= e.roleAt ? `role` : t >= e.slamAt ? `slam` : t >= e.holdAt ? `hold` : `counting`,
    ballots: n,
    counts: r,
    leaders: a,
  };
}
var Le = 0.85,
  Re = 50;
function ze(e) {
  let t = b(Q, $),
    {
      state: n,
      roomId: r,
      game: i,
      round: a,
      phase: o,
      verdictSeq: s,
      votes: c,
      eliminatedSeat: l,
      mySeat: u,
      players: d,
      isRunoff: f,
      candidates: p,
    } = e,
    m = n !== void 0,
    h = o === `verdict` || o === `whiteGuess`,
    g = `${r}:${i}`,
    [_, x] = (0, L.useState)(null);
  m && _?.key !== g && x({ key: g, seq: s });
  let S = m && _?.key === g && s !== _.seq,
    [C, w] = (0, L.useState)(null),
    T = d.find((e) => e.seat === l)?.left === !0;
  if (S && h && C?.seq !== s && !v() && !T) {
    let e = Fe(c, s);
    if (e) {
      let t = d.find((e) => e.seat === l);
      w({
        seq: s,
        plan: e,
        good: (t ? n?.players?.[t.sessionId]?.role : void 0) !== `civilian`,
        mine: l === u,
      });
    }
  }
  let [E, D] = (0, L.useState)(null);
  (0, L.useEffect)(() => {
    if (!C) return;
    let e = performance.now(),
      n = { ballots: 0, hold: !1, slam: !1, role: !1 },
      r = C.plan.order.length,
      i = window.setInterval(() => {
        let a = performance.now() - e,
          o = Ie(C.plan, a);
        for (; n.ballots < o.ballots;) {
          let e = Le + 0.7500000000000001 * (n.ballots / Math.max(1, r - 1));
          (t(`tick`, { volume: 0.45, rate: e }), n.ballots++);
        }
        (o.step !== `counting` &&
          !n.hold &&
          ((n.hold = !0), t(`beat`, { volume: 0.7 }), t(`beat`, { volume: 0.5, delay: 0.42 })),
          (o.step === `slam` || o.step === `role`) &&
            !n.slam &&
            ((n.slam = !0), t(`reveal`, { volume: 0.55 }), C.mine && y(300)),
          o.step === `role` &&
            !n.role &&
            ((n.role = !0), t(C.good ? `good` : `bad`, { volume: 0.5, delay: 0.05 })),
          D({ seq: C.seq, elapsed: a }),
          o.step === `role` && window.clearInterval(i));
      }, Re);
    return () => window.clearInterval(i);
  }, [C, t]);
  let O = C?.seq === s,
    k = (0, L.useRef)(null);
  (0, L.useEffect)(() => {
    if (!m) {
      k.current = null;
      return;
    }
    let e = k.current;
    ((k.current = { key: g, seq: s }),
      !(!e || e.key !== g || e.seq === s || O || T) &&
        (t(`reveal`, { volume: 0.55 }), l && l === u && y(300)));
  }, [l, g, T, u, t, O, m, s]);
  let A = f && o === `vote` ? `${g}:${a}:${p.join(`,`)}` : ``,
    j = (0, L.useRef)(null);
  return (
    (0, L.useEffect)(() => {
      if (!m) {
        j.current = null;
        return;
      }
      let e = j.current;
      ((j.current = A),
        e !== null &&
          A &&
          A !== e &&
          (t(`beat`, { volume: 0.7 }), t(`beat`, { volume: 0.5, delay: 0.42 })));
    }, [t, m, A]),
    !C || C.seq !== s || !h ? null : Ie(C.plan, E?.seq === C.seq ? E.elapsed : 0)
  );
}
var Be = {
  MATCH_NOT_PLAYING: `Chưa phải lúc này.`,
  MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
  NOT_ROOM_OWNER: `Chỉ chủ phòng được đổi luật.`,
  WRONG_PHASE: `Chưa phải lúc này.`,
  NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
  NOT_ALIVE: `Bạn đã bị loại.`,
  INVALID_TARGET: `Không bầu được cho người này.`,
  CLUE_TOO_LONG: `Gợi ý dài quá.`,
  CLUE_HAS_WORD: `Gợi ý không được chứa từ của bạn.`,
};
function Ve() {
  let t = p({ gameId: `undercover`, rejectionText: Be }),
    { room: r, state: a, send: o } = t,
    [s, c] = (0, L.useState)(null);
  (0, L.useEffect)(() => {
    if (!r) return;
    let t = r.onMessage(i, (e) => {
        c({ ...e, roomId: r.roomId });
      }),
      n = () => r.send(e, { type: `REQUEST_PRIVATE` });
    return (
      r.onReconnect(n),
      n(),
      () => {
        (t(), r.onReconnect.remove(n));
      }
    );
  }, [r]);
  let l = a?.game ?? 0,
    u = t.localPlayer?.seat ?? null,
    d = (t.localPlayer ? a?.players?.[t.localPlayer.sessionId] : void 0)?.alive ?? !0,
    f = t.matchStatus === `playing`,
    m = t.connectionStatus === `connected`,
    h = a?.phase ?? `reveal`,
    g = a?.round ?? 0,
    _ = a?.isRunoff ?? !1,
    v = a?.eliminatedSeat ?? ``,
    y = a?.candidates,
    b = (0, L.useMemo)(() => Array.from(y ?? []), [y]),
    x = a?.clues,
    S = (0, L.useMemo)(
      () => Array.from(x ?? [], (e) => ({ round: e.round, seat: e.seat, text: e.text })),
      [x],
    ),
    C = f && m && h === `clue` && u !== null && u === a?.currentPlayer,
    w = f && m && h === `vote` && d && u !== null,
    T = f && m && h === `whiteGuess` && u !== null && u === v,
    E = `${l}:${g}:${_}`,
    [D, O] = (0, L.useState)({ key: E, seat: `` });
  D.key !== E && O({ key: E, seat: `` });
  let k = (0, L.useMemo)(
      () => ({
        theme: a?.theme ?? n.theme,
        autoRoles: a?.autoRoles ?? n.autoRoles,
        undercoverCount: a?.undercoverCount ?? n.undercoverCount,
        mrWhiteCount: a?.mrWhiteCount ?? n.mrWhiteCount,
        clueSeconds: a?.clueSeconds ?? n.clueSeconds,
        discussSeconds: a?.discussSeconds ?? n.discussSeconds,
        voteSeconds: a?.voteSeconds ?? n.voteSeconds,
      }),
      [
        a?.autoRoles,
        a?.clueSeconds,
        a?.discussSeconds,
        a?.mrWhiteCount,
        a?.theme,
        a?.undercoverCount,
        a?.voteSeconds,
      ],
    ),
    A = (0, L.useCallback)((e) => o({ type: `SUBMIT_CLUE`, text: e }), [o]),
    j = (0, L.useCallback)((e) => o({ type: `READY_TO_VOTE`, ready: e }), [o]),
    M = (0, L.useCallback)(
      (e) => {
        (O({ key: E, seat: e ?? `` }), o({ type: `VOTE`, seat: e }));
      },
      [o, E],
    ),
    N = (0, L.useCallback)((e) => o({ type: `TYPING`, on: e }), [o]),
    P = (0, L.useCallback)((e) => o({ type: `GUESS_WORD`, text: e }), [o]),
    F = a?.secondsLeft ?? -1;
  return {
    ...t,
    mySeat: u,
    alive: d,
    phase: h,
    round: g,
    isRunoff: _,
    candidates: b,
    clues: S,
    game: l,
    settings: k,
    eliminatedSeat: v,
    isMyTurn: C,
    canVote: w,
    canGuess: T,
    myVote: D.key === E ? D.seat : ``,
    myWord: se(s, r?.roomId, l),
    votes: a?.votes ?? {},
    verdictSeq: a?.verdictSeq ?? 0,
    secondsLeft: F >= 0 ? F : null,
    submitClue: A,
    readyToVote: j,
    vote: M,
    guessWord: P,
    setTyping: N,
  };
}
var He = [
  { role: `civilian`, icon: R.civilian, name: `Dân thường` },
  { role: `undercover`, icon: R.undercover, name: `Gián điệp` },
  { role: `mrWhite`, icon: R.mrWhite, name: `Mr. White` },
];
function Ue({ word: e, theme: t, counts: n, peek: r = !1, onClose: i }) {
  let [a, o] = (0, L.useState)(r),
    [s, c] = (0, L.useState)(!1),
    l = b(Q, $),
    u = e !== void 0;
  (0, L.useEffect)(() => {
    r && l(`flip`, { volume: 0.6 });
  }, [r, l]);
  let d = () => (r ? i() : c(!0));
  return (0, B.jsxs)(`div`, {
    className: `undercover-reveal`,
    "data-leaving": s || void 0,
    "data-peek": r || void 0,
    onClick: r ? d : void 0,
    onKeyDown: (e) => {
      r && e.key === `Escape` && d();
    },
    role: `dialog`,
    "aria-modal": `true`,
    "aria-label": `Từ của bạn`,
    onAnimationEnd: (e) => {
      s && e.target === e.currentTarget && i();
    },
    children: [
      t && (0, B.jsxs)(`p`, { className: `undercover-reveal-theme`, children: [`Chủ đề: `, t] }),
      (0, B.jsxs)(`button`, {
        type: `button`,
        className: `undercover-reveal-card`,
        "data-flipped": a || void 0,
        "data-peek": r || void 0,
        onClick: () => {
          u && !a && (o(!0), l(`flip`, { volume: 0.6 }));
        },
        "aria-label": a ? `Từ của bạn: ${e ?? `không có`}` : `Chạm để lật thẻ`,
        children: [
          (0, B.jsxs)(`span`, {
            className: `undercover-reveal-face undercover-reveal-back`,
            "aria-hidden": `true`,
            children: [
              (0, B.jsx)(`span`, { className: `undercover-reveal-mark`, children: `?` }),
              (0, B.jsx)(`span`, {
                className: `undercover-reveal-hint`,
                children: u ? `Chạm để lật` : `Đang nhận từ…`,
              }),
            ],
          }),
          (0, B.jsx)(`span`, {
            className: `undercover-reveal-face undercover-reveal-front`,
            children: (0, B.jsx)(`strong`, {
              className: `undercover-reveal-word`,
              children: e ?? `Bạn không có từ`,
            }),
          }),
        ],
      }),
      (0, B.jsx)(`ul`, {
        className: `undercover-reveal-counts`,
        "aria-label": `Bàn này có`,
        children: He.filter(({ role: e }) => e !== `mrWhite` || n.mrWhite > 0).map(
          ({ role: e, icon: t, name: r }) =>
            (0, B.jsxs)(
              `li`,
              {
                "data-role": e,
                "aria-label": `${n[e]} ${r}`,
                title: r,
                children: [
                  (0, B.jsx)(`img`, { src: t, alt: `` }),
                  (0, B.jsx)(`b`, { "aria-hidden": `true`, children: n[e] }),
                ],
              },
              e,
            ),
        ),
      }),
      (0, B.jsx)(`button`, {
        type: `button`,
        className: `btn game-btn undercover-reveal-done${r ? `` : ` btn--primary`}`,
        disabled: !a,
        autoFocus: r,
        onClick: d,
        children: r ? `Đóng` : `Đã nhớ`,
      }),
    ],
  });
}
var We = {
    "người bị loại": `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAVElEQVR4nGNkgIJnL979Z8ACpCSEGEE0Ez5FyHKM+BQhA7CJIGBmbgHGuPhMKNrwAAyrYaacOnkCVSGIIOROkM/BVsOCAJciDDeiewbDanzWw0wEAFgzImT53QWhAAAAAElFTkSuQmCC`,
  },
  Ge = Oe + 200,
  Ke = {};
function qe({ player: e, onHome: t }) {
  let n = Ve();
  ((0, L.useEffect)(() => x(Object.values(R)), []), Ce(n));
  let r = ze(n),
    i = Ae(n),
    a = de(n, r),
    s = (0, L.useCallback)(() => new ie(), []),
    { insets: d, topRef: p, bottomRef: h } = E(),
    g = n.matchStatus === `won` || n.matchStatus === `draw`,
    {
      watched: _,
      showResult: v,
      showLobby: y,
      peeking: b,
      covered: S,
      dismissResult: w,
      peek: O,
      showResultAgain: k,
    } = D(n, { delayMs: g ? Ge : 0 }),
    A = c(n.chat.messages),
    j = ce(n),
    M = le(n.state),
    [N, P] = (0, L.useState)(0),
    [F, I] = (0, L.useState)(null),
    z = n.matchStatus === `playing` || (g && !y && (_ || G(n, n.sessionId))),
    V = g && !!(n.localPlayer && n.state?.players?.[n.localPlayer.sessionId]?.winner),
    H = (0, L.useMemo)(() => ({ celebrate: V, insets: d, dimmed: S }), [S, V, d]);
  return (0, B.jsx)(u, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    chatChannelIcons: We,
    playStatus: n.isSpectator ? `Đang xem Gián điệp` : z && !g ? a : `Đang chơi Gián điệp`,
    settings: (0, B.jsx)(o, { session: n }),
    guide: (0, B.jsx)(ee, {}),
    canvas: (0, B.jsxs)(`div`, {
      className: `undercover-theme undercover-stage`,
      children: [
        z &&
          (0, B.jsx)(`div`, {
            className: `undercover-scroll`,
            style: { top: Math.max(0, d.top - 24), bottom: d.bottom },
            children: (0, B.jsx)(be, { session: j, bubbles: A, verdict: r }),
          }),
        (0, B.jsx)(`div`, {
          className: `undercover-fx`,
          children: (0, B.jsx)(T, {
            createScene: s,
            handlers: Ke,
            view: H,
            size: ne,
            className: `undercover-board`,
            label: `Bàn Gián điệp`,
          }),
        }),
        (0, B.jsxs)(`div`, {
          className: `undercover-overlays`,
          children: [
            z &&
              (0, B.jsx)(`div`, {
                className: `undercover-top`,
                ref: p,
                "data-covered": S || void 0,
                children: (0, B.jsxs)(`div`, {
                  className: `undercover-status`,
                  children: [
                    (0, B.jsx)(
                      `p`,
                      { className: `undercover-phase`, "aria-live": `polite`, children: a },
                      a,
                    ),
                    (0, B.jsxs)(`span`, {
                      className: `undercover-clock`,
                      "data-idle": n.secondsLeft === null || n.matchStatus !== `playing` || void 0,
                      "data-urgent": (n.secondsLeft ?? 99) <= 5 || void 0,
                      children: [n.secondsLeft ?? 0, `s`],
                    }),
                  ],
                }),
              }),
            (0, B.jsx)(Ee, { call: i }),
            n.matchStatus === `playing` &&
              n.mySeat &&
              n.phase === `reveal` &&
              N !== n.game &&
              (0, B.jsx)(
                Ue,
                { word: n.myWord, counts: M, theme: q(n.settings.theme), onClose: () => P(n.game) },
                n.game,
              ),
            F === n.game &&
              n.mySeat &&
              (0, B.jsx)(Ue, {
                peek: !0,
                word: n.myWord,
                counts: M,
                theme: q(n.settings.theme),
                onClose: () => I(null),
              }),
            v &&
              (0, B.jsx)(l, {
                result: ge(j, (e) => (0, B.jsx)(Te, { role: e })),
                art: (0, B.jsx)(we, {
                  civilian: n.state?.civilianWord ?? ``,
                  undercover: n.state?.undercoverWord ?? ``,
                }),
                onNext: w,
                onViewBoard: O,
              }),
            y && (0, B.jsx)(C, { session: n, bubbles: A }),
            (0, B.jsx)(m, {
              dockRef: h,
              className: `undercover-bottom`,
              children: n.isSpectator
                ? (0, B.jsx)(f, { session: n, onShowResult: b ? k : null })
                : (0, B.jsx)(te, {
                    session: n,
                    onShowWord: z && n.mySeat ? () => I(n.game) : null,
                    onShowResult: b ? k : null,
                  }),
            }),
          ],
        }),
      ],
    }),
  });
}
export { qe as default };
