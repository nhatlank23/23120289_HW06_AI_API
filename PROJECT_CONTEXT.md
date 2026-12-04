# HW06 — API Testing

Nguyễn Nhật Lân · 23120289 · Kiểm thử phần mềm.

WP0 khảo sát EShop và chuẩn bị phạm vi backend cho A/FR-04, B/FR-07 và C/FR-16. PDF gốc tại thư mục gốc. SUT clone tại sut/eshop-sut, main @ 85af3ba875c88283615e22cb108f13e2fccaf0e9. Công cụ định hướng gồm Postman + Newman và GitHub Actions.

| Thư mục | Nội dung |
|---|---|
| references | Tài liệu tham chiếu bổ sung |
| sut/eshop-sut | Bản clone độc lập, ignore ở cấp project |
| docs/wp0 | Phân tích đề, RTM, môi trường, SUT, API, kế hoạch |
| .agents/skills | Sáu Agent Skills ở vị trí discovery cấp repo |
| tests/cases, tests/postman, tests/data | Ca kiểm thử, bộ Postman, dữ liệu dự kiến |
| evidence/wp0 | JSON smoke và log khởi động |
| bugs | Hồ sơ bug dự kiến |
| ci | Tài liệu CI, workflow dự kiến tại .github/workflows |
| ai-audit | Prompt, log phiên và đầu ra |
| generator | Thiết kế generator sẽ do sinh viên xem xét/thực hiện |
| submission | Đóng gói sau review |

Git ở thư mục gốc theo dõi baseline và thay đổi WP1. SUT có repo Git riêng. WP0 không public repo và không push. Xem PROGRESS.md và DECISIONS.md cho trạng thái hiện tại.

WP1 bổ sung docs/wp1, scripts, tests/templates, tests/framework, tests/postman/demo và evidence/wp1. Ba API được giữ nguyên theo yêu cầu WP1. Xem docs/wp1/skill-architecture.md và docs/wp1/framework.md để sử dụng.
