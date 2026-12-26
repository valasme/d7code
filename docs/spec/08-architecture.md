# Architecture

Agents, terminals and saved data belong to a background program, the engine. Windows only show what it holds.

## Programs and their parts

| # | Topic | Rule |
|---|---|---|
| Q923 | Separate programs | Window, engine, one per agent session, and one for all terminals |
| Q924 | Parts of the engine | Sessions, agents, workspaces, git, terminals, storage, approvals, GitHub, updates |
| Q75 | Background process | Agents run in a separate background program that survives a crash or update of the window ([ADR 6](../adr/0006-separate-background-process.md)). Prototype early |
| Q166 | Window to background process | A private connection only the user's account can reach |
| Q186 | The engine | The background process is called the engine. One per user account, and nightly has its own |
| Q187 | When the engine runs | Starts with the app. Stops 10 minutes after the last window, agent and terminal are gone, but never while a session is waiting for a reset time or a schedule is active |
| Q189 | Engine after an update | Finishes what is running, then restarts as the new version |
| Q190 | Engine crash | The window restarts it. Sessions show Needs you with Continue |
| Q925 | The path of a message | Agent, translated to our format, saved, then shown |
| Q926 | Session states | One written table of allowed changes, fully tested |
| Q928 | Requests from the window | Each has an ID and is safe to repeat |
| Q929 | Git commands | One at a time per project, so they never collide |
| Q930 | Heavy work such as large changes | On separate threads, so nothing freezes |
| Q931 | Outside commands | Always have a time limit |
| Q932 | Known errors | One list, each with its message and fix |
| Q1457 | Parts written in C or C++ | Only the terminal library and the small connection helper |

## Window and engine

| # | Topic | Rule |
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
| Q1420 | Who connects | The window's protected part. The page itself only gets a fixed list of functions |
| Q1421 | First message | Versions of both sides, then the list of sessions |
| Q1422 | Kinds of messages | Request, answer and event |
| Q1423 | Groups of requests | Projects, sessions, approvals, git, files, terminals, agents, skills, settings, search, app |
| Q1424 | What a window receives | Short status of every session, and full events only for sessions it has open |
| Q1425 | Opening a long session | The last 60 steps first, older ones while scrolling |
| Q1426 | Terminal output | Its own fast channel, so it never delays approvals |
| Q1427 | A window falls behind | It skips to the current state instead of replaying everything |
| Q1429 | The `d7code` command | Gets fewer rights than the window: it can never approve or change safety settings |
| Q390 | Between an app update and the engine restart | A new window must work with the previous version's engine |
| Q563 | Files disappear under the engine during an update, or when the AppImage closes | The engine runs from its own copy. Stage 0 tests this |
| Q564 | Agents are always busy, so the engine never restarts | After 24 hours, ask to restart between turns |
| Q348 | Same data opened twice | The second copy refuses |
| Q745 | Old engine copies | Delete all but the current one and any still running |
| Q748 | Two people sharing one computer | Each has their own engine and data |

## Saved data

| # | Topic | Rule |
|---|---|---|
| Q295 | Main records | Projects, workspaces, sessions, turns, events, approvals, restore points |
| Q296 | Source of truth | The list of events. What happened in sessions can be rebuilt from it ([ADR 8](../adr/0008-events-are-the-record.md)). Projects, saved approvals, notes, ideas, drafts and comments are saved directly |
| Q191 | When things are saved | Every message and step is written to disk before it is shown |
| Q192 | Where data goes | Data, settings and logs each in their standard Linux folder. Large output and images are files beside the database |
| Q63 | Storage | Local SQLite in the standard Linux folders |
| Q934 | The database | Only the engine touches it |
| Q935 | Large conversations | Sent to the window in pages |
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
| Q1392 | IDs | Random and sorted by time, so two computers never clash |
| Q1393 | Times | Saved in UTC, shown in your time zone |
| Q1394 | Events | Never changed. A correction is a new event |
| Q1395 | Streaming text | Saved in pieces, joined into one event when the message ends |
| Q1396 | Each event kind has a version number | So an old one can always be read |
| Q1397 | The agent's original messages | In compressed files beside the database, one per session |
| Q1398 | Upgrading the database | Small numbered steps, each tested on a saved copy of every older version |
| Q1399 | Rebuilding | One command recreates sessions, turns, requests, check results and the search index from the events, and tests compare the two |
| Q1400 | You pasted a password and it's now in the history | "Remove for good" erases that text from the events, the search index, the original messages and d7code's own backups. It can't reach the agent's own history or backups you copied elsewhere, so it says that and tells you to change the password too |
| Q167 | Original agent messages | Kept, so old sessions improve as the app does |
| Q298 | Old output | Compressed after 30 days |
| Q299 | Size | Warn at 5 GB, never delete automatically |
| Q302 | Broken settings file | Keep the last good settings and show the faulty line |
| Q303 | Upgrading | Works from any older version directly |
| Q304 | Opening newer data in an older version | Refuse, and point to the right backup |
| Q836 | Backup folder | You can choose one, such as a synced folder |

## Backups

| # | Topic | Rule |
|---|---|---|
| Q194 | Backups | Daily, keeping seven. A quick check at every start and a full one weekly find a damaged database, with an offer to restore |
| Q168 | Database upgrades | Automatic backup first |
| Q533 | Seven daily backups of up to 5 GB | Back up the database only, not large output files |

## Events

| # | Topic | Rule |
|---|---|---|
| Q1401 | Session | Created, renamed, settled, archived, unarchived, forked, handed over, messaged another session |
| Q1402 | Turn | Started, ended, stopped, failed, undone |
| Q1403 | Messages | Yours, the agent's, thinking |
| Q1404 | Steps | Started, output, ended. Kinds: command, edit, read, search, web, tool, helper agent, picture, other |
| Q1405 | Requests | Asked, answered, withdrawn |
| Q1406 | Plans and lists | Plan written, plan answered, to-do list changed |
| Q1407 | Settings | Mode changed, model changed, agent changed |
| Q1408 | Git | Restore point made, went back, committed, pushed, merged, updated |
| Q1409 | Checks | Started, passed, failed, cancelled |
| Q1410 | Notices | Usage, memory compacted, warning, error |

## Technology

| # | Topic | Rule |
|---|---|---|
| Q936 | Electron | Newest version, updated within a month of each big release |
| Q937 | Language | TypeScript, in its strictest setting |
| Q938 | Interface | React 19 |
| Q939 | Accessible components | Base UI, through shadcn/ui |
| Q940 | Styling | Tailwind, as shadcn/ui uses it. Theme variables map directly |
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

## The code

| # | Topic | Rule |
|---|---|---|
| Q377 | Packages in the repo | App, engine, interface, protocol, git, command line, and one per agent |
| Q1453 | Folders | `apps/desktop`, `apps/website`, and `packages/` with `engine`, `protocol`, `ui`, `git`, `cli`, `fake-ai`, `agent-antigravity`, `agent-claude`, `agent-codex` |
| Q1454 | Who may use whom | The interface and the agent packages only know `protocol`. A check enforces it |
| Q1455 | Settings file | JSON with comments allowed, and a description file so your editor can complete names |
| Q1456 | Names of settings | Follow the pages, such as `appearance.theme` |
