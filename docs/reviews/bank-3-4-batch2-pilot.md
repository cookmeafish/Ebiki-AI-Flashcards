# 3.4 bank, batch 2: rule 3 pilot (local drafts, one Opus review)

Verdict: rule 3 did not save Claude usage on this batch. The local drafts failed the MUST bar twice as often as Claude's own drafts, and the one review cost more than writing the questions directly. Do not keep it for 3.3 and onward in this form.

Review of the drafts: [bank-3-4-batch2-pilot-review.md](bank-3-4-batch2-pilot-review.md). Earlier Claude-written batch for comparison: [bank-3-4-batch2-review.md](bank-3-4-batch2-review.md).

## What ran
- Cards: ce262a1d, 00a5e857, 2c74369a, 37be8c67, 8d6ad6a0, 596a4f90, d282abd1, a631748a, c30cae00 (the slots left after the 30 questions that passed the earlier review).
- Drafter: the resident Qwen4 llama-server, called directly (thinking off), with the spec, the clarity rubric, the card, its chapter section, the card's existing questions and its failed drafts in the prompt.
- C-checks: the project's mechanical checks, fed back to the model for up to 5 rounds (9 for 00a5e857). 49 questions passed them; 8 never did.
- Review: one Opus reviewer, blind solve first, then the rubric and a fact pass against NIST SP 800-34 Rev. 1, SP 800-84 and vendor docs.

## Results
| measure | local drafts (this pilot) | Claude drafts (batch 2) |
|---|---|---|
| questions reviewed | 49 | 61 |
| MUST fails | 38 (78%) | 25 (41%) |
| fact FAIL / WEAK | 2 / 3 | 0 / 1 |
| blind solve matches key | 46 of 49 | 61 of 61 |
| usable questions | 11 | 36 |

Survivors (not merged into the repo, pending your call): 00a5e857.1 .2, 2c74369a.1, 596a4f90.7 .9, 8d6ad6a0.2, a631748a.3, c30cae00.3 .4, d282abd1.5 .6. They are in the scratch file `pilot34/survivors11.json` with their notes.

Main failure causes (from the review): same decision asked twice on one card (T2/T8, 23 ids, the model's own notes named the sibling and only a format difference), the T7 area-named-ask pattern again (17), two options that fit (T9, 7).

## Cost
| item | Claude ktokens | local |
|---|---|---|
| first lane ticket (spec hidden in tests, rejected) | about 12 | 0 |
| second lane ticket (coder overflowed its 64k context exploring) | about 5 | 3 attempts, no output |
| spec, prompt builder, check loop, monitoring | about 70 | 0 |
| Opus review of 49 drafts | about 264 | 0 |
| direct drafting rounds (42 calls) | 0 | about 99 GPU minutes, 533k prompt and 156k output tokens |
| **total** | **about 350** | |

Writing the same slots directly was estimated at about 300 ktokens with a 41% MUST rate. The pilot spent more Claude tokens for 11 usable questions against an expected 30 or so.

## Problems found
- The lane coder cannot do this work as a ticket: exploring the repo overflowed its 64k context ("Prompt is too long") on every attempt. Direct llama-server calls with everything in the prompt worked.
- Thinking mode spent the whole 24k output budget on reasoning; it has to be off.
- Node fetch times out at 300 s on these calls; curl with a long timeout works.
- The mechanical fix loop works for the C-checks (most cards reached 0 fails in 3 to 5 rounds), but the C-checks do not catch the rubric's judgment rules, which is where the drafts fail.
- The review is the expensive part, and it scales with the number of drafts reviewed, so a 78% fail rate makes the review cost per usable question about 24 ktokens.

## 3.4 state
Not complete. Cards with no questions: 61e60577, 09c1e446, 381665e2 and the 12 backup and power cards (batch 3). Cards below 10 without a short.json reason include 8f93d34f, 33c884d9, cd363a96, 1b23bdb2, fe0bb8ca, 08d9118e, 4d012c0f, 9f5839a4 (batch 1) and every batch 2 card. Nothing was written to the repo bank files.

## If rule 3 is tried again
Gate drafts on cheap checks before the Opus review: a local or scripted T8 check (one decision per question per card, listed in advance in the prompt), and drafting only the slots with an assigned decision. Only then does a single review pay off.
