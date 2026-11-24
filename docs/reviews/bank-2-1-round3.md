# Question bank 2.1, round 3 review: pass 1 and pass 3 on the 8 round 2 fixes

Reviewer: an agent that did not write or earlier review these questions. Date: 2026-11-24. File
`dev/careers/sources/security-plus-sy0-701/bank/2-1.json` (187 questions). Checked: each of the 8 ids carries the
exact fix text from [round 2](bank-2-1-round2.md), the round 2 point is answered, no new problem and no restated
absolute, and the two replaced questions test a decision no other 2.1 question tests in a similar scene. No question,
stamp or bank file was edited; bank-stamp.mjs was not run.
Related: [round 2](bank-2-1-round2.md), [plan](../plans/2026-11-16-exam-format-questions.md) (B3, B4, style guide).

## Sources read
- The 2.1 cards in `dev/careers/sources/security-plus-sy0-701/cards/d2-cards.r7.json` (Level of sophistication,
  Ethical) and the option items outside or beside them in `public/careers/security-plus-sy0-701.json`
  (i2-1-fe8ab197 Financial gain, i2-1-aacde5b1 Blackmail, i2-3-0a880ba1 Zero-day, i2-5-7397fe38 Least privilege).
- `public/careers/security-plus-sy0-701/knowledge/d2a.md` section 2.1: attribute confusions (line 128: "An insider
  can be unskilled yet dangerous, because access substitutes for skill") and the ethical hacking steps (lines
  205 to 213: "Report findings to the owner, giving time to fix them before any public disclosure").
- No primary web page was opened this session.

## Totals
| Result | Count |
|---|---|
| Reviewed | 8 |
| PASS both passes | 8 |
| FAIL | 0 |

## Per question
| id | fix applied exactly | p1 | p3 | notes |
|---|---|---|---|---|
| i2-1-765d31b4.3 | yes (options[2].why) | PASS | PASS | "A state would not" claim gone; the new why argues only cost. |
| i2-1-28f3af6b.8 | yes (options[1].why) | PASS | PASS | No absolute about states; personal grievance is the deciding clue, matching the key and explain. |
| i2-1-b0dd9537.8 | yes (options[2].why) | PASS | PASS | Rests on evidence in the note, not on what states never do. |
| i2-1-2cf358a6.4 | yes (options[2].why) | PASS | PASS | "with no intent to harm" now matches d2a.md (shadow IT intent is convenience). |
| i2-1-34d297c4.4 | yes (stem, detail, options[2].why) | PASS | PASS | The stem now says "insider", so the key why "An internal actor" and the explain "Position comes first" hold; stolen credentials no longer fit. Zero-day why is "rarely". Runner 0 and edge still fit. |
| i2-1-f924dd16.9 | yes (options[3].why) | PASS | PASS | "often well funded", as the chapter and card say. |
| i2-1-8023de74.3 | yes (replacement, key at C) | PASS | PASS | See uniqueness below. Key and explain match d2a.md line 128 and the card ("single groups vary"). |
| i2-1-7bd60b6b.2 | yes (replacement, key at D) | PASS | PASS | See uniqueness below. Key matches d2a.md step 3 and the card ("permission and disclosure"). |

## Uniqueness of the two replacements (compared against all 187)
- **8023de74.3** decides that sophistication is rated from what an insider did, so a skilled insider is rated high
  despite being internal. Nearest neighbors: 34d297c4.2 (low-skill insider, pick the full profile), 34d297c4.3
  (position explains a low-skill insider's success), 34d297c4.6 (correction form, but motive vs attribute),
  595d0ac6.7 (ranking caveat, no actor profiled), 8023de74.4 and .8 (stealth marks high skill, outside actors, no
  position trap). None asks to correct a position-based skill rating. The round 2 twin with 595d0ac6.7 is gone.
- **7bd60b6b.2** decides the disclosure timing after a report (wait for the fix). Nearest neighbors: 7bd60b6b.5
  (rules list: authorization and reporting; "publish before the owner hears" is a distractor there, a different
  moment), 7bd60b6b.6 (which motivation a policy follower has), 7bd60b6b.4 and aacde5b1.5 (money for silence is
  not ethical / not espionage). None asks what to do after the owner already knows. The round 2 twin with
  7bd60b6b.6 is gone.

## Soft notes (no fix required)
- 7bd60b6b.2 option "Publish the flaw now to warn users": full disclosure is a known school of thought, but the stem
  places the researcher under a published bug bounty program, whose terms normally bar publishing without the
  vendor's consent, and the chapter states the timing rule directly. One defensible answer stands. Optional why:
  "Publishing before the fix breaks the program's terms and hands attackers the flaw while users are still exposed."
- 8023de74.3 key "Rate her skill high": a log-erasing script is skill well above "low"; "high" is fair against the
  draft's "low" and no option offers a middle level.

## Not verified
- No primary source page was opened; facts were judged on the chapter and cards.
- The two replacements have not been run through build-bank.mjs or blind solved here. Option lengths checked by
  hand: 8023de74.3 38 to 43 characters, 7bd60b6b.2 28 to 38 (key 33), no length tell.
