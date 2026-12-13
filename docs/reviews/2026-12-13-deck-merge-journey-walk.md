# Deck merge: journey walk (independent judge, 2026-12-13)

Draft on port 3002, Playwright bundled Chromium (muted), Anki stubbed with invented decks plus record decks (one left out), all AI hosts blocked, no key. Desktop 1400x900 and phone 390x844, light and dark, plus Anki down. Screenshots: `/tmp/claude-1000/s/787807346055/scratchpad/deck/judge/s2`, `s4`, `s5`. No page errors in any run.

| Item | Verdict |
|---|---|
| Header deck picker opens (desktop, phone, both themes) | PASS (phone: "New deck…" is below the fold until you scroll the list) |
| Pick a deck with settings | PASS |
| Pick a deck with none | PASS (settings made at once, no prompt) |
| Pick nested deck (Lang::Verbs) | PASS |
| "How this deck teaches" from the header button | PASS |
| Scroll the whole pane | PASS (phone: depth dropdown text clipped) |
| Advanced | PASS with a nit: two separate "Advanced" blocks |
| Missing-deck warning | PASS inside the pane; FAIL outside it |
| New deck… (Ebi Studio) first screen and no-key state | PASS on wording; weak no-key state |
| Study tab start screen | FAIL |
| Deck browser "+ Add Deck" | PASS (form wording is clear) |
| Header with Anki down | FAIL (minor) |
| Elegance: fewer screens, one entity, nothing mode-shaped visible | 3/5 |

## Failures

1. **Old record name still shown as the screen title.** With deck "Español" picked, the Study, Study Session, Deck Browser and phone Study eyebrows say "SPANISH (LATAM)", the old mode's name. The user sees one name in the picker and another on every page. `s4/desktop-dark-18-study-start.png`, `s5/phone-down-02-loaded.png`, `s4/phone-light-02-loaded.png`.
2. **The Study start screen and the Deck browser have their own deck pickers, and they can disagree with the header.** With "American English (not found in Anki)" in the header, Study Session shows Deck "Security+" while Learning/Ebi speaks come from American English (English / Spanish). The Deck browser also shows "Security+" under an "AMERICAN ENGLISH" title. This means two or three deck pickers, which is not one entity. `s2/desktop-light-17-study-start.png`, `s2/desktop-light-19-adddeck.png`.
3. **Missing deck outside Settings.** If you pick a "(not found in Anki)" entry, the only warning is in the "How this deck teaches" pane. Study still offers STUDY NOW and quietly falls back to another deck. The picker also puts 6 missing decks in with the real ones, and their names are cut off ("Common Phrasal Verbs (not fou..."). `s2/desktop-light-13-missing-deck.png`, `s4/desktop-dark-03-picker-open.png`.
4. **"Mode" wording remains in Settings > AI & cost** (Ebi's models / Models per job): "Creating modes, Legends maps…", "Modes and knowledge", "Mode creation", "Sets up a new mode from your description", "The conversation that designs or edits a mode" (en.js `mp_when_setup` and the aiJob labels).
5. **Anki down: the header gives no sign of it.** The picker stays live and lists settings records in an odd order (alphabetical, then "Security+, Español" last). On a phone the Anki warning is below the fold. `s4/desktop-down-03-picker-open.png`, `s5/phone-down-02-loaded.png`.
6. **New deck with no key** has a disabled input with the placeholder "Add an AI key in Settings to use this" (clipped on phone to "...in Setting"). There is no button to Settings, and it does not point to the no-AI path (pick a deck, or + Add Deck). `s4/phone-light-16-newdeck-studio.png`.
7. **Side effect:** just looking at a deck in the picker permanently creates a settings record for it ("Birdwatching Notes" and "Lang::Verbs" persisted and show in the Anki-down list).

Not seen: Studio's AI error state (no key, so it could not be sent), and the phone Study start and Add Deck screens (the script could not reach them through the bottom bar). Theme was forced via `data-theme`, not Settings > General.

## Fixes and re-check (coordinator, same day)

| Failure | Fix | Re-check |
|---|---|---|
| 1. Old name as page title | every title and intro shows the deck (`activeMode.ankiDeck`, features `subject.label`) | PASS: Study shows the deck name |
| 2. Several pickers disagree | the Deck browser opens on the selected deck, its picker selects, and it follows the header; Study start and every feature deck pick go through `selectDeck` (also a reviewer blocker: those picks re-linked the active settings) | PASS in code; Study start was already `selectDeck` |
| 3. Missing deck only in Settings | `renderDeckGoneNote` on the Study home and start screen with "How this deck teaches"; picker label shortened to "(missing)" | PASS desktop; phone: note below the fold, header says "(missing)" |
| 4. "Mode" in AI & cost | the job group, three job texts and the plan line reworded, four locales | PASS (strings) |
| 5. Anki down not in the header | the picker dims and shows an amber dot, tooltip "Anki not connected"; offline list in name order | PASS |
| 6. New deck, no key | a card names the no-AI ways (+ Add Deck, pick a deck in the header) | PASS desktop and phone |
| 7. Browsing makes records | kept by design: a record is made on the first pick, invisible, no AI call; picking a deck must carry settings | not changed |

Also from the two code reviews: the server's `deckTaken` answer is now a failed save (roll back, no migration marker); the migration counts parked Legends courses as use, keeps new deck names clear of every record's deck, makes decks only after the save, and merges a removed record's memory hooks, grammar notes and Discover history into the record keeping the deck (re-run on a fresh copy: 5 + 3 hooks became 8). Chinese text uses the app's word 卡组.
