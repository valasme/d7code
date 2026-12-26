# Agents

d7code never imitates an agent. It runs the real program and talks to it through its maker's own interface.

## Which agents

| # | Topic | Rule |
|---|---|---|
| Q3 | Which and how | Claude, Codex, Antigravity, each through its vendor's own interface, with room for more ([ADR 1](../adr/0001-official-interface-per-agent.md)) |
| Q22 | Which copy runs | The installed one, with an update command when too old ([ADR 4](../adr/0004-use-installed-agents.md)) |
| Q23 | Existing setup | Load only reviewed settings for a trusted revision. Show which instructions, hooks, skills and servers were loaded, blocked or unknown. Do not promise terminal parity |
| Q24 | Models | Remember preferences, not authority. Offer only reported models, levels and changes. Revalidate before dispatch; no silent substitution |
| Q25 | Differences | A missing feature is hidden for that agent, never faked. One page compares all three |
| Q803 | Models running on your own computer | Shown when an agent is already set up for them |
| Q221 | Supported versions | Publish tested CLI, SDK/protocol and platform combinations with per-mode capabilities and date. Unsupported combinations allow local history and inspection only |
| Q738 | Antigravity reference build | 1.6.4 was measured, not a universal minimum. Other references: Claude 2.1.358 with SDK 0.3.358 and Codex 0.180.0. None is a support claim |

## Finding, installing and signing in

| # | Topic | Rule |
|---|---|---|
| Q89 | Finding agents | Discover in a neutral directory using trusted system locations and explicit absolute overrides. Reject writable project paths including symlinks. Show the resolved executable |
| Q10 | Sign-in | No d7code login. The unmodified vendor program handles credentials, sign-in, renewal and sign-out outside the recorded UI. No token import, refresh proxy or password entry |
| Q843 | Installing agents | Preview verified source, install method, exact command and privileges. Only requested, supported operations run in an unrecorded external system terminal. Otherwise show manual steps |
| Q847 | Agent missing on Arch | Offer a package only if available for that system and CPU. Label community builds and require review. No silent helper install |
| Q848 | Agent installed but not signed in | Open only a confirmed vendor-owned flow outside d7code. If subscriptions are not cleared, explain the supported alternative per Q506–Q508 |
| Q849 | Agent too old | Offer Update only for a known supported installation method, with preview and explicit confirmation |
| Q850 | Agent installed but won't start | Show its error, with "Try again" and "Reinstall" |
| Q851 | Something needs your password | Use a trusted system prompt or external terminal. Stop if neither exists; never proxy or log secret input |
| Q1342 | Steps | Install, see the command, Run, watch the terminal, then Sign in |
| Q1343 | It fails | Leave the external terminal to the user. d7code keeps only a sanitized result code, fix and vendor link |
| Q1344 | Updating | The same way it was installed: pacman, the AUR or the vendor's installer |
| Q1345 | Several copies on your computer | Show candidates, source and resolved version; require confirmation if ambiguous. Pin identity for each running session |
| Q1346 | Signing out | Done in the agent's own program, and d7code opens it for you |
| Q91 | Updating agents | Offer explicit updates through the original installer. Detect vendor self-updates on launch, wake or replacement. Drain old processes; re-probe changed builds and invalidate prior capabilities and grants |
| Q92 | API keys | Read by the agent from the user's system, never saved by d7code |
| Q345 | Agent uninstalled | Needs you, with an Install button |
| Q346 | Sign-in expires midway | Pause for external renewal. Recheck identity and rights, reconcile incomplete work and require Continue |
| Q991 | The copy of Claude inside Claude's SDK | Left out, because we use yours. An automatic check keeps it out |

## Running them

