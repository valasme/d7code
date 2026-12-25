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
| Q18, Q33, Q197 | Words | Agent, Project, Session, Workspace, Turn, as defined in the [glossary](../GLOSSARY.md) |
| Q20 | Name | Keep d7code for now. Trademark check before the first public release |
| Q21 | Never | Be its own AI agent, require an account, resell AI usage, or host users' code. Remote machines and phones are "maybe later" |
| Q81 | Finishing without GitHub | Merge into the main branch locally, as an equal option to a pull request |
| Q82 | Claude SDK license | Accept shipping Anthropic's proprietary SDK inside an MIT app. Say so in the README and include it in the letter to Anthropic |
| Q83 | When it is 1.0 | Stages 1 to 4 done, no known bug that can lose work, and a month of daily use by the owner |
| Q84 | Donations | GitHub Sponsors, nothing locked behind them |
| Q85 | Website | One page plus the docs at the first public build. The owner chooses and buys the domain |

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
| Q89 | Finding agents | Look where the terminal looks and in the usual install folders, or set by hand |
| Q90 | Not signed in | Greyed out, with the command to run |
| Q91 | Updating agents | Never done by d7code. Running sessions finish on the old version |
| Q92 | API keys | Read by the agent from the user's system, never saved by d7code |
| Q93 | Agent crashes | Restart and resume once, then Failed with the log |
| Q94 | Usage limit reached | Show the reset time and offer to continue then. Never switch accounts |
| Q95 | Internet drops | Wait and retry, then ask the user |
| Q96 | Helpers an agent starts | Shown under its step with live status |
| Q97 | MCP servers | Listed per agent, not edited |
| Q98 | Memory compaction | Marked in the conversation, with a manual button where supported |
| Q220 | Unrecognised messages after an update | Shown as a plain step, never a crash |
| Q221 | Supported versions | Each release lists the versions it was tested with |
| Q222 | Several accounts for one agent | Not before 1.0 |
| Q223, Q224 | Handover | The outgoing agent writes the summary. If it can't, d7code builds one from the to-do list, changes and last messages. Work continues in the same workspace and branch, with the sessions linked |
| Q225 | Drafting commit messages | Only when the commit box is opened |
| Q226 | Environment values per project | Yes, for anything that isn't secret |

### Projects and worktrees

| # | Topic | Decision |
|---|---|---|
| Q12 | Parallel work | Many sessions at once, each in its own worktree by default, with an option to use the project folder |
| Q28 | Folders without git | Not allowed, but offer one-click git setup |
| Q29 | Worktree location | d7code's own data folder, changeable |
| Q30 | Branches | `d7/short-title` from the latest default branch, both changeable |
| Q31 | Worktree setup | A setup script and a list of files to copy, per project. The script needs approval before its first run |
| Q32 | Archiving | Removes the worktree, keeps the branch, saves uncommitted work first |
| Q77 | Trusting a project | Asked once per project before any agent starts, listing what would run |
| Q80 | Two sessions, same file | Warn as soon as it happens and offer an agent to resolve the conflict |
| Q88 | Shared project settings | `d7code.json` in the repo. It can never loosen safety settings |
| Q99 | Adding a project | Folder picker, drag in, clone from a URL, or `d7code .` |
| Q100 | Repo with several apps | Choose a starting folder |
| Q101 | Submodules and large files | Set up automatically in new worktrees |
| Q102 | One session across several repos | Not before 1.0 |
| Q103 | Folder moved | Shown as missing, with a Locate button |
| Q104 | Removing a project | Never touches the repo. Offers to clear its worktrees |
| Q105 | Disk space | A page with worktree sizes and cleanup |
| Q106 | Working in the project folder | One session at a time, with a warning on the second |
| Q202 | Uncommitted work when a session starts | Start clean, say so, and offer one button to bring it along |
| Q203 | Branch name taken | Add a number |
| Q204 | No internet | Start from the local copy of the default branch |
| Q205 | Default branch moves ahead | Show how far behind, with an Update button |
| Q206, Q207 | Setup script fails or hangs | On failure, show the log with Run again or Start anyway. After 10 minutes, ask the user |
| Q208 | Message sent during setup | The agent waits for setup to finish |
| Q209 | Large dependency folders | Can be copied instead of reinstalled |
| Q210 | What `d7code.json` holds | Setup script, files to copy, run commands, base branch, starting folder |
| Q211 | `d7code.json` changes | The user is asked to trust it again |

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
| Q76 | After a crash or reboot | Sessions show Needs you with a Continue button. Nothing restarts by itself |
| Q107 | Titles | Made from the first message, editable |
| Q108 | Sidebar order | Needs you first, then newest, with pins |
| Q109 | Meaning of Done | The agent finished its turn. Marked new until opened |
| Q110 | Stopping | Esc ends the turn and keeps the work |
| Q111 | Queued messages | Can be edited, reordered or deleted |
| Q112 | Search | Full text across all sessions, with filters |
| Q113 | Unarchiving | Rebuilds the worktree from its branch |
| Q114 | Deleting | Separate from archiving, and shows what will be lost |
| Q115 | Saved prompts | Per project or for all |
| Q191 | When things are saved | Every message and step is written to disk before it is shown |
| Q236, Q237 | Sound and do not disturb | One quiet sound, off by default. Follows the desktop's do-not-disturb setting |
| Q238 | Several sessions finish together | One notification |

