# Journey walk: study with Anki closed (answer queue)

Walked 2026-12-16 on branch card-store-p3plan (HEAD 53ecac771), worktree `/data/projects/Ebiki-AI-Flashcards/.claude/worktrees/card-store-p3plan`.
Real dev server on port 3011, fake AnkiConnect on 8799 (invented deck, 12 extra invented due cards), AI stubbed,
Playwright bundled Chromium (muted), invented temp data folders. The app folder's `.local-sync`, `.local-offline`,
`player.json`, `logs/token-usage.json` were parked and put back (checked: no `.before-outbox-check` leftovers).
The outbox timer was left at its real default (60 s), unlike the harness (3 s).

Scripts: `walk.mjs` (main walk), `walk2.mjs` (re-walk of items 11, 12, 13, 17 from a fresh server).
Logs: `run.out`, `run2.out`, `texts.log` / `texts2.log` (every line of text that appeared on screen, timestamped).
Screens: `shots/` (walk 1) and `shots2/` (walk 2) were kept in the session scratch folder, not in the repo.

Counts: **10 PASS, 10 FAIL, 2 NOT WALKED.**

| # | Verdict | What I did | What I saw | Screens |
|---|---|---|---|---|
| 1 | PASS | Closed Anki, opened Study. | Within 2 s, one grey line under Study now: "Anki is closed. Keep studying: your answers are saved here and go into Anki when it opens." No red wall on the start screen, desktop and phone dark. But see finding F: a setup banner flashes for about a second when the session starts. | shots/06, shots/07 |
| 2 | FAIL | Answered 2 offline, saved, opened graded cards, clicked the counter. | Header counter "2 waiting for Anki" and a small grey "Waiting for Anki" per card: good. But a tap opens Settings with only a COUNT ("3 answers are waiting for Anki."), never a list of which cards. And the counter counts answers Anki refused as waiting: header "5 waiting for Anki" while the queue held 3 pending + 2 refused. | shots/09, shots/10, shots/12, shots/19 |
| 3 | FAIL | Looked for "as of <time>" or the copy's age on the start screen and in the session while offline. | Neither exists. The due chip shows plain "4 New · 0 Learn · 13 Due" from the copy, no time; after a reload in an offline session it even reads "0 New · 0 Learn · 0 Due" (finding D). | shots/06, shots/11 |
| 4 | PASS | Mid-session (2 saved, 1 graded but not saved), reloaded the page. | Same counter "2 waiting for Anki" came back, no reload box; the unsaved third answer was still in the session with "Save 1 for Anki now", and saving it made 3 waiting. | shots/11 |
| 5 | PASS | Reopened Anki with 3 waiting (real 60 s timer). | All 3 in Anki 1.3 s after it opened, each once. Green toast "3 answers went into Anki." Counter gone after 9 s. | shots/14 |
| 6 | PASS | Opened the queue card while answers waited. | "Until they are sent, don't review the same cards in Anki or on your phone." Shown only inside Settings > Anki & audio, never on the study screen, so a learner who never opens Settings won't see it. | shots/12, shots/13 |
| 7 | FAIL | Anki closed AND the AI unreachable, started a session. | No calm "Offline: simpler questions" line. A red toast "Could not reach the AI provider. Check your connection and try again." and a fallback question that shows the card's raw label: What is the word for: "Traducción: lantern"? (with a "Use it" tier chip). The "flip card never offers Easy" part was not walked. | shots/08 |
| 8 | FAIL (low) | Fresh start of this build, then ticked the switch. | No setting changed (switch off by default) and no freeze: good. The promised one-line notice never appears, before or after ticking; only the card's description says it. Possibly moot by decision 7 (off by default), but the item as written is not met. | shots/02, shots/03, shots/04 |
| 9 | NOT WALKED | | Needs a study snapshot written by an older build; not set up. | |
| 10 | NOT WALKED | | Card editing (images, audio, markup) is the Deck tab, not the queue; not exercised here. | |
| 11 | PASS (with notes) | Fresh server, AnkiWeb sync failing, reopened Anki with 3 waiting. | Nothing sent; Settings card: "Waiting for AnkiWeb, so reviews from your other devices come in first." + "Send anyway". Send anyway sent the clean answer once and turned the phone-reviewed one into a conflict. Notes: the wait shows only in Settings (the study screen and header say nothing); after Send anyway finished, the "Waiting for AnkiWeb / Send anyway" line stayed on the card; and in walk 1, where Anki had been open 1 minute earlier, the AnkiWeb pull was skipped entirely (a pull counts for 10 minutes), so no wait appeared at all. | shots2/11, shots2/12, shots2/13 |
| 12 | FAIL | Answered online and offline, watched badges and Anki's log. | Each answer reached Anki exactly once (online 2/2, offline 3/3). But: (a) online, the cards said "Waiting for Anki" for about 22 s after Anki already had them, then "🔒 Synced"; "Saved in Anki" never appears; (b) cards already sent were ASKED AGAIN offline (finding A). | shots/05, shots2/02 |
| 13 | FAIL | 3 answered offline, 2 also answered "on the phone", reopened. | Nothing added for the two; toast "Some answers need you. See Settings > Anki & audio."; rows read "You also reviewed "farol" on another device (Dec 16, 10:35 PM). Anki kept that review. Your answer here was Good." with "Keep Anki's (recommended)" and "Add mine too". Keep Anki's works (nothing added). **Add mine too never adds a follow-up review**: in walk 1 it turned into a second problem row "Anki isn't asking for "brújula" right now, so your Good answer wasn't added."; in walk 2 it went back to "1 answer is waiting for Anki" and nothing reached Anki (card due, interval, reps and log unchanged). Also the "another device" wording lies in one case (finding A). | shots/16, shots/17, shots/18, shots2/13, shots2/14 |
| 14 | PASS | A card answered only on the phone, then Anki opened, then closed again and studied offline. | That card was never offered in the later offline sessions; no message. | run.out |
| 15 | PASS (data) | Made Anki record the answer and then drop the connection mid-send. | The answer was settled from Anki's log: exactly 1 review, never resent. The "checking" state was not observed on screen (it settled within one run). | run.out |
| 16 | FAIL | Reopened Anki on another profile with 4 answers waiting. | Nothing sent, nothing marked refused: good. But the line is generic ("Anki is open on another profile or collection. Switch back to the one these answers came from to send them."), names neither profile, and appears only in Settings; the study screen shows nothing. | shots/20 |
| 17 | FAIL | Answered a card offline, deleted its note in Anki, reopened (walk 2, fresh answer). | Shown as "Anki isn't asking for "brújula" right now, so your Good answer wasn't added." with "Keep it for when Anki shows the card again" (a deleted card never comes back). No "deleted" wording, no Details. | shots2/13 |
| 18 | PASS | Status stubbed to "no device id", Anki closed. | Before studying, on the start screen: "This computer could not identify itself, so answers can't wait here. Open Anki to study, or restart Ebiki." (Walked with a stubbed status route, not a real unreadable machine id.) | shots/24, shots/25 |
| 19 | FAIL | Made the queue folder read-only, answered 1, pressed Save. | Nothing was saved (queue unchanged) and the card stayed "● not synced" with the Save button (good), but the screen said, in a red band: "Anki is closed. Your answers stay saved and go in when it opens." That is false. With the folder writable again, Save worked. | shots/19 |
| 20 | FAIL | Put a damaged file in the queue folder, then let the writer run. | Readable answers kept and the damaged one moved to a `damaged/` folder, but no notice ever: status reported `damaged: 0` and the card never showed a count. | shots/21 |
| 21 | PASS | Restarted the server with 6 answers waiting (as an update would). | Same 6 came back, counter "6 waiting for Anki"; after reopening, the one sendable answer went in once. | run.out |
| 22 | PASS | Set a waiting card not due in Anki, reopened. | "Anki isn't asking for "ola" right now, so your Good answer wasn't added." + "Keep it for when Anki shows the card again" / "Drop it". After Keep: back to waiting, not sent and not refused again over two runs, not asked in an offline session; once made due it went in exactly once. | shots/21, shots/22, shots/23 |