| # | Topic | Rule |
|---|---|---|
| Q274 | Processes | One per session, so a crash affects only that session. Kept even though Codex and Antigravity can share one ([ADR 12](../adr/0012-one-process-per-session.md)) |
| Q275 | Idle agents | Close after three idle minutes unless Q558 applies. Wake for an explicit operation, not draft restoration or typing. Revalidate the session first |
| Q276 | Stopping one | Request cancellation, then after five seconds stop only owned jobs in the tracked process group or delegated scope. Report any survivors and retain the workspace lock until resolved |
| Q277 | No output for 10 minutes | Show "quiet for 10 minutes". Never stop it automatically |
| Q278 | Finding your tools | Discover tools without running a project or login script. Optional shell discovery runs in a neutral folder with consent. Keep only validated tool paths |
| Q279 | Environment | Pass the minimum approved environment, including required vendor-owned auth channels. Never forward engine handles, unrelated credentials or a cached login environment |
| Q280 | After the computer sleeps | Reconcile process, workspace, trust, capability and network state on wake. Reattach without repeating work |
| Q281 | Proxy settings | Respect supported system proxy configuration without storing resolved secrets or exposing them in diagnostics |
| Q282 | Running as root | d7code refuses to start |
| Q264 | What the engine runs on | The runtime inside Electron. Stage 0 tests it |
| Q96 | Helpers an agent starts | Only approved, supported helpers within the worker policy. Show observed status. Disable when isolation cannot be verified |
| Q98 | Memory compaction | Marked in the conversation, with a manual button where supported |
| Q558 | Closing idle agents | Not while something they started is still running |
| Q600 | An agent program hidden inside a project folder | Never run. Only your installed ones |
| Q598 | Tools that change settings per folder (direnv, mise) | Load project environments only after trust and explicit review of the exact revision. Recheck after changes |
| Q226 | Environment values per project | Allowlisted nonsecret settings only. Filter inherited variables, never import login sessions or resolved tokens |
| Q541 | Spending with an API key | Optional local soft cap on new turns per billing identity, currency and local calendar day. Reserve known in-flight estimates atomically. Ask before new work when usage is unknown or stale. Cannot cap external usage |
| Q630 | Daily spending limit for API keys | Off |

## When something goes wrong

| # | Topic | Rule |
|---|---|---|
| Q93 | Agent crashes | On loss of a live process, mark interrupted. Reconnect a surviving process, never automatically resend or restart work. See Q76 |
| Q94 | Usage limit reached | Show reset time only if reported. Wait or prepare handover. At reset recheck the same account and limits, then ask to continue. Never switch accounts or replay uncertain actions |
| Q95 | Internet drops | Retry a connection, not a turn. On unknown outcome pause and reconcile before Continue |
| Q387 | Waiting for a usage limit or the internet | Waiting for a user decision is Needs you. Working may show a bounded reconnect attempt with an actual deadline |
| Q347 | The agent lost its own history | Offer a new conversation with selected, reviewed text. Never silently reconstruct or imply identical context |
| Q349 | Killed for using too much memory | Show an out-of-memory cause only with OS evidence. Otherwise report an unexpected exit and inspect progress |
| Q350 | A command waits for a password | Stop the interactive request. Show the task in a separate system terminal for the user to run if appropriate. Never capture the password |
| Q758 | Stuck agents | Same command failing three times marks the session "Going in circles" and suggests stopping |
| Q981 | "Going in circles" | Stays Working with an amber note, and notifies you once |
| Q1353 | Repeat failure after explicit retry | Failed, with sanitized details and recovery choices. Count per operation, not for the lifetime of the agent |
| Q560 | Any Failed session | Offer inspection and recovery. Only offer Retry when the prior outcome is known and the operation is still valid |

## One format for all

| # | Topic | Rule |
|---|---|---|
| Q283 | Parts of a turn | Message, thinking, step, command, file change, question, approval, plan, to-do list, notice, helper agent |
| Q284 | Differences between agents | The adapter reports capabilities by build, effective policy, mode, account and transport. Render the result, not assumptions about brand |
| Q285 | Adding a fourth agent | A new adapter needs schema fixtures, capability tests, auth review and the same isolation and recovery checks. No default privileges |
| Q286 | Which files changed | Git and the file manifest show differences. Tool receipts can suggest attribution, not prove who wrote a line |
| Q927 | Required interface | Connect, negotiate, start, send, receive, refuse unknown requests, stop, reconcile and close. Declare approval interception, fork, steer, list, resume, model, usage and mode control separately; never emulate missing rights |
| Q220 | Unknown notices | Limit size and show an inert summary. Unknown requests follow Q1376. No implicit success on invalid or missing responses |
| Q1376 | A request d7code doesn't know | Refused straight away with a note, so the agent never waits forever |
| Q290 | Antigravity's protocol version | Negotiate protocol and optional methods. Start testing with ACP v1; require a new compatibility check for other versions |
| Q293 | How we identify ourselves | Identify as d7code where supported. Do not impersonate another client |
| Q294 | The agent's own data sharing | Never change a vendor’s global settings. Explain effective restrictions, data sharing and unsupported configurations |
| Q734 | Reading and writing files | Agents use native tools only within verified isolation. Apply Q1513 and Q1514. No claim that each tool will emit a prompt |
| Q735 | Running commands | In the agent, not in your d7code terminal |
| Q736 | Allowance | Show provider-reported values with source, account scope, freshness and reset zone where known. Missing is unavailable, never zero |

## Modes

The mode is how much an agent may do without asking.

