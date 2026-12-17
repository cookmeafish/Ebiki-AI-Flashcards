# Each deck owns its teaching settings (mode and deck merged)

Requested 2026-12-13 (owner, relayed): "merge both to just be the deck and each deck has its own mode. 1 mode per deck
basically ... the user only sees the deck ... the mode of the deck should be configurable with the deck settings", and
"make sure its the most elegant solution" (one entity, no lookup tables or two-way links, only the migration is compat
code, fewer screens than today, creating a deck is one conversation, one "How this deck teaches" section).

## Design (chosen)
Three options were written (`A` record becomes the deck's, `B` new id-keyed deck store, `C` deck->mode lookup). Two
independent reviewers both picked A with the same changes (B: re-keys ~10 stores, breaks older builds on a shared folder
and offline copies; C: the lookup table ruled out).

- **One entity.** A deck's teaching settings are its record (today's `modes/<folder>/config.json`). `record.ankiDeck` is
  the deck. The server keeps at most one record per deck. The record's `name` becomes an internal key the user never
  sees (no rename, no folder move, no store migration: the rename machinery is the most fragile code here and deck
  names make bad folder keys, `A::B` vs `AB`).
- **Storage and API names stay** (`modes/`, `/api/modes`, `activeMode`, `modeId`): older builds on a share and offline
  copies keep reading the same files. One CLAUDE.md line defines it: a "mode" in code is a deck's teaching record.
- **Picking a deck activates its record.** A deck with no record gets one the first time it becomes the ACTIVE deck
  (header pick, study, onboarding), with no AI call: a copy of its nearest parent deck's record when there is one
  (`Lang::Verbs` copies `Lang`), else the defaults. Copied once, independent after (no live inheritance).
- **Two records on one deck** (an older build can make one): the oldest id is the deck's record; the others are listed
  once in that deck's settings with Merge / Delete. Never silently dropped.
- **A record whose deck is gone from Anki** (renamed or deleted there): shown as "deck not found: link it to a deck or
  remove", never replaced by defaults. Anki closed = deck list unknown: nothing is pruned or created.
- **New deck = one conversation** ("What is this deck about?", the existing Studio flow): creates the Anki deck and its
  record together. Skippable ("Just make the deck": defaults). No key: name + language yes/no, no conversation.
- **Deck settings** (gear next to the deck name in the header): one "How this deck teaches" section (what it is about,
  learned language and "Ebi speaks", question style, notes Ebi reads, "Ask Ebi to change this"), card format and tag
  rules under Advanced. Settings keeps only global panes.
- **Removed UI**: the mode half of the header split control, Settings "Mode settings" group and its "Configuring:" bar,
  "+ Default mode", "Make it for this mode", the Study start mode dropdown, "mode" in every user-facing string.
