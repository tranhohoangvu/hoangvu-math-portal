# ĐỀ XUẤT CẢI THIỆN & LỘ TRÌNH PHÁT TRIỂN (IMPROVEMENTS ROADMAP)
**Dự án**: Website Tuyển sinh & Cổng thông tin Toán THCS Trần Hoàng Vũ (Cô Hoa)  
**Địa điểm**: Số nhà 65, Thôn Tân An (Thôn 8 cũ), Xã Ea Kiết, Tỉnh Đắk Lắk

---

## 📌 CÁC HẠNG MỤC CÒN LẠI (CHƯA THỰC HIỆN)

- [ ] **Kênh nhận đăng ký tự động cho Form (Formspree / Webhook)**
  - *Mô tả*: Hiện `EnrollForm` lưu nháp vào `localStorage` và tạo mẫu tin nhắn để phụ huynh tự gửi qua Zalo. Sau này có thể tích hợp Formspree (hoặc webhook) để cô Hoa vẫn nhận được thông báo ngay cả khi phụ huynh bấm soạn tin xong nhưng quên bấm gửi Zalo.

- [ ] **Thay thế ảnh thực tế**
  - *Mô tả*: Khi có ảnh chụp thực tế lớp học, góc bàn học và cô Hoa tại Ea Kiết, thay thế dần các ảnh mẫu trong thư mục `public/images/` (nén sang `.webp` như hiện tại) để tạo cảm giác gần gũi và chân thực nhất.

- [ ] **Sổ tay công thức Toán THCS trọng tâm (In / Lưu PDF)**
  - *Mô tả*: Thêm mục hoặc modal "Tài liệu miễn phí: Sổ tay công thức Lớp 6–9 & Vào 10" (7 hằng đẳng thức, hệ thức lượng, Vi-ét, công thức hình học) kèm nút In / Lưu PDF tận dụng `@media print`.

- [ ] **Xem nhanh chuyên đề từng khối lớp (Modal / Accordion)**
  - *Mô tả*: Bổ sung nút *"Xem các chuyên đề chính"* trên mỗi thẻ chương trình học để liệt kê 4–5 chuyên đề trọng tâm theo HK1, HK2 và ôn thi.

- [ ] **Nút "Chia sẻ cho phụ huynh khác"**
  - *Mô tả*: Thêm nút chia sẻ nhanh (dùng `navigator.share` trên điện thoại để gửi qua Zalo/Messenger, fallback copy link trên máy tính) để tăng truyền miệng tự nhiên.

- [ ] **SEO Local bằng Schema JSON-LD (`EducationalOrganization`)**
  - *Mô tả*: Nhúng `<script type="application/ld+json">` trong `__root.tsx` (tên trung tâm, cô Hồ Thị Hoa, SĐT, địa chỉ tại Ea Kiết, Đắk Lắk và tọa độ bản đồ) để tăng khả năng hiển thị khi phụ huynh tìm trên Google.

- [ ] **PWA nhẹ ("Thêm vào màn hình chính")**
  - *Mô tả*: Bổ sung `manifest.webmanifest` để học sinh có thể lưu website ra màn hình chính điện thoại như một ứng dụng nhỏ, tiện vào làm Mini-Quiz mỗi ngày.

- [ ] **Thông báo đợt tuyển sinh / sĩ số còn trống (cấu hình trong `site.ts`)**
  - *Mô tả*: Thêm một dòng trạng thái gọn ở khối Đăng ký (ví dụ: *"Đang nhận đăng ký · Giữ lớp nhỏ 5–8 em"*) chỉnh sửa nhanh qua `site.ts`.

