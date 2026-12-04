# Worksheets ca kiểm thử và review

## 7. AI-generated test cases

Ghi vào JSON array theo [canonical schema](../framework/test-cases.schema.json). Khởi tạo từ mảng rỗng, giữ ID ổn định. [Fixture demo](../framework/demo-cases.json) minh họa đầy đủ trường. Bản nháp do AI sinh dùng AI_GENERATED. Gợi ý rời trong review dùng AI_SUGGESTED nếu được đưa vào JSON. Review bắt đầu PENDING, execution bắt đầu NOT_RUN.

## 8. Human Audit

| Case ID | Ý kiến AI (tùy chọn) | Nhãn sinh viên | Lý do | Correction | Người review | Thời điểm thực |
|---|---|---|---|---|---|---|

AI review dùng bảng riêng. Sinh viên cập nhật audit trong JSON nguồn.

| Finding ID | Case ID | Severity | Description | Evidence | Recommended correction |
|---|---|---|---|---|---|

## 9. Human Extension

| Case ID do sinh viên tự viết | Condition | Vì sao AI bỏ sót | Tham chiếu |
|---|---|---|---|

Thêm ít nhất năm ca sinh viên tự viết/API. Chỉ sinh viên xác nhận nguồn HUMAN_ADDED.
