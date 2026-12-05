# Human review — POST /api/admin/import-products

Gate A: verify sources/oracles. Gate B: decide per case and record reasons. Gate C: student extension. Gate D: approve actual execution evidence.

| ID | Objective | AI suggestion | Reason | Proposed correction | Decision | Human reasoning |
|---|---|---|---|---|---|---|
| FR16-001 | Persist one valid row with price 1 | VALID | One is positive and no different minimum is specified. | Assert the qualifying row appears, preserve the baseline. | PENDING | PENDING |
| FR16-002 | Reject a non-positive value at the numeric boundary | VALID | A single zero-price row is invalid by FR-16 and its batch must not write. | Compare full catalog snapshots. | PENDING | PENDING |
| FR16-003 | Observe all-or-nothing with invalid last row | VALID | Mixed-row failure in this order distinguishes partial persistence after a successful row. | Verify the empty-name row is the only invalid fixture. | PENDING | PENDING |
| FR16-004 | Observe all-or-nothing with invalid first row | VALID | Invalid first row measures whether processing later rows persists despite a prior error. | Use a fresh snapshot and separate fixture names. | PENDING | PENDING |
| FR16-005 | Check no catalog write without credentials | VALID | Admin-auth rule supports unchanged state when no token is sent, independent of response wording. | Keep bearer token only on measurement setup where required. | PENDING | PENDING |
| FR16-006 | Observe same row twice without inventing a duplicate policy | INCOMPLETE | Policy for repeated equal rows is unspecified. | Keep state and report keys observational; do not assume duplicate rejection. | PENDING | PENDING |
