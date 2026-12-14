# Writer brief: Security+ question bank, objective 3.4 (resilience and recovery)

Everything in `bank-writer-brief.md`, `bank-writer-brief-2-3.md`, `bank-writer-brief-2-4.md` and
`bank-writer-brief-3-3.md` applies: read them fully first, and `bank-clarity-rubric.md` (tiers MUST and SHOULD, T1 to
T9). This file says what differs for 3.4. Plan: three batches of about 11 cards; each batch is judged by one fresh
reviewer (both tiers AND the fact pass), and the next starts only when MUST fails are about 10% or less (oversight,
2026-12-14).

## Batches
1. Sites and resilience: `i3-4-8f93d34f` High availability, `i3-4-61e60577` Load balancing vs. clustering,
   `i3-4-33c884d9` Site considerations, `i3-4-cd363a96` Hot site, `i3-4-1b23bdb2` Cold site, `i3-4-09c1e446` Warm
   site, `i3-4-381665e2` Geographic dispersion, `i3-4-fe0bb8ca` Platform diversity, `i3-4-08d9118e` Multi-cloud
   systems, `i3-4-9f5839a4` Continuity of operations (COOP), `i3-4-4d012c0f` Fault tolerance vs high availability.
2. Capacity and testing: capacity planning and its three parts, testing, tabletop, fail over, simulation, parallel
   processing.
3. Backups and power: the backup cards, full/incremental/differential, power, generators, UPS.

## What differs
- Course text: package `dev/careers/out/next/security-plus-sy0-701.json`, chapter `dev/careers/out/next/knowledge/d3.md`
  section 3.4 (from "## 3.4" to the end of 3.4). Write `<your src>/bank/3-4.json`, `obj` "3.4". Check with
  `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --src <your src> --package
  dev/careers/out/next/security-plus-sy0-701.json`.
- 3.4 is "explain the importance": most questions put the learner in a scene where a business need (how fast it must
  come back, how much data it may lose, what it costs, which failure it must survive) decides which site, design,
  test or backup fits. Artifacts fit: a recovery plan excerpt, a site comparison table, a test log, a backup schedule,
  a monitoring line. An artifact shows the evidence, never the verdict.
- Earlier banks: read `decisions-for-3-4.md` (backup encryption and key escrow in 1.4, the backout plan and downtime
  in 1.3, the corrective control in 1.1, ransomware recovery in 2.4) and ask only decisions not in it (T2).
- **Every question carries a t2 note** in `<your src>/bank/t2/3-4.json` (`{ "<qid>": "closest: <row or none close>;
  differs: <one sentence>" }`), never a field on the question (the build refuses it). No real difference = no question.
- **Lessons from batch 1** (its fresh review failed 14 of 71 on MUST, docs/reviews/bank-3-4-batch1-review.md):
  - Wrong options come from the SAME decision space as the key (another site type, another COOP part, another
    control at the same provider), never a topic the ask or stem already rules out ("rather than IT restoration"
    with three IT restoration decoys; "removing accounts" with a load balancer as a decoy).
  - No option stands out by its opening: if three options share their first words, the fourth does too, or none do.
    The build's C29 (warn) flags it; clear it as you clear C26/C27, before any reviewer sees the question.
  - **Decoy notes** (oversight 2026-12-14, T7 was the top fail in both review rounds): the t2 entry of each question
    is an object `{ "t2": "closest: ...; differs: ...", "decoys": { "<option text>": "a learner who confuses X with
    Y picks this" } }`, one line per wrong option. A wrong option with no real confusion behind it (absurd, not the
    kind of thing the ask wants, ruled out by the stem) is replaced before review. The reviewer judges the notes.
  - **Stem facts step** (oversight 2026-12-14: all 4 fails of batch 1's final round were a stem fact ruling a decoy
    out, notes and all): after writing the stem, list its hard facts (limits, times, counts, what is already in place)
    in the t2 entry as `"facts": [...]`, then check every decoy against each fact. A decoy that a fact rules out (a
    weekly copy beside a one-day loss limit, "weeks to buy servers" beside "servers are installed") is replaced.
  - **Scope rule** (oversight 2026-12-14: batch 2 failed 25 of 61, 19 on T7, mostly this): a decoy is a real
    confusion INSIDE the ask's scope. An ask that names a scope ("the people part", "a technology measure", "at this
    site") takes only decoys of that scope (other people-side measures, never servers or bandwidth); the decoy note
    names the confusion within it. The build's C30 (warn) flags a decoy naming a word of a sibling scope.

## CONTESTED in 3.4: these overlap, and every stem must carry the detail that settles which
- Hot vs warm vs cold site: the deciding detail is how fast it must run again and what is already there (equipment,
  current data). Never a numeric threshold the sources don't fix ("hot = under an hour"): say "within minutes", "within
  days", and let the scene's need decide.
- High availability vs fault tolerance (no interruption at all vs a brief one); load balancing vs clustering (spread
  load across active nodes vs nodes that take over a shared service); high availability vs disaster recovery sites.
- Geographic dispersion vs a recovery site; platform diversity vs multi-cloud (different technologies vs different
  providers); COOP vs disaster recovery (keeping essential functions running vs restoring IT).
- Facts the card does not settle are checked against primary sources (NIST SP 800-34 for COOP and site types; vendor
  documentation for clustering and load balancing), never exam-prep sites.

## Short cards and shared cards
A card with fewer than 10 sound questions gets a reason in `bank/short.json`; never pad. A card whose decisions an
earlier card asks gets `bank/shared.json` only when the earlier card's questions really test THIS card's concept.

## Where you write
A private source copy in your scratch folder. Write ONLY `<your src>/bank/3-4.json`, `<your src>/bank/t2/3-4.json`
and the short or shared lines. Never edit the repo. Ignore C21 (stamps). Return the count per card, short cards with
reasons, and every fact you were unsure of with the source you checked.
