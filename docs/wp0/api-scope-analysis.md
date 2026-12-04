# Phạm vi API theo FR

Tất cả đường dẫn tương đối với http://localhost:3000. Nguồn trong checkout 85af3ba875c88283615e22cb108f13e2fccaf0e9. SPEC_DEFINED là yêu cầu từ README/SRS hoặc API spec. CODE_OBSERVED là đọc tĩnh, riêng smoke catalog có evidence. UNKNOWN là hợp đồng chưa quy định hoặc dữ liệu chưa kiểm chứng. ASSUMPTION là giả định làm việc chờ duyệt. Các endpoint có JSON request dùng Content-Type: application/json. Các route chính và route đọc hồ sơ/giỏ hàng dùng Authorization: Bearer <token>. Header X-Student-Id áp dụng theo đề §6.

## Pool A — FR-04

| Vai trò | API | Hợp đồng và quan sát |
|---|---|---|
| Đề xuất chính | PUT /api/users/me | SPEC_DEFINED: JWT của chính người dùng, JSON name, shipping_address, phone, không có path/query param. Chỉ thay đổi ba trường hồ sơ, số điện thoại bắt đầu 0 và 10–11 chữ số, không được tự đổi role. Email bị khóa trên UI. UNKNOWN: yêu cầu từng trường khi gửi thiếu, định dạng lỗi, mã trạng thái và success schema. CODE_OBSERVED: 200 object message, 500 object error khi lỗi ghi DB. |
| Phụ trợ và ứng viên | GET /api/users/me | SPEC_DEFINED: JWT, lấy hồ sơ bản thân, không có query/path/body được mô tả. UNKNOWN: response fields và status theo hợp đồng. CODE_OBSERVED: phản hồi JSON từ SQLite, thông thường 200. |

PUT đo thay đổi trạng thái và quy tắc số điện thoại, cần snapshot/restore hồ sơ trong instance riêng. GET dễ đọc và xác minh hậu trạng thái nhưng ít bao phủ quy tắc cập nhật. Setup bằng POST /api/login, có thể cấp user fixture riêng; verification dùng GET và chỉ lưu các trường hồ sơ cần thiết. Phục hồi ba trường từ baseline hoặc hủy vòng đời instance thử nghiệm. SEC-02/06 trực tiếp; SEC-05 liên quan tầng DB; SEC-04 thuộc hiển thị UI. Nguồn API §1.2, §2, README FR-04 và §9, backend/server.js:100–135.

## Pool B — FR-07

| Vai trò | API | Hợp đồng và quan sát |
|---|---|---|
| Đề xuất chính | POST /api/cart | SPEC_DEFINED: JWT, JSON id, name, price, quantity theo ví dụ, không có path/query, thêm cùng sản phẩm tăng số lượng. UNKNOWN: tính bắt buộc và miền đầy đủ theo từng trường, schema và status chính thức. CODE_OBSERVED: 200 object message. |
| Phụ trợ và ứng viên | GET /api/cart | SPEC_DEFINED: JWT, lấy giỏ, không mô tả body/query/path. UNKNOWN: schema chính thức. CODE_OBSERVED: 200 mảng theo user, giỏ mới là []. |

POST tập trung quy tắc gộp và yêu cầu đọc trạng thái sau thao tác. GET dễ xác minh giỏ theo người dùng nhưng ít bao phủ biến đổi. SEC-02 trực tiếp, SEC-04 áp dụng tầng hiển thị. CODE_OBSERVED: state backend theo user và RAM của tiến trình. Catalog GET /api/products hoặc GET /api/products/:id cung cấp sản phẩm fixture, POST /api/login cấp JWT, GET /api/cart xác minh. Không có route cập nhật số lượng hoặc xóa giỏ trong đặc tả/registry. ASSUMPTION: fixture user riêng hoặc server riêng cho reset. Checkout thuộc FR-08 ngoài phạm vi, có side effects đơn hàng. Nút +/−, hộp thoại xóa, nhãn tổng, empty state và tiếp tục mua thuộc UI. Web/Mobile có giỏ phía client, dữ liệu frontend không mặc định đồng nhất với API. Nguồn API §3.1–3.2, §4.1–4.3, README FR-07/08 và §9, backend/server.js:14,284–309, frontend-web/src/context/CartContext.jsx, frontend-mobile/App.js.

## Pool C — FR-16

| Vai trò | API | Hợp đồng và quan sát |
|---|---|---|
| Đề xuất chính | POST /api/admin/import-products | SPEC_DEFINED: Bearer JWT quyền admin, JSON object products[] với name, price, description, imageUrl, category_id, không mô tả path/query. FR-16 bắt buộc tên không rỗng, giá dương, import nguyên tử và báo cáo số dòng thành công/lỗi cùng lý do. UNKNOWN: schema lỗi/thành công và mã trạng thái chính thức, quy tắc optional/default, phân loại từng lỗi. CODE_OBSERVED: 400 object error cho lô thiếu/rỗng/sai dạng mảng, 200 object message/inserted/errors khi kết thúc xử lý lô. |

API nhập lô duy nhất được tìm thấy, phù hợp xác minh validation, báo cáo và trạng thái catalog. Backend nhận JSON. Điều kiện đuôi .csv, header chính xác name,price,description,imageUrl,category_id, xử lý dấu phẩy trong trường nháy kép theo RFC 4180 thuộc lớp file/parser UI. POST /api/login là setup quyền; GET /api/categories lấy danh mục có sẵn, GET /api/products kiểm kê trước/sau, GET /api/products/:id kiểm tra chi tiết khi biết id. Ưu tiên DB riêng mỗi phiên cho cleanup, tránh thao tác xóa dữ liệu chung. DELETE /api/products/:id là CRUD FR-15 ngoài phạm vi chính. SEC-02/03 trực tiếp; SEC-05 liên quan write DB; SEC-04 là UI. Nguồn API §3, §6.3, README FR-12/15/16 và §9, backend/server.js:199–247, frontend-admin/src/App.jsx:364–406.

## Phụ trợ và giới hạn

- POST /api/login: JSON email/password, thành công 200 trả token và user theo API §1.2. Chỉ dùng dữ liệu demo, chỉ thu metadata và trường cần thiết. POST /api/register là ứng viên setup tài khoản cô lập, 200 message/id theo §1.1, ngoài ba API chính.
- GET /api/products: tùy chọn search theo tên, có thể dùng list không query. GET /api/products/:id có path id. GET /api/categories không có input mô tả. API §3 không quy định schema/status đầy đủ. CODE_OBSERVED 200 mảng sản phẩm/danh mục, hoặc JSON chi tiết theo backend/server.js:141–165,243–247.
- Các route bảo vệ dùng JWT middleware; CODE_OBSERVED phản hồi 401 khi thiếu token, 403 khi xác minh thất bại (server.js:100–110). Chỉ ràng buộc token/role từ đặc tả được đưa vào oracle. Không dùng mã trạng thái đọc từ code để lấp chỗ trống hợp đồng.
- SEC-01 liên quan lưu mật khẩu và fixture đăng nhập, SEC-07 liên quan reset OTP. Chúng nằm ngoài hành vi trực tiếp của ba API chính. Đăng ký, đăng nhập, CRUD catalog và danh mục chỉ xét vai trò phụ trợ nêu trên. OTP, coupon, đơn hàng, mobile và admin khác ngoài phạm vi chính.
- Cần sinh viên xác nhận cách xử lý các khoảng trống về schema/status, tính duy nhất của bộ ba và giới hạn API/UI trước khi thiết kế test chính thức.
