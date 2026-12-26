# Can d7code give agents its own tools?

> Historical experiment, not current policy or a support guarantee. The [current spec](../spec/README.md) and [test requirements](../spec/stage-zero.md) take precedence.

Tested 26 December 2026 with the real agents and a fake AI server. d7code would use this to let agents list, read and message other sessions.

A small MCP server with one tool, `list_sessions`, was handed to each agent for a single session. The fake AI then asked for that tool.

| | Claude 2.1.358 | Codex 0.180.0 | Antigravity 1.6.4 |
|---|---|---|---|
| How it was handed over | `mcpServers` option of the SDK | `config.mcp_servers` in `thread/start` | `mcpServers` in `session/new` |
| The tool ran and the AI got the answer | Yes | Yes | Yes |
| The agent asked for approval first | Yes | **No** | Yes |
| The server knew which session called | Yes | Yes | Yes |

## What we learned

- The user's own settings don't have to change. For Codex we compared its settings file before and after, and it was the same.
- **d7code has to do its own asking.** Codex ran the tool without a question, because the tool says it only reads. Another agent could do the same after an update.
- Claude keeps new tools behind its own tool search, so the AI doesn't see them at first. Setting `alwaysLoad` on the server makes them visible from the start.
- Antigravity shows all such tools to the AI through one tool of its own, `call_mcp_tool`.

## Not tested

- Handing over the tools through a local web address instead of a separate program. That would save one process per session.
- Whether real AI models use the tools sensibly.

Scripts: `d7mcp.mjs` and `mcp-*.mjs` in `prototype/fake-ai/` on the archived [`archive/prototype/fake-ai-server`](https://github.com/valasme/d7code/tree/10b541703f9ab9bafab77630cf85b6bb7303e4c8) tag.

## How other apps do it

- T3 Code has [Settle](https://github.com/pingdotgg/t3code/blob/main/docs/user/thread-sidebar.md): the task is done for now, the thread moves to a Settled group, and any new message brings it back. It also settles by itself after 7 days without activity, or when the pull request is merged or closed.
- Users report that Codex threads [can talk to each other](https://www.reddit.com/r/codex/comments/1v28n91/codex_threads_can_communicate_with_each_other/). We haven't checked this ourselves.

## What this does not establish

This measures a single list call. An environment-supplied session ID is not authentication. Reading, sending, permission checks and isolation need separate proof under Q1458–Q1474. See the [current test plan](../spec/stage-zero.md).
