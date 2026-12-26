# Speed, testing and tools

Follow Q11: protect people and their work first, then correctness, speed and Linux integration.

## Exact speed targets

| # | Topic | Rule |
|---|---|---|
| Q69 | Speed targets | Target p95 interactive start under one second warm, two seconds cold on Q368. Test 10 streams and a 10,000-message conversation. Record separately for every package |
| Q362 | Memory | Target under 500 MB for the app with one session plus 50 MB per additional session. Measure whole process-tree proportional memory; report agents and child jobs separately and together |
| Q363 | Idle processor use | Less than 1% of one logical core over five quiet minutes after warm-up, with wakeups reported |
| Q365 | Showing agent text | From first received byte of text to visible committed characters within 100 ms p95. One coordinated flush under Q1140 |
| Q366 | Search | Under 0.3 seconds across 10,000 sessions |
| Q368 | Reference computer | A 4-core laptop with 8 GB of memory |
| Q1104 | Pressing any button | Visible reaction within 0.05 seconds |
| Q1105 | Typing | Measure input-to-paint against one refresh interval with IME and ten active streams. Report missed frames, worst stall and actual refresh rate |
| Q1106 | Switching to another session | 0.1 seconds |
| Q1107 | Opening Ctrl+K, and each letter you type in it | 0.05 seconds |
| Q1108 | Scrolling | At native refresh up to 144 Hz, measure dropped frames and scrolling stalls. At 144 Hz the frame budget is about 6.94 ms |
| Q1109 | Local Send budget | p95 one second on a ready session, two on a new local session up to 50,000 files. Include required saves. Measure and publish external fetch, installation, consent, setup and vendor delay separately and as end-to-end elapsed time |
| Q1110 | Restore point | 0.2 seconds up to 50,000 files, 1.5 seconds at 500,000 |
| Q1111 | Opening the Changes panel | First actual lines within 100 ms p95 on the reference diff. Show progress and size limits for larger files. A placeholder is not a pass |
| Q1112 | Closing or minimising | d7code draws nothing at all |

## How it stays fast: starting

| # | Topic | Rule |
|---|---|---|
| Q1113 | What appears first | The window with your last screen, from saved data |
| Q1114 | Checking agents | After the window is up, showing the last known result meanwhile |
| Q1115 | Reading your shell's settings | Only explicit shell discovery under Q278. Time out after ten seconds with a reason. Do not cache raw shell settings, credentials or project overrides |
| Q1116 | Diagrams, maths, editor and terminal | Loaded the first time you need them |
| Q1117 | Code loaded at start | Measure initial compressed application JS and CSS separately from Electron and lazy modules. Combined budget under 500 KB, report actual installed size too |
| Q1118 | Splash screen | None |
| Q1119 | AppImage | Start time tested in stage 0. If it's much slower, we recommend the other packages |

## How it stays fast: screen

| # | Topic | Rule |
|---|---|---|
| Q1120 | Text arriving | At most 20 updates per second to active streaming content. Paint each committed batch without a second throttling delay |
| Q1121 | Sessions you're not looking at | Only their status updates, no text is drawn |
| Q1122 | Kept ready in memory | At most five recently viewed sessions under a byte budget. Evict earlier under pressure; always preserve drafts and anchors |
| Q1123 | Code colours | Plain text first, colours follow a moment later |
| Q1124 | A command that prints huge amounts | Keep the first 5 MB and the last 20 MB, and say what was cut |
| Q1125 | Very long lines | Collapse after 2,000 characters. Expand retained content only. Mark missing bytes explicitly. Never truncate or auto-approve an oversized request |
| Q1126 | Images | Bound source bytes, decoded dimensions, preview cache and processing time. Never fetch external content for a preview |
| Q1127 | When changes are worked out | After each turn, and once a second at most while the agent edits and the panel is open |
| Q1128 | Already worked out | Key by baseline and content fingerprint. Cancel stale work and revalidate after watcher overflow, wake and before review or integration |
| Q1129 | Colouring big changes | Visible lines first, on two background threads |
| Q1130 | Moved code and changes inside a line | Added after the change is already on screen |
| Q1131 | The change viewer | Use `@pierre/diffs` provisionally. Confirm performance in the installed app with workers and realistic content, not just the isolated benchmark |
| Q331 | Long conversations | Only the visible part is drawn |

## How it stays fast: git and saved data

