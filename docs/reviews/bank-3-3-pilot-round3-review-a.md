# Bank 3.3 pilot, round 3, review A: changed questions only

Date: 14 December 2026. Same reviewer as round 2 (docs/reviews/bank-3-3-pilot-round2-review-a.md). Judged by
dev/careers/briefs/bank-clarity-rubric.md. Blind picks were saved to
/tmp/claude-1000/s/787807346055/scratchpad/p33/r3-p2-solve.json before the keyed file was opened.

## Totals
- Questions judged: 19 (17 changed, ce081e9d.0 with a new decoy, new c9e2e81c.7).
- Pass 2: 19 of 19 match the key, all sure, no "two could fit".
- Pass 3: 0 FAIL of 19.
- The six drops are applied: c9e2e81c.2, 413e22f2.4, e4630a19.6, a017f61f.0, a017f61f.6 and 4e539371.4 are no
  longer in the bank.

## Writer departures from the round 2 wording
- c9e2e81c.4, role "security analyst" instead of "network analyst": acceptable. It removes a word the key alone would share (T5).
- 5cffdf3b.3, key says "filters", not "queries": acceptable. The stem says "query", so this removes the echo.
- a3ea2955.1, the likelihood decoy's why no longer says "impact rather than likelihood": acceptable. The ask's
  "mainly" still settles it, and the new why makes no contested claim.
- ce081e9d.0, sovereignty option replaced by "Whether people or only machines can read the data" (item
  i3-3-2670b1ac): acceptable. This is what T4 asks for: a decoy the lesson has taught, not a null id. It is a sibling
  definition in its own words.
- c9e2e81c.7, new, level 1: acceptable. It asks a different decision from 009bbb13.5 (which control protects
  couriered tapes) and from c9e2e81c.3 (a copy over a network inside one room). See the rubric gaps for its overlap
  with c9e2e81c.1 and an accuracy point for pass 1.

## One row per question
id | p2 | p3 | rubric type | exact fix

i3-3-ce081e9d.0 | pass | PASS | none | None.
i3-3-ce081e9d.3 | pass | PASS | none | None. The explain fix was applied as written. See the rubric gaps for the "offices" decoy.
i3-3-009bbb13.2 | pass | PASS | none | None. The ask now names the cloud folders.
i3-3-c9e2e81c.4 | pass | PASS | none | None. Applied as written apart from the accepted role change.
i3-3-c9e2e81c.7 | pass | PASS | none | None.
i3-3-413e22f2.0 | pass | PASS | none | None. Geolocation and sovereignty ids are set.
i3-3-413e22f2.5 | pass | PASS | none | None. Applied as written. The runner is marked partly, and the edge is present. It is not T1: the chapter's comparison scenario names the law, while this artifact shows the technical rule, so the decision differs. It still needs its two MOST blind solvers.
i3-3-e4630a19.9 | pass | PASS | none | None. The negation clause is gone and Tokenization is replaced by Segmentation.
i3-3-5cffdf3b.2 | pass | PASS | none | None. Only the token decoy's why changed. It no longer claims a token hides all digits, and it adds no new problem.
i3-3-5cffdf3b.3 | pass | PASS | none | None.
i3-3-4e539371.3 | pass | PASS | none | None. The Encryption decoy is excluded by "the real number must live in one secured system elsewhere", a requirement a knowing reader maps.
i3-3-4e539371.6 | pass | PASS | none | None. The security lead is now introduced in the stem, and all four options are instructions.
i3-3-4e539371.7 | pass | PASS | none | None. The decoy became "Unsalted hashes of card numbers". This is correct, since salted hashes would not link visits, and it adds no tell.
i3-3-441adeab.4 | pass | PASS | none | None. See the rubric gaps for the hedged key.
i3-3-a3ea2955.1 | pass | PASS | none | None.
i3-3-a3ea2955.9 | pass | PASS | none | None. The key now starts "Its own keys", like the decoys.
i3-3-00111565.3 | pass | PASS | none | None.
i3-3-00111565.8 | pass | PASS | none | None. See the rubric gaps for the null logging id.
i3-3-00111565.9 | pass | PASS | none | None.

## Rubric gaps (not counted)
1. ce081e9d.3: the decoy "Disk encryption covers data sent between offices" brings in offices, which the scene does not
   have. Read as a general (false) claim about disk encryption it is not T3. It is off scene, but two other decoys
   stay plausible, so T7 does not apply ("the key is the only one left"). Suggested optional fix: "Disk encryption
   covers data crossing the host's network" (why: "Disk encryption covers stored data; data crossing a network needs
   transport encryption, and the snapshot copied memory."). Rubric question for oversight: does one off scene decoy
   among plausible ones fail?
2. c9e2e81c.7 and c9e2e81c.1: the decoy "Data on removable media while someone carries it" in .1 is the deciding point
   of .7. T8 does not say whether a decoy of one question counts as a decision already asked. Separately, for pass 1:
   the key rests on the course rule that carried media stay data at rest. Some outside guidance calls shipped media
   "in transit", so pass 1 should confirm it is not CONTESTED (the decoy "Both" has outside support).
3. c9e2e81c.4 "The site's certificate had expired" and 00111565.8 "Audit logging of supplier changes" both have item
   null. Certificates have 1.4 cards, and 00111565.3 gives its logging option the id i3-3-00111565. T4 does not say
   whether a concept from another objective, or a step inside a card, must carry an id.
4. 441adeab.4: the key is hedged ("can ... with enough effort") and the decoys are definite claims that are not
   sweeping absolutes. T7 names only "sweeping absolutes beside a hedged key". I judged it a pass because a non-knower
   cannot rule out the signing or source code claims.
