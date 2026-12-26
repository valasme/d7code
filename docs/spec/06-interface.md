# The interface

Quiet and clean, somewhat like the Codex app, with our own touches: the owner's square [theme](../design/theme.md), and sessions that need you come first.

## The look

| # | Topic | Rule |
|---|---|---|
| Q1486 | What we take from it | Empty space, plain text rows, one message box at the bottom, nothing that shouts |
| Q1487 | What stays ours | Your square theme, sessions that need you come first, three agents, our own symbol and words |
| Q756 | Theme files | Stage 4. Preview validated token files and apply only after checks under Q1216 and Q1217. Invalid reloads leave the last good theme in place |
| Q1199 | Code colours | Use GitHub Light Default and GitHub Dark Default after contrast checks. The [one-sample comparison](../design/theme.md) is not proof for every language or background |
| Q1200 | Other built-in code colours | Only the high-contrast versions of those two |
| Q1201 | High contrast theme | Pure black and white, full-strength lines, a thicker focus ring |
| Q1202 | Blue and orange option for changes | Blue for added, orange for removed, same lightness as the green and red |
| Q1203 | Terminal colours | Define normal and bright ANSI palettes per theme, plus foreground, background, cursor and selection. Validate text and inverse states on supported surfaces |
| Q1204 | Selected text | Turned around, white on black, like your main buttons |
| Q1205 | Charts | Your five greys, always with a label, because the greys alone are hard to tell apart |
| Q1206 | Main button | Filled black, or white in dark. One per area at most |
| Q1207 | Other buttons | An outline, or plain text for small ones |
| Q1208 | Red buttons | Only for deleting and for stopping things |
| Q1209 | Hovered row | Your `--accent` |
| Q1210 | Selected row | The same, plus a 2-pixel line on the left, because the grey alone is almost invisible (contrast 1.1) |
| Q1211 | Separating things | 1-pixel lines, no gaps between panels |
| Q1212 | Shadows | Only under menus and dialogs |
| Q1213 | Text sizes | 12 for details, 14 normal, 16 for titles, 20 for page titles |
| Q1214 | Text weights | Normal, medium and semibold |
| Q1216 | Pasting themes | Accept a documented, versioned subset of color tokens only. Reject raw rules, external resources, unsafe values and unknown security-sensitive tokens. Keep trusted controls separate |
| Q1217 | A pasted theme that's hard to read | Check actual text, focus, status and control pairs against every supported backing. Preview corrections. Reject unreadable combinations and keep the last good theme |
| Q1218 | Interface parts | shadcn/ui on Base UI with Tailwind ([ADR 11](../adr/0011-shadcn-ui.md)). The theme uses its names, and its code is copied into our repo, so everything can be changed |
| Q723 | Text font | Bundle Inter locally, including notices and italic styles. Keep the system fallback |
| Q724 | Code font | Bundle JetBrains Mono locally, including terminal bold and italic faces and notices |
| Q725 | Icons | Lucide |
| Q728 | Colour | Only for status, changes (added, removed) and warnings |
| Q730 | Spacing | Steps of 4 pixels, with 32-pixel rows |
| Q732 | Movement | Under 0.15 seconds, and only to show what changed |
| Q733 | App icon | A black square with a white 7 |
| Q816 | Nightly icon | Distinct tile color, corner cutout and launcher name. Verify without color. See the [production asset list](../review/assets.md) |
| Q228 | Status colours | Amber Needs you, blue Working, green Done, red Failed and Full access |

## Behaviour everywhere

