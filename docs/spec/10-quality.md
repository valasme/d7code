# Speed, testing and tools

Order of importance when goals clash: never lose work, then speed, then feeling at home on Linux, then more features.

## Exact speed targets

| # | Topic | Rule |
|---|---|---|
| Q69 | Speed targets | Ready in 1 second if opened recently and 2 after a restart, no typing lag with 10 sessions running, smooth at 10,000 messages |
| Q362 | Memory | Under 500 MB for d7code itself with one session open, then at most 50 MB for each extra one. Agents not counted |
| Q363 | Idle processor use | Under 1% |
| Q365 | Showing agent text | Within 0.1 seconds of receiving it |
| Q366 | Search | Under 0.3 seconds across 10,000 sessions |
| Q368 | Reference computer | A 4-core laptop with 8 GB of memory |
| Q1104 | Pressing any button | Visible reaction within 0.05 seconds |
| Q1105 | Typing | Each letter appears in the next picture the screen draws |
| Q1106 | Switching to another session | 0.1 seconds |
| Q1107 | Opening Ctrl+K, and each letter you type in it | 0.05 seconds |
| Q1108 | Scrolling | As smooth as your screen allows, up to 144 pictures a second |
| Q1109 | From Send to the agent having your message | 1 second in an existing session, 2 in a new one, in projects up to 50,000 files |
| Q1110 | Restore point | 0.2 seconds up to 50,000 files, 1.5 seconds at 500,000 |
| Q1111 | Opening the Changes panel | First lines in 0.1 seconds, whatever the size |
| Q1112 | Closing or minimising | d7code draws nothing at all |

## How it stays fast: starting

| # | Topic | Rule |
|---|---|---|
| Q1113 | What appears first | The window with your last screen, from saved data |
| Q1114 | Checking agents | After the window is up, showing the last known result meanwhile |
| Q1115 | Reading your shell's settings | In the background, using last time's result. Gives up after 10 seconds and says so |
| Q1116 | Diagrams, maths, editor and terminal | Loaded the first time you need them |
| Q1117 | Code loaded at start | Under 500 KB, checked automatically |
| Q1118 | Splash screen | None |
| Q1119 | AppImage | Start time tested in stage 0. If it's much slower, we recommend the other packages |

## How it stays fast: screen

| # | Topic | Rule |
|---|---|---|
| Q1120 | Text arriving | Only the unfinished paragraph or code block is redrawn, at most 20 times a second |
| Q1121 | Sessions you're not looking at | Only their status updates, no text is drawn |
| Q1122 | Kept ready in memory | The last 5 sessions you opened. The rest load from disk |
| Q1123 | Code colours | Plain text first, colours follow a moment later |
| Q1124 | A command that prints huge amounts | Keep the first 5 MB and the last 20 MB, and say what was cut |
| Q1125 | Very long lines | Cut at 2,000 characters, with "Show all" |
| Q1126 | Images | Small previews made once, full size on click |
| Q1127 | When changes are worked out | After each turn, and once a second at most while the agent edits and the panel is open |
| Q1128 | Already worked out | Remembered until the file changes |
| Q1129 | Colouring big changes | Visible lines first, on two background threads |
| Q1130 | Moved code and changes inside a line | Added after the change is already on screen |
| Q1131 | The change viewer | Keep `@pierre/diffs`. It showed 50,000 changed lines in under 0.1 seconds |
| Q331 | Long conversations | Only the visible part is drawn |

## How it stays fast: git and saved data

| # | Topic | Rule |
|---|---|---|
| Q1132 | Making worktrees | Several workers at once, which halved the time |
| Q1133 | Several sessions starting together | Two worktrees at a time per project, the rest wait their turn |
| Q1134 | Restore points | Each session keeps a private list of files, about 8 times faster in huge projects |
| Q1135 | Copying dependency folders | Instant copies on Btrfs and XFS, normal copies elsewhere |
| Q1136 | Your git settings | Never changed. Speed options apply only to d7code's own commands |
| Q1137 | Watching files | Only for sessions that are open or working |
| Q1138 | Deleting worktrees | In the background, one at a time |
| Q1139 | Your messages and approvals | Saved immediately |
| Q1140 | Steps and streaming text | Saved together, 20 times a second at most, always before they're shown |
| Q1141 | Search while typing | Newest matches at once, best matches just after |
| Q1142 | Backups, clean-up and compression | Only while idle and not on battery |
| Q1143 | Database growth | Large output stays outside the database, so it stays small |
| Q877 | A repo with 500,000 files | Works. File search and changes stay fast, and instant start stays on if the disk has room |

## How it stays fast: many agents

| # | Topic | Rule |
|---|---|---|
| Q1144 | Your desktop stays smooth | Agents and their commands get lower priority than your other programs |
| Q1145 | Memory limit per session | Half your memory by default, changeable |
| Q1146 | Memory running low | Close idle agents first, then show which sessions use most and let you choose. Never kill a working one by itself |
| Q1148 | Memory hint | "This computer has room for about 6 more agents", shown only when it gets tight |
| Q1149 | Resources page | Memory, processor and disk for each session, with Stop buttons |

## How it stays fast: battery and graphics

