# WP2.4 — FR-04 Execution Summary

SUT main @ 85af3ba875c88283615e22cb108f13e2fccaf0e9, base URL http://127.0.0.1:3000. Node chạy bản sao nguyên văn server.js/database.js với SQLite runtime riêng. Newman 6.2.3 và htmlextra 1.23.1 chạy ngày 05/12/2026 ICT, các bảng bên dưới dùng Asia/Saigon. Setup fixture tạo hai tài khoản demo với danh tính độc lập qua register/login. Dừng tiến trình của từng run sau khi kết thúc. Không triển khai hoặc chạy lên hệ thống bên ngoài.

## Theo ca duy nhất

| PASS | FAIL | EXPLORATORY | BLOCKED | NOT_RUN | Tổng |
|---:|---:|---:|---:|---:|---:|
| 8 | 5 | 22 | 1 | 5 | 41 |

PASS: FR04-002, 003, 028–033. FAIL: 001, 004–007. EXPLORATORY: 008–027, 034–035. BLOCKED: 036, chưa có JWT hết hạn hợp lệ. NOT_RUN: 037–041, năm đề xuất AI chưa duyệt thiết kế. 13 ca chính thức có oracle trạng thái đã được sinh viên xác nhận VALID. Trong canonical JSON, 22 ca exploratory dùng enum SKIPPED cho **verdict chính thức**, với actualResult/evidence cho lần chạy quan sát. Nhãn thực thi cấp ca đầy đủ có ở [case-results.json](case-results.json).

## Nhật ký Newman

| Run | Bắt đầu ICT | Requests | Assertions | Assertions fail | Exit |
|---|---|---:|---:|---:|---:|
| setup-retry | 2026-12-05 00:10:36 | 3 | 2 | 1 | 1 |
| formal | 2026-12-05 00:11:15 | 71 | 92 | 5 | 1 |
| reproduction | 2026-12-05 00:12:08 | 31 | 41 | 5 | 1 |
| exploratory | 2026-12-05 00:12:26 | 99 | 82 | 0 | 0 |

- **setup-retry**: TEST_SCRIPT_ERROR. Postman Sandbox trùng tên biến trong script login; không chạy ca FR-04. 403 từ bước initialize tiếp theo là hệ quả thiếu token. Đã cô lập phạm vi biến và chạy lại trên instance mới.
- **formal**: 13 ca, 8 PASS và 5 FAIL theo state oracle. Không có script failure. Setup, đọc lại đúng danh tính và cleanup đều đạt.
- **reproduction**: tái hiện riêng 5 ca FAIL trên một DB khác, dùng cùng collection và test ID. Cả năm cùng quan sát được giá trị phone sai nguyên dạng.
- **exploratory**: 22 ca có request PUT và read-back. Exit 0 nghĩa là các kiểm tra fixture đạt; ứng xử response và state là observation, không chấm verdict nghiệp vụ. 034/035 có HTTP 401/403 quan sát được, không biến chúng thành status contract.

## FR-04 phone validation

Một nhóm **PRODUCT_BUG** có 5 ca tái hiện. README FR-04 quy định số điện thoại bắt đầu bằng 0 và có 10–11 chữ số. PUT update đã trả HTTP 200 theo quan sát. Sau reset snapshot, GET /api/users/me trả lại nguyên giá trị ngoài miền của đúng fixture. Lặp trên DB mới cho cùng kết quả. Không suy luận toàn bộ thao tác phải rollback hoặc status lỗi phải thuộc mã cụ thể. Không sửa SUT.

| Case | PUT status quan sát | Phone đọc lại lần chính | Phone đọc lại tái hiện | Triage |
|---|---:|---|---|---|
| FR04-001 | 200 | 091234567 | 091234567 | PRODUCT_BUG |
| FR04-004 | 200 | 091234567890 | 091234567890 | PRODUCT_BUG |
| FR04-005 | 200 | 1912345678 | 1912345678 | PRODUCT_BUG |
| FR04-006 | 200 | 09123A5678 | 09123A5678 | PRODUCT_BUG |
| FR04-007 | 200 | 0912-345678 | 0912-345678 | PRODUCT_BUG |

Tái hiện cục bộ: chạy `node scripts/run-fr04-local.cjs FR04-001 FR04-004 FR04-005 FR04-006 FR04-007`, với checkout SUT pin và dependencies backend/Newman đã cài. Đọc [report lần chính](../../evidence/wp2.4/formal/newman-sanitized.json) và [report tái hiện](../../evidence/wp2.4/reproduction/newman-sanitized.json) theo tên request chứa ID. Không mở issue public trong phạm vi phiên này.

## Postman features và bằng chứng

Collection v2.1 và collection folders theo ID, request JSON, biến collection giữ JWT/ID trong bộ nhớ, environment local với baseUrl và credential fixture, bearer auth, collection pre-request hook, scripts post-response, flow control và Newman CLI/HTML/JSON reporting. Mọi request có X-Student-Id: 23120289; server quan sát header ở cả 204 request trong bốn lần chạy. Header telemetry chỉ ghi method/path/header MSSV. Log Newman xác nhận hook. Phiên này không thu ảnh Postman Desktop; nếu cần nộp ảnh console theo đề bài, dùng phiên desktop thực tế.

Mỗi thư mục [formal](../../evidence/wp2.4/formal), [reproduction](../../evidence/wp2.4/reproduction), [exploratory](../../evidence/wp2.4/exploratory) và [setup-retry](../../evidence/wp2.4/setup-retry) có HTML reporter, console, header server, log khởi động và JSON đã lọc từ Newman. Raw JSON chứa environment/auth/response body nằm dưới evidence/raw, được Git ignore. HTML và console được kiểm tra tìm credential fixture và JWT trước khi đưa vào evidence chia sẻ. Chạy lại phần chính bằng `node scripts/run-fr04-local.cjs`, hoặc observation bằng `node scripts/run-fr04-local.cjs --exploratory`.

## Gate

WP2.4 đã hoàn tất phần execution được phép, chờ Human Review kết quả. WP2.3 vẫn chờ sinh viên cung cấp năm ca tự thiết kế và lý do; năm bản đề xuất gắn AI_SUGGESTED. Human Audit nhãn đã được xác nhận 36/36; sinh viên chưa cung cấp reasoning riêng. Không bắt đầu FR-07.
