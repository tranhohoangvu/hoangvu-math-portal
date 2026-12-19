# ĐỀ XUẤT CẢI THIỆN & LỘ TRÌNH PHÁT TRIỂN (IMPROVEMENTS ROADMAP)
**Dự án**: Website Tuyển sinh & Cổng thông tin Toán THCS Trần Hoàng Vũ (Cô Hoa)  
**Địa điểm**: Số nhà 65, Thôn Tân An (Thôn 8 cũ), Xã Ea Kiết, Tỉnh Đắk Lắk

---

## 📌 CÁC HẠNG MỤC CÒN LẠI (CHƯA THỰC HIỆN)

- [ ] **Kênh nhận đăng ký tự động cho Form (Formspree / Webhook)**
  - *Mô tả*: Hiện `EnrollForm` lưu nháp vào `localStorage` và tạo mẫu tin nhắn để phụ huynh tự gửi qua Zalo. Sau này có thể tích hợp Formspree (hoặc webhook) để cô Hoa vẫn nhận được thông báo ngay cả khi phụ huynh bấm soạn tin xong nhưng quên bấm gửi Zalo.

- [ ] **Thay thế ảnh thực tế**
  - *Mô tả*: Khi có ảnh chụp thực tế lớp học, góc bàn học và cô Hoa tại Ea Kiết, thay thế dần các ảnh mẫu trong thư mục `public/images/` (nén sang `.webp` như hiện tại) để tạo cảm giác gần gũi và chân thực nhất.
