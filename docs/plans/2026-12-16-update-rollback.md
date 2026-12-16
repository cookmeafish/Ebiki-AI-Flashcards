# Automatic rollback of a failed self-update: plan

status: open
**Goal:** when an update leaves Ebiki unable to start, or it crashes right after its first start, Ebiki goes back to the
version that worked, on its own, tells the user in one calm line in their language, and never touches their data.
**Done when:**
- In a scratch clone with a bare remote, `node dev/update-rollback/check.mjs` prints `ALL PASS` over every scenario in
  Task 7: a release whose server dies at start, whose page crashes, or whose lazy screen chunk fails is rolled back
  (HEAD on the old sha, the old app answering, `.update-skip` naming the bad sha, `logs/update.log` saying why); a slow
  healthy start, a killed server, a reboot and a release that converted data are NOT rolled back.
- `npx vitest run scripts/updateRollback.test.js scripts/update-guard.test.js scripts/launcherRollback.test.js
  src/server/updateHealth.test.js` passes, and the full `npx vitest run` and `npx vite build` pass.
- The splash (Windows) or a one-time toast (macOS/Linux, or when no splash showed it) shows `ln_rolledBack` /
  `updateRolledBackNotice` in all four languages; Settings > Data & updates shows `updatesRolledBack` with "Try it again".
