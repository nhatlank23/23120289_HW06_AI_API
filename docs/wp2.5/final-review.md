# WP2.5 — Final Review FR-04

SUT main tại 85af3ba875c88283615e22cb108f13e2fccaf0e9. Review dựa vào dữ liệu đã chạy WP2.4; WP2.5 kiểm tra bằng chứng offline, không chạy lại SUT.

## Evidence checklist

| Hạng mục | Kết quả xác minh |
|---|---|
| Newman HTML | Đủ bốn report formal, reproduction, exploratory và setup-retry. Formal có 5 assertion fail của 5 ca; reproduction lặp đúng 5 ca. |
| Execution logs và reproduction | Đủ console log, JSON đã lọc, telemetry và stdout/stderr. Tái hiện trên DB riêng sử dụng lại 5 ID, không tăng số ca duy nhất. Lần setup-retry là lỗi script, không tính thành ca FAIL FR-04. |
| MSSV | 204/204 request có header 23120289. Đối chiếu từng dòng telemetry server với request trong JSON Newman và tổng số dòng header trong console. |
| Hostname | 204/204 URL trong Newman có hostname 127.0.0.1 và port 3000, cùng method/path với telemetry server. |
| Ảnh bug | Có PNG chụp viewport của log Newman reproduction hiện hữu hiển thị FR04-001, header, PUT, GET và assertion lỗi. Đây là ảnh log đã lưu. |
| Ảnh Postman Console | Còn thiếu. Cần sinh viên chụp từ lần chạy thật trong Postman Desktop theo hướng dẫn bên dưới. |
| GitHub Issue | Có draft và ảnh. Repo HW06 local chưa cấu hình remote, chưa có quyền/ủy quyền cụ thể để đăng. |

### Chụp Postman Console thật

1. Khởi động instance EShop local cô lập theo framework. Import collection và template environment FR-04 vào Postman Desktop, điền credential fixture local và chọn environment.
2. Mở **Postman Console** trước khi chạy. Chạy collection với setup/auth và FR04-001 để hook collection thật sự gửi `X-Student-Id: 23120289`. Mở log của PUT tương ứng, hiển thị dòng hook, method, URL local và Case ID.
3. Chụp màn hình thật, chọn vùng có header MSSV và URL. Tránh vùng có token, mật khẩu hoặc raw body chứa dữ liệu nhạy cảm. Lưu ảnh vào evidence và đính kèm ảnh bug khi được phép đăng issue.

## Kiểm tra deliverables và traceability

| Hạng mục | Tình trạng |
|---|---|
| FR-04 phone, hồ sơ và ownership | FR04-001–007 kiểm tra miền phone. FR04-028–033 kiểm tra lưu hồ sơ, đọc lại, ghi lặp và cô lập A/B. 001/004–007 truy tới BUG-FR04-001. |
| SEC-01–07 và schema | Có ma trận applicability. SEC-02 được khảo sát ở 034–035, 036 thiếu fixture. SEC-05/06 có phân tích tĩnh; không quy đổi thành dynamic pass. Chưa có schema PUT để làm oracle. |
| Canonical và thống kê | 41 ID duy nhất; 36 AI_GENERATED, 5 AI_SUGGESTED, 0 HUMAN_ADDED. 13 ca chấm chính thức (8 PASS, 5 FAIL), 22 EXPLORATORY, 1 BLOCKED, 5 NOT_RUN. |
| Human Audit | 36 nhãn được sinh viên xác nhận (13 VALID, 23 INCOMPLETE, 0 INVALID). Thiếu lý do riêng do sinh viên viết; giữ riêng AI reasoning. |
| Human Extension | 5 hướng được đồng ý; chỉ có 5 bản AI_SUGGESTED. Việc sinh viên tự thiết kế ít nhất 5 ca và nêu lý do AI bỏ sót đang pending. |
| Postman Collection | Hai collection tại tests/postman/fr-04 ánh xạ đầy đủ với 13 ID chính thức và 22 ID khảo sát, có environment mẫu. |
| Bug report | Một BUG-FR04-001 có 5 ca và evidence tái hiện, kèm GitHub draft. |
| AI Audit | Có prompt/đầu ra và giới hạn metadata theo từng phiên. Cần transcript UI gốc nếu có thể xuất để hoàn thiện phụ lục toàn bài. |
| Git history | Generation d722661, audit d79f6f5, worksheet 08c2bc8, Postman c9aeb42, evidence 332c487; WP2.5 ghi commit riêng. |

## Gate

WP2.5 đủ nội dung báo cáo và sẵn sàng review. FR-04 chưa hoàn thành toàn bộ. Chờ Human Extension và lý do Human Audit của sinh viên, ảnh Postman Console và quyết định repo/quyền đăng issue. FR04-036 vẫn BLOCKED nếu không có fixture JWT hết hạn hợp lệ. Dừng trước WP3, chờ phê duyệt.
