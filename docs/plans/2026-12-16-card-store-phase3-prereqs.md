# Card store: what must land before Phase 3 (2026-12-16)

Parent plan: [own card store](2026-12-16-own-card-store.md). Sources: [device registry review](../reviews/2026-12-16-device-registry.md)
(M2, L1 to L5) and the shared-app-folder line in [Phase 2](2026-12-16-card-store-phase2-mirror.md).

**Why now:** Phase 3 keeps the learner's answers in an outbox until Anki takes them. From then on the device id names
files that hold answers, so an id two computers share, or one store folder two computers write, can lose an answer.

**Rules for every task:** a test that fails on today's code first; tests, build and the smoke check green; data safety
work gets two independent reviewers given the code (not this plan's conclusions); the oversight session sees it before
the merge. Boss generation stays paused.

## Tasks

### P1. Machine id in the fingerprint (M2) - local AI ticket
- `machineId({ platform, fs, exec })` in `src/server/deviceIdentity.js`: Linux `/etc/machine-id` (then
  `/var/lib/dbus/machine-id`), Windows `MachineGuid` (`reg query HKLM\SOFTWARE\Microsoft\Cryptography /v MachineGuid`),
  macOS `IOPlatformUUID` (`ioreg -rd1 -c IOPlatformExpertDevice`); '' when unreadable. Injected, never run in tests.
- `machineFingerprint` hashes host + machine id + real path. An entry saved with the OLD fingerprint (host + path)
  matches once and is re-saved with the new one, same id.
- Tests: two machines, same host and path, different machine ids → two ids. Old-format entry → same id, re-saved.
  No machine id → today's behavior.

### P2. Keep what the identity file cannot read (L4) - local AI ticket
- Saving merges into the RAW parsed object: unrecognised host entries and unknown top-level keys stay byte-equal.
  A file is set aside only when it is not JSON.
- Tests: a newer-shape entry for another host survives our save; an unknown top-level key survives; a JSON file of an
  unknown shape is not renamed corrupt.

### P3. Stale mutex taken by one taker only (L3) - local AI ticket
- `takeMutex` in `src/server/writerLock.js`: a stale mutex is renamed to a unique name (`.writer.mutex.<token>`), then
  the renamed copy is checked to be the content judged stale before it is removed; a taker whose rename fails starts
  over.
- Test: two takers that both judged the same mutex stale (driven step by step with an injected fs): exactly one holds
  the mutex. Plus the existing 8-process race test, 20 runs, never two winners.

### P4. A refused server retries the lock every 10 s (L2) - written directly (vite.config.js wiring, small)
- While refused, the 10 s `lockTimer` calls `holdLock()`; a won lock runs a heartbeat at once.
- The decision goes in a pure helper (`lockRetryDue`) in `writerLock.js` with its test; the wiring is checked by the
  device-registry real-app check (new step: stop the holder, the other server signs within 20 s).

### P5. `devices/` stays with its folder (L1) - written directly (vite.config.js)
- `devices` leaves the join, return and stash copies (`moveDataEntries`, the JOIN copy, the RETURN copy-down); kept in
  the backup only so offline `/api/devices` reads work.
- Test: the copy-list helper returns no `devices` for join/return; device-registry check adds a join and a return.

### P6. Signatures age out (L5) - local AI ticket
- Pure `activeDevices(list, now, { maxAgeMs })` in `src/server/deviceRegistry.js`: a device counts as using the folder
  only with `lastSeen` within `maxAgeMs` (default 14 days); an entry whose id appears as another entry's `copiedFrom`
  with the same fingerprint path is a rename and drops out. Nothing reads it in Phase 3 yet beyond `/api/devices`
  (a new `active` flag per row).

### P7. A store folder per device (the outbox, and the shared app folder) - written directly, the core of this plan
- Today `.ebiki-store/` (writer lock and mirror) is ONE folder per app folder. Two computers sharing an app folder share
  one lock: the second is refused and could never send its own answers.
- New layout: `.ebiki-store/<deviceId>/` holds `.writer`, `anki-mirror/` and (Phase 3) `anki-outbox.jsonl`. Each
  computer locks and writes only its own folder; two servers on one computer still share one lock. Needs P1 first,
  so two computers never share an id.
- Phase 2's `.ebiki-store/anki-mirror/` is a rebuildable copy: the new build ignores it and builds its own (no data
  conversion needed; nothing in it is the learner's). An older build on the same computer keeps using the old lock and
  mirror, which holds no answers, so nothing is lost; Phase 3's outbox exists only in the new layout. CHANGED while
  building: NOT listed in `dataConversions.js`. Nothing is converted or moved, and an entry there must carry a
  marker, an undo and a fixture check (its test fails a no-op entry); a rolled-back build simply uses the old place.
- Tests: two device ids in one app folder both hold their own lock at once; one device's mirror and outbox paths never
  touch another's; a second server on the same computer is still refused.
- Real-app check: two servers with different `EBIKI_LOCAL_DIR` device ids over ONE app folder both refresh their own
  mirror (extend `dev/fake-anki/mirror-check.mjs`).

## Order and hand-offs
1. P1, P2, P3, P6 go to the local AI together as four tickets (each one file plus its test; failing tests written and
   proved passable on a scratch reference first). I review each diff.
2. P4, P5 written directly (vite.config.js wiring is not a good ticket).
3. P7 after P1 merges into the branch.
4. Full checks, device-registry check, mirror check; two independent data-safety reviewers; fixes; oversight; merge.

## What changed while building (2026-12-16)
- Sizing (oversight): P1 + P2 went as ONE local AI ticket (T1216-192051-9922, first attempt passed). P3 to P6 were each
  under about 30 lines, so they were written directly. Rough cost of the ticket: spec, tests and review about 14k
  tokens against about 9k to write it directly (estimates, not measured).
- P1: an older entry gets a NEW id once rather than keeping it (an earlier clone shared that id; nothing is keyed by
  it yet, so the cost is one stale signature that ages out). Review found a copy onto another machine at another path
  read as a move: an entry saved by another machine is now never moved (test first). A moved entry records the hash.
- P6: the "renamed computer drops out" rule was left out: `copiedFrom` also marks a live copy, so it would hide a
  computer still in use. Aging out by `lastSeen` alone.
- P4, P7 real-app steps added to `device-registry-check.mjs` (sections 5 and 6; `EBIKI_DEVICE_HOST`, fixture only).
  P5 has a unit test of the copy list only: the join/return switch is not driven by the real-app check.

## Redesign after the two reviews (2026-12-16)
Reviews: [A](../reviews/2026-12-16-p3prep-review-a.md), [B](../reviews/2026-12-16-p3prep-review-b.md). Both found the
same root: the lock folder followed the device id (two servers on one computer with two ids = two writers, B H2), the
shared `store-device.json` was read-modify-write with no lock (A H1), and one entry per host name made two same-name
machines swap ids forever (A M1, B H1). New ids also stranded whatever sat under the old `<id>/` folder (B M3).
- **The store folder is per COMPUTER NAME, not per id:** `.ebiki-store/host-<hash of host name>/` holds the writer
  lock, the Anki mirror and (Phase 3) the outbox. Two servers on one computer always meet the same lock whatever id
  they think they have; a new id strands nothing. Two same-name machines on one shared app folder share it, so one is
  the writer and the other reads only (safe, logged), never a churn.
- **The id is decided only by the lock holder**, inside that folder (`identity.json`, `byMachine: { <machine hash or
  'none'>: entry }`): no other process writes it, so no lost update; two same-name machines keep one stable entry
  each. A server that is refused reads its entry and never writes. `store-device.json` stays for older builds and is
  read once as the source of `copiedFrom`.
- **Same folder by two paths** (A M2): the copy/move check and the lock's copied-folder rule compare the files
  themselves (device + inode), never the path string.
- **An own entry this build cannot read** (A M4): no id this session, nothing written.
- **A torn or empty identity read** is read again after a short pause before it counts as damaged (B H2.2).
- **The takeover mutex** carries the taker's own clock time (judged with `Math.abs`, never the file server's mtime) and
  a mutex moved aside by mistake is put back, falling back to an exclusive create where hard links fail, and kept
  aside (never deleted) when the place is taken meanwhile (A M3, B M1).
