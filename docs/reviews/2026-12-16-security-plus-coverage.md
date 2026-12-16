# Security+ SY0-701 coverage table (2026-12-16)

Read-only snapshot of what is written, verified and shipped per exam objective. Related: [[RESUME]] (docs/RESUME.md),
`docs/career-mode-guide.md`, `docs/plans/2026-12-14-bank-shared-cards.md`.

## Legend
- **Chapter verified**: yes = the chapter holding the objective passed two independent accuracy reviews (the guide's
  rule; logs `dev/careers/sources/security-plus-sy0-701/reviews/<prefix>-kb-review1.md` and `-review2.md`, both ending
  at r9), with later edits reviewed where noted. PARTIAL = a known error is queued. "shipped rN" = the version in
  `public/careers/security-plus-sy0-701/knowledge/manifest.json`.
- **Cards**: term cards in the shipped package `public/careers/security-plus-sy0-701.json` (extras included), plus the
  objective's briefing card (never quizzed). Verified = yes when the latest source file is `.r2` or later, which
  `build-career.mjs` requires for "reviewed twice", with the 10-sweep log named. The original per-domain pass-1/pass-2
  logs were not found in the repo; the build was not run (read-only).
- **Questions written**: questions in `dev/careers/sources/security-plus-sy0-701/bank/<obj>.json`, and how many cards
  they cover.
- **Verified**: questions whose every required stamp (p1, p2, p3, p4, oversight, and p2b on BEST/MOST) equals the
  hash of the current text, with no blind-solver `miss` on it: the build's C21 rule, recomputed with `questionHash`
  and `requiredPasses` from the repo's own code.
- **Shipped**: questions in `public/careers/security-plus-sy0-701/bank/q-<obj>.json` (manifest rev 8, from c452be7ba,
  2026-11-26). Shipped copies are older than the source; "changed/removed since ship" compares hashes per id.

## Table

