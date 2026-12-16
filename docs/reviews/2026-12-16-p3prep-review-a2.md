# Data-safety review A2: the redesign in 7689ba242 (2026-12-16)

Scope: `git diff b3ca22d88 7689ba242`, read in full: `src/server/writerLock.js`, `src/server/deviceIdentity.js`, their
tests, and the device block in `vite.config.js` (lines 2886 to 3026). Checked against my first review
([review A](2026-12-16-p3prep-review-a.md)) and the plan's "Redesign after the two reviews" section. Repro scripts (plain
node, real files in temp folders, never committed) are in `/tmp/claude-1000/s/787807346055/scratchpad/rev2/`:
`twopath.mjs`, `mutex.mjs`, `none.mjs`. `npx vitest run src/server`: 26 files, 338 tests, all pass.

Counts: 1 high, 2 medium, 4 low (new). Of the 9 earlier findings, 4 are fixed, 4 partly, 1 not fixed.

## Earlier findings

| Finding | Verdict | Evidence |
|---|---|---|
| H1 identity file lost updates | Fixed | Only the lock holder writes `identity.json` (`loadIdentity({ write })`, vite.config.js:2914-2944: `decideIdentity(true)` only after `lock.ok`); a reader with no entry returns null and never mints (deviceIdentity.js:120,144,150,160). Two servers on one computer always meet one lock (`hostStoreDir` by host name). One gap remains: see new H1 below (two paths) and new M2 ('none' entry). |
| M1 same-name machines swap ids | Fixed | Entries keyed by machine hash (`byMachine`, deviceIdentity.js:124,133). Test "two same-name machines sharing this folder alternate many times: exactly two ids". |
| M2 id churn (two paths, rename, hash-less) | Partly | Two paths: compared by dev+inode (deviceIdentity.js:159, writerLock.js:208). Works for symlinks and one mount; FAILS where the two paths give different `dev` (two mounts of one share): new H1. Host rename: still a new host folder and a new id; deferred to the Phase 3 gate "an outbox left by a renamed computer is adopted" (plan line 122), acceptable while nothing is stored. Hash-less entry: fixed (adopted, line 142), but see new M2. |
| M3 stale mutex, two holders | Partly | Staleness now uses the taker's own time in the mutex with `Math.abs` (writerLock.js:116-119): fixes the file-server clock case. The aside copy is no longer deleted (line 136-139). But moving a fresh mutex aside still opens a window in which a third taker creates one: `mutex.mjs` prints "two holders = true" (T3's mutex on disk, T1's kept aside, T1 still inside). See new L1. |
| M4 own entry this build cannot read | Fixed | deviceIdentity.js:141 returns null without writing; test "an own entry this build cannot read: no id this session, the file untouched". Small leftover: a `byMachine` that is not an object (an array from a future build) is treated as empty and replaced (line 124, 129). Low, not listed separately. |
| L1 failing beat keeps the lock | Not fixed | writerLock.js:169 still keeps a lock whose beat failed while the file is ours. Not in the plan. Fine for Phase 2 (writers check `isOurs()` on disk before writing); Phase 3 should carry the holder token into every outbox write. |
| L2 older build beside this one | Partly | A fresh `.ebiki-store/.writer` of an older build blocks the ACQUIRE (writerLock.js:186-189). An older build started AFTER this one still takes its own lock and both sign: the holder never looks at the legacy lock again (not in `beat()`). New L3. |
| L3 reg / ioreg through PATH | Fixed | deviceIdentity.js:65 `%SystemRoot%\System32\reg.exe ... /reg:64`, :70 `/usr/sbin/ioreg`. |
| L4 unsalted machine hash | Partly (deliberate) | Now an HMAC with a fixed app key (line 47-50), so it cannot be matched to a plain hash of the id; it is still the same value in every app folder of that computer. The plan explains why a per-file salt was not taken (a re-key would bring back churn). Acceptable. |

Raw machine id: never reaches a file, a log line or an error. `readMachineId` returns only the parsed value and
swallows every error; `execFileSync` runs with stderr ignored; vite.config.js passes it straight into `machineHash`;
`loadIdentity` only sees the HMAC. Checked every `console.log` in the device block.

## New findings

### High

#### H1. One app folder reached by two paths with different `dev`: the two servers steal the lock from each other every tick, and a new id is minted at every steal (REPRODUCED)
- Where: writerLock.js:204-208 (the copied-folder rule is now `!sameFolder && !sameFile`; the device-id condition
  `h.deviceId !== deviceId` was dropped), writerLock.js:59 (`lockLooksHeld` returns false for the same reason),
  deviceIdentity.js:157-175 (the identity copy check: the old path's file is readable and names the same id, so it
  counts as a COPY).
