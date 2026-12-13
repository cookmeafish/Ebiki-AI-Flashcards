# One deck everywhere (2026-12-13)

Goal (owner): one selected deck for the whole app, a single variable every screen reads; a change anywhere updates it
everywhere; persisted across restarts; synced across windows and tabs; no second pickers; only "deck" in the UI; it
stays right in every scenario. Sweep of every place: [one-deck sweep](../reviews/2026-12-13-one-deck-sweep.md).
Related: [safe deck conversion](2026-12-13-safe-deck-conversion.md).

## Angles
[R] returning user with saved data · [W] what can go wrong · [N] first-time user · [P] phone · [K] keyboard/screen reader

## Design
1. **The variable**: the active record (`activeModeId`, persisted in `modes/_meta.json`) IS the selected deck; its
   `ankiDeck` is the deck. Every screen reads `activeMode.ankiDeck`; no screen keeps its own copy (sweep #1, #3, #7,
   #14). No `decks[0]` / `'Default'` fallback anywhere (sweep #2, #8, #9, #10, #14) [N: nothing writes to a fake
   Default].
2. **One picker**: the header DeckSwitch. Per-page pickers removed (Discover, deck browser, Study start, Picture,
   fight settings) [R][N]. A screen with no deck shows one "Choose a deck" button whose text matches the header's
   and which OPENS the header picker and puts focus in it [N][K]. Screens may repeat the deck name as read-only text,
   never shaped like a picker [P].
3. **Explicit other decks** name their target in the label: Chat "Also reading: X" chip with a labelled remove button
   (context only; cards and progress notes always go to the selected deck) [N][K][R]; "Copy to deck" / "Move to
   deck"; Settings "Clear saved questions for deck" [W].
4. **Windows and tabs**: a switch is broadcast (`BroadcastChannel('ebiki-deck')`, plus a modes re-read on focus); the
   other window follows within a second, last pick wins [W]. A window with a live study session keeps it on its own
   deck and shows "Another window switched to X. Finish or end this session" [R][W]; ratings still sync to the original
   deck.
5. **Long jobs** are pinned: Discover generation/saves, deck analysis, bulk edit, dup scan, Quick Add, card
   generation drop their result when the deck changed (run tokens), never landing in the new deck [W].
6. **Switch announced** in a polite live region "Now on deck X" [K]. The header control's accessible name is
   "Deck: X, change deck" [K].
7. **Anki closed**: header keeps the remembered deck, marked not connected; nothing marked missing on an unread list
   [W] (already true: `ankiDecksUnreadRef`).
8. **Wording**: Help's prompt and every locale say deck, never mode [N].
9. **Stats** eyebrow says the numbers cover all decks [R].

Not in this round (said plainly): following a deck RENAMED inside Anki by deck id [W] (today a renamed deck shows
"not found in Anki" with Link to a deck); a search field and bottom sheet in the picker [P]; a global shortcut [K].

## Tasks
- [x] T1 Discover: no own deck (sweep #1, #2). Reads, profiles and saves to the selected deck only (a save checks the
  deck live, never a deck changed meanwhile); no deck = "Choose a deck" (opens the header picker), Start and
  Re-analyze off, no AI call. Checked by `dev/one-deck/check.mjs` (T9's check, built first: desktop + phone).
- [x] T2 Deck browser follows the selected deck (#3 to #6). Its own select and its remembered `ebiki-deck` are gone;
  it shows the selected deck read only (or "Choose a deck"); a header switch with an unaccepted review asks first
  (`deck_switchDiscard`, as the old select did).
- [x] T3 Study start screen: no picker, no `decks[0]` (#7, #8). Read-only deck, "(not found)" or "Choose a deck";
  every start-screen fallback to the first deck removed (a live session still keeps its own deck).
- [x] T4 `subject.deck`, learner context, Picture: selected deck only; no-deck states (#9, #10, #14). Also the
  tapped-word card, Chat cards and Help's deck-edit receipt lost their first-deck fallback; every add with no deck
  says `deck_chooseFirst` and adds nothing; Picture's select is read only. Settings' "Clear saved questions" keeps its
  picker as an explicit target (`data-deck-target`), starting at the selected deck.
- [x] T5 Fight settings / NodeRun / Roleplay pickers → "Choose a deck" button (#11). One kit part, `kit/DeckNote.jsx`
  (the selected deck read only, else the button), through a generic `ctx.cards.chooseDeck()` (opens the header
  picker); `setModeDeck` stays for code that picks a course's own deck. On screen: covered by the T9 walk.
- [x] T6 Chat: "Also reading" context only; list by deck (#12, #13). Cards and progress notes always go to the selected
  deck; the other deck is read for context only (marked `data-deck-target`, never offers the selected deck). The chat
  list shows the selected deck's chats (plus untagged ones and the open one); a deck switch starts a new chat when the
  open one belongs to another deck (a saved chat keeps its own deck on disk). Check: 101 of 102, the last is T7.
- [x] T7 Cross-window sync + live session banner + live-region announcement (#21). `utils/deckFollow.js` (pure,
  tested) plans what a window does; every saved records write is announced on BroadcastChannel `ebiki-deck`, and a
  window coming back to the front re-reads (another browser or computer shares no channel). Following only reads, so
  windows never loop. A live study session is never switched: a notice names the waiting deck. The follow notice is a
  `role="status"` toast. Real-app check: same-profile window and another browser both follow (104 of 104).
- [x] T8 Help wording, Stats label (#15, #18, #19). Help's prompt sends the selected deck, never the record's name,
  and describes the header picker and "How this deck teaches" (inside the prompt budget). Stats says "All decks" (its
  numbers cover the collection). Found on the way: five screens fell back to the internal record name with no deck
  (Deck, Chat eyebrow and intro, Discover, live Study): now the deck or nothing; Quick Add no longer names the deck
  twice.
- [x] T9 Mismatch test: every screen's shown deck equals the header's (Playwright, all screens, both widths), the
      scenario tests, screenshot sweep, journey walk, independent judge
      Done 1.84.12 to 1.84.13: `dev/one-deck/check.mjs` 185 of 185 (screens, scenarios: reload, Anki closed, deck
      deleted and added in Anki, stale selection, two windows, another browser on focus). Walk:
      [[../reviews/2026-12-13-one-deck-journey-walk]] (10 FAIL, all fixed). Judge:
      [[../reviews/2026-12-13-one-deck-judge]] (1 FAIL + 8 problems, fixed except the shared-folder question for the
      owner).
