# Security+ career mode: questions in the real-exam format

Date: 2026-11-16. Status: PLAN IN PROGRESS (user journey being gathered; nothing built yet).

The owner: every career mode question for the course should be modelled on the real exam format, so the learner is
ready for the test; and no reference example is ever used directly (not in code, prompts, tests or git).

## Scope decided by oversight
1. Career lessons, checkpoints and bosses all use this format (the career boss stops being typed only). The hint
   rules stay for other modes; in a course the options replace blind typing.
2. Every question is grounded in the reviewed cards and study guide chapters of its objective. A check pass confirms:
   exactly N right answers, each wrong option wrong for a reason the scenario gives, the deciding detail present, no
   length tell. Few-shot examples in the prompt are our own, on other topics.
3. Old saved checkpoint sets must still load (decide: regenerate or keep; test it).
4. Task items (performance style, the owner: "fully interactable and gradable"): the eight kinds of the guide's
   section 4b, graded by code. If all eight at once is too big: kinds 1, 2, 3, 6, 8 first, then 4, 5, 7. Bosses 1 or 2
   per fight, the mock exam about 5 at the start, a "Task practice" option per island, a setting to turn them off.
   The existing PBQ engine (src/pbq/engine.js: matching, ordering, categorize, graded by code) is the base.
5. A timed 90-question mock exam weighted by domain.

## Proof required before done
- The owner real setup (their provider and models, a real career save): a checkpoint and a boss played.
- Screenshots, desktop and phone.
- An independent judge, given only the style guide, on 40 generated questions: pass rate per rule.
- The error rate from an accuracy check that did not write the questions.
- A sample of 30 generated questions (stem plus options) sent to oversight for the copying check.

## User journey
(to be merged from the angle agents: two weeks from the exam; beginner after a lesson; returning learner with an old
saved checkpoint set; phone; keyboard; what can go wrong)

### Angle: what can go wrong (W1 to W56, most harmful first)
**A. Wrong taught as right**
- W1 No second defensible option (independent reviewer, 100+ single-answer questions).
- W2 Every BEST / MOST likely / NEXT stem holds the deciding detail; the explanation names it.
- W3 The key and every "why wrong" line are supported by the objective's reviewed cards or chapter.
- W4 No scenario detail (port, protocol, phase order, metric, control category) contradicts the cards.
- W5 Select TWO/THREE has exactly N right options.
- W6 A question the check rejects is rewritten or dropped, never shown.
- W7 A failed or timed-out check never stamps a set as reviewed; it is checked again before reuse.
- W8 The explanation's letter and term match the marked option after shuffling.
- W9 One "why wrong" line per wrong option shown, tied to the scenario; none says "also correct".
- W10 The learner can dispute; an upheld dispute returns the heart or score.
**B. Answer given away**
- W11 Key is the longest option no more than chance (200 questions).
- W12 Correct position spread evenly (each of A to D 20 to 30%).
- W13 Options share grammar and family; none excluded by a/an, number or verb form.
- W14 The stem never holds the key term, its expansion, or a word found in only one option.
- W15 An artifact never names the answer in plain text.
- W16 Within one boss attempt or mock exam no question reveals another's answer.
**C. Unfair at this point in the course**
- W17 Every unexpanded acronym option is one the course teaches.
- W18 A lesson quiz asks only what this and earlier lessons taught; wrong options are met terms or the same taught family.
- W19 A careful first-time reader of the lesson's cards can answer its quiz from them alone.
- W20 Lesson quizzes are visibly easier than bosses (shorter stems, fewer close neighbors).
- W21 Negative stems under 5%; never all/none of the above.
- W22 Every miss shows the answer and explanation before the next question (lessons, bosses, mock review).
**D. Scoring, hearts, select-N**
- W23 The screen says before answering how select-N is scored; the result matches.
- W24 Submitting with fewer or more than N chosen is prevented or clearly warned.
- W25 A wrong select-N costs at most one heart; a partly right one says which choice was wrong.
- W26 Task items show per-row results; heart cost stated before the item; one wrong row never costs more than one heart.
- W27 A task item with an ambiguous row is rejected by the check.
- W28 Every boss stays winnable at about 65% correct.
**E. Repeats and staleness**
- W29 No duplicate question, renamed scenario or same-fact-same-key pair within a boss attempt (20) or mock exam (90).
- W30 A second attempt does not reuse the previous attempt's questions.
- W31 Mock exam domain counts match 12/22/18/28/20 within one question; about 5 task items.
- W32 An old-format saved lesson set opens without error; never a mix of old and new in one quiz.
- W33 Progress, stars and boss wins unchanged by the format change.
**F. Failure, speed, cost, no key**
- W34 No key: plain message with the way to add one; no heart lost, no blank question.
- W35 A cut-off reply keeps the complete questions, asks again for the missing ones, shows no half question.
- W36 Total failure: clear retry, no hearts, XP or attempt lost, never stuck.
- W37 Before a mock exam the learner is told the preparation time and that it uses many AI calls on their key; first question within a stated, measured wait.
- W38 The measured token cost of one mock exam and one boss attempt is recorded in this plan; an abandoned exam is not generated again on return.
- W39 The timer does not run during generation or a "could not load" state.
**G. Mock exam: leaving, timer, accessibility**
- W40 Close, reload, lost connection or mode switch: resume with every answer kept, or told before leaving that it ends.
- W41 Reload, clock change or backgrounding neither adds time nor loses it unfairly (rule stated and tested).
- W42 Extended time or no timer can be chosen before starting and is labelled on the result; the timer is announced without stealing focus.
- W43 Warnings before time ends; time up submits what was answered; unanswered listed as unanswered.
- W44 Flag, skip, return and change an answer before submitting, by mouse, touch and keyboard alone.
- W45 A mock exam records no reviews in the learner's deck unless the screen says so.
**H. Readability**
- W46 Every artifact readable at phone width, both themes: legible monospace, long lines scroll or wrap inside their own box, no page-wide scroll.
- W47 Artifacts well formed and realistic; only documentation address ranges and invented domains.
- W48 Every task item doable by touch on a phone and by keyboard on desktop, the stem never lost.
- W49 Non-English UI: every button, label, rule, result and error translated; question text stays English and the learner is told once.
**I. Honesty and legal**
- W50 No screen claims or implies the questions come from, match or predict the real exam ("exam-style practice"; no vendor endorsement).
- W51 The result never says "you will pass" or "you are ready": score, per-domain results, weak objectives, "a practice estimate, not a prediction".
- W52 No pass line or scaled score shown as the real exam's; any threshold is labelled the app's own.
- W53 30+ generated questions pass oversight's copying check; repeated after any prompt change.
- W54 No reference text in the repository, prompts, tests or fixtures; prompt examples on other topics.
- W55 "Give me real exam questions" in Chat or Help: the app says it writes its own practice questions.
- W56 Difficulty judged by an independent reviewer on 40 boss questions against the style guide only, per-rule pass rate recorded honestly.

### Angle: a learner two weeks from the exam (E1 to E44)
**Result screen**
- E1 Overall score, right of asked, time used: one phone screen, no scrolling.
- E2 A score per domain beside its exam weight, weakest first.
- E3 Any domain opens to a score per objective (number, title, questions asked).
- E4 An objective with fewer than 3 questions is labelled too few to judge, no percentage verdict.
- E5 Acronyms behind the misses are listed with tier and a link to their set.
- E6 Readiness in plain words tied to the learner's number, stated as a practice estimate, never a promise or the real scale.
- E7 Task items are their own line (score, partial credit).
- E8 Wrong, unanswered at time up, and flagged are counted separately.
- E9 Every question reviewable after: own answer, right answer, the explanation shape; filters missed / flagged / one domain.
**Misses into study**
- E10 One tap from a missed question to its lesson, and back to the same place.
- E11 Learn it from a missed question without losing the review.
- E12 Add its card to the deck; "In your deck" instead of a duplicate.
- E13 Add all cards behind the misses in one action that states the count first.
- E14 A retest of only the weak objectives, fresh questions.
- E15 That retest's result shows per objective whether it improved.
- E16 At most three ranked next steps, each a working link.
**Finding and starting**
- E17 The mock exam is at most two taps from the map and needs no islands cleared.
- E18 Before starting: question count, time, domain weights, task item count, pause rule; confirm to begin.
- E19 The wait for the first question shows progress; the timer starts when it is on screen.
- E20 The timer never runs while the learner waits on the app.
- E21 Per-domain counts match the weights within one; the result shows the actual counts.
**During the exam**
- E22 Time left and question number always visible; the timer can be hidden.
- E23 Behind pace is shown quietly, never a pop-up over the question.
- E24 No feedback, explanation, hint, Learn it, chat, hearts, health bar, taunt or game animation until submitted.
- E25 Flag, skip, move freely, change any answer before submitting.
- E26 A review grid (answered / unanswered / flagged) with jump.
- E27 Submitting with unanswered or flagged names the counts and asks once.
- E28 Time up submits, counts unanswered as wrong and says so.
- E29 Options can be struck out; strike-outs persist.
- E30 Select-N shows chosen of required and is not "answered" until N are chosen.
- E31 Close, reload or lost connection: resume with answers, flags and time by a rule stated before the start.
- E32 Leaving early asks, saying whether the attempt is scored and recorded.
**Short and focused sets**
- E33 A shorter timed set (20 or 30), same weighting, time per question and breakdown; labelled short, not in the full-exam trend.
- E34 A task-items-only set, kind selectable, per-row credit and the correct arrangement after.
- E35 A timed set for one domain or the weakest objectives over all attempts.
**Trend**
- E36 A history of mock exams and short sets (date, score, time, per domain) and a per-domain trend.
- E37 No question repeated word for word from an earlier attempt; each domain compared with the previous attempt.
**Trust**
- E38 Reporting a question (wrong, ambiguous, two right) removes it from this attempt's score at once, shows the new score, keeps it out of future sets.
- E39 Letter spread and longest-option share checked over a full mock exam.
- E40 The objective named in an explanation matches the lesson its link opens.
- E41 No game words, second person, all/none of the above, or expanded acronyms in mock exam options.
- E42 No reward that depends on score in a way that encourages rushing.
- E43 No reviews recorded in the learner's deck unless they chose to.
- E44 Everything works on a phone one-handed with no horizontal scroll; a task kind that does not work on a phone is not offered there and the learner is told its points were left out.

### Angle: a beginner after their first lessons (B1 to B38)
- B1 A lesson quiz's right answers are only terms this lesson or an earlier completed one taught.
- B2 In a lesson question at least the right option and one wrong option are taught terms (a tester can mark where each was taught).
- B3 An untaught wrong option is marked "not covered yet" in the explanation, with one line on what it is.
- B4 With too few taught terms to fill 4 options from one family, questions stay fair; none answerable only by eliminating unseen terms.
- B5 A lesson question's deciding detail (or its plain meaning) is in the card text the learner just read.
- B6 The course's first lesson quiz opens with one-sentence definition questions; scenarios only in its second half.
- B7 A lesson scenario is at most 4 sentences, with no untaught acronym or term in the stem unless explained in the same sentence.
- B8 The first BEST / MOST likely question shows a one-time dismissable note: several options may be partly true, the detail decides.
- B9 Select-N shows the required number outside the stem ("Pick 2"), tiles look multi-select, Submit is disabled until exactly N.
- B10 A partly right select-N shows which picks were right and wrong.
- B11 No select-N and no negative stem in the learner's first three lessons.
- B12 A negative stem has NOT in capitals; the explanation restates what was asked.
- B13 No artifact question in a lesson quiz unless a completed lesson showed that kind of artifact or its concept.
- B14 An artifact is a few lines, phone-readable, and its deciding part is highlighted in the explanation.
- B14a The highlight (the artifact's `mark` lines and the `detail`) is shown ONLY on the review after the learner
  answers, never on the question: a highlighted key line is the answer (oversight, 2026-12-08). Enforced:
  `toRunnerQuestion` hands the question screen `exam.artifact` = type + lines only and puts the highlight in
  `exam.review` (`examQuestion.test.js`, "keeps the artifact mark out of what is shown before answering"). A screen
  that renders `exam.review` before the answer is a bug.
- B15 The first artifact question carries a one-line cue saying what it is, without the answer.
- B16 The explanation shows after every answer, right or wrong, and names the deciding detail in quotes.
- B17 The explanation expands every acronym from the options and stem on first mention.
- B18 One line per wrong option, tied to the scenario, in words a learner of only this lesson can follow.
- B19 One tap from the explanation to the card or Learn it for the right term and any taught wrong option, and back without losing progress.
- B20 A missed lesson concept comes back once later in that quiz with a different stem; it never counts twice.
- B21 Taught and untaught acronym options are never mixed in a lesson quiz without B3's marking afterward.
- B22 In lesson quizzes an acronym option can be tapped to see its letters spelled out (not its definition) without answering; bosses and the mock exam keep them unexpanded; the difference is stated once.
- B23 A miss caused by an untaught acronym offers the island's acronym drill (Core first) by name.
- B24 The learner can still type a lesson answer where it is a single term ("Type it instead"), remembered per device for the course.
- B25 A typed right answer is right regardless of case, spacing, or acronym versus full name, with the same explanation.
- B26 Before the first task item of each kind a short how-to shows (place, move, clear, submit; drag or tap-tap), reopenable from a "?".
- B27 Task practice (nothing at stake) exists before any task item appears in a boss; the map points to it before the first region boss.
- B28 A placed chip looks placed, moves or clears in one action; remaining chips and the reuse rule stay visible.
- B29 Submit with empty slots says how many and asks to confirm.
- B30 Graded rows show right or wrong, the answer and one line why, a score like "4 of 5"; partly right is worded as progress.
- B31 A region boss task item uses only terms from that region's or earlier lessons.
- B32 A format met for the first time inside a boss (first select-N, artifact, task kind) costs no heart on a miss, unless already met in a lesson or Task practice of that region; a partly right task item never costs more than one heart.
- B33 Difficulty ramps: lessons mostly definitions and short single-answer scenarios; region bosses add longer scenarios, BEST neighbors, select-N, artifacts, 1 to 2 task items; a first-region boss has fewer hard formats; about 65% in the lessons beats the boss within a few attempts.
- B34 Task items can be turned off from the boss intro (not only Settings); bosses stay fully playable.
- B35 Course start and the first quiz say plainly: practice questions in the exam's style from the course's own cards, not real exam questions; a score is not a predicted exam score.
- B36 A lost boss or a quiz under about 50% names the 1 to 3 most missed terms with links and offers "Review these, then try again" before "Fight again".
- B37 A question that fails its check, or that the learner reports as wrong or unfair, is replaced or not counted; no heart or score lost.
- B38 The mock exam is not pushed to a learner with only a few lessons done; opened anyway it warns and suggests island practice; no timer ever in lessons or bosses.

### Angle: a returning learner with saved data (R)
### Angle: a returning learner with saved data (R1 to R34, most important first)

**Nothing earned is lost**
- R1 When a mid-course save opens after the update, every star, cleared step, boss win, region and island unlock, helper item, bonus life, one-time reward and "Continue" position is exactly what it was before (compare a snapshot of the map before and after).
- R2 When the course opens after the update, every item's right/wrong tally and bronze/silver/gold tier is unchanged; no item drops a tier or resets because its old answers were typed.
- R3 When the course opens after the update, no AI call is made and nothing is written to the data folder until the learner starts a step (opening the map costs nothing and changes no file).
- R4 The learner's own deck, its cards, their Anki schedule, the mode's deck setting, knowledge base and every per-mode study setting are byte-for-byte untouched by the update and by the first open.
- R5 When an old-layout course with progress (objectives and checkpoints) opens, it keeps its layout: no checkpoint disappears, none is re-locked, and a passed checkpoint stays passed.
- R6 A lost boss's nemesis list survives the update: the next attempt still draws its share of questions from those items, now in the exam format, and a win still clears it.

**First open: told once, plainly**
- R7 When the learner first opens the course after the update, a one-time notice says in plain words: questions are now exam style, progress is kept, saved lessons get new questions only when replayed, and where the task item setting is. It never shows again once dismissed (also not on the second computer for the same learner).
- R8 The notice states whether replaying a finished lesson will spend AI usage on the learner's key, before any is spent.
- R9 When no AI key works (missing, out of credit, signed out), the map, finished lessons' cards, stars and history still open; a step that needs new questions says why it cannot start and loses nothing.

**Revisiting a finished lesson**
- R10 When a finished lesson with an old-format saved set is reopened, the quiz is never a mix of old typed questions and new exam questions in one run: it is entirely one format.
- R11 When replaying needs a new exam-format set, it is written once for that lesson, at the moment the learner starts that quiz, and saved; the next revisit reuses it with no AI call (reshuffled options, correct letter still spread).
- R12 Old sets are never regenerated in bulk in the background: after opening the course and waiting ten minutes on the map, the AI usage counter has not moved.
- R13 If a "refresh all my lessons now" action exists, it states the number of lessons and asks first; it can be cancelled midway and lessons already refreshed stay usable.
- R14 When writing the new set fails (network, refusal, credit), the lesson stays completed with its stars, the old saved set is not deleted, and the learner sees a retry, never an empty quiz.
- R15 Replaying a finished lesson in the new format can raise its stars but never lowers them or un-completes it; a wrong answer there moves the item's tally exactly as a replay did before.
- R16 "New questions" on a lesson asks before spending when answers already exist, replaces only that lesson's set with a fresh exam-format one, records nothing from the abandoned run, and leaves stars and tallies alone.

**Old saved checkpoint set and boss in progress**
- R17 When an old saved checkpoint set is opened, it loads without an error screen: either it plays as saved or it is replaced by an exam-format set, and the learner is told which; the checkpoint's passed state and stars do not change either way.
- R18 A boss attempted before the update keeps its history of asked questions: the first exam-format attempt does not repeat a scenario already asked, and the old history file still reads.
- R19 A quiz or boss fight left half-finished before the update never resumes into a broken screen: it either restarts cleanly from question 1 in the new format or is discarded with a one-line note; no half-run answers are recorded as a result.
- R20 Boss rules the learner already knows still hold after the format change: the same number of questions, hearts and pass mark, the bonus life from Weak spots, the shield and hint scroll helpers still work or are plainly said not to apply (a hint scroll is never spent for nothing).

**The second computer on the older version**
- R21 When the older app version opens the same folder after new-format sets, task items and mock exam history were saved, it does not crash, shows the course it could show before (or a clear "update Ebiki on this computer" message), and deletes or rewrites none of the new data.
- R22 When the older version plays a lesson whose saved set is now exam format, it either plays it sensibly or makes its own set without destroying the new one; returning to the updated computer, the exam-format set is still there and no second charge is needed.
- R23 Progress made on the older version (a lesson cleared, a boss beaten) appears on the updated computer after a reload, and progress made on the updated one is not reverted by the older one's next save.
- R24 Mock exam attempts and their history survive a full session on the older version: after the old computer studies and saves, the count of attempts and every score on the updated computer is unchanged.

**Offline and two computers**
- R25 When two computers each finish a mock exam (one online, one offline), after reconnect and merge the history shows both attempts, each once, with its own date, score and per-domain breakdown; neither overwrites the other.
- R26 When the share is unreachable, a mock exam, Task practice and exam-format lessons already saved still run from the local copy, and their results merge on reconnect without a duplicate attempt or a lost one.
- R27 The same mock exam attempt opened on both computers at once never yields two finished results for one sitting, and never mixes one computer's answers into the other's.

**Mock exam in progress across interruptions**
- R28 When the app is closed, crashes, reloads or updates during a mock exam, reopening offers to resume with the answers given, flags and time remaining as left (the clock does not run while closed, or the learner is told it did), or to discard it; no unfinished attempt appears in the history as a score.
- R29 When the data folder is switched, or the share drops, during a mock exam, the attempt is not written into the other folder and is not silently lost: the learner is told what happened to it.
- R30 Before a mock exam starts, the learner sees roughly how many questions must be written and that it uses their AI key, and starts it with an explicit confirm; a mock exam that fails to assemble 90 items says so before the timer starts and records no attempt.
- R31 A mock exam changes no lesson stars, boss wins or unlocks; whether its answers move per-item tallies is stated on its start screen and matches what happens.

**Settings and going back**
- R32 The "task items off" setting is found from the boss intro, the mock exam start and Settings; it is on by default only as announced, applies at the next fight (not mid-fight), follows the learner to the second computer, and with it off a boss and mock exam still have their full question count.
- R33 The learner's question-reuse setting and cap keep the meaning they had: an existing choice is neither switched on nor off by the update, and the notice or Settings says plainly whether course lessons obey it.
- R34 A learner who prefers typed recall has a stated way to get it: course cards they added to their deck still get typed questions with hints in Study, raids and practice outside the course behave as before, and if the course itself offers no typed option the notice says so instead of leaving them to search.

### Angle: phone, one hand, touch only (P)
### Angle: a phone, one hand, touch only (P1 to P44, most important first)

Test widths for every item unless it says otherwise: 360, 390 and 430 px portrait; 740 x 360 and 932 x 430 landscape;
app zoom 100% and 200%; light and dark; a device with a notch and a home indicator.

**Every question screen (lesson, checkpoint, boss, mock exam)**
- P1 No horizontal page scroll at any test width or zoom: the page's scroll width equals its visible width on every
  question, task item, explanation, review grid and result screen. Only an artifact block or a table may scroll
  sideways, inside its own box.
- P2 The answer action (Submit / Check / Next) is always reachable without hunting: either fixed above the bottom bar
  and the home indicator, or reached in at most one screen height of scrolling from the last option. It is never
  under the bottom bar, the home indicator, a toast or the docked Help panel.
- P3 Under a boss header, the first line of the stem is visible without scrolling at 360 x 640 portrait, and the boss
  art, health bar and hearts together take at most 35% of the screen height (at most 25% in landscape, or collapse to
  one row of health and hearts). The art never covers the stem or the options.
- P4 A 4-sentence stem plus a 6-line artifact plus 4 options scrolls as ONE column (no nested vertical scroll areas),
  and after scrolling down to the options, hearts and health stay visible or return within one swipe up.
- P5 Every option tile is at least 48 px tall, full width, with at least 8 px between tiles; a tap anywhere on the
  tile selects it. A tap that ends a scroll (finger moved more than 10 px) never selects an option.
- P6 Selecting an option never submits it: single-answer questions need a second, separate tap on Submit, and the
  chosen option can be changed any number of times before that. (One slip of the thumb must not cost a heart.)
- P7 Option text wraps to as many lines as it needs (no ellipsis, no clipping) at 360 px and 200% zoom; the letter
  (A to G) stays visible on the first line.
- P8 Nothing important sits in the notch, the rounded corners or the home-indicator strip in portrait or either
  landscape direction: stem, options, timer, Submit and the bottom bar all keep at least the device's safe inset.

**Artifacts (log line, config listing, rule entry, URL) and tables**
- P9 An artifact block is readable at 360 px: monospace text at least 12 px (CSS), either wrapped with a visible
  continuation mark or scrollable sideways inside its own box with a visible cue that more exists (a fade or a
  scrollbar). The deciding detail is never only reachable by a sideways scroll the learner cannot tell exists.
- P10 Scrolling an artifact sideways never scrolls the page sideways, never triggers the system back swipe from
  inside the block (the block starts at least 16 px from the screen edge), and never selects an option.
- P11 A given rule table (kind 8) of 5 columns and 6 rows fits 360 px without sideways scroll, by stacking each rule
  as a labelled card or by a table whose first column (rule number) stays in view while the rest scrolls.

**Select TWO / Select THREE (5 to 7 options)**
- P12 The required count is shown next to the options and stays in view while choosing ("2 of 2 chosen"), not only in
  the stem that has scrolled away. Submit is disabled, with the reason shown, until exactly N are chosen.
- P13 Tapping a chosen option un-chooses it. Tapping an extra option past N does not silently drop an earlier pick:
  it is refused with a short visible note, or the learner is told which one was replaced.
- P14 With 7 options at 360 x 640, getting from the last option to Submit takes at most one swipe, and the chosen
  state is clear without color alone (a check mark as well as the tint) in both themes.

**The explanation after an answer**
- P15 The verdict (right or wrong) and the correct letter and term are visible without scrolling right after Submit
  at 360 x 640; the "why the others are wrong" lines (up to 6) follow under it, each starting with its letter.
- P16 Next / Continue is reachable without scrolling the whole explanation: fixed at the bottom, or shown both above
  and below a long explanation. The focus never jumps the page so the verdict scrolls out of view.
- P17 The "link to the lesson" opens without losing the fight or the exam: coming back (Back gesture or button)
  returns to the same question with the same state, and in the timed mock exam the link is only offered on the
  review after the exam ends.

**Task items by tap-to-place (all eight kinds)**
- P18 Tap a chip, then tap a slot, places it. The picked-up chip shows a clear selected state (outline plus a label
  such as "Placing: X") that stays visible while the page scrolls, in both themes, and every free slot shows that it
  can take it.
- P19 The pool stays reachable while filling far-away slots: with 8 chips and 6 rows at 360 x 640, placing any chip
  into any slot needs at most one scroll gesture and no scrolling back to find the place (for example the pool or
  the held chip sticks to the bottom of the screen above Submit).
- P20 Scrolling with a chip held never places it, never drops the selection and never changes any slot. Tapping the
  held chip again, or tapping empty space, cancels the hold and changes nothing.
- P21 Undo is always one tap: tapping a filled slot offers Clear and Move (or returns the chip to the pool) and a
  filled slot tapped with another chip held swaps or replaces with the displaced chip back in the pool, never lost.
  A "used once" chip returns to the pool the moment it is cleared.
- P22 Chips and slots are at least 44 x 44 px with at least 8 px between them; a long chip (up to 40 characters) wraps
  inside the chip and inside the slot at 360 px and 200% zoom without clipping or overlapping the next row.
- P23 The description rows' text is fully readable at 360 px with the slot under or beside it (never a slot squeezed
  to under 120 px wide), and a row's icon never pushes its text off screen.
