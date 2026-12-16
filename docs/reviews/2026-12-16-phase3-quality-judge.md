# Quality judge: study with Anki closed (answer queue), build 1.107.2

Judged 2026-12-16 on worktree `card-store-p3plan`, commit e7f594a1a. Real dev server on port 3011, fake AnkiConnect on
8799, AI stubbed (no real AI calls), Playwright bundled Chromium (`~/.ebiki-drive`, `--mute-audio`), invented temp data
folders (EBIKI_DATA_DIR, EBIKI_ENV_DIR, EBIKI_LOCAL_DIR). The app folder's `.local-sync`, `.local-offline`,
`player.json`, `logs/token-usage.json` were parked and put back by the scripts (checked after both runs: no
`.before-outbox-check` leftovers, nothing listening on 3011 or 8799, temp folders removed). No repo file was edited.

Scripts (copies of the last walk's, with extra checks): `jwalk.mjs` (main walk), `jwalk2.mjs` (fresh server: AnkiWeb
wait, deleted note, Add mine too, plus the Study session setup screen with Anki closed).
Logs: `jwalk.log`, `jwalk2.log`, `jfindings.json`, `jfindings2.json`, `texts.log` / `jtexts2.log` (every new line of
screen text, timestamped). Screens: `shots/` and `jshots2/`. All paths below are under
the session scratch folder (not kept in the repo).

Counts: **17 PASS, 3 FAIL, 2 NOT WALKED** over items 1 to 22 (items 4, 6, 9, 10, 15, 18, 21, 22 were run by the
script too; 9 and 10 not walked). Extra findings: 3 fixed, 4 still open, 1 not walked.

