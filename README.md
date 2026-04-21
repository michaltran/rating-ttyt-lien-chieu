# Hệ thống chấm sao nhân viên y tế — TTYT Khu vực Liên Chiểu

Demo web app cho phép người dân chấm sao đánh giá nhân viên y tế sau khi khám/dịch vụ, phục vụ công tác thi đua hàng tháng.

**Đối tượng**: Bác sĩ · Điều dưỡng · Dược sĩ · Hành chính (4 nhóm, 429 nhân viên, 32 khoa/phòng)
**Nền tảng**: Web responsive (mobile + PC), truy cập qua QR code, link Zalo/SMS hoặc trình duyệt
**Stack demo**: HTML + Tailwind CDN + Chart.js + Vercel Serverless (Node 18)

---

## 📂 Cấu trúc project

```
├── public/
│   ├── index.html       # Giao diện người dân chấm sao (mobile-first)
│   ├── dashboard.html   # Dashboard lãnh đạo — KPI, BXH, phản hồi realtime
│   └── staff.json       # Danh sách 429 NV đã chuẩn hóa từ file Excel gốc
├── api/
│   └── ratings.js       # Serverless endpoint nhận đánh giá (POST /api/ratings)
├── vercel.json          # Cấu hình Vercel (routes, headers)
├── package.json
└── .gitignore
```

---

## 🚀 Hướng dẫn Deploy lên GitHub + Vercel

### Bước 1 — Tạo repo trên GitHub

1. Đăng nhập [github.com](https://github.com), click **New repository**
2. Đặt tên, ví dụ: `ttyt-lien-chieu-rating`
3. Chọn **Private** (khuyến nghị cho demo nội bộ) hoặc **Public**
4. **KHÔNG** tick "Add a README" (vì ta đã có sẵn)
5. Click **Create repository**

### Bước 2 — Push code lên GitHub

Mở terminal tại thư mục project (đã giải nén):

```bash
cd ttyt-lien-chieu-rating

# Khởi tạo Git
git init
git add .
git commit -m "Initial commit: demo chấm sao NV y tế"

# Kết nối với repo GitHub (đổi URL thành của bạn)
git branch -M main
git remote add origin https://github.com/<TÊN-USERNAME>/ttyt-lien-chieu-rating.git
git push -u origin main
```

> 💡 Nếu lần đầu dùng Git, cần cài [Git](https://git-scm.com/downloads) trước. Trên Windows dùng **Git Bash** hoặc **GitHub Desktop** (kéo thả, không cần dòng lệnh).

### Bước 3 — Deploy lên Vercel (5 phút, không cần thẻ tín dụng)

1. Vào [vercel.com](https://vercel.com), click **Sign Up** và chọn **Continue with GitHub**
2. Chấp thuận cho Vercel truy cập GitHub
3. Ở Vercel Dashboard, click **Add New... → Project**
4. Chọn repo `ttyt-lien-chieu-rating` vừa push → **Import**
5. Giữ nguyên tất cả cài đặt mặc định (Vercel tự nhận ra cấu hình từ `vercel.json`)
6. Click **Deploy**

Sau khoảng 30–60 giây, Vercel sẽ cung cấp URL dạng:
```
https://ttyt-lien-chieu-rating.vercel.app
```

Truy cập URL đó — **đây là bản QA/staging** mà bạn có thể gửi lãnh đạo để test. Mỗi lần bạn `git push`, Vercel tự động redeploy trong 30 giây.

### Bước 4 — Preview deployment cho từng pull request (tùy chọn)

Bất kỳ branch/PR nào bạn push lên GitHub, Vercel sẽ tự tạo một **preview URL** riêng để test trước khi merge. Rất hữu ích khi demo tính năng mới với lãnh đạo mà không ảnh hưởng bản chính.

---

## 📱 Cách test trên điện thoại

1. Mở URL Vercel trên điện thoại: `https://<tên-project>.vercel.app`
2. Click nút chia sẻ → **Add to Home Screen** (iOS) hoặc **Install app** (Android Chrome)
3. Biểu tượng sẽ xuất hiện như một app thật, mở toàn màn hình

### Sinh QR code cho mỗi khoa

Để dán QR tại quầy tiếp đón từng khoa, bạn có thể dùng URL có sẵn filter:
```
https://<tên-project>.vercel.app/?dept=D10   # ví dụ: Khoa Nội
```
(Tính năng này cần code thêm — tôi có thể hỗ trợ nếu bạn cần.)

Generate QR miễn phí tại [qr-code-generator.com](https://www.qr-code-generator.com/) — dán URL vào, tải PNG về in.

---

## 🔧 Chạy local để dev

```bash
# Cách 1: với Node.js
npx serve public

# Cách 2: với Python
cd public && python3 -m http.server 8000
```

Mở trình duyệt tại `http://localhost:3000` (serve) hoặc `http://localhost:8000` (python).

Lưu ý: API `/api/ratings` chỉ hoạt động khi deploy trên Vercel (hoặc dùng `vercel dev`). Khi chạy local bằng `serve`, đánh giá sẽ fallback vào `localStorage` (vẫn hiển thị trên dashboard tab "Phản hồi mới nhất").

---

## 🔐 Chuyển sang Production — To-do list

Bản hiện tại là **demo prototype**. Khi lãnh đạo duyệt và muốn dùng thật, cần bổ sung:

**Hạ tầng dữ liệu**
- Thay `staff.json` bằng kết nối DB (Supabase Postgres — miễn phí 500MB, hoặc PlanetScale)
- Tạo bảng `ratings` lưu phiếu đánh giá thật
- Tạo bảng `audit_log` để log truy vết mọi hành động

**Chống gian lận & bảo mật**
- Gắn phiếu đánh giá với **mã khám** xuất từ HIS — mỗi lượt khám chỉ chấm được 1 lần cho mỗi NV đã tiếp xúc
- Rate limit theo IP (Upstash Redis — miễn phí 10k request/ngày)
- Verify OTP qua SĐT đã đăng ký BHYT khi phiếu có điểm bất thường (toàn 1 sao hoặc spam)
- JWT token cho khu vực admin

**Quản trị**
- Màn hình trưởng khoa: duyệt bình luận nhạy cảm, ẩn phiếu không hợp lệ
- Màn hình NV tự xem phản hồi cá nhân
- Xuất báo cáo Excel/PDF theo quy chế thi đua (tháng/quý/năm)

**Tích hợp**
- SSO với hệ thống HIS hiện có
- Webhook gửi cảnh báo vào Zalo/Email cho BGĐ khi có phiếu rất tệ
- Tự sinh QR cá nhân hóa theo phiên khám

---

## 📞 Hỗ trợ

Mọi câu hỏi về deploy hoặc mở rộng, liên hệ team kỹ thuật.

**Tài liệu nhanh**:
- [Vercel Docs](https://vercel.com/docs)
- [GitHub Guides](https://docs.github.com/en/get-started)
- [Supabase Quickstart](https://supabase.com/docs/guides/getting-started) (khi cần DB thật)
