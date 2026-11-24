# Question bank 2.1, fixes from review A and review B

Date: 2026-11-24. Applies every FAIL fix in [review A](bank-2-1-review-a.md) (19 questions) and
[review B](bank-2-1-review-b.md) (10 questions) to `dev/careers/sources/security-plus-sy0-701/bank/2-1.json`, using
the reviewers' text word for word except the three adaptations below. Each changed question's `rev` went up by one.
No passing question and no stamp was touched. Review A's note on 8023de74.3 (option 3 why) was skipped: review B
replaces that whole question. Edits made by script (`scratchpad/fix21/apply.mjs`, then `adapt.mjs`), file layout kept.
Related: [pass 4](bank-2-1-pass4.md), [plan](../plans/2026-11-16-exam-format-questions.md).

## Applied (29)
- i2-1-595d0ac6.7: replaced (caveat under the capability ranking); source.chapter set to the comparing chapter.
- i2-1-595d0ac6.8: artifact fields, ask "Which field", field options, detail, explain (see adaptation 1).
- i2-1-765d31b4.0: explain hedged (see adaptation 2 for the option item).
- i2-1-765d31b4.3: explain hedged ("typically").
- i2-1-765d31b4.5: key why and explain ("may get past", "may not keep it out").
- i2-1-765d31b4.8: attribution line replaced by "Collected: design files and program schedules only"; ask, key why, detail, explain.
- i2-1-75573ecf.6: stem (implant built for the billing software, exploit for a product not in use), three whys, detail, explain.
- i2-1-28f3af6b.6: ask now the hacktivist method; four new options; detail, explain.
- i2-1-28f3af6b.8: new scene (fired employee leaks board emails); insider threat key; detail, explain.
- i2-1-5d300acf.5: stem says the rights exceed the tickets; ask "prevents"; detail, edge.
- i2-1-2cf358a6.4: replaced with a four-findings contrast; word "", runner null, edge null (see adaptation 3).
- i2-1-b0dd9537.0: explain ("often well funded", skill varies).
- i2-1-b0dd9537.4: key why and explain ("often well funded").
- i2-1-b0dd9537.5: replaced (rented kit, skill varies inside organized crime).
- i2-1-b0dd9537.8: leak line replaced by a free test decryption; key why, explain.
- i2-1-34d297c4.2: replaced (lock operator with his own login: internal, low, low).
- i2-1-34d297c4.4: replaced (low-skill actor holding valid accounts: least privilege and monitoring, runner 0).
- i2-1-34d297c4.7: replaced (foreign cyber command: read the full profile from evidence).
- i2-1-d01a9792.3: replaced (tailgating stranger stays external).
- i2-1-f924dd16.6: replaced (eleven months of reconnaissance: time).
- i2-1-f924dd16.9: Nation-state why and explain ("typically").
- i2-1-8023de74.3: replaced (board claim that state groups are always more capable); word "", runner null, edge null.
- i2-1-8023de74.6: replaced (which link supports the estimate); word "", runner null, edge null, no partly.
- i2-1-8023de74.7: replaced (rank A, B, C by sophistication).
- i2-1-7441fae3.4: stem (exfiltration already logged), ask; word "", runner null, edge null; option 0 partly dropped; three whys, detail, explain.
- i2-1-7441fae3.5: stem, artifact (bid model and cost sheets, no dwell time line), mark [0, 2, 3], four whys, detail, explain.
- i2-1-33ce6508.2: stem (no demand note), two whys, explain; detail unchanged (still in the stem).
- i2-1-7bd60b6b.2: stem (testing under the bounty program), key why, explain, detail.
- i2-1-cc44e0ba.3: stem, runner why, edge, explain (see adaptation 4 for detail).

## Adaptations (the build refused the reviewer's text)
1. **i2-1-595d0ac6.8**: options "Threat vector / Threat actor / Motive / Impact" repeated the artifact's labels, so the
   build failed C9 (the key text is shown in the artifact) and C10 ("actor" only in the key). Options are now "The vector
   field", "The actor field", "The actor motive field", "The impact field", and the artifact label "Motive:" became
   "Actor motive:" so "actor" sits in two options. Whys kept word for word.
2. **i2-1-765d31b4.0**: review A set option 3's item to i2-1-5d300acf; the question is level 1 and insider threat is a
   later lesson, so C16 refused it. Item stays null.
3. **i2-1-2cf358a6.4**: detail "an unapproved cloud planner" is only in an option, which C6 refuses. Detail is now "four
   findings from an internal audit" (the stem's own phrase).
4. **i2-1-cc44e0ba.3**: review B gave no new detail and the old one ("... and asks for nothing") is no longer a literal
   part of the new stem (C6). Detail is now "hearing listeners complain was the whole point".

## Checks
- `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short`: no problems (only C10 warnings on
  wrong options, which are not tells). `npx vitest run dev/careers`: 51 passed.
- Every option item in the 29 exists in `public/careers/security-plus-sy0-701.json`; no dashes.
- Length: no key is the longest option by a wide margin (largest ratio 1.29, an 18 vs 14 character option set).
- Key position: in the 28 single-answer changes the key sits at A 6, B 15, C 4, D 3 (the reviewers' order); across all
  single-answer questions of 2.1 it is A 40, B 45, C 42, D 38.

## Not done
- The 29 have not been blind solved or stamped again (`bank-stamp.mjs` not run); they go back through every pass.
