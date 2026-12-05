# WP5.3 — Demo PASS (local)

Commit d29cc9a0c6a072421270cb21e98c0ce0cab4766a, SUT 85af3ba875c88283615e22cb108f13e2fccaf0e9. Chạy node scripts/run-ci.cjs, lấy profile từ commit. FR04-002, FR07-001, FR16-001 đều đạt trên runtime riêng. 26 request Newman, 32 assertion đạt, 0 fail, exit 0. Mỗi run còn có một HTTP readiness request. Đây là demo chọn ba ca; regression dùng chế độ riêng.

[Manifest](../evidence/wp5/demo-pass/manifest.json) · [Ảnh manifest thật](../evidence/wp5/demo-pass/local-manifest.png) · [FR-04 HTML](../evidence/wp5/demo-pass/fr-04/newman.html) · [FR-07 HTML](../evidence/wp5/demo-pass/fr-07/newman.html) · [FR-16 HTML](../evidence/wp5/demo-pass/fr-16/newman.html). Nơi chạy: Windows local, Node 22.18.0. Hosted verification: [GitHub Actions run](https://github.com/nhatlank23/23120289_HW06_AI_API/actions/runs/47491524476).
