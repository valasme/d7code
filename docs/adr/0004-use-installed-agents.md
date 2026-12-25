# Run the user's installed agents, not bundled copies

d7code runs the copies of Claude, Codex and Antigravity already installed on the computer. The Claude Agent SDK normally brings its own copy of the program, so this is a deliberate departure from its default. It keeps behaviour, sign-in and settings the same as in the user's terminal, and keeps a large proprietary program out of our packages.

## Consequences

- d7code must handle a range of agent versions, set a minimum for each, and tell the user how to update.
- The SDK's own JavaScript code is still shipped with d7code. It is proprietary, unlike d7code's MIT code, and that has to be stated openly.
