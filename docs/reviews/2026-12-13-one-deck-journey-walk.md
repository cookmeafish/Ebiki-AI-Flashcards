# Journey walk: One deck everywhere (2026-12-13)

Walked the real app (branch app-expansion, version 1.84.11) on its own server, port 3013, with invented data folders
(EBIKI_DATA_DIR). Browser: Playwright's bundled Chromium, muted. Anki stubbed with page.route (normal, closed, deck
deleted, deck added); every AI host blocked. Decks: Tide Pools, Star Charts, Unused Deck, Reef Notes. Records:
Kelpwise Record (Tide Pools), Orbitwise Record (Star Charts), Driftwise Record (no deck). Record names differ from deck
names on purpose, so any record name on screen is the internal name leaking.

Scripts: (scratch folder, not kept) (lib.mjs, walkA.mjs, walkB.mjs, walkC.mjs, walkP.mjs).
Screenshots: (scratch folder, not kept) (all looked at for the rows below).
Raw logs: run2.log and rows-*.json in the same folder.

Angles: R returning user with saved data, W what can go wrong, N first-time user, P phone 390 px, K keyboard and
screen reader. "Item" = the plan's design item 1 to 9.

## Table

| # | Angle | Item | What I did | Expected | What happened | Result | Screenshot |
|---|---|---|---|---|---|---|---|
| 1 | R | 1 | Opened the app with Star Charts saved as selected | Header says Star Charts | Header "Star Charts" | PASS | shots/desktop-A01-open.png |
| 2 | R | 1 | Reloaded after picking Star Charts | Still Star Charts | Still Star Charts (desktop and phone) | PASS | shots/desktop-A02-reload.png, shots/phone-A02-reload.png |
| 3 | R | 1,2 | Header Tide Pools, then Star Charts; opened every sidebar screen (Study, Legends, Practice, Chat, Deck, Discover, Picture, Stats) | Every deck shown = header deck; no picker of its own | Every screen named only the header deck (Study eyebrow, Legends "play Legends in Tide Pools", Practice "Extra workouts for Tide Pools", Chat intro, Deck, Discover); no own picker. Chat's only other-deck text is the explicit "Also read another deck" control | PASS | shots/desktop-A-TidePools-*.png, shots/desktop-A-StarCharts-*.png |
| 4 | R | 2 | Study start screen with a deck | Deck shown read only = header | "Deck: Star Charts" read only, no picker | PASS | shots/desktop-A-StarCharts-studystart.png |
| 5 | R | owner's words | Counted how often the deck is named on one screen | Owner: pages "show the deck twice" should not | Deck screen: header + red eyebrow "TIDE POOLS" + "Tide Pools" line (3x). Discover: header + eyebrow + "Deck: Tide Pools" + Focus placeholder (4x). Study start: header + eyebrow + "Deck: Star Charts" (3x). Quick Add adds "Deck (cards go here): Tide Pools" and "Cards are tailored for Tide Pools" (5x on the Deck screen). Consistent, but still repeated | FAIL | shots/desktop-A-TidePools-Deck.png, shots/desktop-A-TidePools-Discover.png, shots/desktop-A07-quickadd.png |
| 6 | R | 3 | Chat: opened "Also read another deck" with Tide Pools selected | Lists other decks only | Star Charts, Unused Deck (no Tide Pools) | PASS | shots/desktop-A04-chat-attach.png |
| 7 | R,K | 3 | Chat: picked Star Charts as the other deck | Chip names the deck, says new cards go to the selected deck, remove button labelled | "Also reading: Star Charts (0 cards). New cards still go to your selected deck." remove button "Stop reading Star Charts" | PASS | shots/desktop-A05-chat-chip.png |
| 8 | W | 3 | With Star Charts attached in Chat, switched the header to Star Charts | No "also reading" of the selected deck | Chip cleared, picker lists Tide Pools and Unused Deck | PASS | shots/desktop-A06-chat-after-switch.png |
| 9 | R | 2,5 | Deck screen: opened Quick Add | Names header deck, no picker | Names Tide Pools only, no picker (but twice in the panel, see #5) | PASS | shots/desktop-A07-quickadd.png |
| 10 | W | 5 | Quick Add open, switched header to Star Charts | Panel follows, never names old deck | Panel now names Star Charts only | PASS | shots/desktop-A08-quickadd-switch.png |
| 11 | N | 1,8 | Picked the record with no deck in the header | Deck words only, never an internal name | Header reads "Driftwise Record (no deck)", the internal record name, also in the header list | FAIL | shots/desktop-A03-nodeck-header.png, shots/desktop-K02-open.png |
| 12 | N | 1,8 | No-deck record: opened Legends and Practice | No internal name; a way to choose a deck | Desktop: "How do you want to play Legends in Driftwise Record?" and "Extra workouts for Driftwise Record." Phone (same state) and first run: "play Legends in no deck chosen?" / "Extra workouts for no deck chosen." (broken sentence). No "Choose a deck" button on either screen; Practice raid says "Open Anki and pick a deck in the header" while Anki is open | FAIL | shots/desktop-A-nodeck-Legends.png, shots/desktop-A-nodeck-Practice.png, shots/phone-A-nodeck-Practice.png |
| 13 | N,K | 2 | No deck: "Choose a deck" on Discover, Deck, Study start (desktop) | Opens header picker, focus in it | Opens it, focus in the header picker, every screen | PASS | shots/desktop-A-nodeck-Discover.png, shots/desktop-A-nodeck-Deck.png, shots/desktop-A-nodeck-Study.png |
| 14 | N | 2 | Count of "Choose a deck" buttons on Discover with no deck | One button | Two ("Deck: Choose a deck…" at the top and "Choose a deck…" at the bottom) | FAIL | shots/desktop-A-nodeck-Discover.png |
| 15 | N,P | 2 | Look of the Study start "Choose a deck…" control | A button, never shaped like a picker | A full-width field-shaped box in the Deck row, looks like a select | FAIL (minor) | shots/desktop-A-nodeck-Study.png |
| 16 | N | 2 | Text of the "Choose a deck" buttons vs the header | Same text as the header | Buttons say "Choose a deck…"; header says "Driftwise Record (no deck)" (or nothing at first run, #18) | FAIL | shots/desktop-A-nodeck-Discover.png |
| 17 | N | 2 | No deck: Chat | A way to choose a deck | Intro text "Choose a deck in the header so Ebi knows…", no button. Acceptable as text, noted | PASS | shots/desktop-A-nodeck-Chat.png |
| 18 | N | 1,2 | First run: onboarded, no records, Anki has decks | Header invites a deck choice | Header picker is an EMPTY box with only a caret; accessible name just "Deck"; no "Choose a deck" text | FAIL | shots/C-desktop-01-first.png |
| 19 | N | 1 | First run: every sidebar screen | No fake "Default" deck, nothing named | No "Default" anywhere; Deck, Discover, Study start offer "Choose a deck" | PASS | shots/C-desktop-*.png |
| 20 | N | 1,2 | First run: Discover "Choose a deck" then Tide Pools | Header opens with Anki decks; after pick everything says Tide Pools; one record saved | Opened, listed Tide Pools, Star Charts, New deck; header + Discover Tide Pools; one record "Tide Pools" written | PASS | shots/C-desktop-choose-open.png, shots/C-desktop-choose-picked.png |
| 21 | K | 6 | Tab from page start to the header picker | Reachable, name "Deck: Star Charts, change deck" | Reached on the 3rd Tab, name exact | PASS | shots/desktop-K01-focus.png |
| 22 | K | 6 | Enter opens, ArrowDown + Enter picks Tide Pools | List opens, pick works, live region announces | Opened (aria-activedescendant), picked, header Tide Pools, live region "Now on deck Tide Pools", name updated | PASS | shots/desktop-K02-open.png, shots/desktop-K03-picked.png |
| 23 | K | 6 | Focus after a keyboard pick | Back on the picker | Back on the picker | PASS | |
| 24 | W | 4 | Two windows, same profile; window 2 on Discover; switch in window 1 | Window 2 follows within a second, notice | Followed in about 15 ms; toast "Now on Star Charts (picked in another window)."; Discover in window 2 shows Star Charts | PASS | shots/B01-window2-followed.png |
| 25 | K | 4,6 | Window 2 after following | Live region announces | "Now on deck Star Charts" | PASS | |
| 26 | W | 4 | Both windows pick within 150 ms | Both end on the same deck | Both Star Charts (the later pick) | PASS | shots/B02-race-w1.png |
| 27 | W | 4 | Another browser profile, switch in the app window, then bring the other to the front | Follows on focus | Unchanged before focus, followed after | PASS | shots/B03-otherbrowser-front.png |
| 28 | W | 7 | Anki closed, reload | Header keeps deck, marked not connected | "Star Charts" dimmed with amber dot; name "Deck: Star Charts, change deck (Anki not connected)" | PASS | shots/B04-anki-closed-header.png |
| 29 | W | 7 | Anki closed: header list and Discover, Deck, Study, Chat | Nothing marked missing, only Star Charts named | List has known records only, nothing "missing"; every screen names Star Charts only | PASS | shots/B05-anki-closed-*.png |
| 30 | W | 1 | Selected deck (Star Charts) deleted in Anki, reload | Header says missing, no silent switch | "Star Charts (missing)", no switch | PASS | shots/B06-deleted-header.png |
| 31 | W | 1 | Deck deleted: Deck screen and Study start | Say it is missing | Deck: "Star Charts (missing)". Study start: notice "Anki has no deck named Star Charts any more" + "(missing)" | PASS | shots/B07-deleted-Deck.png, shots/B07-deleted-Studystart.png |
| 32 | W | 1 | Deck deleted: Discover, Chat, Practice | Same state as header (missing) | Discover shows "Deck: Star Charts" with no missing mark and lets you Start; Chat "Ask about your Star Charts studies"; Practice "Extra workouts for Star Charts". Header and Deck/Study say missing, these don't | FAIL | shots/B07-deleted-Discover.png, shots/B07-deleted-Chat.png, shots/B07-deleted-Practice.png |
| 33 | W | 1 | Deck deleted while the app is open, window brought to front | Header shows missing | "(missing)" within 10 s | PASS | shots/B08-deleted-live.png |
| 34 | W | 1 | New deck "Reef Notes" added in Anki while the app is open, window brought to front | Appears in the header list | Not listed 2.5 s after focus; listed after a reload | FAIL (minor) | shots/B09-newdeck-list.png |
| 35 | R | 1 | Picked Reef Notes (no record yet), opened Discover | Header + Discover Reef Notes; no AI call for the pick | Header and Discover Reef Notes. 2 AI requests seen, but Discover's own level check on opening the screen also calls AI, so not proven either way | PASS (AI part not verified) | shots/B10-newdeck-picked.png |
| 36 | R | 1 | Reload after picking Reef Notes | Still Reef Notes | Still Reef Notes | PASS | |
| 37 | P | 1,2 | Phone 390 px: every sidebar screen, Tide Pools and Star Charts | Same as desktop | Same results as #3 and #4 | PASS | shots/phone-A-*.png |
| 38 | P | 2 | Phone, no deck: each "Choose a deck" on Discover (2), Deck, Study start | Opens header picker, visible, focus in it | All opened, focus in header | PASS | shots/P2-Discover-choose0.png, shots/P2-Study-choose0.png |
| 39 | P | 3 | Phone Chat "Also reading" chip | Readable, remove control usable by touch | Chip readable; the "×" remove button is 20 x 15 px, a hard touch target | FAIL | shots/P2-chat-chip.png |
| 40 | P | 2 | Phone Quick Add | Header deck only, no picker | Tide Pools only | PASS | shots/P2-quickadd.png |
| 41 | P | 2 | Phone header picker size | Fits 390 px | 363 px wide, inside the screen | PASS | shots/phone-A01-open.png |
| 42 | R | 9 | Stats eyebrow | Says it covers all decks | "ALL DECKS" | PASS | shots/desktop-A-TidePools-Stats.png |
| 43 | W | 4 | Live study session held when another window switches | Session keeps its deck, notice | Not walked: needs a real session with cards and AI grading | NOT WALKED | |
| 44 | N | 8 | Help's wording says deck | Deck words only | Not walked: needs an AI reply (hosts blocked) | NOT WALKED | |
| 45 | W | all | Page errors during all walks | None | None | PASS | |

Counts: 45 rows. 33 PASS (two with a note, #17 and #35), 10 FAIL, 2 NOT WALKED.

## Every FAIL with steps

1. **#5 Deck named 3 to 5 times on one screen** (owner's literal complaint). Select Tide Pools in the header. Open Deck:
   header, red eyebrow "TIDE POOLS", then a "Tide Pools" line. Click Quick Add: "Deck (cards go here): Tide Pools" and
   "Cards are tailored for Tide Pools" are added. Open Discover: eyebrow + "Deck: Tide Pools" + Focus placeholder "for
   Tide Pools". Open Study, Study now: eyebrow + "Deck Star Charts". All consistent, but the deck is repeated, and
   T8's "Quick Add no longer names the deck twice" does not hold (two lines in the panel).
2. **#11 Internal record name in the header.** Have a record with no deck (here "Driftwise Record"). Open the header
   picker: entry "Driftwise Record (no deck)"; pick it: the header shows "Driftwise Record (no deck)" (string
   `deck_unlinked` in App.jsx deckPicker).
3. **#12 Legends and Practice with no deck.** Pick that record. Open Legends: desktop "How do you want to play Legends in
   Driftwise Record?"; Practice: "Extra workouts for Driftwise Record." On phone and on a first run the same screens say
   "in no deck chosen?" / "for no deck chosen." (a broken sentence). Neither screen has a "Choose a deck" button; the
   raid card says "Open Anki and pick a deck in the header" although Anki is open.
4. **#14 Discover shows two "Choose a deck" buttons** with no deck (top "Deck: Choose a deck…", bottom "Choose the deck
   new cards should go to first. Choose a deck…"). The plan says one.
5. **#15 Study start "Choose a deck…" looks like a picker**: a full-width field box in the Deck row (no deck selected,
   Study, Study now).
6. **#16 Button text does not match the header**: screens say "Choose a deck…", the header says "Driftwise Record (no
   deck)" or nothing (#18). The plan says the texts match.
7. **#18 First run header is blank.** Data folder onboarded, no records, Anki has decks. The header picker shows only a
   caret, no text; its accessible name is just "Deck". A new user is not told to choose a deck there.
8. **#32 Deleted deck not marked on every screen.** Select Star Charts, delete it in Anki, reload. Header, Deck and
   Study start say "(missing)", but Discover shows "Deck: Star Charts" plainly with Start enabled, Chat says "Ask about
   your Star Charts studies", Practice "Extra workouts for Star Charts".
9. **#34 New Anki deck only after a reload.** With the app open, add a deck in Anki, bring the window to the front,
   open the header picker after 2.5 s: the new deck is not there; it shows after a reload. (The deleted-deck case is
   noticed within 10 s, so the two directions behave differently.)
10. **#39 Phone: Chat's "stop reading" × is 20 x 15 px.** At 390 px, Chat, "Also read another deck…" → Star Charts; the
    remove button is far below a comfortable touch size.

Side notes (not this feature): on phone, Chat's message box is squeezed to "Ask anyth" and the bottom bar's last icon is
cut off (shots/P2-chat-chip.png). Two browser profiles on one data folder bring up the game's "Who is studying on this
computer?" chooser (expected; the walk picks the player).

Cleanup: the app folder's `.local-sync`/`.local-offline` were parked and restored by each run; one stray invented
`.local-sync` (left when a concurrent `dev/one-deck/check.mjs` run parked and later restored it) was removed after
checking its `.source.json` named my invented folder. Port 3013 is closed, temp data folders removed, repo unchanged.


## Follow-up (fixes, 1.84.13)
Every FAIL above was fixed and is now held by `dev/one-deck/check.mjs` (185 checks, desktop + phone): the deck is
named at most once per screen besides the header; a record with no deck reads "No deck chosen" (amber), never its
internal name; Legends and Practice say "your studies" and offer one "Choose a deck" button; Discover has one such
button and marks a missing deck; Study start's button is button-sized; the first-run header says "Choose a deck…";
a deck made in Anki shows when the window comes to the front; the chip's remove button is 32 px. Not walked still: a
live study session held by another window's switch (covered by the pure `planFollow` tests), Help's spoken wording.