### Approvals and safety

| # | Topic | Decision |
|---|---|---|
| Q14, Q42 | Modes | Ask (default), Accept edits, Auto, Plan, Full access |
| Q43 | Remembering approvals | Once, this session, or this project. Never everywhere |
| Q44 | Full access | Worktrees only, confirmed each time, constant red marker, never the default |
| Q45 | Sandbox | The agents' own first, ours in a later stage |
| Q124 | What an approval shows | The exact command, folder and reason, or the change for edits |
| Q125 | Accidental approval | A request never takes the keyboard while the user types |
| Q126 | Saying no | With an optional note on what to do instead |
| Q127 | Risky commands | `sudo`, force push and mass delete are highlighted and have no "always allow" |
| Q128 | Waiting requests | Never expire |
| Q129 | Saved approvals | A settings page to see and remove them |
| Q130 | Record | Each session lists commands run and who allowed them |
| Q131 | Keys and passwords | Known patterns are masked in exports and logs |
| Q212 | What "allow in this project" matches | That exact command. Can be widened to a pattern like `pnpm test *` |
| Q213 | Joined commands (`a && b`) | Every part must be allowed |
| Q214 | Several requests at once | Oldest first, with no "allow all" |
| Q215 | Writing outside the workspace | Always asks, except in Full access |
| Q216 | Reading secrets such as `.env` | Asks, wherever the agent lets us step in |
| Q217 | Changing mode midway | Applies from the next action |
| Q218 | The agent's own permission rules | Still apply. d7code never edits them |
| Q219 | Approving by keyboard | Ctrl+J selects the next waiting request, then A or D |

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
| Q116 | Formatting | Markdown, coloured code, tables, maths and diagrams |
| Q117 | Web content in replies | Remote images never load by themselves. HTML shows as code |
| Q118 | The agent's to-do list | Pinned above the message box |
| Q119 | Plan mode | The plan is a document the user comments on, approves or sends back |
| Q120 | Long output | Last 20 lines, the rest on click |
| Q121 | Scrolling | Follows new output until the user scrolls up |
| Q122 | Questions from the agent | Buttons plus free text |
| Q123 | File links | Open on the right at that line |
| Q132 | Very large changes | Generated files collapsed, big files load on click |
| Q133 | Discarding changes | By block, file or everything, and undoable |
| Q134 | Images | Before and after |
| Q135 | Second opinion | "Ask another agent to review" button |
| Q136 | The user's own edits | Appear in the same view |
| Q137 | Limits of undo | Files and conversation only, stated plainly |
| Q138 | Where restore points live | Hidden git data in the project's repo, removed when the session is deleted |
| Q139 | Creating a pull request | Drafted title and description, draft option, choice of target |
| Q140 | Pull request status | Live checks and comments. "Fix this" sends them to the agent |
| Q141 | Merging | From d7code, following the repo's rules |
| Q142 | Force push | Only after confirmation, using git's safer version |
| Q143 | Signing and git hooks | The user's git settings apply, and failures are shown |
| Q144 | After merging | Offer to archive the session |
| Q145 | GitHub issues | A session can start from one |
| Q146 | Other hosts | GitLab next. Others open in the browser |
| Q198 | What a restore point covers | Every file git doesn't ignore, including new ones ([ADR 7](adr/0007-own-restore-points.md)) |
| Q199 | Going back by mistake | The current state is saved first, so it can be undone |
| Q200 | The agent's memory when going back | Goes back too, by forking its conversation at that point |
| Q201 | The user's edits when going back | Listed first, because they would be reverted too |
| Q239 | What gets committed | Everything by default, or chosen files and blocks |
| Q240 | An agent commits by itself | Treated like any other command, and shown in the session |
| Q241 | Pull request comments | The user picks which ones the agent sees. It never replies by itself |
| Q242 | Failing checks | Fixed only when the user clicks |
| Q243 | `gh` not installed | Commit and push still work. The pull request opens in the browser |
| Q244 | Committing to the default branch | Warn first |
| Q245 | Refreshing pull request status | Every minute while on screen |

