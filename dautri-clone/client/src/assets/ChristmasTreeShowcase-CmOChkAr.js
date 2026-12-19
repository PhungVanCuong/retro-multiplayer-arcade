import { Ct as e, bt as t } from "./dist-BHXiPZMe.js";
import { t as n } from "./react-Cvdyeg_0.js";
import { c as r } from "./Icon-CZ0agIQm.js";
import { t as i } from "./jsx-runtime-NZYk81nU.js";
import "./pencil-pixel-BAk12KOb.js";
var a = n(),
  o = `/assets/AllBalls-BBz1tzlV.webp`,
  s = `/assets/Lightning-sheet-DJ75WHMs.webp`,
  c = `/assets/Tree-CFcjldT2.webp`,
  l = `/assets/Tree2-Bx4zRdm9.webp`,
  u = `/assets/Tree3-vB2GomyW.webp`,
  d = `/assets/Tree4-VoJSzK6B.webp`,
  f = `/assets/Tree5-D1184Wou.webp`,
  p = `/assets/Tree6-Cop2oUcx.webp`,
  m = `/assets/Tree7-DuKXVs6e.webp`,
  h = `/assets/Tree8-DSeEITsu.webp`,
  g = `/assets/Tree9-DK-J9cpk.webp`,
  _ = `/assets/Tree10-Bf0KbHJX.webp`,
  v = s,
  y = [c, l, u, d, f, p, m, h, g, _],
  b = Date.now() < Date.parse(t),
  x = 1024 / 3,
  S = { x: -11, y: 35.333333333333314, width: 256, height: 312 },
  C = {
    minX: Math.max(0, S.x / 256),
    maxX: (S.x + S.width) / 256,
    minY: S.y / x,
    maxY: Math.min(1, (S.y + S.height) / x),
  },
  w = [
    [16, 0, 16, 16],
    [48, 0, 16, 16],
    [80, 0, 16, 16],
    [128, 0, 16, 16],
    [160, 0, 16, 16],
    [192, 0, 16, 16],
    [0, 16, 16, 16],
    [32, 16, 16, 16],
    [64, 16, 16, 16],
    [144, 16, 16, 16],
    [176, 16, 16, 16],
    [208, 16, 16, 16],
    [16, 32, 16, 16],
    [48, 32, 16, 16],
    [80, 32, 16, 16],
    [97, 33, 7, 7],
    [105, 33, 7, 7],
    [113, 33, 7, 7],
    [121, 33, 7, 7],
    [129, 33, 7, 7],
    [137, 33, 7, 7],
    [97, 41, 7, 7],
    [105, 41, 7, 7],
    [113, 41, 7, 7],
    [121, 41, 7, 7],
    [129, 41, 7, 7],
    [137, 41, 7, 7],
    [0, 48, 16, 16],
    [32, 48, 16, 16],
    [64, 48, 16, 16],
    [144, 48, 16, 16],
    [176, 48, 16, 16],
    [208, 48, 16, 16],
    [128, 64, 16, 16],
    [160, 64, 16, 16],
    [192, 64, 16, 16],
    [0, 80, 16, 16],
    [32, 80, 16, 16],
    [64, 80, 16, 16],
    [144, 80, 16, 16],
    [176, 80, 16, 16],
    [208, 80, 16, 16],
    [16, 96, 16, 16],
    [48, 96, 16, 16],
    [80, 96, 16, 16],
    [128, 96, 16, 16],
    [160, 96, 16, 16],
    [192, 96, 16, 16],
    [0, 112, 16, 16],
    [32, 112, 16, 16],
    [64, 112, 16, 16],
    [128, 128, 16, 16],
    [160, 128, 16, 16],
    [192, 128, 16, 16],
    [81, 129, 13, 12],
    [97, 129, 13, 12],
    [1, 144, 15, 16],
    [17, 144, 15, 16],
    [33, 144, 15, 16],
    [49, 144, 15, 16],
    [65, 144, 15, 16],
    [144, 144, 16, 16],
    [176, 144, 16, 16],
    [208, 144, 16, 16],
    [81, 145, 13, 12],
    [97, 145, 13, 12],
    [1, 160, 15, 16],
    [17, 160, 15, 16],
    [33, 160, 15, 16],
    [49, 160, 15, 16],
    [65, 160, 15, 16],
    [128, 160, 16, 16],
    [160, 160, 16, 16],
    [192, 160, 16, 16],
    [0, 176, 32, 30],
    [48, 176, 32, 30],
    [146, 193, 12, 15],
    [162, 193, 12, 15],
    [178, 193, 12, 15],
    [194, 193, 12, 15],
    [210, 193, 12, 15],
    [226, 193, 12, 15],
    [0, 209, 32, 30],
    [48, 209, 32, 30],
    [146, 209, 12, 15],
    [162, 209, 12, 15],
    [178, 209, 12, 15],
    [194, 209, 12, 15],
    [210, 209, 12, 15],
    [226, 209, 12, 15],
    [146, 225, 12, 15],
    [162, 225, 12, 15],
    [178, 225, 12, 15],
    [194, 225, 12, 15],
    [210, 225, 12, 15],
    [226, 225, 12, 15],
  ],
  T = (e) => `calc(${e} * var(--px, 1px))`;
