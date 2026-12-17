# Bank 3.1 batch C, round 7 review (i3-1-c846fcfa.1)

Independent final read of the one question changed after [[bank-3-1-batchC-r6-review]]. I wrote none of it and edited
nothing (bank, t2, short reasons, stamps). Read whole this session: `b31/wC/src/bank/3-1.json` (all five questions of
card i3-1-c846fcfa), `b31/wC/src/bank/t2/3-1.json`, `b31/wC/short31.json`, the course cards i3-1-c846fcfa and
i3-1-c5b49b60, `d3.md` lines 457 to 469 (risk transference), `decisions-for-3-1.md` (grepped for transfer, credit,
uptime, laptop, accountab, liabil, cost), every shipped bank under `dev/careers/sources/security-plus-sy0-701/bank/`
(every question mentioning insur, warrant or service credit, with its key), the questions the short reason names, the
latest build log (`wC/bsrc.log`, 06:40) and the two blind solves of this exact text (`b31/solveC1a.json`,
`solveC1b.json`). Rules: `bank-review-brief.md` (FIRST CHECK, passes 1 to 4), `bank-clarity-rubric.md` (T1 to T10),
`docs/reviews/2026-11-26-giveaway-calibration.md` (the adopted rewrite line).

Related: [[bank-3-1-batchC-review]], [[bank-3-1-batchC-oversight]].

## Verdict
PASS, both tiers. The text is the r6 replacement with one change: the key now reads "A cyber insurance policy for the
business" (r6 wrote "for the marina", a stem word in the key alone, which would have been a T5 echo). No fix needed.
The short reason for i3-1-c846fcfa is true.

## Source read this session
NIST SP 800-39 (official PDF, nvlpubs.nist.gov, text extracted myself), Task 3-1, "Risk Sharing or Transfer": "Risk
transfer shifts the entire risk responsibility or liability from one organization to another organization (e.g., using
insurance to transfer risk from particular organizations to insurance companies). Risk sharing shifts a portion of risk
responsibility or liability to other organizations", and transfer "reduces neither the likelihood of harmful events
occurring nor the consequences". It also notes self-initiated transfer by purchasing insurance is generally not
possible in the public sector; the marina is a private business, so that limit does not touch this scene. The course's
"part of a risk's impact" is NIST's sharing; the ask says "part", so no conflict.

## The question, item by item

| check | result | reason |
|---|---|---|
| FIRST CHECK (non-expert) | pass, INHERENT | See "Giveaway check" below. |
| Pass 1 facts | pass | Key why hedged and true ("can pay recovery costs and lost income under its terms"; insurer carrying a loss is SP 800-39's own example). Credits why true (credits are tied to the provider's own service level; chapter step 2 "credits for missed uptime"). Warranty why true (a hardware warranty covers faulty parts; malware on working laptops is not a hardware fault). Matrix why true (card c5b49b60: a table of duties; it moves no money). Explain true and matches chapter steps 1 and 2. No absolute a source contradicts. |
| T1 retelling (SHOULD) | pass | Chapter Scenario: a company moves its data center to a cloud provider with uptime guarantees and buys cyber insurance, both transference. Here the provider route is the WRONG answer for this loss; situation and decision both differ. |
| T2 other banks (MUST) | pass | No shipped bank has insurance or service credits as a transference key; the insurance questions in 1-1 to 3-4 use an insurer only as the scene's employer, and i2-3-72607afc.4 uses insurance as a decoy about accountability. `decisions-for-3-1.md` has no row on who carries an attack's cost. The t2 note names a real difference from c846fcfa.4 (provider's service fails there; the customer's own laptops here). |
| T3 read whole (MUST) | pass | Ask, options, whys, detail ("if malware locks the laptops", a stem substring) and explain all fit the marina scene. No why points at "the stem". |
| T4 ids (SHOULD) | pass | Matrix option carries i3-1-c5b49b60 (taught, already a level 1 decoy in c846fcfa.0). Service credits are a concept inside the SLA material, not a card front; warranty has no card. Insurance has a card front in 4.3 (i4-3-0ddaef2e, "Insurance (vulnerability remediation)"), but it is the key, which carries the tested card whose own definition names an insurer; C16 would bar the 4.3 card at 3.1 level 1 anyway. |
| T5 echo, form (MUST) | pass | Key shares no 5+ letter stem or ask word and no near form ("business" and "cyber" are in neither). Build C10 warnings on this question all point at decoys ("booking", "office", "laptops"). All four are noun phrases of one shape, 39 to 47 characters; no odd opening. |
| T6 negation (MUST) | pass | No sentence says what did not happen. "hosted booking app" is a scene fact that makes the credits decoy more tempting, not less. |
| T7 decoys (MUST/SHOULD) | pass | Every option is an arrangement with another party, same form, no hedge on any option, no absolute. Credits and warranty both pay money in their own cases; the matrix is a course term. The stressed facts (lost bookings, the laptops) each touch two or more options. The warranty is the weakest decoy but is not off scene or ruled out by the text: it is a real promise about these very laptops. |
| T8 inside the card (MUST) | pass | .0 definition; .1 which party can carry THIS loss; .2 insurance is transference not mitigation (likelihood unchanged); .3 monitoring step 3; .4 which clause moves an outage's cost (credits key). Credits as a decoy here and the key of .4 is allowed (clearly wrong in this scene). Insurance is the key of .1 and .2 with different deciding facts: within the "no more than 2" SHOULD line. |
| T9 two fit (MUST) | pass | Credits pay only on the provider's service miss and the app keeps running; a standard hardware warranty excludes malware; a matrix moves no cost. Only insurance fits for a knowing reader. |
| T10 taught (MUST) | pass | Chapter step 1 ("who could carry its impact better (... an insurer)"), step 2 (credits for missed uptime, insurance coverage), card definition (shifting impact to an insurer). |