- **Kept as deck targets** (where a card goes, formatted by THAT deck's record): Chat attach, Picture/overlay target,
  Discover target, Quick Add. The Deck browser stays a free browser (browsing is not teaching).

## Migration (one module, runs once, then deleted after one release)
- Runs only after a successful modes read, only while the data folder is online, never offline; backup of `modes/`
  and the name-keyed stores into `local-data-backup-<date>/` first; marker `deckRecords: 1` in `modes/_meta.json` so it
  never runs twice; writes through the one-record save path (`changedIds`/`deletedIds`), never a whole-list post.
- Owner's real data (11 modes): 9 already own a distinct deck: nothing to do. The deck "Español" has 3 records:
  "Spanish (LatAm)" keeps it (chats, map, level); "Language Learning" (only a level) is deleted after the backup;
  "American English" (map + level) gets its own new empty deck "American English" (decided 2026-12-13, relayed by the orchestrator: lose nothing). Rule for other installs:
  oldest record with the most data keeps a shared deck, the rest are listed in the deck's settings (Merge / Delete).
  EVERY CHOSEN DECK EXISTS (owner review 2026-12-13, 058e29fc8; this line said the opposite until 2026-12-17): a
  chosen deck Anki lacks is created in Anki, EMPTY, under the same name, at connect, and shows as a normal deck with 0
  cards, never "(missing)" or "No deck". When NO record has a deck at all (first run), the active record gets a default
  deck named in the app language ("My deck"), made the same way (`defaultDeckPlan`). Considered and not taken
  (2026-12-17, branch missing-deck-empty): creating the deck only at its first card; the owner keeps create-at-connect.

## User journey (merged from four angle agents, each without the code; angle in brackets)
1. First launch after the update shows decks only; one quiet "Ebi now keeps each deck's settings with the deck" note,
   no wizard [returning, first-time].
2. Nothing lost: every record keeps its chats, hooks, slips, profile, map, level, knowledge [returning, can-go-wrong].
3. An existing Anki user's decks all work at once on defaults; a non-blocking "Tell Ebi what this deck is about" nudge
   [first-time, power user].
4. Switching decks is one action and switches teaching, memory and chats together [power user].
5. A card made into deck B while studying A is formatted by B's settings; the button names B [power user].
6. Creating a deck: one short conversation, skippable, works without a key [first-time, can-go-wrong].
7. "How this deck teaches" reachable in 2 clicks from the header [first-time].
8. Language fields hidden on a non-language deck [power user].
9. Anki closed: decks Ebiki knows still show, editable; nothing pruned [can-go-wrong].
10. Deck renamed or deleted in Anki: "deck not found: link or remove", data kept [can-go-wrong, returning].
11. Older build or second computer on the share: same files, no crash, duplicates handled [can-go-wrong].
12. Keyboard: the deck picker is a combobox (type to filter, arrows, Enter, Esc returns focus); screen reader reads
    "Deck: <name>" [first-time].
13. Phone width: the picker and deck settings fit; settings full screen [first-time].
14. No new per-deck AI calls: listing and migration are zero-AI; the conversation runs only on a click [can-go-wrong].
Deferred (not v1, with reasons): live subdeck inheritance (a hidden lookup rule), Anki deck ids as keys (names are the
only link today and ids fail when Anki is closed), mixed-deck "all due" sessions (a new feature).

## Tasks
- [x] T1 pure `src/utils/deckRecords.js` + tests: record for a deck (oldest id wins), duplicates, ancestor seed, picker
      entries (records joined with Anki's list; missing decks flagged; Anki unknown handled) [local AI]
- [x] T2 pure migration planner `src/utils/deckMigration.js` + tests on an invented 11-record shape [local AI]
- [x] T3 server: one record per deck enforced in the modes save (a record TAKING a held deck is refused, listed in
      `deckTaken`; already-shared records still save edits) + tests (the local worker overflowed its context, done in session)
- [x] T4 App wiring: header deck-only picker, lazy record on activation, migration run, deck settings entry [Claude
      reviews, split per file]
- [x] T5 Settings: remove the mode group, add "How this deck teaches" in the deck's settings. Done: one pane (deck
  head with Ask Ebi, missing/duplicate warnings, Study, Knowledge, Advanced: cards + advanced study); the Modes,
  Study, Cards, Knowledge panes, the Ask AI review box, rename, "+ Default mode", "Make it for this mode" and the Study
  start screen's mode field are gone. Also fixed: the phone Settings strip hid its last icon (the title stayed visible).
- [x] T6 Onboarding and Studio: "make your first deck" + the conversation creates deck + record. Done: createMode and
  Studio create bring their own deck (`freeDeckName`, `ensureAnkiDeck`; Anki closed = made with the first card);
  Studio edits never rename; the Deck browser's Create makes the deck's settings from the typed purpose.
- [x] T7 Strings: every user-facing "mode" reworded, four locales. Done: 61 keys reworded, 33 unused keys and the
  `modes.edit` job removed; every `{mode}` shows the deck name.
- [x] T8 Journey walk + screenshot loop (on the draft's own port 3002, desktop, phone, both themes) + independent
  judge incl. elegance. Done: five judge rounds (3, 3, 4, 4, 5 of 5), two code reviewers each round (MERGE on the last);
  record in `docs/reviews/2026-12-13-deck-merge-journey-walk.md`.

## Judge table
Final round (a88e9898, version 1.82.4), judged without a key on desktop and phone:

| Item | Verdict |
|---|---|
| One thing to pick: decks only, no mode wording anywhere a user sees | PASS |
| (a) New deck (Ebi) and + Add Deck end in the same deck state | PASS (config files equal apart from id, name, deck) |
| (b) A deck's settings are its own window, opened from the deck (header, Deck browser); app Settings app-wide only | PASS |
| (c) A deck becomes a language deck by hand, language from a list, no key | PASS |
| Study start: the deck's own settings, a missing deck or unpicked language named and START blocked | PASS |
| Ask Ebi names the deck, never the internal record | PASS |
| Hand edits survive (description box, language switch keeps edited layout, fields, tags, prompt) | PASS |
| Light and dark, desktop and phone | PASS (phone New deck title cut with "…") |
| Elegance | 5/5 |

Not done: the migration on the owner's real data and the merge into app-expansion (wait on the owner's go).
