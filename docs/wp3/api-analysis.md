# WP3.1 — FR-07 contract and analysis

SUT 85af3ba875c88283615e22cb108f13e2fccaf0e9. SPEC_DEFINED: POST /api/cart is primary, JSON example id/name/price/quantity, Bearer JWT. GET /api/cart verifies state; POST /api/register and /api/login set up independent demo accounts, GET /api/products supplies the seeded catalog. No path/query parameters described. FR-07 requires adding the same product to increment quantity on one line. FR-06's positive-integer/minimum-1 is stated for product detail input; applying exact backend reject semantics to this POST is UNKNOWN. Checkout is FR-08; buttons and dialogs are UI scope. No cart update/delete API in the pinned registry. Sources: API spec §§1,3.1,4.1–4.3; README FR-06/07/08, SEC §9.

| Analysis | Domain / state / oracle |
|---|---|
| Input/domain | id: seeded identifiers, absent/null, unknown, numeric-string, fractional/zero. name: Unicode example, absent/null/rỗng/sai kiểu. price: matching seeded price; missing, null, zero, string, fraction are exploratory, never checkout. quantity: 1,2,3 in state tests, zero/negative/fraction/type/absence/large in domain exploration; no undocumented upper bound. Body object, empty object, array, neutral metadata. |
| State | Fresh owner → empty state; valid add → visible line; distinct item → separate line; repeat same product → same line and sum. Cross-check separate ordinary demo owners. No persistence across server restart assumed. |
| Setup / teardown | ASSUMPTION: fresh runtime produces isolated state; generate a new ordinary account per case, second account for isolation; validate cart empty through GET and confirm catalog IDs/prices ahead of execution. Process teardown discards in-memory carts. |
| Response/schema | UNKNOWN: POST/GET exact status, success/error shape and types beyond examples, pricing/stock validation, persistence semantics. Read-back arrays/fields are operational conditions for measurement rather than contract assertions. |
| Static comparison | CODE_OBSERVED: server.js:14,284–295 stores carts by runtime user ID. SRS duplicate behavior is the oracle. Source is used to inspect the route and plan isolation, not to derive expected results. |

| SEC | Applicability |
|---|---|
| SEC-01 | Outside cart, password storage is setup context. |
| SEC-02 | Applicable: valid JWT for authenticated cart; ordinary missing/unusable credentials, own-state check. |
| SEC-03 | Outside cart, Admin endpoints only. |
| SEC-04 | UI rendering only, outside this POST. |
| SEC-05 | Static boundary: cart route uses in-memory storage, no DB query on this path. |
| SEC-06 | Profile role policy, outside cart. |
| SEC-07 | OTP policy, outside cart. |

Stage gate CONDITIONAL GO for technical review. Baseline is independent of candidate changes. All 36 cases use the canonical schema. Examples plus review uncertainty do not establish expected result for the exploratory cases.
