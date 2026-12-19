# BÁO CÁO PHÂN TÍCH & ĐẢO NGƯỢC HỆ THỐNG `https://dautri.com/`

Tài liệu này tổng hợp toàn bộ kết quả phân tích bằng chứng thực tế từ `morluto/rea` (v7.1.0), Chrome/Playwright runtime captures, REST API live probes và mã nguồn client đã giải mã của `https://dautri.com/`.

---

## 1. TỔNG QUAN KIẾN TRÚC & TECH STACK

- **Frontend SPA**:
  - **Framework**: React `19.x` + React DOM + TSX/JSX runtime, bundle hóa bằng Vite / Rolldown (`assets/index-CZ_B3WAM.js`).
  - **Game Rendering & Physics Engine**:
    - `phaser` (`assets/phaser.esm-CTbIuaw5.js` — Phaser 3): dùng cho **24/27 trò chơi** (`PhaserCanvas-Kxp5X29a.js`), kết hợp vật lý 2D (`bowling`, `pool`), đồ họa bàn cờ pixel-art/tilemap (`chess`, `co-tuong`, `caro`, `o-an-quan`, `co-ty-phu`, `khai-hoang`, `carcassonne`, `co-ca-ngua`, `domino`, `ma-soi`, `battleship`, `noi-tu`, `undercover`, `lo-to`, `bat-tran`), và bài 2D/3D (`uno`, `tien-len`, `poker`, `bai-bip`, `dao-chinh`, `meo-no`, `scoundrel`).
    - React DOM UI thuần: **3/27 trò chơi** (`ho-so-mat` / Hồ Sơ Mật, `loan-trieu` / Loạn Triều, `ve-doan` / Họa Thánh).
  - **WebAssembly / Audio**:
    - WebAudio synth kit (`synthKit-BOeSF1tX.js`, `baiBipSynth-CkLJPNEL.js`, `musicLoop-DlZhHqWx.js`) + 34 file âm thanh cục bộ (`.wav`, `.ogg`, `.mp3`).
    - RNNoise WebAssembly (`rnnoise-lVVwgm0Y.wasm`, `rnnoise_simd-BsE3sPy6.wasm`) cho lọc tạp âm thoại LiveKit trong phòng.
- **Networking & Realtime Multiplayer**:
  - `@colyseus/sdk` (`colyseusClient-W0DDQj7-.js`, giao thức Colyseus `0.18.x`: `JOIN_ROOM:10`, `JOIN_ERROR:11`, `LEAVE_ROOM:12`, `ROOM_DATA:13`, `ROOM_STATE:14`, `ROOM_STATE_PATCH:15`, `ROOM_DATA_SCHEMA:16`, `ROOM_DATA_BYTES:17`, `ROOM_INPUT_RELIABLE:19`, `ROOM_REQUEST:21`, `ROOM_RESPONSE:22`).
  - `@colyseus/schema` (`dist-BHXiPZMe.js`, Schema v5 `Reflection` + `Operation` codes).
  - Chọn endpoint tự động (`wo()`): trên `localhost` / IP LAN tự động trỏ về `${protocol}//${hostname}:2567`; khi chạy production từng trỏ `https://api.dautri.com` — **trong bản clone local toàn bộ được chuyển sang local origin / `:2567`**.
- **Voice & Bot-protection gốc (cần vô hiệu hóa / thay thế cục bộ)**:
  - Cloudflare Turnstile (`challenges.cloudflare.com/turnstile/v0/api.js`) ở luồng đăng nhập mật khẩu → **bỏ qua trên server local, không nạp script ngoài**.
  - OAuth ngoài (Google/Facebook/Apple/X/LinkedIn/TikTok) → **giữ luồng Guest + Tài khoản local (`username`/`password`/Avatar) qua `/auth/password/*` và `/api/account/*`**.
  - LiveKit cloud voice (`livekit-client` trong `useGameSession-BmMjMxGP.js`) → **tắt/fallback an toàn không gọi ra máy chủ ngoài**.

