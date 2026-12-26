# Approvals, security and privacy

Approvals are the main defence. They can't stop everything, and d7code says so.

## Asking

| # | Topic | Rule |
|---|---|---|
| Q43 | Remembering approvals | Once, this session, or this project. Never everywhere |
| Q125 | Accidental approval | A request never takes the keyboard while the user types |
| Q126 | Saying no | With an optional note on what to do instead |
| Q128 | Waiting requests | Never expire |
| Q129 | Saved approvals | A settings page to see and remove them |
| Q130 | Record | Each session lists commands run and who allowed them |
| Q212 | What "allow in this project" matches | That exact command. Can be widened to a pattern like `pnpm test *` |
| Q213 | Joined commands (`a && b`) | Every part must be allowed |
| Q214 | Several requests at once | Oldest first, with no "allow all" |
| Q215 | Writing outside the workspace | Always asks, except in Full access |
| Q216 | Reading secrets such as `.env` | Asks, wherever the agent lets us step in |
| Q218 | The agent's own permission rules | Still apply. d7code never edits them |
| Q219 | Approving by keyboard | Ctrl+J selects the next waiting request, then A or D |
| Q389 | The A key on risky commands | Needs a second press |
| Q524 | An agent runs the `d7code` command | It can't start sessions in Auto or Full access |
| Q540 | A helper agent asks for approval | Shown in its session, with the helper's name |
| Q527 | A trusted project later gains new hooks or MCP servers | Ask for trust again, showing what's new |
| Q528 | `d7code.json` asks to copy files from outside the project | Refused |
| Q529 | A pattern like `pnpm test *` hides a second command | Patterns never match commands containing `$( )`, redirects or line breaks |
| Q530 | Risky commands in Auto mode | Still ask, wherever the agent lets us step in |
| Q1238 | Our rules and the agent's own rules disagree | The stricter one wins |
| Q1237 | Adding to the lists | You can add risky commands and secret files. You can't remove ours |

## Exact lists

| # | Topic | Rule |
|---|---|---|
| Q127 | Risky commands | Highlighted, with no "always allow". Exact list in Q1221 to Q1225 |
| Q131 | Keys and passwords | Masked in exports and logs. Exact list in Q1232 |
| Q1219 | Never ask | `ls`, `pwd`, `cat`, `head`, `tail`, `wc`, `which`, `rg`, `grep`, `git status`, `git log`, `git diff`, `git show` |
| Q1220 | Only when | The files are inside the workspace, aren't secret, nothing is written, and every option is one we know. Otherwise it asks |
| Q1221 | Risky: deleting | `rm -r`, `git clean`, `find -delete`, `dd`, `mkfs`, `truncate` |
| Q1222 | Risky: losing git work | `git push --force`, `git push --mirror`, `git reset --hard`, `git checkout -- .`, deleting branches |
| Q1223 | Risky: more power | `sudo`, `su`, `doas`, `pkexec`, `chmod -R`, `chown -R` |
| Q1224 | Risky: running things from the internet | `curl` or `wget` piped into a shell, `npx` and `uvx` with a package the project doesn't list |
| Q1225 | Risky: reaching others | Publishing packages, `terraform destroy`, `kubectl delete`, dropping databases, `gh` commands that delete or merge |
| Q1226 | Commands inside other commands (`bash -c`, `env`, `xargs`, `time`) | The inner command is judged. If it can't be read, it asks |
| Q1227 | A script file, such as `sh build.sh` | Asks, with a link to open the script. Marked when the agent changed it in this session |
| Q1228 | Secret files | `.env` files except examples, private keys, `.npmrc`, `.netrc`, `.pypirc`, `~/.ssh`, `~/.gnupg`, `~/.aws`, `~/.config/gh`, and the agents' own sign-in files |
| Q1229 | Files that always ask before a change | `.git/`, git hooks, `.github/workflows/`, `.gitlab-ci.yml`, `.claude/`, `.codex/`, `.agents/`, `AGENTS.md`, `CLAUDE.md`, `.mcp.json`, `.envrc`, `mise.toml`, `d7code.json` |
| Q1230 | `package.json` | Not on that list, because agents change it all the time. An approval to run a script the agent changed says so |
| Q1231 | Temporary places that don't ask | `/tmp`, and the caches of npm, pnpm, yarn, pip, uv, cargo and go |
| Q1232 | Hidden in exports and logs | Known key formats, private key blocks, and values named KEY, TOKEN, SECRET or PASSWORD |
| Q1233 | Reading files outside the workspace | Asks once per folder, wherever the agent lets us step in |
| Q1234 | Searching the web | Doesn't ask |
| Q1235 | Opening a web page | Asks the first time for each site |
| Q1236 | Tools from MCP servers | Ask, until you allow that tool for the session or the project |
| Q526 | An agent edits files that run things or change rules (git hooks, agent settings, `d7code.json`, build pipelines) | Always asks, in every mode except Full access |

