# d7code plan

The full product plan, built up in question rounds. Planning is finished when every area below is closed and a final search for gaps finds nothing new.

Words used here are defined in [GLOSSARY.md](../GLOSSARY.md). Decisions that are costly to reverse have their own page in [adr/](adr/).

## Decisions so far

### Product

| # | Topic | Decision |
|---|---|---|
| Q1 | Audience | Developers |
| Q2 | Reason to exist | The owner wants their own app. Fresh build, not a fork |
| Q4, Q5 | Where it runs | Agents run on the same computer as the app. Linux only ([ADR 2](adr/0002-linux-only.md)) |
| Q6, Q7 | Planning | The full product, built in stages. The plan lives in this public repo |
| Q11, Q19 | Priorities when goals clash | Never lose work, then speed, then feeling at home on Linux, then more features |
| Q17 | Business model | Free, MIT license, no account, no usage tracking |
| Q20 | Name | Keep d7code for now. Trademark check before the first public release |
| Q21 | Never | Be its own AI agent, require an account, resell AI usage, or host users' code. Remote machines and phones are "maybe later" |

### Agents

| # | Topic | Decision |
|---|---|---|
| Q3, Q8, Q9 | Which and how | Claude, Codex, Antigravity, each through its vendor's own interface, with room for more ([ADR 1](adr/0001-official-interface-per-agent.md)) |
| Q10 | Sign-in | Users sign in to agents themselves. d7code never touches passwords or tokens |
| Q22 | Which copy runs | The installed one, with an update command when too old ([ADR 4](adr/0004-use-installed-agents.md)) |
| Q23 | Existing setup | Instruction files, skills, hooks and MCP servers work as in the terminal |
| Q24 | Models | Model and thinking level per session, changeable midway. Lists come live from each agent. Projects remember the last choice |
| Q25 | Differences | A missing feature is hidden for that agent, never faked. One page compares all three |
| Q26 | Usage | Show memory use, plan limits and cost where reported. Costs are labelled as estimates |
| Q27 | Claude subscriptions | Ask Anthropic in writing before public release |

### Projects and worktrees

| # | Topic | Decision |
|---|---|---|
| Q12 | Parallel work | Many sessions at once, each in its own worktree by default, with an option to use the project folder |
| Q28 | Folders without git | Not allowed, but offer one-click git setup |
| Q29 | Worktree location | d7code's own data folder, changeable |
| Q30 | Branches | `d7/short-title` from the latest default branch, both changeable |
| Q31 | Worktree setup | A setup script and a list of files to copy, per project. The script needs approval before its first run |
| Q32 | Archiving | Removes the worktree, keeps the branch, saves uncommitted work first |

### Sessions and attention

| # | Topic | Decision |
|---|---|---|
| Q34 | States | Working, Needs you, Done, Failed, Archived |
| Q35 | Messages while working | Enter redirects now, Ctrl+Enter queues |
| Q36 | Closing the window | Agents keep running in the background with a tray icon. Quitting fully warns first |
| Q37 | Terminal sessions | Can be continued where the agent allows it |
| Q38 | Fork and handover | Both, with an editable handover summary |
| Q39 | Limit | None, but warn when memory runs low |
| Q40 | Inbox | All waiting sessions, longest wait first, one key to the next |
| Q41 | Notifications | When a session needs you, finishes or fails while you look elsewhere. No approving from a notification |

### Approvals and safety

| # | Topic | Decision |
|---|---|---|
| Q14, Q42 | Modes | Ask (default), Accept edits, Auto, Plan, Full access |
| Q43 | Remembering approvals | Once, this session, or this project. Never everywhere |
| Q44 | Full access | Worktrees only, confirmed each time, constant red marker, never the default |
| Q45 | Sandbox | The agents' own first, ours in a later stage |

### Conversation, review and git

