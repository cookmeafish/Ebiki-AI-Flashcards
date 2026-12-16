# Review B2: re-check of commit 7689ba242 against review B, and what the redesign added

Scope: `git diff b3ca22d88 7689ba242`, the full `src/server/writerLock.js` and `src/server/deviceIdentity.js`, their
tests, the device block in `vite.config.js` ("The device registry") and the mirror's `storeDir` use. Earlier review:
[review B](2026-12-16-p3prep-review-b.md). Design: [Phase 3 prereqs plan](../plans/2026-12-16-card-store-phase3-prereqs.md),
"Redesign after the two reviews".

Reproductions are scratch scripts outside the repo, in `/tmp/claude-1000/s/787807346055/scratchpad/b2/`
(`repro.mjs`, `pingpong.mjs`, `mutex.mjs`). Run each with `node <file>`. Nothing was added to the worktree except
this file.

`npx vitest run src/server`: 26 files, 338 tests, all pass.

Counts: 1 high, 3 medium, 4 low new findings.

## Review B findings: verdicts

| Finding | Verdict | Evidence |
|---|---|---|
| H1. Same-name machines sharing one app folder churn ids | Fixed, with a gap | `identity.json` is keyed `byMachine[<machine hash>]`, so two hashed machines keep one entry each, and only the lock holder writes it. A reader never mints. The gap: when a machine id cannot be read, the `none` entry and the "one entry there is" rule hand another machine's id over (new M1 below). |
| H2. Two servers on one computer both writers (lock folder followed the id) | Fixed | The lock folder is `hostStoreDir(localDir, host)`, which does not depend on the id. Two servers on one computer always meet one `.writer`. |
| H2 cause 1: uneven machine-id reads | Fixed | The lock no longer depends on the id. A writer with `''` takes the one entry, or refuses when several exist. |
| H2 cause 2: torn or corrupt identity file, no read-back | Fixed | Only the lock holder writes `identity.json`. A non-JSON read is read again after 300 ms. A reader never sets a file aside (`write: false` returns null). |
| H2 cause 3: older build beside a new one | Partly | `acquireWriterLock` refuses while a fresh `.ebiki-store/.writer` of a live local pid exists. It is only checked at acquire. If the new build wins first and an older build starts afterwards, both write. `repro.mjs` R5: new holds, older build also holds, new beat still ok. Low, because it needs a rollback or two builds side by side. |
| M1. Mutex put-back loses mutual exclusion | Partly | The aside file is no longer deleted, and an exclusive create puts it back where links fail. That removes the "no links = two holders" case. The window between B's `renameSync` and its put-back is still there: a third taker can create the mutex in it, and then the first holder and the third are both inside. `mutex.mjs` prints `mutex now: C` with the first holder's mutex left in `.stale.tmp`. Needs a stale mutex plus three takers in a few milliseconds. Low. |
| M2. Refused server does a sync acquire every 10 s | Partly | A refused server now reads the lock first (`lockLooksHeld`) and acquires only when it looks free or stale. One token per run, so tmp names repeat. Still a synchronous read on the app folder every 10 s, with no back-off. Acceptable. |
| M3. A new id strands its `<id>/` folder | Fixed for ids, deferred for renames | The folder no longer follows the id. A computer RENAME still gives a new folder; the plan's Phase 3 gate covers adopting it. See new M2 for a case where the name changes much more often than "rename". |
| L1. One-time new id on upgrade | Accepted, unchanged in kind | Every existing install mints a new id once (`fresh(legacyId())` keeps the old id only as `copiedFrom`). One stale `devices/<old>.json` per computer for 14 days. |
| L2. 32-bit Node reads no MachineGuid | Fixed | `%SystemRoot%\System32\reg.exe ... /reg:64`. From a 32-bit process the path is redirected to SysWOW64, but `/reg:64` still reads the 64-bit view. |
| L3. Sync `execFileSync` at start | Not fixed, accepted | Still one call with a 3 s cap at start. Bounded. |
| L4. Stray `*.tmp` from crashes | Deferred with reason | The plan moves the sweep to Phase 3. Harmless until then. |
| L5. Old `.ebiki-store/.writer` and `anki-mirror/` | Partly | Comments updated, the old lock is now consulted (see H2 cause 3). The old mirror is still orphaned disk space with no cleanup. |
| Raw machine id never reaches a file or log | Holds | Only `machineHash` (HMAC with a fixed key, 16 hex) is passed on. `readMachineId` swallows every error, `execFileSync` has stderr ignored, the identity error log prints only `e.code`. The lock record carries no machine value. |

