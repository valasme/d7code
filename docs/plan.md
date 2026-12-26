# d7code plan

**Historical answers only.** The [current spec](spec/README.md) supersedes these rounds, including the original version schedule, approval assumptions and recovery design. See the [review resolutions](review/resolutions.md).

The original nineteen rounds are preserved below. Older acceptance does not override later decisions. The product stays `v0.1.0` until the owner explicitly changes it.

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
| Q20, Q619 | Name | d7code, final. The owner is buying used7code.com |
| Q21 | Never | Be its own AI agent, require an account, resell AI usage, or host users' code. Remote machines and phones are "maybe later" |
| Q81 | Finishing without GitHub | Merge into the main branch locally, as an equal option to a pull request |
| Q82 | Claude SDK license | Accept shipping Anthropic's proprietary SDK inside an MIT app. Say so in the README and include it in the letter to Anthropic |
| Q83 | When it is 1.0 | Stages 1 to 4 done, no known bug that can lose work, a month of daily use by the owner, and a full week without opening an agent in a terminal (Q1170) |
| Q84, Q263 | Donations | GitHub Sponsors, nothing locked behind them, but not before OpenAI confirms it doesn't make d7code commercial |
| Q85 | Website | One page plus the docs at the first public build. At used7code.com |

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
| Q90 | Not signed in | Greyed out, with a "Sign in" button that opens the agent's own sign-in in a terminal (Q843) |
| Q91 | Updating agents | Only when the user clicks Update (Q849), never by itself. Running sessions finish on the old version |
| Q92 | API keys | Read by the agent from the user's system, never saved by d7code |
| Q93 | Agent crashes | Restart and resume once, then Failed with the log |
| Q94 | Usage limit reached | Show the reset time and offer to wait or hand over. Waiting continues by itself at the reset time (Q1352). Never switch accounts |
| Q95 | Internet drops | Wait and retry, then ask the user |
| Q96 | Helpers an agent starts | Shown under its step with live status |
| Q97 | MCP servers | Listed per agent. Adding and editing for all agents arrives in stage 4 (Q845) |
| Q98 | Memory compaction | Marked in the conversation, with a manual button where supported |
| Q220 | Unrecognised messages after an update | Shown as a plain step, never a crash |
| Q221 | Supported versions | Each release lists the versions it was tested with |
| Q222 | Several accounts for one agent | Not before 1.0 |
| Q223, Q224 | Handover | The outgoing agent writes the summary. If it can't, d7code builds one from the to-do list, changes and last messages. Work continues in the same workspace and branch, with the sessions linked |
| Q225 | Drafting commit messages | Only when the commit box is opened |
| Q226 | Environment values per project | Yes, for anything that isn't secret |
| Q262 | Codex sign-in | The normal Codex login. Ask OpenAI in writing whether that is fine for a new app, and add "Sign in with ChatGPT" only if they require it ([ADR 9](adr/0009-codex-login.md)) |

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
| Q210 | What `d7code.json` holds | Setup script, files to copy, run commands, base branch, starting folder. The file in the branch a session starts from counts (Q1268) |
| Q211 | `d7code.json` changes | The user is asked to trust it again |

### Sessions and attention

| # | Topic | Decision |
|---|---|---|
| Q34 | States | Working, Needs you, Done, Failed, Archived. A short note beside the state says why (Q980) |
| Q35 | Messages while working | Enter redirects now, Ctrl+Enter queues |
| Q36 | Closing the window | Agents keep running in the background with a tray icon. Quitting fully warns first |
| Q37 | Terminal sessions | Can be continued where the agent allows it |
| Q38 | Fork and handover | Both, with an editable handover summary |
| Q39 | Limit | None, but warn when memory runs low |
| Q40 | Inbox | All waiting sessions, longest wait first, one key to the next |
| Q41 | Notifications | When a session needs you, finishes or fails while you look elsewhere. No approving from a notification |
| Q76 | After a crash or reboot | Sessions show Needs you with a Continue button. Nothing restarts by itself |
| Q107 | Titles | The first line of the first message, cut at 60 characters, editable. No AI (Q1256) |
| Q108 | Sidebar order | Needs you first, then newest, with pins |
| Q109 | Meaning of Done | The agent finished its turn. Marked new until opened |
| Q110 | Stopping | Esc ends the turn and keeps the work. Ctrl+. always works too (Q972) |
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
| Q127 | Risky commands | Highlighted, with no "always allow". Exact list in Q1221 to Q1225 |
| Q128 | Waiting requests | Never expire |
| Q129 | Saved approvals | A settings page to see and remove them |
| Q130 | Record | Each session lists commands run and who allowed them |
| Q131 | Keys and passwords | Masked in exports and logs. Exact list in Q1232 |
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
| Q200 | The agent's memory when going back | Goes back too: Claude and Codex fork at that point, Antigravity uses the copy made before that turn (Q1364) |
| Q201 | The user's edits when going back | Listed first, because they would be reverted too |
| Q239 | What gets committed | Everything by default, or chosen files and blocks |
| Q240 | An agent commits by itself | Treated like any other command, and shown in the session |
| Q241 | Pull request comments | The user picks which ones the agent sees. It never replies by itself |
| Q242 | Failing checks | Fixed only when the user clicks |
| Q243 | `gh` not installed | Commit and push still work. The pull request opens in the browser |
| Q244 | Committing to the default branch | Warn first |
| Q245 | Refreshing pull request status | Every minute while on screen, and every 2 minutes in the background while GitHub checks are running (Q976) |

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
| Q66 | Testing | The real agents against a fake AI server, imitation agents for failures, and checks with real AI before releases ([ADR 10](adr/0010-real-agents-fake-ai.md)) |
| Q67, Q68 | Access and language | WCAG AA. English only, ready for translation |
| Q69 | Speed targets | Ready in 1 second if opened recently and 2 after a restart (Q1099), no typing lag with 10 sessions running, smooth at 10,000 messages |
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
| Q170 | What d7code contacts itself | The update check, which can be turned off. skills.sh only while the Skills page is in use, and the voice model only when it is downloaded (Q977) |
| Q171 | Logs | Kept 7 days, without conversation content |
| Q172 | Sharing diagnostics | Private details removed, with a preview first |
| Q173 | Window security | Cut off from the system. Web links open in the browser |
| Q174 | `d7code://` links | Can fill in a message but never send or run anything |
| Q175 | Third-party code | Few packages, locked versions, a week's wait on new releases |
| Q177 | Agents changing | A nightly test against their newest versions |
| Q178 | Slowdowns | Tests reject a change that makes the app over 10% slower, measured side by side with the old version on the same machine (Q1101) |
| Q179, Q180 | Before each stable release | Orca screen reader check, and a test on every promised system |
| Q186, Q188 | The engine | The background process is called the engine. One per user account, and nightly has its own |
| Q187 | When the engine runs | Starts with the app. Stops 10 minutes after the last window, agent and terminal are gone |
| Q189 | Engine after an update | Finishes what is running, then restarts as the new version |
| Q190 | Engine crash | The window restarts it. Sessions show Needs you with Continue |
| Q192, Q193 | Where data goes | Data, settings and logs each in their standard Linux folder. Large output and images are files beside the database |
| Q194, Q195 | Backups | Daily, keeping seven. A quick check at every start and a full one weekly find a damaged database (Q1103), with an offer to restore |
| Q196 | Moving to another computer | Export and import one file. No syncing |
| Q246 | Oldest supported systems | Ubuntu 24.04, Debian 13, the two newest Fedora versions, current Arch |
| Q247, Q248 | Download and hosting | Under 150 MB. The package source's host is chosen in stage 4, as cheap as possible |
| Q249 | Uninstalling | Leaves the user's data. The app has "Delete all data" |
| Q256 | Size of a build ticket | Fits one agent session, with a test that proves it works |
| Q257 | Instructions for agents building d7code | `AGENTS.md`, with `CLAUDE.md` pointing to it |
| Q258, Q259 | Code changes | Through pull requests with passing checks, even the owner's. Every bug fix gets a test. No coverage target |

### Window and engine

| # | Topic | Decision |
|---|---|---|
| Q265 | Connection | A local socket only your user account can open |
| Q266 | Message format | JSON, defined once and checked on arrival by both sides |
| Q267 | A window reconnects | Every event is numbered, so it asks only for what it missed |
| Q268 | Several windows open | All show the same state. An approval can be answered only once |
| Q269 | Streaming text | Sent in small batches, not word by word |
| Q270 | A slow or frozen window | The engine never waits for it |
| Q271 | Versions don't match | The window explains and offers to restart the engine |
| Q272 | `d7code` command | Open a project, start a session, list sessions, print status as JSON |
| Q273 | Approving from the command line | Not possible, so scripts can't approve things |

### Running agents

| # | Topic | Decision |
|---|---|---|
| Q264 | What the engine runs on | The runtime inside Electron. Stage 0 tests it |
| Q274 | Processes | One per session, so a crash affects only that session. Kept even though Codex and Antigravity can share one ([ADR 12](adr/0012-one-process-per-session.md)) |
| Q275 | Idle agents | Closed after 3 minutes (Q1095) and woken when you start typing (Q1096) |
| Q276 | Stopping one | Ask politely, wait 5 seconds, then force it and everything it started |
| Q277 | No output for 10 minutes | Show "quiet for 10 minutes". Never stop it automatically |
| Q278 | Finding your tools | Read your login shell's settings once at start, with a refresh button |
| Q279 | Environment | Same as in your terminal |
| Q280 | After the computer sleeps | Check every agent and reconnect |
| Q281 | Proxy settings | Taken from your system |
| Q282 | Running as root | d7code refuses to start |

### Common format for all agents

| # | Topic | Decision |
|---|---|---|
| Q283 | Parts of a turn | Message, thinking, step, command, file change, question, approval, plan, to-do list, notice, helper agent |
| Q284 | Differences between agents | Each reports what it can do. The interface never checks an agent's name |
| Q285 | Adding a fourth agent | One new package plus recordings, with no interface changes |
| Q286 | Which files changed | Git decides, not the agent's own claim |
| Q287 | Ask mode for Codex | Read-only sandbox, asking before anything else |
| Q288 | Accept edits for Codex | Can write inside the workspace, asks for the rest |
| Q289 | Reading `.env` with Claude | d7code adds its own check, because Claude doesn't ask before reading project files |
| Q290 | Antigravity's protocol version | Version 1 now, version 2 once Google ships it |
| Q291 | Hidden instructions to agents | None. Anything d7code adds is shown in settings |
| Q292 | Extra tools given to agents | None before stage 5 |
| Q293 | How we identify ourselves | As "d7code" to every agent |
| Q294 | The agent's own data sharing | Your existing choice stays untouched |

### Saved data

| # | Topic | Decision |
|---|---|---|
| Q295 | Main records | Projects, workspaces, sessions, turns, events, approvals, restore points |
| Q296 | Source of truth | The list of events. Everything else can be rebuilt from it ([ADR 8](adr/0008-events-are-the-record.md)) |
| Q297 | Search covers | Titles, messages, commands and file names, not command output |
| Q298 | Old output | Compressed after 30 days |
| Q299 | Size | Warn at 5 GB, never delete automatically |
| Q300 | Encryption | None of our own. Files are readable only by you |
| Q301 | Secrets | d7code stores none |
| Q302 | Broken settings file | Keep the last good settings and show the faulty line |
| Q303 | Upgrading | Works from any older version directly |
| Q304 | Opening newer data in an older version | Refuse, and point to the right backup |
| Q305 | Export format | A zip of JSON and Markdown, documented |
| Q306 | Deleting a session | Ask whether to delete the agent's own copy too |
| Q307 | Terminal sessions | Listed at once, copied in only when opened |

### Git details

| # | Topic | Decision |
|---|---|---|
| Q308 | Git itself | Your installed `git`, version 2.43 or newer |
| Q309 | Making a restore point | Never touches your staged files, stash or branches |
| Q310 | Pushing restore points | Never happens |
| Q311 | Untracked files over 50 MB | Skipped, and it says so |
| Q312 | Slow restore points | Over 5 seconds, warn and offer to exclude large folders |
| Q313 | Git is busy or locked | Retry for 10 seconds, then explain |
| Q314 | Update button | Merge by default, rebase as an option |
| Q315 | Merging locally | One combined commit by default, with the other methods offered |
| Q316 | Merged branches | Offer to delete them |
| Q317 | Binary files | Shown as "binary file changed", with a preview for images |
| Q318 | A file that looks like a key | Warn before committing it |

### Terminal and file details

| # | Topic | Decision |
|---|---|---|
| Q319 | Terminal parts | xterm.js and node-pty, the widely used ones |
| Q320 | Terminal history | 10,000 lines |
| Q321 | After an engine restart | Output is kept, the program isn't, and it says "ended" |
| Q322 | Pasting several lines | Ask first |
| Q323 | Links and file paths | Clickable |
| Q324 | Ports | Ten per workspace, given to your scripts as `D7_PORT` |
| Q325 | Too many files to watch | Check on demand instead, and show how to raise the Linux limit |
| Q326 | Editor part | CodeMirror |
| Q327 | Large files | Editable up to 5 MB, view-only above that |
| Q328 | "Open in my editor" | Finds installed editors, or uses your `$EDITOR` |
| Q329 | Middle-click paste | Works as Linux users expect |

### Interface rules

| # | Topic | Decision |
|---|---|---|
| Q330 | Styling | shadcn/ui on Base UI with Tailwind (Q1218, [ADR 11](adr/0011-shadcn-ui.md)) |
| Q331 | Long conversations | Only the visible part is drawn |
| Q332 | Icons | One open-source set, bundled |
| Q333 | Zoom | 80% to 200% |
| Q334 | Dates and numbers | Follow your system |
| Q335 | Error messages | What happened, why, and what to do, with a "copy details" button |
| Q336 | Destructive actions | Undo where possible, otherwise a warning naming what is lost |
| Q337 | Loading | Show saved data at once, never a blank screen |
| Q338 | Empty screens | Say what to do next |
| Q339 | Right-click menus | The same actions as Ctrl+K |
| Q340 | Bare window managers | Work without missing desktop features, and say once what's missing |

### When things go wrong

| # | Topic | Decision |
|---|---|---|
| Q341 | Disk full | Pause agents before anything is lost, and say what to free up |
| Q342 | Worktree deleted outside d7code | Rebuild it from its branch and last restore point |
| Q343 | Branch renamed or deleted outside | Notice and ask |
| Q344 | Project's drive disconnected | Pause its sessions |
| Q345 | Agent uninstalled | Needs you, with an Install button (Q843) |
| Q346 | Sign-in expires midway | Pause, show the command, then continue |
| Q347 | The agent lost its own history | Start a new one from d7code's copy |
| Q348 | Same data opened twice | The second copy refuses |
| Q349 | Killed for using too much memory | Failed, with that reason |
| Q350 | A command waits for a password | Say so and offer to run it in the terminal |

### Security

| # | Topic | Decision |
|---|---|---|
| Q351 | Threat list | Written into the repo before stage 2 |
| Q352 | Web or repo text that tricks an agent | Can't be fully prevented. Approvals are the defence, with a warning in Auto and Full access |
| Q353 | Other programs on your computer | Yours are trusted. Other users' are locked out |
| Q354 | Hidden characters in a command | Made visible in the approval |
| Q355 | Long commands | Never shortened in an approval |
| Q356 | Terminal tricks in agent output | Removed before showing |
| Q357 | Links | Only web links open, with the full address shown first |
| Q358 | Tampered updates | Signature checked before installing |
| Q359 | Packages that run code when installed | Blocked unless approved |
| Q360 | Electron security fixes | Released within a week |
| Q361 | Security reports | Acknowledged within 7 days |

### Speed

| # | Topic | Decision |
|---|---|---|
| Q362 | Memory | Under 500 MB for d7code itself with one session open, then at most 50 MB for each extra one. Agents not counted (Q978) |
| Q363 | Idle processor use | Under 1% |
| Q364 | Opening a session | Under 0.1 seconds (Q1106) |
| Q365 | Showing agent text | Within 0.1 seconds of receiving it |
| Q366 | Search | Under 0.3 seconds across 10,000 sessions |
| Q367 | A 5,000-line change | First lines in 0.1 seconds, whatever the size (Q1111) |
| Q368 | Reference computer | A 4-core laptop with 8 GB of memory |

### Testing

| # | Topic | Decision |
|---|---|---|
| Q369 | Tools | Vitest for code, Playwright for the whole app |
| Q370 | Recorder | Built in stage 0, and removes personal details |
| Q371 | Crash tests | Kill the engine at random moments and check nothing saved is lost |
| Q372 | Failure cases | Every one listed above gets a fake-agent test |
| Q373 | Desktops | Nightly on GNOME and KDE, all of them before a stable release |
| Q374 | Time limit | Checks on a change finish within 10 minutes |
| Q375 | Unreliable tests | Fixed or removed within a week |
| Q376 | Real agents | A 20-step checklist by hand, on all three, before each stable release |

