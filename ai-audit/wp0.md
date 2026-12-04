# AI Audit — WP0

I use AI tools for the following tasks: WP0 project initialization, assignment and API scope analysis, local setup, smoke verification, and planning.

| Trường | Giá trị |
|---|---|
| AI tool | OpenAI Codex (desktop) |
| Model cụ thể | UNKNOWN |
| Ngày và múi giờ | 04/12/2026 ICT (UTC+07) |
| Giờ gửi prompt chính xác | UNKNOWN. Mốc quan sát đầu tiên của shell là 23:17:47.9270690 ICT, không phải timestamp gửi prompt |
| Prompt | [Nguyên văn tệp đính kèm](wp0-prompt.txt). Tin nhắn bọc nêu rằng tệp đính kèm chứa yêu cầu và kết thúc bằng “## My request:” với phần sau để trống |
| AI output đã lưu | [Báo cáo WP0](../docs/wp0/final-report.md), [phân tích đề bài](../docs/wp0/assignment-analysis.md), [RTM](../docs/wp0/requirement-traceability.md), [khảo sát SUT](../docs/wp0/sut-analysis.md), [phạm vi API](../docs/wp0/api-scope-analysis.md), [môi trường](../docs/wp0/environment-report.md), [kế hoạch](../docs/wp0/implementation-plan.md), [bối cảnh](../PROJECT_CONTEXT.md), [tiến độ](../PROGRESS.md), [quyết định](../DECISIONS.md), [rủi ro](../RISKS.md) |
| Bằng chứng thực thi | [Smoke localhost](../evidence/wp0/smoke-localhost.json), [smoke 127.0.0.1](../evidence/wp0/smoke-127.0.0.1.json), [stdout SUT](../evidence/wp0/retry.stdout.log) |
| Transcript và timestamp UI | UNKNOWN trong workspace. Các tài liệu liên kết là output được ghi trực tiếp trong phiên. Bổ sung transcript gốc nếu có thể xuất từ chat trước khi đóng phụ lục |
| Human Review | Chờ sinh viên review, chưa có verdict |

Phiên này chỉ ghi tương tác WP0 hiện tại. Với mỗi lượt kế tiếp, thêm một mục theo bảng trên và lưu nguyên văn prompt/output cùng thời gian ICT. Nếu cần trỏ tới đầu ra tệp, dùng đường dẫn và ghi lại phiên bản. Dữ liệu nhạy cảm lưu riêng ở ai-audit/private và rà trước khi chia sẻ. Không dùng phần tóm tắt làm transcript nguyên văn.
