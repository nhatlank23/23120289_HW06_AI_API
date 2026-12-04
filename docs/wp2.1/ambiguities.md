# Ambiguities và discrepancies

Nguồn SUT được pin tại 85af3ba875c88283615e22cb108f13e2fccaf0e9. Các gap còn mở. Đọc source là CODE_OBSERVED.

| ID | Vấn đề | Ảnh hưởng | Câu hỏi cần sinh viên xác nhận |
|---|---|---|---|
| G1 | Required, nullable, allow empty, xử lý missing, kiểu và coercion không quy định | 15 ca domain đánh dấu G1 (FR04-010–022, 025–026) | PUT cần đủ ba trường hay cho partial? Vắng/empty/null giữ, xóa, hay từ chối? |
| G2 | Không quy định trim, charset chữ số, Unicode normalization và giới hạn name/address | FR04-008, 009, 023, 024 | Định nghĩa chữ số ASCII, chuẩn hóa và bảo toàn biểu diễn mong muốn |
| G3 | FR-04 quy định phone hợp lệ, chưa nêu atomicity khi có một trường sai | FR04-001, 004–007 | Có phải giữ nguyên toàn bộ snapshot hoặc chỉ giữ nguyên phone? |
| G4 | SRS nói email khóa trên UI, API nói chỉ cập nhật thông tin cơ bản; không quy định reject hay ignore trường ngoài hợp đồng | FR04-027 và review tĩnh SEC-06 | Cần kiểm tra chính sách discard/reject theo nguồn nào? |
| G5 | Chưa thấy tài liệu TTL hoặc fixture JWT hết hạn cho route | FR04-036 | Có fixture hết hạn được cấp hợp lệ hay cần giữ conditional? |
| G6 | Thành công, lỗi, HTTP status, response schema và Content-Type chưa công bố | Toàn bộ 36 ca về mã HTTP. Bảng schema chỉ ghi observation/điều kiện | Có contract bổ sung được chấp thuận không? Nếu thiếu, dùng oracle nghiệp vụ và ghi observation riêng. |

## Đối chiếu

- **Phone.** SPEC_DEFINED FR-04 quy định bắt đầu 0 và 10–11 chữ số. CODE_OBSERVED handler ghi hồ sơ không cho thấy bước kiểm tra phone tương ứng. Giữ oracle theo FR-04, kết quả runtime chưa có. [Handler](../../sut/eshop-sut/backend/server.js:118)
- **Role.** SPEC_DEFINED FR-04/SEC-06 đặt yêu cầu bảo vệ role. CODE_OBSERVED cần kiểm tra lại ranh giới trường cho phép của handler. Ghi discrepancy tĩnh, không tạo hướng dẫn tái hiện hay kết luận bug đã xác nhận.
- **Status và schema.** Các mã 200, 401, 403, 500 và shape hiện hành là thông tin tham khảo từ source. Tài liệu API §2.2 không xác nhận các giá trị đó làm hợp đồng.
