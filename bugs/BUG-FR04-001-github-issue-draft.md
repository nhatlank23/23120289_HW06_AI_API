# Nháp bình luận cho Issue #59 — Bổ sung bằng chứng FR-04

Đích: [KTPM2026/HW06#59](https://github.com/KTPM2026/HW06/issues/59). Trạng thái local: **duplicate cùng hành vi, chờ duyệt bình luận**. Dòng đích/trạng thái dành cho review nội bộ.

## Nội dung đề xuất

Em tái hiện lỗi trên SUT `85af3ba875c88283615e22cb108f13e2fccaf0e9`, chạy EShop local `http://127.0.0.1:3000` với Newman 6.2.3 và SQLite riêng. Các request có `X-Student-Id: 23120289`.

Với hồ sơ demo đang có phone hợp lệ, gửi `PUT /api/users/me`, sau đó `GET /api/users/me` bằng phiên của cùng tài khoản để kiểm tra giá trị lưu. Ngoài mẫu đã nêu trong issue, em tái hiện với độ dài 9 và 12 chữ số, thiếu tiền tố 0, chứa chữ cái và chứa dấu phân cách. PUT quan sát HTTP 200 và GET trả về nguyên giá trị ngoài miền cho cả năm ca. Kết quả lặp lại trên một SQLite mới.

Theo SRS FR-04, giá trị ngoài miền không được lưu nguyên dạng. API spec §2.2 chưa xác định mã lỗi hay response schema cho PUT. Ca liên quan: FR04-001, FR04-004, FR04-005, FR04-006, FR04-007.

## Bằng chứng để đính kèm sau phê duyệt

[Ảnh log thật FR04-001](../evidence/wp2.5/BUG-FR04-001-newman-reproduction.png) · [JSON đã lọc](../evidence/wp2.4/reproduction/newman-sanitized.json) · [Bug report](BUG-FR04-001.md). Chèn ảnh qua giao diện GitHub và chỉ dẫn link evidence đã duyệt trước khi gửi bình luận.