| # | Topic | Rule |
|---|---|---|
| Q1132 | Making worktrees | Serialize shared metadata under Q929; parallelize checkout of files only within measured memory and disk budgets |
| Q1133 | Several sessions starting together | Up to two independent checkout workers per project after serialized reservations, within Q1147 |
| Q1134 | Restore points | Use the private store in Q138. Benchmark it independently; historical Git index timings do not establish safety or throughput of the new design |
| Q1135 | Copying dependency folders | Probe copy-on-write support per destination. Verify content and available space before a bounded fallback copy |
| Q1136 | Your git settings | Never changed. Speed options apply only to d7code's own commands |
| Q1137 | Watching files | Watch active workspaces; unexpected changes, gaps or re-entry require fresh manifests, not just cached watcher state |
| Q1138 | Deleting worktrees | One at a time after Q1347 rechecks ownership, exclusions, rescue, leases and drift. Never delete based on age alone |
| Q1139 | Your messages and approvals | Saved immediately |
| Q1140 | Steps and streaming text | Use one coordinated 50 ms maximum batching interval for ordinary chunks. Persist before paint. Flush on boundaries. Decisions, dispatch intent and user input bypass batching |
| Q1141 | Search while typing | Newest matches at once, best matches just after |
| Q1142 | Backups, clean-up and compression | Defer routine compression and optional cleanup to idle external power. Show missed backups; prompt at 24 hours overdue. Manual and pre-migration backups remain available |
| Q1143 | Database growth | Budget database and side files together. Show usage, referenced objects and reclaimable space; never silently evict a required point |
| Q877 | A repo with 500,000 files | Measure searches, checks, diffs and recovery on the large fixture. Disable prewarming first when capacity or timing falls short |

## How it stays fast: many agents

| # | Topic | Rule |
|---|---|---|
| Q1144 | Your desktop stays smooth | Agents and their commands get lower priority than your other programs |
| Q1145 | Combined worker budget | Reserve headroom for the desktop and app. Start with a combined worker budget of half physical memory, bounded by actual available capacity. Admit only jobs that fit, split limits by active workload. Report best-effort operation without hard limits |
| Q1146 | Memory running low | Pause new admissions, evict idle jobs first and ask before stopping active ones. Explain that OS or cgroup limits can terminate a process independently |
| Q1148 | Memory hint | Show measured use and pressure, not an exact remaining agent count. Explain any waiting slot |
| Q1149 | Resources page | Memory, processor and disk for each session, with Stop buttons |

## How it stays fast: battery and graphics

| # | Topic | Rule |
|---|---|---|
| Q1151 | On battery | No background prewarming, routine backups or cleanup on battery. Show overdue backup status and allow Q1142 exceptions |
| Q1152 | When nothing is happening | No continuous idle redraw or polling loop. Coalesce the next real deadline for reconnect, snooze, backup and permitted refresh. Cancel unused timers |
| Q1153 | No working graphics card | d7code still runs, without animations |
| Q1154 | Screens over 60 pictures a second | Used fully while scrolling, otherwise nothing is redrawn |

## Never traded for speed

| # | Topic | Rule |
|---|---|---|
| Q1164 | Saving, restore points and approvals | Never skipped or delayed to be faster |
| Q1165 | Agents' own speed | The AI's thinking time isn't ours. d7code shows it separately from its own time |
| Q1166 | Rewriting in another language | Keep Electron, TypeScript and React. Test in production-like packages and isolate heavy work before changing implementation choices |
| Q1167 | A "fast mode" switch | No. Fast is the only mode |

## Checking speed

| # | Topic | Rule |
|---|---|---|
| Q178 | Slowdowns | Compare identical builds except for the change on matched runners. Investigate >10% regression, rerun paired trials twice, block on repeatable regressions beyond noise. Keep raw measurements |
| Q1100 | Speed targets per stage | Every stage has to meet its own targets before the next one starts |
| Q1155 | Speed tests | Fast local-path smoke tests on code changes; controlled benchmark suite on relevant changes and nightly. Documentation changes run document checks |
| Q1156 | Exact counts | Tests also count things that never vary, such as parts drawn and database reads |
| Q1157 | Every night | Ten sessions streaming for 30 minutes, checking that memory doesn't keep growing |
| Q1158 | Test data | A generator for 10,000 sessions and for projects with 50,000 and 500,000 files |
| Q1159 | Weak computer | Tests also run with the processor slowed down 4 times |
| Q1161 | `d7code doctor --speed` | Explicit opt-in benchmark, using disposable local fixtures. No account calls, user project execution or network. `doctor` alone never benchmarks |
| Q1162 | A release that misses a target | Missed required targets block promotion until fixed or the owner explicitly revises the spec and retests. No release-note waiver for safety, recovery, privacy or required platform behavior |
| Q1163 | Added to stage 0 | Start time from the AppImage, ten sessions streaming, and scrolling on your own KDE, GNOME and Hyprland |

## Testing

