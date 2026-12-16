# Data-safety review A: card-store-p3prep (2026-12-16)

Scope: `git diff app-expansion...card-store-p3prep -- src vite.config.js dev` (deviceIdentity.js, writerLock.js,
deviceRegistry.js, the vite.config.js wiring). Read-only review. The repro script is
`/tmp/claude-1000/s/787807346055/scratchpad/rev/repro.mjs` (plain node, real files in a temp folder). The existing
tests pass (`npx vitest run src/server/deviceIdentity src/server/writerLock src/server/deviceRegistry`: 69 of 69).

Why it matters: Phase 3 keeps unsent study answers in `.ebiki-store/<deviceId>/`. Any path that gives a computer a
NEW id at a later start strands the old folder's outbox (nothing names it any more); any path where two servers run
under two ids, or two writers share one folder, can lose or double-send answers.

Counts: 1 high, 4 medium, 4 low.

## High

### H1. The identity file is read-modify-write with no lock: concurrent savers lose each other's entry (REPRODUCED)
- Where: `src/server/deviceIdentity.js:125-128` (`save`: `writeFileAtomic`, then re-read and check only our own
  entry), used by `:153`, `:162`, `:183`, `:187`; also `:143-148` (corrupt path: no check at all).
- Scenario 1 (two computers, one shared app folder): A and B start at about the same time. B reads the file before A's
  write lands, A writes `{A}` and verifies it (passes), B writes `{B}` built from its old read and verifies it
  (passes). A's entry is gone. A runs this session as id X; at A's next start there is no entry for A, so it mints a
  new id Z. X's store folder (and from Phase 3 its outbox) is orphaned. Repro R1: A=`k5qfxsf5p6`, B ok, A restart
  minted `qqfxwhs814`.
