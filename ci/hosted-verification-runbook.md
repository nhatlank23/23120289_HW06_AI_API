# SA-08 — Runbook GitHub Actions sau phê duyệt

Đích đề xuất **nhatlank23/23120289_HW06_AI_API**. Repo tổ chức **KTPM2026/HW06** chỉ là đích báo lỗi trong quy trình này. Các lệnh dưới đây chỉ dùng sau khi sinh viên duyệt repo cá nhân, phạm vi public và quyền ghi. Repo hiện chưa được tạo/kết nối ở bước SA này. [Rà lịch sử trước push](../docs/review/github-preflight.md)

## 1. Chuẩn bị repository và kiểm tra chỉ đọc

Tạo repo cá nhân trống sau khi được phép, xác nhận chính sách private/public, bật Actions. Xác minh gh api user và gh repo view nhatlank23/23120289_HW06_AI_API --json viewerPermission,visibility. Xác nhận credential có quyền push workflow; với token classic, kiểm tra quyền workflow khi GitHub báo thiếu. Không lấy token hay dán token vào lệnh/log. Nếu repo có commit sẵn, kiểm tra và thống nhất cách giữ lịch sử trước khi push; không dùng force.

Tại repo local có thể chuẩn bị remote tên **personal** sau phê duyệt:

```powershell
git remote add personal https://github.com/nhatlank23/23120289_HW06_AI_API.git
git remote get-url personal
git ls-remote --heads personal
git push --dry-run personal main:refs/heads/main
```

Dry run chỉ hỗ trợ kiểm tra preflight và không chứng minh server sẽ chấp nhận mọi policy. Dừng nếu URL sai, lịch sử remote khác, hoặc scan có phát hiện mới.

## 2. Push đúng mỗi sample SHA vào nhánh riêng

```powershell
git push personal main:refs/heads/main
git push personal d29cc9a0c6a072421270cb21e98c0ce0cab4766a:refs/heads/ci-demo-pass
git push personal 41ecc1c3945f8390cdb79221c0e9a8fccec3cf1a:refs/heads/ci-demo-fail
git ls-remote --heads personal main ci-demo-pass ci-demo-fail
```

Workflow hiện tại dùng push với path filter, có ci/**, hoặc manual dispatch. Hai commit mẫu đổi profile từ demo-pass sang demo-fail; nhánh trỏ SHA chính xác quan trọng hơn việc chạy hai mode trên cùng một commit. Nếu push không tạo run tự động, đặt main làm default branch có workflow rồi chạy:

```powershell
gh workflow run api-testing.yml --repo nhatlank23/23120289_HW06_AI_API --ref ci-demo-pass -f mode=demo-pass
gh workflow run api-testing.yml --repo nhatlank23/23120289_HW06_AI_API --ref ci-demo-fail -f mode=demo-fail
gh run list --repo nhatlank23/23120289_HW06_AI_API --workflow api-testing.yml --limit 12 --json databaseId,headBranch,headSha,status,conclusion,url
```

[Manual dispatch của GitHub Actions](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)

## 3. Xác nhận run và bằng chứng

| Branch | SHA | Hosted kết quả phải xác nhận |
|---|---|---|
| ci-demo-pass | d29cc9a0c6a072421270cb21e98c0ce0cab4766a | success, 3 ca demo FR04-002/FR07-001/FR16-001, exit 0 |
| ci-demo-fail | 41ecc1c3945f8390cdb79221c0e9a8fccec3cf1a | failure do FR04-001 có một assertion fail, exit 1; artifact upload vẫn chạy |

Mở run theo ID, xác minh headSha và manifest. Dùng gh run view RUN_ID và gh run download RUN_ID với --repo đúng mục tiêu. Chụp trạng thái Actions thật và lưu hai URL, ảnh và artifacts đã rà dữ liệu. Một job lỗi checkout/quyền/dependency là lỗi hạ tầng, chưa đủ điều kiện làm bằng chứng FAIL sản phẩm. Regression là workflow_dispatch riêng trên revision được chọn, có lỗi thật nên được kỳ vọng non-zero. [CI local verification](verification-report.md)
