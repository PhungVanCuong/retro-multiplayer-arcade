import { Ct as e, St as t, xt as n } from "./dist-BHXiPZMe.js";
import { t as r } from "./react-Cvdyeg_0.js";
import { t as i } from "./jsx-runtime-NZYk81nU.js";
import { S as a, t as o, u as s } from "./accountApi-CMmFkIwL.js";
/* empty css                    */ import {
  a as c,
  i as l,
  n as u,
  r as d,
} from "./ChristmasTreeShowcase-CmOChkAr.js";
var f = r(),
  p = i();
function m({ account: t, onDone: r }) {
  let [i, a] = (0, f.useState)(null);
  return (
    (0, f.useEffect)(() => {
      let r = new AbortController();
      return (
        s(t.username, r.signal)
          .then((t) => {
            let r = t?.showcases.find((e) => e.eventId === n);
            a({ status: `ok`, state: r?.state ?? e(), locked: !!r?.lockedAt });
          })
          .catch(() => {
            r.signal.aborted || a({ status: `error` });
          }),
        () => r.abort()
      );
    }, [t.username]),
    (0, p.jsxs)(`section`, {
      className: `profile-page profile-edit`,
      "aria-labelledby": `christmas-editor-title`,
      children: [
        (0, p.jsx)(`h1`, {
          id: `christmas-editor-title`,
          className: `profile-title page-title-in-bar`,
          children: `Trang trí cây thông`,
        }),
        !i && (0, p.jsx)(`div`, { className: `profile-editor-loading`, "aria-label": `Đang tải` }),
        i?.status === `error` &&
          (0, p.jsx)(`p`, {
            className: `christmas-editor-error`,
            children: `Không tải được cây thông. Hãy thử lại.`,
          }),
        i?.status === `ok` &&
          (d && !i.locked
            ? (0, p.jsx)(h, { initial: i.state, onDone: r })
            : (0, p.jsx)(`p`, {
                className: `christmas-editor-error`,
                children: `Sự kiện đã kết thúc, cây thông hiện chỉ để trưng bày.`,
              })),
      ],
    })
  );
}
function h({ initial: e, onDone: r }) {
  let [i, s] = (0, f.useState)(e),
    [d, m] = (0, f.useState)(null),
    [h, g] = (0, f.useState)(!1),
    [_, v] = (0, f.useState)(``),
    y = i.items.find((e) => e.id === d) ?? null,
    b = (e, t) => {
      s((n) => ({ ...n, items: n.items.map((n) => (n.id === e ? { ...n, ...t } : n)) }));
    },
    x = (e) => {
      if (i.items.length >= 48) return;
      let t = i.items.length;
      for (; i.items.some((e) => e.id === `o_${t}`);) t++;
      let n = `o_${t}`,
        r = (i.items.length % 7) * 0.035;
      (s((t) => ({
        ...t,
        items: [
          ...t.items,
          { id: n, assetId: e, x: 0.39 + r, y: 0.35 + r, scale: 1.25, rotation: 0 },
        ],
      })),
        m(n));
    },
    S = async () => {
      if (!h) {
        (g(!0), v(``));
        try {
          (await a(n, i), r());
        } catch (e) {
          (v(
            e instanceof o && e.code === `event-locked`
              ? `Sự kiện đã kết thúc, cây thông hiện chỉ để trưng bày.`
              : `Không lưu được cây thông. Hãy thử lại.`,
          ),
            g(!1));
        }
      }
    };
  return (0, p.jsxs)(`div`, {
    className: `christmas-editor-columns`,
    children: [
      (0, p.jsx)(`section`, {
        className: `profile-panel christmas-editor-stage`,
        "aria-label": `Cây thông`,
        children: (0, p.jsx)(u, {
          state: i,
          selected: d,
          editable: !0,
          onSelect: m,
          onMove: (e, t, n) => b(e, { x: t, y: n }),
        }),
      }),
      (0, p.jsxs)(`section`, {
        className: `profile-panel christmas-editor`,
        "aria-labelledby": `christmas-tools-title`,
        children: [
          (0, p.jsx)(`h2`, {
            id: `christmas-tools-title`,
            className: `profile-panel-title`,
            children: `Noel 2026`,
          }),
          (0, p.jsxs)(`div`, {
            className: `christmas-editor-row`,
            children: [
              (0, p.jsxs)(`label`, {
                children: [
                  `Kiểu cây`,
                  (0, p.jsx)(`select`, {
                    value: i.treeId,
                    onChange: (e) => s({ ...i, treeId: e.target.value }),
                    children: l.map((e, t) =>
                      (0, p.jsxs)(
                        `option`,
                        { value: `tree-${t + 1}`, children: [`Cây `, t + 1] },
                        t,
                      ),
                    ),
                  }),
                ],
              }),
              (0, p.jsxs)(`label`, {
                className: `christmas-light-toggle`,
                children: [
                  (0, p.jsx)(`input`, {
                    type: `checkbox`,
                    checked: i.lights,
                    onChange: (e) => s({ ...i, lights: e.target.checked }),
                  }),
                  `Bật dây đèn`,
                ],
              }),
            ],
          }),
          (0, p.jsxs)(`div`, {
            children: [
              (0, p.jsxs)(`span`, {
                className: `christmas-editor-label`,
                children: [`Đồ trang trí (`, i.items.length, `/`, 48, `)`],
              }),
              (0, p.jsx)(`div`, {
                className: `christmas-palette`,
                children: t.map((e) =>
                  (0, p.jsx)(
                    `button`,
                    {
                      type: `button`,
                      "aria-label": `Thêm ${e}`,
                      onClick: () => x(e),
                      children: (0, p.jsx)(`span`, { style: c(e) }),
                    },
                    e,
                  ),
                ),
              }),
            ],
          }),
          y &&
            (0, p.jsxs)(`div`, {
              className: `christmas-item-controls`,
              children: [
                (0, p.jsxs)(`label`, {
                  children: [
                    `Kích thước `,
                    (0, p.jsx)(`input`, {
                      type: `range`,
                      min: `0.5`,
                      max: `2`,
                      step: `0.05`,
                      value: y.scale,
                      onChange: (e) => b(y.id, { scale: Number(e.target.value) }),
                    }),
                  ],
                }),
                (0, p.jsxs)(`label`, {
                  children: [
                    `Xoay `,
                    (0, p.jsx)(`input`, {
                      type: `range`,
                      min: `-180`,
                      max: `180`,
                      step: `5`,
                      value: y.rotation,
                      onChange: (e) => b(y.id, { rotation: Number(e.target.value) }),
                    }),
                  ],
                }),
                (0, p.jsx)(`button`, {
                  type: `button`,
                  className: `profile-btn`,
                  onClick: () => {
                    (s((e) => ({ ...e, items: e.items.filter((e) => e.id !== y.id) })), m(null));
                  },
                  children: `Xoá món này`,
                }),
              ],
            }),
          (0, p.jsxs)(`div`, {
            className: `christmas-editor-actions`,
            children: [
              (0, p.jsx)(`button`, {
                type: `button`,
                className: `profile-btn profile-btn--primary`,
                disabled: h,
                onClick: () => void S(),
                children: h ? `Đang lưu…` : `Lưu cây thông`,
              }),
              (0, p.jsx)(`button`, {
                type: `button`,
                className: `profile-btn`,
                disabled: h,
                onClick: r,
                children: `Huỷ`,
              }),
            ],
          }),
          _ && (0, p.jsx)(`p`, { className: `christmas-editor-error`, role: `alert`, children: _ }),
        ],
      }),
    ],
  });
}
export { m as ChristmasTreeEditorPage };