- **A refused server** reads the lock first and only tries to take it when it looks free or stale, with one token for
  the whole run (B M2).
- **Older builds:** a fresh `.ebiki-store/.writer` of an older build on this computer counts as a refusal (A L2, B H2.3).
- **`reg`** runs from `%SystemRoot%\System32\reg.exe` with `/reg:64`, **`ioreg`** from `/usr/sbin/ioreg` (A L3, B L2).
- **The machine hash is keyed** (oversight condition 1): HMAC-SHA256 with a fixed app key (like systemd's
  app-specific machine id), so the stored value cannot be matched against a plain hash of the machine id and is never
  changed later (a change would re-key every entry: the churn this removes). Built now, before anything is stored.
- Sweep stray `*.tmp` older than a minute in the store folder (B L4): with Phase 3.

### Second round, after the second reviews (A2, B2)
[A2](../reviews/2026-12-16-p3prep-review-a2.md), [B2](../reviews/2026-12-16-p3prep-review-b2.md). Keying the folder by
host name made two same-name machines share one lock they could not tell apart (B2 N-H1, A2 M1), a Mac's changing
host name a new folder each time (B2 N-M2), and one folder reached by two mounts a new id on every tick (A2 H1).
- **The store folder is per MACHINE:** `.ebiki-store/machine-<keyed hash>/` (`storeDirFor`), the host folder only when
  the machine id cannot be read.
