# Legends walk: first-time user (2026-11-23)

Angle: someone who has never opened Legends, judging only from what is on screen. Walked by a fresh agent that had not
seen the code; saved by the coordinator from its report (the agent could not write files). Related:
[returning walk](../returning/findings.md), [fix 1](../fix-1-adventure-up-next.md).

## How this was run
- Agent dev server on port 3001, Playwright's bundled Chromium (muted, speech stubbed), 1440x900 and 390x844, one pass
  at 150% app zoom.
- Every data write stubbed; `/api/feature-data` in memory and empty at start, so Legends opened as for a newcomer.
  Cheat mode off in the served config.
- Every AI host stubbed: question and lesson wording in the shots is fake. Judge layout, flow and labels only.
- Active mode: a Security+ mode, Anki not connected, so the raid and "Add to deck" paths dead-end.
- The boss fight is reached only with cheat mode on for one run (`50*` to `53*`); "Win now / Fail now" there is not
  what a user sees.
- `MapView.jsx` changed during the walk (fix 1 landed mid-walk), so adventure map shots before and after differ.
- Not walked: placement test, the Adventure mission step, a won or lost boss result, the Legends settings card, light
  theme, phone questionnaire steps 3 to 5.

Severity: 5 = blocks or badly misleads a newcomer, 1 = polish.

## 1. First choice screen (`01`, `02-*`, `40d-*`)
- Clean and calm, the best screen. (pass)
- The Career description packs four unexplained game ideas into one sentence. Sev 2. Fix: "A ready-made course: short
  lessons with quizzes, in the exam's order. Beat a boss at the end of each part."
- Unclear why to pick one over the other. Sev 2. Fix: one "who it is for" line per card.
- Phone: the adventure card is below the fold. Sev 1. Trademark text under the main button. Sev 1.

## 2. Career mode: the course map (`04`, `05-*`, `06-*`, `41d-*`, `17d/17p-*`)
- About 7 desktop and 8+ phone screens for Domain 1 alone. Sev 4. Fix: islands overview + Up next; one island's
  detail on its own view or collapsed.
- Phone: the first lesson tile is 8 screens down. Sev 4.
- About 18 game terms before one question. Sev 4. Fix: hide Passport, Codex, Acronyms, Weak spots and raid cards until
  the first lesson or region is done; introduce each when it unlocks.
- Locked FIGHT THE BOSS buttons look nearly active. Sev 3. Fix: grey, or "Unlocks after 11 lessons".
- START OVER is a same-size red header button. Sev 3. Fix: a menu or Settings.
- Three dashed BRIEFING boxes; the domain one open by default. Sev 3. Fix: collapse by default.
- Library vs deck tiles explain Anki before the user meets it. Sev 2.
- Island cards carry three numbers. Sev 2. Domain detail has no visual link to the selected island. Sev 2.
- Split lessons "(1/2)", "(2/2)" look like duplicates. Sev 2. Outline jargon ("Objectives 1.1, 1.2"). Sev 1.
- Good: the UP NEXT card with one CONTINUE. (pass)

## 3. Adventure questionnaire (`20d-*`, `20p-*`)
- One question per screen, big tiles, progress bar. (pass)
- Step 2 and step 5 ask the same thing. Sev 3.
- Step 2 option "I can handle everyday things" is language-course wording. Sev 2.
- Step 4 "Game / Focus" asks to choose an experience not seen yet. Sev 2.
- Step 5 "Use what Ebiki knows" shows a technical Anki status inside a choice. Sev 2.

## 4. Adventure map (`20d-adv-step5-0`, `21d-*`, `22d-*`, `22p/30p-*`)
- Opens on locked Area 8; the open area is 5 to 6 screens down. Sev 4 (3 with the Up next card). Fix: start at Area 1
  or list areas in play order.
- Five header buttons on a new map incl. RAID (dead end without Anki) and red START OVER. Sev 3.
- Optional steps are big bright circles between locked grey ones; three nodes glow at once (`21d-adv-map-3`). Sev 3.
- On area-detail failure: red text above 8 locked banners as the first result. Sev 3. Fix: a full-width retry card.
- "0 Beginner" with an empty bar, no label. Sev 2. "Ready-made course" button right after choosing adventure. Sev 1.
- Good: the Up next card. (pass)

## 5. Lesson (`10d-*`, `11d-*`, `10p/11p-*`, `42d-*`)
- Calm and clear. (pass)
- Nothing nudges opening the rows first. Sev 1.
- "Learn it" on a card being learned is confusing. Sev 2. Fix: "Ask Ebi about this".
- Phone: one open card is about three screens tall; START QUESTIONS far below. Sev 2.

## 6. Quiz (`12d-*` to `15d-*`, `12p/15p-*`, `43d`, `44d`)
- The total grows after a miss ("1 OF 9" becomes "3 OF 10"). Sev 3.
- "New questions" at the top of a running quiz beside the exit. Sev 3.
- Tier chip "New · Meet it" unexplained. Sev 2.
- Typed answer is the default on the very first question. Sev 2.
- Phone and 150% desktop: feedback and CONTINUE below the fold (`44d`). Sev 4.
- Phone: "New questions" and the mic touch the right edge. Sev 1.
- Good: clear feedback with "Correct answer:" first. (pass)

## 7. Result (`16d-*`, `16p-*`)
- A full-screen streak modal comes first. Sev 2.
- "Step cleared!" with 1 of 3 stars at 7 of 9. Sev 2.
- No "Next lesson". Sev 3.
- Anki off: two green Add buttons above an orange error line. Sev 2.

## 8. Raid hall (`31d-*`, `31p-*`)
- RAID leads straight to "Open Anki and pick a deck..." and never says what a raid is. Sev 4. Fix: disable with the
  reason while Anki is off; a short "what is a raid" intro.
- TRY AGAIN is the primary but changes nothing until Anki runs. Sev 2.

## 9. Talk step (`23d`, `24d`, `23p`, `24p`)
- Header shows the area, not the step; no goal line. Sev 2. Phone header wraps into three columns. Sev 2.
- Phone: after Send, the counter moved but the new messages were not on screen (`24p-talk-reply`). Sev 3, seen once.

## 10. Boss entrance and fight (cheat mode only, `50*` to `53*`)
- The entrance looks great. (pass)
- 8 hearts with no line on what they mean. Sev 2.
- Four meters at once plus "QUESTION 2 OF 25" growing per miss. Sev 3.
- "Power strike: a fully right answer deals 2" above every question. Sev 2.
- After a miss: Appeal, Learn it, Make a rule card, CONTINUE. Sev 2.
- Fight settings show many Study settings. Sev 2.
- Phone: boss a thumbnail, name truncated, hearts wrap, answer box below the fold. Sev 3.
- Phone: the voice mic badge floats over the bottom nav bar (`52p-boss-fight-q1-0`). Sev 3.

## 11. Codex, Passport, Change my map (`33*`, `32*`, `34*`)
- Codex: rules paragraph, disabled blitz, an Add-all with an Anki error, dotted-line tiles that look like broken
  charts. Sev 3.
- Passport: understandable. Sev 1.
- Change my map: placeholder and chips are language-course examples in a Security+ mode. Sev 2.

## Ranking, worst to best
1. Career course map
2. Raid hall
3. Adventure map
4. Quiz on phone / 150% zoom
5. Boss fight
6. Codex
7. Result screen
8. Talk step
9. Questionnaire
10. Lesson
11. First choice screen
