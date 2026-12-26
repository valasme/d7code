# Sessions

A session is one conversation with one agent in one project.

## States

| # | Topic | Rule |
|---|---|---|
| Q34 | States | Working, Needs you, Done, Failed, Archived. A short note beside the state says why |
| Q109 | Meaning of Done | The turn ended or Stop was confirmed. Does not mean checks passed, work was merged or background jobs finished |
| Q1411 | New session | Working (preparing or queued for resources) only after saving the request. If storage fails, show an unsaved draft and start nothing |
| Q1412 | Working to Needs you | Pause for an approval, question, finished plan, missing permission, lost login, uncertain outcome or interrupted process. Invalidate requests whose owner is gone |
| Q1413 | Needs you to Working | Only after an answer, explicit Continue or confirmed retry. Reconcile external effects, trust and ownership first. Never repeat a submitted operation with an unknown outcome |
| Q1414 | Working to Done | Turn ended and nothing is ready to send. Remain Working between confirmed queued turns. A paused queue remains visible and cannot start itself |
| Q1415 | Working or Needs you to Failed | Verified terminal failure, repeated process failure after a user retry, or a failed mandatory step. Unknown outcome stays Needs you |
| Q1416 | Done or Failed to Working | Explicit new message, confirmed safe retry or approved background follow-up, with a new boundary. Failed preflight stays put |
| Q1417 | Pressing Stop | From Working or Needs you, withdraw requests, pause the queue and confirm cancellation of owned jobs before Done (stopped). If uncertain stay or move to Needs you. Preserve edits |
| Q1418 | Archived | Done or Failed only, after Q32. Archived returns to Done or Failed after verified recovery. An interrupted session must first be reconciled or explicitly stopped. No revival of pending requests |
| Q1419 | Anything else | Reject other state changes. A repeated event ID returns the original result. Notes, queues, housekeeping and acknowledgements do not silently change state |

## Starting

| # | Topic | Rule |
|---|---|---|
| Q1273 | Order after you press Send | Save intent, validate account, rights, trust, pinned base and workspace lease, then create the workspace, copy approved inputs, run reviewed setup, capture the first recovery point and only then dispatch once |
| Q1274 | What you see | Show elapsed time for the actual completed steps. No fixed completion time |
| Q1275 | Leaving while it starts | Fine, it carries on |
| Q1276 | Pressing Stop while it starts | Cancel owned jobs, restore the draft and keep any nonempty or uncertain workspace until Q32 is satisfied. Release reservations only when safe |
| Q1277 | The agent isn't signed in | Keep the draft. After external sign-in verify account, preview and press Continue once |
| Q1278 | Two sessions with the same title | The second gets "2" behind it |
| Q1279 | Don't trust the project | Before trust allow only inert local metadata and safe file viewing. No ordinary Git commands, configured tools, scripts, agent, network or project environment. See Q77 |
| Q208 | Message sent during setup | Save as a separate queue item. Wait for successful setup and revalidate the destination before dispatch |
| Q202 | Uncommitted work when a session starts | Show the pinned clean start and offer to review selected uncommitted work before copying it. Preserve partial staging and the source |
| Q203 | Branch name taken | Add a number |
| Q204 | No internet | Offer a known local base with commit ID and last fetch time. If none is available, keep the draft |
| Q546 | Working on an existing branch instead of a new one | Only if no live writer or other checkout holds it. Otherwise open that workspace or branch from its recorded revision |
| Q547 | Starting from someone else's pull request | Yes, in stage 3 |
| Q562 | A question that needs no code changes | Use an independently protected snapshot for questions that need no changes. A worktree alone is not a read-only boundary |
| Q601 | Invalid or unavailable branch name | Use a unique neutral name under Q30. Never derive it from a private message |
| Q744 | Creating a worktree takes minutes | Show progress, and let you keep typing |
| Q752 | Instant start | Stage 4, opt-in. Cache at most one unclaimed, clean, data-free checkout per trusted project when idle and within budgets. Never cache credentials or run setup in advance |
| Q987 | The instant-start worktree getting old | On use check base, copies, setup, trust, tools and local dirt. Discard only verified disposable content. Rebuild only when allowed by power policy |
| Q410 | Several in a row | "Start and write another" |
| Q411 | From a GitHub issue | Paste a link or pick from a list. The text becomes an editable message |
| Q409 | Starts with | Your last project and agent |

## Messages while it works