```mermaid
flowchart LR
  Browser["Client SPA (React 19 + Phaser 3)"]
  Browser -->|"HTTP REST (/api/*, /auth/*, /matchmake/*)"| API["Local Express + Auth Server (:2567)"]
  Browser -->|"WebSocket (Colyseus v0.18 + Schema v5)"| WS["Local Colyseus Game Server (:2567)"]
  WS --> Presence["PresenceRoom (presence): Chat Thế giới, DM, Nhóm, Mời phòng"]
  WS --> Matchmake["QuickPlayRoom (quick_play) & RankedQueueRoom (ranked_queue)"]
  WS --> Rooms["27 Authoritative Game Rooms (domino .. bat-tran)"]
  Rooms --> Engine["Shared Deterministic Rules, Bot AI & Physics"]
  API --> DB[("SQLite (node:sqlite) Local DB: Accounts, Elo, XP, History, Daily, Chat")]
  Rooms --> DB
```

---

## 2. GIAO DIỆN, MÀU SẮC, FONT & TÀI NGUYÊN ĐÃ TRÍCH XUẤT

### 2.1. Hệ thống Font chữ & Bảng màu (CSS Tokens trong `index-vrXbbeyK.css`)
- **Fonts cục bộ (`.woff2` + inline Vietnamese Unicode range base64)**:
  - `--font-body`: `"Dau Tri Sans", system-ui, sans-serif` (Chakra Petch)
  - `--font-text`: `"Dau Tri Text", system-ui, sans-serif` (Be Vietnam Pro)
  - `--font-mono`: `JetBrains Mono`
  - `--font-emoji`: `"Dau Tri Emoji"` (`dau-tri-emoji-Dt5mosis.woff2`)
- **Palette chính**:
  - Background nền tối: `#12151f`, Surface thẻ/sidebar: `#161b27`, `#161926`, `#1d2331`, `#1f2433`
  - Hover / Border: `#202736`, `#2c3446`, `#3d5268`, `#ffffff1a`
  - Văn bản chính: `#fdf5ea`, Văn bản phụ: `#9da3b8`, `#9aa3b5`, `#c9ccd8`, `#8a90a6`
  - Vàng điểm nhấn thương hiệu (`trí` / Active nav / Gold): `#e8b44c`, `#ffd166`, `#ffd24a`
  - Nút chính (`btn--primary` / CTA): `#6d5bd0` (hover `#7d6be0`), `#5865f2` (`--cta-bg` / `--brand-bg`)
  - Nút sáng (`btn--light`): chữ `#12151f` trên nền `#fdf5ea`
  - Trạng thái: thắng/sẵn sàng `#46a758`, cảnh báo `#f2867a` / `#ff5f57`, sự kiện `#e8b44c`, cập nhật `#6fd0c2`

### 2.2. Tuyến đường UI (Routes trong `index-CZ_B3WAM.js`)
- `/` (Trang chủ: tìm phòng bằng mã, phòng công khai Chờ / Đang diễn ra, tìm trận xếp hạng, lưới 27 game, cộng đồng)
- `/r/:code` (Link mời vào phòng trực tiếp)
- `/:gameSlug` & `/:gameSlug/:roomId` (Trang sảnh game & phòng chơi thời gian thực)
- `/top/:game` (Bảng xếp hạng Elo / XP / Kỷ lục Bát Trận)
- `/daily/:game?` (Thử thách hàng ngày: Scoundrel Daily & Bát Trận Daily)
- `/huong-dan/:game?` (Cẩm nang luật chơi tương tác cho các game)
- `/search`, `/friends`, `/u/:user`, `/account`, `/me`, `/me/showcase`, `/me/delete`, `/settings`, `/privacy`, `/terms`

