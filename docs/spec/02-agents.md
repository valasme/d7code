# Agents

d7code never imitates an agent. It runs the real program and talks to it through its maker's own interface.

## Which agents

| # | Topic | Rule |
|---|---|---|
| Q3 | Which and how | Claude, Codex, Antigravity, each through its vendor's own interface, with room for more ([ADR 1](../adr/0001-official-interface-per-agent.md)) |
| Q22 | Which copy runs | The installed one, with an update command when too old ([ADR 4](../adr/0004-use-installed-agents.md)) |
| Q23 | Existing setup | Instruction files, skills, hooks and MCP servers work as in the terminal |
| Q24 | Models | Model and thinking level per session, changeable midway. Lists come live from each agent. Projects remember the last choice |
| Q25 | Differences | A missing feature is hidden for that agent, never faked. One page compares all three |
| Q803 | Models running on your own computer | Shown when an agent is already set up for them |
| Q221 | Supported versions | Each release lists the versions it was tested with |
| Q738 | Oldest supported version | 1.6.4, the one tested |

## Finding, installing and signing in

| # | Topic | Rule |
|---|---|---|
| Q89 | Finding agents | Look where the terminal looks and in the usual install folders, or set by hand |
| Q10 | Sign-in | Users sign in to agents themselves. d7code never touches passwords or tokens |
| Q843 | Installing agents | An "Install" button per missing agent. It shows the vendor's official command, then runs it in a visible terminal after a click. Same for updates and sign-in |
| Q847 | Agent missing on Arch | Offer the Arch package: `openai-codex` from the official repos, the other two from the AUR if you have yay or paru |
| Q848 | Agent installed but not signed in | A "Sign in" button opens the agent's own sign-in in a terminal |
| Q849 | Agent too old | An "Update" button runs its own update command |
| Q850 | Agent installed but won't start | Show its error, with "Try again" and "Reinstall" |
| Q851 | Something needs your password | You type it in the terminal. d7code never sees it |
| Q1342 | Steps | Install, see the command, Run, watch the terminal, then Sign in |
| Q1343 | It fails | The output stays open, with a link to the vendor's own page |
| Q1344 | Updating | The same way it was installed: pacman, the AUR or the vendor's installer |
| Q1345 | Several copies on your computer | Uses the one your terminal would, and lists the others |
| Q1346 | Signing out | Done in the agent's own program, and d7code opens it for you |
| Q91 | Updating agents | d7code only does it when you click Update, never by itself. An agent's own automatic updates keep working as you set them. Running sessions finish on the old version |
| Q92 | API keys | Read by the agent from the user's system, never saved by d7code |
| Q345 | Agent uninstalled | Needs you, with an Install button |
| Q346 | Sign-in expires midway | Pause, show a Sign in button, then continue |
| Q991 | The copy of Claude inside Claude's SDK | Left out, because we use yours. An automatic check keeps it out |

## Running them

| # | Topic | Rule |
|---|---|---|
| Q274 | Processes | One per session, so a crash affects only that session. Kept even though Codex and Antigravity can share one ([ADR 12](../adr/0012-one-process-per-session.md)) |
| Q275 | Idle agents | Closed after 3 minutes and woken when you start typing |
| Q276 | Stopping one | Ask politely, wait 5 seconds, then force it and everything it started |
| Q277 | No output for 10 minutes | Show "quiet for 10 minutes". Never stop it automatically |
| Q278 | Finding your tools | Read your login shell's settings once at start, with a refresh button |
| Q279 | Environment | Same as in your terminal |
| Q280 | After the computer sleeps | Check every agent and reconnect |
| Q281 | Proxy settings | Taken from your system |
| Q282 | Running as root | d7code refuses to start |
| Q264 | What the engine runs on | The runtime inside Electron. Stage 0 tests it |
| Q96 | Helpers an agent starts | Shown under its step with live status |
| Q98 | Memory compaction | Marked in the conversation, with a manual button where supported |
| Q558 | Closing idle agents | Not while something they started is still running |
| Q600 | An agent program hidden inside a project folder | Never run. Only your installed ones |
| Q598 | Tools that change settings per folder (direnv, mise) | Respected, so agents get the right versions |
| Q226 | Environment values per project | Yes, for anything that isn't secret |
| Q541 | Spending with an API key | Optional daily limit that pauses new turns |
| Q630 | Daily spending limit for API keys | Off |

## When something goes wrong

