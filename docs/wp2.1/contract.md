# FR-04 — API Contract Analysis

API duy nhất được duyệt từ WP0 là **PUT /api/users/me** (Pool A). Baseline SUT **85af3ba875c88283615e22cb108f13e2fccaf0e9** đã đối chiếu với checkout. Nguồn dưới đây tương đối với thư mục sut/eshop-sut tại SHA này. Phân tích tĩnh, chưa chạy ca.

| Hạng mục | Nhãn | Hợp đồng hoặc quan sát | Nguồn |
|---|---|---|---|
| Method/path | SPEC_DEFINED | PUT /api/users/me. Không có path parameter theo route; tài liệu không mô tả query parameter. | API spec §2.2; server.js:118 |
| Auth | SPEC_DEFINED | Người dùng đăng nhập, JWT hợp lệ gửi Authorization: Bearer. Người dùng chỉ cập nhật hồ sơ mình. | API spec §2; README FR-02, FR-04, SEC-02 |
| Header khác | SPEC_DEFINED | Body JSON theo §2.2. X-Student-Id: 23120289 theo đề §6. Chính sách với thiếu/sai Content-Type chưa công bố. | API spec §2.2, HW06 §6 |
| Body | SPEC_DEFINED | Mẫu JSON object có name, phone và shipping_address, cả ba là string trong ví dụ. Chỉ cập nhật thông tin hồ sơ cơ bản. | API spec §2.2 |
| Required, optional, type | UNKNOWN | Ví dụ chưa quy định required/nullable từng trường, coercion, partial PUT, giới hạn độ dài name/address, hoặc xử lý thuộc tính dư. | API spec §2.2; gaps G1, G2, G4 |
| Phone | SPEC_DEFINED | Bắt đầu bằng 0 và 10–11 chữ số. Quy tắc trim và phạm vi chữ số Unicode chưa rõ. | README FR-04 trích theo §2; G2 |
| Phạm vi ghi | SPEC_DEFINED | Chủ thể chỉ ghi hồ sơ mình và không tự đổi role. Ràng buộc email được mô tả ở giao diện. | README FR-04, SEC-06; G4 |
| Thành công / lỗi | UNKNOWN | Không có mã status, required response field, JSON schema, Content-Type hoặc cấu trúc error được công bố cho PUT. | API spec §2.2; G6 |
| Thành công / lỗi hiện hành | CODE_OBSERVED | Handler trả object message với status mặc định 200 và nhánh lỗi DB 500 object error. Middleware có 401/403 theo nhánh auth. Đây là dấu hiệu đối chiếu, không phải oracle. | backend/server.js:100–110,131–135 |
| Xác thực / lưu | CODE_OBSERVED | Route dùng middleware JWT và SQLite. Đường ghi hồ sơ không cho thấy validation phone theo FR-04. Kiểm soát thuộc tính role cần review phòng thủ. | backend/server.js:100–135 |
| Precondition | SPEC_DEFINED | JWT hợp lệ của chủ hồ sơ tồn tại. | README FR-02/FR-04, API spec §2 |
| Fixture | ASSUMPTION | Account A/B cô lập, trạng thái biết trước. Chỉ lấy token qua login hợp lệ, đọc phần tối thiểu từ GET, không ghi token hay toàn bộ hồ sơ vào log. | API spec §1.2, §2.1; protocol WP1 |
| Postcondition | SPEC_DEFINED | Dữ liệu được phép của chủ hồ sơ phản ánh cập nhật hợp lệ; dữ liệu hồ sơ khác không bị thay đổi. | README FR-04 |
| Failure state | UNKNOWN | Atomicity giữa các field khi validation thất bại chưa được tài liệu hóa. | API spec §2.2; G3 |

## API và thao tác phụ trợ

| Mục đích | Thao tác | Phân loại và nguồn |
|---|---|---|
| Xác thực | POST /api/login cho A, và B khi cần | SPEC_DEFINED API spec §1.2 |
| Chuẩn bị | Tài khoản demo/fixture cô lập, snapshot gồm name, shipping_address, phone | ASSUMPTION test harness, seed backend/database.js và API spec §2.1 |
| Xác minh | GET /api/users/me bằng token cùng chủ thể; lọc trường hồ sơ khi lưu evidence | SPEC_DEFINED endpoint API spec §2.1. Schema GET chưa công bố. CODE_OBSERVED backend/server.js:112–116 |
| Cleanup | Kết thúc vòng đời instance cô lập hoặc khôi phục snapshot đã biết trên fixture riêng | ASSUMPTION; không có API cleanup riêng trong §2. Không dùng SQLite tracked để thử |

Các quyết định về oracle chưa công bố được tập trung ở [ambiguities](ambiguities.md). Gate A đang REVIEW_REQUIRED; bản nháp được tạo theo yêu cầu WP2.1, vẫn chờ phê duyệt hợp đồng chi tiết.
