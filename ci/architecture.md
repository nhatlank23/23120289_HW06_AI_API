# WP5.1 — Kiến trúc CI

Runner GitHub dùng Ubuntu 24.04 và Node 22.18.0. Checkout project và fetch EShop tại SHA 85af3ba875c88283615e22cb108f13e2fccaf0e9 vào sut/eshop-sut. Cài hai bộ lockfile bằng npm ci. Mỗi collection dùng runner local WP2–WP4, bản sao nguyên văn hai script của SUT, SQLite mới và fixture riêng. FR-04 và FR-07 dùng tài khoản demo riêng; FR-16 dùng phiên admin seed bình thường, credential giữ trong runtime bỏ qua Git. Ready khi seed/HTTP catalog sẵn sàng; mọi request mang X-Student-Id 23120289. Điều phối tuần tự để dùng cùng cổng local 3000.

| Mode | Scope |
|---|---|
| demo-pass | FR04-002, FR07-001, FR16-001. Một case từng API đã PASS trước đó, cùng state assertions. |
| demo-fail | FR04-001. Lỗi validation phone đã tái hiện; giữ assertion thất bại và mã thoát thật. |
| regression | Mọi executable case trong collections chính thức và khảo sát của ba API, kể cả các lỗi sản phẩm. Blocked, file-only và đề xuất chưa được đưa vào collection. |

Runner ghi HTML, JSON đã lọc, console, telemetry và manifest có commit. Thu thập từng collection dù collection trước fail; cuối pipeline vẫn trả non-zero. Trạng thái khảo sát dùng để quan sát, không tự biến thành oracle. Bước upload chỉ lấy thư mục evidence đã lọc, chạy khi test fail. Child runner dừng server qua finally; bước cuối của hosted runner dọn runtime raw. Không cần GitHub secrets cho ba API demo. Tham chiếu [workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) và [GitHub workflow artifacts](https://docs.github.com/en/actions/tutorials/store-and-share-data).

Gate WP5.1: GO cho cấu hình local. Việc xác minh hosted runner phụ thuộc repository/ủy quyền.
