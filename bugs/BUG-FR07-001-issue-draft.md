# [BUG-FR07-001] POST /api/cart tạo hai dòng cho một sản phẩm

SUT 85af3ba875c88283615e22cb108f13e2fccaf0e9, EShop local 127.0.0.1:3000. FR-07 yêu cầu cộng số lượng vào cùng một dòng. Với giỏ rỗng của user demo, thêm id 1 hai lần với quantity 1 và đọc lại GET /api/cart. Kỳ vọng một dòng quantity 2; quan sát hai dòng quantity 1. Cũng tái hiện với số lượng khác và giỏ chứa sản phẩm thứ hai. FR07-003/004/006, priority High, severity Medium. Đính kèm evidence/wp3/reproduction/newman.html và ảnh log đã kiểm chứng khi được phép đăng.