| # | Topic | Rule |
|---|---|---|
| Q35 | Messages while working | During a turn Enter steers if supported and acknowledged, otherwise offer Queue. Ctrl+Enter queues. Give each input an ID. A redirect is not a new turn or restore point |
| Q602 | You type a message while a request is waiting | Typing never answers a request. Keep the draft or queue it. Only an explicit Allow or Deny resolves a pending action |
| Q604 | Esc with messages in the queue | Esc pauses a nonempty queue after overlays close. Resume is explicit. Persist order and pause state across restarts. Ctrl+. stops the turn and pauses the queue |
| Q1038 | Queued messages | Review, edit, delete or reorder unsent messages by drag or keyboard. Lock an item on dispatch and retain its receipt. Revalidate edited content and pause on changed context |
| Q110 | Stopping | Ctrl+. requests Stop. Esc closes the top overlay, otherwise pauses a live queue, otherwise requests Stop in session focus. See Q680 for input and terminal handling |

## Keeping track of many

| # | Topic | Rule |
|---|---|---|
| Q39 | Limit | No fixed session count. Queue new work when total memory, disk, concurrency or battery limits prevent safe starts |
| Q40 | The needs-you list (inbox) | One global queue ordered by oldest pending request. Count each session once. Show active, snoozed, hidden and total counts. Next opens the exact request |
| Q751 | "While you were away" | Home shows what each session did since the last visit, built from saved events. Stage 2 |
| Q760 | Snooze | Hide from the active inbox for an hour or until tomorrow. Still counted, discoverable and blocking. Withdrawal cancels snooze; a new blocker resurfaces |
| Q761 | Mark as unread | Yes |
| Q763 | Private notes | Local notes excluded from agent inputs, memory, exports, search previews and cross-session tools. No promise against software with access to personal data |
| Q1505 | Goal line | Shown under the top bar only after you write one yourself |
| Q765 | Live timer | "Running tests, 34 seconds" next to the status |
| Q767 | Combining two sessions | Preview exact source revision, uncommitted files and target. Commit or explicitly copy a reviewed patch before integrating; no implied inclusion of local changes |
| Q768 | Run again | Prepare a fresh session with reviewed text. Reconfirm attachments, identity and mode. Never copy grants or prior memory selections |
| Q985 | Side questions, reviews, forks and handovers | Shown indented under the session they came from |
| Q238 | Several sessions finish together | One notification |
| Q1147 | Starting many at once | At most four start concurrently across projects, subject to admission and project limits. Show waiting reason and cancel action |

## Going back

| # | Topic | Rule |
|---|---|---|
| Q51 | Undo | Save a verified recovery point before each turn including follow-ups. Block dispatch on failure. Offer only the recovery paths proven for that boundary |
| Q1280 | Where | At a turn boundary, not on an in-turn redirect. Explain why a particular choice is unavailable |
| Q1281 | Choices | Choose files, conversation or both. Offer both by default only for matched verified points. A single-side choice shows a mismatch warning and must be acknowledged before sending again |
| Q1282 | Before you confirm | Preview every affected path with exclusions, staging changes, confidence in attribution, surviving jobs and outside effects. Compare actual content again before applying |
| Q1283 | The agent is working | Acquire the writer lease and quiesce agents, terminals, jobs and other editors first. Abort on drift or an unknown writer |
| Q1284 | Afterwards | Only after verification show what was restored, a durable Undo action and the old timeline. Show a recovery prompt if interrupted |
| Q1285 | A running dev server | Stop or isolate all writers first with consent; if a server may still write, cancel the operation |
| Q1286 | Undo one turn | Apply the inverse patch to a disposable candidate against current content, keep later work and history. Switch only on a clean verified result under the restore protocol below |
| Q1287 | Undo one turn, but a later one changed the same lines | On conflict, preserve originals and offer review of the failed candidate. Any agent-assisted repair is a separate approved turn |
| Q1269 | Going back past a commit | Never reset published, shared or later commits. Show older files as new differences. Removing an unpublished tip is a separate checked operation under Q1301 |
| Q1270 | Going back with staged files | Save the original index separately. Restore matching staged content with its matching base. If incompatible, require preview and explicit choice before unstaging, retain the original index for Undo |
| Q1271 | Going back after dependencies changed | Never imply ignored dependencies, external services or databases roll back. Show changes to the lockfile; rerun setup only after renewed consent |
| Q1272 | Undoing one turn that the agent still remembers | Prepare a visible note about the file-only change for the next approved send. No extra model call |
| Q1364 | Antigravity history | Try a verified advertised fork point first. Otherwise, with opt-in, retain a private mapping to a frozen whole-session copy at a confirmed boundary. Test before first input, mid-history and after restart. A fresh conversation represents the empty start only |
| Q1365 | Those copies in Antigravity's own list | Copies are off by default. Explain that vendor-side copies may appear in its list and may not be deletable. Never work directly in the recovery copy. If missing, disabled or unverified, offer Q1291 or files only |
| Q137 | Limits of undo | No rollback of remote effects, secrets already disclosed, external programs or the separate project memory. Preview later lessons separately and exclude them on replay |
| Q199 | Going back by mistake | Save and verify a rescue point for current work, index, refs, queue and vendor boundary before any destructive operation. Keep it until the result is verified and Undo is explicitly discarded |
| Q200 | The agent's memory when going back | Record the preceding completed turn and exact vendor boundary. Codex uses the previous inclusive completed turn, Claude a tested message UUID, Antigravity Q1364. Verify by checking included and excluded history. No exact match means no combined rewind |
| Q201 | The user's edits when going back | List known user edits and unknown-origin edits first. Require explicit approval for any overwrite |
| Q534 | Turns removed by going back | Retain previous history until explicitly deleted or redacted. Show when a vendor copy, excluded file or missing base limits later recovery |

