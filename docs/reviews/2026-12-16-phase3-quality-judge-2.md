# Phase 3 answer queue: second quality judge (2026-12-16)

Asked by oversight: a fresh judge (it had not built or seen the queue) re-walked the items the first judge failed (1, 7,
8) and the two it did not walk (9, 10), the open notes, and a regression sample, in the real app (fake AnkiConnect, AI
stubbed, temporary data, bundled Chromium). It judged commit 9e83eebd4 on an exported copy (the worktree moved during
its first run, which it threw out). The later commits (c0470af5f, b9919e648, 61e608b83) change only the queue's
at-most-once internals and the page's hand-off; they are covered by the drain tests and outbox-check (43/43), not by
this walk. Its report, unchanged:

# Second quality judge: study with Anki closed (answer queue), commit 9e83eebd4 (1.107.3)

Judged 2026-12-16. **Build:** the worktree changed under the first run (new commits c0470af5f and b9919e648 at 23:25 and 23:30, then uncommitted edits to outboxDrain.js, outboxFs.js and the plan). The app hot-reloaded mid-walk, so that run mixed builds. It is kept only for reference (`walk-run1.log`, `shots-run1-mixedbuild/`). Every verdict below comes from run 2, made on an exported copy of commit 9e83eebd4 (`git archive`, node_modules linked, deleted afterwards).

**Setup:** app on port 3012, fake AnkiConnect on 8798, temporary EBIKI_DATA_DIR, EBIKI_ENV_DIR and EBIKI_LOCAL_DIR (all removed), AI stubbed, Playwright's bundled Chromium with `--mute-audio`. No repo file was edited, nothing was parked in the real worktree, nothing listens on 3012 or 8798 now, and no processes are left. The old-build session for item 9 is this build's snapshot (made with the switch off) with the Phase 3 additions removed: `basedOnAt`, `collectionKey` and the per-card `outbox*` fields. I did not run the old build itself.

**Files** (all in this folder): script `walk.mjs`, log `walk.log`, screen text `texts.log` (499 lines), screenshots `shots/NN-*.png`.

**Dashes:** 0 em or en dashes in any on-screen text. No page errors.

