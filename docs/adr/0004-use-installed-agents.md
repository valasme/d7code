# Run the user's installed agents, not bundled copies

d7code runs the copies of Claude, Codex and Antigravity already installed on the computer. The Claude Agent SDK normally brings its own copy of the program, so this is a deliberate departure from its default. It avoids a second bundled program. Terminal settings, effective rights and authentication can differ. Probe the exact build and supported configuration before use.

## Consequences

- d7code must handle a range of agent versions, set a minimum for each, and tell the user how to update.
- Bundling the SDK’s JavaScript requires confirmed redistribution rights. It is proprietary, unlike d7code's MIT code, and that has to be stated openly.
