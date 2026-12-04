# Coverage Gap Analysis — FR-04

Căn cứ tại SUT 85af3ba875c88283615e22cb108f13e2fccaf0e9. Nỗ lực là ước lượng cho một hướng hẹp sau khi có oracle và fixture, không gồm thời gian chờ làm rõ. Các dòng là câu hỏi chọn phạm vi, chưa phải thiết kế ca.

| Hướng | Applicability và yêu cầu | Existing coverage / gap | Testability và fixture | Oracle quan sát và giới hạn | Nỗ lực |
|---|---|---|---|---|---|
| Mass Assignment | Trực tiếp với trường được bảo vệ, FR-04, SEC-06 và API §2.2 | 027 khảo sát metadata vô hại, 033 kiểm tra ranh giới A/B. Chưa có căn cứ về xử lý trường dư | Ưu tiên review tĩnh danh sách trường ghi được của route, dùng checkout đã pin. Cần nguồn hợp đồng cho ignore/reject | Bằng chứng tĩnh về allowlist và trường role giữ nguyên theo FR-04; phản hồi cho trường dư vẫn mở | 20–35 phút |
| SQL Injection / parameterized DB | Trực tiếp với cơ chế ghi, SEC-05 | WP2.2 ghi nhu cầu review tĩnh; chưa có kiểm kê nơi bind giá trị | Review tĩnh đường ghi và binding trong source; fixture là commit đã pin | Dẫn chứng các input đi qua tham số ràng buộc trên đường được review. Một request HTTP không chứng minh mọi truy vấn đều dùng parameterization | 20–35 phút |
| Atomicity nhiều thuộc tính | Có liên quan, chưa xác nhận như yêu cầu FR-04 | 001, 004–007 có phone ngoài miền, trạng thái field còn lại chưa có oracle | Có thể khảo sát trạng thái với DB riêng và snapshot đồng nhất. Assertion toàn phần cần hợp đồng | Snapshot ba trường; quy tắc phải giữ cả ba hay chỉ phone là G3 | 20–35 phút |
| JWT integrity | Có liên quan đến JWT hợp lệ theo SEC-02 và API §2 | 034 thiếu token, 035 chuỗi vô nghĩa, 036 thiếu fixture | Review tĩnh điểm xác minh JWT và nguồn danh tính, đối chiếu thiết lập xác thực đã duyệt. Với bất kỳ kiểm tra động nào, dùng fixture chính thức của môi trường được phép | Source chứng minh nơi xác minh được áp dụng; trạng thái không ghi là một phần oracle auth, tín hiệu phản hồi chờ G6 | 25–45 phút |
| Sensitive data exposure | Liên quan quan sát, chưa có hợp đồng trường phản hồi PUT. SEC-01 là yêu cầu lưu trữ mật khẩu | WP2.2 bỏ tag SCHEMA. Quy trình đã giảm dữ liệu ghi trong evidence | Đọc hợp đồng khi có danh sách trường được phép; rà metadata và chính sách lọc bằng chứng trên fixture demo | Chỉ đối chiếu với tập trường được nguồn có thẩm quyền quy định. Không đưa giá trị nhạy cảm vào bằng chứng | 20–30 phút |
| Concurrent profile updates | Khảo sát; FR-04 không định nghĩa tranh chấp ghi hay thứ tự concurrent | 031 là tuần tự, 032 là lặp đồng nhất. Chưa có concurrency contract | Chỉ lập kế hoạch dưới dạng nghiên cứu nếu được duyệt; cần instance riêng, hai phiên hợp lệ của cùng fixture, điều kiện bắt đầu có thể lặp | Trạng thái cuối và thứ tự quan sát chỉ là dữ kiện khi chưa có chính sách tranh chấp | 45–60 phút |
| Authorization context | Trực tiếp, FR-04 cập nhật chính mình, SEC-02 | 033 kiểm tra A đổi và B giữ trạng thái. Chưa xác nhận tiêu chí suy ra chủ thể khi nhiều phiên hợp lệ | Review nguồn chủ thể từ auth, dùng hai fixture hợp lệ tách riêng nếu cần đối chiếu trạng thái thông thường | Chỉ hồ sơ chủ thể được xác thực thay đổi trong kịch bản hợp lệ; kiểm tra khác biệt so với 033 trước khi thêm đề xuất | 25–40 phút |

SEC-01 là lưu trữ credential; SEC-03 dành cho Admin; SEC-04 thuộc sink hiển thị; SEC-07 thuộc reset OTP. Các mục này nằm ngoài hành vi trực tiếp của PUT self-service. SEC-02, SEC-05, SEC-06 liên quan trực tiếp; phân biệt kiểm tra trạng thái qua API với review kiểm soát tĩnh. Tham chiếu [FR-04 và SEC](../../sut/eshop-sut/README.md), [API spec §2](../../sut/eshop-sut/api_specification.md), [WP2.2 review data](../wp2.2/review-data.json).

## Câu hỏi cho sinh viên

- Nguồn nào xác nhận quy tắc cho body thiếu, null, rỗng hoặc ép kiểu? Có chỗ nào quy định giữ toàn bộ hồ sơ khi một field không hợp lệ không?
- Tên và địa chỉ cần so sánh chính xác đến mức nào sau chuẩn hóa? Quy tắc cho thuộc tính ngoài hợp đồng lấy từ đâu?
- Có hợp đồng response hoặc tín hiệu từ chối được phép dùng làm oracle không? Ca nào chỉ cần chứng minh không ghi hồ sơ?
- Có nguồn cấp JWT hết hạn dành cho môi trường được phép không? Nếu thiếu, giữ FR04-036 ở danh sách chặn.
- Khoảng trống nào phù hợp để sinh viên tự thiết kế ca mới? Với mỗi ca, chỉ rõ điểm khác 36 ca hiện tại, nguồn oracle và lý do AI bỏ sót.
