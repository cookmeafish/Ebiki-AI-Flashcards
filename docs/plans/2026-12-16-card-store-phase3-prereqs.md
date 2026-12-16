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
  mirror, which holds no answers, so nothing is lost; Phase 3's outbox exists only in the new layout. Listed in
  `dataConversions.js` as a no-op entry with `olderBuild: 'ok'` so the rollback guard knows.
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

## Done when
- [ ] P1 to P7 landed, each with a test that failed first (named in the commit).
- [ ] vitest green, build ok, smoke ok, device-registry check and mirror check PASS (with the new steps).
- [ ] Two independent reviews written to `docs/reviews/`, every high and medium fixed and re-checked.
- [ ] Sent to oversight before the merge.
