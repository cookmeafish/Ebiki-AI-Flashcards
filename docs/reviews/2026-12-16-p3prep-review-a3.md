# Data-safety review A3: the second round in 99c3ae3d7 (2026-12-16)

Scope: `git diff 7689ba242 99c3ae3d7`, the full `src/server/writerLock.js` and `src/server/deviceIdentity.js`, the
device block in `vite.config.js`, and the plan's "Second round, after the second reviews". Repro scripts (plain node,
real files in temp folders, never committed) are in `/tmp/claude-1000/s/787807346055/scratchpad/rev2/`:
`twopath3.mjs` (twopath.mjs on the new API), `mutex.mjs`, `none.mjs`, `upgrade.mjs`, `sibling.mjs`.
`npx vitest run src/server`: 26 files, 348 tests, all pass.

Correction to A2 L2: the Phase 1 identity on `app-expansion` is the byHost version WITHOUT a machine hash (78938fad1 is
only on this branch). The finding stands: that build is the one people upgrade from.

Result: every A2 high and medium is fixed. One new medium (the upgrade rule can give two machines one id, in a race)
and three lows.

## A2 findings

| Finding | Verdict | Evidence |
|---|---|---|
| H1 two mounts: lock ping-pong and an id per tick | Fixed | `sameFolder` adds a probe (writerLock.js:63-70), used in the takeover (:245) and the identity copy check (deviceIdentity.js:171). `node twopath3.mjs`: s1 writer on every tick, s2 refused, handovers keep the id, "distinct ids: 1" (was 15). No probe or tmp file left in the store folder after the run. |
| M1 same-name machines: other machine's pid asked here | Fixed | Folder per machine (`storeDirFor`, writerLock.js:45-48); the record carries `machineHash`, and the pid and copied-folder rules apply only when `sameMachine` (:74, :242). Leftover for two same-name machines that BOTH cannot read their machine id: new L2. |
| M2 'none' entry adopted by the wrong machine | Fixed | deviceIdentity.js:93 `if (!mh) return null`; no 'none' entry, no "one entry" guess. `node none.mjs` now stops at A's first start: `loadIdentity` returns null (no id, nothing written). |
| L1 stale-mutex put-back window | Accepted with reason | Unchanged (writerLock.js:153-172); `node mutex.mjs` still prints "two holders = true". The plan accepts it: two takers inside one rename, the lock file is still judged under the mutex, worst case a `*.stale.tmp`. Agreed, as long as Phase 3 never uses this mutex as an outbox's only guard. |
| L2 upgrade gives a new id labelled copiedFrom | Fixed, with a new problem | deviceIdentity.js:149-158 keeps the Phase 1 id for this host and folder (`upgradedFrom`), unless a sibling store folder holds it. The sibling check is not atomic across machines: new M1. |
| L3 older build started after this one | Accepted with reason | The plan accepts it: older builds keep their own id and mirror path and store no answers. |
| L4 crashed holder delays by 30 s | Accepted with reason | Unchanged (`lockLooksHeld`, writerLock.js:79-87). Delay only. |

Raw machine id: still never written, logged or shown. The new `EBIKI_DEVICE_MACHINE` fixture variable goes through
`machineHash` like the real id (vite.config.js); the new log line names no value.

## New findings

### Medium

