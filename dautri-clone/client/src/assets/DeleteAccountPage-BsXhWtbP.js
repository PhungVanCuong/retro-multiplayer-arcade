import "./dist-BHXiPZMe.js";
import { t as e } from "./safety-BC9E99bk.js";
import { t } from "./react-Cvdyeg_0.js";
import { t as n } from "./jsx-runtime-NZYk81nU.js";
import { i as r, t as i } from "./accountApi-CMmFkIwL.js";
import { t as a } from "./Modal-D1yP-8ds.js";
/* empty css                    */ var o = t(),
  s = n(),
  c = [
    `Tài khoản bị đăng xuất và ẩn ngay, rồi xoá vĩnh viễn sau 3 ngày`,
    `Đăng nhập lại trong 3 ngày đó để giữ tài khoản`,
    `Sau khi xoá, Google, Apple và email của tài khoản chưa tạo hay xác thực tài khoản khác được trong 30 ngày (lâu hơn nếu tài khoản đang bị phạt)`,
  ],
  l = [
    `Hồ sơ: tên hiển thị, @username, avatar, tiểu sử, cây thông`,
    `Điểm xếp hạng và lượt chơi Daily`,
    `Bạn bè, tin nhắn, lượt thích và danh sách chặn`,
    `Đăng nhập Google hoặc Apple gắn với tài khoản`,
  ],
  u = [
    `Các trận đã chơi vẫn còn trong lịch sử của người khác, với tên "${e}"`,
    `Báo cáo đã gửi được giữ để đội ngũ xem xét, không còn gắn với tài khoản`,
  ];
function d({ account: e, onSignIn: t, onDeleted: n }) {
  let [d, f] = (0, o.useState)(!1),
    [p, m] = (0, o.useState)(!1),
    [h, g] = (0, o.useState)(null);
  async function _() {
    (f(!1), m(!0), g(null));
    try {
      (await r(), n());
    } catch (e) {
      g(
        e instanceof i && e.status === 401
          ? `Phiên đăng nhập đã hết, hãy đăng nhập lại rồi xoá.`
          : `Chưa xoá được tài khoản. Hãy thử lại.`,
      );
    } finally {
      m(!1);
    }
  }
  return (0, s.jsxs)(`section`, {
    className: `profile-page delete-account`,
    "aria-labelledby": `delete-account-title`,
    children: [
      (0, s.jsx)(`h1`, {
        id: `delete-account-title`,
        className: `profile-title page-title-in-bar`,
        children: `Xoá tài khoản`,
      }),
      (0, s.jsxs)(`div`, {
        className: `profile-panel`,
        children: [
          (0, s.jsx)(`h2`, { className: `profile-panel-title`, children: `Khi nào xoá` }),
          (0, s.jsx)(`ul`, {
            className: `delete-account-list`,
            children: c.map((e) => (0, s.jsx)(`li`, { children: e }, e)),
          }),
          (0, s.jsx)(`h2`, { className: `profile-panel-title`, children: `Sẽ bị xoá vĩnh viễn` }),
          (0, s.jsx)(`ul`, {
            className: `delete-account-list`,
            children: l.map((e) => (0, s.jsx)(`li`, { children: e }, e)),
          }),
          (0, s.jsx)(`h2`, { className: `profile-panel-title`, children: `Được giữ lại` }),
          (0, s.jsx)(`ul`, {
            className: `delete-account-list`,
            children: u.map((e) => (0, s.jsx)(`li`, { children: e }, e)),
          }),
          (0, s.jsx)(`p`, {
            className: `delete-account-note`,
            children: `Đã xoá thì không khôi phục được. Bạn vẫn có thể chơi như khách.`,
          }),
          e
            ? (0, s.jsx)(`div`, {
                className: `profile-actions`,
                children: (0, s.jsx)(`button`, {
                  type: `button`,
                  className: `profile-btn delete-account-btn`,
                  disabled: p,
                  onClick: () => f(!0),
                  children: p ? `Đang xoá…` : `Xoá tài khoản @${e.username}`,
                }),
              })
            : t
              ? (0, s.jsxs)(`div`, {
                  className: `profile-actions`,
                  children: [
                    (0, s.jsx)(`p`, {
                      className: `delete-account-note`,
                      children: `Đăng nhập vào tài khoản muốn xoá.`,
                    }),
                    (0, s.jsx)(`button`, {
                      type: `button`,
                      className: `profile-btn profile-btn--primary`,
                      onClick: () => void t().catch(() => {}),
                      children: `Đăng nhập`,
                    }),
                  ],
                })
              : (0, s.jsx)(`p`, {
                  className: `delete-account-note`,
                  children: `Bạn đang chơi như khách: không có tài khoản nào để xoá.`,
                }),
          h &&
            (0, s.jsx)(`p`, { className: `profile-status is-error`, role: `alert`, children: h }),
        ],
      }),
      (0, s.jsx)(a, {
        open: d,
        message: e
          ? `Xoá tài khoản @${e.username}? Tài khoản bị khoá ngay và xoá vĩnh viễn sau 3 ngày.`
          : ``,
        cancelLabel: `Giữ lại`,
        confirmLabel: `Xoá tài khoản`,
        tone: `danger`,
        onCancel: () => f(!1),
        onConfirm: () => void _(),
      }),
    ],
  });
}
export { d as DeleteAccountPage };
