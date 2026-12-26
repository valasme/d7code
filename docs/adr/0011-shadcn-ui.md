# Build the interface from shadcn/ui, Base UI and Tailwind

The interface uses shadcn/ui's components, in their Base UI version, styled with Tailwind. We first planned our own CSS on top of Base UI. The owner's theme uses shadcn/ui's variable names, its components are copied into our repo so we can change all of them, and most AI coding agents already know it well.

## Considered Options

- **Our own CSS Modules on Base UI**: full control and fewer tools, but every component would have to be designed and written from nothing.
- **shadcn/ui on Radix**: also possible, but Base UI was already our choice.

## Consequences

- Copied components don't update by themselves. We take updates when we need them.
- Import a validated subset of theme tokens only. Never execute arbitrary rules or change protected surfaces. Test copied components against [the theme](../design/theme.md) after updates.
