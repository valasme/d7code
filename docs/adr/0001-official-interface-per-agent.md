# Connect to each agent through its vendor's own interface

d7code drives Claude through the Claude Agent SDK, Codex through `codex app-server`, and Antigravity through `agy acp` (the Agent Client Protocol). We wanted "an SDK for each", but the three vendors don't offer equivalent ones. The Antigravity SDK signs in with API keys or Google Cloud credentials, which would shut out people who only have a personal Google subscription, and the published SDK is for Python. OpenAI's TypeScript SDK runs `codex app-server` underneath, and approval requests are part of the app-server protocol.

## Considered Options

- **One protocol (ACP) for all three**: less code, but Claude and Codex would go through adapters instead of the vendor's own interface.
- **Each vendor's SDK**: rejected for the Antigravity sign-in reason above.
- **Running each agent's terminal interface**: rejected because d7code shows structured messages, changes and approvals, not a terminal screen.

## Consequences

- d7code needs one internal adapter interface with three implementations. New agents are added behind it.
- The three agents will not have identical features. The app has to handle that openly.

- Treat missing optional operations and unverified mandatory controls differently. [Compatibility records](../spec/02-agents.md#compatibility-record-required-for-each-build) determine which modes can be used.
