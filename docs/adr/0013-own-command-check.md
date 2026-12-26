# d7code judges every command itself

d7code sees every command and file change before it happens, judges it by its own lists, and answers the harmless ones for the user. It doesn't rely on what an agent considers risky. [We tested this](../research/approvals.md): in Accept edits mode, Claude deleted a folder with `rm -rf` without asking, and Codex ran `git reset --hard`, `git clean` and `find -delete` without asking.

Claude gets a check that runs before every command. Codex runs on its strictest setting. Antigravity already asks about everything.

## Considered Options

- **Trust each agent's own modes**: less work, but the same mode would then protect the user differently in each agent, and any update could change it.

## Consequences

- Our lists are part of what keeps users safe, so every risky command on them is tested on every agent.
- In Auto and Full access the agents decide more by themselves, and d7code can only step in where they let it.
