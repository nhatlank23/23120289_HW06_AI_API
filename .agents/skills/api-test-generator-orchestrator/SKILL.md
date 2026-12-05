---
name: api-test-generator-orchestrator
description: Generate and independently review a source-traced HW06 test suite from the EShop Markdown API specification and export canonical JSON and Excel.
---

# API test generator orchestrator

Use this skill when asked to generate or validate a draft suite for one of the three selected EShop APIs. Read [input/output](../../../generator/input-output.md) and [stage templates](../../../generator/templates.md). Receive a spec path, optional SRS path, exact method/path, student ID, target count and new output directory.

1. Run `node generator/generate.cjs prepare` with those inputs. On a missing or duplicate endpoint, stop generation for that target and ask for an exact source. Review only the supplied sources, route section, and applicable requirements.
2. Apply [api-spec-analyzer](../api-spec-analyzer/SKILL.md), then [api-test-generator](../api-test-generator/SKILL.md). Save located facts, applicability for all four techniques and SEC-01–07, and a canonical-compatible draft. Generate Domain, State, Security, Schema and Consolidation in order. Keep defensive checks and generic synthetic inputs. Unspecified oracles stay null with a reason; track source conflicts. Count independent interactions, not assertions. If target count needs redundant or invented cases, report the shortfall with conditions rather than pad it.
3. Independently review each draft with [api-test-reviewer](../api-test-reviewer/SKILL.md). Save AI verdicts and proposed corrections; preserve Human Audit PENDING. Use only declared repo fixtures. Keep validation draft-only and do not send requests in this skill.
4. Use [ai-audit-logger](../ai-audit-logger/SKILL.md) for prompt and actual output references. Write `interaction.json`. Run `build`. Retry invalid input after correcting a source or duplicate, not by deriving oracle from implementation. Never overwrite a completed output folder.
5. Return baseline, candidate, Excel, coverage gaps, findings and Human Review worksheet. Gate A reviews applicability/oracles, B reviews verdicts, C is student extension, D is for later real execution. Do not claim human review or a completed submission because export succeeded.

Usage and recovery: [generator guide](../../../generator/user-guide.md).
