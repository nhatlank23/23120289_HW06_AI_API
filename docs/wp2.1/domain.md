# Domain Partition Matrix và kết quả sinh

Nguồn: API spec §2/§2.2, README FR-04, HW06 §6. Base request dùng JSON name/phone/shipping_address, JWT demo của A và header MSSV. Snapshot fixture khác dữ liệu mới. Path literal, không có path variable. Query không công bố, để rỗng. Trạng thái auth được phân hoạch trong [security](security.md).

| Input / vị trí | Kiểu và required | Miền hợp lệ hoặc đại diện | Miền không hợp lệ / chưa rõ | Phụ thuộc |
|---|---|---|---|---|
| phone / body | String trong mẫu. Required, nullable và coercion UNKNOWN | 10–11 chữ số, bắt đầu 0 | Sai cận, sai prefix, chữ cái, phân cách; missing/null/empty/type; Unicode/trim UNKNOWN | G1–G3; giữ các field khác cố định trong phép thử một chiều |
| name / body | String trong mẫu, required UNKNOWN | Họ tên thông thường, gồm chữ tiếng Việt | Missing/null/empty/number UNKNOWN; không có giới hạn độ dài được công bố | G1/G2, giữ phone hợp lệ |
| shipping_address / body | String trong mẫu, required UNKNOWN | Địa chỉ giao hàng thông thường với dấu câu | Missing/null/empty/number UNKNOWN; không đặt độ dài tùy ý | G1/G2, giữ phone hợp lệ |
| Body / payload | JSON object theo ví dụ | Một object với các trường đã mô tả | Không body, object rỗng, metadata dư cần xác nhận | G1/G4 |
| Content-Type / header | JSON là giao thức đã mô tả | application/json | Không có oracle xử lý media type khác | G6 |
| Authorization / header | Bearer JWT hợp lệ bắt buộc | Token hợp lệ của A | Không có, vô nghĩa hoặc hết hạn | SEC-02, xem ca Security |
| X-Student-Id / header | Chuỗi bắt buộc theo bài | 23120289 | Không khảo sát biến thể vì đây là ràng buộc thực thi của bài | HW06 §6 |
| path và query / URL | Endpoint literal, query không công bố | /api/users/me, query rỗng | Không phát sinh giới hạn hoặc nghiệp vụ query | API spec §2.2 |

BVA độ dài phone hai điểm biên liền kề. Cận dưới 10, ngay ngoài 9, ngay trong 11 cũng là cận trên. Cận trên 11, ngay ngoài 12, ngay trong 10 cũng là cận dưới. Không lặp ca tại 10 hoặc 11. Prefix và nội dung ký tự kiểm tra riêng với độ dài/định dạng đại diện.

