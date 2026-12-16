# Review B3: re-check of commit 99c3ae3d7 against review B2

Scope: `git diff 7689ba242 99c3ae3d7`, the full `src/server/writerLock.js` and `src/server/deviceIdentity.js`, the
device block in `vite.config.js`, and the plan's "Second round, after the second reviews". Earlier review:
[review B2](2026-12-16-p3prep-review-b2.md).

Reproductions are scratch scripts outside the repo, in `/tmp/claude-1000/s/787807346055/scratchpad/b2/`. Run each with
`node <file>`:
- `repro3.mjs`: the old R2 to R5 adapted to the new API, plus N1 to N3 below;
- `pingpong3.mjs`: the old flip test with two machine hashes, or with `none` for two unreadable ids;
- `mutex.mjs`: unchanged.

This file is the only thing added to the worktree.

`npx vitest run src/server`: 26 files, 348 tests, all pass.

Counts: no high, no medium, 5 low new findings. Every B2 high and medium is fixed for machines whose id can be read.
What is left needs an unreadable machine id, a start-up race of a few milliseconds, or a pid collision.

## B2 findings: verdicts

| Finding | Verdict | Evidence |
|---|---|---|
| N-H1. Same-name machines take each other's fresh lock, writer flips | Fixed (readable ids) | Each machine now has its own `machine-<hash>/` folder (`storeDirFor`). Even forced into one folder, the lock record carries `machineHash` and another machine counts only by its beat. `pingpong3.mjs`: `A:won B:refused A:held B:refused ...`. `repro3.mjs` R2: B refused over A's fresh lock. The flip remains when BOTH machines cannot read their machine id (new L1). |
| N-M1. An unreadable machine id takes or hands over another machine's id | Fixed | `loadIdentity` returns null when `machineHash` is empty, and reads and writes nothing. `repro3.mjs` R3/R4: the unreadable machine gets `null`, the readable one its own id. |
| N-M2. Store folder follows `os.hostname()` | Fixed (readable ids) | The folder is keyed by the machine hash. The host name is used only when the id cannot be read. |
| N-M3. A reader compares its Anki with another machine's mirror | Fixed for two machines, gate for one | Per-machine folders mean a reader of the same folder is the same machine, with the same Anki. The plan adds the Phase 3 gate. The case of two machines with unreadable ids still shares a host folder (new L1). |
| N-L1. Lock record `deviceId` written before the id is decided | Accepted with reason | Written down in the plan. Nothing reads it (grep). |
| N-L2. A reader keeps a stale identity | Accepted with reason | Written down. Nothing writes with it. |
| N-L3. Mutex put-back window | Accepted with reason | `mutex.mjs` still shows the first holder and a third taker inside together. The plan explains that the lock file is still judged under the mutex and the worst case is a stray `*.stale.tmp` plus a lost beat. I agree that is low. |
| N-L4. Older build started after the new one also writes | Partly, accepted | An older build started FIRST now makes the new one read only (`repro3.mjs` R5). An older build started after still writes beside it. The plan accepts this because older builds keep separate files (own id, old mirror path) and record no answers. Agreed. |
| Raw machine id never in a file or log | Holds | Only the HMAC is used: as a folder name, in the lock record and in `identity.json`. `EBIKI_DEVICE_MACHINE` (fixture only) is hashed too. No log line prints it. |

## New findings

### Low

#### L1. Two same-name machines that BOTH cannot read their machine id still flip the lock
- Where: `writerLock.js` `sameMachine`: two records without a hash "count as the same", and both machines use the one
  host folder.
- `pingpong3.mjs none`: `A:won B:won A:lost B:held A:won B:lost ...`. `repro3.mjs` R2b: B takes A's fresh lock.
- Why only low: neither has a device id, so neither signs `devices/`, and the Phase 3 gate says a server without an id
  records no answers. What is left is the shared host-folder mirror being rebuilt from two collections in turn, and the
  shadow log comparing against the wrong one. Both machines also need an unreadable id (no `/etc/machine-id`, a
  `reg` timeout at every start).
