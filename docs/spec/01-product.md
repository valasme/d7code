# What d7code is

A free, open-source Linux desktop app for running, supervising and reviewing Claude, Codex and Antigravity, using the programs you already have installed.

## The product

| # | Topic | Rule |
|---|---|---|
| Q1 | Audience | Developers |
| Q2 | Reason to exist | The owner wants their own app. Fresh build, not a fork |
| Q4 | Where it runs | Agents run on the same computer as the app. Linux only ([ADR 2](../adr/0002-linux-only.md)) |
| Q6 | Planning | The complete scope is documented publicly. Stages order the work. Finishing a stage is not a release decision |
| Q11 | Priorities when goals clash | Protect people and their work first, then correctness, speed and Linux integration. A blocked feature stays on the plan rather than shipping a weaker guarantee |
| Q17 | Business model | Free, MIT, no d7code account or tracking. Agents and remote services have their own sign-in and data policies |
| Q18 | Words | Agent, Project, Session, Workspace, Turn, as defined in the [glossary](../../GLOSSARY.md) |
| Q20 | Name | d7code, final. The owner is buying used7code.com |
| Q21 | Never | No d7code inference service, mandatory d7code account, usage resale or hosted code. Use installed agents. The proposed project memory stores local guidance, not trained weights |
| Q81 | Finishing without GitHub | Merge into the main branch locally, as an equal option to a pull request |
| Q82 | Claude SDK distribution | Disclose its separate terms. Verify redistribution and permitted sign-in before bundling. If unresolved, withhold the affected integration, not the warning |
| Q84 | Donations | GitHub Sponsors, nothing locked behind them, but not before OpenAI confirms it doesn't make d7code commercial |
| Q261 | README note | "Not affiliated with Anthropic, OpenAI or Google" |
| Q83 | Production readiness | Stages 1–4 complete together, with the evidence and owner decision in [Q1524 and the release checklist](12-website-and-launch.md). The version remains `v0.1.0` regardless of stage |

## Left out on purpose

| # | Topic | Rule |
|---|---|---|
| Q838 | Importing from T3 Code or Conductor | No |
| Q839 | Team features, comments, shared sessions | No, it's a personal tool |
| Q840 | Built-in chat without a project | No |
| Q841 | A plugin store | No |
| Q842 | Achievements and streaks | No |
| Q766 | Guessing how long is left | No, it would be wrong too often |
| Q775 | "Improve my prompt" button | No. It would spend your allowance on guesswork |
| Q796 | Stash tools | No, your terminal does that well |
| Q802 | Choosing the agent for you | No, you pick |
| Q807 | Starting sessions from outside events | No automatic launch from external events. The CLI can prepare a session for confirmation in the app |
| Q813 | Desktop accent colour | Not used, because colour means status here |
| Q814 | See-through windows | No setting. Your window manager can do it |
| Q998 | Greetings, tips and charts | None |

## Production scope

The owner decides when the complete product is ready. Q45 applies from the start.

| # | Topic | Rule |
|---|---|---|
| Q1182 | Production scope | Complete and integrate all stages 1–4 before the owner decides. Prove the core flow first. Opt-in features must work even though the user may leave them off. Only the explicitly listed future work and unaccepted proposals are outside this scope |

## After production

