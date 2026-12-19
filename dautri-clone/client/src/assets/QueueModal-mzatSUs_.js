import { Dt as e } from "./dist-BHXiPZMe.js";
import { c as t } from "./gameCatalog-Bd1Q9Qsu.js";
import { t as n } from "./useRankedQueue-aIlrrmM2.js";
import { s as r } from "./ranked-CFpZhC6v.js";
import { t as i } from "./react-Cvdyeg_0.js";
import { t as a } from "./jsx-runtime-NZYk81nU.js";
import { r as o } from "./matchResult-htm9Q0XS.js";
import { n as s } from "./Modal-D1yP-8ds.js";
import { En as c, gn as l } from "./index-CZ_B3WAM.js";
import { r as u, t as d } from "./useMatchClock-Bx24esCf.js";
var f = i();
function p(e) {
  let [t, n] = (0, f.useState)(() => Date.now());
  return (
    (0, f.useEffect)(() => {
      if (e === null) return;
      let t = window.setInterval(() => n(Date.now()), 200);
      return () => window.clearInterval(t);
    }, [e]),
    e === null ? null : Math.max(0, Math.ceil((e - t) / 1e3))
  );
}
var m = a();
function h({ side: e, label: t, searching: n = !1, showRating: r }) {
  return e
    ? (0, m.jsxs)(`div`, {
        className: `ranked-faceoff-card`,
        "aria-label": t,
        children: [
          (0, m.jsx)(l, {
            className: `ranked-queue-avatar`,
            seed: e.seed ?? e.name,
            fallback: e.name.trim().charAt(0).toUpperCase() || `?`,
          }),
          (0, m.jsx)(`strong`, { className: `ranked-queue-name`, title: e.name, children: e.name }),
          r &&
            (0, m.jsxs)(`span`, {
              className: `ranked-queue-rating`,
              children: [`Elo: `, e.rating],
            }),
        ],
      })
    : (0, m.jsxs)(`div`, {
        className: `ranked-faceoff-card is-empty`,
        "aria-label": t,
        children: [
          (0, m.jsx)(`span`, {
            className: `ranked-queue-avatar ranked-faceoff-empty`,
            "aria-hidden": `true`,
            children: `?`,
          }),
          (0, m.jsx)(`strong`, { className: `ranked-queue-name`, children: n ? `?` : `Chưa có` }),
          r && (0, m.jsx)(`span`, { className: `ranked-queue-rating`, children: `Elo: …` }),
        ],
      });
}
function g({ gameId: i, mode: a = `ranked`, playerName: l, onMatched: g, onCancel: _ }) {
  let v = c(),
    y = n(i, a === `ranked` ? null : { guestName: l, avatar: v }),
    b = a === `ranked`,
    x = b && o.ratings,
    S = y.phase === `matched` ? y : null,
    C = u(null, y.phase === `joining` || y.phase === `waiting`),
    w = p(S?.startsAt ?? null),
    T = y.phase === `waiting` ? y.status : null,
    { title: E } = e[i],
    D = (0, f.useRef)(g);
  (0, f.useEffect)(() => {
    D.current = g;
  });
  let O = S?.reservation ?? null;
  (0, f.useEffect)(() => {
    O && w === 0 && D.current(O);
  }, [O, w]);
  let [k, A] = (0, f.useState)(`…`),
    j = b ? T : null,
    M = j ? r(j.rating, j.rated) : k;
  M !== k && A(M);
  let N = { seed: v, name: l, rating: M },
    P = S
      ? {
          seed: S.opponent.avatar,
          name: S.opponent.name,
          rating: `rating` in S.opponent ? r(S.opponent.rating, S.opponent.rated) : null,
        }
      : null;
  return (0, m.jsx)(s, {
    open: !0,
    onClose: () => void 0,
    label: `Tìm trận ${E}`,
    size: `md`,
    children: (0, m.jsxs)(`div`, {
      className: `ranked-queue`,
      "aria-live": `polite`,
      children: [
        (0, m.jsxs)(`p`, {
          className: `ranked-queue-game`,
          children: [(0, m.jsx)(`img`, { src: t[i].src, alt: ``, width: 24, height: 24 }), E],
        }),
        (0, m.jsxs)(`div`, {
          className: `ranked-faceoff`,
          children: [
            (0, m.jsx)(h, { side: N, label: `Bạn`, showRating: x }),
            (0, m.jsx)(`span`, {
              className: `ranked-faceoff-vs`,
              "aria-hidden": `true`,
              children: `VS`,
            }),
            (0, m.jsx)(h, {
              side: P,
              label: `Đối thủ`,
              searching: y.phase !== `error`,
              showRating: x,
            }),
          ],
        }),
        y.phase === `error`
          ? (0, m.jsx)(`p`, { className: `ranked-queue-error`, role: `alert`, children: y.message })
          : S
            ? (0, m.jsxs)(`p`, {
                className: `ranked-queue-countdown`,
                "aria-label": `Trận đấu bắt đầu sau ${w ?? 0} giây`,
                children: [`Bắt đầu sau `, (0, m.jsx)(`strong`, { children: w ?? 0 })],
              })
            : T?.paused
              ? (0, m.jsx)(`p`, {
                  className: `ranked-queue-paused`,
                  role: `status`,
                  children: `Máy chủ sắp bảo trì nên tạm dừng ghép trận. Hãy quay lại sau khi bảo trì xong.`,
                })
              : (0, m.jsxs)(`p`, {
                  className: `ranked-queue-searching`,
                  children: [
                    (0, m.jsx)(`span`, {
                      className: `ranked-queue-spinner`,
                      "aria-hidden": `true`,
                    }),
                    (0, m.jsx)(`span`, { "aria-label": `Đã chờ ${d(C)}`, children: d(C) }),
                  ],
                }),
        !S &&
          (0, m.jsxs)(`div`, {
            className: `modal-actions`,
            style: { justifyContent: `center` },
            children: [
              y.phase === `waiting` &&
                y.playBot &&
                (0, m.jsx)(`button`, {
                  type: `button`,
                  className: `btn btn--primary`,
                  onClick: () => y.playBot(),
                  children: `Ghép với Bot`,
                }),
              (0, m.jsx)(`button`, {
                type: `button`,
                className: `btn ranked-queue-cancel`,
                onClick: _,
                children: y.phase === `error` ? `Đóng` : `Hủy`,
              }),
            ],
          }),
      ],
    }),
  });
}
export { g as QueueModal };
