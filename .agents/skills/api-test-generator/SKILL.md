---
name: api-test-generator
description: Draft HW06 API test cases phase by phase from an approved contract during WP2–WP4.
---

# api-test-generator

Use the approved Gate A contract, [analysis worksheets](../../../tests/templates/analysis.md), [case workflow](../../../tests/templates/case-review.md), and [canonical schema](../../../tests/framework/test-cases.schema.json). Produce individually auditable drafts and cite the expected-result oracle. Keep unknown or conflicting expectations unresolved and flag them for Gate B.

1. **Domain** — inventory inputs including headers and nested fields. Identify constraints, equivalence partitions, meaningful boundaries, dependencies, and representatives. Derive drafts from distinct condition/partition combinations.
2. **State transition** — identify observable states, events, guards, valid/invalid transitions, preconditions, postconditions, read-back and cleanup. If no meaningful model exists, record why.
3. **Security** — map SEC-01 through SEC-07 by applicability. Use defensive checks of stated identity, role and ownership behavior, ordinary input validation, and static checks of controls where appropriate. Keep checks on authorized fixtures. Record rationale and coverage gaps without constructing exploit payloads, bypass procedures or attack automation.
4. **Schema** — trace documented success and error shapes, required properties, types, structures, bounds and other constraints. Record gaps without guessing missing status or fields.
5. **Consolidate** — merge equivalent cases, preserve multiple techniques on a single case when appropriate, verify traceability and coverage, and report gaps against the ≥35 distinct AI-generated cases/API target. Keep all generated cases AI_GENERATED with human status PENDING. Expected behavior comes from sourced contract and owner-confirmed decisions. Submit for Gate B.
