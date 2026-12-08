# Nhật ký giao việc: màn hình việc theo trạng thái

Kiểm tra ban đầu với npm test: tests 14, pass 4, fail 10. Các lần chạy npm test dùng NODE_OPTIONS=--test-isolation=none để tránh lỗi spawn EPERM. Codex thực hiện A–C từ một yêu cầu của người dùng. Các mục Lượt ghi chỉ dẫn áp dụng lần lượt từ đề bài.

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `a657a65` | Auto (Codex) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff mã chỉ thay thân filterByStatus. Ba test A qua; kiểm thêm bằng Node với trạng thái có khoảng trắng, null, số và done kiểu chuỗi hoặc số. |
| 2 | B | `dc937af` | Auto (Codex) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff mã chỉ thay thân countOverdueByAssignee. Hai test B qua; kiểm thêm tại 23:59 và 00:30 ở Asia/Ho_Chi_Minh và America/Los_Angeles, có tên __proto__ và now sai kiểu. |
| 3 | C | `375f95e` | Auto (Codex) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff mã chỉ thay thân renameTask. Ba test C qua; kiểm thêm tiêu đề 60 và 61 ký tự, sai kiểu, toàn khoảng trắng và danh sách đóng băng. |
| - | D | `eb1102d` | Không dùng agent (theo xác nhận của người làm cho lượt làm lại) | - | tests 14, pass 14, fail 0 | Giữ | Người làm xác nhận đã tự viết và tự chạy test. Khi kiểm tra trước lúc đẩy, cả 14 test qua. Nội dung src/tabs.js trùng bản từng có hỗ trợ của Codex được lưu cục bộ. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Sửa src/filters.js. Lọc theo all, active, done sau khi bỏ khoảng trắng và chuyển về chữ thường. Chỉ done === true là đã xong. Trạng thái không nhận diện được, thiếu hoặc sai kiểu trả toàn bộ việc. Giữ thứ tự, trả mảng mới và giữ dữ liệu gốc.

### Lượt 2

Sửa src/report.js. Đếm việc chưa xong có hạn YYYY-MM-DD trước ngày địa phương của now. Chỉ done === true là đã xong. Bỏ hạn thiếu hoặc trống. Chuẩn hóa tên bằng trim và gộp tên trống hoặc thiếu vào Chưa giao. Trả đối tượng chỉ gồm người có việc quá hạn, giữ dữ liệu gốc và báo lỗi Thời điểm không hợp lệ nếu now không phải Date hợp lệ.

### Lượt 3

Sửa src/tasks.js để renameTask trả danh sách mới với đúng việc có id được đổi sang tiêu đề đã trim. Giữ nguyên các trường còn lại và dữ liệu đầu vào. Báo đúng lỗi của đề cho tiêu đề sai kiểu hoặc trống, tiêu đề dài hơn 60 ký tự và mã việc không tồn tại.
