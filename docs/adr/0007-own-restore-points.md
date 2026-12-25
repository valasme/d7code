# d7code makes its own restore points

Before every turn, d7code saves the workspace's files as hidden git data in the project's repository. Claude has a similar feature of its own, but relying on each agent's version would give users three different kinds of undo. Ours works the same for every agent and also covers files changed by commands and by the user.

## Consequences

- Going back can't undo effects outside the files, such as database or online changes. The app has to say so.
- Files that git ignores aren't covered.
