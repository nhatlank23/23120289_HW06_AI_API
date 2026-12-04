# Human Audit FR-04 — xác nhận sinh viên

Nguồn là yêu cầu WP2.3/WP2.4 ngày 05/12/2026 ICT. Thời điểm ghi nhận: 2026-12-04T17:08:59.677Z.

- FR04-001–007 và FR04-028–033: VALID.
- FR04-008–027 và FR04-034–036: INCOMPLETE.
- Tổng 13 VALID, 23 INCOMPLETE, 0 INVALID.

Sinh viên trực tiếp cung cấp nhãn theo nhóm ID, chưa cung cấp reasoning riêng từng ID. Cột dưới giữ nguyên reasoning của AI từ WP2.2. Không gộp reasoning AI làm nhận xét sinh viên.

| ID | Quyết định sinh viên | Lý do AI WP2.2 | Nhận xét riêng của sinh viên |
|---|---|---|---|
| FR04-001 | VALID | 9 chữ số dưới cận 10. Oracle là không lưu nguyên số sai; trạng thái trường khác chưa rõ. | Chưa cung cấp |
| FR04-002 | VALID | 10 chữ số bắt đầu 0 đúng cận dưới. GET xác minh dữ liệu đã ghi. | Chưa cung cấp |
| FR04-003 | VALID | 11 chữ số bắt đầu 0 đúng cận trên; khác lớp biên với ca 002. | Chưa cung cấp |
| FR04-004 | VALID | 12 chữ số ngay ngoài cận trên. | Chưa cung cấp |
| FR04-005 | VALID | Độ dài hợp lệ, sai prefix 0, cô lập điều kiện prefix. | Chưa cung cấp |
| FR04-006 | VALID | Chuỗi có chữ cái dù đúng độ dài ký tự, vi phạm yêu cầu chữ số. | Chưa cung cấp |
| FR04-007 | VALID | Dấu phân cách khiến giá trị thô không thỏa dạng chữ số; đặc tả bỏ ngỏ chuẩn hóa. | Chưa cung cấp |
| FR04-008 | INCOMPLETE | Khoảng trắng cuối có thể được trim hoặc từ chối. Không có oracle chuẩn hóa. | Chưa cung cấp |
| FR04-009 | INCOMPLETE | Chữ số fullwidth kiểm tra phạm vi Unicode. Đặc tả không nói ASCII hay chuẩn hóa. | Chưa cung cấp |
| FR04-010 | INCOMPLETE | Chuỗi rỗng có thể biểu diễn xóa phone. Quy tắc số hợp lệ chưa định nghĩa thao tác xóa. | Chưa cung cấp |
| FR04-011 | INCOMPLETE | JSON null kiểm tra nullable trực tiếp. Tài liệu chỉ đưa mẫu chuỗi. | Chưa cung cấp |
| FR04-012 | INCOMPLETE | Bỏ phone kiểm tra semantics PUT một phần, khác null/rỗng. | Chưa cung cấp |
| FR04-013 | INCOMPLETE | JSON number mất khả năng biểu diễn số 0 đầu; coercion không được mô tả. | Chưa cung cấp |
| FR04-014 | INCOMPLETE | Mảng một phần tử kiểm tra coercion container, khác JSON number. | Chưa cung cấp |
| FR04-015 | INCOMPLETE | Bỏ name kiểm tra có bắt buộc gửi field trong PUT hay không. | Chưa cung cấp |
| FR04-016 | INCOMPLETE | name=null kiểm tra clear/nullable. Ví dụ name dạng chuỗi không quyết định được. | Chưa cung cấp |
| FR04-017 | INCOMPLETE | name rỗng khác null. Không có quy tắc tên tối thiểu cho endpoint. | Chưa cung cấp |
| FR04-018 | INCOMPLETE | name dạng số kiểm tra coercion. Hợp đồng không định kiểu bắt buộc. | Chưa cung cấp |
| FR04-019 | INCOMPLETE | Bỏ địa chỉ phân biệt giữ giá trị, bắt buộc gửi hoặc clear. | Chưa cung cấp |
| FR04-020 | INCOMPLETE | Địa chỉ null kiểm tra clear/nullable, chưa có oracle. | Chưa cung cấp |
| FR04-021 | INCOMPLETE | Địa chỉ rỗng kiểm tra khả năng xóa bằng chuỗi rỗng. | Chưa cung cấp |
| FR04-022 | INCOMPLETE | Địa chỉ dạng số kiểm tra coercion, khác null và thiếu key. | Chưa cung cấp |
| FR04-023 | INCOMPLETE | Tên tiếng Việt là dữ liệu có ý nghĩa; cách so sánh Unicode và quy tắc chấp nhận chưa được định nghĩa. | Chưa cung cấp |
| FR04-024 | INCOMPLETE | Địa chỉ có dấu câu hợp lý; “giữ đúng thông tin” chưa là predicate tái lập. | Chưa cung cấp |
| FR04-025 | INCOMPLETE | Không có payload khác JSON object rỗng; thiếu cả state oracle lẫn schema thực. | Chưa cung cấp |
| FR04-026 | INCOMPLETE | Object rỗng có thể no-op, bị từ chối hoặc bị diễn giải khác. Chưa có contract. | Chưa cung cấp |
| FR04-027 | INCOMPLETE | Metadata vô hại thăm dò thuộc tính dư; yêu cầu phạm vi trường không phân giải reject/ignore. | Chưa cung cấp |
| FR04-028 | VALID | Đủ ba trường và hai lần đọc qua hai phiên A kiểm tra persistence; SCHEMA chỉ là quan sát. | Chưa cung cấp |
| FR04-029 | VALID | Giữ hai trường bằng snapshot phân biệt thao tác chỉ đổi tên với PUT thiếu field. | Chưa cung cấp |
| FR04-030 | VALID | Giữ hai trường bằng snapshot phân biệt thao tác chỉ đổi địa chỉ với PUT thiếu field. | Chưa cung cấp |
| FR04-031 | VALID | Hai payload khác nhau và hai read-back bắt được cập nhật sai thứ tự; không trùng test lặp. | Chưa cung cấp |
| FR04-032 | VALID | Hai request giống nhau kiểm tra giá trị hồ sơ quan sát được. Side effects ẩn ngoài oracle. | Chưa cung cấp |
| FR04-033 | VALID | Hai snapshot và hai danh tính chứng minh cô lập A/B trong luồng được phép. Không chứng minh SEC-06. | Chưa cung cấp |
| FR04-034 | INCOMPLETE | Snapshot giữ nguyên chưa đủ để chứng minh xử lý thiếu xác thực. Tag SCHEMA chỉ là quan sát. | Chưa cung cấp |
| FR04-035 | INCOMPLETE | Chuỗi không phải JWT khác trường header vắng. Snapshot giữ nguyên chưa chứng minh request bị từ chối. | Chưa cung cấp |
| FR04-036 | INCOMPLETE | Login thông thường của SHA đã pin không cấu hình expiry; chờ không tạo token hết hạn đã xác thực. | Chưa cung cấp |
