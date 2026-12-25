# Prototype: performance measurements

Throwaway code. Results are in `docs/research/performance.md` on `main`.

`db.js` runs with Electron as Node (`ELECTRON_RUN_AS_NODE=1 electron db.js`). `git.sh <files>` makes a test project in the current folder. `ui.mjs` runs in Node. `window/` is bundled with esbuild and opened with Electron. The agent scripts need an empty folder as `HOME`.
