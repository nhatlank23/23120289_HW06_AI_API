# Rủi ro WP0

| ID | Rủi ro | Tác động / xử lý | Trạng thái |
|---|---|---|---|
| R01 | Bộ ba trùng thành viên nhóm | Sinh viên đối chiếu trước khi chốt | Chờ |
| R02 | Schema, status và miền input thiếu trong API spec | Truy nguồn bổ sung hoặc đánh dấu UNKNOWN, giữ riêng hành vi đọc từ code | Mở |
| R03 | CSV và UI giỏ hàng dễ bị tính nhầm vào phạm vi API | Ghi ranh giới UI/JSON backend và xác nhận phạm vi | Mở |
| R04 | Module DB reset lúc khởi động, cart giữ RAM | Instance riêng, tránh dùng DB checkout hoặc dữ liệu dùng chung | Đã kiểm soát ở smoke |
| R05 | Docker daemon không sẵn sàng | Node native và Newman local đã chạy, kiểm chứng tại WP1 | Không chặn WP1 |
| R06 | npm/DNS gặp hạn chế môi trường, HTTP client lần đầu timeout | Quyền mạng đã khôi phục clone/install; curl trực tiếp đã xác minh hai host | Đã khôi phục ở WP0 |
| R07 | README/guide lệch thông tin demo, output có thể có dữ liệu nhạy cảm | Đối chiếu seed, dùng fixture local, hạn chế log metadata | Mở |
| R08 | Thiếu metadata chat chính xác hoặc mốc Moodle | Bổ sung từ nguồn gốc khi hoàn thiện phụ lục và lịch nộp | Chờ |
| R09 | Cấu hình CI và hai run cần chứng cứ thật | Dự trù lưu artifacts/log/link mỗi run, giữ phần chạy thật tách smoke | Mở |
| R10 | Một số phụ thuộc npm chuyển tiếp có cảnh báo deprecated | Khóa phiên bản và dùng framework trong local coursework | Mở |
| R11 | Report thật có thể chứa thông tin xác thực hoặc dữ liệu nhạy cảm | Raw reports và env có giá trị được ignore; rà nội dung trước khi chia sẻ | Mở |
| R12 | FR-04 không quy định status/schema và atomicity khi phone sai | Giữ status null, oracle trạng thái theo FR, đánh dấu G1–G6 trước audit | Chờ review WP2.1 |
| R13 | Chưa xác minh nguồn JWT demo hết hạn | FR04-036 giữ NOT_RUN và phụ thuộc fixture được cấp hợp lệ | Mở |
| R14 | Ca khảo sát hoặc auth thiếu tín hiệu từ chối có thể sinh false pass | Tách loại oracle, yêu cầu read-back hợp lệ và phê duyệt tín hiệu phản hồi | WP2.2 mở |
| R15 | Setup/cleanup thất bại có thể nhiễm trạng thái giữa ca | Instance riêng, baseline trước ca và teardown kể cả khi lỗi; chưa chạy trong WP2.2 | Mở |
| R16 | Có thể nhầm việc chuyển bước với duyệt toàn bộ ca | Giữ trống quyết định theo từng ID; chờ 5 ca do sinh viên tự thiết kế | WP2.3 chờ sinh viên |
| R17 | Mục tiêu schema chưa có nguồn hợp đồng PUT và fixture hết hạn chưa có provenance | Giữ schema quan sát riêng và FR04-036 ngoài danh sách thực thi | Chờ nguồn |
| R18 | FR-04 lưu phone ngoài miền trong 5 ca | Tái hiện trên DB mới và gom về một product bug candidate; sinh viên review trước báo cáo public | WP2.4 có evidence |
| R19 | Raw Newman chứa biến hoặc body nhạy cảm | Raw nằm trong ignored evidence/raw; chia sẻ HTML đã lọc và JSON projection | Đã kiểm tra |
| R20 | 5 hướng extension có thể bị nhầm với 5 ca HUMAN_ADDED | Giữ AI_SUGGESTED, chưa chạy và cần sinh viên hoàn thiện | WP2.3 mở |
| R21 | Thiếu ảnh Postman Console thật để đối chiếu bằng chứng MSSV trong đề | Đã có ảnh log Newman tái hiện và telemetry. Sinh viên chụp Postman Console theo final-review | Chờ sinh viên |
| R22 | Repo đích và quyền đăng Issue chưa xác nhận | Giữ GitHub Issue draft và ảnh trong local, không đăng trước khi được phép | Chờ sinh viên |
| WP3.1 | Hợp đồng HTTP/schema và kiểm tra số lượng backend chưa đủ, giữ UNKNOWN. |
| WP3.2 | Ca thêm lần ba phụ thuộc trạng thái gộp trước đó. |
| WP3.3 | Ca thiếu oracle chỉ khảo sát; fixture dao động được tách riêng. |
| WP3.4 | FR07-007 thiếu trạng thái gộp trước đó; không tạo verdict. |
| WP3.5 | Thiếu ảnh Postman Desktop và Human Extension do sinh viên thiết kế. |
| WP4.1 | CSV parser, đuôi file và multipart thuộc lớp khác. |
| WP4.2 | Status/schema POST, độ chính xác giá, danh mục và dedup chưa đầy đủ. |
| WP4.3 | Không dùng kết quả khảo sát để chấm ca thiếu oracle. |
| WP4.4 | Không suy diễn HTTP/schema và rollback được đo qua catalog, không từ output report. |
| WP4.5 | Ảnh Postman Desktop, xác nhận oracle và Human Extension còn chờ. |
| WP4.Cross | Human Audit, Human Extension, ảnh Postman Desktop và quyền đăng issue là phần còn chờ sinh viên. |
| WP5 | Hosted workflow chưa có repo được duyệt | Local proof và two sample commits đã sẵn sàng; chờ hosted URLs/screenshots | PENDING |
| WP6 | CLI xác minh cấu trúc và nguồn, không thay thế đánh giá ngữ nghĩa | Giữ Human Review PENDING và sơ đồ do sinh viên tự thiết kế | PENDING |
| Cross | 71/113 ca exploratory do thiếu oracle | Giữ phân loại, dùng nguồn chính thức nếu bổ sung, không suy diễn schema/status | Mở |
