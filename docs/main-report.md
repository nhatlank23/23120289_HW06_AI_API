# Báo cáo chính — HW06 API Testing

Nguyễn Nhật Lân · 23120289

## Pool A — FR-04 Personal profile management

### Phạm vi và nguồn

API chính `PUT /api/users/me`; `POST /api/login` và `GET /api/users/me` hỗ trợ setup/xác minh. EShop main tại `85af3ba875c88283615e22cb108f13e2fccaf0e9` chạy cục bộ `http://127.0.0.1:3000`. Oracle số điện thoại và trạng thái hồ sơ dựa trên SRS FR-04. API spec §2.2 không công bố schema phản hồi hay mã lỗi cho PUT. [Phạm vi API và traceability](wp2.1/contract.md) · [Ma trận đề bài](wp0/requirement-traceability.md)

### Quy trình AI-first và Human Audit

Baseline 36 ca từ phân hoạch miền, state transition, security và phân tích response. WP2.2 review độc lập, 36 ID và lịch sử correction được bảo toàn. Sinh viên đã xác nhận 13 VALID, 23 INCOMPLETE, 0 INVALID; chưa cung cấp lý do riêng từng ID. Năm thiết kế đề xuất thêm đều gắn AI_SUGGESTED. Human Extension do sinh viên tự thiết kế còn pending. [Baseline](../tests/cases/fr-04-baseline.json) · [Coverage](wp2.1/coverage.md) · [Human Audit](wp2.4/human-audit-confirmation.md) · [Human Extension worksheet](wp2.3/human-extension-worksheet.md) · [Đề xuất mở rộng](wp2.4/human-extension-proposals.md)

### Thực thi và số liệu

| Tổng ID | AI-generated | AI-suggested | Human-added | PASS | FAIL | EXPLORATORY | BLOCKED | NOT_RUN |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 41 | 36 | 5 | 0 | 8 | 5 | 22 | 1 | 5 |

35 ca duy nhất được gửi request chính, gồm 13 ca chấm chính thức và 22 ca chỉ quan sát. Reproduction không tăng tổng case ID. Postman dùng collection/folder, biến collection/environment, bearer auth, pre-request header, scripts post-response và flow control. Newman chạy report HTML/JSON/console và server ghi nhận header MSSV trên đủ 204 request kỹ thuật của tất cả các lần chạy. [Canonical final](../tests/cases/fr-04-final.json) · [Postman chính thức](../tests/postman/fr-04/fr-04.postman_collection.json) · [Execution summary](wp2.4/execution-summary.md) · [Newman HTML chính thức](../evidence/wp2.4/formal/newman.html)

### Phát hiện và kiểm tra cuối

**Một bug:** EShop lưu nguyên phone ngoài miền, tái hiện qua FR04-001, 004–007 khi dùng DB mới. Bug report có expected/actual và ảnh tái hiện. Đã đăng [bình luận bổ sung trên issue #59](https://github.com/KTPM2026/HW06/issues/59#issuecomment-7433738654). [BUG-FR04-001](../bugs/BUG-FR04-001.md) · [Kiểm tra bằng chứng và gate](wp2.5/final-review.md)

### AI Audit và phần còn mở

[WP2.1](../ai-audit/wp2.1.md) · [WP2.2](../ai-audit/wp2.2.md) · [WP2.3](../ai-audit/wp2.3.md) · [WP2.4](../ai-audit/wp2.4.md) · [WP2.5](../ai-audit/wp2.5.md)

FR-04 đang **REVIEW_REQUIRED**. Sinh viên cần bổ sung Human Extension, lý do Human Audit và ảnh Postman Console. FR04-036 giữ BLOCKED khi thiếu fixture JWT hết hạn hợp lệ. Phê duyệt chuyển sang WP3/WP4 đã được cung cấp cho phần kỹ thuật, còn các việc sinh viên ở FR-04 vẫn mở.

## Pool B — FR-07 Shopping Cart

POST /api/cart, GET /api/cart hỗ trợ read-back. 36 ca AI, 7 VALID và 29 INCOMPLETE do AI đề xuất. 4 PASS, 3 FAIL, 28 EXPLORATORY, 1 BLOCKED. Bug gộp dòng đã tái hiện và bổ sung bằng chứng vào [issue #7](https://github.com/KTPM2026/HW06/issues/7#issuecomment-7433739133). [Phân tích](wp3/api-analysis.md) · [Final review](wp3/final-review.md) · [Human Extension](wp3/human-extension.md) · [AI Audit](../ai-audit/wp3.md)

## Pool C — FR-16 Product Import from CSV

POST /api/admin/import-products nhận JSON, file parser UI có phạm vi riêng. 36 ca AI, 10 VALID và 26 INCOMPLETE do AI đề xuất. 6 PASS, 4 FAIL, 21 EXPLORATORY, 1 BLOCKED, 4 NOT_RUN. Hai lỗi đã tái hiện và được đăng dưới [issue #60 về giá không dương](https://github.com/KTPM2026/HW06/issues/60) và [issue #61 về partial import](https://github.com/KTPM2026/HW06/issues/61). [Phân tích](wp4/api-analysis.md) · [Final review](wp4/final-review.md) · [Human Extension](wp4/human-extension.md) · [AI Audit](../ai-audit/wp4.md)

## Tổng hợp ba API

[Xem bảng tổng hợp](consolidated-review.md) và [việc sinh viên cần thực hiện](../STUDENT_ACTION_ITEMS.md).

## WP5 — CI/CD

Hai sample commit đã chạy local: d29cc9a PASS 3 ca đã chọn (exit 0), 41ecc1c FAIL 1 ca lỗi đã biết (exit 1). Regression trên checkout sạch có 12 assertion fail và vẫn xuất artifacts. Repo bài tập [nhatlank23/23120289_HW06_AI_API](https://github.com/nhatlank23/23120289_HW06_AI_API) là PUBLIC. Hosted Actions đã xác minh [PASS d29cc9a](https://github.com/nhatlank23/23120289_HW06_AI_API/actions/runs/47491524476) và [FAIL 41ecc1c](https://github.com/nhatlank23/23120289_HW06_AI_API/actions/runs/47491526738); SHA và evidence khớp local. [Kiến trúc](../ci/architecture.md) · [Verification và evidence](../ci/verification-report.md) · [AI Audit WP5](../ai-audit/wp5.md)

## WP6 — AI Test Generator

Skill điều phối dùng analyzer/generator/reviewer của WP1 và CLI để tạo draft có nguồn. Ba validation end-to-end, 18 ca mẫu và 10 lỗi input được chặn. Human Review PENDING, sơ đồ do sinh viên tự thiết kế. [Kiến trúc](../generator/architecture.md) · [Validation](../generator/validation-report.md) · [Pseudocode draft](../generator/pseudocode-draft.md) · [AI Audit WP6](../ai-audit/wp6.md)

[Xem review WP0–WP6](review/wp0-wp6.md) và [việc sinh viên cần thực hiện](../STUDENT_ACTION_ITEMS.md).
