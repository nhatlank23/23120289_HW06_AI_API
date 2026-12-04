# Báo cáo WP0 — Nguyễn Nhật Lân, 23120289

1. **Executive Summary.** WP0 sẵn sàng để sinh viên review. Đã khảo sát đủ 8 trang đề bài, xác định phạm vi API theo ba FR, pin phiên bản SUT và chạy smoke HTTP 200.
2. **Công việc đã thực hiện.** Kiểm kê công cụ, clone SUT, đọc hợp đồng và source, lập RTM, cô lập SQLite để chạy backend, khởi tạo thư mục và audit.
3. **Kết quả phân tích đề.** Đúng một API mỗi Pool A/B/C, bộ ba duy nhất trong nhóm, mục tiêu ≥35 ca AI/API và ≥5 ca sinh viên/API, review từng ca, chứng cứ Postman/Newman, CI/CD hai run, sơ đồ tự vẽ và audit. Điểm 30/30/30/10. Xem assignment-analysis.md và requirement-traceability.md.
4. **API đề xuất.** A/FR-04 PUT /api/users/me để kiểm tra cập nhật hồ sơ. B/FR-07 POST /api/cart để kiểm tra thay đổi số lượng khi thêm trùng. C/FR-16 POST /api/admin/import-products để kiểm tra import lô JSON và trạng thái catalog.
5. **Môi trường.** EShop main @ 85af3ba875c88283615e22cb108f13e2fccaf0e9. Node 22.18.0 và SQLite. Base URL http://localhost:3000, prefix /api. Tiến trình đã dừng sau smoke.
6. **Artifacts.** Các phân tích trong docs/wp0, trạng thái quản lý ở PROJECT_CONTEXT.md, PROGRESS.md, DECISIONS.md và RISKS.md, audit trong ai-audit, bằng chứng trong evidence/wp0.
7. **Bằng chứng.** Hai smoke curl với header MSSV, cùng HTTP 200, JSON array và 5 sản phẩm. Log seed và khởi động được lưu. Lần thử Invoke-WebRequest timeout; nguyên nhân chưa xác định.
8. **Blockers và risks.** Không còn blocker chạy thử backend. Newman chưa trên PATH, Docker daemon chưa chạy, schema/status tài liệu còn thiếu, thông tin tài khoản demo không đồng nhất giữa tài liệu. Chưa có timestamp chat chính xác và transcript UI trong workspace.
9. **Quyết định chờ sinh viên.** Chốt API và đối chiếu nhóm, xác nhận phạm vi backend JSON cho FR-16, thống nhất cách xử lý hợp đồng chưa đủ, phê duyệt kế hoạch các WP tiếp theo.
10. **Bước tiếp theo.** Sinh viên review WP0 và phê duyệt trước khi bắt đầu WP1.
11. **Gate.** CONDITIONAL GO, trạng thái REVIEW_REQUIRED. WP1–WP7 chưa bắt đầu.
