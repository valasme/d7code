# Projects and git

A project is a git repository you added. Each session normally works in its own worktree.

## Projects

| # | Topic | Rule |
|---|---|---|
| Q28 | Folders without git | Require Git for agent work. Offer reviewed initialization and initial commit after trust. Local history and setup remain available |
| Q99 | Adding a project | Picker, drop, CLI or reviewed clone. Clone into a new location with no hooks, unreviewed helpers, submodule fetching or automatic checkout. Treat the result as untrusted |
| Q100 | Repo with several apps | Choose a starting folder |
| Q103 | Folder moved | Locate and check repository identity, ownership and last revision. Require renewed trust. Never attach by displayed name alone |
| Q104 | Removing a project | Forget the registration only. Cleanup is separate and follows Q32. Never remove the source project or third-party worktrees |
| Q609 | Removing a project | Show separate retention choices for sessions, project memory, rescue points and owned worktrees. Do not delete by default |
| Q545 | Adding a folder that is itself a worktree | Add its main project instead |
| Q742 | Project you can't write to | Open safely for inspection, name the missing permission and block mutation |
| Q743 | Git says the folder belongs to someone else | Explain ownership and require explicit resolution outside d7code. Do not change Git trust globally |
| Q876 | Two projects with the same name | Show the parent folder too |
| Q344 | Project's drive disconnected | Stop dispatch to the missing volume, pause owned writers and reconcile mount identity before any restart |
| Q105 | Disk space | Show owned, shared, excluded and reclaimable bytes separately. Recheck workspace leases before cleanup |
| Q795 | Old branches and worktrees | Only offer verified disposable branches and worktrees. Show exclusions, owners and dependencies |
| Q791 | Open workspace in | Launch a user-selected trusted executable with structured arguments after trust. Never interpolate filenames into shell text |
| Q792 | History | A simple list of the branch's commits, no graph |
| Q794 | Missing tools | After trust, inspect declared requirements without starting tools. Block setup if required prerequisites are missing |
| Q855 | Project needs a missing tool | Preview exact source, version and actions. Install only after trust and explicit consent |

## Trust

| # | Topic | Rule |
|---|---|---|
| Q77 | Trusting a project | Before any execution, use inert metadata to establish ownership and canonical repository identity. Show pinned revision, requested tools, configuration and side effects. Require trust for that scope. Recheck on revision or executable-input changes. Refusal leaves Q1279 inspection only |

## Shared project settings

| # | Topic | Rule |
|---|---|---|
| Q88 | Shared project settings | `d7code.json` in the repo. It can never loosen safety settings |
| Q210 | What `d7code.json` holds | Pinned settings contain setup, reviewed file copies, named commands, preferred base and starting folder. Resolve the initial revision before reading them (Q1268) |
| Q707 | `setup` | The setup script |
| Q708 | `copy` | Only selected in-project source files. Review exclusions, destinations and bytes. Reject escapes, symlink races and unsupported types. Never copy credentials automatically |
| Q709 | `commands` | Named run buttons, such as `"test": "pnpm test"` |
| Q710 | `baseBranch` | A suggestion for a subsequent explicit selection, not permission to switch the source revision during startup |
| Q711 | `folder` | Resolve inside the selected workspace before use. Reject missing paths or escapes |
| Q712 | Unknown fields | Ignore unknown descriptive fields with a note. Unsupported schema versions or unknown execution and permission fields disable setup |
| Q1268 | Which `d7code.json` counts, when branches differ | Resolve user choice or trusted default first, pin the commit, inspect that commit’s configuration once. A requested branch change restarts selection and trust review; never follow nested overrides |
| Q211 | `d7code.json` changes | Freeze the reviewed setup. Revalidate configuration, scripts, links and dependencies immediately before use. Reconfirm changed inputs |
| Q391 | Which setting wins | Mandatory safety and vendor denies come first. For ordinary preferences: personal project, personal global, validated project file, defaults. Imported or external changes cannot grant privileges |

## Worktrees