- **The lock record carries the machine hash.** The dead-pid and copied-folder rules apply only to the SAME machine;
  another machine's lock counts only by its beat.
- **"Same folder" is proven** by path, then device + inode, then a probe file made here and looked for through the
  other path (lock and identity both).
- **Sibling store folders of this computer** (an older build's `.writer`, a server that read the machine id
  differently) holding a fresh live lock make this server read only.
- **An unreadable machine id = no device id that session, nothing saved** (A2 M2, B2 N-M1: every guess could hand one
  machine another's id). The data folder is not signed; the mirror still refreshes.
- **An upgrade keeps the Phase 1 id** for this host and this folder unless another machine's store folder here holds it
  (A2 L2), so the owner's computer keeps its signature.
- Accepted as low, written down: the stale-mutex put-back window (two takers within one rename, then the lock file
  itself is still judged under it; leaves a `*.stale.tmp` at worst); an older build started AFTER this one still also
  writes (its files are separate: its own id and the old mirror path; no answers in those builds); a failing beat keeps
  the lock until the next tick; a crashed holder delays the other server here by up to 30 s; the lock record's
  `deviceId` is written before the id is decided (nothing reads it); a reader keeps the id it read until it wins; no
  back-off for a refused server (one small read every 10 s); the old `.ebiki-store/anki-mirror/` is left for older
  builds (rebuildable, deletable).

### Third round (A3, B3)
[A3](../reviews/2026-12-16-p3prep-review-a3.md), [B3](../reviews/2026-12-16-p3prep-review-b3.md): no high left.
- **Fixed:** two same-name machines that keep the upgraded id at the same instant (A3 M1, B3 L4): an entry marked
  `upgradedFrom` is checked against the other store folders at every decision, and the writer decides again right
  before each signature; the larger machine hash takes a new id. A probe not seen at first is looked for once more
  after 1.5 s (B3 L5: a Windows network share's cached listing).
- **Accepted as low, written down:** two servers of one machine starting in the same instant, one unable to read the
  machine id, both stay writers for that session (A3 L1, B3 L2: only the mirror; a server without an id records
  nothing, gate below); two same-name machines that BOTH cannot read their machine id share the host folder and its
  lock (A3 L2, B3 L1: neither has an id, only the mirror rebuilds); a lock without a machine hash whose pid happens to
  be alive here keeps this server reading only until that lock goes stale (B3 L3: the safe direction); a probe left by
  a crash between create and remove (A3 L3: sweep with the tmp sweep in Phase 3). The stale-mutex window stays low ONLY
  while Phase 3 never relies on that mutex alone for the outbox (A3).

### Gates Phase 3 must pass before it writes a single answer to an outbox (oversight conditions 2 and 3)
- **The outbox never relies on the writer lock's takeover mutex alone** (A3: its put-back window can admit two
  takers); appends must be safe on their own (one writer proven at append time, or append-only records that merge).
- **A server with no device id (machine id unreadable) records no answer to an outbox**, and says so in the app.
- **A server that only reads never treats the store folder's mirror as its own Anki** (B2 N-M3): with per-machine
  folders this needs two servers of one machine; the reader must not answer from the writer's mirror without the same
  Anki behind it.
- **A read-only computer never takes an answer and drops it.** Two same-name machines on one shared app folder: one
  holds the lock, the other reads only. The reader keeps its answers in a per-machine outbox OUTSIDE the shared app
  folder (machine-local), or refuses to record them and says so in the app; never queued where it cannot be sent.
  Test: two simulated machines, both answering, every answer accounted for (in Anki, or in an outbox that will send).
- **An outbox left by a renamed computer is adopted** (a `host-*/` folder whose recorded machine hash is this
  machine's) and drained, or answers are stranded at the first rename. Phase 2's mirror holds no answers, which is
  the only reason this can wait until then.

## Done when
- [ ] P1 to P7 landed, each with a test that failed first (named in the commit).
- [ ] vitest green, build ok, smoke ok, device-registry check and mirror check PASS (with the new steps).
- [ ] Two independent reviews written to `docs/reviews/`, every high and medium fixed and re-checked.
- [ ] Sent to oversight before the merge.
