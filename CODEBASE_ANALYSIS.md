# PHÂN TÍCH CODEBASE — HOANGVU MATH PORTAL

**Tên gói (`package.json`)**: `toan-thcs-hoang-vu`  
**Dự án**: Cổng thông tin & Tuyển sinh Toán THCS — Trung tâm Bồi dưỡng Kiến thức Trần Hoàng Vũ (Cô Hồ Thị Hoa)  
**Địa điểm**: Số nhà 65, Thôn Tân An (Thôn 8 cũ), Xã Ea Kiết, Tỉnh Đắk Lắk  

---

## 1. TỔNG QUAN & TECH STACK

Ứng dụng là một landing page kết hợp cổng thông tin tuyển sinh và widget luyện Toán tương tác, được xây dựng theo kiến trúc **SSR / Full-stack React** trên nền **TanStack Start + Vite + Nitro**.

| Thành phần | Công nghệ / Phiên bản (`package.json`) | Vai trò |
| :--- | :--- | :--- |
| **Framework & Routing** | `@tanstack/react-start` (`^1.168.0`), `@tanstack/react-router` (`^1.170.0`) | File-based routing (`src/routes/`), SSR, quản lý `<head>` meta tags |
| **UI Library** | `react` (`^19.2.0`), `react-dom` (`^19.2.0`) | Render giao diện & tương tác client |
| **Build & Server** | `vite` (`^8.2.0`), `nitro` (`^3.0.260903-beta`), `@vitejs/plugin-react` (`^5.2.0`) | Đóng gói client/SSR và tạo server output `.output/` (`node-server`) |
| **Styling** | `tailwindcss` (`^4.3.0`), `@tailwindcss/vite`, `tw-animate-css` (`^1.3.4`) | Utility-first CSS, `@theme` design tokens, animations |
| **Component Helpers** | `@radix-ui/react-slot`, `class-variance-authority`, `clsx`, `tailwind-merge` | Biến thể component (`Button`) và ghép class an toàn (`cn`) |
| **Icons & Toast** | `lucide-react` (`^0.510.0`), `sonner` (`^2.0.7`) | Biểu tượng SVG và thông báo toast |
| **Ngôn ngữ & Chất lượng** | `typescript` (`^5.7.0`), `eslint` (`^9.20.0`), `prettier` (`^3.4.0`) | Strict type-checking (`strict: true`), lint, format |

### Scripts (`package.json`)
- `npm run dev` — Chạy Vite dev server
- `npm run build` — Build production (Client + SSR + Nitro)
- `npm run preview` — Xem trước bản build
- `npm run typecheck` — Kiểm tra TypeScript (`tsc --noEmit`)
- `npm run lint` — Chạy ESLint (`eslint .`)
- `npm run format` — Format code với Prettier

---

## 2. CẤU TRÚC THƯ MỤC

