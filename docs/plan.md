# d7code plan

The full product plan, built up in question rounds. Planning is finished when every area below is closed and a final search for gaps finds nothing new.

Words used here are defined in [GLOSSARY.md](../GLOSSARY.md). Decisions that are costly to reverse have their own page in [adr/](adr/).

## Decisions so far

| # | Topic | Decision |
|---|---|---|
| Q1 | Audience | Developers |
| Q2 | Reason to exist | The owner wants their own app. Fresh build, not a fork |
| Q3, Q8 | Agents and how we connect | Claude, Codex, Antigravity, each through its vendor's own interface ([ADR 1](adr/0001-official-interface-per-agent.md)) |
| Q4 | Where agents run | On the same computer as the app |
| Q5 | Platform | Linux only ([ADR 2](adr/0002-linux-only.md)) |
| Q6 | Planning scope | The full product, built in stages |
| Q7 | Where the plan lives | Files in this public repo |
| Q9 | Agents at launch | Exactly these three, designed so more can be added |
| Q10 | Sign-in | Users install and sign in to agents themselves. d7code detects what is ready and never touches passwords or tokens. Owner was unsure; recommendation adopted |
| Q11 | What it is best at | Everything. Priority order when goals clash is still open |
| Q12 | Parallel work | Many sessions at once, each in its own git worktree by default, with an option to work in the project folder |
| Q13 | Main screen | Chat-style view of messages, commands, file changes and approvals, with a terminal beside it |
| Q14 | Safety default | Agents ask before running commands or editing files. Looser modes per session |
| Q15 | Review and git | Review, commit, push and open pull requests inside d7code. GitHub first |
| Q16 | Technology | Electron with TypeScript ([ADR 3](adr/0003-electron.md)) |
| Q17 | Business model | Free, MIT license, no d7code account, no usage tracking |
| Q18 | Names | Agent, Project, Session |

## Facts that shape the plan

Checked 25 December 2026.

- **Gemini CLI** stopped serving personal accounts on 18 June 2026. Google's replacement is Antigravity. ([Google](https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals))
- **Antigravity terms** permit a third-party interface over ACP running the unmodified program. They forbid using its login tokens outside the official program. ([Terms](https://antigravity.google/terms))
- **Antigravity over ACP** supports loading, resuming, listing and forking sessions, steering a running turn, images and files, and four modes: Default, Accept edits, Auto, Plan. ([Docs](https://antigravity.google/docs/ide/extensions/acp))
- **Claude sign-in**: apps may not offer Claude login or handle its credentials. Users may sign in to the unmodified Claude Code program themselves. ([Legal page](https://code.claude.com/docs/en/legal-and-compliance.md))
- **Claude subscriptions, unresolved**: the [SDK page](https://code.claude.com/docs/en/agent-sdk/overview.md) tells third-party products to use API keys, while the [help center](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan) says third-party app usage draws from subscription limits.
- **Claude naming**: the app may say "Claude" or "Claude Agent", not "Claude Code". ([SDK page](https://code.claude.com/docs/en/agent-sdk/overview.md))
- **Updates**: electron-builder can self-update AppImage, deb, rpm and pacman packages. Flatpak updates go through Flathub. ([Docs](https://github.com/electron-userland/electron-builder/blob/master/website/docs/features/auto-update.md))
- **Name**: `d7code` is free on npm and the AUR. d7code.com is in use, and an Indian software company is called [D7code Technologies LLP](https://m.indiamart.com/d7codetechnologies/software-development-services.html).

## Areas to close

All open.

1. Product: priorities, name, what it will never do
2. Agents: detection, versions, models, differences between agents, usage limits
3. Projects and worktrees
4. Sessions: states, steering, forking, handover, history
5. Message box
6. Conversation view
7. Attention: inbox, notifications, tray
8. Approvals and safety
9. Reviewing changes and undo
10. Git and pull requests
11. Terminal, files, editor, browser preview
12. Window layout, navigation, keyboard
13. Visual design
14. Settings
15. Linux integration and packaging
16. Architecture
17. Data and privacy
18. Security
19. Performance
20. Testing, accessibility, languages
21. Releases and updates
22. Docs, website, community
23. Legal: vendor terms, branding, licenses
24. Build stages
