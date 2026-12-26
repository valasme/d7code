# One agent process per session

Every session runs its agent in its own process, even though Codex and Antigravity can hold several sessions in one. Sharing would save a lot of memory: [we measured](../research/performance.md) five idle Codex sessions in 140 MB, against 133 MB for one. We don't, because one crash would then stop every session, and sessions couldn't have their own ports, tool versions and memory limits.

## Consequences

- Idle agents close after 3 minutes and wake only for a confirmed operation after revalidation, which keeps memory use down.
- If memory becomes the main complaint, sharing a process between idle sessions is the first thing to reconsider.

- Budget aggregate use as well as individual processes. See [Q1145](../spec/10-quality.md). Sharing processes requires a fresh review of isolation and failure scope.
