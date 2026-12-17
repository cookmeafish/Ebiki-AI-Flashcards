# Bank 3.1 batch C, round 6 review (the 2 changed questions)

Independent final read of the two questions changed after [[bank-3-1-batchC-r5-review]]. I wrote neither and did not
edit the bank, the t2 file, the short reasons or the stamps. Read whole: `b31/wC/src/bank/3-1.json` (every question of
cards i3-1-72170fc6 and i3-1-c846fcfa), `b31/wC/src/bank/t2/3-1.json`, `b31/wC/short31.json`, the course cards for
every option's `item` (i3-1-c846fcfa, i3-1-c5b49b60, i3-1-d4d98b74, i3-1-bc669c02), `d3.md` section 3.1 (lines 395 to
410 and 457 to 469), the bank preview for the 3.1 questions the short reason names, the shipped banks
(`dev/careers/sources/security-plus-sy0-701/bank/*.json`, grepped for insurance, insurer and warranty) and
`decisions-for-3-1.md` (grepped for insurance, warranty and transfer). Rules: `bank-review-brief.md` (FIRST CHECK,
passes 1 to 4), `bank-clarity-rubric.md` (T1 to T10), C16 as coded in `src/features/legends/exam/examChecks.js`.

Related: [[bank-3-1-batchC-review]], [[bank-3-1-batchC-r4-review]], [[bank-3-1-batchC-oversight]].

## Verdict
NOT READY TO STAMP. 2 questions read: i3-1-72170fc6.2 PASS both tiers; i3-1-c846fcfa.1 FAIL (MUST, T7 plus the FIRST
CHECK). A complete replacement is given below. The c846fcfa short reason is true in its count but mislabels one of the
ids it names (fix below).

## Sources read this session
- NIST SP 800-39 (official PDF, sp800-39.pdf, text extracted), section 3.3, "Risk Sharing or Transfer": risk transfer
  shifts "risk responsibility or liability" to another organization, "e.g., using insurance to transfer risk ... to
  insurance companies", and "risk transfer reduces neither the likelihood of harmful events occurring nor the
  consequences in terms of harm". Supports insurance as transference (c846fcfa.1 key, the replacement key) and the
  c846fcfa.2 decoy why. Note: NIST's "transfer" is the whole liability and "sharing" a portion; the course's "part of
  a risk's impact" matches NIST's sharing. Every option here says "part", so no contest.
- NIST SP 800-34 Rev. 1 (official PDF, text extracted), section 5.1.6: HA builds in "redundancy and failover processes"
  to "eliminate any single point of failure", and "HA systems cannot be a replacement for a solid backup strategy".
  Supports the 72170fc6.2 key (one server is a single point of failure) and the backups decoy's why.
- Arithmetic: 0.01 percent of 525,960 minutes is 52.6 minutes, so "about 53 minutes" holds and one eight-hour repair
  uses it up about nine times over.
- Teaching: chapter line 405 ("The choice of architecture model sets the ceiling: a single on-premises server cannot
  reach the availability of a service spread across several cloud zones"), lines 458 to 467 (transference, step 1
  "who could carry its impact better (a provider with redundant data centers, an insurer)", step 2 contract terms
  including credits and insurance coverage, insurance is transference not mitigation).

## Per question