### Files, window and look

| # | Topic | Decision |
|---|---|---|
| Q54 | Editing | A small built-in editor, plus "open in my editor" |
| Q55 | Terminal | Tabs per workspace with the user's shell. Agents see only attached output |
| Q56 | Layout | Sessions left, conversation centre, changes, files and terminal right |
| Q57 | Keyboard | Everything reachable, Ctrl+K menu, editable shortcuts |
| Q58 | Look | Our own style, following system light or dark |
| Q86, Q87 | Choosing the look | No mock-ups: settled in text. Compact, quiet and mostly grey, with colour only for status |
| Q147 | Run buttons | Named commands per project, such as tests |
| Q148 | Port clashes | Each workspace gets its own range of ports |
| Q149 | Terminals after closing the window | Keep running, like agents |
| Q150 | File list | Marks changed files, hides ignored ones |
| Q151 | Built-in editor | Colouring, find and save. No autocomplete |
| Q152 | User and agent edit one file | Warn before overwriting |
| Q153 | First start | Find agents, add a project, start a session. No tour |
| Q154 | Several windows | Any session can have its own |
| Q155 | Small and tiled windows | Usable down to 480 pixels wide |
| Q156 | Home screen | The inbox plus a new-session box |
| Q157 | Themes | Light, dark and high contrast. Custom ones later |
| Q158 | Status display | Icon and word as well as colour |
| Q159 | System-wide shortcut | Where the desktop allows, otherwise `d7code --toggle` |
| Q160 | Settings | A page and a text file. The user's own override the project's |
| Q227 | Where approvals appear | Pinned above the message box, always visible |
| Q228 | Status colours | Amber Needs you, blue Working, green Done, red Failed and Full access |
| Q229 | Size | One compact layout with a text size setting |
| Q230 | Fonts | One for text and one for code, both included. The code font can be changed |
| Q231 | Sidebar grouping | By state, with a switch to group by project |
| Q232 | Returning to a session | A line marks what is new since the last look |
| Q233 | Panels | Remember their size and whether they were open |
| Q234 | Main shortcuts | Ctrl+K menu, Ctrl+N new, Ctrl+J next waiting, Ctrl+F find, Ctrl+\` terminal, Ctrl+, settings |
| Q235 | Keys inside the terminal | Normal keys go to the shell. d7code uses Ctrl+Shift there |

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
| Q75 | Background process | Agents run in a separate background program that survives a crash or update of the window ([ADR 6](adr/0006-separate-background-process.md)). Prototype early |
| Q78 | Ubuntu | Recommend the deb. The AppImage warns when its window protection is off |
| Q79 | Package updates | Our own package source for deb and rpm. Arch uses its user repository. The AppImage updates itself |
| Q161 | GNOME without a tray | A notification says agents are still running. Relaunching reopens the window |
| Q162, Q163 | Keep awake, start at login | Both optional, off by default |
| Q164 | Graphics problems | `d7code --safe-mode`, offered after a graphics crash |
| Q165 | Runaway commands | Limit each session's memory so one can't freeze the computer |
| Q166 | Window to background process | A private connection only the user's account can reach |
| Q167 | Original agent messages | Kept, so old sessions improve as the app does |
| Q168 | Database upgrades | Automatic backup first |
| Q169 | Plugins | Not before 1.0 |
| Q170 | What d7code contacts itself | Only the update check, which can be turned off |
| Q171 | Logs | Kept 7 days, without conversation content |
| Q172 | Sharing diagnostics | Private details removed, with a preview first |
| Q173 | Window security | Cut off from the system. Web links open in the browser |
| Q174 | `d7code://` links | Can fill in a message but never send or run anything |
| Q175 | Third-party code | Few packages, locked versions, a week's wait on new releases |
| Q177 | Agents changing | A nightly test against their newest versions |
| Q178 | Slowdowns | Tests reject a change that makes the app over 10% slower |
| Q179, Q180 | Before each stable release | Orca screen reader check, and a test on every promised system |
| Q186, Q188 | The engine | The background process is called the engine. One per user account, and nightly has its own |
| Q187 | When the engine runs | Starts with the app. Stops 10 minutes after the last window, agent and terminal are gone |
| Q189 | Engine after an update | Finishes what is running, then restarts as the new version |
| Q190 | Engine crash | The window restarts it. Sessions show Needs you with Continue |
| Q192, Q193 | Where data goes | Data, settings and logs each in their standard Linux folder. Large output and images are files beside the database |
| Q194, Q195 | Backups | Daily, keeping seven. A damaged database is found at start, with an offer to restore |
| Q196 | Moving to another computer | Export and import one file. No syncing |
| Q246 | Oldest supported systems | Ubuntu 24.04, Debian 13, the two newest Fedora versions, current Arch |
| Q247, Q248 | Download and hosting | Under 150 MB. The package source's host is chosen in stage 4, as cheap as possible |
| Q249 | Uninstalling | Leaves the user's data. The app has "Delete all data" |
| Q256 | Size of a build ticket | Fits one agent session, with a test that proves it works |
| Q257 | Instructions for agents building d7code | `AGENTS.md`, with `CLAUDE.md` pointing to it |
| Q258, Q259 | Code changes | Through pull requests with passing checks, even the owner's. Every bug fix gets a test. No coverage target |

