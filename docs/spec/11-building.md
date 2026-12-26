# Building and releasing

Building happens in other sessions. This page says in which order, and what to do when something turns out not to work.

## Stages

| # | Topic | Rule |
|---|---|---|
| Q72 | Build order | Stage 0 tests the hardest assumptions. Stage 1 proves the smallest Antigravity workflow. Stage 2 adds parallel Claude and Codex. Stage 3 adds review and tools. Stage 4 completes every planned production path. Stage 5 is future scope. Stages never change the version |
| Q496 | Stage 1 | One trusted Antigravity project, isolated engine, workspace, conversation, allow and refuse, stop, recovery, accessible review and selected commit. External setup terminal, signed internal package and keyboard/Orca path from the start |
| Q497 | Stage 2 | Add supported Claude and Codex, parallel worktrees and writer leases, inbox, tray alternatives, reviewed setup, safe forks, handover, ideas and catch-up. Exercise concurrent failures before adding automation |
| Q498 | Stage 3 | Local integration, PRs and checks first. Then terminal, editor, search, comments, skills, settlement and isolated reviewer and communication features. Keep each unavailable until controls pass |
| Q499 | Stage 4 | Complete packaging, distribution rehearsals, settings, MCP, theme files, optional prewarming, sharing, migration, accessibility matrix, site and docs. Integrate and test all stages together. This does not authorize release |
| Q255 | Stage 1 is finished when | The owner completes a packaged first run, approves and refuses with verified effects, stops, recovers from a failed start and interruption, goes back and undoes it, reviews, commits only selected work, closes and reopens without losing a pending action. Repeat by keyboard |
| Q581 | First agent | Antigravity first. Its tested ACP path makes a useful first slice. Check permission coverage, recovery and current access terms before claiming support. This does not waive any gate |
| Q582 | Build tickets | One full spec for the whole product. Detailed tickets only for stages 0 and 1, and for each later stage when it starts |
| Q1172 | The spec goes out of date while building | Reconcile the active spec, ADRs, capability evidence, assets and review findings before admitting each stage. Unknowns remain open until proved |

## Stage 0: risk tests

The [stage 0 matrix](stage-zero.md) is controlling. Run it before stage 1. Later integration and release tests repeat the applicable gates on real builds. None of these tests has passed by documentation alone.

| # | Topic | Rule |
|---|---|---|
| Q490 | Engine test | Prove installed runtime lifetime after mount loss, headless failure, simultaneous windows and upgrade. Gate E |
| Q491 | Agent test | On all three show actual approval and denial effects, safe steering or explicit unsupported result, stop, resume and fork. Gates A, B and D |
| Q492 | Going-back test | Verify coherent files, index and actual model-visible history at first, middle and last boundaries on all three. Gates C and D. A new conversation from text does not count as an exact restore |
| Q493 | Ubuntu test | Verify packaged sandbox and UI authority on every supported format, including the Ubuntu deb and AppImage. Gate F |
| Q494 | If one fails | Failure blocks dependent work. Only a documented safe alternative passing the same invariant may replace the failed path. A missing required feature blocks production until fixed or explicitly rescoped by the owner |
| Q495 | What we keep | Keep deterministic test code, inputs, expected effects, versioned records and redacted results. Discard only disposable scaffolding, never the sole evidence |
| Q592 | Stage 0 scope | All [eight gates](stage-zero.md), including Q1163, upgrade and connection behavior. The Antigravity copy experiment does not close Q492 |

## If something fails

| # | Topic | Rule |
|---|---|---|
| Q1258 | The engine can't outlive the AppImage | Try a complete independently verified runtime under Q563. If that fails, withhold AppImage, test a native alternative and report the unmet package requirement to the owner |
| Q1259 | An update can't keep agents running | Wait for a safe drain. If backwards compatibility or rollback fails, do not update |
| Q1260 | Ten streaming sessions make the window slow | Coalesce inactive status and reduce concurrency without delaying approvals or durability. Retest on hardware. Do not mark the ten-stream target passed on fewer streams |
| Q1261 | A vendor blocks apps like d7code | Disable the blocked integration. A later explicitly labeled terminal-only alternative requires permitted use, isolated terminal and the same file protections. It is not equivalent support. No agent login inside a recorded terminal |
| Q1263 | A vendor suddenly changes its interface | Show the last known compatible build. Never recommend an unsupported or unsafe downgrade. Withhold affected features until retested |
| Q1264 | A shadcn/ui part doesn't fit | Change our copy of it |

## Working on the code

