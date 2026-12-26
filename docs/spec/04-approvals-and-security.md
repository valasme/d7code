# Approvals, security and privacy

Enforce workspace limits outside the agent. Ask before covered actions, block requests that cannot be made safely, and explain any remaining limits.

## Asking

| # | Topic | Rule |
|---|---|---|
| Q43 | Remembering approvals | Once by default. Offer session or project scope only for verified, repeatable low-risk actions. Never transfer grants across sessions unless explicitly saved for that project |
| Q125 | Accidental approval | A request never takes the keyboard while the user types |
| Q126 | Saying no | With an optional note on what to do instead |
| Q128 | Waiting requests | No arbitrary timeout while the exact request is live. Withdraw on cancellation, context or policy change, disconnect, stop, archive or restart. Keep the receipt, never a clickable stale card |
| Q129 | Saved approvals | Show scope, recipient, version, use and expiry. Revoke immediately for future use, invalidate dependent pending decisions, explain already submitted effects |
| Q130 | Record | Record attempted, blocked, approved, refused, executed and unknown separately. Name the human, vendor or policy when known. Sanitize before persistence |
| Q212 | Remembered grant | Match canonical tool identity, reviewed version, arguments, working directory, project and target identity, effective policy and relevant configuration. No wildcard grants, mutable runners, nested shells or scripts. A change or uncertainty requires a fresh prompt |
| Q213 | Joined commands (`a && b`) | Review the entire expression, not individual approved fragments. Never save a compound grant. Refuse if it cannot be represented safely |
| Q214 | Several requests at once | Oldest first, with no "allow all" |
| Q215 | Writing outside the workspace | Outside writes require explicit scoped access or are blocked. No blanket shared-cache exception. Full access still cannot leave the declared worker boundary |
| Q216 | Protected paths and secrets | Do not expose credentials to workers. For eligible noncredential protected files require explicit per-action consent. Block when enforcement is unavailable |
| Q218 | The agent's own permission rules | Existing vendor restrictions apply. Never silently alter them or assume a callback will run before a previously allowed action |
| Q219 | Approving by keyboard | Ctrl+J opens the request. A and D act only on an explicitly focused live decision with no text composition. Ignore held keys and move focus away after resolution |
| Q389 | The A key on risky commands | A opens a separate confirmation with consequences. Ignore key repeat. Require deliberate activation of a different, labeled control; default focus is Cancel |
| Q524 | An agent runs the `d7code` command | All ordinary CLI clients may prepare low-privilege drafts, not start privileged work, bypass consent or impersonate a window. See Q692 |
| Q540 | A helper agent asks for approval | Shown in its session, with the helper's name |
| Q527 | A trusted project later gains new hooks or MCP servers | Renew trust on any change to executable configuration, hooks, plugins, servers, tools or material permissions. Pause dependent actions until reviewed |
| Q528 | `d7code.json` asks to copy files from outside the project | Refused |
| Q529 | Pattern matching | No automatic command patterns. A familiar command name or saved string alone cannot authorize an action |
| Q530 | Risky commands in Auto mode | In Auto, require a human for protected actions and the high-risk list or block them. No Auto if that cannot be enforced |
| Q1238 | Our rules and the agent's own rules disagree | A denial wins. A required question must be intercepted before effect or the action blocked. Unknown enforcement disables the feature |
| Q1237 | Adding to the lists | You can add risky commands and secret files. You can't remove ours |

## Exact lists