### Release

| # | Topic | Decision |
|---|---|---|
| Q70 | Versions and updates | Stable and nightly, public from the first usable build. Updates wait for a click and never interrupt an agent |
| Q71 | Contributions | Bug reports from day one. Code only for agreed issues until 1.0 |
| Q72 | Build order | (0) risk tests, (1) one Claude session end to end, (2) other agents and parallel worktrees, (3) review and pull requests, (4) polish and packaging, (5) extras |
| Q73 | Who builds | The owner alone, with AI agents writing most of the code |
| Q74 | Saving the plan | Pushed after each round |
| Q176 | Proof a download is genuine | Signed, with build records from GitHub |
| Q181 | Nightly version | Separate data, so it can run beside stable |
| Q182, Q183 | Support and going back | Latest stable only. Old downloads stay available, plus the database backup |
| Q184 | Docs | Written in the repo, published to the website |
| Q185 | Community files | Contributing guide, conduct rules, issue forms, private security reports |
| Q250 | Voice input | Processed on the user's computer |
| Q251 | Built-in browser | Shows the local site. The agent sees it only if allowed |
| Q252 | Scheduled tasks | Run only while the computer is on. A missed one runs once |
| Q253 | Racing agents | Two or three, each in its own worktree. Keep one, archive the rest |
| Q254 | Stage 0 | Small tests of the three riskiest parts: the engine outliving its window, controlling all three agents, and going back together with the agent's memory |
| Q255 | Stage 1 is finished when | The owner can add a project, run a Claude session, approve a command, see the changes, commit, close the window and come back to it |
| Q260 | Public announcement | After stage 3 |
| Q261 | README note | "Not affiliated with Anthropic, OpenAI or Google" |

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
- **Codex sign-in, unresolved**: OpenAI says local or open-source apps that already use the Codex login through app-server may continue, but recommends its newer "Sign in with ChatGPT", where the app itself holds the user's token. The Codex login "has never been permitted for commercial or hosted services". ([Docs](https://developers.openai.com/codex/app-server))
- **Going back with the agent's memory** is documented for all three: each can fork a saved conversation from an earlier point.
- **Claude doesn't ask before reading files inside the project**. Checking those reads needs a separate hook. ([Docs](https://code.claude.com/docs/en/agent-sdk/permissions))

## Areas to close

Every area has its main decisions. All 24 stay open until their details are settled.

Product · Agents · Projects and worktrees · Sessions · Message box · Conversation view · Attention · Approvals and safety · Reviewing and undo · Git and pull requests · Terminal, files and editor · Window and keyboard · Visual design · Settings · Linux integration and packaging · Architecture · Data and privacy · Security · Performance · Testing, accessibility and languages · Releases and updates · Docs, website and community · Legal · Build stages
