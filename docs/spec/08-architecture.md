# Architecture

Agents, terminals and saved data belong to a background program, the engine. Windows only show what it holds.

## Programs and their parts

| # | Topic | Rule |
|---|---|---|
| Q923 | Separate programs | Window, engine, one per agent session, and one for all terminals |
| Q924 | Parts of the engine | Sessions, agents, workspaces, git, terminals, storage, approvals, GitHub, updates |
| Q75 | Background process | A separate engine must survive window loss. Test complete packaged runtime and update behavior before promising background work ([ADR 6](../adr/0006-separate-background-process.md)) |
| Q166 | Window to background process | User-private, role-separated channels. CLI, agents, renderer and approval host do not share authority |
| Q186 | The engine | One engine writer per OS user, channel and profile. Share only project collision locks across channels |
| Q187 | When the engine runs | Start on a trusted interactive launch. Stop ten minutes after all windows and jobs close, except tracked waiting deadlines. Scheduled jobs are future scope. Status queries never start it |
| Q189 | Engine after an update | Stop new admissions, drain jobs and requests, checkpoint, confirm a usable backup, then switch. Never force a busy upgrade |
| Q190 | Engine crash | Reattach to a live engine. If none survives, the next trusted launch obtains the lock and reconciles under Q76. No promise of automatic restart when headless |
| Q925 | The path of a message | Agent, translated to our format, saved, then shown |
| Q926 | Session states | One written table of allowed changes, fully tested |
| Q928 | Requests from the window | Give mutations a stable operation ID and input fingerprint. Store intent and a receipt. Repeat returns the known result; ambiguous effects require reconciliation, never a second submission |
| Q929 | Git commands | Serialize shared Git mutations and ref reservations per repository across channels. Permit bounded independent reads and checkout of isolated files after reserving a pinned base and worktree metadata |
| Q930 | Heavy work such as large changes | On separate threads, so nothing freezes |
| Q931 | Outside commands | Bound one-shot utilities and checks. User-visible terminals, owned servers and agents may run until stopped. Silence alone does not justify termination |
| Q932 | Known errors | Record cause, known effect, safe action, disclosure-safe detail and help anchor per error code. Unknown is a valid outcome |
| Q1457 | Native dependencies | Track the terminal library and any required isolation or desktop helpers by platform. Test installed ABI and ownership. A caller-ID helper cannot authenticate a human action |

## Window and engine

| # | Topic | Rule |
|---|---|---|
| Q265 | Connection | Private local runtime directory with owner-only socket. Enforce role separately under Q1428. No inherited control handles |
| Q266 | Message format | Versioned JSON with shape, byte and rate limits in both directions. Validate role, operation, session ownership, generation and recipient on every call |
| Q267 | A window reconnects | Snapshot at sequence N, including every pending decision. Resume strictly after N. On gaps discard stale view data and fetch a new snapshot |
| Q268 | Several windows open | One durable decision transition under Q128 for all views. Reject stale answers, mismatched content or revoked authority |
| Q269 | Streaming text | Sent in small batches, not word by word |
| Q270 | A slow or frozen window | Bound each window’s queue and disconnect a lagging view without blocking durable writes or decisions |
| Q271 | Versions don't match | Negotiate supported protocol and schema ranges before sending data. If incompatible do not write. Offer the matched version or a safe drain, never interrupt jobs |
| Q272 | `d7code` command | Commands, rights and startup behavior are defined once in [Linux](09-linux.md). Generate help and JSON schemas from that contract |
| Q273 | Approving from the command line | Not possible, so scripts can't approve things |
| Q1420 | Who connects | Only an isolated trusted host connects. No renderer Node access. Enforce sandbox, restrictive content policy, local app origin and validated frame identity. Expose individual checked functions, not raw IPC |
| Q1421 | First message | Authenticate role and generation, agree protocol range, then send only authorized state. Never send a session list before this step |
| Q1422 | Kinds of messages | Request, answer and event |
| Q1423 | Groups of requests | Projects, sessions, approvals, git, files, terminals, agents, skills, settings, search, app |
| Q1424 | What a window receives | Short status of every session, and full events only for sessions it has open |
| Q1425 | Opening a long session | Last 60 steps for display plus all open requests and current state regardless of age |
| Q1426 | Terminal output | Bound terminal queues separately. Mark lost display output, not lost command state. Reconcile jobs after a shared PTY-host failure |
| Q1427 | A window falls behind | Replace its view at a confirmed sequence under Q267. Never drop an unresolved request |
| Q1429 | The `d7code` command | May read limited status or request a trusted window action. Never approve, loosen rights, export sensitive data, change memory or trigger a privileged side effect on its own |
| Q390 | Between an app update and the engine restart | Keep compatibility with the preceding build during drain or hold the new UI. Check by protocol and schema, not product version |
| Q563 | Files disappear under the engine during an update, or when the AppImage closes | Stage and verify a complete versioned runtime including native helpers and lazy assets on local storage. Launch atomically from it, not from the AppImage mount. Test fuses, permissions and late loads in stage 0 |
| Q564 | Agents are always busy, so the engine never restarts | After 24 hours offer a safe maintenance window. Never force a busy restart |
| Q348 | Same data opened twice | Atomically acquire one writer lock. A second launch attaches or refuses. Reconcile stale locks only after proving the owner and its jobs have exited |
| Q745 | Old engine copies | Remove only verified unused runtime copies. Retain the last known good one until upgrade and recovery checks pass |
| Q748 | Two people sharing one computer | Each has their own engine and data |

