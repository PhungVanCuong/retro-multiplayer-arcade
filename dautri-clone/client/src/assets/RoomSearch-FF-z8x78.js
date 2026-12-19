import { Dt as e } from "./dist-BHXiPZMe.js";
import { c as t } from "./gameCatalog-Bd1Q9Qsu.js";
import { t as n } from "./useRankedQueue-aIlrrmM2.js";
import { t as r } from "./react-Cvdyeg_0.js";
import { t as i } from "./jsx-runtime-NZYk81nU.js";
import { n as a } from "./Modal-D1yP-8ds.js";
import { En as o, U as s } from "./index-CZ_B3WAM.js";
import { r as c, t as l } from "./useMatchClock-Bx24esCf.js";
var u = r(),
  d = i();
function f(e) {
  let [t, n] = (0, u.useState)(0);
  return (0, d.jsx)(p, { ...e, onRetry: () => n((e) => e + 1) }, t);
}
function p({ gameId: r, playerName: i, onFound: a, onStatus: s, onCancel: f, onRetry: p }) {
  let g = o(),
    _ = n(r, { guestName: i, avatar: g }),
    { title: v } = e[r],
    y = _.phase === `missed`,
    b = y || _.phase === `error`,
    x = c(null, !b),
    S = _.phase === `offered` ? `offered` : y ? `missed` : `searching`,
    C = (0, u.useRef)(s);
  ((0, u.useEffect)(() => {
    C.current = s;
  }),
    (0, u.useEffect)(() => {
      C.current(S);
    }, [S]));
  let w = (0, u.useRef)(a);
  (0, u.useEffect)(() => {
    w.current = a;
  });
  let T = _.phase === `found` ? _.reservation : null;
  return (
    (0, u.useEffect)(() => {
      T && w.current(T);
    }, [T]),
    (0, d.jsxs)(d.Fragment, {
      children: [
        (0, d.jsxs)(`div`, {
          className: `room-search`,
          role: `status`,
          "data-keeps-page": !0,
          children: [
            (0, d.jsx)(`img`, { src: t[r].src, alt: ``, width: 24, height: 24 }),
            (0, d.jsx)(`p`, { className: `room-search-text`, children: m(_, v) }),
            !b &&
              (0, d.jsx)(`span`, {
                className: `room-search-clock`,
                "aria-label": `Đã chờ ${l(x)}`,
                children: l(x),
              }),
            y &&
              (0, d.jsx)(`button`, {
                type: `button`,
                className: `btn btn--primary`,
                onClick: p,
                children: `Tìm lại`,
              }),
            _.phase === `waiting` &&
              _.playBot &&
              (0, d.jsx)(`button`, {
                type: `button`,
                className: `btn btn--primary`,
                onClick: () => _.playBot(),
                children: `Ghép Bot`,
              }),
            (0, d.jsx)(`button`, {
              type: `button`,
              className: `btn`,
              onClick: f,
              children: b ? `Đóng` : `Hủy`,
            }),
          ],
        }),
        _.phase === `offered` &&
          (0, d.jsx)(
            h,
            {
              gameId: r,
              players: _.players,
              capacity: _.capacity,
              expiresAt: _.expiresAt,
              onAnswer: _.answer,
            },
            _.offeredAt,
          ),
      ],
    })
  );
}
function m(e, t) {
  return e.phase === `error`
    ? e.message
    : e.phase === `missed`
      ? `Đã lỡ phòng ${t}`
      : e.phase === `waiting` && e.status?.paused
        ? `Máy chủ sắp bảo trì nên tạm dừng tìm phòng.`
        : e.phase === `waiting` && e.roomGone
          ? `Phòng vừa đầy, đang tìm tiếp`
          : `Đang tìm phòng ${t}`;
}
function h({ gameId: n, players: r, capacity: i, expiresAt: o, onAnswer: c }) {
  let [l, f] = (0, u.useState)(!1),
    [p] = (0, u.useState)(() => Math.max(0, o - Date.now())),
    { title: m } = e[n];
  return (
    (0, u.useEffect)(() => {
      s(`found`, { volume: 0.45 });
    }, []),
    (0, d.jsxs)(a, {
      open: !0,
      closeOnOutsideClick: !1,
      onClose: () => c(!1),
      label: `Tìm thấy phòng ${m}`,
      title: `Tìm thấy phòng`,
      size: `sm`,
      footer: (0, d.jsxs)(`div`, {
        className: `modal-actions`,
        children: [
          (0, d.jsx)(`button`, {
            type: `button`,
            className: `btn`,
            disabled: l,
            onClick: () => c(!1),
            children: `Bỏ qua`,
          }),
          (0, d.jsx)(`button`, {
            type: `button`,
            className: `btn btn--primary`,
            disabled: l,
            onClick: () => {
              (f(!0), c(!0));
            },
            children: `Vào`,
          }),
        ],
      }),
      children: [
        (0, d.jsxs)(`div`, {
          className: `room-offer`,
          children: [
            (0, d.jsx)(`img`, { src: t[n].src, alt: ``, width: 56, height: 56 }),
            (0, d.jsxs)(`div`, {
              className: `room-offer-text`,
              children: [
                (0, d.jsx)(`strong`, { children: m }),
                (0, d.jsx)(`span`, { children: r > 0 ? `${r}/${i} người` : `Phòng mới` }),
              ],
            }),
          ],
        }),
        (0, d.jsx)(`div`, {
          className: `room-offer-timer`,
          "aria-hidden": `true`,
          children: (0, d.jsx)(`div`, { style: { animationDuration: `${p}ms` } }),
        }),
      ],
    })
  );
}
export { f as RoomSearch };
