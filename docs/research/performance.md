# Performance: what we measured

> Historical experiment, not current policy or a support guarantee. The [current spec](../spec/README.md) and [test requirements](../spec/stage-zero.md) take precedence.

Measured 25 and 26 December 2026 on a 4-core 2.1 GHz cloud machine with 16 GB of memory, a fast disk and no graphics card. Test data was generated. The AI was our own fake server on the same machine, so agent times leave out the AI's thinking time. Numbers on a real laptop will differ, so they guide decisions and don't replace the stage 0 tests.

The scripts are on the archived [`archive/prototype/performance`](https://github.com/valasme/d7code/tree/659e3e6527716885e029327da97817231b682652) tag.

## Agents

| | Claude 2.1.358 | Codex 0.180.0 | Antigravity 1.6.4 |
|---|---|---|---|
| First reply from a new process | 0.38 s | 0.56 s | 0.83 s |
| Next reply from the same process | 0.02 s | 0.06 s | 0.05 s |
| First reply after resuming a saved session in a new process | 0.16 s | 0.22 s | 0.40 s |
| Memory when idle, one session | 126 MB | 133 MB | 260 MB |
| Memory when idle, five sessions in one process | not tested | 140 MB | 292 MB |

These are short sessions in an empty project with no MCP servers. Long sessions and MCP servers will be slower and larger.

## Git

| Files in the project | 5,000 | 50,000 | 500,000 |
|---|---|---|---|
| Restore point, private file list kept between turns | 0.04 s | 0.11 s | 0.96 s |
| Restore point, file list built from nothing | 0.09 s | 0.55 s | 7.5 s |
| New worktree | 0.25 s | 1.2 s | 18.4 s |
| New worktree with 4 workers | 0.16 s | 0.65 s | 10.0 s |

## Saved data

One million steps in 10,000 sessions, 316 MB, using the SQLite inside Electron 45.8.2.

| | Time |
|---|---|
| Save one step, flushed to disk | 0.12 ms, slowest 1% above 0.76 ms |
| Search, best match first | 3 to 93 ms |
| Read the last 60 steps of a session | 0.2 ms |

Flushing to disk is probably slower on an ordinary laptop.

## Interface

| | Time |
|---|---|
| Empty window, started recently | 0.21 to 0.25 s |
| Empty window, nothing in memory | 0.54 to 0.69 s |
| Loading every library at start instead of when needed | about 0.15 s more |
| Starting an engine process | 0.05 s |
| 2,000 messages, all drawn | 0.57 s |
| 10,000 messages, only the visible part drawn | 0.02 s |
| 12 KB reply, whole reply redrawn on each update | up to 26 ms per update |
| 12 KB reply, only the unfinished block redrawn | up to 3 ms per update |
| Colouring 5,000 lines of code | 1.5 s |
| 5,000 changed lines in `@pierre/diffs`, only the visible part drawn | 0.07 s |
| 50,000 changed lines, same view | 0.05 s, plus 0.03 s to read the change |

One update must fit in 16 ms to look smooth on a normal screen.

## Memory of the app itself

An empty window uses about 275 MB. Each empty session process adds about 23 MB.

## What this does not establish

The Git timer did not assert the command exit status. The UI used generated diffs without the worker pool. A retained index in the repository is not the independent store now specified. Re-measure Q138 on real hardware; these numbers do not certify a shipped build. See the [current test plan](../spec/stage-zero.md).