### 2.3. Thống kê Tài nguyên Tĩnh đã Mirror (`scratch/dautri_mirror`)
Tổng cộng **1.346 tệp** đã được tải nguyên vẹn (`Failed: 0`), trong đó thư mục `assets/` chứa **1.318 tệp**:
- **`.webp` (984 tệp)**: toàn bộ sprite pixel-art bàn cờ, quân cờ, bài tây, bài Mèo Nổ, Ma Sói, Hồ Sơ Mật, vật phẩm, icon 27 game, khung avatar, biểu cảm.
- **`.svg` (32 tệp `assets/` + `favicon.svg`)**: icon nhân vật/vật phẩm/phòng Hồ Sơ Mật & avatar preset.
- **`.woff2` (18 tệp)**: bộ font Chakra Petch, Be Vietnam Pro, JetBrains Mono, Dau Tri Emoji.
- **`.wav` (32 tệp), `.ogg` (1 tệp), `.mp3` (1 tệp)**: toàn bộ âm thanh lá bài, xúc xắc, chip cược, bi-a va chạm/vào lỗ, bowling đổ pin, lật lượt, viết chữ.
- **`.wasm` (2 tệp)**: `rnnoise-lVVwgm0Y.wasm`, `rnnoise_simd-BsE3sPy6.wasm`.
- **`.js` (179 tệp) & `.css` (68 tệp)**: 27 chunk màn hình game (`Screen-*.js`), Engine/Guide chunks, stylesheets từng game/trang.

---

## 3. DANH MỤC ĐẦY ĐỦ 27 TRÒ CHƠI & THÔNG SỐ GIAO THỨC

