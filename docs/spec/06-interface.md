# The interface

Quiet and clean, somewhat like the Codex app, with our own touches: the owner's square [theme](../design/theme.md), and sessions that need you come first.

## The look

| # | Topic | Rule |
|---|---|---|
| Q1486* | What we take from it | Empty space, plain text rows, one message box at the bottom, nothing that shouts |
| Q1487* | What stays ours | Your square theme, sessions that need you come first, three agents, our own symbol and words |
| Q756 | Theme files | One text file sets every colour and updates live. Stage 4 |
| Q1199 | Code colours | GitHub Light Default and GitHub Dark Default. Of 11 light themes [tested](../design/theme.md), only GitHub's two newest stayed readable on every background |
| Q1200 | Other built-in code colours | Only the high-contrast versions of those two |
| Q1201 | High contrast theme | Pure black and white, full-strength lines, a thicker focus ring |
| Q1202 | Blue and orange option for changes | Blue for added, orange for removed, same lightness as the green and red |
| Q1203 | Terminal colours | Your background and text, with 16 colours adjusted until all are readable |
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
| Q1216 | Pasting themes | Any shadcn/ui theme can be pasted into Settings, because the names are the same |
| Q1217 | A pasted theme that's hard to read | d7code measures it, names the unreadable parts, and offers to fix them |
| Q1218 | Interface parts | shadcn/ui on Base UI with Tailwind ([ADR 11](../adr/0011-shadcn-ui.md)). The theme uses its names, and its code is copied into our repo, so everything can be changed |
| Q723 | Text font | Inter |
| Q724 | Code font | JetBrains Mono |
| Q725 | Icons | Lucide |
| Q728 | Colour | Only for status, changes (added, removed) and warnings |
| Q730 | Spacing | Steps of 4 pixels, with 32-pixel rows |
| Q732 | Movement | Under 0.15 seconds, and only to show what changed |
| Q733 | App icon | A black square with a white 7 |
| Q816 | Nightly's icon | A different colour, so you can't mix them up |
| Q228 | Status colours | Amber Needs you, blue Working, green Done, red Failed and Full access |

## Behaviour everywhere

| # | Topic | Rule |
|---|---|---|
| Q827 | Clicks | React at once, even if the work takes longer |
| Q828 | Working | The only thing that moves by itself is a small ring |
| Q829 | Finishing | A quiet change of icon, no celebration |
| Q830 | Long lists | Never jump while you're reading |
| Q831 | Text selection | Works everywhere, across messages |
| Q832 | Right-click | Always offers something useful |
| Q833 | Every button | Has a word, unless its icon is one everyone knows |
| Q834 | Numbers | Line up in columns |
| Q823 | Tooltips | Always include the shortcut |
| Q824 | Undo after an action | "Archived. Undo", for 10 seconds |
| Q825 | Hints for new users | One quiet line in empty places, never pop-ups |
| Q892 | Special words | Hover for a plain explanation, such as what a worktree is |
| Q893 | Every error | Comes with a button that helps |
| Q894 | Waiting over 1 second | Show progress. Over 5 seconds, say what's happening |
| Q895 | Long jobs | Can always be cancelled |
| Q896 | Dropping files on the window | A folder becomes a project, a file gets attached |
| Q332 | Icons | One open-source set, bundled |
| Q333 | Zoom | 80% to 200% |
| Q334 | Dates and numbers | Follow your system |
| Q335 | Error messages | What happened, why, and what to do, with a "copy details" button |
| Q336 | Destructive actions | Undo where possible, otherwise a warning naming what is lost |
| Q337 | Loading | Show saved data at once, never a blank screen |
| Q338 | Empty screens | Say what to do next |
| Q339 | Right-click menus | The same actions as Ctrl+K |
| Q340 | Bare window managers | Work without missing desktop features, and say once what's missing |
| Q613 | Dialogs | Inside the window, so tiling desktops don't scatter them |
| Q1090 | What gets a dialog | Only what you can't undo or shouldn't miss: deleting, force push, Full access, trusting a project, losing unsaved edits, and stopping something that's running |
| Q1091 | Default button in a dialog | The safe one |
| Q329 | Middle-click paste | Works as Linux users expect |
| Q471 | Tone | Short and plain, no jokes in errors |
| Q472 | What we call agents | By name, never "the AI" |
| Q473 | Claude's name | "Claude", since Anthropic doesn't allow "Claude Code" |

