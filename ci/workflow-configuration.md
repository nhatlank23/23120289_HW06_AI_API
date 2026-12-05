# WP5.2 — Workflow configuration

[api-testing.yml](../.github/workflows/api-testing.yml) chạy trên push có thay đổi workflow/CI code, và workflow_dispatch chọn mode. Push dùng profile tại commit checkout. Mặc định ổn định là demo-pass, full regression chọn qua dispatch. Chuyển profile demo-fail để tạo sample commit thất bại thật. Không có continue-on-error.

Local khi đã có Node 22.18.0 và Git:

```sh
node scripts/prepare-ci-sut.cjs
npm ci
npm ci --prefix sut/eshop-sut/backend
node scripts/run-ci.cjs demo-pass
node scripts/run-ci.cjs demo-fail
node scripts/run-ci.cjs regression
```

Không truyền mode thì dùng ci/demo-profile.json. Redirect evidence bằng CI_REPORT_DIR nếu cần. Exit 0 khi suite đã chọn qua, 1 khi Newman fail; 2 khi pin/fixture/evidence không thể xác thực. Báo cáo JSON là projection được lọc từ báo cáo Newman của chính run đó; raw, DB và credentials không được upload. Hosted workflow lưu artifact 14 ngày và dọn runtime raw kể cả khi fail. Checkout project được cấp contents:read. [GitHub Actions workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax).