| # | Topic | Rule |
|---|---|---|
| Q127 | Risky commands | Risk indicators, not a complete safety test. Always explicit once-only confirmation or enforced refusal in supervised modes. No permanent allow |
| Q131 | Keys and passwords | Minimize and mask before logs, indexing and export. Q1232 is a minimum, not guaranteed detection |
| Q1219 | Candidates for silent reads | Only verified read-only operations on ordinary in-scope files under Q1220. Use an inert reader when possible. Git commands and command names alone are not exemptions |
| Q1220 | Only when | Require a known implementation, option semantics, canonical nonsecret targets, no indirect execution, mutation or disclosure. Otherwise ask or block. No arbitrary commands before trust |
| Q1221 | Risky: deleting | `rm -r`, `git clean`, `find -delete`, `dd`, `mkfs`, `truncate` |
| Q1222 | Risky: losing git work | `git push --force`, `git push --mirror`, `git reset --hard`, `git checkout -- .`, deleting branches |
| Q1223 | Risky: more power | `sudo`, `su`, `doas`, `pkexec`, `chmod -R`, `chown -R` |
| Q1224 | Risky: running things from the internet | `curl` or `wget` piped into a shell, `npx` and `uvx` with a package the project doesn't list |
| Q1225 | Risky: reaching others | Publishing packages, `terraform destroy`, `kubectl delete`, dropping databases, `gh` commands that delete or merge |
| Q1226 | Commands inside other commands (`bash -c`, `env`, `xargs`, `time`) | Treat nested commands as code. No remembered grants. Refuse unknown or ambiguous operations rather than guessing at their effect |
| Q1227 | A script file, such as `sh build.sh` | Show the current script, interpreter, sources and changed inputs. Require explicit consent per run for mutable code, even under a familiar name |
| Q1228 | Protected inputs | Environment files including examples until reviewed, private keys, credentials, auth stores, sensitive configuration and user additions. Apply to real paths, indirect reads and attachments too |
| Q1229 | Protected changes | Git metadata and hooks, workflows, tool definitions, instructions, package scripts, environment loaders, `d7code.json` and other executable settings. Ask or block under Q526 |
| Q1230 | `package.json` | Treat scripts and dependency changes in package manifests and lockfiles as executable inputs. Invalidate grants and show differences before running anything dependent on them |
| Q1231 | Private scratch | Only an isolated, bounded, per-session scratch directory is implicit. No blanket write permission to `/tmp` or shared caches. Recheck real paths at use |
| Q1232 | Hidden in exports and logs | Known key formats, private key blocks, and values named KEY, TOKEN, SECRET or PASSWORD |
| Q1233 | Reading files outside the workspace | Restrict outside reads to the exact approved resource, duration and destination. No recursive access to secrets. Block if bounds cannot be enforced |
| Q1234 | Searching the web | Preview destination and query disclosure before web search. Never send private code implicitly. Require consent for external content |
| Q1235 | Opening a web page | Confirm actual address and origin, recheck redirects, and never transfer local data or authentication automatically |
| Q1236 | Tools from MCP servers | Require exact server identity, tool, reviewed argument scope and destination. No durable grant for mutable or side-effecting operations |
| Q526 | An agent edits files that run things or change rules (git hooks, agent settings, `d7code.json`, build pipelines) | Require a fresh diff and human decision or block protected changes. Full access may waive workspace prompts only inside its stated limits; it never changes d7code policy |

## How the lists reach each agent

Why d7code does this itself: [ADR 13](../adr/0013-own-command-check.md). What was tested: [research](../research/approvals.md).

| # | Topic | Rule |
|---|---|---|
| Q1510 | Claude | Test a pre-tool decision hook alongside loaded settings. Verify edits, reads, commands, helpers and actual file effects. Never infer complete coverage from a single refusal |
| Q1511 | Codex | Use an explicitly supported configuration and user reviewer in supervised modes. Neither the old `untrusted` wire value nor `on-request` alone proves interception. Test exceptions, reject silent substitution and withhold unsupported modes |
| Q1512 | Harmless commands | Auto-answer only Q1220 cases received before action. Never count absent callbacks as approval, refusal or execution |
| Q1513 | Who applies our lists | One engine policy for surfaced actions, backed by independently enforced isolation. Publish a capability table per tested build, profile and mode |
| Q1514 | Making sure it stays that way | Exercise every risk class and safe controls on each agent and offered mode. Verify denial, resulting files and receipts under existing grants, native edits, nested tools, relaunches and version changes. See [gate A](stage-zero.md) |

## Security

| # | Topic | Rule |
|---|---|---|
| Q351 | Threat list | Use the threat model below at stage 0. Review it with every new authority, transport or distribution format |
| Q352 | Web or repo text that tricks an agent | Treat text, links, files and tool results as data. They cannot grant rights. Combine isolation, user consent and independent enforcement, not warnings alone |
| Q353 | Other programs on your computer | Separate users with OS permissions. Same-user programs are not trusted approvers. State the limits against local compromise, root and someone controlling the desktop |
| Q354 | Hidden characters in a command | Made visible in the approval |
| Q355 | Long commands | Show exact live action and full scope. Wrap visibly. Refuse an over-limit or unrepresentable action rather than approving truncated content |
| Q356 | Terminal tricks in agent output | Disallow control of clipboard, files, links and window state by output. Use inert rendering and allow only terminal display controls in bounded PTYs |
| Q357 | Links | Validate canonical URL and scheme, show full address and require explicit opening in the external browser. HTTPS for sign-in. Local paths use Q123, app links Q174. No automatic navigation |
| Q358 | Tampered updates | Verify signature, trusted publisher, channel, build sequence, immutable digest and repository metadata before staging. Reject unknown, revoked, stale or mismatched data |
| Q359 | Packages that run code when installed | Blocked unless approved |
| Q360 | Electron security fixes | Triage immediately and target a verified fix within seven days. Block affected distribution until safe. Urgent fixes bypass weekly waits, never safety or owner release decisions |
| Q361 | Security reports | Acknowledged within 7 days |
| Q523 | Worker isolation | Before real work separate agent processes and descendants from approval channels, private app data, other workspaces and host control services. Enforce outside the agent. If unverified, limit to inspection and isolated synthetic tests |
| Q1428 | Approval authority | Only a trusted UI host using a private, non-inherited, session-bound connection can request a decision. OS peer identity is an extra check, never proof of a click. Confirm sensitive operations on a protected surface |
| Q525 | An agent edits d7code's settings file | Only trusted interactive changes can loosen settings. External edits may tighten limits; unconfirmed changes cannot restore grants or relax restrictions |
| Q531 | Diagrams drawn from agent text | Offline isolated frame, no app bridge, script supplied by content or outside requests. Bound nodes, rendering time and memory. Fall back to inert source |
| Q117 | Web content in replies | No remote resources, raw active markup or untrusted navigation. Apply equally to Markdown, SVG, math, previews, links and exported content |
| Q289 | Reading `.env` with Claude | Apply Q216 to native reads, search, tools and helper processes. Test the hook and filesystem enforcement independently |
| Q973 | Your own scripts on events, when they are new or changed | Off by default. Local, reviewed scripts only under Q212 and Q1227, bounded input, no secrets or approval rights, no automatic recursive triggers |

