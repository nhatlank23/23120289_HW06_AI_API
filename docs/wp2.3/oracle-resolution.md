# Oracle Resolution Report — FR-04

Baseline WP2.1 d7226614723d81d88352f49b9eee9eeb9f584083 và candidate/audit WP2.2 d79f6f58bd92015150a730b982a72b386a516be5. Kiểm tra lại tại SUT 85af3ba875c88283615e22cb108f13e2fccaf0e9. Nguồn chuẩn là [SRS FR-04 và SEC-01–07](../../sut/eshop-sut/README.md), [API spec §1.2, §2.1–2.2](../../sut/eshop-sut/api_specification.md) và [setup guide](../../sut/eshop-sut/setup_guide.md). Đã rà danh mục tài liệu được theo dõi tại SHA pin. Chỉ API spec mô tả route và không tìm thấy OpenAPI/Swagger hoặc phụ lục status/schema tại SHA này. Hợp đồng thành công của login §1.2 không áp dụng cho PUT.

## Phân loại 23 ca INCOMPLETE

Dùng tiền tố FR04- cho các ID rút gọn trong bảng. Đây là đề xuất cho Human Audit. Không đổi candidate hay nhãn WP2.2.

| ID | Nguyên nhân chính | Kết quả rà lại | Xử lý đề xuất |
|---|---|---|---|
| 008 | Specification ambiguity | Không rõ trim khoảng trắng | Exploratory, lưu giá trị đọc lại có giữ khoảng trắng hay không |
| 009 | Specification ambiguity | Không rõ tập chữ số Unicode và chuẩn hóa | Exploratory, lưu biểu diễn đọc lại |
| 010 | Specification ambiguity | Chuỗi rỗng có thể được hiểu là xóa | Exploratory, phân biệt rỗng và giữ giá trị |
| 011 | Specification ambiguity | Nullability chưa công bố | Exploratory, phân biệt null và giữ giá trị |
| 012 | Specification ambiguity | Bỏ phone trong PUT chưa rõ nghĩa | Exploratory, đối chiếu cả ba trường |
| 013 | Specification ambiguity | Coercion số chưa công bố | Exploratory, ghi kiểu và giá trị đọc lại; không mặc định chấp nhận/từ chối |
| 014 | Specification ambiguity | Coercion mảng chưa công bố | Exploratory, ghi kiểu và giá trị đọc lại |
| 015 | Specification ambiguity | Không rõ name bắt buộc khi PUT | Exploratory, đối chiếu tên trước/sau |
| 016 | Specification ambiguity | Không rõ null có xóa name | Exploratory, ghi null hoặc tên đọc lại |
| 017 | Specification ambiguity | Không có miền tên tối thiểu | Exploratory, ghi rỗng hoặc tên đọc lại |
| 018 | Specification ambiguity | Không rõ ép kiểu của name | Exploratory, ghi kiểu và giá trị |
| 019 | Specification ambiguity | Không rõ shipping_address bắt buộc khi PUT | Exploratory, đối chiếu địa chỉ trước/sau |
| 020 | Specification ambiguity | Không rõ null có xóa địa chỉ | Exploratory, ghi null hoặc địa chỉ đọc lại |
| 021 | Specification ambiguity | Không rõ địa chỉ rỗng có hợp lệ | Exploratory, ghi rỗng hoặc địa chỉ đọc lại |
| 022 | Specification ambiguity | Không rõ ép kiểu của địa chỉ | Exploratory, ghi kiểu và giá trị |
| 023 | Missing test oracle | FR-04 cho sửa họ tên nhưng tiêu chí so sánh Unicode và chuẩn hóa chưa được xác nhận | Đề xuất xác nhận cách so sánh chuỗi dùng cho fixture tên tiếng Việt; giữ unresolved đến khi sinh viên chốt |
| 024 | Missing test oracle | FR-04 cho sửa địa chỉ nhưng “đúng thông tin” chưa thành phép so sánh tái lập | Xác nhận so chuỗi nguyên văn hay chuẩn hóa có nguồn; giữ unresolved |
| 025 | Specification ambiguity | Không có body khác với object rỗng, đặc tả không nêu xử lý | Exploratory, dùng đúng body absent |
| 026 | Specification ambiguity | Object rỗng có thể no-op hoặc bị từ chối | Exploratory, gửi đúng object rỗng |
| 027 | Specification ambiguity | Phạm vi trường cơ bản đã nêu, cách xử lý metadata ngoài hợp đồng chưa rõ; GET không có schema xác minh metadata không lưu | Giữ unresolved, khảo sát hành vi trên ba trường được phép nếu sinh viên chọn |
| 034 | Missing verification mechanism | SEC-02 xác định yêu cầu JWT hợp lệ. Có oracle cho chặn ghi; thiếu dấu hiệu phản hồi để chứng minh từ chối | Áp dụng tiêu chí trạng thái bên dưới, giữ oracle HTTP mở |
| 035 | Missing verification mechanism | Giống 034 về oracle, khác phân hoạch thông tin xác thực | Áp dụng tiêu chí trạng thái bên dưới, giữ oracle HTTP mở |
| 036 | Missing fixture | Chưa có nguồn JWT đã hết hạn được xác nhận. Login ở SHA pin không cấu hình expiry theo đọc tĩnh | BLOCKED trong kế hoạch, giữ candidate NOT_RUN. Không sửa SUT hay thay fixture bằng chuỗi JWT bất hợp lệ |

Tổng nguyên nhân chính gồm 18 ambiguity, 2 missing oracle, 2 missing verification mechanism, 1 missing fixture. Không có ca nào có missing precondition hoặc other là nguyên nhân chính độc lập; precondition read-back hợp lệ áp dụng xuyên suốt.

## Oracle có thể xác định

**FR04-034 và FR04-035, chỉ cho chế độ kiểm tra không ghi hồ sơ.** Nguồn là README FR-04, SEC-02 và API spec §2. Trước ca, dùng credential hợp lệ riêng của A để kiểm tra danh tính và lấy snapshot ba trường. Request đang kiểm thử phải khác snapshot ở ít nhất một giá trị. Sau request, đọc lại đúng A từ một đường xác minh dùng credential hợp lệ. Nếu snapshot hợp lệ và một trường thuộc phạm vi quan sát bị thay đổi bởi request, **FAIL về không ghi**. Nếu cả ba trường giữ nguyên, **PASS cho assertion không ghi**. Nếu không đọc được đúng hồ sơ hoặc dữ liệu thiếu, **không kết luận**. Tiêu chí này không xác nhận response đã thể hiện việc từ chối, và không bao phủ các tác động ngoài ba trường đã đo. Khi chưa có tín hiệu phản hồi được chấp thuận, hai ca vẫn INCOMPLETE cho mục tiêu đầy đủ; sinh viên có thể duyệt mục tiêu rút gọn theo trạng thái.

**Schema.** PUT chưa có oracle công bố cho status, lớp status, Content-Type, field bắt buộc, kiểu, nullability, lỗi hoặc additional properties. Giữ quan sát response đã lược trường nhạy cảm trong phần chẩn đoán. Kiểm tra GET đọc được ba trường để dùng làm điều kiện đo trạng thái là bước xác minh dữ liệu, không phải chứng nhận schema response PUT. Chỉ khôi phục tag SCHEMA hoặc assertion response sau khi có hợp đồng có nguồn. Không dùng shape quan sát trong code làm expected result. [Phân tích WP2.2](../wp2.2/audit-report.md)
