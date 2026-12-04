# Sử dụng framework HW06

Chạy từ thư mục gốc với Node 22 và npm. package-lock.json khóa các dependency. SUT phải là instance local được phép sử dụng.

```powershell
npm.cmd ci
npm.cmd run validate
npm.cmd run validate -- tests/cases/<fr>.json
npm.cmd run excel -- tests/framework/demo-cases.json submission/demo.xlsx
npm.cmd run smoke
npm.cmd run report -- --collection <collection.json> --environment <local.postman_environment.json> --data <iteration.csv>
```

Tham số --data là tùy chọn. Smoke dùng fixed baseUrl http://127.0.0.1:3000 và GET /api/products. Khởi động Node backend theo [WP0](../wp0/environment-report.md), dùng bản sao script và DB tách riêng. Smoke chỉ phục vụ FRAMEWORK_VALIDATION.

## Dữ liệu và Excel

Nguồn chính là JSON array theo [schema](../../tests/framework/test-cases.schema.json). Schema chặn FR/method/path ngoài ba API được chọn đối với ca chính thức. Ca DEMO được tách bằng FR, origin và technique riêng. Trường references chứa nguồn và mức xác nhận; expected hỗ trợ trạng thái, phản hồi, schemaRef và lý do khi HTTP status chưa xác định. Script kiểm tra ID trùng và file multipart nằm dưới tests/data. Audit có lý do, correction và thông tin người duyệt. Execution lưu actual, evidence và bug refs. Origin do quy trình xác định, cần người review để xác nhận nguồn HUMAN_ADDED. Xuất Excel một chiều. Cập nhật JSON rồi xuất lại để đồng bộ.

## Collection và evidence

Dùng [demo Postman v2.1](../../tests/postman/demo/smoke.postman_collection.json) và [environment template](../../tests/postman/local.environment.template.json). Collection hook upsert header MSSV và log đúng header đó. Đặt auth dữ liệu thật của local fixture trong môi trường ignored, tải từ file local; tránh log token/password. Dùng raw JSON với Content-Type application/json. Multipart dùng body.mode formdata và file path tương đối từ gốc repo dưới tests/data, để Postman tạo boundary. Ba API đã chọn dùng JSON. Giữ riêng fixtures setup/cleanup và dùng biến với read-back phù hợp.

Newman ghi console.log, newman.json, newman.html và run.json chứa stats, exit code, xác minh header trong các request của report. Mỗi run có thư mục riêng. Suite thật vào evidence/raw (ignored); rà dữ liệu nhạy cảm trước khi chia sẻ. Reporter HTML dùng skipSensitiveData; JSON và console vẫn có thể chứa dữ liệu nhạy cảm. Với các request từ pm.sendRequest, thêm header trực tiếp và lưu bằng chứng tương ứng vì summary đọc các collection executions. Screenshots console Postman của bài tập được thu khi chạy suite chính thức.

Khi cần kiểm chứng header ở phía server cho demo, chạy bản sao server với Node --require trỏ tới scripts/observe-demo-header.cjs và đặt HW06_HEADER_CAPTURE thành đường dẫn ghi trong runtime. Preload chỉ ghi header MSSV, method và path của GET /api/products. Bỏ preload khi chạy SUT thông thường.