| # | Topic | Rule |
|---|---|---|
| Q12 | Parallel work | One exclusive writer per canonical workspace across windows, channels, imports and handovers. Prefer separate worktrees. Shared refs still use Q929 |
| Q29 | Worktree location | Private local worktree root outside any source or backup tree. Validate overrides and volume identity before use |
| Q30 | Branches | Use a unique neutral name like `d7/session-12` with a separate Nightly prefix. Validate Git ref format, reserve atomically, show pinned base ID and last known freshness |
| Q31 | Worktree setup | Execute only approved inputs from the pinned revision under Q1227. Show copy scope. A prior setup is not permission for a different run |
| Q101 | Submodules and large files | Preview submodules, LFS, external sources, target sizes and credentials. No automatic fetch or filter execution before explicit approval. Mark unavailable inputs |
| Q106 | Working in the project folder | One session with a writer lease. Read-only access is a snapshot, not a second editor |
| Q386 | A second session in the project folder | Offer to open the existing session, make a new worktree or transfer ownership after a verified stop. Confirmation cannot create a second writer |
| Q205 | Default branch moves ahead | Show how far behind, with an Update button |
| Q206 | Setup script fails or hangs | After ten minutes ask whether to stop. On failure show a sanitized log and Retry. Skip only optional steps with explicit acknowledgment; never bypass trust or necessary prerequisites |
| Q209 | Large dependency folders | Offer only after a consistency, link, credential and space check. No shared writable dependency caches |
| Q599 | Docker, databases and other shared services | Unique workspace identifier for scripts, not isolation for external services. Require explicit scopes before using shared services |
| Q148 | Port clashes | Reserve across channels and handle bind failure by retrying or choosing another range. A reservation cannot bind other software |
| Q324 | Ports | `D7_PORT` is the proposed start of ten consecutive ports. Scripts must confirm actual binding; release leases only after owned jobs end |
| Q80 | Two sessions, same file | Detect observed overlap, show conflicting revisions and offer comparison. Do not guarantee attribution or conflict-free edits |
| Q342 | Worktree deleted outside d7code | Do not silently recreate. Reconnect and verify volume and repository identity, then offer recovery into a new location from a verified point |
| Q343 | Branch renamed or deleted outside | Notice and ask |
| Q548 | You switch branches in the project folder while an agent works there | Detect external branch changes, pause dispatch, confirm writer state and reconcile unknown effects before continuing. Never silently switch back |

## Restore points

| # | Topic | Rule |
|---|---|---|
| Q138 | Where restore points live | Private, independently retained object store outside the project, with its own manifest, content and necessary base history. No project refs, shared object dependencies or changes to the real index. See [ADR 7](../adr/0007-own-restore-points.md) |
| Q198 | What a restore point covers | Save materialized tracked and eligible untracked bytes, modes, link targets as links, branch tip, base and staging state. Recompute inclusion from the real index and current ignore policy on every save. Record omissions. Never follow external links |
| Q309 | Making a restore point | Read the actual index without changing it; record partial staging separately. Stop on an unmerged or changing index. Never mutate refs, stash or working files to capture |
| Q310 | Pushing restore points | No recovery objects, refs or private files in the project repository. Verify independence by mirroring it to a disposable local destination and restoring after pruning the original |
| Q311 | Untracked files over 50 MB | Exclude by default with path, size and explicit warning. Offer a private copy or retain the original. No destructive operation may silently discard an excluded file |
| Q312 | Slow restore points | Show progress and a cancel path. Exclusions require review, remain visible in the manifest and never waive Q32 |
| Q535 | Retention after removal | Offer to keep or explicitly delete independently stored points. Preserve any point still needed by a session, interrupted operation or Undo |
| Q536 | Legacy in-repo points | Warn that mirroring includes custom refs. If found, offer verified migration outside Git. Never create new hidden project refs, silently remove old ones or imply previous copies were recalled |
| Q566 | Stable and nightly used on one project | Separate data, points, branches and user state. Coordinate only canonical workspace ownership, resource reservations and shared ref locks across channels |

## Git in general

| # | Topic | Rule |
|---|---|---|
| Q308 | Git itself | Your installed `git`, version 2.43 or newer |
| Q313 | Git is busy or locked | Bound waiting for locks at ten seconds. Never remove another process’s lock or retry an operation with an uncertain effect |
| Q543 | A repo with no commits yet | Preview all selected contents and omissions before a user-approved initial commit. Unborn history is not an existing restore boundary |
| Q544 | No remote, so no obvious default branch | Use the branch you're on, and let you change it |
| Q549 | What "session changes" are compared with | Store exact object and manifest IDs for start, last integration, turn and last review. Name the displayed baseline; never silently move it with a remote branch |
| Q317 | Binary files | Shown as "binary file changed", with a preview for images |
| Q318 | A file that looks like a key | Exclude likely secrets from the proposed selection and identify them without printing values. Require separate review to include an intentional exception |
| Q142 | Force push | Require a reviewed target, live remote and explicit expected remote SHA. Use a lease against that exact SHA or refuse. No automatic force or retry |
| Q143 | Signing and git hooks | Use approved signing and hooks only for explicit trusted operations. Report failures and actual post-hook tree, never silently bypass policy |
| Q244 | Committing to the default branch | Warn first |
| Q611 | No name or email set in git | Say so, and show the two commands |
| Q612 | Signed commits that need a passphrase | Your system's own prompt opens |
| Q554 | Credit lines in commits | Left to each agent's own setting. d7code adds none |

## Committing

