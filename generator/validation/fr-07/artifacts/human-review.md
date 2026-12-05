# Human review — POST /api/cart

Gate A: verify sources/oracles. Gate B: decide per case and record reasons. Gate C: student extension. Gate D: approve actual execution evidence.

| ID | Objective | AI suggestion | Reason | Proposed correction | Decision | Human reasoning |
|---|---|---|---|---|---|---|
| FR07-001 | Add a real product to an empty cart with quantity 1 | VALID | Add-to-cart intent and fixture support a visible single line for the seeded product. | Check ID and quantity in authorized GET. | PENDING | PENDING |
| FR07-002 | Add quantity 3 against one existing unit | VALID | A seeded line and repeat add directly cover FR-07's sum rule. | Verify precondition quantity 1. | PENDING | PENDING |
| FR07-003 | Add one against a different preexisting quantity | VALID | Reverse operands check the initial-versus-increment roles without reusing the preceding seed arrangement. | Verify seed came from one POST so it is not already a duplicate. | PENDING | PENDING |
| FR07-004 | Verify merge with a second product present | VALID | Second seeded product distinguishes erroneous merging across IDs from correct single-product merging. | Verify both seeded products before POST. | PENDING | PENDING |
| FR07-005 | Check cart state remains empty with no credential | VALID | State-only no-write follows from protected access and the known empty fixture. | Avoid claiming an exact denial status. | PENDING | PENDING |
| FR07-006 | Observe quantity string coercion | INCOMPLETE | Example uses a number. String coercion policy is unknown. | Record resulting quantity type instead of asserting a conversion. | PENDING | PENDING |