| # | Topic | Rule |
|---|---|---|
| Q93 | Agent crashes | Restart and resume once, then Failed with the log |
| Q94 | Usage limit reached | Show the reset time and offer to wait or hand over. Waiting continues by itself at the reset time. Never switch accounts |
| Q95 | Internet drops | Wait and retry, then ask the user |
| Q387 | Waiting for a usage limit or the internet | Stays Working and shows "Waiting until 18:40" |
| Q347 | The agent lost its own history | Start a new one from d7code's copy |
| Q349 | Killed for using too much memory | Failed, with that reason |
| Q350 | A command waits for a password | Say so and offer to run it in the terminal |
| Q758 | Stuck agents | Same command failing three times marks the session "Going in circles" and suggests stopping |
| Q981 | "Going in circles" | Stays Working with an amber note, and notifies you once |
| Q1353 | An agent crashes twice | Failed, with its last words, Retry and Hand over |
| Q560 | Any Failed session | Always has a Retry button |

## One format for all

| # | Topic | Rule |
|---|---|---|
| Q283 | Parts of a turn | Message, thinking, step, command, file change, question, approval, plan, to-do list, notice, helper agent |
| Q284 | Differences between agents | Each reports what it can do. The interface never checks an agent's name |
| Q285 | Adding a fourth agent | One new package plus recordings, with no interface changes |
| Q286 | Which files changed | Git decides, not the agent's own claim |
| Q927 | What every agent package must do | Start, send, redirect, stop, approve, fork, resume, list, set mode and model, report usage, close |
| Q220 | Unrecognised messages after an update | Shown as a plain step, never a crash |
| Q1376 | A request d7code doesn't know | Refused straight away with a note, so the agent never waits forever |
| Q290 | Antigravity's protocol version | Version 1 now, version 2 once Google ships it |
| Q293 | How we identify ourselves | As "d7code" to every agent |
| Q294 | The agent's own data sharing | Your existing choice stays untouched |
| Q734 | Reading and writing files | The agent does it itself. d7code doesn't sit in between |
| Q735 | Running commands | In the agent, not in your d7code terminal |
| Q736 | Allowance | Shown from the agent's own usage report |

## Modes

The mode is how much an agent may do without asking.

| # | Topic | Rule |
|---|---|---|
| Q14 | Modes | Ask (default), Accept edits, Auto, Plan, Full access |
| Q44 | Full access | Worktrees only, confirmed each time, constant red marker, never the default |
| Q388 | Full access "confirmed each time" | Once per session, and again if you switch back to it |
| Q217 | Changing mode midway | Applies from the next action |
| Q1239 | Setting the mode | Sent with every start, resume and fork. Claude and Codex can both choose a mode that approves by itself when an app says nothing |
| Q1240 | Ask | Claude `default` with d7code's own check. Codex read-only on its strictest setting, with you as the approver. Antigravity `default` |
| Q1241 | Accept edits | Claude `acceptEdits` with d7code's own check. Codex may write in the workspace, on its strictest setting, and d7code accepts the edits for you. Antigravity `accept-edits` |
| Q1243 | Auto | Claude `auto`. Codex with its own automatic reviewer. Antigravity only if it offers one |
| Q1244 | Plan | Claude `plan`. Codex's plan mode, which is still marked experimental. Antigravity `plan` |
| Q1245 | Full access | Claude `bypassPermissions`. Codex without sandbox or questions. Hidden for Antigravity until it offers one |
| Q1246 | An agent switches mode by itself | Shown in the conversation. If the new mode is looser than yours, d7code sets yours again |
| Q1247 | Your own agent settings have a looser default | The mode you see in d7code wins |

## Things agents can send

| # | Topic | Rule |
|---|---|---|
| Q1366 | Codex asks for wider access for a while, such as internet or another folder | Its own card: what it wants, and Allow for this turn, Allow for this session, Don't allow |
| Q1367 | A tool asks you to fill in a form or open a page | A form in the approval card, or the full address with Open. Warns if it asks for a password |
| Q1368 | An agent's own reviewer approves or refuses something in Auto | Shown on the step: "Approved by Codex's reviewer", or "Refused by Codex's reviewer" with its reason |
| Q1369 | The vendor switches the model midway | A grey line with both names, and the reason if there is one |
| Q1370 | A command keeps running after the turn ends | "Done, 1 command still running", with Stop |
| Q1371 | That command finishes and the agent starts again by itself | A new turn labelled "Started by itself", and the session goes back to Working |
| Q1372 | Your own hooks run | One folded line, opened only when a hook fails |
| Q1373 | The agent failed to save part of its own history | A warning, and d7code's copy is used if you go back |
| Q1374 | An agent makes a picture | Shown in the conversation and saved with the session |
| Q1375 | Codex asks an app for sign-in tokens | Always refused, because d7code never handles them |
| Q1377 | Commands of the agent that don't work outside its own window | Hidden from the `/` list, once tests show which ones |
| Q561 | An MCP server needs sign-in | Open the agent's own sign-in page in your browser |