| # | Topic | Rule |
|---|---|---|
| Q53 | Commits | The user reviews contents and text before committing. Optional Draft follows Q1255 |
| Q239 | What gets committed | Default to an explicit reviewed selection. Separate earlier user changes, new files, unknown authors and sensitive paths. Preserve unselected staged and unstaged content. Refuse ambiguous partial staging |
| Q240 | An agent commits by itself | Treat proposed commits as protected operations. Record observed outcomes and invalidate stale review or check results |
| Q610 | Committing while the agent is still editing | Hold the lease, quiesce writers and reconfirm candidate and index before committing. Stop if either changed |
| Q1298 | While the agent drafts the message | You can already type, and your text is never overwritten |
| Q1299 | A git hook stops the commit | Show bounded sanitized output and a reviewed draft. Never bypass the hook |
| Q1300 | A git hook changes files | Compare the resulting commit, index and worktree to the reviewed manifest. If a hook changed them, stop before push, display differences and require new review. Never promise approval before a hook’s own mutation |
| Q1301 | After the commit | Undo only at the unchanged, unpublished and unshared tip with a verified rescue point. Otherwise offer a reviewed revert |
| Q1302 | A small extra change | Same checks as Undo. Never amend a published or moved tip |
| Q789 | Copy as patch | Yes |

## Updating from the base branch

| # | Topic | Rule |
|---|---|---|
| Q314 | Update button | Preview base and changes. Merge by default. Rebase only after explicit impact review on unpublished work. Capture a rescue point first |
| Q1310 | The agent is working | The button waits until it stops |
| Q1311 | Conflicts | Resolve in the disposable candidate. Offer a reviewed repair or discard only that candidate. Never promise abort restores unrelated edits |
| Q1312 | Afterwards | A visible line tells the agent that files changed |

## Merging into the main branch

| # | Topic | Rule |
|---|---|---|
| Q315 | Merging locally | One combined commit by default, with the other methods offered |
| Q316 | Merged branches | Offer only if no lease, dependent session, shared branch, unpublished work or unverified recovery remains |
| Q550 | Merging locally while your project folder has unsaved work | Require a clean, saved, exclusively held target. Refuse dirty, externally owned or uncertain destinations even without obvious overlap |
| Q551 | Conflicts during a merge | Resolve in a disposable integration workspace. Never expose a half-merged target. Preserve the original session and destination on conflict |
| Q1303 | Steps | Freeze base and tip, prepare the actual final tree for the selected method, review that tree and run required checks. Revalidate inputs and target under lock, apply only that candidate and verify the result |
| Q1304 | Project checks fail | No override for failed, stale, missing, cancelled or skipped required checks. Only a named advisory result can be acknowledged and recorded |
| Q1305 | You have main open with unsaved work | Stop for any unsaved or uncommitted target changes. Never include unrelated files |
| Q1306 | You have another branch open | Check every linked checkout first. Use Git’s checked-out-branch operation for a held clean target, otherwise require an expected-old-ID ref update. Stop on drift |
| Q1307 | Undo the merge | Only if the expected result is still the unpublished, unshared tip and Undo is recoverable. Otherwise offer a reviewed revert |
| Q1308 | Pushing main | Never by itself. A "Push main" button appears |

## GitHub and pull requests

| # | Topic | Rule |
|---|---|---|
| Q15 | GitHub | Review, commit, push and open pull requests, through the user's git setup and `gh`. No stored tokens |
| Q139 | Creating a pull request | Preview head, target, method, draft status, selected text and destination. Agent drafting is opt-in. Confirm before creation and reconcile unknown outcomes |
| Q141 | Merging | Refresh rights, protection, exact head and required results immediately before submitting. Use a matching-head condition or refuse. A queued submission is not merged; verify on the host |
| Q145 | GitHub issues | A session can start from one |
| Q241 | Pull request comments | The user picks which ones the agent sees. It never replies by itself |
| Q242 | Failing checks | Fixed only when the user clicks |
| Q243 | `gh` not installed | Commit and push still work. The pull request opens in the browser |
| Q245 | Refreshing pull request status | Optional while connected. Show last successful refresh. Back off on errors, permissions and rate limits. No polling offline. Never use a cached result to authorize mutation |
| Q552 | No permission to push | Offer to push to your own fork |
| Q553 | Pull request templates | Filled in when the repo has one |
| Q605 | A new message after the pull request was merged | Say so, and offer a fresh branch |
| Q806 | GitHub checks finish | Notify you |
| Q853 | No `gh` | Only mentioned when you first open a pull request |
| Q1313 | Uncommitted work when you press Create | Commit first, in the same screen |
| Q1314 | Not signed in to GitHub | Open the external GitHub CLI login. Do not capture output or promise how that program stores credentials |
| Q1315 | Someone else pushes to the branch | Show actual remote status. If the head changed, invalidate review and offer fetching. Distinguish permissions, deleted forks, protection and connectivity from fresh commits |
| Q1316 | Closed without merging | The session says so, and nothing is deleted |

## Recovery storage checks

Keep a per-operation manifest of content IDs, base objects, modes, staged paths and exclusions. Include separate coverage for nested repositories, submodules, LFS pointers versus materialized files, binary data, renames, links and missing volumes. Preserve hard-link semantics when supported; otherwise mark them unsupported. Never run checkout filters to discover content. An unsupported entry is not a successful copy.

Retain objects reachable from live sessions, archive manifests, backups in progress and pending operations. Verify the independent store after source deletion, interrupted writes and garbage collection. Check files against the manifest before replacing anything; a mismatch preserves the original. Apply the [restore protocol](03-sessions.md#restore-and-cleanup-protocol) to single-file restore as well.