| # | Topic | Rule |
|---|---|---|
| Q827 | Clicks | React at once, even if the work takes longer |
| Q828 | Working | The only thing that moves by itself is a small ring |
| Q829 | Finishing | A quiet change of icon, no celebration |
| Q830 | Long lists | Never jump while you're reading |
| Q831 | Text selection | Native selection where mounted plus keyboard range copy from stored content across virtualized rows |
| Q832 | Right-click | Always offers something useful |
| Q833 | Every button | Prefer visible words. Every button has an accessible name and a focus indicator. Hover cannot be the sole explanation |
| Q834 | Numbers | Line up in columns |
| Q823 | Tooltips | Show on keyboard focus too, with the actual mapped shortcut where one exists |
| Q824 | Undo after an action | Offer Archive Undo for ten seconds. Q32 and Q1347 still control removal. Durable recovery is independent of this notice |
| Q825 | Hints for new users | One quiet line in empty places, never pop-ups |
| Q892 | Special words | Hover for a plain explanation, such as what a worktree is |
| Q893 | Every error | Comes with a button that helps |
| Q894 | Waiting over 1 second | Show progress. Over 5 seconds, say what's happening |
| Q895 | Long jobs | Offer cancellation where safe. Distinguish requested, stopped, completed and unknown. Do not imply rollback after submission |
| Q896 | Dropping files on the window | Preview a folder as a candidate project, a file as an attachment. Never implicitly trust, send, cross scopes or execute |
| Q332 | Icons | One open-source set, bundled |
| Q333 | Zoom | 80% to 200% |
| Q334 | Dates and numbers | Follow your system |
| Q335 | Error messages | One error code per cause, verified facts, safe action, sanitized details and stable help link. Use neutral wording when the cause or retry safety is unknown |
| Q336 | Destructive actions | Explicit scope and confirmation plus verified rescue where possible. Never default to discarding unverified data |
| Q337 | Loading | Show saved data at once, never a blank screen |
| Q338 | Empty screens | Say what to do next |
| Q339 | Right-click menus | The same actions as Ctrl+K |
| Q340 | Bare window managers | Work without missing desktop features, and say once what's missing |
| Q613 | Dialogs | Inside the window, so tiling desktops don't scatter them |
| Q1090 | What gets a dialog | Only what you can't undo or shouldn't miss: deleting, force push, Full access, trusting a project, losing unsaved edits, and stopping something that's running |
| Q1091 | Default button in a dialog | Default to cancel or the least destructive choice in dialogs. No default approval |
| Q329 | Middle-click paste | Works as Linux users expect |
| Q471 | Tone | Short and plain, no jokes in errors |
| Q472 | What we call agents | By name, never "the AI" |
| Q473 | Claude's name | "Claude", since Anthropic doesn't allow "Claude Code" |

## Layout and window

| # | Topic | Rule |
|---|---|---|
| Q56 | Layout | Sessions left, conversation centre, changes, files and terminal right |
| Q1503 | Right panel | Closed until you open it, then remembered per session |
| Q882 | Above 1400 CSS px | Optional third pane only if all minimums fit, otherwise use the smaller layout |
| Q883 | 1000–1400 CSS px | Adaptive split, with details replacing a pane when there is insufficient space |
| Q884 | 700 to below 1000 CSS px | Compact icon rail with accessible names. Stack when minimums fail |
| Q885 | Below 700 CSS px | One pane with Back. Base all breakpoints on available width after zoom, not outer window size |
| Q887 | Tall screens | Dock below only when enough usable height remains. Prefer one reachable pane to clipped controls |
| Q888 | Right panel tabs | Changes, Files, Terminal, Pull request, Notes |
| Q890 | Settings | A full page in the main window |
| Q891 | Lost your layout | "Reset layout" in the command menu |
| Q155 | Small and tiled windows | Support 480 px tiled windows and reflow regular content to 320 CSS px. At higher zoom stack earlier, keep actions reachable even below 320. Isolate horizontal scrolling to necessary content |
| Q154 | Several windows | Any session can have its own |
| Q233 | Panels | Remember their size and whether they were open |
| Q397 | Title bar | Our own slim bar with your desktop's window buttons, or the system's title bar as a setting |
| Q399 | Status bar at the bottom | None |
| Q400 | Name in the taskbar | Generic app and channel name by default. Only show a session title after opt-in |
| Q817 | Reading width | Text never wider than about 80 characters |
| Q818 | Focus mode | F11 hides secondary panes. Never hide Stop, access mode or pending decisions |
| Q819 | Collapsed sidebar | A thin strip of status icons |
| Q822 | File names | Offer the same preview on focus or explicit activation. Obey the file access policy |
| Q826 | Window size | Remembered. Position too, where the desktop allows |
| Q904 | Right panel | Reorder and hide tabs |
| Q1502 | Back and forward | Arrows at the top, Alt+Left and Alt+Right |

## Home

| # | Topic | Rule |
|---|---|---|
| Q1488 | Home and New session | One screen, with the message box at the bottom |
| Q1489 | In the middle | Small gray 7 and accurate global count with snoozed and filtered totals. No “nothing” message when a blocked session is hidden |
| Q1490 | Just above the box | Up to three active sessions plus access to all waiting and snoozed items. Count from Q40 |
| Q1491 | "While you were away" | A small link under the middle line |
| Q1492 | On top of the box | Project, agent, worktree and branch. Click one to change it |
| Q994 | Approving from Home | No, one click opens the session at the request |
| Q997 | First day, no sessions yet | Only the new-session box and one line of help |
| Q897 | Pasting a repo link on Home | Offers to clone it |

## Sidebar

