# WP5.4 — CI/CD Verification Report

## Kiểm chứng local

Ngày 05/12/2026 ICT, Node 22.18.0 trên Windows. Đã clone project vào thư mục khác, fetch SUT đúng SHA từ GitHub, chạy hai npm ci từ lockfile và load SQLite native. Run regression tại checkout sạch ở commit d29cc9a0c6a072421270cb21e98c0ce0cab4766a chạy 4 collections, 456 request Newman, 384 assertion, 12 fail đã biết, exit 1. Tất cả 4 readiness request và request Newman có MSSV theo telemetry. Script vẫn lưu đầy đủ evidence sau các lỗi. Baseline WP2–WP4 nguyên vẹn.

Hai commit demo riêng đã chạy theo giá trị profile thực tế tại HEAD. Demo PASS exit 0; demo FAIL exit 1 chỉ có một assertion fail của FR04-001. [Manifest regression](../evidence/wp5/regression/manifest.json) · [Passing demo](passing-demo.md) · [Failing demo](failing-demo.md)

## Hosted verification — PENDING

Repo dự án hiện chưa có remote đích được xác nhận. Workflow YAML đã được parse và kiểm tra điều kiện upload/exit cục bộ. Ubuntu hosted runner, Actions artifacts, ảnh và run URL trên GitHub chưa được xác minh.

Sau khi được phép, đưa hai SHA demo lên hai nhánh cùng repository đã duyệt, để mỗi push trỏ chính xác tới một SHA đã đo. Mở Actions kiểm tra success/failure, tải artifacts, chụp ảnh trạng thái và dán URL cùng SHA khớp vào báo cáo. Workflow_dispatch cho phép tái chạy regression trên revision đã chọn. [Hướng dẫn GitHub chạy workflow](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)

Gate: CONDITIONAL GO, local đã chứng minh; hosted proof tiếp tục pending.
