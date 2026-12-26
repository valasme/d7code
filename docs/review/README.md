# d7code plan review

> **Historical report on 91872f0.** Read the [current resolutions](resolutions.md) and [active spec](../spec/README.md) before using this report. The original release numbers, line references in `decisions.csv` and scope recommendations below describe that snapshot only. The product is held at `v0.1.0`.

**Decision: proceed with risk tests only. Do not treat the plan as ready for a public build.** The most important change is to state exactly what each agent lets d7code stop. The second is to prove that a restore or cleanup cannot silently destroy work.

26 December 2026 · `91872f04392b11aa17a4bddec3ff584d6b6c230d` · Linux desktop · planning only

[Stage 0 gates](#stage-0-what-must-pass) · [File review](#file-by-file) · [Checks and sources](#what-was-checked) · [All decisions](decisions.csv) · [Asset brief](assets.md) · [Asset checklist](assets.csv)

**How to use this review.** Start with F01, F02, F08, F09 and F11. The other blockers apply before the affected capability is enabled. A feature can be withheld instead of blocking the whole app. Nothing here changes the accepted plan. Linux, the three agents, Electron/TypeScript/React, name, square theme, free MIT distribution and no d7code account or tracking remain fixed. No mockups or trademark opinions.

The [spec](../spec/README.md) takes precedence. I matched 1,569 IDs from 1,539 historical rows: 1,392 current rules, 152 indexed historical answers and 25 IDs sharing an original answer with another ID. The [ledger](decisions.csv) gives the two source locations, disposition and a recommendation or acceptance check for each. A reference to a finding means the rule participates in that decision, not that every related rule is wrong. Related rules share a check. Historical IDs are not new requirements.

**74 grouped findings:** 16 blockers, 30 high, 23 medium and 5 for later. “Checked” means the wording, conflict, external fact, prototype behavior in source or local fixture was checked. Examples are failure scenarios, not claims of incidents. “Suspected” needs an implementation or hardware trial. Inline Q numbers resolve to exact files and lines in the ledger. Numbers in brackets are first-party sources.

## Blockers

<a id="f01"></a>

### F01. The app cannot promise to see every action

**Checked · Q23, Q25, Q215, Q218, Q430, Q526, Q1238, Q1240–Q1241, Q1247, Q1510–Q1514**

ADR 13:3–5 promises more than the interfaces give, even accounting for the exception on line 14. Google says that configured allow/deny decisions do not prompt and Accept edits allows workspace edits. Claude can resolve a tool before the approval callback.[7][1]

**Example:** A user has already allowed an action in the Antigravity CLI. The d7code card never appears, so the app cannot promise a preview or a veto.

**Change:** Replace “always asks” with a tested table per build, mode, action and existing settings: blocked, intercepted before, reported after or invisible. Disable a mode if a required guard cannot be enforced. Otherwise clearly label vendor-controlled behavior. Logs distinguish an observed action from a grant.

<a id="f02"></a>

### F02. Codex’s strict setting is not a stable contract

**Checked · Q14, Q1239–Q1241, Q1246–Q1247, Q1511–Q1514**

OpenAI’s guide retires explicit `approval_policy = "untrusted"`. The 0.180.0 wire type still accepts that spelling. Tagged source describes an internal policy with execution-rule exceptions.[35][33][54]

**Example:** The research used `workspace-write` and a user reviewer. It does not show that the same combination starts and intercepts actions on the next release, or even cover the read-only row for all cases.

**Change:** Do not change the user’s global config or silently substitute `on-request`. Pass reviewer `user` explicitly, read back effective settings on start, resume, fork and turn changes, and test actual denials including preexisting rules. Hide unsafe combinations. Eligible sessions can otherwise use automatic review.[74][51]

<a id="f03"></a>

### F03. A Linux process identity is not proof of a human click

**Checked · Q45, Q251, Q352–Q353, Q523, Q525, Q1420, Q1428–Q1429, Q1474**

The engine trusts same-user software but claims to distinguish anything an agent starts. Peer credentials identify a peer, not the user’s intent or the full origin of an action.[13]

**Example:** A second normal window and an agent can have the same Linux user. A helper that checks only the executable cannot distinguish all callers or protect writable settings.

**Change:** Before stage 1 define trusted components and limits. Separate read-only CLI, session and approval channels. Bind approval authority to a private, noninherited UI connection and the exact operation; validate the frame too. Test isolated workers with no engine/control access. Without isolation, drop the hard same-user guarantee, not just add a warning.

<a id="f04"></a>

### F04. Read-only is a capability, not a prompt

**Checked · Q45, Q487–Q489, Q606, Q754, Q1252, Q1255, Q1323–Q1324, Q1460**

d7code’s own sandbox is delayed until after 1.0, but reviews and side questions promise enforced read-only use with any agent. A separate worktree still shares refs.[15]

**Example:** A reviewer starts with the normal user’s write-capable tools or an MCP service. Its prompt says not to edit. That does not restrict those tools.

**Change:** Use a read-only snapshot and deny mutating tools, writable shared state, network side effects and inherited credentials. Gate each adapter on an end-to-end negative test. If unavailable, allow manual review only. Apply this to title, summary and PR drafts too.

<a id="f05"></a>

### F05. Trust is checked too late

**Checked · Q77, Q101, Q143, Q278–Q279, Q527, Q598, Q600, Q634, Q742–Q743, Q1219, Q1279**

The promise not to run scripts in an untrusted project requires constraints on Git and environment discovery that the spec does not spell out. Git config can name an external filesystem monitor, used by status.[16][42]

**Example:** Adding a checkout triggers status, or a setup checker enters its configured environment, before the user decides to trust it.

**Change:** Start with inert metadata and file viewing only. No project-provided programs, hooks, filters, submodules, fetching, shell integration or agent discovery in that directory. Use a constrained reader or require trust for Git. Bind trust to canonical location, source revision and executable configuration. Never suggest a blanket ownership override.

<a id="f06"></a>

### F06. A command name does not describe what will run

**Checked · Q43, Q127, Q212–Q213, Q359, Q526, Q529, Q805, Q973, Q1219–Q1231, Q1319**

A saved grant survives changes to the code behind it. Q215 also conflicts with the broad cache and temporary-directory exception.

**Example:** The user once approved the test command. The next turn changes its script or build inputs, then automatic project checks launch the new code without review.

**Change:** Treat project commands as code execution. No remembered grants for shell expressions, interpreters or mutable runners without an explicit trust policy. Tie grants to tool, arguments, working directory, relevant configuration and version. Reconfirm changed inputs; default to asking when uncertain. Use per-session scratch instead of shared writable exceptions.

<a id="f07"></a>

### F07. Credential handling and history need separate promises

**Checked · Q10, Q92, Q131, Q167, Q171, Q216, Q279, Q300–Q301, Q321, Q525, Q878, Q1039, Q1232, Q1357–Q1358, Q1394, Q1397, Q1400**

Plain history, drafts, compressed original messages, terminal output and daily copies can all contain secrets. Q1400 names backups but gives no failure or rebuild procedure. A name/format list is not proof of removal. FTS5 can retain old index entries.[66]

**Example:** An unrecognized key in a first message survives in the title, a backup and an exported image. Removing one event does not remove these.

**Change:** Promise no intentional credential store. Exclude auth terminals and raw payloads by default. Minimize data before writing, restrict permissions, inventory all copies, support a redaction exception and rotate affected backups. Report removal coverage, retention and failures rather than guaranteed erasure. Recommend key rotation.

<a id="f08"></a>

### F08. Private Git refs are not private storage

**Checked · Q51, Q138, Q198, Q309–Q312, Q535–Q536, Q635, Q1134**

Q310 says never pushed, Q536 explicitly allows mirror exposure. A persisted private index may continue including newly ignored files. Both behaviors reproduced locally.[14][41]

**Example:** A local-only file is in a restore tree. A later ignore rule hides it in the project but not in the reused private index. A mirror of the project also receives the private ref.

**Change:** Prefer a separate app-owned object store outside the project with independently retained data, not just a private index or ref prefix. Recalculate inclusion against the real index and ignore policy on each save, exclude credentials by default and record omissions. Test after ignore changes, mirror, pruning and project deletion.

<a id="f09"></a>

### F09. Archive and cancel can remove the only copy

**Checked · Q32, Q104, Q113–Q114, Q199, Q311, Q342, Q532, Q559, Q873, Q1276, Q1347–Q1350**

Q32 requires a final save and Q532 offers to keep changed ignored files. Neither defines what happens when the final save is incomplete or an untracked file exceeds Q311’s 50 MB cutoff. Not every workspace belongs to d7code.

**Example:** After the last reply a user adds a 60 MB untracked file. If Archive treats a save that skipped it as complete, the directory can be removed after Undo expires. Neither the branch nor that save contains the file.

**Change:** Stop writers, take a final verified rescue copy with the index and branch tip, show exclusions, and keep the original until restore is proven or the user explicitly disposes of exclusions. Never remove the project folder, attached external tree or a shared handover workspace. Same rule for startup cancellation, cleanup, delete-all and bulk actions.

<a id="f10"></a>

### F10. Rewind needs a recoverable transaction

**Checked · Q51, Q137, Q199–Q201, Q492, Q719, Q739, Q1270–Q1272, Q1280–Q1287, Q1364–Q1365**

Moving a file tree, the real Git index and a vendor thread is not one atomic operation. A live dev server can keep writing. Q1270 intentionally clears staging; Q199 does not say how Undo recovers it.

**Example:** The disk fills between changing files and opening the old conversation. The UI shows the old discussion against new or partially restored files.

**Change:** Freeze all known writers, detect external drift, save original index and work plus exclusions, prepare a new history and file tree separately, journal each phase, verify both, then switch. Keep a recoverable original. On interruption offer rollback or finish, never send a prompt. Revert-one is a separate three-way operation; refuse conflicts without touching disk.

<a id="f11"></a>

### F11. Antigravity rewind is not settled

**Checked · Q200, Q290, Q492, Q592, Q739, Q1288–Q1291, Q1364–Q1365**

Google describes a fork at an agent message. The project found a whole-session copy instead. ACP’s proposal requires a supported, advertised cursor, not a guessed ID.[7][88]

**Example:** The cited `agy-copies.mjs` forks after each reply, not before the first prompt. It does not send a cursor. Success on one copy does not establish exact rewind or cover copies disabled.

**Change:** Keep Q492 open. Record advertised capabilities and, where supported, a real cursor, compare the next request’s visible history at first/middle/last positions and after restart. Support immutable saved copies only with explicit retention consent. If unavailable, offer files only or a new conversation from selected text, never call that the same memory.

<a id="f12"></a>

### F12. Restart can repeat real work

**Checked · Q34, Q76, Q93–Q95, Q190, Q346, Q387, Q560, Q1248, Q1351, Q1411–Q1419, Q1445**

Q93 restarts once, Q76 waits, Q1412 treats a crash as interruption and Q1419 rejects unspecified transitions. Starting a process is not permission to redo a turn.

**Example:** A push completed but the completion event did not reach the engine. A retry or “Continue all” can repeat the action.

**Change:** Separate window, engine, adapter and network failure. Reconnect views freely. On uncertain effects mark interrupted, reconcile against disk or remote, show the last confirmed step and require an explicit choice. No automatic re-send, re-approval or hidden prompt. Never change unaffected Done or Archived sessions.

<a id="f13"></a>

### F13. A pending approval can outlive its operation

**Checked · Q128, Q214, Q268, Q602, Q683, Q928, Q1043, Q1047–Q1049, Q1384, Q1405, Q1418**

Never expiring requests plus multiple views, a redirect and archive permit stale answers. “Only once” does not bind the answer to the same action.

**Example:** A file changes while a large diff is open in another window. The user approves the old diff or a delayed keypress lands on the next card.

**Change:** Persist a single transition from pending, keyed to engine generation, session, turn, vendor request and exact content. Invalidate on change, withdrawal, restart, archive or mode change. Keep the historical record only. Do not equate typed text with denial. Disable repeat and move focus away after a decision.

<a id="f14"></a>

### F14. The tested files may not be the merged files

**Checked · Q81, Q106, Q133, Q142, Q205, Q239, Q315, Q386, Q550–Q551, Q610, Q929, Q1303–Q1308, Q1310–Q1311**

Git says aborting a merge may not restore pre-existing work. A project queue cannot prevent external changes or a branch checked out in another worktree.[17][15]

**Example:** Checks passed, then main advanced or another window staged files. Squashing into the user’s dirty checkout could include unrelated work.

**Change:** One writer per workspace. Prepare against recorded base and tip in a clean tree. Verify the exact candidate and expected refs immediately before applying. Stop on drift or a dirty or externally held target. Update checked-out branches through Git, not behind the index. Only allow undo at the expected unpublished tip.[83]

<a id="f15"></a>

### F15. Cross-session access crosses the user’s privacy boundary

**Checked · Q61, Q174, Q272–Q273, Q524, Q692–Q697, Q1429, Q1458–Q1474**

Q1460 permits reading another session’s messages without asking. Q1474 promises agent CLI restrictions that the user CLI does not express. A project is not a consent boundary.

**Example:** A private discussion sent to Claude becomes input to another vendor, or a returned message wakes a higher-access session. The research only showed one list tool.

**Change:** Default off. Defer the bridge unless an authenticated per-session channel, exact recipient, approved excerpts and a total message and spend cap are available. No transitive permissions; replies land as drafts. Treat all local CLI callers as untrusted for privileged operations, including stop, export and auto-start. Deep links navigate or prefill only.

<a id="f16"></a>

### F16. A warning is not an Electron security boundary

**Checked · Q78, Q117, Q351, Q357, Q531, Q613, Q721, Q936, Q1258, Q1420**

The threat list arrives after the first public build. The builder’s runtime and actual user-namespace availability determine sandbox behavior. Electron advises sandboxing, isolation and IPC sender validation.[37][63][10]

**Example:** An AppImage starts without renderer protection but displays repository Markdown, terminal links, diagrams and approvals together.

**Change:** Move the threat model to stage 0. Verify packaged sandbox state, isolation, no Node in views, restrictive content policy, separate untrusted rendering, explicit frame permissions and narrowly typed calls. Block active sessions on an unsafe package; offer a verified native package. Do not weaken protection to make startup pass.

## High priority

<a id="f17"></a>

### F17. The sign-in fallback changes who holds credentials

**Checked · Q10, Q27, Q82, Q92, Q262, Q473, Q502–Q503, Q506–Q508, Q843, Q848, Q851, Q1375**

Anthropic distinguishes product login from subscription metering. OpenAI distinguishes Codex-managed login from an external token host. Q507 does not specify which flow, and ADR 9 treats them as one.[3][36][5]

**Example:** The installer offers an in-app subscription sign-in for every agent or accepts a token refresh request despite Q10.

**Change:** Publish only confirmed paths. Let the installed agent own login and renewal, with a separate nonrecorded system terminal. Until cleared, offer Claude’s documented API-key path, not a d7code subscription login. Require a new decision before hosting tokens. No answer is not permission. This is a technical dependency, not a legal review.

<a id="f18"></a>

### F18. The minimum version lost its agent’s name

**Checked · Q3, Q22, Q24–Q25, Q89, Q91, Q221, Q284–Q285, Q738, Q950, Q991, Q1344–Q1345**

Q738 was in the Antigravity section of the history and is now global. Q24 promises live models and changes for every agent. The SDK can use an installed Claude; its release metadata lists platform binaries.[2][50]

**Example:** A supported Codex 0.180.0 installation is compared against 1.6.4, or a CLI self-update changes the next resume.

**Change:** Maintain a per-adapter build pair, capability probe, support range and fallback. Recheck executable path and version on wake or replacement. Test the packaged Claude adapter without the optional binary and audit archive contents. Discover in a neutral environment before project overrides.

<a id="f19"></a>

### F19. Mandatory adapter methods contradict optional features

**Checked · Q25, Q96, Q220, Q283–Q285, Q927, Q1243, Q1366–Q1377**

Missing features must be hidden but every adapter must implement fork, redirect, mode and model changes. Q220 describes displaying unknown messages, not how to reject an unknown request for action.

**Example:** A client treats an unsupported redirect as ordinary Send, or waits forever after an unrecognized form.

**Change:** Require a small lifecycle plus typed optional operations. Negotiate on connect, fail closed for unknown requests and render inert summaries for unknown notices. Explicitly surface unsupported, refused, interrupted and unknown outcomes. No model list, cost, reasoning or helper hierarchy invented.[9]

<a id="f20"></a>

### F20. Changing mode after an action is too late

**Checked · Q14, Q44, Q217, Q388, Q432, Q627, Q681, Q975, Q1239–Q1241, Q1243–Q1247, Q1294, Q1366**

A mode name mixes approval reviewer, file reach, network and tool privileges. A temporary folder or network grant can survive a stricter selection.

**Example:** A Full access session wakes automatically or hands work to a Plan session whose underlying tools can write.

**Change:** Freeze dispatch during changes, expire grants, negotiate effective rights and fail closed or restart if not acknowledged. Show actual rights before the next action. No Full access inheritance, batch entry, wake or waiting-limit auto-resume. Plan approval changes the plan only; ask separately to execute.

<a id="f21"></a>

### F21. Do not render password requests as ordinary forms

**Checked · Q10, Q350, Q561, Q851, Q984, Q1367, Q1375**

MCP forbids sensitive information in form-mode elicitation. A warning still lets the value enter the UI and event log.[64]

**Example:** A server labels an API key field as a normal question. A recorded terminal also sees user input during elevation.

**Change:** Reject credential forms, never prefill secrets and validate HTTPS destination and origin before external sign-in. No password capture in d7code terminals, recording, crash reports or clipboard history. Cancel cleanly if no external route exists.

<a id="f22"></a>

### F22. Selecting a base can select different executable settings

**Checked · Q28, Q31, Q77, Q88, Q210–Q211, Q391, Q527–Q528, Q547, Q598, Q708, Q710–Q711, Q1268**

The chosen branch determines `d7code.json`, which also chooses the branch. Copy and starting-folder rules lack a policy for links and re-resolution.

**Example:** A PR selects a different setup command or an apparently local copy target points outside the worktree.

**Change:** Resolve the trusted user/default ref first, pin its revision and read configuration from that revision once. Do not follow a second branch override. Preview executable differences and file copies, reject escapes and recheck at use. No automatic external dependencies or credentials for an untrusted PR.

<a id="f23"></a>

### F23. Workspace ownership is ambiguous

**Checked · Q12, Q106, Q223, Q386, Q548, Q556, Q608, Q1295–Q1297, Q1355–Q1356**

Q106 allows one session in the project folder. Q386 permits two. Handover and imported terminal sessions add more writers.

**Example:** An imported CLI is still live when the new session starts; a later archive of the original session removes a shared tree.

**Change:** Use one writer lease per canonical workspace across windows, channels and imports. Inspect-only if a live owner cannot be excluded. Transfer only after a successful start and explicit relinquish. Archive a reference, never a shared directory.

<a id="f24"></a>

### F24. One user message is not one agent turn

**Checked · Q35, Q51, Q109, Q118, Q412, Q604, Q679, Q1038, Q1273, Q1370–Q1371, Q1414, Q1417**

Codex and Antigravity support steering inside an existing turn. Background completions can start turns without a user message.[5][7]

**Example:** A user sends two redirects, then clicks “Go back” on the second. There is no matching pre-turn snapshot.

**Change:** Represent a turn, its trigger and its inputs separately. Give redirects IDs, not imaginary undo points. Snapshot before any new work, including automatic wakes. Save queue order and pause state; never dequeue after Stop or a pending recovery. Define the first point after setup, before dispatch.

<a id="f25"></a>

### F25. Settling and archiving conflict with live work

**Checked · Q32, Q128, Q559, Q760, Q1418, Q1475–Q1485**

Needs you can be archived and restored to a request whose process was stopped. Automatic settlement stops running commands even in a clean Done session.

**Example:** A dev server keeps running after the reply. A merge triggers automatic settlement and stops it without warning.

**Change:** Only auto-settle a clean, inactive session with no remaining jobs, requests, queued messages or unresolved checks. Respect disabled automation. Withdraw or resolve before archive, reopen interrupted work as Needs you with a fresh request, and keep snoozed blockers discoverable.

<a id="f26"></a>

### F26. The fork boundary is off by one unless specified

**Checked · Q51, Q200, Q1280, Q1286, Q1288–Q1289, Q1291, Q1364**

Codex’s `lastTurnId` is inclusive and must not be in progress. Claude identifies a message by UUID.[34][2]

**Example:** “Go back to before B” sends B’s ID, so B stays in the agent’s context while its file changes vanish.

**Change:** Store the previous completed boundary, actual adapter IDs and file manifest together. Offer “before this message” or “after this reply” explicitly. First message means a clean history. Thaw a fresh descendant, not the recovery copy itself. Label lossy context and exclude private notes.

<a id="f27"></a>

### F27. A passed check can describe old files

**Checked · Q753, Q788, Q983, Q1253, Q1303–Q1304, Q1317–Q1321, Q1388**

“Must pass” conflicts with “Merge anyway.” Watches can miss changes, and checks themselves may write files.

**Example:** The formatter edits a file mid-check or the user pushes new commits while checks run. A green result remains attached to a different candidate.

**Change:** Store tested tree, recipe, environment and exit status, revalidate before merge. Separate advisory from required. Never override required checks; record explicit advisory overrides. Cancellation, timeout and missing tools are not success. Cap retries per tree and stop if no progress.

<a id="f28"></a>

### F28. Commit defaults can include unrelated work

**Checked · Q53, Q143, Q239–Q240, Q318, Q441, Q610, Q1298–Q1302**

“Everything” has no ownership boundary. Hook changes can happen inside the commit rather than before the promised confirmation.[42]

**Example:** A partially staged user fix and generated files enter an agent commit; a hook also changes the index.

**Change:** Use a reviewed candidate manifest; separate earlier user changes, untracked and suspected secrets, preserve partial staging. Verify actual commit contents. If a hook changed them, stop before push and show the difference, not a fictitious pre-commit prompt. Do not silently skip hooks.

<a id="f29"></a>

### F29. Git cannot prove who changed a line

**Checked · Q49, Q80, Q136, Q286, Q439–Q440, Q549, Q749, Q782, Q785, Q1282**

A diff provides a comparison, not attribution. The base moves, a formatter runs and both user and agent can change the same line.

**Example:** The UI states an agent caused a change actually made by the editor between two observed steps.

**Change:** Freeze comparison IDs for start, last update, turn and last review. Distinguish observed tool edits, unverified correlation and unknown origin. Key comments to blob, range and context, flag ambiguity, reset review on content change and keep the original diff available.

<a id="f30"></a>

### F30. Remote state is stale by design

**Checked · Q141–Q142, Q241–Q245, Q442–Q445, Q552, Q605, Q806, Q853, Q1061–Q1065, Q1313–Q1316**

A timer is not a merge guard. CLI checks distinguish pending, skipped and cancelled. A merge can require an exact head commit.[69][68]

**Example:** The head changes after review, or a queued merge is shown as complete. A protected-branch rejection is shown as someone else’s push.

**Change:** Check permissions and remote head just before the operation. Bind merge and force-with-lease to the reviewed SHA. Respect queues and protection, re-read before marking merged, handle deleted forks, stale comments, rate limits and permission failures separately.[14]

<a id="f31"></a>

### F31. A database backup is not a recoverable session

**Checked · Q64, Q171, Q192, Q194, Q298–Q299, Q533, Q658, Q836, Q1142, Q1151, Q1389**

Q533 omits files; Q1142 and Q1151 can prevent daily backups indefinitely. SQLite’s backup API produces a database snapshot, not referenced files.[18]

**Example:** After a drive failure the message exists, but its attachment and restore tree do not. A laptop used on battery reports a stale backup as current.

**Change:** Distinguish metadata backup from full recovery. Define a consistent manifest of blobs, points, versions and missing items. Show last successful and last verified times. Allow manual backups, bound overdue work and restore-test on an empty profile. Do not overwrite the damaged source.

<a id="f32"></a>

### F32. “No repos” cannot guarantee migration

**Checked · Q196, Q305, Q835, Q875, Q1357–Q1360**

A branch name plus JSON is not unpublished commit history. Git bundles can include selected refs and require prerequisites.[65]

**Example:** The new machine has an older clone; the old session’s only unpushed commit is missing. An imported archive could restore stale trust or settings.

**Change:** Separate safe static sharing from private migration. Export selected unpushed history, base prerequisites, tracked and selected new files with checksums. Dry-run import into isolation, validate paths, sizes, links and duplicates. Never import trust, auth or active approvals. Show unavailable history and never auto-run.

<a id="f33"></a>

### F33. The event list cannot rebuild everything it promises

**Checked · Q167, Q191, Q267, Q296, Q928, Q1380, Q1383, Q1394–Q1409**

Pins, snooze, goal edits and some lifecycle reasons have no corresponding event. Immutable events also conflict with joining streaming chunks and permanent deletion.

**Example:** Rebuilding a snoozed session makes it reappear in the inbox, or power fails before the final joined message is written.

**Change:** Name the owner of every field. Add missing events or exempt explicit tables. Commit sequence, request receipt and projection together. Stage numbered chunks, finalize once, preserve interrupted text and define redaction tombstones. Rebuild must match all promised fields after each fault.

<a id="f34"></a>

### F34. The copied engine may still need the old installation

**Suspected · Q75, Q166, Q186–Q187, Q189–Q190, Q264, Q271, Q348, Q390, Q490, Q563–Q564, Q745, Q1258–Q1259**

ADR 6 does not specify what is copied or how the engine starts and drains. Electron’s `runAsNode` fuse affects process startup.[77]

**Example:** The AppImage mount disappears, then a late import, PTY native module or new agent needs a missing path.

**Change:** Test complete versioned runtime copies including helper libraries on both architectures. Atomic one-owner start, previous-engine handshake before migration, single writer lock, restart only after draining. Preserve old runtime while referenced. Test relaunch on restored data and fail closed if incompatible.

<a id="f35"></a>

### F35. The last window is not a supervisor

**Checked · Q36, Q149, Q187, Q190, Q265, Q267, Q269–Q270, Q1421, Q1424–Q1427**

If the engine dies without a window Q190 has no actor. “Skip to current” lacks a sequence barrier and pending request replay.

**Example:** A slow renderer misses an approval, then applies older stream data or shows only the last 60 steps at reconnect.

**Change:** Choose a supervisor or reconcile on the next launch; do not promise unattended restart. Snapshot at sequence N including every pending request, resume after N, bound queues and isolate terminal backpressure. Prove monotonic display and exactly one answer under concurrent windows.

<a id="f36"></a>

### F36. The memory policy does not limit the whole workload

**Suspected · Q39, Q165, Q274, Q276–Q277, Q349, Q558, Q931, Q1144–Q1150**

Four jobs each capped at half of an 8 GB machine allow 16 GB in aggregate. Linux can invoke the OOM killer at a cgroup hard limit.[32]

**Example:** Concurrent builds exhaust memory before idle eviction. A detached child survives Stop or a single PTY-host crash ends multiple terminals.

**Change:** Reserve headroom and set a total admission budget. Track per-job process groups or delegated cgroups where available; expose degraded operation. Distinguish quiet long-lived jobs from timed utilities and report survivors. Do not call every unexpected exit an OOM.

<a id="f37"></a>

### F37. Storage can fail between any two steps

**Checked · Q341, Q344, Q699–Q706, Q740–Q741, Q1140, Q1435**

A network home warning alone is insufficient if WAL is used; WAL does not work on a network filesystem. XDG specifies private runtime lifetime and permissions.[19][48]

**Example:** A drive disappears during a checkpoint or SQLite is full before the next disk-space check. A fallback socket lives in a synced folder.

**Change:** Resolve XDG overrides and use a local, private runtime and database. Check repo, state and backup volumes separately. On write failure block new work, retain an emergency buffer and mark unsaved text accurately. Reconcile mount identity before resuming; never recreate a missing worktree blindly.

<a id="f38"></a>

### F38. The install flow contradicts the risk list

**Checked · Q357, Q967, Q1224, Q1528, Q1535, Q1552–Q1556**

Q1224 flags network-to-shell commands. Q967 makes one the primary interface, while Q1552 expects a question on stdin shared with script text.

**Example:** A user follows the website in a noninteractive shell. Confirmation has no terminal to read, or installation begins before verification.

**Change:** Lead with signed native packages. If kept, download a versioned installer, verify it before running and use a controlling terminal for consent. No terminal means no change without explicit noninteractive intent. Preview exact operations, keep elevation narrow, test abort, rerun and uninstall.

<a id="f39"></a>

### F39. Release integrity and emergency rollback are underspecified

**Checked · Q70, Q175–Q176, Q182, Q358, Q360, Q516–Q519, Q936, Q964, Q968**

A weekly cadence and dependency hold can consume the whole security deadline. A build attestation identifies provenance, not whether the release is acceptable.[47]

**Example:** A bad signed release migrates the DB; an older binary cannot read it. Withdrawing the download does not repair installed machines.

**Change:** Specify trusted signing identity, distribution-specific metadata verification, key rotation and rollback protection. Isolate signing from untrusted builds. Rehearse a superseding emergency fix and restoring an older DB without losing later work. Allow documented urgent exceptions to both waits.

<a id="f40"></a>

### F40. Installing globally is the wrong default

**Checked · Q844, Q858–Q864, Q867, Q1085–Q1086, Q1332–Q1338**

A global skill affects unrelated projects. An install count is not review. The upstream tool documents telemetry and content-handling behavior.[43]

**Example:** A mutable branch changes after preview or a linked installation is shared by another agent. Switching off a skill moves a file d7code does not own.

**Change:** Default to project scope, pin revision and reviewed file manifest, then install those exact bytes. Require explicit all-project consent. Only relocate app-owned files; preserve links and local edits. Disable telemetry and audit requests and test outbound traffic.

<a id="f41"></a>

### F41. One MCP form is not one atomic write

**Checked · Q845, Q984, Q1087–Q1089, Q1339–Q1341, Q1372**

Testing starts a program. Agent configuration differs; backup files may contain existing credentials. Environment-variable names are not universally interchangeable.

**Example:** One agent saves a change, another rejects it, and a third configuration changed after preview.

**Change:** Show transport, scope, command, secret references and actual diffs per supported agent. Ask before Test. Re-read before atomically replacing each file, preserve permissions and comments, report partial success and restore only unchanged targets. Never copy secret literals or execute on import.

<a id="f42"></a>

### F42. Privacy wording misses disclosures

**Checked · Q30, Q41, Q64, Q170–Q171, Q245, Q400, Q466, Q578, Q618, Q634, Q713, Q898, Q1256, Q1538, Q1567**

Session titles are derived from text. Updates, Git fetch, PR refresh, agent traffic, Skills, docs and reports have distinct recipients. “No tracking” does not mean “no connections.”

**Example:** A first line with a customer name appears on a locked desktop, in the taskbar or suggested branch. A diagnostic URL contains local paths.

**Change:** Make public surfaces generic by default, allow titles explicitly, and generate neutral branch names. Document initiator, destination, trigger, data and opt-out. Make diagnostics structured, redacted and previewed before opening a public issue or exporting. Test offline and after disabling network features.

<a id="f43"></a>

### F43. Stage 0 and stage 1 have conflicting dependencies

**Checked · Q72, Q255, Q351, Q490–Q499, Q571, Q581, Q592, Q1163, Q1258–Q1261**

The short gate excludes Q1163, ADR 13 and several risks in the spec index. The fallback uses a terminal not scheduled until stage 3. Stage 1 exit omits rewind and refusal.

**Example:** A prototype passes one approval, closes a window and commits. The plan permits calling stage 1 finished without proving denial, recovery or a packaged installation.

**Change:** Adopt the gate table below. Move safety, basic keyboard use, installation and recovery earlier. Use an external terminal for setup. Do not promise internal terminal-only support until it exists. Keep the tests; discard disposable UI, not the regression evidence.

<a id="f44"></a>

### F44. The research overstates what a fake response proves

**Checked · Q370, Q372, Q376, Q495, Q521, Q579, Q583–Q591, Q594, Q1447–Q1452, Q1514**

`risk-codex2.mjs` records requests and two paths. Its empty initial commit has no tracked change to lose. No request does not prove a successful reset. `risk-agy.mjs` exercises only two pairs.

**Example:** A command fails before running or is blocked internally. The test records no approval and calls the command “ran.”

**Change:** Assert attempted, intercepted, approved, executed, exit code and exact file effects separately. Add a known changed tracked sentinel and a control. Record versions and effective policies, fail on timeout or missing expectations, isolate credentials and disallow real egress. Separate deterministic CI from required signed-in release checks.

<a id="f45"></a>

### F45. Approval and status controls need nonvisual equivalents

**Checked · Q67, Q125, Q158, Q389, Q683, Q690, Q1048, Q1217, Q1497–Q1498, Q1517, Q1541**

Hover-only names and a second keypress are not a complete accessible interaction. WCAG includes keyboard access, target size with exceptions and alternatives to dragging.[28]

**Example:** A held key confirms a risky action twice, or keyboard focus remains in a hidden Changes pane after a resize.

**Change:** Use named controls, persistent risk text, keyboard and touch access, non-drag reorder, visible focus, and one deliberate confirmation with auto-repeat ignored. Test Orca, reduced motion and high contrast on the first approval, not just before 1.0.

<a id="f46"></a>

### F46. Release readiness is both optional and mandatory

**Checked · Q83, Q179, Q376, Q501, Q579, Q583, Q594, Q869, Q1520–Q1521**

“Nothing waits for accounts” conflicts with manual real-agent checks. A week without using a terminal is unclear if setup and fallback require one.

**Example:** All fake tests pass but sign-in renewal was never tried and none of the new users reached a reply.

**Change:** Separate contributor, preview and supported release gates. Require a dated real-account check for every advertised path with one named tester and no tokens recorded. Document unsupported combinations. Measure first run with and without prerequisites; do not call partial support parity.

## Medium priority

<a id="f47"></a>

### F47. The core job competes with an optional platform

**Checked · Q1–Q2, Q6, Q11, Q72, Q83, Q496–Q500, Q1182, Q1519–Q1520**

Every remaining stage 1–4 idea gates 1.0 even though Q11 puts feature count last.

**Example:** Users can supervise three agents but cannot get a stable release until skill management, instant starts, sharing and custom themes ship.

**Change:** Propose a smaller 1.0 vote, not a silent spec change. Keep agent setup, separate workspaces, inbox, stop/approval, recovery, accessible diff, local finish, basic PR path, signed packages and docs. Defer automation, skill/MCP editing, agent messaging, deep editor features, prewarming and migration. Keep the chosen agents and Linux stack.

<a id="f48"></a>

### F48. Unknown usage looks like a hard limit

**Checked · Q24, Q26, Q94, Q222, Q427, Q541, Q630, Q715, Q736, Q799, Q803, Q1148**

Daily caps, context and reset time depend on what the agent reports, not a universal meter.

**Example:** Two sessions start before either returns cost. A local model has no money or reset field.

**Change:** Label unknown, stale, estimated and provider-reported separately. Scope spend by account and currency with explicit rollover. Make this a soft stop for new turns, never promise control of external usage. Show actual loaded inputs only where reported.

<a id="f49"></a>

### F49. Handover can send more than a user expects

**Checked · Q38, Q119, Q223, Q225, Q291, Q607, Q773, Q800, Q1249–Q1255, Q1257, Q1292–Q1293, Q1322**

One-click handover conflicts with review-before-send. Summaries, templates, terminal output and linked sessions can carry unrelated or private text.

**Example:** A commit box opening calls the model using history from a private project, or a handover sends a discarded draft.

**Change:** Show destination, exact selection, inferred summary, attachments and cost trigger. Make generated text explicit and editable; keep private notes out. Only send after confirmation. A failed transfer preserves the old owner and local draft.

<a id="f50"></a>

### F50. Rendered content and exports need the same rules

**Checked · Q46, Q116, Q120, Q123, Q323, Q356–Q357, Q417, Q448, Q531, Q822, Q835, Q1024–Q1025, Q1124–Q1125**

HTML-as-code does not cover SVG, math, diagrams, pasted links, terminal output or copy-to-spreadsheet. “Show all” cannot recover bytes deliberately discarded.

**Example:** A large log omits its middle. The shared HTML or an expanded diagram tries to load an external asset.

**Change:** Use an offline allowlist renderer, no scripts or network in exports, isolated bounded media decoders, controlled link opening, plain-text copy options and explicit omission markers. Cap line, decompressed pixel and output sizes before rendering. Keep approvals separate and complete.

<a id="f51"></a>

### F51. Replacing a large file with a path changes consent

**Checked · Q47, Q423, Q425, Q607, Q771, Q773, Q896, Q1035–Q1039**

The file may be outside the allowed tree, changed since preview or impossible to open in another workspace. Media limits vary; Google documents both per-item and aggregate bounds.[7]

**Example:** A user picks a large screenshot; the agent receives a private home path instead. Screen capture can be cancelled by the portal.[94]

**Change:** Preview bytes, recipient and content limit. Offer downsize, approved copy, explicit path or cancel. Do not follow links silently. Treat portal denial as cancel and offer ordinary file pick. Revalidate on send and protect drafts locally.

<a id="f52"></a>

### F52. PTY and editor recovery are underspecified

**Checked · Q55, Q149, Q319–Q323, Q447, Q654, Q1067–Q1075, Q1426**

Rendered scrollback is not a running terminal. “Go to trash” has no failure path and unsaved editor buffers are not in Git.

**Example:** Closing a busy tab or losing the PTY helper destroys context. An external edit happens between checking mtime and saving.

**Change:** Keep bounded terminal state per workspace; exclude sign-in and secret entry. Tell live from replayed output. Check revision and encoding on save, preserve mode and line endings, offer conflict copy, recover drafts and never turn failed trash into permanent deletion.

<a id="f53"></a>

### F53. The inbox can hide the work it promises to show

**Checked · Q40, Q214, Q760–Q761, Q994, Q1003–Q1004, Q1490, Q1495–Q1498**

Oldest-first, snooze, filters, folded children and the three-item Home preview lack a shared counting rule.

**Example:** A snoozed child needs access and the active project filter hides two more requests. Home says nothing needs you.

**Change:** Use one canonical queue with age, visible, snoozed and total counts. Count a session once, show global hidden count, surface blocked children and open at the pending request. Never approve from Home or a notification.

<a id="f54"></a>

### F54. Layout intervals overlap and stop too early

**Checked · Q56, Q155, Q229, Q333, Q730, Q882–Q885, Q887, Q1005, Q1012, Q1213, Q1503**

700 and 1000 fit two ranges. At 200% zoom a 480-pixel content area can leave roughly 240 CSS pixels. A fixed row cannot guarantee room for enlarged text.

**Example:** A 400-pixel sidebar leaves no useful conversation when a docked approval opens.

**Change:** Use content width after zoom and minimum pane sizes, not just window width. Below 700 show one pane; 700–999 compact; 1000–1400 adaptive split; above 1400 optional third. Stack earlier when minimums fail. Keep actions reachable at 320 CSS px and test the smaller tiled case.[28]

<a id="f55"></a>

### F55. Shortcuts conflict by focus and keyboard layout

**Checked · Q35, Q57, Q110, Q125, Q219, Q235, Q419, Q604, Q662–Q690, Q780, Q901, Q989–Q990, Q1073, Q1079**

Esc closes, pauses or stops. Ctrl+Shift+F searches two areas. Physical-key matching contradicts some displayed letters. Vim editing is deferred but its behavior appears in current rules.

**Example:** A user thinks Esc cancelled an agent when it only paused queued work, or Alt+Up jumps messages while moving an idea.

**Change:** Publish a focus map: composition, dialog, active control, session, global. Preserve terminal conventions, make Stop independently reachable, suppress repeated approvals, show actual layout labels and distinguish a key preset from a Vim editor.

<a id="f56"></a>

### F56. The adjusted theme still has failing combinations

**Checked · Q67, Q157, Q228, Q639, Q725, Q790, Q1184–Q1187, Q1199–Q1205, Q1210, Q1216–Q1217**

The input edge on the hover token calculates to 2.9655:1 light and 2.7439:1 dark, below 3:1 where the edge is necessary. A single TypeScript sample cannot establish all syntax colors.[28][82]

**Example:** A checkbox on a hovered row lacks a visible boundary. Focus on an inline removed word is also below the target if that combination occurs.

**Change:** Keep square geometry. For hovered inputs test a light 0.63 and dark 0.56 neutral edge, or use an opaque backing. Define high contrast, selection, terminal, diff and focus tokens explicitly. Validate mapped variables, not arbitrary pasted CSS, with contrast checks against actual states.

<a id="f57"></a>

### F57. No production asset contract

**Checked · Q228, Q733, Q816, Q828, Q1041, Q1208, Q1489, Q1498, Q1557, Q1569**

The square 7 does not define small sizes, separate Nightly identity, tray attention or metadata. Color alone is a fragile channel distinction.

**Example:** Both builds and an attention icon look identical on a monochrome panel. An otherwise complete package has no matching store entry.

**Change:** Use distinct shape and name for Nightly, a visible attention marker and app/desktop/icon IDs tied to the same release. Require asset validation and a store metadata check. See the asset inventory.

<a id="f58"></a>

### F58. The CLI and offline claims do not match

**Checked · Q272–Q273, Q340, Q696, Q846, Q852, Q854, Q856–Q857, Q914, Q986, Q988**

Q272 omits stop, export, open and doctor. Q856 says everything but agents works offline. Setup pages and history can work without Git even though Q852 says nothing does.

**Example:** No engine is running. `status` cannot distinguish no jobs from an unreachable engine, or the UI offers to install a package offline.

**Change:** Define each command, permissions, exit status, JSON version and startup effect. Keep diagnostics and local history available without Git; disable only unavailable functions. Test disconnected and missing-tool combinations explicitly.

<a id="f59"></a>

### F59. Desktops have capabilities, not one fixed feature set

**Suspected · Q36, Q41, Q59, Q159, Q161, Q236, Q463–Q467, Q568, Q615–Q616, Q909–Q920**

Tray availability, global shortcuts, capture, notification actions, DND and activation differ at runtime. Electron uses a tray backend fallback and on Wayland uses portals for global shortcuts.[11][70]

**Example:** No tray and no notification service are present. Closing the last window leaves an invisible approval and no way to quit from a tray.

**Change:** Detect capabilities instead of promising everything. Explain running jobs before closing if no return path is visible. Provide relaunch and CLI status, in-app fallback and safe quit. Verify notification silence and avoid custom audio if DND cannot be respected.

<a id="f60"></a>

### F60. Workspace names and ranges do not reserve resources

**Suspected · Q101, Q148, Q209, Q324, Q599, Q636, Q752, Q987, Q1135**

A port range is only a suggestion; dependency copies may be costly or inconsistent. Prebuilt trees become stale after more than a branch change.

**Example:** Two channels pick the same port. A setup script or runtime changes and an idle tree retains old dependencies or local data.

**Change:** Lease across channels, check bind results, pass range semantics and retry. Key reuse by base SHA, reviewed setup, copies, trust and tool versions. Never cache secrets or run setup while untrusted. Probe filesystem copy support and budget disk before falling back.

<a id="f61"></a>

### F61. Branch selection omits changes that have no commit

**Checked · Q29–Q30, Q80, Q202–Q205, Q544, Q546, Q601, Q634, Q767, Q1268**

Merging a branch does not include unrelated working-tree edits. “Latest” after a timeout may not be the latest remote. Branch names can expose prompt text.

**Example:** Bring in another session’s work reports success while all source edits are uncommitted.

**Change:** Show the exact base SHA, local/remote freshness, branch ownership and uncommitted-file preview. Offer commit or an explicitly reviewed patch. Validate branch names and reserve unique neutral names per channel. If already checked out, open that workspace or branch afresh.

<a id="f62"></a>

### F62. Speed promises include time outside the app

**Checked · Q69, Q247, Q365, Q368, Q634, Q1104–Q1112, Q1120, Q1131, Q1140**

Q634 allows three seconds of fetch alone against a two-second new send. Setup and login may add minutes. Two independent 20 Hz batches consume up to about 100 ms before other work.

**Example:** A first session meets every local benchmark yet fails Q1109 waiting for a network timeout. At 144 Hz a frame lasts about 6.94 ms, not the 16 ms budget in the note.

**Change:** Define start/end, hardware, sample count, warm/cold paths, P50/P95 and a tail limit. Time visible acceptance separately from dispatch and vendor reply. Use one bounded flush path and measure first real pixels, not a placeholder. Set budgets for packaged downloads per architecture.

<a id="f63"></a>

### F63. Concurrency rules cannot all apply literally

**Checked · Q929, Q1132–Q1133, Q1136–Q1137, Q1147, Q1152**

Git is serialized per project yet two worktrees start together. Background polling and wake deadlines contradict “no timers.”

**Example:** A single queue blocks a restore behind a huge checkout, while an unwatched inactive file keeps a stale check result.

**Change:** Separate shared-ref mutations from isolated reads and checkout workers. Reserve a consistent base first; serialize mutations, then run bounded parallel work. Revalidate on wake, watcher overflow and review. Prefer one next-deadline timer, no idle redraw loop.

<a id="f64"></a>

### F64. There is no credible ten-minute test budget yet

**Checked · Q178, Q373–Q375, Q379, Q955–Q956, Q963, Q1100, Q1155–Q1159, Q1162, Q1556**

Every change includes real agents, desktop combinations, all installer systems, performance comparisons and release-like builds. The notes report isolated benchmarks, not matrix duration.

**Example:** A nightly regression is “fixed” by deleting an unreliable safety test to meet a PR deadline.

**Change:** Keep a measured fast PR gate with pinned adapters, safety and representative packaged smoke tests. Run a broader matrix on relevant changes/nightly, full signed-candidate tests before promotion. Require owners and expiry for flakes, never waive data-loss tests. Publish duration and noise before enforcing a 10% change.

<a id="f65"></a>

### F65. Package availability and version labels are ambiguous

**Checked · Q70, Q83, Q179, Q246, Q501, Q516, Q571, Q594, Q955, Q963, Q1523–Q1525, Q1566**

One tag builds every format but some formats arrive only at stage 4. “Stable from first usable” is not the same as 1.0 support.

**Example:** An ARM user downloads a preview that was only tested on x86_64; a release note implies all agents passed.

**Change:** Publish a release matrix for channel, package, CPU, minimum distro, desktop, agent build and tested status. Name previews as such. Require install, upgrade, coexistence, rollback and uninstall proof per supported row. Keep security fixes outside feature freezes.

<a id="f66"></a>

### F66. Free hosting is a budget, not an invariant

**Checked · Q79, Q247, Q965, Q969, Q1560–Q1561, Q1563**

Cloudflare lists 10 GB-month free storage plus operation quotas. At 150 MB each, ten versions of two formats on two architectures approach 6 GB before repository overhead.[31]

**Example:** Duplicate copies, old metadata or failed publishes change costs. A domain or signing key expires while native updates depend on it.

**Change:** Measure stored bytes and operations per publish, set a cap, clean unreferenced artifacts only after verification, preserve signed metadata and test a fallback through GitHub. Include ownership, renewal and recovery in the release checklist.

<a id="f67"></a>

### F67. No-JavaScript and version consistency lack acceptance tests

**Checked · Q514, Q966, Q1526–Q1542, Q1545–Q1551, Q1559, Q1562**

Static pages can work without JavaScript but search, Copy and tabs are enhancements. Starlight’s search uses Pagefind.[44]

**Example:** A download tab hides the only matching file without scripts, or stable help references a nightly-only setting.

**Change:** Use anchor-linked sections and selectable commands, ordinary navigation and a static task index. Pin docs, screenshots, downloads and release notes to one manifest. Define the 200 KB budget as transferred initial HTML/CSS/JS/fonts per page; load search and video on demand. Check with JS off.

<a id="f68"></a>

### F68. Error copy claims facts not established

**Checked · Q335, Q893, Q1091, Q1430–Q1446, Q1547, Q1567**

Q1440 assumes a concurrent push, Q1442 assumes a good backup, and Q1445 says work is saved. Q1547 demands a docs target for each error.

**Example:** A protected branch denies a push. “Get their commits” cannot solve it. A first-run disk failure has no backup at all.

**Change:** Use a typed error catalog with evidence, retry safety, user action, redacted details and tested help anchor. Give unknown cases neutral wording. Only claim saved through a recorded point and verified backup time.

<a id="f69"></a>

### F69. The review process makes an extra agent mandatory

**Checked · Q73, Q257, Q381–Q385, Q522, Q582, Q596, Q970, Q1172**

Q382 requires a second AI review, which conflicts with a no-delegation workflow. The plan is historical but Q384 says to edit it as if current.

**Example:** A solo owner cannot merge under the stated process, or revises an old answer instead of the controlling spec.

**Change:** Allow owner review backed by CI and an independent human for sensitive changes where practical; never require another AI. Update the active spec, ADR and replacement index together. Append history rather than silently rewriting it. Give each stage a decision owner, proof and rollback condition.

## After 1.0

<a id="f70"></a>

### F70. Local voice and drawing still need privacy rules

**Checked · Q48, Q250, Q474–Q476, Q771–Q772**

Local processing does not define recording indicators, model provenance or temporary capture retention.

**Example:** The push-to-talk key loses focus or an annotation leaves a readable secret in the original.

**Change:** Keep deferred. Stop on focus loss or permission revocation, discard raw capture by default, verify downloads, show a preview and never send automatically. Flatten only an approved copy; keep crop and irreversible redaction distinct.

<a id="f71"></a>

### F71. A local browser is not a trusted page

**Checked · Q251, Q477–Q480, Q974**

A dev server can redirect and browser permission outlives the original page. Custom styles must not affect trusted controls.

**Example:** A local page navigates to a remote login after access was granted.

**Change:** Keep deferred. Use a disposable per-project browser partition, no app bridge, explicit origin and navigation checks, visible active control and immediate revoke. Isolate privileged controls from themes as well as web content.

<a id="f72"></a>

### F72. Missed jobs lack a defined clock and budget

**Checked · Q187, Q252, Q481–Q484, Q565, Q871, Q1518**

Run once after downtime, no overlap, low battery and waiting for reset need a single precedence rule.

**Example:** A daylight-saving change and restart both trigger a missed run with an old approval.

**Change:** Keep deferred. Store zone and occurrence ID, deduplicate, require fresh trust, never replay missed runs after a user pause, enforce cost limits and show a kill switch. No automatic Full access.

<a id="f73"></a>

### F73. Picking a winner can discard work that was never compared

**Checked · Q253, Q485–Q486, Q542, Q767, Q778**

Races and chained starts conflate done, reviewed, passed and merged. Uncommitted losers or differing bases undermine the comparison.

**Example:** A losing session has a useful local file and a running server. Choosing another hides both.

**Change:** Keep deferred. Pin identical start and check recipe, compare unknown cost as unknown, require explicit branch integration and archive only after rescue. For chains specify required successful outcomes, dependency cycles and cancellation.

<a id="f74"></a>

### F74. Deferred features can weaken current boundaries

**Checked · Q67, Q757, Q762, Q764, Q776, Q801, Q808–Q809, Q812, Q889, Q902, Q906, Q922, Q1262**

Desktop search, phone alerts, automation and profile support each change disclosure or trust. No corresponding consent rules exist.

**Example:** A shared screen exposes private titles or a later profile reuses another profile’s socket.

**Change:** Keep outside 1.0. Make each a separate consent and retention decision. Reserve profile-scoped IDs and event versions now; do not build a generic plugin framework or hidden data collection.

## Stage 0: what must pass

These are proposed gates, **not completed tests**. Keep the fixtures, reproduction instructions, expected effects, redacted results and exact package/CLI versions. A text recording alone cannot prove a command did or did not run. Replace Q495 with “Discard the prototype UI; keep the tests.”

| Order and owner | Pass condition | If it fails |
|---|---|---|
| 0A · adapters · Q491, Q1514 | For each supported build, use clean and preconfigured profiles. Cross Ask and Accept edits with ordinary, protected and previously granted actions, native edits, reads, helpers, tools and policy changes. Denial leaves the sentinel unchanged, approval acts once, no receipt is not a pass. Repeat after fork, resume and update. | Remove the mode or action, or label it vendor-controlled with explicit user choice. Never downgrade silently. |
| 0B · engine · Q523, Q1428 | Threat model first. Check UI, CLI, external content, agent descendants and other users as separate actors. Only the intended live UI can answer the exact current request. Race two windows, withdrawal, reordering and restart. | Withhold privileged automation and untrusted execution. Add isolation or narrow the promise before exposing a real project. |
| 0C · storage and Git · Q492 | Prepare staged and unstaged changes in one file, new, ignored, newly ignored, large, binary, symlink, executable, renamed, submodule and LFS cases. Fail storage or kill the process at every save, apply and delete boundary. Compare file manifests, modes, index and refs after rollback and re-open. No silent omission or unexpected mirror transfer. | Keep the original tree and block destructive operations. Offer inspection or copy-out only. |
| 0D · adapters and storage · Q492, Q592 | Start, steer, deny, stop, resume and fork on each CLI. For first, middle and last boundaries inspect the next fake-backend request for included and excluded markers, attachments and tool results. Test compaction, missing history, copies off and relaunch. Check files at that same boundary. | Distinguish files-only, a new context and true rewind. Do not claim parity. |
| 0E · lifecycle · Q490, Q563 | Use installed AppImage and deb, close every window, lose the mount, trigger a lazy load, update while busy and reopen with a newer UI. Check a running child, a pending grant, PTY output, socket identity and database owner. Kill the headless engine separately. | Delay update until a safe drain or withdraw failing package; never lose or repeat a turn. |
| 0F · security and Linux · Q493 | Check sandbox and actual renderer/IPC settings on Ubuntu 24.04 deb and AppImage plus intended Arch package. Include no-tray, no portal, no notification, offline, secondary-channel and no graphics cases. Test installed native helpers, not only dev mode. | Publish only verified configurations with explicit missing capabilities. |
| 0G · durability · Q194, Q371 | Interrupt at dispatch, effect, acknowledgment, partial stream, index update, migration and redaction. Restore a backup into a clean profile. Compare promised views, event sequence, side files, approvals, queue and known missing data. No side effects on replay. | Block writes on uncertain state. Keep last verified data and a read-only recovery route. |
| 0H · performance and access · Q1163 | Compare cold/warm installed launches and ten simultaneous streams on the 4-core/8 GB target. Measure p95 paint, key response, memory, CPU and queue delay. Exercise the real decision card with Orca, reduced motion, narrow windows and 100/125/150/200% desktop scaling. | Reduce concurrent work and optional detail, not saves or approval accuracy. Record what still needs hardware. |

### Recommended build order

1. **Risk work:** 0A–0H above. Before accepting a new integration record its exact evidence, owner and unsupported cases. No automatic account setup.
2. **Private stage 1:** keep Antigravity first. Add one trusted project, safe worktree, deny and allow, stop, recover, review, commit, close and reopen. Prove the same cycle from a packaged install, including a failed startup with no loss. Use system terminals until the PTY feature actually exists.
3. **Parallel supervision:** bring Claude and Codex through the same gate. Add inbox, notifications and writer leases. Admit only tested combinations. Test same-file overlap and one independent crash. Keep agent-to-agent calls off.
4. **Review and finish:** check the precise candidate, commit selected changes, merge locally and optionally use GitHub. Include an offline path and branch drift. Require safe recovery and keyboard use throughout.
5. **Release:** meet the owner’s daily-use and outside-test criteria plus independent first-run tests. Ship only tested packages with upgrade and recovery instructions. Decide explicitly whether to adopt the smaller scope in F47; under the accepted plan the deferred candidates are still required.

### Review focus

| Missing or underspecified input | Responsible gate | Expected evidence |
|---|---|---|
| Pre-allowed native operation after restart | 0A | Effective settings and actual file effects, not only callback traces |
| Two valid UI views, one withdrawn request | 0B | One resolution, zero later actions |
| Ignored local DB plus an edit after the last turn | 0C | Recovery proof or original directory retained |
| First prompt and copied history disabled | 0D | Correct prior context or honest fallback |
| Headless engine dies after a remote effect | 0E/0G | No replay, preserved receipts and explicit reconciliation |

## File by file

Paths are relative to the original repository. This covers the 35 original files, not these review outputs. Findings contain the examples and fixes.

| File | Judgment |
|---|---|
| [GLOSSARY.md](../../GLOSSARY.md) | Lines 43–48: a Turn may start without a user, include several inputs or be interrupted. Define an action, grant, workspace owner, interrupted and recorded vs restored. Lines 51–53: separate required and advisory checks. F24, F27. |
| [README.md](../../README.md) | Lines 3–14: no existing behavior to test. Before downloads add tested versions, actual limitations, safe install and recovery links. Disclose SDK inclusion when shipped, not before. F17–18. |
| [docs/adr/0001-official-interface-per-agent.md](../../docs/adr/0001-official-interface-per-agent.md) | Keep vendor interfaces. Define the optional capability contract and tested versions, not an assurance of equal behavior. F01–02, F19. |
| [docs/adr/0002-linux-only.md](../../docs/adr/0002-linux-only.md) | No conflict with Linux-only scope. Make distro, session type and support tiers explicit in Q59. F59, F65. |
| [docs/adr/0003-electron.md](../../docs/adr/0003-electron.md) | Keep Electron and TypeScript. Make sandbox, GPU fallback, process isolation and installed-size checks release conditions. F16, F34, F62. |
| [docs/adr/0004-use-installed-agents.md](../../docs/adr/0004-use-installed-agents.md) | An installed executable does not guarantee terminal parity. Check both versions, settings sources and binary provenance. F18. |
| [docs/adr/0005-no-flatpak-or-snap-at-first.md](../../docs/adr/0005-no-flatpak-or-snap-at-first.md) | Keep initial packaging scope. Removing Flatpak does not substitute for renderer isolation. Verify each delivered package. F16, F65. |
| [docs/adr/0006-separate-background-process.md](../../docs/adr/0006-separate-background-process.md) | Separate lifetime is a goal, not a result of separation alone. Record runtime dependencies, supervision and downgrade behavior. F34–35. |
| [docs/adr/0007-own-restore-points.md](../../docs/adr/0007-own-restore-points.md) | Replace repo-private storage with independently retained recovery data; explicitly handle ignored, staged, skipped, submodule and linked files. F08–11. |
| [docs/adr/0008-events-are-the-record.md](../../docs/adr/0008-events-are-the-record.md) | Name the rebuildable projection, direct-state exceptions and erasure protocol. Test replay after a partial streamed message. F07, F31, F33. |
| [docs/adr/0009-codex-login.md](../../docs/adr/0009-codex-login.md) | Separate Codex-owned OAuth from externally managed tokens; do not resolve an auth change by renaming a button. F17. |
| [docs/adr/0010-real-agents-fake-ai.md](../../docs/adr/0010-real-agents-fake-ai.md) | Keep the fake backend. Test actual outcomes, not just requests; isolate outbound access and retain signed-in release checks. F44, F46. |
| [docs/adr/0011-shadcn-ui.md](../../docs/adr/0011-shadcn-ui.md) | Copied components and matching token names are not a safe arbitrary-CSS importer. Version the supported subset. F56. |
| [docs/adr/0012-one-process-per-session.md](../../docs/adr/0012-one-process-per-session.md) | Keep process isolation initially; benchmark total working set and job limits. Shared terminal failures also need a recovery path. F36, F52. |
| [docs/adr/0013-own-command-check.md](../../docs/adr/0013-own-command-check.md) | Rewrite lines 3–5. The observed prompts do not prove all commands and edits are interceptable. Document exceptions per native tool and version. F01–06. |
| [docs/design/theme.md](../../docs/design/theme.md) | Lines 94–103 compare original and revised tokens; publish the revised pair matrix below. Restore Q1190 exceptions, high-contrast and alternate diff tokens. F56–57. |
| [docs/plan.md](../../docs/plan.md) | Lines 2453 and 2466 describe fork points as settled; compare the later research. Label historical facts with test version, method and superseding result. The public answer history should not become a second spec. F11, F69. |
| [docs/research/agents-together.md](../../docs/research/agents-together.md) | Lines 5–23 show one list call only. The prototype identifies a session via supplied D7_SESSION, not authenticated delegation. It does not establish read, message, create, or reply safety. F15. |
| [docs/research/approvals.md](../../docs/research/approvals.md) | Lines 3, 22–33: separate absence of a question from execution and effect. Capture exact configuration, exits and fixture assertions. F01–02, F44. |
| [docs/research/performance.md](../../docs/research/performance.md) | Lines 3–5 and 40–60: keep the cloud baseline, publish raw runs and variance. The timer in git.sh discards command status; window/r.jsx uses generated diffs and disables its worker pool. Do not extrapolate to a running laptop. F62–64. |
| [docs/research/testing-without-accounts.md](../../docs/research/testing-without-accounts.md) | Lines 35–44: the cited script tests after-turn copies with marker strings, not the whole UI rewind transaction or cursor negotiation. Preserve separate unsupported vs unverified rows. F11, F26. |
| [docs/review-brief.md](../../docs/review-brief.md) | Lines 20, 32–40: retain checked vs suspected. Add reproducible fixture, expected result and release impact. Separate summary supplied in chat at the owner’s request. |
| [docs/spec/01-product.md](../../docs/spec/01-product.md) | Scope and non-goals: distinguish acceptance gates from optional features. Separate future automation risks. F46–47, F70–74. |
| [docs/spec/02-agents.md](../../docs/spec/02-agents.md) | Agents: qualify minimum versions, sign-in ownership, modes and who controls every request. F01–04, F15, F17–21. |
| [docs/spec/03-sessions.md](../../docs/spec/03-sessions.md) | Sessions: specify interruption, ownership, archive rescue, fork boundaries, transfers and migration. F09–13, F23–27, F32. |
| [docs/spec/04-approvals-and-security.md](../../docs/spec/04-approvals-and-security.md) | Approvals: replace absolute guarantees with enforceable permissions. Treat settings and logs as confidential. F01–07, F13, F16, F21. |
| [docs/spec/05-projects-and-git.md](../../docs/spec/05-projects-and-git.md) | Projects and Git: make trust precede execution, freeze candidate trees, preserve user staging, revalidate remote state. F05, F08–09, F14, F22–23, F27–30. |
| [docs/spec/06-interface.md](../../docs/spec/06-interface.md) | Interface: state, focus, errors, safe content, keyboard and assets need testable behavior. F45, F49–57, F68. |
| [docs/spec/07-skills-and-tools.md](../../docs/spec/07-skills-and-tools.md) | Skills and tools: test installs, pin content, preserve linked files and ensure config rollback. F06, F40–41. |
| [docs/spec/08-architecture.md](../../docs/spec/08-architecture.md) | Architecture: define the trust boundary, process lifetime, storage transaction and event schema. F03, F31–37. |
| [docs/spec/09-linux.md](../../docs/spec/09-linux.md) | Linux: make desktop capabilities observable, use XDG overrides and gate package safety. F16, F37–39, F58–60. |
| [docs/spec/10-quality.md](../../docs/spec/10-quality.md) | Quality: measure the real path. Split PR and release gates, test effects not prompt counts. F36, F44–46, F62–65. |
| [docs/spec/11-building.md](../../docs/spec/11-building.md) | Building: reorder safety and terminal dependencies, retain proofs, clarify real-account and review gates. F43–47, F69. |
| [docs/spec/12-website-and-launch.md](../../docs/spec/12-website-and-launch.md) | Website and launch: align signed installs, package support, store media, performance, privacy and budgets. F38–39, F42, F57, F65–68. |
| [docs/spec/README.md](../../docs/spec/README.md) | Index: lines 31–39 are incomplete risk gates. Add the shared IDs in decisions.csv and fix the indexed handoffs below. No unresolved internal path links in this snapshot. |

### Decision history that lost meaning

The shared IDs are Q5→Q4, Q7→Q6, Q8→Q3, Q9→Q3, Q19→Q11, Q33→Q18, Q42→Q14, Q52→Q15, Q65→Q64, Q68→Q67, Q163→Q162, Q180→Q179, Q183→Q182, Q188→Q186, Q193→Q192, Q195→Q194, Q197→Q18, Q207→Q206, Q224→Q223, Q237→Q236, Q248→Q247, Q259→Q258, Q263→Q84, Q580→Q579, Q619→Q20. They are accounted for, not missing features. Add them to the replacement index so future reviewers can find them without reconstructing the plan.

- **Q111**: Queue edit and delete got lost; specify both in addition to reordering.
- **Q124**: Restore the exact action and working folder in Q428, not just what/why/where.
- **Q173**: Q1420 is narrower than the earlier full window protection. See F16.
- **Q230**: Keep both local fonts and document bundling explicitly.
- **Q739**: The explicit link between disabling copies and the Q1291 text-only fallback disappeared. Restore that link in Q1365.
- **Q793**: State whether choosing checks opts into automatic execution. Q1319 dropped off-by-default.
- **Q900**: Use only current code palettes. Clarify the separate postponed import feature.
- **Q982**: Keep manual run as an explicit action; define automatic checks separately.
- **Q1171**: The fallback list still lacks a distinct failure action for each gate.
- **Q1179**: VS Code color-file import is not in the live deferral list. Confirm removed vs later.
- **Q1190**: Carry the status, working-ring and radio exceptions into the theme. They are missing from the CSS note.

## What was checked

### Versions and conflicting evidence

- **Claude:** project tests say CLI 2.1.358 with SDK 0.3.358. The SDK package metadata pairs them.[50] The current reference allows an executable path and exposes settings and resume controls.[2] The permission callback is not the first decision maker.[1]
  The help center discusses usage limits; it is not permission to offer a login flow.[36][3]
- **Codex:** examined release 0.180.0, its policy type and reviewer field; the latter can select a user or automatic review.[51][33][74]
  The tagged implementation and the configuration guide are different evidence: a wire value existing does not certify a supported configuration.[54][35]
  A fork includes the last selected completed turn; steering is within a turn.[34][5]
- **Antigravity:** examined ACP v1 documentation and its access-dependent modes.[7]
  The release-history feed returned CLI 1.5.30, but both Linux manifests referenced by the installer returned 1.6.4, matching the research. Prefer the actual installed version and measured capabilities over the change feed.[71][86][87]
  The installer constructs its platform manifest URL dynamically.[80] The cursor document is a proposal, not proof of Google support.[88] The documented custom endpoint setting exists; that says nothing about account renewal.[8]
- **Desktop:** Electron 45.8.2 is the prototype reference, with Node 24.24.0 on the release page.[49] Ubuntu can restrict unprivileged user namespaces; inspect actual packaged behavior rather than inferring safety from the extension.[62][37]
  Review global shortcuts per portal and desktop.[70] Arch lists `openai-codex` for x86_64; that is not an ARM support check.[52]
- **Setup:** the `gh` login documentation describes a plain-text fallback if a credential store is unavailable. Distinguish d7code’s policy from the behavior of programs it launches.[90]

### Local observations

I read all 35 tracked files on `main`, matched numbered rows by ID rather than by occurrence in prose, compared changed historical wording, and checked 76 relative Markdown targets. No unresolved paths or duplicate live IDs. All numbered historical IDs have a disposition. A shared row is not a duplicate decision. No product implementation exists on this branch.

I also inspected supporting Git snapshots `10b541703f9ab9bafab77630cf85b6bb7303e4c8` (`prototype/fake-ai-server`) and `659e3e6527716885e029327da97817231b682652` (`prototype/performance`). These are source checks, not reruns. The agent executables were not on the review shell’s PATH. No agent, subscription, user project build, installer or untrusted prototype was run. No current vendor page is an independent substitute for testing that exact binary. Timing figures in the plan remain the project’s measurements.

**Disposable local fixtures, not product tests:**

| Check | Observation | Consequence |
|---|---|---|
| Git 2.98.0, separate index with the same `add -A` and `write-tree` concept as `prototype/performance/git.sh` | Base `v1`, user index `v2`, working file `v3`. Saved tree had `v3`; real index still had `v2`. | A tree alone does not capture partially staged work. Save the index separately. A tree is made from the chosen index.[84] |
| Add an ordinary `new` file to that index, then ignore it, change it and reuse the private index | The next tree still contained the changed content. `local.db`, ignored before the first save, was absent. | Reconcile the app’s private tracked set independently. Git ignore does not untrack indexed files.[41] |
| Write a scratch tree to `refs/d7code/probe`, mirror to a second disposable local bare repo | The local mirror contained the same object ID. A linked worktree also saw the common branch. No external push was made. | The absolute reading of Q310 is false for this storage design. A private-looking ref name is not a backup boundary.[14][15] |
| Create `after-last-turn` after the saved tree | It was absent, as was `local.db`. | Archive needs a final capture with independent verification. |
| SQLite 3.53.1, WAL with a synthetic message and FTS5 index, online backup, delete the live rows | Remaining live message rows: 0. Live search rows: 0. Backup search rows: 1. | Local deletion cannot be advertised as erasing a separate backup. This did not test secure media erasure. |

### Theme checks

Computed from the **revised**, opaque OKLCH tokens, not the “as given” table. Converted to linear sRGB and applied WCAG relative luminance to each pair. The neutral pairs reduce to luminance L³. Check the unrounded ratio. Required non-text boundaries need 3:1 against adjacent colors; ordinary text normally needs 4.5:1.[82][28] This is a token test, not a rendered accessibility verdict. Only use a conditional pair if it actually occurs.

| Foreground / adjacent color | Light | Dark | Intended use |
|---|---:|---:|---|
| `input` / `background` | 3.2345 | 3.5931 | Field on page |
| `input` / `accent` | 2.9655 | 2.7439 | Hovered control: fails both |
| `ring` / `accent` | 3.0841 | 3.1941 | Focus on hover |
| `muted-foreground` / `accent` | 4.6402 | 5.8288 | Small text |
| `destructive` / `accent` | 4.9814 | 5.2263 | Risk text |
| `ring` / `removed-word` | 2.8380 | 2.8855 | Use a separate backing |
| `muted-foreground` / `removed-word` | 4.2700 | 5.2656 | Avoid in light |

Suggested neutral input edges on `accent`: `oklch(0.63 0 0)` in light (3.2084:1) and `oklch(0.56 0 0)` in dark (3.2479:1). Recheck rasterized pixels and actual backgrounds. A focus ring or status mark should not rely on a passing page ratio when placed over a diff.

### Short conclusion

The useful product is a Linux place to run installed coding agents, see which one needs attention, review the actual changes and keep or undo them. Its value depends on two questions the UI must answer honestly: **what can this agent do without me, and what can I recover if it goes wrong?** Build the first usable path around those answers. The asset brief identifies what needs drawing and what should be generated instead.

## Sources

[1] https://code.claude.com/docs/en/agent-sdk/permissions.md — Claude Agent SDK: permissions
[2] https://code.claude.com/docs/en/agent-sdk/typescript.md — Claude Agent SDK: TypeScript reference
[3] https://code.claude.com/docs/en/agent-sdk/overview.md — Claude Agent SDK: overview
[5] https://developers.openai.com/codex/app-server — OpenAI: Codex app-server
[7] https://antigravity.google/docs/ide/extensions/acp — Google: Antigravity ACP
[8] https://antigravity.google/docs/cli/install — Google: Antigravity CLI installation
[9] https://agentclientprotocol.com/protocol/initialization — ACP: initialization
[10] https://www.electronjs.org/docs/latest/tutorial/security — Electron: security
[11] https://www.electronjs.org/docs/latest/api/tray — Electron: tray
[13] https://man7.org/linux/man-pages/man7/unix.7.html — Linux: unix(7)
[14] https://git-scm.com/docs/git-push — Git: git-push
[15] https://git-scm.com/docs/git-worktree — Git: git-worktree
[16] https://git-scm.com/docs/git-config — Git: git-config
[17] https://git-scm.com/docs/git-merge — Git: git-merge
[18] https://sqlite.org/backup.html — SQLite: backup API
[19] https://sqlite.org/wal.html — SQLite: write-ahead logging
[28] https://www.w3.org/TR/WCAG22 — W3C: WCAG 2.2
[31] https://developers.cloudflare.com/r2/pricing — Cloudflare: R2 pricing
[32] https://docs.kernel.org/admin-guide/cgroup-v2.html — Linux: cgroup v2
[33] https://raw.githubusercontent.com/openai/codex/rust-v0.180.0/codex-rs/app-server-protocol/schema/typescript/v2/AskForApproval.ts — Codex 0.180.0: AskForApproval
[34] https://raw.githubusercontent.com/openai/codex/rust-v0.180.0/codex-rs/app-server-protocol/schema/typescript/v2/ThreadForkParams.ts — Codex 0.180.0: ThreadForkParams
[35] https://developers.openai.com/codex/agent-approvals-security — Codex: approval and sandbox settings
[36] https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan — Anthropic: Claude Agent SDK with a Claude plan
[37] https://raw.githubusercontent.com/electron-userland/electron-builder/master/website/docs/appimage.md — electron-builder: AppImage details
[41] https://git-scm.com/docs/gitignore — Git: gitignore
[42] https://git-scm.com/docs/githooks — Git: githooks
[43] https://raw.githubusercontent.com/vercel-labs/skills/main/README.md — Vercel: skills CLI
[44] https://starlight.astro.build/guides/site-search — Starlight: search
[47] https://docs.github.com/en/actions/concepts/security/artifact-attestations — GitHub: release attestations
[48] https://specifications.freedesktop.org/basedir/latest — XDG: base directory specification
[49] https://releases.electronjs.org/release/v45.8.2 — Electron: release 45.8.2
[50] https://registry.npmjs.org/@anthropic-ai%2fclaude-agent-sdk/0.3.358 — Claude SDK: release 0.3.358
[51] https://github.com/openai/codex/releases/tag/rust-v0.180.0 — Codex 0.180.0: release
[52] https://archlinux.org/packages/extra/x86_64/openai-codex — Arch Linux: openai-codex
[54] https://raw.githubusercontent.com/openai/codex/rust-v0.180.0/codex-rs/protocol/src/protocol.rs — Codex 0.180.0: policy types
[62] https://documentation.ubuntu.com/security/security-features/privilege-restriction/apparmor — Ubuntu: AppArmor user namespace restrictions
[63] https://www.electronjs.org/docs/latest/tutorial/sandbox — Electron: process sandbox
[64] https://modelcontextprotocol.io/specification/2025-11-25/client/elicitation — MCP: elicitation
[65] https://git-scm.com/docs/git-bundle — Git: git bundle
[66] https://sqlite.org/fts5.html — SQLite: FTS5
[68] https://cli.github.com/manual/gh_pr_merge — GitHub CLI: merge
[69] https://cli.github.com/manual/gh_pr_checks — GitHub CLI: PR checks
[70] https://www.electronjs.org/docs/latest/api/global-shortcut — Electron: global shortcuts
[71] https://antigravity.google/api/releases.json — Google: Antigravity release history
[74] https://raw.githubusercontent.com/openai/codex/rust-v0.180.0/codex-rs/app-server-protocol/schema/typescript/v2/ApprovalsReviewer.ts — OpenAI: app-server approvals, 0.180.0
[77] https://www.electronjs.org/docs/latest/tutorial/fuses — Electron: process fuses
[80] https://antigravity.google/cli/install.sh — Google: CLI install script (text only)
[82] https://www.w3.org/TR/css-color-4 — W3C: CSS Color 4 conversion
[83] https://git-scm.com/docs/git-update-ref — Git: updating references
[84] https://git-scm.com/docs/git-write-tree — Git: git write-tree
[86] https://antigravity-cli-auto-updater-974169037036.us-central1.run.app/manifests/linux_amd64.json — Google: CLI installer manifest, Linux amd64
[87] https://antigravity-cli-auto-updater-974169037036.us-central1.run.app/manifests/linux_arm64.json — Google: CLI installer manifest, Linux arm64
[88] https://agentclientprotocol.com/rfds/session-fork — ACP: session fork proposal
[90] https://cli.github.com/manual/gh_auth_login — GitHub CLI: sign-in
[94] https://www.electronjs.org/docs/latest/api/desktop-capturer — Electron: screenshot and screen capture