### Working on the code

| # | Topic | Decision |
|---|---|---|
| Q377 | Packages in the repo | App, engine, interface, protocol, git, command line, and one per agent |
| Q378 | Package manager | pnpm |
| Q379 | Automatic checks | Types, style, tests and licenses on every change |
| Q380 | Build tickets | GitHub Issues once building starts |
| Q381 | Main branch | Always releasable |
| Q382 | Review | A second AI agent reviews each change before you do |
| Q383 | Docs | Updated in the same change as the feature |
| Q384 | When the plan changes | Edit the plan in the same change, with a decision record if it's a big one |
| Q385 | Dates | None promised. We work stage by stage |

### Clarified answers

| # | Topic | Decision |
|---|---|---|
| Q386 | A second session in the project folder (Q106) | Warn, and start it only if you confirm |
| Q387 | Waiting for a usage limit or the internet (Q94, Q95) | Stays Working and shows "Waiting until 18:40" |
| Q388 | Full access "confirmed each time" (Q44) | Once per session, and again if you switch back to it |
| Q389 | The A key on risky commands (Q219) | Needs a second press |
| Q390 | Between an app update and the engine restart (Q189, Q271) | A new window must work with the previous version's engine |
| Q391 | Which setting wins (Q88, Q160) | Yours for that project, yours in general, the shared `d7code.json`, then our defaults |

### First start

| # | Topic | Decision |
|---|---|---|
| Q392 | First screen | The three agents, each marked ready, not signed in or not installed |
| Q393 | No agent ready | Show Install and Sign in buttons (Q843), and check again by itself |
| Q394 | Second screen | Add a project |
| Q395 | Skipping | Every step can be skipped |
| Q396 | Example project | None |

### Window frame

| # | Topic | Decision |
|---|---|---|
| Q397 | Title bar | Our own slim bar with your desktop's window buttons, or the system's title bar as a setting |
| Q398 | Top bar shows | Session title, project, branch, number waiting, Ctrl+K button |
| Q399 | Status bar at the bottom | None |
| Q400 | Name in the taskbar | Session title, then d7code |
| Q401 | Hiding the sidebar | Ctrl+B |

### Sidebar

| # | Topic | Decision |
|---|---|---|
| Q402 | Each row shows | Status, title, agent, project, and waiting time or "New" |
| Q403 | Renaming | F2 or double-click |
| Q404 | Several at once | Select with Shift or Ctrl, then archive or delete together |
| Q405 | Own order | No, only pins |
| Q406 | Archived sessions | On their own screen, with search |

### New session box

| # | Topic | Decision |
|---|---|---|
| Q407 | Always visible | Message, project, agent |
| Q408 | Under "Options" | Model, thinking level, mode, workspace, base branch |
| Q409 | Starts with | Your last project and agent |
| Q410 | Several in a row | "Start and write another" |
| Q411 | From a GitHub issue | Paste a link or pick from a list. The text becomes an editable message |

### Conversation

| # | Topic | Decision |
|---|---|---|
| Q412 | Header of each turn | Your message, the time, and the restore point |
| Q413 | Similar steps in a row | Folded into one, such as "Read 12 files" |
| Q414 | Running command | Shows its latest line live |
| Q415 | End of a turn | Files changed, time taken, and cost if known |
| Q416 | Changing a message you sent | Goes back to that point with the text ready to edit |
| Q417 | Copying | One message, one turn, or everything as Markdown |
| Q418 | Finding text | Ctrl+F |
| Q419 | Jumping between your messages | Alt+Up and Alt+Down |

### Message box

| # | Topic | Decision |
|---|---|---|
| Q420 | Size | Grows to 10 lines, then scrolls |
| Q421 | New line | Shift+Enter, with a setting to swap it with Enter |
| Q422 | Controls | Attach, mode, model, thinking level, send or stop |
| Q423 | `@` finds | Files, folders, other sessions and terminal output |
| Q424 | `/` finds | The agent's commands and your saved prompts, labelled by source |
| Q425 | Long pasted text | Over 50 lines becomes an attachment |
| Q426 | Spell check | On, in your system's language |
| Q427 | Agent's memory | A small ring shows how full it is, with details on click |

### Approvals, questions and plans

| # | Topic | Decision |
|---|---|---|
| Q428 | Order on screen | What, why, where, then the buttons |
| Q429 | Buttons | Allow once, Allow for this session, Allow in this project, Don't allow |
| Q430 | File edits | You see the change before it's made |
| Q431 | Several questions | One at a time |
| Q432 | Approving a plan | Choose which mode it continues in |

### Changes panel

| # | Topic | Decision |
|---|---|---|
| Q433 | Order of files | By folder, with a switch to a flat list |
| Q434 | Default view | Combined, or side by side when there's room |
| Q435 | Unchanged lines around a change | Three, and more on click |
| Q436 | Space-only changes | Can be hidden |
| Q437 | Long lines | Scroll, with a switch to wrap |
| Q438 | Unsent comments | Kept, even after a restart |
| Q439 | Agent changes a line you commented on | The comment stays, marked "outdated" |
| Q440 | A ticked-off file changes again | Unticked by itself |
| Q441 | Commit box | Message, what's included, "Commit" and "Commit and push" |

### Pull request panel

| # | Topic | Decision |
|---|---|---|
| Q442 | Shows | Status, checks, reviews and comments |
| Q443 | Merge button | Turned off with the reason, until GitHub allows it |
| Q444 | Failing check | The last 50 log lines and a Fix button |
| Q445 | New commits | "Push 2 commits" button |

### Files and terminal panels

| # | Topic | Decision |
|---|---|---|
| Q446 | Finding a file | Ctrl+P |
| Q447 | Files you delete | Go to the system trash |
| Q448 | Previews | Markdown and images |
| Q449 | Terminal layout | Tabs, no splits |
| Q450 | Panel position | Right or bottom |
| Q451 | Run buttons | Above the terminal, each with Stop |

### Home, search and projects

| # | Topic | Decision |
|---|---|---|
| Q452 | Home shows | Waiting, finished but unread, and the new-session box |
| Q453 | Nothing waiting | Says so, and lists what's working |
| Q454 | Search results | Grouped by session, with the matching line |
| Q455 | Project page | Sessions, workspaces, settings, trust and disk space |

### Settings screens

| # | Topic | Decision |
|---|---|---|
| Q456 | Pages | General, Agents, Projects, Approvals, Appearance, Keyboard, Notifications, Git, Terminal, Data, Updates, About |
| Q457 | Finding a setting | Search box |
| Q458 | Changed settings | Marked, with a reset button |
| Q459 | Agents page | Location, version, sign-in, default model and mode |
| Q460 | Appearance | Theme, text size, code font, zoom, less motion |
| Q461 | Keyboard | Every shortcut, with conflict warnings |
| Q462 | About | Version, licenses, links and "Copy diagnostics" |

### Tray, quitting and notifications

| # | Topic | Decision |
|---|---|---|
| Q463 | Tray icon | Changes when something waits |
| Q464 | Tray menu | Open, waiting sessions, New session, Quit |
| Q465 | Quitting while agents work | Names them, and offers Stop and quit, Keep running, or Cancel |
| Q466 | Notification text | Session title and status only, since others may see your screen |
| Q467 | Clicking a notification | Opens that session |

### Updates

| # | Topic | Decision |
|---|---|---|
| Q468 | How you're told | A small note in the sidebar, never a pop-up |
| Q469 | Release notes | Shown once after updating |
| Q470 | deb and rpm users | Told to update through their system |

### Wording

| # | Topic | Decision |
|---|---|---|
| Q471 | Tone | Short and plain, no jokes in errors |
| Q472 | What we call agents | By name, never "the AI" |
| Q473 | Claude's name | "Claude", since Anthropic doesn't allow "Claude Code" |

### Extra: voice

| # | Topic | Decision |
|---|---|---|
| Q474 | Talking | Hold a key or button |
| Q475 | Speech model | Downloaded only after you agree, with its size shown |
| Q476 | Result | Goes into the message box and is never sent by itself |

### Extra: built-in browser

| # | Topic | Decision |
|---|---|---|
| Q477 | Opens | Your local site, found from the running port |
| Q478 | Pointing at things | Click part of the page to attach it to your message |
| Q479 | Agent control | Off, and allowed per session. Asks again for sites that aren't local |
| Q480 | Logins | Separate for each project, not shared with your own browser |

### Extra: scheduled tasks

| # | Topic | Decision |
|---|---|---|
| Q481 | Setting one up | Message, project, agent, mode and time |
| Q482 | Needs approval while you're away | Waits in the inbox |
| Q483 | Previous run still going | Skip this one |
| Q484 | Stopping them all | One switch |

### Extra: racing agents

| # | Topic | Decision |
|---|---|---|
| Q485 | Comparing | Changes, test results, time and cost side by side |
| Q486 | Choosing | "Keep this one" archives the others, and can be undone |

### Extra: our own sandbox

| # | Topic | Decision |
|---|---|---|
| Q487 | What it limits | Writing outside the workspace, and network access |
| Q488 | Built on | Bubblewrap, a standard Linux tool |
| Q489 | Default | On for Auto and Full access once it's proven |

### Stage 0: risk tests

| # | Topic | Decision |
|---|---|---|
| Q490 | Engine test | Start an agent from the AppImage, close the app, and check the agent keeps working |
| Q491 | Agent test | On all three: start, approve, refuse, redirect, stop, resume and fork |
| Q492 | Going-back test | Files and the agent's memory return together, on all three |
| Q493 | Ubuntu test | The deb runs with window protection on |
| Q494 | If one fails | Follow the backup plan in Q1258 to Q1261, or stop and change the plan if there is none |
| Q495 | What we keep | The findings and the recordings. The test code is thrown away |

### What each stage contains

| # | Topic | Decision |
|---|---|---|
| Q496 | Stage 1 | Antigravity, one session at a time, engine, worktree, conversation, approvals, restore points, changes, commit |
| Q497 | Stage 2 | Claude, Codex, parallel sessions, inbox, notifications, tray, setup scripts, forks, handover |
| Q498 | Stage 3 | Line comments, pull requests, terminal, run buttons, editor, search |
| Q499 | Stage 4 | All packages, every settings page, accessibility, docs, website. Ends with 1.0 |
| Q500 | Stage 5 | Voice, browser, scheduled tasks, racing agents, our own sandbox |
| Q501 | Public downloads | From the end of stage 1, without announcing it |

### Vendor letters

| # | Topic | Decision |
|---|---|---|
| Q502 | To Anthropic | Subscriptions through its SDK, shipping the SDK, and using the name Claude |
| Q503 | To OpenAI | The Codex login in a new open-source app, and donations |
| Q504 | To Google | None needed, since its terms already allow this |
| Q505 | When | At the start of stage 1, because answers can take weeks |
| Q506 | Anthropic says no to subscriptions | Claude works with API keys only, and the app says so clearly |
| Q507 | OpenAI says no to the Codex login | Add "Sign in with ChatGPT" |
| Q508 | No answer | Release by following their published rules, and say so in the README |

### README, website and docs

| # | Topic | Decision |
|---|---|---|
| Q511 | README | What it does, one screenshot, install steps, privacy, license |
| Q512 | Website | One page with downloads and docs, and no tracking |
| Q513 | Docs at 1.0 | Install, first session, modes, reviewing, `d7code.json`, shortcuts, troubleshooting |
| Q514 | Comparing with rivals | Not on the website |
| Q515 | Help for users | GitHub Issues and Discussions, no chat server at first |

### Releasing

| # | Topic | Decision |
|---|---|---|
| Q516 | How often | When ready, at most weekly |
| Q517 | Steps | One command builds and signs everything as a draft. You press publish |
| Q518 | Signing key for our package source | Stored in GitHub's secrets, with an offline backup you keep |
| Q519 | A bad release | Withdraw it and publish a fix as a new version |

### The owner's setup

| # | Topic | Decision |
|---|---|---|
| Q520 | Daily system | Arch Linux with KDE, Hyprland and GNOME. Built and tried there first |
| Q521 | Agent accounts | None. Everything must be testable without a subscription, which we [showed is possible](research/testing-without-accounts.md) |
| Q579, Q580 | Accounts for real-AI checks | Open. The owner isn't sure, and nothing in the plan waits for it |
| Q509, Q510, Q577, Q620 | Legal checks | Dropped. This is a personal, free, open-source project |
| Q522 | Technical choices | Delegated. Electron and TypeScript confirmed. Build tickets explain everything in full |

### Gaps fixed: security

| # | Topic | Decision |
|---|---|---|
| Q523 | An agent talks to the engine and approves itself, since it runs as you | Only windows opened by d7code can approve, and anything started by an agent is refused. Full protection needs the stage 5 sandbox, and the docs say so |
| Q524 | An agent runs the `d7code` command | It can't start sessions in Auto or Full access |
| Q525 | An agent edits d7code's settings file | Safety settings can only be loosened inside the app |
| Q526 | An agent edits files that run things or change rules (git hooks, agent settings, `d7code.json`, build pipelines) | Always asks, in every mode except Full access |
| Q527 | A trusted project later gains new hooks or MCP servers | Ask for trust again, showing what's new |
| Q528 | `d7code.json` asks to copy files from outside the project | Refused |
| Q529 | A pattern like `pnpm test *` hides a second command | Patterns never match commands containing `$( )`, redirects or line breaks |
| Q530 | Risky commands in Auto mode | Still ask, wherever the agent lets us step in |
| Q531 | Diagrams drawn from agent text | Drawn in an isolated frame |

### Gaps fixed: losing work

| # | Topic | Decision |
|---|---|---|
| Q532 | Archiving deletes changed files that git ignores, such as `.env` or a local database | List them first and offer to keep them |
| Q533 | Seven daily backups of up to 5 GB | Back up the database only, not large output files |
| Q534 | Turns removed by going back | Kept with the session and can be brought back any time |
| Q535 | Removing a project leaves hidden restore points in its repo (Q104, Q138) | Offer to remove them too |
| Q536 | `git push --mirror` uploads restore points | Can't be blocked. Warn in the docs, and in d7code if it sees that command |
| Q537 | Logging out of Linux | Stops everything, like a crash. Warn first where the desktop allows it |

### Gaps fixed: when to ask

| # | Topic | Decision |
|---|---|---|
| Q538 | Harmless commands such as `git status` | Never ask. Exact list in Q1219 and Q1220 |
| Q539 | Writing to temporary folders and package caches (Q215) | Allowed without asking |
| Q540 | A helper agent asks for approval | Shown in its session, with the helper's name |
| Q541 | Spending with an API key | Optional daily limit that pauses new turns |
| Q542 | Racing agents | Warn that it uses your plan several times over |

### Gaps fixed: git

| # | Topic | Decision |
|---|---|---|
| Q543 | A repo with no commits yet | Offer to make the first commit, so sessions have something to start from |
| Q544 | No remote, so no obvious default branch | Use the branch you're on, and let you change it |
| Q545 | Adding a folder that is itself a worktree | Add its main project instead |
| Q546 | Working on an existing branch instead of a new one | Yes, as an option |
| Q547 | Starting from someone else's pull request | Yes, in stage 3 |
| Q548 | You switch branches in the project folder while an agent works there | Pause it and ask |
| Q549 | What "session changes" are compared with | The base branch as of the last update, or the session's start when in the project folder |
| Q550 | Merging locally while your project folder has unsaved work | Refuse if it would clash, and explain |
| Q551 | Conflicts during a merge | Solved in the session's worktree first, so your main branch is never left half merged |
| Q552 | No permission to push | Offer to push to your own fork |
| Q553 | Pull request templates | Filled in when the repo has one |
| Q554 | Credit lines in commits | Left to each agent's own setting. d7code adds none |

### Gaps fixed: sessions and agents

| # | Topic | Decision |
|---|---|---|
| Q555 | Files in a forked session | A new worktree, with files as they were at that message |
| Q556 | Continuing a terminal session | In the folder where it ran, with a warning if it's still open there |
| Q557 | Handover with a request still waiting | Answer it or refuse it first |
| Q558 | Closing idle agents (Q275) | Not while something they started is still running |
| Q559 | Archiving with a dev server running | Stop it, and say so |
| Q560 | Any Failed session | Always has a Retry button |
| Q561 | An MCP server needs sign-in | Open the agent's own sign-in page in your browser |
| Q562 | A question that needs no code changes | Still gets a worktree, to keep one simple rule |

### Gaps fixed: engine and updates

