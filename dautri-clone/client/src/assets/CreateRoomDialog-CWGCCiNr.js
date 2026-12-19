import { Dt as e, Pt as t } from "./dist-BHXiPZMe.js";
import { _ as n, c as r, in as i, nn as a, on as o, sn as s } from "./gameCatalog-Bd1Q9Qsu.js";
import { t as c } from "./react-Cvdyeg_0.js";
import { t as l } from "./jsx-runtime-NZYk81nU.js";
import { n as u } from "./Modal-D1yP-8ds.js";
import { Ut as d } from "./index-CZ_B3WAM.js";
var f = c(),
  p = l();
function m({ gameId: c, signedIn: l, onCreate: m, onSearch: h, onCancel: g }) {
  let _ = (0, f.useId)(),
    [v, y] = (0, f.useState)(() => d(c)),
    [b, x] = (0, f.useState)(!1),
    [S, C] = (0, f.useState)(!0),
    w = n[c],
    { title: T } = e[c];
  return (0, p.jsx)(u, {
    open: !0,
    onClose: g,
    label: `Tạo phòng ${T}`,
    title: (0, p.jsxs)(`span`, {
      className: `create-room-title`,
      children: [(0, p.jsx)(`img`, { src: r[c].src, alt: ``, width: 32, height: 32 }), T],
    }),
    closeButton: !0,
    size: `md`,
    footer: (0, p.jsxs)(`div`, {
      className: `modal-actions`,
      children: [
        (0, p.jsx)(`button`, {
          type: `button`,
          className: `btn`,
          onClick: h,
          children: t(c) ? `Chơi nhanh` : `Tìm phòng`,
        }),
        (0, p.jsx)(`button`, {
          type: `submit`,
          form: _,
          className: `btn btn--primary`,
          children: `Tạo phòng`,
        }),
      ],
    }),
    children: (0, p.jsx)(`form`, {
      id: _,
      className: `create-room-form`,
      onSubmit: (e) => {
        (e.preventDefault(), m(v, !b, l && S));
      },
      children: (0, p.jsxs)(s, {
        children: [
          (0, p.jsx)(i, {
            asLabel: !0,
            label: `Phòng riêng tư`,
            children: (0, p.jsx)(a, { checked: b, onChange: x }),
          }),
          (0, p.jsx)(i, {
            asLabel: !0,
            label: `Chặn vãng lai`,
            children: (0, p.jsx)(a, { checked: l && S, disabled: !l, onChange: C }),
          }),
          (0, p.jsx)(o, {
            aside: w ? `Vẫn đổi được sau khi tạo phòng` : `Chỉnh trong phòng`,
            children: `Luật`,
          }),
          w && (0, p.jsx)(w, { rules: v, onChange: y, signedIn: l }),
        ],
      }),
    }),
  });
}
export { m as CreateRoomDialog };