| # | Topic | Rule |
|---|---|---|
| Q1495 | Sidebar, top to bottom | New session, Search, Ideas, Skills. Then the groups, then Settings |
| Q1496 | Sidebar groups | Needs you (only when there are any), Pinned, Recent, Projects, Settled |
| Q1497 | A session row | One-line title and project. Reveal agent and full title on focus, touch or hover and in the accessible name |
| Q1498 | Mark at the end of a row | Distinct named shapes: working ring, amber attention, failure cross and unread dot. Show on focus as well as hover. Give reduced motion a static state |
| Q1000 | Each group | Has a heading with its count and can be folded |
| Q1003 | Indented sessions | Fold finished children but surface their unresolved work even under folded parents |
| Q1004 | Seeing only one project | A picker above the list |
| Q1005 | Width | Allow 200–400 px within the available budget. Provide keyboard resizing and reset. Collapse before cutting off the conversation |
| Q1006 | Right-click a session | Rename, Pin, Snooze, Fork, Hand over, Run again, Share, Settle, Archive, Delete |
| Q403 | Renaming | F2 or double-click |
| Q404 | Several at once | Select with Shift or Ctrl, then archive or delete together |
| Q405 | Own order | No, only pins |
| Q406 | Archived sessions | On their own screen, with search |
| Q903 | Sidebar rows | Choose which details show |

## Session top bar

| # | Topic | Rule |
|---|---|---|
| Q1499 | Session top bar | Title and state on the left. On the right one main button, "More", and the right panel switch |
| Q1500 | The main button | Choose Review, Commit, Create pull request, Merge or Settle from verified state. Never replace the action under focus. Revalidate on activation |
| Q1011 | Branch name | Click to copy |
| Q1012 | Narrow window | Buttons move into "More", the state always stays |

## Conversation

| # | Topic | Rule |
|---|---|---|
| Q46 | Detail | One line per step, click to expand. Thinking starts collapsed |
| Q1013 | Your messages | A light panel across the full width, no chat bubbles |
| Q1014 | The agent's text | Plain, straight on the background |
| Q1015 | Pictures of people or robots | None |
| Q1016 | A step | Icon, verb, target and time, such as "Edited `src/api.ts` +12 −3" |
| Q1017 | Opening a command step | Show the observed command, directory, bounded sanitized output, status and decision source. Explicitly mark omissions and unknown actor |
| Q1018 | Opening an edit step | The change, right there in the conversation |
| Q1019 | Failed steps | Red icon. Only the latest one opens by itself |
| Q1020 | Thinking | Show only a provider-supplied summary or duration if available. Do not promise or store hidden reasoning |
| Q1021 | Helper agents | One line each, open to see their own steps |
| Q1022 | Changes of mode, model or agent | A small grey line where it happened |
| Q1023 | Time | On hover, with a divider for each new day |
| Q1024 | Code blocks | Language name and Copy. Long ones fold after 30 lines |
| Q1025 | Tables | Scroll the table separately. Copy plain text or spreadsheet-safe cells with formula-like values treated as text |
| Q1027 | Scrolled up while text arrives | A "Latest" button with a count of new steps |
| Q1028 | Errors from the vendor | Shown in plain words, with the original text one click away |
| Q1501 | End of a turn | One summary line: files changed, time taken, and cost if known, with Review and Undo this turn |
| Q412 | Header of each turn | Show trigger, attached redirects, time and restore boundary. Mark absent or approximate history explicitly |
| Q413 | Similar steps in a row | Folded into one, such as "Read 12 files" |
| Q414 | Running command | Shows its latest line live |
| Q416 | Changing a message you sent | Prepare an edited draft from the last verified boundary, preview recovery and fork on confirmation. Never overwrite history |
| Q417 | Copying | Copy selected material only, with redaction preview before copying a full conversation |
| Q418 | Finding text | Ctrl+F |
| Q419 | Jumping between your messages | Alt+Up and Alt+Down |
| Q116 | Formatting | Markdown, coloured code, tables, maths and diagrams |
| Q118 | The agent's to-do list | Pinned above the message box |
| Q120 | Long output | Last 20 lines, the rest on click |
| Q121 | Scrolling | Follows new output until the user scrolls up |
| Q123 | File links | Open a revalidated workspace path in a safe viewer. Ask for external files and do not execute URI handlers implicitly |
| Q232 | Returning to a session | A line marks what is new since the last look |
| Q820 | Your message while scrolling | Sticks to the top of its turn |
| Q821 | Scrollbar marks | Show your messages, errors and approvals |
| Q749 | Why is this line here? | Stage 3. Link an observed edit when recorded. Label time correlation as uncertain and attribution as unknown when unsupported |

## Message box

