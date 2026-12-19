import { zt as e } from "./dist-BHXiPZMe.js";
import { t } from "./react-Cvdyeg_0.js";
import { t as n } from "./jsx-runtime-NZYk81nU.js";
import { t as r } from "./durations-BjkD03jh.js";
import { t as i } from "./bestsApi-DJNhWTCe.js";
import { n as a, t as o } from "./Standings-PzgjqKcL.js";
var s = t(),
  c = n(),
  l = [180, 0],
  u = (e) => e.toLocaleString(`vi-VN`),
  d = (e) =>
    e
      ? (0, c.jsxs)(c.Fragment, {
          children: [
            u(e.score),
            (0, c.jsx)(`span`, { className: `bt-records-unit`, children: ` điểm` }),
          ],
        })
      : `-`;
function f({ viewerUsername: t, onOpenPlayer: n }) {
  let [f, p] = (0, s.useState)(e.duration),
    [m, h] = (0, s.useState)(null),
    [g, _] = (0, s.useState)([]),
    [v, y] = (0, s.useState)(null),
    b = m ?? `current`,
    x = `${f} ${b}`;
  (0, s.useEffect)(() => {
    let e = new AbortController();
    return (
      i(f, b, e.signal)
        .then((e) => {
          (_(e.months ?? []), y({ asked: x, board: e }));
        })
        .catch(() => {
          e.signal.aborted || y({ asked: x, board: null });
        }),
      () => e.abort()
    );
  }, [f, b, x]);
  let S = v?.asked === x ? v : null,
    C = S?.board?.entries ?? [],
    w = S?.board?.mine ?? null,
    T = m ?? g[0];
  return (0, c.jsxs)(`div`, {
    className: `bt-records`,
    children: [
      (0, c.jsx)(`div`, {
        className: `people-switch bt-records-modes`,
        role: `group`,
        "aria-label": `Chế độ`,
        children: l.map((e) =>
          (0, c.jsx)(
            `button`,
            {
              type: `button`,
              className: `people-switch-btn`,
              "aria-pressed": e === f,
              onClick: () => p(e),
              children: r[e],
            },
            e,
          ),
        ),
      }),
      T &&
        (0, c.jsx)(`div`, {
          className: `bt-records-period`,
          children: (0, c.jsx)(a, { month: T, months: g, onPick: (e) => h(e === g[0] ? null : e) }),
        }),
      !S &&
        (0, c.jsx)(`div`, {
          className: `ranked-board-loading`,
          role: `status`,
          "aria-label": `Đang tải`,
          children: (0, c.jsx)(o, {
            entries: [],
            value: d,
            viewerUsername: null,
            onOpenPlayer: () => {},
            loading: !0,
          }),
        }),
      S &&
        S.board === null &&
        (0, c.jsx)(`p`, {
          className: `player-message`,
          children: `Không tải được bảng xếp hạng. Hãy thử lại.`,
        }),
      S?.board &&
        C.length === 0 &&
        (0, c.jsx)(`p`, {
          className: `player-message`,
          children: m ? `Tháng đó chưa ai lên bảng.` : `Tháng này chưa ai lên bảng.`,
        }),
      C.length > 0 && (0, c.jsx)(o, { entries: C, value: d, viewerUsername: t, onOpenPlayer: n }),
      w &&
        w.rank > C.length &&
        (0, c.jsxs)(`p`, {
          className: `player-message`,
          children: [`Bạn: hạng `, w.rank, `, `, u(w.score), ` điểm`],
        }),
    ],
  });
}
export { f as default };
