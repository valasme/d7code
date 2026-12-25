# Agents run in a separate background process

Agents, terminals, git work and the database belong to a background process. The window is only a view onto it, connected through a private local connection. A crash, close or update of the window therefore can't stop a running agent, which serves our first priority: never lose work.

## Considered Options

- **Everything in one Electron process**: simpler to build, but one crash or update ends every running session.

## Consequences

- The two parts can briefly be different versions after an update, so their messages need version numbers.
- The AppImage is the main risk: its files are only available while it runs, and the background process must outlive the window. Prototype this before building on it.
