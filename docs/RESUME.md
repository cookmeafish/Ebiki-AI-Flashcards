# Questions for the owner (2026-12-09; one line each: what is needed, then the recommendation)
1. **Local AI may take two small coding jobs** (`dev/local-tasks/README.md`: helpers for the question screen and the card-example read, each comes back as a draft branch Claude reviews). Recommend: yes.
2. **Local-AI review plan** (`docs/plans/2026-12-09-local-ai-review-pipeline.md`): work this way from the next section? Recommend: yes.
3. **Blind solve after fixes, fixed questions only or the whole section** (same plan, section 5). Recommend: fixed only; each question already had the full review once.
4. **The bar before a local model may skip a question, 90% or 98%** (same plan, section 6). Recommend: 98%; no local model is near either today (best 84%), so nothing skips either way for now.
5. **Ship the course questions** (the reviewed sections; 1.4 and 2.1 rebuilt first, then the small exam-check change goes in with them). Recommend: yes.
6. **"My Claude Code"** (owner-fixes item 13: run your own signed-in Claude Code as Ebi's AI). Recommend: no; Anthropic's terms forbid apps routing requests through a Claude plan, and card or web text could steer its tools.
7. **Voice-mode check on your key** (owner-fixes item 1: `node dev/voice/check-voice.mjs` makes a few real AI calls on your Anthropic key). Recommend: yes, once.
8. **Kitsune**: look at her Phase drawings panel in the asset view and say OK or what is wrong. Recommend: look first; nothing else on her starts until then.
9. **Arena Mammoth phone check**: phases 2 and 3 at phone width. Recommend: Claude takes and looks at those shots first, then you glance at them.
10. **Three apex drafts** (Deathmoth, Final Curtain, Arena Mammoth; asset view, "Draft" tag): approve each to go live, or say what to change. Recommend: look at Final Curtain's phase 3 edge first (a part may be clipped).

# Where things stand (2026-12-13)
- **Update rollback: DONE (2026-12-16, 1.105.1).** Linux `check.mjs` ALL PASS; the Windows check through the real
  launch.ps1 and the Windows smoke PASS on the owner's PC (both folders, a "!" in one). Runbook:
  `docs/update-rollback-runbook.md`. Still on the owner's list: the plan's remaining Windows items (a slow healthy
  release, a case-clash lazy chunk, two Windows restarts during probation, an antivirus scan).
- **3.4 bank is partial (2026-12-14):** 54 questions on 9 cards stamped by oversight; the hot-site card (i3-4-cd363a96) has 5
  of its 6 and a full build reports C22 for it until the later pass. Waiting in scratch, not in the repo: load
  balancing vs clustering, warm site, geographic dispersion, and 8 capacity/testing cards; batch 3 (backups, power) not
  written. Bank writing paused until the weekly reset. If the owner says yes to shipping before the later pass,
  oversight decides then whether 3.4 goes out partly or waits.
- **When bank writing resumes (oversight 2026-12-15, SHARED-FACTS rule 3):** the local AI DRAFTS questions from the
  writer brief, rubric, decision lists and the t2/decoy-note format; the C-checks screen them; then ONE fresh Opus
  reviewer runs both tiers plus the fact pass (fact-checking and QA stay with Opus). Pilot on the parked 3.4 batch 2
  cards, compare the MUST rate with the 41% of the Claude-written batch, record each ticket's rough Claude cost.
- **Queued chapter fix (oversight, 2026-12-14), for the next normal chapter pass:** `d3-knowledge.r11.md` line 1490 says
  NIST "gives resume times only as short, medium and long". SP 800-34 Rev. 1 section 3.4.3 prose gives a warm site
  "several hours to several days" and a cold site "several days to weeks"; quote those (found by the 3.4 final review,
  `docs/reviews/bank-3-4-batch1-final.md`).
  Same pass: the line saying NIST contingency guidance lists a parallel test (beside checklist, tabletop, simulation
  and full-interruption tests) is not in SP 800-34 Rev. 1, which names tabletop, functional and full-scale functional
  exercises; fix or re-source it (`docs/reviews/bank-3-4-batch2-review.md`).
- **Question bank flag reading: DONE.** All 152 why-cited flags and all 511 single flags (objectives 1.3 to 2.3) read
  by Claude; every STRONG one rewritten, blind solved, reviewed, stamped p1 to p4 and by oversight, or accepted by
  oversight. Record: `docs/reviews/2026-12-13-why-cited-flags.md` (it also records that cf25d8e carried the C4
  "marked/highlighted" check early).
- **The ship waits on the owner** (item 5 above). The preview of all 2,338 questions reports no problems; every edited
  question has its rev raised. Two suite failures until then: bank-package C4 on the shipped 1.4/2.1 copies (the ship
  clears it), and pathCase on the local-AI task tests in `dev/local-tasks/` (they fail by design until item 1's jobs
  run). Nothing is built into `public/` before a yes.
- The 2026-12-08 card/chapter/stem sweep is DONE: 2.1 and 2.2 committed and stamped, the 2.2 asks rewritten
  (5e68d194.4 and 56057007.9 included), and a search of every objective finds "card"/"course" only inside scenes.
- **STANDING RULE: ALL boss generation is PERMANENTLY PAUSED until the owner says go** (owner, 2026-12-15: "permanently
  pause the boss generation until i give the go"). No raid or apex boss work of any kind: drafts, art, the behemoth
  phone check (item 9), the deathmoth, boss tickets to the local AI. No session restarts it on its own, whatever a
  plan, ticket or older note says; only the owner's own "go" lifts it.

# Update 2026-11-26
- Bank SHIPPED through 2.2: 1671 questions, manifest rev 8 (c452be7, 1.79.0), every pass + oversight.
- GIVEAWAY SWEEP (oversight's order): a reader who knows no security must not land on the key. Standard, patterns and
  calibration: `docs/reviews/2026-11-26-giveaway-calibration.md`; rule B3 "No test-wise tells" in
  `docs/plans/2026-11-16-exam-format-questions.md`; briefs in `dev/careers/briefs/`. Code checks C24/C25 warn only
  (they find about 1 in 9 of the hand-found tells; reading is the guard). Process per objective: a SEPARATE reader
  re-judges each flag on the shipped text (STRONG / WEAK / INHERENT / CLEAN, recorded), writers get only STRONG ids,
  then every pass, then oversight re-reads and stamps.
  - 1.3: DONE to oversight. 74 STRONG rewrites pass p1 to p4 (e7b138d); 11 non-strong reverted byte for byte. WAITING:
    oversight's re-read and stamp of the 74 (the message could not be delivered: the oversight session's socket was
    gone after a restart; give it these ids via lacks-all 1-3, which lists exactly the 74 missing oversight).
  - 1.1, 1.2, 1.4: DONE to oversight (2026-11-27). Rewrites of the STRONG ids (1.1/1.2: 52 of 64 flags, 1 kept with a
    reason; 1.4: 97 of 115) pass p1, p2, p2b, p3, p4 (e.g. e6f9a0b and the p2b commit after it). WAITING with 1.3: oversight's
    re-read and stamp; `lacks-all.mjs 1-1,1-2,1-3,1-4` lists exactly the 226 ids missing only oversight.
  - 2.1: DONE to oversight (2026-11-27): 59 rewrites (1 kept with a reason) pass p1, p2, p2b, p3, p4; `lacks-all 2-1`.
  - 2.2: 29 rewrites of the re-judged STRONG ids (`docs/reviews/2026-11-27-giveaway-rejudge-2-2.md`): 20 pass every
    pass; 9 got review fixes and passed the blind solve (all confident; mild tell on 56057007.9, B alone speaks of
    channels). NEXT: final p1/p3/p4 review of those 9 (the reviewer was stopped at a usage limit, no log).
  - The C24/C25 flags left after those rounds: one reader judged all 29 (`docs/reviews/2026-11-27-giveaway-rejudge-remaining.md`):
    13 not a giveaway, recorded with their hash in `bank/tells-judged.json` (the build silences them until an edit);
    16 STRONG (1.2, 1.3, 1.4) + 6b4f11cb.0: rewritten (finished by a second writer after the stop, fdd1a58), blind
    solve 17/17; all pass p1 to p4 after review fixes (2026-11-29). C24/C25 now FAIL the Security+ build on any unjudged
    flag (`bank/policy.json`); judged non-giveaways live in `bank/tells-judged.json`.
  - ALL of 1.1 to 2.2: every rewrite has p1, p2, p2b, p3, p4. WAITING only on oversight: `lacks-all.mjs
    1-1,1-2,1-3,1-4,2-1,2-2` lists the ids (337 on 2026-11-29). Then ship the bank + rebuild the course (SMS note below).
  - 2.3 (2026-11-29): sources swept and fixed twice (cards r14 to r16, chapter r20 to r22, verified), 247 written by two
    writers (brief dev/careers/briefs/bank-writer-brief-2-3.md), 6 deleted as repeats: 241 questions, ALL pass p1, p2,
    p2b, p3, p4 after three review rounds. Waiting on oversight like 1.1 to 2.2. The writers and reviewers used the
    CORRECTED course built into dev/careers/out/next/ (gitignored): `--package dev/careers/out/next/security-plus-sy0-701.json`.
    The real course is rebuilt with the next bank ship (as noted for SMS below). Next objective: 2.4.
  - 2.2: DONE to oversight (2026-11-29): all 29 rewrites pass p1 to p4.
  - 2.4 (2026-12-06): DONE to oversight (5e4c40a). 466 questions, every one stamped p1, p2, p3, p4 and every BEST/MOST p2b
    (`node .scratch/bank-2-4/lacks.mjs 2-4 p1 p2 p2b p3 p4` prints 0s). Chapter fixes in d2b-knowledge.r12.md, built into
    out/next. Retold course scenarios swept and rewritten (docs/reviews/bank-2-4-scenario-copy-sweep.md, review rounds
    r5 to r10). WAITING: oversight (no oversight session is reachable). NEW CHECK (review brief, 2026-12-06): a question
    retelling a chapter **Scenario:** is a FAIL; objectives 1.1 to 2.3 were reviewed before it and need the same sweep
    before their oversight. Apex raid bosses: docs/plans/2026-12-06-apex-raid-bosses.md (drafts only; deathmoth in progress).
- SMS sender names (2026-11-29, `docs/reviews/2026-11-29-sms-sender-id-check.md`): some countries check them against a
  national register (Australia, Ireland, Singapore, India; Spain partly; UK voluntary; US none). Fixed at the SOURCE with
  "In most places ...": card `cards/d2-cards.r13.json` and 7 strings in bank/2-2.json (i2-2-1c5ae044.2, .3, .7, .9),
  cardSig of all 10 i2-2-1c5ae044.* questions updated (their stamps are unbound: re-pass them). The COURSE IS NOT
  REBUILT yet on purpose: `build-career` changes the shipped card, and the shipped bank (still the pre-rewrite rev 8)
  would no longer match it (bank-package.test.js fails). Run `node dev/careers/build-career.mjs security-plus-sy0-701`
  together with the next bank ship. Until then the bank preview shows C18 on those 10 ids; that is expected.
- C25 mark tells: all folded into the rounds above (2026-11-27).
- Owner paused once (2026-11-26); resumed on the owner's word.

# Update 2026-11-25 (latest; read this first)
- Bank SHIPPED through 2.1: 1341 questions (1.1 120, 1.2 360, 1.3 210, 1.4 464, 2.1 187), every pass + oversight,
  manifest rev 7 (f1e457f, 1.78.0). The build's C21 check proves every stamp matches current text.
- Bank 2.2 (33 cards, 330 questions in `dev/careers/sources/security-plus-sy0-701/bank/2-2.json`), state at e608300:
  p1+p3 pass on 298 (logs `docs/reviews/bank-2-2-review-a.md`, `-review-b.md`), fixes applied (`-fixes-a.md`), p4 on
  294 + 4 fixed (`-pass4.md` sets A and B), p2b on 7 of 8 BEST. OPEN: (1) the round 2 reviewer
  (`docs/reviews/bank-2-2-round2.md`, may be partial) was cut off by the usage limit: it re-checks the 33 rewritten
  questions on p1+p3, decides i2-2-57f77aca.5 (keep the null item at level 1 or raise to level 2), and REWRITES the 5
  questions independent solvers flagged as having a second defensible answer (i2-2-691ab9ea.3 SVG image vs file,
  95ceb31a.5 disinformation order, 27f7e27b.9 drive-by grouping, 7ed0784b.4 and 7ed0784b.2 vendor vs supplier; do not
  ask a question that turns on the vendor/supplier boundary). (2) Then blind solve the changed, p4 on all changed
  (27f7e27b.6, d05d1d80.6, d05d1d80.8 were just fixed from pass 4 set B), p2b on 691ab9ea.3 and any changed BEST,
  then send to oversight. Check what is missing with the scratchpad `lacks-all.mjs 2-2` or the build's C21 lines.
- Sources swept BEFORE writing 2.2 (the lesson from 2.1, where overstated card lines leaked into questions): cards
  now `d2-cards.r12.json`, chapter `d2a-knowledge.r17.md`; `career.test.js` keeps every corrected line out. Logs:
  `docs/reviews/2026-11-24-sweep-2-1-sources.md`, `-sweep-2-2-sources.md`, `-sweep-2-2-sources-b.md`. Recurring fault
  to hunt in every objective: "a state/attacker would never", money as PROOF of an actor, controls that "stop" a
  vector, "for good", "every client", "anyone".
- Course island page DONE (1.77.0 to 1.78.4; plan `docs/plans/2026-11-24-course-island-page.md`, judge
  `docs/reviews/2026-11-24-island-page-judge.md`, re-judge `-rejudge.md`): phone overview 1.98 / 2.37 screens,
  Continue on the first screen, Back from a step lands on its island (nav `pushUnder`). Open: an app-shell task, a
  one-row header at phone widths at high zoom (item 4 below).
- Writer brief for the next objective: copy the 2.2 one (it was in the session scratchpad `b22/WRITER-BRIEF.md`; if
  lost, rebuild it from this file and the 2.1/2.2 review logs). Order per objective: source sweep, fix sources, two
  writers, merge, rebind, blind solve halves, p1+p3 reviewers on halves, one fixer, p4 on passing, re-pass changed,
  p2b on BEST, oversight, ship.

# Update 2026-11-24 (latest; read this first)
- Bank 1.4: 464 questions, EVERY review pass done (p1, p2, p2b, p3, p4); sent to oversight 2026-11-24 (af79e25).
  Oversight is fact-checking all 464 with 3 agents; do not reword 1.4 until its results. The 20 rebound shipped
  questions were re-stamped and the shipped bank (1.1 to 1.3) rebuilt: all tests green (51e796d). NEXT after 1.4's
  oversight stamps: `node dev/careers/build-bank.mjs security-plus-sy0-701 --allow-short` (ships 1.1 to 1.4), commit
  the bank + `docs/reviews/bank-d1.jsonl`, minor version bump.
- Course sources corrected (cards d1-cards.r7, chapter d1-knowledge.r13) after pass 4 found absolutes; old wording is
  kept out by `src/features/legends/career.test.js`. Log: `docs/reviews/2026-11-24-source-reread-and-final-p4.md`.
- Bank 2.1 started: two writers on halves (actor types / motivations) in the session scratchpad `b21/` (lost on a new
  session: rewrite the brief from `b14`'s pattern, which is summed up in this file and `docs/reviews/bank-1-4-*`).
- Legends: fixes 1.74.1 to 1.74.16, see `docs/reviews/2026-11-23-legends-walk/fix-1..4-*.md` and the judge's ranking
  `judge-2026-11-24.md`. Open (judge's list): a separate island page, hiding features until unlocked, adventure map in
  play order, boss fight on phone, codex layout. Owner rule kept: lesson cards start collapsed.
- Process tools in the scratchpad (rebuild them if lost): rebind.mjs (sets cardSig after a card change), bumprev.mjs,
  lacks-all.mjs (per pass, which ids lack a stamp), needblind.mjs (key-free copies), score.mjs (blind solve vs keys).

# Update 2026-11-23 (first Linux session; stopped at the usage limit)
- Linux: node_modules reinstalled (`npm ci`), all tests green, Playwright Chromium in `~/.ebiki-drive`,
  `git config core.autocrlf input`. Engine selfcheck: 7 engine tests fail on Linux (`.anzuelo/local/docs/starter-feedback.md`).
- Bank: 1.3 SHIPPED (1.74.0, 690 questions). 1.4: 470 written, p2 on 467, p2b on 23 (`docs/reviews/bank-1-4-p2.md`).
  NEXT for 1.4: rerun the two p1+p3 reviewers (brief in the session scratchpad is lost: rewrite it from
  `bank-1-4-p2.md` + this file; flags: 79e80afb.6 miss, 6739a71b.5, a5317701.7, 82dc7dfc.7, f292beae.7, 9c84aaa9.6
  wording), one writer applies fixes, re-pass changed, p4 on all, then send to oversight.
- Legends walks done (`docs/reviews/2026-11-23-legends-walk/`). Fixed: adventure Up next (1.74.1), codex count, result
  Next step, quiz feedback scroll, raid card + "what a raid is" when Anki is closed (1.74.5). Next worst: course map
  length (both walks' #1), adventure map opens on locked end, growing question count, boss-fight meters.
- 3 imprecise 2.3 cards fixed (1.73.2); provider panel verified (no change needed).

# Resume here (paused 2026-11-18 for the move to a Linux computer)

A fresh session on the new computer reads this first, then CLAUDE.md. Nothing below is a secret; local files that hold
secrets or private data are named in "Linux notes", never quoted.

## Resumed 2026-12-07 (status at the latest commit)
- Course-copy fix DONE to oversight: every retold-scenario rewrite in 1.1 to 2.4 has had an independent p1/p3/p4 review,
  fixes blind-solved, and every question carries p1, p2, p3, p4 (`lacks.mjs N-N` prints 0s) and every BEST/MOST p2b
  (`.scratch/bank-2-4/lacks-p2b.mjs 1-1 ... 2-4` prints 0s). Logs: docs/reviews/bank-*-copy-review.md. 2348 questions,
  preview builds with no problems. Apply a review with `.scratch/bank-2-4/apply-review.mjs N-N fixes.mjs [short-add.json]`.
- NEXT for the bank: oversight's re-read and stamp (the oversight session is unreachable), then the ship.
- Apex deathmoth DONE as a draft (2026-12-08, commit 5f43b49, 1.79.10): art r11 (reviews v2 to v5), lore + voice,
  Bookworm texts, profile hp 84 / 8 hearts / heal 4, Crypt family apex, tint, fight content r1 to r3 (new shared
  `tube` travel + `sip` impact in impact/assault.js + AssaultFx.jsx), fight review v1 + re-review PASS. All tests and
  the five checks green. Shown to the owner (assault sheet .scratch/dmfight-r3/). Not reviewed: entrance, light theme,
  calm modes. Waits for the owner's approval to go live (raidDrafts.js header says how).
- Apex finalcurtain DONE as a draft (2026-12-08, 1.79.13): art r4 + content 7c5d1eb + fight look r1/r2, independent
  art and fight reviews passed (docs/reviews/apex-finalcurtain-review-v1.md, -fight-review-v1.md). Not reviewed: light
  theme, calm modes, powers, phone width. Waits for the owner's approval like the deathmoth. NEXT apex: behemoth
  (concepts file), same process: concept sheet + review, art rounds + review, content, fight look + review.
- Local AI (rule 2026-12-08, ~/.claude/CLAUDE.md "local AI first"): test-checkable code goes to submit_local_task,
  sized 1 to 3 files with node --test built-in tests (the worker has no node_modules, ~65k context); at most 2 Claude
  helpers. The engine's outward-gate guard still refuses submit_local_task (fix promised in the next engine release);
  never route around it. Drafted ticket waiting: AssetView.jsx line ~458 `<BossArena key={motif} ... name={motif}>` ->
  `name={t(`lg_raidBoss_${motif}`)}`, test tests/local/assetview-raid-name.test.mjs (node --test, reads the file text).
  Check every ticket after attempt 1 and every 15 min.

## Where things stand
- Branch `app-expansion` (never commit to `master`; push only `app-expansion`, and only with the owner's OK).
- App version 1.73.1. Last pushed commit before this file: `b6467a1` ("Question bank 1.3: blind solve of 91 changed").
- Work tree at pause: clean except `docs/reviews/2026-11-17-legends-walk/` (partial screenshots of a stopped walk,
  committed with this file, see item 5).
- Nothing was running at pause: the agent dev server (port 3001) and every helper agent were stopped.

## Open items, in order (each with its exact next step)

### 1. The pre-made question bank (Security+), plan `docs/plans/2026-11-16-exam-format-questions.md` "Phase B"
Status per objective (card counts in brackets; 10 questions per card):
- **1.1 (12)**: shipped (120 questions, every pass + oversight). `public/careers/security-plus-sy0-701/bank/`.
- **1.2 (36)**: shipped (360 questions, every pass + oversight stamp on all 360). Manifest rev 3, 480 questions in all.
- **1.3 (21)**: 210 written in `dev/careers/sources/security-plus-sy0-701/bank/1-3.json`. Done on the current text:
  p2 blind solve on all 210 (every answer matched); p1 + p3 on 207. NOT done: p1 + p3 on the 3 rewritten last
  (`i1-3-c5ebe818.9`, `i1-3-e75812c9.6`, `i1-3-32194154.8`), **pass 4 (fact check) on all 210** (its reviewer was
  stopped before stamping anything), **p2b** (second blind solver) on the BEST questions changed since the first
  p2b, then oversight. The stamps file is the truth, not this list. Logs: `docs/reviews/bank-1-3-review-a.md`, `-review-b.md`, `-fixes.md`, `-round2.md`.
  Next step: list what each question still lacks (`node dev/careers/build-bank.mjs security-plus-sy0-701 --allow-short`
  prints a C21 line per missing stamp), then run the missing passes exactly as 1.2 did (logs `bank-1-2-*.md`).
- **Not started (27 objectives)**: 1.4 (47), 2.1 (22), 2.2 (33), 2.3 (29), 2.4 (52), 2.5 (20), 3.1 (35), 3.2 (34),
  3.3 (30), 3.4 (32), 4.1 (42), 4.2 (13), 4.3 (39), 4.4 (23), 4.5 (35), 4.6 (43), 4.7 (25), 4.8 (21), 4.9 (13),
  5.1 (36), 5.2 (40), 5.3 (20), 5.4 (25), 5.5 (22), 5.6 (22).
- How one objective is made (the process that worked): two writers in parallel on halves of the cards, each into its
  own scratchpad file and a private `--src` copy (never two editors on one bank file); merge; one blind solver on all
  (key-free copy; `p2`); a second blind solver on BEST/MOST (`p2b`); two reviewers doing pass 1 + pass 3 together on
  halves WITHOUT editing (they list fixes); one writer applies every fix plus sweeps; re-review only what changed;
  pass 4 fact check against primary sources; send to oversight; after its stamp, ship by building from a `--src`
  copy that holds only the fully stamped objectives (`node dev/careers/build-bank.mjs security-plus-sy0-701
  --allow-short --src <copy>`), commit the bank and `docs/reviews/bank-d1.jsonl`, bump the version.
- Briefs the agents used (they lived in the session scratchpad, which does not move): their content is summed up in
  the plan's Phase B and these review logs; rewrite them from `docs/reviews/bank-pilot-1-1-*.md` and the 1.2 logs.
  The writer rules that matter most: every scenario names a role; exactly one defensible answer; CONTESTED (any
  reputable source placing it differently = rewrite or drop); no absolute a source contradicts; wrong options are
  real neighboring terms; an option naming a course card carries its id (check C16); no scene reused across the whole
  bank; the key never the odd one out by form.
- Tools: `dev/careers/build-bank.mjs`, `bankBuild.mjs`, `bank-stamp.mjs` (`p1 p2 p2b p3 p4 oversight`, `miss` records
  a blind-solve mismatch and blocks the question until rewritten, `relink` fixes item links only and carries p1..p4,
  never oversight). Short-card reasons: `bank/short.json`.

### 2. Exam-format plan steps 1b to 1d (same plan, table "Step | Ships | Tests")
- **1b** (next build step; started 2026-12-13: the pure slot picker `exam/bank.js` (D3.3) is merged, 05023cadb, tests
  `node --test dev/careers/local/`; `exam/cardSync.js` (`syncCardText`, `staleItemIds`, D3.6) merged b12ecb3bc; next
  pieces: `exam/examStore.js` updatePick (D3.4), `exam/courseQuiz.js` planCourseQuiz (D4)): show bank questions in the app (`kit/ExamQuestion.jsx`, `kit/ExamExplanation.jsx`,
  QuizRunner delegation, bank picker and pick state, lessons, Weak spots, checkpoints, acronym recall, Report, the
  one-time notice, classic fallback, no-key gates). Oversight's added rule: an option's `item` may point at a card on
  an island the learner has not opened; no picker, explanation or "learn this term" link may open such a card.
- **1c**: course fights (`exam/courseFight.js`, `legends/bossOdds.js`, NodeRun branches, attacks, the free question,
  hint scroll, Legendary).
- **1d**: live AI generation (`examGen.js`, `examLive.js`). Before it, ask oversight for an API-key allowance: about
  130 of 150 allowed calls on the owner's key were already used.
- Then steps 2 (task items kinds 1, 3, 4, 6, 8 first; scope item 4 says 1, 2, 3, 6, 8; settle it from the plan),
  3 (the timed 90-question **mock exam**), 4 (task kinds 2, 5, 7).

### 3. Legends is "overwhelming and hard to use" (the owner, 2026-11-15, still open)
Oversight's instruction (2026-11-17): do not wait for the owner to name a screen. Run fresh angle agents that have not
seen the code (a first-time user and a returning user), each walking every Legends screen in the running app at
desktop and phone width with screenshots; an independent judge ranks screens worst to best; fix the worst first;
walk again; report before and after. If the owner names a screen, it goes first. Status (2026-12-13): both walks and
the judge are done (`docs/reviews/2026-12-13-legends-walk/`, ranking in `judge/verdict.md`). Fixes 1, 3, 5 and most
of 4 are in; fix 2 (Learn it / Memory hook off closed lesson cards) conflicts with owner-fixes item 9 and waits on the
owner (question in `_coordinator/approvals/ebiki.md`). Plan with checkboxes: `docs/plans/2026-12-13-legends-overwhelm-fixes.md`.
Walk driver: scratchpad `walk/walk.mjs` (`--phone --dark --nokey`), worth copying into `dev/` if reused.
Next step: finish fix 4 (toast clearance ticket), re-walk the changed screens, independent judge table in the plan.

### 4. Other owner asks still open (from this session's work log)
- "Where are the memory hook buttons?" and "add features to make it easy to learn" (the owner, 2026-11-15): plan
  `docs/plans/2026-11-15-owner-fixes.md` item 9 (Learn it + Memory hook on every lesson card, before the quiz) and
  item 10 (an independent reviewer judges "easy to understand"). The checkboxes in that plan were never ticked; some
  items are done (course mode and deck default, start choice, no course in a language mode). Next step: verify each
  item in the running app and tick or finish it; fold item 10 into the Legends walk (item 3).
- The ~855 course cards in the owner's Security+ Anki deck: keep, remove or leave? Waits on the owner; never delete
  without a yes.
- `docs/plans/2026-11-15-course-followups.md`: items 2, 3, 4, 6, 9 to 16 unchecked (grading error causes, 30 s
  grading timeout, voice idle cap, no-key course start, quit mid-fight resume, ...).
- Named by oversight at pause, details not found by this session (ask oversight or search the reviews): the
  provider row's source link and its "not verified" label (model plan card, `docs/plans/2026-11-15-model-plan-
  settings.md`); 3 imprecise course cards (see `docs/plans/2026-11-15-card-full-check.md` and
  `docs/reviews/2026-11-15-full-check-*.md`).
- App shell at a high zoom on a phone (found by the course island page judges, 2026-11-24): at app zoom 2.0 on a
  390 px phone the header (three rows: mode/deck switch stacked) and the bottom bar take 48% of the screen and the bar
  shows only 4 of its 6 tabs, so every screen's first action sits below the first screen (Legends' Continue at 2.1
  screens). Never cap the zoom (a low-vision learner chose it). Next step: a design for a ONE-ROW header at phone
  widths at high zoom (mode and deck as one compact control) with all 6 bottom tabs kept visible, then build and judge
  it. Plan note: `docs/plans/2026-11-24-course-island-page.md` "Open items".
- Earlier leftovers: card correction pass for cards flagged in the full checks; the Spanish label of the ChatGPT
  provider; the study guide's Restore gap (a deleted chapter is only restored by "Restore"); a toast covering
  Continue on phones (minor).
- Unverified sources noted by reviewers: Spitzner's 2003 honeytoken article (did not load), NIST SP 800-63-4 (63-3 and
  63B were read).

## Standing rules (full text in CLAUDE.md; these are the ones this work leans on)
- The owner's rules in CLAUDE.md, especially: QA triple check on every change (tests, the real app at desktop and
  phone, an independent review); bump `package.json` version on every behavior change; no em dashes in user text;
  four locales; never the owner's own examples in code, tests or content; course content in our own words.
- Question bank: four passes (p1 accuracy and CONTESTED, p2 blind solve, p2b second solver for BEST/MOST, p3 clarity
  and format, p4 fact check against primary sources) plus the oversight stamp; any blind-solve mismatch means a
  rewrite (`miss`); short cards need a recorded reason.
- The copy rule: never copy, paraphrase or reconstruct any practice question, course text or outline wording; the
  build refuses long overlaps with the outline and bans third-party names.
- From 2026-12-07 the LOCAL AI (submit_local_task) does most of the testable work; Claude writes the failing tests,
  reviews and approves every result, and coaches a failed task by resubmitting with the mistake named. Never ask the
  owner before submitting or approving (he was upset at being asked). Judgment work (bank reviews, blind solves, art
  judging) stays with Claude helpers.
- At most 3 helper agents at a time. Agents never touch port 3000 (the owner's app) and use port 3001.
- Browser automation only with Playwright's bundled Chromium, muted; never the installed Chrome or Edge.
- Git: no AI attribution anywhere; never push `master`; push `app-expansion` only with the owner's OK.

## Prompt to paste into the new session
> Read docs/RESUME.md and CLAUDE.md, then resume. Start with item 1 (finish objective 1.3 of the question bank: list
> what each question still lacks, run the missing passes, send it to oversight), and run item 3 (the Legends walks)
> alongside it, at most 3 helper agents. Push to app-expansion only after I say so.

## Linux notes
- Paths: every `C:\...` and `C:/Users/User/...` path in briefs and old logs is Windows only. The session scratchpad
  does not move. Project paths are relative; use the repo root.
- Windows-only scripts (not needed for the bank or tests): `scripts/*.ps1`, `launch-ebiki.vbs`, `scripts/splash.hta`,
  `Install Ebiki.bat`; on Linux the launcher is `scripts/launch.sh`. `scripts/anki-toast-behind.ps1` is skipped.
- A stray file named `nul` once appeared from a Windows redirect; on Linux use `/dev/null`.
- Anki on Linux: data under `~/.local/share/Anki2` (or `$XDG_DATA_HOME`); AnkiConnect is the same add-on.
- Never point automation at an installed Chrome; Playwright's bundled Chromium needs `npx playwright install chromium`.
- Tests: `npx vitest run` (the bank: `npx vitest run src/features/legends/exam dev/careers`). Build: `npx vite build`.
  Bank: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short`. Course: `node
  dev/careers/build-career.mjs security-plus-sy0-701`. Agent dev server: `npm run dev:agent` (port 3001).
- Gitignored local files to copy by hand (contents never in git): `dev/careers/sources/security-plus-sy0-701/
  outline.md`, `.../acronyms.txt`, `dev/careers/private/forbidden-phrases.json`, `keys.json`, `.env` (and `.env.bak`),
  `chatgpt-auth.json` if used, `config.json`, `modes/`, `decks/`, `chats/`, `discover/`, `features/`, `players/`,
  `datadir.json`, `launchmode.json`, `player.json`, `logs/`, `dev/raid-history/` (can be regenerated).
- The other Ebiki session (ebiki-ai-flashcards-97) was idle; this session knows of no work of its own to carry over.
