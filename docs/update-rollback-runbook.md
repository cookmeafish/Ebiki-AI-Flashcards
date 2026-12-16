# Runbook: the update rollback

What to do when a release fails to start for someone, when a rollback happened, or when the rollback code changes.
Design and decisions: `docs/plans/2026-12-16-update-rollback.md`. Rules in short: CLAUDE.md "Rollback".

## A user says "Ebiki updated and now it won't open" (or "it went back to an older version")
1. Read `logs/update.log` in their app folder, top to bottom. It tells the whole story in order: who asked, the answer,
   `guard: armed <old> -> <new>`, each start judged (`exitBeforeListen (fatal error ...)`, `inconclusive (...)`), the
   retry, then `rolled back` or the reason it was refused.
2. `logs/dev.log` has each start: an `[ebiki-start] <sha>` line, the server's own output, then `[ebiki-exit] <code>`.
   A start with no output between those two lines means the output was lost (see "Windows" below), not that the
   server said nothing.
3. State files in the app folder: `.update-previous` (the version it goes back to, present only during probation),
   `.update-health.json` (`state`: `probation`, `rolledBack`, `manual`), `.update-skip` (the pinned bad release).
4. What the user sees: Settings > Data & updates names the pinned release with **Try it again** (removes the pin; the
   next launch offers it again). A `manual` state means the rollback refused on purpose (an edited tracked file, a
   conversion older builds refuse, a missing shared folder, under 500 MB free, an unreadable marker): fix that cause,
   then roll back by hand.

## Rolling back by hand (only when the guard refused or is missing)
1. Close Ebiki (every window) so nothing holds the folder.
2. In the app folder: `git reset --hard <sha from .update-previous>` (refuse if `git status --untracked-files=no` shows
   an edited tracked file: ask the user first), then `npm install`.
3. Write `.update-skip` as JSON, `{"sha": "<bad sha>", "at": "<ISO time>", "reason": "by hand"}`, so it is not
   offered again, remove `.update-previous`, start Ebiki.
Never delete anything in the data folder for this; the rollback never touches user data.

## Changing the rollback code
Any change to `scripts/update-guard.mjs`, `scripts/updateRollback.mjs`, the launchers' start or update steps,
`src/server/updateHealth.js` or the page's health posts:
1. `npx vitest run scripts src/server src/components` and `npx vite build`.
2. Linux, end to end: `node dev/update-rollback/check.mjs` must print `ALL PASS` (about 10 minutes; scenarios in
   `dev/update-rollback/README.md`).
3. Windows, end to end, on a Windows PC: `dev\update-rollback\windows-check.ps1 -Clean` must end `PASS` with exit 0,
   in both test folders (the plain one and the one with a "!" in its name). Linux passing proves nothing about Windows.
4. Two independent reviewers read the diff hunting for a path that rolls back a healthy start or touches user data
   (the rule for data and system-sensitive changes).

## Windows: what was learned (2026-12-16, three failed runs before the fix)
- **Start the server from node ATTACHED, never `detached`.** Measured with `dev/update-rollback/win-spawn-probe.mjs`:
  every detached start from a node process lost npm's output (a detached cmd kept only its own exit line, a detached
  PowerShell lost even that); every attached one kept everything. Without the output the retry's failure read as a kill
  and nothing rolled back. The guard's retry runs launch.ps1's same `Start-Process` through an attached PowerShell; the
  server is a grandchild that leaves node's job by itself, so it outlives the guard.
- **When a Windows-only failure appears, measure before guessing.** Two fixes made from reading the code each cost a
  full Windows run; one probe run (six spawn variants side by side) settled it. Write the probe first.
- A "!" in the folder name: the log path reaches cmd through the environment (`EBIKI_DEVLOG`, read as
  `!EBIKI_DEVLOG!`), never written into the command text, where delayed expansion would eat it.
- A clone that links another checkout's `node_modules` shares its `.vite-temp` folder: harmless for the checks.
