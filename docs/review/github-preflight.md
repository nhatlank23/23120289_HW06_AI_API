# SA-01 / SA-07 / SA-08 — GitHub preflight

Kiểm tra chỉ đọc ngày 05/12/2026 ICT, workspace N:/hw6, HEAD c6732dcd536137e7cac569b22f42d19b9fef49b4 trước khi soạn tài liệu này.

## Quyền và đích repository

| Mục | Kết quả |
|---|---|
| Remote Git của bài tập | Chưa có. Repo SUT độc lập dưới sut/eshop-sut và bị ignore ở cấp project. |
| GitHub CLI | gh 2.83.1. Lần mặc định bị cản kết nối API và gh auth status hiển thị lỗi. Lần kiểm tra có mạng xác minh bằng gh api user và gh repo view là nhatlank23. |
| Repo tổ chức | KTPM2026/HW06 là PUBLIC, Issues bật, viewerPermission READ, connector xác nhận pull=true và push=false, không archive. Endpoint permission chi tiết của connector trả 403. |
| Đăng issue/comment | GitHub mô tả người có READ thường mở issue khi Issues bật. Hạn chế tương tác riêng của org và thao tác ghi chưa được thử. Cần sinh viên cho phép đăng. |
| Đề xuất repo bài tập | nhatlank23/23120289_HW06_AI_API. Truy vấn mục tiêu hiện không phân giải được repo này theo tài khoản. Xác nhận tên khi tạo sau khi được duyệt, dùng private trong giai đoạn rà soát rồi quyết định công khai theo yêu cầu bài tập. |
| Trùng bộ ba API trong nhóm | UNKNOWN. Issues là báo lỗi, không phải danh sách phân công đầy đủ từng sinh viên. Cần đối chiếu với nhóm. |

[Repo tổ chức](https://github.com/KTPM2026/HW06) · [Quyền tạo GitHub Issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue)

## Sàng lọc issue

Đã đọc tập 59 issues trả về từ tìm kiếm repo, gồm issue mở/đóng trong phạm vi truy vấn. Đối chiếu tiêu đề và nội dung với endpoint, state oracle và evidence; kiểm tra comments #59 và #7, hiện không có comment trong kết quả lúc rà soát. Tìm lại ngay trước khi đăng vì issue mới có thể xuất hiện.

| Bug | Kết luận | Căn cứ | Bản chuẩn bị |
|---|---|---|---|
| BUG-FR04-001 | Trùng #59, có evidence bổ sung | Cùng PUT /api/users/me và cùng quy tắc FR-04. #59 đo HTTP 200 với phone 5 chữ số không bắt đầu 0. Lần của mình phủ 5 phân hoạch và đọc GET xác minh lưu nguyên phone trên SQLite mới. Không khẳng định HTTP 400 vì spec §2.2 chưa nêu. | [Comment draft #59](../../bugs/BUG-FR04-001-github-issue-draft.md) |
| BUG-FR07-001 | Trùng #7, có evidence bổ sung | Cùng POST /api/cart và lỗi thêm lại cùng id sinh dòng riêng. #7 kiểm tra 1+2; evidence của mình có 1+1, 2+3 và giỏ đã có sản phẩm khác. #6 khảo sát miền đầu vào/giá, không phải bug gộp dòng. | [Comment draft #7](../../bugs/BUG-FR07-001-issue-draft.md) |
| BUG-FR16-001 | Ứng viên issue mới | Không thấy cùng lỗi trong 59 issue đã đọc. POST import lưu giá 0/-1; #1 là kiểu giá ở GET chi tiết, lỗi khác. | [New issue draft](../../bugs/BUG-FR16-001-issue-draft.md) |
| BUG-FR16-002 | Ứng viên issue mới | Không thấy cùng lỗi. Lô có tên rỗng vẫn lưu dòng giá hợp lệ; vi phạm rollback, tách khỏi lỗi giá. | [New issue draft](../../bugs/BUG-FR16-002-issue-draft.md) |

[#59 — phone](https://github.com/KTPM2026/HW06/issues/59) · [#7 — merge cart entries](https://github.com/KTPM2026/HW06/issues/7) · [#6 — cart input](https://github.com/KTPM2026/HW06/issues/6) · [#1 — product detail price type](https://github.com/KTPM2026/HW06/issues/1)

## Rà dữ liệu và lịch sử trước publish

- Quét 31 commit reachable từ toàn bộ refs lúc kiểm tra, 317 đường dẫn lịch sử, 345 blob Git. Kiểm tra byte của sáu blob nhị phân ngoài workbook và 130 mục XML/rels bên trong XLSX. So sánh 14 giá trị mật khẩu fixture phân biệt từ 16 tệp env local được tìm thấy và dữ liệu seed. Chỉ lưu số lượng/tên loại phát hiện; không in giá trị.
- Không tìm thấy đường dẫn lịch sử thuộc nhóm bị chặn hoặc chữ ký JWT, GitHub PAT, AWS key ID, private key PEM, credential trong URL, một số dạng token phổ biến và đầu tệp SQLite. Đây là sàng lọc theo mẫu và so sánh fixture có sẵn; không chứng minh không tồn tại mọi dạng bí mật, dữ liệu mã hóa, hoặc nội dung trong blob ngoài refs. Tiếp tục rà phạm vi công khai khi có thêm commit.
- .gitignore loại SUT checkout, raw reports/DB, env đã điền, dependencies, tệp prompt, CI working evidence và runtime scratch. Env template chỉ chứa biến/placeholder. Report Newman raw duy nhất đang tracked thuộc smoke GET public WP1, không có Authorization; các run đăng nhập chỉ chia sẻ projection đã lọc. SQLite seed upstream tồn tại trong SUT lồng, ngoài lịch sử repo bài tập. Chỉ nên push refs đã duyệt, tránh add -f các tệp ignored và tránh push mọi refs.
- Đã nhìn trực tiếp bốn ảnh bug. Chúng có MSSV theo yêu cầu đề và dữ liệu demo, không thấy credential/JWT. Tên/MSSV trong báo cáo và SUT/hostname paths có thể thành thông tin public. Sinh viên duyệt các trường nhận diện và phạm vi bằng chứng trước khi công khai. Giữ ảnh nguồn local nếu tạo bản chia sẻ đã lược. Raw report và fixture cục bộ tiếp tục giữ riêng.

## Trạng thái

SA-01 đã kiểm tra kỹ thuật; còn phê duyệt repo cá nhân/phạm vi public và đối chiếu nhóm. SA-07 có 2 comment drafts và 2 new issue drafts, chưa gửi. SA-08 có hai SHA, báo cáo local tương đương và hướng dẫn; hosted pending. Không đổi remote, không push code, không đăng issue/comment, không tạo repo.
