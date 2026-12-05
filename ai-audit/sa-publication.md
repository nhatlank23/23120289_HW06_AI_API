# AI Audit — SA-07/SA-08 publication and hosted verification

- Interaction HW06-SA-07-08-PUBLICATION-001. OpenAI Codex Desktop, GitHub CLI 2.83.1, Git and Chrome headless for evidence. Model, exact prompt send timestamp and full UI transcript are UNKNOWN. Client date 05/12/2026 ICT. Run start/update timestamps are in the hosted metadata.
- [Prompt nguyên văn lưu local](sa-publication-prompt.txt). Người dùng phê duyệt repo cá nhân PUBLIC, push source/an toàn và hai nhánh, hai comments và hai issues, chia sẻ ảnh thật. Đã dùng các bản draft đã rà, không đăng nội dung trùng dưới issue mới.
- Quét history và local fixture patterns trước push; đọc lại bốn bài gửi, xác minh ảnh nhúng từ cùng commit. Hai nhánh mới không xuất hiện run từ push trong lần tra cứu đầu, dùng gh workflow run với --ref và mode explicit, lưu metadata, ảnh trang, log và artifacts.
- [Báo cáo chính](../docs/main-report.md) · [CI hosted verification](../ci/verification-report.md) · [Evidence PASS](../evidence/sa-08/ci-demo-pass/run-metadata.json) · [Evidence FAIL](../evidence/sa-08/ci-demo-fail/run-metadata.json). Không có Human Audit / Extension mới và không bắt đầu WP7.
