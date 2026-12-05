# WP5.5 — Evidence checklist và independent review

| Kiểm tra | Trạng thái |
|---|---|
| Pipeline YAML giữ exit fail, upload và cleanup luôn chạy | Đã rà syntax/cấu hình. Không có continue-on-error. |
| Checkout sạch, pin SUT và hai lockfiles | Đã fetch SHA, npm ci và load SQLite native trong clean clone local. |
| Demo PASS | d29cc9a, 3 ca đã chọn, exit 0, có HTML/JSON/console/telemetry và ảnh manifest thật. |
| Demo FAIL | 41ecc1c, 1 ca lỗi sản phẩm đã tái hiện, exit 1, có HTML/JSON/console/telemetry và ảnh manifest thật. |
| Full regression riêng | 4 collections, 12 fail gốc, exit 1, giữ evidence. |
| Upload dữ liệu nhạy cảm | Workflow trỏ đúng thư mục projection đã lọc; raw runtime và credential bỏ qua Git. Đây là kiểm tra nội dung local, chưa có upload hosted. |
| Hosted Actions artifacts, URLs và screenshots | PENDING. Cần repository được duyệt. Ảnh local có nhãn local và không được dùng như ảnh Actions. |

Reviewed danh sách case demo dựa vào case-results WP2–WP4. Không thay đổi assertion hay verdict lịch sử. Profile mặc định được khôi phục demo-pass sau sample fail; manual dispatch vẫn có regression.

Trạng thái WP5: TECHNICAL_COMPLETED — WAITING_FOR_STUDENT.