## How the lists reach each agent

Why d7code does this itself: [ADR 13](../adr/0013-own-command-check.md). What was tested: [research](../research/approvals.md).

| # | Topic | Rule |
|---|---|---|
| Q1510 | Claude | In Accept edits it deleted a folder with `rm -rf` without asking. d7code puts its own check in front of every command, and then it asks |
| Q1511 | Codex | In Accept edits it ran `git reset --hard`, `git clean` and `find -delete` without asking. In Ask and Accept edits, d7code uses its strictest setting, and then it asks about all three |
| Q1512 | Harmless commands | Codex on that setting and Antigravity also ask about these. d7code answers them itself, using our lists, so you only see the ones that matter |
| Q1513 | Who applies our lists | d7code, in one place, the same way for all three agents |
| Q1514 | Making sure it stays that way | Automatic tests try every risky command on every agent, in Ask and in Accept edits |

## Security

| # | Topic | Rule |
|---|---|---|
| Q351 | Threat list | Written into the repo before stage 2 |
| Q352 | Web or repo text that tricks an agent | Can't be fully prevented. Approvals are the defence, with a warning in Auto and Full access |
| Q353 | Other programs on your computer | Yours are trusted. Other users' are locked out |
| Q354 | Hidden characters in a command | Made visible in the approval |
| Q355 | Long commands | Never shortened in an approval |
| Q356 | Terminal tricks in agent output | Removed before showing |
| Q357 | Links | Only web links open, with the full address shown first |
| Q358 | Tampered updates | Signature checked before installing |
| Q359 | Packages that run code when installed | Blocked unless approved |
| Q360 | Electron security fixes | Released within a week |
| Q361 | Security reports | Acknowledged within 7 days |
| Q523 | An agent talks to the engine and approves itself, since it runs as you | Only windows opened by d7code can approve, and anything started by an agent is refused. Full protection needs the stage 5 sandbox, and the docs say so |
| Q1428 | How the engine knows a window is real | A small helper asks Linux which program is connecting. Anything started by an agent can't approve |
| Q525 | An agent edits d7code's settings file | Safety settings can only be loosened inside the app |
| Q531 | Diagrams drawn from agent text | Drawn in an isolated frame |
| Q117 | Web content in replies | Remote images never load by themselves. HTML shows as code |
| Q289 | Reading `.env` with Claude | d7code adds its own check, because Claude doesn't ask before reading project files |
| Q973 | Your own scripts on events, when they are new or changed | A new or changed script runs only after you confirm it in the app |

## Privacy

| # | Topic | Rule |
|---|---|---|
| Q64 | Data | Crash reports stay local. History is kept until deleted, with Markdown export |
| Q170 | What d7code contacts itself | The update check, which can be turned off. skills.sh only while the Skills page is in use, and the voice model only when it is downloaded |
| Q171 | Logs | Kept 7 days, without conversation content |
| Q172 | Sharing diagnostics | Private details removed, with a preview first |
| Q300 | Encryption | None of our own. Files are readable only by you |
| Q301 | Secrets | d7code stores none |
| Q578 | Privacy statement | One page: d7code collects nothing |
| Q618 | Checking for updates | Goes to GitHub, and sends nothing but the request itself |
| Q1160 | Slow moments on your computer | Written to the local log with what caused them, never sent anywhere |
| Q878 | You paste a password or key into a message | Warn before sending |