| id | verdict | tier, type | finding | exact fix |
|---|---|---|---|---|
| i3-1-72170fc6.2 | PASS | | The r5 fix landed as written: "It falls short until the server gets a faster processor" (55 chars, item null, why and t2 note as proposed). The odd one out is gone: two decoys say the promise holds under a condition, one agrees it falls short for a wrong reason, and the key gives the real reason, so "disagrees with the rest" no longer picks the key. A knowing reader rejects the processor option (speed is responsiveness, not uptime; any failure still waits eight hours). Key wording "A single machine sets a ceiling far below it" shares no distinctive stem word (stem says "one server") and matches chapter line 405 and SP 800-34r1 5.1.6. No hedge pattern, no absolute beside a hedge, lengths 42 to 55. T2 note unchanged and still right (i3-4-8f93d34f.2 adds a server; this judges a promise). | none |
| i3-1-c846fcfa.1 | FAIL | MUST, T7 (decoys the stem rules out) and FIRST CHECK; T6 (SHOULD) | A reader who knows no security reaches the key. "Keeps every system on site" plus "six office laptops" rules out both cloud options by plain reading: an uptime guarantee from a cloud host and cloud storage for shared files plainly do nothing about locked office laptops. The t2 note confirms that sentence's job ("systems kept on site ruling out a hosting provider"), so it is the positive form of the negation tell. The warranty decoy is a weak temptation: everyday knowledge says a hardware warranty pays for faulty parts, not an attack, and even a learner who has only read the card's definition would not weigh it. That leaves insurance, the one option whose everyday meaning is "another party pays for my loss", which is what the stem asks for in plain words. Level 1 answerable: yes, too easily. T8 against c846fcfa.2: not the same deciding fact (.2 turns on likelihood unchanged, transference against mitigation; .1 on which party carries this loss), so no T8 fail, but with insurance as the key of .1 and .2 and a decoy in .4 the card sits at the SHOULD limit; a replacement must not add a fourth insurance turn. T2: no shipped bank and no decisions-for-3-1 row asks which party carries an on-site incident's cost (i2-3-72607afc.4 uses insurance only as a decoy about accountability). Pass 1: facts true (SP 800-39 3.3). | Replace the whole question with the text in "Replacement for i3-1-c846fcfa.1" below. |

## Short reason for i3-1-c846fcfa (`short31.json`)
Current: "Its decisions are asked by i2-3-72607afc.4 (accountability for outsourced data stays with the organization),
i3-4-08d9118e.2 (moving risk to a second provider), i3-1-bc669c02.0 and i3-1-bc669c02.1 (vendor contract terms); five
distinct transference decisions remain here."
- True: every id exists (i2-3-72607afc.4 in shipped 2-3, i3-4-08d9118e.2 in shipped 3-4, i3-1-bc669c02.0 and .1 in
  the 3.1 preview). The card holds five questions (.0 to .4), so "five ... remain here" is right with .1 replaced.
  i2-3-72607afc.4 asks the card's accountability key point. i3-1-bc669c02.0 (right-to-audit clause) and .1 (a breach
  notice term to send back; breach notification duties are in chapter step 2's list of transfer terms) ask contract
  decisions the card's step 2 covers.
- Not true as worded: i3-4-08d9118e.2 does not ask a transference decision. Its key is "Critical apps and backups on a
  second provider" so a dispute with one provider cannot stop the studio, and its explain calls that avoiding "a single
  dependence": provider diversity for resilience. Nothing in it moves impact to another party.
- Fix: "Its decisions are asked by i2-3-72607afc.4 (accountability for outsourced data stays with the organization),
  i3-1-bc669c02.0 and i3-1-bc669c02.1 (vendor contract terms: a right-to-audit clause and a breach notice deadline);
  five distinct transference decisions remain here."

