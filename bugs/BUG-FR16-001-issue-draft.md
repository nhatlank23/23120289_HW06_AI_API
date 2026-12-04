# [BUG-FR16-001] Import lưu giá không dương

Local EShop 127.0.0.1:3000, SHA 85af3ba875c88283615e22cb108f13e2fccaf0e9. Nguồn README §6 FR-16. Admin demo, snapshot catalog, POST batch rồi GET đối chiếu. **Expected:** Catalog giữ nguyên khi dòng duy nhất có price 0 hoặc -1. **Actual:** Sau POST, GET /api/products có thêm một dòng giá 0 hoặc -1. Tái hiện trên DB mới bằng node scripts/run-commerce-local.cjs fr-16 FR16-007 FR16-008. Evidence ở evidence/wp4/reproduction. Draft local, chờ quyền đăng.
