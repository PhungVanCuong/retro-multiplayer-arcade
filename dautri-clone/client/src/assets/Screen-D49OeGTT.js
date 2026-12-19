import {
  B as e,
  _r as t,
  ar as n,
  br as r,
  cr as i,
  fr as a,
  g as o,
  gr as s,
  h as c,
  hr as l,
  lr as u,
  m as d,
  mr as f,
  nr as p,
  or as m,
  p as h,
  rr as g,
  sr as _,
  vr as v,
  yr as y,
} from "./dist-BHXiPZMe.js";
import { w as b } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  S as x,
  T as S,
  i as C,
  n as w,
  o as T,
  r as E,
  t as D,
  w as O,
} from "./useGameSession-BmMjMxGP.js";
import { t as k } from "./react-Cvdyeg_0.js";
import { a as A } from "./Icon-CZ0agIQm.js";
import { t as j } from "./jsx-runtime-NZYk81nU.js";
import { b as M } from "./daoChinhArt-BWktG53T.js";
import { a as N, n as ee, o as P, r as F, t as I } from "./hsmLook-1IkgGpJ3.js";
import { n as L, s as R } from "./Modal-D1yP-8ds.js";
import { At as z, at as B, en as V, q as H, st as U } from "./index-CZ_B3WAM.js";
import { t as W } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as G } from "./useResultPanel-DC9PQ5a_.js";
import { t as te } from "./SeatAvatarButton-CyJy5GvZ.js";
import { r as K, t as ne } from "./useAwaySeconds-BYcLI_30.js";
import { t as re } from "./turnSound-DQ8asRmF.js";
import { t as ie } from "./useCountdownTicks-wUqv8bi8.js";
import { c as q, d as ae, n as J, o as oe, u as Y } from "./synthKit-BOeSF1tX.js";
import { t as se } from "./musicLoop-DlZhHqWx.js";
import { n as ce, t as le } from "./bot-remove-Ck0P3hOJ.js";
import {
  a as ue,
  c as de,
  d as fe,
  f as pe,
  i as me,
  l as he,
  n as ge,
  o as _e,
  p as ve,
  r as ye,
  s as be,
  t as xe,
  u as Se,
} from "./HoSoMatGuide-B3TRR_az.js";
var X = j();
function Ce({ answer: e }) {
  return e
    ? (0, X.jsx)(`div`, {
        className: `hsm-answer-cards`,
        role: `group`,
        "aria-label": `Đáp án`,
        children: i.map((t) => (0, X.jsx)(ye, { id: e[t], size: `fit` }, t)),
      })
    : null;
}
var Z = k(),
  we = (e) => `Vụ án số ${Math.max(1, e)}`;
function Te(e, t) {
  return e.map((e, n) => ({
    seat: e.seat,
    name: e.name,
    letter: e.bot ? `M` : (Array.from(e.name)[0] ?? `?`).toUpperCase(),
    index: n,
    ready: e.bot || e.left || t.includes(e.seat),
  }));
}
function Ee(e, t) {
  if (e === 1)
    return {
      label: t.seated ? `Xem manh mối của tôi` : `Trang sau`,
      hint: ``,
      disabled: !1,
      waiting: !1,
    };
  let n = Math.max(0, Math.min(25, t.seconds ?? 25));
  return t.seated && !t.ready
    ? { label: `Bắt đầu điều tra`, hint: `(${n}s)`, disabled: !1, waiting: !1 }
    : { label: `Chờ mọi người...`, hint: t.seated ? `` : `(${n}s)`, disabled: !0, waiting: !0 };
}
var De = (e) => (e === 4 ? 2 : 3),
  Oe = (e) => Math.max(1, Math.ceil(e / De(e))),
  ke = { suspect: `Ai?`, place: `Ở đâu?`, weapon: `Bằng gì?` },
  Ae = { suspect: `nghi phạm`, place: `địa điểm`, weapon: `hung khí` },
  je = { suspect: `người`, place: `địa điểm`, weapon: `món` },
  Me = `sai là bị loại, chỉ còn cho xem lá`;
function Ne(e, t, n = `suggest`) {
  return { what: `Chọn ${Ae[e]}`, rest: n === `accuse` ? Me : `còn ${t} ${je[e]} chưa bị loại` };
}
function Pe(e, t) {
  let n = i.indexOf(e);
  for (let e = 1; e <= i.length; e += 1) {
    let r = i[(n + e) % i.length];
    if (!t[r]) return r;
  }
  return e;
}
function Fe(e) {
  return i.find((t) => !e[t]) ?? i[0];
}
var Q = { press: 100, out: 140, in: 110, stagger: 18, pop: 180 },
  Ie = (e) => Q.in + Math.max(0, e - 1) * Q.stagger,
  Le = (e) => `Chạm 1 lá sáng để cho ${e} xem`,
  Re = (e) => `Đã cho ${e} xem`,
  ze = (e) => `Sắp tới lượt bạn cho ${e} xem`;
