ĐÊM HỘI TRĂNG RẰM — BỘ MÃ NGUỒN

1. Xem giao diện mẫu:
   - Mở index.html bằng trình duyệt.
   - Các tab, 7 loại đèn, ghi âm, nhạc, đăng ký mẫu, kỷ niệm và giao diện tạo ảnh đều hiển thị.
   - Khi mở trực tiếp bằng file://, chức năng tạo ảnh AI thật chưa hoạt động vì cần máy chủ.

2. Chức năng tạo ảnh AI thật:
   - Website dùng API phía máy chủ tại api/generate.js để giữ khóa bí mật ngoài trình duyệt.
   - Cần người quản lý website (giáo viên/phụ huynh/người lớn phụ trách) cấu hình OPENAI_API_KEY trong phần Environment Variables của dự án triển khai.
   - Không đưa khóa API vào index.html, không gửi khóa qua chat và không đưa khóa vào kho mã nguồn.
   - Dịch vụ API có thể phát sinh chi phí theo mức sử dụng; hãy để người lớn phụ trách kiểm tra và quản lý trước khi bật.
   - Triển khai trên Vercel với thư mục dự án này. Sau khi cấu hình biến môi trường và triển khai lại, nút “Tạo ảnh bằng AI” sẽ gọi API thật.

3. Những gì đã có:
   - 5 tab: Khám phá, Sáng tạo, Triển lãm, Kỷ niệm, Hồ sơ.
   - 7 loại đèn: ông sao, cá chép, kéo quân, bươm bướm, thỏ, giấy xếp, Hội An.
   - Danh sách Podcast 8 bản ghi âm đã được chuyển lên đầu trang Khám phá; có nút nghe, tạm dừng và thanh tua.
   - 8 bản ghi âm trong thư mục media.
   - Nhạc nền mẫu, nút bật/tắt, âm lượng mặc định 44% và lưu mức âm lượng trên thiết bị.
   - Khi phát ghi âm, nhạc nền sẽ dừng để tránh phát chồng.
   - Đăng ký mẫu chỉ lưu tên hiển thị/lớp trên trình duyệt; chưa phải tài khoản trực tuyến.
   - Ảnh tạo ra và kỷ niệm lưu trên trình duyệt hiện tại. Muốn chia sẻ giữa nhiều thiết bị cần thêm cơ sở dữ liệu và đăng nhập thật.
   - Chưa có video vì bộ tài liệu hiện tại chưa có tệp video tương ứng.

4. Xem trước:
   - preview-desktop.png là ảnh xem trước giao diện máy tính.
   - preview-mobile.png là ảnh xem trước giao diện điện thoại.