## Layout and window

| # | Topic | Rule |
|---|---|---|
| Q56 | Layout | Sessions left, conversation centre, changes, files and terminal right |
| Q1503* | Right panel | Closed until you open it, then remembered per session |
| Q882 | Over 1400 pixels wide | Sessions and conversation, with room for the right panel when you open it |
| Q883 | 1000 to 1400 | Sessions and conversation. The right panel takes half when opened |
| Q884 | 700 to 1000 | The sidebar becomes a strip of icons |
| Q885 | 480 to 700 | One thing at a time, with a back button |
| Q887 | Tall screens | The right panel moves to the bottom |
| Q888 | Right panel tabs | Changes, Files, Terminal, Pull request, Notes |
| Q890 | Settings | A full page in the main window |
| Q891 | Lost your layout | "Reset layout" in the command menu |
| Q155 | Small and tiled windows | Usable down to 480 pixels wide |
| Q154 | Several windows | Any session can have its own |
| Q233 | Panels | Remember their size and whether they were open |
| Q397 | Title bar | Our own slim bar with your desktop's window buttons, or the system's title bar as a setting |
| Q399 | Status bar at the bottom | None |
| Q400 | Name in the taskbar | Session title, then d7code |
| Q817 | Reading width | Text never wider than about 80 characters |
| Q818 | Focus mode | F11 hides everything but the conversation |
| Q819 | Collapsed sidebar | A thin strip of status icons |
| Q822 | File names | Hover for a quick look at the file |
| Q826 | Window size | Remembered. Position too, where the desktop allows |
| Q904 | Right panel | Reorder and hide tabs |
| Q1502* | Back and forward | Arrows at the top, Alt+Left and Alt+Right |

## Home

| # | Topic | Rule |
|---|---|---|
| Q1488* | Home and New session | One screen, with the message box at the bottom |
| Q1489* | In the middle | A small grey 7 and one true line: "Nothing needs you." or "2 sessions need you." |
| Q1490* | Just above the box | Up to three waiting sessions, each with what it wants |
| Q1491* | "While you were away" | A small link under the middle line |
| Q1492* | On top of the box | Project, agent, worktree and branch. Click one to change it |
| Q994 | Approving from Home | No, one click opens the session at the request |
| Q997 | First day, no sessions yet | Only the new-session box and one line of help |
| Q897 | Pasting a repo link on Home | Offers to clone it |

## Sidebar

| # | Topic | Rule |
|---|---|---|
| Q1495* | Sidebar, top to bottom | New session, Search, Ideas, Skills. Then the groups, then Settings |
| Q1496* | Sidebar groups | Needs you (only when there are any), Pinned, Recent, Projects, Settled |
| Q1497* | A session row | Title, then the project in grey, on one line. The agent's name shows on hover |
| Q1498* | Mark at the end of a row | Only when something is up: ring for Working, amber for Needs you, red for Failed, a dot for new. Otherwise nothing. Each has its own shape, and its name shows on hover |
| Q1000 | Each group | Has a heading with its count and can be folded |
| Q1003 | Indented sessions | Folded by default once finished |
| Q1004 | Seeing only one project | A picker above the list |
| Q1005 | Width | Drag between 200 and 400 pixels, double-click to reset |
| Q1006 | Right-click a session | Rename, Pin, Snooze, Fork, Hand over, Run again, Share, Settle, Archive, Delete |
| Q403 | Renaming | F2 or double-click |
| Q404 | Several at once | Select with Shift or Ctrl, then archive or delete together |
| Q405 | Own order | No, only pins |
| Q406 | Archived sessions | On their own screen, with search |
| Q903 | Sidebar rows | Choose which details show |

## Session top bar

