# Review: device registry, Phase 1 (commit 1722d72e0)

Plan: [2026-12-16-own-card-store.md](../plans/2026-12-16-own-card-store.md), Task 4 step 4. One independent reviewer,
read only, given the diff (`git show 1722d72e0`) and the project rules in CLAUDE.md ("Data folder", "Unreachable-source
guard", "NEVER WRITE BACK WHAT YOU FAILED TO READ", "Offline mode"). Nothing was run; every finding below comes from
reading the code. Line numbers: `src/server/*.js` as in this worktree (unchanged since the commit); `vite.config.js`
as in the commit (`git show 1722d72e0:vite.config.js`).

## Verdict

No high-severity defect. The rules the plan asked about hold: no write after a failed read of an own file, no write
while the share is down, offline or within 3 s of a switch, nothing written into `.local-offline/`, every data path
through `dataPath()`, machine-local files gitignored. Two medium findings (both about one device id ending up with two
writers, which matters once later phases keep a per-device log) and five low ones.

## Findings

### M1. A copy whose original sits on an unreachable drive is read as a MOVE, so two folders share one id
- **Where:** `src/server/deviceIdentity.js:104-117` (`oldStill = err?.code !== 'ENOENT'`).
- **Scenario:** the app folder lives on a USB disk or a network drive. The user copies it to `C:\Ebiki` and starts the
  copy while the disk is unplugged (or the share is down). Reading `<old dir>/store-device.json` fails with ENOENT
  (Windows reports a missing drive or path that way), so the copy is judged a move and KEEPS the id. Later the
  original is started again: its own `store-device.json` still has the matching fingerprint, so it keeps the same id
  too. Each folder has its own `.ebiki-store/.writer`, so both servers hold "the" writer lock for one device id and
  both sign `devices/<id>.json`. In Phase 1 that only flips the signature; once a device log is keyed by the id
  (later phases), two writers append to one log, which the lock exists to prevent.
- **Fix:** treat only a positively proven move as a move: ENOENT on the old FOLDER (not just the file) while its
  parent folder reads fine. Anything else (parent missing, drive missing, any other error) mints a new id with
  `copiedFrom`. A new id is cheap (one more device file); a shared id is not. Add a test with the old dir on a path
  whose parent does not exist.

### M2. Two computers with the same host name and the same app path get the same id
- **Where:** `src/server/deviceIdentity.js:42-45` (`machineFingerprint` = host name + real path only), `:102`.
- **Scenario:** a cloned VM, or two Linux machines left on a default host name with the same user and folder
  (`/home/<user>/Ebiki`), or a disk image restored to a second PC. The copied `store-device.json` has this host's
  entry with an identical fingerprint, so both computers run under one id, each with its own local writer lock, and
  both write `devices/<id>.json` on the share (the last one wins each heartbeat). Plan "Watch for 2" assumes a VM has a
  different host name; a clone does not.
- **Fix:** add a per-OS machine id to the fingerprint where available (Linux `/etc/machine-id`, Windows
  `HKLM\SOFTWARE\Microsoft\Cryptography\MachineGuid`, macOS `IOPlatformUUID`), falling back to the host name alone.
  Old entries without it can be matched once on host + path and re-saved with the new fingerprint (same id).

### L1. `devices/` rides along in join, return and offline copies, so stale foreign signatures can return
- **Where:** `vite.config.js:119` (`'devices'` added to `DATA_ENTRIES`, hence to `BACKUP_ENTRIES`, `moveDataEntries`,
  the JOIN copy at ~3446-3453 and the RETURN copy-down at ~3430-3433).
- **Scenario:** a computer RETURNs to its app folder with no stash: the share's whole `devices/` is copied down, so
  the app folder now lists every other computer as if it used that folder. On a later JOIN with merge (or seeding a
  share that lacks `devices/`), those stale copies are copied back: a device file deleted on the share (a retired
  computer, an old build) comes back with its old `appVersion`. Phase 1 reads nothing from it; a later phase that
  refuses a store switch "while an old build still uses the folder" would be blocked by a resurrected signature.
- **Fix:** treat `devices/` as per-folder: leave it out of join/return copies and the stash (or copy only this
  computer's own `<id>.json`). Keep it in the backup only if offline reads of `/api/devices` need it.

### L2. A refused server retries the lock only at the next 6-hour heartbeat
- **Where:** `vite.config.js:2847-2869`, `:2893` (`lockTimer` beats only while `lock?.ok`; `holdLock()` is called
  only from `heartbeat()`).
- **Scenario:** an agent server on 3001 holds the lock when the owner's app starts on 3000. The agent server stops a
  minute later; the owner's server stays a reader and signs nothing for up to 6 hours (and any later-phase work gated
  on the lock waits with it). Not a safety problem; nobody writes, so no data is at risk.
- **Fix:** while refused, call `holdLock()` from the 10 s `lockTimer` too (cheap: one exclusive create attempt), and
  run a heartbeat right after a lock is won.

### L3. Two takers of a stale mutex can both hold it
- **Where:** `src/server/writerLock.js:186-190` (`takeMutex`).
- **Scenario:** a server dies inside the mutex section; more than 5 s later A and B both see the old mutex as stale.
  A removes it and creates its own; B (which judged the OLD one stale) then removes A's fresh mutex and creates its
  own. Both run the critical section at once. Needs a crash inside a few-millisecond section plus a race, so rare;
  the lock file itself is still won by exclusive create, so the worst case is a takeover judging a lock both remove.
- **Fix:** remove a stale mutex only if it still holds the same content (read the tag, remove, re-check), or rename
  it to a unique name and remove that, so only the taker that saw it can clear it.

### L4. The identity file drops entries it cannot validate when it saves
- **Where:** `src/server/deviceIdentity.js:51-60` (`hostMap` filters invalid entries), `:88-93` (an unknown shape is
  treated as corrupt and replaced), `:99`, `:113` (save writes the filtered map).
- **Scenario:** an app folder shared by two computers, one running a newer build whose entry has another shape or id
  format. This build saves its own entry and silently erases the other host's, which then mints a new id at every
  start (the very churn the per-host map was built to stop). An unknown top-level shape is set aside as corrupt and
  overwritten. Speculative today (only one format exists), but it is the "never write back what you failed to read"
  pattern.
- **Fix:** keep unrecognised entries and unknown top-level keys untouched when saving (merge into the raw object);
  set a file aside only when it is not JSON at all.

### L5. A renamed computer gets a new id and leaves a ghost signature
- **Where:** `src/server/deviceIdentity.js:95-100`.
- **Scenario:** the user renames the PC. No entry for the new host name, so a new id is minted (`copiedFrom` = the
  old id); the old `devices/<old>.json` stays on the share with its last `lastSeen` forever. Harmless in Phase 1;
  a later "who still uses this folder" check must age signatures out rather than trust their presence.
- **Fix:** none needed now; note it for the phase that reads `devices/` (judge by `lastSeen`, and treat
  `copiedFrom` on the same fingerprint path as a rename).

## Checked and found sound
- **Failed reads:** `writeHeartbeat` skips an own file it cannot read (non-ENOENT) and only sets aside one that reads
  but stays damaged for 10 minutes; it never touches another computer's file (only `devices/<own id>.json`).
  `listDevices` returns `ok: false` for a damaged file and throws (500) on a listing error rather than answering `[]`.
  `loadIdentity` throws on an unreadable file and copies a non-JSON one aside before replacing it.
- **Share down, offline, switch:** `heartbeatAllowed` refuses while `offlineActive`, `datadirSwitching` or within
  `SWITCH_QUIET_MS` of `datadirSwitchedAt`; a shared folder gets a fresh `dataEntriesPresentAsync` probe, and the gate,
  `DATA_DIR` and lock ownership are all re-checked after the await, synchronously before the write, so `dataPath()`
  cannot have turned into `.local-offline/` in between. `writeHeartbeat` refuses a missing data folder and creates only
  `devices/` (non-recursive) inside an existing one. The post-switch signature waits 4 s.
- **Paths:** the data write goes through `dataPath()`; identity and lock live in `EBIKI_LOCAL_DIR || SELF_DIR`.
  `.gitignore` covers `store-device.json`, `store-device.json.corrupt-*`, `.ebiki-store/`, `/devices/`, and the temp
  files (`*.tmp`). `/api/devices` is in `DATA_ROUTES` behind the unreachable guard.
- **Writer lock:** exclusive create via hard link (or `wx`), so a check-then-take race has one winner; a takeover
  removes the lock only under the mutex and only if unchanged; a dead pid or a stale beat (either clock direction) is
  taken over, which covers a crashed holder and a pid reused after a reboot; `release()` removes only our own record;
  the exit hook is registered once. A write re-checks `isOurs()` on disk right before it.
- **Identity races:** the first write is exclusive; two computers saving at once re-read and retry until their own
  entry landed.