| # | `gameId` | Tên tiếng Việt | Route | Thể loại | Số người | Ranked / QuickPlay | Daily | Engine | Quy tắc mặc định (`defaultRules`) |
|---|---|---|---|---|---:|---|---|---|---|
| 1 | `domino` | Domino | `/domino` | `board` | 2–4 | ❌ / ❌ | ❌ | Phaser | `{"turnSeconds":30,"targetScore":100}` |
| 2 | `uno` | Elementia | `/uno` | `cards` | 1–6 | ❌ / ❌ | ❌ | Phaser | `{"turnSeconds":30,"targetScore":200,"stacking":true,"noActionFinish":true}` |
| 3 | `bowling` | Bowling | `/bowling` | `other` | 1–4 | ✅ / ✅ | ❌ | Phaser | `{"frames":5,"turnSeconds":30}` |
| 4 | `caro` | Cờ Caro | `/caro` | `board` | 2–2 | ✅ / ✅ | ❌ | Phaser | `{"boardSize":15,"winLength":5,"turnSeconds":30,"blockBothEnds":false,"swap1":false}` |
| 5 | `chess` | Cờ vua | `/co-vua` | `board` | 2–2 | ✅ / ✅ | ❌ | Phaser | `{"minutes":10}` |
| 6 | `co-tuong` | Cờ tướng | `/co-tuong` | `board` | 2–2 | ✅ / ✅ | ❌ | Phaser | `{"minutes":15}` |
| 7 | `pool` | Bi-a lỗ | `/bi-a` | `other` | 2–2 | ❌ / ❌ | ❌ | Phaser | `{"turnSeconds":45,"aimGuide":true}` |
| 8 | `o-an-quan` | Ô ăn quan | `/o-an-quan` | `other` | 2–2 | ❌ / ❌ | ❌ | Phaser | `{"turnSeconds":45,"quanNon":true,"quanValue":10}` |
| 9 | `ma-soi` | Ma Sói | `/ma-soi` | `board` | 5–14 | ❌ / ❌ | ❌ | Phaser | `autoRoles:true, discuss:120s, vote:45s, night:30s, 16 vai trò` |
| 10 | `co-ty-phu` | Cờ Tỷ Phú | `/co-ty-phu` | `board` | 1–6 | ❌ / ❌ | ❌ | Phaser | `turn:30s, endMode:"time"(30m), startingCash:1500, auctions/trades:true` |
| 11 | `khai-hoang` | Khai Hoang | `/khai-hoang` | `board` | 1–4 | ❌ / ❌ | ❌ | Phaser | `{"turnSeconds":60,"victoryPoints":10,"look":"classic"}` |
| 12 | `bai-bip` | Bài bịp | `/bai-bip` | `cards` | 2–4 | ❌ / ❌ | ❌ | Phaser | `{"turnSeconds":30}` |
| 13 | `tien-len` | Tiến lên | `/tien-len` | `cards` | 2–4 | ❌ / ❌ | ❌ | Phaser | `{"turnSeconds":20}` |
| 14 | `poker` | Poker | `/poker` | `cards` | 2–6 | ❌ / ❌ | ❌ | Phaser | `{"startingChips":1000,"blindHands":8,"turnSeconds":20}` |
| 15 | `dao-chinh` | Đảo Chính | `/dao-chinh` | `cards` | 1–6 | ❌ / ❌ | ❌ | Phaser | `{"turnSeconds":45,"reactSeconds":15}` |
| 16 | `scoundrel` | Scoundrel | `/scoundrel` | `cards` | 1–4 | ❌ / ❌ | ✅ | Phaser | `{}` (Đánh theo seed/run hoặc Daily) |
| 17 | `battleship` | Bắn Tàu | `/ban-tau` | `board` | 2–2 | ✅ / ✅ | ❌ | Phaser | `{"gridSize":10,"shootAgainOnHit":true,"allowTouching":false,"turnSeconds":30}` |
| 18 | `noi-tu` | Nối Từ | `/noi-tu` | `other` | 2–12 | ❌ / ❌ | ❌ | Phaser | `{"language":"vi","enLinkLetters":1,"turnSeconds":15,"speedUp":true,"lives":2,"seats":6,"blockDeadEnds":false}` |
| 19 | `carcassonne` | Lãnh Địa | `/lanh-dia` | `board` | 1–5 | ❌ / ❌ | ❌ | Phaser | `{"turnSeconds":60,"farmers":true}` |
| 20 | `undercover` | Gián điệp | `/gian-diep` | `other` | 3–12 | ❌ / ❌ | ❌ | Phaser | `{"theme":"random","autoRoles":true,"undercoverCount":1,"mrWhiteCount":0,"clueSeconds":20,"discussSeconds":45,"voteSeconds":20}` |
| 21 | `co-ca-ngua` | Cờ Cá Ngựa | `/co-ca-ngua` | `board` | 2–4 | ❌ / ❌ | ❌ | Phaser | `{"ruleset":"classic","diceCount":2}` |
| 22 | `meo-no` | Mèo Nổ | `/meo-no` | `cards` | 2–5 | ❌ / ❌ | ❌ | Phaser | `{"expansion":false}` |
| 23 | `ho-so-mat` | Hồ Sơ Mật | `/ho-so-mat` | `other` | 1–6 | ❌ / ❌ | ❌ | React | `{"turnSeconds":45}` |
| 24 | `loan-trieu` | Loạn Triều | `/loan-trieu` | `board` | 1–7 | ❌ / ❌ | ❌ | React | `{"turnSeconds":45,"mode":"full"}` |
| 25 | `ve-doan` | Họa Thánh | `/ve-doan` | `other` | 2–12 | ❌ / ❌ | ❌ | React | `{"rounds":2,"drawSeconds":80,"hints":true}` |
| 26 | `lo-to` | Lô Tô | `/lo-to` | `other` | 1–12 | ❌ / ❌ | ❌ | Phaser | `{"charms":true}` |
| 27 | `bat-tran` | Bát Trận | `/bat-tran` | `other` | 1–4 | ❌ / ❌ | ✅ | Phaser | `{"duration":180,"aimLeader":false,"comboAttack":false,"gold":true}` |

