# Rủi ro WP0

| ID | Rủi ro | Tác động / xử lý | Trạng thái |
|---|---|---|---|
| R01 | Bộ ba trùng thành viên nhóm | Sinh viên đối chiếu trước khi chốt | Chờ |
| R02 | Schema, status và miền input thiếu trong API spec | Truy nguồn bổ sung hoặc đánh dấu UNKNOWN, giữ riêng hành vi đọc từ code | Mở |
| R03 | CSV và UI giỏ hàng dễ bị tính nhầm vào phạm vi API | Ghi ranh giới UI/JSON backend và xác nhận phạm vi | Mở |
| R04 | Module DB reset lúc khởi động, cart giữ RAM | Instance riêng, tránh dùng DB checkout hoặc dữ liệu dùng chung | Đã kiểm soát ở smoke |
| R05 | Newman chưa có, Docker daemon không sẵn sàng | Newman local ở WP1; Node native đã chạy được | Mở, không chặn WP0 |
| R06 | npm/DNS gặp hạn chế môi trường, HTTP client lần đầu timeout | Quyền mạng đã khôi phục clone/install; curl trực tiếp đã xác minh hai host | Đã khôi phục ở WP0 |
| R07 | README/guide lệch thông tin demo, output có thể có dữ liệu nhạy cảm | Đối chiếu seed, dùng fixture local, hạn chế log metadata | Mở |
| R08 | Thiếu metadata chat chính xác hoặc mốc Moodle | Bổ sung từ nguồn gốc khi hoàn thiện phụ lục và lịch nộp | Chờ |
| R09 | Cấu hình CI và hai run cần chứng cứ thật | Dự trù lưu artifacts/log/link mỗi run, giữ phần chạy thật tách smoke | Mở |