| # | Topic | Rule |
|---|---|---|
| Q48 | Extras | Voice input, built-in browser, scheduled tasks, racing agents on one task. Planned now, built last |
| Q500 | Stage 5 | Only the later features under After production and their detailed subsections. Mandatory worker isolation and safety checks start at stage 0 |
| Q102 | One session across several repos | Not before production |
| Q146 | Other Git hosts | After production. GitLab next. Open other hosts in the browser after confirmation |
| Q169 | Plugins | Not before production |
| Q222 | Several accounts for one agent | Not before production |
| Q755 | Replay | Step through a finished session move by move. Stage 5 |
| Q757 | Side-by-side view | After production. Up to four sessions live in one window |
| Q762 | Tags | After production. Yes, your own words, usable in search |
| Q764 | Activity page | After production. Everything all agents did today, in order |
| Q772 | Image annotation | Future. Arrows, boxes and text on a copy. Cropping is not redaction. Export only a flattened, inspected result without hidden layers or source metadata |
| Q776 | Vim keys | After production. Optional, in the message box and the editor |
| Q778 | Start after | Future. Choose an explicit outcome (passed, reviewed or merged); reject cycles. Cancellation or an unmet outcome blocks dependants. Require fresh trust and budget |
| Q801 | Statistics | After production. Sessions, time, cost and accepted changes per agent, kept on your computer |
| Q808 | Phone notifications | Future. Explicit opt-in to ntfy, destination preview, generic text only, revoke and retry limits. Never send approvals or project content |
| Q809 | External control | Future. Separate consent by caller, action and profile. No escalation, approval or raw session access through automation |
| Q812 | Desktop search | Future. Opt in per project; titles only, respect private mode and clear the index on disable or deletion |
| Q889 | Second monitor | After production. Any panel can move to its own window |
| Q902 | Custom CSS | Future. Only inside unprivileged content. Never load external resources or change the trusted frame, approval, sign-in or risk display |
| Q974 | Your own CSS and approvals (after production) | Approvals ignore custom CSS |
| Q906 | Separate profiles | Future. Isolate storage, sockets, credentials, grants, logs, exports and project memory. Share only the collision lock for the same physical workspace |
| Q922 | Agents inside distrobox or containers | After production |
| Q1262 | Terminal-only sessions for any other agent, such as OpenCode | After production |

## After production: voice

| # | Topic | Rule |
|---|---|---|
| Q250 | Voice input | Local only. Show recording, let the user cancel, discard raw audio after transcription and never include it in exports by default |
| Q474 | Talking | Hold to talk. Stop on release, focus loss or permission revocation. Review the text before sending |
| Q475 | Speech model | Show source, size and license; verify the download and support deletion. No download until approved |
| Q476 | Result | Goes into the message box and is never sent by itself |

## After production: built-in browser

| # | Topic | Rule |
|---|---|---|
| Q251 | Built-in browser | Local sites only, in an isolated temporary browser partition with no app bridge or inherited login. No agent access by default |
| Q477 | Opens | Your local site, found from the running port |
| Q478 | Pointing at things | Click part of the page to attach it to your message |
| Q479 | Agent control | One visible grant per session, origin and action. Revoke on demand, navigation or redirect. Remote destinations open externally only after confirmation |
| Q480 | Logins | No shared profile or silent credential capture. Clear site data on close, keep authentication out of agent control |

## After production: scheduled tasks

| # | Topic | Rule |
|---|---|---|
| Q252 | Scheduled tasks | Record time zone and occurrence ID. After downtime offer one catch-up, never after a manual pause. Deduplicate across clock changes. Recheck trust, budget, charge, network, lease and rights before every run |
| Q481 | Setting one up | Message, project, agent, restricted mode, zone, time, cost and runtime ceilings. No Full access, inherited approval or unreviewed memory |
| Q482 | Needs approval while you're away | Waits in the inbox |
| Q483 | Previous run still going | Skip this one |
| Q484 | Stopping them all | One switch cancels pending starts and catch-ups. Explicitly offer to stop running jobs; do not imply they stopped |
| Q565 | Scheduled tasks when the engine would shut down | It stays on while any schedule is active |

## After production: racing agents

| # | Topic | Rule |
|---|---|---|
| Q253 | Racing agents | Start two or three separate worktrees from the same recorded commit and input manifest. Show total cost limits and require confirmation |
| Q485 | Comparing | Same check recipe and base, with changes, actual results, time and available cost side by side. Unknown is not zero |
| Q486 | Choosing | Choosing a result starts normal review and integration. Keep the others until separately archived under Q32, including rescue of local work and live jobs |
| Q542 | Racing agents | Warn that it uses your plan several times over |

## Required isolation and future controls

| # | Topic | Rule |
|---|---|---|
| Q45 | Isolation | Use the agent’s restrictions plus the mandatory isolation in Q523 before handling real work. Later controls may tighten, never replace, this baseline |
| Q487 | What it limits | Enforce filesystem and network limits for the whole process tree, including tools and helpers. Deny access to the app’s control and storage paths |
| Q488 | Candidate implementation | Test Bubblewrap and the available Linux containment features on each target. A product name is not evidence of isolation |
| Q489 | Default | Never turn off the baseline to support Auto or Full access. Additional controls default to restrictive once verified |
