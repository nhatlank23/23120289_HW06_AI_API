# State Transition Analysis và kết quả sinh

Model theo trạng thái hồ sơ quan sát qua GET /api/users/me. S0 là snapshot fixture, S1/S2 là các giá trị hồ sơ mới. Guard chung là JWT hợp lệ của chủ hồ sơ và dữ liệu hợp lệ. Mỗi transition thay đổi hoặc giữ biểu diễn của ba trường hồ sơ. FR-04 không quy định vòng đời tài khoản, transaction phức tạp, audit events hay state machine kiểu FR-10.

| Case | Trạng thái trước | Event/guard | Hành động và trạng thái mong đợi | Nguồn |
|---|---|---|---|---|
| FR04-028 | S0, phiên A hợp lệ | PUT body đầy đủ hợp lệ | Ghi S1, GET hiện tại và GET sau đăng nhập mới cùng thấy S1 | FR-04, API spec §1.2/§2 |
| FR04-029 | S0 | PUT đổi name, hai trường còn lại bằng S0 | Tên đổi, địa chỉ và phone giữ S0 | FR-04, API spec §2.2 |
| FR04-030 | S0 | PUT đổi địa chỉ, hai trường còn lại bằng S0 | Địa chỉ đổi, tên và phone giữ S0 | FR-04, API spec §2.2 |
| FR04-031 | S0 rồi S1 | Hai PUT hợp lệ theo thứ tự | GET thấy S1 trước, rồi S2 sau | FR-04, API spec §2 |
| FR04-032 | S0 rồi S1 | Hai PUT có cùng giá trị | Hai GET sau ghi đều thấy S1 ở ba trường hồ sơ. Không suy ra side effects ẩn | FR-04, API spec §2 |
| FR04-033 | S0 của A và snapshot B | A cập nhật hợp lệ với token A | A thành S1, B giữ snapshot riêng | FR-04, API spec §2 |
| FR04-001/004–007 | S0 | Phone ngoài miền | Không lưu phone sai; chính sách thay đổi các field còn lại UNKNOWN | FR-04; G3 |
| FR04-034–036 | S0 | Không có JWT hợp lệ | Không cho phép ghi; S0 giữ nguyên. Ca 036 cần fixture hợp lệ đã hết hạn | SEC-02, FR-04; G5 |

Khác biệt giữa auth không hợp lệ và khóa tài khoản trong FR-02. Khóa tài khoản tác động login; không có oracle về JWT đang tồn tại hoặc hồ sơ khi khóa. Không tạo ca giả định các chuyển trạng thái đó.
