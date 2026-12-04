# Coverage Summary

Baseline duy nhất: [fr-04-baseline.json](../../tests/cases/fr-04-baseline.json). Bản xuất review: [Excel](fr-04-baseline.xlsx). Sau commit generation, giữ nguyên hai bản baseline; WP2.2 dùng bản dẫn xuất có thể truy ngược commit.

| Kỹ thuật | Ca được sinh lần đầu | Ca có tag sau hợp nhất | Phase |
|---|---:|---:|---|
| Domain | 27 | 27 | [Partitions](domain.md) |
| State transition | 6 | 6 | [Transition analysis](state.md) |
| Security | 3 | 4 | [Security matrix](security.md) |
| Schema | 0 | 5 | [Response matrix](schema.md) |
| Duy nhất | 36 | 36 | Tags có thể chồng nhau |

36 AI_GENERATED, 36 audit PENDING, 36 execution NOT_RUN, 0 HUMAN_ADDED. 36/36 status chưa có oracle đặc tả. Trong đó 21 ca có đánh dấu khoảng trống bổ sung G1/G2/G4/G5, kể cả khảo sát domain và token hết hạn. Năm ca phone không hợp lệ có oracle về phone, còn trạng thái của các trường khác chưa được quy định (G3).

| Yêu cầu | Truy xuất |
|---|---|
| FR-04 số điện thoại | FR04-001–014; biên 9/10/11/12, prefix, ký tự, kiểu và omission |
| FR-04 tên và địa chỉ | FR04-015–024 và FR04-028–032 |
| FR-04 quyền cập nhật của chủ thể | FR04-033; FR04-034–036 từ chối JWT thiếu/không hợp lệ |
| FR-04 phạm vi trường khác | FR04-027 là metadata vô hại; email ở UI, role đánh giá tĩnh |
| SEC-02 | FR04-034–036 |
| SEC-05, SEC-06 | Đánh giá tĩnh; không tính vào số ca runtime SEC |
| SEC-01,03,04,07 | Đã xét và không áp dụng trực tiếp, xem rationale trong matrix |
| Schema | FR04-001, 002, 025, 028, 034; quyền đặt schema assertion còn tùy hợp đồng |

Gate A/B REVIEW_REQUIRED cho bộ hồ sơ WP2.1; Gate B chưa có independent audit. Gates C/D PENDING. Việc đếm ca khảo sát không đồng nghĩa có 36 oracle hoàn chỉnh hoặc test executable đã phê duyệt.