- P24 Put in order (kind 6): each position is numbered, a placed chip can be moved to another position in at most 2
  taps, and no drag is ever required. Reordering 7 chips is possible with the thumb only.
- P25 Place by location (kind 2) and pick per platform (kind 5): zone pictures and the two platform columns stack or
  shrink so every zone label, picture and slot is visible at 360 px; a zone picture is at most 30% of the screen
  height, and the item is fully solvable with the pictures failing to load (zone names are text).
- P26 Submit on a task item is disabled, or asks to confirm, while slots are empty, and says how many are left
  ("2 slots empty"). A learner can never submit a half-filled item by a stray tap.
- P27 Graded rows show right or wrong per row with a mark and not color alone, the correct answer under each wrong
  row, and the one-line reason, all readable without sideways scroll; the score ("4 of 5") is visible at the top
  without scrolling.

**Firewall items (kinds 7 and 8)**
- P28 The network picture is legible at 360 px: every host name and address is real text at least 12 px (or repeated
  as a text list under the picture), the picture fits the width without sideways scroll, and it stays one tap or one
  short scroll away while filling any rule (for example a "Show network" control that returns to the same rule).
- P29 The rule table (source, destination, protocol, port, allow or block, up to 4 rules) is fillable at 360 px with no
  sideways scroll: each rule is a stacked card with labelled fields, every select and the port field at least 44 px
  tall.
- P30 The port field opens the numeric keypad, accepts digits only (1 to 65535), and when the on-screen keyboard is
  up the field being typed in and its label stay visible above the keyboard; closing the keyboard returns the page
  to where it was. Select boxes use the phone's native picker, and the requirements text stays reachable while one
  is open or right after it closes.
- P31 Judge flows (kind 8): each flow has two targets, Allowed and Blocked, each at least 44 px tall and at least
  12 px apart; the chosen one can be switched before Submit; the rule table stays reachable from every flow within
  one scroll gesture.

**The mock exam (90 questions, timed)**
- P32 The exam bar (time left, "Question 37 of 90", flag, open grid) is one row at most 56 px tall in portrait and
  landscape, always visible, clear of the notch, with every control at least 44 px wide; the time stays readable at
  200% zoom without wrapping into a second row that hides the stem.
- P33 Strike-out works by touch without answering by accident: a separate, clearly labelled control per option (or a
  strike mode toggle), at least 44 px, placed so it is not hit when choosing the option; a struck option can be
  un-struck in one tap and can still be chosen; no long-press or swipe is the only way to do it.
- P34 The review grid shows all 90 numbers reachable at 360 px (cells at least 40 px, the grid scrolling vertically
  only), with answered, unanswered and flagged told apart by a mark and not color alone; tapping a number opens that
  question and Back returns to the grid at the same scroll position.
- P35 Skip, Previous and Next are reachable by the thumb at the bottom of the screen; an accidental "End exam" is
  impossible: it asks to confirm and states how many questions are unanswered and flagged.
- P36 The result screen shows the overall score and the five per-domain scores as a stacked list readable at 360 px
  (no chart that needs sideways scroll or hover), and each missed question opens its explanation by tap.

**Interruptions, rotation, zoom, connection**
- P37 Rotating the phone mid-question or mid-task keeps everything: chosen options, struck options, placed chips, the
  held chip, typed port numbers, the scroll position near the same content, and the exam clock. Tested on a choice
  question, each task kind and the review grid.
- P38 Backgrounding the app (a call, the app switcher, the screen locking) and returning within 30 minutes restores
  the same question and every answer given so far, in a boss fight and in the mock exam. If the system killed the
  page, reopening the app offers to resume the mock exam where it stopped, with all answers and flags kept.
- P39 The mock exam clock rule on interruption is stated to the learner before the exam starts (it pauses when the
  app is hidden, or it keeps running) and behaves exactly as stated: after 5 minutes in the background the shown
  time left matches the rule to within 2 seconds. An exam never auto-submits while the app is hidden without the
  learner seeing why on return.
- P40 A lost connection mid-exam loses no answer: every answer is kept on the phone the moment it is tapped, the exam
  goes on for questions already loaded, and a visible in-flow note (not one covering Submit) says the connection is
  down. Grading of choice and task items works with no connection.
- P41 Slow generation on mobile data: a visible progress state appears within 1 second of asking for a quiz, boss or
  exam; the first question is answerable before all 90 are ready; the exam clock does not run while the learner
  waits for a question to arrive; after 30 seconds without progress there is a clear Retry and a way out that keeps
  what was already answered.
- P42 At 200% app zoom and at the phone's largest system text size, at 360 px, every screen above still passes P1,
  P2, P5, P22 and P32: nothing overlaps, nothing is clipped, and every control keeps its minimum size.
- P43 Dark mode at night: the selected option, the held chip, struck-out options, flagged cells, right and wrong
  rows, and artifact blocks each keep at least 4.5:1 text contrast and stay told apart from each other in both
  themes; zone and network pictures are legible on a dark background (no black lines on dark).
- P44 The system Back gesture during a boss fight or the mock exam never leaves silently: it asks first, and choosing
  to stay returns to the same question with nothing changed. Back from an open picker, the review grid or the
  "Show network" view closes only that layer.

### Angle: keyboard, screen reader, low vision (K)
### Angle: keyboard only, screen reader, low vision, extra time (K1 to K34, most important first)

**Answering choice questions by keyboard**
- K1 A single-answer question can be answered start to finish with no mouse: Tab or arrow keys reach the options, keys 1 to 4 (and A to D) pick one, Enter submits. Picking by number does not submit by itself in the mock exam (an answer can still be changed there).
- K2 A "Select TWO/THREE" question with 5 to 7 options: number keys 1 to 7 (and A to G) TOGGLE an option on and off; Space toggles the focused one; nothing is submitted until Enter. Every option is reachable; no option is beyond the shortcut range without also being reachable by Tab or arrows.
- K3 Select-N options are announced as checkboxes ("checkbox, checked/not checked, C, option text"), single-answer options as a radio group ("radio, 2 of 4"), and the group's name includes the question's closing line and "Select TWO".
- K4 A live count is shown as text and announced politely after each toggle: "1 of 2 chosen", "2 of 2 chosen". Picking a third when two are wanted is either refused with an announced message ("2 already chosen, clear one first") or allowed and blocked at submit with a stated reason; never silently swapping out an earlier pick.
- K5 Submitting with too few picks does not grade: focus stays on the question and a message is announced ("Choose 1 more").
- K6 Number and letter shortcuts never fire while focus is in a text field, a number field, a select box, a modal, or while voice typing (Alt+V) is listening; typing "2" in the firewall port field never picks option 2.
- K7 No shortcut uses a bare single letter that screen readers use for quick navigation in a way that cannot be avoided: every action with a shortcut (pick, flag, strike out, next, previous, open review grid) is also a visible, focusable, named button, and a shortcut list is reachable from the question screen.

**Focus order and where focus lands**
- K8 When a new question appears, focus moves to the question (its heading or stem), not to the page top and not left on a removed button; the screen reader reads position first ("Question 14 of 90"), then the stem, then any artifact, then the options, in that order, matching the visual order.
- K9 After an answer is graded, focus moves to the result and it is announced once: "Correct" or "Incorrect, the answer is B, <term>", followed by the explanation. The Continue/Next button is the next Tab stop and Enter activates it.
- K10 The explanation is readable line by line: the answer, then a list with one item per wrong option, each starting with its letter and term, then the objective number and a lesson link that is a real link with a name saying where it goes ("Open lesson: <title>"). Following the link and returning (Back/Alt+Left) lands on the same question with focus on that link.
- K11 Focus is never lost to the document body: not when a question is swapped for a rewritten one, not when options finish loading, not when a task item is graded, not when a dialog closes (focus returns to the control that opened it).
- K12 A question replaced or still loading is announced ("Loading question", then "Question ready"); if a question is replaced after the learner already focused an option, the change is announced and no keystroke already in flight answers the new question.

**Reading the stem and artifacts**
- K13 A log line, config listing, command output, URL or input string is exposed as one labelled block ("Log entry", "Firewall rule", "Command output") that a screen reader can read line by line and character by character; it is real text, never an image, and can be selected and copied.
- K14 Bullet requirements in a stem are a real list (announced "list, 3 items"). The capitalised key word (BEST, MOST, NEXT, NOT) is still recognisable when spoken or when capitals are not voiced (for example it is also emphasised in a way the reader exposes), and it stays visibly distinct at 200% zoom.
- K15 A long artifact line scrolls or wraps inside its own block at 200% zoom and on a narrow window, reachable by keyboard (the block takes focus and arrow keys scroll it); it never pushes the options off screen or hides under them.

**Task items without a mouse**
- K16 Every one of the eight kinds can be completed, changed, cleared, submitted and reviewed with the keyboard alone and with a screen reader; drag and drop is never the only way, and the keyboard way needs no hidden mode to switch on.
- K17 Each slot's select box has a name that says what it is for, including its row text or zone: "Row 3, <description>: choose a term", "Lobby, slot 2 of 2", "Step 4 of 6", "Rule 2, protocol". A zone or row picture or icon has a short text name or is hidden from the reader when it adds nothing.
- K18 In "used once" items, a chip already placed is still listed in other slots' select boxes but marked "used in row 2" (or is clearly unavailable), and choosing it elsewhere either moves it and announces "moved from row 2 to row 4" or is refused with a spoken reason. A text line always states how many chips remain: "3 of 7 terms left", and whether "not all will be used".
- K19 Every slot has a "clear" choice (an empty option or a Clear button reachable by Tab, plus Delete/Backspace on the slot), announced "Row 2 cleared".
- K20 The order item works by keyboard in both natural ways: choosing a step for each numbered position, or moving a focused step up and down with a named control or key; each move is announced with the new position ("<step>, now 3 of 6").
- K21 The firewall table is a real table: each cell's control is announced with its column header and rule number; Tab order goes left to right, row by row; the port field accepts typed digits, states its allowed range, and reports a bad value in words next to the field and to the reader. The network picture has a full text equivalent listing zones, hosts and addresses, placed before the table.
- K22 The flows item: each flow row is a labelled pair of choices ("Flow 3, <source> to <destination>, port 443: allowed or blocked"), and the given rule table is readable as a table with headers, with the implied final deny written out as a row of text.
- K23 Submitting a task item with empty slots asks first, naming how many are empty, and focus goes to the first empty slot if the learner goes back.
- K24 After grading, the score is announced once ("4 of 5 correct"), focus moves to the results, and each row reads as text: "Row 2: incorrect. You chose <x>. Correct answer: <y>. <one line why>". Right and wrong rows carry a word and an icon, not only green and red.

**Never by color alone, contrast, zoom, motion**
- K25 Right, wrong, chosen, struck out, flagged, answered, unanswered and current are each told apart by text or shape as well as color (check mark and "Correct", cross and "Incorrect", a flag icon, a line through plus "struck out", an outline for current). A greyscale screenshot of every state still reads.
- K26 All text, option borders, slot outlines, chip states and the focus ring meet contrast in both themes (text 4.5:1, control boundaries and focus ring 3:1), and the keyboard focus ring is always visible, including on chips, slots, grid cells and struck-out options.
- K27 At 200% zoom, desktop and narrow window, in both themes: no control overlaps or is cut off; the timer, flag, Next/Previous, Submit and the review grid stay reachable; a 7-option question, a 10-statement categorize item and the firewall table need no horizontal page scroll (a table may scroll inside itself, by keyboard); the focused control is never hidden behind a fixed bar.
- K28 With reduced motion on, nothing flies, shakes or flashes when answering, grading or finishing; chips move to their slot at once; results simply appear. No information is given only by an animation.

**Mock exam: timer and extra time**
- K29 The timer is not announced every second. Remaining time is announced politely only at set points (for example half time, 30, 10, 5 and 1 minute left) and on demand through a named control or key that reads "X minutes left". The 5 and 1 minute warnings also appear as visible text that does not steal focus.
- K30 The timer can be hidden and shown again (a named toggle, announced "Timer hidden"); hidden, the set-point warnings still arrive.
- K31 Before starting, the learner can choose standard time, extended time (at least 1.5x and 2x) or untimed, with the setting remembered; the result screen states which was used. The exam can be paused or left and resumed later without losing answers, flags or time already spent, unless a clearly labelled strict mode was chosen.
- K32 When time runs out, the exam does not vanish mid-keystroke: it is announced ("Time is up"), the answers given so far are kept and graded, and focus lands on the result heading.

**Mock exam: navigation, flag, strike out, review grid, leaving**
- K33 Flag, skip, previous, next and strike out all work by keyboard and say their state: the flag is a toggle button announced "Flag question 14, pressed/not pressed"; each option has a strike-out toggle reachable by Tab (and a shortcut on the focused option), announced "B struck out"; a struck-out option can still be chosen and un-struck, and striking out never changes the answer. The review grid is a real navigable structure: one Tab stop, arrow keys move between questions, Enter opens one, and each cell reads in full ("Question 14, answered, flagged", "Question 15, not answered", "Question 3, task item, 2 of 5 slots filled"); a text summary gives counts of answered, unanswered and flagged, and filters ("unanswered", "flagged") are named buttons announcing how many match. Opening a question from the grid puts focus on that question, and going back returns to the same cell.
- K34 Esc, Back and Alt+Left during a mock exam, a boss or a task item never abandon silently: a dialog asks, names what would be lost or kept ("12 of 90 answered, your progress is saved / will be lost"), traps Tab, has its safe choice focused first, closes on Esc as "stay", and returns focus to where it was. Submit asks once too and names unanswered and flagged counts. Errors (a question failed to load, an answer could not be saved, the connection dropped) are announced as alerts with a focusable Retry, the timer does not run while a question cannot be shown, and the result screen reads as headings, a per-domain score table with headers ("Domain 4, Security Operations, 18 of 25, 72%") and a review list whose filters and items are all reachable by keyboard.

## Design
Written 2026-11-16 from the six angle lists above and the code as it is today; revised the same day after the
independent review `docs/reviews/2026-11-16-exam-format-design-review.md` (31 findings; its blockers 1 to 5 are
settled here on paper). The question examples are invented and on subjects the course does not teach (pottery,
baking), on purpose. The firewall example in D6.2 and the port table in D6.3 are the one exception: kinds 7 and 8
are about networks by nature; their hosts and addresses are invented and the ports are public assignments. Names
of files and functions that exist today are real; everything marked NEW is to be built.

Facts the design rests on (checked in the code):
- The shipped package is ONE file, `public/careers/security-plus-sy0-701.json` (665 KB): 5 islands, 28 objectives,
  300 lessons, 855 items of which 33 are briefings (`kind: 'brief'`, never quizzed), so 822 cards can be asked. No
  study guide ships on this branch (`public/careers/` holds only the package; chapters are in `dev/careers/sources/`).
