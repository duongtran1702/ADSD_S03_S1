# Thiết kế và kết quả kiểm chứng (S1)

## 1. Vì sao chọn việc này

Báo cáo tuần hiện tại chỉ hiển thị tổng số `Đã xong: 1` ở dòng 3 mà không cho biết cụ thể đầu việc nào đã hoàn thành và ai là người thực hiện. Việc bổ sung mục `Việc đã xong:` ở cuối báo cáo tuần giúp trưởng nhóm nắm được tiến độ thực tế ngay trong một lần chạy `node src/app.js 2026-12-11` mà vẫn giữ nguyên hoàn toàn các phần cũ, quy mô sửa nhỏ (chỉ 10 dòng thay đổi trong `src/report.js`) và dễ viết tiêu chí kiểm chứng tách bạch giữa bản gốc và bản cuối.

## 2. Các cách hiểu khác đã loại và lý do

1. **Chèn danh sách việc đã xong ngay dưới dòng `Đã xong: 1` (thay vì đặt ở cuối báo cáo):**
   - **Lý do loại:** `test/report.test.js` kiểm tra cố định `lines[3]` là `Quá hạn: 4`. Nếu chèn thêm dòng ở giữa, các chỉ số dòng phía sau bị đẩy xuống, làm vỡ test cũ và phá vỡ cấu trúc báo cáo hiện có.
2. **Chỉ in `- <tên việc>` mà không in người phụ trách và ngày hạn:**
   - **Lý do loại:** Thiếu thông tin ai đã hoàn thành và ngày hạn gốc là khi nào; ngoài ra `src/report.js` đã có sẵn hàm `line` định dạng `- <tên việc> · <người hoặc 'Chưa giao'> · <DD/MM>`, dùng lại giúp đồng nhất định dạng với mục `Sắp đến hạn (thứ Bảy – thứ Hai):` và tránh lặp mã.

## 3. Bảng kết quả chạy từng lệnh trên bản gốc và bản cuối

| Lệnh và mong đợi | Bản gốc | Bản cuối |
|---|---|---|
| `npm test` đạt 4/4 test cũ | Đạt | Đạt |
| `node src/app.js 2026-12-11 Nam` có `- Gửi báo cáo tuần · Nam · 09/12` | Đạt | Đạt |
| `node src/app.js 2026-12-11` giữ nguyên phần đầu (`Quá hạn: 4` và `- Chuẩn bị demo · Bình · 14/12`) | Đạt | Đạt |
| `node src/app.js 2026-12-11` có 2 dòng cuối `Việc đã xong:` và `- Duyệt giao diện · Hà · 07/12` | Chưa đạt | Đạt |
| `node src/app.js 2026-12-11` mục `Việc đã xong:` không liệt kê việc chưa xong | Chưa đạt | Đạt |
| `weeklyReport` với việc đã xong `owner: null` hiển thị `- Dọn kho · Chưa giao · 08/12` | Chưa đạt | Đạt |
