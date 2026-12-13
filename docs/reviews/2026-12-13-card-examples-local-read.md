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