- The owner's Windows check list at the end of this file is done and ticked by the owner.
**Approach:** one small Node program, `scripts/update-guard.mjs`, decides and acts for every launcher (Windows, macOS,
Linux) and for the in-app update, so the logic exists once (like `deps-fingerprint.mjs`). Before an update moves HEAD it
copies ITSELF (the known-good version) into `.update-guard/`, writes `.update-previous`, and the OLD code that applied the
update starts the watcher in that same run. The new version runs "on probation" until its page has loaded every screen
chunk and stayed up 60 s. Rollback needs positive evidence from a server started at the new sha, seen twice in a row;
time alone, a slow build or install, a killed server, no network, Anki closed or sleep never trigger it.
**Built with:** Node (no new dependency), git, the existing launchers, `/api/update`, vitest, Playwright's bundled Chromium.
**Spec:** request of 2026-12-16 (owner: "MAKE SURE THIS NEVER HAPPENS EVER EVER BECAUSE I HAVE USERS THAT DOWNLOAD EBIKI
AND UPDATE IT"), relayed by the coordinator; design questions 1 to 8 are answered under "Decisions" below.
**Assumptions:** the owner's standing "decide the obvious" holds; every decision below was made without asking and is
listed with its reason. The open questions for the owner are at the end.
**Confidence:** 7/10 that a newcomer finishes this in one pass. Main risk: the Windows half (launch.ps1, hidden
processes, file locks, `taskkill` of Electron under the app folder) can only be proven on the owner's Windows PC.
**How to resume:** any session or agent: run `node .anzuelo/engine/skills/plan/scripts/plan-tasks.mjs next
docs/plans/2026-12-16-update-rollback.md`, or find the first unticked box by hand. Read the dated notes first. Ticked boxes
are done; never redo them. When every box is ticked and the checks pass, set `status: done`.

Note 2026-12-16: revised after two independent reviews (3 blockers, 7 should-fix, 5 cuts, all taken; see "Review
changes" at the end).

## Not protected: the release that ships this
The first release that contains this rollback is applied by an OLD launcher (or an old server) that knows nothing about
it, so that one update is NOT protected; nothing can watch it. Protection starts with the NEXT update after a user is on
that release. The release gate (tests, build, smoke run) is the only safety for that first one, so ship it as a small,
low-risk release and have the owner run the Windows list before pushing it to master.

## Decisions (the 8 design questions)

### 1. What counts as "failed to start"
Rollback needs **positive evidence, from a server started at the new sha, in two starts in a row**. A missing success
signal alone is never a failure.

Evidence only counts from a server that STARTED at `record.new`: the server writes its start HEAD (`startSha`, read once
at start) into `.update-health.json` with every entry, and the guard ignores entries whose `startSha` is not `new`. This
covers an OLD server still running after `/api/update` or `Check-Update -AlreadyRunning` (launch.ps1 ~532): it serves the
old code over a new HEAD, and its exits and crashes say nothing about the new release.

Failure kinds (each recorded per start in `.update-previous` `starts[]`):
- **A server failure needs a FATAL marker AND a non-zero exit, both in `logs/dev.log`** (never just any stack: the server
  logs full stacks while it keeps running, e.g. `[Server] unhandled rejection (kept running)` at vite.config.js ~1818,
  overlay and Anki errors). Fatal markers (`FATAL_MARKERS` in `updateRollback.mjs`): our own `[ebiki-fatal]` line, written
  by a `process.on('uncaughtException')` handler in vite.config.js just before it exits 1; and Vite's own startup failures
  printed from node_modules (`failed to load config from`, `error when starting dev server`), which cover a config that
  cannot even load (our handler never ran). The exit code: the launchers run the server through a wrapper that appends
  `[ebiki-exit] <code>` to `logs/dev.log` when npm returns (`sh -c 'npm run dev; echo "[ebiki-exit] $?"'`, Windows
  `cmd /v:on /c "npm run dev & echo [ebiki-exit] !errorlevel!"`, both appending to the log). Only the LAST start's part of
  the log counts (the wrapper first writes `[ebiki-start] <sha> <iso>`).
- `exitBeforeListen`: the server process exits before the port answers `/api/alive`, with a fatal marker and a non-zero
  `[ebiki-exit]` in that start's log part.
- `crashAfterListen`: the server answered, then exits before the page said `ok`, with a fatal marker and a non-zero
  `[ebiki-exit]`. Everything else is `inconclusive`: SIGINT/SIGTERM (`process.exit(0)`, vite.config.js ~1997), a killed
  wrapper (no `[ebiki-exit]` line), a killed node (non-zero exit but no fatal marker), Windows shutdown, power loss,
  `Stop-StaleServer`, Task Manager, a harmless logged rejection.
- `pageCrash`: on one page load during probation, `ErrorBoundary` caught within 60 s of the load, OR the boot watchdog in
  `index.html` saw a module or script load error, OR the CHUNK SWEEP failed (below).

**The chunk sweep** (why: the crash that motivated this was a Windows-only bad import that fired only when Legends
opened, after any 60 s window, and the "a crash reopens Study" fix then hid it). While on probation, once the first real
screen is up, the page imports every `lazyComponent` loader and every feature chunk once, one at a time at idle moments
(the same loaders `lazyComponent` prefetches, plus the lazy SettingsModal, OnboardingWizard and ModeStudio, optional
features included). A rejected import never counts at once: on the first start after a dependency change Vite's
optimizer can answer 504 ("Outdated Optimize Dep") to a dynamic import, and the browser keeps a failed module import, so
only a reload clears it. So: a rejection RELOADS the page once (a `sessionStorage` flag per sha, `ebiki-chunk-reload-<sha>`)
and the sweep runs again; only a chunk that fails again after that reload is posted as `pageCrash` with `chunk: <name>`.
A chunk that 504s once and then loads is never a failure. `ok` is posted only after the sweep finished clean AND 60 s
passed.

**Two in a row:** a release is rolled back when two consecutive starts at `new` each have a counted failure (server kinds)
or two page loads each have a `pageCrash` (the second load being the automatic clean reload below). A start with no
evidence, or an inconclusive one, between them resets the count. Two reboots during probation are two `inconclusive`
starts, never a rollback.

Never counted (each logged as `inconclusive: <why>`):
- No `.app-ready`, no window, no page `ok`: the browser may be closed or slow, the machine asleep.
- `.npm-install-pending` present, or `deps-fingerprint --check` = 1, when the failure happened: the INSTALL failed, not
  the release. The pending install retries (existing path). Offline never rolls back.
- An intentional server exit (`shutdown()` / `requestShutdown` write `{ exit: { at, reason, startSha } }` while on
  probation); `the browser never connected` too.
- `EADDRINUSE` (or `is in use`) in that start's log part: an old server or another program still holds the port.
- Anki closed: Anki is never consulted.

**Healthy proof** (ends probation): the page posts `POST /api/update-health {kind:'ok'}` after the chunk sweep finished
clean and its first real screen (main screen, the onboarding wizard or the unreachable-data banner) has been visible 60 s
with no `ErrorBoundary` catch. The overlay never posts. Fallback: 3 clean starts at `new` (the server answered and the
page loaded with no evidence) also end probation as healthy.

**One automatic clean reload**: on the first `pageCrash` during probation the page reloads itself once WITHOUT the saved
session (clears `ebiki-study-session` + `ebiki-chat-session`, as ErrorBoundary's second button does). A second
`pageCrash` is the second failure. One bad saved session never rolls back a good release.

**Server-level retry**: after the first counted server failure the guard runs the pending install if any, then starts the
server once more itself (`npm run dev`, `EBIKI_AUTO_EXIT=1`, output to `logs/dev.log`); the open app window's own
`waitForServer` loop reconnects. A second counted failure in a row = rollback.

### 2. The record
`.update-previous` (app folder, gitignored, machine-local, temp + rename, rename retried on `EPERM`/`EBUSY` with backoff
50, 200, 800 ms), written by `update-guard.mjs --arm` BEFORE HEAD moves:
```json
{ "v": 1, "state": "probation", "old": "<sha>", "new": "", "at": "<iso>", "via": "launcher|app",
  "depsBefore": "<fingerprint() of the old code>", "markers": { "<conversion id>": "<mtime or null>" },
  "starts": [], "shown": false }
```
`new` is filled right after the move (`--armed-new <sha>`); a record with an empty `new`, or whose HEAD never moved, is
deleted by the next guard run (the update failed, nothing to watch). `markers` snapshots every `DATA_CONVERSIONS` marker in
the data folder (resolved like the server: `EBIKI_DATA_DIR`, else `datadir.json`, else the app folder; read only). The
server never writes this file; it writes `.update-health.json` (`{ entries: [{ kind, at, startSha, ... }] }`), which the
guard merges in (one writer per file).

Cleared: on the healthy proof the guard logs `probation passed (<new>)` and deletes `.update-previous`,
`.update-health.json` and `.update-guard/` (except `displaced/`, see below). Also deleted (`abandoned`, logged) when HEAD
is no longer `new` or the branch is no longer master. After a rollback it becomes `state: "rolledBack"` until the old
version's first page posts `seen`, then it is deleted; `.update-skip` stays.

### 3. Rolling back safely
`rollbackAllowed(facts)` (pure) requires ALL of: top of its own checkout (`rev-parse --show-cdup` empty), branch master,
HEAD == `record.new`, no modified tracked file other than `package-lock.json` (`status --porcelain
--untracked-files=no`), `old` exists as a commit (`cat-file -e <old>^{commit}`), and no data conversion marker changed
since `--arm` unless that conversion is declared `olderBuild: 'reads'` (decision 4). Otherwise: no rollback, logged with
the reason, and the manual message is shown (decision 6).

Then, in order, each step logged:
1. Close only OUR processes: the server whose command line names the app folder, and `Ebiki.exe`/`electron.exe` under the
   app folder (the rule the dependency install already uses, else `dist/` stays locked).
2. If `package-lock.json` is the only modified tracked file (npm install rewrote it), `git checkout -- package-lock.json`.
3. Displaced files: `git diff --name-only --diff-filter=D <old> <new>` lists paths the old release tracks and the update
   deleted; any that now exist as untracked files are copied to `.update-guard/displaced/<stamp>/` (kept, never
   auto-deleted, gitignored) and each path is logged, because the reset overwrites them.
4. `git reset --hard <old>`, then `git status --porcelain --untracked-files=no` and `rev-parse HEAD`. If HEAD is not `old`
   or a tracked file differs (an antivirus or Windows lock held a file), wait and retry the reset up to 3 times (2, 5,
   15 s), logging each. Still wrong: stop, log `rollback incomplete`, show the manual message. Never `git clean`; user
   data is untracked/ignored and the reset never touches it. Old not an ancestor of new (the update reset to a retracted
   release) works the same: the old commit is in the reflog.
5. Write `.update-skip` `{ sha: <new>, at, reason }`, set `state: "rolledBack"`, `clearSession: true`.
6. Dependencies: if `fingerprint()` now differs from `.deps-installed`, write `.npm-install-pending` and run the install
   (15 min cap); success stamps. A failed install leaves the marker for the existing launcher path (the old code then runs
   on the new dependencies, like today's "manual pull" case; logged).
7. `.ebiki-build/` needs nothing: its `.stamp` is `sourceFingerprint` of the code, so the old code never gets the new
   build (`src/server/builtApp.js`).
8. Start the OLD launcher (Windows `wscript launch-ebiki.vbs`, else `launch.sh`), which shows the line.

**No loop**: `.update-skip` makes `Check-Update`, `check_update` and `GET /api/update` treat `remote == skip.sha` as "no
update" (logged `skipped: <sha> was rolled back on this computer`). A newer master sha is offered normally. Settings
offers "Try it again" (clears the pin, runs the update, probation again). One automatic rollback per sha, ever.

**If the old version also fails** after a rollback: the pin STAYS (the bad sha is never re-offered), the guard takes no
further automatic action, and the next start shows the manual message `ln_rollbackManual`. No extra watching is built
for this: the launcher's `--at-start` sees `state: "rolledBack"` with no `seen` after a start and shows the message.

### 4. Data the new version wrote
The rollback never writes under the data folder, `.env`, `keys.json` or any machine-local data file.
- **No automatic rollback over converted data**: if any `DATA_CONVERSIONS` marker appeared or changed during probation
  (compared with `record.markers`) and that conversion is not `olderBuild: 'reads'`, the guard does NOT roll back; it logs
  `rollback refused: <id> converted data during probation` and shows the manual message. Older code over newer data that
  it would refuse or misread is worse than a visible failure.
- **The old version's first page clears the saved sessions**: a study or chat session saved by the new version may not
  restore in the old one. The page cannot be reached by the guard, so the record carries `clearSession: true`; the old
  version's first page load reads `GET /api/update-health` BEFORE the session restore (the restore already waits for
  `modesLoadedRef`; it now also waits for this local answer, 2 s cap) and removes `ebiki-study-session` and
  `ebiki-chat-session`, then posts `seen`.
- Existing newer-data guards the old version keeps relying on: a Legends map with a newer `MAP_VERSION` is a FAILED read
  (never overwritten); a raid boss index past the roster is `isNewerRaidBoss` (kept exactly); unknown `provider`/
  `intelligence` presets are ignored and never posted back; unknown quest types count as done; career maps are
  `version: 2`; the config autosave posts only CHANGED keys; whole-blob stores never write after a failed read. The deck
  move keeps the `modes` names "for older builds on a share", has a marker and an Undo.
- New rule (Task 6): every `DATA_CONVERSIONS` entry declares `olderBuild: 'reads' | 'refuses'`, and
  `dataConversions.test.js` fails an entry without it. A conversion whose older build would MISREAD is a release blocker
  (a second computer on the share runs that older build too).
- The rollback never undoes a conversion; the Undo stays the user's choice in Settings.

### 5. Where it lives
- `scripts/updateRollback.mjs`: pure decisions + constants `ROLLBACK` (tested). Each constant can be overridden by an env
  var `EBIKI_ROLLBACK_<NAME>` (for example `EBIKI_ROLLBACK_OK_AFTER_MS`), honored only when `EBIKI_ROLLBACK_TEST=1`, so the
  end-to-end run takes minutes, not hours.
- `scripts/update-guard.mjs`: the CLI, one implementation for all platforms: `--arm`, `--armed-new`, `--at-start`,
  `--watch [--port <n>]`, `--status`. Always run from `.update-guard/update-guard.mjs` when that exists
  (the known-good copy made before HEAD moved), else `scripts/`.
- **The watcher is started by the OLD code, in the run that applied the update**, so a broken new launcher cannot stop
  it: the old `launch.ps1`/`launch.sh` that applied the update starts `--watch` after it starts the server (PowerShell
  parsed the whole `-File` script before git replaced it; bash keeps reading the old file because git writes a new
  inode). For the in-app path, the old server's `/api/update` starts `.update-guard/update-guard.mjs --watch --wait-restart`
  detached right after the move; it waits for the restart (port quiet, then a server at `new`) and watches it. Later
  launches call `--at-start` too, but the first start never depends on the new launcher.
- **A broken new launcher on the in-app path**: if the new launcher fails before starting a server, no evidence ever
  appears. So the waiting guard watches for a LAUNCH ATTEMPT after the old server went quiet: `.update-guard/attempt`
  touched (the old server's `/api/update/restart` touches it; both launchers touch it on their first line), or
  `.app-status`/`.app-splash` touched (the VBS writes them before the launcher runs). If an attempt was seen and no server
  at `new` (`[ebiki-start] <new>` in the log, or `/api/update-health` answering `startSha = new`) appears within
  the launcher limits, the launcher counts as failed ONCE and is relaunched; a second failure in a row rolls back.
  Superseded by the review fixes below: a slow launch is normal, so only a launcher that is gone (`launcherGoneMs`,
  2 min), silent with no busy sign (`launcherQuietMs`, 20 min) or past `launcherCapMs` (1 h) counts. With no attempt seen (the user simply did not reopen), nothing is decided and the guard exits after
  `watchMaxMs`.
- `scripts/launch.ps1` and `scripts/launch.sh` (mirrors, kept in sync by a static test): `--at-start` right after the lock
  and before the update check; `--arm` before the fetch-and-move, `--armed-new` after; honor `.update-skip`; start the
  server through the start/exit wrapper, its output in `logs/dev.log` (the watcher reads that file and the port, never a PID); start the watcher detached
  (`-WindowStyle Hidden` / `nohup`); show `ln_rolledBack` or `ln_rollbackManual`. `EBIKI_PORT` (default 3000) everywhere
  the port is named, so tests and the owner's Windows check never use 3000.
- `vite.config.js`: `/api/update` POST arms before moving HEAD and starts the watcher after; GET answers `rolledBack` and
  `skipped`; new `/api/update-health` (GET `{ probation, clearSession, rolledBack }`, POST `ok|crash|seen`); `startSha` read
  once at start; `shutdown()`/`requestShutdown` note their reason while on probation; `port: Number(process.env.EBIKI_PORT)
  || 3000`; new files in `APP_ROOT_WATCH_IGNORED`.
- `electron/main.cjs`: NO change. The guard keeps `.app-status` touched while it acts, so `launcherBusy()` stops the
  holding page from reviving a second server meanwhile.
- `scripts/relaunch.ps1`: no change.
- Client: `App.jsx` runs the chunk sweep and posts `ok`, clears sessions on `clearSession`; `registry.jsx` exposes
  `allChunkLoaders()` (every `lazyComponent` loader); `ErrorBoundary.jsx` posts `crash` and does the one clean reload;
  `index.html` boot watchdog posts `crash` on a module/script load error only (the bundle itself may be what failed, so it
  is the one documented exception to "all /api calls through `src/platform`", added to the allow list in
  `platform.test.js`).
- Docs: CLAUDE.md "Updates" gets a "Rollback" paragraph (including "the release that ships it is not protected");
  `update-health` joins the desktop-only route list.

Why a Node program and not PowerShell + bash twice: the four-readers rule shows how two shell copies drift; a pure JS
module is unit-testable here, and Node is already required.

### 6. What the user sees
- Windows: the relaunched splash shows `ln_rolledBack` for 4 s (like `ln_updateInstalledReopen`): "This update did not
  start on your computer, so Ebiki went back to the version that worked. Your cards and settings were not changed."
- macOS/Linux (no splash), or when the splash was not up: a one-time toast on the first page load,
  `updateRolledBackNotice` (same sentence), through the existing toast column; the page then posts `seen`.
- Manual message when no automatic rollback is possible or the old version also fails: `ln_rollbackManual` /
  `updateRollbackManual`: "This update did not start correctly on your computer. Run Install Ebiki once to repair it. Your
  cards and settings are safe."
- Settings > Data & updates: `updatesRolledBack` ("Ebiki went back to version {old} because the update to {new} did not
  start here.") with "Try it again" (`updatesTryAgain`).
- While acting: `ln_checkingUpdateStart` ("Checking that the update started correctly.") on the splash/holding status.
- No dashes, all four locales, `npm run i18n:launcher` regenerates `scripts/launcher-strings.json`.
- `logs/update.log` gets every step: `guard: armed old -> new (via)`, each start and its evidence (exit code, `startSha`,
  the last 20 lines of `logs/dev.log`), `inconclusive: <why>`, `rollback allowed|refused: <why>`, displaced paths,
  `reset to <old>` and each retry, `deps install exit N`, `pinned <new>`, `probation passed`.

### 7. Tests
- Unit (`scripts/updateRollback.test.js`): `probationVerdict` over a table of evidence (Task 1), `rollbackAllowed`,
  `offerUpdate` with the pin, `countsAsEvidence` (the `startSha` rule), `classifyStart` (fatal marker + non-zero exit vs
  kill vs EADDRINUSE), `launcherVerdict` (attempt seen, no server at `new` in time),
  `readOverrides` (env only with `EBIKI_ROLLBACK_TEST=1`).
- Static (`scripts/launcherRollback.test.js`): call order in both launchers, the watcher started in the applying run,
  `/api/update` arms before `merge`/`reset` and starts the watcher after, `launch.ps1` parses (pwsh `Parser::ParseFile`,
  skipped with a note when pwsh is absent).
- End to end (`dev/update-rollback/check.mjs`, Linux, ports 3101+, `EBIKI_ROLLBACK_TEST=1` with short constants): see
  Task 7 for the scenarios.
- The owner's Windows check list is at the end.

### 8. User angles
Each folded into the decisions above or into "Watch for", tagged:
- First-time user [first]: a fresh install is not an update, so never on probation; the release that ships this is not
  protected (section above). Onboarding counts as "rendered".
- Returning user with a shared data folder [shared]: every rollback file is in the APP folder, never `DATA_DIR`
  (`record.markers` only READS the data folder); no rollback over converted data (decision 4).
- Two computers on one share [shared]: each decides alone from its own evidence; computer A rolling back never pins B.
- Offline [wrong]: no rollback for install failures or an unreachable remote.
- Half-finished npm install [wrong]: attributed to the install, never the release.
- Sleep, reboot, power loss, Task Manager [wrong]: a kill (no fatal marker with a non-zero exit) is inconclusive; two in a row never roll back.
- A user's own local commits or edits [wrong]: updates are refused for unpublished commits already, so no record; edited
  tracked files (other than the lockfile) refuse the rollback (logged, manual message).
- Power user / developer [power]: a manual `npm run dev` on another branch is never armed (updates track master only).

## Context
- `scripts/launch.ps1` `Check-Update` (~375-525): the fetch, `merge --ff-only` / `reset --hard`, `.npm-install-pending`,
  `Invoke-NpmInstall`, `Write-UpdateLog`, `Test-HeadPublished`. Arm goes just before `fetch origin master`; `--armed-new`
  where `$now -ne $local`. The already-running branch (~520-535) keeps the OLD server: its evidence never counts.
- `scripts/launch.sh` `check_update` (~262-360) and the server start (~403-462): `nohup npm run dev` writes
  `logs/dev.log` already.
- `vite.config.js` `/api/update` (~2198-2440: `afterMove`, `doReset`, `npmPending`), `/api/alive` (~2026, the Electron
  MAIN process beats too, so a beat proves nothing about the page), SIGINT/SIGTERM `process.exit(0)` (~1997), auto-exit
  `shutdown` (~2050-2110, `STARTUP_MS`), `APP_ROOT_WATCH_IGNORED` (~3419), `port: 3000` (~3450).
- `src/features/registry.jsx` `lazyComponent` (~39): the loaders the chunk sweep imports.
- `electron/main.cjs`: `.app-ready` is written on `did-finish-load` (~585), which only proves the HTML loaded;
  `launcherBusy()` + `delegateToLauncher()` (~61, ~564) revive a server once per outage.
- `scripts/deps-fingerprint.mjs`: `fingerprint`, `needsInstall`, `writeStamp`, CLI exit codes 0/1/2; the model for a Node
  helper called by both launchers.
- `scripts/releaseGate.mjs` + test, `src/components/updatesState.js` + test: the model for a pure decision module.
- `scripts/scratchTree.mjs`: `linkNodeModules` (link the real node_modules into the scratch clone, never copy).
- `src/components/ErrorBoundary.jsx`: writes `localStorage 'ebiki-crash-at'` (the launcher cannot read it, hence the
  server endpoint), keeps the heartbeat contract.
- `src/server/builtApp.js`: build served only when `.stamp === sourceFingerprint`.
- `src/server/dataConversions.js` + test: where `olderBuild` goes and where the guard reads the marker list.
- Trap: `Start-Process` children of the hidden launcher inherit HIDDEN; give every one a `-WindowStyle`.
- Trap: never `execFile` a `.cmd` without a shell: run `cmd /d /s /c "npm ..."`.
- Trap: use `localhost`, never `127.0.0.1`.
- Trap: the motivating bug class is Windows-only (commit 555faa008: two names differing only by case crashed Legends on
  Windows when that screen opened). The chunk sweep exists for it; scenario G reproduces it.

## Checks for this project
- Tests, one file: `npx vitest run scripts/updateRollback.test.js`; all: `npx vitest run`
- Build: `npx vite build`
- Launcher strings fresh: `npm run i18n:launcher` then `npx vitest run src/i18n/locales.test.js`
- End to end: `node dev/update-rollback/check.mjs` prints `ALL PASS`
- Plan format: `node .anzuelo/engine/skills/plan/scripts/plan-tasks.mjs check docs/plans/2026-12-16-update-rollback.md`

## Constraints for every task
- Never run Electron; never touch port 3000 or the owner's data; agent servers and tests use ports 3101 and up.
- Browser automation only through Playwright's bundled Chromium, launched with `--mute-audio`.
- Thresholds (`ROLLBACK` in `scripts/updateRollback.mjs`, env-overridable only under `EBIKI_ROLLBACK_TEST=1`):
  `earlyCrashMs` 60000, `okAfterMs` 60000, `launcherQuietMs` 1200000, `launcherGoneMs` 120000, `launcherCapMs` 3600000, `statusFreshMs` 180000, `minFreeBytes` 500e6, `resetTimeoutMs` 600000, `pollMs` 2000, `failuresInARow` 2, `cleanStarts` 3,
  `installCapMs` 900000, `resetRetriesMs` [2000, 5000, 15000], `renameRetriesMs` [50, 200, 800], `watchMaxMs` 2700000
  (the watcher exits after 45 min with no verdict; the next launch's `--at-start` carries on), `devLogTailLines` 20.
- Files, all in the app folder, gitignored and watch-ignored: `.update-previous`, `.update-skip`, `.update-health.json`,
  `.update-guard/` (with `displaced/`).
- `git reset --hard` only under `rollbackAllowed`; never `git clean`; never a write under `DATA_DIR`.
- No user-facing dashes; every new string in all four locales; launcher strings regenerated.
- Bump `package.json` version (minor: a feature) in the commit; no AI attribution anywhere in git.

## Watch for
- The user closes the window within a minute on every launch: no `ok`; 3 clean starts end probation as healthy. Test in
  Task 1.
- A browser-mode user whose default browser fails to open: no page, no evidence, `inconclusive`, never a rollback. Test
  in Task 1 (no events = `wait`).
- A crash from one corrupt saved study session: the automatic clean reload clears it and the release passes. Test in
  Task 5; scenario C in Task 7 checks a crash that survives the reload.
- A kill between two real failures (failure, reboot, failure): the inconclusive start resets the count, no rollback.
  Test in Task 1.
- An optional feature turned OFF still has its chunk swept during probation (it may be turned on later). Test in Task 5.

### Task 1: the pure decisions
**Files:** create `scripts/updateRollback.mjs`; test `scripts/updateRollback.test.js`.
**Uses / provides:** `ROLLBACK`; `readOverrides(env) -> partial ROLLBACK`; `shapeRecord(raw) -> record|null`;
`countsAsEvidence(entry, record) -> boolean` (only `entry.startSha === record.new`); `lastStartPart(devLog) -> { sha,
text }`; `classifyStart({ part, listened, intentional }) -> { kind: 'exitBeforeListen'|'crashAfterListen'|'inconclusive'|
'running', reason }`; `launcherVerdict({ attemptAt, newServerAt, now }) -> 'wait'|'failed'|'ok'`; `probationVerdict(record, health) -> { action:
'wait'|'retry'|'rollback'|'healthy'|'abandon', reason }`; `rollbackAllowed({ cdup, branch, head, dirtyFiles, oldExists,
changedMarkers, conversions }, record) -> { ok, reason }`; `offerUpdate(remoteSha, localSha, skip) -> { offer, reason }`.
- [ ] 1. Write the table test: one counted `exitBeforeListen` = `retry`; two in a row = `rollback`; counted, then
  inconclusive, then counted = not `rollback`; exit 0 = inconclusive; a `(kept running)` stack then a non-zero exit with
  no fatal marker = inconclusive; `[ebiki-fatal]` + `[ebiki-exit] 1` = failure; `failed to load config from` + exit 1 =
  failure; a fatal marker with no `[ebiki-exit]` line (wrapper killed) = inconclusive; only the last `[ebiki-start]` part
  counts; `EADDRINUSE` = inconclusive; `launcherVerdict`: attempt + 5 min with no new server = `failed`, no attempt =
  `wait`; an entry with `startSha` = old is ignored; `.npm-install-pending` present =
  `wait` with reason `install`; intentional reason = not counted; two `pageCrash` loads = `rollback`; a crash at 61 s
  without a chunk failure = not counted; a chunk failure at any time = `pageCrash`; `ok` = `healthy`; 3 clean starts =
  `healthy`; no events = `wait`; HEAD != new = `abandon`; `rollbackAllowed` refuses each failing fact with its reason,
  allows a lone `package-lock.json`, refuses a changed marker of an `olderBuild: 'refuses'` conversion and allows one of
  `'reads'`; `offerUpdate` refuses only `remote === skip.sha`; `readOverrides` ignores the env without
  `EBIKI_ROLLBACK_TEST=1`.
- [ ] 2. Run `npx vitest run scripts/updateRollback.test.js`: fails with "Failed to load url ./updateRollback.mjs".
- [ ] 3. Implement the module; no fs, no git, no clock (time comes in through the evidence).
- [ ] 4. Run `npx vitest run scripts/updateRollback.test.js`: all pass.

### Task 2: the guard program
**Files:** create `scripts/update-guard.mjs`; change `.gitignore` (4 entries); test `scripts/update-guard.test.js`.
**Uses / provides:** Task 1's functions. CLI: `--arm --old <sha> --via launcher|app` (copies `update-guard.mjs`,
`updateRollback.mjs`, `deps-fingerprint.mjs` into `.update-guard/`, snapshots conversion markers, writes the record),
`--armed-new <sha>`, `--at-start` (prints one line `ok|show:ln_rolledBack|show:ln_rollbackManual|retrying` and acts),
`--watch [--port <n>] [--wait-restart]`, `--status` (JSON incl. `skip`). Env `EBIKI_PORT` (default
3000), `EBIKI_GUARD_APP` (app folder for tests). Writes are temp + rename with `renameRetriesMs`; every step appends to
`logs/update.log` with prefix `guard:`.
- [ ] 1. Test on a temp git repo (no server): `--arm` writes the record, marker snapshot and copy before any HEAD move; a
  record whose HEAD never moved is deleted; HEAD moved elsewhere = abandoned; the rollback on a fake "failed twice"
  health file runs in order: lockfile restored, a displaced untracked file copied to `.update-guard/displaced/` and
  logged, reset to old, status verified, `.update-skip` written, nothing under a fake data folder touched; a changed
  `refuses` marker blocks it with the manual message; a simulated reset that leaves a tracked file wrong is retried and
  then logged `rollback incomplete`.
- [ ] 2. Run `npx vitest run scripts/update-guard.test.js`: fails (module missing).
- [ ] 3. Implement; processes are found by command line naming the app folder only; `.app-status` touched every 20 s
  while acting.
- [ ] 4. Run `npx vitest run scripts/update-guard.test.js scripts/updateRollback.test.js`: all pass.

### Task 3: the server half
**Files:** change `vite.config.js` (`/api/update` arm + watcher + GET fields, new `/api/update-health`, `startSha`,
`shutdown` reason, `EBIKI_PORT`, watch-ignored entries); create `src/server/updateHealth.js` +
`src/server/updateHealth.test.js`.
**Uses / provides:** `createUpdateHealthRoute({ appRoot, startSha })` handling GET `{ probation, clearSession,
rolledBack }` and POST `{ kind: 'ok'|'crash'|'seen', loadedAgoMs, chunk? }`, each stored entry carrying `startSha`;
writes `.update-health.json` only while `.update-previous` exists; `seen` clears `clearSession` through the guard
(`update-guard.mjs --seen`); `/api/update` GET adds `rolledBack` and `skipped`; POST runs `--arm` before `merge`/`reset`,
`--armed-new` after, then spawns `.update-guard/update-guard.mjs --watch --wait-restart` detached; not in `DATA_ROUTES`;
behind `apiRequestAllowed`.
- [ ] 1. Route test on a temp folder: no record = POST ignored (204, nothing written); entries carry `startSha`; `crash`
  with `loadedAgoMs` 70000 and no `chunk` ignored; `crash` with `chunk` kept; `ok` recorded; default body cap.
- [ ] 2. Run `npx vitest run src/server/updateHealth.test.js`: fails (module missing).
- [ ] 3. Implement and wire into `vite.config.js`.
- [ ] 4. Run `npx vitest run src/server/updateHealth.test.js src/keys/api-guard.test.js`: pass.

### Task 4: the launchers
**Files:** change `scripts/launch.ps1`, `scripts/launch.sh`; test `scripts/launcherRollback.test.js`.
**Uses / provides:** Task 2's CLI. Both: guard path = `.update-guard/update-guard.mjs` if present else
`scripts/update-guard.mjs`; `--at-start` after the lock, before the update check, showing its `show:` key 4 s; `--arm`
before `fetch origin master`, `--armed-new` when HEAD moved; `.update-skip` honored via `--status`; server started with
output in `logs/dev.log` between the start and exit lines; the watcher started detached in the SAME run that applied the update (and in any
run with a record on probation); `EBIKI_PORT` replaces every literal 3000.
- [ ] 1. Static test: the call order in both files (string positions), the watcher start after the server start in the
  applying path, the skip check in both, no literal `3000` outside the default, and `launch.ps1` parses with pwsh (skipped
  with a logged note when pwsh is absent).
- [ ] 2. Run `npx vitest run scripts/launcherRollback.test.js`: fails.
- [ ] 3. Edit both launchers.
- [ ] 4. Run `npx vitest run scripts/launcherRollback.test.js`: pass.

### Task 5: the page half, strings and Settings
**Files:** change `src/App.jsx` (chunk sweep, post `ok`, `clearSession` before the session restore, the one-time toast),
`src/features/registry.jsx` (`allChunkLoaders()`), `src/components/ErrorBoundary.jsx` (post `crash`, one clean reload on
probation), `index.html` (boot watchdog: script/module load error only), `src/components/updatesState.js`
(`rolledBackLine(d)`), `src/components/SettingsModal.jsx` (UpdatesCard line + "Try it again"),
`src/platform/platform.test.js` (allow list), all four `src/i18n/locales/*.js`, `scripts/launcher-strings.json`
(generated).
**Uses / provides:** keys `ln_rolledBack`, `ln_rollbackManual`, `ln_checkingUpdateStart`, `updateRolledBackNotice`,
`updateRollbackManual`, `updatesRolledBack`, `updatesTryAgain`; Task 3's endpoint.
- [ ] 1. Tests: `updatesState.test.js` gains `rolledBackLine` cases; a registry test that `allChunkLoaders()` lists every
  `lazyComponent` loader including off optional features; an ErrorBoundary test: on probation the first crash reloads
  without the saved session, the second does not reload again (a `sessionStorage` flag per sha).
- [ ] 2. Run `npx vitest run src/components/updatesState.test.js`: fails.
- [ ] 3. Implement; run `npm run i18n:launcher`.
- [ ] 4. Run `npx vitest run src/components src/features src/i18n src/platform`: pass. Run `npx vite build`: ok.

### Task 6: conversions declare what older builds do
**Files:** change `src/server/dataConversions.js` (`olderBuild` for `deck-records`, value proven by its fixture check
against the older release's folder), `src/server/dataConversions.test.js`; CLAUDE.md "Updates" (Rollback paragraph, the
"not protected" note) and the desktop-only route list.
**Uses / provides:** `olderBuild: 'reads' | 'refuses'` on every `DATA_CONVERSIONS` entry (read by Task 2).
- [ ] 1. Test: an entry without `olderBuild` fails.
- [ ] 2. Run `npx vitest run src/server/dataConversions.test.js`: fails until the field is added.
- [ ] 3. Add the field (proven with `dev/data-fixtures/deck-move-check.mjs`) and the CLAUDE.md text.
- [ ] 4. Run `npx vitest run src/server/dataConversions.test.js`: pass.

### Task 7: end-to-end proof on Linux
**Files:** create `dev/update-rollback/check.mjs`, `dev/update-rollback/README.md`.
**Uses / provides:** `scratchTree.mjs` `linkNodeModules`; a bare remote in the OS temp folder and a clone of this
repository; `launchmode.json` = browser (Electron never runs); fake `zenity` (answers yes) and `xdg-open` (hands the URL to
Playwright's bundled Chromium, muted) on PATH; `EBIKI_DATA_DIR`, `EBIKI_LOCAL_DIR`, `EBIKI_ENV_DIR` in the scratch
folder; `EBIKI_ROLLBACK_TEST=1` with short constants; one port per scenario from 3101. Scenarios:
(A) `vite.config.js` throws at load: rolled back, pinned, old answers; (B) a healthy release that waits 2 minutes before
listening: NOT rolled back, probation passes; (C) the page throws in render: clean reload, then rolled back;
(D) offline after the update + slow: not rolled back; (E) a tracked file edited after the update: refused, manual
message; (F) the next master sha after a pin is offered; (G) a lazy screen chunk that fails only when its screen opens
(a bad import inside one `lazyComponent` loader): the chunk sweep catches it, rolled back; (H) in-app update
(`POST /api/update` on a scratch server at old, then the page closes and `launch.sh` reopens): the watcher started by
`/api/update` sees the new server fail, rolled back; (I) already-running path (an old server on the port while the
launcher applies the update): nothing from the old server counts, the next start decides; (J) the server logs a harmless
`(kept running)` rejection and is then killed twice (SIGTERM, and SIGKILL of node) during probation: not rolled back;
(K) the release writes a conversion marker of a `refuses` conversion, then crashes: not rolled back, manual message;
(L) in-app update whose NEW `launch.sh` exits right after its first line: the guard sees the attempt, no server at `new`
and the launcher gone, counts it once, relaunches it, sees it fail again, rolls back and the old launcher opens the app; (M) a release whose server answers 504 once for
one lazy chunk, then serves it: NOT a failure, probation passes.
- [ ] 1. Build the harness; every scratch folder and process it made is removed at the end, also on failure.
- [ ] 2. Run `node dev/update-rollback/check.mjs`: before Tasks 1 to 5 it fails at scenario A ("not rolled back").
- [ ] 3. With Tasks 1 to 6 in, run `node dev/update-rollback/check.mjs`: `ALL PASS`.
- [ ] 4. Run `npx vitest run` and `npx vite build`: green; CHANGELOG line and version bump.

### Task 8: independent review and the owner's Windows check
**Files:** create `docs/reviews/2026-12-16-update-rollback-review.md`.
**Uses / provides:** two independent reviewers (data safety: this rewrites the checkout), each given the diff, not this
plan's conclusions.
- [ ] 1. Reviewers read the diff hunting for a path that rolls back a healthy start or touches user data; findings fixed.
- [ ] 2. Run `node dev/update-rollback/check.mjs` again after the fixes: `ALL PASS`.
- [ ] 3. The owner runs the Windows list below on his PC with `EBIKI_PORT=3002` and ticks it.

## The owner's Windows check list (cannot be run here)
- [ ] A copy of Ebiki in a spare folder, its `origin` a local bare repo; update to a commit whose `vite.config.js` throws:
  the splash shows "Checking that the update started correctly.", then the old version opens with the calm line.
- [ ] The same with a commit that only waits 2 minutes before starting: no rollback; Settings shows the new version.
- [ ] A commit with a file named in another case than its import inside one lazy screen (the 555faa008 kind): rolled
  back by the chunk sweep without opening that screen.
- [ ] `Ebiki.exe` under the spare folder is closed by the rollback and reopens; nothing else on the PC is closed.
- [ ] Restart Windows twice during probation of a healthy release: no rollback.
- [ ] An antivirus scan running on the folder during the rollback: the reset retries and the log says so.
- [ ] `logs/update.log` tells the whole story in order; nothing in the data folder changed (compare file times).

## Open questions for the owner
- Show the line on the splash only, or also a toast inside the app on Windows? (Decided: splash on Windows, toast only
  where no splash showed it.)
- Should "Try it again" exist, or should a rolled-back release wait silently for the next one? (Decided: keep the button,
  it is the only way past a false positive.)

## Review changes (2026-12-16)
- Blockers taken: chunk sweep + scenario G (A); a server failure needs fatal evidence in `logs/dev.log` and two counted starts
  in a row, kills are inconclusive (B); no rollback over a `refuses` conversion marker written in probation, sessions
  cleared by the old version's first page via `clearSession` (C).
- Should-fix taken: `startSha` rule (1), watcher started by the old code in the applying run and by `/api/update` (2),
  displaced files (3), lockfile-only changes restored (4), `EADDRINUSE` inconclusive (5), old also fails = pin kept +
  manual message (6), reset verify and retry, rename retry on `EPERM` (7).
- Cut: `hung` and the sleep-gap deadlines, the `.git/info/exclude` copy, the app-folder-on-share lock,
  `afterOldCheck`/`oldCheck`, the 14-day fallback. Consequence accepted: a server that hangs forever without exiting is
  never rolled back (the user sees the holding page; the existing revive and "Restart now" paths remain).
- Tests: env overrides for `ROLLBACK`; scenarios H (in-app + reopen) and I (already running) added, plus J and K for B
  and C.
- Confirmation review (same day): a failure needs a fatal marker AND a non-zero exit, never just a stack (J extended);
  a broken new launcher on the in-app path is detected from the launch attempt (L); a chunk failure first reloads, so an
  optimizer 504 is absorbed (M).
- While building (same day): a failing chunk reloads up to 3 times (`CHUNK_RELOADS`), not once: the sweep imports
  every screen on a fresh optimizer, and each re-bundle can answer the previous imports with a 504 again. Because the
  page posts a chunk crash only after those reloads, ONE chunk crash counts as two failures (`probationVerdict`). A page
  that crashed never posts `ok`. The watcher and launchers read `logs/dev.log` and the port, never a server PID; the
  start line is written by the launcher itself (one ISO time on every platform). On Windows the server's output now
  goes to `logs\dev.log` too (it went nowhere before).
- Two independent reviews (same day), all taken:
  - Blockers: Windows `killOurs` got the app path through `JSON.stringify` (doubled backslashes, `$` expanded): now
    through an environment variable, matched with a trailing separator (`C:\Ebiki` never matches `C:\Ebiki-dev`),
    tested by running the PowerShell function. "Launcher failed" fired on a normal slow launch: now gone (2 min),
    silent (20 min, busy signs reset it) or past 1 h, counted ONCE and retried by relaunching the launcher. The boot
    watchdog counted any error (a font offline): now SCRIPT/module failures only, with the same reload budget.
  - Should-fix: fail closed on unreadable markers or conversion list; machine errors (ENOSPC, EMFILE, EACCES, EPERM,
    a dead share) inconclusive; free-space check; reset 10-min cap and stale `index.lock` removal only with no git of
    ours alive; `--at-start` 2400 s in launch.sh; unsynced study answers kept; one starter (no retry while the port
    answers or a launcher is busy; a busy port never breaks the run); `window.name` fallback for reload counts; a lazy
    screen's import failure in ErrorBoundary goes through the chunk budget; `watch()` tested with a fake clock.
  - Nits: numeric sort, `reloadedAlready` dropped, watcher PID start time checked against the lock, `!EBIKI_DEVLOG!`
    in launch.ps1 (no path in the delayed-expansion text), `fuser` beside `lsof`, unlistable deleted files refuse.
  - New scenarios: (N) a sibling folder's app window survives the rollback, (O) a slow busy launcher is never failed,
    (P) offline fonts plus a cold-start 504 of the entry module are absorbed.
- Re-reviews (same day), all taken: a shared data folder that is missing (a disconnected share or drive letter reads
  ENOENT = "never converted") refuses unless the folder or its `modes/` exists; `.git/index.lock` is removed only when
  older than 60 s (`staleLockMs`) with no git alive, a git found by its command line OR its working folder (`/proc`,
  `lsof` on macOS); a relative `launch.sh` is matched through its working folder; the Windows retry runs `call npm run
  dev`; both launchers APPEND to `dev.log` (a separator line, kept once as `dev.log.old` past 5 MB) instead of wiping
  the guard's own start.

## Judge table
To be filled by the reviewers in Task 8.
