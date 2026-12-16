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

Windows (`launch.ps1`, the splash, `launch-ebiki.vbs`, Electron) is not covered here: see the plan's owner check list.