#### M1. The upgrade rule can give two same-name machines one id, for good (REPRODUCED, needs simultaneous first starts)
- Where: deviceIdentity.js:101-111 (`heldBySibling` reads the other machine folders' `identity.json`) and :153-157
  (adopt the Phase 1 id when no sibling holds it).
- Why it is possible: the Phase 1 `store-device.json` has one entry per HOST NAME, so two same-name machines on one
  shared app folder already ran with one id under that build. After the update both restart. Each machine decides in its
  own folder under its own lock; nothing spans the two machines. If both read the siblings before either saves, both
  adopt the old id. After that the entry exists and `heldBySibling` is never asked again, so the shared id stays.
- Repro: `node upgrade.mjs` (B's directory listing runs before A's save lands): "A: k7k7k7k7k7  B: k7k7k7k7k7 -> TWO
  MACHINES, ONE ID", and later starts keep it. In order (no race), B correctly mints a new id.
- Why it matters: the id keys each device's own log in later phases ("two computers must never share one"). Rare: two
  same-name machines, one shared app folder, first start after the update within the same instant (a shared folder
  updates once, so a restart of both together is plausible).
- Fix: make it impossible rather than unlikely. Re-check at every start while the entry is `upgradedFrom`: if a sibling
  holds the same id, the machine whose folder entry is LATER (by `createdAt` written at adoption, ties by machine
  hash) mints a new one. Or adopt the old id only when the legacy file shows exactly one machine used it (no way to tell
  in the byHost shape: then adopt only when no other `machine-*` folder exists at all, and mint otherwise).

### Low

#### L1. The sibling-lock scan is check-then-act across two lock files: two writers on one computer if both servers start in the same instant (REPRODUCED)
- Where: writerLock.js:213-224 (scan) then :227 (create in our own folder); `beat()` never scans again.
- Scenario: two servers on one computer, one reads the machine id (`machine-<hash>/`), the other's `reg.exe` times out
  (`host-<key>/`). Both scan before either lock exists, both create in their own folder, and both stay writers for the
  whole session.
- Repro: `node sibling.mjs`: "X writer: true  Y writer: true -> two writers on one computer", "after beats, still
  both: true true". Without the race, the second one is refused (checked).
- Effect: the server without a machine id has no device id, so it signs nothing; both refresh a mirror from the same
  Anki into separate folders. Harmless now; Phase 3's gate "a server with no device id records no answer" covers it.
- Fix (cheap): re-scan siblings in `beat()` and give up the lock when a fresh live sibling of this machine exists whose
  folder is the machine folder (the machine folder wins over the host folder).

#### L2. Two same-name machines that both cannot read their machine id still meet in one host folder and use the pid rule
- Where: writerLock.js:74 (`sameMachine`: two records without a hash count as the same machine), :246.
- Scenario: both machines' ids unreadable (Linux without `/etc/machine-id`, a locked-down Windows): both use
  `host-<key>/`, each counts the other's lock as its own machine, and a foreign pid is "dead" here, so a race or a
  clock gap over 30 s lets one take over the other's fresh lock (A2 M1, narrowed to this case). Neither has a device
  id, so only the mirror is affected.
- Fix: none needed before Phase 3 if the no-id gate holds; note it in the plan's accepted list.

#### L3. A reader's identity check can write a probe file into the store folder
- Where: deviceIdentity.js:171 runs `sameFolder` (which creates and removes `.same-*.probe`) also when `write` is false.
- Effect: a refused server, which should only read, makes and removes a tiny file each time it re-reads its id while
  its entry names another path. Removed in `finally`; only a crash between the two steps leaves one (no sweep yet). The
  probe cannot be fooled in practice (12 random hex characters, never looked up before, so no negative cache on SMB).
- Fix: skip the probe when `write` is false and answer null (the writer decides), or include `.same-*.probe` in the
  Phase 3 tmp sweep.

## Checked and found sound
- The probe: the name is random and unique per call, made with an exclusive create, removed in `finally`; a missing or
  unreadable other folder, or a probe that cannot be made, is "not the same folder" (the safe side for the copy rule:
  a takeover only of a lock whose folder really is another, and only for the same machine). No probe leftovers after
  the two-mount run.
- Two servers of one machine at one path, or at two paths: one lock, one id (twopath3.mjs).
- A Mac whose host name changes: same machine folder; a lock with the old name counts as another host, so only its beat
  counts (no wrong pid kill, at most a 30 s wait).
- A copied app folder to another machine: its own `machine-<hash>/` folder is empty, so a fresh id; the carried folder
  is never used. On the same machine: the copy check mints, the carried lock is taken over after the probe fails.
- An older build's `.ebiki-store/.writer` (no `machineHash`, same host) refuses this server while fresh and alive.
- Unreadable machine id: no device id, nothing written to `identity.json`, the data folder not signed.

## Round 4: commit 4470e6559 (A3 M1 tie-break, B3 L5 probe retry)
Scope: `git diff 99c3ae3d7 4470e6559`. `npx vitest run src/server`: all pass. Repro:
`/tmp/claude-1000/s/787807346055/scratchpad/rev2/upgrade4.mjs` (three same-name machines adopt the Phase 1 id at the
same instant, then decide 12 more times in mixed order) and `upgrade.mjs` re-run.

- **A3 M1: fixed.** After the race all three hold `k7k7k7k7k7`; at the next decision the two larger hashes mint and
  the smallest keeps it. Over 12 decisions each machine had exactly ONE id (`k7k7k7k7k7  q76mx59jmj  t3hawsbebk`).
  `upgrade.mjs`: "later starts keep it: A k7k7k7k7k7  B 0r18mftggt".
- **No flip-back.** A minted entry carries `copiedFrom`, never `upgradedFrom`, so it is never re-judged; the smallest
  hash only re-mints if a SMALLER key holds the id, and those keep it. The order is fixed (hex strings), so every
  machine reaches the same answer in any order.
- **Both new is possible in one harmless case only:** a store folder left by a machine that no longer runs (retired, or
  carried in by a copy) with a smaller hash holding the id makes every live machine mint. Then the old id belongs to
  no live machine and its signature ages out. Not a safety problem.
- **The signing re-check** (vite.config.js heartbeat, `decideIdentity(true)` after `isOurs()`) closes the window before
  the first signature: the adoptions are saved synchronously, so the second decision a second later sees them.
- **Probe retry: one cost, no new safety risk.** The 1.5 s wait is `Atomics.wait` on the main thread. It runs only when
  the probe is not seen at first and the other folder exists: once for a genuinely copied folder (a carried lock or the
  identity copy check). It runs every 10 s only for a refused server on a second mount whose listing keeps lagging,
  because `lockLooksHeld` has no probe and sends it to `acquireWriterLock` every tick. Then all requests stall 1.5 s
  every 10 s. Low; fix by letting `lockLooksHeld` accept a holder of this machine (`machineHash` equal) whose `dir`
  differs, so only a stale or copied lock reaches the probe. The retry also lowers the risk it was added for: a missed
  probe on a lagging share would otherwise take over a live lock.