| # | Topic | Rule |
|---|---|---|
| Q1499* | Session top bar | Title and state on the left. On the right one main button, "More", and the right panel switch |
| Q1500* | The main button | Changes with the moment: Review, Commit, Create pull request or Merge, then Settle |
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
| Q1017 | Opening a command step | Full command, folder, output, result, and who allowed it |
| Q1018 | Opening an edit step | The change, right there in the conversation |
| Q1019 | Failed steps | Red icon. Only the latest one opens by itself |
| Q1020 | Thinking | "Thought for 12 seconds", click to read |
| Q1021 | Helper agents | One line each, open to see their own steps |
| Q1022 | Changes of mode, model or agent | A small grey line where it happened |
| Q1023 | Time | On hover, with a divider for each new day |
| Q1024 | Code blocks | Language name and Copy. Long ones fold after 30 lines |
| Q1025 | Tables | Scroll sideways, with "Copy" for spreadsheets |
| Q1027 | Scrolled up while text arrives | A "Latest" button with a count of new steps |
| Q1028 | Errors from the vendor | Shown in plain words, with the original text one click away |
| Q1501* | End of a turn | One summary line: files changed, time taken, and cost if known, with Review and Undo this turn |
| Q412 | Header of each turn | Your message, the time, and the restore point |
| Q413 | Similar steps in a row | Folded into one, such as "Read 12 files" |
| Q414 | Running command | Shows its latest line live |
| Q416 | Changing a message you sent | Goes back to that point with the text ready to edit |
| Q417 | Copying | One message, one turn, or everything as Markdown |
| Q418 | Finding text | Ctrl+F |
| Q419 | Jumping between your messages | Alt+Up and Alt+Down |
| Q116 | Formatting | Markdown, coloured code, tables, maths and diagrams |
| Q118 | The agent's to-do list | Pinned above the message box |
| Q120 | Long output | Last 20 lines, the rest on click |
| Q121 | Scrolling | Follows new output until the user scrolls up |
| Q123 | File links | Open on the right at that line |
| Q232 | Returning to a session | A line marks what is new since the last look |
| Q820 | Your message while scrolling | Sticks to the top of its turn |
| Q821 | Scrollbar marks | Show your messages, errors and approvals |
| Q749 | "Why is this line here?" | Click a changed line to see the message and step that caused it. Stage 3 |

## Message box

| # | Topic | Rule |
|---|---|---|
| Q47 | Message box | `@` files, `/` commands, images, drag and drop, saved drafts, Up for earlier messages |
| Q420 | Size | Grows to 10 lines, then scrolls |
| Q421 | New line | Shift+Enter, with a setting to swap it with Enter |
| Q423 | `@` finds | Files, folders, other sessions and terminal output |
| Q424 | `/` finds | The agent's commands and your saved prompts, labelled by source |
| Q425 | Long pasted text | Over 50 lines becomes an attachment |
| Q426 | Spell check | On, in your system's language |
| Q1029 | Shape | Text on top, one row of controls below |
| Q1032 | Text when empty | "Message Antigravity" |
| Q1033 | Text while it works | "Redirect Antigravity, or Ctrl+Enter to queue" |
| Q1034 | Send button while it works | Becomes Stop when the box is empty |
| Q1035 | Attachments | Small labels with name and size. Click to preview, X to remove |
| Q1036 | Files it accepts | Images and text for all agents, others where the agent supports them |
| Q1037 | Large files | Over 10 MB, the agent gets the file's location instead of a copy |
| Q1039 | Drafts | One per session, kept after a restart |
| Q1040 | Can't send now | The box stays usable, and the button says why, with a fix |
| Q1041 | Full access | The box gets a red edge the whole time |
| Q1493* | Inside the box, left | + for files, screenshots and saved prompts, then the mode |
| Q1494* | Inside the box, right | Model with thinking level, then Send |
| Q607 | Attaching another session with `@` | Adds its conversation as text |
| Q771 | Screenshot button | Pick a part of the screen and attach it |
| Q773 | "Fix this" on a failed terminal command | Sends the command and its output to the agent |
| Q774 | `@` also finds | Commits, branches and changes |

## Approvals, questions and plans