| # | Topic | Rule |
|---|---|---|
| Q47 | Message box | `@` files, `/` commands, images, drag and drop, saved drafts, Up for earlier messages |
| Q420 | Size | Grows to 10 lines, then scrolls |
| Q421 | New line | Shift+Enter, with a setting to swap it with Enter |
| Q423 | `@` finds | Files, folders, other sessions and terminal output |
| Q424 | `/` finds | The agent's commands and your saved prompts, labelled by source |
| Q425 | Long pasted text | Over 50 lines becomes an attachment |
| Q426 | Spell check | Local dictionaries only. Ask before downloading one. No sending draft text to a spelling service |
| Q1029 | Shape | Text on top, one row of controls below |
| Q1032 | Text when empty | "Message Antigravity" |
| Q1033 | Text while it works | Show Redirect only where supported, otherwise Queue. Pending approvals remain separate |
| Q1034 | Send button while it works | Provide persistent Stop during a turn even when a draft occupies the box. Show Redirect or Queue separately |
| Q1035 | Attachments | Small labels with name and size. Click to preview, X to remove |
| Q1036 | Files it accepts | Only negotiated types and sizes. Check byte, aggregate, pixel and decoding limits before attaching |
| Q1037 | Large files | Over 10 MB or provider limits, offer resize, reviewed copy, explicitly approved accessible path or cancel. Never substitute a path silently |
| Q1039 | Drafts | One draft per session, private and redacted before storage. Mark unsaved state accurately. Revalidate all references and recipients before Send |
| Q1040 | Can't send now | The box stays usable, and the button says why, with a fix |
| Q1041 | Full access | The box gets a red edge the whole time |
| Q1493 | Inside the box, left | + for files, screenshots and saved prompts, then the mode |
| Q1494 | Inside the box, right | Model with thinking level, then Send |
| Q607 | Attaching another session with `@` | Select exact permitted excerpts and preview destination. Do not attach the entire conversation, credentials, private notes or project memory implicitly |
| Q771 | Screenshot button | Ask the desktop picker. Preview the result, allow removal and respect cancellation or portal denial. Offer file selection instead |
| Q773 | Fix this | Prepare a draft with selected redacted output. Never send automatically |
| Q774 | `@` also finds | Commits, branches and changes |

## Approvals, questions and plans

| # | Topic | Rule |
|---|---|---|
| Q428 | Order on screen | Show actor, action, exact command or full available diff, reason, working folder, target, risk, recipient, expiry and available choices. Require explicit focus to act |
| Q429 | Buttons | Allow once and Deny, with wider scopes only when Q212 permits and the adapter supports them |
| Q430 | File edits | Show a pre-action diff for intercepted approvals. Label already applied edits clearly. If the selected mode requires intervention, block an edit without a sufficient preview |
| Q431 | Several questions | One at a time |
| Q1042 | Look | One card with an amber edge, directly above the message box |
| Q1043 | Several waiting | "1 of 3" with arrows |
| Q1044 | Risky command | A sentence saying what it could do, such as "Deletes files permanently" |
| Q1045 | Reviewing a grant | Show the exact matched operation and invalidation conditions. No wildcard editor |
| Q1046 | Don't allow | Deny resolves once. An optional note is separate; plain typing never answers |
| Q1047 | After answering | Shrinks to one line, such as "You allowed `pnpm test`, 14:02" |
| Q1048 | A change over 50 lines | Over 50 lines, open Changes with the same live request ID. On withdrawal or drift disable all copies and return focus safely |
| Q1049 | Request withdrawn by the agent | The card closes and leaves a grey line |
| Q122 | Questions from the agent | Buttons plus free text |

## Changes

| # | Topic | Rule |
|---|---|---|
| Q49 | Viewing changes | Side by side or combined, per turn or whole session, files can be ticked off |
| Q50 | Line comments | Anchor comments to file, blob, range and context. Preview selected comments and recipient before sending |
| Q132 | Very large changes | Generated files collapsed, big files load on click |
| Q133 | Discarding changes | Use the same rescue, drift and conflict checks as Q199 for blocks, files and whole sets. Show when Undo is unavailable and refuse unsafe discard |
| Q134 | Images | Before and after |
| Q136 | The user's own edits | Appear in the same view |
| Q433 | Order of files | By folder, with a switch to a flat list |
| Q435 | Unchanged lines around a change | Three, and more on click |
| Q436 | Space-only changes | Can be hidden |
| Q437 | Long lines | Scroll, with a switch to wrap |
| Q438 | Unsent comments | Kept, even after a restart |
| Q439 | Agent changes a line you commented on | Preserve the original context. Mark stale or ambiguous when the blob changes. Never silently retarget |
| Q440 | A ticked-off file changes again | Clear review on content change even when the watcher missed it. Bind approval to the actual blob and baseline |
| Q441 | Commit box | Show staged, unstaged and previously existing changes separately. Confirm exact selected content. Push only after verifying the created commit |
| Q1050 | Choose what to see | This turn, whole session, not committed yet, new since I looked |
| Q1051 | Files | All in one scroll, with the file list beside it when there's room |
| Q1052 | Each file heading | Tick box, name, lines added and removed, "Open", "Discard" |
| Q1053 | Selecting lines | A small bar: Comment, Explain, Change, Discard |
| Q1054 | Written comments | A bar at the bottom: "3 comments. Send to Antigravity" |
| Q1055 | All files ticked | All reviewed describes the current inspected revision only. Revalidate before offering Commit. Never infer passed checks from ticks |
| Q1056 | Commit box | Closed until you click Commit, then opens at the bottom |
| Q1057 | Nothing changed | "No changes yet" |
| Q1058 | Agent still editing | The view updates, but never moves the line you're reading |
| Q782 | "Only what's new since I last looked" | Yes, one click |
| Q783 | Ask about selected lines | "Explain" and "Change this", right on the code |
| Q784 | Files grouped as | Code, tests, settings, generated |
| Q785 | Moved code | Marked as moved, not as removed and added |
| Q786 | Changes inside a line | The exact words are highlighted |
| Q790 | Colours for colour-blind people | Blue and orange option, and always + and − signs |
| Q880 | The agent deleted something you needed | Only offer restore for verified entries. List excluded and missing paths with their actual recovery options |