| # | Topic | Decision |
|---|---|---|
| Q563 | Files disappear under the engine during an update, or when the AppImage closes | The engine runs from its own copy. Stage 0 tests this |
| Q564 | Agents are always busy, so the engine never restarts (Q189) | After 24 hours, ask to restart between turns |
| Q565 | Scheduled tasks when the engine would shut down (Q187) | It stays on while any schedule is active |
| Q566 | Stable and nightly used on one project | Separate restore points and branches |
| Q567 | A dangerous bug in a release | The update check can show a short warning |

### Gaps fixed: desktop and accessibility

| # | Topic | Decision |
|---|---|---|
| Q568 | Clicking a notification on Wayland (Q467) | If the desktop won't raise the window, the session is selected and the window asks for attention |
| Q569 | Screen readers during long replies | Read finished messages and approvals, not every word |
| Q570 | Characters our fonts lack | Use your system's fonts |

### Gaps fixed: early releases

| # | Topic | Decision |
|---|---|---|
| Q571 | Packages before stage 4 (Q499, Q501) | AppImage and deb from stage 1, the rest in stage 4 |
| Q572 | Website (Q85, Q499) | Stage 4. Until then the README is the homepage |
| Q573 | Nightly check of new agent versions (Q177) | Only what works without signing in. The rest stays in the manual checklist |
| Q574 | Using d7code to build d7code | From the end of stage 1 |

### Gaps fixed: legal

| # | Topic | Decision |
|---|---|---|
| Q575 | Name in the license | "d7code contributors", so yours isn't needed |
| Q576 | Outside contributors | No contract to sign. Their code is MIT too |
| Q578 | Privacy statement | One page: d7code collects nothing |

### Testing without subscriptions

| # | Topic | Decision |
|---|---|---|
| Q584 | Checks on every change | The three real agents against our fake AI server |
| Q585 | Imitation agents (Q66) | Only for failures real agents won't show on request, such as crashes and garbage output |
| Q586 | Fake AI server | Its own package, with test scenarios in readable files |
| Q587 | Agent programs in tests | Downloaded from the vendors at fixed versions, never stored in our repo |
| Q588 | Nightly check (Q177, Q573) | The same tests against the newest agent versions, opening an issue when one breaks |
| Q589 | Usage limits and expired sign-ins | The fake server returns those errors |
| Q590 | The recorder (Q370) | Kept small: it only notices when an agent's messages change shape |
| Q591 | Release notes | Say which agents were checked with real AI |
| Q592 | What stage 0 still has to prove | The engine outliving its window, updates while agents run, start time from the AppImage, and the connection helper (Q1428). Going back in Antigravity is answered ([tested](research/testing-without-accounts.md)) |

### Changes to the stages

| # | Topic | Decision |
|---|---|---|
| Q581 | First agent | Antigravity, not Claude. It has a free plan, Google's terms clearly allow apps like ours, and it speaks a standard protocol. Claude and Codex come in stage 2 |
| Q582 | Build tickets | One full spec for the whole product. Detailed tickets only for stages 0 and 1, and for each later stage when it starts |
| Q583 | Real-AI checks for Claude and Codex | Outside testers with accounts, and an application to Claude for Open Source once d7code has public activity |
| Q593 | Arch package (Q571) | From stage 1, since you use Arch. AppImage and deb alongside it |
| Q594 | "A month of daily use" before 1.0 (Q83) | You with Antigravity, plus at least one outside tester each for Claude and Codex |
| Q595 | Hyprland and GNOME | Checked by you each stage, along with KDE |

### Things only you can do

| # | Topic | Decision |
|---|---|---|
| Q596 | Accounts and keys (package repository, domain, signing key, GitHub Sponsors) | One checklist in the repo, with a script that walks you through it |
| Q597 | Where the project lives | Your personal GitHub account for now |

### Project environments

| # | Topic | Decision |
|---|---|---|
| Q598 | Tools that change settings per folder (direnv, mise) | Respected, so agents get the right versions |
| Q599 | Docker, databases and other shared services | Each workspace gets a unique `D7_WORKSPACE` name to keep them apart, with examples in the docs |
| Q600 | An agent program hidden inside a project folder | Never run. Only your installed ones |
| Q601 | Titles that can't become a branch name | Use `d7/session-12` |

### Sessions: second look

| # | Topic | Decision |
|---|---|---|
| Q602 | You type a message while a request is waiting | It counts as "Don't allow", with your message as the reason |
| Q603 | The Continue button after a crash | Sends a visible "Continue where you stopped" |
| Q604 | Esc with messages in the queue | The queue pauses and nothing is sent until you say so |
| Q605 | A new message after the pull request was merged | Say so, and offer a fresh branch |
| Q606 | "Ask another agent to review" (Q135) | A linked session that can only read. Its remarks appear as line comments |
| Q607 | Attaching another session with `@` | Adds its conversation as text |
| Q608 | Opening the same terminal session twice | Goes to the one you already have |
| Q609 | Removing a project | Ask whether to keep its sessions in the archive or delete them |

### Git: second look

| # | Topic | Decision |
|---|---|---|
| Q610 | Committing while the agent is still editing | The button waits until it stops |
| Q611 | No name or email set in git | Say so, and show the two commands |
| Q612 | Signed commits that need a passphrase | Your system's own prompt opens |

### Desktop: second look

| # | Topic | Decision |
|---|---|---|
| Q613 | Dialogs | Inside the window, so tiling desktops don't scatter them |
| Q614 | Screen scaling | Tested at 100%, 125%, 150% and 200% |
| Q615 | No notification service running | Show it inside d7code only |
| Q616 | Hyprland without a tray | Same as GNOME: a notification, and relaunching reopens the window |

### Privacy: second look

| # | Topic | Decision |
|---|---|---|
| Q617 | What each agent's vendor does with your code | The comparison page links each vendor's policy, and notes when a free plan may use your data |
| Q618 | Checking for updates | Goes to GitHub, and sends nothing but the request itself |

### Settings and defaults: general and agents

| # | Topic | Decision |
|---|---|---|
| Q622 | Start at login | Off |
| Q623 | Keep the computer awake while agents work | Off |
| Q624 | Closing the last window | Agents keep running |
| Q625 | Default agent | The last one used in that project |
| Q626 | Default model and thinking level | The agent's own default |
| Q627 | Default mode | Ask |
| Q628 | Agent location | Found automatically |
| Q629 | Close idle agents after | 3 minutes (Q1095) |
| Q630 | Daily spending limit for API keys | Off |

### Settings and defaults: projects and approvals

| # | Topic | Decision |
|---|---|---|
| Q631 | Worktree folder | d7code's data folder |
| Q632 | Branch prefix | `d7/` |
| Q633 | New sessions work in | A new worktree |
| Q634 | Fetch from the remote before starting | On, waiting 3 seconds at most (Q1102) |
| Q635 | Largest new file kept in a restore point | 50 MB |
| Q636 | Ports | 10 per workspace, starting at 41000 |
| Q637 | Ask before reading secrets | On |
| Q638 | Second press for risky commands | On |

### Settings and defaults: look and conversation

| # | Topic | Decision |
|---|---|---|
| Q639 | Theme | Follow system. Also Light, Dark and High contrast |
| Q640 | Text size | 14 pixels, from 12 to 20 |
| Q641 | Less motion | Follow system |
| Q642 | Title bar | Ours |
| Q643 | Sidebar grouping | By state |
| Q644 | Enter key | Sends the message |
| Q645 | Thinking | Collapsed |
| Q646 | Fold similar steps | On |
| Q647 | Spell check | On |

### Settings and defaults: review, git and terminal

| # | Topic | Decision |
|---|---|---|
| Q648 | Changes view | Combined or side by side, chosen by width |
| Q649 | Hide space-only changes | Off |
| Q650 | Wrap long lines | Off |
| Q651 | Update from the base branch by | Merge |
| Q652 | Merge locally as | One combined commit |
| Q653 | Delete merged branches | Ask |
| Q654 | Terminal shell | Your login shell |
| Q655 | Terminal position | Right |

### Settings and defaults: notifications, data and updates

| # | Topic | Decision |
|---|---|---|
| Q656 | Notify when a session needs you, finishes or fails | On for all three, each can be turned off |
| Q657 | Sound | Off |
| Q658 | Backups | Daily, keep 7 |
| Q659 | Logs | Keep 7 days |
| Q660 | Warn when data passes | 5 GB |
| Q661 | Check for updates | On |

### Shortcuts: getting around