## Forks

| # | Topic | Rule |
|---|---|---|
| Q38 | Fork and handover | Both, with an editable handover summary |
| Q881 | You want to try a risky idea | Fork the session and throw the fork away later |
| Q1288 | Where | Fork at a verified before-message or after-reply boundary. Label which. No arbitrary mid-turn fork |
| Q1289 | Files | New worktree from the selected manifest, including captured uncommitted content. Show exclusions, never share mutable job state, privileges or drafts |
| Q1290 | Name | The same title with "fork" |
| Q1291 | When the agent can't fork from a chosen message | Offer “New conversation from selected text”. Preview the exact selection and recipient before sending. Label missing tools and context. Not an exact restore |

## Handing over

| # | Topic | Rule |
|---|---|---|
| Q223 | Handover | Offer a manual summary from selected material. Optional vendor drafting follows Q1255. Transfer the lease only after the new session is ready, the old writer has stopped and the user confirms |
| Q557 | Handover with a request still waiting | Answer it or refuse it first |
| Q800 | Allowance runs out | Open a reviewed handover, never automatically send across vendors |
| Q1292 | Steps | Choose the recipient and mode, edit the summary and confirm preview before Start. Never transfer a pending grant |
| Q1293 | The new agent gets | Only the approved summary and explicitly selected files, excerpts or last message. No private notes, hidden context, old grants or automatic memory transfer |
| Q1294 | Mode | Negotiate rights from scratch, starting with Ask. Show differences before starting. No automatic upgrades |
| Q1295 | The old session | On successful lease transfer the old session becomes read-only and links to the successor. It cannot remove the shared workspace |
| Q1296 | Changing your mind | Take back through the same reviewed transfer, never concurrent writers |
| Q1297 | The new agent won't start | Retain the old owner, history and workspace until handover commits. If a new writer may have started, reconcile first |

## Second opinions and side questions

| # | Topic | Rule |
|---|---|---|
| Q606 | "Ask another agent to review" | Offer a linked, enforced read-only review of a selected snapshot. If unavailable, offer manual review only |
| Q754 | Side questions | Stage 3. Read-only answer against a selected immutable snapshot under Q1323 or no side session |
| Q1322 | Another agent's review | You tick the remarks you agree with and send those to the first agent |
| Q1323 | The reviewer | No writable worktree, shared refs, mutable tools, inherited credentials or external side effects. Allow only selected read-only input and the confirmed provider request. Enforce outside the prompt and verify refusals before offering the action |
| Q1324 | A side question | Show selected context up to the last completed turn and recipient before start. Nothing private or implicit |
| Q1325 | Its answer | Offer to add selected text as a draft, with the author named. No automatic send |

## Project checks

Project checks are commands you choose. GitHub's own are always called GitHub checks.

