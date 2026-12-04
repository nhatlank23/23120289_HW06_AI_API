---
name: api-spec-analyzer
description: Analyze an approved HW06 API contract and produce sourced requirements, test conditions and specification gaps.
---

# api-spec-analyzer

Read [WP0 API scope](../../../docs/wp0/api-scope-analysis.md), the pinned SUT API spec and README, and [analysis worksheets](../../../tests/templates/analysis.md). Keep the primary method/path fixed. Record path, query, headers, auth/authz, body, success and errors, state effects, failure semantics, fixtures and cleanup. Use source section or commit/path/line for every claim. Label **SPEC_DEFINED**, **CODE_OBSERVED**, **ASSUMPTION** or **UNKNOWN**. Record apparent disagreements side by side. For each SEC-01–07, map applicability, layer, and defensive evidence. Assign condition IDs and record owner questions. Return the contract and conditions for Gate A in [review protocol](../../../docs/wp1/review-gates.md).