| # | Topic | Decision |
|---|---|---|
| Q662 | Command menu | Ctrl+K |
| Q663 | New session | Ctrl+N |
| Q664 | New window | Ctrl+Shift+N |
| Q665 | Next waiting session | Ctrl+J |
| Q666 | Sessions 1 to 9 in the sidebar | Ctrl+1 to Ctrl+9 |
| Q667 | Previous session | Ctrl+Tab |
| Q668 | Show or hide the sidebar | Ctrl+B |
| Q669 | Show or hide the right panel | Ctrl+Alt+B |
| Q670 | Changes | Ctrl+Shift+G |
| Q671 | Terminal | Ctrl+` |
| Q672 | Open a file | Ctrl+P |
| Q673 | Find here, find everywhere | Ctrl+F, Ctrl+Shift+F |
| Q674 | Settings | Ctrl+, |
| Q675 | List of all shortcuts | Ctrl+/ |
| Q676 | Bigger, smaller, normal size | Ctrl+Plus, Ctrl+Minus, Ctrl+0 |
| Q677 | Close window, quit | Ctrl+W, Ctrl+Q |

### Shortcuts: in a session

| # | Topic | Decision |
|---|---|---|
| Q678 | Go to the message box | Ctrl+L |
| Q679 | Send, new line, queue | Enter, Shift+Enter, Ctrl+Enter |
| Q680 | Stop the agent | Esc, after closing whatever is open. Ctrl+. always. With Vim keys on, only Ctrl+. (Q972) |
| Q681 | Next mode | Alt+M, never landing on Full access. Shift+Tab as a setting (Q971) |
| Q682 | Choose a model | Ctrl+Shift+M |
| Q683 | Allow once, Don't allow | A, D, only while the request is selected |
| Q684 | Rename, archive | F2, Ctrl+Shift+A |

### Shortcuts: changes and terminal

| # | Topic | Decision |
|---|---|---|
| Q685 | Next and previous file | J and K |
| Q686 | Tick off a file | Space |
| Q687 | Comment on a line | C |
| Q688 | Copy and paste in the terminal | Ctrl+Shift+C, Ctrl+Shift+V |
| Q689 | New terminal tab | Ctrl+Shift+T |
| Q690 | Single-letter shortcuts | Only work when a list is selected, never while typing |

### The `d7code` command

| # | Topic | Decision |
|---|---|---|
| Q691 | `d7code` and `d7code .` | Open the app, or the current folder as a project |
| Q692 | `d7code new "message"` | Start a session. Options for agent, and for mode (Ask, Accept edits or Plan) |
| Q693 | `d7code list` and `d7code status` | Show sessions. `--json` for scripts |
| Q694 | `d7code open <session>` | Show that session |
| Q695 | `d7code stop <session>` | Stop its agent |
| Q696 | `d7code doctor` | Check agents, git, desktop features and versions, and print what's wrong |
| Q697 | `d7code export` | Save everything to one file |
| Q698 | `--toggle`, `--safe-mode`, `--version`, `--help` | As named |

### Exact places on disk

| # | Topic | Decision |
|---|---|---|
| Q699 | Settings | `~/.config/d7code/settings.json` |
| Q700 | Database | `~/.local/share/d7code/d7code.db` |
| Q701 | Large output and images | `~/.local/share/d7code/files/` |
| Q702 | Worktrees | `~/.local/share/d7code/worktrees/<project>/<session>/` |
| Q703 | Backups | `~/.local/share/d7code/backups/` |
| Q704 | Logs | `~/.local/state/d7code/logs/` |
| Q705 | Socket | `$XDG_RUNTIME_DIR/d7code/engine.sock` |
| Q706 | Nightly | The same places, under `d7code-nightly` |

### Exact fields in `d7code.json`

| # | Topic | Decision |
|---|---|---|
| Q707 | `setup` | The setup script |
| Q708 | `copy` | List of files to copy into new worktrees |
| Q709 | `commands` | Named run buttons, such as `"test": "pnpm test"` |
| Q710 | `baseBranch` | The branch sessions start from |
| Q711 | `folder` | The starting folder in a repo with several apps |
| Q712 | Unknown fields | Ignored, with a note |

### Exact words

| # | Topic | Decision |
|---|---|---|
| Q713 | Notifications | "Retry failed webhooks needs you", "is done", "stopped with an error" |
| Q714 | Not signed in | "Antigravity isn't signed in.", with a Sign in button (Q843) |
| Q715 | Allowance used up | "Antigravity's allowance is used up. It resets Monday at 09:00." |
| Q716 | Trusting a project | "Agents in this project can run the commands below. Do you trust it?" |
| Q717 | Turning on Full access | "This agent will run anything without asking. It can change or delete any file you can." |
| Q718 | After a crash | "d7code stopped while this was running. Everything shown here is saved." |
| Q719 | Going back | "Files and conversation go back to just before this message. Databases and anything online stay as they are." |
| Q720 | Quitting | "2 agents are still working." Then: Stop and quit, Keep running, Cancel |
| Q721 | AppImage on Ubuntu | "This version runs with weaker protection on Ubuntu. Install the deb to fix that." |
| Q722 | Nothing waiting | "Nothing needs you." |

### Exact look

| # | Topic | Decision |
|---|---|---|
| Q723 | Text font | Inter |
| Q724 | Code font | JetBrains Mono |
| Q725 | Icons | Lucide |
| Q726 | Light theme | The owner's [theme](design/theme.md): white, near-black text, light grey sidebar |
| Q727 | Dark theme | The owner's [theme](design/theme.md): near-black, off-white text, dark grey sidebar |
| Q728 | Colour | Only for status, changes (added, removed) and warnings |
| Q729 | Corners | Square, as in the owner's [theme](design/theme.md) |
| Q730 | Spacing | Steps of 4 pixels, with 32-pixel rows |
| Q731 | Shadows | Only under menus and dialogs |
| Q732 | Movement | Under 0.15 seconds, and only to show what changed |
| Q733 | App icon | A black square with a white 7 (Q1215) |

### Working with Antigravity (stage 1)

| # | Topic | Decision |
|---|---|---|
| Q734 | Reading and writing files | The agent does it itself. d7code doesn't sit in between |
| Q735 | Running commands | In the agent, not in your d7code terminal |
| Q736 | Allowance | Shown from the agent's own usage report |
| Q737 | Auto mode | Shown only when Antigravity offers it. It didn't in my test |
| Q738 | Oldest supported version | 1.6.4, the one I tested |
| Q739 | Going back | Resume the copy made before that turn (Q1364). With copies turned off, a new conversation starts from the text (Q1291) |

### Third gap hunt

| # | Topic | Decision |
|---|---|---|
| Q740 | Home folder on a network drive | Warn, because the database can be damaged there |
| Q741 | No standard runtime folder on the system | Use a private one in d7code's own folder |
| Q742 | Project you can't write to | Refuse, and say why |
| Q743 | Git says the folder belongs to someone else | Show git's own fix |
| Q744 | Creating a worktree takes minutes | Show progress, and let you keep typing |
| Q745 | Old engine copies | Delete all but the current one and any still running |
| Q746 | Unusual Linux types (Alpine and others without glibc) | Not supported, and the download page says so |
| Q747 | Reinstalling after "Delete all data" | Starts completely fresh |
| Q748 | Two people sharing one computer | Each has their own engine and data |

### Big ideas

| # | Topic | Decision |
|---|---|---|
| Q749 | "Why is this line here?" | Click a changed line to see the message and step that caused it. Stage 3 |
| Q750 | Ideas list | Each project has a list of things to do later. One click turns an idea into a session. Stage 2 |
| Q751 | "While you were away" | Home shows what each session did since the last visit, built from saved events. Stage 2 |
| Q752 | Instant start | One worktree per project is kept ready, so sessions start at once. Can be turned off. Stage 4 |
| Q753 | Finish checks | Now called project checks (Q982). Chosen commands must pass. Sessions show "Done, checks passed" or "Done, 2 checks failed". Stage 3 |
| Q754 | Side questions | Ask something while the agent works. A temporary read-only copy answers. Stage 3 |
| Q755 | Replay | Step through a finished session move by move. Stage 5 |
| Q756 | Theme files | One text file sets every colour and updates live. Stage 4 |

Every other feature from round eleven goes into the stage where its area is built. Stage 1 stays as small as it is.

### Keeping track of many agents

| # | Topic | Decision |
|---|---|---|
| Q757 | Side-by-side view | After 1.0 (Q1174). Up to four sessions live in one window |
| Q758 | Stuck agents | Same command failing three times marks the session "Going in circles" and suggests stopping |
| Q759 | Goal line | One sentence at the top of each session, from your first message, editable |
| Q760 | Snooze | Hide a waiting session for an hour or until tomorrow |
| Q761 | Mark as unread | Yes |
| Q762 | Tags | After 1.0 (Q1177). Yes, your own words, usable in search |
| Q763 | Private notes | A note per session that the agent never sees |
| Q764 | Activity page | After 1.0 (Q1177). Everything all agents did today, in order |
| Q765 | Live timer | "Running tests, 34 seconds" next to the status |
| Q766 | Guessing how long is left | No, it would be wrong too often |
| Q767 | Combining two sessions | "Bring in another session's work" merges its branch into this one |
| Q768 | Run again | Same message in a fresh session |

### Writing to agents

| # | Topic | Decision |
|---|---|---|
| Q769 | Saved prompts with blanks | Yes, such as "Write tests for {file}" |
| Q770 | Quick reply buttons | "Continue", "Run the tests", "Explain", and you can change them |
| Q771 | Screenshot button | Pick a part of the screen and attach it |
| Q772 | Drawing on images | After 1.0 (Q1175). Arrows, boxes and text before you send |
| Q773 | "Fix this" on a failed terminal command | Sends the command and its output to the agent |
| Q774 | `@` also finds | Commits, branches and changes |
| Q775 | "Improve my prompt" button | No. It would spend your allowance on guesswork |
| Q776 | Vim keys | After 1.0 (Q1180). Optional, in the message box and the editor |

### Planning bigger work

| # | Topic | Decision |
|---|---|---|
| Q777 | Turning a plan into sessions | One button starts a session per step |
| Q778 | "Start after" | After 1.0 (Q1176). A session can wait for another to finish |
| Q779 | Starting several ideas at once | Select them and press Start |
| Q780 | Reordering ideas | Drag, or Alt+Up and Alt+Down |
| Q781 | Ideas from GitHub | Pull in issues assigned to you |

### Reviewing better

| # | Topic | Decision |
|---|---|---|
| Q782 | "Only what's new since I last looked" | Yes, one click |
| Q783 | Ask about selected lines | "Explain" and "Change this", right on the code |
| Q784 | Files grouped as | Code, tests, settings, generated |
| Q785 | Moved code | Marked as moved, not as removed and added |
| Q786 | Changes inside a line | The exact words are highlighted |
| Q787 | Undoing one turn but keeping later ones | Yes, with a warning if they overlap |
| Q788 | Test results | Shown beside the changes when you've run them |
| Q789 | Copy as patch | Yes |
| Q790 | Colours for colour-blind people | Blue and orange option, and always + and − signs |

### Project features

| # | Topic | Decision |
|---|---|---|
| Q791 | Open workspace in | Your editor, terminal or file manager |
| Q792 | History | A simple list of the branch's commits, no graph |
| Q793 | Tests after every turn | Part of project checks (Q982). Optional per project, off by default |
| Q794 | Missing tools | Check before the first session, such as "This project needs Node 26" |
| Q795 | Old branches and worktrees | One cleanup page for both |
| Q796 | Stash tools | No, your terminal does that well |

### Agent features

| # | Topic | Decision |
|---|---|---|
| Q797 | Presets | Named sets of agent, model, mode and extra instructions, such as "Careful reviewer" |
| Q798 | Instruction files (`AGENTS.md`, `CLAUDE.md`) | View and edit them, and see which agent reads which |
| Q799 | What the agent has loaded | Click the memory ring to see its files and instructions |
| Q800 | Allowance runs out | One click hands the work to another agent |
| Q801 | Statistics | After 1.0 (Q1177). Sessions, time, cost and accepted changes per agent, kept on your computer |
| Q802 | Choosing the agent for you | No, you pick |
| Q803 | Models running on your own computer | Shown when an agent is already set up for them |
| Q804 | Adding an MCP server to all agents at once | Yes, moved to stage 4 (Q845) |

### Automation

| # | Topic | Decision |
|---|---|---|
| Q805 | Your own scripts on events | Run a command when a session needs you, finishes or fails |
| Q806 | GitHub checks finish | Notify you |
| Q807 | Starting sessions from outside events | No. Your scripts can use `d7code new` |
| Q808 | Phone notifications | After 1.0, through ntfy, which is open source |
| Q809 | Letting other programs control d7code | After 1.0 |

### Made for Linux

| # | Topic | Decision |
|---|---|---|
| Q810 | Waybar and other bars | `d7code status --json --follow` streams the counts, with a ready example |
| Q811 | Hyprland | Example window rules in the docs |
| Q812 | KDE and GNOME search | Find sessions from the desktop's own search, after 1.0 |
| Q813 | Desktop accent colour | Not used, because colour means status here |
| Q814 | See-through windows | No setting. Your window manager can do it |
| Q815 | Dragging files out | Into your file manager or browser |
| Q816 | Nightly's icon | A different colour, so you can't mix them up |

### Design: window

| # | Topic | Decision |
|---|---|---|
| Q817 | Reading width | Text never wider than about 80 characters |
| Q818 | Focus mode | F11 hides everything but the conversation |
| Q819 | Collapsed sidebar | A thin strip of status icons |
| Q820 | Your message while scrolling | Sticks to the top of its turn |
| Q821 | Scrollbar marks | Show your messages, errors and approvals |
| Q822 | File names | Hover for a quick look at the file |
| Q823 | Tooltips | Always include the shortcut |
| Q824 | Undo after an action | "Archived. Undo", for 10 seconds |
| Q825 | Hints for new users | One quiet line in empty places, never pop-ups |
| Q826 | Window size | Remembered. Position too, where the desktop allows |

### Design: feel

| # | Topic | Decision |
|---|---|---|
| Q827 | Clicks | React at once, even if the work takes longer |
| Q828 | Working | The only thing that moves by itself is a small ring |
| Q829 | Finishing | A quiet change of icon, no celebration |
| Q830 | Long lists | Never jump while you're reading |
| Q831 | Text selection | Works everywhere, across messages |
| Q832 | Right-click | Always offers something useful |
| Q833 | Every button | Has a word, unless its icon is one everyone knows |
| Q834 | Numbers | Line up in columns |

### Sharing and keeping

| # | Topic | Decision |
|---|---|---|
| Q835 | Share a session | One HTML file anyone can open, with keys hidden |
| Q836 | Backup folder | You can choose one, such as a synced folder |
| Q837 | Prompts, presets and themes | Plain files you can copy between computers |
| Q838 | Importing from T3 Code or Conductor | No |

### Left out on purpose

| # | Topic | Decision |
|---|---|---|
| Q839 | Team features, comments, shared sessions | No, it's a personal tool |
| Q840 | Built-in chat without a project | No |
| Q841 | A plugin store | No |
| Q842 | Achievements and streaks | No |

### Changed in round twelve

| # | Topic | Decision |
|---|---|---|
| Q843 | Installing agents | An "Install" button per missing agent. It shows the vendor's official command, then runs it in a visible terminal after a click. Same for updates and sign-in. Replaces the older rule that d7code only shows the command (Q90) |
| Q844 | Skills from skills.sh | Search, read, install, update and remove skills inside d7code. Every file is shown before installing, and d7code never claims a skill is safe. Stage 3 |
| Q845 | MCP servers for all agents | Added in one form, set up for every agent ticked, with each settings change shown before it is saved. Stage 4. Replaces Q97 and Q804 |

### What if something isn't installed?

| # | Topic | Decision |
|---|---|---|
| Q846 | Where it all lives | One "Setup check" page with a green tick or a fix button per item, open any time |
| Q847 | Agent missing on Arch | Offer the Arch package: `openai-codex` from the official repos, the other two from the AUR if you have yay or paru |
| Q848 | Agent installed but not signed in | A "Sign in" button opens the agent's own sign-in in a terminal |
| Q849 | Agent too old | An "Update" button runs its own update command |
| Q850 | Agent installed but won't start | Show its error, with "Try again" and "Reinstall" |
| Q851 | Something needs your password | You type it in the terminal. d7code never sees it |
| Q852 | No git | Nothing works without it, so show the install command for your distribution |
| Q853 | No `gh` | Only mentioned when you first open a pull request |
| Q854 | No Node, Python or npm | Not needed by d7code itself |
| Q855 | Project needs a missing tool | Say which. If the project uses mise, offer `mise install` |
| Q856 | No internet on first start | Everything except agents works, and it says so |
| Q857 | No notifications, tray or screenshots on this desktop | The setup check names the package to install for your desktop |

### Skills page

| # | Topic | Decision |
|---|---|---|
| Q858 | Finding skills | Search skills.sh, or paste a GitHub link or a folder |
| Q859 | Needs Node on your computer? | No. d7code runs the skills tool with its own built-in Node |
| Q860 | Before installing | See the source, every file and the number of installs |
| Q861 | Skills that contain programs | Clearly marked, because agents can run them |
| Q862 | Installs for | All projects by default, or this project through a small session that commits the files (Q1266). Codex and Antigravity share one tick box, Claude has its own (Q1265) |
| Q863 | Exact version | Remembered, and an update shows what changed first |
| Q864 | Turning one off | A switch, without deleting it |
| Q865 | Your own skills | Create one from a template and edit it in d7code |
| Q866 | In a session | `/` lists them, and the conversation shows when an agent uses one |
| Q867 | Usage reporting by the skills tool | Turned off |
| Q868 | Agent plugins (Claude, Codex, Antigravity) | Shown in a list. Installed with the agent's own commands |

### Scenarios

| # | Topic | Decision |
|---|---|---|
| Q869 | A complete beginner installs d7code | First agent reply within 5 minutes, with no manual reading |
| Q870 | You start five sessions and go to bed | Offer to keep the computer awake until they finish |
| Q871 | Battery drops below 10% | Start no new turns, and tell you |
| Q872 | You're offline on a train | Reading, reviewing, committing and searching all work |
| Q873 | The agent did everything wrong | "Throw away this session's work", one button, can be undone |
| Q874 | You come back after a month | Offer to archive finished sessions older than 30 days |
| Q875 | New computer | Import your file, install agents from the setup check, continue |
| Q876 | Two projects with the same name | Show the parent folder too |
| Q877 | A repo with 500,000 files | Works. File search and changes stay fast, and instant start stays on if the disk has room (Q1097) |
| Q878 | You paste a password or key into a message | Warn before sending |
| Q879 | You close the laptop mid-task | Agents continue after waking, or show Continue |
| Q880 | The agent deleted something you needed | Every restore point can show and bring back single files |
| Q881 | You want to try a risky idea | Fork the session and throw the fork away later |

### Layout by window size

| # | Topic | Decision |
|---|---|---|
| Q882 | Over 1400 pixels wide | Sessions, conversation and right panel together |
| Q883 | 1000 to 1400 | Sessions and conversation. The right panel takes half when opened |
| Q884 | 700 to 1000 | The sidebar becomes a strip of icons |
| Q885 | 480 to 700 | One thing at a time, with a back button |
| Q886 | Very wide screens | Offer two sessions side by side instead of stretching text |
| Q887 | Tall screens | The right panel moves to the bottom |
| Q888 | Right panel tabs | Changes, Files, Terminal, Pull request, Notes |
| Q889 | Second monitor | After 1.0 (Q1181). Any panel can move to its own window |
| Q890 | Settings | A full page in the main window |
| Q891 | Lost your layout | "Reset layout" in the command menu |

### Easy to use

| # | Topic | Decision |
|---|---|---|
| Q892 | Special words | Hover for a plain explanation, such as what a worktree is |
| Q893 | Every error | Comes with a button that helps |
| Q894 | Waiting over 1 second | Show progress. Over 5 seconds, say what's happening |
| Q895 | Long jobs | Can always be cancelled |
| Q896 | Dropping files on the window | A folder becomes a project, a file gets attached |
| Q897 | Pasting a repo link on Home | Offers to clone it |
| Q898 | Reporting a bug | Opens GitHub with your versions filled in |
| Q899 | Help menu | Docs, shortcuts, setup check, report a bug |

### Make it yours

| # | Topic | Decision |
|---|---|---|
| Q900 | Code colours | GitHub Light Default, GitHub Dark Default and their high-contrast versions (Q1199, Q1200). VS Code colour files after 1.0 |
| Q901 | Shortcut sets | Default, VS Code style and Vim style, all editable |
| Q902 | Own CSS file | After 1.0 (Q1179). Yes, for anything theme files can't do. It may break between versions |
| Q903 | Sidebar rows | Choose which details show |
| Q904 | Right panel | Reorder and hide tabs |
| Q905 | Quiet projects | Mute notifications per project |
| Q906 | Separate profiles | After 1.0 (Q1178). `d7code --profile work` keeps its own data and settings |
| Q907 | Dotfiles | All settings are plain files, and links to them work |
| Q908 | Start over | Reset one page or everything |

### Desktops

| # | Topic | Decision |
|---|---|---|
| Q909 | KDE Plasma | Everything works: tray, notification buttons, shortcuts, window buttons on your chosen side |
| Q910 | GNOME | Everything except the tray, unless you have the extension |
| Q911 | Hyprland and Sway | Our bar hides the window buttons, because your window manager does that job |
| Q912 | System-wide shortcut on Sway | Bind `d7code --toggle` yourself, with an example in the docs |
| Q913 | Cosmic, XFCE, Cinnamon, LXQt, Budgie | Should work, but not tested before each release |
| Q914 | X11 | Fully supported, and `--x11` forces it |
| Q915 | NVIDIA cards | Tested, with safe mode as the way out |
| Q916 | Monitors with different scaling | Sharp on both when you move the window |
| Q917 | Typing Chinese, Japanese and Korean | Works with fcitx5 and ibus |
| Q918 | Touchpads and touchscreens | Smooth scrolling and pinch to zoom |
| Q919 | File managers | Right-click a folder, "Open in d7code", in Dolphin and Nautilus |
| Q920 | App launcher | Right-click the icon for "New session" |
| Q921 | Fixed systems such as Silverblue and Bazzite | Use the AppImage |
| Q922 | Agents inside distrobox or containers | After 1.0 |

### Architecture

| # | Topic | Decision |
|---|---|---|
| Q923 | Separate programs | Window, engine, one per agent session, and one for all terminals (Q979) |
| Q924 | Parts of the engine | Sessions, agents, workspaces, git, terminals, storage, approvals, GitHub, updates |
| Q925 | The path of a message | Agent, translated to our format, saved, then shown |
| Q926 | Session states | One written table of allowed changes, fully tested |
| Q927 | What every agent package must do | Start, send, redirect, stop, approve, fork, resume, list, set mode and model, report usage, close |
| Q928 | Requests from the window | Each has an ID and is safe to repeat |
| Q929 | Git commands | One at a time per project, so they never collide |
| Q930 | Heavy work such as large changes | On separate threads, so nothing freezes |
| Q931 | Outside commands | Always have a time limit |
| Q932 | Known errors | One list, each with its message and fix |
| Q933 | Unfinished features | Hidden behind an "Experiments" page |
| Q934 | The database | Only the engine touches it |
| Q935 | Large conversations | Sent to the window in pages |

### Tech stack

| # | Topic | Decision |
|---|---|---|
| Q936 | Electron | Newest version, updated within a month of each big release |
| Q937 | Language | TypeScript, in its strictest setting |
| Q938 | Interface | React 19 |
| Q939 | Accessible components | Base UI, through shadcn/ui (Q1218) |
| Q940 | Styling | Tailwind, as shadcn/ui uses it (Q1218). Theme variables map directly |
| Q941 | Window state | Zustand |
| Q942 | Long lists | virtua |
| Q943 | Markdown | react-markdown |
| Q944 | Code colours | Shiki |
| Q945 | Showing changes | `@pierre/diffs`, replaced by our own if it doesn't fit |
| Q946 | Diagrams and maths | Mermaid and KaTeX |
| Q947 | Checking messages | Zod |
| Q948 | Database access | Electron's built-in SQLite with plain SQL, no extra layer |
| Q949 | Searching files | ripgrep, included |
| Q950 | Talking to agents | Antigravity: the official ACP library. Claude: its SDK. Codex: types made from its own program |
| Q951 | Developing and bundling | electron-vite |
| Q952 | Packages | electron-builder |
| Q953 | Style checks | Biome |
| Q954 | Unused code | knip |

### Tooling and infrastructure

| # | Topic | Decision |
|---|---|---|
| Q955 | Where checks run | GitHub Actions, free for public repos, ARM included |
| Q956 | On every change | Types, style, tests, all three agents with the fake AI, and the app on Wayland and X11 |
| Q957 | Picture tests | Key screens in light and dark at three widths |
| Q958 | Starting development | `pnpm install`, then `pnpm dev` |
| Q959 | Developing without accounts | `pnpm dev:fake` runs the app with the fake AI |
| Q960 | Component gallery | A hidden page showing every part in every state |
| Q961 | Tool versions | Fixed in a mise file |
| Q962 | Library updates | Renovate, once a week |
| Q963 | Release | One tag builds AppImage, deb, rpm and Arch, for Intel/AMD and ARM |
| Q964 | Arch packages | `d7code-bin` and `d7code-nightly-bin`, updated automatically |
| Q965 | Package source for deb and rpm | Cloudflare R2, at packages.used7code.com |
| Q966 | Website and docs | A static Astro site on GitHub Pages, at used7code.com |
| Q967 | One-line install | `curl -fsSL https://used7code.com/install.sh \| sh`, which picks the right package |
| Q968 | Secrets on GitHub | Only the signing, Arch and package keys, used only by the release job |
| Q969 | Servers of our own | None. The domain is the only cost |
| Q970 | Guides for AI builders | `AGENTS.md`, notes per package, and skills for repeated jobs such as "add a setting" |

