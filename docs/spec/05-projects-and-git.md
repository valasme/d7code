# Projects and git

A project is a git repository you added. Each session normally works in its own worktree.

## Projects

| # | Topic | Rule |
|---|---|---|
| Q28 | Folders without git | Not allowed, but offer one-click git setup |
| Q99 | Adding a project | Folder picker, drag in, clone from a URL, or `d7code .` |
| Q100 | Repo with several apps | Choose a starting folder |
| Q103 | Folder moved | Shown as missing, with a Locate button |
| Q104 | Removing a project | Never touches the repo. Offers to clear its worktrees |
| Q609 | Removing a project | Ask whether to keep its sessions in the archive or delete them |
| Q545 | Adding a folder that is itself a worktree | Add its main project instead |
| Q742 | Project you can't write to | Refuse, and say why |
| Q743 | Git says the folder belongs to someone else | Show git's own fix |
| Q876 | Two projects with the same name | Show the parent folder too |
| Q344 | Project's drive disconnected | Pause its sessions |
| Q105 | Disk space | A page with worktree sizes and cleanup |
| Q795 | Old branches and worktrees | One cleanup page for both |
| Q791 | Open workspace in | Your editor, terminal or file manager |
| Q792 | History | A simple list of the branch's commits, no graph |
| Q794 | Missing tools | Check before the first session, such as "This project needs Node 26" |
| Q855 | Project needs a missing tool | Say which. If the project uses mise, offer `mise install` |

## Trust

| # | Topic | Rule |
|---|---|---|
| Q77 | Trusting a project | Asked once per project before any agent starts, listing what would run |

## Shared project settings

| # | Topic | Rule |
|---|---|---|
| Q88 | Shared project settings | `d7code.json` in the repo. It can never loosen safety settings |
| Q210 | What `d7code.json` holds | Setup script, files to copy, run commands, base branch, starting folder. The file in the branch a session starts from counts |
| Q707 | `setup` | The setup script |
| Q708 | `copy` | List of files to copy into new worktrees |
| Q709 | `commands` | Named run buttons, such as `"test": "pnpm test"` |
| Q710 | `baseBranch` | The branch sessions start from |
| Q711 | `folder` | The starting folder in a repo with several apps |
| Q712 | Unknown fields | Ignored, with a note |
| Q1268 | Which `d7code.json` counts, when branches differ | The one in the branch the session starts from. A session can't change its own setup halfway |
| Q211 | `d7code.json` changes | The user is asked to trust it again |
| Q391 | Which setting wins | Yours for that project, yours in general, the shared `d7code.json`, then our defaults |

## Worktrees

| # | Topic | Rule |
|---|---|---|
| Q12 | Parallel work | Many sessions at once, each in its own worktree by default, with an option to use the project folder |
| Q29 | Worktree location | d7code's own data folder, changeable |
| Q30 | Branches | `d7/short-title` from the latest default branch, both changeable |
| Q31 | Worktree setup | A setup script and a list of files to copy, per project. The script needs approval before its first run |
| Q101 | Submodules and large files | Set up automatically in new worktrees |
| Q106 | Working in the project folder | One session at a time, with a warning on the second |
| Q386 | A second session in the project folder | Warn, and start it only if you confirm |
| Q205 | Default branch moves ahead | Show how far behind, with an Update button |
| Q206 | Setup script fails or hangs | On failure, show the log with Run again or Start anyway. After 10 minutes, ask the user |
| Q209 | Large dependency folders | Can be copied instead of reinstalled |
| Q599 | Docker, databases and other shared services | Each workspace gets a unique `D7_WORKSPACE` name to keep them apart, with examples in the docs |
| Q148 | Port clashes | Each workspace gets its own range of ports |
| Q324 | Ports | Ten per workspace, given to your scripts as `D7_PORT` |
| Q80 | Two sessions, same file | Warn as soon as it happens and offer an agent to resolve the conflict |
| Q342 | Worktree deleted outside d7code | Rebuild it from its branch and last restore point |
| Q343 | Branch renamed or deleted outside | Notice and ask |
| Q548 | You switch branches in the project folder while an agent works there | Pause it and ask |

## Restore points

| # | Topic | Rule |
|---|---|---|
| Q138 | Where restore points live | Hidden git data in the project's repo, removed when the session is deleted |
| Q198 | What a restore point covers | Every file git doesn't ignore, including new ones ([ADR 7](../adr/0007-own-restore-points.md)) |
| Q309 | Making a restore point | Never touches your staged files, stash or branches |
| Q310 | Pushing restore points | Never happens |
| Q311 | Untracked files over 50 MB | Skipped, and it says so |
| Q312 | Slow restore points | Over 5 seconds, warn and offer to exclude large folders |
| Q535 | Removing a project leaves hidden restore points in its repo | Offer to remove them too |
| Q536 | `git push --mirror` uploads restore points | Can't be blocked. Warn in the docs, and in d7code if it sees that command |
| Q566 | Stable and nightly used on one project | Separate restore points and branches |

