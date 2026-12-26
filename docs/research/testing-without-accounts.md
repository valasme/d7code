# Testing all three agents without accounts

> Historical experiment, not current policy or a support guarantee. The [current spec](../spec/README.md) and [test requirements](../spec/stage-zero.md) take precedence.

**Question:** can d7code be tested against the real Claude, Codex and Antigravity programs with no subscription and no API spending?

**Answer:** yes. Each program can be pointed at a different AI server. We ran the real programs against a small fake server on the same computer, with a made-up API key. Nothing was sent to a vendor's AI and nothing was paid.

Tested on 25 December 2026, on Linux:

| | Claude 2.1.358 (SDK 0.3.358) | Codex 0.180.0 | Antigravity 1.6.4 |
|---|---|---|---|
| Interface used | Agent SDK | `codex app-server` | `agy acp` |
| Setting that redirects it | `ANTHROPIC_BASE_URL` | `model_providers` in `config.toml` | `GOOGLE_GEMINI_BASE_URL` with `modelProvider: gemini` |
| Asked before running a command | Yes | Yes | Yes |
| Refusing stopped the command | Yes | Yes | Yes |
| Approving ran the command | Yes | Yes | Yes |
| Resumed a session | Yes | Yes | Yes |
| Forked a session | Yes, from a chosen message | Yes, from a chosen turn | Yes, whole session only |
| Listed saved sessions | Yes | Yes | Yes |

All three vendors document the redirect setting: [Claude](https://code.claude.com/docs/en/env-vars.md), [Codex](https://github.com/openai/codex/blob/main/sdk/python/tests/app_server_harness.py) (OpenAI's own tests do the same), [Antigravity](https://antigravity.google/docs/cli/install).

## Not covered

- Antigravity's Auto mode. It wasn't offered in this setup.
- Real sign-in, real usage limits, real speed and real answers. A fake server can only imitate these.

## Free access to real AI

- **Antigravity** has a [free plan](https://antigravity.google/docs/plans) with a weekly allowance that includes the command-line program.
- **Codex** has a free tier, but OpenAI's [pricing page](https://developers.openai.com/codex/pricing) only mentions the desktop app for it.
- **Claude**: we found no free plan. The [Claude for Open Source](https://claude.com/open-source-max) program gives approved contributors six months free.

The test scripts are on the archived [`archive/prototype/fake-ai-server`](https://github.com/valasme/d7code/tree/10b541703f9ab9bafab77630cf85b6bb7303e4c8) tag.

## Going back in Antigravity

Tested 26 December 2026 with Antigravity 1.6.4 over ACP and the fake AI server.

- **Forking from a chosen message doesn't work.** A message ID or a cursor ID sent with the fork is ignored without an error, and the whole session is copied. `session/rewind` doesn't exist there.
- **Copying the session after every turn does work.** Each copy took about 10 ms. Resuming the copy made after turn 2 of 4 took 4 ms, and the AI then saw only the first two messages. The original session kept all of its own.
- Copying also works while a turn is running.
- Every copy shows up in Antigravity's own session list, and `session/delete` doesn't exist there, so an app can't remove them.

Script: `prototype/fake-ai/agy-copies.mjs` on the archived [`archive/prototype/fake-ai-server`](https://github.com/valasme/d7code/tree/10b541703f9ab9bafab77630cf85b6bb7303e4c8) tag.

## What this does not establish

The copies example checked after-turn markers, not a real UI transaction, the first boundary or a negotiated fork cursor. A text reconstruction is not a native rewind. Q492 remains unproved. See the [current test plan](../spec/stage-zero.md).