## Pull request panel

| # | Topic | Rule |
|---|---|---|
| Q442 | Shows | Status, checks, reviews and comments |
| Q443 | Merge button | Require fresh server permission, reviewed head and all required checks. Distinguish pending, skipped, cancelled, queued and actually merged |
| Q444 | Failing check | The last 50 log lines and a Fix button |
| Q445 | New commits | "Push 2 commits" button |
| Q1059 | Before one exists | Title, description, target, draft switch, reviewers, Create |
| Q1060 | No remote | Offers merging into your main branch instead |
| Q1061 | GitHub checks | Failing first, then running, then passed in one folded line |
| Q1062 | Comments | Grouped by file, with tick boxes and "Send 2 to Antigravity" |
| Q1063 | Your own reply | You can write one in d7code |
| Q1064 | Conflicts | Prepare a conflict-resolution request for review; no automatic send or unreviewed commit |
| Q1065 | Merge button | Remembers your last method per project |

## Files, editor and terminal

| # | Topic | Rule |
|---|---|---|
| Q54 | Editing | A small built-in editor, plus "open in my editor" |
| Q55 | Terminal | Tabs per workspace with the user's shell. Agents see only attached output |
| Q150 | File list | Marks changed files, hides ignored ones |
| Q151 | Built-in editor | Colouring, find and save. No autocomplete |
| Q152 | User and agent edit one file | Compare content revision immediately before save. Preserve encoding, line endings, mode and recoverable drafts. Offer a conflict copy on drift |
| Q446 | Finding a file | Ctrl+P |
| Q447 | Files you delete | Send to trash only after checking scope. If unavailable, keep the file and offer manual handling, never silent permanent deletion |
| Q448 | Previews | Markdown and images |
| Q449 | Terminal layout | Tabs, no splits |
| Q451 | Run buttons | Above the terminal, each with Stop |
| Q319 | Terminal parts | xterm.js and node-pty, the widely used ones |
| Q320 | Terminal history | At most 10,000 display lines with a byte cap. No auth flows. Saving redacted scrollback across crashes is opt-in |
| Q321 | Lost terminal host or engine | Show ended or unknown until reconciled. Mark any retained sanitized output as a recording. Never imply the program resumed |
| Q322 | Pasting several lines | Ask first |
| Q323 | Links and file paths | No automatic navigation. Apply Q123 and Q357 and show the real target |
| Q326 | Editor part | CodeMirror |
| Q327 | Large files | Editable up to 5 MB, view-only above that |
| Q328 | "Open in my editor" | Use a confirmed executable and structured arguments. No shell expansion from project settings or filenames |
| Q1067 | File tree | Right-click for New, Rename, Delete, Copy path, Attach to message |
| Q1068 | Opening a file | A tab in the right panel, with a dot when unsaved |
| Q1069 | Saving | Ctrl+S saves with revision check. Recover unsaved buffers separately from Git. Confirm before close and before a conflicting restore |
| Q1070 | Files outside the workspace | Read-only after explicit scope checks. Block credential paths and link escapes |
| Q1071 | Terminal tab names | The running program, and you can rename them |
| Q1072 | Closing a tab with something running | Asks first |
| Q1073 | Finding text in the terminal | Ctrl+Shift+F while the terminal is selected |
| Q1074 | Terminal colours | Follow the theme |
| Q1075 | Terminal bell | A dot on the tab, no sound |
| Q147 | Run buttons | Named commands per project, such as tests |
| Q149 | Terminals after closing the window | Keep running, like agents |
| Q815 | Dragging files out | Into your file manager or browser |

## Command menu and search