| # | Verdict | What I saw | Screens | Why |
|---|---|---|---|---|
| 1 | **FAIL** | Start screen: one grey line "Anki is closed. Keep studying: your answers are saved here and go into Anki when it opens. The cards come from this computer's copy of Anki, as of Dec 16, 10:58 PM." (good, desktop and phone). But pressing STUDY NOW opens the Study Session setup screen, which shows the full amber Anki setup banner every time: "⚠️ Anki needs setting up first... pick a language, then sign in to AnkiWeb" with Open Anki / Refresh and 3 numbered steps, above the deck picker. It stays until Start is pressed. | shots/07, shots/08, jshots2/09, jshots2/10 | The last walk's "one-second flash" (finding F) is not a flash: it is the setup screen (App.jsx about line 18745, `ankiConnected === false && renderAnkiOfflineBanner()`, not gated by the switch). A wall of setup steps before the first card, contradicting the calm line one click earlier. The wording comes from this machine's Anki check; on Windows it may be another Anki banner, but any banner there is wrong with the switch on. |
| 2 | PASS | Header "2 waiting for Anki", grey "Waiting for Anki" per graded card, no badge pile. Tap opens Settings > Anki & audio with a list: "3 answers are waiting for Anki." then `"concha": Good (Dec 16, 10:59 PM)` etc. With refusals the counter reads "2 need you" (and "1 waiting for Anki · 1 needs you" when mixed). Phone: "⏳ 2". | shots/10, shots/11, shots/13, shots/14, shots/26, shots/27 | The list and the split are there. Notes: the counter's tooltip still says "Answers saved on this computer that go into Anki when it opens" over "2 need you" (not true for refused ones); on a phone the hourglass is used for "need you" too. |
| 3 | PASS | Start screen: "The cards come from this computer's copy of Anki, as of Dec 16, 10:58 PM." | shots/07 | Copy age shown before studying. The in-session chip has no time (and see finding D). |
| 4 | PASS | Reload mid-session: same "2 waiting for Anki", no reload box; the unsaved third answer still offered "Save 1 for Anki now", and saving made 3 waiting. | shots/12 | Unchanged from the last walk. |
| 5 | PASS (sample) | Anki reopened with 3 waiting: all 3 in Anki after 1.3 s, each once; toast "3 answers went into Anki."; counter gone after 9.3 s. | shots/15 | No regression. |
| 6 | PASS | "Until they are sent, don't review the same cards in Anki or on your phone." under the waiting list. | shots/13 | Only in Settings, as before. |
| 7 | **FAIL** (low) | AI unreachable and Anki closed: the question is now clean ("What is the word for: "shell"?", no "Traducción:" label). But the line is still a red toast "Could not reach the AI provider. Check your connection and try again.", not a calm "simpler questions for now". The flip card "never offers Easy" part was not walked. | shots/09 | The label bug is fixed; the calm wording the item asks for is not there, and "try again" suggests the session cannot go on although it can. |
| 8 | **FAIL** (low, by design) | Fresh start, switch off: no setting changed, no freeze; no first-start notice anywhere; only the card's own description explains it. | shots/02, shots/03 | Not met as written. The plan (decision 17) calls it moot under decision 7 (off by default). I agree it is low; the owner decides. |
| 9 | NOT WALKED | | | Needs a session snapshot from an older build. |
| 10 | NOT WALKED | | | Card editing (Deck tab) is outside the queue. |
| 11 | PASS (sample) | Fresh server, AnkiWeb failing, Anki reopened: nothing sent, Settings: "Waiting for AnkiWeb, so reviews from your other devices come in first." + "Send anyway"; Send anyway sent the clean answer once and the phone-reviewed one became a conflict. In the main walk (Anki had been open 2 minutes earlier) the pull was skipped and no wait appeared (finding H, unchanged). | jshots2/13, jshots2/14 | Same as the last walk. The wait still shows only in Settings; the header says "3 waiting for Anki". |
| 12 | PASS | Online: each answer in Anki once (2/2, then 1/1 in walk 2); badge "Waiting for Anki" turned "🔒 Synced" 3 to 4 s after Save (was about 22 s). Offline: 3/3 sent once, in answer order. | shots/05, jshots2/02 | Fixed. The text is "Synced", not "Saved in Anki"; same meaning. |
| 13 | PASS | 3 answered offline, 2 also answered "on the phone": nothing added for the two; toast "Some answers need you. See Settings > Anki & audio."; rows "You also reviewed "brújula" on another device (Dec 16, 11:00 PM). Anki kept that review. Your answer here was Good." with "Keep Anki's (recommended)" / "Add mine too". Keep Anki's: nothing added. **Add mine too now adds one follow-up review**: `setDueDate "3!"` + `insertReviews`, one new log row, interval 1 to 3, reps unchanged, card left the list. Walk 2 (AnkiWeb still failing): after Add mine too the answer went back to "1 answer is waiting for Anki" with the "Waiting for AnkiWeb / Send anyway" line again, nothing sent yet. | shots/17, shots/18, shots/19, jshots2/15, jshots2/16 | Fixed. Note: after Send anyway, an Add mine too waits for AnkiWeb again, so the learner needs a second Send anyway; it says so on screen. |
| 14 | PASS (sample) | The card answered only on the phone ("farol") was never offered in the two later offline sessions; no message. | jwalk.log | No regression. |
| 15 | PASS | Anki dropped the connection mid-send on "arena": settled from the log, exactly 1 review. "Checking" not seen on screen (settled within one run). | jwalk.log | Data path as before. |
| 16 | PASS | Anki on "Second Profile" with 4 waiting: nothing sent, nothing refused. Settings: "Anki has the profile "Second Profile" open, but 4 waiting answers came from another profile or collection. Open that one in Anki to send them." | shots/23 | Names the open profile now. Gaps: it does not name the profile the answers belong to, and it is only in Settings (study home shows nothing; header shows "4 waiting for Anki"). Actionable and true, so a pass. |
| 17 | PASS | Deleted note (both walks): ""roca" was deleted in Anki, so your Good answer has nowhere to go." with only "Drop it"; Drop worked. | shots/24, shots/25, jshots2/15 | Fixed (no false "keep it for later"). No "Details" with Anki's reason and no "Nothing else is affected"; minor. |
| 18 | PASS | (Status stubbed, no device id) Start screen: "This computer could not identify itself, so answers can't wait here. Open Anki to study, or restart Ebiki." | shots/29, shots/30 | Before studying. |
| 19 | PASS | Queue folder read-only, Save pressed: queue unchanged, card "● not synced", red band "Your answers could not be saved for Anki yet. They stay here, and Ebiki tries again in a minute." Writable again: Save worked. | shots/22 | Fixed; no false "saved". |
| 20 | PASS | Damaged file: readable answers kept, damaged one moved to `damaged/`, Settings: "1 saved answer could not be read and was set aside." (status `damaged: 1`). | shots/23, shots/24 | Fixed. Placement nit: the line sits under the heading "2 answers need you:", so it reads as one of the two. |
| 21 | PASS (sample) | Server restarted with 4 waiting: same 4 back, "4 waiting for Anki"; afterwards the sendable answer went in once. | jwalk.log | No regression. |
| 22 | PASS | Not-due card: "Anki isn't asking for "vela" right now, so your Good answer wasn't added." Keep it: back to waiting, not sent or refused again over two runs, not asked in an offline session; once due, sent once. | shots/24, shots/28 | As before. |

