# WP3.4 — Execution before Human Review

EShop at 127.0.0.1:3000, pinned SHA, Node 22.18.0/SQLite, Newman 6.2.3 and htmlextra. Runs used a fresh instance each, runtime-only accounts, and literal sample catalog rows checked before the main endpoint. Fresh account per case, independent B in FR07-008, runtime disposal as teardown. Catalog readiness fetched once outside each Newman run. All observed requests include X-Student-Id: 23120289 confirmed in Newman and server telemetry.

| Run | Newman requests | Assertions | Failed | Exit |
|---|---:|---:|---:|---:|
| Execution | 191 | 136 | 3 | 1 |
| Fresh reproduction | 23 | 23 | 3 | 1 |

35 DUT cases exercised: 4 PASS, 3 FAIL, 28 EXPLORATORY. FR07-007 BLOCKED because the third-add fixture requires a previously merged line. 0 NOT_RUN. Exploratory requests by design have no normative PASS/FAIL; canonical SKIPPED is the formal verdict only. Case results record operational disposition. The positive and negative auth observations do not establish any exact HTTP contract. No collection or runtime produced a Human Audit decision.

Features: folders by ID, environment template, dynamic fixture email variables, bearer collection variable, collection hook and scripted state assertions. Replay: node scripts/run-commerce-local.cjs fr-07 [CASE_ID...]. [Evidence execution](../../evidence/wp3/execution/newman.html) · [Evidence reproduction](../../evidence/wp3/reproduction/newman.html) · [Per-case results](case-results.json).