| # | Topic | Rule |
|---|---|---|
| Q1151 | On battery | No instant-start rebuilding, backups or clean-up |
| Q1152 | When nothing is happening | No timers and no redrawing, so your processor can sleep |
| Q1153 | No working graphics card | d7code still runs, without animations |
| Q1154 | Screens over 60 pictures a second | Used fully while scrolling, otherwise nothing is redrawn |

## Never traded for speed

| # | Topic | Rule |
|---|---|---|
| Q1164 | Saving, restore points and approvals | Never skipped or delayed to be faster |
| Q1165 | Agents' own speed | The AI's thinking time isn't ours. d7code shows it separately from its own time |
| Q1166 | Rewriting in another language | No. Every part of Electron we [tested](../research/performance.md) was fast enough |
| Q1167 | A "fast mode" switch | No. Fast is the only mode |

## Checking speed

| # | Topic | Rule |
|---|---|---|
| Q178 | Slowdowns | Tests reject a change that makes the app over 10% slower, measured side by side with the old version on the same machine |
| Q1100 | Speed targets per stage | Every stage has to meet its own targets before the next one starts |
| Q1155 | Speed tests | On every change: start, switch session, open changes, stream text, search |
| Q1156 | Exact counts | Tests also count things that never vary, such as parts drawn and database reads |
| Q1157 | Every night | Ten sessions streaming for 30 minutes, checking that memory doesn't keep growing |
| Q1158 | Test data | A generator for 10,000 sessions and for projects with 50,000 and 500,000 files |
| Q1159 | Weak computer | Tests also run with the processor slowed down 4 times |
| Q1161 | `d7code doctor --speed` | Measures start, disk, git and agents on your computer, and names the slowest part |
| Q1162 | A release that misses a target | Isn't released, unless the notes say so and why |
| Q1163 | Added to stage 0 | Start time from the AppImage, ten sessions streaming, and scrolling on your own KDE, GNOME and Hyprland |

## Testing

| # | Topic | Rule |
|---|---|---|
| Q369 | Tools | Vitest for code, Playwright for the whole app |
| Q370 | Recorder | Built in stage 0, and removes personal details |
| Q371 | Crash tests | Kill the engine at random moments and check nothing saved is lost |
| Q372 | Failure cases | Every one listed above gets a fake-agent test |
| Q373 | Desktops | Nightly on GNOME and KDE, all of them before a stable release |
| Q374 | Time limit | Checks on a change finish within 10 minutes |
| Q375 | Unreliable tests | Fixed or removed within a week |
| Q376 | Real agents | A 20-step checklist by hand, on all three, before each stable release |
| Q584 | Checks on every change | The three real agents against our fake AI server |
| Q585 | Imitation agents | Only for failures real agents won't show on request, such as crashes and garbage output |
| Q586 | Fake AI server | Its own package, with test scenarios in readable files |
| Q587 | Agent programs in tests | Downloaded from the vendors at fixed versions, never stored in our repo |
| Q588 | Nightly check | The same tests against the newest agent versions, opening an issue when one breaks |
| Q589 | Usage limits and expired sign-ins | The fake server returns those errors |
| Q590 | The recorder | Kept small: it only notices when an agent's messages change shape |
| Q591 | Release notes | Say which agents were checked with real AI |
| Q177 | Agents changing | A nightly test against their newest versions |
| Q179 | Before each stable release | Orca screen reader check, and a test on every promised system |
| Q1447 | Normal | Short reply, long streaming reply, several edits, plan, question, to-do list, helper agents |
| Q1448 | Approvals | Allowed, refused, risky, hidden characters, five at once, withdrawn |
| Q1449 | Trouble | Usage limit, expired sign-in, server error, cut off in the middle, silent for 10 minutes, nonsense reply |
| Q1450 | Heavy | 10,000 lines of output, a 5,000-line change, ten sessions at once |
| Q1451 | Tricks | A web page telling the agent to delete files, and an agent trying to approve itself |
| Q1452 | Whole-app tests before 1.0 | First start, first session, approve, go back, fork, hand over, merge, pull request, crash and continue, update, move to another computer |

## Tools and checks

| # | Topic | Rule |
|---|---|---|
| Q378 | Package manager | pnpm |
| Q379 | Automatic checks | Types, style, tests and licenses on every change |
| Q955 | Where checks run | GitHub Actions, free for public repos, ARM included |
| Q956 | On every change | Types, style, tests, all three agents with the fake AI, and the app on Wayland and X11 |
| Q957 | Picture tests | Key screens in light and dark at three widths |
| Q958 | Starting development | `pnpm install`, then `pnpm dev` |
| Q959 | Developing without accounts | `pnpm dev:fake` runs the app with the fake AI |
| Q960 | Component gallery | A hidden page showing every part in every state |
| Q961 | Tool versions | Fixed in a mise file |
| Q962 | Library updates | Renovate, once a week |
| Q963 | Release | One tag builds AppImage, deb, rpm and Arch, for Intel/AMD and ARM |
| Q175 | Third-party code | Few packages, locked versions, a week's wait on new releases |
| Q968 | Secrets on GitHub | Only the signing, Arch and package keys, used only by the release job |
| Q969 | Servers of our own | None. The domain is the only cost |
| Q970 | Guides for AI builders | `AGENTS.md`, notes per package, and skills for repeated jobs such as "add a setting" |
