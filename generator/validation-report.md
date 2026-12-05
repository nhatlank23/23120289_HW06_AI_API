# WP6.4 — Generator Validation Report

Ngày 05/12/2026 ICT. Input là API specification và README từ EShop SHA 85af3ba875c88283615e22cb108f13e2fccaf0e9. Dùng ba thư mục validation độc lập. Các ca này là mẫu end-to-end, không tính vào thống kê nộp HW06.

| Target | Ca xuất | Ca thiếu oracle được giữ lại | Kết quả |
|---|---:|---:|---|
| PUT /api/users/me | 6 | 1 | packet → analysis/draft/review → canonical, Excel, coverage và worksheets |
| POST /api/cart | 6 | 1 | cùng pipeline, nguồn và điều kiện độc lập |
| POST /api/admin/import-products | 6 | 1 | cùng pipeline, giá/rollback và gap dedup được phân biệt |

**Script** xác định route, hash, cấu trúc, số lượng và ID; kiểm tra nguồn dẫn, per-technique coverage, phần SCHEMA chưa có nguồn; dựng correction history và xuất Excel. Đã đọc lại 18 hàng Excel để đối chiếu ID, expected, references. **AI agent** phân tích SRS/đặc tả, sinh draft, làm lượt review riêng và ghi reasoning. **Sinh viên** vẫn cần duyệt ngữ nghĩa, tự thêm ca và review evidence nếu chạy ở WP sau.

`node generator/verify-validation.cjs` kiểm tra lại ba build và thử 10 trường hợp lỗi có thật: route/MSSV/count sai, draft thiếu ca, duplicate, nguồn thiếu, oracle không đến từ đặc tả, nhãn VALID khi không có oracle, hash lệch, và overwrite. Tất cả thoát 1 và không ghi đè artifacts đã xuất. Human Review PENDING và execution NOT_RUN trên toàn bộ mẫu.

Codex app-server skills/list trả api-test-generator-orchestrator enabled=true, scope=repo. Kiểm chứng metadata bằng quick_validate.py. Lần validation kỹ thuật dùng cách đọc/áp dụng SKILL.md trực tiếp trong phiên agent, chưa thử thao tác UI picker.

[Mẫu input/output FR-04](validation/fr-04/) · [FR-07](validation/fr-07/) · [FR-16](validation/fr-16/) · [Kết quả kiểm tra](validation/validation-checks.json) · [Discovery](validation/skill-discovery.json)

Gate: GO cho reusable draft generation; chưa phải schema/test execution certification.
