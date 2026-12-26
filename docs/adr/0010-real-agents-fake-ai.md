# Test with the real agents and a fake AI server

Automatic tests run the real Claude, Codex and Antigravity programs, each redirected to a fake AI server we write. The owner has no agent subscriptions, and paying for AI on every test run was never an option. We first planned to imitate the agents themselves, but that would only test our idea of how they behave. This way an agent update that breaks d7code shows up in our tests.

We [tried it on all three](../research/testing-without-accounts.md) before deciding.

## Consequences

- Sign-in, usage limits and answer quality still need a person with a real account before a release.
- The agent programs are downloaded during tests and never stored in our repository or packages.
- Imitation agents are still used for failures the real ones won't produce on request, such as crashes and garbage output.

- Isolate profiles and network access. Assert actual effects against before/after fixtures. No callback is not proof that an action ran. Keep reproducible cases and repeat the [real-account checks](../spec/stage-zero.md#real-account-checklist) before production.