## Saved data

| # | Topic | Rule |
|---|---|---|
| Q295 | Main records | Projects, workspaces, sessions, turns, events, approvals, restore points |
| Q296 | Source of truth | Events rebuild the session timeline, state, turns, requests, results and search over event data. Keep project identity, memberships, workspace leases, trust, grants, queue contents, drafts, notes, comments, ideas, file manifests and any project memory in explicit tables. Reconcile them; replay never executes actions |
| Q191 | When things are saved | Persist each displayed message chunk, action and receipt before showing it as saved. Separate transient unsaved editor state visibly. Stop on write failure |
| Q192 | Where data goes | Private local storage follows [Q699–Q706](09-linux.md). Write side files atomically, verify and link by manifest before confirming. Reconcile interrupted writes at startup |
| Q63 | Storage | Local SQLite in the standard Linux folders |
| Q934 | The database | The engine alone writes or migrates the database. No UI or CLI opens it directly. Require a local volume suitable for journal locking |
| Q935 | Large conversations | Sent to the window in pages |
| Q1378 | `projects` | Folder, name, trust, settings that aren't in `d7code.json` |
| Q1379 | `workspaces` | Folder, branch, starting point, ports, setup result |
| Q1380 | `sessions` | Project, workspace, agent, model, mode, title, goal, state, pins, snooze, parent session |
| Q1381 | `agent_sessions` | The agent's own ID for each session, and Antigravity's copies |
| Q1382 | `turns` | Trigger, input IDs including redirects, previous completed boundary, vendor IDs, terminal reason, usage with source and recovery manifest |
| Q1383 | `events` | Per-session monotonic sequence, unique event and operation IDs, version, actor, reason and redacted payload reference. No authoritative order from wall time |
| Q1384 | `requests` | Every request with bound scope, generation, fingerprints, timestamps, actor, resolution and separate delivery/effect status |
| Q1385 | `rules` | Only eligible grants with scope, revision and expiry. Do not restore live authority from backups or imports |
| Q1386 | `restore_points` | Independent manifest ID, base history, index, staged and working states, exclusions, verification and vendor boundary. No private project ref |
| Q1387 | `queue`, `drafts`, `comments`, `notes`, `ideas` | One table each |
| Q1388 | `check_results` | Candidate content, recipe, environment and input fingerprints, execution time, required flag, exit status and validity |
| Q1389 | `files` | Local object location, content ID, size, type, ownership, retention, completeness and deletion status |
| Q1390 | `search` | Derived redacted text and event anchors. No raw output, credentials, private notes or project-memory entries in general search |
| Q1391 | Not in the database | Settings, themes, presets and saved prompts, which are plain files |
| Q1392 | IDs | Opaque unique IDs; check collisions on import. Use sequence numbers for order and separate build IDs for compatibility |
| Q1393 | Times | Saved in UTC, shown in your time zone |
| Q1394 | Events | Append corrections and finalization records. Privacy erasure is the explicit exception: remove payloads and derived copies, retain only a content-free marker |
| Q1395 | Streaming text | Append numbered chunks once. A final event references them; never rewrite the prior events on completion. Retain marked partial text after interruption |
| Q1396 | Each event kind has a version number | Validate versions. Support migrations and inert unknown notices. Incompatible state or permission events stop replay safely |
| Q1397 | The agent's original messages | Raw vendor payloads are off by default. Diagnostic captures require explicit selection, redaction, a short expiry and a deletion manifest. No credentials or login sessions |
| Q1398 | Upgrading the database | Independently numbered schema migrations, tested from each supported older schema on copies. Back up consistently and roll back interrupted upgrades before admitting writers |
| Q1399 | Rebuilding | Replay the promised projections from retained events without I/O effects. Compare after each interruption and deletion, reconcile direct state and blobs, invalidate authority and mark uncertain jobs for review |
| Q1400 | Remove saved content | Block new use first. Apply a resumable erasure job to payloads, drafts, projections, FTS, logs, side files, derived memory, retained copies and app-managed backups. Rebuild or retire affected backups, verify and list unresolved copies. Suppress deleted records on restore. No forensic-erasure or vendor deletion promise. Explain external copies and credential rotation |
| Q167 | Original agent messages | Retain normalized, minimized events. Never keep a second unrestricted transcript to improve rendering |
| Q298 | Old output | Compressed after 30 days |
| Q299 | Size | Warn at 5 GB, never delete automatically |
| Q302 | Broken settings file | Keep the last good settings and show the faulty line |
| Q303 | Upgrading | Migrate only tested schema paths, on copies first. Refuse unknown versions without changing them |
| Q304 | Opening newer data in an older version | Refuse unsafe downgrade. Offer inspection and a verified compatible backup only if one exists |
| Q836 | Backup folder | Explicit backup destinations may leave the device. Explain disclosure and restore limits. Never move the live database, sockets or control channels into a synced location |