- Scenario: one computer, the owner's server and another server (or the app window and a second launch) reach one app
  folder by two mount paths whose `stat` gives a different `dev` (two mounts of one share on Linux or macOS, where a
  second mount becomes `share-1`). Neither path string nor dev+inode match, so each server treats the other's fresh
  lock as "carried along by a copy" and takes it over; each win runs `decideIdentity(true)`, which sees the entry's
  `dir` as another folder, finds the same id in "the old file" (it is the same file) and mints a new id. In the server
  that is `lockTick` every 10 s: beat fails, `onLost`, next tick steals back, `onWon` signs `devices/<new id>.json`.
- Repro: `node twopath.mjs` (fs proxy: one real folder, two paths, the second path's `stat` reports `dev + 1`). Six
  ticks: both servers report writer on EVERY tick, and 15 distinct ids in 6 ticks plus 3 handovers.
- Before this commit the same setup gave ONE id and one writer (same id in the lock = not a copy). The plan's own fix
  for review A M2 assumed dev+inode is enough; it is not where a path crosses mounts.
- Same rule, same-name machines: two cloned machines on one shared app folder at DIFFERENT mount paths share the
  host folder, but each reads the other's lock as a copy and steals it, so both are writer in turn (ids stay stable:
  they are keyed by machine hash). That breaks "one writes, the other reads only" in the plan and puts two Ankis' mirrors
  through one `anki-mirror/` folder.
- Fix: never call another folder a copy on path or inode alone; prove it. Put a random probe file in this folder and
  look for it through the other path (`existsSync(join(h.dir, probe))`): found = same folder. Do the same in the
  identity copy check. Keep a positive copy sign as well (another id in the lock, as before). Add a test with an fs
  whose second path reports another `dev`.

### Medium

#### M1. Same-name machines: the lock's same-host rule asks the OTHER machine's pid on this machine
- Where: writerLock.js:209 (`h.host === host` then `isPidAlive(h.pid)`), and :203 (freshness by this machine's clock
  against the other machine's `beatAt`).
- Scenario: the plan now puts two same-name machines in ONE host folder on purpose. "Same host" no longer means "same
  computer". A pid from machine B is almost never alive on machine A, so any path that reaches `acquireWriterLock`
  while B's lock is fresh takes it over. Today `lockLooksHeld` screens most starts, so it needs either a race (B creates
  its lock between A's look and A's acquire) or clocks more than 30 s apart (then each judges the other's beat stale,
  and they steal from each other every tick, as in H1).
- Repro (by reading, plus the H1 script's ping-pong pattern): with clocks 31 s apart, `lockLooksHeld` returns false for
  both (`Math.abs(now() - beatAt) >= staleMs`), acquire takes over, the other's beat fails, it steals back.
- Fix: put the machine hash in the lock record and treat "same host name, other machine hash" like another computer
  (fresh refuses, never a pid check). For clock skew between same-name machines, judge freshness by change, not by
  time: a lock whose `beatAt` value changed since the last look is alive.

#### M2. The 'none' entry is adopted by WHICHEVER same-name machine reads its id first (REPRODUCED)
- Where: deviceIdentity.js:142-147 (adopt `map[NONE]` under this machine's hash) and :136-137 (machine id unreadable
  now: use the 'none' entry or the ONE entry there is).
- Scenario: two same-name machines on one shared app folder. A's first start had `reg.exe` time out (3 s cap at a busy
  Windows start), so A's entry is saved under 'none'. B later holds the lock, reads its hash, and adopts A's id. A's next
  start finds no 'none' and no entry for its hash and mints a new one. The reverse also happens: B saved, A starts with
  its id unreadable, finds ONE entry (B's) and runs as B.
- Repro: `node none.mjs`: "B takes the lock later: j2bkf2qbrp (SAME id as A)", then "A next start ... (minted: A lost
  its id to B)".
- Why it matters: today B signs A's `devices/` file. From Phase 3, if the reader's outbox or the drain is keyed by id,
  B could send answers A recorded into B's Anki, or A's queued answers stay under an id that is now B's.
- Fix: with the machine id unreadable, never save an entry (no id this session, retried next start), and never use an
  entry that is not under this machine's hash. Then 'none' and the "one entry" guess are not needed. If the 'none' path
  must stay for machines that never give an id, adopt it only when no other machine hash is saved in the file.

