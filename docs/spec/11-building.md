# Building and releasing

Building happens in other sessions. This page says in which order, and what to do when something turns out not to work.

## Stages

| # | Topic | Rule |
|---|---|---|
| Q72 | Build order | (0) risk tests, (1) one Antigravity session end to end, (2) Claude, Codex and parallel worktrees, (3) review and pull requests, (4) polish and packaging, (5) extras |
| Q496 | Stage 1 | Antigravity, one session at a time: engine, worktree, conversation, approvals and their lists, restore points and going back, changes, commit, the theme, the first start with Install and Sign in |
| Q497 | Stage 2 | Claude, Codex, parallel sessions, needs-you list, notifications, tray, setup scripts, forks, handover, ideas, "while you were away" |
| Q498 | Stage 3 | Line comments, pull requests, terminal, run buttons, editor, search, project checks, side questions, reviews by another agent, "Why is this line here?", skills from skills.sh, agents working together, settling |
| Q499 | Stage 4 | All packages, every settings page, MCP servers, theme files, instant start, sharing, moving to another computer, accessibility, docs and website. Ends with 1.0 |
| Q255 | Stage 1 is finished when | The owner can add a project, run an Antigravity session, approve a command, see the changes, commit, close the window and come back to it |
| Q581 | First agent | Antigravity, not Claude. It has a free plan, Google's terms clearly allow apps like ours, and it speaks a standard protocol. Claude and Codex come in stage 2 |
| Q582 | Build tickets | One full spec for the whole product. Detailed tickets only for stages 0 and 1, and for each later stage when it starts |
| Q1172 | The spec goes out of date while building | Before each stage starts, its part is checked against what we learned |

## Stage 0: risk tests

Nothing else is built before these pass.

| # | Topic | Rule |
|---|---|---|
| Q490 | Engine test | Start an agent from the AppImage, close the app, and check the agent keeps working |
| Q491 | Agent test | On all three: start, approve, refuse, redirect, stop, resume and fork |
| Q492 | Going-back test | Files and the agent's memory return together, on all three |
| Q493 | Ubuntu test | The deb runs with window protection on |
| Q494 | If one fails | Follow the backup plan in Q1258 to Q1261, or stop and change the plan if there is none |
| Q495 | What we keep | The findings and the recordings. The test code is thrown away |
| Q592 | What stage 0 still has to prove | The engine outliving its window, updates while agents run, start time from the AppImage, and the connection helper. Going back in Antigravity is answered ([tested](../research/testing-without-accounts.md)) |

## If something fails

| # | Topic | Rule |
|---|---|---|
| Q1258 | The engine can't outlive the AppImage | It copies itself to your data folder and runs from there. If that fails too, we drop the AppImage and offer a plain archive |
| Q1259 | An update can't keep agents running | It waits until every agent is done, and says so |
| Q1260 | Ten streaming sessions make the window slow | Sessions you aren't watching update their status once a second |
| Q1261 | A vendor blocks apps like d7code | That agent runs in a terminal-only session: its own program in a d7code terminal. Worktrees, changes and restore points for files still work, approvals happen in the terminal |
| Q1263 | A vendor suddenly changes its interface | Name the last version that works, and offer to install it where the vendor allows it |
| Q1264 | A shadcn/ui part doesn't fit | Change our copy of it |

## Working on the code

| # | Topic | Rule |
|---|---|---|
| Q73 | Who builds | The owner alone, with AI agents writing most of the code |
| Q380 | Build tickets | GitHub Issues once building starts |
| Q381 | Main branch | Always releasable |
| Q382 | Review | A second AI agent reviews each change before you do |
| Q383 | Docs | Updated in the same change as the feature |
| Q384 | When the plan changes | Edit the plan in the same change, with a decision record if it's a big one |
| Q385 | Dates | None promised. We work stage by stage |
| Q256 | Size of a build ticket | Fits one agent session, with a test that proves it works |
| Q257 | Instructions for agents building d7code | `AGENTS.md`, with `CLAUDE.md` pointing to it |
| Q258 | Code changes | Through pull requests with passing checks, even the owner's. Every bug fix gets a test. No coverage target |
| Q596 | Accounts and keys (package repository, domain, signing key, GitHub Sponsors) | One checklist in the repo, with a script that walks you through it |
| Q597 | Where the project lives | Your personal GitHub account for now |