## Replacement for i3-1-c846fcfa.1
Decision (no bank asks it): which party can carry THIS loss. A provider's service credits pay only when the provider's
own service fails; an attack on the customer's own laptops is a cost an insurer can carry. Taught by chapter step 1
("who could carry its impact better (a provider with redundant data centers, an insurer)") and step 2 (credits for
missed uptime, insurance coverage). Not the chapter Scenario (a company moving its data center and buying insurance,
both transference): here the provider route is wrong for the risk, so situation and decision both differ (T1 pass).
Every decoy is an arrangement with another party, two of them pay money, so "pays for a loss" no longer picks the key.
C16: c5b49b60 is already a level 1 decoy in c846fcfa.0 and builds clean; the other decoys are concepts with no card
front (service credits sit inside the SLA card, a later objective, so item stays null under T4's scope rule).

```json
{
  "id": "i3-1-c846fcfa.1", "item": "i3-1-c846fcfa", "obj": "3.1", "slot": 1, "rev": 1, "cardSig": "2oxy5l",
  "kind": "scenario", "level": 1, "pick": 1, "word": "", "neg": false,
  "stem": "A marina owner takes bookings through a hosted booking app that staff open on six office laptops. She worries about the bookings lost and the repair bill if malware locks the laptops, and wants another party to carry part of that cost.",
  "bullets": [],
  "ask": "Which arrangement shifts part of that cost to another party?",
  "artifact": null,
  "options": [
    {"t": "A cyber insurance policy for the marina", "ok": true, "item": "i3-1-c846fcfa",
     "why": "An insurer is a party able to carry the cost of an attack on the marina's own laptops; a cyber policy can pay recovery costs and lost income under its terms."},
    {"t": "Service credits in the booking app's contract", "ok": false, "item": null,
     "why": "Credits pay when the provider's own service misses its uptime target; here the app keeps running and the marina's laptops are what stop."},
    {"t": "A hardware warranty on the office laptops", "ok": false, "item": null,
     "why": "A hardware warranty covers faulty parts; cleaning malware off working laptops is not a hardware fault, so the cost stays with the marina."},
    {"t": "A responsibility matrix with the app's provider", "ok": false, "item": "i3-1-c5b49b60",
     "why": "A responsibility matrix splits security duties; the office laptops stay the marina's own duty, and it moves no cost to the provider."}
  ],
  "detail": "if malware locks the laptops",
  "runner": null, "edge": null,
  "explain": "Transference starts by naming the risk and the party able to carry its impact. A provider's credits cover failures of the service it runs; an attack on the customer's own laptops is a cost an insurer can carry.",
  "source": {"card": "definition", "chapter": "Architecture considerations: risk transference"}
}
```

Lengths: 39, 45, 40, 47 characters. t2 note: "closest: i3-1-c846fcfa.4 (which clause moves an outage's cost to the provider);
differs: there the provider's own service fails, here the loss comes from an attack on the customer's own laptops, so
provider credits do not apply and an insurer is the party able to carry it. Not i3-1-c846fcfa.2 (insurance leaves
likelihood unchanged) nor i2-3-72607afc.4 (accountability stays)." Decoy notes: credits "a learner who links any
downtime with provider credits picks this"; warranty "a learner who reads any promise about the laptops as a transfer
picks this"; matrix "a learner who mixes up splitting duties with shifting cost picks this". Facts: "bookings run in a
hosted app", "the laptops are the marina's own", "worry: lost bookings and repair bill if malware locks the laptops",
SP 800-39 section 3.3 on insurance as transfer.

My judgment of the replacement by the rubric: T5 pass (the key shares no distinctive stem word; decoys echo "booking"
and "laptops", which points away from the key); T6 pass (no sentence rules an option out; "hosted booking app" is a
scene fact both the credits decoy and the matrix decoy depend on, and it makes the credits decoy MORE tempting, not
less); T7 pass (each decoy is a real arrangement with another party that a knowing reader must weigh; the stressed
fact "lost bookings" touches the key and the credits decoy, "laptops" the warranty and the matrix); T8 pass at the
SHOULD limit (insurance is the key here and in .2, but the deciding facts differ); T9 pass (a provider's credits do
not pay for the customer's endpoints; a standard hardware warranty excludes malware; a matrix moves no money); T10
pass (chapter step 1 and step 2). Residual risk: "cyber" in the key sits near "malware" in the stem; that is the plain
meaning of the product, which the rubric does not fail, but run it through one blind solve before the stamp.

## Rubric gaps (not counted)
- A positive scene sentence whose only job is ruling out options ("keeps every system on site") is T6 SHOULD by the
  rubric, but when it removes two of three decoys it is what makes the question a T7 MUST. A line in T6 saying "a
  positive exclusion that removes two or more decoys is MUST" would make the tier plain.
- Insurance as a level 1 key: an option whose everyday meaning is "another party pays for my loss" answers any ask
  phrased as "another party carries the loss" without security knowledge. Worth a rubric line: when the key is an
  everyday product, at least two decoys must share its everyday appeal (here: both pay money or involve another party).
- Short reasons: the build checks that each named id exists, not that it asks the card's decision. i3-4-08d9118e.2
  passed every round with a label that does not match its key.