*(Lưu ý: Trên bản gốc `dautri.com`, `/api/announcement` trả `gamesHidden: ["lo-to"]` và `tien-len`/`poker` không có `seo` block nên HTML prerender liệt kê 24 game. Trong bản clone local toàn bộ 27 game được mở khóa, hiển thị và chơi trọn vẹn).*

---

## 4. GIAO THỨC MẠNG, REST API & COLYSEUS WEBSOCKET

### 4.1. REST API Endpoints (`https://api.dautri.com` → Local `:2567`)
- **Hệ thống & Phòng chơi**:
  - `GET /api/announcement` → `{ message, announcementId, maintenance, gamesOff: [], gamesHidden: [] }`
  - `GET /api/online` → `{ online, idle, ingame }`
  - `GET /api/rooms?game=...` → `{ rooms: [...], privateRooms: [...] }`
  - `GET /api/rooms/live?game=...&me=...` → `{ rooms: [...] }`
  - `GET /api/rooms/:id?via=...` → `{ gameId, roomId, status, playerCount, capacity }` (hoặc `404` nếu không tồn tại)
  - `GET /api/app-version`, `GET /api/push/web-key`, `PUT|DELETE /api/push/device`
- **Tài khoản & Xác thực Local (`/auth/*` & `/api/account/*`)**:
  - `GET /auth/userdata` (lấy user từ Bearer token)
  - `POST /auth/password/sign-in`, `POST /auth/password/register`, `GET /auth/password/username/:name`, `POST /auth/password/forgot`, `POST /auth/password/reset`, `POST /auth/password/confirm-email`
  - `GET /api/account/standing`, `GET /api/account/identities`, `DELETE /api/account/identities/:p`, `PATCH /api/account/profile`, `GET|PUT|DELETE /api/account/avatars*`, `GET|PUT|DELETE /api/account/password`, `PUT /api/account/showcases/:key`, `DELETE /api/account/profile-notice`, `DELETE /api/account/warning`, `GET /api/account/providers`, `GET /api/account/username/:name`
- **Cộng đồng, Bạn bè, Bảng xếp hạng & Daily**:
  - `GET /api/notices`, `POST /api/notices/read`
  - `GET /api/leaderboard/:game`, `GET /api/leaderboards`, `GET /api/leaderboard/:game/levels`
  - `GET /api/players/:username` (kèm `?ratings` cho lịch sử Elo)
  - `GET /api/player-search?q=...&page=...`, `GET /api/friend-suggestions`
  - `GET|POST|DELETE /api/friends*`, `/api/groups*`, `/api/messages*`
  - `GET /api/daily/streak`, `GET /api/scoundrel/daily`, `GET /api/bat-tran/daily`, `GET /api/bat-tran/bests`, `GET /api/bat-tran/bests/:username`

### 4.2. Colyseus Rooms & Control Messages
1. **Presence (`presence`)**:
   - Client gửi: `global:send`, `global:report`, `presence:list`, `presence:invite`, `presence:accepting`, `presence:decline`.
   - Server gửi: `global:history`, `global:lines`, `global:removed`, `global:rooms`, `global:refused`, `global:rao-done`, `global:reported`, `presence:friends`, `presence:groups`, `presence:group-message`, `presence:message`, `presence:chat-lock`, `presence:chat-mates`, `presence:list`, `presence:invited`, `presence:answer`, `level:result`.
2. **Matchmaking (`quick_play` & `ranked_queue`)**:
   - `ranked_queue`: Server gửi `queue:status`, `queue:matched` (`{ opponent, reservation }`). Server clone bổ sung ghép 2 người chơi thật hoặc tùy chọn Bot khi hàng chờ đơn lẻ để test trên 1 máy.
   - `quick_play`: Server gửi `queue:status`, `quick:offer` (`{ players, capacity }`), nhận `quick:answer` (`{ accept }`), trả `quick:found` / `quick:matched` / `quick:offer-gone`.