function E(e) {
  let [t, n, r, i] = w[Number(e.slice(5))] ?? w[0];
  return {
    width: T(r),
    height: T(i),
    backgroundImage: `url(${o})`,
    backgroundPosition: `${T(-t)} ${T(-n)}`,
    backgroundSize: `${T(240)} ${T(240)}`,
  };
}
var D = i();
function O({ state: e, selected: t, editable: n, onSelect: r, onMove: i }) {
  let o = (0, a.useRef)(null),
    s = (e, t) => {
      if (!n || !e.currentTarget.hasPointerCapture(e.pointerId) || !o.current) return;
      let r = o.current.getBoundingClientRect(),
        { minX: a, maxX: s, minY: c, maxY: l } = C;
      i(
        t,
        Math.max(a, Math.min(s, (e.clientX - r.left) / r.width)),
        Math.max(c, Math.min(l, (e.clientY - r.top) / r.height)),
      );
    };
  return (0, D.jsx)(`div`, {
    className: `christmas-tree-stage${n ? ` is-editing` : ``}`,
    onPointerDown: () => r(null),
    children: (0, D.jsxs)(`div`, {
      ref: o,
      className: `christmas-tree-scene`,
      children: [
        (0, D.jsx)(`img`, {
          className: `christmas-tree-base`,
          src: y[Number(e.treeId.slice(5)) - 1] ?? y[0],
          alt: `Cây thông Giáng Sinh`,
          draggable: !1,
        }),
        e.lights &&
          (0, D.jsx)(`span`, {
            className: `christmas-tree-lights`,
            "aria-hidden": `true`,
            children: (0, D.jsx)(`img`, { src: v, alt: ``, draggable: !1 }),
          }),
        e.items.map((e, i) =>
          (0, D.jsx)(
            `button`,
            {
              type: `button`,
              className: `christmas-ornament${t === e.id ? ` is-selected` : ``}`,
              style: {
                ...E(e.assetId),
                left: `${e.x * 100}%`,
                top: `${e.y * 100}%`,
                zIndex: i + 2,
                transform: `translate(-50%, -50%) rotate(${e.rotation}deg) scale(${e.scale})`,
              },
              "aria-label": n ? `Đồ trang trí, kéo để di chuyển` : void 0,
              tabIndex: n ? 0 : -1,
              onPointerDown: (t) => {
                n && (t.stopPropagation(), t.currentTarget.setPointerCapture(t.pointerId), r(e.id));
              },
              onPointerMove: (t) => s(t, e.id),
            },
            e.id,
          ),
        ),
      ],
    }),
  });
}
function k({ showcase: t, own: n, onEdit: i }) {
  let a = n && b && !t?.lockedAt && i !== void 0;
  if (!t && !a) return null;
  let o = t?.state ?? e();
  return (0, D.jsxs)(`section`, {
    className: `profile-panel christmas-showcase`,
    "aria-labelledby": `christmas-showcase-title`,
    children: [
      (0, D.jsx)(`span`, { className: `christmas-showcase-kicker`, children: `Showcase` }),
      (0, D.jsx)(`h2`, {
        id: `christmas-showcase-title`,
        className: `profile-panel-title`,
        children: `Noel 2026`,
      }),
      (0, D.jsxs)(`div`, {
        className: `christmas-showcase-body`,
        children: [
          (0, D.jsxs)(`div`, {
            className: `christmas-tree-wrap`,
            children: [
              (0, D.jsx)(O, {
                state: o,
                selected: null,
                editable: !1,
                onSelect: () => {},
                onMove: () => {},
              }),
              a &&
                o.items.length > 0 &&
                (0, D.jsx)(`button`, {
                  type: `button`,
                  className: `christmas-edit-button`,
                  "aria-label": `Chỉnh sửa cây thông`,
                  title: `Chỉnh sửa cây thông`,
                  onClick: i,
                  children: (0, D.jsx)(r, {
                    src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAFhJREFUOI3VkjEOACAIA4v//3NdNEFFBCftSHJtCQBfiU16Jhl4AEUEAMoNnGpgwT39aHCCXYMIvDWIwqZBBsZ8BZJcdnTgJVk/ine6IWBXPZpsPlK49hOqnBM7+sxZ9wEAAAAASUVORK5CYII=`,
                    size: 32,
                  }),
                }),
            ],
          }),
          a &&
            o.items.length === 0 &&
            (0, D.jsxs)(`div`, {
              className: `christmas-showcase-info`,
              children: [
                (0, D.jsx)(`p`, {
                  children: `Cây thông của bạn còn trống. Treo vài quả châu, bật dây đèn để ai ghé trang cũng thấy không khí Noel.`,
                }),
                (0, D.jsx)(`button`, {
                  type: `button`,
                  className: `profile-btn profile-btn--primary`,
                  onClick: i,
                  children: `Trang trí cây thông`,
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
export { E as a, y as i, O as n, b as r, k as t };
