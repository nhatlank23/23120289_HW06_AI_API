# Báo cáo WP1 — Nguyễn Nhật Lân, 23120289

1. **Executive Summary.** Nền tảng WP1 đã sẵn sàng review. Sáu skill được app-server phát hiện, Newman demo chạy thành công và có HTML/JSON, cùng header được server quan sát.
2. **WP0 Context Recovery.** Sinh viên cho phép chuyển WP0 → WP1. Giữ PUT /api/users/me, POST /api/cart, POST /api/admin/import-products, đối chiếu checkout SUT đã pin. Tình trạng duy nhất của bộ ba trong nhóm còn chờ xác nhận.
3. **Skills.** Analyzer, generator, reviewer, Postman builder, executor và audit logger có đường dẫn và trách nhiệm trong skill-architecture.md.
4. **Workflow.** Contract → Gate A → sinh ca theo bốn kỹ thuật, hợp nhất và review độc lập → Gate B → sinh viên tự bổ sung → Gate C → Postman/Newman → Gate D. Các gate WP2–4 hiện PENDING.
5. **Canonical.** JSON Schema draft-07 giữ traceability, request JSON/multipart, expected status/body/state, origin, audit và execution. Excel xuất một chiều đã được đọc lại.
6. **Templates.** 12 mẫu được gom vào bốn tài liệu phân tích, ca/review, execution/bug, AI Audit.
7. **Framework.** Lockfile pin Newman 6.2.3 và htmlextra 1.23.1. Có Postman v2.1 demo, environment mẫu, collection hook, runner, báo cáo HTML/JSON và tùy chọn iteration data.
8. **Validation.** Metadata, link, discovery, schema ca, Excel, Postman schema, CLI và HTML đã kiểm tra. Một GET thật HTTP 200, hai assertions pass, exit 0, server quan sát header MSSV.
9. **Evidence và artifacts.** Xem validation.md và evidence/wp1. Các output demo tách khỏi test chính thức.
10. **Git.** Lịch sử local có baseline WP0 và commits WP1. Dùng git log --format=oneline để xem SHA và nội dung commit. Repo local chưa có remote.
11. **Blockers/risk.** Không có blocker review WP1. Chưa kiểm chứng invocation trong UI, multipart và data-driven trong smoke. Audit thiếu timestamp gửi chính xác và transcript UI đầy đủ. Hợp đồng lỗi/schema chưa rõ giữ UNKNOWN.
12. **Quyết định.** Sinh viên xác nhận tính duy nhất bộ ba, chấp thuận WP1 và xử lý ambiguity FR-04 tại Gate A.
13. **WP2.** Sau phê duyệt, bắt đầu với Gate A cho FR-04 trên API đã chọn.
14. **Gate.** CONDITIONAL GO · REVIEW_REQUIRED. WP2 chưa bắt đầu.