- Fix if wanted: a server without a machine hash refreshes no mirror, or takes the lock only by the beat rule
  (no pid rule when the hash is missing on both sides).

#### L2. Two servers on ONE machine can both be the writer if they start together and read the machine id differently
- Where: `acquireWriterLock`, the `storeRoot` sibling scan. It runs once, before the exclusive create, with no shared
  mutex, and a held lock never scans again.
- Server X cannot read the machine id (host folder), server Y can (machine folder). If Y's whole acquire runs between
  X's scan and X's create, each sees nothing in the other's folder and both win. `repro3.mjs` N1: X true, Y true, and
  X's beat still says ours.
- Low: a window of a few milliseconds, at start only, with uneven machine-id reads on one computer. Effect: X has no
  device id (no signing, no answers by the gate). Both refresh a mirror, one per folder.
- Fix if wanted: re-run the sibling scan inside `beat()` (cheap: one `readdirSync`), and give way when another
  folder's fresh, live lock on this machine is older than ours.

#### L3. Another same-name machine's lock without a hash can freeze this server when its pid is alive here
- Where: the sibling scan treats a lock with the same host and NO `machineHash` (another machine with an unreadable id,
  or an older build on another machine) as possibly ours, and judges it by `isPidAlive` in THIS machine's process
  table.
- If that pid happens to be a live process here (or one owned by another user: `EPERM` counts as alive), this server is
  refused on every tick for as long as the other machine keeps beating. `repro3.mjs` N2: a fake lock with pid 1 freezes
  a server whose own id reads fine.
- Low: needs a same-name machine with an unreadable id or an older build on the shared folder, plus a pid collision.
  Windows pid space is small, so a collision is not negligible on a busy PC.
- Fix if wanted: when OUR hash is known and the other lock has none, require more than the host name, for example the
  lock's `dir` resolving to this folder (`sameFolder`), or skip locks in `host-*` folders whose host key is ours but
  whose `dir` is not reachable from here.

#### L4. Two same-name machines upgrading at the same moment both keep the old id
- Where: `loadIdentity`, the upgrade rule (`legacyEntry` + `heldBySibling`): read the siblings, then save, with no
  lock between machines.
- `repro3.mjs` N3: both machines get `abcdefghjk` when one's save lands between the other's sibling read and save. A
  later third machine is handled correctly (new id, `copiedFrom: abcdefghjk`).
- Low: both must win their own lock within the same few milliseconds. Before this branch those two machines already
  shared that one id (one entry per host name), so this keeps the old state rather than creating a new problem. It
  should still be on the Phase 3 list: two machines with one id would feed one device log.
- Fix if wanted: after saving, read the siblings again; if another folder also claims the id, the machine with the
  higher hash re-mints (`copiedFrom` the old id). Deterministic, so both sides agree.

#### L5. The probe can give a false "not the same folder" on Windows SMB (not reproduced)
- Where: `sameFolder`, the probe file made in one folder and looked for through the other path with `existsSync`.
- Windows' SMB client caches directory listings and file information for several seconds by default. An existence
  check through a second mount right after the file was created through the first can miss it. Then the copied-folder
  rule takes over the fresh lock of the other server on this same machine, or `loadIdentity` treats the folder as a
  copy and mints a new id. I could not test this on Linux. A retry after about a second, or a check that reads the
  probe's content, would make it safer. The probe also creates a file from a reading-only server in `loadIdentity`. That
  is harmless because the file is removed at once.

## Checked and sound
- Two same-name machines with readable ids: separate folders, separate locks, separate ids. Even in one folder, the
  hash in the lock keeps them apart.
- One machine, two servers, same machine-id read: one folder, one lock.
- An older build's `.ebiki-store/.writer` that is fresh and alive on this computer makes the new server read only.
- An unreadable machine id: no device id, nothing read or written in `identity.json`, no signature.
- An upgrade keeps the Phase 1 id for this host and folder. A second machine that upgrades later gets a new id with
  `copiedFrom`.
- The Anki mirror lives in the per-machine folder, so a reader of it is the same machine with the same Anki (except in
  L1 and L2).
