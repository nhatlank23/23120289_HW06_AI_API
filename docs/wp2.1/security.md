# Security Coverage Matrix và kết quả sinh

Chỉ áp dụng kiểm tra phòng thủ trên fixture được phép. Đọc tĩnh mô tả nguồn kiểm soát. Chưa kiểm tra thực tế hoặc xác nhận bug.

| SEC ID | Yêu cầu | Applicability | Rationale và condition | Case IDs | Nguồn |
|---|---|---|---|---|---|
| SEC-01 | Mật khẩu lưu ngoài dạng plaintext | NOT_APPLICABLE | Quy tắc lưu trữ xác thực; PUT hồ sơ chỉ có trường cơ bản. Chỉ giảm log nguồn phụ trợ | — | README §9; API spec §2.2 |
| SEC-02 | API bảo vệ yêu cầu JWT hợp lệ | APPLICABLE | JWT thiếu, chuỗi vô nghĩa và token demo hết hạn nếu có nguồn fixture | FR04-034–036 | README §9, FR-02, FR-04; API spec §2 |
| SEC-03 | API Admin kiểm tra role admin | NOT_APPLICABLE | Route self-service không phải API Admin | — | README §9 và FR-12; API spec §2.2 |
| SEC-04 | Escape dữ liệu hiển thị | NOT_APPLICABLE | Sink tại UI, không xác nhận được bằng PUT backend | — | README §9; API spec §2.2 |
| SEC-05 | Parameterized query | APPLICABLE | Kiểm tra tĩnh chỗ ánh xạ tham số và bảo trì truy vấn; không suy ra an toàn chỉ từ kết quả HTTP | Static scope | README §9; backend/server.js:118–134 |
| SEC-06 | Client không được tự đổi role | APPLICABLE | Kiểm tra tĩnh điểm ghi hồ sơ có giữ danh sách trường cho phép không. FR-04 còn yêu cầu tách đối tượng theo chủ thể | FR04-033 chỉ xác minh ownership, SEC-06 dùng review tĩnh | README §9, FR-04; API spec §2.2 |
| SEC-07 | OTP đủ entropy, hết hạn, một lần | NOT_APPLICABLE | OTP là luồng reset khác | — | README §9, FR-03; API spec §1.3–1.4 |

Mass assignment được xem qua danh sách trường hợp đồng và review tĩnh, cùng metadata vô hại FR04-027. Phơi bày thông tin nhạy cảm là khoảng trống hợp đồng phản hồi, dùng nguyên tắc giảm thu thập trong evidence và chuyển G6 cho sinh viên. Fixture hết hạn cần nguồn được phép, giữ ca 036 ở NOT_RUN; không suy ra TTL từ FR-02.
