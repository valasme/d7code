# d7code

A free, open-source Linux desktop app for running, supervising and reviewing coding agents that are already installed on the user's computer.

## Language

**Agent**:
One of the coding products d7code runs: Claude, Codex or Antigravity.
_Avoid_: Provider, model, bot, assistant, Gemini (for Antigravity)

**Project**:
A git repository the user has added to d7code.
_Avoid_: Repo, folder, workspace

**Session**:
One conversation with one agent in one project.
_Avoid_: Thread, chat, task, conversation

**Workspace**:
The place a session works in: either its own worktree or the project folder itself.
_Avoid_: Environment, sandbox, checkout

**Mode**:
How much a session's agent may do without asking: Ask, Accept edits, Auto, Plan or Full access.
_Avoid_: Permission level, policy, YOLO

**Inbox**:
The single list of sessions, across all projects, that are waiting for the user. The interface calls it "Needs you".
_Avoid_: Notifications, queue

**Restore point**:
A verified record of captured work, exclusions and any available conversation boundary before a turn. A files-only point does not promise exact conversation recovery.
_Avoid_: Checkpoint, snapshot, backup

**Fork**:
A new session that starts from an earlier message of an existing one.
_Avoid_: Branch (that is a git branch), clone

**Handover**:
Passing a session's work to a different agent, with a summary the user can edit.
_Avoid_: Transfer, delegation

**Turn**:
One run from a confirmed trigger until the agent finishes or is interrupted. A redirect can add an input without starting another turn.
_Avoid_: Round, step, exchange

**Engine**:
The part of d7code that runs in the background and owns agents, terminals and saved data. Windows only show what it holds.
_Avoid_: Server, daemon, backend

**Project check**:
A command the user chooses to test a specific set of changes. Required checks block integration unless passed. Advisory failures need review. Done only means a turn ended.
_Avoid_: Finish check, test run, check (alone, because GitHub has checks too)

**Terminal-only session**:
A session whose agent runs in its own program inside a d7code terminal, so approvals happen there and not in d7code.
_Avoid_: Terminal mode, terminal session (that is one started outside d7code)

**Preset**:
A named set of agent, model, mode and extra instructions for starting sessions.
_Avoid_: Profile, persona, template

**Idea**:
A short note in a project about work to do later, which can be turned into a session.
_Avoid_: Task, to-do, ticket

**Settled**:
A session whose work the user considers over. Everything is kept, and a new message brings it back.
_Avoid_: Finished, closed, done (Done only means that the agent's turn ended)

**Workspace lease**:
The exclusive right of one session to change a particular workspace. A second view does not create a second writer.

**Grant**:
Permission for an exact action in a defined scope. It does not mean the action ran.

**Interrupted**:
A reason a session needs attention. The last operation may have taken effect even when its reply is missing.

**Project memory** (proposed):
A private set of reviewed lessons reusable in a project. It does not replace vendor conversation history or confer permission.

**Lesson** (proposed):
A short, user-approved fact, preference or correction with a source, scope and review date. A suggestion is not a lesson until accepted.