## Backups

| # | Topic | Rule |
|---|---|---|
| Q194 | Backups | Aim daily, keep the last seven successful sets. Show overdue, last success and last verified restore. Quick integrity check on launch, full check weekly. Offer only known usable backups. Support manual backup even on battery |
| Q168 | Database upgrades | Upgrade requires a verified pre-migration recovery set. Test rollback to a separate profile before switching the writer |
| Q533 | Backup scope | Use the SQLite online backup interface plus a consistent manifest. Distinguish database-only from full recovery with referenced blobs, independent points and base data. Show coverage, omissions, space and vendor limits. No live authority on restore |

## Events

| # | Topic | Rule |
|---|---|---|
| Q1401 | Session | Create, rename, goal edit, pin, snooze, mark read, settle, reopen, archive, unarchive, fork, transfer ownership, send, interrupt, recover and delete. Include reason and prior/next state |
| Q1402 | Turn | Trigger, start, redirect, pause, stop, completion, failure, interruption and undo. Preserve the last known effect separately |
| Q1403 | Messages | User inputs, normalized provider replies, disclosed summaries and chunk completion. Private scratch reasoning is not a message type |
| Q1404 | Steps | Started, output, ended. Kinds: command, edit, read, search, web, tool, helper agent, picture, other |
| Q1405 | Requests | Asked, authorized or denied, withdrawn, invalidated, delivery confirmed or outcome uncertain. Never reissue on replay |
| Q1406 | Plans and lists | Plan written, plan answered, to-do list changed |
| Q1407 | Settings | Mode, rights, model, capability change, grant invalidation, agent or account change; no tokens |
| Q1408 | Git | Save, exclusions, verification, rescue, restore phases, reconciliation, commit, push, merge and update. Include observed identifiers, not inferred success |
| Q1409 | Checks | Started, passed, failed, timed out, cancelled, stale, skipped and advisory override with candidate and reason |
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
| Q1455 | Settings file | Versioned, validated JSON with comments for preferences. Store protected decisions separately. Schema and reference share a source |
| Q1456 | Names of settings | Stable keys with migration aliases, independent of page labels |

## Consistency and recovery

Record operation intent, event sequence and displayed state transactionally. A vendor or Git side effect happens outside that transaction. Reconcile its separate receipt by operation ID and actual state. An uncertain effect blocks re-dispatch. Store presentation-only data separately from authority. Content deletion and retention checks precede reconstruction.

For a backup, pin the database snapshot and referenced objects against collection. Write a temporary manifest, check bytes and versions, then publish atomically. Verify by restoring into an empty, offline profile. Do not trust an older copy to decide permissions, project memory or deletions. Require the latest removal record or quarantine the import for explicit review. Never overwrite the only readable source. A backup on the same disk does not protect against loss of that disk.
