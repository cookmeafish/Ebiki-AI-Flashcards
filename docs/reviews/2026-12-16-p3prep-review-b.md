# Review B: card-store-p3prep, file writes, renames, set-asides, cross-machine

Scope: `git diff app-expansion...card-store-p3prep -- src vite.config.js dev`. I read the code, not the commit
messages or plans. Scratch reproductions are in `/tmp/p3prep-review-b/` (`churn.mjs`, `corrupt.mjs`, `mutex2.mjs`,
`exec.mjs`). Run them with `node <file>`. The branch's own tests pass (writerLock, deviceIdentity,
deviceIdentity.machine, deviceRegistry: 69 of 69).

Counts: 2 high, 3 medium, 5 low.

## High

### H1. Two computers that share ONE app folder and have the same host name get a new id at every start (churn). REPRODUCED
- Where: `src/server/deviceIdentity.js:160` (the `entry.machineHash !== machineHash` test) together with the
  one-entry-per-host-name map (`byHost[host]`).
- Scenario: two cloned VMs, or two PCs with the same name, start Ebiki from one app folder on a network drive. Same
  host name and same path give the same fingerprint, and `byHost` has room for only one entry per host name. Each
  start finds the other machine's hash, mints a new id and overwrites the entry. `churn.mjs`: 6 alternating starts
  gave 6 different ids. Each id leaves an orphan `.ebiki-store/<id>/` (a full Anki mirror each time) and a
  `devices/<id>.json` on the data share. From Phase 3 on, it would also leave an outbox of answers not yet in Anki
  under an id nobody uses again. That is lost review data.
- This is the same swap-forever failure the `byHost` map was added to stop. Before this diff the case gave one shared
  id (wrong, but stable). Now it churns.
- Fix: key the entries by host name plus machine hash (for example `byHost[host]` becomes a list, or a key like
  `host|hash`), so two machines with one name keep one stable entry each. Add a test that alternates two machine
  hashes on one file and expects exactly 2 ids.

### H2. Two servers on ONE computer can now both be the writer, because the lock folder depends on the device id. REPRODUCED
- Where: `vite.config.js:2913` (`lockDir = deviceStoreDir(localDir, identity.deviceId)`), `src/server/writerLock.js:35`.
- Before this diff, every server on a computer locked `.ebiki-store/.writer`. A second server was refused "whatever
  device id it names" (writerLock.js header), so the lock also covered first-start id races. Now each id has its own
  lock folder. Any time two servers on one computer hold different ids, both win. Paths that produce different ids:
  1. Upgrade with an uneven machine-id read: server 1's `reg`/`ioreg` call times out (`''`, so it keeps the old
     unhashed entry, id A). Server 2 reads the hash, treats the unhashed entry as another machine's and mints id B
     (`deviceIdentity.js:160`). `churn.mjs` scenario 2: both `acquireWriterLock` calls return `ok: true`.
  2. Corrupt or torn `store-device.json` while two servers start together: both copy it aside and write their own
     fresh id with no read-back check (`deviceIdentity.js:144-147`). `corrupt.mjs`: server 1 runs as `3bcf…`, but
     the file says `9jke…`. A torn read is a realistic cause on Windows: `writeFileAtomic` (vite.config.js:1706)
     falls back to a non-atomic `writeFileSync` when the rename fails with EPERM, and the other server then reads
     an empty or partial file.
  3. A server still running an older build (it locks `.ebiki-store/.writer`) beside a new one (it locks
     `.ebiki-store/<id>/.writer`). Neither sees the other. `churn.mjs` shows the old-path lock is also granted.
- Effect today: both servers sign `devices/` (different ids, so the share shows a phantom device) and both refresh
  the Anki mirror. In Phase 3 both would drive Anki's reviewer and keep outboxes, which is what the one-writer rule
  exists to stop.
- Fix: keep ONE per-computer lock whose path does not depend on the id (the existing `.ebiki-store/.writer`, or a
  name derived from the machine fingerprint). Put only data (mirror, outbox) under `<id>/`. In addition: after
  loading the identity, the corrupt path should save through `save()` (read back and retry) like the other paths,
  and a torn or empty read should be retried for about 1 s before set-aside (the same rule `readConfigSettled`
  follows). The holder should also re-read `store-device.json` when it takes the lock and stop if its id is no
  longer the file's id.