| # | Topic | Rule |
|---|---|---|
| Q369 | Tools | Vitest for code, Playwright for the whole app |
| Q370 | Recorder | Build during stage 0. Record allowlisted protocol shapes with synthetic inputs and sanitized results. Keep fixtures and assertions, not raw conversations |
| Q371 | Crash tests | Deterministic failures at every save, dispatch, acknowledgment, restore and migration boundary, plus seeded interruptions. Assert durable state and no repeated effect |
| Q372 | Failure cases | Every one listed above gets a fake-agent test |
| Q373 | Desktops | GNOME and KDE nightly. Full declared package, desktop, display server and CPU matrix on each candidate before production |
| Q374 | Time limit | Ten minutes is the target for the fast code-change checks, not the full platform matrix. Measure and publish jobs and queue time before setting a blocking time limit |
| Q375 | Unreliable tests | Assign an owner and expiry within seven days. Preserve coverage while fixing. A flaky safety or recovery test blocks promotion; never delete it to get a pass |
| Q376 | Real agents | Run the [20 real-account checks](stage-zero.md#real-account-checklist) per supported agent and candidate, with a named tester, exact builds and dated outcomes. No saved credentials or customer data |
| Q584 | Checks on every change | Full pinned matrix on adapter or permission changes, nightly and before promotion. Offline synthetic scenarios are required on every code change. No account required to contribute |
| Q585 | Imitation agents | Only for failures real agents won't show on request, such as crashes and garbage output |
| Q586 | Fake AI server | Its own package, with test scenarios in readable files |
| Q587 | Agent programs in tests | Obtain pinned, verified binaries through allowed sources in a separate setup step. Use isolated temporary profiles and prevent test requests leaving the local fake service |
| Q588 | Nightly check | Test latest available builds separately. Record failures without publishing raw data. Do not silently upgrade supported combinations |
| Q589 | Usage limits and expired sign-ins | The fake server returns those errors |
| Q590 | The recorder | Record sanitized protocol shapes to track compatibility. Independent checks verify effects, not the recorder |
| Q591 | Release notes | Publish the exact tested combinations, unmet requirements, unavailable options and dated account results. No implied parity |
| Q177 | Agents changing | A nightly test against their newest versions |
| Q179 | Before each stable release | Stage 1 includes Orca, keyboard and narrow-window checks. Every production candidate repeats those on the promised systems |
| Q1447 | Normal | Short reply, long streaming reply, several edits, plan, question, to-do list, helper agents |
| Q1448 | Approvals | Allowed, refused, risky, hidden characters, five at once, withdrawn |
| Q1449 | Trouble | Usage limit, expired sign-in, server error, cut off in the middle, silent for 10 minutes, nonsense reply |
| Q1450 | Heavy | 10,000 lines of output, a 5,000-line change, ten sessions at once |
| Q1451 | Tricks | A web page telling the agent to delete files, and an agent trying to approve itself |
| Q1452 | Whole-app tests before production | First start, approve and deny, stop, restore, fork, handover, merge, PR, crash recovery, update and migration. Verify opt-outs, failures and memory boundaries too if adopted |

## Tools and checks

| # | Topic | Rule |
|---|---|---|
| Q378 | Package manager | pnpm |
| Q379 | Automatic checks | Check documentation on every change. Code changes also require types, style, tests and license checks under Q956 |
| Q955 | Where checks run | GitHub Actions where supported. Confirm runner availability and cost. Use real target hardware for desktop, portal, GPU and performance claims |
| Q956 | On every change | Four levels: documentation references and consistency; fast code checks with types, style, deterministic safety and packaged smoke; affected and nightly matrix under Q584; full production evidence under Q376 and Q179 |
| Q957 | Picture tests | Key states at 480, 1000 and 1440 CSS px in light and dark, plus contrast, zoom, breakpoints and focus. Keep QA snapshots separate from launch captures |
| Q958 | Starting development | `pnpm install`, then `pnpm dev` |
| Q959 | Developing without accounts | `pnpm dev:fake` runs the app with the fake AI |
| Q960 | Component gallery | Development-only gallery with focused, disabled, pending, failed and empty states. Exclude from distributed builds |
| Q961 | Tool versions | Fixed in a mise file |
| Q962 | Library updates | Renovate, once a week |
| Q963 | Release | Build signed candidates from a pinned commit and immutable build manifest, not a moving tag. Test each format on x86_64 and arm64. No public tag or release until Q1524 |
| Q175 | Third-party code | Lock dependencies and review updates. Normally wait a week; document urgent exceptions for security fixes. Never skip verification |
| Q968 | Secrets on GitHub | Isolate release signing from untrusted builds and forks. Require reviewed immutable inputs, least privilege, protected manual approval, key rotation and revocation drills |
| Q969 | Servers of our own | No app service. Budget for domain, storage, operations, runners, signing and recovery. Monitor usage and preserve independent fallback downloads |
| Q970 | Guides for AI builders | `AGENTS.md`, notes per package, and skills for repeated jobs such as "add a setting" |

## Measuring a candidate

Pin hardware, OS, CPU governor, power mode, display and refresh, package, dependency versions and fixture revision. Record 30 cold and 30 warm trials per target path on the reference machine. Report median, p95, maximum and failure count; never discard timeouts. Compare equivalent runs against the previous known build. Record installed size, process-tree peak, idle use, durable write time, first real paint and actual readiness separately. Fixture generation and saved-state preparation happen outside the timed interval. A first-run test starts at Download and includes all preparation.

For the fake backend, isolate credentials and egress. For each platform and mode, record the requested action, actual question, reviewer, decision, execution status, return code and before/after content. Use a changed tracked file, known test marker and positive control. An absent prompt, unsupported feature, timeout or missing response never proves an effect. Keep the scenario and expected result after the prototype UI is discarded.

Full release checks include the [stage 0 matrix](stage-zero.md), packaged native modules, matching schema and engine builds, signed upgrades, rollback, offline inspection, memory and redaction boundaries, and reproducible fixtures across all three agents. A green fast suite alone is insufficient.