| # | Topic | Decision |
|---|---|---|
| Q13 | Main screen | Chat-style view with a terminal beside it |
| Q46 | Detail | One line per step, click to expand. Thinking starts collapsed |
| Q47 | Message box | `@` files, `/` commands, images, drag and drop, saved drafts, Up for earlier messages |
| Q48 | Extras | Voice input, built-in browser, scheduled tasks, racing agents on one task. Planned now, built last |
| Q49 | Viewing changes | Side by side or combined, per turn or whole session, files can be ticked off |
| Q50 | Line comments | Yes, sent to the agent together |
| Q51 | Undo | A restore point before every turn, for files, conversation or both, made by d7code |
| Q15, Q52 | GitHub | Review, commit, push and open pull requests, through the user's git setup and `gh`. No stored tokens |
| Q53 | Commits | The user commits, using a message the agent drafts |

### Files, window and look

| # | Topic | Decision |
|---|---|---|
| Q54 | Editing | A small built-in editor, plus "open in my editor" |
| Q55 | Terminal | Tabs per workspace with the user's shell. Agents see only attached output |
| Q56 | Layout | Sessions left, conversation centre, changes, files and terminal right |
| Q57 | Keyboard | Everything reachable, Ctrl+K menu, editable shortcuts |
| Q58 | Look | Our own style, following system light or dark |

### Linux, building and quality

| # | Topic | Decision |
|---|---|---|
| Q59 | Tested systems | Ubuntu, Debian, Fedora, Arch. GNOME, KDE, Sway, Hyprland. Wayland first, X11 too. Intel/AMD and ARM |
| Q60 | Packages | AppImage, deb, rpm, Arch user repository ([ADR 5](adr/0005-no-flatpak-or-snap-at-first.md)) |
| Q61 | Command line | `d7code .` and `d7code://` links |
| Q16, Q62 | Technology | Electron, TypeScript ([ADR 3](adr/0003-electron.md)), React, one repo split into packages |
| Q63 | Storage | Local SQLite in the standard Linux folders |
| Q64, Q65 | Data | Crash reports stay local. History is kept until deleted, with Markdown export |
| Q66 | Testing | Fake agents replaying recordings, plus real checks before releases |
| Q67, Q68 | Access and language | WCAG AA. English only, ready for translation |
| Q69 | Speed targets | Ready in 2 seconds, no typing lag with 10 sessions running, smooth at 10,000 messages |

### Release

| # | Topic | Decision |
|---|---|---|
| Q70 | Versions and updates | Stable and nightly, public from the first usable build. Updates wait for a click and never interrupt an agent |
| Q71 | Contributions | Bug reports from day one. Code only for agreed issues until 1.0 |
| Q72 | Build order | (1) one Claude session end to end, (2) other agents and parallel worktrees, (3) review and pull requests, (4) polish and packaging, (5) extras |
| Q73 | Who builds | The owner alone, with AI agents writing most of the code |
| Q74 | Saving the plan | Pushed after each round |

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
- **Mode names line up**: Claude has default, acceptEdits, auto, plan and bypassPermissions. Codex combines an approval setting with a sandbox setting. ([Claude](https://code.claude.com/docs/en/agent-sdk/typescript), [Codex](https://github.com/openai/codex/blob/main/codex-rs/app-server-protocol/schema/typescript/v2/AskForApproval.ts))
- **Continuing terminal sessions** is possible for all three: each has a documented way to list and resume saved sessions.
- **Ubuntu 24.04 and later** block the feature Electron's own security sandbox needs. A deb can include the required permission profile. An AppImage can't, and electron-builder then starts it with the sandbox switched off. ([Electron issue](https://github.com/electron/electron/issues/41066), [electron-builder](https://github.com/electron-userland/electron-builder/blob/master/website/docs/appimage.md))
- **deb, rpm and pacman updates** started by the app ask for the administrator password. AppImage updates don't. ([Docs](https://github.com/electron-userland/electron-builder/blob/master/website/docs/features/auto-update.md))
- **SQLite is built into Electron**: tested on Electron 45.8.2, including full-text search.
- **Claude Agent SDK license**: proprietary, all rights reserved.

## Areas to close

Every area has its main decisions. All 24 stay open until their details are settled.

Product · Agents · Projects and worktrees · Sessions · Message box · Conversation view · Attention · Approvals and safety · Reviewing and undo · Git and pull requests · Terminal, files and editor · Window and keyboard · Visual design · Settings · Linux integration and packaging · Architecture · Data and privacy · Security · Performance · Testing, accessibility and languages · Releases and updates · Docs, website and community · Legal · Build stages
