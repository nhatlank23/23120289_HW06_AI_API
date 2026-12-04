# AI Audit WP4

- Interaction HW06-WP3-WP4-001 phần WP4, OpenAI Codex Desktop. Model, timestamp gửi prompt và transcript giao diện đầy đủ UNKNOWN. Ngày phiên 05/12/2026 ICT.
- [Prompt nguyên văn lưu local](wp3-wp4-prompt.txt). [Output và review](../docs/wp4/final-review.md). [Timestamp và số liệu thực thi](../evidence/wp4/execution/newman-sanitized.json).
- Cùng Agent Skills đã đọc trong WP3. Rà baseline độc lập trước chạy. Nhận ra các ca file-only không phù hợp JSON contract, và giữ role review ở phạm vi tĩnh. Không có metadata phê duyệt Human Audit hoặc Human Extension trong prompt.
- Hai nhóm failed state được tái hiện trên SQLite mới. Evidence JSON đã lọc raw credentials; ảnh là log Newman thật từ lần tái hiện. Hai GitHub issue draft local, chưa đăng.