- A started course keeps the card text it started with (career.js line 18); item ids hash the term, not the back.
- A course fight today asks TYPED questions with optional choices (`fitQuestionsToKind`), judged by an AI call
  (`judgeStrike`). A lesson is `QuizRunner` with questions from `makeQuiz`; its start button is disabled with no key.
- Saved step content lives in `features/legends/step-<hash>.json` (`readStep` / `saveStep`); a fight keeps only a
  `history` of prompts. Nothing of a running lesson or fight is persisted (NodeRun keeps it in memory).
- The map (`map-<modeId>.json`, `version: 2`) holds every star, tally, helper and nemesis. Older builds read it.
- `featureStore('legends')`: read and write per key, no listing, 4 MB per value, keys `^[a-z0-9][a-z0-9-]{0,63}$`.

### D1. Summary and build order
One question shape (the EXAM QUESTION, frozen as v1 in D2.1) serves the pre-made bank, live AI writing, lessons,
checkpoints, bosses and the mock exam. A course step asks bank questions (no key, no internet); live AI questions
are an optional extra that is OFF until its error rate is measured; the old typed format is never mixed into one
quiz. Task items are a second shape, graded by code. New code lives in `src/features/legends/exam/` (pure `.js` +
tests, `.jsx` screens) and `src/features/kit/tasks/`.

| Step | Ships | Tests that must be green |
|---|---|---|
| 1a (what the bank pilot needs) | `exam/examQuestion.js` (`shapeExamQuestion`, `gradeExamAnswer`, `cardSig`, `balancedOrder`), `exam/examChecks.js` (checks C1 to C23), `dev/careers/build-bank.mjs` and `bank-stamp.mjs`, the manifest format, a dev-only preview page (`/dev/exam-preview/`, dev server only: every preview question rendered with its key, why lines, marked detail and check results) | `examQuestion.test.js`, `examChecks.test.js` (an invented passing and failing case per check), `bank-build.test.js` (stamps, `cardSig`, lesson-order rule on a tiny invented package), `bank-package.test.js` |
| 1b | `kit/ExamQuestion.jsx`, `kit/ExamExplanation.jsx`, the QuizRunner delegation, bank source and picker, pick state, card text sync, lessons, Weak spots, checkpoints, acronym recall, Report, the one-time notice, the classic fallback, the no-key gates | `bank.test.js`, `courseQuiz.test.js`, `examStore.test.js`, `acronymQuiz.test.js`, `cardSync.test.js`, a zero-AI-call test (hosts blocked), drives |
| 1c | Course fights: `exam/courseFight.js`, pure `legends/bossOdds.js`, the NodeRun branches of D4.3, attacks, the free question, the hint scroll, Legendary | `courseFight.test.js` (simulation), `fight.test.js` additions (`free`), and `fight`, `refund`, `profiles`, `balance`, `tuning`, `furycap`, `siege` unchanged and green |
| 1d (after the pilot is in) | Live generation (`examGen.js`, `examLive.js`, two AI jobs, the "Written by AI" mark), with its copying proof, cost proof and measured error rate | `examGen.test.js`, `aiReplyVariants.test.js` cases, `teachingStyle.test.js`, `aiJobs.test.js` |
| 2 | Task items kinds 1, 3, 4, 6, 8, Task practice per island, 1 or 2 per boss, the off switch, the how-to | `taskEngine.test.js`, `firewall.test.js`, `taskBoard.test.js`, drives by touch and by keyboard |
| 3 | The mock exam, short and focused sets, resume, result, review, retest, history, "type it first" in lessons | `mockExam.test.js`, `examClock.test.js`, `examHistory.test.js`, merge tests, drives |
| 4 | Task kinds 2, 5, 7 | `taskEngine.test.js` and `firewall.test.js` additions, art checks for zone pictures |
| B | Bank content, starting when 1a prints `no problems` on a handful of invented questions: the pilot objective, then domain by domain | `build-bank.mjs` prints `no problems`; `bank-package.test.js` |

Nothing waits on 1d. Until a domain's bank ships, its steps use the classic path (today's questions, D3.5).
Onboarding: no setup is needed to use the course. `liveQuestions` and `taskItems` are optional switches, shown in
the one-time notice (D8.6) and in Settings, so no onboarding step is added.

### D2. The question data model
#### D2.1 The FROZEN v1 shape (bank files and live questions, identical)
The review's shape is adopted as it stands. `format: 1` in the manifest names it; any change is `format: 2`.

```
id        string   "<item>.<slot>"
item      string   the course card this question belongs to (must exist in the package)
obj       string   "N.N", must equal the card's section
slot      integer  0..9 (bank); live questions use 10..15
rev       integer  >= 1, raised when a shipped question changes
cardSig   string   cardSig(card): hash of the card's front and back that every pass was run against (D3.6)
kind      "definition" | "scenario" | "artifact"      the stem type only; the answer count is `pick`
level     1 | 2    1 = lesson ready, 2 = boss level
pick      1 | 2 | 3
word      "" | "BEST" | "MOST" | "NEXT" | "FIRST" | "NOT"
neg       boolean  true exactly when word is "NOT"
stem      string   scenario only; "" allowed for kind "definition"; max 600 chars; level 1: max 4 sentences
bullets   string[] length 0, 3 or 4; each max 120 chars
ask       string   the closing question, max 160 chars; ends "?" (pick 1), "? (Select TWO)" or "? (Select THREE)"
artifact  null | { type: "log"|"config"|"rule"|"output"|"url"|"input"|"message", lines: string[1..8] (each max 100), mark: integer[] }
options   array    pick 1: 4..7 entries; pick 2 or 3: 5..7 entries; exactly `pick` entries with ok true
  .t      string   max 60 chars
  .ok     boolean
  .item   string | null   the card whose term this option is; null = no card (neutral for the taught rule)
  .partly boolean  optional; true = partly true for this stem (only where ok is false)
  .why    string   one line tied to the stem, max 200 chars; required on every option
detail    string   literal substring of stem, a bullet or an artifact line; required unless kind is "definition" and word is ""
runner    integer | null   index into options; required exactly when word is BEST or MOST and some option has partly true
edge      string | null    required exactly when runner is set; max 200 chars
explain   string   1 to 3 sentences, max 400 chars
source    { card: "definition"|"example"|"keyPoints", chapter: string }   only shipped or reviewed material (C20)
```

Not in a shipped question: `by` (`bank` or `live`, added by the reader), pass stamps and primary sources (dev only,
D3.2). Why lines travel with their option, so no shuffle can pair a line with the wrong option (W8). Text is English.

Invented example (pottery; illustrative, not a course fact). It passes C1 to C23 as defined in D3.2:

```json
{ "id": "i9-2-4be07a13.7", "item": "i9-2-4be07a13", "obj": "9.2", "slot": 7, "rev": 1, "cardSig": "1r8k2mz",
  "kind": "scenario", "level": 2, "pick": 1, "word": "MOST", "neg": false,
  "stem": "A potter unloads a batch of mugs after the final firing. Several mugs show a network of fine cracks across the shiny coating, while the fired clay under it is sound and nothing has flaked away.",
  "bullets": [],
  "ask": "Which of the following faults does this MOST likely describe?",
  "artifact": null,
  "options": [
    { "t": "Shivering", "ok": false, "partly": true, "item": "i9-2-90c1d2e4", "why": "Shivering also comes from a poor fit between coating and clay, but it lifts flakes off the piece, and here nothing has flaked away." },
    { "t": "Crawling", "ok": false, "item": "i9-2-17f3a6b0", "why": "Crawling leaves bare patches where the coating pulled back. The stem describes cracks, not bare patches." },
    { "t": "Crazing", "ok": true, "item": "i9-2-4be07a13", "why": "A network of fine cracks in a coating that stays attached to sound clay is crazing." },
    { "t": "Pinholing", "ok": false, "item": null, "why": "Pinholing is small round holes left by escaping gas. It makes no cracks." }
  ],
  "detail": "a network of fine cracks across the shiny coating",
  "runner": 0, "edge": "Both come from a coating and clay that shrink by different amounts. Cracks with nothing flaked away point to crazing.",
  "explain": "The coating shrank more than the clay as the kiln cooled, so it cracked while staying attached.",
  "source": { "card": "keyPoints", "chapter": "Faults after the final firing" } }
```

#### D2.2 The shape QuizRunner gets
`toRunnerQuestion(q, { order })` (pure) returns today's choice question plus an `exam` block, so every existing
reader of `q.choices[q.answerIdx]`, `q.prompt`, `q.target`, `q.explanation` keeps working:

```json
{ "kind": "choice", "prompt": "<stem>\n\n<ask>", "choices": ["..."], "answerIdx": 2, "target": "<the card's front>",
  "explanation": "<explain>", "itemId": "i9-2-4be07a13", "qid": "i9-2-4be07a13.7",
  "exam": { "pick": 1, "right": [2], "whys": ["..."], "optItems": ["...", null], "partly": [0], "stem": "...", "ask": "...",
            "word": "MOST", "neg": false, "bullets": [], "artifact": null, "detail": "...", "runner": 0, "edge": "...",
            "obj": "9.2", "level": 2, "kind": "scenario", "by": "bank" } }
```

`order` comes from `balancedOrder` (D2.4); `answerIdx` is the first right index (for select-N `exam.right` is the
truth). `NodeRun.record` uses `q.itemId` when present instead of `itemIdFor(q, area.items)`. The "format" of a
question, used by the gates of D4, is derived: `multi` when `pick > 1`, `neg`, `artifact`, else its kind.

#### D2.3 What changes in QuizRunner, and the new component (Step 1b)
QuizRunner stays the one runner for lessons, checkpoints and fights. It gains ONE delegation: a question with
`q.exam` renders NEW `kit/ExamQuestion.jsx` in place of the choice grid and NEW `kit/ExamExplanation.jsx` inside
the feedback strip. Questions without `exam` render exactly as today.

`ExamQuestion({ q, value, onChange, mode, struck, onStrike, hidden, disabled, t })` is presentational and is also
the question view of the mock exam (D7), which has its own runner because QuizRunner cannot move freely.
- `mode`: `practice` (lesson, checkpoint, fight), `exam` (no verdict, strike-out shown), `review`.
- Options are `<label>` tiles around a visually hidden native `<input type="radio">` (pick 1) or `<input
  type="checkbox">` (select-N) in one `role="radiogroup"` or `role="group"` named by `ask` plus the pick line. 4 to 7
  tiles, lettered A to G.
- `value` is always a list of chosen indexes. QuizRunner's `picked` becomes a list for exam questions; `check()`
  grades with `gradeExamAnswer(q, picks)` (pure): `{ correct, rightPicks, wrongPicks, missed }`.
- Select-N: a count line ("1 of 2 chosen") under the options, in a polite live region. Check is disabled until
  exactly N are chosen and says why ("Choose 1 more"). A pick past N is refused with a visible, announced note
  ("2 already chosen. Clear one first"); it never replaces an earlier pick.
