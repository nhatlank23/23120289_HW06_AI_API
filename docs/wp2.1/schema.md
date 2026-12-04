# Schema Validation Matrix và kết quả sinh

Nguồn: API spec §2.2 và mô tả middleware tại backend/server.js:100–135. Tài liệu không công bố riêng phản hồi cho PUT. Các bảng dưới ghi assertion có thể áp dụng khi có oracle; toàn bộ status PUT trong JSON để null với lý do.

## S1

| Mặt cắt success | SPEC_DEFINED | CODE_OBSERVED | Ca chứa assertion/quan sát |
|---|---|---|---|
| Status, Content-Type | UNKNOWN | Mặc định 200 qua res.json | FR04-002, FR04-028 |
| Required fields, types, nested objects, arrays, nullability | UNKNOWN | Handler success trả object có message dạng chuỗi | FR04-002, FR04-028 |
| Giá trị nghiệp vụ | FR-04 xác định ba dữ liệu có thể thay đổi | Đọc lại qua GET và đối chiếu snapshot giúp kiểm tra sau ghi | FR04-002, FR04-028 |

## S2

| Mặt cắt lỗi dữ liệu | SPEC_DEFINED | CODE_OBSERVED | Ca chứa assertion/quan sát |
|---|---|---|---|
| Sai phone / request thiếu payload | Ràng buộc phone được mô tả; xử lý body thiếu chưa rõ | Handler có 500 object error ở nhánh lỗi DB; chưa xác định phản hồi thật cho hai fixture | FR04-001, FR04-025 |
| Status, Content-Type, required fields, shape và nullability | UNKNOWN | Không áp dụng schema success cho lỗi | FR04-001, FR04-025 |

## S3

| Mặt cắt lỗi xác thực | SPEC_DEFINED | CODE_OBSERVED | Ca chứa assertion/quan sát |
|---|---|---|---|
| Thiếu credential | Không được thay đổi hồ sơ | Middleware có 401 object error | FR04-034 |
| Content-Type, required fields, nested objects/arrays, shape và nullability | UNKNOWN | Quan sát code phục vụ đối chiếu khi có oracle | FR04-034 |

Không có căn cứ để đặt additionalProperties=false, danh sách trường nhạy cảm cấm xuất hiện theo hợp đồng PUT hoặc áp schema login cho PUT. Giữ khâu thu bằng chứng ở mức tối thiểu. Năm ca có tag SCHEMA đã nằm trong các phase khác; các quan sát/assertion bổ sung không được đếm thành ca mới. Giá trị response không xác định được chờ Gate A/B.
