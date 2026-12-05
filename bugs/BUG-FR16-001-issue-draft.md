# [BUG-FR16-001] POST /api/admin/import-products lưu sản phẩm có giá bằng 0 hoặc âm

Đích dự kiến: KTPM2026/HW06, issue mới nếu rà lại vẫn chưa có duplicate. Tình trạng local: chưa gửi.

## Môi trường và yêu cầu

EShop SHA `85af3ba875c88283615e22cb108f13e2fccaf0e9`, runtime local `http://127.0.0.1:3000`, Newman 6.2.3, SQLite cô lập. SRS FR-16 quy định giá phải dương; API spec §6.3 mô tả request JSON. Severity Medium, priority High vì catalog lưu giá trái quy tắc.

## Tái hiện và kết quả

1. Đăng nhập bằng Admin demo và lấy snapshot catalog qua `GET /api/products`.
2. Gửi `POST /api/admin/import-products` với một sản phẩm tên duy nhất, category có trong seed và price bằng 0. Lặp lại với giá -1 trong ca riêng. Mọi request mang `X-Student-Id: 23120289`.
3. Đọc lại catalog. **Expected:** catalog giữ nguyên. **Actual:** mỗi request thêm một sản phẩm mang nguyên giá 0 hoặc -1. Đã lặp lại trên SQLite mới.

Cases FR16-007 và FR16-008. Mã HTTP được ghi trong log như quan sát.

## Bằng chứng để đính kèm sau phê duyệt

[Ảnh log thật](../evidence/wp4/BUG-FR16-001-newman-reproduction.png) · [JSON đã lọc](../evidence/wp4/reproduction/newman-sanitized.json) · [Bug report](BUG-FR16-001.md).