3. **Cấu trúc chung của 27 Game Rooms (`colyseus_schemas_raw.js`)**:
   - Player Base (`Z()`): `seat`, `name`, `ready`, `avatar`, `connected`, `awayWait`, `idleWarned`, `left`, `rating`, `rated`, `level`, `username`.
   - Room Base (`Q()`): `players`, `ownerSessionId`, `status` (`waiting` | `playing` | `ended`), `matchStartedAt`, `art`, `ranked`, `unrated`, `isPublic`, `accountsOnly`, `hostStartLeft`, `spectators`, `spectating`, `hostIdleLeft`, `platform` (`KickVoteState`, `seatCount`, `openedAt`, `spectatorVoice`).
   - Điều khiển phòng: `room:ready`, `room:start`, `room:art`, `room:kick`, `room:pass-host`, `room:visibility`, `room:accounts-only`, `room:sign-in`, `room:here`, `room:kick-vote`, `room:kick-ballot`, `room:spectators`, `room:spectator-voice`, `room:select`, `room:chat:send` (nội dung `room:chat:history`, `room:chat:message`, `room:chat:channel`, `room:chat:error`, `room:chat:refused`), `room:last-match`, `ranked:result`, `ranked:cancelled`.
   - Luồng hành động game: Client gửi **`game:action`** `{ type: ..., ...payload }` (bao gồm `{ type: "REQUEST_PRIVATE" }` khi mount/reconnect); nếu sai luật server gửi **`game:rejected`** `{ reason }`.

### 4.3. Kênh dữ liệu bí mật (`onMessage` riêng theo từng game)
- `domino:hand`, `uno:hand` (+ `uno:select`), `poker:hand`, `tien-len:hand`, `bai-bip:hand`, `dao-chinh:hand`, `khai-hoang:hand`, `meo-no:private`, `loan-trieu:private`, `ma_soi:private`, `ho-so-mat:private`, `undercover:private`, `lo-to:private` (+ `lo-to:call`), `ve-doan:private` (+ `ve-doan:draw`, `ve-doan:close`), `battleship:fleet`, `scoundrel:run`, `bat-tran:tray`, `carcassonne:ping`, `pool:aim`.

---

## 5. RẠCH RÒI CLIENT-OBSERVED VS SERVER-SIDE RECONSTRUCTED LOGIC

### 5.1. Phần đọc được trực tiếp 100% từ Client
1. Toàn bộ UI React + Phaser Scenes, âm thanh, sprite/SVG, hoạt ảnh 3D xúc xắc/lá bài, bảng điều khiển cài đặt phòng, nút `ADD_BOT` có sẵn ở một số game (`uno`, `co-ty-phu`, `khai-hoang`, `carcassonne`, `dao-chinh`, `ho-so-mat`, `loan-trieu`, `lo-to`).
2. Toàn bộ cấu trúc Schema Colyseus (`77` Schema classes trong `dist-BHXiPZMe.js`), định dạng chuỗi `game:action`, tên thông điệp riêng, cấu trúc JSON `stepEvents` / `board` / `history` mà client đọc.
3. Một số hàm validate/render/solver nhúng sẵn ở client (bộ bài Tây, quy tắc Bát Trận `Jv`..`ey`, suy luận Hồ Sơ Mật `sv`, bản đồ 40 ô Cờ Tỷ Phú Việt Nam, bảng quân Cờ Tướng/Cờ Vua, vật lý nội suy Bowling & Bi-a).