- Picking never submits. Check is a second, separate action (already QuizRunner's pattern).
- Keys: `CHOICE_KEYS` (QuizRunner line 62) grows to 7; `choiceIndex` (utils/keys.js) gains `{ letters: true }` (A to
  G by `e.key`) and returns -1 while Shift is held; NEW `strikeIndex(e, count)` reads Shift + digit by `e.code`.
- `hidden`: option indexes removed by a hint scroll (D4.6). Strike-out only in `mode="exam"` (D7.3).
- New optional QuizRunner props: `retryQuestion(q)` (what a missed question comes back as; default the same
  question) and `explainExtra(q, verdict)` (the links row). It records `info.mode = 'choice'`, `info.picks`,
  `info.partial` (select-N with some right picks) and `info.format`.
- Help (`ctx.help.set('quiz', ...)`) already hides the answer while a question is live; for exam questions it lists
  the options and, after the answer, the key and its why line.

#### D2.4 Option order and letter spread
The stored order is never shown. `balancedOrder(questions, rand)` (pure) deals every question of one quiz or exam
its option order from shuffled bags of positions (one bag per option count), so a 20-question fight of 4-option
questions has 5 right answers on each letter and any 200 such questions land within 20 to 30% per letter by
construction. Select-N right positions are dealt the same way. Tested over 2,000 runs.

#### D2.5 The explanation block (`ExamExplanation.jsx`)
Shown after EVERY answer in lessons, checkpoints and fights, right or wrong, and in mock exam review. Never during
a mock exam. Top to bottom:
1. Verdict with a mark and a word, then "The answer: C, <term>" (select-N: all right options, and which of the
   learner's picks were right and wrong). A negative stem restates what was asked ("The question asked which one
   does NOT ...").
2. `explain`, with `detail` shown in quotes and bold. When `runner` is set: "Close: A, <term>. <edge>". An artifact
   is shown again with its `mark` lines marked "key line".
3. "Why the others are wrong": a real list, one item per wrong option, each starting with its letter and term.
4. `expandAcronyms(text, courseAcronyms)` (pure, from the package's acronym list) adds the expansion in parentheses
   at the first mention of every acronym used in the stem or options. Authors do not have to.
5. In a lesson only: an option whose `item` is a card the learner has not been taught (D4.1) gets the tag "Not
   covered yet" and one line on what it is (the first sentence of that card's definition, from the package).
6. "Where it lives": objective number and title, then the links row: "Open lesson: <title>" (a real link), Learn it
   (the existing `LearnItPanel`), Add to deck (the existing `AddOne`), Report. A live question shows the mark
   "Written by AI just now" here and above the stem (D5).

The lesson link opens a `Modal` layer (`useNavLayer`) with that lesson's `ItemCard`s. Back or Esc closes only the
layer and focus returns to the link. The objective is `q.exam.obj` and the lesson is found by `q.itemId`, so the
two always agree.

#### D2.6 Report a question (the dispute path that needs no AI)
"Report" asks for a reason (wrong answer marked right, two answers fit, unclear, other) and writes
`{ "<qid>": { reason, at, rev } }` to `xq-report-<mode>` (D8.3). A reported question is never picked again for this
learner while its `rev` is unchanged. What else it does depends on where:
- Lesson or checkpoint: a reported miss leaves the result (not in the score, no tally moves).
- Fight: NO heart comes back during the fight and no damage is dealt. `refundRunningFight` is NOT used: it gives
  the heart back AND deals the damage a right answer would have dealt AND moves the miss to the clean counter
  (fight.js `refundFor`, `applyRefund`), which would turn a report into a hit. The reported answer loses its
  `itemId` in `answers.current`, so no tally moves and it cannot enter the nemesis list. If the fight is then LOST,
  the result says "Not counted: you reported a question in this fight" and records no attempt and no nemesis. A
  report can never turn a loss into a win, so it cannot lift any learner's win rate (D4.7).
- Mock exam review: the question leaves the score at once; the result shows both ("84 of 89, 1 reported").
- Settings > General > Legends shows the count and "Copy reported questions" (ids and reasons) for the bank review.
The AI Appeal (`MissTools`) is not offered on course questions.

### D3. The bank
#### D3.1 Files, manifest and size
```
public/careers/security-plus-sy0-701.json                               the course package, unchanged
public/careers/security-plus-sy0-701/bank/manifest.json
public/careers/security-plus-sy0-701/bank/q-1-1.json ... q-5-6.json     one per objective (28)
public/careers/security-plus-sy0-701/bank/acr.json                      near-miss expansions per acronym (D4.2)
public/careers/security-plus-sy0-701/bank/t-1-1.json ...                task items per objective (Step 2)
```

```json
{ "course": "security-plus-sy0-701", "format": 1, "rev": 7, "package": "1",
  "objectives": { "9.2": { "file": "q-9-2.json", "rev": 3, "tasks": "t-9-2.json",
      "cards": { "i9-2-4be07a13": { "sig": "1r8k2mz", "slots": "d1d1s1s1S1S1S2S1A1--" } } } } }
```

Two characters per slot. First: `d` definition, `s` scenario, `a` artifact; lower case = level 1, upper case =
level 2. Second: `1`, `2`, `3` = pick; `n` = pick 1 with a negative stem. `--` = not shipped. The picker plans a
whole quiz from the manifest (about 45 KB, fetched once per session, re-checked by ETag) and then loads only the
objective files it needs. An objective missing from the manifest has not shipped. A new manifest `rev` drops the
in-memory file cache (`BANK_CACHE = 12` files, LRU).

Size: about 1.25 KB a question (stem 350, options 90, why lines 450, explain 180, the rest 180 characters). 822
cards x 10 = 8,220 questions = about 10.3 MB (the plan's 8,550 counts the 33 briefings; with them 10.7 MB). Per
domain 1.5 to 3.2 MB: too much for a 3-card lesson on a phone, so ONE FILE PER OBJECTIVE: 28 files, average
370 KB, largest (2.4: 52 cards) about 650 KB. A lesson loads 1 file, a region boss 1 to 3, a raid 4 to 9, the mock
exam all 28 during its preparing screen (clock stopped; the parse time on a phone is measured in Step 3 and the
load is sliced). NEW `exam/web.js` holds the only `fetch` (static files, like `loadCareer`); `exam/bankSource.js`
takes it injected (`createBankSource({ fetchJson })`), so a phone build reads the same files from its bundle.

#### D3.2 The build (`dev/careers/build-bank.mjs`), stamps, and every check with its exact rule
Sources (dev only): `dev/careers/sources/<id>/bank/<obj>.json` (the questions) and `bank/stamps/<obj>.json`:
`{ "<qid>": { "p1": h, "p2": h, "p2b": h, "p3": h, "p4": h, "oversight": h } }`. `h` = `questionHash(q)`: SHA-256 of
the question's JSON with its keys in the frozen order, `rev` left out. `node dev/careers/bank-stamp.mjs <pass> <obj>
[ids]` writes a stamp for the text as it is at that moment.

THE SHIPPING GATE: a question is written to `public/` only when every required stamp (`p1`, `p2`, `p3`, `p4`,
`oversight`, and `p2b` when `word` is BEST or MOST) equals the hash of the text being shipped. Any edit, refill or
card change after a pass changes the hash and the question drops out until it is passed again. An objective enters
the manifest only when every card has 10 shipped questions with at least 2 `d` and 2 `s` at level 1
(`--allow-short`: at least 6, only for a card whose reason is in `<src>/bank/short.json`, at least 15 characters;
the manifest records it as the card's `short`, and the shipped check refuses a card under 10 without one, so a hand
edit down to 6 fails; decided with oversight 2026-11-17). `--preview` writes unstamped questions to `dev/careers/out/bank-preview/`
for the preview page, never to `public/`.

The build FAILS (exit 1) on any check below. They are pure functions in `exam/examChecks.js`, shared with the live
writer (D5), so the two can never disagree. `fold(x)` = NFKC, lower case, every non-letter and non-digit to a
space, spaces collapsed. A "content word" = a token of `fold` with 5 or more letters that is not in `STOP_WORDS`
(a fixed list of about 150 common English words in that file); no stemming.

| Check | Exact rule |
|---|---|
| C1 shape | `shapeExamQuestion`: every type and limit of D2.1 |
| C2 counts | options with `ok` = `pick`; 4 to 7 options for pick 1, 5 to 7 for pick 2 or 3; `fold(t)` unique within a question |
| C3 refs | `item` and every `options[].item` exist in the package; `obj` = the card's section; `id` = `item.slot` |
| C4 text | no en dash (U+2013) or em dash (U+2014); no `<` followed by a letter or `/`; stem, bullets and ask do not match `/\byou(r\|rs)?\b/i`; no option whose `fold` matches `/^(all\|none\|both\|neither) of (the )?(above\|these)$/` or equals `true` or `false` |
| C5 ask | matches `/\?( \(Select (TWO\|THREE)\))?$/` with the suffix present exactly for pick 2 (TWO) and pick 3 (THREE); starts with one of `ASK_OPENERS` = `Which of the following`, `Which`, `What should`, `What`, `How should`, `Where should`, `When should`, `Who should`; when `word` is not `""` it appears exactly once as a whole upper-case word and no other of the five words appears in upper case |
| C6 detail | a literal substring of `stem`, of one bullet or of one artifact line; required unless kind is `definition` and `word` is `""` |
| C7 runner | `partly` only where `ok` is false; `runner` is set exactly when `word` is BEST or MOST and some option has `partly`; it points at such an option; `edge` is set exactly when `runner` is |
| C8 negative | `neg === (word === 'NOT')`; negative stems are under 5% of an objective's questions |
| C9 key in stem | `fold(stem + bullets + artifact lines)` does not contain, as a whole-word phrase, `fold(t)` of any `ok` option of 4 or more letters, nor that term's acronym or any of its expansions from the package's acronym list |
| C10 one-option word | FAIL: a content word of stem, bullets or artifact appears in exactly one option and that option is `ok` (pick 1 only). WARN (printed for pass 3, not a failure): it appears in exactly one wrong option. The pilot reports how often each fires before the rule is tuned further |
| C11 length tell | pick 1: FAIL when the key is the single longest option and longer than 1.5 times the median option length; per objective the key is strictly the longest option in at most 35% of pick 1 questions; per card in at most 5 of its pick 1 questions |
| C12 stored position | per objective with 40 or more four-option pick 1 questions, each position holds the key in 15 to 35% (the app re-deals anyway, D2.4) |
| C13 duplicates | `stemKey(q)` = `fold(stem + ' ' + ask)` with every digit run replaced by `#`. FAIL: two questions of the course share a `stemKey`; two questions of one card share the key text and `fold(detail)`; two questions of one card have content-word sets with Jaccard overlap 0.8 or more. WARN: the same overlap across cards of one objective |
| C14 acronyms | every token of an option matching `/\b[A-Z][A-Z0-9]{1,5}\b/` is in the package's acronym list, is a token of a card front, or is in `PLAIN_CAPS` (a short fixed list: IT, ID, PC, USB ...). Level 1: every such token in the stem is in the card's own front or back, or is followed by `(` in the same sentence |
| C15 level 1 | at most 4 sentences in the stem (split on `/[.!?](\s\|$)/`); never negative; an artifact only when the card's front or back contains one of `ARTIFACT_WORDS[type]` (`log: log`, `config: config, setting`, `rule: rule, ACL`, `output: output, command`, `url: URL, link, address`, `input: input, string, field`, `message: message, error, alert`), case ignored |
| C16 lesson options | level 1: every `ok` option's `item` is this card or null; every wrong option's `item` is null or a card taught by the SAME or an EARLIER lesson of the same objective in the package's lesson order. A wrong option with `item: null` is a plain description, not a term |
| C17 artifact | 1 to 8 lines of at most 100 characters; `mark` indexes exist; every IPv4 address is in 192.0.2.0/24, 198.51.100.0/24 or 203.0.113.0/24, every IPv6 address in 2001:db8::/32; no token ends in a real top-level domain (`com net org io gov edu co info biz`): host names end in `.example`, `.test` or `.invalid` |
| C18 `cardSig` | equals `cardSig` of the package's card (D3.6); a mismatch means the card changed after the passes |
| C19 own words | `verbatim.mjs` (12 word runs and the shorter prose phrase check) over every stem, option, why line and explanation |
| C20 source | the card's back has the labelled part `source.card` names; `source.chapter` equals a heading of the latest chapter file for that objective in `dev/careers/sources/<id>/knowledge/` (and of the shipped guide once one ships) |
| C21 stamps | the shipping gate above |
| C22 mix | per card: at least 2 `d` and 2 `s` at level 1; at most 2 artifact and at most 2 select-N |
| C23 article | when `ask` matches `/\b(a\|an)\?/` or `/\b(a\|an) _+/`, the options' first letters are all vowels or all consonants |
| C24 giveaway ask (WARN, added 2026-11-25; FAILS where the course policy says so, see C25) | the ask names a card ("the X card") or a group the package defines (a front's word note such as "(supply chain vector)", a Category segment, a lesson title over 2+ cards; parents inherited) and the options that belong to it are exactly the keys, with 2+ options outside it. Membership: a card's own id only for "the X card"; for a group, an option whose words come from its card's front or that is a card's name (a description carrying a card id is not visible to the reader). The question's own card as the group is skipped. Review: docs/reviews/2026-11-25-giveaway-asks.md. Widened 2026-11-26: "the X card" in the STEM too (an acronym names the card it abbreviates); a group a card back counts out ("Six actor types: ..."); the ask describing the key in the plain words the package uses for an acronym only the key holds ("web address" for URL), the tested card's own words excepted |
| C25 test-wise tells (WARN, added 2026-11-26; since 2026-11-29 an unjudged flag FAILS for a course whose `bank/policy.json` has `tellsFail: true` (Security+); a flag a separate reader judged WEAK, INHERENT or CLEAN is recorded with the question hash in `bank/tells-judged.json` and silenced until the text changes) | a reader who knows no security can pick the key from wording or form: (b) the key alone shares a distinctive stem/ask/artifact word (near forms, acronyms; 4-letter words only beside another); (b2) the key echoes the stem far more than any wrong option (a share of its own words: key 25%+, every wrong option 34% or less); (c) every key far shorter (select 2+), a bare term among 5+ word phrases, the only option(s) without the lead word or ending 3+ others share, the only hedged option(s) ("can" excepted), the key alone in one time frame with 2+ timed wrong options in the other; (d) 2+ wrong options with an absolute beside a hedged key that is not itself absolute. The tested card's own name never counts as an echo. Review: docs/reviews/2026-11-26-giveaway-sweep-code.md |

Checks that code cannot do are NOT pretended. They are named lines of the reviewer passes (plan B4), and a pass
stamp says they were done:
- Pass 2 (blind solve), added line: a level 1 question is solved with ONLY the card's own text in front of the
  solver. If it cannot be answered from the card alone it is not level 1 (W19, B5).
- Pass 3 checklist: (a) options are parallel in grammar, and none is excluded by number or verb form (W13; C23
  covers the article); (b) all options are one family of real terms; (c) no renamed copy of another scenario (roles
  or organization swapped) (W29; C13 covers exact and near copies); (d) every `partly` flag is right and no unflagged
  option is partly true; (e) each C10 and C13 warning was looked at; (f) the deciding detail is plain, no trick.

The build also writes `docs/reviews/bank-<domain>.jsonl` (plan B6). `bank-package.test.js` re-runs C1 to C18 and
C22 on whatever bank is in `public/`, so a hand edit cannot ship a broken file.

#### D3.3 The picker (`exam/bank.js`, pure)
- `eligibleSlots(cardCode, want)`: the slots of a card that fit `want` (`{ kinds, level, neg, pick }`), minus
  reported questions and unshipped slots.
- ONE order per card and no cycles: the pick state keeps, per card, its slots in the order they were last asked,
  oldest first (each slot at most once). `pickSlot(eligible, order, rand)`: (1) a random eligible slot that is not in
  `order` (never asked); (2) when there is none, a random eligible slot outside the 3 most recently asked of the card
  (outside the last 1 when 3 or fewer are eligible). There is no reset, so a lesson that can use 4 slots and a boss
  that can use 6 share one history and neither can make the other repeat early. State per step kind is not needed
  (and would break the last-3 rule across kinds).
- One quiz or exam never holds two questions of the same card (the exceptions of D4.1 need the owner's yes).
- SPARES: when a quiz is planned, each card also gets one spare slot (same rule, different from its planned slot)
  kept in memory with the quiz. The synchronous paths (`QuizRunner.record`, `NodeRun.record`) take the retry's or the
  attack's "another slot" from that spare, with no file read.
- `notePicked(state, slots)` is saved when the quiz STARTS (so an abandoned quiz or exam does not see the same
  questions on return); a spare is noted only if it was shown, in the write the step's result already makes.

#### D3.4 Pick state: where it lives and how two computers merge it
`features/legends/xq-pick-<mode>-d<n>.json`, one per domain: `{ "v": 1, "cards": { "i9-2-4be07a13": "38a17" } }`. ONE
string per card (one character per slot: `0` to `9` bank, `a` to `f` live), oldest first, so the offline 3-way merge
(`deepMergeJson`) can never mix two computers' halves: it merges card by card and, for a card both changed, keeps
one side's whole string. The worst case is one repeated question, never lost progress. `updatePick(modeId, domain,
fn)` in NEW `exam/examStore.js` follows `updateMap`: serialized, re-reads before every write, never writes after a
failed read, refuses while `isDataSwitching()`, mode id pinned by the caller when its task STARTED, and runs once
per quiz (`once` keyed by mode, area and node, so a StrictMode double mount writes once). A failed read or write
never blocks the quiz: it is asked without saving. `<mode>` in every key is cleaned exactly as `keyFor` (store.js)
does; an objective is written `9-2`, never `9.2`.

#### D3.5 Which questions a step gets (never a mix of old and new formats)
For each card `planCourseQuiz` (D4) wants: (1) a bank slot; (2) only if the objective has NOT shipped and the live
setting allows it and a key works: a saved or new live question (D5). Once an objective ships, bank slots always
win and its saved live questions are retired (kept on disk, never picked).

A lesson, checkpoint or Weak spots step is in one objective, so it is all bank or not bank. A fight spans
objectives: cards come only from shipped (or live-filled) objectives when those hold at least `MIN_SHARE = 0.7` of
the fight's pool; the fight keeps its full count. Otherwise the WHOLE step is CLASSIC: the old saved set if one
exists (played as saved, no AI call), else today's `makeQuizNow` when a key works, else a plain screen: "Exam-style
questions for this domain are not installed yet, and no AI key is set", with the way to add a key, nothing lost and
nothing recorded. A classic step carries a small "Classic questions" label and, for a fight, today's typed rules.

No lesson can fall to the classic path because of the learner's route: C16 guarantees every level 1 slot is usable
whatever was studied, C22 guarantees each card has 2 `d` and 2 `s` of them, and the taught set only SORTS (D4.1).
The lesson's start button is enabled whenever a bank quiz can be planned (today it needs a key, NodeRun line 513).

The per-course setting `features.legends.liveQuestions` (config.json, so it follows the learner): `off` (DEFAULT:
never an AI call for course questions), `gaps` (AI writes for objectives that have not shipped; never for a shipped one). Why `off`: a live question
gets no primary-source check (D5.3), and the owner asked for objective truth; `gaps` becomes a choice for the owner
once Step 1d has a measured error rate.

#### D3.6 A bank question is bound to the card text it was reviewed against
`cardSig(card)` = the FNV hash store.js already uses (moved to NEW pure `legends/hash.js`) over `front + "\u0001" +
back`. Every question carries the sig of the card its passes ran on (C18), and the manifest carries it per card.
App rule when a learner's saved course holds OLDER card text (the map keeps what it started with):
1. When the learner OPENS A STEP (never on opening the map: no write there), NEW pure `syncCardText(map, pkg,
   areaId)` (beside `addAcronymTrack`, tested) finds the area's items whose sig differs from the package and
   replaces ONLY their `front` and `back`. Ids, tallies, tiers, `cardNoteId` and progress are untouched. It is
   saved with `updateMap` before the lesson shows its cards, so the learner reads the text the questions were
   proved against. A card the learner added to their deck is not changed (the deck is theirs).
2. If that save fails, or the package cannot be loaded, every card whose map sig differs from the manifest's sig
   counts as NOT shipped for that step (D3.5). A question is never asked against text the learner was not shown.
An old saved classic set of a step whose card text was refreshed no longer matches its `stepSig` and is not
replayed, as today when "Change my map" rewrites an area.

### D4. Lessons, checkpoints, bosses, raids
Planning is in NEW `exam/courseQuiz.js`: pure `planCourseQuiz(map, area, node, { manifest, pick, reports, met,
rand })` returning `[{ item, want, role, spare }]`, and `makeCourseQuiz(ctx, modeId, area, node)` which loads files
and saves the pick state. `makeQuiz` (generate.js) gets one branch at its top: a career map goes to
`makeCourseQuiz`; everything else is unchanged. A course is a general subject: `adaptiveSplit`, the ladder,
`fitQuestionsToKind`, the prefix hint and the choice pool are not used for course questions.

#### D4.1 Lessons (kind `learn`; 1 to 4 new cards; Step 1b)
- TAUGHT SET = the lesson's own cards + the cards of every completed lesson of the course. It only SORTS: among a
  card's eligible level 1 slots, one whose options are all taught or `item: null` is preferred. No slot is ever
  excluded for it. `item: null` options are neutral.
- By default (the owner's written rule, one question per card): each NEW card is asked once from a `d` slot, then up
  to 4 REVIEW cards from earlier lessons of the same objective (shakiest first, `weakItems`), each once from an `s`
  slot. So a quiz opens with one-sentence definitions and scenarios come after. A missed question comes back once
  at the end as the SAME question (today's `retryMisses`), practice only.
- With the owner's explicit yes (open question 2, constant `SECOND_LOOK`): each new card is asked a second time
  from an `s` slot at the end, and a missed question returns as its spare slot (a new stem). Without the yes a
  one-card first lesson is a one-question quiz; the plan says so plainly.
- An option whose `item` is a card outside the taught set (possible only when the learner skipped an earlier region
  of the objective) gets "Not covered yet" in the explanation (D2.5).
- Format gates, from the map alone: while fewer than 3 lessons of the course are done, no select-N and no negative
  stem (level 1 is never negative, C15). A level 1 artifact is allowed by C15 only when the card itself names that
  kind of artifact. Lessons never use level 2 slots.
- First-time helps, each once per learner (D8.3 `hints`): before the first BEST or MOST question a dismissable note
  ("Several options can be partly true. One detail in the question decides."); before the first artifact question a
  one-line cue ("This is a log entry. Read it before the options."); select-N always shows "Pick 2".
- Acronym options in a lesson: a "Spell out" control beside an acronym option shows its letters spelled out (from
  the package's list, never a definition). Using it marks the answer `aided` (at most Hard, `gradeAnswer({ hintUsed:
  true })`). Bosses and the mock exam never offer it; the first use says so once.
- A miss where the right or the picked option is an acronym of the track names the island's core acronym set.
- Result: `PASS.node` (0.6) and stars as today. Under 50% it names the 1 to 3 most missed terms with lesson links
  and puts "Review these, then try again" before "Try again". No hearts and no timer in lessons, ever.

#### D4.2 Checkpoints, Weak spots, the acronym track, Legendary
- Checkpoint (layout 1 courses only): cards from `careerQuizItems(area, node, { max: CAREER.checkpointItems })` as
  today; 12 questions, one per card, levels 1 and 2 half and half; `PASS.checkpoint` unchanged.
- Weak spots: one question per `weakItems(area)` card, any level; the bonus life rule is unchanged.
- Acronym lessons and drills (NEW `exam/acronymQuiz.js`, pure, no AI). A choice question built from other
  acronyms' expansions is solved by matching initials, in either direction, so it is not built. Two forms only:
  1. TYPED RECALL, always available with no key and no internet: "What does <ACR> stand for?" (course content, in
     English like every question), a typed answer graded by CODE through QuizRunner's `judge` prop:
     `matchExpansion(answer, expansions)` = equal after `fold` to any listed expansion (the standard name, the public
     list's variant, every meaning of a two-meaning acronym). A non-match shows the expansion and is a miss.
  2. CHOICE, only for an acronym that `bank/acr.json` covers: three authored near-miss expansions that share the
     initials (for a two-meaning acronym the question names the context). They pass the same stamps as questions.
- Legendary: 20 questions, level 2, the course fight profile (D4.3).

#### D4.2a `bank/acr.json`: the acronym choice form (designed 2026-12-14, no owner decision needed)
Source `dev/careers/sources/<id>/bank/acr.json` + `bank/stamps/acr.json` (same stamp shape and gate as D3.2: `p1`
author, `p2` blind check, `p3` checklist, `p4` fact check, `oversight`); the build writes the shipped
`public/careers/<id>/bank/acr.json` = `{ course, format: 1, rev, questions: [...] }` with only stamped questions.
One question per MEANING: `{ id: "<acr id>.<meaning index>", acr: "<acr id>", answer: "<the expansion>", context: "",
wrong: [3 strings], sig }`. `context` (required exactly when the acronym has 2+ meanings, else ""): 2 to 6 words in
the question naming the field, never a word of the answer ("in storage networking"). `sig` = FNV of the entry's
`expansions` joined, so a changed list drops the question until passed again (C18's rule).
Checks (pure, `exam/acrChecks.js`, build FAILS on each):
- A1 shape: 3 wrong, strings, no dash, no `<`; `acr` exists in the package and `answer` is one of its expansions.
- A2 spells the acronym (rewritten 2026-12-14: oversight found 6 options a first-letters-only rule passed although a
  letter of the acronym was missing, such as a B gone from a two-word CFB option): `spellsAcronym(acronym, w)` must
  be true for every wrong option, the same test every real answer of the package passes (321 of 321). The words, in
  order, give the acronym's letters: each word its first letter and then any later letters in order (one word may
  carry two, a "Tele-conferencing" kind of word giving T and C), or none (but the first word gives the first
  letter); X may come from a word starting "ex" or "cross"; a digit run from that number or its number word ("to"
  for 2, "for" for 4); "+" from "Plus". Brackets are dropped. (`src/features/legends/exam/acrChecks.js`, which the build also runs.)
- A3 never right: `expansionKey(w)` differs from the key of EVERY expansion and listed spelling of EVERY acronym in
  the package (a near miss that is another real term teaches a false fact), from the answer, and from each other.
- A4 parallel: each wrong has the answer's word count within 1 and length within 40%; no option is the only one
  with a capitalized word the others lack (a tell).
- A5 own words: `verbatim.mjs` as C19 (short texts: only the 12-word rule applies).
- A6 sig: equals the package entry's.
- A7 word-share leak (oversight, 2026-12-14: the first pilot's wrong options each changed one word, so the option
  sharing the most words with the others was the answer 50 of 60 times): score each option by how many words it
  shares with the other three (`fold` words, ties split); over the whole bank (at least 20 questions) BOTH the
  highest-score rule and the lowest-score rule pick the answer at most `ACR_LEAK_MAX` = 35% (chance 25% plus 10
  points). Built by varying each question's SHAPE: answer in the middle, a wrong option in the middle, or a chain,
  dealt in equal thirds per island in the order of a hash of the question id (never id order; `hash % 3` alone gave
  one island 55% answer-in-the-middle and a 55% leak). Two more rules count the same way, also at most 35%: the
  HUB (the option with the most others one word away) and a CHAIN END (an option with exactly one other one word
  away). Pilot: 32.6%, 29.9%, 33.8%, 28.8%.
- Context is also required when another package acronym has the same letters in another case (SoC beside SOC).
What code cannot check is a named reviewer line: p2 blind check (a reader who sees only the acronym and the 4 options
marks every option that is a REAL expansion anywhere in IT or security; any wrong option marked = fail), p4 fact
check (the answer matches the public objectives' acronym list or the reviewed fix in `acronym-fixes.json`; each wrong
option is not a recognized meaning of those letters in IT, security or networking, checked by an Opus agent on its
own knowledge plus a search where unsure; unsure = rewrite). Pilot: domain 1's acronyms first, the rest after
oversight has looked at it. Wording in the app: the question is `lg_acrPick` ("What does {acronym} stand for?" plus
the context) and choices are shuffled by the runner; a miss shows the answer like typed recall.

#### D4.3 Fights: region boss (15), island raid (25), final raid (30) (Step 1c)
Question counts stay (`node.count`). Cards come from `careerQuizItems` as today (shakiest first, spread over the
objectives), the nemesis share (`NEMESIS_SHARE`, 30%) from `area.nemesis.itemIds` first. Levels: a first region's
boss 40% level 1 and 60% level 2, later regions 20 / 80, raids and the final raid any level. A boss may use every
format the learner has met (D4.5) plus at most ONE not met yet (free on a miss).

W16 in a fight, decided: (a) `revealsAnother(a, b)` checks only what is on screen BEFORE an answer: a question's
stem, bullets, artifact and option texts must not contain the key text (4 or more letters and digits, or a short
ALL-CAPS single word that is not a plain word like IT, since an acronym named in a stem gives its answer away; `fold`,
whole phrase; built in `exam/reveals.js`, an own option equal to the key after a leading "the/a/an" allowed) of
another question of the fight, except as one of its own options; a clash replaces the later question. (b)
`orderForFight` puts a card's own question before any question that lists that card as a wrong option. (c)
Explanations teach: after an answer, a why line may make a later question easier. That is accepted in fights and
lessons and said here; the mock exam shows no explanations, so there only (a) applies.

Every course question is a choice question, so "typed = power strike, choices = safe strike" has no meaning. A
course fight runs on its own profile (NEW `exam/courseFight.js`) through the tune layer raids already use
(`newFight({ variant: 'course', rules })`, `rulesOf`); raid numbers do not move. `bossOdds`, `bossOutcome` and
`forgivenMisses` move from `BossArena.jsx` to NEW pure `legends/bossOdds.js` (re-exported), so tests import no screen.

```js
export const COURSE_FIGHT = {
  pass: { region: 0.65, raid: 0.68, final: 0.66, legendary: 0.85 },   // health = ceil(questions x pass)
  rules: { damage: { clean: 1, glancing: 1, choice: 1, crit: 0, weak: 0, counter: 1 }, comboEvery: 9999, attackLives: 1, missLives: 1 },
  taskPass: 0.6, taskBonus: 1,
}
```

| Fight | Questions | Health | Hearts | Win at 0.40 | 0.55 | 0.65 | 0.75 | 0.85 | 0.65 within 3 tries |
|---|---|---|---|---|---|---|---|---|---|
| Region boss | 15 | 10 | 6 | 3% | 26% | 56% | 85% | 98% | 92% |
| Island raid | 25 | 17 | 9 | 0.4% | 14% | 47% | 85% | 99% | 85% |
| Final raid | 30 | 20 | 11 | 0.3% | 14% | 51% | 89% | 100% | 88% |
| Legendary | 20 | 17 | 4 | 0% | 0.5% | 4% | 23% | 65% | (0.90: 86%) |

Win rates by the review's model (each question right with probability p, a right answer 1 damage, a miss 1 heart
and an attack 3 questions later up to 5 a fight, an attack right 1 damage and wrong 1 heart, questions running out
with hearts left = a win), 60,000 fights per cell. The review's numbers for the first draft were 80 / 73 / 65% at
0.65 and about 96% at 0.75 for the region boss and the raid. The changes: NO critical hit in course fights (it made
"N right answers win" false and was worth 4 to 14 points), one more health and one fewer heart for the region boss
and the raid. With one free question (D4.5) the 0.65 column is 61 / 50 / 54%. The final raid keeps 20 and 11; 21
and 10 (36% at 0.65, 80% at 0.75) is the stricter choice the owner can ask for. Legendary is harder than today's
for a learner who typed clean answers (those dealt 2 against 18 health); the notice says so.

- The intro card states HEALTH and HEARTS ("Health 10. Hearts 6. A right answer takes 1 health; a wrong one costs
  1 heart."), never "N right answers win": a blocked attack also takes 1 health.
- A right answer is `strike(state, { verdict: 'clean', mode: 'exam' })` (`'exam'` takes the clean branch; only
  `'choice'` takes the safe one) and deals 1. A wrong answer is a miss: 1 heart.
- The boss strikes back as today: a missed card returns `ATTACK_GAP` questions later as an attack. By default it is
  the same question again (today's rule); with the owner's yes to `SECOND_LOOK` it is the card's spare slot. Blocked
  = 1 health. A missed attack costs 1 heart here (not 2): no question in a course fight costs more than one heart.
- Today's rule stays that questions running out with hearts left is a win. So a Shield, the Weak spots life or a
  free question can each let a fight end one short of an empty bar, as a shielded fight can today.
- Item tallies: `gradeFromStrike(verdict, { choice: true })`, so a right answer is Good (it counts toward gold as a
  fight answer does today) and no item can drop a tier from the change.

The NodeRun.jsx touch points for `course = isCareerMap(map)` (all of them; line numbers of today's file):
| Line | Today | Course fight or lesson |
|---|---|---|
| 387, 471, 543 | `bossOdds(n, odds)` with `PASS.boss` or `PASS.legendary` | `pass` from `COURSE_FIGHT.pass[stage]` |
| 363 | `newFight()` | `newFight({ variant: 'course', rules: COURSE_FIGHT.rules })` |
| 389, 666 | `weakTo(area)` names shown, +1 damage | none (`weakIds = []`; `weakToMax` in a profile is read by nothing) |
| 477 | `power: won && st.safe === 0` | `false` (it would always be true on the clean branch and set `allPower`) |
| 478 | `effortOf({ clean, glancing, choice, misses })` | a flat `effort: 1` (a 4-option pick must not earn typed-effort XP) |
| 513 | lesson start `disabled={!ai.hasKey}` | enabled when a bank quiz can be planned |
| 545 to 590 | `record`: verdict, strike, attack insert | verdict from `gradeExamAnswer`; `mode: 'exam'`; `hit.free`; no attack after a freed miss; attack question per `SECOND_LOOK` |
| 561 | answer snapshot `q: { prompt, kind, accepted, choices, ... }` | also `exam` and `picks`, so "See all answers" shows options and why lines |
| 594 | `judge` = `judgeStrike` (an AI call) | not passed: no AI call in a course fight |
| 611 | `lg_attackIncoming` prints the constant `ATTACK_LIVES` (2) | `rulesOf(fs).attackLives` (1) |
| 615 | the strike hint header (safe or power) | hidden |
| 622 | the scroll tool (half of a typed answer) | removes one wrong option (D4.6) |
| 634 | `startChoices` | not passed |
| 635 to 642 | `resolveQuestion`, `overturnedFor`, `MissTools` (re-check, Appeal) | off; `explainExtra` with Report instead |
| 628 | `FightSettings` (rows write `studyRules`, a no-op under `courseCtx`) | the typed, accent and language rows hidden; the task switch is a feature-setting row |

#### D4.4 Select-N and task items: scoring said before, matched after
- Select-N is right only when exactly the N right options are chosen. The line under the options says so before
  answering: "Pick 2. Both must be right to count." A wrong one costs one heart in a fight (never more), and the
  explanation says which picks were right and which wrong.
- A task item in a fight (Step 2) shows before it starts: "All rows right: 2 health. 60% or more: 1 health. Less:
  1 heart." Mapping: all right = `clean` with `opts.bonus = 1`; fraction at or above `taskPass` = `glancing` (1
  damage, no heart); below = miss, 1 heart. Categorize uses the chance-corrected fraction (the rule of
  `pbqRatingScore`). Results are per row. Task items never move item tallies; they are added to the simulation.

#### D4.5 A format met for the first time inside a fight costs no heart
`xq-state-<mode>.met` (D8.3) records each format the learner has answered in a lesson, a checkpoint or Task
practice (`multi`, `artifact`, `neg`, `task-match`, ...). A fight question whose format is not in `met` carries
`free: true`, at most one per fight; the screen says "New kind of question: no heart at stake". In `strike`:
1. `if (hit.free && res.lives > 0) { res.lives = 0; res.freed = true }` sits BEFORE the Shield line (fight.js line
   162), so a free miss never spends the Shield.
2. `s.misses++` and the combo reset still run (the answer was wrong); only the heart is spared.
3. `applyRes` gets `freed: true` in `last`, so the arena shows the "no heart" text instead of a plain block.
4. NodeRun inserts NO attack for a freed miss (an attack born from a free question could cost a heart).

#### D4.6 Rules the learner already knows
- Shield: unchanged (absorbs one heart). Bonus life from Weak spots: unchanged (`bossOdds` `bonus`).
- Hint scroll: in a course it removes one wrong option of a pick 1 question (`hidden`), marks the answer `aided`,
  and its button shows only where it can be used, so a scroll is never spent for nothing.
- Nemesis: unchanged in the map; the rematch draws its share in the new format; a win clears it.
- Task items can be switched off on the boss intro, on the mock exam start and in Settings
  (`features.legends.taskItems`, default on, read when a fight is PLANNED, never mid-fight). Off = the full
  question count with choice questions.
- A lost boss names the 1 to 3 most missed terms with lesson links and offers "Review these, then try again" before
  "Fight again".

#### D4.7 The simulation that guards the numbers
`courseFight.test.js` runs 20,000 fights per case with `strike` itself and the profile: region boss at p = 0.65
wins 50 to 65% per attempt and at least 88% within 3; at 0.75 between 78 and 90%; at 0.40 at most 8%. Raid and
final raid at 0.65 win 42 to 58%, at 0.75 at most 92%. Legendary at 0.85 wins 55 to 72%. Cases: plain; with one free
question; with a Shield; with the Weak spots life; with 1 and 2 task items. A report changes no case (it never
turns a loss into a win, D2.6), and a test asserts that. `COURSE=1` prints the table. Suites to rerun unchanged:
`fight`, `refund`, `profiles`, `balance`, `tuning`, `furycap`, `siege`.

### D5. Live generation (Step 1d, the optional extra, default off)
Files: `exam/examGen.js` (pure: prompts, parsers), `exam/examples.js` (our own few-shot examples), `exam/examLive.js`
(the calls, through `ctx.ai.call`). It uses `exam/examChecks.js` as the build does.

#### D5.1 When and how much
Only for cards of objectives that have not shipped, only under `gaps`, in batches of 6 cards per call, 2
questions per card. New AI jobs in `src/config/aiJobs.js`: `legends.exam` (role `study`) and `legends.examCheck`
(role `qcheck`), with `aiJob_*` keys in four locales and a task in `modelPlan.js`. A boss of 15 with no bank costs
about 3 writing calls and 3 to 6 check calls.

#### D5.2 The prompt (outline)
System: "You write practice questions for a certification course. Reply with JSON only: {"questions": [<the D2.1
shape without id, slot, rev, cardSig>]}." Then, in order:
1. The format rules of style guide sections 2 and 3, as rules (never as examples from any source).
2. `TEACHING_STYLE_RULE`, so the prompt joins `teachingStyle.test.js`.
3. THE MATERIAL: each card's front and full back; then the study guide sections for the objective when the mode has
   them, from NEW generic `ctx.subject.knowledgeFor(task, cap, cacheKey)` (a thin wrapper of App's
   `getKnowledgeContext`).
4. "The right answer and every why line must be supported by this material. If the material does not settle which
   option is best, do not write that question."
5. THE OPTION FAMILY: the fronts of the same objective's cards, marked with the C16 rule for level 1.
6. `detail` copied from the stem; one why line per option; `partly`, `runner` and `edge` as C7 says; invented
   organizations; documentation addresses only.
7. Two examples from `exam/examples.js`, on pottery and baking. A test fails if an example shares a card front or an
   acronym with any shipped course.
8. The stems this card was already asked with.

#### D5.3 The truth check a live question is held to (stated, and weaker than the bank's)
1. C1 to C17, C22 and C23 by code.
2. A BLIND SOLVE with the `qcheck` model: it gets the material and the question WITHOUT the key and returns
   `{ "i": 0, "picks": [2], "also": [], "detail": "...", "fact": true }`. Pass = `picks` equals the key, `also` is
   empty, `detail` names the same deciding detail, `fact` is true (nothing in the stem contradicts the material).
3. A question with `word` BEST or MOST and any `partly` option needs TWO separate blind solves that both pick the
   key for the same detail, as the bank does. Otherwise it is dropped.
4. A failed question is rewritten ONCE naming the reason, checked again, then dropped.
No primary-source fact check runs on a live question (the bank's pass 4). Therefore: live writing is off by
default; every live question shows "Written by AI just now"; an exam or set that contained live questions is
labelled so in the history and trend; and Step 1d reports its measured error rate (D11.5) before `gaps` is offered
as a default to the owner.

#### D5.4 Failure handling
- No key, a signed-out plan or no credit: no call is made; D3.5's classic path applies; the screen says how to add
  a key. No heart, XP or attempt is lost, and there is never a blank question.
- A cut-off reply: `parseAiJson` salvages the complete questions; only the cards still missing are asked once more.
- The check failed or timed out: one retry. Still no verdict: those questions are NOT shown and NOT saved.
- Total failure: an error screen with Retry and "Back to the map" (today's `lg_errQuiz`); no attempt is recorded.
- A result is discarded if the mode changed or the data folder is switching (`modeId` pinned, `once` keyed).

#### D5.5 Where live questions are kept
`features/legends/xq-live-<mode>-<obj with a hyphen>.json`: `{ "v": 1, "cards": { "<item>": { "a": { ...question,
"chk": 1 } } } }`, slots `a` to `f` (at most 6 per card, oldest replaced). Written once, reused with no AI call.
`chk` = `EXAM_CHECK_VERSION`; an older `chk` is checked again before reuse. Retired when the objective ships (D3.5).

### D6. Task items
#### D6.1 A new kit module, not a change to `src/pbq/engine.js`
`src/pbq/engine.js` stays as it is. Its compiled shape (one `assign` list aligned with the left items) cannot hold
unused chips, a zone with two slots, two platform columns or a rule table, and it carries Study's authoring
prompts, rating and saved PBQs, with its tests and App.jsx wiring. NEW `src/features/kit/tasks/` holds one general
"chips into slots" model for kinds 1 to 6 and a firewall model for 7 and 8. It imports the engine's exported pure
helpers `itemKey` and `norm`; the engine's shuffle is not exported, so `taskEngine.js` has its own four-line one.
`fromPbq(pbq)` adapts a compiled Study PBQ to the new board so Study can adopt `TaskItem.jsx` later. Study's PBQ mode
is not touched in this plan.

#### D6.2 Data shapes
Kinds 1 to 6, one shape (`kind`: `match`, `place`, `sort`, `pairs`, `platform`, `order`):

```json
{ "id": "t-9-2.02", "obj": "9.2", "kind": "match", "title": "Match each bread fault to its cause",
  "scenario": "A baker lists four faults seen this week.",
  "chips": [ { "id": "c1", "t": "Underproofed", "item": "i9-2-0a1b2c3d" }, { "id": "c2", "t": "Oven too cool" },
             { "id": "c3", "t": "Too much flour" }, { "id": "c4", "t": "Overproofed" }, { "id": "c5", "t": "Old yeast" },
             { "id": "c6", "t": "Too much salt" } ],
  "rows":  [ { "id": "r1", "t": "The loaf tears open along one side", "slots": 1 },
             { "id": "r2", "t": "The loaf collapses when scored", "slots": 1 },
             { "id": "r3", "t": "The crust is pale after the full time", "slots": 1 },
             { "id": "r4", "t": "The dough never rises", "slots": 1 } ],
  "use": "once", "all": false,
  "key":  { "r1": ["c1"], "r2": ["c4"], "r3": ["c2"], "r4": ["c5"] },
  "fits": { "r1": ["c1"], "r2": ["c4"], "r3": ["c2"], "r4": ["c5"] },
  "why":  { "r1": "A tear means the dough still had rise left when it met the heat.", "r2": "...", "r3": "...", "r4": "..." } }
```

| Kind | chips | rows | `use` | `all` | Sizes |
|---|---|---|---|---|---|
| 1 `match` | terms | descriptions, 1 slot | `once` or `reuse` | false ("not all will be used") | 6 to 8 chips, 4 to 6 rows |
| 2 `place` | controls | zones, 1 to 2 slots, `img` | `once` | true | 3 to 4 zones |
| 3 `sort` | categories | statements, 1 slot | `reuse` | false | 3 to 4 chips, 5 to 10 rows |
| 4 `pairs` | terms | descriptions, 1 slot | `once` | true | 4 and 4 |
| 5 `platform` | features | 2 columns, N slots | `once` | false (extras fit neither) | 2 rows |
| 6 `order` | steps | positions 1 to n, 1 slot | `once` | true | 5 to 7 |

Kinds 7 and 8 (`kit/tasks/firewall.js`):

```json
{ "id": "t-9-2.f01", "obj": "9.2", "kind": "flows",
  "net": { "zones": [ { "id": "out", "name": "Internet" }, { "id": "dmz", "name": "DMZ" }, { "id": "in", "name": "Office" } ],
           "hosts": [ { "id": "h1", "name": "Web server", "zone": "dmz", "ip": "203.0.113.10" },
                      { "id": "h2", "name": "Mail server", "zone": "dmz", "ip": "203.0.113.25" },
                      { "id": "h3", "name": "Admin PC", "zone": "in", "ip": "192.0.2.20" } ] },
  "rules": [ { "src": "any", "dst": "h1", "proto": "tcp", "port": 443, "act": "allow" },
             { "src": "h3", "dst": "h1", "proto": "tcp", "port": 22, "act": "allow" },
             { "src": "any", "dst": "h2", "proto": "tcp", "port": 25, "act": "allow" } ],
  "flows": [ { "id": "f1", "src": "out", "dst": "h1", "proto": "tcp", "port": 443 },
             { "id": "f2", "src": "out", "dst": "h1", "proto": "tcp", "port": 22 } ],
  "seed": 48213 }
```

A `flows` item stores no key: `evalFlow(rules, flow)` (first match wins, an implied "deny all" last, written out as
a text row) IS the key, so it can never be wrong. A `rules` item (kind 7) stores `reqs`: `[{ "t": "<requirement in
plain words>", "must": [flow, ...], "mustNot": [flow, ...] }]` and `guards` (flows that must stay blocked).

#### D6.3 Grading by code, and the one-solution check
- Kinds 1 to 6: `gradeTask(task, board)` scores every slot on its own (a row with 2 slots is compared as a set):
  `{ rows: [{ id, right, chosen, key, why }], right, total, fraction }`. `sort` also returns the chance-corrected
  fraction.
- `countSolutions(task)` (brute force over at most 8 chips): the number of complete boards that respect `use`, `all`
  and every row's `fits`. It must be exactly 1 and equal `key`. `fits` is what the author AND the blind solver list
  per row ("every chip that would be right for this row on its own"), so two interchangeable steps, or a chip that
  fits two rows of a `once` item, show up as 2 or more solutions and the item is rejected.
- Every key chip of kinds 1 to 6 names a course card (`item`) or is a term of the acronym list.
- Kind 8 `flows`: per flow right or wrong against `evalFlow`. `buildFlowsTask(seed, objective)` builds the network,
  the rules and 5 to 7 flows by code and keeps only sets with at least 2 allowed, 2 blocked, 1 caught by the implied
  deny and 1 where rule order decides. No model call, endless variety, works offline.
- Kind 7 `rules`: the learner's table is run through `evalFlow`. A requirement is met when all its `must` flows are
  allowed and all its `mustNot` flows blocked; a broken guard marks the rule that opened it as "too broad". So rule
  order only matters when a requirement needs it, protocol case cannot matter (a select), and no return rule is
  needed (only the first packet of a flow is judged). The stored key rule set must meet every requirement and
  guard, and removing any key rule must break one. Only the requirement wording comes from an agent at build time.

The port table (`PORTS` in `firewall.js`; public well-known assignments, the only ports an item may use; each row
is checked against the IANA registry before Step 2 ships):

| Service | Protocol | Port | Service | Protocol | Port |
|---|---|---|---|---|---|
| FTP control | tcp | 21 | LDAP | tcp | 389 |
| SSH, SFTP | tcp | 22 | HTTPS | tcp | 443 |
| Telnet | tcp | 23 | SMB | tcp | 445 |
| SMTP | tcp | 25 | Syslog | udp | 514 |
| DNS | udp and tcp | 53 | SMTP submission | tcp | 587 |
| DHCP | udp | 67, 68 | LDAPS | tcp | 636 |
| TFTP | udp | 69 | IMAPS | tcp | 993 |
| HTTP | tcp | 80 | POP3S | tcp | 995 |
| Kerberos | tcp and udp | 88 | SQL Server | tcp | 1433 |
| POP3 | tcp | 110 | RADIUS | udp | 1812 |
| NTP | udp | 123 | MySQL | tcp | 3306 |
| IMAP | tcp | 143 | RDP | tcp | 3389 |
| SNMP | udp | 161 | SIP | tcp and udp | 5060 |

`firewall.test.js` fails when an item uses a port outside the table or an address outside the documentation ranges.

#### D6.4 Three ways to answer, one board (`TaskItem.jsx`)
State is a pure reducer `boardReducer(board, action)` in `taskEngine.js`: `hold(chip)`, `cancel`, `place(chip, slot)`,
`clear(slot)`, `move(fromSlot, toSlot)`, `swap`, `up(slot)`, `down(slot)`. All three ways dispatch the same actions
and all are always there (no mode to switch on).
- SLOT ANATOMY: a slot is a BUTTON (the tap target and the drop target; it shows the placed chip) with a separate
  select trigger beside it (a native `<select>` drawn as a 44 px "choose" control). Both are always present, so a
  tap on the slot never opens the picker, and the select serves keyboards and mobile screen readers.
- SIZES are real pixels: a control of 44 real px is `44 / getZoom()` layout px (the body zoom). At 200% zoom on a
  360 px phone (180 layout px wide) only ONE bar is pinned: the boss arena stops being sticky (its existing pin
  mode) and the "Placing" line is drawn inside the sticky answer bar, never as a third bar. The sticky answer bar
  carries `data-composer`, so the toast column rises above it (`toastClearance.js`).
1. DRAG (mouse): pointer events with `pointerType === 'mouse'` only. Never the only way.
2. TAP, TAP: tap a chip to hold it. The answer bar shows "Placing: <chip>" and what is left; free slots show a
   dashed outline. Tap a slot to place. Tap the held chip or empty space to cancel. Scrolling never places (a tap
   that moved more than 10 px is ignored). A filled slot tapped with a chip held swaps, the displaced chip back in
   the pool. A filled slot tapped with nothing held offers Clear and Move.
3. SELECT: each slot's select is named by its row ("Row 3, <description>: choose a term", "Step 4 of 6", "Lobby,
   slot 2 of 2") and has an empty "Clear" choice. In a `once` item a chip used elsewhere is listed as "<chip> (used
   in row 2)"; choosing it moves it and announces "moved from row 2 to row 4". Delete or Backspace on a slot clears
   it. `order` adds "Move up" and "Move down" buttons per placed step, announcing "<step>, now 3 of 6".
- A text line always says what is left and the rule: "3 of 7 terms left. Not all will be used."
- Submit with empty slots asks once ("2 slots are empty. Submit anyway?"); focus returns to the first empty slot.
- After grading: the score first ("4 of 5 correct"), then each row with a mark and a word, the learner's choice, the
  correct answer under a wrong row and its one-line why, then the objective and lesson link. Partly right is worded
  as progress ("4 of 5. One to fix.").
- Kind 8 on a phone: each given rule is a stacked card with labels; each flow has two buttons, Allowed and Blocked,
  44 px tall and 12 px apart. Kind 7: each rule is a stacked card of labelled native selects and a port field
  (`inputMode="numeric"`, digits only, 1 to 65535, the error in words beside it). When the port field takes focus it
  is scrolled to the middle of the visual viewport once the on-screen keyboard has opened (`visualViewport` resize),
  with its label; the scroll position from before the focus is restored when the keyboard closes. "Show network"
  opens the network as a layer and returns to the same rule. The network is always also a text list.
- The how-to: before the first item of each kind a short card (place, move, clear, submit; drag or tap, tap), stored
  in `xq-state-<mode>.howto`, reopenable from a "?" button on every task item.

#### D6.5 Where they appear
- Task practice: a card on each island page (`CareerMap.jsx`), listing that island's task items by kind with the
  best score. Nothing at stake. Before the first region boss the Continue card points to it once.
- Fights: 1 item in a region boss, 2 in a raid or the final raid, after question 2 and near the middle, only kinds
  met in Task practice or one new kind (free, D4.5), only objectives of that fight, only with the switch on. A region
  boss task uses chips whose `item` is in that region's or an earlier lesson.
- The mock exam: about 5 at the start (D7.2).
- A kind that cannot be shown well at the current width (kind 2 or 7 below 360 real px) is not offered there; the
  mock exam replaces it with a choice question and says "1 task item was left out on this screen".
- Sources: bank task files per objective (`t-<obj>.json`, the same stamps, the blind solve as `fits`). Kind 8 is
  also built at run time by code. Live AI authoring of kinds 1, 3, 4 and 6 follows the live setting (default off).

### D7. The mock exam and the short sets (Step 3)
Files: `exam/mockExam.js` (pure: compose, score, breakdown, next steps), `exam/examClock.js` (pure),
`exam/ExamStart.jsx`, `ExamRun.jsx`, `ExamResult.jsx`, `ExamReview.jsx`, `ExamHistory.jsx`. Opened from an "Exam
practice" card in the course map's header (one tap to the card, one to Start; no island needs to be cleared).
`LegendsScreen` gets a view `exam` with `useNavEntry('legends.exam', ...)`.

#### D7.1 The start screen (nothing starts before Confirm)
It states, from real values: the question count and time of THIS practice set (never that they match the real
exam); the domain split (domain, "weight in the public exam objectives", questions); the task item count and
switch; the time choice (standard, 1.5x, 2x, no timer; remembered per device, `ebiki-exam-time`); the pause rule
("The clock runs only while a question is on screen. It pauses when you leave or when the app is loading.");
"Resumes in this window on this computer only"; "A mock exam changes nothing on your map and records no reviews in
your deck"; where the questions come from ("From the built-in question bank: no AI, ready at once", or "37
questions must be written with your AI key: about 14 calls, about 2 minutes"); and the honesty line (D10). A
learner with under 20% of the course's lessons done sees a warning and "Practice an island instead" first.

The exam is ASSEMBLED WHOLE before it starts (R30): a progress state within 1 second, a count ("Preparing 37 of
90"), the clock stopped, and after 30 seconds without progress a Retry and a way out. If 90 items cannot be
assembled it says which domains are missing, offers the largest set it can make (labelled a short set) and records
nothing. P41's "the first question is answerable before all 90 are ready" is declined (conflict 14).

#### D7.2 Composition (`composeExam`)
- Size 90: 5 task items + 85 choice questions; with tasks off, 90 choice questions. Domain counts by the largest
  remainder method on the package's `weight` values, which are the weights published in the public exam objectives
  (12, 22, 18, 28, 20): 11, 20, 16, 25, 18. A task item counts toward its domain.
  Weights checked 2026-12-14 by an independent pass against CompTIA's own page comparing SY0-601 and SY0-701
  (comptia.org, blog "CompTIA Security+ 601 vs 701"), one independent non-sponsored breakdown, and the course's
  outline; all three agree. CompTIA's current Security+ page now recommends the next version and gives SY0-701's
  English retirement as 2027-06-11: a new exam version means new weights in a new course package. Counts live in
  `exam/examCounts.js` (`largestRemainder`, tie-break: larger remainder, then larger weight, then earlier index;
  `objectiveShares`: at least 1 per objective with cards when the count allows, never above its card count). Inside a domain, objectives get
  shares by their card counts, every objective at least 1 when the count allows. The result shows the real counts.
- Kind targets over the choice questions: about 15% definition, 10% artifact, 8% select-N, the rest scenarios;
  negative stems at most 4. One question per card. Task items come first, then the rest in random order.
- No slot an earlier attempt of this learner used (`xq-exams` keeps each attempt's qids) while an unused slot
  exists; the pick state is updated at start.
- `revealsAnother` as in D4.3 (a): stems, bullets, artifacts and option texts only; a clash replaces the later
  question. C13's `stemKey` also runs across the 90.
- `balancedOrder` deals the letters; a test checks one composed exam for letter spread and the longest-option share.
- Short sets: 20 or 30 questions, the same weighting, one minute per question, labelled "Short set" everywhere and
  kept out of the full-exam trend. Focused sets: one domain; the weakest objectives over all attempts (a retest);
  task items only (kind selectable, untimed by default).

#### D7.3 The runner (`ExamRun.jsx`)
- One bar, one row, at most 56 real px: time left (hideable; "Timer hidden" announced), "Question 37 of 90", Flag (a
  toggle button), Grid. A quiet "behind pace" text appears in the bar, never a pop-up.
- Nothing game-like and no feedback: no verdict, explanation, hint, Learn it, hearts, taunt, animation or Help answer
  until the exam is submitted. Help gets a `quiz` entry that says a timed exam is running (the existing `secret`
  redaction applies).
- Free movement: Previous, Skip and Next at the bottom; any answer can be changed until Submit; "Clear answer"
  returns a question to unanswered (a native radio cannot be unchecked). Picking by key or tap never moves on.
- KEYS (no collisions): digits 1 to 7 and letters A to G pick or toggle an option, and nothing else. Shift + 1 to
  7 strikes option n in or out (`strikeIndex`). Flag, Grid, Previous, Next, Skip and Clear answer are buttons with no
  letter shortcut. Arrow keys inside the radio group move and select, as native radios do; striking never needs
  focus on an option.
- Strike-out: a separate labelled toggle at the right of each option ("Strike out B"), 44 real px, its own Tab
  stop. A struck option shows a line through and the words "struck out", can still be chosen, and is saved.
- Select-N shows "1 of 2 chosen" and counts as answered only with exactly N chosen.
- The grid: all numbers in a vertical-scrolling grid of 40 px cells, each with a mark for answered, unanswered,
  flagged and current (shape and text, not color alone), a text summary with counts, and filter buttons
  ("Unanswered (12)", "Flagged (3)"). One Tab stop, arrow keys move, Enter opens; Back returns to the same cell.
  It is a layer (`useNavLayer`).
- Submit asks once and names the counts ("12 unanswered, 3 flagged"). Leaving (the exit button, Back, Esc, a mode
  switch) asks once: "Your answers are saved in this window. You can resume later, or end the exam now."
- A connection-down note sits in flow above the bar; every answer is already stored locally and grading is by code.

#### D7.4 The clock (`examClock.js`, pure; the caller passes `now`)
`{ budgetMs, usedMs, runningSince, pauses, awayMs }`. Time is added only from `performance.now()` deltas while the
question view is mounted, the page is visible and nothing is loading (`tick(clock, now)`); the wall clock is never
used for the budget, so changing the system clock neither adds nor removes time. It stops on `platform.onPageHide`,
on a hidden tab, while a file loads and in any "could not load" state. `usedMs` is saved with every answer and
every 5 seconds; after a crash at most 5 seconds are lost, in the learner's favor. Warnings at half time and at 30,
10, 5 and 1 minute: visible text in the bar plus a polite announcement, never a focus change; "Time left" on demand
from a named button. At zero: "Time is up" is announced, what was answered is graded, unanswered questions are
counted as wrong and listed as unanswered, focus lands on the result heading. An exam never submits while hidden.
The result states the time mode and how often and how long it was paused.

#### D7.5 Resume (and why it cannot cross data folders)
The running attempt is saved in THIS WINDOW's storage only (`platform.kv`; the app window, a browser tab and the
overlay each have their own, so the start screen says "this window"). Key `ebiki-exam-run-<mode>`, written on every
answer, flag, strike and move and flushed on page hide: `{ v, id, course, modeId, mapCreatedAt, kind, opts, items:
[the full questions and tasks in order, with their option orders], answers, struck, flags, at, clock }`. Full
questions are stored (about 120 KB), so a resume needs no network, bank file or AI call, and a bank update cannot
change a running exam. If the write fails the start screen says the exam cannot be resumed after closing.
- A run is offered for Resume, and a pending result is written, ONLY when the open map's `career.id` and `createdAt`
  equal the run's `course` and `mapCreatedAt`. After a data folder switch (the page reloads) a mode with the same id
  in the other folder does not match: the run is kept untouched and the screen says "An unfinished exam from
  another data folder is waiting. Switch back to that folder to resume it, or discard it."
- On a match: "Resume (37 of 90 answered, 51 minutes left)" or "Discard". An unfinished run is never in the history.
- Rotation, backgrounding and a reload restore the same question, picks, strikes, board and scroll position from
  this record. One sitting cannot be finished twice: the result is saved under the run's id (D7.8).

#### D7.6 The result (`ExamResult.jsx`)
One phone screen without scrolling: the score ("68 of 90, 76%"), time used and mode, and three separate counts:
wrong, unanswered at time up, flagged. Then, scrolling:
- Per domain, weakest first, a stacked list (no chart): "Domain 4, Security Operations (weight in the public exam
  objectives: 28%): 18 of 25, 72%". A domain opens to its objectives: number, title, asked, right. An objective with
  fewer than 3 questions says "too few questions to judge" and shows no percentage.
- Task items on their own line: rows right of rows, per item.
- "Acronyms behind your misses": the acronyms in the options of missed questions, each with its tier and a link.
- Plain words tied to the number, from the app's own three bands (under 60%, 60 to 79%, 80% and over), always
  followed by "This is a practice estimate from Ebiki's own questions. It does not predict a real exam score." No
  pass line, no scaled score, never "you will pass" or "you are ready".
- At most three next steps, each a working link, from `nextSteps(result, map)`: the weakest objective's first
  unfinished lesson; "Retest your weak objectives" (fresh questions; its result shows per objective whether it
  improved); the core acronym set behind the most misses.
- "Add the cards behind your misses to your deck (14 cards)": one action that states the count first, through
  `addItemsToDeck`, which already links cards that exist.

#### D7.7 Review (`ExamReview.jsx`)
Every question with the learner's answer, the right answer and the full explanation block (D2.5); filters: missed,
flagged, unanswered, one domain. From a question: the lesson link (a layer; Back returns to the same question),
Learn it, Add to deck, Report (D2.6: the score is recomputed at once).

#### D7.8 History, trend, rewards, and what an exam does not touch
- `xq-exams-<mode>.json`: `{ "v": 1, "attempts": { "<id>": { kind, at, timeMode, usedMs, pauses, total, right,
  unanswered, flagged, reported, live, byDomain: { "1.0": { asked, right } }, byObj: { "1.1": { asked, right } },
  tasks: { rows, right }, qids: ["..."] } } }`: an object keyed by attempt id (`<time in base 36>-<4 random
  characters>`), so two computers that each finish an exam merge to both attempts, each once. `live` = how many of
  its questions were AI-written; the history and the trend label such an attempt. Details for review are in
  `xq-exam-<mode>-<id>.json` (the newest 10 kept). `saveAttempt` re-reads before writing and is idempotent by id.
  If the save fails (share down, folder switching) the finished result stays in `platform.kv` as pending under the
  rule of D7.5, the learner is told, and it is written on the next open of the matching map.
- History screen: date, kind, score, time, per domain; a per-domain trend against the previous full exam as text
  ("Domain 2: 70%, up 8"). Short and focused sets are listed and labelled, and are not in the full-exam trend.
- A mock exam or set changes no star, unlock, boss win or item tally, and records no review in the learner's deck.
- Reward: `PRACTICE_DONE` with source `legends-mock`. The game feature gets a rule for it (features do not import
  each other, so it is a new case in `game/engine.js`: flat XP whatever the score or time, once a day, with its
  label). An older game engine on another computer pays its generic practice XP each time; that is accepted.

#### D7.9 Journey gaps found before the build (2026-12-14)
Two fresh agents who had read only this plan, no code, walked D7 from three angles: phone and touch (G-P),
keyboard, screen reader, low vision and extra time (G-K), and a returning learner with saved data (G-R). Each gap
below is now part of D7 and wins over earlier D7 text where they differ. The ExamRun journey walk checks every line.

**Not every domain has questions yet (oversight's rule, 2026-12-14).** A full mock exam is offered only when
`composeExam` for 90 returns `short === 0`. Until then the start screen lists every domain BEFORE Confirm, as plain
text ("Domain 3: not ready yet, 0 questions"), never only greyed out (G-K8, G-P2), and offers only a practice set
over the ready domains, kind `partial`, which stores its ready domains. Its per-domain numbers count in that
domain's trend only; it is never in the full-exam trend. The first time the full exam becomes available, one quiet
notice says so (G-R5). This replaces D7.1's "offers the largest set it can make".

Phone and touch:
- G-P1: the bar keeps time, "Question N of M" and Grid; Flag, Time left, Pause, Exit and help fold into a "More"
  button in that order when the row does not fit (360 px or 200% zoom). "Behind pace" stays as text under the bar.
- G-P3: the strike toggle sits at least 8 px from its option with a divider between them.
- G-P4: each tap, strike and flag saves only the changed answer state and the clock; the full run record (with
  the questions) is written at start and on page hide.
- G-P5: when time runs out, every open layer and dialog closes first (grid, Submit confirm, a held task chip is
  dropped), then grading runs.
- G-P6: "Submit exam" lives in the grid layer and in More, never where Next sits; Next on the last question opens
  the grid.

Keyboard, screen reader, low vision, extra time:
- G-K1: shortcuts match the physical key (`e.code`), so layouts that need Shift for digits still pick with 1 to 7
  and strike with Shift.
- G-K2: arriving on a question announces its state with its number ("Question 14 of 90, flagged, answered B, C
  struck out").
- G-K3: grid cells name task progress ("2 of 5 slots filled"); Home and End jump to the first and last cell; Up and
  Down announce "row of N" because the column count changes with zoom.
- G-K4: a named Pause button. The clock pauses while Pause is on and keeps running while the grid is open.
- G-K5: the time choice (standard, 1.5x, 2x, no timer) applies to every set; with no timer there is no pace text
  and no half-time warning.
- G-K6: the per-domain result is a real table with headers that stacks visually on a phone (one row per domain,
  each cell keeping its header as a label).
- G-K7: under `forced-colors` the chosen, struck, flagged and current marks keep visible borders or glyphs; a
  screenshot test in forced colors.

Returning learner with saved data:
- G-R1, G-R2: each window writes a small marker to the shared store (id, course, count answered, where it waits,
  no answers), so every window names an unfinished exam or a pending result in another window ("An unfinished exam
  is waiting in the browser tab"). A pending result is written from whichever window holds it, the next time that
  window opens the matching map.
- G-R3: an unfinished run shows its start date. After 14 days it is offered as "Discard or finish (started 16 days
  ago)", never silently. Discard frees the slots it marked used.
- G-R4: `xq-exam-<mode>-<id>.json` stores each question as asked. A question since pulled shows "retired since";
  a reworded one shows the asked text. A past score changes only through Report, and the trend notes that it did.
  An attempt past the newest 10 says "details no longer kept".
- G-R6: on a shared folder the pick state merges by union, and pruning past the newest 10 runs after that merge and
  removes only files this computer wrote.
- G-R7: a run whose `v` this build does not know is kept untouched: "Update Ebiki to resume this exam", plus
  Discard.
- G-R8: runs and history are keyed by course id plus `mapCreatedAt`, not by mode, so moving the course to another
  mode (`moveCourse`) keeps them.
- G-R9: each mismatch says its own cause (another data folder; the course was started over; the course is parked).
  Exam history survives Start over and parking.
- G-R10: a run write that fails mid-exam shows a quiet in-flow note: "This exam can no longer be resumed if you
  close it."

#### D7.10 Build order after the first screen (2026-12-14)
The first screen shipped in 1.85.0 (start, run, grid, result). What its journey walk and judge left open, in the
order it gets built (most useful to a learner first):
1. Review (D7.7): every question with the learner's answer, the right answer and the explanation block; filters
   missed, unanswered, flagged, one domain. Pure parts: `examReview.js` (entries, filters, counts).
2. Per-objective breakdown inside each domain on the result (D7.6): a domain opens to its objectives; under 3
   questions says "too few questions to judge". Pure part: `examBreakdown.js`.
3. A "Time left" button for a learner who hid the timer: shows the time for a few seconds, then hides it again.
4. Result links (D7.6 `nextSteps`): the weakest objective's first unfinished lesson, the retest, the acronyms behind
   the misses, and "Add the cards behind your misses to your deck (N cards)".
5. A start-screen note when fewer than 20% of the course's lessons are done: the score will mostly measure what was
   not taught yet (never a block).
6. The other-window notice in its final words, and each mismatch with its own cause (G-R1, G-R9).
7. The bar on a phone: 56 CSS px is 76 real px at the default zoom; measure on a small phone and trim it to the
   plan's height.
8. Up and Down in the option list say the row they land on (screen readers).
9. Review, per question: the lesson link (a layer; Back returns to the same question), Learn it, Add to deck, Report
   (D7.7). The judge: "a miss is explained but leads nowhere" without them; next after this list's first two.
   Done in 1.87.0: "Open the card" opens the card the question tests (its lesson card, with Learn it, a memory hook
   and Add to deck) as a layer. Done in 1.88.0: Report (four reasons, saved per course in the data folder as
   `xq-report-<course>`; the question leaves the score at once and is not picked again while its `rev` is unchanged).
10. Acronym expansion in the review's explanation block (D2.5 item 4, `expandAcronyms` from the package's list).
11. Review on a phone: the filter header fills the first screen; shrink it so a question shows without scrolling.
    Done in 1.87.0: under 560 px the header is the title, a short Back and two dropdowns; the first question starts
    about halfway down a 390 x 844 phone screen.
Done since 1.85.0: the Submit confirm is a neutral go-ahead named "Submit answers" (the shared confirm got a `tone`
option; every other confirm is unchanged).

### D8. Saved data and migration
#### D8.1 Old saved lesson and checkpoint sets: kept, not converted, never mixed
Decision: KEEP every old `step-<hash>.json` file exactly as it is, and never read it into an exam-format quiz.
- A course step first tries the exam format (D3.5). If it can be built, the old saved set is not used. It is not
  deleted, so the older app on another computer still plays it.
- If the step is classic (D3.5), the old saved set loads and plays exactly as it did, whole, with the "Classic
  questions" label. `quizsave.test.js` gets a case with a real old-shape set (typed questions with `alt`, `ladder`,
  `checked`) proving it still opens. The one case it is not replayed: its cards' text was refreshed (D3.6).
- A quiz is all one format, always. An old boss `history` file is still read by the classic path and never
  rewritten by the new one.
- The first time a step that has an old saved set is played in the new format, a one-line note says: "This step now
  uses exam-style questions. Your progress is unchanged."
- "New questions" on a lesson: asks first when answers exist; for an exam-format quiz it only re-plans (other
  slots); it calls `clearStep` only for a classic quiz, as today. Stars and tallies are left alone.
- No bulk refresh exists and nothing runs in the background: opening the course makes no AI call and writes no file.

#### D8.2 Progress
The map file's shape does not change: no new field, node kind or version. Stars, cleared steps, unlocks, helpers,
bonus lives, nemesis lists, tallies and tiers are read and written by the same functions (`applyNodeResult`,
`tallyItems`). The only new map write is D3.6's refresh of `front` and `back`, on opening a step. Replaying a
finished lesson can raise stars and never lowers them (already `Math.max`). The mock exam and Task practice are NOT
map nodes. A `career.test.js` case snapshots a mid-course map, runs it through `shapeMap`, `syncCardText` and one
exam-format lesson result, and compares everything except that lesson's own counters and the refreshed text.

#### D8.3 New files (all under `features/legends/` in the data folder; none is read by an older build)
| Key (`<mode>` cleaned as `keyFor` does; all match the store's key rule) | Holds | Shape rule |
|---|---|---|
| `xq-state-<mode>` | `{ v, notice: { examFormat }, met: {}, hints: {}, howto: {} }` | objects only; written only on a learner action |
| `xq-pick-<mode>-d<n>` | pick state per domain (D3.4) | object keyed by card, one string each |
| `xq-live-<mode>-<n>-<n>` | saved live questions (D5.5) | object keyed by card, then slot |
| `xq-report-<mode>` | reported questions (D2.6) | object keyed by question id |
| `xq-tasks-<mode>` | Task practice bests | object keyed by task id |
| `xq-exams-<mode>` | exam summaries (D7.8) | object keyed by attempt id |
| `xq-exam-<mode>-<id>` | one attempt's detail | written once, never edited |

Every file carries `v`. A reader that meets a higher `v` treats the file as unreadable (never as empty), so it is
never written over, the rule `shapeMap` follows. Every writer: mode id pinned at task start, re-read before write,
no write after a failed read, no write while `isDataSwitching()`, serialized per key.

#### D8.4 The older app on the same folder
It never reads an `xq-*` key or the bank, so it cannot crash on them, and the feature-data store has no sweep, so it
cannot delete them. It keeps playing its own step files, which the new build never rewrites. Map progress flows
both ways because the map shape is unchanged. Two things differ between the computers and are said in the notice:
the same boss is fought by different rules (typed, 11 health and 5 hearts on the older build; choices, 10 and 6 on
the new one), and a win on either counts on both; the older build shows a card's refreshed text (D3.6) as plain
card text, which is harmless.

#### D8.5 Offline and two computers
All new files are objects keyed by stable ids, so `deepMergeJson(theirs, mine, base)` merges entry by entry: two
exam attempts become two entries; pick state and reports union; a detail file exists on one side only and is
fast-forwarded. A test feeds real shapes through `deepMergeJson` and through the join merge (no base). Bank files
are part of the app, not the data folder, so they work with the share down. The one-time notice is dismissed in
`xq-state` (shared), so it does not show again on the second computer.

#### D8.6 The one-time notice (first open of a course after the update)
A dismissable card on the course map (not a dialog), shown while `xq-state.notice.examFormat` is unset: questions
are now exam style with options; progress is kept; which domains have built-in questions today and that the others
keep today's questions until theirs arrive; that no AI is used for built-in questions, and that AI-written
exam-style questions are an optional switch that is off; boss fights now count health and hearts per answer (the
numbers), and Legendary is harder than before for typed answers; where the task item switch is; question reuse (a
Study setting) does not apply to course lessons; typed recall stays in Study for cards added to the deck, the
acronym sets are typed, and raids and practice outside the course are unchanged. Showing it writes nothing;
dismissing it writes `xq-state`.

### D9. Accessibility and phone: decisions that shape the components
- LAYOUT: one scrolling column (the screen's own scroller), no nested vertical scroll. The answer bar (Check,
  Continue, Submit, Previous, Skip, Next) is `position: sticky; bottom: 0` inside that column with
  `padding-bottom: env(safe-area-inset-bottom)` and `data-composer`: never `position: fixed` (the body zoom), so it
  sits above the phone bottom bar, the home indicator, toasts and a docked Help. Side padding at least 16 real px
  plus the safe insets. Every minimum size in this plan is in real pixels (`n / getZoom()` layout px).
- OPTION TILES: full width, at least 48 px tall, 8 px apart, text wraps without clipping, the letter stays on the
  first line; the whole tile is the label of a native input. A tap that ends a scroll (moved over 10 px) is ignored.
  Chosen = tint + check mark + thicker border. Right, wrong, struck, flagged, current: always a mark and a word.
- ARTIFACTS: a labelled block (`role="group"`, `aria-label` "Log entry", "Firewall rule", "Command output" ...,
  `tabIndex=0`) of real, selectable monospace text, at least 12 px. Each source line is its own block with a line
  number in a gutter and wraps inside the box (`overflow-wrap: anywhere`), so a wrapped line is recognisable by its
  missing number, there is NO sideways scroll anywhere, and the deciding part can never hide off screen.
- STEM: bullets are a real `<ul>`. The key word is `<strong>` with a visually hidden "(key word)" after it, so it
  survives a reader that does not voice capitals.
- BOSS HEADER ON A PHONE: the arena's existing slim pin mode; the drives measure that art, health and hearts take
  at most 35% of the height in portrait and 25% in landscape, and that the first stem line is visible at 360 x 640.
- KEYS: 1 to 7 and A to G pick (toggle for select-N), Space toggles the focused option, Enter checks or continues,
  arrows move inside the group (native). The mock exam adds only Shift + digit (strike); everything else is a
  visible named button, and a "?" button lists the keys. No key fires while focus is in an input, textarea, select
  or contenteditable, while a dialog or layer is open (`data-app-dialog`, `data-top-overlay`), during IME
  composition, or while something else holds the keys: NEW `kit/keyHold.js` (`holdKeys(id)`, `keysHeld()`), which
  the voice feature calls while it listens (the kit never imports a feature).
- FOCUS: a new question moves focus to its heading ("Question 14 of 90", `tabIndex=-1`), then the reading order is
  stem, artifact, options. After grading, focus moves to the verdict, announced once; Continue is the next Tab stop.
  A question that is replaced or still loading announces "Loading question" then "Question ready", and keys are
  ignored until it is ready. Closing a layer or dialog returns focus to the control that opened it.
- ANNOUNCEMENTS: one polite live region per runner for counts, moves, timer set points and results; `role="alert"`
  for errors, with a focusable Retry.
- ROTATION: the state of a quiz, fight, task board and exam lives in components that stay mounted when the width
  crosses `SHELL.phoneBelow` (the shell flips its own layout; the screen element is the same). A drive rotates
  mid-fight, mid-task and mid-exam and compares picks, placed chips, the held chip and typed ports.
- MOTION: nothing in the exam components animates position; under reduced motion, focus mode or Still bosses chips
  move at once and results simply appear.
- CONTRAST AND ZOOM: only tokens (`C.*`, `*Fill` under white text); new states are added to `contrast.test.js`.
  Every screen is driven at 360, 390 and 430 px portrait, 740 x 360 and 932 x 430 landscape, app zoom 100% and 200%,
  both themes, with `scrollWidth === clientWidth` asserted on the page.
- BACK: a fight, a task item and a running exam use `useNavEntry` guards that ASK (never leave silently); the
  grid, the lesson peek, "Show network" and pickers are layers, so Back closes only them.

### D10. i18n and honesty text
All UI text goes through `t()` in `src/i18n/locales/{en,es,zh,ja}.js`, no em dashes. Question text (stems, options,
explanations, task content, the acronym recall line) is course content in English; when the app language is not
English a one-time line says "Course questions are in English." New key families (prefix `lgx_`):
- `lgx_pick*` (Pick 2, both must be right, 1 of 2 chosen, choose 1 more, clear one first)
- `lgx_exp*` (the answer, close, why the others are wrong, not covered yet, where it lives, open lesson, key line,
  the question asked which one does NOT), `lgx_art_*` (artifact labels), `lgx_word*`, `lgx_spell*`
- `lgx_report*` (reasons, not counted), `lgx_classic*`, `lgx_notReady*`, `lgx_notice*`, `lgx_english`
- `lgx_set*` (Settings labels and hints for the live switch and the task switch, the reported count),
  `lgx_ai*` (Written by AI just now, the history label)
- `lgx_keys*` (the shortcut list), `lgx_load*` (Loading question, Question ready), `lgx_offline` (connection down)
- `lgx_fight*` (health and hearts intro, new kind no heart, task health line, review these then try again, the
  scroll's new text)
- `lgx_task*` (titles per kind, placing, terms left, not all used, used in row, moved, cleared, slots empty, how-to
  per kind, score, row right or wrong, left out on this screen), `lgx_fw*` (rule table headers, allowed, blocked,
  implied deny, show network, port range error)
- `lgx_exam*` (start screen lines, time modes, pause rule, bar, flag, strike out, clear answer, grid, filters,
  submit and leave dialogs, time warnings, time is up, resume, discard, other folder, pending save), `lgx_res*`
  (result, bands, estimate line, weight in the public exam objectives, too few to judge, next steps, add cards),
  `lgx_hist*`
- `nav_leaveExam`; `aiJob_legends_exam`, `aiJob_legends_examCheck` and hints; the `modelPlan.js` task name for the
  two jobs; the game feature's label for `legends-mock`
Counted strings get singular and plural keys; template families go into `src/i18n/templateKeys.test.js`.

Honesty rules, written into the keys and checked by a test that scans the four locales for banned phrases:
- Always "exam-style practice questions written by Ebiki from this course's own cards". Never "real exam
  questions", "from the exam", "official", "you will pass", "you are ready", "passing score", "like the exam", "of
  the exam", "as on the exam", or their translations.
- The app never states a fact about the real exam. Domain weights are named "weight in the public exam
  objectives"; the mock exam's size and time are its own.
- The course start, the first quiz, the mock exam start and every result carry the estimate line; the course's
  existing trademark line (`noticeKey`) stays on its screens.
- Help and Chat: a Help entry (`useHelpEntry`) and a learner-context source for a course mode state that Ebiki
  writes its own practice questions and has no real exam questions; asked for real ones, Ebi says so.

### D11. Test plan and proof plan
1. UNIT TESTS (vitest, pure modules):
   - 1a: `examQuestion` (shape, every limit, grading, select-N, mapping, `balancedOrder` over 2,000 runs, `cardSig`);
     `examChecks` (C1 to C23, a passing and a failing invented case each; the D2.1 example passes all); `bank-build`
     (a question ships only with every stamp equal to its hash; an edit after a pass drops it; `p2b` required for
     BEST and MOST; a `cardSig` mismatch fails; C16 against a tiny invented package's lesson order).
   - 1b: `bank` (never-asked first, the last-3 rule under mixed eligibility of a lesson and a boss, no reset, one
     per card, spares, reports); `courseQuiz` (composition, sort-only taught set, gates, classic fallback, never
     mixed, a one-card first lesson is a bank quiz with nothing studied); `cardSync` (text refreshed, tallies
     untouched, unfilled when the save fails); `examStore` (re-read before write, pinned mode, blocked while
     switching, higher `v` unreadable, key names accepted by the store's rule, pick state written once under a
     double mount); `acronymQuiz`; a course lesson with every AI host blocked makes ZERO calls (automated); a new
     manifest `rev` drops the file cache. An option's `item` may name a card of a LATER island (a level-2 wrong
     option such as a domain 5 term in a 1.1 question): no picker, explanation or "learn this term" link may open a
     card of an island the learner has not opened (oversight, 2026-11-17); tested with such an option.
   - 1c: `courseFight` (D4.7, `free` before the Shield and no attack after it, task mapping, a report never changes
     a win rate, a lost fight with a report is not counted); a course fight with AI hosts blocked makes zero calls.
   - 1d: `examGen` (prompt holds the rules; no course term in the examples; two solves for BEST and MOST with a
     `partly` option; parsers through `aiReplyVariants.test.js`).
   - Later steps: `taskEngine`, `firewall`, `taskBoard`, `mockExam` (weights within one, kinds, no earlier slot,
     `revealsAnother`), `examClock`, history merge, resume refused for another folder's map.
   - Always: `features.test.js`, the platform-neutral scan, `i18n-coverage`, `locales`, `contrast`, the honesty scan
     with the banned phrases of D10.
2. BUILD: `node dev/careers/build-bank.mjs security-plus-sy0-701` prints `no problems`; first on a handful of
   invented questions (the gate for the pilot to start), then on the pilot objective.
3. IN-APP DRIVES (Playwright's bundled Chromium, port 3001, muted, AI hosts stubbed, `/api/feature-data` in
   memory): the preview page (1a); a first lesson with nothing studied (definitions first, explanation, lesson
   link and back, report); a lesson with select-N and an artifact; an old-layout course with an old saved
   checkpoint set (loads, labelled, passed state kept); a course whose saved card text is older than the package;
   a region boss won and lost (hearts, attack, free question, review-then-retry, a report then a loss); a raid; no
   key and no bank (the plain screen, nothing lost); each task kind by tap and by keyboard only; rotation mid-fight
   and mid-task; the mock exam: start, flag, strike, grid, reload and resume, a hidden page (clock rule), time up,
   result, review, retest, history, a run from another folder; all at the widths, zooms and themes of D9, every
   screenshot looked at, greyscale copies for the state marks.
4. OWNER-SETUP PROOF: the owner's provider and models, a real mid-course save copied to a scratch data folder.
   Steps 1b and 1c: one lesson, one checkpoint or region boss from the pilot bank, 0 model calls (counted from
   `logs/token-usage.json`), with a before and after diff of the map file. Step 1d: at most 150 model calls in
   total: one region boss and one short set of 20 written live; recorded in the judge table: calls and tokens per
   boss attempt and per set, the wait to the first question.
5. JUDGES AND SAMPLES: an independent judge that gets ONLY the style guide rates 40 boss-level questions (pilot
   bank after 1a; plus 20 live ones in 1d) rule by rule, pass rate per rule recorded honestly. An accuracy checker
   that did not write the questions fact checks the same questions against cards and chapters; the error rate is
   recorded, for live questions separately (it decides D12.3). A 30-question sample (stems and options only) is
   written to `docs/reviews/exam-sample-<date>.jsonl` by NEW `dev/careers/sample-questions.mjs` and sent to oversight
   for the copying check; repeated after any prompt change.
6. INDEPENDENT REVIEW of the diff and screenshots against this design and the six lists, item by item, before each
   step is called done (the project's triple check).

### D12. Open questions for the owner (each with what is built until answered)
1. Fight numbers (D4.3 table): region 10 health and 6 hearts, raid 17 and 9, final raid 20 and 11, Legendary 17
   and 4, no critical hit. The final raid at 21 and 10 is the stricter choice (36% per attempt at 65%).
2. A second question of one card in a lesson, and a missed question or an attack coming back with a new stem. This
   goes against the written bank rule, so it needs an explicit yes. Until then: one question per card, the same
   question on a return, and a one-card lesson is a one-question quiz.
3. Live AI questions before a domain's bank ships. Built `off`. After Step 1d measures their error rate the owner
   can make `gaps` the default.
4. Briefing cards. 33 of the 855 cards are briefings that are never quizzed. Built: the bank covers the 822 others.
5. Size in git. About 10 MB of bank and about as much in `docs/reviews/bank-*.jsonl`. Built: both in git.
6. Mock exam time. Built: 90 minutes for 90 questions, one minute a question for short sets, the clock pausing
   whenever the exam is not on screen, no strict mode.
7. The first task batch. Oversight's scope says kinds 1, 2, 3, 6, 8; this plan builds 1, 3, 4, 6, 8 and moves kind
   2 (zone pictures) to Step 4. It changes a scope decision, so it needs oversight's OK.
8. Oversight to confirm that the "deciding detail" fragments quoted in style guide section 2 are invented, since
   this plan is in a public repository.

### Conflicts decided
1. Language hint rules against a course: a course is a general subject. No prefix hint, no choice pool, no ladder
   chip, no typed default on course questions. Other modes keep all of them.
2. B22 (spell out acronyms in lessons) against the exam format (acronyms unexpanded): spelled out on request in
   LESSONS only, marked as an aided answer; bosses and the mock exam never.
3. B24 and B25 (typed recall) against "the options replace blind typing" (scope 1): course questions are choice
   questions. "Type it first" in lessons is deferred to Step 3: a typed exact match (the key term, its acronym or
   its expansion) is right; anything else is NOT a miss, the options simply appear. The acronym sets are typed
   recall graded by code (D4.2), because no fair choice form can be built by code.
4. B32 (a first-time format costs no heart) against plain fight rules: built (D4.5), one per fight, said on screen.
5. R20 (same hearts and pass mark) against W28 and B33 (winnable at 65% when every answer is a choice): the question
   counts stay, health and hearts change (D4.3), said in the notice and on the intro.
6. The bank rule "one per card per quiz" against B20 and short lessons: the written rule wins until the owner says
   yes (open question 2).
7. R11 (one saved set, reused) against the bank's "another one next time": bank questions rotate at no cost.
8. W22 and B16 (an explanation after every answer) against E24 (no feedback in the mock exam): by surface.
9. W10 (a dispute judged, heart returned) against "works with no key" and the balance: a report is upheld by rule
   for the score, the tallies and the future, but returns no heart in a fight; a lost fight with a report is not
   counted (D2.6).
10. W37 and R30 (say the AI cost before a mock exam) against the bank (no cost): the start screen states whichever
    is true for this attempt.
11. K31 (an optional strict timer): declined. One clock rule is easier to state and to trust.
12. Scope 4's first task batch against this build order: open question 7.
13. E38 (report during the exam) against E24: Report is offered in review; during the exam the learner flags.
14. P41 ("the first question is answerable before all 90 are ready") against R30 ("an exam that cannot be assembled
    says so before the timer starts") and D7.5 (the whole exam is stored for resume): the exam is assembled whole
    first. P41's other parts are met (progress within 1 second, the clock stopped while waiting, Retry and a way out
    after 30 seconds); the streaming part is declined.
15. W16 in fights against explanations after every answer: texts shown before an answer never give another answer
    away and questions are ordered (D4.3); that an explanation teaches something a later question asks is accepted.
16. The review's finding 15 (ask acronyms in the reverse direction with same-length options): not taken. The
    expansion shown in the stem spells the initials of the right acronym whatever the options' lengths. Typed
    recall and authored same-initial options are used instead (D4.2).
17. The review's finding 7 against "state per card per step kind": one order per card with no reset is used. It is
    unambiguous, and unlike state per step kind it keeps the last-3 rule true across a lesson and a boss.

### Requirement coverage
Every id of the six lists (250), read down each pair of columns (W, E, B, R, P, K in order). "D" numbers are sections above; "S2", "S3", "S4" = ships with that step.

| Ids | Met by | Ids | Met by | Ids | Met by |
|---|---|---|---|---|---|
| W1 | D3.2 stamps and passes; D5.3 blind solve | E13, E14, E15, E16 | D7.6 (S3) | R17 | D8.1 |
| W2 | D2.1 `detail`, D2.5, D3.2 C6 | E17 | D7 intro (S3) | R18 | D8.1, D3.3 |
| W3 | D2.1 `source`, D3.2 C20, plan B4 pass 4 | E18, E19, E20, E21 | D7.1, D7.2, D7.4 (S3) | R19 | nothing of a running quiz or fight is persisted today (NodeRun keeps it in memory), so nothing can resume broken; no change |
| W4 | plan B4 pass 1; D5.3 `fact` | E22, E23, E24, E25, E26, E27 | D7.3 (S3) | R20 | D4.6, D4.3 (health and hearts change, said in D8.6; conflict 5) |
| W5 | D3.2 C2 | E28 | D7.4 (S3) | R21, R22, R23, R24 | D8.4 |
| W6, W7 | D3.2 shipping gate; D5.3, D5.4 | E29, E30 | D7.3, D2.3 (S3) | R25, R26 | D8.5, D7.8 |
| W8 | D2.1 (why travels with its option), D2.4 | E31, E32 | D7.3, D7.5 (S3) | R27, R28 | D7.5, D7.8 |
| W9 | D2.1, D2.5, D3.2 C1 | E33, E34, E35 | D7.2 (S3) | R29 | D7.5 (the run is bound to the map's `career.id` and `createdAt`; another folder's map never resumes or receives it, and the learner is told) |
| W10 | D2.6 (no heart back in a fight: conflict 9) | E36, E37 | D7.8, D7.2 (S3) | R30, R31 | D7.1, D7.8 |
| W11 | D3.2 C11 | E38 | D2.6, D7.7 (S3) | R32 | D4.6 |
| W12 | D2.4, D3.2 C12 | E39 | D7.2 test, D2.4 | R33, R34 | D8.6 |
| W13 | D3.2 C23 (article) and pass 3 line (a) (grammar, number, verb form) | E40 | D2.5 | P1, P2 | D9 layout |
| W14, W15 | D3.2 C9, C10 (artifact lines included) | E41 | D3.2 C4, C14; D4.1 (spell out is lessons only) | P3, P4 | D9 boss header, layout |
| W16 | D4.3 (fights: on-screen texts, order; explanations accepted, conflict 15); D7.2 (exam) | E42, E43 | D7.8 (S3) | P5, P6, P7, P8 | D9 option tiles, layout; D2.3 |
| W17 | D3.2 C14 | E44 | D9, D6.5 (S3) | P9, P10 | D9 artifacts (no sideways scroll exists) |
| W18 | D3.2 C16, D4.1 | B1, B2, B4 | D3.2 C16, D4.1 | P11 | D6.4 (rules as stacked cards) (S2) |
| W19 | D3.2 pass 2 added line (solved from the card text alone), C15, C16 | B3, B21 | D4.1, D2.5 ("Not covered yet") | P12, P13, P14 | D2.3, D9 |
| W20 | D2.1 `level`, D3.2 C15, D4.1 | B5 | D3.2 pass 2 added line, C15 | P15, P16 | D2.5, D9 layout |
| W21 | D3.2 C4, C8 | B6, B7 | D4.1, D3.2 C15 | P17 | D2.5 layer; D7.7 (S3) |
| W22 | D2.5 | B8 | D4.1 first-time helps | P18, P19, P20, P21, P22, P23, P24 | D6.4 (S2) |
| W23, W24, W25 | D2.3, D4.4 | B9, B10 | D2.3, D2.5 | P25 | D6.2 kinds 2 and 5, D6.5 (S4) |
| W26 | D4.4, D6.4 (S2) | B11, B12, B13 | D4.1 gates, D3.2 C5, C15; D2.5 restates a negative ask | P26, P27 | D6.4 (S2) |
| W27 | D6.3 (S2) | B14, B15 | D2.1 artifact, D2.5, D4.1 | P28, P29 | D6.4 kind 7 (S4) |
| W28 | D4.3, D4.7 | B16, B17, B18, B19 | D2.5 | P30 | D6.4 kind 7: numeric field, the field kept above the keyboard, scroll restored (S4) |
| W29 | D3.2 C13 and pass 3 line (c), D3.3, D7.2 | B20 | D4.1 (a new stem needs the owner's yes, open question 2; until then the same question returns once) | P31 | D6.4 kind 8 (S2) |
| W30 | D3.3, D3.4 | B22 | D4.1 (lessons only; conflict 2) | P32, P33, P34, P35 | D7.3 (S3) |
| W31 | D7.2 (S3) | B23 | D4.1 | P36 | D7.6 (S3) |
| W32 | D8.1 | B24, B25 | deferred to step 3 ("type it first", conflict 3): the choice format must be fixed first and the acronym aliases wired | P37 | D9 rotation (components stay mounted; drives in D11.3); D7.5 for the exam |
| W33 | D8.2 | B26, B27, B28, B29, B30 | D6.4, D6.5 (S2) | P38 | D7.5 (exam, S3); a fight keeps its state in memory through backgrounding as today, and a page the system killed restarts the fight from its intro (declined: a fight is 15 to 30 questions and costs nothing to restart) |
| W34, W35, W36 | D3.5, D5.4 | B31 | D6.5 (S2) | P39 | D7.1, D7.4 (S3) |
| W37 | D7.1 (S3) | B32 | D4.5 | P40 | D7.3, D7.5 (S3); grading is by code everywhere (D2.3, D6.3) |
| W38 | D11.4 (measured, recorded in the judge table); D3.3 (an abandoned exam is not written again) | B33 | D4.3, D4.7 | P41 | D7.1 (progress within 1 second, clock stopped, Retry and a way out); "answerable before all 90 are ready" is declined (conflict 14) |
| W39 | D7.4 (S3) | B34 | D4.6 | P42, P43 | D9 contrast and zoom, D6.4 sizes |
| W40 | D7.3, D7.5 (S3) | B35 | D10, D8.6 | P44 | D9 back |
| W41, W42, W43 | D7.4 (S3) | B36 | D4.1, D4.6 | K1, K2, K6, K7 | D9 keys, D2.3, D7.3 |
| W44 | D7.3, D9 keys (S3) | B37 | D2.6, D5.3 | K3, K4, K5 | D2.3, D9 announcements |
| W45 | D7.8 (S3) | B38 | D7.1; no timer in lessons or fights (D4.1) | K8, K9, K10, K11, K12 | D9 focus, D2.5 |
| W46 | D9 artifacts | R1, R2, R5, R6 | D8.2, D4.6 | K13, K14, K15 | D9 artifacts, stem |
| W47 | D3.2 C17, D6.3 | R3, R12 | D8.1, D3.6 (no call and no write on opening the map) | K16, K17, K18, K19, K20 | D6.4 (S2) |
| W48 | D6.4 (S2, S4) | R4 | D8.2: the update and the first open write nothing; the deck, its schedule, the knowledge base and the study settings are never written by this feature. Only learner actions write: a step (the map), a switch in Settings (config.json `features.legends.*`), "Add to deck" (the deck) | K21 | D6.4 kind 7 (S4) |
| W49 | D10 | R7, R8 | D8.6 | K22 | D6.4 kind 8, D6.2 (S2) |
| W50, W51, W52 | D10, D7.6 | R9 | D3.5, D5.4 | K23, K24 | D6.4 (S2) |
| W53, W56 | D11.5 | R10, R11 | D8.1, D3.5, D5.5 | K25, K26, K27, K28 | D9 |
| W54 | D5.2 item 7, D11.1 | R13 | declined: no bulk refresh action exists (D8.1), so nothing can be spent in bulk | K29, K30, K32 | D7.4, D7.3 (S3) |
| W55 | D10 | R14 | D5.4, D8.1 (the old set is never deleted) | K31 | D7.1, D7.4 (extended time, no timer, pause and resume); the strict mode is declined (conflict 11) |
| E1, E2, E3, E4, E5, E6, E7, E8 | D7.6 (S3) | R15 | D8.2 | K33, K34 | D7.3, D9 back (S3) |
| E9, E10, E11, E12 | D7.7, D2.5 (S3) | R16 | D8.1 |  |  |

## Phase B: the pre-made question bank (owner, 2026-11-16)

The owner: ten questions pre-made per flashcard, accurate and in this plan's format, so someone with no AI account
or no internet still gets a variety; one picked at random, and on the next encounter another not asked yet; three
passes on each so they are accurate and comfortably answerable; everything objective truth, nothing subjective; MOST
and BEST questions are allowed with partly true options, but the key must be provably the most fitting, never a
guess; and every single question is fact checked for the accuracy of its answer.

Scale: 855 items in the shipped package (121 / 162 / 136 / 264 / 172 per domain), so about 8,550 questions. Written
at development time by agents (no owner API credits, works offline). Expect several days of usage windows.

### B1. Bank format
- Per card `questions: [10]`, shipped as a per-domain file loaded on demand (measure the package size first).
- Each question: kind, stem, options, key (keys for select-N), why (one line per option), obj, source (the card
  field or chapter line that proves the answer).
- Typical mix per card: about 6 scenario, 2 definition, 1 artifact when the topic fits, 1 select-TWO.
- Task items are made per objective, not per card.

### B2. Picking
- Random without replacement per card, per learner, saved in their progress. All 10 used: reshuffle, never one of
  the last 3 asked. One quiz never holds two questions from the same card.
- Works with no key and no internet. Live AI-written questions become an optional extra when a key exists.

### B3. Objective truth rules (reviewers, and code where possible)
- Exactly one defensible answer (exactly N for select-N).
- Every wrong option fails a requirement stated in the stem, and the reviewer can name which.
- BEST / MOST only when the stem holds a detail that only the key fully meets; each partly true option's why line
  names exactly what it misses ("true in general, but the stem says X and this does not do X"). The key's edge over
  the runner-up traces to a primary source or to the card and its chapter, never to taste; no source settles it =
  the question is dropped. The explanation shows the runner-up and the one detail that made the key win.
- No "usually / often" judgment call as the deciding point.
- Answerable from the card plus its chapter, nothing outside the course.
- The deciding detail is plain enough that a learner who knows the card answers comfortably. No tricks.
- **No test-wise tells (oversight, 2026-11-26): a reader who knows NO security must not land on the key.** The three
  strong patterns, found in about a fifth of the first 1341 shipped questions and confirmed by a blind second reader
  (`docs/reviews/2026-11-26-giveaway-calibration.md`): (1) the stem rules out every wrong option (it confirms each
  other step, or names each other actor or motive away); (2) the key restates the stem, or an artifact prints the
  verdict instead of the evidence ("Status: revoked"); (3) only the key is hedged among absolute or absurd decoys.
  Also a tell: the key alone shares a distinctive word with the ask or stem, or alone differs in form, length or
  timing. NOT a tell: a stem detail only a knowing reader maps to the key (required by the line above), or a key that
  is simply the plain meaning of the term or everyday object being tested. The build's C24 warns on what code can see.

### B4. Four passes, each by an agent that did not write (or earlier review) the question
1. Accuracy: every fact against the card, the chapter and a primary source. Fix or drop, reason logged.
2. Blind solve, key hidden. A mismatch, a "two could fit" or a guess = rewritten, back to pass 1. MOST and BEST
   questions get TWO separate solvers; both must pick the key for the same deciding detail. Agreement rate recorded
   (MOST/BEST separately).
3. Clarity, objectivity and format against the style guide and B3, plus the length and position tells across the 10.
   First question for every item: could a reader who knows no security pick the key from wording or option shapes?
   If yes, it fails pass 3 (B3, "No test-wise tells"), whatever else is right.
4. Fact check of every key and every why line against a primary source (every question, not a sample).
CONTESTED (oversight, 2026-11-17; passes 1 and 4): if any reputable source (the exam objectives, NIST, a major vendor
or course text) places the concept differently from the key, the question is rewritten to an uncontested example or
dropped, logged "contested". The card saying so is not enough when the field disagrees. Also learned in the 1.1 pilot:
wrong options are real neighboring terms (never off-topic attributes), every scenario names a role, at most 2 plain
definition questions per card.
A question ships only after passing all of them unchanged in the last pass. A card under 10 survivors gets refills,
which go through every pass.

### B5. Code validator in the build
10 per card; valid keys; option count; no duplicate stem within a card or across the course; right answers spread
evenly over A to D; the right answer not systematically the longest; no dashes or HTML; the own-words overlap check
against the outline.

### B6. Pilot, then domains
- Pilot: one objective, about 10 cards and 100 questions through every pass. Report the drop rate per pass, the
  blind-solve agreement (MOST/BEST separately), the fourth-pass error rate, the agent calls it took. 30 pilot
  questions go to oversight for its copy check.
- Then domain by domain, 3 agents at most, a commit after each domain, a resume point so a usage-limit cut loses
  nothing.
- After the pilot and after each domain: `docs/reviews/bank-<domain>.jsonl`, one line per question (id, obj, stem,
  options, key, why, source), committed, and oversight told. Oversight fact-checks every question with its own
  agents and sends back what is wrong or arguable; those are pulled from the shipped bank until fixed and re-passed.
- Nothing in a domain ships to learners until both checks are clean for it.

Order: the exam-format design first (the bank uses its format), then the pilot, then the domains.

## Judge table
(after the build)

---

## The style guide (from oversight, copied whole)


Written by oversight on 2026-11-16 from the owner's reference practice exams (about 270 questions with answers).
This is an abstract description of the format. It holds NO question, option, log or explanation from the reference.
Never copy one, never paraphrase one, never put the reference text into a prompt, a test or git (owner's rule).

## 1. The mix
- A full exam: about 90 items. About 5 are task items (see 4), the rest multiple choice.
- Domain weights follow the public objectives: 1 = 12%, 2 = 22%, 3 = 18%, 4 = 28%, 5 = 20%.
- Multiple choice breaks down roughly like this:
  - about 70% short work scenarios (2 to 4 sentences) ending in a question;
  - about 15% direct definition questions in one sentence ("Which of these describes ...?");
  - about 10% questions built on a short artifact: a log line, a firewall or IPS entry, an error message, a config
    listing, command output, a URL or an input string;
  - about 8% "Select TWO" or "Select THREE", with 5 to 7 options.

## 2. The question stem
- **A person with a job and a situation.** A role (security administrator, system administrator, network team,
  help desk, a user in some department, a business manager), an organization type (bank, factory, hospital, city,
  shipping firm, insurer, retailer) and what happened or what is required.
- **One or two deciding details.** The stem carries the clue that separates the answer from its close neighbors:
  "the badge reader must keep working during a network outage", "only the payroll team may open it", "the vendor will
  not release another update". Difficulty comes from telling neighbors apart, never from tricks or trivia.
  (Replaced 2026-11-16: the earlier examples here were paraphrased from the reference and must never be used as
  question content; the copy check treats them as forbidden near-matches.)
- **Requirement lists.** Some stems give 3 or 4 bullet requirements; one tool or control meets all of them, or the
  learner picks the N options that meet them.
- **The closing question uses fixed exam phrases**, with the key word in capitals:
  "Which of the following would BEST describe ...?", "... BEST way to ...?", "... MOST likely ...?",
  "What should the technician do NEXT?", "Which of the following should be configured ...?", "(Select TWO)".
- **Tone:** neutral and corporate, American spelling, no jokes, no game words, no second person ("you") in the
  stem. Characters are roles, rarely a first name.
- **Never** "all of the above", "none of the above", negative stems ("which is NOT") are rare (under 5%).

## 3. The options
- 4 options (A to D) for single answers; 5 to 7 for select-N and for "which control type" lists.
- **Same family.** All options come from one group of real objective terms: four incident response phases, four
  threat actors, four email protections, four agreement types, four recovery metrics. Each wrong option is a real
  term a half-prepared learner would pick, and is wrong for a reason the stem gives.
- **Short and parallel.** Mostly an acronym or 1 to 3 words; action options are short verb phrases with the same
  grammar. The right answer is not the longest, not the most specific, and its letter is spread evenly.
- **Acronyms are not expanded in the options.** The explanation expands them. The learner must know them (this is
  why the acronym section matters).
- **"BEST" questions** may have more than one partly true option; the explanation says why the chosen one is better
  for this exact scenario.
- **The wording never gives the key away** (added 2026-11-26; B3 "No test-wise tells"). A reader who knows no security
  must not land on the key: the stem does not tick off every other option, the key does not reword the stem, an
  artifact shows evidence rather than the verdict, the decoys are plausible good practice or real neighboring terms
  (never absolutes or absurd beside a hedged key), and the key matches the others in form, length, hedging and time
  frame.

## 4. Task items (performance style), for bosses and the mock exam
Kinds seen (build only the ones the app can show well; the rest go to a later step):
- match each description to a term from a pool (some terms unused, or each used once);
- put steps in order (for example incident response phases);
- sort statements into categories (control categories, data states), categories reused;
- place controls on a small floor plan or by location;
- fill a firewall rule table (source, destination, protocol, port, allow or block) from a small network diagram,
  or mark traffic flows as allowed or blocked against a given rule table.
Partial credit per row is fine.

## 4b. Task items in detail (owner asked 2026-11-16: an option, fully interactive and graded)
From the owner's reference pages (layouts only; no content reused). Eight kinds:
1. **Match from a pool:** a bank of 6 to 8 term chips and 4 to 6 description rows, each row with a slot; "not all
   will be used" or "each used once". Rows may carry a small icon (phone, laptop, browser, server, person).
2. **Place by location:** 3 to 4 zones (for example outside, lobby, a secured door, a console), each with 1 to 2 slots,
   with a picture per zone; every chip used exactly once.
3. **Categorize:** 3 to 4 category chips, 5 to 10 statements, categories reused.
4. **Each used once:** 4 chips to 4 rows, a one-to-one match.
5. **Pick per platform:** 2 columns (for example a mobile device and a desktop), each with N slots, a chip pool with
   extras that fit neither.
6. **Put in order:** 5 to 7 chips placed into a numbered sequence.
7. **Build firewall rules:** a small network picture (two or three zones, named hosts with addresses, a firewall
   between) plus 2 to 4 plain requirements; the learner fills a rule table: source, destination, protocol, port,
   allow or block.
8. **Judge flows against rules:** a given rule table (with an implied deny at the end) and 5 to 7 traffic flows to
   mark allowed or blocked.

How they must work:
- **Interaction:** drag a chip into a slot on desktop; on phone, tap a chip then tap a slot; with a keyboard, every
  slot is also a select box. A placed chip can be moved or cleared. A chip marked "used once" leaves the pool when
  placed. The firewall table uses select boxes for hosts, protocol and allow or block, and a number field for port.
- **Grading by code, never by the model:** each slot is scored on its own (partial credit, for example 4 of 5), shown
  per row as right or wrong, then the correct answer for each wrong row with one line why. Firewall rules: rule order
  does not matter unless the requirement needs it, protocol case does not matter, a stateful firewall needs no return
  rule.
- **Built to be solvable:** the generator writes structured data (pool, rows, key, constraint "each used once" or
  "reuse allowed"). Code then checks there is exactly one valid solution, every key term is a real objective term,
  and the counts fit the constraint. Firewall and flow items are built by code from a fixed table of well-known
  ports and invented addresses, so the answer key is always right; the model only words the requirements.
- **Where they appear:** bosses (1 or 2 per fight), the mock exam (about 5 at the start, like the real exam), and a
  "Task practice" option per island. A setting can turn them off for a learner who wants choice questions only.
- **Explanation after grading:** per row, one line why, plus the objective number and a link to the lesson.

## 5. After an answer: the explanation
Always this shape, short:
1. **The answer:** the letter and term, then 1 to 3 sentences on why it fits the deciding detail.
2. **Why the others are wrong:** one line per wrong option, each tied to the scenario ("no traffic left the
   network here, so ..."), not a generic definition only.
3. **Where it lives:** the objective number and title, and a link to the lesson in the app.

## 6. Rules for our generator
- Each question is grounded in the reviewed cards and knowledge chapters of the objective it tests. The right answer
  and every "why wrong" line must be supported there.
- Scenarios, organizations, logs, addresses and wording are invented fresh. Few-shot examples in the prompt are our
  own, on different topics than any reference question.
- A check pass confirms: exactly the stated number of right answers, every distractor wrong for a stated reason, no
  answer leaked by length or wording, the deciding detail present.
- The reference text never enters the project. Oversight holds it and checks samples of generated questions against
  it: no run of 8 or more words in common outside of official term names, and no reference scenario reused with new
  names.
