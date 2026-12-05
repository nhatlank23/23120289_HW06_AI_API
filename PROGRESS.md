# Tiến độ

04/12/2026 ICT. **WP0 — APPROVED TO PROCEED** theo xác nhận của sinh viên trong prompt WP1.

| Hạng mục WP0 | Kết quả |
|---|---|
| Workspace và công cụ | Đã kiểm tra. Docker daemon chưa chạy, Newman chưa có trên PATH |
| Đề bài | Đã đọc đủ 8 trang, có phân tích và RTM |
| SUT | Đã clone, xác định remote, branch và SHA |
| Phạm vi API | Đã rà hợp đồng và source, có một đề xuất mỗi pool |
| Local smoke | HTTP 200 cho localhost và 127.0.0.1. Đã dừng tiến trình sau smoke |
| Cấu trúc và audit | Đã tạo thư mục, .gitignore và audit WP0. Metadata chat chưa truy xuất được đánh dấu UNKNOWN |
| Human Review | Sinh viên cho phép sang WP1, chưa có xác nhận riêng về tính duy nhất trong nhóm |


Ca kiểm thử chính thức, collection, Newman run, bug execution, CI/CD và generator thuộc các WP sau.

## WP1 — APPROVED

Sáu skill đã được app-server phát hiện. Canonical JSON, Excel, Postman demo và Newman HTML/JSON đã kiểm chứng. Một request thật có header MSSV được server ghi nhận. 0 ca chính thức. Sinh viên xác nhận đã phê duyệt WP1 trong prompt HW06-WP2.1-001.

Xem docs/wp1/final-report.md và ai-audit/wp1.md.

## WP2.1 — REVIEW_REQUIRED · CONDITIONAL GO

FR-04 giữ PUT /api/users/me, 36 bản nháp AI_GENERATED, PENDING / NOT_RUN. Contract và baseline chờ review Gate A/B, Gate C/D PENDING. Baseline đã được dùng để thực hiện WP2.2 và chuẩn bị WP2.3. Xem docs/wp2.1/coverage.md và ai-audit/wp2.1.md.

## WP2.2 — REVIEW_REQUIRED · CONDITIONAL GO

AI review độc lập 36 ca FR-04: 13 VALID, 0 INVALID, 23 INCOMPLETE. Candidate và Human Audit workbook đã chuẩn bị; toàn bộ Human Audit PENDING. Sinh viên cho phép chuyển sang chuẩn bị WP2.3; Human Audit từng ca còn PENDING. Xem docs/wp2.2/audit-report.md.

## WP2.3 — WAITING_FOR_STUDENT · CONDITIONAL GO (chuẩn bị)

Đã chuẩn bị oracle resolution cho 23 ca, 36 hàng quyết định để trống, worksheet Human Extension và kế hoạch WP2.4. FR04-036 bị chặn do fixture. Kết thúc giai đoạn chuẩn bị, chưa hoàn thành WP2.3. Chờ sinh viên điền Human Audit và cung cấp ít nhất 5 ca tự thiết kế. WP2.4 chưa bắt đầu.

## WP2.3 — Human Audit labels confirmed · Human Extension pending

Đã ghi nhận 36 nhãn từ sinh viên, reasoning AI giữ riêng. 5 hướng được đồng ý, có 5 AI_SUGGESTED, 0 HUMAN_ADDED được xác nhận. WP2.3 chưa hoàn thành.

## WP2.4 — EXECUTED · REVIEW_REQUIRED

FR-04: 41 ID trong sổ kết quả. 8 PASS, 5 FAIL, 22 EXPLORATORY, 1 BLOCKED, 5 NOT_RUN. Tái hiện 5 FAIL trên DB mới, cùng nhóm validation phone. Evidence ở evidence/wp2.4. FR-07 chưa bắt đầu.

## WP2.5 — REVIEW_REQUIRED

Đã lập BUG-FR04-001 cho 5 ca FAIL, issue draft, ảnh chụp log Newman thực tế và kiểm tra 204 request/header/hostname. Báo cáo chính có phần FR-04. Human Extension, lý do Human Audit, ảnh Postman Console và đăng issue phụ thuộc sinh viên. FR04-036 vẫn BLOCKED. FR-04 chưa hoàn thành toàn bộ, WP3 chưa bắt đầu. Xem docs/wp2.5/final-review.md.