| # | Topic | Rule |
|---|---|---|
| Q753 | What they do | Stage 3. Mark each recipe required or advisory. Done ends a turn only. Required checks block integration until passed on that exact candidate; advisory failures need acknowledgment |
| Q983 | When project checks fail | Prepare an explicit Fix these request. Limit retries to two per candidate with consent, stop on no progress. Never change or skip checks to manufacture a pass |
| Q1317 | Setting one up | Name, required or advisory, exact command, scope, environment and timeout (default ten minutes). Review as project code, not as an inert setting |
| Q1318 | Several checks | Run one after another, all of them, even after a failure |
| Q1319 | When they run by themselves | Default off. Opt in per project to run approved immutable recipes after file changes. Changed inputs or mutable runners require fresh confirmation under Q212 |
| Q1320 | You send a message meanwhile | Cancel checks and wait for confirmed stop before a new writer starts. Cancelled, timed out, missing and skipped do not pass |
| Q1321 | Files change afterwards | Bind results to tree, recipe, inputs, tool versions and environment. Recompute after checks and immediately before integration. Any change marks them stale |
| Q788 | Test results | Shown beside the changes when you've run them |
| Q1150 | Heavy commands from several agents | An optional limit on how many project checks run together. Starts at 2 |

## Settling

| # | Topic | Rule |
|---|---|---|
| Q1475 | Settle | Settle is a marker of completion, not a new state. The user may opt in to the narrow rules of Q1480 |
| Q1476 | What Settle does | Manual Settle applies to Done or Failed. Show running jobs and unsent work. Require explicit stop or cancellation first; leave everything untouched if declined |
| Q1477 | What stays | Everything: conversation, branch, worktree and restore points. Archiving is what removes the worktree |
| Q1478 | How | A Settle button, or Ctrl+Shift+S. Works on several sessions at once |
| Q1479 | Bringing it back | Send a message |
| Q1480 | By itself | Offer separate opt-ins for verified merge or seven idle days. Neither is permission to stop a job or discard user input |
| Q1481 | Never by itself | Never auto-settle Working, Needs you, live jobs, dirty files, unresolved checks, queued work, active requests, unsaved edits or uncertain outcomes |
| Q1482 | The agent thinks it's finished | It writes a closing note: what changed, how it was tested, what's left. The note comes with a Settle button. It can't settle itself |
| Q1483 | After a merge | After verified merge settle only when enabled and eligible. Otherwise offer Settle |
| Q1484 | Settled for 30 days | d7code suggests archiving |
| Q1485 | A sixth state? | No, a mark on Done or Failed, like snooze |

## Archiving and deleting

| # | Topic | Rule |
|---|---|---|
| Q32 | Archiving | Stop writers, make a final rescue copy including index, tip and uncommitted work, verify recovery and show all omissions. Until complete or an explicit separate discard, retain the directory. Keep branch and archive history |
| Q113 | Unarchiving | Rebuild into a new location from the final archive manifest and retained base, verify before reopening. Never overwrite a newer branch or external checkout |
| Q114 | Deleting | Separate from archiving, and shows what will be lost |
| Q306 | Deleting a session | Ask whether to delete the agent's own copy too, where the agent allows it. Antigravity doesn't |
| Q532 | Ignored, sensitive and skipped files | Default to keeping the workspace. List every exclusion including oversized untracked files. Allow reviewed private rescue or explicit disposal by path. Never silently copy secrets into normal snapshots |
| Q559 | Archiving with a dev server running | List live jobs, request permission to stop and verify termination. If declined or unverified, do not remove the directory |
| Q873 | The agent did everything wrong | Preview and rescue first under Q199. Keep Undo and all exclusions safe. Never one-click irreversible discard |
| Q1347 | Archive | Delay cleanup until Undo expires and Q32 passes. Only remove an exclusively owned, unchanged, disposable worktree. Never remove project folders, linked external worktrees or shared handover data |
| Q1348 | The branch was deleted meanwhile | Recover from the retained commit and archive manifest into a new branch after confirmation. If incomplete, keep the original and offer inspection |
| Q1349 | Delete | List every local copy affected. Preserve shared refs, unpushed work, other channels and workspaces. Separate branch deletion, memory scope and vendor history choices |
| Q1350 | Clean-up of merged sessions | Suggested, never automatic |

## After a crash or restart

| # | Topic | Rule |
|---|---|---|
| Q76 | After a crash or reboot | Reconcile first. Only affected live sessions become Needs you with the last verified step. Reconnect surviving jobs. Never replay a turn, approval, check or external effect after a restart |
| Q1351 | After a crash or restart | Show interrupted sessions individually. Review each uncertain effect before Continue. No bulk retry |
| Q879 | You close the laptop mid-task | After wake reconcile outstanding jobs, mounts, account and policy. No duplicate send or silent privilege restoration |

