# Agents run in a separate background process

Agents, terminals, git work and the database belong to a background process. The window is only a view onto it, connected through a private local connection. This is intended to keep jobs alive after the window closes. A process boundary alone does not guarantee survival or isolate authority.

## Considered Options

- **Everything in one Electron process**: simpler to build, but one crash or update ends every running session.

## Consequences

- The two parts can briefly be different versions after an update, so their messages need version numbers.
- The AppImage is the main risk: its files are only available while it runs, and the background process must outlive the window. Prototype this before building on it.

- Stage a complete local runtime, acquire one writer lock and agree on protocol and schema before connecting. [Gate E](../spec/stage-zero.md) tests late loads, loss of mount, updates and headless failure. Reconcile instead of replaying.