```text
hoangvu-math-portal/
├── public/
│   ├── favicon.svg              # Biểu tượng tab trình duyệt
│   ├── og.jpg                   # Ảnh chia sẻ mạng xã hội (Open Graph / Twitter)
│   └── images/
│       ├── classroom.webp       # Ảnh nền Hero (154 KB)
│       ├── co-hoa.webp          # Ảnh chân dung cô Hoa (101 KB)
│       ├── co-hoa-avatar.webp   # Thumbnail avatar cô Hoa (12.4 KB)
│       ├── chalkboard.webp      # Ảnh nền widget Mini-Quiz (88 KB)
│       ├── house.webp           # Ảnh nền mục Địa chỉ (342 KB)
│       └── zalo-qr.svg          # Mã QR Zalo tĩnh SVG (8.7 KB)
├── src/
│   ├── routes/
│   │   ├── __root.tsx           # RootDocument, meta SEO/OG, Google Fonts, Sonner Toaster
│   │   └── index.tsx            # Trang chủ (Hero, Why, Teacher, Programs, Testimonials, Enroll, Place)
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx       # Button với cva variants (navy, gold, cream, ghost, outline, ink)
│   │   │   ├── input.tsx        # Input chuẩn hóa focus ring gold
│   │   │   ├── label.tsx        # Label form
│   │   │   └── textarea.tsx     # Textarea form
│   │   ├── nav.tsx              # Header sticky + menu mobile trượt
│   │   ├── footer.tsx           # Footer thông tin liên hệ & điều hướng
│   │   ├── logo.tsx             # SVG Mark (hình học đường tròn + tam giác) & Logo
│   │   ├── today-problem.tsx    # Widget Mini-Quiz Toán tương tác theo khối lớp
│   │   ├── reveal.tsx           # Wrapper hiệu ứng xuất hiện khi cuộn trang (IntersectionObserver)
│   │   ├── enroll-form.tsx      # Form tạo tin nhắn đăng ký Zalo + QR Code + localStorage
│   │   └── floating-contact.tsx # Nút liên hệ nổi (FAB Desktop, Dock Mobile, Modal QR, Back-to-top)
│   ├── lib/
│   │   ├── site.ts              # Nguồn dữ liệu tập trung (SITE, TEACHER_INFO, PROGRAMS, FAQS, PROBLEMS...)
│   │   ├── utils.ts             # Hàm helper cn()
│   │   ├── error-component.tsx  # Error boundary mặc định cho router
│   │   └── not-found-component.tsx # Trang 404 mặc định
│   ├── router.tsx               # Khởi tạo TanStack Router
│   ├── routeTree.gen.ts         # Route tree tự sinh bởi TanStack Router
│   └── styles.css               # Tailwind v4 @theme tokens, custom animations, print styles
├── vite.config.ts               # Cấu hình Vite + Tailwind + TanStack Start + Nitro
├── tsconfig.json                # TypeScript strict mode, path alias @/* -> ./src/*
├── eslint.config.mjs            # Flat ESLint config (TS + React Hooks + Prettier)
├── IMPROVEMENTS.md              # Lộ trình & checklist cải tiến sản phẩm
└── .gitignore                   # Ignore node_modules, dist, .output, .nitro, .tanstack, .vercel...
```

---

## 3. KIẾN TRÚC & LUỒNG DỮ LIỆU

Ứng dụng hiện tại là **stateless ở phía server** (không dùng database hay API backend riêng); toàn bộ dữ liệu nội dung được quản lý tập trung tại `src/lib/site.ts` và tương tác diễn ra ở client:

1. **Routing & SSR (`src/router.tsx`, `src/routes/__root.tsx`, `src/routes/index.tsx`)**:
   - TanStack Start render SSR HTML từ `RootDocument` (`lang="vi"`), nạp CSS (`styles.css?url`) và font `Fraunces` từ Google Fonts.
   - Các lỗi route và URL không tồn tại được xử lý bởi `AppErrorComponent` và `NotFoundComponent`.
2. **Luồng Chọn Chương Trình → Đăng Ký (`src/routes/index.tsx` → `src/components/enroll-form.tsx`)**:
   - `Home` giữ state `selectedProgram`.
   - Khi người dùng bấm `"Đăng ký lớp này →"` trên bất kỳ thẻ nào trong `Programs`, `handleSelectProgram` cập nhật `selectedProgram` và cuộn mượt tới `#dang-ky`.
   - `EnrollForm` lắng nghe prop `selectedProgram` qua `useEffect` để tự động điền sẵn ô `Chương trình / Khối lớp`.
3. **Luồng Soạn Tin Đăng Ký (`src/components/enroll-form.tsx`)**:
   - Validate bắt buộc `student` và `phone`.
   - Gọi `composeMessage(draft)` từ `src/lib/site.ts` để ghép thành câu chào/đăng ký hoàn chỉnh gửi cô Hoa.
   - Lưu lịch sử bản nháp vào `localStorage` dưới key `"thv-enrollments"` (có `try/catch` tránh lỗi quota).
   - Hiển thị khối kết quả kèm nút **Sao chép tin nhắn**, **Mở Zalo gửi ngay** (`https://zalo.me/0914694426`), **Gọi trực tiếp** (`tel:+84914694426`) và **QR Zalo**.
