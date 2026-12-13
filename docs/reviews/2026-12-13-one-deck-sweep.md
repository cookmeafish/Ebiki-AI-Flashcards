# One deck everywhere: every place a deck or mode is chosen, shown or stored (2026-12-13)

The owner's ask: ONE selected deck for the whole app, a single variable that every screen reads, synced across windows
and persisted; no second pickers; only "deck" in the UI; nothing ever built from or written to another deck by
mistake. Plan: [2026-12-13-one-deck-everywhere](../plans/2026-12-13-one-deck-everywhere.md).

Source of truth today: the active record (`activeModeId`, saved in `modes/_meta.json`); "the deck" is its `ankiDeck`.
The header picker (`DeckSwitch`) changes it through `selectDeck` / `switchActiveMode`.

Legend: **REMOVE** (second picker or second copy), **FOLLOW** (reads the selected deck only), **EXPLICIT** (truly
another deck on purpose: labelled so it cannot be mistaken for the selected one), **OK** (already consistent).

| # | Screen | Place (App.jsx = A) | Today | Can disagree? | Decision |
|---|---|---|---|---|---|
| 1 | Discover | `discoverDeck` A:1382, "Deck:" select DiscoverPanel.jsx:102 | own deck pick; profile reads that deck but the record's chats, knowledge, prompts; saves cards there, ledger under the record | YES (the reported bug) | REMOVE: Discover always uses the selected deck |
| 2 | Discover | `buildLearnerProfile` A:7116, `saveDiscoverCard` A:7455, `loadDiscoverDeckTerms` A:7637 | `discoverDeck || ankiDeck || decks[0]` | yes | FOLLOW: selected deck only; no deck = Discover asks to pick one |
| 3 | Deck browser | `deckBrowserDeck` A:1277 + localStorage `ebiki-deck`, select A:16441 | browses any deck; AI tools (analyze, bulk edit, dup scan, Quick Add, add card) use the HEADER deck's settings | YES | REMOVE the second copy: the browser shows the selected deck; its select is the same selection (`selectDeck`) |
| 4 | Deck browser | Quick Add "Tailored by the settings of X / Deck: Y" A:16659 | mixes two decks on purpose | yes | FOLLOW (one deck, one line) |
| 5 | Deck browser | copy/move target select A:17267 | target for a copy or move | intended | EXPLICIT: "Copy to deck / Move to deck" |
| 6 | Help | `deck_edit` A:20333, context A:20456 | edits the browsed deck | yes | FOLLOW (browsed = selected after #3) |
| 7 | Study | `studyDeck` A:1239; start-screen Dropdown A:17972 | second copy; picker calls `selectDeck`; `decks[0]` fallback A:9606/13390/13524; `selectedDeckGone` false for no deck | yes (no deck, restored pick snapshot A:10155) | REMOVE the picker; start screen reads the selected deck; a running session stays pinned to its deck (shown as such); no deck = no Start |
| 8 | Study | tapped-word card deck A:11628 | `activeMode.ankiDeck || studyDeck || ... decks[0] || 'Default'` | rarely | FOLLOW |
| 9 | Practice (Ebi Call, Leech Doctor, Scenes, Listen & Speak, raid hero, raid) | `subject.deck = ankiDeck || decks[0]` A:15821 | first deck for a record with no deck | yes | FOLLOW: `subject.deck` = selected deck only; screens say "pick a deck" when none |
| 10 | Learner context | A:15891 `ankiDeck || decks[0]` | feeds Discover, Legends level, Help | yes | FOLLOW |
| 11 | Legends / fights | FightSettings.jsx:28 deck select, NodeRun DeckPicker :222, Roleplay picker :272 | each calls `setModeDeck` = `selectDeck` | no, but extra pickers | REMOVE the fight row (shows the deck name only); no-deck states get one "Choose a deck" button that opens the header picker |
| 12 | Chat | "Attach deck…" A:17634 | extra deck as context AND the target for chat cards and progress notes | yes | EXPLICIT for context only ("Also reading: X"); cards and progress always go to the selected deck |
| 13 | Chat | chat list shows every record's chats; `chatOwnMode` A:14623 sends cards to another record's deck while replies use the selected deck's prompt | yes | FOLLOW: the list shows the selected deck's chats; a restored chat of another deck is not reopened |
| 14 | Picture | select A:19436, `pictureDeck()` A:15140 `decks[0]` fallback | shows the first deck where the header says "(no deck)" | yes | REMOVE the select; FOLLOW; no deck = Add disabled with "pick a deck" |
| 15 | Stats | eyebrow A:17800 names the deck, numbers are collection-wide | misleading | n/a | EXPLICIT: label says "All decks" |
| 16 | Settings | "Clear saved questions" deck select SettingsModal.jsx:1029 | maintenance on any deck | intended | EXPLICIT, defaults to the selected deck (already) |
| 17 | Settings | deck window, "Link to a deck" (only when the deck is gone) | the selected record | no | OK |
| 18 | Help prompt | HelpChat.jsx:18-19, 235 "Mode switcher", "Learning modes", "Settings → Study" | Ebi tells the user about modes | n/a | FIX wording (deck) |
| 19 | Help prompt | HelpChat.jsx:95-206 reports up to four decks | n/a | FOLLOW: one deck (plus an attached one, labelled) |
| 20 | Overlay | record list from a startup snapshot A:5133 | re-read on each capture (`overlay-reset`) | short window | OK + live sync below |
| 21 | Windows/tabs | none | a switch in one window is not seen in another until reload | YES | NEW: BroadcastChannel `ebiki-deck` + re-read on focus; a window with a live session keeps its pinned deck and says so |
| 22 | Onboarding | 'mode' step creates a record with a free deck name; text already says "deck" | no | OK |
| 23 | Studio / createMode / createCourseMode | set `ankiDeck` | no | OK |

Locale check: no learning-"mode" label left in en.js (remaining "mode" words: voice, cheat, focus, offline, practice,
Career). The `{mode}` placeholders are filled with the deck name.
