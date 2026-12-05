# Quyết định và đề xuất

| ID | Trạng thái | Nội dung |
|---|---|---|
| D01 | Sinh viên đã chỉ định qua prompt | Chỉ WP0, phạm vi FR-04/07/16. Định hướng Postman/Newman và GitHub Actions. Dừng ở cổng review |
| D02 | Giữ phạm vi theo prompt WP1 | PUT /api/users/me, POST /api/cart, POST /api/admin/import-products. Đối chiếu tính duy nhất trong nhóm còn chờ |
| D03 | Chờ sinh viên xác nhận | FR-16 giới hạn hợp đồng JSON backend; ghi nhận định dạng/parser CSV ở tầng UI. Các trường/status chưa đặc tả được đánh dấu UNKNOWN |
| D04 | Thực hiện trong WP0, chưa phê duyệt cho WP sau | npm ci theo lockfile; smoke trên bản sao nguyên văn hai script và DB tách riêng, dừng server sau smoke |
| D05 | Thực hiện WP1 | Cài Newman local và smoke trên instance cô lập. Ước lượng của các WP sau vẫn là đề xuất |
| D06 | Chờ sinh viên xác nhận | Thu metadata và export nguyên văn output chat khi cần đóng phụ lục audit, và dùng lịch Moodle xác định hạn |

WP0: sinh viên xác nhận đã review và cho phép sang WP1 trong prompt HW06-WP1-001. WP1: đã được sinh viên xác nhận phê duyệt trong prompt HW06-WP2.1-001. JSON canonical, Excel xuất một chiều và skills repo-scoped là quyết định triển khai WP1.

WP2.1 giữ PUT /api/users/me, baseline generation chờ sinh viên review. Oracle còn thiếu và nguồn fixture token hết hạn chưa được xác nhận.

D07 — Người dùng đồng ý chuyển sang chuẩn bị WP2.3 trong HW06-WP2.3-001. Quyết định audit theo từng ca, oracle phản hồi, nguồn fixture và Human Extension vẫn chờ sinh viên.

D08 — Sinh viên xác nhận 13 VALID và 23 INCOMPLETE trong HW06-WP2.4-001, cho phép chạy phần có oracle. Đã chạy chính thức 13 ca và khảo sát riêng 22 ca.

D09 — Sinh viên đồng ý năm hướng. Thiết kế AI ghi AI_SUGGESTED; chờ sinh viên tự hoàn thiện, xác nhận nguồn và lý do trước khi ghi HUMAN_ADDED. Chưa chốt atomicity, response schema hay nguồn fixture hết hạn.

D10 — WP2.5 gom FR04-001 và FR04-004–007 thành BUG-FR04-001. Severity Medium và priority High là đề xuất triage. Issue chỉ ở dạng draft local, chờ repo đích và quyền đăng.

D11 — Giữ 22 EXPLORATORY, 1 BLOCKED, 5 NOT_RUN và 0 HUMAN_ADDED. Chờ sinh viên duyệt FR-04 và cho phép trước WP3.

- WP3.1 Giữ POST /api/cart theo API spec §4.2.

- WP3.2 Human Decision và Reasoning giữ PENDING.

- WP3.3 Thực thi kỹ thuật trước Human Review theo yêu cầu người dùng.

- WP3.4 Tách operational assertions và oracle FR-07; giữ exploratory riêng.

- WP3.5 Issue local draft; chờ quyền đăng và review sinh viên.

- WP4.1 Chỉ chọn POST /api/admin/import-products cho backend.

- WP4.2 Không đưa RBAC static review vào verdict runtime.

- WP4.3 Dùng snapshot catalog trước/sau, chạy kỹ thuật trước Human Review.

- WP4.4 Run chỉ dùng Admin seed thông thường và request auth vắng để quan sát.

- WP4.5 Hai draft local; review quyền chỉ tĩnh. Mở consolidated review.

- WP4.Cross Dừng sau review chéo. Không bắt đầu WP5–WP7.

D12 — WP5 demo-pass chỉ chạy FR04-002/FR07-001/FR16-001, demo-fail tái hiện FR04-001. Regression độc lập, giữ thất bại. Chờ quyền repo để verify hosted.

D13 — WP6 CLI deterministic so sánh nguồn và trace. Agent xử lý ngữ nghĩa/sinh/review. Sơ đồ tự vẽ và duyệt pseudocode thuộc sinh viên. Ca validation không vào thống kê chính.