| # | Topic | Rule |
|---|---|---|
| Q57 | Keyboard | Everything reachable, Ctrl+K menu, editable shortcuts |
| Q112 | Search | Full text across all sessions, with filters |
| Q297 | Search covers | Titles, messages, commands and file names, not command output |
| Q454 | Search results | Grouped by session, with the matching line |
| Q1076 | Ctrl+K finds | Actions, sessions, projects and settings by name |
| Q1077 | Order | What you used recently first |
| Q1078 | Going one step deeper | Actions that need a choice show it in the same menu |
| Q1079 | Ctrl+Shift+F finds | Ctrl+Shift+F outside a terminal searches conversations. With terminal focus it searches that terminal. Global search remains available in the menu |
| Q1080 | Search filters | Project, agent, state and date. Tags after production |
| Q1081 | A result | Opens the session at that exact line |

## Projects and settings screens

| # | Topic | Rule |
|---|---|---|
| Q1082 | Project page tabs | Sessions, Ideas, Workspaces, Commands, Settings |
| Q1083 | Settings pages | General, Setup check, Agents, Projects, Skills, MCP servers, Prompts and presets, Approvals, Appearance, Keyboard, Notifications, Git, Terminal, Data, Updates, Experiments, About. The memory proposal adds a project-scoped page |
| Q1084 | Saving settings | Save ordinary preferences immediately. Require explicit confirmation for trust, grants, external disclosure and destructive changes |
| Q457 | Finding a setting | Search box |
| Q458 | Changed settings | Marked, with a reset button |
| Q459 | Agents page | Location, version, sign-in, default model and mode |
| Q460 | Appearance | Theme, text size, code font, zoom, less motion |
| Q461 | Keyboard | Every shortcut, with conflict warnings |
| Q462 | About | Version, licenses, links and "Copy diagnostics" |
| Q160 | Settings | A page and a text file. The user's own override the project's |
| Q907 | Dotfiles | Non-sensitive preferences may use explicitly selected files. Validate ownership, schema and link target on each load. Trust and grants never come from a dotfile |
| Q908 | Start over | Reset one page or everything |
| Q933 | Unfinished features | Hidden behind an "Experiments" page |
| Q899 | Help menu | Docs, shortcuts, setup check, report a bug |
| Q898 | Reporting a bug | Show final redacted details before opening a public issue. Never put paths, titles, prompts or diagnostics in a URL |

## First start

| # | Topic | Rule |
|---|---|---|
| Q392 | First screen | Report actual state per agent including unsupported version, unverified permissions and unavailable sign-in. Ready requires a supported, verified path |
| Q393 | No agent ready | Offer only verified setup paths. Recheck after user action, never sign in automatically |
| Q394 | Second screen | Add a project |
| Q395 | Skipping | Skip setup screens to browse local history and help. Never bypass a required prerequisite, trust decision or policy |
| Q396 | Example project | None |
| Q869 | A complete beginner installs d7code | Measure first reply from download with and without prerequisites. Target five minutes with a supported, ready agent; count installation and login delays separately and report total time as well |
| Q1092 | First window | "Which agents do you want to use?", with the three agents and their buttons |
| Q1093 | After the first project | Straight to the new-session box, with the cursor in it |
| Q1094 | After the first finished turn | One quiet line pointing to Review |

## Notifications and tray

| # | Topic | Rule |
|---|---|---|
| Q41 | Notifications | When a session needs you, finishes or fails while you look elsewhere. No approving from a notification |
| Q236 | Sound and do not disturb | One quiet sound, off by default. Follows the desktop's do-not-disturb setting |
| Q463 | Tray icon | Changes when something waits |
| Q464 | Tray menu | Open, waiting sessions, New session, Quit |
| Q465 | Quitting while agents work | Names them, and offers Stop and quit, Keep running, or Cancel |
| Q466 | Notification text | Generic status only. Titles require explicit opt-in. Respect quiet projects, privacy settings and desktop DND |
| Q467 | Clicking a notification | Opens that session |
| Q568 | Clicking a notification on Wayland | If the desktop won't raise the window, the session is selected and the window asks for attention |
| Q615 | No notification service running | Show it inside d7code only |
| Q905 | Quiet projects | Mute notifications per project |

## Quitting and closing

| # | Topic | Rule |
|---|---|---|
| Q36 | Closing the window | Keep jobs running when the engine is healthy. Show tray only where available. Explain relaunch, status and Quit before the last window closes if no reliable return indicator exists |

## Shortcuts: getting around