### Clashes between earlier answers

| # | Topic | Decision |
|---|---|---|
| Q971 | Shift+Tab changes the mode (Q681), but it is also how keyboard and screen reader users move backwards | Alt+M changes the mode. Shift+Tab stays available as a setting |
| Q972 | Esc stops the agent (Q680), but Esc also closes menus and is used all the time with Vim keys (Q776) | Esc closes whatever is open first. Ctrl+. always stops. With Vim keys on, only Ctrl+. stops |
| Q973 | Your scripts on events (Q805) live in a settings file, so an agent could add one and d7code would run it | A new or changed script runs only after you confirm it in the app |
| Q974 | Your own CSS (Q902) could hide part of a command in an approval | Approvals ignore custom CSS |
| Q975 | A preset file (Q797, Q837) could turn on Full access | Presets can't contain Full access. A preset file changed outside the app has to be confirmed |
| Q976 | Notify when GitHub checks finish (Q806), but status only refreshes on screen (Q245) | Also check every 2 minutes in the background while checks are running |
| Q977 | "d7code only contacts the update check" (Q170), but Skills and voice need the internet | skills.sh only while you use the Skills page, the voice model only when you download it. Both listed on the privacy page |
| Q978 | 500 MB of memory for d7code (Q362) can't hold ten sessions. Measured: an empty window takes about 275 MB and each empty session process 23 MB | 500 MB with one session open, then at most 50 MB for each extra one |
| Q979 | One process per terminal (Q923) adds to that | One process for all terminals, separate from the engine |
| Q980 | Five states (Q34), but sessions can also be setting up, waiting for a limit, paused or snoozed | Keep the five. A short note beside the state says why, such as "Working, setting up" or "Working, waiting until 18:40" |
| Q981 | "Going in circles" (Q758) has no state | Stays Working with an amber note, and notifies you once |
| Q982 | "Tests after every turn" (Q793) and "Finish checks" (Q753) are the same thing twice | One feature called "project checks", run after a turn or when you click. GitHub's own are always called "GitHub checks" |
| Q983 | Project checks fail | A "Fix these" button. The agent retrying by itself, at most twice, is a setting that starts off |
| Q984 | MCP servers often need a key (Q845), but d7code stores no secrets (Q301) | You enter the name of an environment variable, never the key itself |
| Q985 | Side questions, reviews, forks and handovers all create sessions (Q754, Q606, Q38) | Shown indented under the session they came from |
| Q986 | `d7code status` when nothing is running | Says so without starting the engine. `list` and `new` start it |
| Q987 | The instant-start worktree (Q752) gets old | Rebuilt quietly when the base branch or the setup script changes |
| Q988 | `d7code doctor` (Q696), the setup check (Q846) and the Agents page (Q459) overlap | One checker behind all three, so they never disagree |
| Q989 | Enter while choosing a Chinese, Japanese or Korean word | Never sends the message |
| Q990 | Ctrl+` and Ctrl+1 to 9 are awkward on many European keyboards | Matched by the key's position, not its letter |
| Q991 | Claude's SDK brings its own 326 MB copy of Claude | Left out, because we use yours. An automatic check keeps it out |

### Home, part by part

| # | Topic | Decision |
|---|---|---|
| Q992 | From top to bottom | New-session box, Needs you, Finished, Working |
| Q993 | A waiting row | Says what it wants, such as "Wants to run `pnpm install`" |
| Q994 | Approving from Home | No, one click opens the session at the request |
| Q995 | A finished row | Files changed, project checks result, and a Review button |
| Q996 | "While you were away" | One line above the lists, opens into details |
| Q997 | First day, no sessions yet | Only the new-session box and one line of help |
| Q998 | Greetings, tips and charts | None |

### Sidebar, part by part

| # | Topic | Decision |
|---|---|---|
| Q999 | From top to bottom | New session, Search, Home, the session list, then Projects and Settings at the bottom |
| Q1000 | Each group | Has a heading with its count and can be folded |
| Q1001 | Row height | One line. Waiting sessions get a second line saying what they want |
| Q1002 | The agent | Its name in small grey text, no logos |
| Q1003 | Indented sessions | Folded by default once finished |
| Q1004 | Seeing only one project | A picker above the list |
| Q1005 | Width | Drag between 200 and 400 pixels, double-click to reset |
| Q1006 | Right-click a session | Rename, Pin, Snooze, Tags, Fork, Hand over, Run again, Share, Archive, Delete |

### Session top bar

| # | Topic | Decision |
|---|---|---|
| Q1007 | Left | Title, with project and branch in grey underneath |
| Q1008 | Middle | The state in words with its icon and timer |
| Q1009 | Right | Project checks result, "Open in", "Commit", and a "More" menu |
| Q1010 | Goal line | Under the bar, one line, hidden when you scroll down |
| Q1011 | Branch name | Click to copy |
| Q1012 | Narrow window | Buttons move into "More", the state always stays |

### Conversation, part by part

| # | Topic | Decision |
|---|---|---|
| Q1013 | Your messages | A light panel across the full width, no chat bubbles |
| Q1014 | The agent's text | Plain, straight on the background |
| Q1015 | Pictures of people or robots | None |
| Q1016 | A step | Icon, verb, target and time, such as "Edited `src/api.ts` +12 −3" |
| Q1017 | Opening a command step | Full command, folder, output, result, and who allowed it |
| Q1018 | Opening an edit step | The change, right there in the conversation |
| Q1019 | Failed steps | Red icon. Only the latest one opens by itself |
| Q1020 | Thinking | "Thought for 12 seconds", click to read |
| Q1021 | Helper agents | One line each, open to see their own steps |
| Q1022 | Changes of mode, model or agent | A small grey line where it happened |
| Q1023 | Time | On hover, with a divider for each new day |
| Q1024 | Code blocks | Language name and Copy. Long ones fold after 30 lines |
| Q1025 | Tables | Scroll sideways, with "Copy" for spreadsheets |
| Q1026 | End of a turn | Summary line with Review, Commit and Undo this turn |
| Q1027 | Scrolled up while text arrives | A "Latest" button with a count of new steps |
| Q1028 | Errors from the vendor | Shown in plain words, with the original text one click away |

### Message box, part by part

| # | Topic | Decision |
|---|---|---|
| Q1029 | Shape | Text on top, one row of controls below |
| Q1030 | Left controls | Attach, saved prompts |
| Q1031 | Right controls | Mode, model, thinking level, Send |
| Q1032 | Text when empty | "Message Antigravity" |
| Q1033 | Text while it works | "Redirect Antigravity, or Ctrl+Enter to queue" |
| Q1034 | Send button while it works | Becomes Stop when the box is empty |
| Q1035 | Attachments | Small labels with name and size. Click to preview, X to remove |
| Q1036 | Files it accepts | Images and text for all agents, others where the agent supports them |
| Q1037 | Large files | Over 10 MB, the agent gets the file's location instead of a copy |
| Q1038 | Queued messages | A small list above the box, drag to reorder |
| Q1039 | Drafts | One per session, kept after a restart |
| Q1040 | Can't send now | The box stays usable, and the button says why, with a fix |
| Q1041 | Full access | The box gets a red edge the whole time |

### Approval, part by part

| # | Topic | Decision |
|---|---|---|
| Q1042 | Look | One card with an amber edge, directly above the message box |
| Q1043 | Several waiting | "1 of 3" with arrows |
| Q1044 | Risky command | A sentence saying what it could do, such as "Deletes files permanently" |
| Q1045 | Allowing a wider pattern | An "Edit rule" link shows exactly what will match, with examples |
| Q1046 | Don't allow | Opens a one-line note, and Enter skips it |
| Q1047 | After answering | Shrinks to one line, such as "You allowed `pnpm test`, 14:02" |
| Q1048 | A change over 50 lines | Opens in the Changes panel, with the buttons there too |
| Q1049 | Request withdrawn by the agent | The card closes and leaves a grey line |

### Changes, part by part

| # | Topic | Decision |
|---|---|---|
| Q1050 | Choose what to see | This turn, whole session, not committed yet, new since I looked |
| Q1051 | Files | All in one scroll, with the file list beside it when there's room |
| Q1052 | Each file heading | Tick box, name, lines added and removed, "Open", "Discard" |
| Q1053 | Selecting lines | A small bar: Comment, Explain, Change, Discard |
| Q1054 | Written comments | A bar at the bottom: "3 comments. Send to Antigravity" |
| Q1055 | All files ticked | The bar says "All reviewed" and offers Commit |
| Q1056 | Commit box | Closed until you click Commit, then opens at the bottom |
| Q1057 | Nothing changed | "No changes yet" |
| Q1058 | Agent still editing | The view updates, but never moves the line you're reading |

### Pull request, part by part

| # | Topic | Decision |
|---|---|---|
| Q1059 | Before one exists | Title, description, target, draft switch, reviewers, Create |
| Q1060 | No remote | Offers merging into your main branch instead |
| Q1061 | GitHub checks | Failing first, then running, then passed in one folded line |
| Q1062 | Comments | Grouped by file, with tick boxes and "Send 2 to Antigravity" |
| Q1063 | Your own reply | You can write one in d7code |
| Q1064 | Conflicts | "Fix conflicts" gives them to the agent |
| Q1065 | Merge button | Remembers your last method per project |
| Q1066 | After merging | "Merged. Archive this session?" |

### Files and terminal, part by part

| # | Topic | Decision |
|---|---|---|
| Q1067 | File tree | Right-click for New, Rename, Delete, Copy path, Attach to message |
| Q1068 | Opening a file | A tab in the right panel, with a dot when unsaved |
| Q1069 | Saving | Ctrl+S. Closing an unsaved file asks |
| Q1070 | Files outside the workspace | View only |
| Q1071 | Terminal tab names | The running program, and you can rename them |
| Q1072 | Closing a tab with something running | Asks first |
| Q1073 | Finding text in the terminal | Ctrl+Shift+F while the terminal is selected |
| Q1074 | Terminal colours | Follow the theme |
| Q1075 | Terminal bell | A dot on the tab, no sound |

### Command menu and search

| # | Topic | Decision |
|---|---|---|
| Q1076 | Ctrl+K finds | Actions, sessions, projects and settings by name |
| Q1077 | Order | What you used recently first |
| Q1078 | Going one step deeper | Actions that need a choice show it in the same menu |
| Q1079 | Ctrl+Shift+F finds | Words inside conversations |
| Q1080 | Search filters | Project, agent, state, tag and date |
| Q1081 | A result | Opens the session at that exact line |

### Projects, settings, skills and tools

| # | Topic | Decision |
|---|---|---|
| Q1082 | Project page tabs | Sessions, Ideas, Workspaces, Commands, Settings |
| Q1083 | Final list of settings pages | General, Setup check, Agents, Projects, Skills, MCP servers, Prompts and presets, Approvals, Appearance, Keyboard, Notifications, Git, Terminal, Data, Updates, Experiments, About |
| Q1084 | Saving settings | At once, no Save button |
| Q1085 | A skill in the list | Name, source, which agents have it, on or off, "Update" when there is one |
| Q1086 | Warning before installing a skill | "Agents follow skills, and some contain programs. Read the files first. d7code can't tell you if a skill is safe." |
| Q1087 | Adding an MCP server | Name, command or address, variable names, agents, project or everywhere. "This project" goes through a small session that commits the files (Q1266) |
| Q1088 | "Test" button for an MCP server | Starts it once and lists its tools |
| Q1089 | Changes to an agent's own settings file | Shown before saving, and the old file is kept as a backup |

### Dialogs and first start

| # | Topic | Decision |
|---|---|---|
| Q1090 | What gets a dialog | Only what you can't undo or shouldn't miss: deleting, force push, Full access, trusting a project, losing unsaved edits, and stopping something that's running |
| Q1091 | Default button in a dialog | The safe one |
| Q1092 | First window | "Which agents do you want to use?", with the three agents and their buttons |
| Q1093 | After the first project | Straight to the new-session box, with the cursor in it |
| Q1094 | After the first finished turn | One quiet line pointing to Review |

### Speed: changes to earlier answers

| # | Topic | Decision |
|---|---|---|
| Q1095 | Idle agents close after 15 minutes (Q275, Q629) | After 3 minutes, because waking one took 0.2 to 0.4 seconds |
| Q1096 | When a closed agent wakes | As soon as you start typing, so it's ready before you press Send |
| Q1097 | Instant start turns off in huge projects (Q877) | Keep it on there if the disk has room. A new worktree took 10 to 18 seconds with 500,000 files, so that's where it helps most |
| Q1098 | One process per session (Q274) | Keep it. Codex and Antigravity could share one and save memory, but then one crash hits every session, and sessions couldn't have their own ports and tool versions |
| Q1099 | Ready in 2 seconds (Q69) | 1 second if opened recently, 2 seconds after a restart of the computer |
| Q1100 | Speed targets are met in stage 4 (Q499) | Every stage has to meet its own targets before the next one starts |
| Q1101 | Reject changes that make d7code 10% slower (Q178) | Compare the old and new version side by side on the same machine, several times. GitHub's machines vary too much for a fixed number |
| Q1102 | Fetching from the remote before a session starts (Q634) | Wait 3 seconds at most, then start from what's on your computer and say so |
| Q1103 | Finding a damaged database at start (Q194) | A quick check at start, the full check once a week while idle |

### Speed: exact targets

| # | Topic | Decision |
|---|---|---|
| Q1104 | Pressing any button | Visible reaction within 0.05 seconds |
| Q1105 | Typing | Each letter appears in the next picture the screen draws |
| Q1106 | Switching to another session | 0.1 seconds |
| Q1107 | Opening Ctrl+K, and each letter you type in it | 0.05 seconds |
| Q1108 | Scrolling | As smooth as your screen allows, up to 144 pictures a second |
| Q1109 | From Send to the agent having your message | 1 second in an existing session, 2 in a new one, in projects up to 50,000 files |
| Q1110 | Restore point | 0.2 seconds up to 50,000 files, 1.5 seconds at 500,000 |
| Q1111 | Opening the Changes panel | First lines in 0.1 seconds, whatever the size |
| Q1112 | Closing or minimising | d7code draws nothing at all |

### Speed: starting up

| # | Topic | Decision |
|---|---|---|
| Q1113 | What appears first | The window with your last screen, from saved data |
| Q1114 | Checking agents | After the window is up, showing the last known result meanwhile |
| Q1115 | Reading your shell's settings (Q278) | In the background, using last time's result. Gives up after 10 seconds and says so |
| Q1116 | Diagrams, maths, editor and terminal | Loaded the first time you need them |
| Q1117 | Code loaded at start | Under 500 KB, checked automatically |
| Q1118 | Splash screen | None |
| Q1119 | AppImage | Start time tested in stage 0. If it's much slower, we recommend the other packages |

### Speed: conversations

| # | Topic | Decision |
|---|---|---|
| Q1120 | Text arriving | Only the unfinished paragraph or code block is redrawn, at most 20 times a second |
| Q1121 | Sessions you're not looking at | Only their status updates, no text is drawn |
| Q1122 | Kept ready in memory | The last 5 sessions you opened. The rest load from disk |
| Q1123 | Code colours | Plain text first, colours follow a moment later |
| Q1124 | A command that prints huge amounts | Keep the first 5 MB and the last 20 MB, and say what was cut |
| Q1125 | Very long lines | Cut at 2,000 characters, with "Show all" |
| Q1126 | Images | Small previews made once, full size on click |

### Speed: changes and code

| # | Topic | Decision |
|---|---|---|
| Q1127 | When changes are worked out | After each turn, and once a second at most while the agent edits and the panel is open |
| Q1128 | Already worked out | Remembered until the file changes |
| Q1129 | Colouring big changes | Visible lines first, on two background threads |
| Q1130 | Moved code and changes inside a line (Q785, Q786) | Added after the change is already on screen |
| Q1131 | The change viewer | Keep `@pierre/diffs`. It showed 50,000 changed lines in under 0.1 seconds |

### Speed: git and files

| # | Topic | Decision |
|---|---|---|
| Q1132 | Making worktrees | Several workers at once, which halved the time |
| Q1133 | Several sessions starting together | Two worktrees at a time per project, the rest wait their turn |
| Q1134 | Restore points | Each session keeps a private list of files, about 8 times faster in huge projects |
| Q1135 | Copying dependency folders (Q209) | Instant copies on Btrfs and XFS, normal copies elsewhere |
| Q1136 | Your git settings | Never changed. Speed options apply only to d7code's own commands |
| Q1137 | Watching files | Only for sessions that are open or working |
| Q1138 | Deleting worktrees | In the background, one at a time |

### Speed: saving and searching

| # | Topic | Decision |
|---|---|---|
| Q1139 | Your messages and approvals | Saved immediately |
| Q1140 | Steps and streaming text | Saved together, 20 times a second at most, always before they're shown |
| Q1141 | Search while typing | Newest matches at once, best matches just after |
| Q1142 | Backups, clean-up and compression | Only while idle and not on battery |
| Q1143 | Database growth | Large output stays outside the database, so it stays small |

### Speed: many agents at once

| # | Topic | Decision |
|---|---|---|
| Q1144 | Your desktop stays smooth | Agents and their commands get lower priority than your other programs |
| Q1145 | Memory limit per session (Q165) | Half your memory by default, changeable |
| Q1146 | Memory running low | Close idle agents first, then show which sessions use most and let you choose. Never kill a working one by itself |
| Q1147 | Starting many at once | Four start together, the rest show "Working, waiting to start" |
| Q1148 | Memory hint | "This computer has room for about 6 more agents", shown only when it gets tight |
| Q1149 | Resources page | Memory, processor and disk for each session, with Stop buttons |
| Q1150 | Heavy commands from several agents | An optional limit on how many project checks run together. Starts at 2 |

### Speed: battery and graphics

| # | Topic | Decision |
|---|---|---|
| Q1151 | On battery | No instant-start rebuilding, backups or clean-up |
| Q1152 | When nothing is happening | No timers and no redrawing, so your processor can sleep |
| Q1153 | No working graphics card | d7code still runs, without animations |
| Q1154 | Screens over 60 pictures a second | Used fully while scrolling, otherwise nothing is redrawn |

### Speed: keeping it fast

| # | Topic | Decision |
|---|---|---|
| Q1155 | Speed tests | On every change: start, switch session, open changes, stream text, search |
| Q1156 | Exact counts | Tests also count things that never vary, such as parts drawn and database reads |
| Q1157 | Every night | Ten sessions streaming for 30 minutes, checking that memory doesn't keep growing |
| Q1158 | Test data | A generator for 10,000 sessions and for projects with 50,000 and 500,000 files |
| Q1159 | Weak computer | Tests also run with the processor slowed down 4 times |
| Q1160 | Slow moments on your computer | Written to the local log with what caused them, never sent anywhere |
| Q1161 | `d7code doctor --speed` | Measures start, disk, git and agents on your computer, and names the slowest part |
| Q1162 | A release that misses a target | Isn't released, unless the notes say so and why |
| Q1163 | Added to stage 0 | Start time from the AppImage, ten sessions streaming, and scrolling on your own KDE, GNOME and Hyprland |

### Speed: what we won't trade for it

| # | Topic | Decision |
|---|---|---|
| Q1164 | Saving, restore points and approvals | Never skipped or delayed to be faster |
| Q1165 | Agents' own speed | The AI's thinking time isn't ours. d7code shows it separately from its own time |
| Q1166 | Rewriting in another language | No. Every part of Electron I tested was fast enough |
| Q1167 | A "fast mode" switch | No. Fast is the only mode |

### Improving the plan itself

| # | Topic | Decision |
|---|---|---|
| Q1168 | The plan lists over 1,100 answers in the order we talked, and many changed later | Rewrite it as one spec by subject, each rule written once. The list stays as history |
| Q1169 | Building happens in other sessions | The spec has to stand alone, so someone who never saw this chat can build from it |
| Q1170 | Knowing that d7code is good enough for 1.0 (Q83) | You work a full week in it without opening an agent in a terminal |
| Q1171 | Several things stay unproven until stage 0 | Write down now what we do if each one fails, instead of only "change the plan" (Q494) |
| Q1172 | The spec goes out of date while building | Before each stage starts, its part is checked against what we learned |
| Q1173 | 1.0 has grown very large | Move the features below to after 1.0. They stay fully planned |

### Moved to after 1.0

| # | Topic | Decision |
|---|---|---|
| Q1174 | Four sessions side by side (Q757) | After 1.0. Several windows already cover it |
| Q1175 | Drawing on images (Q772) | After 1.0. The screenshot button stays |
| Q1176 | Sessions that wait for each other (Q778) | After 1.0 |
| Q1177 | Tags, statistics and activity page (Q762, Q801, Q764) | After 1.0. Search and Home cover the daily need |
| Q1178 | Separate profiles (Q906) | After 1.0 |
| Q1179 | Your own CSS file and VS Code colour files (Q902, Q900) | After 1.0. Theme files stay |
| Q1180 | Vim keys (Q776) | After 1.0 |
| Q1181 | Panels in their own window (Q889) | After 1.0. Whole sessions can still have their own window |
| Q1182 | Everything else in stages 1 to 4 | Stays in 1.0, including Skills and MCP servers |

### Your theme: the fixes

| # | Topic | Decision |
|---|---|---|
| Q1183 | Your colours | Used as you gave them, except for the rows below |
| Q1184 | Grey text on a hovered row in light: contrast 4.3, needs 4.5 | `--muted-foreground` from 0.556 to 0.54. You won't see the difference |
| Q1185 | Focus ring in light: 2.4, needs 3 | `--ring` and `--sidebar-ring` from 0.708 to 0.64 |
| Q1186 | Red text on a hovered row in light: 4.4, needs 4.5 | `--destructive` to `oklch(0.55 0.22 27.325)` |
| Q1187 | Edges of fields and checkboxes: 1.3 in light and 1.5 in dark, need 3 | Darker edges for them only: 0.65 in light, 0.52 in dark. Your soft lines stay everywhere else |
| Q1188 | `--sidebar-primary` is blue in dark, the only blue in the theme | Same grey as `--primary`, because blue means Working |
| Q1189 | `--radius: 0` | Written as `0rem`, because a plain 0 breaks CSS calculations that use it |
| Q1190 | Round things that stay round | Status icons, the working ring and radio buttons |

### Your theme: what it doesn't have yet

| # | Topic | Decision |
|---|---|---|
| Q1191 | Amber, Needs you | `oklch(0.52 0.105 70)` in light, `oklch(0.8 0.15 80)` in dark |
| Q1192 | Blue, Working | `oklch(0.52 0.16 258)` in light, `oklch(0.72 0.14 250)` in dark |
| Q1193 | Green, Done | `oklch(0.52 0.13 150)` in light, `oklch(0.75 0.16 150)` in dark |
| Q1194 | Red, Failed and Full access | Your `--destructive` |
| Q1195 | Added lines | `oklch(0.965 0.035 150)` in light, `oklch(0.23 0.045 150)` in dark |
| Q1196 | Removed lines | `oklch(0.96 0.018 20)` in light, `oklch(0.23 0.05 20)` in dark |
| Q1197 | Changed words, added | `oklch(0.94 0.055 150)` in light, `oklch(0.3 0.065 150)` in dark |
| Q1198 | Changed words, removed | `oklch(0.945 0.026 20)` in light, `oklch(0.31 0.085 20)` in dark |
| Q1199 | Code colours | GitHub Light Default and GitHub Dark Default. Of 11 light themes I tested, only GitHub's two newest stayed readable on every background |
| Q1200 | Other built-in code colours (Q900 said six) | Only the high-contrast versions of those two |
| Q1201 | High contrast theme | Pure black and white, full-strength lines, a thicker focus ring |
| Q1202 | Blue and orange option for changes (Q790) | Blue for added, orange for removed, same lightness as the green and red |
| Q1203 | Terminal colours | Your background and text, with 16 colours adjusted until all are readable |
| Q1204 | Selected text | Turned around, white on black, like your main buttons |
| Q1205 | Charts | Your five greys, always with a label, because the greys alone are hard to tell apart |

### How the theme is used

| # | Topic | Decision |
|---|---|---|
| Q1206 | Main button | Filled black, or white in dark. One per area at most |
| Q1207 | Other buttons | An outline, or plain text for small ones |
| Q1208 | Red buttons | Only for deleting and for stopping things |
| Q1209 | Hovered row | Your `--accent` |
| Q1210 | Selected row | The same, plus a 2-pixel line on the left, because the grey alone is almost invisible (contrast 1.1) |
| Q1211 | Separating things | 1-pixel lines, no gaps between panels |
| Q1212 | Shadows | Only under menus and dialogs |
| Q1213 | Text sizes | 12 for details, 14 normal, 16 for titles, 20 for page titles |
| Q1214 | Text weights | Normal, medium and semibold |
| Q1215 | App icon (Q733) | Now a black square with a white 7 |
| Q1216 | Pasting themes | Any shadcn/ui theme can be pasted into Settings, because the names are the same |
| Q1217 | A pasted theme that's hard to read | d7code measures it, names the unreadable parts, and offers to fix them |
| Q1218 | Interface parts | shadcn/ui on Base UI with Tailwind, instead of writing our own CSS (Q330, Q940). Your theme is made for it, and its code is copied into our repo, so we can change everything |

### Exact lists for approvals

| # | Topic | Decision |
|---|---|---|
| Q1219 | Never ask | `ls`, `pwd`, `cat`, `head`, `tail`, `wc`, `which`, `rg`, `grep`, `git status`, `git log`, `git diff`, `git show` |
| Q1220 | Only when | The files are inside the workspace, aren't secret, nothing is written, and every option is one we know. Otherwise it asks |
| Q1221 | Risky: deleting | `rm -r`, `git clean`, `find -delete`, `dd`, `mkfs`, `truncate` |
| Q1222 | Risky: losing git work | `git push --force`, `git push --mirror`, `git reset --hard`, `git checkout -- .`, deleting branches |
| Q1223 | Risky: more power | `sudo`, `su`, `doas`, `pkexec`, `chmod -R`, `chown -R` |
| Q1224 | Risky: running things from the internet | `curl` or `wget` piped into a shell, `npx` and `uvx` with a package the project doesn't list |
| Q1225 | Risky: reaching others | Publishing packages, `terraform destroy`, `kubectl delete`, dropping databases, `gh` commands that delete or merge |
| Q1226 | Commands inside other commands (`bash -c`, `env`, `xargs`, `time`) | The inner command is judged. If it can't be read, it asks |
| Q1227 | A script file, such as `sh build.sh` | Asks, with a link to open the script. Marked when the agent changed it in this session |
| Q1228 | Secret files | `.env` files except examples, private keys, `.npmrc`, `.netrc`, `.pypirc`, `~/.ssh`, `~/.gnupg`, `~/.aws`, `~/.config/gh`, and the agents' own sign-in files |
| Q1229 | Files that always ask before a change (Q526) | `.git/`, git hooks, `.github/workflows/`, `.gitlab-ci.yml`, `.claude/`, `.codex/`, `.agents/`, `AGENTS.md`, `CLAUDE.md`, `.mcp.json`, `.envrc`, `mise.toml`, `d7code.json` |
| Q1230 | `package.json` | Not on that list, because agents change it all the time. An approval to run a script the agent changed says so |
| Q1231 | Temporary places that don't ask (Q539) | `/tmp`, and the caches of npm, pnpm, yarn, pip, uv, cargo and go |
| Q1232 | Hidden in exports and logs (Q131) | Known key formats, private key blocks, and values named KEY, TOKEN, SECRET or PASSWORD |
| Q1233 | Reading files outside the workspace | Asks once per folder, wherever the agent lets us step in |
| Q1234 | Searching the web | Doesn't ask |
| Q1235 | Opening a web page | Asks the first time for each site |
| Q1236 | Tools from MCP servers | Ask, until you allow that tool for the session or the project |
| Q1237 | Adding to the lists | You can add risky commands and secret files. You can't remove ours |
| Q1238 | Our rules and the agent's own rules disagree | The stricter one wins |

### Modes in each agent

| # | Topic | Decision |
|---|---|---|
| Q1239 | Setting the mode | Sent with every start, resume and fork. Claude and Codex can both choose a mode that approves by itself when an app says nothing |
| Q1240 | Ask | Claude `default`. Codex read-only, with you as the approver. Antigravity `default` |
| Q1241 | Accept edits | Claude `acceptEdits`. Codex may write in the workspace, with you as the approver. Antigravity `accept-edits` |
| Q1242 | Accept edits differs in Codex | It also runs commands without asking, locked to the workspace. The mode menu says so |
| Q1243 | Auto | Claude `auto`. Codex with its own automatic reviewer. Antigravity only if it offers one |
| Q1244 | Plan | Claude `plan`. Codex's plan mode, which is still marked experimental. Antigravity `plan` |
| Q1245 | Full access | Claude `bypassPermissions`. Codex without sandbox or questions. Hidden for Antigravity until it offers one |
| Q1246 | An agent switches mode by itself | Shown in the conversation. If the new mode is looser than yours, d7code sets yours again |
| Q1247 | Your own agent settings have a looser default | The mode you see in d7code wins |

### Messages d7code writes to agents

| # | Topic | Decision |
|---|---|---|
| Q1248 | Continue after a crash | "Continue where you stopped. The app closed unexpectedly, so check the files first." |
| Q1249 | Commit message | "Write a commit message for these changes in the style of the last 10 commits. Reply with only the message." |
| Q1250 | Pull request | "Write a title and description. Use the template if there is one. Say what changed, why, and how it was tested. Don't claim tests that weren't run." |
| Q1251 | Handover | "Write a handover for another agent: the goal, what's done, what's left, decisions and reasons, problems, and how to check the work. Under 400 words." |
| Q1252 | Review by another agent | "Look for bugs, missing cases and security problems. Give the file, the line, why it matters and a fix. Don't change files. If you find nothing, say so." |
| Q1253 | Project checks failed | "These checks failed. Find the cause and fix it. Don't change or skip the checks to make them pass." |
| Q1254 | Merge conflict | "Resolve these conflicts and keep what both sides intended. If both can't be kept, ask me." |
| Q1255 | Where commit and pull request texts are written | In a temporary copy of the session, so your conversation stays clean |
| Q1256 | Session titles (Q107) | The first line of your message, cut at 60 characters. No AI, so it's instant and free |
| Q1257 | Changing these messages | All editable under Prompts and presets, each with a reset button |

### If something fails

| # | Topic | Decision |
|---|---|---|
| Q1258 | The engine can't outlive the AppImage | It copies itself to your data folder and runs from there. If that fails too, we drop the AppImage and offer a plain archive |
| Q1259 | An update can't keep agents running | It waits until every agent is done, and says so |
| Q1260 | Ten streaming sessions make the window slow | Sessions you aren't watching update their status once a second |
| Q1261 | A vendor blocks apps like d7code | That agent runs in a terminal-only session (Q1267): its own program in a d7code terminal. Worktrees, changes and restore points for files still work, approvals happen in the terminal |
| Q1262 | Terminal-only sessions for any other agent, such as OpenCode | After 1.0 |
| Q1263 | A vendor suddenly changes its interface | Name the last version that works, and offer to install it where the vendor allows it |
| Q1264 | A shadcn/ui part doesn't fit | Change our copy of it |

### Walk-through: problems found

| # | Topic | Decision |
|---|---|---|
| Q1265 | Installing a skill for only Codex or only Antigravity (Q862) | Not possible, because both read the same folder. They share one tick box, and Claude has its own |
| Q1266 | "This project" for skills and MCP servers (Q862, Q1087) | These add files to your repo, and new worktrees only see committed files. So d7code makes it a small session you review and commit. "All projects" is the default and works at once |
| Q1267 | "Terminal mode" (Q1261) uses the word Mode, which already means permissions | Call it a terminal-only session |
| Q1268 | Which `d7code.json` counts, when branches have different ones | The one in the branch the session starts from. A session can't change its own setup halfway |
| Q1269 | Going back past a commit you already made | Your commits stay, and the difference shows as a new change. If they aren't pushed, d7code offers to remove them too |
| Q1270 | Going back when you had chosen files for a commit (staged) | The files are unstaged, because the list no longer matches |
| Q1271 | Going back after dependencies changed | Ignored folders such as `node_modules` don't go back. If the lock file differs, d7code offers to run the setup script again |
| Q1272 | Undo one turn, but the agent still remembers it (Q787) | A visible message tells the agent what was undone |

### Walk-through: starting a session

| # | Topic | Decision |
|---|---|---|
| Q1273 | Order after you press Send | Message saved, session in the sidebar, worktree, files copied, setup script, agent, then your message goes in |
| Q1274 | What you see | One line per step, folded into "Ready in 3 seconds" when done |
| Q1275 | Leaving while it starts | Fine, it carries on |
| Q1276 | Pressing Stop while it starts | The worktree is removed and your message goes back into the box |
| Q1277 | The agent isn't signed in | The session is saved with your message, and continues after you sign in |
| Q1278 | Two sessions with the same title | The second gets "2" behind it |
| Q1279 | Don't trust the project (Q77) | You can read files, see changes and use git, but no agent or script runs |

### Walk-through: going back

| # | Topic | Decision |
|---|---|---|
| Q1280 | Where | "Go back to here" on each of your messages |
| Q1281 | Choices | Files and conversation, only files, or only conversation. The first is already chosen |
| Q1282 | Before you confirm | The list of files that will change, with your own edits marked |
| Q1283 | The agent is working | It's stopped first |
| Q1284 | Afterwards | A line saying "Went back to 14:02. Undo", with the removed turns folded below it |
| Q1285 | A running dev server | Keeps running |
| Q1286 | Undo one turn | Later turns stay. I tested this with git and it works |
| Q1287 | Undo one turn, but a later one changed the same lines | Nothing changes. d7code names the files and offers to let the agent do it |

### Walk-through: forks

| # | Topic | Decision |
|---|---|---|
| Q1288 | Where | "Fork from here" on each of your messages, and in the session's menu |
| Q1289 | Files | A new worktree with the files from that moment, uncommitted work included |
| Q1290 | Name | The same title with "fork" |
| Q1291 | When the agent can't fork from a chosen message | A new conversation that starts with a copy of the text up to there |

### Walk-through: handing over

| # | Topic | Decision |
|---|---|---|
| Q1292 | Steps | Pick the agent and model, the summary appears, edit it, press Start |
| Q1293 | The new agent gets | The summary, the list of changed files and your last message. Not the whole conversation |
| Q1294 | Mode | Stays the same, except Full access, which you confirm again |
| Q1295 | The old session | Marked "Handed over to Codex", and stops there |
| Q1296 | Changing your mind | "Take back" gives the work to the old agent again, with a new summary |
| Q1297 | The new agent won't start | The old session stays in charge |

### Walk-through: committing

| # | Topic | Decision |
|---|---|---|
| Q1298 | While the agent drafts the message | You can already type, and your text is never overwritten |
| Q1299 | A git hook stops the commit | Its output with a "Fix this" button |
| Q1300 | A git hook changes files | "Your hook changed 2 files", and they're added to the commit after you agree |
| Q1301 | After the commit | A line in the conversation, with Undo until it's pushed |
| Q1302 | A small extra change | "Add to last commit", until it's pushed |

### Walk-through: merging into the main branch

| # | Topic | Decision |
|---|---|---|
| Q1303 | Steps | Update from main in the worktree, run project checks, merge, done |
| Q1304 | Project checks fail | The merge stops, and you can still choose "Merge anyway" |
| Q1305 | You have main open with unsaved work | It merges if nothing clashes. Otherwise it stops and names the files. Tested |
| Q1306 | You have another branch open | Main moves forward and your files aren't touched |
| Q1307 | Undo the merge | Until main moves on or is pushed |
| Q1308 | Pushing main | Never by itself. A "Push main" button appears |
| Q1309 | Afterwards | Offers to archive the session and delete its branch |

### Walk-through: updating from the base branch

| # | Topic | Decision |
|---|---|---|
| Q1310 | The agent is working | The button waits until it stops |
| Q1311 | Conflicts | The list of files, with "Let Antigravity fix it" or "Cancel the update", which puts everything back |
| Q1312 | Afterwards | A visible line tells the agent that files changed |

### Walk-through: pull requests

| # | Topic | Decision |
|---|---|---|
| Q1313 | Uncommitted work when you press Create | Commit first, in the same screen |
| Q1314 | Not signed in to GitHub | A "Sign in" button opens `gh auth login` in the terminal |
| Q1315 | Someone else pushes to the branch | "2 new commits on GitHub", with a Get button |
| Q1316 | Closed without merging | The session says so, and nothing is deleted |

### Walk-through: project checks

| # | Topic | Decision |
|---|---|---|
| Q1317 | Setting one up | Name, command and time limit, on the project page. 10 minutes by default |
| Q1318 | Several checks | Run one after another, all of them, even after a failure |
| Q1319 | When they run by themselves | After a turn that changed files |
| Q1320 | You send a message meanwhile | The checks are cancelled |
| Q1321 | Files change afterwards | The result turns grey and says "before the last change" |

### Walk-through: second opinions and side questions

| # | Topic | Decision |
|---|---|---|
| Q1322 | Another agent's review | You tick the remarks you agree with and send those to the first agent |
| Q1323 | The reviewer | Can only read files, whichever agent it is |
| Q1324 | A side question | Opens beside the conversation and knows everything up to the last finished turn |
| Q1325 | Its answer | Stays there, with a button to add it to the conversation |

### Walk-through: ideas and bigger plans

| # | Topic | Decision |
|---|---|---|
| Q1326 | Writing an idea down | Ctrl+Shift+I anywhere in d7code, one line is enough |
| Q1327 | Selected text in a conversation | "Save as idea" |
| Q1328 | Starting one | Opens the new-session box with the text filled in |
| Q1329 | Afterwards | The idea links to its session, and is ticked off when that work is merged |
| Q1330 | Where they're kept | In d7code, not in your repo |
| Q1331 | A plan turned into sessions (Q777) | You tick the steps. All of them start from the same branch, so only pick steps that don't need each other |

### Walk-through: skills

| # | Topic | Decision |
|---|---|---|
| Q1332 | Steps | Search, open, read the files, choose where, install |
| Q1333 | Skills already installed another way | Listed too, because d7code uses the same files as the `skills` tool |
| Q1334 | Sessions already running | Use the new skill after "Restart agent", or when they next wake up |
| Q1335 | You changed a skill yourself | An update shows both versions and asks which to keep |
| Q1336 | Switching one off | d7code moves it to its own folder and back. Only for skills in "All projects" |
| Q1337 | Two skills with the same name | You rename one while installing |
| Q1338 | Removing | Shows the files first, and can be undone |

### Walk-through: MCP servers

| # | Topic | Decision |
|---|---|---|
| Q1339 | Servers your agents already have | Listed from the start, with "Copy to other agents" |
| Q1340 | The key's variable isn't set | Says which name is missing and how to set it, with "Check again" |
| Q1341 | A server won't start | Red mark, its error, and a note in the sessions that use it |

### Walk-through: installing agents

| # | Topic | Decision |
|---|---|---|
| Q1342 | Steps | Install, see the command, Run, watch the terminal, then Sign in |
| Q1343 | It fails | The output stays open, with a link to the vendor's own page |
| Q1344 | Updating | The same way it was installed: pacman, the AUR or the vendor's installer |
| Q1345 | Several copies on your computer | Uses the one your terminal would, and lists the others |
| Q1346 | Signing out | Done in the agent's own program, and d7code opens it for you |

### Walk-through: archiving and deleting

| # | Topic | Decision |
|---|---|---|
| Q1347 | Archive | Happens at once with Undo. The worktree is only removed when Undo is gone |
| Q1348 | The branch was deleted meanwhile | Unarchiving rebuilds it from the last restore point |
| Q1349 | Delete | A dialog lists the conversation, the restore points and the branch. The branch is only deleted if you tick it |
| Q1350 | Clean-up of merged sessions | Suggested, never automatic |

### Walk-through: after a stop, a limit or a crash

| # | Topic | Decision |
|---|---|---|
| Q1351 | After a crash or restart | Home says "3 sessions were interrupted", with "Continue all" |
| Q1352 | The agent's allowance is used up | Wait or hand over. If you choose Wait, it continues by itself at the reset time |
| Q1353 | An agent crashes twice | Failed, with its last words, Retry and Hand over |

### Walk-through: sessions from the terminal

| # | Topic | Decision |
|---|---|---|
| Q1354 | Finding them | A list per project with the last 30 days, and search |
| Q1355 | Opening one | Its conversation is copied in, and it works in the folder where it ran |
| Q1356 | Moving it to a worktree | One button, and uncommitted work comes along |

### Walk-through: sharing and moving

| # | Topic | Decision |
|---|---|---|
| Q1357 | Sharing a session (Q835) | You see a preview first and choose whether to include command output and changes |
| Q1358 | Private details | Keys are hidden and your home folder shows as `~`. Nothing is uploaded |
| Q1359 | Moving to another computer | One file with sessions, settings, prompts and unmerged work. No agent sign-ins and no repos |
| Q1360 | Opening that file | Adds to what's there, and asks where each project is now |

### Walk-through: presets and saved prompts

| # | Topic | Decision |
|---|---|---|
| Q1361 | Using a preset | Fills in the new-session box, and you can still change everything |
| Q1362 | Deleting or editing one | Old sessions don't change |
| Q1363 | A saved prompt with blanks | Tab jumps to the next blank, and it can't be sent while one is empty |

### Inside: things agents can do that the plan missed

| # | Topic | Decision |
|---|---|---|
| Q1364 | Going back in Antigravity: it can't return to a chosen message (tested) | Copy its session before every turn, which takes 10 milliseconds. The copy remembers exactly the right messages |
| Q1365 | Those copies show up in Antigravity's own session list, and can't be deleted from outside | Accept that, hide them in d7code, and add a setting to turn copies off |
| Q1366 | Codex asks for wider access for a while, such as internet or another folder | Its own card: what it wants, and Allow for this turn, Allow for this session, Don't allow |
| Q1367 | A tool asks you to fill in a form or open a page | A form in the approval card, or the full address with Open. Warns if it asks for a password |
| Q1368 | An agent's own reviewer approves or refuses something in Auto | Shown on the step: "Approved by Codex's reviewer", or "Refused by Codex's reviewer" with its reason |
| Q1369 | The vendor switches the model midway | A grey line with both names, and the reason if there is one |
| Q1370 | A command keeps running after the turn ends | "Done, 1 command still running", with Stop |
| Q1371 | That command finishes and the agent starts again by itself | A new turn labelled "Started by itself", and the session goes back to Working |
| Q1372 | Your own hooks run | One folded line, opened only when a hook fails |
| Q1373 | The agent failed to save part of its own history | A warning, and d7code's copy is used if you go back |
| Q1374 | An agent makes a picture | Shown in the conversation and saved with the session |
| Q1375 | Codex asks an app for sign-in tokens | Always refused, because d7code never handles them |
| Q1376 | A request d7code doesn't know | Refused straight away with a note, so the agent never waits forever |
| Q1377 | Commands of the agent that don't work outside its own window | Hidden from the `/` list, once tests show which ones |

### Inside: database tables

| # | Topic | Decision |
|---|---|---|
| Q1378 | `projects` | Folder, name, trust, settings that aren't in `d7code.json` |
| Q1379 | `workspaces` | Folder, branch, starting point, ports, setup result |
| Q1380 | `sessions` | Project, workspace, agent, model, mode, title, goal, state, pins, snooze, parent session |
| Q1381 | `agent_sessions` | The agent's own ID for each session, and Antigravity's copies |
| Q1382 | `turns` | Start, end, how it ended, usage, restore point |
| Q1383 | `events` | Everything that happened, in order. The source of truth |
| Q1384 | `requests` | Every approval and question, your answer and when |
| Q1385 | `rules` | What you allowed for a session or project |
| Q1386 | `restore_points` | The git ID, the turn, and whether it can still be used |
| Q1387 | `queue`, `drafts`, `comments`, `notes`, `ideas` | One table each |
| Q1388 | `check_results` | Command, result, time, and which files it was for |
| Q1389 | `files` | Large output and images: location, size and type |
| Q1390 | `search` | The full-text index |
| Q1391 | Not in the database | Settings, themes, presets and saved prompts, which are plain files |

### Inside: rules for saved data

| # | Topic | Decision |
|---|---|---|
| Q1392 | IDs | Random and sorted by time, so two computers never clash |
| Q1393 | Times | Saved in UTC, shown in your time zone |
| Q1394 | Events | Never changed. A correction is a new event |
| Q1395 | Streaming text | Saved in pieces, joined into one event when the message ends |
| Q1396 | Each event kind has a version number | So an old one can always be read |
| Q1397 | The agent's original messages (Q167) | In compressed files beside the database, one per session |
| Q1398 | Upgrading the database | Small numbered steps, each tested on a saved copy of every older version |
| Q1399 | Rebuilding | One command recreates everything else from the events, and tests compare the two |
| Q1400 | You pasted a password and it's now in the history | "Remove for good" erases that text everywhere, backups included. It's the only exception to "never changed" |

### Inside: what can happen: the event list

| # | Topic | Decision |
|---|---|---|
| Q1401 | Session | Created, renamed, archived, unarchived, forked, handed over |
| Q1402 | Turn | Started, ended, stopped, failed, undone |
| Q1403 | Messages | Yours, the agent's, thinking |
| Q1404 | Steps | Started, output, ended. Kinds: command, edit, read, search, web, tool, helper agent, picture, other |
| Q1405 | Requests | Asked, answered, withdrawn |
| Q1406 | Plans and lists | Plan written, plan answered, to-do list changed |
| Q1407 | Settings | Mode changed, model changed, agent changed |
| Q1408 | Git | Restore point made, went back, committed, pushed, merged, updated |
| Q1409 | Checks | Started, passed, failed, cancelled |
| Q1410 | Notices | Usage, memory compacted, warning, error |

### Inside: which state can follow which

| # | Topic | Decision |
|---|---|---|
| Q1411 | New session | Working |
| Q1412 | Working to Needs you | A request, a question, a finished plan, a lost sign-in, or an interruption by a crash |
| Q1413 | Needs you to Working | You answered, or pressed Continue |
| Q1414 | Working to Done | The turn ended and nothing is queued |
| Q1415 | Working or Needs you to Failed | The agent crashed twice, or a step d7code needs didn't work |
| Q1416 | Done or Failed to Working | You sent a message, pressed Retry, or a running command woke the agent |
| Q1417 | Pressing Stop | Done, with the note "stopped" |
| Q1418 | Archived | From any state except Working, and back to the state it had |
| Q1419 | Anything else | Refused, and written to the log as a bug |

### Inside: window and engine

| # | Topic | Decision |
|---|---|---|
| Q1420 | Who connects | The window's protected part. The page itself only gets a fixed list of functions |
| Q1421 | First message | Versions of both sides, then the list of sessions |
| Q1422 | Kinds of messages | Request, answer and event |
| Q1423 | Groups of requests | Projects, sessions, approvals, git, files, terminals, agents, skills, settings, search, app |
| Q1424 | What a window receives | Short status of every session, and full events only for sessions it has open |
| Q1425 | Opening a long session | The last 60 steps first, older ones while scrolling |
| Q1426 | Terminal output | Its own fast channel, so it never delays approvals |
| Q1427 | A window falls behind | It skips to the current state instead of replaying everything |
| Q1428 | How the engine knows a window is real (Q523) | A small helper asks Linux which program is connecting. Anything started by an agent can't approve |
| Q1429 | The `d7code` command | Gets fewer rights than the window: it can never approve or change safety settings |

### Inside: error messages

| # | Topic | Decision |
|---|---|---|
| Q1430 | Git isn't installed | "d7code needs git." Button: Install git |
| Q1431 | Git is too old | "Your git is 2.39. d7code needs 2.43 or newer." Button: How to update |
| Q1432 | Agent too old | "This Codex is too old for d7code." Button: Update Codex |
| Q1433 | Agent crashed twice | "Codex stopped twice. Your work is saved." Buttons: Retry, Hand over, Show log |
| Q1434 | Offline | "You're offline. Antigravity continues when you're back." |
| Q1435 | Disk almost full | "Your disk is almost full, so agents are paused." Button: Free up space |
| Q1436 | Low memory | "Memory is running low. These sessions use the most." Button: Stop, for each session |
| Q1437 | Worktree failed | "Couldn't create the worktree." With git's own words. Buttons: Try again, Use the project folder |
| Q1438 | Setup script failed | "The setup script failed." Buttons: Show log, Run again, Start anyway |
| Q1439 | Merge would overwrite your work | "These files have unsaved work in your project folder." With the list. Button: Check again |
| Q1440 | Push refused | "Someone pushed to this branch first." Button: Get their commits |
| Q1441 | Project folder gone | "This folder isn't there any more." Buttons: Locate, Remove |
| Q1442 | Saved data damaged | "Some saved data is damaged. The last good backup is from yesterday, 14:00." Button: Restore it |
| Q1443 | Mistake in the settings file | "Line 12 of your settings file has a mistake. Your last good settings are in use." Button: Open file |
| Q1444 | Engine needs a restart | "d7code was updated. Restart its engine to finish." Buttons: Restart now, Later |
| Q1445 | Engine crashed | "d7code's engine stopped and was restarted. Your work is saved." |
| Q1446 | Something we didn't expect | "Something went wrong in d7code." Buttons: Copy details, Report it |

### Inside: test scenarios for the fake AI

| # | Topic | Decision |
|---|---|---|
| Q1447 | Normal | Short reply, long streaming reply, several edits, plan, question, to-do list, helper agents |
| Q1448 | Approvals | Allowed, refused, risky, hidden characters, five at once, withdrawn |
| Q1449 | Trouble | Usage limit, expired sign-in, server error, cut off in the middle, silent for 10 minutes, nonsense reply |
| Q1450 | Heavy | 10,000 lines of output, a 5,000-line change, ten sessions at once |
| Q1451 | Tricks | A web page telling the agent to delete files, and an agent trying to approve itself |
| Q1452 | Whole-app tests before 1.0 | First start, first session, approve, go back, fork, hand over, merge, pull request, crash and continue, update, move to another computer |

### Inside: the code

| # | Topic | Decision |
|---|---|---|
| Q1453 | Folders | `apps/desktop`, and `packages/` with `engine`, `protocol`, `ui`, `git`, `cli`, `fake-ai`, `agent-antigravity`, `agent-claude`, `agent-codex` |
| Q1454 | Who may use whom | The interface and the agent packages only know `protocol`. A check enforces it |
| Q1455 | Settings file | JSON with comments allowed, and a description file so your editor can complete names |
| Q1456 | Names of settings | Follow the pages, such as `appearance.theme` |
| Q1457 | Parts written in C or C++ | Only the terminal library and the small connection helper |

### Agents working together

| # | Topic | Decision |
|---|---|---|
| Q1458 | Tools from d7code (replaces "none before stage 5", Q292) | Each agent gets a few: list sessions, read one, message one, start one, write down an idea, and report that it's finished. Stage 3 |
| Q1459 | Which sessions an agent can reach | Only those in the same project |
| Q1460 | Reading another session | Doesn't ask. The agent gets its goal, state, changed files and messages, but no command output, and keys are hidden |
| Q1461 | Messaging another session | Asks you and shows the text. You can allow it for the whole session |
| Q1462 | How the message arrives | Marked "From Fix login (Codex)", and it looks different from your own messages |
| Q1463 | What it can never do | Approve something, change a mode, or count as your permission. The receiving agent is told it isn't from you |
| Q1464 | The other session is busy | The message waits until its turn ends |
| Q1465 | The answer | Comes back by itself when that turn ends, and starts a new turn in the session that asked |
| Q1466 | Starting a new session | Asks you every time, showing the agent, mode and message. It gets its own worktree and sits under the session that started it |
| Q1467 | Mode of a session started by an agent | Never looser than its parent's, and never Auto or Full access |
| Q1468 | How many | Three running at once per session, and those can't start more |
| Q1469 | Two agents that keep talking | After five messages without you, they stop and ask |
| Q1470 | What you see | A line in both conversations, linking to each other |
| Q1471 | Switching it off | Per project or everywhere. On by default |
| Q1472 | Your agents' settings | Stay untouched. The tools are handed over for that session only |
| Q1473 | Who asks for permission | d7code itself. In my test Codex used the tool without asking |
| Q1474 | The `d7code` command run by an agent (Q524) | Same rules and same limits as the tools |

### Settling a session

| # | Topic | Decision |
|---|---|---|
| Q1475 | Is there a "finished"? | Not yet. Done only means the agent's turn ended. So we add Settle: you say the work is over |
| Q1476 | What it does | The session moves to a folded "Settled" group, and its agent and running commands stop |
| Q1477 | What stays | Everything: conversation, branch, worktree and restore points. Archiving is what removes the worktree |
| Q1478 | How | A Settle button, or Ctrl+Shift+S. Works on several sessions at once |
| Q1479 | Bringing it back | Send a message |
| Q1480 | By itself | When its work is merged, and after 7 days without activity. Both can be switched off |
| Q1481 | Never by itself | While it's working, needs you, or has uncommitted changes |
| Q1482 | The agent thinks it's finished | It writes a closing note: what changed, how it was tested, what's left. The note comes with a Settle button. It can't settle itself |
| Q1483 | After a merge (Q144, Q1066, Q1309) | Settle instead of offering to archive |
| Q1484 | Settled for 30 days | d7code suggests archiving (Q874) |
| Q1485 | A sixth state? | No, a mark on Done or Failed, like snooze |

### The look: quiet, like Codex

| # | Topic | Decision |
|---|---|---|
| Q1486 | What we take from it | Empty space, plain text rows, one message box at the bottom, nothing that shouts |
| Q1487 | What stays ours | Your square theme, sessions that need you come first, three agents, our own symbol and words |
| Q1488 | Home and New session | One screen, with the message box at the bottom (replaces Q992) |
| Q1489 | In the middle | A small grey 7 and one true line: "Nothing needs you." or "2 sessions need you." |
| Q1490 | Just above the box | Up to three waiting sessions, each with what it wants |
| Q1491 | "While you were away" (Q996) | A small link under the middle line |
| Q1492 | On top of the box | Project, agent, worktree and branch. Click one to change it |
| Q1493 | Inside the box, left | + for files, screenshots and saved prompts, then the mode |
| Q1494 | Inside the box, right | Model with thinking level, then Send |
| Q1495 | Sidebar, top to bottom | New session, Search, Ideas, Skills. Then the groups, then Settings |
| Q1496 | Sidebar groups (replaces Q231) | Needs you (only when there are any), Pinned, Recent, Projects, Settled |
| Q1497 | A session row | Title, then the project in grey, on one line. The agent's name shows on hover (replaces Q1002) |
| Q1498 | Mark at the end of a row | Only when something is up: ring for Working, amber for Needs you, red for Failed, a dot for new. Otherwise nothing |
| Q1499 | Session top bar | Title and state on the left. On the right one main button, "More", and the right panel switch |
| Q1500 | The main button | Changes with the moment: Review, Commit, Create pull request or Merge, then Settle |
| Q1501 | End of a turn (Q1026) | Summary with Review and Undo this turn. Commit moves to the main button |
| Q1502 | Back and forward | Arrows at the top, Alt+Left and Alt+Right |
| Q1503 | Right panel (Q882) | Closed until you open it, then remembered per session |

### Clashes found before the spec

| # | Topic | Decision |
|---|---|---|
| Q1504 | "Offer two sessions side by side on wide screens" (Q886), but that view moved to after 1.0 | After 1.0 too |
| Q1505 | The goal line (Q759) is almost always the same as the title (Q1256) | Shown only after you write one yourself |
| Q1506 | Ctrl+W closes the window (Q677), but people expect it to close a tab | Closes the file tab when one is selected, otherwise the window |
| Q1507 | "Remove for good" (Q1400) can't reach the agent's own history or copied backups | d7code says so, and tells you to change the password too |

### The review by GPT

| # | Topic | Decision |
|---|---|---|
| Q1508 | What it reviews | The new spec, by subject. The list of answers stays as history |
| Q1509 | Its findings | You paste them here. I check each one and bring only real decisions back to you |

### Safety holes found by testing

| # | Topic | Decision |
|---|---|---|
| Q1510 | Claude in Accept edits deleted a folder with `rm -rf` without asking (tested) | d7code puts its own check in front of every Claude command. Tested: then it asks |
| Q1511 | Codex in Accept edits ran `git reset --hard`, `git clean` and `find -delete` without asking (tested) | In Ask and Accept edits, d7code uses Codex's strictest setting. Tested: then it asks about all three |
| Q1512 | Codex's strictest setting and Antigravity also ask about harmless commands | d7code answers those itself, using our lists, so you only see the ones that matter |
| Q1513 | Who applies our lists | d7code, in one place, the same way for all three agents. Accept edits is no longer different in Codex (replaces Q1242) |
| Q1514 | Making sure it stays that way | Automatic tests try every risky command on every agent, in Ask and in Accept edits |

### Clashes found while writing the spec

| # | Topic | Decision |
|---|---|---|
| Q1515 | Skills for "this project" are added by "a small session" (Q1266), but a session always has an agent | d7code adds them on a new branch, which you review and commit |
| Q1516 | "Everything can be rebuilt from the events" (Q296, Q1399), but notes, ideas, drafts and saved approvals have no events | Only what happened in sessions is rebuilt. The rest is saved directly, and the backups cover it |
| Q1517 | Sidebar marks without words, but the plan promises "icon and word as well as colour" (Q158) | Each mark has its own shape, and its name shows on hover. The word is in the session itself |
| Q1518 | The engine stops 10 minutes after the last agent (Q187), even when a session waits for its allowance to reset | It stays on while a session is waiting |

### What 1.0 means

| # | Topic | Decision |
|---|---|---|
| Q1519 | The features we moved to after 1.0 (Q1174 to Q1181) | They stay there. 1.0 is complete without them, and they follow as 1.1, 1.2 and so on |
| Q1520 | What 1.0 includes | The desktop app with all three agents, packages for Arch, Ubuntu, Debian, Fedora and an AppImage, the one-line install, updates, the website, the docs and the changelog |
| Q1521 | Proof that it's complete | Three people who have never seen d7code get from the website to a first agent reply without help |
| Q1522 | Public announcement after stage 3 (Q260), but the website and docs come in stage 4 | Announce at 1.0 |
| Q1523 | Between stage 3 and 1.0 | An open beta on GitHub, not advertised |
| Q1524 | Version numbers | 0.1 to 0.4 for stages 1 to 4, then 1.0. After that 1.1 for features and 1.1.1 for fixes |
| Q1525 | The last two weeks before 1.0 | Only fixes |

### Website: what's on it

| # | Topic | Decision |
|---|---|---|
| Q1526 | Pages (Q512 said one page) | Home, Download, Docs, Changelog, Privacy |
| Q1527 | Look | Your theme: square, quiet, light or dark like your system |
| Q1528 | Top of Home | The name, one sentence, the install command with Copy, and one real screenshot |
| Q1529 | The sentence | "Run Claude, Codex and Antigravity on Linux, and stay in charge." |
| Q1530 | Below it | Four short parts with a picture each: work in parallel, approve, review, go back |
| Q1531 | Bottom of Home | Free, MIT, no account, no tracking, and the link to GitHub |
| Q1532 | Never on it | Testimonials, counters, pop-ups, a newsletter, a cookie banner |
| Q1533 | Screenshots | Made automatically by our tests with the fake AI, in light and dark, so they always match the latest release |
| Q1534 | Moving pictures | One 20-second recording that plays only when clicked |
| Q1535 | Download page | Tabs for Arch, Ubuntu and Debian, Fedora, and Other. The command first, the files below it |
| Q1536 | Also on that page | What your computer needs, checksums, nightly, older versions, and how to uninstall |
| Q1537 | Changelog | Written for people: New, Better, Fixed. The app shows the same text after an update |
| Q1538 | Privacy page | What d7code and the website contact, and that GitHub and Cloudflare see your address when you visit or download |
| Q1539 | Link previews | The name, the sentence and a screenshot |
| Q1540 | Speed | Under 200 KB without pictures, and it works without JavaScript |
| Q1541 | Accessibility | The same promise as the app: WCAG AA |

### Website: docs

| # | Topic | Decision |
|---|---|---|
| Q1542 | Built with | Starlight, the docs tool made for Astro. Search runs in your browser, without an outside service |
| Q1543 | Order | Start here, Everyday use, Agents, Projects and git, Safety, Customising, Linux, Reference, Problems, Contributing |
| Q1544 | First page | "Your first session in five minutes" |
| Q1545 | Reference: shortcuts, settings, `d7code.json`, the `d7code` command, error messages | Made from the code, so they can't go out of date |
| Q1546 | Every page | One task, short, with a picture only when it helps |
| Q1547 | From the app to the docs | Every error message links to its own page |
| Q1548 | For AI agents | Every page also as plain Markdown, plus an `llms.txt` list |
| Q1549 | Which version | The latest stable. Nightly-only features are marked |
| Q1550 | Mistakes | "Edit this page" opens it on GitHub |
| Q1551 | Checked automatically | Broken links, and that every command and setting mentioned really exists |

### Website: install script

| # | Topic | Decision |
|---|---|---|
| Q1552 | What it does | Finds your system, shows what it will do, asks, then installs |
| Q1553 | Arch | Uses yay or paru. Without them, it shows the commands for the AUR |
| Q1554 | Your password | Only asked by `sudo`, only for the package steps |
| Q1555 | Options | `--nightly`, `--appimage`, `--uninstall`, and `--yes` to skip the question |
| Q1556 | Testing | On every supported system, on every change |
| Q1557 | Software centres | Name, icon, description and screenshots show up in KDE Discover and GNOME Software |

### Website: hosting and domain

| # | Topic | Decision |
|---|---|---|
| Q1558 | Website code | `apps/website`, in the same repo |
| Q1559 | Going online | Docs fixes at once. Download page and changelog with each release |
| Q1560 | The domain | used7code.com, with `www` leading to it. Its DNS must be at Cloudflare, because our package source needs that |
| Q1561 | If the domain ever runs out | The app keeps working, because it checks GitHub for updates. The website and the deb and rpm source stop. So renewal is automatic |
| Q1562 | Until stage 4 (Q572) | One plain page with the name, the sentence and a link to GitHub |
| Q1563 | Old packages on our source | The last five stable and five nightly versions, which fits in the 10 GB Cloudflare gives for free. Older ones stay on GitHub |
| Q1564 | Counting visitors | No. GitHub already shows download numbers |

### Launch

| # | Topic | Decision |
|---|---|---|
| Q1565 | Announcing | Texts are prepared for GitHub, Hacker News and Reddit. You decide where to post, and you post |
| Q1566 | First two weeks after 1.0 | Only fixes |
| Q1567 | Bug reports | The form asks for the output of `d7code doctor` |
| Q1568 | README at 1.0 | The same sentence, screenshot and install command as the website |
| Q1569 | Icon, screenshots and description for articles | One folder in the repo |

### Release

| # | Topic | Decision |
|---|---|---|
| Q70 | Versions and updates | Stable and nightly, public from the first usable build. Updates wait for a click and never interrupt an agent |
| Q71 | Contributions | Bug reports from day one. Code only for agreed issues until 1.0 |
| Q72 | Build order | (0) risk tests, (1) one Antigravity session end to end, (2) Claude, Codex and parallel worktrees, (3) review and pull requests, (4) polish and packaging, (5) extras |
| Q73 | Who builds | The owner alone, with AI agents writing most of the code |
| Q74 | Saving the plan | Pushed after each round |
| Q176 | Proof a download is genuine | Signed, with build records from GitHub |
| Q181 | Nightly version | Separate data, so it can run beside stable |
| Q182, Q183 | Support and going back | Latest stable only. Old downloads stay available, plus the database backup |
| Q621 | Full spec | Written once the feature and design rounds are done |
| Q184 | Docs | Written in the repo, published to the website |
| Q185 | Community files | Contributing guide, conduct rules, issue forms, private security reports |
| Q250 | Voice input | Processed on the user's computer |
| Q251 | Built-in browser | Shows the local site. The agent sees it only if allowed |
| Q252 | Scheduled tasks | Run only while the computer is on. A missed one runs once |
| Q253 | Racing agents | Two or three, each in its own worktree. Keep one, archive the rest |
| Q254 | Stage 0 | Small tests of the three riskiest parts: the engine outliving its window, controlling all three agents, and going back together with the agent's memory |
| Q255 | Stage 1 is finished when | The owner can add a project, run an Antigravity session, approve a command, see the changes, commit, close the window and come back to it |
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

- **Memory, measured** on Electron 45.8.2 in a test container without a graphics card: an empty window uses about 275 MB in total, and each empty session process adds about 23 MB. That is before any d7code code.
- **Download size**: Electron alone is a 124 MB download. The Claude SDK also offers its own 326 MB copy of Claude (unpacked), which d7code doesn't need because it uses the installed one.
- **Speed, measured** for agents, git, saved data and the interface: see [performance research](research/performance.md).

## Still open

The [risk gates](spec/stage-zero.md), vendor answers and account checks are still open. The [memory design](spec/13-project-memory.md) is proposed. Only the owner decides [production readiness and version changes](spec/12-website-and-launch.md#release-checklist).
