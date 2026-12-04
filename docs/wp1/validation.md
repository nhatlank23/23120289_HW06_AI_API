# Kiểm chứng WP1

Phiên kiểm chứng ngày 04/12/2026 ICT. SUT main @ 85af3ba875c88283615e22cb108f13e2fccaf0e9. Mọi fixture và lần chạy tại đây đều thuộc FRAMEWORK_VALIDATION. Số ca chính thức sinh trong WP1 là 0.

| Kiểm tra | Kết quả | Bằng chứng |
|---|---|---|
| Metadata và link | Sáu SKILL.md qua quick_validate.py của skill-creator và kiểm tra link bằng script dự án | [Log](../../evidence/wp1/validation.log) |
| Discovery | Codex CLI 0.173.0-alpha.4.1, app-server skills/list trả đủ sáu skill repo, enabled true. Lần sandbox chặn state DB; lần được cấp quyền thành công. Thử nghiệm này xác minh discovery qua app-server, chưa kiểm tra UI picker hoặc chạy từng skill trong chat | [Discovery JSON](../../evidence/wp1/skill-discovery.json) |
| Canonical JSON | Demo hợp lệ; kiểm tra âm cho ID trùng, endpoint ngoài phạm vi và HTTP status chưa rõ thiếu lý do | [Schema](../../tests/framework/test-cases.schema.json), [log](../../evidence/wp1/validation.log) |
| Excel | Xuất .xlsx từ JSON và mở lại bằng ExcelJS, kiểm tra ID và tổng số DEMO | [Workbook](../../evidence/wp1/DEMO-test-cases.xlsx), [log](../../evidence/wp1/validation.log) |
| Postman v2.1 | Demo qua JSON Schema draft-04 chính thức. Collection hook và assertion parse được và đã chạy trong Newman | [Postman schema](https://schema.getpostman.com/json/collection/v2.1.0/collection.json), [log](../../evidence/wp1/validation.log) |
| CLI, HTML, JSON | Newman 6.2.3, htmlextra 1.23.1, 1 iteration, 1 request, HTTP 200, 2 assertion pass, exit 0. Sinh HTML, JSON và console | [Run](../../evidence/wp1/smoke-nfrKUm/run.json), [HTML](../../evidence/wp1/smoke-nfrKUm/newman.html), [JSON](../../evidence/wp1/smoke-nfrKUm/newman.json), [console](../../evidence/wp1/smoke-nfrKUm/console.log) |
| Header trên request thật | Header có trong console pre-request và Newman JSON. Node HTTP server ghi nhận 23120289 khi EShop nhận GET /api/products; preload chỉ ghi method/path/header trên bản chạy tách riêng | [Header nhận tại server](../../evidence/wp1/smoke-nfrKUm/received-header.ndjson), [log server](../../evidence/wp1/smoke-nfrKUm/server.stdout.log) |

Smoke dùng localhost qua địa chỉ 127.0.0.1, port 3000. Tiến trình do phiên tạo đã dừng sau kiểm chứng. Chưa chạy các API chính, multipart, hoặc data-driven trên SUT. Multipart là kiểu body framework hỗ trợ khi hợp đồng yêu cầu, ba API đã chọn dùng JSON. Ảnh console Postman nộp bài được thu khi chạy bộ ca chính thức.
