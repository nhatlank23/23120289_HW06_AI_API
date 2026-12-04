# Kế hoạch Work Package

Ước lượng tính bằng giờ công sinh viên và phiên làm việc với AI. Tổng 10 giờ là ngân sách dự kiến theo đề, chưa bao gồm thời gian chờ phê duyệt hoặc CI.

| WP / mục tiêu | Đầu vào và phụ thuộc | Công việc | Deliverables | Tiêu chí chấp nhận / điểm review | Giờ |
|---|---|---|---|---|---|
| WP0 — Khởi tạo và khảo sát | PDF, FR được giao, repo SUT | Đọc đề, RTM, pin SHA, so sánh route, setup và smoke, chuẩn bị audit | Bộ tài liệu này, workspace, smoke | Đủ bằng chứng WP0, sinh viên xác nhận phạm vi và bộ ba duy nhất | 1.0 |
| WP1 — Skills và framework | WP0 duyệt, bài giảng, Node/npm | Ôn kỹ thuật, định nghĩa template và guardrails, Postman env/variables, runner/Newman local, pre-request header và quy ước evidence | Skill/framework nền, cấu hình local, mẫu audit | Sinh viên duyệt quy trình, quan sát header và xác nhận fixture | 1.0 |
| WP2 — FR-04 | WP1, API A đã duyệt, JWT demo, profile fixture | Hướng dẫn AI theo kỹ thuật, audit từng ca, tự thêm ca, chạy, ghi bug có thực | Ca đã audit, collection, evidence và bug nếu có | Mục tiêu ≥35 ca AI, ≥5 ca sinh viên, review oracle phone/profile và chứng cứ | 1.5 |
| WP3 — FR-07 | WP1, API B đã duyệt, catalog, cart riêng | Tạo theo kỹ thuật, audit, tự mở rộng, chạy, xác minh hậu trạng thái | Ca kiểm thử, collection, evidence và bug nếu có | Mục tiêu ≥35 AI, ≥5 ca sinh viên, review trạng thái và tính lặp lại | 1.5 |
| WP4 — FR-16 | WP1, API C đã duyệt, admin demo, DB/catalog cô lập | Tạo theo kỹ thuật, audit, tự mở rộng, chạy, đối chiếu snapshot | Ca kiểm thử, collection, evidence và bug nếu có | Mục tiêu ≥35 AI, ≥5 ca sinh viên, review ranh giới JSON/CSV và oracle nguyên tử | 1.5 |
| WP5 — CI/CD | WP2–4 và cho phép sử dụng repo đích | Pin SUT, chạy staged suite, lưu report, lấy hai sample commits/runs | Workflow, báo cáo Markdown, ảnh và link hai run | Sinh viên kiểm tra một full pass và một fail đúng yêu cầu, bảo toàn bằng chứng ca thật | 1.0 |
| WP6 — Generator | Bài giảng, spec, bài học WP2–4 | Sinh viên tự quyết kiến trúc, tự vẽ sơ đồ, viết pseudocode; xem xét Skill/demo nếu còn thời lượng | Sơ đồ tự vẽ, pseudocode, demo tùy chọn | Sinh viên giải thích từ đầu vào đến đầu ra và tự xác nhận tác giả sơ đồ | 1.0 |
| WP7 — Review và nộp | WP2–6, RTM, deadline Moodle | Đối chiếu mọi mục, review audit, viết critique, tự chấm, tạo ZIP và kiểm tra link | Đủ mục §14, commit log, ZIP, README | Sinh viên duyệt điểm tự chấm, xác nhận quyền công khai repo và tự nộp Moodle | 1.5 |

Trong WP2–4 dùng commit riêng cho từng bước generate, audit, extend, execute. Bằng chứng cần quy về MSSV và hostname thực. Đề xuất giờ và pipeline vẫn chờ sinh viên duyệt.

## Cập nhật WP1 — 04/12/2026 ICT

WP0 được phép chuyển tiếp. WP1 có framework và evidence, trạng thái REVIEW_REQUIRED. Sau phê duyệt WP1, WP2 khởi đầu bằng Gate A cho PUT /api/users/me. Xem [protocol](../wp1/review-gates.md) và [báo cáo WP1](../wp1/final-report.md).