| # | Topic | Rule |
|---|---|---|
| Q428 | Order on screen | What, why, where, then the buttons |
| Q429 | Buttons | Allow once, Allow for this session, Allow in this project, Don't allow |
| Q430 | File edits | You see the change before it's made |
| Q431 | Several questions | One at a time |
| Q1042 | Look | One card with an amber edge, directly above the message box |
| Q1043 | Several waiting | "1 of 3" with arrows |
| Q1044 | Risky command | A sentence saying what it could do, such as "Deletes files permanently" |
| Q1045 | Allowing a wider pattern | An "Edit rule" link shows exactly what will match, with examples |
| Q1046 | Don't allow | Opens a one-line note, and Enter skips it |
| Q1047 | After answering | Shrinks to one line, such as "You allowed `pnpm test`, 14:02" |
| Q1048 | A change over 50 lines | Opens in the Changes panel, with the buttons there too |
| Q1049 | Request withdrawn by the agent | The card closes and leaves a grey line |
| Q122 | Questions from the agent | Buttons plus free text |

## Changes

| # | Topic | Rule |
|---|---|---|
| Q49 | Viewing changes | Side by side or combined, per turn or whole session, files can be ticked off |
| Q50 | Line comments | Yes, sent to the agent together |
| Q132 | Very large changes | Generated files collapsed, big files load on click |
| Q133 | Discarding changes | By block, file or everything, and undoable |
| Q134 | Images | Before and after |
| Q136 | The user's own edits | Appear in the same view |
| Q433 | Order of files | By folder, with a switch to a flat list |
| Q435 | Unchanged lines around a change | Three, and more on click |
| Q436 | Space-only changes | Can be hidden |
| Q437 | Long lines | Scroll, with a switch to wrap |
| Q438 | Unsent comments | Kept, even after a restart |
| Q439 | Agent changes a line you commented on | The comment stays, marked "outdated" |
| Q440 | A ticked-off file changes again | Unticked by itself |
| Q441 | Commit box | Message, what's included, "Commit" and "Commit and push" |
| Q1050 | Choose what to see | This turn, whole session, not committed yet, new since I looked |
| Q1051 | Files | All in one scroll, with the file list beside it when there's room |
| Q1052 | Each file heading | Tick box, name, lines added and removed, "Open", "Discard" |
| Q1053 | Selecting lines | A small bar: Comment, Explain, Change, Discard |
| Q1054 | Written comments | A bar at the bottom: "3 comments. Send to Antigravity" |
| Q1055 | All files ticked | The bar says "All reviewed" and offers Commit |
| Q1056 | Commit box | Closed until you click Commit, then opens at the bottom |
| Q1057 | Nothing changed | "No changes yet" |
| Q1058 | Agent still editing | The view updates, but never moves the line you're reading |
| Q782 | "Only what's new since I last looked" | Yes, one click |
| Q783 | Ask about selected lines | "Explain" and "Change this", right on the code |
| Q784 | Files grouped as | Code, tests, settings, generated |
| Q785 | Moved code | Marked as moved, not as removed and added |
| Q786 | Changes inside a line | The exact words are highlighted |
| Q790 | Colours for colour-blind people | Blue and orange option, and always + and − signs |
| Q880 | The agent deleted something you needed | Every restore point can show and bring back single files |

## Pull request panel

| # | Topic | Rule |
|---|---|---|
| Q442 | Shows | Status, checks, reviews and comments |
| Q443 | Merge button | Turned off with the reason, until GitHub allows it |
| Q444 | Failing check | The last 50 log lines and a Fix button |
| Q445 | New commits | "Push 2 commits" button |
| Q1059 | Before one exists | Title, description, target, draft switch, reviewers, Create |
| Q1060 | No remote | Offers merging into your main branch instead |
| Q1061 | GitHub checks | Failing first, then running, then passed in one folded line |
| Q1062 | Comments | Grouped by file, with tick boxes and "Send 2 to Antigravity" |
| Q1063 | Your own reply | You can write one in d7code |
| Q1064 | Conflicts | "Fix conflicts" gives them to the agent |
| Q1065 | Merge button | Remembers your last method per project |

## Files, editor and terminal