## Git in general

| # | Topic | Rule |
|---|---|---|
| Q308 | Git itself | Your installed `git`, version 2.43 or newer |
| Q313 | Git is busy or locked | Retry for 10 seconds, then explain |
| Q543 | A repo with no commits yet | Offer to make the first commit, so sessions have something to start from |
| Q544 | No remote, so no obvious default branch | Use the branch you're on, and let you change it |
| Q549 | What "session changes" are compared with | The base branch as of the last update, or the session's start when in the project folder |
| Q317 | Binary files | Shown as "binary file changed", with a preview for images |
| Q318 | A file that looks like a key | Warn before committing it |
| Q142 | Force push | Only after confirmation, using git's safer version |
| Q143 | Signing and git hooks | The user's git settings apply, and failures are shown |
| Q244 | Committing to the default branch | Warn first |
| Q611 | No name or email set in git | Say so, and show the two commands |
| Q612 | Signed commits that need a passphrase | Your system's own prompt opens |
| Q554 | Credit lines in commits | Left to each agent's own setting. d7code adds none |

## Committing

| # | Topic | Rule |
|---|---|---|
| Q53 | Commits | The user commits, using a message the agent drafts |
| Q239 | What gets committed | Everything by default, or chosen files and blocks |
| Q240 | An agent commits by itself | Treated like any other command, and shown in the session |
| Q610 | Committing while the agent is still editing | The button waits until it stops |
| Q1298 | While the agent drafts the message | You can already type, and your text is never overwritten |
| Q1299 | A git hook stops the commit | Its output with a "Fix this" button |
| Q1300 | A git hook changes files | "Your hook changed 2 files", and they're added to the commit after you agree |
| Q1301 | After the commit | A line in the conversation, with Undo until it's pushed |
| Q1302 | A small extra change | "Add to last commit", until it's pushed |
| Q789 | Copy as patch | Yes |

## Updating from the base branch

| # | Topic | Rule |
|---|---|---|
| Q314 | Update button | Merge by default, rebase as an option |
| Q1310 | The agent is working | The button waits until it stops |
| Q1311 | Conflicts | The list of files, with "Let Antigravity fix it" or "Cancel the update", which puts everything back |
| Q1312 | Afterwards | A visible line tells the agent that files changed |

## Merging into the main branch

| # | Topic | Rule |
|---|---|---|
| Q315 | Merging locally | One combined commit by default, with the other methods offered |
| Q316 | Merged branches | Offer to delete them |
| Q550 | Merging locally while your project folder has unsaved work | Refuse if it would clash, and explain |
| Q551 | Conflicts during a merge | Solved in the session's worktree first, so your main branch is never left half merged |
| Q1303 | Steps | Update from main in the worktree, run project checks, merge, done |
| Q1304 | Project checks fail | The merge stops, and you can still choose "Merge anyway" |
| Q1305 | You have main open with unsaved work | It merges if nothing clashes. Otherwise it stops and names the files. Tested with git |
| Q1306 | You have another branch open | Main moves forward and your files aren't touched |
| Q1307 | Undo the merge | Until main moves on or is pushed |
| Q1308 | Pushing main | Never by itself. A "Push main" button appears |

## GitHub and pull requests

| # | Topic | Rule |
|---|---|---|
| Q15 | GitHub | Review, commit, push and open pull requests, through the user's git setup and `gh`. No stored tokens |
| Q139 | Creating a pull request | Drafted title and description, draft option, choice of target |
| Q141 | Merging | From d7code, following the repo's rules |
| Q145 | GitHub issues | A session can start from one |
| Q241 | Pull request comments | The user picks which ones the agent sees. It never replies by itself |
| Q242 | Failing checks | Fixed only when the user clicks |
| Q243 | `gh` not installed | Commit and push still work. The pull request opens in the browser |
| Q245 | Refreshing pull request status | Every minute while on screen, and every 2 minutes in the background while GitHub checks are running |
| Q552 | No permission to push | Offer to push to your own fork |
| Q553 | Pull request templates | Filled in when the repo has one |
| Q605 | A new message after the pull request was merged | Say so, and offer a fresh branch |
| Q806 | GitHub checks finish | Notify you |
| Q853 | No `gh` | Only mentioned when you first open a pull request |
| Q1313 | Uncommitted work when you press Create | Commit first, in the same screen |
| Q1314 | Not signed in to GitHub | A "Sign in" button opens `gh auth login` in the terminal |
| Q1315 | Someone else pushes to the branch | "2 new commits on GitHub", with a Get button |
| Q1316 | Closed without merging | The session says so, and nothing is deleted |
