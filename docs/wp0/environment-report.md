# Môi trường WP0

Kiểm tra ngày 04/12/2026, ICT (UTC+07). Workspace ban đầu chỉ có PDF và chưa là Git repo.

| Thành phần | Kết quả |
|---|---|
| Hệ điều hành | Windows NT 10.0.26300, Win32NT |
| Shell | PowerShell Core 7.6.9 |
| Git | 2.47.0.windows.2 |
| Node.js / npm.cmd | 22.18.0 / 10.9.3 |
| Python | 3.14.0 |
| pypdf | 7.2.0, cài vào .wp0-tools để trích đủ 8 trang |
| Docker / Compose | 29.4.0 / v5.1.2, daemon dockerDesktopLinuxEngine không có pipe |
| Newman / PostgreSQL CLI / pdftotext | Không có trên PATH. SQLite chạy qua package Node |
| curl.exe | 8.23.0 |
| Postman Desktop | UNKNOWN, chưa xác minh ứng dụng |

Clone mặc định lỗi DNS GitHub, lần clone được cấp quyền mạng thành công. npm ci mặc định lỗi npm exit handler. Lần có quyền mạng và cache trong .wp0-cache cài 135 package từ lockfile. Không cài toàn hệ thống.

Đã sao chép nguyên văn server.js và database.js vào thư mục runtime riêng có DB mới. NODE_PATH trỏ tới backend/node_modules. Backend tự seed khi tải database.js. Chạy server local, dừng tiến trình do phiên mở sau khi smoke. Lần Invoke-WebRequest đến localhost timeout sau 5 giây. Lần curl --noproxy '*' thành công trên cả 127.0.0.1 và localhost, HTTP 200, JSON array, 5 sản phẩm. Nguyên nhân timeout đầu chưa xác định.

- Host localhost hoặc 127.0.0.1, port 3000, base URL http://localhost:3000, API prefix /api.
- Evidence: ../../evidence/wp0/smoke-localhost.json, smoke-127.0.0.1.json, retry.stdout.log và retry.stderr.log. Header gửi là X-Student-Id: 23120289. Đây là smoke bằng curl.
- Newman và ảnh Postman console thuộc giai đoạn thực thi bài. Backend đã dừng và cần khởi chạy instance mới cho WP sau.
