import { t as e } from "./jsx-runtime-NZYk81nU.js";
var t = e();
function n({ name: e, onOpen: n, children: r }) {
  return n
    ? (0, t.jsx)(`button`, {
        type: `button`,
        className: `seat-avatar-pick`,
        "aria-label": `Xem ${e}`,
        "aria-haspopup": `dialog`,
        onClick: n,
        children: r,
      })
    : (0, t.jsx)(t.Fragment, { children: r });
}
export { n as t };
