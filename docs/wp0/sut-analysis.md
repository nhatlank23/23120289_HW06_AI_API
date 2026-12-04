# Khảo sát SUT EShop

Checkout tại sut/eshop-sut, branch main, commit 85af3ba875c88283615e22cb108f13e2fccaf0e9, remote https://github.com/ttbhanh/eshop-sut. Nguồn định phiên bản tại https://github.com/ttbhanh/eshop-sut/tree/85af3ba875c88283615e22cb108f13e2fccaf0e9.

| Thành phần | Nguồn và vai trò |
|---|---|
| README.md | SRS §2 FR-04, §4 FR-07, §6 FR-12/14/15/16, §9 SEC-01–07 |
| api_specification.md | Hợp đồng REST, các mục §1–6 |
| setup_guide.md | Hướng dẫn Node ≥18, backend cổng 3000, Web 5173, Admin 5174, Expo tùy chọn |
| backend | Node.js CommonJS, Express 5, SQLite3 6, JWT, body-parser, CORS theo package.json. server.js định tuyến, database.js tạo schema và seed, có sẵn DB tracked |
| frontend-web và frontend-admin | React/Vite/Tailwind, UI người mua và Admin |
| frontend-mobile | React Native/Expo, ngoài phạm vi backend HW06 |

SPEC_DEFINED: đăng nhập bằng email/mật khẩu rồi gửi JWT trong Authorization Bearer (§1.2 của API spec, FR-02). README nêu hai tài khoản demo admin và user. Setup guide và README không thống nhất mật khẩu admin. Khi cần, đối chiếu seed database.js:84–115, chỉ dùng fixture của local. Giá trị xác thực không sao chép vào báo cáo. Seed gồm danh mục, user demo, sản phẩm, coupon. Đơn hàng và dữ liệu thêm về sau phụ thuộc cơ sở dữ liệu phiên chạy.

Setup guide §1 mô tả npm install, node database.js, node server.js. CODE_OBSERVED: database.js:4,13–20,117 khởi tạo lại các bảng khi module được tải và DB nằm cạnh script. server.js:4 tải module. WP0 dùng npm ci và thư mục chạy riêng chứa bản sao nguyên văn hai script, giữ DB tracked ở checkout. Xem environment-report.md cho kết quả. Chỉ backend cần thiết cho smoke; frontend là tài liệu đối chiếu ranh giới trách nhiệm.
