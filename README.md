# Retro Multiplayer Arcade

Nền tảng game đối kháng trực tuyến phong cách pixel/retro chạy hoàn chỉnh trên máy local (Frontend React + Phaser 3, Backend Express + Colyseus WebSocket + SQLite), dễ dàng mở rộng thêm trò chơi mới bất cứ lúc nào.

## Tính năng nổi bật

- **Chơi ngay hoặc có tài khoản**: Vào chơi ngay với chế độ khách (guest), đăng ký/đăng nhập bằng tên đăng nhập & mật khẩu, hoặc **Đăng nhập bằng Google (OAuth 2.0)**.
- **Ghép trận & Phòng chơi thời gian thực**: Tạo phòng riêng kèm mã phòng/link mời, tìm trận xếp hạng (Elo), đấu nhanh, hoặc chơi trực tiếp với **Bot AI**.
- **Hệ thống Hồ sơ & Mạng xã hội đầy đủ**:
  - Trang cá nhân (`/me`) và trang người chơi công khai (`/u/:username`).
  - Chỉnh sửa tên hiển thị, `@username`, tiểu sử, lưu & chuyển đổi nhanh các slot avatar.
  - Cài đặt quyền riêng tư (lịch sử đấu, bạn bè, lời mời kết bạn, trạng thái online, gợi ý kết bạn).
  - Quản lý mật khẩu, liên kết/hủy liên kết tài khoản Google, xoá tài khoản an toàn.
  - Kết bạn, thích/bỏ thích hồ sơ, chặn/bỏ chặn, báo cáo người chơi, chuỗi ngày chơi cùng.
  - Nhắn tin trực tiếp (DM) có trả lời/thu hồi, và **nhóm chat** (tạo nhóm, mời bạn bè, đổi tên, tắt thông báo, gửi lời mời vào phòng).
- **Bảng xếp hạng & Thử thách hằng ngày**: Theo dõi Elo, cấp độ (XP), thành tích hằng ngày và lịch sử trận đấu.
- **Tối ưu cả Desktop & Mobile**: Giao diện responsive mượt mà trên máy tính và điện thoại.
- **Khởi chạy 1 chạm trên Windows**: Chạy `start.bat` để tự động kiểm tra, cài thư viện, build frontend và mở trình duyệt — đóng cửa sổ hoặc terminal VS Code là tự động dừng sạch server.

## Cài đặt & Khởi chạy nhanh

### Yêu cầu
- [Node.js](https://nodejs.org/) v20 trở lên (sử dụng `node:sqlite` tích hợp sẵn).

### Cách 1: Chạy ngay bằng `start.bat` (Windows)
Nhấp đúp hoặc chạy trong terminal VS Code:
```powershell
.\start.bat
```
Server chạy trực tiếp tại foreground trên `http://127.0.0.1:2567`. Nhấn `Ctrl+C` hoặc đóng terminal để dừng hoàn toàn.

### Cách 2: Chạy thủ công bằng lệnh
```bash
cd dautri-clone
npm install
npm run build
npm start
```

### Chạy kiểm thử tự động
```bash
cd dautri-clone
npm test
```

## Cấu hình đăng nhập Google OAuth 2.0 (tuỳ chọn)

1. Sao chép file mẫu:
   ```bash
   cp dautri-clone/server/.env.example dautri-clone/server/.env
   ```
2. Điền `GOOGLE_CLIENT_ID` và `GOOGLE_CLIENT_SECRET` của bạn vào `dautri-clone/server/.env`.
3. Trong **Google Cloud Console → APIs & Services → Credentials**, thêm các **Authorized redirect URIs** sau:
   - `http://127.0.0.1:2567/auth/google/callback`
   - `http://localhost:2567/auth/google/callback`
4. Lưu ý: File `.env` đã nằm trong `.gitignore`, tuyệt đối không commit secret lên Git.

## Cấu trúc thư mục

```text
.
├── start.bat                  # Script khởi chạy nhanh trên Windows
├── dautri-clone/
│   ├── start.bat              # Script khởi chạy trong thư mục dự án
│   ├── package.json           # Scripts tổng (build / start / dev / test)
│   ├── shared/                # Schema & metadata trò chơi dùng chung
│   ├── client/                # Frontend React + Phaser 3 & tài nguyên local
│   └── server/                # Backend Express + Colyseus WebSocket + SQLite
└── .gitignore                 # Ẩn tools/, node_modules/, .env, SQLite, dist/
```

## Tác giả & Cộng đồng

Phát triển và duy trì bởi **Phùng Văn Cương**:
- Facebook: https://www.facebook.com/cuongphung1810
- Discord: https://discord.gg/JEKwGWtkf
- Ủng hộ (Tuỳ tâm):
  - **BIDV**: `8831569842` — `PHUNG VAN CUONG` (`BIDV - CN Đà Nẵng PGD Sơn Trà`)
  - **MB Bank**: `1018100050181` — `PHUNG VAN CUONG` (`Ngân hàng Quân Đội`)