## Extra findings from the last walk, re-walked

| | Verdict | What I saw |
|---|---|---|
| A. Cards already sent asked again offline | **FIXED** | Anki took 3 answers (remo, concha, cabo) and closed about 12 s later. The next offline session asked brújula, bote, puerto; the two after that asked none of the cards already answered (online or offline) either. Status listed sent cards in `heldCards`. |
| B. Dropped answer shows "Synced" after reload | **FIXED** | After Keep Anki's, "brújula" reads "Not added to Anki", before and after a reload (shots/20, shots/21). |
| C. "Sync" wording while Anki is closed | **OPEN** (kept by the plan) | Still "Unsynced ratings lock into Anki in 4:57. Correct them before then, or sync now." and "● not synced" beside a "Save 1 for Anki now" button with Anki closed (shots/10, shots/22). Nothing locks into Anki while it is closed; to a learner this is the one place that sounds wrong. |
| D. Chip "0 New · 0 Learn · 0 Due" after a reload offline | **OPEN** | Still seen after the reload mid-session while cards are asked (shots/12) and in the walk-2 session (shots/21). |
| E. Phone header squeezes the deck name | **IMPROVED** | Counter is now "⏳ 2"; the deck name still shrinks to "Sh..." / "Shado..." (shots/11, shots/27). |
| F. Setup banner "flash" | **OPEN, worse than thought** | It is the Study Session setup screen's banner, shown every time (item 1). |
| G. Counter counted refused as waiting | **FIXED** | "2 need you" / "1 waiting for Anki · 1 needs you". Tooltip wording not updated (item 2). |
| H. AnkiWeb pull at most every 10 minutes | **OPEN** (unchanged) | Main walk: Anki closed 2 minutes after a pull, reopened, no wait, sent at once. |
| I. Old session coming back | NOT WALKED | Not targeted this time. |

No em or en dashes appeared in any on-screen text (0 in both text logs). No page errors.

## Verdict as a learner would get it

**Wording.** Mostly plain, calm and accurate: the start-screen line with the copy's age, "N waiting for Anki", the
list of waiting cards, "went into Anki", the conflict rows, the deleted and not-due rows, the not-saved band and the
damaged count all read well on desktop and on a phone (checked every screenshot). Nothing claimed a false save.

**Still false or confusing:**
1. The Study Session setup screen tells a learner who chose to study with Anki closed that "Anki needs setting up
   first", with three setup steps. That is the screen right before the first card, every session. This is the main
   thing a learner would hit.
2. "Unsynced ratings lock into Anki in 4:57 ... or sync now" with Anki closed (the plan keeps it on purpose; I think a
   learner reads it as wrong).
3. The in-session chip "0 New · 0 Learn · 0 Due" after a reload while cards are still asked.
4. With no AI, a red "Could not reach the AI provider ... try again" toast instead of a calm line.
5. Small: the counter tooltip says refused answers "go into Anki when it opens"; on phones "need you" also shows an
   hourglass and the deck name is cut to a few letters; the damaged line sits under "N answers need you:".

**Data safety** held everywhere I looked: every answer reached Anki at most once, sent cards were not asked again,
conflicts and refusals waited for a click, Add mine too added exactly one follow-up review.

**Would the owner be happy to switch this on? No, not yet.** The data side is now right and the most serious
finding from the last walk (cards asked again) is fixed, as are 13, 17, 19, 20, 2, 3, 12, B and G. But the first
thing a learner sees after "Study now" with Anki closed is a setup-steps banner saying Anki needs setting up, which
contradicts the feature and would make the owner think it is broken. Fix that banner (gate it on the switch, like the
start screen), and ideally the "lock into Anki / sync now" line and the 0/0/0 chip, and it would be a yes.
