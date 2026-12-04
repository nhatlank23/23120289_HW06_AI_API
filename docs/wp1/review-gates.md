# Human Review Gates — WP2 đến WP4

Mỗi FR có một bảng riêng dựa trên mẫu dưới đây. Tất cả ở PENDING tại WP1. Chỉ sinh viên ghi người duyệt, thời điểm và quyết định có thật, kèm liên kết version hoặc commit. Ghi REVIEW_REQUIRED khi gửi bộ hồ sơ cho sinh viên. Nếu hợp đồng, ca hoặc bằng chứng đổi đáng kể, đưa gate bị ảnh hưởng trở lại REVIEW_REQUIRED.

| Gate | Điều kiện để gửi sinh viên review | Quyết định cần ghi | Trạng thái WP1 |
|---|---|---|---|
| A · API Analysis | Contract có nguồn, conditions và gap | Xác nhận business rules, oracle, và xử lý ambiguity | PENDING |
| B · AI-generated Cases | JSON validate, findings độc lập các kỹ thuật | Audit từng ca VALID/INVALID/INCOMPLETE, lý do và sửa ca sai/thiếu | PENDING |
| C · Human Extension | B đã rà | Sinh viên tự tạo ít nhất 5 ca/API, ghi lý do AI bỏ sót và nguồn HUMAN_ADDED | PENDING |
| D · Execution | Các ca hợp lệ đã chuyển sang Postman, có báo cáo thật và triage | Xác minh execution, bằng chứng, bug và các ca cần chạy lại | PENDING |

Luồng: contract → A → sinh ca theo từng kỹ thuật → review độc lập → B → sinh viên mở rộng → C → Postman/Newman → D. AI Audit ghi xuyên suốt. Chỉ đưa ca READY về mặt nội dung vào suite sau B/C, với trạng thái audit VALID do sinh viên ghi và oracle đủ để chạy. Sau khi sửa ca bị INVALID/INCOMPLETE, sinh viên review lại và giữ lịch sử correction.