## What you see about agents

| # | Topic | Rule |
|---|---|---|
| Q26 | Usage | Show memory use, plan limits and cost where reported. Costs are labelled as estimates |
| Q427 | Agent's memory | A small ring shows how full it is, with details on click |
| Q799 | What the agent has loaded | Click the memory ring to see its files and instructions |
| Q798 | Instruction files (`AGENTS.md`, `CLAUDE.md`) | View and edit them, and see which agent reads which |
| Q617 | What each agent's vendor does with your code | The comparison page links each vendor's policy, and notes when a free plan may use your data |

## Messages d7code writes to agents

| # | Topic | Rule |
|---|---|---|
| Q291 | Hidden instructions to agents | None. Anything d7code adds is shown in settings |
| Q1248 | Continue after a crash | "Continue where you stopped. The app closed unexpectedly, so check the files first." |
| Q1249 | Commit message | "Write a commit message for these changes in the style of the last 10 commits. Reply with only the message." |
| Q1250 | Pull request | "Write a title and description. Use the template if there is one. Say what changed, why, and how it was tested. Don't claim tests that weren't run." |
| Q1251 | Handover | "Write a handover for another agent: the goal, what's done, what's left, decisions and reasons, problems, and how to check the work. Under 400 words." |
| Q1252 | Review by another agent | "Look for bugs, missing cases and security problems. Give the file, the line, why it matters and a fix. Don't change files. If you find nothing, say so." |
| Q1253 | Project checks failed | "These checks failed. Find the cause and fix it. Don't change or skip the checks to make them pass." |
| Q1254 | Merge conflict | "Resolve these conflicts and keep what both sides intended. If both can't be kept, ask me." |
| Q1255 | Where commit and pull request texts are written | In a temporary copy of the session, so your conversation stays clean |
| Q1256 | Session titles | The first line of your message, cut at 60 characters. No AI, so it's instant and free |
| Q1257 | Changing these messages | All editable under Prompts and presets, each with a reset button |
| Q225 | Drafting commit messages | Only when the commit box is opened |

## Agents working together

| # | Topic | Rule |
|---|---|---|
| Q1458* | Tools from d7code | Each agent gets a few: list sessions, read one, message one, start one, write down an idea, and report that it's finished. [Tested on all three](../research/agents-together.md). Stage 3 |
| Q1459* | Which sessions an agent can reach | Only those in the same project |
| Q1460* | Reading another session | Doesn't ask. The agent gets its goal, state, changed files and messages, but no command output, and keys are hidden |
| Q1461* | Messaging another session | Asks you and shows the text. You can allow it for the whole session |
| Q1462* | How the message arrives | Marked "From Fix login (Codex)", and it looks different from your own messages |
| Q1463* | What it can never do | Approve something, change a mode, or count as your permission. The receiving agent is told it isn't from you |
| Q1464* | The other session is busy | The message waits until its turn ends |
| Q1465* | The answer | Comes back by itself when that turn ends, and starts a new turn in the session that asked |
| Q1466* | Starting a new session | Asks you every time, showing the agent, mode and message. It gets its own worktree and sits under the session that started it |
| Q1467* | Mode of a session started by an agent | Never looser than its parent's, and never Auto or Full access |
| Q1468* | How many | Three running at once per session, and those can't start more |
| Q1469* | Two agents that keep talking | After five messages without you, they stop and ask |
| Q1470* | What you see | A line in both conversations, linking to each other |
| Q1471* | Switching it off | Per project or everywhere. On by default |
| Q1472* | Your agents' settings | Stay untouched. The tools are handed over for that session only |
| Q1473* | Who asks for permission | d7code itself, not the agent. [Codex used the tool without asking](../research/agents-together.md) |
| Q1474* | The `d7code` command run by an agent | Same rules and same limits as the tools |