| # | Topic | Rule |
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
| Q673 | Find here, find everywhere | Ctrl+F here. Ctrl+Shift+F follows Q1079. Expose both actions explicitly in the menu |
| Q674 | Settings | Ctrl+, |
| Q675 | List of all shortcuts | Ctrl+/ |
| Q676 | Bigger, smaller, normal size | Ctrl+Plus, Ctrl+Minus, Ctrl+0 |
| Q677 | Close window, quit | Ctrl+W closes the file tab when one is selected, otherwise the window. Ctrl+Q quits |
| Q990 | Shortcuts on other keyboards | Match the displayed layout and honor remapping. Label physical-key alternatives explicitly. Test non-Latin layouts and input methods |
| Q989 | Enter while choosing a Chinese, Japanese or Korean word | Never sends the message |
| Q901 | Shortcut sets | Default and optional shortcut presets. A Vim-style preset is not modal editing. Respect layout, remapping and composition |
| Q235 | Keys inside the terminal | Ordinary keys go to the terminal. Reserve explicit Ctrl+Shift terminal actions and a remappable emergency Stop. Show conflicts before accepting a binding |

## Shortcuts: in a session

| # | Topic | Rule |
|---|---|---|
| Q678 | Go to the message box | Ctrl+L |
| Q679 | Send, new line, queue | Enter, Shift+Enter, Ctrl+Enter |
| Q680 | Stop the agent | Ignore composition and held keys. Esc dismisses overlays, then pauses a queue, then stops in session focus. Do not intercept terminal Esc. Ctrl+. requests Stop outside composition. Modal editing, when available, keeps Esc |
| Q681 | Next mode | Alt+M cycles only available non-escalating choices. Require an explicit mode review to increase rights. Never cycle into Full access |
| Q682 | Choose a model | Ctrl+Shift+M |
| Q683 | Allow once, Don't allow | A or D only with explicit focus on the live request. Risky actions require separate confirmation. No key repeat or automatic advance onto a new action |
| Q684 | Rename, archive | F2, Ctrl+Shift+A |

## Shortcuts: changes and terminal

| # | Topic | Rule |
|---|---|---|
| Q685 | Next and previous file | J and K |
| Q686 | Tick off a file | Space |
| Q687 | Comment on a line | C |
| Q688 | Copy and paste in the terminal | Ctrl+Shift+C, Ctrl+Shift+V |
| Q689 | New terminal tab | Ctrl+Shift+T |
| Q690 | Single-letter shortcuts | Outside text entry, single letters apply only in the relevant focused list or explicit decision control under Q683 |

## Settings and their defaults

| # | Topic | Rule |
|---|---|---|
| Q622 | Start at login | Off |
| Q623 | Keep the computer awake while agents work | Off |
| Q624 | Closing the last window | Keep verified jobs alive if supported. Explain return options under Q36 |
| Q625 | Default agent | The last one used in that project |
| Q626 | Default model and thinking level | The agent's own default |
| Q627 | Default mode | Ask |
| Q628 | Agent location | Found automatically |
| Q629 | Close idle agents after | 3 minutes |
| Q631 | Worktree folder | d7code's data folder |
| Q632 | Branch prefix | `d7/` for stable, `d7-nightly/` for Nightly |
| Q633 | New sessions work in | A new worktree |
| Q634 | Fetch from the remote before starting | Off until the user enables fetching for a trusted remote. Wait at most three seconds then offer the pinned local base with freshness before proceeding |
| Q635 | Largest new file kept in a restore point | 50 MB |
| Q636 | Ports | 10 per workspace, starting at 41000 |
| Q637 | Protected reads | Ask or block under Q216. Cannot turn off mandatory protection |
| Q638 | Risk confirmation | Mandatory under Q127 in supervised modes. A held key cannot confirm a risk |
| Q639 | Theme | Follow system. Also Light, Dark and High contrast |
| Q640 | Text size | 14 pixels, from 12 to 20 |
| Q641 | Less motion | Follow system |
| Q642 | Title bar | Ours |
| Q644 | Enter key | Send only in an idle composer outside composition. During work use Q35. A pending approval cannot be answered by typing |
| Q645 | Thinking | Collapsed |
| Q646 | Fold similar steps | On |
| Q647 | Spell check | On |
| Q648 | Changes view | Combined or side by side, chosen by width |
| Q649 | Hide space-only changes | Off |
| Q650 | Wrap long lines | Off |
| Q651 | Update from the base branch by | Merge |
| Q652 | Merge locally as | One combined commit |
| Q653 | Delete merged branches | Ask |
| Q654 | Terminal shell | Your login shell |
| Q655 | Terminal position | Right |
| Q656 | Notify when a session needs you, finishes or fails | On for all three, each can be turned off |
| Q657 | Sound | Off |
| Q658 | Backups | Aim daily, keep seven successful sets; show last verified coverage, missed backups and manual controls under Q194 |
| Q659 | Logs | Keep 7 days |
| Q660 | Warn when data passes | 5 GB |
| Q661 | Check for updates | Optional and off for internal builds. Once enabled check only the approved channel and source |