- Scenario 2 (two servers, one computer, e.g. 3000 and 3001 started together right after this upgrade, when every
  old entry lacks `machineHash` and is re-minted): both mint, both verify their own write before the other's lands,
  and they run under TWO ids with two store folders and two "writers". The first id is gone at the next start. Repro
  R2: s1=`y098y96qz0`, s2=`r48tb9chcg`, restart=`r48tb9chcg` (s1's id is lost). The corrupt-file path (`:143-148`)
  has the same race with no verification at all.
- Why the verify does not help: "my entry is there right after my write" says nothing about a write that lands one
  millisecond later from an older read.
- Fix: serialize every change to `store-device.json` under the same exclusive-create mutex pattern as the writer lock
  (re-read inside it, decide, write, release). Better still for a shared app folder: one file per host
  (`store-device/<hostKey>.json`, created exclusively) so computers never write the same file. Add a test that
  interleaves a stale read (as in repro R1/R2).

## Medium

### M1. Two computers with the same host name on one shared app folder swap ids at every start (REPRODUCED)
- Where: `deviceIdentity.js:108,149-165` (entries are keyed by host name only; the machine-hash mismatch re-mints and
  overwrites `byHost[host]`).
- Scenario: cloned VMs or images (same host name) run the app from one network folder at the same path. A starts
  (hash a), B starts (hash b, mismatch, new id, replaces A's entry), A starts (mismatch again, new id)... Repro R4:
  four starts, four ids. Each start strands the previous store folder. This is exactly the cloned case the machine
  hash was added for, now turning a shared one into permanent churn.
- Fix: key entries by host name AND machine hash when the hash is known (e.g. `byHost[host]` holding a list, or
  `byMachine[hash]`), and only re-mint when no entry with this hash exists.

### M2. Other id churn that strands a store folder: same folder by two paths, host rename, hash-less entries (R3 REPRODUCED in simulation)
- Where: `deviceIdentity.js:167-185` (move/copy decision), `:160` (hash-less entry re-minted), `:149` (host rename =
  no entry).
- Scenarios:
  - One folder reached by two paths that `realpath` does not unify (simulated with a symlink and a no-op realpath; on
    Windows a mapped drive vs its UNC path, or two drive letters on one share, is the likely real case, NOT verified
    on Windows): the old path's file IS the same file and holds the id, so every switch between the two paths reads
    as a COPY and mints a new id. Repro R3: P,Q,P,Q gave four ids.
  - Renaming the computer: no entry for the new host name, so a new id (copiedFrom the old).
  - `readMachineId` failing at first mint (3 s `reg` timeout on a busy Windows start) saves an entry without a hash;
    the next start with a hash re-mints.
- Fix: in the copy/move check, compare the old and new identity files by `statSync` dev+ino (same file = same folder,
  keep the id); when no entry exists for this host, adopt an entry with the same machine hash and same folder as a
  rename. Independently, Phase 3 needs an orphan sweep: at start, any `.ebiki-store/<id>/` outbox whose id is no
  longer this computer's but was minted on this machine (same machine hash recorded in that folder) is drained or
  adopted, never left behind silently.

### M3. The stale-mutex takeover can still give two holders (REPRODUCED for the no-hard-link case)
- Where: `src/server/writerLock.js:95` (staleness = local `Date.now()` minus the file's mtime), `:97-102` (move aside,
  put back with `linkSync`).
- Scenario a (clock skew): the app folder is on a share, so the mutex's mtime comes from the file server's clock.
  With that clock more than 5 s behind this computer, every live mutex looks stale; the content check passes (it is
  unchanged), so a second server takes a mutex that is held. With the server clock ahead, a crashed mutex is never
  judged stale and every beat answers "busy" (no harm) but every takeover stalls.
- Scenario b (no hard links: exFAT/FAT USB drives, some NAS/SMB shares; `createExclusive` itself already expects this):
  taker T2 judged the old mutex stale, T1 replaced it meanwhile, T2 renames T1's FRESH mutex aside, the put-back
  `linkSync` fails, and the aside copy is removed. T1 is inside its section with no mutex on disk; the next taker gets
  one. Repro R6: T1's fresh mutex is GONE after T2's takeover.
- Effect today: narrow (two servers on one computer racing a takeover). From Phase 3 the same mutex pattern guarding an
  outbox would lose this way.
- Fix: write a timestamp from the taker's own clock INTO the mutex and judge staleness by it (as the lock does with
  `beatAt`), with `Math.abs`; put back with `renameSync(aside, mutex)` guarded by an exclusive-create check, or never
  rename a mutex you have not first proven old by content (re-read content and mtime after the rename and only then
  delete).

### M4. An own-host entry this build cannot read is overwritten, despite "keeps what it cannot read" (REPRODUCED)
- Where: `deviceIdentity.js:90-99` (`hostMap` drops invalid entries), `:149-153` (no entry = mint and write over
  `byHost[host]`).
- Scenario: a newer build changes the entry shape (longer id, renamed field); the update guard rolls back to this
  build; this build overwrites this host's entry. After roll-forward the newer build has lost its id and its outbox.
  Repro R5: a `{deviceId: 'ABCDEFGHIJKL', v: 2}` entry was replaced by a fresh `z999q2r7f0`. Unknown top-level keys and
  OTHER hosts' invalid entries do survive (checked).
- Fix: if `byHost[host]` exists but is not valid, do not write: answer "no device id" (no writer this session, as the
  unreadable-file path does), and log it once.

## Low

### L1. A failing beat keeps the lock while its `beatAt` ages, so a takeover overlaps the old holder by up to one tick
- Where: `writerLock.js:125-133` (EPERM on the rename keeps "ours" with the old `beatAt`), `:156-160` (same host: alive
  but not fresh = taken over).
- Scenario: Windows keeps the beat rename failing (antivirus/indexer) for 30 s; the second server takes over; the
  first still believes it is the writer until its next `isOurs()`. Heartbeat and mirror do check `isOurs()` on disk
  right before writing, which keeps today's risk small.
- Fix (for Phase 3): every outbox write checks the lock on disk immediately before and records the holder's token in
  what it writes; a beat that has failed for more than half of `staleMs` should stop treating the lock as held.

### L2. Old build beside this one on the same app folder: two writer locks
- Where: `vite.config.js:2900-2913` (`.ebiki-store/<id>/.writer`); older builds use `.ebiki-store/.writer`.
- Scenario: the update rollback brings an older build back while a newer server (agent port) still runs: both hold
  "the" writer lock for the same id and both sign `devices/<id>.json`. Harmless now (atomic writes, separate mirror
  folders, older builds have no outbox), but Phase 3 should treat a live legacy `.ebiki-store/.writer` as a refusal.
- Fix: also check (read only) the legacy lock and refuse while it is fresh.

### L3. `reg` and `ioreg` are found through PATH
- Where: `deviceIdentity.js:73,77`, run from `vite.config.js:2911` with `execFileSync`.
- Scenario: on Windows a program name is also looked up in the current folder (the app folder, possibly a share), so a
  `reg.exe` placed there runs at server start. Anyone who can write the app folder can already change code, so the
  gain for an attacker is small. The call also blocks the start for up to 3 s.
- Fix: `%SystemRoot%\System32\reg.exe` and `/usr/sbin/ioreg`.

### L4. The stored machine hash is a stable, unsalted identifier
- Where: `deviceIdentity.js:56-59`, saved in `store-device.json` (which may sit on a share).
- Note: not reversible in practice (the raw ids are 128-bit), and it never appears in logs or errors (checked), but the
  same value appears in every app folder that computer ever used, so it links them. Low value to an attacker.
- Fix (optional): salt with a per-file random value kept in the same file.

## Checked and found sound
- `deviceStoreDir` accepts only a 10-character base32 id, so no path is built from file or client text; `devices/`
  file names come from validated ids only.
- First creation of the identity file and of the lock is exclusive (link or `wx`), never half-visible as a lock.
- A missing-vs-unreadable identity file is told apart: an unreadable one throws and is never rewritten; a non-JSON one
  is copied aside before it is replaced.
- Unknown top-level keys and other hosts' invalid entries survive a save (merge into the parsed base).
- `release()` and the takeover's removal act only on a lock that is still exactly ours / exactly what was judged.
- `lockTick`: a lost lock is dropped and retried with the same token; a won lock signs at once.
- `carriedEntries` keeps `devices/` out of the join copy, the join merge, the return copy-down and the return merge,
  while the app folder's own stash still moves it (same folder).
- `activeDevices`: unreadable or undated signatures count as active (a failed read is never "gone").
- `listDevices` throws on a listing failure instead of answering an empty list.
- The raw machine id is never written, logged or put in an error (exec stderr ignored, every failure answers '').
- The heartbeat never creates a missing data folder and skips offline mode and the 3 s after a switch.
