# Skills, MCP servers and scripts

Ways to give agents more abilities.

## Skills

| # | Topic | Rule |
|---|---|---|
| Q844 | Skills from skills.sh | Search, read, install, update and remove skills inside d7code. Every file is shown before installing, and d7code never claims a skill is safe. Stage 3 |
| Q858 | Finding skills | Search skills.sh, or paste a GitHub link or a folder |
| Q859 | Needs Node on your computer? | No. d7code runs the skills tool with its own built-in Node |
| Q860 | Before installing | See the source, every file and the number of installs |
| Q861 | Skills that contain programs | Clearly marked, because agents can run them |
| Q862 | Installs for | All projects by default. For this project only, d7code adds the files on a new branch, which you review and commit, because new worktrees only see committed files. Codex and Antigravity share one tick box because they read the same folder. Claude has its own |
| Q863 | Exact version | Remembered, and an update shows what changed first |
| Q864 | Turning one off | A switch, without deleting it |
| Q865 | Your own skills | Create one from a template and edit it in d7code |
| Q866 | In a session | `/` lists them, and the conversation shows when an agent uses one |
| Q867 | Usage reporting by the skills tool | Turned off |
| Q868 | Agent plugins (Claude, Codex, Antigravity) | Shown in a list. Installed with the agent's own commands |
| Q1332 | Steps | Search, open, read the files, choose where, install |
| Q1333 | Skills already installed another way | Listed too, because d7code uses the same files as the `skills` tool |
| Q1334 | Sessions already running | Use the new skill after "Restart agent", or when they next wake up |
| Q1335 | You changed a skill yourself | An update shows both versions and asks which to keep |
| Q1336 | Switching one off | d7code moves it to its own folder and back. Only for skills in "All projects" |
| Q1337 | Two skills with the same name | You rename one while installing |
| Q1338 | Removing | Shows the files first, and can be undone |
| Q1085 | A skill in the list | Name, source, which agents have it, on or off, "Update" when there is one |
| Q1086 | Warning before installing a skill | "Agents follow skills, and some contain programs. Read the files first. d7code can't tell you if a skill is safe." |

## MCP servers

| # | Topic | Rule |
|---|---|---|
| Q845 | MCP servers for all agents | Added in one form, set up for every agent ticked, with each settings change shown before it is saved. Stage 4 |
| Q984 | Keys for MCP servers | You enter the name of an environment variable, never the key itself |
| Q1087 | Adding an MCP server | Name, command or address, variable names, agents, project or everywhere. "This project" goes through a new branch that you review and commit |
| Q1088 | "Test" button for an MCP server | Starts it once and lists its tools |
| Q1089 | Changes to an agent's own settings file | Shown before saving, and the old file is kept as a backup |
| Q1339 | Servers your agents already have | Listed from the start, with "Copy to other agents" |
| Q1340 | The key's variable isn't set | Says which name is missing and how to set it, with "Check again" |
| Q1341 | A server won't start | Red mark, its error, and a note in the sessions that use it |

## Your own scripts

| # | Topic | Rule |
|---|---|---|
| Q805 | Your own scripts on events | Run a command when a session needs you, finishes or fails |
