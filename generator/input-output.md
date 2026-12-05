# Generator input/output contract

`prepare --spec api.md [--context requirements.md] --target "POST /api/cart" --student-id 23120289 --count 35 --output generator/runs/run-name`
và `build --output generator/runs/run-name`. Chạy từ thư mục gốc dự án; npm ci phải xong. Dùng thư mục mới. Parser hỗ trợ API Markdown của EShop với dòng **Endpoint:** và method/path đúng một lần. Ba target có trong canonical WP1. Context tùy chọn nếu nguồn nghiệp vụ nằm riêng.

Agent đọc packet.json và nguồn đầy đủ trước khi ghi bốn file theo [templates](templates.md). Facts phải có dòng thực và phân loại nguồn. Draft phải có target count với mỗi condition/request-scenario riêng. Status/response/state không xác định để null, nêu unknownReason. Case có oracle cần trỏ SPEC_DEFINED. Các nguồn chưa có schema ghi NOT_SPECIFIED và không gắn SCHEMA như coverage đã kiểm chứng. Reviewer cung cấp verdict đề xuất, reason, correction; steps bổ sung là sửa có thể kiểm toán. Không chuyển nhãn AI vào Human Audit.

Build tạo artifacts/api-analysis.json, baseline.json, candidate.json, test-cases.xlsx, coverage.json, audit-findings.json, correction-history.json, human-review.md và ai-audit.json. Kết quả chỉ là draft, Human Audit PENDING, NOT_RUN. Khi có lỗi code trả 1, in nguyên nhân; nếu validation/export không thành công, artifacts hoàn chỉnh không xuất hiện. Có thể chỉnh input chưa hợp lệ rồi build lại; run đã thành công cần thư mục mới cho iteration tiếp theo.
