# [BUG-FR16-002] Import lưu một phần khi lô có lỗi

Local EShop 127.0.0.1:3000, SHA 85af3ba875c88283615e22cb108f13e2fccaf0e9. Nguồn README §6 FR-16. Admin demo, snapshot catalog, POST batch rồi GET đối chiếu. **Expected:** Lô có dòng tên rỗng phải rollback toàn bộ. **Actual:** Sau POST, dòng có tên hợp lệ vẫn xuất hiện ở cả hai thứ tự. Tái hiện trên DB mới bằng node scripts/run-commerce-local.cjs fr-16 FR16-009 FR16-010. Evidence ở evidence/wp4/reproduction. Draft local, chờ quyền đăng.