### Low

#### L1. The stale-mutex put-back still leaves a window with two holders (REPRODUCED)
- Where: writerLock.js:128-141.
- Scenario: T2 judges an OLD mutex stale; T1 meanwhile replaced it and is inside; T2 moves T1's fresh mutex aside; T3
  creates one in the empty place before T2 puts T1's back. T2 keeps T1's aside (no longer deleted), but T1 and T3 are
  both inside, and T1's `dropMutex` leaves T3's alone. The aside file is also never removed (a stray `*.stale.tmp`;
  the plan defers the tmp sweep to Phase 3).
- Repro: `node mutex.mjs`: "mutex on disk now: T3 | T1 mutex kept aside as [ 'T1' ] ... two holders = true".
- Effect: needs three takers within milliseconds of a stale mutex; at worst a holder loses its lock for one tick
  (the lock file itself is still created exclusively). Fine now; the outbox must not reuse this mutex as its only guard.
- Fix: never rename a mutex that is not the one you judged. Judge by content you can claim: e.g. `rename` the stale
  mutex only to a name derived from its own content (`<mutex>.<hash of seen>.stale`), so two takers of the same old
  mutex collide on one aside name and a fresh mutex (other content) is never moved.

#### L2. Every upgrade from a Phase 1 build gives every computer a new id, labelled as a copy
- Where: deviceIdentity.js:96-104 and :151 (`fresh(legacyId())`: the old id becomes `copiedFrom` and a NEW id is
  drawn; test "the older builds' store-device.json entry ... is named as copiedFrom").
- Scenario: Phase 1 is already on `app-expansion` (78938fad1 is in it). After this upgrade each computer signs
  `devices/<new id>.json` with `copiedFrom: <old id>`, and its old signature stays "active" for 14 days
  (`activeDevices`). The deviceRegistry header says later phases read signatures "to refuse a store switch while an
  old build still uses the folder": the left-behind old signature (old `appVersion`) could read as an old build for
  two weeks.
- Fix: either keep the legacy id when its entry names this folder and (where saved) this machine hash, or record it as
  `upgradedFrom` rather than `copiedFrom`, and have Phase 3 judge "an old build uses this folder" by a recent
  `lastSeen`, never by the 14-day active window.

#### L3. An older build started AFTER this one still becomes a second writer
- Where: writerLock.js:186-189 (the legacy check runs only in `acquireWriterLock`; `beat()` never looks).
- Scenario: the update rollback or a second checkout starts an older build while this server already holds the new
  lock. The older build locks `.ebiki-store/.writer`, never looks in `host-*/`, and both sign `devices/` (two ids for
  one computer) and both refresh a mirror. Harmless while nothing stores answers.
- Fix: while it holds the new lock, also hold (create and beat) the legacy `.ebiki-store/.writer` with the same token,
  so an older build is refused by its own rule.

#### L4. A refused server waits up to 30 s behind a crashed holder on its own computer
- Where: writerLock.js:54-61 (`lockLooksHeld` checks only freshness, never the pid), used first in vite.config.js:2934.
- Scenario: the writer crashes; the other server on the same computer keeps reading the lock as held until its `beatAt`
  is 30 s old, although `acquireWriterLock` would take a dead pid's lock at once. No data risk, a short delay only. Say
  so in the comment, or skip the look when the holder is on this host and its pid is dead (once M1 above makes "this
  host" mean this machine).

## Checked and found sound
- Two servers on one computer at one path: one lock (`host-<key>`), the reader never writes `identity.json`, the
  winner of a later takeover reads the same entry and keeps the id (no mint).
- Two computers with different names on one shared app folder: separate host folders, locks and identity files;
  another computer's older-build lock is not respected (correct).
- A copied app folder: same machine = new id (`copiedFrom`), cloned machine = no entry for its hash = new id, the
  carried lock is taken over. A moved folder keeps its id. A copy whose original's drive is missing mints (safe side).
- Windows: host folder name is case-folded; `reg.exe` by full path with `/reg:64` also works from a 32-bit node (the
  64-bit view is asked explicitly); a torn identity read is read again after 300 ms before it counts as damaged, and a
  reader never sets a damaged file aside.
- Crash mid-write: `identity.json` goes through `writeFileAtomic`; a crashed taker's mutex goes stale by its own time
  after 5 s; leftover `*.tmp` files are harmless until the Phase 3 sweep.
- `.ebiki-store/` is gitignored; no path is built from the host name (hash only) or from file text.
