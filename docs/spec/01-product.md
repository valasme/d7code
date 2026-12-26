# What d7code is

A free, open-source Linux desktop app for running, supervising and reviewing Claude, Codex and Antigravity, using the programs you already have installed.

## The product

| # | Topic | Rule |
|---|---|---|
| Q1 | Audience | Developers |
| Q2 | Reason to exist | The owner wants their own app. Fresh build, not a fork |
| Q4 | Where it runs | Agents run on the same computer as the app. Linux only ([ADR 2](../adr/0002-linux-only.md)) |
| Q6 | Planning | The full product, built in stages. The plan lives in this public repo |
| Q11 | Priorities when goals clash | Never lose work, then speed, then feeling at home on Linux, then more features |
| Q17 | Business model | Free, MIT license, no account, no usage tracking |
| Q18 | Words | Agent, Project, Session, Workspace, Turn, as defined in the [glossary](../../GLOSSARY.md) |
| Q20 | Name | d7code, final. The owner is buying used7code.com |
| Q21 | Never | Be its own AI agent, require an account, resell AI usage, or host users' code. Remote machines and phones are "maybe later" |
| Q81 | Finishing without GitHub | Merge into the main branch locally, as an equal option to a pull request |
| Q82 | Claude SDK license | Accept shipping Anthropic's proprietary SDK inside an MIT app. Say so in the README and include it in the letter to Anthropic |
| Q84 | Donations | GitHub Sponsors, nothing locked behind them, but not before OpenAI confirms it doesn't make d7code commercial |
| Q261 | README note | "Not affiliated with Anthropic, OpenAI or Google" |
| Q83 | When it is 1.0 | Stages 1 to 4 done, no known bug that can lose work, a month of daily use by the owner, and a full week without opening an agent in a terminal |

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
| Q807 | Starting sessions from outside events | No. Your scripts can use `d7code new` |
| Q813 | Desktop accent colour | Not used, because colour means status here |
| Q814 | See-through windows | No setting. Your window manager can do it |
| Q998 | Greetings, tips and charts | None |

## After 1.0

These are planned but not part of 1.0.

| # | Topic | Rule |
|---|---|---|
| Q48 | Extras | Voice input, built-in browser, scheduled tasks, racing agents on one task. Planned now, built last |
| Q500 | Stage 5 | After 1.0: voice, browser, scheduled tasks, racing agents, our own sandbox, replay, and the features moved out of 1.0 |
| Q1182 | Everything in stages 1 to 4 that is not on this list | Stays in 1.0, including Skills and MCP servers |
| Q102 | One session across several repos | Not before 1.0 |
| Q146 | Other hosts | GitLab next. Others open in the browser |
| Q169 | Plugins | Not before 1.0 |
| Q222 | Several accounts for one agent | Not before 1.0 |
| Q755 | Replay | Step through a finished session move by move. Stage 5 |
| Q757 | Side-by-side view | After 1.0. Up to four sessions live in one window |
| Q762 | Tags | After 1.0. Yes, your own words, usable in search |
| Q764 | Activity page | After 1.0. Everything all agents did today, in order |
| Q772 | Drawing on images | After 1.0. Arrows, boxes and text before you send |
| Q776 | Vim keys | After 1.0. Optional, in the message box and the editor |
| Q778 | "Start after" | After 1.0. A session can wait for another to finish |
| Q801 | Statistics | After 1.0. Sessions, time, cost and accepted changes per agent, kept on your computer |
| Q808 | Phone notifications | After 1.0, through ntfy, which is open source |
| Q809 | Letting other programs control d7code | After 1.0 |
| Q812 | KDE and GNOME search | Find sessions from the desktop's own search, after 1.0 |
| Q889 | Second monitor | After 1.0. Any panel can move to its own window |
| Q902 | Own CSS file | After 1.0. Yes, for anything theme files can't do. It may break between versions |
| Q974 | Your own CSS and approvals (after 1.0) | Approvals ignore custom CSS |
| Q906 | Separate profiles | After 1.0. `d7code --profile work` keeps its own data and settings |
| Q922 | Agents inside distrobox or containers | After 1.0 |
| Q1262 | Terminal-only sessions for any other agent, such as OpenCode | After 1.0 |

## After 1.0: voice

| # | Topic | Rule |
|---|---|---|
| Q250 | Voice input | Processed on the user's computer |
| Q474 | Talking | Hold a key or button |
| Q475 | Speech model | Downloaded only after you agree, with its size shown |
| Q476 | Result | Goes into the message box and is never sent by itself |

## After 1.0: built-in browser

| # | Topic | Rule |
|---|---|---|
| Q251 | Built-in browser | Shows the local site. The agent sees it only if allowed |
| Q477 | Opens | Your local site, found from the running port |
| Q478 | Pointing at things | Click part of the page to attach it to your message |
| Q479 | Agent control | Off, and allowed per session. Asks again for sites that aren't local |
| Q480 | Logins | Separate for each project, not shared with your own browser |

## After 1.0: scheduled tasks

| # | Topic | Rule |
|---|---|---|
| Q252 | Scheduled tasks | Run only while the computer is on. A missed one runs once |
| Q481 | Setting one up | Message, project, agent, mode and time |
| Q482 | Needs approval while you're away | Waits in the inbox |
| Q483 | Previous run still going | Skip this one |
| Q484 | Stopping them all | One switch |
| Q565 | Scheduled tasks when the engine would shut down | It stays on while any schedule is active |

## After 1.0: racing agents

| # | Topic | Rule |
|---|---|---|
| Q253 | Racing agents | Two or three, each in its own worktree. Keep one, archive the rest |
| Q485 | Comparing | Changes, test results, time and cost side by side |
| Q486 | Choosing | "Keep this one" archives the others, and can be undone |
| Q542 | Racing agents | Warn that it uses your plan several times over |

## After 1.0: our own sandbox

| # | Topic | Rule |
|---|---|---|
| Q45 | Sandbox | The agents' own first, ours in a later stage |
| Q487 | What it limits | Writing outside the workspace, and network access |
| Q488 | Built on | Bubblewrap, a standard Linux tool |
| Q489 | Default | On for Auto and Full access once it's proven |
