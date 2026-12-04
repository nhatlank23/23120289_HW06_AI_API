---
name: postman-test-builder
description: Convert student-approved HW06 cases into Postman v2.1 collections and local environments.
---

# postman-test-builder

Read [framework guide](../../../docs/wp1/framework.md) and [review protocol](../../../docs/wp1/review-gates.md). Confirm Gate B and C before building official collections. Preserve canonical case IDs in request names and organize folders by workflow. Reuse the demo collection's header hook at collection level, ensure all requests include X-Student-Id 23120289, and verify sent headers; explicitly add the same header on any pm.sendRequest call. Use named collection/environment variables, local secrets and per-run data. Choose JSON raw mode or formdata with relative files according to the contract, letting Postman set multipart boundaries. FR-16 uses JSON. Implement status, body/schema, business and state assertions as sourced. Keep setup, read-back and cleanup explicit and use isolated data. Do not export populated auth caches or secrets. Use an iteration file when data-driven execution improves clarity.