| # | Topic | Rule |
|---|---|---|
| Q14 | Modes | Ask is the requested default. Offer Ask, Accept edits, Auto, Plan or Full access only where the effective contract below is verified. No automatic fallback to a weaker mode |
| Q44 | Full access | Worktrees only, persistent red label and explicit confirmation for this foreground run. No automation or saved default. Worker isolation and d7code controls remain mandatory |
| Q388 | Full access lifetime | Ends on mode change, stop, sleep, disconnect, replacement, fork, handover or restart. Never inherit it. Reconfirm before re-entry |
| Q217 | Changing mode midway | Freeze dispatch, finish or cancel in-flight operations, invalidate pending decisions and grants, then apply and verify new limits. Restart safely if necessary. Otherwise remain paused |
| Q1239 | Setting the mode | Set explicit reviewer, mode and limits at start, resume, fork, wake, redirect and each new turn as supported. Compare effective rights to the tested combination before sending content |
| Q1240 | Ask | Require pre-action control or enforced denial of every action requiring confirmation under Q1514. Test Claude default plus hook, Codex restricted profile with user reviewer, and Antigravity default. Disable Ask if any required action can pass unseen |
| Q1241 | Accept edits | Only ordinary workspace edits may skip confirmation. Require protected-path enforcement, bounded commands and a human reviewer for escalations. A vendor mode name alone does not qualify |
| Q1243 | Auto | Offer only after explicit choice of a tested provider reviewer. Show who decides. If mandatory exclusions cannot be enforced, withhold the mode. No inherited approvals |
| Q1244 | Plan | No writes or external side effects. Require the same enforcement as Q1323. The agent’s planning label alone is insufficient |
| Q1245 | Full access | Only within the declared isolated worker, never the control plane. Show precisely which actions receive no prompt. Hide if the vendor cannot implement those bounds |
| Q1246 | An agent switches mode by itself | Unexpected or unknown rights pause dispatch. Revoke stale grants, show drift and reconcile completed actions. Do not treat restoring a setting later as prevention |
| Q1247 | Effective rights | Existing denies remain. A looser setting must be neutralized and verified before launch without altering global configuration. If unsure, do not launch that mode |

## Things agents can send

| # | Topic | Rule |
|---|---|---|
| Q1366 | Temporary access | Show exact resource, action and expiry. Allow once by default; show wider scopes only when enforceable. Expire on completion, revocation or any change under Q217 |
| Q1367 | A tool asks you to fill in a form or open a page | Reject credential fields, requests for secrets and unknown form types. Render only bounded validated data. Confirm the destination of an HTTPS sign-in link and use the external browser |
| Q1368 | An agent's own reviewer approves or refuses something in Auto | Shown on the step: "Approved by Codex's reviewer", or "Refused by Codex's reviewer" with its reason |
| Q1369 | The vendor switches the model midway | A grey line with both names, and the reason if there is one |
| Q1370 | A command keeps running after the turn ends | "Done, 1 command still running", with Stop |
| Q1371 | Background completion | Record the result. A new turn needs an explicit Start, a new restore point and a fresh policy check. Disable uncontrolled autonomous wakes |
| Q1372 | Your own hooks run | One folded line, opened only when a hook fails |
| Q1373 | The agent failed to save part of its own history | Mark that boundary incomplete and offer files only or a new conversation with reviewed text |
| Q1374 | An agent makes a picture | Bound decoding and storage. Show a local preview and include retained images in recovery and deletion manifests |
| Q1375 | Codex asks an app for sign-in tokens | Always refused, because d7code never handles them |
| Q1377 | Commands of the agent that don't work outside its own window | Hidden from the `/` list, once tests show which ones |
| Q561 | An MCP server needs sign-in | Use the verified external vendor flow under Q1367. No form credentials or login tokens in d7code |

## What you see about agents

| # | Topic | Rule |
|---|---|---|
| Q26 | Usage | Show memory use, plan limits and cost where reported. Costs are labelled as estimates |
| Q427 | Context usage | A meter for reported context usage, with an unknown state. Separate from [project memory](13-project-memory.md) |
| Q799 | What the agent has loaded | Show only confirmed inputs and d7code’s own sent context. Label any incomplete vendor list |
| Q798 | Instruction files (`AGENTS.md`, `CLAUDE.md`) | Inspect instructions as data. Preview edits and renew trust before activation. No automatic changes by memory |
| Q617 | What each agent's vendor does with your code | The comparison page links each vendor's policy, and notes when a free plan may use your data |

## Messages d7code writes to agents

