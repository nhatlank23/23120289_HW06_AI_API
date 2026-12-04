# [BUG-FR04-001] PUT /api/users/me lưu số điện thoại ngoài miền hợp lệ

**Môi trường:** EShop local `http://127.0.0.1:3000`, Windows, Node.js 22.18.0, SQLite riêng, Newman 6.2.3. SUT `85af3ba875c88283615e22cb108f13e2fccaf0e9`.

**Yêu cầu:** SRS FR-04 quy định số điện thoại bắt đầu bằng 0 và gồm 10–11 chữ số. API spec §2.2 định nghĩa cập nhật hồ sơ với PUT /api/users/me.

**Severity đề xuất:** Medium, vì ảnh hưởng tính toàn vẹn số liên hệ trong hồ sơ. **Priority đề xuất:** High, vì cùng lỗi vi phạm quy tắc rõ và lặp lại qua nhiều phân hoạch.

**Tái hiện:** Dùng fixture có Bearer JWT hợp lệ trên instance local, đọc baseline có phone `0987654321`. Gửi PUT /api/users/me với `name: Nguyễn Minh An`, `shipping_address: 12 Đường Mẫu, Quận 3`, `phone: 091234567` và header bài tập `X-Student-Id: 23120289`. Sau đó GET /api/users/me bằng credential của cùng fixture và đọc phone. Có thể chạy năm biến thể qua `node scripts/run-fr04-local.cjs FR04-001 FR04-004 FR04-005 FR04-006 FR04-007`.

**Expected:** Không lưu nguyên phone ngoài miền. Tài liệu hiện chưa quy định mã HTTP hoặc rollback với trường khác.

**Actual:** PUT quan sát HTTP 200 và GET đọc lại `091234567`. Các biến thể 12 chữ số, sai prefix, chứa chữ cái và dấu phân cách cho kết quả tương tự. Tái hiện trên SQLite mới.

**Related cases:** FR04-001, FR04-004, FR04-005, FR04-006, FR04-007.

**Evidence đính kèm khi đăng:** `evidence/wp2.5/BUG-FR04-001-newman-reproduction.png`. Báo cáo chi tiết có tại `bugs/BUG-FR04-001.md` và Newman reproduction JSON tại `evidence/wp2.4/reproduction/newman-sanitized.json` trong checkout bài tập đã duyệt.