## Medium

### M1. The stale-mutex put-back does not keep mutual exclusion. REPRODUCED (no hard links), and a window remains even with links
- Where: `src/server/writerLock.js:96-101`.
- Scenario: A and B both judge the same stale mutex. A moves it aside, then creates its own and enters its critical
  section. B then runs `renameSync(mutex, aside)`, which moves A's live mutex. B sees other content and tries
  `linkSync(aside, mutex)`.
  - On a file system without hard links (some SMB/NAS/FAT mounts, which is exactly the shared-app-folder case this
    branch targets), `linkSync` throws. The catch assumes "a third taker already holds it" and deletes `aside`, so
    A's mutex is gone. B's own retry two ms later (`withMutex` loops 50 times), or any other taker, then creates a
    new mutex while A is still inside. `mutex2.mjs` prints "TWO HOLDERS". A's `dropMutex` then leaves the other
    taker's mutex alone.
  - With hard links, there is still a window between B's rename and its `linkSync` in which another create succeeds.
    `linkSync` then fails with EEXIST, the same catch deletes A's mutex, and two holders remain.
- Damage is limited: the lock file is still created exclusively, so you do not get two lock files. But the "removed
  only if still what we judged" rule and the beat's check-then-rename can interleave, which costs a writer its lock.
- Fix: never move a mutex you have not proven stale under its current name. Use a compare-and-delete that cannot
  catch a fresh mutex. One way: each taker writes its claim to `<mutex>.<tag>.claim` by exclusive create and acts
  only if its claim names the stale content. A simpler way: on a failed put-back, put it back with
  `createExclusive(fs, mutex, seen-content-of-aside)` (it falls back to `wx`), and if that hits EEXIST, leave the
  aside file in place instead of deleting it. Test with an fs that has `linkSync` throwing EPERM.

### M2. A refused server now runs a synchronous lock attempt every 10 s, on the app folder, on the main thread
- Where: `vite.config.js:2965`, `writerLock.js:66-75`.
- Before, a refused server retried every 6 hours. Now it calls `acquireWriterLock` every 10 s: `mkdirSync`, a tmp
  write with `link`, `rm`, a read, and possibly the `withMutex` busy-wait (`Atomics.wait`, up to about 100 ms). For
  an app folder on a network share that stops answering, each synchronous call can block every request for the SMB
  timeout. vite.config.js:417-430 documents this exact freeze for `DATA_DIR`. The holder already beat on the same
  schedule, but the refused server is new exposure. A fresh random token per call also gives each tick's tmp file a
  new name (`.writer.<pid>-<token>.new.tmp`), so where `rmSync` fails (antivirus or an indexer holding it on
  Windows), one stray file is left per tick.
- Fix: while refused, first `statSync` the lock (or read it) and call `acquireWriterLock` only when it looks stale
  or missing. Back off (for example 10 s, then 30 s, then 60 s) while the holder stays fresh. Reuse one token for a
  refused server so failed tmp removals reuse one name.

### M3. Any new id strands what is under the old `<id>/` folder, and nothing looks for it
- Where: `writerLock.js:35`, plus the new-id paths in `deviceIdentity.js` (160, 169-181, 144).
- New ids now happen on: the one-time upgrade (every existing install), a machine-id change (Linux images that
  regenerate `/etc/machine-id`, the systemd first-boot value `uninitialized`, containers), a corrupt file, H1 and
  H2. The old folder stays, and no later code adopts it. That is harmless for the mirror, which can be rebuilt. It
  is not harmless for Phase 3's outbox.
- Fix, before Phase 3: at start, scan sibling `.ebiki-store/*/` folders whose lock or meta names this computer (same
  machine hash) and drain or adopt any outbox there. Record the old id in the identity entry (`copiedFrom` already
  exists) so the link is known. Declare the move in `dataConversions.js` as the storage rule requires.

## Low

- **L1. The one-time "older entry gets a new id" upgrade.** `deviceIdentity.js:160`. It does not repeat, as long as
  the hash reads the same each start: a `''` read keeps the entry, and a later good read matches. I checked this in
  `churn.mjs` and the tests. It does repeat if an older build later writes this host's entry through its own
  `fresh()` (no hash). That happens on a rollback, only when the older build takes a copy or new-host path. The cost
  of each upgrade is a stale `devices/<old>.json` on the share for 14 days (`activeDevices` ages it out, but nothing
  deletes it). Breaking pre-existing clones needs exactly this re-mint, so I would keep it.