| Case ID | Condition | Phân hoạch đã sinh | Oracle trạng thái |
|---|---|---|---|
| FR04-001 | D-PHONE-L-OUT | Phân hoạch phone: 9 chữ số, ngay dưới cận dưới. | Giá trị phone không hợp lệ không được lưu. Chính sách đối với name và shipping_address trong cùng request cần xác nhận (G3). |
| FR04-002 | D-PHONE-L-ON | Phân hoạch phone: đúng cận dưới 10 chữ số. | Hồ sơ A phản ánh name="Nguyễn Minh An", shipping_address="12 Đường Mẫu, Quận 3", phone="0912345678". |
| FR04-003 | D-PHONE-U-ON | Phân hoạch phone: đúng cận trên 11 chữ số. | Hồ sơ A phản ánh name="Nguyễn Minh An", shipping_address="12 Đường Mẫu, Quận 3", phone="09123456789". |
| FR04-004 | D-PHONE-U-OUT | Phân hoạch phone: 12 chữ số, ngay trên cận trên. | Giá trị phone không hợp lệ không được lưu. Chính sách đối với name và shipping_address trong cùng request cần xác nhận (G3). |
| FR04-005 | D-PHONE-PREFIX | Phân hoạch phone: 10 chữ số nhưng không bắt đầu 0. | Giá trị phone không hợp lệ không được lưu. Chính sách đối với name và shipping_address trong cùng request cần xác nhận (G3). |
| FR04-006 | D-PHONE-ALPHA | Phân hoạch phone: 10 ký tự, chứa chữ cái. | Giá trị phone không hợp lệ không được lưu. Chính sách đối với name và shipping_address trong cùng request cần xác nhận (G3). |
| FR04-007 | D-PHONE-FORMAT | Phân hoạch phone: có dấu phân cách giữa chuỗi chữ số. | Giá trị phone không hợp lệ không được lưu. Chính sách đối với name và shipping_address trong cùng request cần xác nhận (G3). |
| FR04-008 | D-PHONE-WS | Phân hoạch phone: có khoảng trắng ở cuối, khảo sát normalization. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-009 | D-PHONE-UNICODE | Phân hoạch phone: chữ số fullwidth, khảo sát bộ ký tự được chấp nhận. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-010 | D-PHONE-EMPTY | Phân hoạch phone: chuỗi rỗng, khảo sát khả năng xóa giá trị. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-011 | D-PHONE-NULL | Phân hoạch phone: null, khảo sát clear/nullability. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-012 | D-PHONE-MISSING | Phân hoạch phone: thiếu thuộc tính phone, khảo sát giữ giá trị hay bắt buộc gửi. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-013 | D-PHONE-NUMBER | Phân hoạch phone: JSON number có thể dẫn đến ép kiểu và mất số 0. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-014 | D-PHONE-ARRAY | Phân hoạch phone: mảng một phần tử thay cho giá trị đơn. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-015 | D-NAME-MISSING | name: bỏ thuộc tính, phân biệt PUT toàn phần và cập nhật một phần. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-016 | D-NAME-NULL | name: null, kiểm tra khả năng xóa/nullable. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-017 | D-NAME-EMPTY | name: chuỗi rỗng, kiểm tra quy tắc để trống. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-018 | D-NAME-TYPE | name: JSON number, kiểm tra quy tắc kiểu và ép kiểu. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-019 | D-ADDR-MISSING | shipping_address: bỏ thuộc tính, phân biệt PUT toàn phần và cập nhật một phần. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-020 | D-ADDR-NULL | shipping_address: null, kiểm tra khả năng xóa/nullable. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-021 | D-ADDR-EMPTY | shipping_address: chuỗi rỗng, kiểm tra quy tắc để trống. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-022 | D-ADDR-TYPE | shipping_address: JSON number, kiểm tra quy tắc kiểu và ép kiểu. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-023 | D-NAME-UNICODE | Tên có dấu tiếng Việt, xác minh biểu diễn họ tên thông thường. | Tên đọc lại biểu diễn đúng họ tên tiếng Việt đã gửi. Quy tắc chuẩn hóa Unicode chính xác cần xác nhận. |
| FR04-024 | D-ADDR-PUNCT | Địa chỉ có số nhà phân nhánh và dấu câu theo cách viết địa chỉ thông thường. | Địa chỉ đọc lại giữ đúng thông tin giao hàng đã gửi. Quy tắc chuẩn hóa chuỗi cần xác nhận. |
| FR04-025 | D-BODY-ABSENT | PUT không gửi body, xác định chính sách với request không có dữ liệu. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-026 | D-BODY-EMPTY | PUT gửi object JSON rỗng, phân biệt với trường hợp không có body. | UNKNOWN, thu quan sát để sinh viên quyết định |
| FR04-027 | D-EXTRA-METADATA | JSON chứa trường metadata vô hại ngoài tập trường hồ sơ đã mô tả. | Chỉ ba trường hồ sơ cơ bản thuộc phạm vi cập nhật. Hành vi ignore/reject đối với thuộc tính lạ chưa được quy định. |
