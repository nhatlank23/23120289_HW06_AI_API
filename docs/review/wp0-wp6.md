# Cross-WP Quality Review — WP0–WP6

## Reconciled outcomes

| API | AI_GENERATED baseline | AI_SUGGESTED | HUMAN_ADDED | PASS | FAIL | EXPLORATORY | BLOCKED | NOT_RUN |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| FR-04 | 36 | 5 | 0 | 8 | 5 | 22 | 1 | 5 |
| FR-07 | 36 | 0 | 0 | 4 | 3 | 28 | 1 | 0 |
| FR-16 | 36 | 0 | 0 | 6 | 4 | 21 | 1 | 4 |
| **Total** | **108** | **5** | **0** | **18** | **12** | **71** | **3** | **9** |

Each API meets the generation target ≥35. 71/113 cases (62.8%) are exploratory; 71/101 executed unique cases (70.3%). FR-07 is highest at 28/36 because the example request does not define backend quantity type/coercion, price authority, stock behavior, or exact HTTP/schema. The existing documented state oracles cover cart merge, FR-04 phone/ownership and FR-16 positive price and rollback. FR-04 normalization/clearing, FR-07 undocumented boundary behavior, and FR-16 optional/type/duplicate semantics stay open. Response behavior observed in code or live output stays observational. Source at the pinned SHA contains no exact response schema for the three primary routes. Schema test coverage is pending a source, and JSON inspection/fixture guards do not establish schema conformance.

SEC-02 maps to protected routes and available defensive observations. SEC-03 applies to FR-16, where scope is static review and lacks a dynamic verdict. SEC-04 is a UI concern; SEC-05 is scope-dependent static binding review, not inferred from a single request. SEC-06 applies to FR-04 profile writes; proposed extension remains pending. SEC-01 and SEC-07 are password storage and OTP outside these selected endpoint behaviors. The separate Security Coverage matrices preserve source and applicability.

## Artifacts, execution and version history

- Added [FR-04 final Excel](fr-04-final.xlsx) as a derived review export, because previous WP2 Excel is historical baseline/Human Audit. Canonical cases and historical outputs unchanged. Opened all three final workbooks and matched every data cell to canonical JSON, 1,808 cells total. Matched per-ID reports and executable Postman folders. [Verification JSON](verification.json)
- Verified four scoped defects with historical evidence and 12 total formal FAIL cases; clean CI regression re-observed all 12. [Existing bug reviews and evidence](../consolidated-review.md)
- [WP5 local CI evidence](../../ci/verification-report.md) has two actual demo commit/exit pairs and clean checkout regression. GitHub Actions hosted verification pending repository authorization and run URL/screenshots.
- [WP6 validation](../../generator/validation-report.md) includes three agent-assisted end-to-end samples, three Excel exports and ten negative checks. Validation sample cases and AI verdicts do not enter the official totals.
- [WP5 audit](../../ai-audit/wp5.md) and [WP6 audit](../../ai-audit/wp6.md) point to the real prompt/output and timestamps that were observed. Exact prompt send timestamps and UI transcripts remain unresolved where unavailable.
- Git has separate WP5 and WP6 technical phase commits. WP2–WP4 artifacts and pinned SUT source are unchanged.

Gate: **TECHNICAL_COMPLETED — WAITING_FOR_STUDENT** for WP5/WP6. Mandatory student-authored work and hosted run documentation remain open. [Student action list](../../STUDENT_ACTION_ITEMS.md)