| # | Topic | Rule |
|---|---|---|
| Q54 | Editing | A small built-in editor, plus "open in my editor" |
| Q55 | Terminal | Tabs per workspace with the user's shell. Agents see only attached output |
| Q150 | File list | Marks changed files, hides ignored ones |
| Q151 | Built-in editor | Colouring, find and save. No autocomplete |
| Q152 | User and agent edit one file | Warn before overwriting |
| Q446 | Finding a file | Ctrl+P |
| Q447 | Files you delete | Go to the system trash |
| Q448 | Previews | Markdown and images |
| Q449 | Terminal layout | Tabs, no splits |
| Q451 | Run buttons | Above the terminal, each with Stop |
| Q319 | Terminal parts | xterm.js and node-pty, the widely used ones |
| Q320 | Terminal history | 10,000 lines |
| Q321 | After an engine restart | Output is kept, the program isn't, and it says "ended" |
| Q322 | Pasting several lines | Ask first |
| Q323 | Links and file paths | Clickable |
| Q326 | Editor part | CodeMirror |
| Q327 | Large files | Editable up to 5 MB, view-only above that |
| Q328 | "Open in my editor" | Finds installed editors, or uses your `$EDITOR` |
| Q1067 | File tree | Right-click for New, Rename, Delete, Copy path, Attach to message |
| Q1068 | Opening a file | A tab in the right panel, with a dot when unsaved |
| Q1069 | Saving | Ctrl+S. Closing an unsaved file asks |
| Q1070 | Files outside the workspace | View only |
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
| Q1079 | Ctrl+Shift+F finds | Words inside conversations |
| Q1080 | Search filters | Project, agent, state and date. Tags after 1.0 |
| Q1081 | A result | Opens the session at that exact line |

## Projects and settings screens

| # | Topic | Rule |
|---|---|---|
| Q1082 | Project page tabs | Sessions, Ideas, Workspaces, Commands, Settings |
| Q1083 | Final list of settings pages | General, Setup check, Agents, Projects, Skills, MCP servers, Prompts and presets, Approvals, Appearance, Keyboard, Notifications, Git, Terminal, Data, Updates, Experiments, About |
| Q1084 | Saving settings | At once, no Save button |
| Q457 | Finding a setting | Search box |
| Q458 | Changed settings | Marked, with a reset button |
| Q459 | Agents page | Location, version, sign-in, default model and mode |
| Q460 | Appearance | Theme, text size, code font, zoom, less motion |
| Q461 | Keyboard | Every shortcut, with conflict warnings |
| Q462 | About | Version, licenses, links and "Copy diagnostics" |
| Q160 | Settings | A page and a text file. The user's own override the project's |
| Q907 | Dotfiles | All settings are plain files, and links to them work |
| Q908 | Start over | Reset one page or everything |
| Q933 | Unfinished features | Hidden behind an "Experiments" page |
| Q899 | Help menu | Docs, shortcuts, setup check, report a bug |
| Q898 | Reporting a bug | Opens GitHub with your versions filled in |

## First start

| # | Topic | Rule |
|---|---|---|
| Q392 | First screen | The three agents, each marked ready, not signed in or not installed |
| Q393 | No agent ready | Show Install and Sign in buttons, and check again by itself |
| Q394 | Second screen | Add a project |
| Q395 | Skipping | Every step can be skipped |
| Q396 | Example project | None |
| Q869 | A complete beginner installs d7code | First agent reply within 5 minutes, with no manual reading |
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
| Q466 | Notification text | Session title and status only, since others may see your screen |
| Q467 | Clicking a notification | Opens that session |
| Q568 | Clicking a notification on Wayland | If the desktop won't raise the window, the session is selected and the window asks for attention |
| Q615 | No notification service running | Show it inside d7code only |
| Q905 | Quiet projects | Mute notifications per project |

## Quitting and closing

| # | Topic | Rule |
|---|---|---|
| Q36 | Closing the window | Agents keep running in the background with a tray icon. Quitting fully warns first |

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
| Q673 | Find here, find everywhere | Ctrl+F, Ctrl+Shift+F |
| Q674 | Settings | Ctrl+, |
| Q675 | List of all shortcuts | Ctrl+/ |
| Q676 | Bigger, smaller, normal size | Ctrl+Plus, Ctrl+Minus, Ctrl+0 |
| Q677 | Close window, quit | Ctrl+W closes the file tab when one is selected, otherwise the window. Ctrl+Q quits |
| Q990 | Shortcuts on other keyboards | Matched by the key's position, not its letter |
| Q989 | Enter while choosing a Chinese, Japanese or Korean word | Never sends the message |
| Q901 | Shortcut sets | Default, VS Code style and Vim style, all editable |
| Q235 | Keys inside the terminal | Normal keys go to the shell. d7code uses Ctrl+Shift there |

