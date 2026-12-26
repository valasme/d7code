# The list of events is the record

Everything that happens in a session is saved as a numbered list of events, written to disk before it is shown. Session lists, conversation views and search are built from that list and can be rebuilt. A window that reconnects asks only for the events it missed.

Notes, ideas, drafts, comments and saved approvals are not events. They are saved directly, and the backups cover them.

The simpler choice was to store the current state of each session and update it in place. Events fit our first priority better: a crash loses nothing that was already shown, and old sessions improve when we get better at displaying them.

## Consequences

- Event formats must stay readable forever, or be converted during an upgrade.
- The data grows with use. Old command output is compressed, and the app warns at 5 GB.
