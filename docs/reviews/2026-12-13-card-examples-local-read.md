# Card examples: local read of all 855 course cards (owner-fixes item 8), 2026-12-13

Reader: Qwen4 (local-qwen4-uncensored) on its own llama-server per GPU turn, `dev/careers/local/card-examples.mjs`,
4 chunks of 200 + 55, about 20 minutes. Every card got an answer: 845 NO, 10 YES (abstract). Raw output:
`dev/local-tasks/card-examples-flags.jsonl`. Claude read every flag:

| Card | Term | Verdict |
|---|---|---|
| d1-cards.r7 #3 | Technical control | keep: a category card's best example is its real members (OS permissions, antivirus, firewall rules, disk encryption) |
| d1-cards.r7 #4 | Managerial control | keep: same reason |
| d1-cards.r7 #6 | Physical control | keep: same reason |
| d1-cards.r7 #15 | CIA triad | keep: each goal tied to a concrete mechanism |
| d1-cards.r7 #90 | Encryption algorithms | keep: names real algorithms and which are outdated |
| d1-cards.r7 #95 | Key management system | keep: a cloud service creating, rotating and auditing storage keys |
| d3-cards.r8 #58 | Firewall types | keep: where each firewall sits (internet edge, in front of a public web app) |
| d4a-cards.r5 #57 | Identification methods | keep: a concrete mix of four named methods |
| d4a-cards.r5 #133 | Block rules (web filter) | keep: a specific rule with an exception |
| d5-cards.r5 #3 | Policies | WEAK: close to restating the definition. Candidate for a sharper example (a named policy and what it requires), through the course process (two independent reviews, build check) |

Result: 0 wrong, 1 weak. Limit: Qwen4's NO is not proof. On the 2026-12-12 screening test it missed most real
flaws (SHARED-FACTS), so the other 845 are unconfirmed by this pass. With the 2026-12-09 pattern scan (52 suspects,
all concrete), item 8's "full read by a reader that did not write them" is still not done to Claude's standard.

## Independent Claude read of all 855 (same day, blind to the local verdicts)
A Claude reader that did not write the cards read every example (READ 855 of 855) and flagged 13. The two reads
barely overlap, which is why the local NO was not taken as proof. Claude's verdicts:

| Card | Term | Flag | Verdict |
|---|---|---|---|
| d1-cards.r7 #105 | Blockchain | abstract | rewrite |
| d4a-cards.r5 #23 | Deployment models (mobile) | abstract | rewrite |
| d5-cards.r5 #31 | Government entities | abstract | rewrite |
| d5-cards.r5 #102 | Consequences of non-compliance | fluffy | rewrite |
| d5-cards.r5 #105 | Reputational damage | abstract | rewrite |
| d4b-cards.r5 #10 | Attestation | wrong? | fact check first: the card's definition uses the SY0-701 identity meaning, which the example follows |
| d1-cards.r7 #60 | SOP | abstract | keep: names the change SOP and its steps |
| d4b-cards.r5 #53 | Automation benefits | fluffy | keep: a fair illustration |
| d4b-cards.r5 #61 | Other considerations | abstract | keep: a specific one-engineer script |
| d5-cards.r5 #40 | Risk assessment | abstract | keep: shows the recurring and ad hoc cadence the card is about |
| d3-cards.r8 #1, #37, #38 | 3.1, 3.2 overviews | abstract | keep: objective overview cards |

Plus Policies (d5-cards.r5 #3) from the local read: rewrite. Rewrites go through the course process (writer, a
different reviewer per change, `build-career` no problems) as new card revisions; the shipped package is rebuilt with
the next ship.

## Rewrites done (same day)
Seven examples rewritten (the six above plus Attestation) by one writer, each checked by a different reviewer against
primary sources (GDPR Art. 83(5); the 2024 Federal Register CMMC rule, which bases Level 2 on NIST SP 800-171). The
reviewer's two fixes were applied: Blockchain names where the stored hash sits, and Attestation shows BOTH senses the
card defines (an in-person ID check before an admin account, and a quarterly access confirmation), since the term is
contested (the objectives list it undefined; study sources differ) and the old scene repeated the Identity proofing
card. New revisions: d1-cards.r8, d4a-cards.r6, d4b-cards.r6, d5-cards.r6 (only the example lines changed).
`build-career` in a throwaway copy: no problems; the shipped package is rebuilt with the next ship.