## Things a learner would hit (beyond the items)

A. **Cards already sent to Anki are asked again offline.** Anki was open about 10 s (the 3 answers went in), then closed. The next offline sessions asked "costa" and "isla" again (and "costa" a third time). The repeat answers then came back as "Anki isn't asking for this card right now", or worse, "You also reviewed "costa" on another device (10:34 PM)", where that review was Ebiki's own earlier send. That row offers "Add mine too", which would add a second answer for one study. Cards with a refused or conflict answer ("brújula") were also offered again, against decision 6. Nothing reached Anki twice in this walk, but the learner did the work twice and got a false message.

B. **A badge that lies:** a "Keep Anki's" (dropped) answer showed "🔒 Synced" in the graded list after a reload. P3 says it should read "Not added to Anki".

C. **Offline wording still talks about syncing:** "Unsynced ratings lock into Anki in 4:57. Correct them before then, or sync now." and "● not synced" while Anki is closed and the button reads "Save N for Anki now".

D. After a reload in an offline session the chip reads "0 New · 0 Learn · 0 Due" while cards are still being asked.

E. Phone width: the header counter squeezes the deck picker down to a dot, so the deck name disappears (shots/10).

F. Starting an offline session flashes the full Anki setup banner for about a second ("⚠️ Anki needs setting up first. In the Anki window: pick a language..." with Open Anki / Refresh and 3 steps), seen in both walks' text logs at the session start; between screenshots, so not captured. The wording comes from this Linux machine's Anki check, so on Windows it may be a different banner, but it should not show at all with the switch on.

G. The header counter counts refused answers as "waiting for Anki" (they will not go in without a click).

H. The AnkiWeb pull runs at most every 10 minutes, so after a short Anki close the queue sends without pulling AnkiWeb first. In the fake the phone's review was already in the local log, so the conflict was still caught; with a real phone review still on AnkiWeb it would not be.

I. After clearing the study session and reloading, the earlier session sometimes came back (seen in walk 1 cycle 2 and walk 2). This may be my harness (it clears only the browser's copy), so treat it as unconfirmed.

No em or en dashes appeared in any text on screen (checked over every line in both text logs).