| # | Topic | Rule |
|---|---|---|
| Q291 | Hidden instructions to agents | Show the exact added context, attachments, destination, model and any extra call before Send. Never hide prompts in settings or include private notes |
| Q1248 | Continue after a crash | First show confirmed work and any uncertain effects. After reconciliation the user may send a reviewed instruction to continue; a prompt alone is not recovery |
| Q1249 | Commit message | "Write a commit message for these changes in the style of the last 10 commits. Reply with only the message." |
| Q1250 | Pull request | "Write a title and description. Use the template if there is one. Say what changed, why, and how it was tested. Don't claim tests that weren't run." |
| Q1251 | Handover | "Write a handover for another agent: the goal, what's done, what's left, decisions and reasons, problems, and how to check the work. Under 400 words." |
| Q1252 | Review by another agent | "Look for bugs, missing cases and security problems. Give the file, the line, why it matters and a fix. Don't change files. If you find nothing, say so." |
| Q1253 | Project checks failed | "These checks failed. Find the cause and fix it. Don't change or skip the checks to make them pass." |
| Q1254 | Merge conflict | "Resolve these conflicts and keep what both sides intended. If both can't be kept, ask me." |
| Q1255 | All optional drafting | Explicit action only. Select minimum inputs and show them with destination and usage cost or unknown cost. Use an isolated read-only context under Q1323 or offer manual text |
| Q1256 | Session titles | Neutral project-local session number by default. Optional private first-line title after redaction, never a default public title or branch name |
| Q1257 | Changing these messages | All editable under Prompts and presets, each with a reset button |
| Q225 | Drafting commit messages | Only after clicking Draft and confirming the selected material, never merely on opening the box |

## Agents working together

| # | Topic | Rule |
|---|---|---|
| Q1458 | Tools from d7code | Stage 3, disabled until isolation and consent tests pass. Only listing was [tried](../research/agents-together.md). List minimal metadata, request excerpts, prepare messages or child starts, draft ideas and report completion through the engine |
| Q1459 | Which sessions an agent can reach | Same trusted project, named recipients only. Require a private, revocable per-session connection. No transitive authority |
| Q1460 | Reading another session | Require a fresh preview and explicit permission for each read, including the recipient vendor, exact excerpts and file names. No raw history, private notes, credentials, command output or project memory |
| Q1461 | Messaging another session | Consent per message and destination. Never grant a standing conversation or open-ended reply right |
| Q1462 | How the message arrives | Marked "From Fix login (Codex)", and it looks different from your own messages |
| Q1463 | What it can never do | Approve something, change a mode, or count as your permission. The receiving agent is told it isn't from you |
| Q1464 | The other session is busy | Incoming messages are labeled drafts. No send on idle, wake or reconnect |
| Q1465 | The answer | A reply requires a new preview and Send. Receipt never starts another turn |
| Q1466 | Starting a new session | Show the exact parent, recipient, mode, cost and prompt. Start only after confirmation with a separate worktree. No unattended starts |
| Q1467 | Mode of a session started by an agent | Never looser than its parent's, and never Auto or Full access |
| Q1468 | How many | At most three direct children per parent and no grandchildren. Apply the same global admission and spend limits as user sessions |
| Q1469 | Two agents that keep talking | At five exchanges per chain pause for renewed consent. Check per-chain time and spend limits on every action; if unbounded allow drafts only |
| Q1470 | What you see | A line in both conversations, linking to each other |
| Q1471 | Switching it off | Off globally and per project until both are enabled. Disable revokes open capabilities and pending sends immediately |
| Q1472 | Your agents' settings | Stay untouched. The tools are handed over for that session only |
| Q1473 | Who asks for permission | The engine verifies caller and recipient scope for each operation, regardless of the vendor’s permission mode |
| Q1474 | The `d7code` command run by an agent | Ordinary CLI calls never inherit the bridge. Treat every caller as untrusted for privileged operations. Only the bound channel may request a bridge action |

## Compatibility record required for each build

Record the resolved executable and version, protocol/SDK, system, effective settings, reviewer, sandbox, account class and mode. For each action below, log **blocked**, **intercepted before effect**, **reported after effect** or **invisible**. Unknown counts as unsupported. Test with clean and preconfigured profiles. Recheck the same combinations after updates. Do not offer an agent for real work until at least one supported mode meets the contract.

| Action | Minimum for a supported session |
|---|---|
| Ordinary reads and edits | Bound to the approved workspace, honor the selected mode. Accept edits may report ordinary edits afterwards |
| Commands, protected files, outside paths, network and nested tools | Apply [the approval policy](04-approvals-and-security.md) before effect or block. Prior vendor grants cannot waive a required question |
| Helpers, hooks and MCP | Inherit the same restrictions. Disable unverified delegation and servers. Record who initiated the action |
| Optional summaries, Plan, side questions and reviews | No writable project or shared Git metadata, writable tools or side-effect services. Only the disclosed inference destination is available |
| Unrestricted vendor decisions | Only the expressly described Full access exceptions. Never grant access to d7code controls, private state or another workspace |

A missing optional action stays unavailable. A missing mandatory control blocks the mode. Never relabel vendor-controlled behavior as Ask. See the [review evidence](../review/README.md#versions-and-conflicting-evidence) and [stage 0](stage-zero.md).
