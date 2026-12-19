import { n as e } from "./rolldown-runtime-hePW80VL.js";
import "./dist-BHXiPZMe.js";
import { l as t } from "./community-D79s2q2o.js";
import { t as n } from "./jsx-runtime-NZYk81nU.js";
/* empty css                    */ var r = e({
    ANSWER_WITHIN_DAYS: () => 7,
    CONTACT_ANCHOR: () => l,
    DELETE_ACCOUNT_ANCHOR: () => c,
    PRIVACY_CONTACT_EMAIL: () => a,
    PrivacyPage: () => b,
  }),
  i = n(),
  a = t,
  o = `Phùng Văn Cương`,
  s = `11/12/2026`,
  c = `xoa-tai-khoan`,
  l = `lien-he`,
  u = [
    {
      data: `Tài khoản đăng nhập: mã tài khoản Google, Facebook hoặc Apple (trên web), Google hoặc Apple (trong ứng dụng), và email của tài khoản đó`,
      when: `Chỉ khi bạn đăng nhập. Không lấy tên, ảnh hay danh bạ từ các tài khoản này`,
      kept: `Đến khi tài khoản bị xoá`,
    },
    {
      data: `Đăng ký bằng tên đăng nhập và mật khẩu: tên đăng nhập, mật khẩu (chỉ lưu dạng đã mã hoá một chiều, chúng tôi không đọc được), và email xác thực nếu bạn tự điền`,
      when: `Chỉ khi bạn đăng ký theo cách này. Email xác thực không bắt buộc; nó chỉ dùng để gửi thư đặt lại mật khẩu và để xác nhận bạn được chơi Daily (mỗi email một tài khoản)`,
      kept: `Đến khi bạn gỡ hoặc tài khoản bị xoá`,
    },
    {
      data: `Hồ sơ: tên hiển thị, @username, avatar, tiểu sử, cây thông`,
      when: `Người chơi có tài khoản. Hiện công khai cho mọi người`,
      kept: `Đến khi tài khoản bị xoá`,
    },
    {
      data: `Khách: tên, avatar và một mã ngẫu nhiên của trình duyệt`,
      when: `Mọi người chơi`,
      kept: `Trên thiết bị của bạn. Tên khách và mã đã mã hoá một chiều được lưu cùng các trận đã chơi`,
    },
    {
      data: `Kết quả trận và tên từng người chơi`,
      when: `Mọi trận chơi xong`,
      kept: `Lâu dài, cho lịch sử trận. Khi tài khoản bị xoá, tên trong trận đổi thành “Người chơi đã xoá”`,
    },
    {
      data: `Điểm xếp hạng, lượt chơi Daily, kỷ lục cá nhân`,
      when: `Người chơi có tài khoản`,
      kept: `Đến khi tài khoản bị xoá`,
    },
    {
      data: `Nước đi trong trận, kể cả chữ bạn gõ trong Gián điệp, Nối Từ và Họa Thánh (tranh vẽ thì không lưu)`,
      when: `Mọi trận`,
      kept: `7 ngày; trận xếp hạng 90 ngày`,
    },
    {
      data: `Tin nhắn trong phòng`,
      when: `Khi bạn chat trong phòng`,
      kept: `Không lưu lại: chỉ 50 tin gần nhất, trong lúc phòng còn mở`,
    },
    {
      data: `Tin nhắn và lời rao phòng trên kênh thế giới (từ ngữ thô tục được thay bằng dấu sao trước khi lưu). Mọi người đang online đều đọc được`,
      when: `Khi bạn viết trên kênh thế giới (chỉ tài khoản đã xác thực email hoặc liên kết Google/Apple)`,
      kept: `30 ngày, để xử lý báo cáo; xoá cùng tài khoản`,
    },
    {
      data: `Tin nhắn và lời mời giữa bạn bè (từ ngữ thô tục được thay bằng dấu sao trước khi lưu)`,
      when: `Người chơi có tài khoản`,
      kept: `90 ngày`,
    },
    {
      data: `Nhóm chat: tên nhóm, ai trong nhóm, tin nhắn và lời mời vào phòng gửi cho nhóm (từ ngữ thô tục được thay bằng dấu sao trước khi lưu). Mọi người trong nhóm đều đọc được`,
      when: `Khi bạn lập hoặc được bạn bè thêm vào một nhóm`,
      kept: `Tin nhắn 90 ngày; nhóm đến khi người cuối cùng rời đi. Xoá tài khoản thì tin nhắn của bạn bị xoá theo`,
    },
    {
      data: `Mã thông báo của điện thoại (do Apple cấp trên iPhone, do Google cấp trên Android) để báo bạn có tin nhắn, lời mời kết bạn hoặc lời mời vào ván khi không mở ứng dụng. Thông báo chỉ nói ai gửi, không có nội dung tin nhắn`,
      when: `Người chơi có tài khoản, khi thông báo của ứng dụng đang bật`,
      kept: `Đến khi bạn đăng xuất hoặc xoá tài khoản`,
    },
    {
      data: `Bạn bè, lượt thích, chuỗi ngày chơi cùng, lần online gần nhất`,
      when: `Người chơi có tài khoản`,
      kept: `Đến khi bạn huỷ, hoặc tài khoản bị xoá`,
    },
    {
      data: `Danh sách người bạn đã chặn`,
      when: `Khi bạn chặn một người chơi`,
      kept: `Đến khi bạn bỏ chặn, hoặc tài khoản bị xoá`,
    },
    {
      data: `Báo cáo người chơi, kèm 10 dòng chat gần nhất của người bị báo cáo`,
      when: `Khi bạn báo cáo hoặc bị báo cáo`,
      kept: `Đến khi đội ngũ xem xét xong`,
    },
    {
      data: `Giọng nói`,
      when: `Chỉ khi bạn bật thoại trong phòng. Ứng dụng chỉ xin quyền micro lúc đó, và tắt micro khi chạy nền`,
      kept: `Không ghi âm: máy chủ thoại của chúng tôi chỉ chuyển tiếng tới người cùng phòng. Người xem phòng có thể nghe kênh thoại chung nhưng không nói được`,
    },
    {
      data: `Nhật ký máy chủ: mã phiên, mã tài khoản hoặc mã trình duyệt của khách, giờ kết nối; khi rớt mạng, thêm loại hệ điều hành và loại mạng`,
      when: `Khi bạn kết nối`,
      kept: `Một thời gian ngắn trên máy chủ, để tìm lỗi. Không ghi nội dung chat`,
    },
    {
      data: `Thiết bị và mạng khi bạn mở game: địa chỉ IP, loại máy, hệ điều hành, trình duyệt`,
      when: `Người chơi có tài khoản. Chỉ đội vận hành xem được, để phát hiện một người dùng nhiều tài khoản gian lận`,
      kept: `90 ngày, rồi tự xoá`,
    },
    { data: `Bản sao lưu toàn bộ dữ liệu trên`, when: `Mỗi đêm`, kept: `30 ngày, rồi tự xoá` },
  ],
  d = [
    `Phiên đăng nhập, hết hạn sau 7 ngày bạn không mở game`,
    `Tên khách, avatar và mã ngẫu nhiên của trình duyệt`,
    `Mã để vào lại phòng khi rớt mạng`,
    `Cài đặt âm thanh, micro, hiệu ứng và luật phòng bạn đã chọn`,
    `Một cookie tạm trong lúc đăng nhập Google OAuth, xoá ngay khi đăng nhập xong`,
  ],
  f = [
    `Vị trí, danh bạ, ảnh hay tệp trên thiết bị`,
    `Địa chỉ IP của khách chưa đăng nhập: chỉ dùng tạm để chống spam, không lưu lại`,
    `Mã quảng cáo. Chúng tôi không theo dõi bạn qua trang web hay ứng dụng khác`,
    `Công cụ phân tích, quảng cáo hay báo lỗi tự động của bên thứ ba. Khi gặp lỗi, bạn tự chọn có sao chép báo lỗi gửi cho chúng tôi hay không`,
    `Thông tin thanh toán: Trò chơi hoàn toàn miễn phí. Ủng hộ qua chuyển khoản BIDV / MB Bank diễn ra trên ứng dụng ngân hàng của bạn, chúng tôi không nhận thông tin thanh toán`,
  ],
  p = [
    `Cho bạn đăng nhập, giữ hồ sơ, điểm và bạn bè`,
    `Ghép phòng, ghép trận, gửi lời mời và hiện ai đang online`,
    `Giữ an toàn: lọc từ ngữ thô tục, tạm khoá chat khi chửi thề liên tục, xem lại trận khi có tranh chấp hoặc gian lận, phát hiện một người chơi nhiều tài khoản để gian lận`,
    `Tìm và sửa lỗi kết nối, chống spam`,
  ],
  m = [
    `Google, Facebook hoặc Apple, chỉ khi bạn chọn đăng nhập bằng họ`,
    `Apple: dịch vụ thông báo đẩy (APNs) chuyển thông báo tới iPhone, chỉ khi bạn đã cho phép thông báo`,
    `Google: Firebase Cloud Messaging chuyển thông báo tới điện thoại Android, chỉ khi bạn đã cho phép thông báo. Chỉ dùng phần gửi thông báo, không dùng công cụ phân tích của Firebase`,
    `Cloudflare: lưu trữ trang web, chuyển kết nối tới máy chủ game, giữ bản sao lưu, và kiểm tra chống tài khoản ảo (Turnstile) khi đăng ký bằng tên đăng nhập`,
    `Brevo: gửi thư xác nhận email xác thực và thư đặt lại mật khẩu, chỉ khi bạn điền email xác thực`,
    `iNET: máy chủ chạy game, thoại và cơ sở dữ liệu, đặt tại Việt Nam`,
    `Grafana Cloud: công cụ biểu đồ nội bộ, chỉ đọc số liệu trận và người online (gồm tên hiển thị, mã tài khoản), không đọc nội dung tin nhắn`,
    `Cơ quan nhà nước có thẩm quyền, khi pháp luật yêu cầu`,
  ],
  h = [
    `Biết dữ liệu nào của bạn được xử lý và vì sao: chính là trang này`,
    `Xem và sửa hồ sơ trong trang cá nhân`,
    `Chặn hoặc báo cáo người chơi khác từ thẻ người chơi`,
    `Xin bản sao dữ liệu của bạn`,
    `Rút lại sự đồng ý, phản đối hoặc yêu cầu hạn chế việc xử lý. Tài khoản cần những dữ liệu này để hoạt động, nên rút lại sự đồng ý nghĩa là xoá tài khoản; bạn vẫn chơi được như khách`,
    `Xoá tài khoản (xem bên dưới)`,
    `Tắt micro bất cứ lúc nào; không bật thoại vẫn chơi được`,
    `Khiếu nại với chúng tôi, với cơ quan bảo vệ dữ liệu cá nhân thuộc Bộ Công an, hoặc khởi kiện theo quy định của pháp luật`,
  ],
  g = [
    `Hồ sơ: tên hiển thị, @username, avatar, tiểu sử, cây thông`,
    `Đăng nhập Google, Facebook hoặc Apple, và email; mật khẩu và email xác thực`,
    `Điểm xếp hạng, lượt chơi Daily và kỷ lục cá nhân`,
    `Bạn bè, tin nhắn, lượt thích, chuỗi ngày chơi cùng và danh sách chặn`,
  ],
  _ = [
    `Các trận đã chơi vẫn còn trong lịch sử của người khác, với tên “Người chơi đã xoá”`,
    `Báo cáo đã gửi được giữ để đội ngũ xem xét, không còn gắn với tài khoản`,
    `Bản sao lưu còn dữ liệu cũ tối đa 30 ngày, rồi tự xoá`,
    `Mã băm một chiều của Google, Facebook, Apple và email của tài khoản, không đọc ngược ra được, trong 30 ngày (đến hết hình phạt nếu tài khoản đang bị phạt lâu hơn; mãi mãi nếu bị khoá vĩnh viễn): trong thời gian đó chúng không tạo hay xác thực tài khoản khác được, để xoá tài khoản không thành cách né hình phạt`,
  ],
  v = ({ lines: e }) =>
    (0, i.jsx)(`ul`, {
      className: `privacy-list`,
      children: e.map((e) => (0, i.jsx)(`li`, { children: e }, e)),
    }),
  y = () => (0, i.jsx)(`a`, { className: `privacy-link`, href: a, target: `_blank`, rel: `noreferrer`, children: `facebook.com/cuongphung1810` });
