# Update rollback: end-to-end check

`node dev/update-rollback/check.mjs [A B C ...]` proves the update rollback
(plan `docs/plans/2026-12-16-update-rollback.md`) on Linux, through the real launcher (`scripts/launch.sh`), the real
server and a real page in Playwright's bundled Chromium (muted). It prints `PASS`/`FAIL` per scenario, then `ALL PASS`.

## How it stays away from the real app

- This working tree is copied into a scratch repository in the OS temp folder (the "old" commit). Each scenario's
  change is a branch there. Each scenario clones its OWN bare remote and app folder; `node_modules` is linked from
  this repository and a fake `npm install` does nothing, so it is never written.
- Each scenario has its own port from 3101 (`RB_PORT0` moves it), its own `EBIKI_DATA_DIR`, `EBIKI_LOCAL_DIR` and
  `EBIKI_ENV_DIR`, and `EBIKI_BUILT=0`. Port 3000, the owner's data and this repository's git state are never touched.
- `launchmode.json` is `browser`, so Electron never runs. A fake `zenity` answers yes and logs what it was asked; a
  fake `xdg-open` records the URL (the check opens it in Chromium itself).
- `EBIKI_ROLLBACK_TEST=1` with a short poll (500 ms) and short launcher limits (gone 10 s, silent 20 s, status fresh 8 s). Everything started is stopped and the
  scratch folder removed at the end, also on failure (`RB_KEEP=1` keeps it for a look).
- Needs `playwright-core` in `~/.ebiki-drive` (installed by `npm run smoke` on first run).

## Scenarios

| | What happens | Expected |
|---|---|---|
| A | `vite.config.js` throws at load | rolled back, pinned, the old version answers |
| F (in A) | a launch after the rollback, then a newer master | the pinned release is not offered, the rollback is told once, the newer release is offered and applied |
| B | a healthy release that takes 20 s before it listens | not rolled back, probation passes (page `ok`) |
| C | the page throws in render | one clean reload, two crash posts, rolled back |
| D | the remote goes away after the update, and the release is slow | not rolled back, probation passes |
| E | a tracked file is edited after the update, then the release fails | rollback refused, `manual`, the manual line is told |
| G | a lazy screen whose chunk fails to load (a missing import) | the chunk sweep catches it after its reloads, rolled back |
| H | in-app update (`POST /api/update`), the old server stops, the launcher reopens a broken release | the watcher from `/api/update` sees the new server fail, rolled back |
| I | the launcher applies the update while an old server runs, and that old server posts `ok` | the old server's `ok` never counts; the next start fails and is rolled back |
| J | the release logs a harmless "(kept running)" rejection, then is stopped by SIGTERM and its node killed by SIGKILL | not rolled back (no fatal marker) |
| K | the release writes the marker of a conversion older builds refuse, then fails | rollback refused, `manual` |
| L | in-app update whose new `launch.sh` exits after its first lines | a launch attempt and no server at the new sha: launcher failed, rolled back, the old launcher opens the app |
| M | one lazy chunk answers 504 once, then loads | not a failure, probation passes |
| N | a broken release while "app windows" of this folder and of `<app>-dev` run | rolled back; only this folder's is stopped |
| O | in-app update whose new launcher is busy (status updates) for 27 s, past the 20 s quiet limit | never "launcher failed", probation passes |
| P | fonts blocked (offline) and the entry module answering 504 once | the boot watchdog reloads, nothing posted, probation passes |

What to do when a rollback happens or its code changes: `docs/update-rollback-runbook.md`.

Windows (`launch.ps1`, the splash, `launch-ebiki.vbs`, Electron) is not covered by `check.mjs`: run
`windows-check.ps1` below on a Windows PC.

## Windows: windows-check.ps1

One scenario through the REAL Windows launcher: `scripts\launch.ps1` applies a release that throws at start, the
hidden watcher sees two failed starts and rolls back, and `launch-ebiki.vbs` relaunches the old version. From the
repository folder on the Windows PC (Node.js and Git on PATH, `npm install` done in the checkout):

```
powershell -NoProfile -ExecutionPolicy Bypass -File dev\update-rollback\windows-check.ps1 -Root D:\projects\ebiki-rollback-test -Clean
```

It runs the scenario twice: in `-Root`, and in `<Root>!bang` (a `!` in the folder name, which cmd's delayed
expansion used to eat). `-SkipBang` runs only the first. `-Clean` removes the folders an earlier run of this check
left (only folders it made: each holds `.check-owner.txt`; any other existing folder is refused). `-SelfTest` runs only
the pure parts, anywhere (`pwsh -File ... -SelfTest` on Linux too; without it, Linux prints SKIP for the Windows
parts). About 5 minutes per folder. Exit code 0 = PASS.

How it stays away from the real app:
- `-Root` is a fresh checkout of the source's current commit whose `origin` is a bare repository in
  `-Root\.check\remote.git` (no link back to the source repository or GitHub). Only that fake origin's `master` moves.
- `node_modules` is made of junctions into the source's `node_modules` (except `electron`), and a fake `npm.cmd` in
  `-Root\.check\bin` makes `npm install` a no-op, so nothing is downloaded or written there. The clean-up removes
  the junctions one by one before deleting the folder, so the source's packages are never followed.
- A free port from 3101 (`EBIKI_PORT`, never 3000); `EBIKI_DATA_DIR`, `EBIKI_LOCAL_DIR`, `EBIKI_ENV_DIR` in
  `-Root\.check`; `EBIKI_BUILT=0`; the short `EBIKI_ROLLBACK_TEST` limits of `check.mjs`.
- The test's "old" release adds two hooks, on only with `EBIKI_CHECK_HOOKS=1`: `Open-App` opens no window or tab,
  and Anki is not started. No installed Chrome and no Electron run: the two "app windows" are copies of `node.exe`
  named `electron.exe`, one in the clone and one in the sibling folder `<Root>-dev`.
- The update question is answered the way the splash does it: the check creates `.app-splash`, watches
  `.app-status` for `PROMPT|` and writes `yes` to `.app-answer`. The relaunch through `launch-ebiki.vbs` shows the
  real splash briefly; it closes itself. The launcher's mutex is the real one: don't start Ebiki itself while the
  check runs.
- Everything it started (server, watcher, splash, fakes) is stopped at the end; the folders stay for a look.

It prints PASS or FAIL per line:

| | Checked |
|---|---|
| a | the clone's fake Electron is stopped by the rollback; the one in `<Root>-dev` survives |
| b | the launcher's `!EBIKI_DEVLOG!` wrapper wrote `[ebiki-start]` and a non-zero `[ebiki-exit]` for the bad release into the clone's `logs\dev.log` (also with a `!` in the path), and both failed starts are there |
| c | the hidden watcher ran: `update.log` has its "start at <sha>: exitBeforeListen" and "rolling back" lines, the record says `rolledBack`, the guard copy is in `.update-guard\` |
| d | HEAD is back at the old sha; `.update-skip` pins the bad one |
| e | after the relaunch the test port serves the old sha, started by the launcher |
| f | `.app-status` showed, in order: checking for updates, the `PROMPT|` question, starting the server, then (relaunch) `@ln_starting`, the rolled-back line, starting the server; the answer came through the splash file, never a popup |