- **L2. Windows 32-bit Node gets no machine id.** `deviceIdentity.js:73`. `reg` resolves to SysWOW64 and reads the
  32-bit registry view, which has no `MachineGuid`, so the result is `''` and there is no clone protection. Use the
  absolute `%SystemRoot%\System32\reg.exe` with `/reg:64`. The absolute path also avoids PATH problems (the launchers
  already fight a stale PATH).
- **L3. `execFileSync` at start.** vite.config.js:2911. It is bounded: a hung child returns `''` after 3.0 s and a
  missing binary returns at once (`exec.mjs`, both reproduced). `reg` and `ioreg` start no grandchildren, so the pipe
  closes when they are killed. The usual cost is one synchronous spawn per server start (tens of ms, more on a first
  spawn under Defender). It is acceptable, but the worst case adds 3 s to start-up with the splash showing. The hash
  could be cached in `store-device.json`'s entry and re-read in the background, which would also remove the uneven
  reads that feed H2 path 1.
- **L4. Stray files from crashes.** `writerLock.js:96` (`.writer.mutex.<tag>.stale.tmp`), `:51`
  (`.writer.<tag>.new.tmp`) and `:128` (`.beat.tmp`). A crash or a failed `rm` (Windows EPERM) leaves them with
  unique names. They never block a later run, but nothing removes them. A start-time sweep of `*.tmp` older than a
  minute in the lock folder would do.
- **L5. Old `.ebiki-store/.writer` and `.ebiki-store/anki-mirror/`.** No path clash: ids are 10 lowercase base32
  characters, and `anki-mirror` and `.writer` cannot match. Nothing reads the old files any more. The old mirror is
  orphaned disk space (one whole collection copy) with no cleanup, and its only real effect is the cross-build double
  writer in H2 path 3. The comments at vite.config.js:2888 and 2984 still name the old paths.

## Checked and sound

- `deviceStoreDir`: only a 10-character `[0-9a-z]` id becomes a path. It cannot escape, and it is lowercase only, so
  case-insensitive file systems are fine. A trailing separator is trimmed. A missing id means no writer, and the
  mirror route gets a read-only `no-device` folder that it never creates.
- `createExclusive`: link-into-place, then a `wx` fallback. EEXIST is passed through and the tmp file is always
  removed. Exactly one creator wins when racing. Taking over a lock file is still only remove-if-unchanged under the
  mutex, then an exclusive create.
- `loadIdentity` keep-what-I-cannot-read: unknown top-level keys and invalid `byHost` entries survive a save. Arrays
  and non-objects are set aside and not merged. The first-draft single record is upgraded without dragging its fields
  along. Every new-id path except the corrupt one reads back and retries.
- Copy onto another machine at a different path: `oldStill` is decided from the hash before reading `entry.dir`, so
  another machine's path is never stat-ed or taken as a move. A move on the same machine keeps the id and stamps the
  hash.
- The raw machine id is never written or logged. Only `machineHash` (a domain-separated sha256 cut to 16 hex
  characters) is.
- `carriedEntries` in join, return-with-stash merge and return-without-stash copy: `devices/` is no longer copied or
  merged between folders. The app folder's own `devices/` still moves into and out of `.local-home/` through
  `moveDataEntries`, which is correct. `sourceOnlySummary` never counted `devices/`, so no pointless prompt appears.
  The backup and offline copies still include `devices/`, but the return-without-stash copy filters it out.
- `lockTick`: a held lock beats; a failed beat drops it and takes it back by token on the next tick; a holder that
  died is taken over within one tick (same host, dead pid) or within `LOCK_STALE_MS` plus a tick (a live or hung pid).
  A thrown tick is caught and logged.
- `.ebiki-store/` and `store-device.json` are gitignored and watch-ignored, so the per-device folder causes no HMR
  churn.
- `activeDevices` writes nothing. An unreadable or future-dated signature counts as active, so a failed read is
  never treated as a computer that has gone.
