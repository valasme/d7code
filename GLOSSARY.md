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
A saved state of a session's files and conversation, made before each turn.
_Avoid_: Checkpoint, snapshot, backup

**Fork**:
A new session that starts from an earlier message of an existing one.
_Avoid_: Branch (that is a git branch), clone

**Handover**:
Passing a session's work to a different agent, with a summary the user can edit.
_Avoid_: Transfer, delegation

**Turn**:
One user message plus everything the agent does until it stops.
_Avoid_: Round, step, exchange

**Engine**:
The part of d7code that runs in the background and owns agents, terminals and saved data. Windows only show what it holds.
_Avoid_: Server, daemon, backend

**Project check**:
A command the user has chosen that must pass before a session's work counts as finished.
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
