# Anki mirror (card store Phase 2): independent review B

Date: 2026-12-16. Branch `card-store-p2`, diff `app-expansion...card-store-p2` (device-identity commits ignored).
Reviewer did not write the code. Read only; nothing was run against a real Anki. AnkiConnect behaviour noted below
comes from its legacy API docs and from what Anki's search is known to do; items marked "(not verified here)" should be
measured before acting on the exact numbers.

Related: [phase 2 plan](../plans/2026-12-16-card-store-phase2-mirror.md), [card store plan](../plans/2026-12-16-own-card-store.md).

## Findings

### High

**H1. A diff that a refresh cannot fix triggers a forced refresh on every report, with no throttle.**
`src/cards/anki/mirrorRoute.js:41` calls `maybeRefresh(true)` on every `diff`, which skips the 5-minute limit.
Several diffs are *persistent* until the daily full read (H2, M1, M2 below). Each report then costs one whole
incremental refresh: `findCards` + `findNotes` + `cardsModTime`/`notesModTime` over every id (about 200 AnkiConnect calls
at 50,000 cards and 500 per batch), plus a load and a rewrite of the whole mirror. With the client sending up to one
report per action per 10 s (3 actions), that is up to ~18 refreshes a minute while the user studies, all on Anki's main
thread, queued in front of the study path's own AnkiConnect calls.
Fix: throttle the forced refresh too (for example once per 60 s, and not again for the same ids until the next normal
refresh); log the second `diff` without refreshing again.

**H2. A deck rename (or note type rename) is missed until the daily full read, and makes every matching report a
`diff`.** Renaming a deck changes the deck row, not the cards' `mod`, so `cardsModTime` sees nothing
(`src/cards/anki/mirror.js:50`). The mirror keeps the old `deckName` for up to 24 h. `findCards deck:"New"` and any
`cardsInfo` of those cards then report a diff, which hits H1. Same for a renamed note type (`modelName`).
Fix: in the incremental read, fetch `deckNamesAndIds` (one small call) and compare with a stored id→name map; re-read the
cards of any deck whose name changed (or simply rename in place). Same idea for `modelNamesAndIds`.

**H3. The full read is far heavier than the plan says and runs right when the user opens the app.**
`src/cards/anki/mirror.js:33-34` calls `cardsInfo` and `notesInfo` for every id, every day, and at first start. The plan
(Task B) says the full read should use `cardsModTime`/`notesModTime` and fetch only new or changed rows; the code
does not. AnkiConnect's `cardsInfo` renders each card's question and answer HTML and includes the note type's `css`
(and on newer versions `nextReviews`), all on Anki's main thread. At 50,000 cards that is 100 calls of 500 rendered cards
(estimated tens of seconds to minutes of Anki stalls, not verified here), started 20 s after the server starts
(`vite.config.js:2987`), which is when the user is starting a session.
Memory: `inBatches` keeps every raw row (rendered HTML + css) until the end, then the plan maps them, then
`applyChanges` copies, then `saveMirror` stringifies: several hundred MB peak in the dev server is plausible at 50,000
cards (estimate).
Fix: (a) full read = id lists + mod times, then `cardsInfo`/`notesInfo` only for new or changed ids, as planned; drops from
the id lists. (b) Map each batch through `cardFromInfo`/`noteFromInfo` inside the loop so raw rows are freed at once.
(c) Delay the first run until the page has been idle or until no study session is running, and pause between batches
(a short `setTimeout`) so the user's AnkiConnect calls are not stuck behind 100 back-to-back calls.

### Medium

**M1. Deletions are ignored by the incremental read even though it has the complete id lists.**
`src/cards/anki/mirror.js:42-54`: the incremental read already fetches every card and note id (`findCards deck:*`,
`findNotes deck:*`), but returns `ids: null`, so `planMirrorRefresh` never drops. A deleted card stays for up to 24 h; a
`findCards deck:"X"` on its deck is then a persistent diff (H1). Fix: pass the id lists with the incremental read and
let the plan drop ids not in them (the "drops only from a full read" rule exists to avoid trusting partial lists; these
lists are not partial). Keep the empty-list guard.

