# WP5.4 — CI/CD Verification Report

## Kiểm chứng local

Ngày 05/12/2026 ICT, Node 22.18.0 trên Windows. Đã clone project vào thư mục khác, fetch SUT đúng SHA từ GitHub, chạy hai npm ci từ lockfile và load SQLite native. Run regression tại checkout sạch ở commit d29cc9a0c6a072421270cb21e98c0ce0cab4766a chạy 4 collections, 456 request Newman, 384 assertion, 12 fail đã biết, exit 1. Tất cả 4 readiness request và request Newman có MSSV theo telemetry. Script vẫn lưu đầy đủ evidence sau các lỗi. Baseline WP2–WP4 nguyên vẹn.

Hai commit demo riêng đã chạy theo giá trị profile thực tế tại HEAD. Demo PASS exit 0; demo FAIL exit 1 chỉ có một assertion fail của FR04-001. [Manifest regression](../evidence/wp5/regression/manifest.json) · [Passing demo](passing-demo.md) · [Failing demo](failing-demo.md)

## Hosted verification — COMPLETE

Repository public: [nhatlank23/23120289_HW06_AI_API](https://github.com/nhatlank23/23120289_HW06_AI_API), Git remote `personal`. Main source publication commit `1f7831a9eff3ffee53c389f3d4c2674c2b43ed5a`. SUT được pin tại `85af3ba875c88283615e22cb108f13e2fccaf0e9`. Sau khi push đúng SHA mẫu, GitHub chưa liệt kê run tự động cho hai nhánh; đã dùng `workflow_dispatch` với `--ref` và mode tương ứng. Run từ main không tính là demo theo SHA.

| Demo | Commit SHA | GitHub Actions | Xác minh manifest |
|---|---|---|---|
| PASS · ci-demo-pass | `d29cc9a0c6a072421270cb21e98c0ce0cab4766a` | [Run 47491524476](https://github.com/nhatlank23/23120289_HW06_AI_API/actions/runs/47491524476) | FR04-002, FR07-001, FR16-001; 26 request Newman, 32 assertion đạt, exit 0 |
| FAIL · ci-demo-fail | `41ecc1c3945f8390cdb79221c0e9a8fccec3cf1a` | [Run 47491526738](https://github.com/nhatlank23/23120289_HW06_AI_API/actions/runs/47491526738) | Chỉ FR04-001; 15 request, 21 assertion, 1 fail kiểm tra số điện thoại ngoài miền vẫn lưu, exit 1 |

Cả hai run upload artifact và cleanup thành công. Đối chiếu run metadata, số ca, SHA, kết quả Newman và telemetry: 41 request Newman cùng 4 readiness request, đều có header MSSV. GitHub ghi cảnh báo runtime action upload-artifact@v4; upload vẫn hoàn tất. Scope regression cục bộ và verdict lịch sử giữ nguyên.

- **PASS:** [Ảnh trang Actions](../evidence/sa-08/ci-demo-pass/github-actions.png) · [Log](../evidence/sa-08/ci-demo-pass/github-actions.log) · [Manifest đã tải](../evidence/sa-08/ci-demo-pass/artifacts/demo-pass-yAre1x/manifest.json) · [Metadata](../evidence/sa-08/ci-demo-pass/run-metadata.json)
- **FAIL:** [Ảnh trang Actions](../evidence/sa-08/ci-demo-fail/github-actions.png) · [Log](../evidence/sa-08/ci-demo-fail/github-actions.log) · [Manifest đã tải](../evidence/sa-08/ci-demo-fail/artifacts/demo-fail-CpqsVY/manifest.json) · [Metadata](../evidence/sa-08/ci-demo-fail/run-metadata.json)

**Gate SA-08: COMPLETE.**