| # | Topic | Rule |
|---|---|---|
| Q73 | Who builds | Owner-led work with one assisting agent at a time. No delegated subtasks or required second AI reviewer. Product features for users running separate agents are distinct from this development rule |
| Q380 | Build tickets | GitHub Issues once building starts |
| Q381 | Main branch | Main contains reviewed documents during planning. Once building begins it must remain testable, not automatically releasable |
| Q382 | Review | The owner makes final decisions. Review the diff against the spec and recorded tests. Sensitive work needs a separate human review before production. Never require or start a second AI for review |
| Q383 | Docs | Updated in the same change as the feature |
| Q384 | When the plan changes | Edit the controlling spec, glossary, ADRs, test expectations and resolution index in the same change. Keep past answers as history and link to the live decision |
| Q385 | Dates | None promised. We work stage by stage |
| Q256 | Size of a build ticket | Fits one agent session, with a test that proves it works |
| Q257 | Instructions for agents building d7code | Use the root contributor guide and package-specific notes when code exists. No duplicated policy. `CLAUDE.md` may point at `AGENTS.md` |
| Q258 | Code changes | During documentation-only planning, verified docs may go straight to main when the owner requests it. Code changes require reviewed pull requests with relevant checks. Every bug fix gets a regression test |
| Q596 | Accounts and keys (package repository, domain, signing key, GitHub Sponsors) | One checklist in the repo, with a script that walks you through it |
| Q597 | Where the project lives | Your personal GitHub account for now |

## Releasing

| # | Topic | Rule |
|---|---|---|
| Q70 | Versions and updates | All internal builds stay `v0.1.0`. Stable and Nightly are separate target channels, not permission to distribute. The owner controls version, promotion, publication and announcement separately under Q1524 |
| Q176 | Proof a download is genuine | Signed, with build records from GitHub |
| Q181 | Nightly version | Separate data, so it can run beside stable |
| Q182 | Support matrix | Pin supported build, protocol and schema combinations. Keep verified rollback sets and never recommend an incompatible database downgrade |
| Q501 | Public downloads | No public binaries, production tags, package uploads or release automation during the version hold. Private test builds only. The documentation repository may remain public |
| Q516 | How often | After owner authorization, batch normal updates at most weekly. Urgent safety fixes may be prepared sooner, never published or versioned automatically |
| Q517 | Steps | Prepare reproducible, signed private artifacts and a manifest from the reviewed commit. Release requires a separate explicit owner action on the exact build. No push to main triggers release |
| Q518 | Signing key for our package source | Protected isolated signing job with approved inputs and an offline recovery key. Test rollback, key rotation, compromise response and revocation. No signing secrets in PR jobs |
| Q519 | A bad release | Publish an advisory for affected builds after approval. Block unsafe update paths. Prepare a new signed, immutable build; rehearse data-preserving recovery. Only the owner chooses any version change |
| Q574 | Using d7code to build d7code | Dogfood on disposable copies first. Keep a known-good boot and recovery path outside the candidate |
| Q594 | Daily-use evidence | One month of owner use with Antigravity, including a full week without needing a separate agent terminal for routine work, plus at least one outside tester each for Claude and Codex. Setup and recovery flows are separate tests |
| Q583 | Real-AI checks for Claude and Codex | Prepare named, consenting testers for signed-in checks on every advertised provider. Never place credentials or private transcripts in evidence |
| Q579 | Accounts for real-AI checks | Synthetic work can proceed without accounts. Missing real-account evidence blocks a production claim, not development |
| Q521 | Agent accounts | No contributor subscription required. Offline tests use isolated synthetic responses, not evidence of production account access |
| Q522 | Owner decisions | Electron, TypeScript and React are fixed. Build tickets record implementation choices, evidence and required owner decisions. No delegated development |

## Community

| # | Topic | Rule |
|---|---|---|
| Q71 | Contributions | Bug reports can start during testing. Code contributions only for agreed issues before production |
| Q185 | Community files | Contributing guide, conduct rules, issue forms, private security reports |
| Q515 | Help for users | GitHub Issues and Discussions, no chat server at first |
| Q575 | Name in the license | "d7code contributors", so yours isn't needed |
| Q576 | Outside contributors | No contract to sign. Their code is MIT too |

## Questions to the vendors

| # | Topic | Rule |
|---|---|---|
| Q27 | Claude subscriptions | Ask Anthropic in writing before public release |
| Q262 | Codex sign-in | Seek confirmation for vendor-managed Codex login in a new app. Never accept externally supplied token ownership as an equivalent flow ([ADR 9](../adr/0009-codex-login.md)) |
| Q502 | To Anthropic | Subscriptions through its SDK, shipping the SDK, and using the name Claude |
| Q503 | To OpenAI | The Codex login in a new open-source app, and donations |
| Q504 | To Google | Recheck published ACP access terms and supported account types for the tested build. Ask Google if any shipping assumption remains unclear |
| Q505 | When | The owner records links, dates, covered builds, allowed combinations and unanswered questions from stage 1. Reconfirm before distribution |
| Q506 | Anthropic says no to subscriptions | Only offer a confirmed API-key path managed by the installed program. Otherwise disable sign-in and show requirements |
| Q507 | OpenAI says no to the Codex login | Disable that path. A host-managed token flow would change Q10 and requires a separate decision and privacy review, not a renamed button |
| Q508 | No answer | Silence is not permission. Use only clearly supported documented paths and record their limits. Unresolved required support blocks production |
