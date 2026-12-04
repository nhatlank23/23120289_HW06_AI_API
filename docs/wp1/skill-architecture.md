# Kiến trúc Agent Skills

Đã phục hồi bối cảnh từ PROJECT_CONTEXT, PROGRESS, DECISIONS, RISKS, bộ phân tích WP0, plan, audit, API spec, FR và SEC trong checkout main @ 85af3ba875c88283615e22cb108f13e2fccaf0e9. Người dùng xác nhận đã review WP0 và cho phép WP1, yêu cầu giữ ba API đã chọn: PUT /api/users/me, POST /api/cart, POST /api/admin/import-products. Việc kiểm tra trùng bộ ba trong nhóm chưa có bằng chứng riêng.

| Skill | Nhận | Trả |
|---|---|---|
| [api-spec-analyzer](../../.agents/skills/api-spec-analyzer/SKILL.md) | SUT docs, API đã chọn | Contract, gap, conditions → A |
| [api-test-generator](../../.agents/skills/api-test-generator/SKILL.md) | Contract đã duyệt A | Draft theo Domain → State → Security → Schema → Consolidation |
| [api-test-reviewer](../../.agents/skills/api-test-reviewer/SKILL.md) | Draft và nguồn, review độc lập | Findings đề xuất → B |
| [postman-test-builder](../../.agents/skills/postman-test-builder/SKILL.md) | Cases đã review và extension | Collection/env và assertions |
| [api-test-executor](../../.agents/skills/api-test-executor/SKILL.md) | Collection, env, fixtures | Report, evidence, phân loại → D |
| [ai-audit-logger](../../.agents/skills/ai-audit-logger/SKILL.md) | Prompt, output, feedback thật | Audit theo interaction cho toàn pipeline |

Codex tìm skill theo thư mục .agents/skills từ cwd đến gốc repository và có user scope tại ~/.agents/skills. Một skill gồm thư mục cùng tên, SKILL.md có YAML frontmatter name và description, rồi đến hướng dẫn. scripts/, references/, assets/ và agents/openai.yaml là tùy chọn. WP1 chia sẻ worksheets và scripts ở cấp repo để tránh nhân bản. Link tương đối trong skill đã được kiểm tra. Có thể gọi rõ bằng $skill-name ở nơi Codex có bộ chọn, hoặc Codex có thể chọn từ description. Dùng phiên chạy riêng để review độc lập, với cùng nguồn và bản nháp cố định. Trạng thái discovery theo client xem [validation](validation.md).

Nguồn: [Tài liệu OpenAI về Agent Skills](https://learn.chatgpt.com/docs/build-skills).
