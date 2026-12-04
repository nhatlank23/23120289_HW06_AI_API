# WP4.1 — FR-16 contract and analysis

API primary POST /api/admin/import-products, pinned SUT 85af3ba875c88283615e22cb108f13e2fccaf0e9. SPEC_DEFINED API §6/§6.3 describes application JSON body with products array and name, price, description, imageUrl, category_id; JWT with admin role. FR-16 requires nonempty name, positive price, rollback of the whole batch when any row has an error, and a report with success/error counts and reasons presented by the system. No path/query params. GET /api/products and GET /api/categories support catalog snapshots/reference data; ordinary POST /api/login obtains the local seed admin session. No production endpoints or credentials.

| Analysis | Domain / state / oracle |
|---|---|
| File | FR-16 defines .csv, fixed header and quoted commas. API §6.3 explicitly consumes mapped JSON. File/MIME/size and parser tests are outside backend transport. CSV fixtures map to case IDs and selected valid/invalid rows are verified against benign CSV decoding in the test harness. Harness does not certify the frontend parser. |
| Domain | Positive integer prices incl. 1; zero and -1 invalid. Missing/null/wrong type, scale, category policy, defaults, duplicate rows, and extra fields lack sufficient exact API rules. Missing name/empty name distinguished; only explicit empty string is used for a normative validation case. |
| State | Snapshot catalog → valid batch visible, or invalid batch with no state change. Mixed rows tested in two orders. Preserve original rows and verify post-state cardinality and inserted values on same local instance. |
| Setup / cleanup | ASSUMPTION: disposable backend runtime provides independent catalog. Names with FR16 case prefixes where valid, snapshot around every POST. Verify seed category 1 exists. Runtime teardown stops instance and retains raw SQLite only as local ignored evidence; no catalog delete endpoint required. |
| Schema | UNKNOWN for exact POST status and response schema. Capture report keys/counts/errors as observations; don't infer names/types are contractual. GET array a measurement precondition. |
| Static | CODE_OBSERVED backend/server.js:199–241 and frontend-admin/src/App.jsx file parsing. Role control kept as defensive static review; no non-admin write case executed. |

| SEC | Applicability |
|---|---|
| SEC-01 | Password storage not a property of import. Use isolated seed login and never export credentials. |
| SEC-02 | Applicable: authenticated API; absent token observed in fixture state. |
| SEC-03 | Applicable: FR-12 and §6 admin role. Static review only in this package. |
| SEC-04 | Applies to UI rendering, outside JSON runtime assertions. |
| SEC-05 | Applicable at SQL binding boundary; static review of prepared insert and bound values, no exploit payloads. |
| SEC-06 | Profile role mutation outside import. |
| SEC-07 | OTP outside import. |

36 separate baseline IDs include four file-layer artifacts documented without backend verdict and one RBAC static-only condition. Stage gate CONDITIONAL GO for measured backend subset. No production behavior inferred.