## Shortcuts: in a session

| # | Topic | Rule |
|---|---|---|
| Q678 | Go to the message box | Ctrl+L |
| Q679 | Send, new line, queue | Enter, Shift+Enter, Ctrl+Enter |
| Q680 | Stop the agent | Esc, after closing whatever is open. Ctrl+. always. With Vim keys on, only Ctrl+. |
| Q681 | Next mode | Alt+M, never landing on Full access. Shift+Tab as a setting |
| Q682 | Choose a model | Ctrl+Shift+M |
| Q683 | Allow once, Don't allow | A, D, only while the request is selected |
| Q684 | Rename, archive | F2, Ctrl+Shift+A |

## Shortcuts: changes and terminal

| # | Topic | Rule |
|---|---|---|
| Q685 | Next and previous file | J and K |
| Q686 | Tick off a file | Space |
| Q687 | Comment on a line | C |
| Q688 | Copy and paste in the terminal | Ctrl+Shift+C, Ctrl+Shift+V |
| Q689 | New terminal tab | Ctrl+Shift+T |
| Q690 | Single-letter shortcuts | Only work when a list is selected, never while typing |

## Settings and their defaults

| # | Topic | Rule |
|---|---|---|
| Q622 | Start at login | Off |
| Q623 | Keep the computer awake while agents work | Off |
| Q624 | Closing the last window | Agents keep running |
| Q625 | Default agent | The last one used in that project |
| Q626 | Default model and thinking level | The agent's own default |
| Q627 | Default mode | Ask |
| Q628 | Agent location | Found automatically |
| Q629 | Close idle agents after | 3 minutes |
| Q631 | Worktree folder | d7code's data folder |
| Q632 | Branch prefix | `d7/` |
| Q633 | New sessions work in | A new worktree |
| Q634 | Fetch from the remote before starting | On, waiting 3 seconds at most |
| Q635 | Largest new file kept in a restore point | 50 MB |
| Q636 | Ports | 10 per workspace, starting at 41000 |
| Q637 | Ask before reading secrets | On |
| Q638 | Second press for risky commands | On |
| Q639 | Theme | Follow system. Also Light, Dark and High contrast |
| Q640 | Text size | 14 pixels, from 12 to 20 |
| Q641 | Less motion | Follow system |
| Q642 | Title bar | Ours |
| Q644 | Enter key | Sends the message |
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
| Q658 | Backups | Daily, keep 7 |
| Q659 | Logs | Keep 7 days |
| Q660 | Warn when data passes | 5 GB |
| Q661 | Check for updates | On |

## Exact words

| # | Topic | Rule |
|---|---|---|
| Q713 | Notifications | "Retry failed webhooks needs you", "is done", "stopped with an error" |
| Q714 | Not signed in | "Antigravity isn't signed in.", with a Sign in button |
| Q715 | Allowance used up | "Antigravity's allowance is used up. It resets Monday at 09:00." |
| Q716 | Trusting a project | "Agents in this project can run the commands below. Do you trust it?" |
| Q717 | Turning on Full access | "This agent will run anything without asking. It can change or delete any file you can." |
| Q718 | After a crash | "d7code stopped while this was running. Everything shown here is saved." |
| Q719 | Going back | "Files and conversation go back to just before this message. Databases and anything online stay as they are." |
| Q720 | Quitting | "2 agents are still working." Then: Stop and quit, Keep running, Cancel |
| Q721 | AppImage on Ubuntu | "This version runs with weaker protection on Ubuntu. Install the deb to fix that." |
| Q722 | Nothing waiting | "Nothing needs you." |

## Error messages

Left: when. Right: the words and the buttons.

| # | Topic | Rule |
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

## Accessibility and language

| # | Topic | Rule |
|---|---|---|
| Q67 | Access and language | WCAG AA. English only, ready for translation |
| Q158 | Status display | In a session: icon and word as well as colour. In the sidebar: every mark has its own shape, and its name shows on hover |
| Q157 | Themes | Light, dark and high contrast. Your own theme files in stage 4 |
| Q229 | Size | One compact layout with a text size setting |
| Q569 | Screen readers during long replies | Read finished messages and approvals, not every word |
| Q570 | Characters our fonts lack | Use your system's fonts |
