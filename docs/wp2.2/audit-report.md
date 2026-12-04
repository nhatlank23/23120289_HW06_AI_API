# WP2.2 — Audit & Correction FR-04

**Gate B: REVIEW_REQUIRED · CONDITIONAL GO.** Phạm vi PUT /api/users/me, WP2.1 baseline d7226614723d81d88352f49b9eee9eeb9f584083, SUT 85af3ba875c88283615e22cb108f13e2fccaf0e9. Đã đọc đề HW06, API spec, FR-04 và SEC-01–07 cùng các ma trận WP2.1. AI đề xuất 13 VALID, 0 INVALID, 23 INCOMPLETE. Nhãn đánh giá ca gốc, không xác nhận bản candidate đã được sinh viên duyệt. VALID ở đây có oracle cho mục tiêu cụ thể và vẫn phụ thuộc fixture, setup/read-back.

## Kiểm chứng findings

| ID | Kết luận | Căn cứ và xử lý |
|---|---|---|
| F-01 | PARTIALLY_CONFIRMED | 36/36 status null, hợp đồng §2.2 không có exact hoặc status-class. Một số ca có oracle trạng thái đủ. Giữ null, tránh áp 2xx/4xx mặc định hoặc mã đọc từ code. |
| F-02 | CONFIRMED | 17 ca 008–022, 025–026 thiếu cả response/state oracle. Giữ exploratory và ghi trạng thái quan sát được. |
| F-03 | CONFIRMED | 001, 002, 025, 028, 034 chỉ đề xuất quan sát. Bỏ 5 tag SCHEMA và schemaRef, giữ phép so trạng thái hiện hữu. |
| F-04 | CONFIRMED | 033 xác minh cô lập A/B, 034–036 kiểm tra thông tin xác thực. SEC-05/06 còn khoảng trống coverage. |
| F-05 | CONFIRMED | Login tại SHA pin không thiết lập expiry, chưa có fixture đã xác minh. 036 chưa chạy được. |
| F-06 | PARTIALLY_CONFIRMED | Baseline có snapshot và nhắc cleanup. Thiếu lifecycle rõ ràng khi assertion, setup hoặc read-back lỗi. |
| F-07 | CONFIRMED | Workbook gốc gộp Expected/Audit thành JSON trong ô. Workbook review tách trường và ưu tiên ca INCOMPLETE. |

Nguồn chi tiết, 36 reasoning, evidence, khuyến nghị và before/after trong [review-data.json](review-data.json). N-01 đánh dấu 023/024/027 thiếu predicate tái lập. N-02 chỉ ra không thay đổi state vẫn có thể đi cùng success hoặc no-op, nên chưa chứng minh request bị từ chối. N-03 xác nhận 028/031/032/033 dùng chung payload nhưng khác mục tiêu và chuỗi sự kiện.

## Oracle và phân loại

- 13 **SPEC_BASED** có state oracle cho mục tiêu chính. Với các ca phone sai, chỉ xác minh giá trị sai nguyên dạng không được lưu. Chính sách đối với phần còn lại của hồ sơ vẫn mở.
- 17 **EXPLORATORY** ghi request, metadata phản hồi an toàn và before/after snapshot. Không gắn PASS/FAIL.
- 5 **ORACLE_INCOMPLETE** gồm 023/024/027 và 034/035. Ba ca đầu chờ tiêu chí so sánh hoặc chính sách trường dư. Hai ca xác thực chờ tín hiệu phản hồi có căn cứ để kiểm tra từ chối.
- 1 **FIXTURE_BLOCKED** là 036. Chỉ chấp nhận fixture JWT đã hết hạn có nguồn cấp hợp lệ được phép dùng. JWT vô nghĩa và chờ token không expiry không đáp ứng điều kiện.
- Exact status cần nguồn quy định giá trị cụ thể. Status-class cần nguồn quy định lớp. State oracle dùng profile đọc lại theo FR-04 hoặc điều kiện không ghi của SEC-02. Response observation chỉ cung cấp dữ kiện. Không có assertion schema thực thi cho PUT tại baseline này.

## Setup và cleanup

1. Chạy tuần tự trên instance SUT được phép dùng, với DB tách riêng được tạo từ trạng thái sạch trước từng ca hoặc từng kịch bản nhiều bước. Seed khởi động có reset bảng (backend/database.js:13–20,117). Không chạy reset trên DB chia sẻ.
2. Đăng nhập fixture A thông thường, thêm B khi ca yêu cầu. Xác minh token trỏ đúng các danh tính khác nhau. Chụp snapshot chỉ gồm name/phone/shipping_address. Chuẩn bị trạng thái đã nêu và đọc lại trước khi chạy ca. Setup lệch thì không gửi request chính.
3. Thực hiện đúng chuỗi request của ca. Giữ token hợp lệ riêng cho read-back trong ca auth âm. Với FR04-025, giữ body absent; FR04-026 gửi JSON object rỗng. Không thay đổi các input khác giữa hai phân hoạch.
4. Nếu read-back thất bại, sai danh tính hoặc không thể đọc các trường cần thiết, ghi lỗi verification/setup. Không diễn giải thiếu snapshot thành “giữ nguyên”.
5. Trong teardown luôn dừng instance của ca dù bước trước lỗi. Giữ metadata và snapshot tối thiểu theo run/case ID, dùng instance và dữ liệu mới khi chạy lại. Đây là quy trình thiết kế, chưa chạy trong WP2.2.

## Coverage và câu hỏi định hướng Human Extension

| Yêu cầu | Applicability và coverage |
|---|---|
| SEC-01 | Ngoài route hồ sơ, thuộc lưu mật khẩu. |
| SEC-02 | Trực tiếp. Ca 034/035 có oracle ngữ nghĩa, còn thiếu tín hiệu phản hồi được duyệt; 036 thiếu fixture. |
| SEC-03 | Ngoài route self-service, thuộc API Admin. |
| SEC-04 | Ngoài lớp PUT backend, thuộc hiển thị UI. |
| SEC-05 | Liên quan tầng ghi DB; review kiểm soát parameter binding tĩnh, chưa có assertion runtime. |
| SEC-06 | Trực tiếp; review tĩnh ranh giới trường được ghi. 033 chỉ chứng minh cô lập danh tính, 027 chỉ khảo sát metadata vô hại. Chưa có coverage runtime xác nhận kiểm soát role. |
| SEC-07 | Ngoài route, thuộc reset OTP. |

Các câu hỏi về oracle, fixture, kiểm soát và state nằm ở sheet Coverage Gaps và review-data.json. Sinh viên tự chọn khoảng trống, tự xây ca mở rộng và giải thích vì sao AI bỏ sót. Mục tiêu ≥35 ca AI đã đạt ở số bản nháp, còn số ca có oracle theo đặc tả hiện tại là 13; không đếm exploratory thành ca đã sẵn sàng chạy và chấm.

## Candidate và Human Audit

Candidate giữ nguyên 36 ID, origin AI_GENERATED, audit PENDING và execution NOT_RUN. Các nhãn đề xuất nằm trong review-data.json và cột AI của workbook. Sinh viên ghi quyết định và lý do của mình trong các cột Human Audit rồi phản ánh quyết định đã duyệt vào canonical JSON. Baseline được bảo toàn. Không có Human Extension hay kết quả thực thi chính thức.
