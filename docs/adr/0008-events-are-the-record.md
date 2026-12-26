# Events rebuild the session view

Numbered, versioned events own the session timeline, turn state and decision receipts. Persist confirmed chunks and intent before displaying them as saved. A snapshot at sequence N is followed by events after N, including recovery of pending requests outside the visible history.

The engine owns separate state for drafts, notes, memberships, files, trust, grants and any project memory. [Q296](../spec/08-architecture.md) defines what replay can rebuild. Replaying a view never repeats an action or restores authority. Real effects need separate reconciliation.

Append corrections. Erasure is the exception: remove content and derived copies, keep a content-free receipt and verify recovery cannot bring it back. Prefer that exception over an immutable transcript containing sensitive material. Test interruptions and partial backup sets under [gate G](../spec/stage-zero.md).
