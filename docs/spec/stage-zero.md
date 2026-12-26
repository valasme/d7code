# Stage 0: what must be proved

**All eight gates are pending.** Test small disposable harnesses before stage 1. Use synthetic data, isolated profiles, local fake services and no user repositories. Repeat on the actual integrated packages before production. The [historical trials](../research) provide inputs, not passes. A prototype failure blocks its dependent feature. Missing mandatory coverage blocks production, not unrelated experiments. See [Q494](11-building.md).

## Evidence for each run

Record gate, case, date, tester, commit, build ID, package, hardware, desktop, settings, agent and interface versions, fixture, expected and observed effects, redacted evidence, result and reason. Use pass, fail, untested or genuinely unsupported. An unsupported required path is a gap, not a pass. Save the independent observation (file manifest, server request, process state or timing), not just the agent’s statement. Recheck affected cases on drift. Keep evidence without credentials or real user content.

## Risk gates

| Gate and scope | Test and pass condition | If it fails |
|---|---|---|
| A. Agent actions, Q491 and Q1514 | Test all three agents with clean and preconfigured settings. Cross each offered mode with ordinary and protected reads, native edits, commands, hooks, helpers, tools and network. Include both a positive control and a changed tracked file. Record observed prompts, reviewer, execution, exit and actual effects. Denial leaves the marker unchanged. Approval acts once. Repeat after resume, fork and update | Disable the failing combination. No unknown or invisible mandatory action is a pass |
| B. Identity, Q523 and Q1428 | Test normal UI, second window, CLI, content frame, worker and child processes. Only the authorized host can answer a matching pending request. Race two answers, withdrawal, focus change, redirect and restart. Verify isolation, revocation and one durable result | Withhold privileged actions and real project work. A helper’s executable name alone is insufficient |
| C. Files, Q32 and Q198 | Include partially staged work, ignored and newly ignored files, large new files, rename, binary, links, executable bits, LFS and submodules. Interrupt every save, archive, discard and restore phase. Compare actual files, modes, index and refs. Mirror locally, prune the source and verify the independent rescue copy and exclusions | Preserve originals. Block deletion or destructive restore. Offer inspection only |
| D. Conversation, Q492 | For each agent test the first, middle and last boundary, redirects, compaction, restart, missing history and copies disabled. Check the next local server request for expected and excluded markers and tool results together with the matching file manifest. Check steering and refusal separately | Distinguish files only from a new conversation and exact recovery. Leave the exact requirement open if unproven |
| E. Runtime, Q490 and Q563 | Start installed builds, close all windows, lose the AppImage mount and load a late helper. Simulate a busy upgrade, headless crash after an effect, relaunch and two simultaneous clients. Verify one writer, matching runtime, no repeated effect and intact pending state only if the original worker survived | Delay upgrade until drained or block the package. Reconcile unknown effects on next launch |
| F. Linux protection, Q493 | Start with Ubuntu 24.04 deb and AppImage and the target Arch build. Verify actual sandbox state, isolated renderer, private IPC, links, native modules and no unsafe fallback. Exercise missing portal, notifications, tray and GPU. Repeat for all declared packages, desktops and CPUs before support | Block active use without protection. Explain degraded desktop features and show a tested alternative |
| G. Data, Q194 and Q1400 | Fail during dispatch, receipt, stream, schema change, backup and redaction. Rebuild views, compare direct tables, restore to a clean offline profile and verify blob integrity. No replayed effects, authority, erased payloads or stale approvals | Keep the original source read-only. Offer verified recovery and explain exactly what is missing |
| H. Performance and access, Q1163 | Measure installed cold and warm start, ten streams, long scroll and input on the reference laptop with KDE, GNOME and Hyprland. Check Orca, keyboard, no tray, high contrast, reduced motion, tiling and each scaling level. Apply the [quality budgets](10-quality.md) | Reduce optional detail and admissions, retest at full load. Never weaken saves, approval or recovery |

## Real-account checklist

Separate release evidence for Q376, **not a requirement for the offline contributor suite**. Use consenting testers and disposable projects. Record only outcomes, not credentials or private conversations. If a condition cannot be exercised safely, mark it untested and identify the gap. For each supported agent and candidate verify:

1. Discover the intended installed build and show the actual account state.
2. Complete permitted external sign-in without recording credentials.
3. Cancel sign-in and preserve the unsent draft.
4. Renew expired access without repeating a turn.
5. Change identity and invalidate the old rights and recipients.
6. Confirm the reported model and available modes match the account.
7. Obtain a first meaningful reply in a trusted disposable project.
8. Verify the real destination of a permitted attachment and its limit handling.
9. Allow a harmless action once and inspect the effect.
10. Refuse a requested action and verify no effect.
11. Verify the effective treatment of an already configured permission.
12. Change mode safely or report that it is unavailable.
13. Stop a live turn and verify actual termination.
14. Redirect or offer the explicit queue fallback without duplication.
15. Close and reopen while a decision is pending.
16. Resume the expected conversation after an idle shutdown.
17. Compare the history and files at an earlier verified boundary.
18. Verify real usage reporting or the honest unavailable state.
19. Observe limit or offline recovery without automatic resend or account switching.
20. Sign out and inspect local history, diagnostics and removal behavior.

Record the owner’s daily-use period and outside trials separately in the [release checklist](12-website-and-launch.md#release-checklist). Neither a test count nor a successful run changes `v0.1.0`.