function Be(e, t, n, r) {
  return e.some((e) => e.card === r && e.to === t && e.index !== n);
}
function Ve({ page: e }) {
  return (0, X.jsxs)(`div`, {
    className: `hsm-brief-how`,
    role: `list`,
    "aria-label": `Cách chơi`,
    "data-page": e,
    children: [
      (0, X.jsxs)(`div`, {
        className: `hsm-how-step`,
        role: `listitem`,
        children: [
          (0, X.jsx)(`span`, {
            className: `hsm-how-art`,
            children: i.map((e) =>
              (0, X.jsx)(
                `span`,
                { className: `hsm-how-card`, style: { "--band": I[e] }, children: `?` },
                e,
              ),
            ),
          }),
          (0, X.jsxs)(`span`, { children: [`Hỏi 1 người,`, (0, X.jsx)(`br`, {}), `1 nơi, 1 món`] }),
        ],
      }),
      (0, X.jsx)(`span`, { className: `hsm-how-arrow`, "aria-hidden": `true`, children: `›` }),
      (0, X.jsxs)(`div`, {
        className: `hsm-how-step`,
        role: `listitem`,
        children: [
          (0, X.jsx)(`span`, {
            className: `hsm-how-art`,
            children: (0, X.jsx)(`span`, { className: `hsm-how-back`, children: `?` }),
          }),
          (0, X.jsxs)(`span`, {
            children: [`Ai có lá khớp`, (0, X.jsx)(`br`, {}), `cho bạn xem 1 lá`],
          }),
        ],
      }),
      (0, X.jsx)(`span`, { className: `hsm-how-arrow`, "aria-hidden": `true`, children: `›` }),
      (0, X.jsxs)(`div`, {
        className: `hsm-how-step`,
        role: `listitem`,
        children: [
          (0, X.jsx)(`span`, {
            className: `hsm-how-art`,
            children: (0, X.jsx)(`span`, { className: `hsm-how-stamp`, children: `ĐÚNG` }),
          }),
          (0, X.jsxs)(`span`, {
            children: [`Chắc rồi thì`, (0, X.jsx)(`br`, {}), `Buộc tội để thắng`],
          }),
        ],
      }),
    ],
  });
}
function He({ session: e }) {
  let n = ve(),
    r = t(`suspect`, e.cards);
  return (0, X.jsxs)(`div`, {
    className: `hsm-brief-page`,
    "data-page": `case`,
    children: [
      (0, X.jsxs)(`div`, {
        className: `hsm-brief-folder`,
        children: [
          (0, X.jsx)(`span`, { className: `hsm-brief-tab`, children: `HỒ SƠ MẬT` }),
          (0, X.jsx)(`span`, { className: `hsm-brief-stamp`, children: `TUYỆT MẬT` }),
          (0, X.jsx)(`h2`, { children: m }),
          (0, X.jsx)(`p`, { className: `hsm-brief-sub`, children: we(e.game) }),
          (0, X.jsx)(`p`, { className: `hsm-brief-story`, children: y(e.game) }),
          (0, X.jsxs)(`dl`, {
            className: `hsm-brief-facts`,
            children: [
              (0, X.jsx)(`dt`, { children: `Nạn nhân` }),
              (0, X.jsx)(`dd`, { children: a }),
              (0, X.jsx)(`dt`, { children: `Cần tìm` }),
              (0, X.jsx)(`dd`, { children: Object.values(ke).join(` `) }),
            ],
          }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: `hsm-brief-who`,
        children: [
          (0, X.jsx)(Ve, { page: 1 }),
          (0, X.jsxs)(`p`, { children: [r.length, ` nghi phạm trong nhà`] }),
          (0, X.jsx)(`ul`, {
            className: `hsm-brief-faces`,
            children: r.map((e) =>
              (0, X.jsx)(
                `li`,
                {
                  children: n
                    ? (0, X.jsxs)(`button`, {
                        type: `button`,
                        className: `hsm-brief-face`,
                        onClick: () => n(e.id),
                        "aria-label": `Đọc lý lịch ${e.name}`,
                        children: [
                          (0, X.jsx)(`span`, {
                            className: `hsm-brief-face-art`,
                            children: (0, X.jsx)(ge, { id: e.id }),
                          }),
                          (0, X.jsx)(`span`, { children: e.name }),
                        ],
                      })
                    : (0, X.jsxs)(`span`, {
                        className: `hsm-brief-face`,
                        children: [
                          (0, X.jsx)(`span`, {
                            className: `hsm-brief-face-art`,
                            children: (0, X.jsx)(ge, { id: e.id }),
                          }),
                          (0, X.jsx)(`span`, { children: e.name }),
                        ],
                      }),
                },
                e.id,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function Ue({ session: e }) {
  let { hand: t, open: n, inGame: r } = e;
  return (0, X.jsxs)(`div`, {
    className: `hsm-brief-page`,
    "data-page": `hand`,
    children: [
      (0, X.jsx)(`h3`, {
        children: r ? `Manh mối trong tay bạn` : `Các thám tử đang xem manh mối`,
      }),
      r &&
        (0, X.jsxs)(X.Fragment, {
          children: [
            (0, X.jsxs)(`p`, {
              className: `hsm-brief-lead`,
              children: [(0, X.jsx)(`b`, { children: `Không phải đáp án` }), `, sổ tay đã gạch.`],
            }),
            (0, X.jsx)(`div`, {
              className: `hsm-brief-cards`,
              style: { "--rows": Oe(t.length), "--cols": De(t.length) },
              children: (0, X.jsx)(`div`, {
                className: `hsm-brief-grid`,
                children: P(t).map((e) => (0, X.jsx)(ye, { id: e, size: `fit`, inspect: !0 }, e)),
              }),
            }),
            n.length > 0 &&
              (0, X.jsxs)(`p`, {
                className: `hsm-brief-up`,
                children: [
                  `Lá lật ngửa:`,
                  ` `,
                  n.map((e) =>
                    (0, X.jsxs)(
                      `span`,
                      {
                        className: `hsm-brief-up-card`,
                        children: [
                          (0, X.jsx)(`span`, {
                            className: `hsm-brief-up-art`,
                            children: (0, X.jsx)(ge, { id: e }),
                          }),
                          s(e)?.name,
                        ],
                      },
                      e,
                    ),
                  ),
                  ` `,
                  `cũng bị loại.`,
                ],
              }),
            (0, X.jsxs)(`p`, {
              className: `hsm-brief-tip`,
              children: [(0, X.jsx)(`b`, { children: `Mẹo:` }), ` hỏi về những lá chưa bị gạch.`],
            }),
            (0, X.jsx)(Ve, { page: 2 }),
          ],
        }),
    ],
  });
}
function We({ session: e, closing: t }) {
  let [n, r] = (0, Z.useState)(1),
    { table: i, introReady: a, mySeat: o, inGame: s, connectionStatus: c } = e,
    l = Te(i, a),
    u = Ee(n, {
      seated: s,
      ready: o !== null && l.some((e) => e.seat === o && e.ready),
      seconds: e.secondsLeft,
    });
  return (0, X.jsxs)(`section`, {
    className: `hsm-brief`,
    role: `dialog`,
    "aria-label": `Hồ sơ vụ án`,
    "data-closing": t || void 0,
    children: [
      n === 1 ? (0, X.jsx)(He, { session: e }) : (0, X.jsx)(Ue, { session: e }),
      (0, X.jsxs)(`footer`, {
        className: `hsm-brief-foot`,
        children: [
          (0, X.jsxs)(`div`, {
            className: `hsm-brief-ready`,
            "aria-hidden": n === 1 || void 0,
            "data-hidden": n === 1 || void 0,
            children: [
              `Đã sẵn sàng:`,
              (0, X.jsx)(`ul`, {
                children: l.map((e) =>
                  (0, X.jsxs)(
                    `li`,
                    {
                      className: `hsm-brief-dot`,
                      "data-ok": e.ready || void 0,
                      title: `${e.name}${e.ready ? ` đã sẵn sàng` : ` chưa sẵn sàng`}`,
                      children: [
                        (0, X.jsx)(Se, {
                          row: i[e.index],
                          index: e.index,
                          className: `hsm-brief-face-dot`,
                        }),
                        e.ready &&
                          (0, X.jsx)(`i`, {
                            className: `hsm-brief-ok`,
                            "aria-hidden": `true`,
                            children: `✓`,
                          }),
                        (0, X.jsxs)(`span`, {
                          className: `hsm-brief-sr`,
                          children: [e.name, e.ready ? ` đã sẵn sàng` : ` chưa sẵn sàng`],
                        }),
                      ],
                    },
                    e.seat,
                  ),
                ),
              }),
            ],
          }),
          (0, X.jsxs)(`div`, {
            className: `hsm-brief-steps`,
            role: `group`,
            "aria-label": `Trang`,
            children: [
              (0, X.jsx)(`button`, {
                type: `button`,
                className: `hsm-brief-step`,
                "aria-label": `Trang 1: Vụ án`,
                "aria-current": n === 1 ? `page` : void 0,
                onClick: () => r(1),
              }),
              (0, X.jsx)(`button`, {
                type: `button`,
                className: `hsm-brief-step`,
                "aria-label": `Trang 2: Manh mối của bạn`,
                "aria-current": n === 2 ? `page` : void 0,
                onClick: () => r(2),
              }),
            ],
          }),
          (0, X.jsxs)(`button`, {
            type: `button`,
            className: `btn hsm-btn hsm-btn--primary hsm-brief-go`,
            "data-waiting": u.waiting || void 0,
            disabled: u.disabled || c !== `connected`,
            onClick: () => {
              n === 1 ? r(2) : u.disabled || e.startInvestigation();
            },
            children: [u.label, u.hint && (0, X.jsxs)(`small`, { children: [` `, u.hint] })],
          }),
        ],
      }),
    ],
  });
}
function Ge({ session: e }) {
  let t = e.phase === `intro` && e.matchStatus === `playing`,
    [n, r] = (0, Z.useState)(!1);
  t && !n && r(!0);
  let i = n && !t;
  return (
    (0, Z.useEffect)(() => {
      if (!i) return;
      let e = window.setTimeout(() => r(!1), 260);
      return () => window.clearTimeout(e);
    }, [i]),
    n ? (0, X.jsx)(We, { session: e, closing: i }, e.game) : null
  );
}
var $ = {
    D2: 73.42,
    E2: 82.41,
    F2: 87.31,
    G2: 98,
    Ab2: 103.83,
    A2: 110,
    Bb2: 116.54,
    C3: 130.81,
    Cs3: 138.59,
    D3: 146.83,
    E3: 164.81,
    F3: 174.61,
    G3: 196,
    A3: 220,
    Bb3: 233.08,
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
  },
  Ke = [
    { walk: [$.D2, $.F2, $.A2, $.Ab2], piano: [$.F3, $.C4, $.E4], root: $.D3 },
    { walk: [$.G2, $.Bb2, $.D3, $.F2], piano: [$.F3, $.Bb3, $.D4], root: $.G3 },
    { walk: [$.E2, $.G2, $.Bb2, $.Bb2], piano: [$.G3, $.Bb3, $.D4], root: $.E3 },
    { walk: [$.A2, $.Cs3, $.E3, $.Cs3], piano: [$.G3, $.Cs4, $.E4], root: $.A3 },
    { walk: [$.D2, $.F2, $.A2, $.A2], piano: [$.F3, $.C4, $.E4], root: $.D3 },
    { walk: [$.Bb2, $.D3, $.F3, $.F2], piano: [$.A3, $.D4, $.F4], root: $.Bb3 },
    { walk: [$.E2, $.G2, $.Bb2, $.Bb2], piano: [$.G3, $.Bb3, $.D4], root: $.E3 },
    { walk: [$.A2, $.G2, $.E2, $.Cs3], piano: [$.G3, $.Cs4, $.F4], root: $.A3 },
  ],
  qe = 12,
  Je = (e) => Ke.flatMap((t) => Array.from({ length: qe }, (n, r) => e(t, r))),
  Ye = (e) => Array.from({ length: Ke.length * qe }, (t, n) => +(e[n % e.length] === `x`)),
  Xe = [
    [
      [0, $.A4],
      [8, $.F4],
      [10, $.E4],
    ],
    [
      [0, $.D4],
      [9, $.F4],
    ],
    [
      [0, $.G4],
      [5, $.Bb4],
      [8, $.A4],
    ],
    [
      [0, $.G4],
      [8, $.E4],
    ],
    [
      [0, $.F4],
      [3, $.A4],
      [6, $.D5],
    ],
    [
      [0, $.C5],
      [5, $.A4],
      [8, $.F4],
    ],
    [
      [0, $.E4],
      [3, $.G4],
      [6, $.Bb4],
      [9, $.A4],
    ],
    [
      [0, $.G4],
      [3, $.F4],
      [6, $.E4],
    ],
  ].flatMap((e) => Array.from({ length: qe }, (t, n) => e.find(([e]) => e === n)?.[1] ?? 0)),
  Ze = (e) => ({
    layer: 0,
    sound: `sine`,
    length: 4,
    level: 0.045,
    steps: Je((t, n) => (n === 0 || n === 5 ? t.piano[e] : 0)),
  }),
  Qe = {
    bpm: 76,
    stepsPerBeat: 3,
    voices: [
      {
        layer: 0,
        sound: `triangle`,
        length: 2,
        level: 0.28,
        steps: Je((e, t) => (t % 3 == 0 ? e.walk[t / 3] : 0)),
      },
      Ze(0),
      Ze(1),
      Ze(2),
      { layer: 0, sound: `hat`, length: 1, level: 0.014, steps: Ye(`x..x.xx..x.x`) },
      { layer: 0, sound: `snare`, length: 1, level: 0.012, steps: Ye(`...x.....x..`) },
      { layer: 1, sound: `sine`, length: 3, level: 0.15, steps: Xe },
      { layer: 1, sound: `square`, length: 3, level: 0.008, steps: Xe },
      { layer: 2, sound: `kick`, length: 1, level: 0.3, steps: Ye(`x.x...x.x...`) },
      {
        layer: 2,
        sound: `sawtooth`,
        length: 12,
        level: 0.012,
        steps: Je((e, t) => (t === 0 ? e.root * 2 : 0)),
      },
    ],
    layers: [
      [0.25, 0.5],
      [0.7, 0.95],
    ],
    level: 0.16,
  };
function $e(e) {
  return [0, 0.5, 0.8, 1][Math.max(0, Math.min(3, e))];
}
function et({ long: e, short: t }) {
  return (0, X.jsxs)(X.Fragment, {
    children: [
      (0, X.jsx)(`span`, { className: `hsm-long`, children: e }),
      (0, X.jsx)(`span`, { className: `hsm-short`, "aria-hidden": `true`, children: t }),
    ],
  });
}
function tt({
  session: e,
  busy: t,
  news: n,
  onNotebook: r,
  notebookOpen: i,
  picker: a,
  onGuess: o,
  onShowResult: s,
}) {
  let { matchStatus: c, canSuggest: l, canEndTurn: u, canAccuse: d, myTurn: f, feedback: p } = e,
    m = c === `playing`;
  return (0, X.jsxs)(`div`, {
    className: `hsm-action-bar`,
    "data-busy": t || void 0,
    "data-idle": !m || void 0,
    children: [
      p && (0, X.jsx)(`p`, { className: `hsm-action-error`, role: `alert`, children: p }),
      r &&
        (0, X.jsxs)(`button`, {
          type: `button`,
          className: `btn hsm-btn hsm-btn--notebook`,
          onClick: r,
          "aria-pressed": i,
          "aria-label": n > 0 ? `Sổ tay, ${n} điều mới` : `Sổ tay`,
          children: [
            i !== void 0 &&
              (0, X.jsx)(`span`, { className: `hsm-btn-lamp`, "aria-hidden": `true` }),
            `Sổ tay`,
            n > 0 &&
              (0, X.jsx)(`span`, { className: `hsm-badge`, "aria-hidden": `true`, children: n }, n),
          ],
        }),
      m &&
        f &&
        a &&
        (0, X.jsxs)(X.Fragment, {
          children: [
            (0, X.jsx)(`button`, {
              type: `button`,
              className: `btn hsm-btn`,
              onClick: a.cancel,
              disabled: a.sent,
              children: `Hủy`,
            }),
            a.mode === `suggest`
              ? (0, X.jsx)(`button`, {
                  type: `button`,
                  className: `btn hsm-btn hsm-btn--primary`,
                  onClick: a.confirm,
                  disabled: !a.complete || a.sent,
                  "aria-label": `Hỏi cả bàn`,
                  children: (0, X.jsx)(et, { long: `Hỏi cả bàn`, short: `Hỏi` }),
                })
              : (0, X.jsx)(`button`, {
                  type: `button`,
                  className: `btn hsm-btn hsm-btn--danger`,
                  onClick: a.confirm,
                  disabled: !a.complete || a.sent,
                  children: `Buộc tội`,
                }),
          ],
        }),
      m &&
        f &&
        !a &&
        (0, X.jsxs)(X.Fragment, {
          children: [
            l &&
              (0, X.jsx)(`button`, {
                type: `button`,
                className: `btn hsm-btn hsm-btn--primary`,
                onClick: () => o(`suggest`),
                disabled: t,
                "aria-label": `Đặt giả thuyết`,
                children: (0, X.jsx)(et, { long: `Đặt giả thuyết`, short: `Hỏi` }),
              }),
            u &&
              (0, X.jsx)(`button`, {
                type: `button`,
                className: `btn hsm-btn hsm-btn--primary hsm-end-turn`,
                onClick: e.endTurn,
                disabled: t,
                "data-nudge": !t || void 0,
                "aria-label": `Kết thúc lượt`,
                children: (0, X.jsx)(et, { long: `Kết thúc lượt`, short: `Hết lượt` }),
              }),
            d &&
              (0, X.jsx)(`button`, {
                type: `button`,
                className: `btn hsm-btn hsm-btn--danger`,
                onClick: () => o(`accuse`),
                disabled: t,
                children: `Buộc tội`,
              }),
          ],
        }),
      !m && s && (0, X.jsx)(T, { className: `btn hsm-btn`, onClick: s }),
    ],
  });
}
var nt = { out: `✕`, answer: `★` };
function rt({ id: e, seconds: t, status: n, onClose: r }) {
  let i = (0, Z.useRef)(null),
    a = s(e);
  if (!a) return null;
  let o = l(e);
  return (0, X.jsx)(L, {
    open: !0,
    onClose: r,
    label: a.name,
    size: `sm`,
    initialFocusRef: i,
    footerOnlyCloses: !0,
    footer: (0, X.jsx)(`div`, {
      className: `modal-actions modal-actions--fit`,
      children: (0, X.jsx)(`button`, {
        ref: i,
        type: `button`,
        className: `btn hsm-btn hsm-detail-done`,
        onClick: r,
        children: `Đóng`,
      }),
    }),
    children: (0, X.jsxs)(`div`, {
      className: `hsm-theme hsm-detail`,
      children: [
        (0, X.jsx)(`span`, {
          className: `hsm-detail-kind`,
          style: { background: I[a.kind] },
          children: u[a.kind],
        }),
        (0, X.jsx)(`div`, {
          className: `hsm-detail-frame`,
          children: (0, X.jsx)(`div`, {
            className: `hsm-detail-art`,
            children: (0, X.jsx)(ge, { id: e }),
          }),
        }),
        (0, X.jsx)(`h3`, { children: a.name }),
        o && (0, X.jsx)(`p`, { className: `hsm-detail-bio`, children: o }),
        t === null
          ? n &&
            (0, X.jsxs)(`p`, {
              className: `hsm-detail-status`,
              "data-tone": n.tone,
              children: [
                (0, X.jsx)(`span`, {
                  className: `hsm-detail-mark`,
                  "aria-hidden": `true`,
                  children: nt[n.tone],
                }),
                n.text,
              ],
            })
          : (0, X.jsxs)(`p`, {
              className: `hsm-detail-status`,
              "data-tone": `clock`,
              role: `timer`,
              children: [`Còn `, t, `s để chọn lá`],
            }),
      ],
    }),
  });
}
var it = { notes: `Sổ tay có điều mới. Bấm Sổ tay để xem.` },
  at = `hsm:hints`,
  ot = new Set();
function st() {
  try {
    let e = JSON.parse(window.localStorage.getItem(at) ?? `[]`);
    return new Set(Array.isArray(e) ? e.filter((e) => typeof e == `string`) : []);
  } catch {
    return new Set();
  }
}
var ct = typeof window > `u` ? new Set() : st();
function lt(e) {
  return (ot.add(e), () => ot.delete(e));
}
var ut = () => ct;
function dt(e) {
  ct = e;
  try {
    window.localStorage.setItem(at, JSON.stringify([...e]));
  } catch {}
  ot.forEach((e) => e());
}
function ft(e) {
  ct.has(e) || dt(new Set([...ct, e]));
}
function pt(e) {
  let t = (0, Z.useSyncExternalStore)(lt, ut, ut),
    n = e && !t.has(e) ? e : null,
    r = (0, Z.useRef)(null);
  return (
    (0, Z.useEffect)(() => {
      let e = r.current;
      ((r.current = n), e && e !== n && ft(e));
    }, [n]),
    { hint: n, dismiss: () => n && ft(n) }
  );
}
function mt({ title: e, extra: t, onClose: n, focus: r = !1 }) {
  return (0, X.jsxs)(`header`, {
    className: `hsm-sheet-head`,
    children: [
      (0, X.jsx)(`h2`, { children: e }),
      t,
      n &&
        (0, X.jsx)(`button`, {
          type: `button`,
          className: `hsm-close`,
          onClick: n,
          "aria-label": `Đóng`,
          autoFocus: r,
          children: `✕`,
        }),
    ],
  });
}
function ht({ title: e, onClose: t, children: n, className: r = ``, headExtra: i }) {
  return (0, X.jsx)(`div`, {
    className: `hsm-sheet-backdrop`,
    onClick: t,
    children: (0, X.jsxs)(`section`, {
      className: `hsm-sheet ${r}`,
      role: `dialog`,
      "aria-label": e,
      onClick: (e) => e.stopPropagation(),
      onKeyDown: (e) => e.key === `Escape` && t?.(),
      children: [(0, X.jsx)(mt, { title: e, extra: i, onClose: t, focus: !0 }), n],
    }),
  });
}
var gt = new Set(),
  _t = (e, t) => `${e}:${t}`;
function vt(e, t) {
  let n = new Set();
  for (let r of new Set([...Object.keys(e), ...Object.keys(t)])) {
    let i = e[r] ?? {},
      a = t[r] ?? {};
    for (let e of new Set([...Object.keys(i), ...Object.keys(a)]))
      (i[e] ?? ``) !== (a[e] ?? ``) && n.add(_t(r, e));
  }
  return n;
}
function yt(e) {
  let { notebook: t, history: n, hand: r, inGame: i, game: a } = e,
    o = !i || r.length > 0,
    [s, c] = (0, Z.useState)(null);
  if (o && (s === null || s.game !== a || n.length < s.question))
    c({ game: a, marks: t.marks, question: n.length, cells: gt });
  else if (s && s.marks !== t.marks) {
    let e = vt(s.marks, t.marks);
    if (e.size === 0) c({ ...s, marks: t.marks });
    else {
      let r = n.length === s.question ? new Set([...s.cells, ...e]) : e;
      c({ game: a, marks: t.marks, question: n.length, cells: r });
    }
  }
  return s?.cells ?? gt;
}
var bt = { has: `✓`, no: `✕`, maybe: `?`, "": `` },
  xt = { has: `có`, no: `không có`, maybe: `có thể có`, "": `chưa rõ` },
  St = new Set();
function Ct({ session: e }) {
  let { history: t, table: n, nameOf: r, seen: i, shownByMe: a } = e,
    [o, c] = (0, Z.useState)(null);
  if (t.length === 0)
    return (0, X.jsx)(`p`, {
      className: `hsm-hist-empty`,
      children: `Chưa có câu hỏi nào. Đặt giả thuyết đầu tiên đi!`,
    });
  let l = (e) => {
      let t = Math.max(
        0,
        n.findIndex((t) => t.seat === e),
      );
      return (0, X.jsx)(Se, { row: n[t], index: t, className: `hsm-hist-face` });
    },
    u = (e) => t.filter((t) => t.by === e).length,
    d = t
      .map((e, t) => ({ entry: e, index: t }))
      .filter(({ entry: e }) => o === null || e.by === o)
      .reverse();
  return (0, X.jsxs)(X.Fragment, {
    children: [
      (0, X.jsxs)(`div`, {
        className: `hsm-hist-filter`,
        role: `group`,
        "aria-label": `Xem câu hỏi của`,
        children: [
          (0, X.jsx)(`button`, {
            type: `button`,
            className: `hsm-hist-pick`,
            "aria-pressed": o === null,
            onClick: () => c(null),
            children: `Tất cả`,
          }),
          n.map((e, t) => {
            let n = u(e.seat),
              i = r(e.seat);
            return (0, X.jsx)(
              `button`,
              {
                type: `button`,
                className: `hsm-hist-pick`,
                "aria-pressed": o === e.seat,
                "aria-label": `${i}, ${n} lần`,
                title: i,
                "data-none": n === 0 || void 0,
                onClick: () => c(o === e.seat ? null : e.seat),
                children: (0, X.jsx)(Se, { row: e, index: t, className: `hsm-hist-pick-face` }),
              },
              e.seat,
            );
          }),
        ],
      }),
      o &&
        d.length === 0 &&
        (0, X.jsxs)(`p`, { className: `hsm-hist-empty`, children: [r(o), ` chưa hỏi lần nào.`] }),
      (0, X.jsx)(`ol`, {
        className: `hsm-hist`,
        "aria-label": `Lịch sử câu hỏi`,
        children: d.map(({ entry: e, index: t }) => {
          let n = i.find((e) => e.index === t),
            o = a.find((e) => e.index === t);
          return (0, X.jsxs)(
            `li`,
            {
              className: `hsm-hist-item`,
              "data-kind": e.kind,
              "data-right": e.right || void 0,
              children: [
                l(e.by),
                (0, X.jsxs)(`div`, {
                  className: `hsm-hist-main`,
                  children: [
                    (0, X.jsxs)(`p`, {
                      className: `hsm-hist-who`,
                      children: [
                        (0, X.jsx)(`b`, { children: r(e.by) }),
                        ` `,
                        e.kind === `accuse` ? `buộc tội` : `hỏi`,
                        e.kind === `accuse` &&
                          (0, X.jsx)(`span`, {
                            className: `hsm-hist-verdict`,
                            children: e.right ? `ĐÚNG` : `SAI`,
                          }),
                      ],
                    }),
                    (0, X.jsx)(`div`, {
                      className: `hsm-hist-guess`,
                      children: v(e.guess).map((e) =>
                        (0, X.jsx)(_e, { id: e, inspect: !0, className: `hsm-hist-chip` }, e),
                      ),
                    }),
                    e.kind === `suggest` &&
                      (0, X.jsxs)(`p`, {
                        className: `hsm-hist-chain`,
                        children: [
                          e.passed.map((e) =>
                            (0, X.jsxs)(
                              `span`,
                              { className: `hsm-hist-pass`, children: [r(e), ` ✕`] },
                              e,
                            ),
                          ),
                          e.shownBy
                            ? (0, X.jsxs)(`span`, {
                                className: `hsm-hist-show`,
                                children: [
                                  r(e.shownBy),
                                  ` ✓`,
                                  n
                                    ? (0, X.jsxs)(`b`, { children: [` `, s(n.card)?.name] })
                                    : o
                                      ? (0, X.jsxs)(`b`, { children: [` `, s(o.card)?.name] })
                                      : null,
                                ],
                              })
                            : (0, X.jsx)(`span`, {
                                className: `hsm-hist-none`,
                                children: `Không ai khác có`,
                              }),
                        ],
                      }),
                  ],
                }),
              ],
            },
            t,
          );
        }),
      }),
    ],
  });
}
function wt({
  session: e,
  fresh: n,
  recent: r = St,
  tab: a,
  onTab: o,
  onClose: s,
  side: c = !1,
  scale: l = 1,
}) {
  let { table: d, mySeat: f, notebook: p } = e,
    m = ve(),
    [h, g] = (0, Z.useState)(`notes`),
    _ = a ?? h,
    v = o ?? g,
    y = new Set(Object.values(p.answer)),
    b = (0, X.jsx)(`div`, {
      className: `hsm-tabs`,
      role: `tablist`,
      "aria-label": `Sổ tay`,
      children: [
        [`notes`, `Manh mối`],
        [`history`, `Lịch sử ${e.history.length}`],
      ].map(([e, t]) =>
        (0, X.jsx)(
          `button`,
          {
            type: `button`,
            role: `tab`,
            "aria-selected": _ === e,
            className: `hsm-tab`,
            onClick: () => v(e),
            children: t,
          },
          e,
        ),
      ),
    }),
    x =
      _ === `history`
        ? (0, X.jsx)(`div`, {
            className: `hsm-nb-scroll`,
            children: (0, X.jsx)(Ct, { session: e }),
          })
        : (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(`div`, {
                className: `hsm-nb-scroll`,
                children: (0, X.jsxs)(`table`, {
                  className: `hsm-nb`,
                  children: [
                    (0, X.jsx)(`thead`, {
                      children: (0, X.jsxs)(`tr`, {
                        children: [
                          (0, X.jsx)(`th`, {
                            scope: `col`,
                            className: `hsm-nb-item`,
                            children: (0, X.jsx)(`span`, {
                              className: `hsm-sr`,
                              children: `Manh mối`,
                            }),
                          }),
                          d.map((e, t) => {
                            let n = e.seat === f ? `Bạn` : e.name;
                            return (0, X.jsxs)(
                              `th`,
                              {
                                scope: `col`,
                                title: n,
                                "aria-label": n,
                                "data-me": e.seat === f || void 0,
                                children: [
                                  (0, X.jsx)(Se, { row: e, index: t, className: `hsm-nb-face` }),
                                  (0, X.jsx)(`span`, {
                                    className: `hsm-nb-who`,
                                    "aria-hidden": `true`,
                                    children: N(e.name, e.seat === f, e.bot),
                                  }),
                                ],
                              },
                              e.seat,
                            );
                          }),
                        ],
                      }),
                    }),
                    i.map((e) =>
                      (0, X.jsxs)(
                        `tbody`,
                        {
                          children: [
                            (0, X.jsx)(`tr`, {
                              children: (0, X.jsx)(`th`, {
                                colSpan: d.length + 1,
                                className: `hsm-nb-kind`,
                                style: { background: I[e] },
                                children: u[e],
                              }),
                            }),
                            t(e, p.deck).map((e) => {
                              let t = p.ruledOut.has(e.id),
                                i = y.has(e.id),
                                a = d.some((t) => r.has(_t(e.id, t.seat)));
                              return (0, X.jsxs)(
                                `tr`,
                                {
                                  "data-out": t || void 0,
                                  "data-answer": i || void 0,
                                  "data-fresh": n.has(e.id) || void 0,
                                  "data-recent": a || void 0,
                                  children: [
                                    (0, X.jsxs)(`th`, {
                                      scope: `row`,
                                      className: `hsm-nb-item`,
                                      children: [
                                        m
                                          ? (0, X.jsx)(`button`, {
                                              type: `button`,
                                              className: `hsm-nb-name hsm-nb-look`,
                                              onClick: () => m(e.id),
                                              "aria-label": `Xem ${e.name}`,
                                              children: e.name,
                                            })
                                          : (0, X.jsx)(`span`, {
                                              className: `hsm-nb-name`,
                                              children: e.name,
                                            }),
                                        i &&
                                          (0, X.jsx)(`span`, {
                                            className: `hsm-stamp-mini hsm-stamp-mini--answer`,
                                            children: `ĐÁP ÁN`,
                                          }),
                                      ],
                                    }),
                                    d.map((t) => {
                                      let n = p.marks[e.id]?.[t.seat] ?? ``;
                                      return (0, X.jsx)(
                                        `td`,
                                        {
                                          "data-mark": n || void 0,
                                          "data-recent": r.has(_t(e.id, t.seat)) || void 0,
                                          "aria-label": `${t.seat === f ? `Bạn` : t.name} ${xt[n]}`,
                                          children: bt[n],
                                        },
                                        t.seat,
                                      );
                                    }),
                                  ],
                                },
                                e.id,
                              );
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  ],
                }),
              }),
              (0, X.jsxs)(`p`, {
                className: `hsm-nb-legend`,
                children: [
                  (0, X.jsxs)(`span`, {
                    children: [(0, X.jsx)(`b`, { "data-mark": `has`, children: `✓` }), ` có lá`],
                  }),
                  (0, X.jsxs)(`span`, {
                    children: [(0, X.jsx)(`b`, { "data-mark": `no`, children: `✕` }), ` không có`],
                  }),
                  (0, X.jsxs)(`span`, {
                    children: [
                      (0, X.jsx)(`b`, { "data-mark": `maybe`, children: `?` }),
                      ` có thể có`,
                    ],
                  }),
                  (0, X.jsxs)(`span`, {
                    children: [(0, X.jsx)(`s`, { children: `Tên` }), ` đã loại`],
                  }),
                  (0, X.jsxs)(`span`, {
                    children: [(0, X.jsx)(`b`, { "data-recent": !0, children: `✕` }), ` vừa biết`],
                  }),
                ],
              }),
            ],
          });
  return c
    ? (0, X.jsxs)(`aside`, {
        className: `hsm-nb-side`,
        "aria-label": `Sổ tay`,
        style: { "--hsm-side-z": l },
        onKeyDown: (e) => e.key === `Escape` && s(),
        children: [(0, X.jsx)(mt, { title: `Sổ tay`, extra: b, onClose: s }), x],
      })
    : (0, X.jsx)(ht, {
        title: `Sổ tay`,
        headExtra: b,
        onClose: s,
        className: `hsm-notebook`,
        children: x,
      });
}
function Tt(e, t, n) {
  let r = c(e).steps.slice(0, Math.max(1, t)),
    i = {};
  for (let e of r)
    e.kind === `pass`
      ? (i[e.seat] = `pass`)
      : e.kind === `stop`
        ? (i[e.seat] = n ? `pick` : `stop`)
        : e.kind === `shown` && (i[e.seat] = `shown`);
  let a = r.at(-1).kind;
  return { stage: a, marks: i, sliding: a === `shown` };
}
function Et(e, t) {
  let n = c(e).steps.length;
  return t && e.shownBy ? n - 1 : n;
}
var Dt = (e) => (e === `Bạn` ? `bạn` : e),
  Ot = `Đang hỏi cả bàn...`;
function kt(e, t, n) {
  let r = t(e.by);
  return e.kind === `accuse`
    ? f(r, e.right)
    : e.shownBy
      ? `${t(e.shownBy)} cho ${Dt(r)} xem ${n ?? `1 lá`}`
      : `Không ai khác có lá nào`;
}
function At(e) {
  let t = h,
    n = t.ask + t.pass,
    r = [
      { kind: `claim`, at: 0 },
      { kind: `wait`, at: t.ask },
      { kind: `verdict`, at: n },
    ];
  return (
    e && r.push({ kind: `open`, at: n + 500 }),
    { steps: r, totalMs: e ? n + 2 * t.result : t.accuse }
  );
}
var jt = [
  { at: 150, x: 26, y: 26, color: `#f2b457` },
  { at: 550, x: 76, y: 20, color: `#fff3d6` },
  { at: 1e3, x: 50, y: 12, color: `#7fd49a` },
  { at: 1500, x: 16, y: 40, color: `#ef7a5f` },
  { at: 2e3, x: 84, y: 36, color: `#f2b457` },
  { at: 2500, x: 38, y: 18, color: `#fff3d6` },
  { at: 2900, x: 64, y: 28, color: `#ead199` },
];
function Mt(e, t) {
  let n = At(e).steps.slice(0, t),
    r = n.some((e) => e.kind === `verdict`);
  return {
    claimed: n.length > 0,
    shaking: n.some((e) => e.kind === `wait`) && !r,
    stamp: r ? (e ? `right` : `wrong`) : ``,
    opened: n.some((e) => e.kind === `open`),
  };
}
function Nt(e) {
  let t = new Set();
  for (let [n, r] of Object.entries(e.marks))
    for (let [e, i] of Object.entries(r)) i && t.add(`${n}:${e}:${i}`);
  for (let n of e.ruledOut) t.add(`${n}:out`);
  return t;
}
function Pt(e, t) {
  let n = new Set();
  for (let r of t) e.has(r) || n.add(r.slice(0, r.indexOf(`:`)));
  return n;
}
var Ft = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
function It({ text: e, names: t }) {
  let n = [...new Set(t.filter(Boolean))].sort((e, t) => t.length - e.length);
  if (n.length === 0 || !e) return (0, X.jsx)(X.Fragment, { children: e });
  let r = RegExp(`(^|[^\\p{L}\\p{N}])(${n.map(Ft).join(`|`)})(?![\\p{L}\\p{N}])`, `gu`),
    i = [],
    a = 0;
  for (let t of e.matchAll(r)) {
    let n = t.index + t[1].length;
    (n > a && i.push(e.slice(a, n)),
      i.push((0, X.jsx)(`b`, { className: `hsm-name`, children: t[2] }, n)),
      (a = n + t[2].length));
  }
  return (a < e.length && i.push(e.slice(a)), (0, X.jsx)(X.Fragment, { children: i }));
}
var Lt = 450,
  Rt = `cubic-bezier(0.55, 0, 0.7, 0.4)`;
function zt(e, t, n, r) {
  if (!n) return r;
  let i = n.getBoundingClientRect();
  return i.width === 0
    ? r
    : `translate(${(i.left + i.width / 2 - (e.left + e.width / 2)) / t}px, ${(i.top + i.height / 2 - (e.top + e.height / 2)) / t}px) scale(${i.width / e.width})`;
}
function Bt({ card: e, caption: t, askerIndex: n, phase: r, flyMs: i }) {
  let a = (0, Z.useRef)(null),
    o = (0, Z.useRef)(!1),
    s = (0, Z.useRef)(null);
  return (
    (0, Z.useLayoutEffect)(() => {
      let e = a.current;
      if (!e || typeof e.animate != `function`) return;
      s.current?.cancel();
      let t = e.closest(`.hsm-table`),
        c = e.getBoundingClientRect();
      if (c.width === 0) return;
      let l = c.width / (e.offsetWidth || c.width),
        u = zt(
          c,
          l,
          t?.querySelector(`.hsm-hand .hsm-mini[data-picked]`),
          `translate(0px, 60px) scale(0.5)`,
        ),
        d = zt(
          c,
          l,
          t?.querySelectorAll(`.hsm-seats > .hsm-seat`)[n]?.querySelector(`.hsm-seat-face`),
          `translate(0px, -160px) scale(0.2)`,
        ),
        f = `translate(0px, 0px) scale(1)`;
      r === `hold`
        ? ((o.current = !0),
          (s.current = e.animate(
            [
              { transform: u, opacity: 0.5 },
              { transform: f, opacity: 1 },
            ],
            { duration: Lt, easing: `cubic-bezier(0.2, 1.25, 0.4, 1)`, fill: `both` },
          )))
        : o.current
          ? (s.current = e.animate(
              [
                { transform: f, opacity: 1, easing: Rt },
                { transform: d, opacity: 1, offset: 0.85 },
                { transform: d, opacity: 0 },
              ],
              { duration: Math.min(800, i * 0.7), fill: `both` },
            ))
          : (s.current = e.animate(
              [
                { transform: u, opacity: 0.5, easing: `cubic-bezier(0.2, 1, 0.4, 1)` },
                { transform: f, opacity: 1, offset: 0.28 },
                { transform: f, opacity: 1, offset: 0.66, easing: Rt },
                { transform: d, opacity: 1, offset: 0.92 },
                { transform: d, opacity: 0 },
              ],
              { duration: i * 0.95, fill: `both` },
            ));
    }, [n, i, r]),
    (0, Z.useLayoutEffect)(() => () => s.current?.cancel(), []),
    (0, X.jsxs)(`div`, {
      ref: a,
      className: `hsm-give`,
      "data-phase": r,
      "aria-hidden": `true`,
      children: [
        (0, X.jsx)(`span`, { className: `hsm-give-tag`, children: t }),
        (0, X.jsx)(ye, { id: e, size: `fit` }),
      ],
    })
  );
}
var Vt = Array.from({ length: 14 }, (e, t) => t),
  Ht = Array.from({ length: 44 }, (e, t) => t),
  Ut = [`#f2b457`, `#fff3d6`, `#ead199`, `#c9a25a`, `#7fd49a`, `#ef7a5f`],
  Wt = 2300;
function Gt() {
  return (0, X.jsxs)(`div`, {
    className: `hsm-win`,
    "aria-hidden": `true`,
    children: [
      (0, X.jsx)(`span`, { className: `hsm-win-glow` }),
      jt.map((e, t) =>
        (0, X.jsxs)(
          `span`,
          {
            className: `hsm-fw`,
            style: {
              "--x": e.x,
              "--y": e.y,
              "--c": e.color,
              "--launch": `${e.at}ms`,
              "--burst": `${e.at + 850}ms`,
              "--rise-ms": `850ms`,
            },
            children: [
              (0, X.jsx)(`span`, { className: `hsm-fw-trail` }),
              (0, X.jsx)(`span`, { className: `hsm-fw-flash` }),
              Vt.map((e) =>
                (0, X.jsx)(
                  `span`,
                  {
                    className: `hsm-fw-spark`,
                    style: {
                      "--a": `${(e * 360) / Vt.length + ((t * 11) % 25)}deg`,
                      "--far": e % 2 ? 0.72 : 1,
                    },
                  },
                  e,
                ),
              ),
            ],
          },
          t,
        ),
      ),
      Ht.map((e) =>
        (0, X.jsx)(
          `span`,
          {
            className: `hsm-win-paper`,
            style: {
              "--x": `${(e * 37) % 100}%`,
              "--d": `${(e % 9) * 90 + (e % 2) * Wt}ms`,
              "--r": `${(e * 53) % 360}deg`,
              "--s": `${2e3 + (e % 5) * 260}ms`,
              background: Ut[e % Ut.length],
            },
          },
          e,
        ),
      ),
      (0, X.jsx)(`span`, {
        className: `hsm-win-banner`,
        children: (0, X.jsx)(`span`, { children: `PHÁ ÁN!` }),
      }),
    ],
  });
}
function Kt(e) {
  return e.accusing
    ? `accuse`
    : e.over
      ? `over`
      : e.picking
        ? `pick`
        : e.revealing
          ? `reveal`
          : e.questioning
            ? `question`
            : e.askingNow
              ? `prompt`
              : `waiting`;
}
function qt(e) {
  let n = (n) => t(n, e.deck).filter((t) => !e.ruledOut.has(t.id)).length;
  return { suspect: n(`suspect`), place: n(`place`), weapon: n(`weapon`) };
}
var Jt = { suspect: `nghi phạm`, place: `địa điểm`, weapon: `hung khí` };
function Yt(e) {
  return { text: i.map((t) => `${e[t]} ${Jt[t]}`).join(`, `), sure: i.every((t) => e[t] === 1) };
}
function Xt(e) {
  let t = s(e);
  if (!t) return ``;
  let n = t.kind === `suspect` ? `thủ phạm` : t.kind === `place` ? `nơi gây án` : `hung khí gây án`;
  return `${t.name} không phải ${n}`;
}
function Zt(e) {
  return e.turn && !e.me && (e.bot === !0 || !!e.activity);
}
function Qt(e) {
  if (!e.clockSeat || e.secondsLeft === null || (e.phase !== `turn` && e.phase !== `show`))
    return null;
  let t = d(e.phase, e.suggested, e.turnSeconds),
    n = Math.max(0, Math.min(e.secondsLeft, t)),
    r = Math.max(0, e.reduced ? n : n - 1);
  return { seat: e.clockSeat, seconds: n, percent: Math.round((r / t) * 1e3) / 10, urgent: n <= 5 };
}
function $t(e, t, n) {
  let { hand: r, notebook: i, open: a } = n;
  return r.includes(e)
    ? { tone: `mine`, flag: `CỦA BẠN` }
    : a.includes(e)
      ? { tone: `up`, flag: `NGỬA` }
      : i.ruledOut.has(e)
        ? { tone: `out`, flag: `LOẠI` }
        : i.answer[t] === e
          ? { tone: `answer`, flag: `ĐÁP ÁN` }
          : null;
}
function en(e, t, n) {
  let r = $t(e, t, n);
  return r !== null && r.tone !== `answer`;
}
function tn({ picker: e, session: t }) {
  let { picked: n, tab: r, lands: a, view: o } = e.pick;
  return (0, X.jsx)(`div`, {
    className: `hsm-cards hsm-slots`,
    style: { "--pop-ms": `${Q.pop}ms` },
    children: i.map((i) => {
      let c = n[i],
        l = c ? s(c) : void 0,
        d = r === i && !e.sent,
        f = e.mode === `accuse` && c && t ? en(c, i, t) : !1;
      return (0, X.jsx)(
        `button`,
        {
          type: `button`,
          className: `hsm-card hsm-slot`,
          "data-size": `fit`,
          "data-lit": d || void 0,
          "data-done": l ? !0 : void 0,
          "data-wrong": f || void 0,
          "data-pop": a[i] > 0 ? (a[i] % 2 ? `a` : `b`) : void 0,
          "aria-pressed": d,
          "aria-label": `${ke[i]} ${l?.name ?? `chưa chọn`}`,
          disabled: e.sent,
          onClick: () => o(i),
          children:
            c && l
              ? (0, X.jsx)(
                  `span`,
                  {
                    className: `hsm-slot-card`,
                    "data-fade": a[i] > 0 || void 0,
                    children: (0, X.jsx)(ue, { id: c }),
                  },
                  a[i],
                )
              : (0, X.jsxs)(`span`, {
                  className: `hsm-card-face`,
                  "data-empty": !0,
                  children: [
                    (0, X.jsx)(`span`, {
                      className: `hsm-card-band`,
                      style: { background: I[i] },
                      children: u[i],
                    }),
                    (0, X.jsx)(`span`, {
                      className: `hsm-card-pic`,
                      children: (0, X.jsx)(`span`, {
                        className: `hsm-slot-q`,
                        "aria-hidden": `true`,
                        children: `?`,
                      }),
                    }),
                    (0, X.jsx)(`span`, { className: `hsm-card-name`, children: ke[i] }),
                  ],
                }),
        },
        i,
      );
    }),
  });
}
function nn({ id: e, index: t, known: n, selected: r, pressed: i, onPick: a }) {
  let o = he(e, a),
    c = s(e);
  return c
    ? (0, X.jsxs)(`button`, {
        type: `button`,
        className: `hsm-opt`,
        "aria-pressed": r,
        "data-tone": n?.tone,
        "data-dim": n && n.tone !== `answer` ? !0 : void 0,
        "data-press": i || void 0,
        style: { "--i": t },
        ...o,
        children: [
          (0, X.jsxs)(`span`, {
            className: `hsm-opt-pic`,
            children: [
              (0, X.jsx)(ge, { id: e }),
              n && (0, X.jsx)(`span`, { className: `hsm-opt-tag`, children: n.flag }),
            ],
          }),
          (0, X.jsx)(`span`, { className: `hsm-opt-name`, children: c.name }),
        ],
      })
    : null;
}
function rn({ picker: e, session: n }) {
  let { viewing: r, pressed: a, leaving: o, entering: c, picked: l, pick: u } = e.pick,
    d = Ne(r, qt(n.notebook)[r], e.mode),
    f = e.mode === `accuse` ? i.map((e) => l[e]).find((e) => e && en(e, s(e).kind, n)) : void 0,
    p = t(r, n.notebook.deck),
    m = Math.ceil(p.length / 3);
  return (0, X.jsxs)(`div`, {
    className: `hsm-pick`,
    "data-sent": e.sent || void 0,
    children: [
      (0, X.jsx)(`p`, {
        className: `hsm-pick-line`,
        "aria-live": `polite`,
        "data-warn": f ? !0 : void 0,
        children: f
          ? (0, X.jsxs)(X.Fragment, {
              children: [
                (0, X.jsx)(`b`, { children: s(f)?.name }),
                ` không thể là đáp án, buộc tội là thua`,
              ],
            })
          : (0, X.jsxs)(X.Fragment, {
              children: [(0, X.jsx)(`b`, { children: d.what }), `, `, d.rest],
            }),
      }),
      (0, X.jsx)(`div`, {
        className: `hsm-pick-grid`,
        children: (0, X.jsx)(
          `div`,
          {
            className: `hsm-opts`,
            role: `group`,
            "aria-label": d.what,
            "data-rows": m,
            "data-leave": o ?? void 0,
            "data-enter": c ?? void 0,
            style: {
              "--rows": m,
              "--press-ms": `${Q.press}ms`,
              "--out-ms": `${Q.out}ms`,
              "--in-ms": `${Q.in}ms`,
              "--stagger-ms": `${Q.stagger}ms`,
            },
            children: p.map((e, t) =>
              (0, X.jsx)(
                nn,
                {
                  id: e.id,
                  index: t,
                  known: $t(e.id, r, n),
                  selected: l[r] === e.id,
                  pressed: a === e.id,
                  onPick: () => u(r, e.id),
                },
                e.id,
              ),
            ),
          },
          r,
        ),
      }),
    ],
  });
}
function an() {
  return (0, X.jsxs)(`span`, {
    className: `hsm-dots`,
    children: [(0, X.jsx)(`i`, {}), (0, X.jsx)(`i`, {}), (0, X.jsx)(`i`, {})],
  });
}
function on({ spot: e, leaving: t, centre: n }) {
  let r = (0, Z.useRef)(null);
  return (
    (0, Z.useLayoutEffect)(() => {
      if (!t) return;
      let e = r.current,
        i = n.current,
        a = i?.querySelector(`.hsm-ask-face`),
        o = i?.querySelector(`.hsm-ask`),
        s = a ?? o;
      if (!e || !s) return;
      let c = e.getBoundingClientRect(),
        l = s.getBoundingClientRect();
      if (c.width === 0) return;
      let u = c.width / (e.offsetWidth || c.width),
        d = a ? l.left + l.width / 2 : l.left;
      (e.style.setProperty(`--dx`, `${(d - (c.left + c.width / 2)) / u}px`),
        e.style.setProperty(`--dy`, `${(l.top + l.height / 2 - (c.top + c.height / 2)) / u}px`),
        e.style.setProperty(`--sc`, String(a ? l.width / c.width : 0.18)));
    }, [t, n]),
    (0, X.jsxs)(`div`, {
      className: `hsm-spot`,
      "data-leaving": t || void 0,
      "data-me": e.me || void 0,
      "data-urgent": e.urgent || void 0,
      children: [
        (0, X.jsxs)(`span`, {
          ref: r,
          className: `hsm-spot-ring`,
          style: { "--p": e.percent },
          children: [
            (0, X.jsx)(Se, { row: e.face, index: e.index, className: `hsm-spot-face` }),
            e.busy &&
              (0, X.jsx)(`span`, {
                className: `hsm-bubble hsm-spot-live`,
                "aria-hidden": `true`,
                children: (0, X.jsx)(an, {}),
              }),
          ],
        }),
        (0, X.jsx)(`span`, { className: `hsm-spot-name`, children: e.title }),
        e.line && (0, X.jsx)(`span`, { className: `hsm-spot-line`, children: e.line }),
      ],
    })
  );
}
function sn(e) {
  let t = e?.key ?? null,
    [n, r] = (0, Z.useState)({ key: t, spot: e }),
    [i, a] = (0, Z.useState)(null);
  return (
    n.key !== t &&
      (r({ key: t, spot: e }), a(n.key !== null && t === null && !V() ? n.spot : null)),
    (0, Z.useEffect)(() => {
      if (!i) return;
      let e = window.setTimeout(() => a(null), 300);
      return () => window.clearTimeout(e);
    }, [i]),
    { spot: e, leaving: i }
  );
}
function cn({ session: e, seat: t, className: n }) {
  let r = Math.max(
    0,
    e.table.findIndex((e) => e.seat === t),
  );
  return (0, X.jsx)(Se, { row: e.table[r], index: r, className: n });
}
function ln(e, t, n) {
  return e === t
    ? { text: `HỎI`, tone: `ask` }
    : n === `pass`
      ? { text: `✕`, tone: `pass` }
      : n === `stop` || n === `shown` || n === `pick`
        ? { text: `CHO XEM`, tone: `show` }
        : null;
}
function un(e, t) {
  let { phase: n, responder: r } = e;
  return Qt({
    phase: n,
    clockSeat: t.accuse ? `` : n === `show` ? r : e.currentSeat,
    secondsLeft: e.secondsLeft,
    turnSeconds: e.settings.turnSeconds,
    suggested: e.suggested,
    reduced: V(),
  });
}
function dn(e) {
  let { journey: t, reveal: n, accuse: r } = e;
  return !t || t.playing || t.picking || n !== null || r !== null ? null : t.live ? `fade` : `now`;
}
function fn({ session: e, stage: t, bubbles: n }) {
  let { table: r, mySeat: i, responder: a, phase: o, players: s } = e,
    { journey: c, accuse: l } = t,
    u = l?.by ?? e.currentSeat,
    d = un(e, t),
    f = dn(t),
    p = (e) =>
      Math.max(
        0,
        r.findIndex((t) => t.seat === e),
      ),
    m = c ? e.history[c.index] : void 0,
    g = c?.playing && c.sliding && m?.kind === `suggest` && (m.shownBy !== i || V()) ? m : null,
    _ = c && m?.kind === `suggest` && !l ? m.by : null,
    v = x(),
    y = K(s, e.matchStatus);
  return (0, X.jsxs)(`ol`, {
    className: `hsm-seats`,
    "aria-label": `Người chơi`,
    "data-count": r.length,
    "data-gone": f ?? void 0,
    style: { "--n": r.length, "--slide-ms": `${h.shown}ms` },
    children: [
      r.map((t, p) => {
        let m = (o !== `over` || l !== null) && t.seat === u,
          h = o === `show` && t.seat === a,
          g = c?.marks[t.seat],
          b = (t.left || t.accused) && l?.by !== t.seat,
          x = { turn: m && o === `turn` && !l, me: t.seat === i, bot: t.bot, activity: e.activity },
          S = !b && (h || (!g && Zt(x))),
          C = ln(t.seat, _, g),
          w = d?.seat === t.seat ? d : null,
          T = t.seat === i ? `Bạn` : t.name,
          E = s.find((e) => e.seat === t.seat)?.sessionId,
          D = E ? n?.[E] : void 0,
          O = E && !b ? (y[E] ?? null) : null,
          k = E && !t.bot ? v({ sessionId: E, left: t.left }) : null,
          A = (0, X.jsx)(te, {
            name: t.name,
            onOpen: k,
            children: (0, X.jsxs)(`span`, {
              className: `hsm-seat-ring`,
              style: { "--p": w?.percent ?? 100 },
              children: [
                (0, X.jsx)(Se, { row: t, index: p, className: `hsm-seat-face` }),
                C &&
                  (0, X.jsx)(
                    `span`,
                    {
                      className: `hsm-seat-role`,
                      "data-tone": C.tone,
                      "data-gone": C.tone === `ask` ? void 0 : (f ?? void 0),
                      children: C.text,
                    },
                    C.text,
                  ),
                O !== null &&
                  (0, X.jsxs)(`span`, {
                    className: `hsm-seat-away`,
                    "data-waiting": O.waiting || void 0,
                    role: `status`,
                    "aria-label": `${T} mất kết nối: ${ne(O)}`,
                    children: [
                      O.waiting ? `Đang chờ` : `Giữ ghế`,
                      (0, X.jsxs)(`b`, { children: [O.left, `s`] }),
                    ],
                  }),
                S &&
                  O === null &&
                  (0, X.jsx)(`span`, {
                    className: `hsm-bubble hsm-seat-live`,
                    "aria-hidden": `true`,
                    children: (0, X.jsx)(an, {}),
                  }),
                b &&
                  (0, X.jsx)(`span`, {
                    className: `hsm-seat-out`,
                    "aria-hidden": `true`,
                    children: t.left ? `RỜI` : `LOẠI`,
                  }),
              ],
            }),
          }),
          j = p < (r.length - 1) / 2 ? `start` : p > (r.length - 1) / 2 ? `end` : `mid`;
        return (0, X.jsxs)(
          `li`,
          {
            className: `hsm-seat`,
            "data-turn": m || void 0,
            "data-clock": w ? !0 : void 0,
            "data-urgent": w?.urgent || void 0,
            "data-out": b || void 0,
            "data-away": O !== null || void 0,
            "data-me": t.seat === i || void 0,
            "data-mark": g,
            "aria-label": b ? `${T}, ${t.left ? `rời bàn` : `buộc tội sai, hết lượt`}` : void 0,
            children: [
              A,
              (0, X.jsx)(`span`, { className: `hsm-seat-name`, children: T }),
              D &&
                (0, X.jsx)(
                  `p`,
                  {
                    className: `hsm-seat-say`,
                    "data-side": j,
                    "aria-live": `polite`,
                    "aria-label": `${T}: ${D.text}`,
                    children: (0, X.jsx)(z, { text: D.text, big: !0 }),
                  },
                  D.id,
                ),
            ],
          },
          t.seat,
        );
      }),
      g &&
        (0, X.jsx)(
          `span`,
          {
            className: `hsm-slide`,
            "aria-hidden": `true`,
            style: { "--from": p(g.shownBy), "--to": p(g.by) },
            children: (0, X.jsx)(me, {}),
          },
          `${c?.index}`,
        ),
    ],
  });
}
function pn({ ids: e, children: t }) {
  return (0, X.jsxs)(`div`, {
    className: `hsm-cards`,
    children: [e.map((e) => (0, X.jsx)(ye, { id: e, size: `fit`, inspect: !0 }, e)), t],
  });
}
function mn({ session: e, stage: t, hint: n, picker: i, show: a }) {
  let {
      history: o,
      nameOf: c,
      mySeat: l,
      answer: u,
      game: d,
      notebook: f,
      currentSeat: p,
      shownByMe: m,
      canSuggest: g,
      phase: _,
      table: y,
    } = e,
    { journey: b, reveal: x, accuse: S } = t,
    C = o.at(-1),
    w = Kt({
      over: _ === `over` && u !== null,
      accusing: S !== null,
      picking: i !== null,
      revealing: x !== null,
      questioning: C?.kind === `suggest` && b !== null,
      askingNow: g,
    }),
    T = dn(t),
    E = w === `prompt` ? l : w === `waiting` && p ? p : null,
    D = un(e, t),
    O = null;
  if (E) {
    let t = Math.max(
        0,
        y.findIndex((e) => e.seat === E),
      ),
      n = y[t],
      r = E === l,
      i = D?.seat === E ? D : null,
      { sure: a } = Yt(qt(f)),
      o = Zt({ turn: _ === `turn`, me: r, bot: n?.bot ?? !1, activity: e.activity });
    O = {
      key: `${E}:${r ? `mine` : `theirs`}`,
      title: r ? `Lượt của bạn` : `Lượt của ${c(E)}`,
      face: { name: n?.name ?? ``, bot: n?.bot ?? !1, avatar: n?.avatar ?? `` },
      index: t,
      color: ee[t % ee.length],
      percent: i?.percent ?? 100,
      urgent: i?.urgent ?? !1,
      busy: o,
      me: r,
      line: r && a ? `Bằng chứng đã đủ. Buộc tội thôi!` : null,
    };
  }
  let k = (0, Z.useRef)(null),
    { spot: A, leaving: j } = sn(O),
    M = [...y.map((e) => c(e.seat)), Dt(c(l ?? ``))],
    [N, P] = (0, Z.useState)(null);
  b?.picking && C?.kind === `suggest` && C.shownBy === l && N !== b.index && P(b.index);
  let F = w === `over` && C?.kind === `accuse` && C.right ? C : null,
    I =
      S ??
      (F
        ? {
            by: F.by,
            guess: F.guess,
            right: !0,
            claimed: !0,
            shaking: !1,
            stamp: `right`,
            opened: !0,
          }
        : null),
    L = null,
    R;
  if (w === `pick` && i)
    R = (0, X.jsxs)(X.Fragment, {
      children: [
        i.mode === `suggest`
          ? (0, X.jsxs)(`div`, {
              className: `hsm-ask`,
              children: [
                (0, X.jsx)(cn, { session: e, seat: l ?? ``, className: `hsm-ask-face` }),
                (0, X.jsx)(`b`, { children: c(l ?? ``) }),
                ` hỏi:`,
              ],
            })
          : (0, X.jsxs)(`p`, {
              className: `hsm-ask`,
              children: [(0, X.jsx)(`b`, { children: c(l ?? ``) }), ` buộc tội:`],
            }),
        (0, X.jsx)(tn, { picker: i, session: e }),
        (0, X.jsx)(rn, { picker: i, session: e }),
      ],
    });
  else if (w === `question` && C?.kind === `suggest` && b) {
    let t = m.find((e) => e.index === o.length - 1)?.card,
      n =
        C?.kind === `suggest` && C.by === l && !b?.playing
          ? e.seen.find((e) => e.index === o.length - 1)?.card
          : void 0,
      r = s(t ?? n ?? ``)?.name,
      i = !b.playing || b.stage === `shown` || b.stage === `nobody`,
      u = b.picking && C.shownBy === l,
      d = m.find((e) => e.index === o.length - 1)?.card,
      f =
        b.stage === `shown`
          ? `fly`
          : b.stage === `stop` && !b.picking && N !== b.index
            ? `hold`
            : null;
    d &&
      C.shownBy === l &&
      b.playing &&
      b.live &&
      f &&
      !V() &&
      (L = (0, X.jsx)(
        Bt,
        {
          card: d,
          caption: `Cho ${c(C.by)} xem`,
          askerIndex: Math.max(
            0,
            y.findIndex((e) => e.seat === C.by),
          ),
          phase: f,
          flyMs: h.shown,
        },
        b.index,
      ));
    let p = u
      ? a.chosen
        ? Re(c(C.by))
        : a.on
          ? Le(c(C.by))
          : ze(c(C.by))
      : b.picking
        ? `${c(C.shownBy)} đang chọn lá...`
        : i
          ? kt(C, c, r)
          : Ot;
    R = (0, X.jsxs)(X.Fragment, {
      children: [
        (0, X.jsxs)(`div`, {
          className: `hsm-ask`,
          children: [
            (0, X.jsx)(cn, { session: e, seat: C.by, className: `hsm-ask-face` }),
            (0, X.jsx)(`b`, { children: c(C.by) }),
            ` hỏi:`,
          ],
        }),
        (0, X.jsx)(pn, { ids: v(C.guess) }),
        (0, X.jsx)(hn, { session: e, entry: C, marks: b.marks, asking: !i, gone: T }),
        (0, X.jsx)(`p`, {
          className: `hsm-result`,
          "data-tone": u && a.on && !a.chosen ? `pick` : i && C.shownBy ? `show` : void 0,
          children: (0, X.jsx)(It, { text: p, names: M }),
        }),
      ],
    });
  } else if (w === `reveal` && x)
    R = (0, X.jsxs)(X.Fragment, {
      children: [
        (0, X.jsxs)(`div`, {
          className: `hsm-big`,
          children: [
            (0, X.jsx)(ye, { id: x.card, size: `fit`, inspect: !0 }),
            (0, X.jsx)(`span`, { className: `hsm-loai`, children: `LOẠI` }),
          ],
        }),
        (0, X.jsx)(`p`, { className: `hsm-result`, children: Xt(x.card) }),
      ],
    });
  else if ((w === `accuse` || F) && I) {
    let e = I.opened && u ? r(u, d) : null;
    R = (0, X.jsxs)(X.Fragment, {
      children: [
        (0, X.jsxs)(`p`, {
          className: `hsm-ask`,
          children: [(0, X.jsx)(`b`, { children: c(I.by) }), ` buộc tội:`],
        }),
        (0, X.jsxs)(`div`, {
          className: `hsm-cards`,
          "data-shake": I.shaking || void 0,
          "data-fate": I.stamp || void 0,
          "data-open": I.opened || void 0,
          children: [
            I.claimed &&
              v(I.guess).map((e, t) =>
                (0, X.jsx)(
                  `span`,
                  {
                    className: `hsm-pinned`,
                    style: { "--k": t },
                    children: (0, X.jsx)(ye, { id: e, size: `fit`, inspect: I.opened }),
                  },
                  e,
                ),
              ),
            I.stamp === `wrong` &&
              (0, X.jsx)(`span`, {
                className: `hsm-verdict`,
                "data-verdict": `wrong`,
                role: `status`,
                children: `SAI`,
              }),
          ],
        }),
        (0, X.jsx)(`p`, {
          className: `hsm-result`,
          "data-tone": I.stamp === `right` ? `show` : void 0,
          children: I.stamp
            ? (0, X.jsx)(It, {
                text: kt({ kind: `accuse`, by: I.by, shownBy: ``, right: I.right }, c),
                names: M,
              })
            : ``,
        }),
        e && (0, X.jsx)(`p`, { className: `hsm-story hsm-story--in`, role: `status`, children: e }),
      ],
    });
  } else
    R =
      w === `over` && u
        ? (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(`p`, { className: `hsm-ask`, children: `Hồ sơ đã mở:` }),
              (0, X.jsx)(pn, { ids: v(u) }),
              (0, X.jsx)(`p`, { className: `hsm-story`, role: `status`, children: r(u, d) }),
            ],
          })
        : null;
  let z = `${w === `pick` ? (i?.mode === `accuse` ? `accuse` : `question`) : F ? `accuse` : w}:${o.length + +(w === `pick`)}:${x?.key ?? ``}`,
    B = w === `waiting` || w === `prompt`,
    [H, U] = (0, Z.useState)({ key: z, from: !1, wasSpot: B });
  return (
    (H.key !== z || H.wasSpot !== B) &&
      U({ key: z, from: H.key === z ? H.from : H.wasSpot && !B, wasSpot: B }),
    (0, X.jsxs)(`section`, {
      ref: k,
      className: `hsm-centre`,
      "data-mode": F ? `accuse` : w,
      "aria-live": w === `pick` ? `off` : `polite`,
      onKeyDown: w === `pick` ? (e) => e.key === `Escape` && i?.cancel() : void 0,
      children: [
        (0, X.jsx)(
          `div`,
          {
            className: `hsm-centre-body`,
            "data-tone": w === `pick` && i?.mode === `accuse` ? `accuse` : void 0,
            "data-enter": H.from && !B ? `spot` : void 0,
            children: R,
          },
          z,
        ),
        L,
        (A ?? j) &&
          (0, X.jsx)(on, { spot: A ?? j, leaving: !A && j !== null, centre: k }, (A ?? j).key),
        n,
      ],
    })
  );
}
function hn({ session: e, entry: t, marks: n, asking: r, gone: i }) {
  let { nameOf: a } = e,
    o = [...t.passed, t.shownBy].filter((e) => e && n[e]),
    s = (e) => (e === `pass` ? `✕` : e === `pick` ? `...` : `✓`),
    c = (e) => (e === `pass` ? `không có` : e === `pick` ? `đang chọn lá` : `cho xem`);
  return (0, X.jsxs)(`ol`, {
    className: `hsm-chain`,
    "aria-label": `Câu hỏi đi qua`,
    "data-gone": i ?? void 0,
    "aria-hidden": i ? !0 : void 0,
    children: [
      (0, X.jsxs)(`li`, {
        className: `hsm-chain-seat`,
        "data-tone": `ask`,
        "aria-label": `${a(t.by)} hỏi`,
        children: [
          (0, X.jsx)(cn, { session: e, seat: t.by, className: `hsm-chain-face` }),
          (0, X.jsx)(`span`, { className: `hsm-chain-mark`, children: `hỏi` }),
        ],
      }),
      o.map((t) => {
        let r = n[t];
        return (0, X.jsxs)(
          `li`,
          {
            className: `hsm-chain-seat`,
            "data-tone": r === `pass` ? `pass` : `show`,
            "aria-label": `${a(t)} ${c(r)}`,
            children: [
              (0, X.jsx)(cn, { session: e, seat: t, className: `hsm-chain-face` }),
              (0, X.jsx)(`span`, { className: `hsm-chain-mark`, children: s(r) }),
            ],
          },
          t,
        );
      }),
      r &&
        !o.some((e) => n[e] !== `pass`) &&
        (0, X.jsxs)(`li`, {
          className: `hsm-chain-seat`,
          "data-tone": `wait`,
          "aria-hidden": `true`,
          children: [
            (0, X.jsx)(`span`, { className: `hsm-chain-face` }),
            (0, X.jsx)(`span`, { className: `hsm-chain-mark`, children: `...` }),
          ],
        }),
    ],
  });
}
function gn(e) {
  let t = new Map();
  for (let n of e.shownByMe) {
    let r = e.table.findIndex((e) => e.seat === n.to),
      i = e.table[r],
      a = t.get(n.card) ?? [];
    i &&
      !a.some((e) => e.seat === n.to) &&
      (a.push({ seat: n.to, name: i.name, row: i, index: r }), t.set(n.card, a));
  }
  return t;
}
function _n(e, t) {
  let n = e + t > 4 || void 0;
  return {
    style: {
      "--count": Math.max(1, e + t),
      "--up": t,
      "--row": Math.max(1, e > 4 ? Math.ceil(e / 2) : e),
      "--div": +(t > 0),
    },
    "data-many": n,
    "data-wrap": n,
  };
}
function vn({ session: e, stage: t, show: n }) {
  let { hand: r, history: i, mySeat: a, shownByMe: o, nameOf: c } = e,
    l = i.length - 1,
    u = i.at(-1),
    d = t.journey && u?.kind === `suggest` && u.by !== a ? u : null,
    f = d ? new Set(v(d.guess)) : null,
    p = !t.journey?.playing || (a !== null && t.journey.marks[a] !== void 0),
    m = d ? (n.chosen ?? (p ? o.find((e) => e.index === l)?.card : null) ?? null) : null,
    h = P(r),
    g = P(e.open),
    _ = m ? [m] : h.filter((e) => f?.has(e)),
    y = d !== null && n.on && n.chosen === null,
    b = y ? new Set(n.options) : null,
    x = d !== null && d.shownBy === a && !n.on && m === null,
    S = gn(e);
  return (0, X.jsxs)(`div`, {
    className: `hsm-hand`,
    ..._n(h.length, g.length),
    children: [
      (0, X.jsx)(`span`, { className: `hsm-hand-tab`, children: `Manh mối của bạn` }),
      (0, X.jsxs)(`div`, {
        className: `hsm-hand-row`,
        role: `group`,
        "aria-label": `Manh mối của bạn`,
        "data-asked": (_.length > 0 && !m) || void 0,
        "data-pick": y || void 0,
        style: { "--k": Math.max(1, _.length), "--d": Math.max(0, h.length - _.length) + g.length },
        children: [
          h.map((e) => {
            let t =
                b?.has(e) && d
                  ? {
                      onPick: () => n.pick(e),
                      label: `Cho ${c(d.by)} xem ${s(e)?.name ?? e}`,
                      tag: Be(o, d.by, l, e) ? `đã cho xem` : void 0,
                    }
                  : {},
              r = x && _.includes(e);
            return (0, X.jsx)(
              be,
              { id: e, lit: _.includes(e), still: r, picked: e === m, seen: S.get(e) ?? [], ...t },
              e,
            );
          }),
          g.length > 0 &&
            (0, X.jsx)(`span`, {
              className: `hsm-hand-div`,
              "aria-hidden": `true`,
              children: `ngửa`,
            }),
          g.map((e) => (0, X.jsx)(be, { id: e, faceUp: !0 }, e)),
        ],
      }),
    ],
  });
}
function yn({ session: e }) {
  let { table: t } = e,
    n =
      t.length > 0
        ? M(
            e,
            t.map((e) => e.seat),
          )
        : null,
    r = t.find((e) => e.seat === n);
  if (!r) return null;
  let i = r.left ? P(r.revealed) : [],
    a = r.left ? 0 : r.cards,
    o = P(e.open),
    s = `Manh mối của ${r.name}`;
  return (0, X.jsxs)(`div`, {
    className: `hsm-hand`,
    "data-watched": !0,
    ..._n(a + i.length, o.length),
    children: [
      (0, X.jsx)(`span`, { className: `hsm-hand-tab`, children: s }),
      (0, X.jsxs)(`div`, {
        className: `hsm-hand-row`,
        role: `group`,
        "aria-label": a > 0 ? `${s}: ${a} lá úp` : s,
        children: [
          Array.from({ length: a }, (e, t) => (0, X.jsx)(de, {}, t)),
          i.map((e) => (0, X.jsx)(be, { id: e }, e)),
          o.length > 0 &&
            (0, X.jsx)(`span`, {
              className: `hsm-hand-div`,
              "aria-hidden": `true`,
              children: `ngửa`,
            }),
          o.map((e) => (0, X.jsx)(be, { id: e, faceUp: !0 }, e)),
        ],
      }),
    ],
  });
}
function bn({ session: e, stage: t, hint: n, status: r, picker: i, show: a, bubbles: o = null }) {
  let { inGame: s, mySeat: c } = e,
    l = t.accuse?.stamp === `right` && t.accuse.by === c;
  return (0, X.jsxs)(`div`, {
    className: `hsm-table`,
    "data-busy": t.busy || void 0,
    children: [
      (0, X.jsx)(`p`, {
        className: `hsm-sr`,
        "aria-live": `polite`,
        children: r.sub ? `${r.title}, ${r.sub}` : r.title,
      }),
      (0, X.jsx)(`section`, {
        className: `hsm-top`,
        "aria-label": `Bàn chơi`,
        children: (0, X.jsx)(fn, { session: e, stage: t, bubbles: o }),
      }),
      (0, X.jsx)(mn, { session: e, stage: t, hint: n, picker: i, show: a }),
      s && !i && (0, X.jsx)(vn, { session: e, stage: t, show: a }),
      !s && (0, X.jsx)(yn, { session: e }),
      l && (0, X.jsx)(Gt, {}, t.accuse?.key),
    ],
  });
}
function xn(e) {
  let { table: t, inGame: n, winner: r, players: i } = e,
    a = n ? e.mySeat : null,
    o = t.find((e) => e.seat === r)?.name,
    s = t.map((e) => {
      let t = i.find((t) => t.seat === e.seat && !e.bot);
      return {
        id: e.seat,
        name: e.seat === a ? `Bạn` : e.name,
        avatar: F({ name: e.name, bot: e.bot, ...(t?.avatar ? { avatar: t.avatar } : {}) }),
        me: e.seat === a,
        detail:
          e.seat === r
            ? `Phá án`
            : e.left
              ? `Rời bàn`
              : e.accused
                ? `Buộc tội sai`
                : e.bot
                  ? `Máy`
                  : ``,
        ...(e.seat === r ? { nameMark: { label: `Thắng`, tone: `ready` } } : {}),
      };
    });
  return {
    headline: o ? `${r === a ? `Bạn` : o} phá được vụ án!` : `Không ai phá được vụ án`,
    entries: s,
    ...(n ? { outcome: r === a ? `win` : `lose` } : {}),
  };
}
function Sn(e) {
  let {
    phase: t,
    currentSeat: n,
    responder: r,
    mySeat: i,
    suggested: a,
    nameOf: o,
    matchStatus: s,
  } = e;
  return s === `playing`
    ? t === `intro`
      ? `Hồ sơ vụ án`
      : t === `show`
        ? r === i
          ? `Chọn 1 lá cho người hỏi xem`
          : `${o(r)} đang chọn lá cho ${o(n)} xem`
        : n === i
          ? a
            ? `Buộc tội, hoặc kết thúc lượt`
            : `Lượt của bạn: đặt giả thuyết`
          : `Lượt của ${o(n)}`
    : `Hồ Sơ Mật`;
}
function Cn(e, t, n) {
  if (n) return t ? `đang quyết định` : `đang hỏi`;
  switch (e) {
    case `notebook`:
      return `đang xem sổ tay`;
    case `suggest`:
      return `đang đặt giả thuyết`;
    case `accuse`:
      return `đang cân nhắc buộc tội`;
    case `card`:
      return `đang xem manh mối`;
    default:
      return t ? `đã hỏi xong` : `chưa đặt giả thuyết`;
  }
}
function wn(e) {
  let {
    phase: t,
    currentSeat: n,
    responder: r,
    mySeat: i,
    suggested: a,
    nameOf: o,
    matchStatus: s,
  } = e;
  if (s !== `playing`) return { title: `Hồ Sơ Mật`, sub: `` };
  if (t === `intro`) return { title: `Hồ sơ vụ án`, sub: `chuẩn bị điều tra` };
  if (t === `show`) {
    let e = n === i ? `bạn` : o(n);
    return r === i
      ? { title: `Chọn 1 lá`, sub: `cho ${e} xem` }
      : { title: `${o(r)} chọn lá`, sub: `cho ${e} xem` };
  }
  return n === i
    ? { title: `Lượt của bạn`, sub: a ? `buộc tội, hoặc kết thúc lượt` : `đặt giả thuyết` }
    : {
        title: `Lượt của ${o(n)}`,
        sub: Cn(e.activity ?? ``, a, e.table?.find((e) => e.seat === n)?.bot ?? !1),
      };
}
function Tn(e) {
  let t = e.history.at(-1);
  return t?.kind === `accuse` ? At(t.right).totalMs + 500 : 1500;
}
function En(e, t, n, r, i, a, o, s, c) {
  let l = n + i,
    u = e.createOscillator();
  ((u.type = `sawtooth`),
    u.frequency.setValueAtTime(a * r, l),
    u.frequency.exponentialRampToValueAtTime(o * r, l + s));
  let d = e.createBiquadFilter();
  ((d.type = `lowpass`),
    d.frequency.setValueAtTime(260, l),
    d.frequency.exponentialRampToValueAtTime(900, l + s));
  let f = e.createGain();
  (f.gain.setValueAtTime(1e-4, l),
    f.gain.exponentialRampToValueAtTime(c * 0.3, l + 0.4),
    f.gain.linearRampToValueAtTime(c, l + s - 0.06),
    f.gain.linearRampToValueAtTime(1e-4, l + s),
    u.connect(d).connect(f).connect(t),
    u.start(l),
    u.stop(l + s + 0.02));
}
function Dn(e, t, n, r, i, a, o, s, c) {
  let l = n + i,
    u = e.createOscillator();
  if (((u.type = `sawtooth`), u.frequency.setValueAtTime(a * r, l), c)) {
    u.frequency.linearRampToValueAtTime(a * 0.94 * r, l + o);
    let t = e.createOscillator(),
      n = e.createGain();
    ((t.frequency.value = 5.5),
      n.gain.setValueAtTime(0, l),
      n.gain.linearRampToValueAtTime(a * 0.03 * r, l + 0.25),
      t.connect(n).connect(u.frequency),
      t.start(l),
      t.stop(l + o + 0.02));
  }
  let d = e.createBiquadFilter();
  ((d.type = `lowpass`),
    (d.Q.value = 4),
    d.frequency.setValueAtTime(350, l),
    d.frequency.linearRampToValueAtTime(1300, l + Math.min(0.12, o / 2)),
    d.frequency.exponentialRampToValueAtTime(420, l + o));
  let f = e.createGain();
  (f.gain.setValueAtTime(1e-4, l),
    f.gain.exponentialRampToValueAtTime(s, l + 0.05),
    f.gain.setValueAtTime(s, l + o * 0.7),
    f.gain.exponentialRampToValueAtTime(1e-4, l + o),
    u.connect(d).connect(f).connect(t),
    u.start(l),
    u.stop(l + o + 0.02));
}
var On = {
    ask: q((e, t, n, r) => {
      (Y(e, t, n, r, 0, 520, 380, 0.05, 0.3), Y(e, t, n, r, 0.09, 600, 420, 0.05, 0.26));
    }),
    pass: U([{ freq: 250, slideTo: 150, at: 0, length: 0.1, wave: `triangle`, level: 0.3 }]),
    stop: U([
      { freq: 660, at: 0, length: 0.09, wave: `triangle`, level: 0.26 },
      { freq: 990, at: 0.07, length: 0.2, wave: `sine`, level: 0.3 },
    ]),
    slide: q((e, t, n, r) => {
      (J(e, t, n, r, {
        at: 0,
        length: 0.22,
        level: 0.32,
        filter: `bandpass`,
        freq: 700,
        sweepTo: 2600,
        q: 1.1,
        attack: 0.07,
      }),
        J(e, t, n, r, { at: 0.2, length: 0.05, level: 0.26, filter: `lowpass`, freq: 900 }));
    }),
    nobody: U([
      { freq: 330, slideTo: 300, at: 0, length: 0.16, wave: `triangle`, level: 0.28 },
      { freq: 247, slideTo: 200, at: 0.17, length: 0.3, wave: `triangle`, level: 0.28 },
    ]),
    reveal: q((e, t, n, r) => {
      (J(e, t, n, r, {
        at: 0,
        length: 0.14,
        level: 0.3,
        filter: `bandpass`,
        freq: 1200,
        sweepTo: 3200,
        q: 1.2,
        attack: 0.05,
      }),
        Y(e, t, n, r, 0.13, 190, 62, 0.26, 0.7),
        ae(e, t, n, r, 0.15, 1318, 0.5, 0.2),
        ae(e, t, n, r, 0.22, 1976, 0.35, 0.12));
    }),
    stamp: q((e, t, n, r) => {
      (Y(e, t, n, r, 0, 150, 70, 0.14, 0.6),
        J(e, t, n, r, { at: 0, length: 0.06, level: 0.3, filter: `lowpass`, freq: 1400 }));
    }),
    urgent: U([
      { freq: 1175, at: 0, length: 0.3, wave: `sine`, level: 0.34 },
      { freq: 1760, at: 0, length: 0.2, wave: `sine`, level: 0.12 },
      { freq: 1175, at: 0.2, length: 0.34, wave: `sine`, level: 0.34 },
    ]),
    picked: U([{ freq: 440, slideTo: 880, at: 0, length: 0.09, wave: `sine`, level: 0.3 }]),
    slap: q((e, t, n, r) => {
      (Y(e, t, n, r, 0, 220, 80, 0.12, 0.6),
        J(e, t, n, r, { at: 0, length: 0.05, level: 0.34, filter: `highpass`, freq: 1800 }));
    }),
    suspense: q((e, t, n, r) => {
      for (let i of [0, 0.78])
        (Y(e, t, n, r, i, 70, 42, 0.2, 0.6), Y(e, t, n, r, i + 0.21, 64, 40, 0.16, 0.42));
      En(e, t, n, r, 0, 73, 98, 2.2, 0.2);
    }),
    rattle: q((e, t, n, r) => {
      let i = 0.98;
      for (let a = 0, o = 0.09; a < i; a += o, o = Math.max(0.035, o * 0.9)) {
        let o = 0.35 + (a / i) * 0.65;
        (J(e, t, n, r, {
          at: a,
          length: 0.06,
          level: 0.24 * o,
          filter: `bandpass`,
          freq: 1700,
          q: 0.9,
        }),
          Y(e, t, n, r, a, 130, 70, 0.07, 0.32 * o));
      }
    }),
    seal: q((e, t, n, r) => {
      (J(e, t, n, r, { at: 0, length: 0.05, level: 0.55, filter: `highpass`, freq: 2400, q: 0.8 }),
        Y(e, t, n, r, 0, 260, 110, 0.1, 0.4));
    }),
    turn: re,
    right: B.win,
    fanfare: U([
      { freq: 392, at: 0, length: 0.11, wave: `square`, level: 0.16 },
      { freq: 392, at: 0.13, length: 0.11, wave: `square`, level: 0.16 },
      { freq: 392, at: 0.26, length: 0.11, wave: `square`, level: 0.16 },
      { freq: 523, at: 0.4, length: 0.75, wave: `square`, level: 0.18 },
      { freq: 659, at: 0.4, length: 0.75, wave: `triangle`, level: 0.24 },
      { freq: 784, at: 0.4, length: 0.9, wave: `triangle`, level: 0.24 },
      { freq: 1047, at: 0.62, length: 1, wave: `sine`, level: 0.22 },
      { freq: 131, at: 0.4, length: 0.9, wave: `triangle`, level: 0.3 },
    ]),
    firework: oe((e, t, n, r) => {
      let i = 850 / 1e3;
      (J(e, t, n, r, {
        at: 0,
        length: 0.7999999999999999,
        level: 0.07,
        filter: `bandpass`,
        freq: 900,
        sweepTo: 3400,
        q: 14,
        attack: i * 0.6,
      }),
        Y(e, t, n, r, i, 120, 38, 0.45, 0.5),
        J(e, t, n, r, { at: i, length: 0.12, level: 0.36, filter: `lowpass`, freq: 1500 }));
      for (let i = 0; i < 8; i++)
        J(e, t, n, r, {
          at: 0.99 + i * 0.055 + (i % 3) * 0.02,
          length: 0.03,
          level: 0.11 - i * 0.008,
          filter: `highpass`,
          freq: 3600,
        });
    }),
    wrong: q((e, t, n, r) => {
      (Dn(e, t, n, r, 0, 293.66, 0.28, 0.16, !1),
        Dn(e, t, n, r, 0.32, 277.18, 0.28, 0.16, !1),
        Dn(e, t, n, r, 0.64, 261.63, 0.28, 0.16, !1),
        Dn(e, t, n, r, 0.96, 246.94, 0.95, 0.17, !0));
    }),
    refused: U([
      { freq: 180, at: 0, length: 0.08, wave: `square`, level: 0.16 },
      { freq: 150, at: 0.1, length: 0.12, wave: `square`, level: 0.16 },
    ]),
  },
  kn = {
    stop: `select`,
    reveal: `place`,
    stamp: `heavy`,
    urgent: `turn`,
    picked: `select`,
    slap: `heavy`,
    right: `win`,
    fanfare: `win`,
    wrong: `loss`,
    refused: `invalid`,
  };
function An(e, t, n) {
  let [r, a] = (0, Z.useState)(e),
    [o, s] = (0, Z.useState)(t),
    [c, l] = (0, Z.useState)(t),
    [u, d] = (0, Z.useState)(null),
    [f, p] = (0, Z.useState)(null),
    [m, h] = (0, Z.useState)(null),
    [g, v] = (0, Z.useState)({ suspect: 0, place: 0, weapon: 0 }),
    y = (0, Z.useRef)(!1),
    [b, x] = (0, Z.useState)(!1),
    S = (0, Z.useRef)(new Set());
  (0, Z.useEffect)(() => {
    let e = S.current;
    return () => e.forEach((e) => window.clearTimeout(e));
  }, []);
  let C = (e) => {
      ((y.current = e), x(e));
    },
    w = (e, t) => {
      let n = window.setTimeout(() => {
        (S.current.delete(n), e());
      }, t);
      S.current.add(n);
    },
    T = (e) => {
      if ((l(e), V())) {
        (s(e), h(`fade`));
        return;
      }
      let t = i.indexOf(e) > i.indexOf(o) ? `next` : `prev`;
      (C(!0),
        h(null),
        p(t),
        w(() => {
          (p(null), h(t), s(e));
        }, Q.out),
        w(() => C(!1), Q.out + Ie(_[e])));
    };
  return {
    picked: r,
    viewing: o,
    tab: c,
    pressed: u,
    leaving: f,
    entering: m,
    lands: g,
    working: b,
    pick: (e, t) => {
      if (y.current) return;
      let i = { ...r, [e]: t },
        s = Pe(e, i);
      if ((a(i), v((t) => ({ ...t, [e]: t[e] + 1 })), n(), V())) {
        s !== o && T(s);
        return;
      }
      (d(t), w(() => d(null), Q.press), s === o ? (C(!0), w(() => C(!1), Q.press)) : T(s));
    },
    view: (e) => {
      y.current || e === o || T(e);
    },
    reset: (e, t) => {
      (S.current.forEach((e) => window.clearTimeout(e)),
        S.current.clear(),
        C(!1),
        a(e),
        s(t),
        l(t),
        d(null),
        p(null),
        h(null),
        v({ suspect: 0, place: 0, weapon: 0 }));
    },
  };
}
var jn = 3e3;
function Mn(e) {
  let { notebook: t, canSuggest: n, canAccuse: r, history: a } = e,
    o = H(On, kn),
    s = An({}, `suspect`, () => o(`picked`, { volume: 0.35 })),
    [c, l] = (0, Z.useState)(null),
    [u, d] = (0, Z.useState)(null),
    f = c === `suggest` ? n : c === `accuse` && r,
    p = u !== null && a.length > u;
  (c && (!f || p) && (l(null), d(null)),
    (0, Z.useEffect)(() => {
      if (u === null) return;
      let e = window.setTimeout(() => d(null), jn);
      return () => window.clearTimeout(e);
    }, [u]));
  let m = (e) => {
      let n = e === `accuse` ? { ...t.answer } : {};
      (s.reset(n, Fe(n)), l(e), d(null));
    },
    h = () => {
      (l(null), d(null));
    },
    g = i.every((e) => s.picked[e]);
  return {
    picker:
      c && f && !p
        ? {
            mode: c,
            pick: s,
            complete: g,
            sent: u !== null,
            confirm: () => {
              if (!c || !g || s.working || u !== null) return;
              d(a.length);
              let t = s.picked;
              c === `suggest` ? e.suggest(t) : e.accuse(t);
            },
            cancel: h,
          }
        : null,
    begin: m,
  };
}
var Nn = 2e3,
  Pn = [];
function Fn(e, t) {
  let n = H(On, kn),
    { toShow: r, show: i } = e,
    [a, o] = (0, Z.useState)(null),
    s = r && t ? r : null,
    c = s && a?.index === s.index ? a.card : null;
  (0, Z.useEffect)(() => {
    if (!c) return;
    let e = window.setTimeout(() => o(null), Nn);
    return () => window.clearTimeout(e);
  }, [c]);
  let l = (0, Z.useCallback)(
    (e) => {
      s && !c && (o({ index: s.index, card: e }), n(`picked`, { volume: 0.5 }), i(e));
    },
    [c, s, n, i],
  );
  return { on: s !== null, options: s?.options ?? Pn, chosen: c, pick: l };
}
var In = 5,
  Ln = 0.5,
  Rn = (e, t) => (n) =>
    n?.key === e ? { ...n, reached: Math.max(n.reached, t) } : { key: e, reached: t, done: !1 },
  zn = (e) => (t) => (t?.key === e ? { ...t, done: !0 } : t);
function Bn(e) {
  let t = H(On, kn),
    { history: n, table: r, phase: i, suggested: a, mySeat: o, toShow: s, myTurn: l } = e,
    u = h,
    d = `${e.roomId ?? ``}:${e.game}`,
    f = r.length > 0,
    [p, m] = (0, Z.useState)(null),
    [g, _] = (0, Z.useState)(null);
  f &&
    (!p || p.room !== d
      ? (m({ room: d, length: n.length }), _(null))
      : n.length > p.length &&
        (m({ room: d, length: n.length }),
        _({ key: `${d}:${n.length - 1}`, index: n.length - 1 })));
  let v = n.length - 1,
    y = n[v],
    b = g ? n[g.index] : void 0,
    x = g?.key ?? null,
    S = g?.index ?? -1,
    C = b?.kind === `suggest` ? b : void 0,
    w = C?.by ?? ``,
    T = C?.passed.join(`,`) ?? ``,
    E = C?.shownBy ?? ``,
    D = C ? x : null,
    O = (0, Z.useMemo)(() => c({ by: w, passed: T ? T.split(`,`) : [], shownBy: E }), [w, T, E]),
    k = i === `show`,
    A = k && S === v,
    [j, M] = (0, Z.useState)(null),
    N = (0, Z.useRef)(0),
    [ee, P] = (0, Z.useState)(null),
    [F, I] = (0, Z.useState)(null);
  ((0, Z.useEffect)(() => {
    N.current = performance.now();
  }, [D]),
    (0, Z.useEffect)(() => {
      if (!D) return;
      let e = performance.now(),
        t = N.current,
        n = [],
        r = (r, i) => n.push(window.setTimeout(i, Math.max(0, t + r - e)));
      if (
        (O.steps.forEach((e, t) => {
          (e.kind === `shown` && A) || r(e.at, () => M(Rn(D, t + 1)));
        }),
        !A)
      ) {
        let n = O.steps.find((e) => e.kind === `shown`)?.at;
        r(n === void 0 ? O.totalMs : Math.max(n, e - t) + u.shown + u.result, () => M(zn(D)));
      }
      return () => n.forEach((e) => window.clearTimeout(e));
    }, [u, D, A, O]));
  let L = D && j?.key === D ? j : null,
    R = O.steps.findIndex((e) => e.kind === `shown`),
    z = C && w === o ? e.seen.find((e) => e.index === S) : void 0,
    B = z && L !== null && R >= 0 && L.reached > R && F !== D ? D : null;
  (0, Z.useEffect)(() => {
    if (!B) return;
    let e = [
      window.setTimeout(() => P(B), u.shown),
      window.setTimeout(() => I(B), u.shown + u.result),
    ];
    return () => e.forEach((e) => window.clearTimeout(e));
  }, [u, B]);
  let V = B && z && ee === B ? { key: B, card: z.card, by: E } : null,
    U = D !== null && !L?.done,
    W = b?.kind === `accuse` ? b : void 0,
    G = W?.right ?? !1,
    te = G && W?.by === e.mySeat,
    K = W ? x : null,
    ne = (0, Z.useMemo)(() => At(G), [G]),
    [re, q] = (0, Z.useState)(null);
  (0, Z.useEffect)(() => {
    if (!K) return;
    let e = ne.steps.map((e, t) => window.setTimeout(() => q(Rn(K, t + 1)), e.at));
    return (
      e.push(window.setTimeout(() => q(zn(K)), ne.totalMs)),
      () => e.forEach((e) => window.clearTimeout(e))
    );
  }, [K, ne]);
  let ae = K && re?.key === K ? re : null,
    J =
      W && K && !ae?.done
        ? { ...Mt(G, ae?.reached ?? 0), key: K, index: S, by: W.by, guess: W.guess, right: G }
        : null,
    oe = a && y?.kind === `suggest` && y.by === e.currentSeat ? y : null,
    Y = null;
  if (C && U) Y = { ...Tt(C, L?.reached ?? 0, A), index: S, playing: !0, picking: A, live: !0 };
  else if (oe) {
    let e = k && oe.shownBy !== ``;
    Y = { ...Tt(oe, Et(oe, e), e), index: v, playing: !1, picking: e, live: S === v };
  }
  let se = s?.index ?? -1,
    ce =
      !s ||
      !(S === se && C) ||
      (L !== null && L.reached > O.steps.findIndex((e) => e.kind === `stop`)),
    le = (0, Z.useRef)(``),
    ue = L?.reached ?? 0;
  (0, Z.useEffect)(() => {
    if (!D || ue === 0) return;
    let e = `${D}:${ue}`;
    if (le.current === e) return;
    le.current = e;
    let n = O.steps[ue - 1];
    if (!n) return;
    let r = O.steps.slice(0, ue).filter((e) => e.kind === `pass`).length;
    switch (n.kind) {
      case `ask`:
        t(`ask`, { volume: 0.5 });
        break;
      case `pass`:
        t(`pass`, { volume: 0.55, rate: 1 - 0.04 * r });
        break;
      case `stop`:
        t(`stop`, { volume: 0.5 });
        break;
      case `nobody`:
        t(`nobody`, { volume: 0.5 });
        break;
      case `shown`:
        t(`slide`, { volume: 0.45 });
    }
  }, [D, t, O, ue]);
  let de = V?.key ?? null;
  (0, Z.useEffect)(() => {
    de && (t(`reveal`, { volume: 0.6 }), t(`stamp`, { volume: 0.5, delay: 0.65 }));
  }, [t, de]);
  let fe = ae?.reached ?? 0;
  (0, Z.useEffect)(() => {
    if (!K || fe === 0) return;
    let e = ne.steps[fe - 1];
    if (e) {
      if (e.kind === `claim`) {
        for (let e = 0; e < 3; e++) t(`slap`, { volume: 0.5, delay: e * 0.17 });
        t(`suspense`, { volume: 0.55, delay: Ln });
      }
      if ((e.kind === `wait` && t(`rattle`, { volume: 0.45 }), e.kind === `verdict`)) {
        if (!G) t(`wrong`, { volume: 0.5 });
        else if (!te) t(`right`, { volume: 0.5 });
        else {
          t(`fanfare`, { volume: 0.55 });
          for (let e of jt) t(`firework`, { volume: 0.4, delay: e.at / 1e3 });
        }
      }
    }
  }, [K, fe, ne, t, G, te]);
  let pe = (0, Z.useRef)(l);
  (0, Z.useEffect)(() => {
    let e = pe.current;
    ((pe.current = l), l && !e && t(`turn`, { volume: 0.6 }));
  }, [l, t]);
  let me = s !== null && ce,
    he = (0, Z.useRef)(!1);
  return (
    (0, Z.useEffect)(() => {
      (me && !he.current && t(`urgent`, { volume: 0.6 }), (he.current = me));
    }, [me, t]),
    ie(f && (l || me) ? e.secondsLeft : null, In, In),
    { journey: Y, reveal: V, accuse: J, pickReady: ce, busy: U || J !== null }
  );
}
var Vn = `hsm:notebook-side`,
  Hn = [1, 1.15, 1.3, 1.45, 1.65, 1.9],
  Un = 340,
  Wn = 12,
  Gn = 260,
  Kn = 705,
  qn = 76,
  Jn = (e, t, n) => Wn + Un * n <= e / 2 - Gn * t;
function Yn({ width: e, height: t, zoom: n }) {
  return {
    fits: t >= 790 && Jn(e, n, 1),
    scale:
      Hn.filter((e) => e <= n + 0.001)
        .reverse()
        .find((r) => Kn * r + qn <= t && Jn(e, n, r)) ?? 1,
  };
}
function Xn(e) {
  let [t = 0, n = 0, r = 1] = (0, Z.useSyncExternalStore)(
    (t) => {
      let n = e.current;
      if (typeof ResizeObserver < `u` && n) {
        let e = new ResizeObserver(t);
        return (e.observe(n), () => e.disconnect());
      }
      return (window.addEventListener(`resize`, t), () => window.removeEventListener(`resize`, t));
    },
    () => {
      let t = e.current;
      if (!t) return `0x0x1`;
      let n = t.getBoundingClientRect(),
        r = Number.parseFloat(window.getComputedStyle(t).getPropertyValue(`--hsm-zoom`));
      return `${Math.round(n.width)}x${Math.round(n.height)}x${Number.isFinite(r) && r > 0 ? r : 1}`;
    },
    () => `0x0x1`,
  )
    .split(`x`)
    .map(Number);
  return { width: t, height: n, zoom: r };
}
function Zn() {
  try {
    let e = window.localStorage.getItem(Vn);
    return e === `open` || (e !== `closed` && null);
  } catch {
    return null;
  }
}
function Qn() {
  let [e, t] = (0, Z.useState)(() => Zn() ?? !0);
  return [
    e,
    (0, Z.useCallback)((e) => {
      t(e);
      try {
        window.localStorage.setItem(Vn, e ? `open` : `closed`);
      } catch {}
    }, []),
  ];
}
var $n = new Set(),
  er = 2300;
function tr(e, t, n) {
  let r = (0, Z.useMemo)(() => Nt(e.notebook), [e.notebook]),
    i = `${e.roomId ?? ``}:${e.game}`,
    a = e.table.length > 0 && (!e.inGame || e.hand.length > 0),
    [o, s] = (0, Z.useState)(null);
  a && o?.room !== i && s({ room: i, keys: r });
  let c = o?.room === i ? Pt(o.keys, r) : $n,
    l = (0, Z.useRef)({ room: i, clues: r });
  (0, Z.useEffect)(() => {
    l.current = { room: i, clues: r };
  });
  let u = c.size === 0 ? `` : [...c].sort().join(`,`);
  return (
    (0, Z.useEffect)(() => {
      if (!n || !u) return;
      let e = window.setTimeout(() => s({ room: l.current.room, keys: l.current.clues }), er);
      return () => window.clearTimeout(e);
    }, [n, u]),
    { news: c, count: t ? 0 : c.size, markRead: () => s({ room: i, keys: r }) }
  );
}
function nr(e, t, n, r) {
  return n || e.matchStatus !== `playing` || e.phase === `intro` || t.reveal || t.journey || t.busy
    ? null
    : r > 0
      ? `notes`
      : null;
}
function rr(e, t) {
  let { myTurn: n, turnCount: r, suggested: i, setActivity: a } = e,
    o = (0, Z.useRef)(null);
  (0, Z.useEffect)(() => {
    if (!n) {
      o.current = null;
      return;
    }
    let e = `${r}:${i}:${t}`;
    if (o.current === e || ((o.current === null || !o.current.startsWith(`${r}:${i}:`)) && !t)) {
      o.current = e;
      return;
    }
    ((o.current = e), a(t));
  }, [t, n, a, i, r]);
}
function ir({
  session: e,
  overlays: t,
  onShowResult: n,
  bubbles: r = null,
  music: i = !1,
  cleared: a = !1,
}) {
  let o = e.matchStatus === `won` || e.matchStatus === `draw`,
    s = e.matchStatus === `playing`,
    [c, l] = (0, Z.useState)(s);
  s && !c && l(!0);
  let u = s || (o && !a && (e.inGame || c)),
    d = Bn(e),
    f = (0, Z.useRef)(null),
    [p, m] = (0, Z.useState)(!1),
    [h, g] = (0, Z.useState)(`notes`),
    [_, v] = (0, Z.useState)(null),
    y = (0, Z.useCallback)((e) => v(e), []),
    b = (0, Z.useCallback)(() => v(null), []),
    { picker: x, begin: S } = Mn(e),
    C = Fn(e, d.pickReady);
  p && !u && m(!1);
  let w = Yn(Xn(f)),
    [T, D] = Qn(),
    k = u && e.inGame && e.phase !== `intro`,
    A = w.fits && k,
    j = A && T,
    M = p && !A,
    N =
      ((d.journey?.playing ?? !1) || d.reveal !== null) && e.notebookBefore !== e.notebook
        ? { ...e, notebook: e.notebookBefore }
        : e,
    ee = d.accuse !== null;
  se(Qe, {
    on: i && ((s && (e.phase === `turn` || e.phase === `show`)) || ee),
    intensity: e.inGame ? $e(Object.keys(N.notebook.answer).length) : 0,
    muffle: ee ? 0.8 : 0,
  });
  let { news: P, count: F, markRead: I } = tr(N, M || j || d.busy || d.reveal !== null, j);
  rr(e, M ? `notebook` : (x?.mode ?? (_ ? `card` : ``)));
  let { hint: L, dismiss: R } = pt(nr(e, d, M || x !== null || C.on, F)),
    z = () => {
      (I(), m(!1));
    },
    B = x !== null,
    [V, H] = (0, Z.useState)({ picking: B, showing: C.on });
  (V.picking !== B || V.showing !== C.on) &&
    (H({ picking: B, showing: C.on }), M && ((B && !V.picking) || (C.on && !V.showing)) && z());
  let U = yt(N),
    W = d.reveal
      ? { title: `${e.nameOf(d.reveal.by)} cho bạn xem`, sub: `` }
      : d.accuse
        ? { title: `${e.nameOf(d.accuse.by)} buộc tội!`, sub: `` }
        : wn(e);
  return (0, X.jsx)(`div`, {
    ref: f,
    className: `hsm-root`,
    "data-side": j || void 0,
    children: (0, X.jsxs)(fe.Provider, {
      value: u ? y : null,
      children: [
        u &&
          (0, X.jsx)(`div`, {
            className: `hsm-play`,
            children: (0, X.jsx)(bn, {
              session: e,
              stage: d,
              status: W,
              picker: x,
              show: C,
              bubbles: r,
              hint:
                L &&
                (0, X.jsxs)(`aside`, {
                  className: `hsm-hint`,
                  role: `note`,
                  children: [
                    (0, X.jsx)(`p`, { children: it[L] }),
                    (0, X.jsx)(`button`, { type: `button`, onClick: R, children: `Đã hiểu` }),
                  ],
                }),
            }),
          }),
        u && (0, X.jsx)(Ge, { session: e }),
        j &&
          (0, X.jsx)(wt, {
            side: !0,
            scale: w.scale,
            session: N,
            fresh: P,
            recent: U,
            onClose: () => D(!1),
          }),
        M && (0, X.jsx)(wt, { session: N, fresh: P, recent: U, tab: h, onTab: g, onClose: z }),
        _ &&
          u &&
          (0, X.jsx)(rt, {
            id: _,
            seconds: s && C.on ? e.secondsLeft : null,
            status: pe(e, _),
            onClose: b,
          }),
        t,
        (0, X.jsx)(O, {
          className: `hsm-bottom`,
          children: e.isSpectator
            ? (0, X.jsx)(E, { session: e, onShowResult: s ? null : n })
            : (0, X.jsx)(tt, {
                session: e,
                busy: d.busy,
                news: F,
                onNotebook: k ? () => (A ? D(!j) : M ? z() : m(!0)) : null,
                notebookOpen: A ? j : M,
                picker: x,
                onGuess: S,
                onShowResult: n,
              }),
        }),
      ],
    }),
  });
}
var ar = R(),
  or = 168,
  sr = 40;
function cr({ anchor: e, items: t, onClose: n }) {
  let r = (0, Z.useRef)(null),
    i = (0, Z.useMemo)(() => {
      let n = e.getBoundingClientRect(),
        r = Math.max(8, Math.min(n.left + 8, window.innerWidth - or - 8)),
        i = n.bottom + 4,
        a = t.length * sr + 8;
      return { left: r, top: i + a > window.innerHeight - 8 ? Math.max(8, n.top - a - 4) : i };
    }, [e, t.length]);
  return (
    (0, Z.useEffect)(() => r.current?.focus({ preventScroll: !0 }), []),
    (0, Z.useEffect)(() => {
      let e = (e) => {
        e.key === `Escape` && n();
      };
      return (
        window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e)
      );
    }, [n]),
    (0, ar.createPortal)(
      (0, X.jsx)(`div`, {
        className: `hsm-seat-menu-veil`,
        onPointerDown: n,
        children: (0, X.jsx)(`div`, {
          className: `hsm-seat-menu`,
          role: `menu`,
          style: { top: i.top, left: i.left, width: or },
          onPointerDown: (e) => e.stopPropagation(),
          children: t.map((e, t) =>
            (0, X.jsxs)(
              `button`,
              {
                ref: t === 0 ? r : void 0,
                type: `button`,
                role: `menuitem`,
                className: `hsm-seat-menu-item`,
                "data-tone": e.tone,
                onClick: () => {
                  (n(), e.onPick());
                },
                children: [
                  (0, X.jsx)(A, { src: e.icon, size: 24, pixelated: !0 }),
                  (0, X.jsx)(`span`, { children: e.label }),
                ],
              },
              e.label,
            ),
          ),
        }),
      }),
      document.body,
    )
  );
}
function lr(e) {
  let [t, n] = (0, Z.useState)(null),
    r = (0, Z.useCallback)(() => n(null), []),
    i = !!(e.sessionId && e.sessionId === e.ownerSessionId) && e.matchStatus !== `playing`,
    a = e.players.length + e.bots.length,
    o = {
      extraEntries: [
        ...e.bots.map((t, r) => ({
          id: `bot:${t}`,
          name: t,
          avatar: F({ name: t, bot: !0 }),
          status: { label: `Máy` },
          ...(i
            ? {
                onSelect: (t) =>
                  n({
                    anchor: t,
                    items: [
                      { label: `Bỏ máy`, icon: le, tone: `danger`, onPick: () => e.removeBot(r) },
                    ],
                  }),
              }
            : {}),
        })),
      ],
      startBlockedReason:
        e.players.length + e.bots.length < 3
          ? `Cần ít nhất 3 người: chạm một chỗ trống để thêm máy.`
          : null,
    };
  return (
    i &&
      a < 6 &&
      (o.onEmptySelect = (t) =>
        n({ anchor: t, items: [{ label: `Thêm máy`, icon: ce, onPick: e.addBot }] })),
    {
      panel: o,
      menu: t && i ? (0, X.jsx)(cr, { anchor: t.anchor, items: t.items, onClose: r }) : null,
    }
  );
}
var ur = {
    MATCH_NOT_PLAYING: `Chưa phải lúc này.`,
    MATCH_IN_PROGRESS: `Chỉ đổi được giữa các ván.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng làm được việc này.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    WRONG_PHASE: `Chưa phải lúc này.`,
    ALREADY_SUGGESTED: `Mỗi lượt chỉ hỏi một lần.`,
    INVALID_CARD: `Lá này không khớp.`,
    CANNOT_ACCUSE: `Bạn đã bị loại, không buộc tội được nữa.`,
    TABLE_FULL: `Bàn đã kín chỗ.`,
    NO_BOT: `Không còn máy nào để bớt.`,
  },
  dr = [],
  fr = [],
  pr = [];
function mr() {
  let t = D({ gameId: `ho-so-mat`, rejectionText: ur }),
    { room: r, state: i, send: a } = t,
    [s, c] = (0, Z.useState)(null);
  (0, Z.useEffect)(() => {
    if (!r) return;
    let t = r.onMessage(g, (e) => c({ ...e, roomId: r.roomId })),
      n = () => r.send(e, { type: `REQUEST_PRIVATE` });
    return (
      r.onReconnect(n),
      n(),
      () => {
        (t(), r.onReconnect.remove(n));
      }
    );
  }, [r]);
  let l = i?.game ?? 0,
    u = s && s.roomId === r?.roomId && s.game === l ? s : null,
    d = i?.table,
    f = t.matchPlayers ?? t.players,
    [m, h] = (0, Z.useState)({});
  f.some((e) => e.avatar && m[e.seat] !== e.avatar) &&
    h((e) => ({
      ...e,
      ...Object.fromEntries(f.filter((e) => e.avatar).map((e) => [e.seat, e.avatar])),
    }));
  let _ = (0, Z.useMemo)(
      () =>
        Array.from(d ?? [], (e) => ({
          seat: e.seat,
          name: e.name,
          bot: e.bot,
          cards: e.cards,
          accused: e.accused,
          left: e.left,
          revealed: Array.from(e.revealed ?? []),
          avatar: e.bot ? `` : (m[e.seat] ?? ``),
        })),
      [m, d],
    ),
    v = i?.history,
    y = (0, Z.useMemo)(
      () =>
        Array.from(v ?? [], (e) => ({
          kind: e.kind === `accuse` ? `accuse` : `suggest`,
          by: e.by,
          guess: { suspect: e.suspect, place: e.place, weapon: e.weapon },
          passed: Array.from(e.passed ?? []),
          shownBy: e.shownBy,
          right: e.right,
        })),
      [v],
    ),
    b = i?.open,
    x = (0, Z.useMemo)(() => Array.from(b ?? []), [b]),
    S = i?.cards,
    C = (0, Z.useMemo)(() => Array.from(S ?? []), [S]),
    w = i?.bots,
    T = (0, Z.useMemo)(() => Array.from(w ?? []), [w]),
    E = i?.introReady,
    O = (0, Z.useMemo)(() => Array.from(E ?? []), [E]),
    k = t.localPlayer?.seat ?? null,
    A = k !== null && _.some((e) => e.seat === k) && (t.matchStatus === `playing` || u !== null),
    j = _.find((e) => e.seat === k) ?? null,
    M = t.matchStatus === `playing`,
    N = t.connectionStatus === `connected`,
    ee = i?.phase || ``,
    P = i?.currentSeat ?? ``,
    F = i?.suggested ?? !1,
    I = M && N && ee === `turn` && A && P === k,
    L = u?.hand ?? dr,
    R = u?.seen ?? fr,
    z = M ? (u?.toShow ?? null) : null,
    [B, V] = (0, Z.useMemo)(() => {
      let e = (e) =>
          o({
            deck: C,
            seats: _.map((e) => e.seat),
            handSizes: Object.fromEntries(_.map((e) => [e.seat, e.cards])),
            hands: Object.fromEntries([
              ...(k && A ? [[k, L]] : []),
              ..._.filter((e) => e.left).map((e) => [e.seat, e.revealed]),
            ]),
            open: x,
            known: R.filter((t) => t.index < e).map((e) => ({ seat: e.by, card: e.card })),
            suggestions: y.slice(0, e).filter((e) => e.kind === `suggest`),
          }),
        t = e(y.length);
      return [t, y.at(-1)?.kind === `suggest` ? e(y.length - 1) : t];
    }, [C, L, y, A, k, x, R, _]),
    H = i?.answerSuspect ?? ``,
    U = i?.answerPlace ?? ``,
    W = i?.answerWeapon ?? ``,
    G = (0, Z.useMemo)(() => (H ? { suspect: H, place: U, weapon: W } : null), [U, H, W]),
    te = (0, Z.useMemo)(() => ({ turnSeconds: i?.turnSeconds ?? p.turnSeconds }), [i?.turnSeconds]),
    K = (0, Z.useCallback)((e) => a({ type: `SUGGEST`, guess: e }), [a]),
    ne = (0, Z.useCallback)((e) => a({ type: `ACCUSE`, guess: e }), [a]),
    re = (0, Z.useCallback)(() => a({ type: `END_TURN` }), [a]),
    ie = (0, Z.useCallback)((e) => a({ type: `SHOW`, card: e }), [a]),
    q = (0, Z.useCallback)(() => a({ type: `READY` }), [a]),
    ae = (0, Z.useCallback)(() => a({ type: `ADD_BOT` }), [a]),
    J = (0, Z.useCallback)((e) => a({ type: `ACTIVITY`, activity: e }), [a]),
    oe = (0, Z.useCallback)(
      (e) => a(e === void 0 ? { type: `REMOVE_BOT` } : { type: `REMOVE_BOT`, index: e }),
      [a],
    ),
    Y = i?.secondsLeft ?? -1,
    se = (0, Z.useCallback)(
      (e) => (A && e === k ? `Bạn` : (_.find((t) => t.seat === e)?.name ?? e)),
      [A, k, _],
    );
  return {
    ...t,
    game: l,
    table: _,
    history: y,
    bots: T,
    cards: C,
    open: x,
    introReady: O,
    mySeat: k,
    inGame: A,
    me: j,
    phase: ee,
    currentSeat: P,
    suggested: F,
    hand: L,
    seen: R,
    toShow: z,
    notebook: B,
    notebookBefore: V,
    answer: G,
    settings: te,
    nameOf: se,
    shownByMe: u?.shownByMe ?? pr,
    responder: i?.responder ?? ``,
    winner: i?.winner ?? ``,
    turnCount: i?.turnCount ?? 0,
    lastAction: i?.lastAction ?? ``,
    myTurn: I,
    canSuggest: I && !F,
    canAccuse: I && !(j?.accused ?? !0),
    canEndTurn: I && F,
    secondsLeft: Y >= 0 ? Y : null,
    suggest: K,
    accuse: ne,
    endTurn: re,
    show: ie,
    startInvestigation: q,
    addBot: ae,
    removeBot: oe,
    setActivity: J,
    activity: n(i?.activity) ? i.activity : ``,
  };
}
function hr({ player: e, onHome: t }) {
  let n = mr(),
    r = n.matchStatus === `won` || n.matchStatus === `draw`,
    i = n.matchStatus === `playing`,
    {
      showResult: a,
      showLobby: o,
      peeking: s,
      dismissResult: c,
      peek: l,
      showResultAgain: u,
    } = G(n, { delayMs: r ? Tn(n) : 0 }),
    d = S(n.chat.messages),
    f = lr(n);
  return (0, X.jsx)(w, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    music: !0,
    dockRoomButtons: !0,
    playStatus: i ? Sn(n) : `Đang chơi Hồ Sơ Mật`,
    settings: (0, X.jsx)(b, { session: n }),
    guide: (0, X.jsx)(xe, {}),
    canvas: (0, X.jsx)(`div`, {
      className: `hsm-theme hsm-stage`,
      children: (0, X.jsx)(ir, {
        session: n,
        music: !0,
        cleared: o,
        bubbles: o ? null : d,
        onShowResult: s ? u : null,
        overlays: (0, X.jsxs)(X.Fragment, {
          children: [
            a &&
              (0, X.jsx)(C, {
                result: xn(n),
                art: (0, X.jsx)(Ce, { answer: n.answer }),
                onNext: c,
                onViewBoard: l,
                viewBoardLabel: `Xem hồ sơ`,
              }),
            o && (0, X.jsx)(W, { session: n, bubbles: d, ...f.panel }),
            o && f.menu,
          ],
        }),
      }),
    }),
  });
}
export { hr as default };
