# Nháp bình luận cho Issue #7 — Bổ sung bằng chứng FR-07

Đích: [KTPM2026/HW06#7](https://github.com/KTPM2026/HW06/issues/7). Trạng thái local: **duplicate cùng hành vi, chờ duyệt bình luận**. Dòng đích/trạng thái dành cho review nội bộ.

## Nội dung đề xuất

Em tái hiện trên SUT `85af3ba875c88283615e22cb108f13e2fccaf0e9`, EShop local `http://127.0.0.1:3000`, Newman 6.2.3. Các request có `X-Student-Id: 23120289`.

Từ giỏ rỗng của người dùng demo, gửi `POST /api/cart` hai lần cho cùng product ID với quantity 1 rồi `GET /api/cart`. FR-07 yêu cầu một dòng quantity 2; thực tế GET trả hai dòng quantity 1. Tái hiện tương tự khi cộng 2+3 và khi giỏ đã có sản phẩm thứ hai. Ba ca FR07-003, FR07-004 và FR07-006 đều lặp lại trên instance mới.

## Bằng chứng để đính kèm sau phê duyệt

[Ảnh log thật FR07-003](../evidence/wp3/newman-reproduction.png) · [JSON đã lọc](../evidence/wp3/reproduction/newman-sanitized.json) · [Bug report](BUG-FR07-001.md).
