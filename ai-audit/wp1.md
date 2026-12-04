# AI Audit — WP1

I use AI tools for the following tasks: WP1 skill authoring, testing framework implementation, dry-run validation, and project documentation.

| Trường | Giá trị |
|---|---|
| Interaction ID | HW06-WP1-001 |
| AI tool | OpenAI Codex desktop. Phiên discovery riêng dùng Codex CLI 0.173.0-alpha.4.1 |
| Model | UNKNOWN |
| Ngày / giờ gửi prompt | 04/12/2026 ICT. Giờ gửi chính xác UNKNOWN |
| Full prompt | [Nội dung tệp đính kèm nguyên văn](wp1-prompt.txt). Tin nhắn bọc trỏ tới tệp và phần My request để trống |
| Actual output | [Báo cáo WP1](../docs/wp1/final-report.md), [sáu skill và kiến trúc](../docs/wp1/skill-architecture.md), [framework](../docs/wp1/framework.md), [schema](../tests/framework/test-cases.schema.json), [templates](../tests/templates), [scripts](../scripts), [protocol](../docs/wp1/review-gates.md), [kết quả và evidence](../docs/wp1/validation.md), [tracking](../PROGRESS.md) |
| Human feedback | Cho phép chuyển từ WP0 sang WP1 và yêu cầu giữ API scope WP0 theo prompt. WP1 chưa review |
| Corrections | Sửa ràng buộc type điều kiện trong JSON Schema sau lỗi Ajv; chạy lại validation. Discovery retry sau khi sandbox chặn mở state DB |
| Transcript | Chưa truy xuất được transcript UI nguyên văn cho toàn phiên và timestamp của chat. Khi đóng phụ lục, sao chép nguyên văn prompt, trả lời và thông tin thời gian hiển thị từ nguồn chat; đối chiếu với artifacts này. Mục chưa có giữ UNKNOWN |

Prompt local được giữ ngoài Git. Không suy diễn quyết định sinh viên từ việc AI chạy tooling. Xem [mẫu ghi các tương tác tiếp theo](../tests/templates/ai-audit.md).