## New findings

### High

#### N-H1. Two same-name machines on one shared app folder take each other's FRESH lock, so the writer flips back and forth

- Where: `writerLock.js` `acquireWriterLock`, the "carried along by a copied app folder" rule and the same-host rule;
  `lockLooksHeld` returns false in the same cases.
- The redesign puts same-name machines in ONE host folder and promises "one writes, the other reads". The lock cannot
  tell them apart: the record has the same `host`, and nothing names the machine.
  1. Different mount paths (drive letter on one, UNC or `/mnt/...` on the other, which is normal): the record's `dir`
     is a path the other machine cannot stat. `lockLooksHeld` says "not held", and `acquireWriterLock` reads it as a
     copied folder's lock and takes it over, fresh or not. On the next tick the first machine loses its beat, sees the
     same thing, and takes it back. `pingpong.mjs`: `A:won B:won A:lost B:held A:won B:lost A:held B:won A:lost`.
     Every "won" re-decides the identity, signs `devices/`, and refreshes the Anki mirror with that machine's Anki
     (the shared mirror flips between two collections).
  2. Same mount path: `lockLooksHeld` protects it, but any tick where its read fails (a Windows sharing violation
     while the holder's beat renames, an SMB hiccup, a torn read) or where the two clocks are more than 30 s apart
     falls through to `acquireWriterLock`. There the same-host rule checks the other machine's pid in THIS machine's
     process table, finds it dead, and takes over a fresh lock. `repro.mjs` R2: B acquires over A's fresh lock.
- Why high: this is exactly the Phase 3 gate scenario. In Phase 3 both machines would act as the writer in turns
  (driving Anki, sending an outbox, writing the shared host folder's state), which the one-writer rule exists to stop.
  Today it costs a flapping signature and a mirror that keeps being rebuilt.
- Fix: put the machine hash (the same keyed HMAC, or `none`) in the lock record. Same host AND same machine hash: the
  pid rule and the copied-folder rule apply as now. Same host but another machine hash (or one side unknown): treat it
  as another computer (fresh refuses, stale is taken over), and never apply the copied-folder rule to it. Mirror the
  same in `lockLooksHeld`. Test: two machine hashes, one folder, two mount paths, both alive and fresh, many ticks:
  exactly one writer and no "lost". Also consider new M2's fix, which removes most same-folder cases altogether.

### Medium

#### N-M1. A machine whose id cannot be read takes, or hands over, another machine's device id

- Where: `deviceIdentity.js` `loadIdentity`, the `none` adoption and the "unreadable: the ONE entry there is" rule.
- In a host folder shared by two same-name machines:
  - Machine 1 starts with its machine id unreadable (the 3 s `reg` timeout under load, a container or image with no
    `/etc/machine-id`) and saves its entry under `none`. Machine 2 later becomes the writer with a readable id, finds no
    entry of its own, and ADOPTS the `none` entry as "mine, saved while my id was unreadable". `repro.mjs` R3: both
    machines get `s1g51fjprb`.
  - Machine 1 saved a hashed entry. Machine 2 cannot read its id and becomes the writer: one entry exists, so it takes
    it. `repro.mjs` R4: both get the same id.
- Effect: two computers sign as one device. From Phase 3 on, one device log fed by two computers, which is what the id
  exists to prevent.
- These rules are right for the single-machine case they were written for. They are wrong only where a host folder can
  hold another machine's entry, which the redesign made possible.
- Fix: record in the lock or the identity file whether this host folder has ever seen two machine hashes (or count
  distinct hashes across `byMachine`). With more than one machine seen, an unreadable id gets NO id (read only), and a
  `none` entry is adopted only when no other machine has ever written here. Keying the folder by machine hash (N-M2)
  removes the shared case. Test: R3 and R4 above must give two ids or no id, never one id for two machines.

#### N-M2. The store folder follows `os.hostname()`, which on macOS changes with the network

- Where: `vite.config.js` `deviceHost = os.hostname()` into `hostStoreDir`.
- On a Mac with no fixed HostName, `os.hostname()` follows the network (the DHCP or local network name), so the same
  computer can get a different name at home and at work. Each name is a new `host-<key>/` folder: a new id (the old
  `store-device.json` `byHost[newname]` is empty, so not even `copiedFrom`), a full new Anki mirror, and in Phase 3 an
  outbox left behind at each change. Two servers on one Mac started on two networks hold two locks: two writers.
- On Linux the name can also change while servers run (`hostnamectl`), with the same two-writer result.
- The plan treats a rename as rare and defers adoption to Phase 3. On macOS it is routine, so the gate "an outbox left
  by a renamed computer is adopted" would run often, and the two-writer window is not covered by any gate.
- Fix: key the folder by the machine hash when it can be read, and by host name only when it cannot (record the
  host name inside for display). That also gives same-name machines separate folders, removing N-H1 and N-M1 for every
  machine with a readable id. On macOS, `scutil --get LocalHostName` (or ComputerName) is steadier than
  `os.hostname()` if a name is still wanted.

#### N-M3. A read-only same-name machine compares its own Anki with the OTHER machine's mirror

- Where: `vite.config.js` `createAnkiMirrorRoute({ storeDir: lockDir, ... })`, used by every server, writer or not.
- The reader machine's page reports its own Anki answers to `/api/anki-mirror`, which compares them with the mirror the
  writer machine built from a different collection, and appends the differences to `logs/anki-mirror.log` (also in the
  shared app folder, appended by both machines). Today that is only noise in a shadow log. In Phase 3, when the mirror
  is READ, the reader would treat the other machine's cards as its own.
- Fix: the route should answer "not the writer" (no compare, no log) when this server does not hold the lock, or the
  mirror should record the machine hash it was built on and the route should skip a mirror from another machine. Add
  this to the Phase 3 gates.

### Low

#### N-L1. The lock record's `deviceId` is written before the id is decided and never updated
- `holdLock` passes `identity?.deviceId || ''` to `acquireWriterLock`, then calls `decideIdentity(true)`. The record's
  `deviceId` is fixed in the `record()` closure, so it stays `''` (first start) or the read-only value for the whole run.
  Nothing reads it today (grep: no reader), so harmless, but it should not be trusted later. Either drop the field or
  pass a getter.

#### N-L2. A reader keeps a stale identity
- `holdLock` re-reads the identity only when it is null. If the writer on the same computer later mints a new id (a
  copy is detected), the reader's `/api/devices` `self` stays the old id until it becomes the writer. A server that lost
  the lock also keeps its old value. Nothing writes with it; re-read on each refused tick (cheap: the file is small)
  or clear it on loss.

#### N-L3. Mutex window (from review B M1) still open
- See the table. `mutex.mjs` shows the first holder and a third taker inside together. Damage is a holder losing its
  lock, not two lock files. A compare-and-delete that never moves a mutex it has not proven stale under its own name
  closes it.

#### N-L4. An older build started after the new one also becomes a writer
- See the table, H2 cause 3. The legacy lock is checked only in `acquireWriterLock`, not on each beat. Check it in
  `lockTick` while held, and give way (or refuse to sign) while a fresh older lock of a live local pid exists.

## Checked and sound

- Two servers on one computer: one host folder, one `.writer`, whatever ids they believe they have.
- The identity file is written only by the lock holder; a reader returns null instead of minting or setting a file
  aside; a non-JSON read is read again after a pause.
- A copied app folder on the same machine: `lockLooksHeld` skips the carried lock (another dir, not the same file) and
  `acquireWriterLock` takes it over; the original's lock file is never touched. `loadIdentity` sees the original's
  `identity.json` still naming the old id and mints a new one with `copiedFrom`.
- Same folder by another path on one machine: compared as files (`sameFile`), so a symlinked path keeps the lock and
  the id.
- An own entry this build cannot read: no id, nothing written.
- The machine hash is keyed (HMAC); the raw machine id never reaches a file, log or error message.
- The Anki mirror refresh still checks `isOurs()` on disk before and after its read.