4. **Luồng Mini-Quiz Toán (`src/components/today-problem.tsx`)**:
   - Hydration-safe: khởi tạo `index = 0` trên server, sau đó `useEffect` tính `getDailyProblemIndex()` theo ngày hiện tại để chọn bài toán trong ngày.
   - Lọc câu hỏi theo tab (`Tất cả`, `Lớp 6`, `Lớp 7`, `Lớp 8`, `Lớp 9`, `Vào 10`).
   - Cho phép nhập đáp án, chuẩn hóa chuỗi (`normalizeAnswer`: trim, lowercase, bỏ khoảng trắng, đổi `−` thành `-`) và so sánh với `acceptedAnswers` trước khi người dùng mở đáp án mẫu.

---

## 4. PHÂN TÍCH CHI TIẾT CÁC MODULE CHÍNH

### `src/lib/site.ts` — Single Source of Truth
- Tập trung toàn bộ thông tin liên hệ (`SITE`), hồ sơ giáo viên (`TEACHER_INFO`), 6 chương trình học kèm badge (`PROGRAMS`), ghi chú lịch học (`SCHEDULE_NOTE`), câu hỏi thường gặp (`FAQS`), ngân hàng 25 câu hỏi (`PROBLEMS`, 5 câu mỗi khối), mục tiêu & khung giờ học (`LEARNING_GOALS`, `TIME_PREFERENCES`), và 3 trích dẫn phụ huynh (`TESTIMONIALS`).
- **Điểm tốt**: Dễ cập nhật nội dung văn bản, số điện thoại, địa chỉ mà không phải sửa nhiều component.

### `src/routes/index.tsx` — Trang chủ
Chia thành các section rõ ràng theo mạch thuyết phục phụ huynh:
- `Hero`: Ảnh nền phòng học, ký hiệu toán học bay nhẹ, giới thiệu trung tâm và thẻ tóm tắt hồ sơ cô Hồ Thị Hoa.
- `GoldRibbon`: Dải marquee chạy chữ nhấn mạnh thông điệp cốt lõi.
- `Why`: 3 giá trị cốt lõi (Lớp nhỏ kèm sát, Bám sát chuẩn GDPT & thi vào 10, Lộ trình theo sức học).
- `Teacher` (`#co-giao`): Chân dung, 4 chỉ số nổi bật, triết lý giảng dạy, 3 phương pháp, 3 cam kết và nút gọi/Zalo trực tiếp.
- `Programs` (`#chuong-trinh`): 6 thẻ lộ trình (Lớp 6, 7, 8, 9, HSG, Luyện thi vào 10) với badge trạng thái và nút chọn lớp.
- `TodayProblem` (`#cau-hoi`): Widget luyện Toán tương tác.
- `Testimonials`: 3 phản hồi từ phụ huynh.
- `EnrollSection` (`#dang-ky`): FAQ dạng `<details>` + thông báo xếp lớp + `EnrollForm`.
- `Place` (`#lien-he`): Địa chỉ mới/cũ sau sáp nhập hành chính + iframe Google Maps nhúng trực tiếp (`SITE.mapsEmbed`).

### `src/components/floating-contact.tsx` — Điểm chạm liên hệ đa thiết bị
- **Desktop (`>= 768px`)**: Nút tròn FAB avatar cô Hoa ở góc dưới phải; bấm vào mở popup gồm nút Gọi, Nhắn Zalo, Sao chép SĐT (có `try/catch` clipboard), và mở Modal QR.
- **Mobile (`< 768px`)**: Thanh dock cố định đáy màn hình có `env(safe-area-inset-bottom)` gồm avatar mở QR, nút Gọi ngay và nút Nhắn Zalo.
- **Tiện ích**: Nút cuộn lên đầu trang (`scrollY > 300`), đóng menu khi click ra ngoài, đóng modal/menu khi nhấn phím `Escape`.