### WP3.1
CONDITIONAL GO. 36 ca baseline đã validate và xuất Excel.

### WP3.2
CONDITIONAL GO. Review AI: 7 VALID, 29 INCOMPLETE.

### WP3.3
CONDITIONAL GO. Có 5 hướng Human Extension, chưa có HUMAN_ADDED.

### WP3.4
CONDITIONAL GO trước Human Review: 4 PASS, 3 FAIL, 28 EXPLORATORY, 1 BLOCKED.

### WP3.5
TECHNICAL_COMPLETED — WAITING_FOR_STUDENT. Một bug được tái hiện; chuyển WP4 theo ủy quyền.

### WP4.1
CONDITIONAL GO. 36 ca baseline, 11 CSV fixture; 7 phép chiếu sang JSON kiểm tra độc lập.

### WP4.2
CONDITIONAL GO. 10 VALID và 26 INCOMPLETE do AI đề xuất.

### WP4.3
CONDITIONAL GO. Chuẩn bị worksheet và năm hướng mở rộng; Human Audit vẫn PENDING.

### WP4.4
CONDITIONAL GO trước Human Review: 6 PASS, 4 FAIL, 21 EXPLORATORY, 1 BLOCKED, 4 NOT_RUN.

### WP4.5
TECHNICAL_COMPLETED — WAITING_FOR_STUDENT. Hai lỗi tái hiện trên DB mới.

### WP4.Cross
TECHNICAL_COMPLETED — WAITING_FOR_STUDENT cho WP3/WP4. Ba API có 113 IDs, 18 PASS, 12 FAIL, 71 EXPLORATORY, 3 BLOCKED, 9 NOT_RUN.

## WP5 — TECHNICAL_COMPLETED · WAITING_FOR_STUDENT

CI workflow, demo PASS/FAIL và clean local regression đã kiểm chứng. GitHub Actions hosted vẫn PENDING. Xem ci/verification-report.md.

## WP6 — TECHNICAL_COMPLETED · WAITING_FOR_STUDENT

Orchestrator phát hiện qua app-server, 3 validation end-to-end, 18 ca mẫu, 10 lỗi đầu vào bị chặn. Sơ đồ tự vẽ, review pseudocode và các việc sinh viên còn pending. Xem generator/validation-report.md.

## Cross-WP review

113 ca lịch sử giữ nguyên; thêm FR-04 final Excel từ canonical JSON. WP7 chưa bắt đầu. Xem docs/review/wp0-wp6.md và STUDENT_ACTION_ITEMS.md.

## GitHub preflight — SA-01 / SA-07 / SA-08

05/12/2026 ICT. GitHub CLI nhatlank23 xác thực ở lần kiểm tra có mạng. KTPM2026/HW06 PUBLIC, Issues bật, viewerPermission READ. SA-01: đã kiểm tra kỹ thuật; chờ duyệt repo cá nhân nhatlank23/23120289_HW06_AI_API và đối chiếu nhóm. SA-07: BUG-FR04-001/#59 và BUG-FR07-001/#7 trùng hành vi, chuẩn bị bình luận có evidence bổ sung; hai FR-16 là draft issue mới sau rà lại. SA-08: đã chuẩn bị runbook dùng đúng hai SHA; hosted verification PENDING. Quét refs/blob và artifacts, không phát hiện mẫu credential/DB trong phạm vi kiểm tra. Chưa đổi remote, tạo repo, push hoặc đăng issue/comment. [Preflight](docs/review/github-preflight.md) · [Runbook](ci/hosted-verification-runbook.md).

## SA-07 / SA-08 — COMPLETE

Repo cá nhân PUBLIC đã tạo và push qua remote personal. Đã đăng hai bình luận #59/#7 và hai issue #60/#61, kèm ảnh thật. Hosted Actions PASS 47491524476 tại d29cc9a và FAIL 47491526738 tại 41ecc1c đã xác minh SHA, exit và artifacts. [CI report](ci/verification-report.md) · [Báo cáo chính](docs/main-report.md). Human Audit/Human Extension và các phần sinh viên khác không thay đổi. WP7 chưa bắt đầu.
