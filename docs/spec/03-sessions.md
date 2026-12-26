# Sessions

A session is one conversation with one agent in one project.

## States

| # | Topic | Rule |
|---|---|---|
| Q34 | States | Working, Needs you, Done, Failed, Archived. A short note beside the state says why |
| Q109 | Meaning of Done | The agent finished its turn. Marked new until opened |
| Q1411 | New session | Working |
| Q1412 | Working to Needs you | A request, a question, a finished plan, a lost sign-in, or an interruption by a crash |
| Q1413 | Needs you to Working | You answered, or pressed Continue |
| Q1414 | Working to Done | The turn ended and nothing is queued |
| Q1415 | Working or Needs you to Failed | The agent crashed twice, or a step d7code needs didn't work |
| Q1416 | Done or Failed to Working | You sent a message, pressed Retry, or a running command woke the agent |
| Q1417 | Pressing Stop | Done, with the note "stopped" |
| Q1418 | Archived | From any state except Working, and back to the state it had |
| Q1419 | Anything else | Refused, and written to the log as a bug |

## Starting

| # | Topic | Rule |
|---|---|---|
| Q1273 | Order after you press Send | Message saved, session in the sidebar, worktree, files copied, setup script, agent, then your message goes in |
| Q1274 | What you see | One line per step, folded into "Ready in 3 seconds" when done |
| Q1275 | Leaving while it starts | Fine, it carries on |
| Q1276 | Pressing Stop while it starts | The worktree is removed and your message goes back into the box |
| Q1277 | The agent isn't signed in | The session is saved with your message, and continues after you sign in |
| Q1278 | Two sessions with the same title | The second gets "2" behind it |
| Q1279 | Don't trust the project | You can read files, see changes and use git, but no agent or script runs |
| Q208 | Message sent during setup | The agent waits for setup to finish |
| Q202 | Uncommitted work when a session starts | Start clean, say so, and offer one button to bring it along |
| Q203 | Branch name taken | Add a number |
| Q204 | No internet | Start from the local copy of the default branch |
| Q546 | Working on an existing branch instead of a new one | Yes, as an option |
| Q547 | Starting from someone else's pull request | Yes, in stage 3 |
| Q562 | A question that needs no code changes | Still gets a worktree, to keep one simple rule |
| Q601 | Titles that can't become a branch name | Use `d7/session-12` |
| Q744 | Creating a worktree takes minutes | Show progress, and let you keep typing |
| Q752 | Instant start | One worktree per project is kept ready, so sessions start at once. Can be turned off. Stage 4 |
| Q987 | The instant-start worktree getting old | Rebuilt quietly when the base branch or the setup script changes |
| Q410 | Several in a row | "Start and write another" |
| Q411 | From a GitHub issue | Paste a link or pick from a list. The text becomes an editable message |
| Q409 | Starts with | Your last project and agent |

## Messages while it works

| # | Topic | Rule |
|---|---|---|
| Q35 | Messages while working | Enter redirects now, Ctrl+Enter queues |
| Q602 | You type a message while a request is waiting | It counts as "Don't allow", with your message as the reason |
| Q604 | Esc with messages in the queue | The queue pauses and nothing is sent until you say so |
| Q1038 | Queued messages | A small list above the box, drag to reorder |
| Q110 | Stopping | Esc ends the turn and keeps the work. Ctrl+. always works too |

## Keeping track of many

| # | Topic | Rule |
|---|---|---|
| Q39 | Limit | None, but warn when memory runs low |
| Q40 | The needs-you list (inbox) | All waiting sessions, longest wait first, one key to the next |
| Q751 | "While you were away" | Home shows what each session did since the last visit, built from saved events. Stage 2 |
| Q760 | Snooze | Hide a waiting session for an hour or until tomorrow |
| Q761 | Mark as unread | Yes |
| Q763 | Private notes | A note per session that the agent never sees |
| Q1505* | Goal line | Shown under the top bar only after you write one yourself |
| Q765 | Live timer | "Running tests, 34 seconds" next to the status |
| Q767 | Combining two sessions | "Bring in another session's work" merges its branch into this one |
| Q768 | Run again | Same message in a fresh session |
| Q985 | Side questions, reviews, forks and handovers | Shown indented under the session they came from |
| Q238 | Several sessions finish together | One notification |
| Q1147 | Starting many at once | Four start together, the rest show "Working, waiting to start" |

## Going back

