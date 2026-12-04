# FR-04 — đề xuất Human Extension (AI_SUGGESTED)

Sinh viên xác nhận năm hướng. Thiết kế bên dưới do AI soạn; chưa có ca HUMAN_ADDED được xác nhận. Các tính chất bảo mật được xem bằng review phòng thủ/luồng demo hợp lệ.

## FR04-037 · Mass Assignment

- Origin: AI_SUGGESTED
- Nguồn: SEC-06; FR-04
- Mục tiêu: Review tĩnh allowlist và ranh giới thuộc tính ghi của route.
- Preconditions: Fixture A thường và source tại SHA đã pin.
- Request data hoặc dữ liệu review: Chỉ dùng payload cập nhật ba trường cơ bản trong kiểm tra chuẩn của A; phạm vi review là allowlist và đường ghi.
- Bước dự kiến: Chuẩn bị snapshot, đối chiếu nguồn yêu cầu, thực hiện phạm vi đã nêu trên fixture hoặc source, rồi ghi dữ liệu xác minh.
- Expected: Allowlist/đường ghi thể hiện thuộc tính role không do client điều khiển theo SEC-06.
- State verification: So sánh ba trường hồ sơ của A trước/sau thao tác hợp lệ; mọi kết luận về kiểm soát role dựa trên review tĩnh.
- Vì sao bộ AI trước chưa phủ: 027 chỉ khảo sát thuộc tính metadata vô hại, 033 chỉ đo cô lập.
- Sinh viên cần quyết định: Chốt tiêu chí review và nguồn xác nhận phạm vi trường ghi.
- Trạng thái: NOT_RUN

## FR04-038 · SQL Injection / parameterized queries

- Origin: AI_SUGGESTED
- Nguồn: SEC-05
- Mục tiêu: Review tĩnh việc binding từng giá trị ghi tại route.
- Preconditions: Source đúng SHA và fixture demo A.
- Request data hoặc dữ liệu review: Dùng dữ liệu tên thông thường có dấu câu như tên O’Neil, địa chỉ hợp lệ và phone 10 chữ số; review cách các dữ liệu hợp lệ đi vào truy vấn.
- Bước dự kiến: Chuẩn bị snapshot, đối chiếu nguồn yêu cầu, thực hiện phạm vi đã nêu trên fixture hoặc source, rồi ghi dữ liệu xác minh.
- Expected: Các giá trị user nhập được binding trên đường truy vấn được review theo SEC-05.
- State verification: Đọc lại hồ sơ A để kiểm tra dữ liệu hợp lệ round-trip nếu đã chốt tiêu chí so sánh; một lượt đọc không chứng minh mọi query được parameterized.
- Vì sao bộ AI trước chưa phủ: Bộ gốc không truy vết cơ chế binding SQL.
- Sinh viên cần quyết định: Chốt scope static và quy tắc dấu câu/chuẩn hóa nếu chạy kiểm tra round-trip.
- Trạng thái: NOT_RUN

## FR04-039 · JWT Integrity

- Origin: AI_SUGGESTED
- Nguồn: SEC-02; API spec §2
- Mục tiêu: Review tĩnh điểm xác minh JWT và nguồn principal.
- Preconditions: Checkout đã pin, phiên A được cấp qua login thường.
- Request data hoặc dữ liệu review: Kiểm tra luồng hợp lệ với Bearer JWT phiên A và payload hồ sơ hợp lệ. Rà đường bắt buộc xác minh token trong source.
- Bước dự kiến: Chuẩn bị snapshot, đối chiếu nguồn yêu cầu, thực hiện phạm vi đã nêu trên fixture hoặc source, rồi ghi dữ liệu xác minh.
- Expected: Token hợp lệ đi qua điểm xác minh trước khi route xử lý; principal dùng cho ghi phải thuộc token đã xác minh.
- State verification: GET của A xác minh cùng chủ thể; dùng source để chứng minh đường kiểm soát integrity.
- Vì sao bộ AI trước chưa phủ: 034–036 chỉ bao phủ thiếu, chuỗi không phải JWT và fixture hết hạn còn thiếu.
- Sinh viên cần quyết định: Chốt phạm vi static và nguồn fixture nếu muốn thêm kiểm tra động riêng.
- Trạng thái: NOT_RUN

## FR04-040 · Sensitive Data Exposure

- Origin: AI_SUGGESTED
- Nguồn: API spec §2.1–2.2; SEC-01 là bối cảnh lưu trữ
- Mục tiêu: Kiểm tra tối thiểu hóa trường response/evidence của flow hồ sơ bằng metadata.
- Preconditions: Fixture chỉ dùng demo, capture tên field và kiểu đã lược giá trị.
- Request data hoặc dữ liệu review: PUT hợp lệ ba trường; thu metadata của PUT và GET xác minh theo từng response.
- Bước dự kiến: Chuẩn bị snapshot, đối chiếu nguồn yêu cầu, thực hiện phạm vi đã nêu trên fixture hoặc source, rồi ghi dữ liệu xác minh.
- Expected: Chưa có oracle pass/fail cho trường response cấm/cho phép trong đặc tả PUT. Đối chiếu khi có danh sách được duyệt.
- State verification: So hồ sơ A theo FR-04; chỉ ghi tên field, không lưu giá trị token/credential hay raw body vào evidence chia sẻ.
- Vì sao bộ AI trước chưa phủ: Nhóm schema cũ chưa có contract về trường nhạy cảm.
- Sinh viên cần quyết định: Phê duyệt data classification và danh sách trường cho phép trước khi chấm.
- Trạng thái: NOT_RUN

## FR04-041 · Atomicity

- Origin: AI_SUGGESTED
- Nguồn: FR-04; G3 WP2.1
- Mục tiêu: Khảo sát cả ba trường sau yêu cầu pha trộn giá trị hợp lệ và không hợp lệ.
- Preconditions: A có snapshot và DB riêng, giá trị khác biệt từng trường.
- Request data hoặc dữ liệu review: Đổi tên và địa chỉ thành giá trị hợp lệ trong cùng request, phone 12 chữ số; khai báo mục tiêu đo trạng thái đầy đủ.
- Bước dự kiến: Chuẩn bị snapshot, đối chiếu nguồn yêu cầu, thực hiện phạm vi đã nêu trên fixture hoặc source, rồi ghi dữ liệu xác minh.
- Expected: FR-04 chỉ đủ căn cứ để yêu cầu phone sai nguyên dạng không được lưu. Tính nguyên tử toàn bản ghi chưa xác định.
- State verification: So từng trường với snapshot và payload; lập bảng trước/sau, chưa chấm atomicity.
- Vì sao bộ AI trước chưa phủ: 004 kiểm tra phone dài quá mức; chưa đo biến đổi cả tuple ở ca pha trộn. Phải ghép với 004 nếu sinh viên không xác định được oracle riêng.
- Sinh viên cần quyết định: Cần nguồn atomicity và quyết định gộp/tách để tránh trùng baseline.
- Trạng thái: NOT_RUN