## Exact words

| # | Topic | Rule |
|---|---|---|
| Q713 | Notifications | “A session needs you”, “A session finished”, “A session stopped with an error”. Use names only with consent |
| Q714 | Not signed in | State which installed agent needs external sign-in. Offer only an eligible path |
| Q715 | Allowance used up | Show reported provider and reset time in local time. If unknown say “No reset time was reported” |
| Q716 | Trusting a project | Show exact pinned inputs, program identities and destinations. Trust allows configuration evaluation, not blanket execution |
| Q717 | Turning on Full access | “This agent can act without asking inside the limits below.” Show the actual workspace, network and lifetime. Explain remaining restrictions before confirming |
| Q718 | After a crash | “Work was interrupted. Review the last saved step before continuing.” |
| Q719 | Going back | Preview the exact scope and exclusions. Say that outside effects and project memory do not rewind. Never promise exact history where unavailable |
| Q720 | Quitting | "2 agents are still working." Then: Stop and quit, Keep running, Cancel |
| Q721 | Missing sandbox | “Window protection is unavailable. This build cannot run sessions.” Offer a verified alternative when available |
| Q722 | Nothing waiting | "Nothing needs you." |

## Error messages

Left: when. Right: the words and the buttons.

| # | Topic | Rule |
|---|---|---|
| Q1430 | Git isn't installed | “Install Git to work on a project.” Offer installation instructions and local history |
| Q1431 | Git is too old | "Your git is 2.39. d7code needs 2.43 or newer." Button: How to update |
| Q1432 | Agent too old | "This Codex is too old for d7code." Button: Update Codex |
| Q1433 | Agent crashed twice | “The agent stopped again.” Show verified progress, safe recovery options and sanitized details |
| Q1434 | Offline | “You’re offline.” Local history remains available. Offer reconnect and review, not automatic replay |
| Q1435 | Disk almost full | Name affected volumes and unsaved operations. Say which jobs actually stopped, and offer safe cleanup |
| Q1436 | Low memory | "Memory is running low. These sessions use the most." Button: Stop, for each session |
| Q1437 | Worktree failed | Show sanitized Git error, Keep draft and Retry where safe. Never automatically switch to the project folder |
| Q1438 | Setup script failed | Offer log and explicit retry. Skip only where Q206 allows it |
| Q1439 | Merge would overwrite your work | "These files have unsaved work in your project folder." With the list. Button: Check again |
| Q1440 | Push refused | “Push refused.” Offer Get only for verified head movement. Otherwise show a permission, protection, connectivity or unknown reason |
| Q1441 | Project folder gone | "This folder isn't there any more." Buttons: Locate, Remove |
| Q1442 | Saved data damaged | Report damage, list only verified recovery points with timestamps, offer read-only recovery if none exist |
| Q1443 | Mistake in the settings file | "Line 12 of your settings file has a mistake. Your last good settings are in use." Button: Open file |
| Q1444 | Engine needs a restart | Show the active and candidate build IDs. Offer Restart only after safe drain and verification, otherwise Later |
| Q1445 | Engine crashed | “The engine stopped.” Show reconnection status, last verified save, uncertain operations and a Review button |
| Q1446 | Something we didn't expect | "Something went wrong in d7code." Buttons: Copy details, Report it |

## Accessibility and language

| # | Topic | Rule |
|---|---|---|
| Q67 | Access and language | WCAG 2.2 AA. English first with localizable labels. Test keyboard, zoom, forced colors and Orca from stage 1 |
| Q158 | Status display | Named shapes plus text, not color alone. Reveal names on focus, hover or touch. Test with Orca from stage 1 |
| Q157 | Themes | Light, dark and high contrast. Your own theme files in stage 4 |
| Q229 | Size | One compact layout with a text size setting |
| Q569 | Screen readers during long replies | Read finished messages and approvals, not every word |
| Q570 | Characters our fonts lack | Use your system's fonts |

## Input and accessibility rules

Keyboard priority: text composition, blocking dialog, focused control, session, then global shortcuts. Do not submit, grant or cancel on a composition key. Keep a visible Stop outside the terminal. Show actual layout labels. Alt+Up/Down reorders only when a reorderable list is focused; otherwise it navigates messages within a session. Include keyboard alternatives to every drag. Defer disruptive primary-action changes until focus leaves.

Give each view meaningful loading, empty, offline, denied, stale, error and recovering states. Keep urgent decisions reachable with a keyboard and announce once. Preserve focus, selection and scroll anchors when lists update. Give controls at least 24×24 CSS pixels of target space where possible and document any applicable WCAG exceptions. Check named actions, focus order, no clipped text, contrast and non-drag paths at 200% zoom. Test the [asset contract](../review/assets.md) with actual rendered screens, not mockups.
