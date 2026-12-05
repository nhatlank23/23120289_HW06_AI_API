# WP5.3 — Demo FAIL (local)

Commit 41ecc1c3945f8390cdb79221c0e9a8fccec3cf1a, SUT 85af3ba875c88283615e22cb108f13e2fccaf0e9. Chạy node scripts/run-ci.cjs, lấy profile từ commit. Một ca FR04-001, 15 request Newman, 21 assertion gồm 1 thất bại. Newman và runner đều thoát 1. Assertion FR-04 kiểm tra số điện thoại ngoài miền bị lưu nguyên; đây là BUG-FR04-001 đã tái hiện. Một request readiness riêng. Evidence vẫn xuất đầy đủ. Không sửa SUT hoặc assertion.

[Manifest](../evidence/wp5/demo-fail/manifest.json) · [Ảnh manifest thật](../evidence/wp5/demo-fail/local-manifest.png) · [HTML](../evidence/wp5/demo-fail/fr-04/newman.html) · [JSON](../evidence/wp5/demo-fail/fr-04/newman-sanitized.json) · [Bug](../bugs/BUG-FR04-001.md). Nơi chạy: Windows local, Node 22.18.0. Hosted verification: [GitHub Actions run](https://github.com/nhatlank23/23120289_HW06_AI_API/actions/runs/47491526738).
