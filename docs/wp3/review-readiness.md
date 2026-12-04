# WP3.2–3.3 — Independent review and readiness

Nine state/auth categories are separately reviewed at case level in [Human Audit](human-audit.md) and machine-readable [audit and correction history](audit-data.json). 7 VALID and 29 INCOMPLETE are AI suggestions. Human Decision/Reasoning stay PENDING. No invalid verdicts are invented just for the critique. Single POST quantity 2 is distinct from two unit additions: same expected total, different transition. Mixed-cart cases check repeated and distinct products separately. The third-add case depends on a valid pre-merged state and is held until that state can be established via the declared setup. Two auth observations may show no write but cannot by themselves establish HTTP denial semantics.

## Five Human Extension prompts

| ID slot | Coverage gap | Student design question |
|---|---|---|
| H1 | Persistence | Is there a requirement covering a new login or restart? What surviving state would distinguish the two? |
| H2 | Product lifecycle | What approved rule applies to catalog items no longer available? Can you use isolated non-destructive catalog fixtures? |
| H3 | Quantity validation | Which official source defines backend handling of invalid quantities and what measurable state would constitute failure? |
| H4 | Price authority | Which component owns price truth and what documented observable behavior follows, without placing orders? |
| H5 | Cart-level consistency | Which invariant across additional operations differs from existing mixed-cart and repeat cases? Is it supported by API scope? |

For each student-authored case record the ID, requirement, fixture, request, state oracle and why AI missed it. These are prompts; zero AI_SUGGESTED cases or HUMAN_ADDED cases added to the canonical set here. Student can fill the [audit worksheet](human-audit.md) and draw on the FR-04 extension template.

## Execution readiness

Run 7 measurable cart cases and 28 observations on real local SUT before Human Review under explicit student authorization. Case FR07-007 requires a merged seed precondition; leave BLOCKED while duplicate behavior invalidates that fixture. Per-case new account ensures fresh cart; independent B for the isolation case; catalog seed check before target. Stop the runtime in teardown. Never use exploratory response as a normative assertion. Stage gate CONDITIONAL GO on measurable cases only. No response schema supported by §4.2. Browser-only paths and restart persistence remain out of those claims.
