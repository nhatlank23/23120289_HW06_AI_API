# Hướng dẫn dùng generator

Cài deps dự án bằng npm ci và chạy từ gốc checkout. Trong Codex gọi `$api-test-generator-orchestrator` với ví dụ:

> Dùng sut/eshop-sut/api_specification.md và sut/eshop-sut/README.md. Target POST /api/cart, MSSV 23120289, 35 ca, output generator/runs/cart-review. Giữ Human Review PENDING.

Nếu không thấy trong picker, yêu cầu Codex đọc trực tiếp `.agents/skills/api-test-generator-orchestrator/SKILL.md` và các link rồi áp dụng. Xem discovery evidence trong [validation report](validation-report.md). Skill không cần key bên ngoài để dùng trong phiên agent.

Lệnh thủ công để mở đầu/xuất:

```sh
node generator/generate.cjs prepare --spec sut/eshop-sut/api_specification.md --context sut/eshop-sut/README.md --target "POST /api/cart" --student-id 23120289 --count 35 --output generator/runs/cart-review
# Agent ghi analysis.json, draft.json, review.json, interaction.json theo templates.
node generator/generate.cjs build --output generator/runs/cart-review
```

CLI validate format, hash nguồn, count, duplicate, traced oracle và audit status. Agent thực hiện đọc ngữ nghĩa, phân hoạch và independent review. Sinh viên xác nhận nguồn, quyết định và chỉnh từng ca. Nếu thiếu spec, thiếu nguồn hoặc target bị mơ hồ, thay tài liệu trước khi prepare lại. Nếu draft không đạt count, giải thích thiếu điều kiện; không bù bằng ca trùng. Nếu oracle thiếu, giữ null, chỉ dùng exploratory khi có run được duyệt. Nếu build thành công, dùng output khác cho lần sửa để giữ bản gốc. Mở `artifacts/human-review.md` để bắt đầu review. Không chạy Newman từ generator.
