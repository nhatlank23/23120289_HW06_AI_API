# WP6.5 — Hỗ trợ sinh viên tự thiết kế sơ đồ

Dùng [bảng components](architecture.md) khi chọn cách trình bày. Tự quyết định cách nhóm parser + hashing, các analyzer, writer/reviewer, validator/exporter và audit. Đầu vào từ đặc tả, context, route, MSSV và target count. Điểm nối giữa agent và script là các JSON có thể kiểm tra. Đầu ra chính là baseline, candidate, Excel, coverage và worksheet. Audit theo toàn luồng.

Checklist để sinh viên tự vẽ:

- [ ] Ghi input/output cho từng nhóm và chỉ rõ đâu là agent, script hoặc sinh viên.
- [ ] Thể hiện đường chọn route duy nhất, xử lý input mơ hồ và source hash thay đổi.
- [ ] Thể hiện bốn kỹ thuật, phân biệt điều kiện NOT_SPECIFIED và NOT_APPLICABLE.
- [ ] Có quyết định đủ count, unique và đủ source oracle; thiếu oracle phải được ghi rõ.
- [ ] Có nhánh lỗi validation/export, và vòng quay lại để chỉnh input trước khi dựng lại.
- [ ] Independent Review có verdict đề xuất và correction; Human Gates A–D do sinh viên.
- [ ] Baseline bất biến; candidate có lịch sử; audit có prompt/time/output và trạng thái.
- [ ] Đối chiếu sơ đồ tự vẽ với một sample, đối chiếu lại pseudocode trước khi nộp.

Sinh viên tự chọn sơ đồ cuối sau khi review implementation. Tài liệu này chỉ liệt kê thành phần, luồng dữ liệu và câu hỏi cần quyết định; không có sơ đồ nộp bài.