| # | Topic | Rule |
|---|---|---|
| Q51 | Undo | A restore point before every turn, for files, conversation or both, made by d7code |
| Q1280 | Where | "Go back to here" on each of your messages |
| Q1281 | Choices | Files and conversation, only files, or only conversation. The first is already chosen |
| Q1282 | Before you confirm | The list of files that will change, with your own edits marked |
| Q1283 | The agent is working | It's stopped first |
| Q1284 | Afterwards | A line saying "Went back to 14:02. Undo", with the removed turns folded below it |
| Q1285 | A running dev server | Keeps running |
| Q1286 | Undo one turn | Later turns stay. Tested with git |
| Q1287 | Undo one turn, but a later one changed the same lines | Nothing changes. d7code names the files and offers to let the agent do it |
| Q1269 | Going back past a commit | Your commits stay, and the difference shows as a new change. If they aren't pushed, d7code offers to remove them too |
| Q1270 | Going back with staged files | The files are unstaged, because the list no longer matches |
| Q1271 | Going back after dependencies changed | Ignored folders such as `node_modules` don't go back. If the lock file differs, d7code offers to run the setup script again |
| Q1272 | Undoing one turn that the agent still remembers | A visible message tells the agent what was undone |
| Q1364 | Going back in Antigravity | It can't return to a chosen message ([tested](../research/testing-without-accounts.md)), so d7code copies its session before every turn. That takes 10 milliseconds, and the copy remembers exactly the right messages |
| Q1365 | Those copies in Antigravity's own list | They stay there, because d7code can't delete them. d7code hides them in its own lists, and a setting turns the copies off |
| Q137 | Limits of undo | Files and conversation only, stated plainly |
| Q199 | Going back by mistake | The current state is saved first, so it can be undone |
| Q200 | The agent's memory when going back | Goes back too: Claude and Codex fork at that point, Antigravity uses the copy made before that turn |
| Q201 | The user's edits when going back | Listed first, because they would be reverted too |
| Q534 | Turns removed by going back | Kept with the session and can be brought back any time |

## Forks

| # | Topic | Rule |
|---|---|---|
| Q38 | Fork and handover | Both, with an editable handover summary |
| Q881 | You want to try a risky idea | Fork the session and throw the fork away later |
| Q1288 | Where | "Fork from here" on each of your messages, and in the session's menu |
| Q1289 | Files | A new worktree with the files from that moment, uncommitted work included |
| Q1290 | Name | The same title with "fork" |
| Q1291 | When the agent can't fork from a chosen message | A new conversation that starts with a copy of the text up to there |

## Handing over

| # | Topic | Rule |
|---|---|---|
| Q223 | Handover | The outgoing agent writes the summary. If it can't, d7code builds one from the to-do list, changes and last messages. Work continues in the same workspace and branch, with the sessions linked |
| Q557 | Handover with a request still waiting | Answer it or refuse it first |
| Q800 | Allowance runs out | One click hands the work to another agent |
| Q1292 | Steps | Pick the agent and model, the summary appears, edit it, press Start |
| Q1293 | The new agent gets | The summary, the list of changed files and your last message. Not the whole conversation |
| Q1294 | Mode | Stays the same, except Full access, which you confirm again |
| Q1295 | The old session | Marked "Handed over to Codex", and stops there |
| Q1296 | Changing your mind | "Take back" gives the work to the old agent again, with a new summary |
| Q1297 | The new agent won't start | The old session stays in charge |

## Second opinions and side questions

| # | Topic | Rule |
|---|---|---|
| Q606 | "Ask another agent to review" | A linked session that can only read. Its remarks appear as line comments |
| Q754 | Side questions | Ask something while the agent works. A temporary read-only copy answers. Stage 3 |
| Q1322 | Another agent's review | You tick the remarks you agree with and send those to the first agent |
| Q1323 | The reviewer | Can only read files, whichever agent it is |
| Q1324 | A side question | Opens beside the conversation and knows everything up to the last finished turn |
| Q1325 | Its answer | Stays there, with a button to add it to the conversation |

## Project checks

Project checks are commands you choose. GitHub's own are always called GitHub checks.

| # | Topic | Rule |
|---|---|---|
| Q753 | What they do | Chosen commands must pass. Sessions show "Done, checks passed" or "Done, 2 checks failed". Stage 3 |
| Q983 | When project checks fail | A "Fix these" button. The agent retrying by itself, at most twice, is a setting that starts off |
| Q1317 | Setting one up | Name, command and time limit, on the project page. 10 minutes by default |
| Q1318 | Several checks | Run one after another, all of them, even after a failure |
| Q1319 | When they run by themselves | After a turn that changed files |
| Q1320 | You send a message meanwhile | The checks are cancelled |
| Q1321 | Files change afterwards | The result turns grey and says "before the last change" |
| Q788 | Test results | Shown beside the changes when you've run them |
| Q1150 | Heavy commands from several agents | An optional limit on how many project checks run together. Starts at 2 |

## Settling

| # | Topic | Rule |
|---|---|---|
| Q1475* | Settle | Done only means that the agent's turn ended. Settle is you saying that the work is over |
| Q1476* | What Settle does | The session moves to a folded "Settled" group, and its agent and running commands stop |
| Q1477* | What stays | Everything: conversation, branch, worktree and restore points. Archiving is what removes the worktree |
| Q1478* | How | A Settle button, or Ctrl+Shift+S. Works on several sessions at once |
| Q1479* | Bringing it back | Send a message |
| Q1480* | By itself | When its work is merged, and after 7 days without activity. Both can be switched off |
| Q1481* | Never by itself | While it's working, needs you, or has uncommitted changes |
| Q1482* | The agent thinks it's finished | It writes a closing note: what changed, how it was tested, what's left. The note comes with a Settle button. It can't settle itself |
| Q1483* | After a merge | The session settles, instead of offering to archive it |
| Q1484* | Settled for 30 days | d7code suggests archiving |
| Q1485* | A sixth state? | No, a mark on Done or Failed, like snooze |

