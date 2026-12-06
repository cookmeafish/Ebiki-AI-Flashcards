# Bank 2.4 review r10 (5 questions)

Scope: the 5 ids rewritten by [review r9](bank-2-4-review-r9.md). The blind solve
([bank-2-4-r11-blind-solve.json](bank-2-4-r11-blind-solve.json)) got 5 of 5 right and confident. Each solver note was
judged against the [giveaway calibration](2026-11-26-giveaway-calibration.md). Each question was compared with the
**Scenario:** paragraphs, worked examples and common confusions in dev/careers/out/next/knowledge/d2b.md section 2.4,
with the other questions on its card, and (by scene words) with bank/1-1.json to 2-4.json.

## Totals
- Reviewed 5. Pass p1, p3 and p4 as they stand: 4. FAIL: 1 (p1). Rewritten: 1 (one why line). Dropped: 0.
- Proof: the fix (`/tmp/claude-1000/s/787807346055/scratchpad/r10w/fixes.mjs`, drops empty) was applied with
  `.scratch/bank-2-4/apply-fixes.mjs` to a copy (`/tmp/claude-1000/s/787807346055/scratchpad/r10src`).
  `build-bank.mjs --preview --allow-short --src <copy> --package dev/careers/out/next/security-plus-sy0-701.json` gave
  "2375 questions ... no problems". The preview was then rebuilt from the repo source: "no problems". The repo bank was
  not edited.
- Primary sources read this session (p4): NIST SP 800-107 Rev. 1, sections 4.1 and 5.1 (collision resistance strength
  is L/2, second preimage strength L; a 96-bit truncated digest gives 48 bits of collision resistance). This settles
  f97f4f0b.6. CSRC glossary, "Trojan horse" (SP 800-12 Rev. 1 via CNSSI 4009, SP 800-28): a program that looks useful
  but hides a harmful function, and installation by the user is not part of the definition. This supports the
  2b3c7b1d.2 fix and the 2.4 sweep's "usually relies on the user".

## Solver notes weighed against the calibration
- 2b3c7b1d.2 "stem rules out every decoy": the stem never says "no user action" or "no host file". It gives a flaw in
  a network service, and only a reader who knows that worms spread that way can use it. Ransomware drops out on plain
  meaning, and virus, worm and Trojan stay open for a non-knower. That narrows to three, so it is not a tell. Not a
  retelling: the chapter's worm scenario turns on "no user logged in". This one turns on the exploited service and
  the timing.
- cb64fc0e.3 "only record that explains the outage": INHERENT. An environmental attack means attacking the conditions
  servers run in, and the key is the plain meaning of the term tested. The filter change is a cooling decoy and needs
  the reader to weigh planned work against an attack. Not a retelling: the chapter's scenario is a set point changed
  through a portal, and this one is physical tampering. No scene reuse inside the card (.6 is a humidity log, .8 a
  resilience choice).
- 845c48e2.2 "registration detail echoes the answer": INHERENT. The key "Domain hijacking" shares no word with the
  stem, which says "web name", not "domain". Mapping a changed registration to hijacking, rather than to poisoning,
  is the knowledge being tested. Not a retelling: the chapter's scenario is a changed mail record after a stolen
  hosting login.
- f97f4f0b.6 "no strong tell": agreed. The repeated parts point to decoy A.
- ceb40b27.4 "only option explaining both signs": WEAK. Reading two indicators together is the course's own method,
  and a non-knower can't tell whether blocked updates point to malware or to the outage runner, so it narrows only to
  two. Not a retelling: the chapter's scenario pairs missed updates with blocked C2 lookups, and this one pairs them
  with a large transfer to a new host and asks for the conclusion.

## Verdicts

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-4-2b3c7b1d.2 | FAIL | PASS | PASS | Trojan why: "A Trojan needs someone to install a disguised program". This repeats an absolute the 2.4 sweep corrected (the chapter: "usually depends on a person"; the CSRC glossary definition does not require a user) | Trojan option why: "A Trojan usually relies on someone installing a disguised program; the sensors were reached through a service flaw." Everything else unchanged. |
| i2-4-cb64fc0e.3 | PASS | PASS | n/a | INHERENT (key is the plain meaning of the term), not a tell | none |
| i2-4-845c48e2.2 | PASS | PASS | n/a | INHERENT; explain already uses "as cached answers expire" | none |
| i2-4-f97f4f0b.6 | PASS | PASS | PASS | none; numbers match SP 800-107 Rev. 1 | none |
| i2-4-ceb40b27.4 | PASS | PASS | n/a | WEAK only (narrows to two) | none |

## Still weak (for the next reader)
- 2b3c7b1d.2: the "same unknown program on many devices" frame is close to the chapter's worm scenario ("same unknown
  service"). The deciding clue is different, so it is kept.
- cb64fc0e.3: a reader who knows no security can reach the key by asking which finding causes heat. It is kept
  because the calibration treats a key that is the plain meaning of the term as inherent.
