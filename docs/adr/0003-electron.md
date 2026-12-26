# Electron with TypeScript

d7code is an Electron app written in TypeScript. The Claude Agent SDK is available for TypeScript, and the other two agents talk JSON over standard input and output, which Node handles directly.

## Considered Options

- **Tauri**: smaller downloads and less memory, but on Linux it renders with the system's WebKitGTK, and developers shipping Tauri apps report display bugs across distributions, graphics drivers and Wayland. On a Linux-only app that risk lands on every user.
- **A native toolkit (GTK or Qt)**: best desktop fit, but no Claude Agent SDK for those languages without a helper process, and slower to build a rich conversation and diff interface.

## Consequences

- Larger download and higher memory use than the alternatives.
- On Wayland, apps can't position or focus their own windows without user input, so the design must not depend on it.

- Require the packaged renderer and IPC protections in [Q1420](../spec/08-architecture.md). A package that fails the sandbox test cannot run sessions.
