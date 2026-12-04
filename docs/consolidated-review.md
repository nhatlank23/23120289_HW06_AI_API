# Consolidated Review — FR-04, FR-07, FR-16

SUT pin `85af3ba875c88283615e22cb108f13e2fccaf0e9`. Tổng theo case ID duy nhất. Replay, setup/read-back và các ca hạ tầng không được đếm thêm như ca chính. Nhãn audit của FR-04 do sinh viên xác nhận. Hai cột audit WP3/WP4 là đề xuất AI trước Human Review.

| API | AI-generated | AI-suggested | Human-added | VALID / INVALID / INCOMPLETE | PASS / FAIL / EXPLORATORY / BLOCKED / NOT_RUN | Product bugs | Coverage gaps | Evidence / Human Review / WP status |
|---|---:|---:|---:|---|---|---:|---|---|
| FR-04 · PUT /api/users/me | 36 | 5 | 0 | 13 / 0 / 23 (sinh viên, ca gốc) | 8 / 5 / 22 / 1 / 5 | 1 | Schema PUT; fixture JWT hết hạn; năm ca AI_SUGGESTED chưa chạy | HTML/JSON/log/telemetry/ảnh Newman có; Postman Desktop console pending; Human Audit labels confirmed, lý do/extension pending; WP2 còn việc sinh viên |
| FR-07 · POST /api/cart | 36 | 0 | 0 | 7 / 0 / 29 (AI) | 4 / 3 / 28 / 1 / 0 | 1 | HTTP/schema, backend quantity/price/stock, trạng thái seed đã gộp | HTML/JSON/log/telemetry/ảnh Newman có; Postman Desktop console và Human Audit/Extension pending; WP3 technical completed |
| FR-16 · POST /api/admin/import-products | 36 | 0 | 0 | 10 / 0 / 26 (AI) | 6 / 4 / 21 / 1 / 4 | 2 | UI CSV parser, auth role static-only, schema HTTP, duplicate/precision | HTML/JSON/log/telemetry/ảnh Newman có; Postman Desktop console và Human Audit/Extension pending; WP4 technical completed |
| Tổng | 108 | 5 | 0 | 30 / 0 / 78 trong 108 ca baseline | 18 / 12 / 71 / 3 / 9 | 4 | Cần source bổ sung cho response assertions | 113 case IDs; verdict của WP3/WP4 là kết quả kỹ thuật |

## Review chéo và phạm vi kết luận

- Mỗi Pool giữ đúng một API chính. GET/state, login và setup chỉ phục vụ fixture. Không đổi canonical baseline và correction history FR-04.
- FR-07: 3 FAIL quy về gộp dòng. FR07-007 giữ BLOCKED vì không xác lập được trạng thái đã gộp từ hai lần thêm dùng cho ca thứ ba. Các variant thiếu miền backend ở EXPLORATORY.
- FR-16: giá 0/âm và partial import là hai lỗi nghiệp vụ khác nhau. FR16-031–034 là file-only và NOT_RUN qua JSON API; FR16-036 là review quyền tĩnh, không thực hiện ghi bằng non-admin. CSV harness xác minh phép chiếu 7 fixture, không chứng minh parser UI.
- Không có oracle chính thức cho schema response của ba PUT/POST chính. JSON projection lưu dấu hiệu thực thi, không tự suy từ code thành response contract.
- GitHub draft ở local. Log đã lọc, ảnh chụp thật từ Newman hiện hữu và server telemetry có sẵn. Minh chứng Console của Postman Desktop vẫn là mục phải bổ sung.
- Excel baseline và final của WP3/WP4 xuất từ canonical JSON. Human Audit worksheet liên kết reason/correction, giữ PENDING. Các hướng mở rộng không được tính thành ca do sinh viên thiết kế.

[FR-04](wp2.5/final-review.md) · [FR-07](wp3/final-review.md) · [FR-16](wp4/final-review.md) · [Student Action Items](../STUDENT_ACTION_ITEMS.md)

**Final gate: TECHNICAL_COMPLETED — WAITING_FOR_STUDENT cho WP3/WP4.** Chờ các phần sinh viên chịu trách nhiệm và phê duyệt bước tiếp theo. WP5–WP7 chưa bắt đầu.

## Kiểm tra nghiệm thu

Baseline, candidate, final và review khớp 36 ID cho từng WP. Áp dụng correction history tái tạo chính xác candidate. Mở lại bốn workbook để đối chiếu ID và execution. Collections đạt JSON Schema Postman v2.1. Đối chiếu 327 request telemetry của WP3/WP4, gồm 323 request Newman và 4 request readiness, đều đúng MSSV; log chính và tái hiện có cùng ID thất bại. Source SUT và artifacts WP2 giữ nguyên.
