# Execution Readiness Plan — WP2.4

Kế hoạch bàn giao, chờ Human Audit và Human Extension của sinh viên. ID rút gọn đều có tiền tố FR04-. Candidate WP2.2 và audit history giữ nguyên.

| Nhóm | Case IDs | Điều kiện trước khi đưa vào run |
|---|---|---|
| 13 ca có oracle cho mục tiêu chính | 001–007, 028–033 | Sinh viên duyệt từng ca, xác nhận fixture và cách đo qua GET. Ca phone sai chỉ assert giá trị sai nguyên dạng không tồn tại. Ca nhiều bước giữ đúng thứ tự. |
| 5 ca cần quyết định | 023, 024, 027, 034, 035 | Chốt quy tắc so sánh/field dư hoặc tín hiệu từ chối. Với 034/035 có thể duyệt mục tiêu hẹp là không ghi hồ sơ, xem Oracle Resolution Report. |
| 17 ca exploratory | 008–022, 025, 026 | Nếu được duyệt ghi observation riêng, không đưa vào thống kê pass/fail. Phân biệt request không body với object rỗng. |
| 1 ca BLOCKED trong kế hoạch | 036 | Có fixture JWT đã hết hạn thực sự và nguồn cấp được xác minh. Giữ ngoài run có kết quả chính thức nếu thiếu. |
| Human Extension | Chưa có ID/ca được xác nhận | Sinh viên tự thiết kế ít nhất 5 ca và ghi lý do AI bỏ sót. Review nguồn và oracle trước khi xuất collection. |

## Quy trình dự kiến

1. **Cô lập**: dùng instance EShop được phép tại SHA pin và DB trong runtime riêng. Kiểm tra listener và health bằng phương án WP1. Đánh dấu vòng đời fixture theo ca hoặc kịch bản. Với ca nối tiếp/lặp, giữ chung instance trong nội bộ ca; giữa các ca dùng baseline mới đã kiểm chứng. Khởi động lại có tác động reset bảng nên không dùng bản DB của checkout hoặc DB chia sẻ.
2. **Setup và auth**: cung cấp account A và B demo xác định, đăng nhập qua API phụ trợ, giữ credential local ngoài Git. Xác minh phiên trỏ đúng fixture và lấy snapshot ba trường. Với ca auth âm, giữ credential xác minh trạng thái riêng; kiểm tra header của request đang thử có đúng điều kiện ca.
3. **Verification**: sau PUT, đọc lại hồ sơ đúng chủ thể; với FR04-033 đọc cả hai fixture. Kiểm tra read-back có ba trường cần đo trước khi so sánh. Read-back lỗi hoặc sai chủ thể được phân loại là lỗi điều kiện chạy, không coi là pass hay product fail. Chỉ assert dữ liệu nghiệp vụ đã duyệt.
4. **Report và cleanup**: tách nhóm official, exploratory, blocked trong run manifest. Giữ run ID, case ID, fixture reference và metadata tối thiểu. Teardown trong mọi nhánh kể cả assertion fail. Chụp console pre-request có header MSSV và lưu HTML/JSON Newman thật ở WP2.4 khi được phép.
5. **Postman/Newman**: collection folder cho setup, request chính và read-back. Giữ ID canonical trong tên item, môi trường local có baseUrl và biến auth, header collection-level X-Student-Id: 23120289 cho mọi request phụ trợ và chính. Dùng cơ chế report WP1. Nếu sau này có schema chính thức, ghim tài liệu/schema phiên bản được duyệt, tách success/error assertions. Hiện response PUT chỉ ghi quan sát và không tự động kiểm tra schema hoặc status phỏng đoán.

Release gate: sinh viên hoàn thành quyết định theo từng ID, cung cấp ít nhất năm ca thực sự tự thiết kế, xác nhận các nhóm được phép chạy và chấp thuận oracle/fixture tương ứng. 13 là số có oracle nội dung, chưa phải số đã được phép chạy hoặc đã pass.
