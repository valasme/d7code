# Keep recovery data outside the project

Before every turn, save an independent, private record of working files, staging, base history, omissions and supported conversation boundaries. Only the engine can manage this store. Do not create refs or objects in the user’s repository for recovery. Do not rely on the source checkout surviving.

We rejected a private index with hidden refs: a mirror can copy the refs, and a reused index may retain newly ignored files. A working tree alone cannot reconstruct a partially staged file. See the [local checks](../review/README.md#local-observations).

The cost is disk space and verification time. Recalculate coverage each time. Preserve the original when there is an omission or uncertain writer. Follow the [restore protocol](../spec/03-sessions.md#restore-and-cleanup-protocol). Neither a restore nor Undo can retract a remote effect.