## Releasing

| # | Topic | Rule |
|---|---|---|
| Q70 | Versions and updates | Stable and nightly, public from the first usable build. Updates wait for a click and never interrupt an agent |
| Q176 | Proof a download is genuine | Signed, with build records from GitHub |
| Q181 | Nightly version | Separate data, so it can run beside stable |
| Q182 | Support and going back | Latest stable only. Old downloads stay available, plus the database backup |
| Q501 | Public downloads | From the end of stage 1, without announcing it |
| Q516 | How often | When ready, at most weekly |
| Q517 | Steps | One command builds and signs everything as a draft. You press publish |
| Q518 | Signing key for our package source | Stored in GitHub's secrets, with an offline backup you keep |
| Q519 | A bad release | Withdraw it and publish a fix as a new version |
| Q260 | Public announcement | After stage 3 |
| Q574 | Using d7code to build d7code | From the end of stage 1 |
| Q594 | "A month of daily use" before 1.0 | You with Antigravity, plus at least one outside tester each for Claude and Codex |
| Q583 | Real-AI checks for Claude and Codex | Outside testers with accounts, and an application to Claude for Open Source once d7code has public activity |
| Q579 | Accounts for real-AI checks | Open. The owner isn't sure, and nothing in the plan waits for it |
| Q521 | Agent accounts | None. Everything must be testable without a subscription, which we [showed is possible](../research/testing-without-accounts.md) |
| Q522 | Technical choices | Delegated. Electron and TypeScript confirmed. Build tickets explain everything in full |

## Docs, website and community

| # | Topic | Rule |
|---|---|---|
| Q71 | Contributions | Bug reports from day one. Code only for agreed issues until 1.0 |
| Q184 | Docs | Written in the repo, published to the website |
| Q185 | Community files | Contributing guide, conduct rules, issue forms, private security reports |
| Q511 | README | What it does, one screenshot, install steps, privacy, license |
| Q512 | Website | One page with downloads and docs, and no tracking |
| Q513 | Docs at 1.0 | Install, first session, modes, reviewing, `d7code.json`, shortcuts, troubleshooting |
| Q514 | Comparing with rivals | Not on the website |
| Q515 | Help for users | GitHub Issues and Discussions, no chat server at first |
| Q572 | Website | Stage 4. Until then the README is the homepage |
| Q966 | Website and docs | A static Astro site on GitHub Pages, at used7code.com |
| Q575 | Name in the license | "d7code contributors", so yours isn't needed |
| Q576 | Outside contributors | No contract to sign. Their code is MIT too |

## Questions to the vendors

| # | Topic | Rule |
|---|---|---|
| Q27 | Claude subscriptions | Ask Anthropic in writing before public release |
| Q262 | Codex sign-in | The normal Codex login. Ask OpenAI in writing whether that is fine for a new app, and add "Sign in with ChatGPT" only if they require it ([ADR 9](../adr/0009-codex-login.md)) |
| Q502 | To Anthropic | Subscriptions through its SDK, shipping the SDK, and using the name Claude |
| Q503 | To OpenAI | The Codex login in a new open-source app, and donations |
| Q504 | To Google | None needed, since its terms already allow this |
| Q505 | When | At the start of stage 1, because answers can take weeks |
| Q506 | Anthropic says no to subscriptions | Claude works with API keys only, and the app says so clearly |
| Q507 | OpenAI says no to the Codex login | Add "Sign in with ChatGPT" |
| Q508 | No answer | Release by following their published rules, and say so in the README |
