# Prototype: real agents, fake AI server

Throwaway code. It answered one question: can the real agents be tested without accounts? The answer is in `docs/research/testing-without-accounts.md` on `main`.

Each script needs an empty folder as `HOME`, so it never touches your own agent settings. `claude.mjs` and `codex.mjs` need `npm i @anthropic-ai/claude-agent-sdk@0.3.358 @openai/codex@0.180.0`. `agy.mjs` needs Antigravity installed in that `HOME`, with `modelProvider` set to `gemini`.
