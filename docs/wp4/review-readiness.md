# WP4.2–4.3 — Independent review and readiness

10 VALID and 26 INCOMPLETE are AI suggestions; all Human Decision/Reasoning PENDING. The two mixed-batch orders test different error timing and neither presumes a response code. Empty row field and empty products array are distinct layers. CSV quote/Unicode positives here test the JSON projection only. See [per-case worksheet](human-audit.md) and [correction history](audit-data.json).

## Five Human Extension prompts

| ID slot | Gap | Student decision |
|---|---|---|
| H1 | File encoding | Which officially accepted encodings are in the UI FR-16 scope? Define a known file and oracle before writing a case. |
| H2 | Empty report | Which interpreted outcome for header-only CSV should be a contract and where is it documented? |
| H3 | References | Does FR-15 category validity apply to import? Choose an authorized fixture and measurable state if approved. |
| H4 | Duplicate catalog policy | Which uniqueness key, if any, applies across batches? Define a distinct scenario without duplicating FR16-030. |
| H5 | Error reporting | Which layer owns row counts and reasons and what exact fields or rendered text should be checked? |

Fill the Human Audit worksheet with case-specific reasoning. Student-authored extension must state objective, evidence, input/oracle and why missed. No new HUMAN_ADDED or AI_SUGGESTED cases are included; these are design prompts.

Execution: 10 measurable and 21 exploratory JSON cases before Human Review; 4 file-only cases NOT_RUN in this API package; 1 RBAC case BLOCKED from runtime and assessed statically. Confirm actual fixture availability, same-catalog before/after per case, and isolated fresh runtime for reproduction. Schema keys from execution stay observations. Gate CONDITIONAL GO.
