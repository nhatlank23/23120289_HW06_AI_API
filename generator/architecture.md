# WP6.2 — Generator Architecture

Input là Markdown API spec của EShop, Markdown yêu cầu nghiệp vụ tùy chọn, target method/path, MSSV, số ca mong muốn và thư mục mới. CLI cố ý bám canonical schema WP1, hỗ trợ ba target EShop đã chọn. Phần Agent không gọi HTTP SUT hay tool tấn công. Script là cổng xác định cấu trúc, nguồn và tính nhất quán; không tự đánh giá semantics của một đoạn nguồn.

| Component | Trách nhiệm / dữ liệu | Chủ thể |
|---|---|---|
| Specification Parser | Dò endpoint duy nhất theo method/path, đánh số dòng, ghi SHA256 hai nguồn vào packet | scripts deterministic |
| Requirement Analyzer | Tách SPEC_DEFINED, CODE_OBSERVED, ASSUMPTION, UNKNOWN, đánh dấu thêm tham chiếu có dòng | api-spec-analyzer |
| Domain Analyzer | Phân hoạch và BVA theo constraint có thật | api-test-generator, phase Domain |
| State Transition Analyzer | Xác định event, guard, state có thể quan sát và setup | api-test-generator, phase State |
| Security Analyzer | Map SEC-01–07 theo applicability, review kiểm soát phòng thủ | api-test-generator, phase Security |
| Schema Analyzer | Tách trường yêu cầu khỏi trường chưa đặc tả; xác minh oracle được công bố | api-test-generator, phase Schema |
| Test Case Generator | Tạo draft đã trace, consolidation và target count | api-test-generator |
| Independent Reviewer | Đọc draft và nguồn trong lượt review riêng, đề xuất correction, giữ human pending | api-test-reviewer |
| Coverage Validator | Validate schema, duplicates, reference locators, applicable coverage, thiếu oracle và nhãn review | scripts deterministic |
| Artifact Exporter | JSON baseline/candidate, Excel, coverage/audit/worksheet | CLI + exporter WP1 |
| AI Audit Logger | Ghi prompt, actual output, tool và timestamp nếu biết, paths metadata | ai-audit-logger + manifest timestamp |

Packet chứa section nguồn. Agent author analysis.json, draft.json, review.json và interaction.json. CLI chỉ build sau khi điều kiện nguồn, format và count đạt. Correction hiện có phạm vi steps, để giữ baseline immutable và buộc các thay đổi oracle phải review lại từ nguồn. Artifacts viết vào thư mục staging, chuyển sang artifacts khi export thành công. Gate Human A xác nhận oracle/gaps; B audit từng ca; C tự mở rộng; D xem thực thi ở WP tương ứng. WP6 validation không công nhận bất kỳ gate sinh viên nào.

Gate WP6.2: GO cho implementation và kiểm chứng. Đọc [contract](input-output.md) khi dùng CLI.
