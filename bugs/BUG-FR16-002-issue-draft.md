# [BUG-FR16-002] POST /api/admin/import-products lưu một phần lô khi dòng khác có lỗi

Đích dự kiến: KTPM2026/HW06, issue mới nếu rà lại vẫn chưa có duplicate. Tình trạng local: chưa gửi.

## Môi trường và yêu cầu

EShop SHA `85af3ba875c88283615e22cb108f13e2fccaf0e9`, runtime local `http://127.0.0.1:3000`, Newman 6.2.3, SQLite cô lập. SRS FR-16 yêu cầu rollback tất cả khi bất kỳ dòng nào lỗi; API spec §6.3 mô tả request JSON. Severity High, priority High vì catalog bị thay đổi ngay cả khi lô có lỗi.

## Tái hiện và kết quả

1. Đăng nhập Admin demo và lưu snapshot `GET /api/products`.
2. Gửi `POST /api/admin/import-products` gồm một dòng hợp lệ có tên riêng và một dòng tên rỗng. Cả hai dùng giá dương và category seed. Chạy cả hai thứ tự trong hai ca. Mọi request mang `X-Student-Id: 23120289`.
3. Đọc lại catalog. **Expected:** toàn bộ catalog giữ nguyên. **Actual:** response báo dòng thiếu tên và dòng hợp lệ vẫn được lưu, ở cả hai thứ tự. Đã tái hiện trên SQLite mới.

Cases FR16-009 và FR16-010. Phạm vi đo là dữ liệu tồn tại sau import.

## Bằng chứng để đính kèm sau phê duyệt

[Ảnh log thật](../evidence/wp4/BUG-FR16-002-newman-reproduction.png) · [JSON đã lọc](../evidence/wp4/reproduction/newman-sanitized.json) · [Bug report](BUG-FR16-002.md).