## Archiving and deleting

| # | Topic | Rule |
|---|---|---|
| Q32 | Archiving | Removes the worktree, keeps the branch, saves uncommitted work first |
| Q113 | Unarchiving | Rebuilds the worktree from its branch, with uncommitted work from the last restore point |
| Q114 | Deleting | Separate from archiving, and shows what will be lost |
| Q306 | Deleting a session | Ask whether to delete the agent's own copy too, where the agent allows it. Antigravity doesn't |
| Q532 | Archiving deletes changed files that git ignores, such as `.env` or a local database | List them first and offer to keep them |
| Q559 | Archiving with a dev server running | Stop it, and say so |
| Q873 | The agent did everything wrong | "Throw away this session's work", one button, can be undone |
| Q1347 | Archive | Happens at once with Undo. The worktree is only removed when Undo is gone |
| Q1348 | The branch was deleted meanwhile | Unarchiving rebuilds it from the last restore point |
| Q1349 | Delete | A dialog lists the conversation, the restore points and the branch. The branch is only deleted if you tick it |
| Q1350 | Clean-up of merged sessions | Suggested, never automatic |

## After a crash or restart

| # | Topic | Rule |
|---|---|---|
| Q76 | After a crash or reboot | Sessions show Needs you with a Continue button. Nothing restarts by itself |
| Q1351 | After a crash or restart | Home says "3 sessions were interrupted", with "Continue all" |
| Q879 | You close the laptop mid-task | Agents continue after waking, or show Continue |

## Sessions from your terminal

| # | Topic | Rule |
|---|---|---|
| Q37 | Terminal sessions | Can be continued where the agent allows it |
| Q307 | Terminal sessions | Listed at once, copied in only when opened |
| Q556 | Continuing a terminal session | In the folder where it ran, with a warning if it's still open there |
| Q608 | Opening the same terminal session twice | Goes to the one you already have |
| Q1354 | Finding them | A list per project with the last 30 days, and search |
| Q1355 | Opening one | Its conversation is copied in, and it works in the folder where it ran |
| Q1356 | Moving it to a worktree | One button, and uncommitted work comes along |

## Plans and ideas

| # | Topic | Rule |
|---|---|---|
| Q119 | Plan mode | The plan is a document the user comments on, approves or sends back |
| Q432 | Approving a plan | Choose which mode it continues in |
| Q750 | Ideas list | Each project has a list of things to do later. One click turns an idea into a session. Stage 2 |
| Q779 | Starting several ideas at once | Select them and press Start |
| Q780 | Reordering ideas | Drag, or Alt+Up and Alt+Down |
| Q781 | Ideas from GitHub | Pull in issues assigned to you |
| Q1326 | Writing an idea down | Ctrl+Shift+I anywhere in d7code, one line is enough |
| Q1327 | Selected text in a conversation | "Save as idea" |
| Q1328 | Starting one | Opens the new-session box with the text filled in |
| Q1329 | Afterwards | The idea links to its session, and is ticked off when that work is merged |
| Q1330 | Where they're kept | In d7code, not in your repo |
| Q1331 | A plan turned into sessions | You tick the steps. All of them start from the same branch, so only pick steps that don't need each other |

## Presets and saved prompts

| # | Topic | Rule |
|---|---|---|
| Q115 | Saved prompts | Per project or for all |
| Q797 | Presets | Named sets of agent, model, mode and extra instructions, such as "Careful reviewer" |
| Q975 | Presets and safety | Presets can't contain Full access. A preset file changed outside the app has to be confirmed |
| Q1361 | Using a preset | Fills in the new-session box, and you can still change everything |
| Q1362 | Deleting or editing one | Old sessions don't change |
| Q1363 | A saved prompt with blanks | Tab jumps to the next blank, and it can't be sent while one is empty |
| Q769 | Saved prompts with blanks | Yes, such as "Write tests for {file}" |
| Q770 | Quick reply buttons | "Continue", "Run the tests", "Explain", and you can change them |
| Q837 | Prompts, presets and themes | Plain files you can copy between computers |

## Sharing and moving to another computer

| # | Topic | Rule |
|---|---|---|
| Q835 | Share a session | One HTML file anyone can open, with keys hidden |
| Q1357 | Sharing a session | You see a preview first and choose whether to include command output and changes |
| Q1358 | Private details | Keys are hidden and your home folder shows as `~`. Nothing is uploaded |
| Q1359 | Moving to another computer | One file with sessions, settings, prompts and unmerged work. No agent sign-ins and no repos |
| Q1360 | Opening that file | Adds to what's there, and asks where each project is now |
| Q196 | Moving to another computer | Export and import one file. No syncing |
| Q305 | Export format | A zip of JSON and Markdown, documented |
| Q875 | New computer | Import your file, install agents from the setup check, continue |
