# Quản lý công việc — Xây dựng & Cho thuê BĐS

Ứng dụng quản lý công việc đơn giản, chạy ngay trên trình duyệt (máy tính + điện thoại),
không cần cài đặt, không cần internet. Thiết kế cho công ty nhỏ làm xây dựng và cho thuê BĐS,
thay cho việc giao việc rải rác qua Zalo.

## Dùng thế nào

1. Mở file `index.html` bằng trình duyệt (Chrome, Safari, Cốc Cốc...).
   - Trên máy tính: nhấp đúp vào file.
   - Trên điện thoại: gửi file cho mình qua Zalo/email rồi mở, hoặc xem hướng dẫn "đưa lên web" bên dưới.
2. Bấm **+ Thêm việc** để tạo công việc: tên việc, công trình, người phụ trách, hạn, độ ưu tiên, ghi chú.
3. Tích ô vuông khi việc hoàn thành.

## Tính năng

- **Thống kê nhanh**: đang làm / trễ hạn / sắp đến hạn / đã xong.
- **Lọc theo** người phụ trách, công trình, trạng thái; **tìm kiếm** tự do.
- **Cảnh báo hạn**: việc trễ hạn tô đỏ, sắp đến hạn (trong 3 ngày) tô vàng.
- **Ưu tiên**: gấp (đỏ), bình thường (cam), thấp (xám) — tự sắp xếp việc gấp/sắp hết hạn lên trên.
- **Xuất/Nhập dữ liệu** (file JSON) để sao lưu hoặc chuyển sang máy khác.

## Lưu ý về dữ liệu

Hiện dữ liệu được lưu **trên chính trình duyệt của máy đang dùng** (không tự đồng bộ giữa nhiều người).
Phù hợp để một người (quản lý) theo dõi tổng, hoặc mỗi người tự quản việc của mình rồi báo cáo.

**Muốn cả 10 người cùng xem/sửa chung một danh sách theo thời gian thực?** Đó là bước tiếp theo —
cần đưa ứng dụng lên web có lưu trữ chung. Nhắn để được hỗ trợ dựng.

---

## 🎮 Game Cờ Caro (2 người chơi)

File `caro.html` — game cờ caro cho 2 người chơi chung một điện thoại (pass-and-play),
thắng khi có 5 quân liền nhau. Chọn cỡ bàn 9–19, có Đi lại / Ván mới / Xóa điểm và bảng điểm.

**Chơi online (bấm là chơi, không cần đăng nhập, gửi Zalo được):**

- https://raw.githack.com/thientk2016/kvmb-demo/claude/caro-game-mobile-a9hl98/caro.html
- Dự phòng: https://htmlpreview.github.io/?https://github.com/thientk2016/kvmb-demo/blob/claude/caro-game-mobile-a9hl98/caro.html

Hoặc mở file `caro.html` trực tiếp bằng trình duyệt để chơi offline.

---

## Rubik mầm non (học giải 2×2 và 3×3)

File `rubik/index.html` — dạy giải Rubik từ con số 0 cho người lớn và trẻ em, mở bằng trình duyệt là dùng.

- **Học**: 13 bài ngắn, khối 3D xoay từng nước. Học 2×2 trước (3 công thức), rồi tới 3×3.
- **Giải giúp**: tô màu khối thật vào app, app chỉ từng nước theo đúng cách trong bài học.
- **Tập, bấm giờ**: vuốt để xoay khối trên màn hình, hoặc bấm giờ khối thật; có kỷ lục từng người.

Tiến độ và kỷ lục lưu trên chính trình duyệt của máy đang dùng. Kiểm thử: `node rubik/test.js`.