### 5.2. Phần Server-Side cần tự tái tạo hành vi chuẩn xác (Authoritative Server)
Vì server gốc của `dautri.com` không lộ mã nguồn qua HTTP, toàn bộ logic xác thực và tính toán phía server phải được **xây dựng lại hoàn chỉnh** trên `./dautri-clone/server` sao cho khớp 100% với Schema & kỳ vọng của từng `Screen-*.js`:
1. **Xác thực nước đi & Luật chơi đầy đủ cho 27 game**:
   - *Cờ vua*: di chuyển hợp lệ mọi quân, chiếu/chiếu hết/hòa Pat/thiếu lực, nhập thành (O-O/O-O-O), bắt tốt qua đường, phong cấp, đồng hồ đếm ngược 2 bên.
   - *Cờ tướng*: đi quân chuẩn (tốt qua sông, tượng không qua sông/cản mắt tượng, mã cản chân, pháo ăn cách quân, xe), cấm lộ mặt tướng, chiếu bí / hết nước đi, đồng hồ 2 bên.
   - *Cờ Caro*: 15×15 (tùy biến kích thước), đủ 5 liên tiếp, tùy chọn chặn 2 đầu (`blockBothEnds`) và `swap1` (`CHOOSE_SIDE`), đồng hồ lượt.
   - *Bắn Tàu*: validate xếp 5 tàu không chồng/chạm (khi `allowTouching=false`), bắn tọa độ, bắn tiếp khi trúng (`shootAgainOnHit`), báo chìm tàu, gửi `battleship:fleet`.
   - *Bowling*: mô phỏng quỹ đạo ném (`THROW` position, angle/spin, power) qua 5/10 frames, va chạm 10 pin thực tế, tính điểm Strike / Spare / Open chuẩn Bowling, đồng bộ trạng thái pin & điểm từng frame.
   - *Bi-a lỗ (Pool 8-ball)*: mô phỏng vật lý 2D đàn hồi 16 bi trên bàn 6 lỗ, va chạm băng & bi, gài bi cái khi phạm lỗi (`place`), phân loại bi trơn/sọc, 8-ball thắng/thua.
   - *Ô ăn quan*: rải dân/quan theo 2 chiều, ăn quân liên hoàn, hết dân rải lại (mượn dân), tùy chọn `quanNon` & `quanValue`.
   - *Nhóm Bài (Tiến lên Miền Nam, Poker Texas Hold'em, Elementia/UNO, Bài bịp, Mèo Nổ, Đảo Chính, Loạn Triều, Scoundrel)*: chia bài bí mật qua kênh private từng người chơi, kiểm tra chặt heo/hàng/đôi thông/cùng chất/cắt dây/chặt nổ, pot/all-in/side-pot/đọ tay bài Poker, thẻ chức năng & cơ chế reaction (`NOPE`, `CHALLENGE`, `BLOCK`, `CALL_LIAR`).
   - *Nhóm Chiến thuật / Suy luận / Xã hội (Cờ Tỷ Phú, Khai Hoang/Catan, Lãnh Địa/Carcassonne, Cờ Cá Ngựa, Domino, Ma Sói, Hồ Sơ Mật, Nối Từ, Gián Điệp, Họa Thánh, Lô Tô, Bát Trận)*: quản lý chia vai bí mật, từ điển tiếng Việt/tiếng Anh Nối Từ (`vi`/`en`), bộ đề Gián Điệp & Họa Thánh, máy tung xúc xắc & quay số Lô Tô/Charm, tính điểm chuỗi & đá rơi Bát Trận, bộ sinh seed Daily theo ngày.
2. **Elo, Cấp độ XP & Bảng xếp hạng SQLite**:
   - Cập nhật Elo (công thức chuẩn K=32 cho các game `ranked`: `bowling`, `caro`, `chess`, `co-tuong`, `battleship`), cộng XP lên Level (`Hn(t) = 300 + 150*(t-1) + 15*(t-1)^2`), lưu lịch sử trận & bảng xếp hạng vào SQLite (`node:sqlite`), kèm seed dữ liệu mẫu phong phú.
3. **Bot AI / Solo Fallback**:
   - Hỗ trợ `ADD_BOT` trực tiếp cho các game có nút sẵn và bổ sung API/nút "Chơi với Bot" / tự động ghép Bot tùy chọn ở các game 2 người & phòng tìm trận (`quick_play`, `ranked_queue`) khi người dùng test 1 mình trên localhost.