### `src/components/nav.tsx` & `src/components/footer.tsx`
- `Nav`: Header sticky `backdrop-blur-md`, link điều hướng mượt tới các anchor `#co-giao`, `#chuong-trinh`, `#lien-he`, `#dang-ky`. Menu mobile dùng `aria-hidden={!open}` và `invisible pointer-events-none` khi đóng để đảm bảo accessibility cho bàn phím.
- `Footer`: Hiển thị logo phiên bản `tone="cream"`, thông tin liên hệ, địa chỉ mới & cũ, và padding đáy `pb-24 sm:pb-4` để không bị thanh dock mobile che khuất nội dung cuối trang.

---

## 5. HỆ THỐNG THIẾT KẾ & STYLING (`src/styles.css`)

- **Bảng màu (`@theme`)**:
  - Xanh Navy chủ đạo: `--color-navy` (`#0e3b7a`), `--color-navy-deep` (`#081f45`), `--color-navy-mid` (`#164a96`).
  - Vàng Kim điểm nhấn: `--color-gold` (`#c4961a`), `--color-gold-soft` (`#e0b84a`).
  - Nền giấy ấm & mực: `--color-paper` (`#faf7f1`), `--color-cream` (`#f3ede0`), `--color-chalk` (`#e8e2d4`), `--color-ink` (`#1c1916`), `--color-ink-muted` (`#5c564c`).
- **Typography**: Dùng `Fraunces` (Google Fonts) cho cả `--font-serif`, `--font-sans` và `--font-display`, tạo cảm giác học thuật, trang trọng.
- **Hiệu ứng & Hỗ trợ trình duyệt**:
  - Có `@media (prefers-reduced-motion: reduce)` để tắt animation cho người dùng nhạy cảm chuyển động.
  - Có `@media print` ẩn các thành phần `.no-print` (nav, footer, floating contact).
  - Nạp `@import "tw-animate-css";` hỗ trợ các class `animate-in`, `fade-in`, `zoom-in-95`.

---

## 6. ĐÁNH GIÁ KỸ THUẬT & ĐỀ XUẤT TIẾP THEO

### Điểm mạnh
- Cấu trúc code gọn, tách bạch rõ dữ liệu (`site.ts`) và giao diện (`components/`, `routes/`).
- TypeScript `strict: true` pass hoàn toàn, ESLint sạch không còn warning, build Client + SSR + Nitro ổn định.
- Đầy đủ meta Open Graph / Twitter Card, semantic HTML (`aria-label`, `aria-live`, `role="dialog"`, `role="tablist"`), tối ưu ảnh `.webp` kèm `lazy`/`async`.

### Đã hoàn thiện thêm & Đề xuất tương lai
- [x] **Dọn `dependencies` thừa trong `package.json`**: Đã gỡ 32 gói không sử dụng từ template ban đầu (116 packages trong `node_modules`).
- [x] **QR Zalo tĩnh offline**: Đã lưu `public/images/zalo-qr.svg` (8.7 KB) và dùng trực tiếp trong `enroll-form.tsx`, `floating-contact.tsx`, không phụ thuộc `api.qrserver.com`.
- [x] **Dọn ảnh `.jpg` cũ chưa dùng**: Đã xóa các file `.jpg` gốc/thừa trong `public/images/` (giữ lại `og.jpg` và các bản `.webp`).
- [x] **Mở rộng ngân hàng câu hỏi & hiệu ứng cuộn trang**: Mở rộng lên 25 câu (5 câu/khối từ Lớp 6 đến Vào 10) và thêm `Reveal` (`IntersectionObserver`) cho các section trang chủ.
- [ ] **Kênh nhận đăng ký tự động (tùy chọn)**: Hiện `EnrollForm` lưu nháp vào `localStorage` và tạo tin nhắn để phụ huynh tự gửi qua Zalo. Nếu sau này muốn nhận đơn tự động kể cả khi phụ huynh quên bấm gửi Zalo, có thể tích hợp Formspree hoặc webhook.