| Obj | Title | Chapter verified (evidence; source and shipped rev) | Cards (verified, evidence) | Questions written | Verified | Shipped | Open items |
|---|---|---|---|---|---|---|---|
| 1.1 | Compare and contrast various types of security controls | yes: 2 independent reviews to r9 (reviews/d1-kb-review1.md, -review2.md); d1 r14 (shipped r14) | 12 (+1 briefing); yes: d1-cards.r8, build needs .r2+ (reviews/d1-sweeps.md) | 116 on 12 cards | 116 | 120 | Shipped copy older than source: 30 changed, 4 removed since ship (waits on the owner's ship OK, RESUME item 5) |
| 1.2 | Summarize fundamental security concepts | yes: 2 independent reviews to r9 (reviews/d1-kb-review1.md, -review2.md); d1 r14 (shipped r14) | 36 (+1 briefing); yes: d1-cards.r8, build needs .r2+ (reviews/d1-sweeps.md) | 350 on 36 cards | 350 | 360 | Shipped copy older: 113 changed, 10 removed since ship (same ship) |
| 1.3 | Explain the importance of change management processes and the impact to security | yes: 2 independent reviews to r9 (reviews/d1-kb-review1.md, -review2.md); d1 r14 (shipped r14) | 21 (+1 briefing); yes: d1-cards.r8, build needs .r2+ (reviews/d1-sweeps.md) | 206 on 21 cards | 206 | 210 | Shipped copy older: 114 changed, 4 removed since ship (same ship) |
| 1.4 | Explain the importance of using appropriate cryptographic solutions | yes: 2 independent reviews to r9 (reviews/d1-kb-review1.md, -review2.md); d1 r14 (shipped r14) | 47 (+1 briefing); yes: d1-cards.r8, build needs .r2+ (reviews/d1-sweeps.md) | 460 on 47 cards | 460 | 464 | Shipped copy older: 177 changed, 4 removed; suite C4 fails on shipped copy until the ship (RESUME) |
| 2.1 | Compare and contrast common threat actors and motivations | yes: 2 independent reviews to r9 (reviews/d2a-kb-review1.md, -review2.md); d2a r23 (shipped r19) | 22 (+1 briefing); yes: d2-cards.r20, build needs .r2+ (reviews/d2-sweeps.md) | 187 on 22 cards | 187 | 187 | Shipped copy older: 94 changed; suite C4 fails on shipped copy until the ship (RESUME) |
| 2.2 | Explain common threat vectors and attack surfaces | yes: 2 independent reviews to r9 (reviews/d2a-kb-review1.md, -review2.md); d2a r23 (shipped r19) | 33 (+1 briefing); yes: d2-cards.r20, build needs .r2+ (reviews/d2-sweeps.md) | 321 on 33 cards | 321 | 330 | Shipped copy older: 183 changed, 9 removed; SMS card r13 + course rebuild go with the next ship (RESUME) |
| 2.3 | Explain various types of vulnerabilities | yes: 2 reviews to r9, then source sweep r20 to r22 verified (docs/reviews/2026-11-29-sweep-2-3-verify.md); fixes not in shipped r19; d2a r23 (shipped r19) | 29 (+1 briefing); yes: d2-cards.r20, build needs .r2+ (reviews/d2-sweeps.md) | 233 on 29 cards | 233 | 0 | Verified, not shipped (waits on owner OK) |
| 2.4 | Given a scenario, analyze indicators of malicious activity | yes: 2 reviews to r9, then sweep r10 to r12 verified (docs/reviews/2026-12-06-sweep-2-4-verify.md); fixes not in shipped r9; d2b r12 (shipped r9) | 52 (+1 briefing); yes: d2-cards.r20, build needs .r2+ (reviews/d2-sweeps.md) | 465 on 52 cards | 465 | 0 | Verified, not shipped (waits on owner OK) |
| 2.5 | Explain the purpose of mitigation techniques used to secure the enterprise | yes: 2 independent reviews to r9 (reviews/d2b-kb-review1.md, -review2.md); d2b r12 (shipped r9) | 20 (+1 briefing); yes: d2-cards.r20, build needs .r2+ (reviews/d2-sweeps.md) | 0 | 0 | 0 | No bank file; reason 2.5 to 3.2 were skipped is unknown (not found in RESUME or reviews) |
| 3.1 | Compare and contrast security implications of different architecture models | yes: 2 independent reviews to r9 (reviews/d3-kb-review1.md, -review2.md); d3 r11 (shipped r9) | 35 (+1 briefing); yes: d3-cards.r9, build needs .r2+ (reviews/d3-sweeps.md) | 0 | 0 | 0 | No bank file |
| 3.2 | Given a scenario, apply security principles to secure enterprise infrastructure | yes: 2 independent reviews to r9 (reviews/d3-kb-review1.md, -review2.md); d3 r11 (shipped r9) | 34 (+1 briefing); yes: d3-cards.r9, build needs .r2+ (reviews/d3-sweeps.md) | 0 | 0 | 0 | No bank file |
| 3.3 | Compare and contrast concepts and strategies to protect data | yes: 2 reviews to r9; r10/r11 edits reviewed (reviews/2026-12-14-d3-r9-geo-restrictions.md, 2026-12-14-d3-r11-data-residency.md); not in shipped r9; d3 r11 (shipped r9) | 30 (+1 briefing); yes: d3-cards.r9, build needs .r2+ (reviews/d3-sweeps.md) | 50 on 12 cards | 50 | 0 | Bank covers 12 of 30 cards (8 via shared.json to 1.4, short.json reasons); 18 cards have no questions; not shipped |
| 3.4 | Explain the importance of resilience and recovery in security architecture | PARTIAL: 2 reviews to r9, but 2 queued errors in r11 (line 1490 NIST resume times; line 1613 "parallel test" not in SP 800-34 Rev. 1); d3 r11 (shipped r9) | 32 (+1 briefing); yes: d3-cards.r9, build needs .r2+ (reviews/d3-sweeps.md) | 54 on 9 cards | 54 | 0 | Bank covers 9 of 32 cards; hot site i3-4-cd363a96 has 5 of 6 (C22 on a full build); 11 cards PARKED in scratch, not in the repo (batch 2: capacity planning, people, infrastructure, testing, tabletop, fail over, simulation, parallel processing; plus the 3 batch-1 drops: load balancing vs clustering, warm site, geographic dispersion); batch 3 not written (12 cards: 9 backup, 3 power); not shipped; 2 queued chapter fixes |
| 4.1 | Given a scenario, apply common security techniques to computing resources | yes: 2 independent reviews to r9 (reviews/d4a-kb-review1.md, -review2.md); d4a r9 (shipped r9) | 42 (+1 briefing); yes: d4a-cards.r6, build needs .r2+ (reviews/d4a-sweeps.md) | 0 | 0 | 0 | No bank file |
| 4.2 | Explain the security implications of proper hardware, software, and data asset management | yes: 2 independent reviews to r9 (reviews/d4a-kb-review1.md, -review2.md); d4a r9 (shipped r9) | 13 (+1 briefing); yes: d4a-cards.r6, build needs .r2+ (reviews/d4a-sweeps.md) | 0 | 0 | 0 | No bank file |
| 4.3 | Explain various activities associated with vulnerability management | yes: 2 independent reviews to r9 (reviews/d4a-kb-review1.md, -review2.md); d4a r9 (shipped r9) | 39 (+1 briefing); yes: d4a-cards.r6, build needs .r2+ (reviews/d4a-sweeps.md) | 0 | 0 | 0 | No bank file |
| 4.4 | Explain security alerting and monitoring concepts and tools | yes: 2 independent reviews to r9 (reviews/d4a-kb-review1.md, -review2.md); d4a r9 (shipped r9) | 23 (+1 briefing); yes: d4a-cards.r6, build needs .r2+ (reviews/d4a-sweeps.md) | 0 | 0 | 0 | No bank file |
| 4.5 | Given a scenario, modify enterprise capabilities to enhance security | yes: 2 independent reviews to r9 (reviews/d4a-kb-review1.md, -review2.md); d4a r9 (shipped r9) | 35 (+1 briefing); yes: d4a-cards.r6, build needs .r2+ (reviews/d4a-sweeps.md) | 0 | 0 | 0 | No bank file |
| 4.6 | Given a scenario, implement and maintain identity and access management | yes: 2 independent reviews to r9 (reviews/d4b-kb-review1.md, -review2.md); d4b r9 (shipped r9) | 43 (+1 briefing); yes: d4b-cards.r6, build needs .r2+ (reviews/d4b-sweeps.md) | 0 | 0 | 0 | No bank file |
| 4.7 | Explain the importance of automation and orchestration related to secure operations | yes: 2 independent reviews to r9 (reviews/d4b-kb-review1.md, -review2.md); d4b r9 (shipped r9) | 25 (+1 briefing); yes: d4b-cards.r6, build needs .r2+ (reviews/d4b-sweeps.md) | 0 | 0 | 0 | No bank file |
| 4.8 | Explain appropriate incident response activities | yes: 2 independent reviews to r9 (reviews/d4b-kb-review1.md, -review2.md); d4b r9 (shipped r9) | 21 (+1 briefing); yes: d4b-cards.r6, build needs .r2+ (reviews/d4b-sweeps.md) | 0 | 0 | 0 | No bank file |
| 4.9 | Given a scenario, use data sources to support an investigation | yes: 2 independent reviews to r9 (reviews/d4b-kb-review1.md, -review2.md); d4b r9 (shipped r9) | 13 (+1 briefing); yes: d4b-cards.r6, build needs .r2+ (reviews/d4b-sweeps.md) | 0 | 0 | 0 | No bank file |
| 5.1 | Summarize elements of effective security governance | yes: 2 independent reviews to r9 (reviews/d5-kb-review1.md, -review2.md); d5 r9 (shipped r9) | 36 (+1 briefing); yes: d5-cards.r6, build needs .r2+ (reviews/d5-sweeps.md) | 0 | 0 | 0 | No bank file |
| 5.2 | Explain elements of the risk management process | yes: 2 independent reviews to r9 (reviews/d5-kb-review1.md, -review2.md); d5 r9 (shipped r9) | 40 (+1 briefing); yes: d5-cards.r6, build needs .r2+ (reviews/d5-sweeps.md) | 0 | 0 | 0 | No bank file |
| 5.3 | Explain the processes associated with third-party risk assessment and management | yes: 2 independent reviews to r9 (reviews/d5-kb-review1.md, -review2.md); d5 r9 (shipped r9) | 20 (+1 briefing); yes: d5-cards.r6, build needs .r2+ (reviews/d5-sweeps.md) | 0 | 0 | 0 | No bank file |
| 5.4 | Summarize elements of effective security compliance | yes: 2 independent reviews to r9 (reviews/d5-kb-review1.md, -review2.md); d5 r9 (shipped r9) | 25 (+1 briefing); yes: d5-cards.r6, build needs .r2+ (reviews/d5-sweeps.md) | 0 | 0 | 0 | No bank file |
| 5.5 | Explain types and purposes of audits and assessments | yes: 2 independent reviews to r9 (reviews/d5-kb-review1.md, -review2.md); d5 r9 (shipped r9) | 22 (+1 briefing); yes: d5-cards.r6, build needs .r2+ (reviews/d5-sweeps.md) | 0 | 0 | 0 | No bank file |
| 5.6 | Given a scenario, implement security awareness practices | yes: 2 independent reviews to r9 (reviews/d5-kb-review1.md, -review2.md); d5 r9 (shipped r9) | 22 (+1 briefing); yes: d5-cards.r6, build needs .r2+ (reviews/d5-sweeps.md) | 0 | 0 | 0 | No bank file |

## Totals
- Objectives: 28 (1.1 to 5.6, from `outline.md`; `course.json` lists domains and chapters, not objectives).
- Chapters: 27 objectives verified, 1 partial (3.4). Shipped chapters lag the source for d2a (r19 vs r23), d2b (r9 vs
  r12) and d3 (r9 vs r11).
- Cards: 822 term cards (plus 28 objective briefings and 5 domain briefings), all in `.r2`+ files. The course package
  was last committed 2026-11-24 (4eaaf5d68); later card revisions (d1 r8, d2 r13 to r20, d3 r9, d4a/d4b/d5 r6) wait
  for the rebuild that goes with the next bank ship.
- Questions: 2,442 written on 273 of 822 cards, in 10 objectives; 2,442 verified (every pass plus oversight, 0 misses);
  1,671 shipped in 6 objectives (1.1 to 2.2). 2.3, 2.4, 3.3 and 3.4 (802 verified questions) are not shipped.
- No questions at all: 18 objectives (2.5, 3.1, 3.2, 4.1 to 4.9, 5.1 to 5.6), 508 term cards; with the uncovered 3.3 and 3.4 cards, 549 of 822 cards have no questions.

## How the counts were made
Scripts in the session scratchpad (not in the repo): `count.mjs` (stamps vs `questionHash`, shipped counts, manifest),
`cards.mjs` (latest card file per prefix, bank coverage of 3.3/3.4, shipped vs source diffs), `gen.mjs` (this table).
Git: `git log` on the bank, stamps, cards, knowledge and public paths.
