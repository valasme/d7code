# Skills, MCP servers and scripts

Ways to give agents more abilities.

## Skills

| # | Topic | Rule |
|---|---|---|
| Q844 | Skills from skills.sh | Stage 3. Search and inspect explicitly. Treat installs, plugins, scripts and MCP as executable dependencies, never trust by popularity |
| Q858 | Finding skills | Search skills.sh, or paste a GitHub link or a folder |
| Q859 | Needs Node on your computer? | Use a packaged, pinned tool only after verifying runtime compatibility and traffic. No fetching executable packages during a search |
| Q860 | Before installing | Show source, immutable revision, target scope, manifest, contents and executable files. Counts are informational only |
| Q861 | Skills that contain programs | Clearly marked, because agents can run them |
| Q862 | Installs for | This project by default. Prepare a reviewed branch and commit. Show actual shared paths and affected agents. Global installation requires separate explicit consent |
| Q863 | Exact version | Pin the exact reviewed revision and content digest. Verify on install. Show the full diff on update and stop on local edits |
| Q864 | Turning one off | Only for owned, reversible installations. Otherwise show instructions for the actual owner |
| Q865 | Your own skills | Create one from a template and edit it in d7code |
| Q866 | In a session | Show skills the agent reports and label detected files separately. Do not infer use from presence |
| Q867 | Usage reporting by the skills tool | Disable telemetry and unsolicited audit requests and verify outbound traffic. If unsupported, disable the integration |
| Q868 | Agent plugins (Claude, Codex, Antigravity) | Shown in a list. Installed with the agent's own commands |
| Q1332 | Steps | Search, open, read the files, choose where, install |
| Q1333 | Skills already installed another way | List external links and shared installations as externally owned. Do not modify without a reviewed transfer of ownership |
| Q1334 | Sessions already running | Recheck ownership, trust and reviewed revision on next start. No activation by an implicit wake |
| Q1335 | You changed a skill yourself | An update shows both versions and asks which to keep |
| Q1336 | Switching one off | Move only d7code-owned files after an ownership and link check. Preserve external installations and shared dependencies |
| Q1337 | Two skills with the same name | You rename one while installing |
| Q1338 | Removing | Preview exact owned paths, preserve local modifications and support verified Undo. Never recursively remove an external link target |
| Q1085 | A skill in the list | Name, source, which agents have it, on or off, "Update" when there is one |
| Q1086 | Warning before installing a skill | "Agents follow skills, and some contain programs. Read the files first. d7code can't tell you if a skill is safe." |

## MCP servers

| # | Topic | Rule |
|---|---|---|
| Q845 | MCP servers for all agents | One preview per agent, transport, destination and scope. Unsupported rows stay disabled. No cross-agent all-or-nothing guarantee |
| Q984 | Keys for MCP servers | Store environment variable names only. Validate support per adapter. Never copy literal keys or duplicate another app’s credentials |
| Q1087 | Adding an MCP server | Preview command or endpoint, named variables, recipients, scope and side effects. Default to this project using a reviewed branch. Wider scope needs separate consent |
| Q1088 | "Test" button for an MCP server | Testing is execution. Confirm exact program, inputs and network destination first. Use a bounded isolated instance, list tools and stop it. No automatic test on open or import |
| Q1089 | Changes to an agent's own settings file | Preview redacted diff, recheck file identity and revision, then atomically replace one supported file at a time. Preserve comments, mode and ownership. Decline unsafe secret-bearing rewrites. Report partial success and roll back only unchanged owned targets |
| Q1339 | Servers your agents already have | List inertly. Recreate only supported, nonsecret fields after per-target review, not raw configuration |
| Q1340 | The key's variable isn't set | Says which name is missing and how to set it, with "Check again" |
| Q1341 | A server won't start | Red mark, its error, and a note in the sessions that use it |

## Your own scripts

| # | Topic | Rule |
|---|---|---|
| Q805 | Your own scripts on events | Disabled by default. User-owned local actions only, under Q973. No unreviewed event scripts or unattended privilege changes |