| # | Verdict | What I saw | Screens | Why |
|---|---|---|---|---|
| 1 | **PASS** | Start screen: one grey line "Anki is closed. Keep studying: your answers are saved here and go into Anki when it opens. The cards come from this computer's copy of Anki, as of Dec 16, 11:35 PM." The Study Session setup screen shows the same calm line under the title and no "needs setting up" banner or Open Anki button. I watched it for 6 s and from Start to the first card: no banner at any moment. | 07 to 10 (start, desktop and phone, light and dark), 11 to 14 (setup), 15 (first card) | The blocker is fixed. Nit: the phone setup screenshots open scrolled below the line. The page text confirms the line is there. |
| 7 | **FAIL** (low) | AI unreachable and Anki closed: the session starts with a clean question ("What is the word for: "bay"?"), answering works and the next card follows. The only message is the red toast "Could not reach the AI provider. Check your connection and try again." The calm "simpler questions for now" line is missing. I saw no flip card: it was a typed session, so "never offers Easy" was not seen. | 16, 17 | Unchanged from the last judge, and left this way by decision 18. A learner can keep going, but the red "try again" reads as if studying stopped. |
| 8 | **FAIL** (low, by design) | First start with the switch off: no notice anywhere. Settings > Anki & audio explains it in the switch's own text. | 01, 02 | As written, the item is not met. Decision 7 (off by default) makes it moot, and the owner decides. A learner who never turns the switch on loses nothing. |
| 9 | **PASS** | Old-build snapshot: "playa" synced and locked, "vela" with its send in doubt (Anki already had it), "bote" graded and unsynced. Restored with the switch on and Anki closed: playa "🔒 Synced"; vela and bote "● not synced"; "Save 2 for Anki now". Save queued only bote ("Waiting for Anki"), and vela stayed out of the queue. Anki reopened: bote +1 review, vela +0 (settled from Anki's log and shown Synced), playa +0. Same counts 15 s later. Nothing was sent twice. | 03 to 06 | The at-most-once rules hold across the old snapshot. Nit: with Anki closed, the in-doubt card keeps a "Save 1 for Anki now" button that cannot do anything until Anki opens. |
| 10 | **FAIL** (low; the queue part passes) | With 8 answers held by "Waiting for AnkiWeb", I edited "mástil" on the Deck tab. The image and the `[sound:]` were kept. The bold `<b>Ejemplo</b>` became plain "Ejemplo", and the image moved after the sound with an extra blank line. A note changed in Anki while the editor was open was refused ("This card changed in Anki after you opened the editor...") and Anki's text was kept. The edits did not make either answer a conflict. After Send anyway, each went into Anki once and both notes kept their content. | 32, 33, 34 | "Never lands over a newer change" and "the answer still goes in once" pass. "Keeps markup" fails: bold is lost. This is the Deck editor's plain-text behavior, not the queue, but a learner who bolds labels in Anki would notice. |
| C (countdown) | **PASS** | With Anki closed: "Unsaved ratings are saved here for Anki in 4:52. Correct them before then, or save now." No "lock into Anki" and no "sync now". Each card still shows a small "● not synced". | 18 to 21 | Fixed. The "not synced" chip is a small leftover in the old wording. |
| D (chip after reload) | **PASS** | Reload mid-session with Anki closed: the "N New · N Learn · N Due" chip did not appear in 12 s, never showed 0 · 0 · 0, and stayed hidden after one more answer. Once Anki was open, it showed real numbers (4 New · 0 Learn · 24 Due). | 24 to 27 | No false numbers. After an offline reload the chip is gone for the rest of the session, which is minor. |
| Counter tooltip | **PASS** | "Answers saved on this computer for Anki, and any that need you to decide. Click to see them." Shown on hover over "2 waiting for Anki" and over "3 need you". | 22, 23, 39, 40 | Now true for both kinds. |
| ⚠ on a phone | **PASS** | Phone header "⚠ 3" when answers need the learner, "⏳ 2" while they wait; light and dark. | 41, 42, 27 | Distinct sign as intended. The deck name still shrinks to "Sh..." / "Shado...". |
| Damaged line | **PASS** | "1 saved answer could not be read and was set aside." sits in amber above "3 answers need you:". | 35 to 38 | Fixed placement. Nit on phone: the toast "Some answers need you..." covers the first "Add mine too" button in the list it points to (37, 38). |
| 2 | PASS | "3 waiting for Anki"; Settings lists "cuerda": Good (Dec 16, 11:37 PM) and the others, plus "Until they are sent, don't review the same cards in Anki or on your phone." | 28 to 31 | No regression. |
| 4 | PASS (sample) | After a reload mid-session: same "2 waiting for Anki", no reload box. | 24 | No regression. |
| 11 | PASS (sample) | Fresh server, AnkiWeb failing: "Waiting for AnkiWeb, so reviews from your other devices come in first." plus Send anyway; nothing was sent until it was pressed. | log | No regression. |
| 12 | PASS (sample) | Anki reopened with 3 waiting: each went into Anki once, within 3.3 s. | log | No regression. |
| 13 | PASS | Two cards answered offline were also reviewed "on the phone". After Send anyway nothing was added for them (+1 each = the phone's review). Rows read: "You also reviewed "puerto" on another device (...). Anki kept that review. Your answer here was Good." with "Keep Anki's (recommended)" and "Add mine too". Keep Anki's added nothing. Add mine too added one follow-up review (+2 total, interval 1 to 3). | 35 to 38, 43 | No regression. |
| 17 | PASS | ""concha" was deleted in Anki, so your Good answer has nowhere to go." with only "Drop it"; dropped on click. | 35 to 38 | No regression. There is still no "Details" or "Nothing else is affected" (minor). |
| Card asked twice | PASS | Anki took 3 answers and closed 11.3 s after opening. Two offline sessions then asked ["ola","puerto","mástil","concha","quilla"] and ["muelle","red","roca"]: none of the 6 cards answered earlier (online or offline) and no repeats between sessions. | log | Held. |

**Counts over the items judged:** 14 PASS, 3 FAIL (7, 8 and 10, all low), 0 not walked. Item 10 and the old-build session of item 9 were walked for the first time.

## Verdict: would the owner be happy to switch this on? **Yes.**

The blocker is gone: with Anki closed, the start screen and the Study Session setup screen both show one calm line and no setup banner. The countdown wording, the chip, the tooltip, the phone ⚠ and the damaged line are all fixed. Data safety held everywhere I looked: every answer reached Anki at most once, including across an old-build session with a send in doubt; sent cards were never asked again; conflicts, deletions and the AnkiWeb wait all waited for a click.

What is left, and whether a learner would care:
- **7, red "Could not reach the AI provider... try again" with no AI.** Studying goes on with clean questions. A learner may briefly think something broke but can keep answering. Low.
- **8, no first-start notice.** The switch is off by default and explains itself, so a learner never meets the change unasked. Would not care.
- **10, the Deck editor drops bold, and the image moves after the sound, when a card is saved.** This is not caused by the queue (edits never clash with waiting answers, and a newer change in Anki is never overwritten). A learner who formats card backs in Anki would notice the bold vanish after an Ebiki edit. Worth a separate fix, not a reason to keep the switch off.
- Small nits: "● not synced" chips beside the "saved here for Anki" countdown; a "Save 1 for Anki now" button for an in-doubt card while Anki is closed; on a phone, the "Some answers need you" toast covers the first "Add mine too" button.


## Reasons for the remaining fails

| Item | Why it is left | Would a learner care |
|---|---|---|
| 7: with no AI, only the red "Could not reach the AI provider" toast | The toast is true (the AI could not be reached) and the questions under it are clean; studying goes on. A calmer line belongs to the AI error classifier, which every screen shares, not to the queue. | Briefly; the next card shows at once. |
| 8: no first-start notice | The switch is off by default and its Settings card explains what it does (plan decision 7). | No. |
| 10: the Deck editor drops bold and moves an image after the sound when saving | The queue part passes (a newer Anki edit was refused and kept; both waiting answers went in once). The formatting loss is the Deck editor's plain-text round trip, present before Phase 3. Logged as a separate follow-up, not part of this change. | Yes, for decks with bold labels: a follow-up of its own. |

The nits (a "not synced" chip beside the countdown, a "Save 1 for Anki now" button for an in-doubt card while Anki is
closed, the phone toast over the first "Add mine too", the deck chip hidden for the rest of an offline session after a
reload) are follow-ups, none blocks.
