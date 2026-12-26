# Apply one policy without assuming every request is visible

Keep the engine’s policy independent of any vendor’s command classification. A vendor may settle a tool request before d7code sees it. A command check cannot cover an edit that never goes through the shell. A prompt cannot enforce read-only use.

For each supported combination, classify actual behavior before making it available. Enforce limits outside the model and use the strictest applicable policy. Where a mandatory decision cannot be intercepted or blocked, do not offer that mode. An after-the-fact event is not an approval. Never weaken a vendor denial.

The tradeoff is fewer modes on some builds. Keep [the capability record](../spec/02-agents.md#compatibility-record-required-for-each-build) and test the [approval lifecycle](../spec/04-approvals-and-security.md#threat-model-and-approval-lifecycle) against effects under existing grants. The [early experiments](../research/approvals.md) are not assurance.
