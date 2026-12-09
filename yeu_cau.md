## Mục tiêu

Thêm mục `Việc đã xong:` vào cuối báo cáo tuần (`weeklyReport`) để trưởng nhóm xem nhanh danh sách các việc đã hoàn thành trong tuần ngay trong cùng một bản báo cáo, không phải mở lại dữ liệu gốc.

## Bối cảnh

- Ứng dụng Todo hiện có 7 việc (`T1`–`T7`), trong đó `T4` (`Duyệt giao diện`, `Hà`, hạn `2026-12-07`, `done: true`) là việc đã xong.
- Báo cáo tuần hiện tại in số lượng `Đã xong: 1` ở dòng 3 nhưng chưa liệt kê cụ thể tên việc nào đã hoàn thành.
- `test/report.test.js` kiểm tra cố định các chỉ số dòng `lines[1]`, `lines[2]`, `lines[3]`, nên mọi phần bổ sung chỉ được đặt ở cuối báo cáo để không làm dịch vị trí các dòng cũ.
- Các dòng chi tiết việc trong `src/report.js` đang dùng chung định dạng `- <tên việc> · <tên người hoặc 'Chưa giao'> · <DD/MM>`.

## Ràng buộc

- Chỉ sửa tệp `src/report.js`; không sửa `src/app.js`, `src/filters.js`, `src/tasks.js`, `src/team.js`, `package.json`, và không sửa các tệp trong `test/`.
- Giữ nguyên toàn bộ các dòng cũ của `weeklyReport` (từ dòng tiêu đề đến hết mục `Sắp đến hạn (thứ Bảy – thứ Hai):`) và giữ nguyên hoàn toàn đầu ra của `personalReport`.
- Tổng số dòng thay đổi trong `src/` không vượt quá 40 dòng; tuân thủ CommonJS (`require`, `module.exports`), `const`/`let`, `===`, thụt lề 2 khoảng trắng, tên biến tiếng Anh.

## Tiêu chí hoàn thành

1. `npm test` chạy trong `todo-s1` đạt 4/4 test; `git status --short test/` không có thay đổi.
2. `node src/app.js 2026-12-11` giữ nguyên toàn bộ 12 dòng đầu giống `ban_luu.txt` (bao gồm `Quá hạn: 4` và `- Chuẩn bị demo · Bình · 14/12`).
3. `node src/app.js 2026-12-11` có 2 dòng cuối là:
   - `Việc đã xong:`
   - `- Duyệt giao diện · Hà · 07/12`
4. Mục `Việc đã xong:` chỉ liệt kê việc có `done === true`, không liệt kê việc chưa xong (ví dụ `Gửi báo cáo tuần` không xuất hiện sau dòng `Việc đã xong:`).
5. Nếu có việc đã xong mà `owner` là `null`, hiển thị `Chưa giao` ở vị trí tên người (ví dụ `- Dọn kho · Chưa giao · 08/12`).
6. Lệnh cũ `node src/app.js 2026-12-11 Nam` vẫn in `- Gửi báo cáo tuần · Nam · 09/12` như trước.