## Sessions from your terminal

| # | Topic | Rule |
|---|---|---|
| Q37 | Terminal sessions | Can be continued where the agent allows it |
| Q307 | Terminal sessions | Discover on request. Import selected content only after preview and consent |
| Q556 | Continuing a terminal session | Open read-only if an external session is live or ownership is uncertain. Require exclusive ownership before continuing or offer an independent copy |
| Q608 | Opening the same terminal session twice | Goes to the one you already have |
| Q1354 | Finding them | A list per project with the last 30 days, and search |
| Q1355 | Opening one | Import the approved conversation. Use its original folder only under Q556 and trusted-project checks |
| Q1356 | Moving it to a worktree | Prepare a new worktree with reviewed uncommitted inputs. Verify it before switching. Keep the source untouched |

## Plans and ideas

| # | Topic | Rule |
|---|---|---|
| Q119 | Plan mode | The plan is a document the user comments on, approves or sends back |
| Q432 | Approving a plan | Approve only the plan. Show proposed execution rights, then separately confirm a new turn |
| Q750 | Ideas list | Project ideas can prepare a draft in one click. Starting work still needs confirmation. Stage 2 |
| Q779 | Starting several ideas at once | Preview each launch, check admission and duplicate links. Report each success or failure separately |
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
| Q975 | Presets and safety | No Full access or stored approvals. Confirm externally changed presets. Snapshot the reviewed version on use |
| Q1361 | Using a preset | Fills in the new-session box, and you can still change everything |
| Q1362 | Deleting or editing one | Old sessions don't change |
| Q1363 | A saved prompt with blanks | Tab moves between required placeholders. Double braces escape literals. No send with missing values or unreviewed expansions |
| Q769 | Saved prompts with blanks | Yes, such as "Write tests for {file}" |
| Q770 | Quick reply buttons | Continue, Run the tests and Explain fill an editable draft. Nothing sends on selection |
| Q837 | Prompts, presets and themes | Plain files you can copy between computers |

## Sharing and moving to another computer

| # | Topic | Rule |
|---|---|---|
| Q835 | Share a session | One offline static HTML document. Inert text and bounded local images only. No scripts, remote resources, executable links or raw credentials. Review before saving |
| Q1357 | Sharing a session | Preview the rendered, redacted export and recipient risk. Commands, changes and attachments are opt-in. Private notes, grants and project memory stay out |
| Q1358 | Private details | Remove recognized secrets, home paths and metadata. Explain residual risk, allow further redaction and never upload automatically |
| Q1359 | Moving to another computer | Separate private migration archive with manifest, version, checksums, settings, prompts, selected history, patches, new files and needed unpublished commits or bundles with explicit base prerequisites. No full clones, credentials, trust, memory or approvals |
| Q1360 | Opening that file | Validate archive size, schema, paths, links and duplicate identities in isolation. Dry-run project mapping and missing bases. Import to new IDs without overwriting or running anything. Require fresh trust |
| Q196 | Moving to another computer | Export and import one file. No syncing |
| Q305 | Migration format | Versioned ZIP with JSON, Markdown and declared file and Git payloads. Document ceilings and rejection behavior. Never use the public share format as a backup |
| Q875 | New computer | Import into a fresh profile, verify manifests and prerequisites, then reauthorize each project. Offer inspection when native history cannot move |

## Restore and cleanup protocol

1. Freeze writers under the workspace lease. Record the expected base, branch tip, file hashes, modes, links, index, open editors and vendor boundary. Inventory excluded paths. Fail closed on missing storage or unknown ownership.
2. Save current state independently, including the original index, and verify it can be read. Build the proposed file tree and a fresh conversation descendant separately. Compare their boundaries to the requested ones. Refuse a combined action if either is unavailable.
3. Persist an operation ID and phases: prepared, files installed, conversation selected, verified, committed. Revalidate inputs immediately before replacing anything. Retain originals until both outputs and Undo have been checked. These systems cannot commit atomically together.
4. On restart, open read-only and compare the journal to actual files, refs and vendor receipts. Finish or roll back with user review. Preserve both copies if ambiguous; never resend a message as recovery.
5. Apply the same ownership, exclusion, rescue and drift checks to discard, cancel during setup, archive, trash, bulk cleanup and delete-all. When in doubt leave files in place. The Undo timer is not permission to delete.