## Privacy

| # | Topic | Rule |
|---|---|---|
| Q64 | Data | Local history until deleted. Crash collection off by default; explicitly collected reports remain local. Markdown export uses the same preview rules as sharing |
| Q170 | What d7code contacts itself | Disclose updates, explicit fetches, GitHub polling, installs, skill search, downloads and linked pages. Separate d7code traffic from the agent’s own provider calls. No hidden telemetry, search service or memory endpoint |
| Q171 | Logs | Seven days, local, bounded and redacted. No raw conversation, arguments, environment or login transcripts. Never write credential flows to disk |
| Q172 | Sharing diagnostics | Only allowlisted fields. Redact local paths, names and identifiers. Show actual final payload. Copy or submit only after explicit action |
| Q300 | Encryption | Use private user directories and owner-only files. No app-level encryption promise. Explain same-user, device, sync and backup exposure |
| Q301 | Secrets | No intentional credential store. Drafts, user content and vendor output may contain secrets. Apply Q1232 before persistence, and Q1400 on removal |
| Q578 | Privacy statement | Publish trigger, destination, submitted data, retention and opt-out per connection. No analytics. Explain network metadata, vendor policies and backup exposure |
| Q618 | Checking for updates | Optional update request to the selected source. Explain network metadata under Q170. Never include project, account or device identifiers |
| Q1160 | Slow moments on your computer | Written to the local log with what caused them, never sent anywhere |
| Q878 | You paste a password or key into a message | Detect likely sensitive text before saving the draft or sending. Block likely credentials from memory, warn and offer removal. Never imply all secrets can be detected |

## Threat model and approval lifecycle

This is a design requirement, not a claim about a running implementation. Assume trusted OS, user and signed app. A compromised desktop, root or provider is outside the assurance. Same-user file permissions alone do not isolate a worker. Do not promise to undo external effects.

| Source | Protected resource | Required control and failure behavior |
|---|---|---|
| Folder, PR or shared settings | User files, executable selection and environment | Inspect inertly before trust. Pin revision, resolve targets again before use, never let imported settings grant rights |
| Agent, helper, terminal, MCP or child | Other workspaces, credentials, control connection and decisions | Per-job restricted scope and non-inherited handles. Deny unapproved targets. If enforcement or termination is uncertain, stop dispatch and preserve work |
| Renderer, remote content, link or CLI | UI authority and external disclosure | Sandboxed, isolated renderer, no Node access, local app origin, restrictive content policy, validated sender and narrow typed operations. Untrusted frames cannot invoke privileged actions |
| Backup, export, diagnostics, memory or import | Private history, deleted material and trust | Redact before copying, verify destination and ownership, exclude authority, restore into isolation and honor deletion receipts |
| Update, installer or release job | Executables and signing identity | Independent verification, limited elevation, isolated signing, rollback record and explicit owner control |

The engine creates one pending receipt keyed by engine generation, workspace, session, turn, vendor request, actor, target revision and exact action. Render the same receipt in all views with command or diff, folder, destination, effect and grant scope. Recheck at decision time. Commit one transition from pending to denied, withdrawn or authorized, with a durable intent before any dispatch. A second response returns the recorded outcome. A changed request needs a new ID and a new gesture. If execution or delivery is uncertain, reconcile rather than retry. A grant is not evidence the action ran. A decision card disappearing never means yes.

### Network disclosures

| Trigger | Recipient and data | Control |
|---|---|---|
| Update check | GitHub or system repository sees the request and network address | Disable app checks; system updater is independent |
| Agent submission, optional draft or tool | Named provider or tool gets only reviewed inputs plus its disclosed vendor context | Review scope first, disable extra calls, use offline inspection instead |
| Git fetch, PR, checks or issue | Selected host receives project identifiers and the chosen operation | Explicit connection, optional refresh, backoff and offline state |
| Skill discovery, install, docs or model download | Named registry, host or website receives query or requested asset and network metadata | Only on that action. Disable usage reports and unrelated requests |
| Share, diagnostic or memory | No automatic upload. Recipient sees only what the user deliberately sends | Local preview, remove or cancel. Explain copies already held elsewhere |
