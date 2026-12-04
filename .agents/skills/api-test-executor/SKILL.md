---
name: api-test-executor
description: Run approved HW06 Postman suites against an authorized environment and collect genuine Newman evidence.
---

# api-test-executor

Use [framework guide](../../../docs/wp1/framework.md) and [execution worksheets](../../../tests/templates/execution.md). Check readiness, hostname, pinned SUT, dependency versions, data isolation, and cleanup. Verify the student header in run evidence. Preserve exit code, time, console, JSON and HTML in a run folder. Protect raw reports if they include sensitive fields. Classify failures as PRODUCT_BUG, TEST_SCRIPT_ERROR, TEST_DATA_ERROR, ENVIRONMENT_ERROR, SPECIFICATION_AMBIGUITY or UNCONFIRMED. Product findings require reliable observed behavior, an independent contract oracle and real evidence. Keep security review defensive without producing exploit reproduction steps. Return results for Gate D; leave human decisions untouched.