function b() {
  return (0, i.jsxs)(`section`, {
    className: `profile-page privacy-page`,
    "aria-labelledby": `privacy-title`,
    children: [
      (0, i.jsx)(`h1`, {
        id: `privacy-title`,
        className: `profile-title`,
        children: `Chính sách quyền riêng tư`,
      }),
      (0, i.jsxs)(`div`, {
        className: `profile-panel`,
        children: [
          (0, i.jsxs)(`p`, { className: `privacy-note`, children: [`Cập nhật ngày `, s] }),
          (0, i.jsxs)(`p`, {
            children: [
              `Retro Multiplayer Arcade (bản chạy local của `,
              o,
              `) do `,
              o,
              ` vận hành, là bên chịu trách nhiệm về dữ liệu cá nhân trong ứng dụng (gọi là “chúng tôi”). Bạn chơi được ngay như khách, không cần tài khoản. Trang này nói chúng tôi giữ dữ liệu gì, vì sao, giữ bao lâu, ai nhận được và bạn có những quyền gì với nó.`,
            ],
          }),
          (0, i.jsx)(`h2`, { className: `profile-panel-title`, children: `Dữ liệu chúng tôi giữ` }),
          (0, i.jsx)(`div`, {
            className: `privacy-table-wrap`,
            children: (0, i.jsxs)(`table`, {
              className: `privacy-table`,
              children: [
                (0, i.jsx)(`thead`, {
                  children: (0, i.jsxs)(`tr`, {
                    children: [
                      (0, i.jsx)(`th`, { scope: `col`, children: `Dữ liệu` }),
                      (0, i.jsx)(`th`, { scope: `col`, children: `Khi nào` }),
                      (0, i.jsx)(`th`, { scope: `col`, children: `Giữ bao lâu` }),
                    ],
                  }),
                }),
                (0, i.jsx)(`tbody`, {
                  children: u.map((e) =>
                    (0, i.jsxs)(
                      `tr`,
                      {
                        children: [
                          (0, i.jsx)(`td`, { children: e.data }),
                          (0, i.jsx)(`td`, { "data-label": `Khi nào`, children: e.when }),
                          (0, i.jsx)(`td`, { "data-label": `Giữ bao lâu`, children: e.kept }),
                        ],
                      },
                      e.data,
                    ),
                  ),
                }),
              ],
            }),
          }),
          (0, i.jsx)(`h2`, {
            className: `profile-panel-title`,
            children: `Lưu trên trình duyệt của bạn`,
          }),
          (0, i.jsx)(`p`, {
            children: `Đấu Trí không dùng cookie quảng cáo hay theo dõi. Trình duyệt của bạn giữ:`,
          }),
          (0, i.jsx)(v, { lines: d }),
          (0, i.jsx)(`p`, {
            children: `Xoá dữ liệu của trang trong trình duyệt sẽ xoá hết những thứ này.`,
          }),
          (0, i.jsx)(`h2`, {
            className: `profile-panel-title`,
            children: `Chúng tôi không thu thập`,
          }),
          (0, i.jsx)(v, { lines: f }),
          (0, i.jsx)(`h2`, {
            className: `profile-panel-title`,
            children: `Dùng dữ liệu để làm gì`,
          }),
          (0, i.jsx)(v, { lines: p }),
          (0, i.jsx)(`p`, {
            children: `Chúng tôi xử lý dữ liệu khi có sự đồng ý của bạn (khi bạn chơi, và khi bạn đăng nhập), và khi pháp luật yêu cầu. Chúng tôi không bán dữ liệu của bạn và không dùng nó để quảng cáo.`,
          }),
          (0, i.jsx)(`h2`, { className: `profile-panel-title`, children: `Ai nhận được dữ liệu` }),
          (0, i.jsx)(v, { lines: m }),
          (0, i.jsx)(`p`, {
            children: `Cloudflare, Brevo, iNET và Grafana Cloud chỉ lưu trữ và xử lý hộ chúng tôi, không dùng dữ liệu cho mục đích riêng.`,
          }),
          (0, i.jsx)(`p`, {
            children: `Mọi người xem được tên, @username, avatar, tiểu sử, cây thông, điểm, cấp và số trận thắng thua ở từng game của bạn. Người đã đăng nhập xem được danh sách bạn bè và 20 trận gần nhất ở từng game của bạn: kết quả, vai bạn chơi và những người chơi cùng. Toàn bộ lịch sử đấu chỉ bạn xem được. Người bạn chặn, hoặc chặn bạn, không xem được lịch sử đấu. Chỉ bạn bè thấy lần online gần nhất. Email chỉ bạn và người quản trị thấy.`,
          }),
          (0, i.jsx)(`h2`, {
            className: `profile-panel-title`,
            children: `Dữ liệu được lưu ở đâu`,
          }),
          (0, i.jsx)(`p`, {
            children: `Máy chủ và cơ sở dữ liệu của Đấu Trí đặt tại Việt Nam (iNET). Trang web và kết nối đi qua mạng của Cloudflare, bản sao lưu nằm trên Cloudflare, thư gửi tới email xác thực đi qua Brevo (châu Âu), và biểu đồ nội bộ đọc số liệu qua Grafana Cloud. Vì vậy một phần dữ liệu của bạn được chuyển ra ngoài Việt Nam. Chúng tôi chỉ chuyển những gì cần để game chạy, qua kết nối được mã hoá.`,
          }),
          (0, i.jsx)(`h2`, { className: `profile-panel-title`, children: `Bảo mật` }),
          (0, i.jsx)(`p`, {
            children: `Mọi kết nối đều được mã hoá (HTTPS, WSS, và thoại qua WebRTC). Trong ứng dụng, phiên đăng nhập được lưu trong vùng bảo mật của máy (Keychain trên iPhone, Keystore trên Android). Cơ sở dữ liệu không mở ra Internet: chỉ máy chủ game truy cập được, công cụ biểu đồ chỉ có quyền đọc. Nếu dữ liệu bị lộ, chúng tôi báo cho cơ quan chức năng trong 72 giờ và báo cho những người bị ảnh hưởng.`,
          }),
          (0, i.jsx)(`h2`, { className: `profile-panel-title`, children: `Quyền của bạn` }),
          (0, i.jsx)(v, { lines: h }),
          (0, i.jsxs)(`p`, {
            children: [
              `Gửi yêu cầu qua `,
              (0, i.jsx)(y, {}),
              `, từ email gắn với tài khoản và kèm @username, để chúng tôi biết đúng là bạn. Chúng tôi trả lời và thực hiện trong vòng `,
              7,
              ` ngày.`,
            ],
          }),
          (0, i.jsx)(`h2`, { id: c, className: `profile-panel-title`, children: `Xoá tài khoản` }),
          (0, i.jsxs)(`p`, {
            children: [
              `Trên web: vào Hồ sơ, chọn Xoá tài khoản (/me/delete). Khi bạn xác nhận, tài khoản bị đăng xuất và xoá khỏi cơ sở dữ liệu local ngay lập tức.`,
            ],
          }),
          (0, i.jsxs)(`p`, {
            children: [
              `Cần hỗ trợ hoặc không đăng nhập được: liên hệ qua Facebook `,
              (0, i.jsx)(y, {}),
              ` kèm @username để được hỗ trợ.`,
            ],
          }),
          (0, i.jsx)(`p`, {
            children: `Không khôi phục được sau khi xoá; bạn vẫn chơi được như khách.`,
          }),
          (0, i.jsx)(`p`, { children: `Bị xoá vĩnh viễn:` }),
          (0, i.jsx)(v, { lines: g }),
          (0, i.jsx)(`p`, { children: `Được giữ lại:` }),
          (0, i.jsx)(v, { lines: _ }),
          (0, i.jsx)(`h2`, { className: `profile-panel-title`, children: `Trẻ em` }),
          (0, i.jsx)(`p`, {
            children: `Đấu Trí có chat và thoại với người chơi khác, nên không dành cho trẻ dưới 13 tuổi. Người từ 13 đến dưới 16 tuổi cần cha mẹ hoặc người giám hộ đồng ý trước khi tạo tài khoản. Nếu bạn biết một tài khoản của trẻ dưới 13 tuổi, hãy báo để chúng tôi xoá.`,
          }),
          (0, i.jsx)(`h2`, { className: `profile-panel-title`, children: `Thay đổi` }),
          (0, i.jsx)(`p`, {
            children: `Khi chính sách thay đổi, chúng tôi cập nhật trang này và ngày ở đầu trang. Thay đổi lớn sẽ được báo trên trang chủ.`,
          }),
          (0, i.jsx)(`h2`, { id: l, className: `profile-panel-title`, children: `Liên hệ` }),
          (0, i.jsx)(`p`, { children: o }),
          (0, i.jsxs)(`p`, { children: [`Facebook: `, (0, i.jsx)(y, {})] }),
        ],
      }),
    ],
  });
}
export { r as n, a as t };
