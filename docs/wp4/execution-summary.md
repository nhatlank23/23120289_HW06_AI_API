# WP4.4 — Execution before Human Review

EShop at 127.0.0.1:3000, pinned SHA, Node 22.18.0, Newman 6.2.3 and htmlextra. SQLite was created in a fresh runtime per run. A local seeded Admin account was used through ordinary login; credentials remained in ignored raw runtime only. Per-case pre/post snapshots and unique case-prefixed names separate writes within the isolated catalog. Final teardown stops the runtime. Catalog readiness hit once outside each Newman run; every request carried X-Student-Id 23120289 and appears in telemetry.

| Run | Newman requests | Assertions | Failed | Exit |
|---|---:|---:|---:|---:|
| Execution | 95 | 74 | 4 | 1 |
| Fresh reproduction | 14 | 14 | 4 | 1 |

6 PASS (001–006), 4 FAIL (007–010), 21 EXPLORATORY, 1 BLOCKED (036, role-control static-only), 4 NOT_RUN (031–034, file-only). Exploratory cases map to canonical execution SKIPPED when formal verdict is absent. CSV harness cross-check verified seven projections from actual files; does not claim SUT parser execution. POST/response keys and status are observed, not normative. Negative role behavior was reviewed statically only. No state or oracle synthesized from implementation.

Features: v2.1 folders by case ID, local environment, Bearer collection variable, pre-request header hook, response scripts, before/after catalog checks and Newman reports. [Execution HTML](../../evidence/wp4/execution/newman.html) · [Fresh reproduction HTML](../../evidence/wp4/reproduction/newman.html) · [Case data](case-results.json). Replay with node scripts/run-commerce-local.cjs fr-16 [CASE_ID...].