**M2. Cards in a filtered deck give a false diff on every deck search.** Anki's `deck:"X"` matches a card whose current
deck OR original deck is X (a card moved into a filtered deck still matches its home deck), while `cardsInfo.deckName`
is the filtered deck's name. `src/cards/anki/shadow.js:43` compares only `deckName`, so every card the user put in a
filtered deck is reported as missing from the mirror, persistently (H1). Anki's deck search is also case-insensitive
while this compare is exact (low risk, since the app passes Anki's own spelling).
Fix: skip the `findCards` compare when the mirror holds any card whose deck is filtered (needs `odid`, which
`cardsInfo` does not return), or store the deck list with a "filtered" flag and skip; at minimum log these as `skipped`.
The fake AnkiConnect has no filtered decks, so the proof cannot catch it.

**M3. A collection with more than about 125,000 notes can never be mirrored.** `src/cards/core/mirrorPlan.js:74`
uses `Math.min(...nums)`. Measured here with Node: 100,000 ids work, 150,000 throw "Maximum call stack size exceeded".
The throw is caught in `readFromAnki`, so every full read fails, `due` stays true (`mirror.js:81`) and the mirror is
never built, with only a console line. Fix: a plain loop (`nums.reduce((a, b) => (b < a ? b : a))`) and a test with
200,000 ids.

**M4. One malformed row blocks the whole mirror forever.** `planMirrorRefresh` keeps everything when any row fails
`cardFromInfo`/`noteFromInfo` (`mirrorPlan.js:90-95`). On a full read that repeats every refresh (full stays due), so
one odd card, or an older AnkiConnect whose `cardsInfo` lacks `mod`, means the mirror never updates again, silently.
Fix: keep the "never write a half read" rule for missing rows, but for malformed rows record the ids, log them once,
and store the rest; or at least log a distinct, rate-limited line so the shadow log shows why nothing moves.

**M5. Every refresh rewrites the whole mirror, and every report re-parses it.** `mirror.js:97` calls `saveMirror` even
when the plan has no changes, so `cards.json` (estimated tens of MB at 50,000 cards with fields) is stringified and
written every 5 minutes. `mirrorRoute.js:25` `current()` reads and `JSON.parse`s all three files on every report, twice on
a diff, and on every `GET /status`. All of it blocks the dev server's single thread (which also serves `/api/anki`).
Fix: when `putCards`/`putNotes`/`dropCards`/`dropNotes` are all empty, write only `meta.json`; keep the last loaded
mirror in memory in the route, keyed by `meta.json`'s `readAt` (or have the refresher hand it over), instead of
reloading per report.

**M6. `stale` hides real differences and is never re-checked, so "0 diff lines" proves less than it says.**
`src/cards/anki/shadow.js:14` classes any row changed after the last refresh as `stale` and the route does not refresh
and compare again (`mirrorRoute.js:41` only for `diff`). A refresher bug that misses changed cards (exactly what H2/M1
are) would show only as `stale` on recently studied cards. Fix: on `stale`, after the next normal refresh compare those
ids again and log `diff` if they still differ (or `ok-after-refresh`), so convergence is proven, not assumed.

**M7. `.parked/` grows without limit.** `fsNode.js:63` moves a full mirror copy aside on every key change. Switching
between two profiles, or deleting the oldest note now and then, parks a full copy each time (tens of MB each at 50,000
cards), and switching back to a profile never reuses its parked copy, so each switch is also a full re-read (H3).
Fix: keep at most N parked copies (for example 2) or delete parks older than 30 days; on a profile switch, look for a
mirror folder for that key first (keep one folder per key instead of parking on a plain profile switch).

### Low

**L1. Profile check by prefix.** `mirror.js:38` uses `knownKey.startsWith(\`${profile}|\`)`. A profile named `A` matches a
mirror of profile `A|B` (Anki allows `|` in profile names; not verified here). Fix: compare `known.profile === profile`.

**L2. A damaged `current.json` stops the mirror for good.** `readCurrentKey` failing makes every refresh `kept`
(`mirror.js:64-65`, `fsNode.js:22`); nothing rebuilds. Fix: treat it like a damaged mirror: after a successful full read,
set the file aside and write a new one.

**L3. The page hook can add work to the study path.** `src/cards/anki/index.js:66` stringifies `params` and `result`
synchronously before `ankiRequest` returns. It never awaits or throws (checked: the whole call is inside `try`, the
promise has `.catch`), but a deck-browser `cardsInfo` of thousands of cards (rendered HTML + css per card) is a
multi-MB `JSON.stringify` on the page's main thread, and above 8 MB it is uploaded only to be refused (413).
Fix: skip reports above a row count (for example 200 rows), or send only the first N rows, and defer the stringify with
`setTimeout(..., 0)`.

**L4. Middleware mode or no `httpServer`.** `vite.config.js:2988`: with no `httpServer` the start refresh never runs; the
route still refreshes on reports, so this is only a missing start trigger. The plan's "Anki reachable again" trigger is
also not built.

**L5. A row Anki returns as `{}` (deleted card) is silently skipped** (`shadow.js` `compareRows`), so a mirror holding a
deleted card is not reported by `cardsInfo`. Acceptable while drops are daily; fixed by M1.

**L6. A note's `cards` list goes stale when a template is added** (new cards, note `mod` unchanged), so `notesInfo` of
those notes is a persistent diff until the full read. Fixed by re-reading notes whose card ids changed (new card ids
whose note is known).

## What the tests and the proof do not prove
- The fake AnkiConnect (`dev/fake-anki/server.mjs`) has no filtered decks, no deck rename, no note type rename, no
  case-insensitive deck search, renders no question/answer/css, and its `cardsModTime` silently drops missing ids where
  the real one may error. So H2, H3, M2 and the cost cannot show up in `mirror-check.mjs`.
- "0 diff lines" comes from a short drive in which the client sends at most one report per action per 10 s, and the
  `stale` lines (2) are never confirmed to converge (M6).
- `mirror.test.js` "a server without the writer lock ... writes nothing" tests `refreshMirror` directly; the wiring in
  `vite.config.js` (`lock.isOurs()`, `datadirSwitching`, the VITEST guard) is not under test. I read it and it is right.
- No test uses more than a handful of ids, so M3 and any batching cost are untested.

## Checked and found sound
- Failed, thrown or short reads never write (`planMirrorRefresh` partial-read checks; `readFromAnki` catches everything;
  `refreshMirror` returns before any save). The empty-collection guard (`confirmedEmpty`) holds.
- Incremental change detection compares `mod` with `!==`, so changes synced from a phone with an older or newer `mod`
  are caught; a note edit re-reads that note's cards (they carry its fields). Moves, suspends, resets and reviews change
  the card's `mod` and are caught within one refresh.
- A profile switch forces a full read and parks the old mirror instead of mixing; a damaged mirror is set aside only after
  a whole new read succeeds.
- The mirror lives in the machine-local `.ebiki-store` under `EBIKI_LOCAL_DIR`/the app folder, never under `DATA_DIR`;
  a data-folder switch cannot move or overwrite it.
- Only the writer-lock holder refreshes (`holdsLock` evaluated per call), never during or within 3 s of a switch, never
  under vitest, never two at once (`createMirrorRefresher` joins a running refresh).
- The page hook never awaits, never throws into the caller, sends only after a successful answer, and is throttled per
  action. The route answers 204 before comparing, caps the body, and logs ids only.
- Key collisions between different collections need the same profile name AND the same oldest note id (its creation
  time in ms): not a realistic risk. Deleting the oldest note changes the key, costing one full read (and one parked
  copy, M7); nothing is lost.
- Writes are ordered (cards, notes, then meta, then `current.json`) through `writeFileAtomic`.