## Giveaway check
- Could a non-expert reach the key? Partly, and both blind solves of this text say a layperson likely could, because
  insurance is the everyday idea of "another party pays for my loss", and "cyber" sits near "malware".
- Why that is not a fail: the adopted calibration line (2026-11-26) leaves a question when "the key is the plain
  meaning of the term or everyday object tested", and the rubric's NOT-a-fail list repeats it. Insurance is the course's
  own named example of transference (card definition, chapter step 1), so the key IS the everyday object under test.
  None of the strong patterns applies: the stem rules out no option, the key does not restate the stem in its words,
  nothing is hedged, and no stem word sits in the key alone. "cyber" is the product's plain name, not a stem word or a
  near form of one, so T5 does not catch it. Credits keep a real "pays money" appeal, so a non-knower is left weighing
  at least two options rather than landing on one.
- Could a knowing reader defend service credits? No: the scene's loss is the customer's own laptops, the hosted app
  keeps running, and credits pay only for the provider's own service misses. Defending them would need a fact the
  stem does not give (the app itself going down).

## Short reason for i3-1-c846fcfa (`short31.json`)
"Its decisions are asked by i2-3-72607afc.4 (accountability for outsourced data stays with the organization),
i3-1-bc669c02.0 and i3-1-bc669c02.1 (vendor contract terms: a right-to-audit clause and a breach notice deadline);
five distinct transference decisions remain here."
- i2-3-72607afc.4 is in shipped `bank/2-3.json`; it asks whether a breach at an outsourced payroll firm is that
  firm's problem; key "It is wrong: the clinic stays accountable for that data". Matches its label.
- i3-1-bc669c02.0 and .1 are in `b31/wA/src/bank/3-1.json` and the bank preview. .0 asks which contract term lets the
  customer examine the vendor's controls (key: a right-to-audit clause). .1 asks which draft term to send back (key:
  breach notice only in a quarterly report; the why asks for a short notification deadline). Both match their labels.
- The card holds five questions (.0 to .4), so "five ... remain here" is right. TRUE as worded.
- Heads-up, not a fail of this question: the 06:40 build (`wC/bsrc.log`) still lists C22 short-card problems for this
  card, because `short31.json` is not yet merged into `src/bank/short.json`. Merge it before the stamp build.

## Rubric gaps (not counted)
- Everyday-product keys at level 1: two blind solvers now say a layperson could pick insurance, yet the calibration
  line and the rubric call that INHERENT. If oversight wants such keys failed, the rubric needs the r6 proposal written
  in ("when the key is an everyday product, at least two decoys share its everyday appeal") with a named type; today
  this question meets that proposal (credits and warranty both pay money), so it would still pass.
- Semantic association between the key and the stem ("cyber" beside "malware") is not covered by T5, which checks
  words and near forms only. Worth a ruling on whether a product name that matches the stem's threat counts.
