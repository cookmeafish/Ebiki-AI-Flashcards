# Bank 3.1 batch C review, round 2 (architecture considerations, 12 cards, 49 questions)

Fresh reviewer: I wrote none of these questions and did not do round 1. Passes 1 (accuracy, CONTESTED), 3 (clarity by
`dev/careers/briefs/bank-clarity-rubric.md`, T1 to T10, both tiers, the giveaway FIRST CHECK on every question) and 4
(facts against primary sources) on all 49, the rewritten ones most closely. Nothing in the bank was edited. File
reviewed: `b31/wC/src/bank/3-1.json` (batch C ids only), its t2 notes `b31/wC/src/bank/t2/3-1.json` and
`b31/wC/short31.json`. Compared with round 1 (`docs/reviews/bank-3-1-batchC-review.md`), batches A and B of 3.1, the
card text and chapter `d3.md` section 3.1.

Related: [[bank-3-1-batchC-review]], `dev/careers/briefs/bank-clarity-rubric.md`.

## Summary
- MUST fails: **11 of 49 (22.4 percent)**, down from 20 (40.8 percent) in round 1 but still above the 10 percent target.
- Round 1 fixes: most were applied well (ed0f0cd2.2, 72170fc6.1, 72170fc6.2, f0fa565c.2, 8d1baaea.3, daf6e87f.2,
  3c8bd353.2, 3c464e9d.2, c846fcfa.1 to .4, 9d816ccd.2, 9d816ccd.3, 27b1cde0.1, 27b1cde0.3, 32c73a1a.1, 32c73a1a.2 now
  pass on MUST). The new MUST fails are mostly new tells the rewrites brought in: a shared word the key alone lacks
  (27b1cde0.2 "each button"), a stem word or synonym in the key alone (8d1baaea.1, 3c8bd353.3), decoys the stem rules
  out by plain reading (3c464e9d.1) and key length (daf6e87f.3, 32c73a1a.3).
- Two fails round 1 missed on unchanged questions: 72170fc6.3 (odd one out) and f0fa565c.1 (a why that cites "the
  stem", T3).
- Pass 1 / 4 fails: 1 (daf6e87f.1, the region decoy's why reasons wrongly). The round 1 CONTESTED fail on
  3c8bd353.1 is fixed: the key no longer says elasticity requires automation.
- SHOULD fails: 4 findings on 4 questions (3 questions fail SHOULD only).
- T10: no fails. Every key and deciding fact is taught by the card or the 3.1 chapter.
- Short reasons: all 12 TRUE; every named id exists and asks the decision named.

## Sources read this session
- NIST SP 800-34 Rev. 1 (full text, read in the extracted copy of the official PDF): section 5.1.6, HA "is a process
  where redundancy and failover processes are built into a system", "an uptime of 99.999 percent or higher", "duplicate
  hardware and special failover software to eliminate any single point of failure", "should be considered only for
  those systems that cannot tolerate downtime", "cannot be a replacement for a solid backup strategy"; RTO "defines the
  maximum amount of time that a system resource can remain unavailable".
- NIST SP 800-160 Vol. 2 Rev. 1 (full text): Diversity, "Use heterogeneity to minimize common mode failures";
  cyber-resilient systems "continue to operate in a degraded or debilitated state".
- NIST SP 800-39 (full text), Risk Sharing or Transfer: "risk transfer reduces neither the likelihood of harmful events
  occurring nor the consequences in terms of harm".
- NIST CSRC glossary, "rapid elasticity" (quoting SP 800-145): "elastically provisioned and released, in some cases
  automatically, to scale rapidly outward and inward commensurate with demand". I read the glossary entry, not the
  SP 800-145 PDF itself.
- NIST CSRC glossary, "resilience": SP 800-39 "continue to operate under adverse conditions or stress", SP 800-30
  Rev. 1 "continue to operate while under attack", CNSSI 4009 / SP 800-37 "withstand and recover rapidly".
- Arithmetic checked by hand: 30 day month = 43,200 minutes; 99 percent allows 7.2 hours, 99.9 percent 43.2 minutes,
  99.99 percent 4.32 minutes; 99.99 percent a year allows about 52.6 minutes (one eight-hour repair exceeds it).
- WEAK on pass 4 (no primary source read; the chapter teaches them, so T10 passes): service-level health checks versus
  machine heartbeats (ed0f0cd2.2), cloud versus owned cost (8d1baaea.1, .3), inspection latency (daf6e87f.1), serverless
  start-up delay (daf6e87f.3), network scans waking battery devices (a decoy why in 27b1cde0.2).

## Fails (MUST first, then SHOULD)
Option texts in fixes are within 60 characters. Items stay as stored unless named.

| id | tier, type | problem | exact fix |
|---|---|---|---|
| i3-1-17ca7779.1 | MUST, T7 | Two decoys fall to a reader with no security knowledge: "Score a third model until one wins on every factor" is an absurd process and "Choose the cheaper model, since cost settles it" a sweeping absolute; the choice is really between the key and "best total score". The key's "it" also has no clear referent. | Key text: "Rank the factors by the claims system's main priority". Replace the cost option with `{"t": "Choose hybrid so each factor gets its higher score", "item": "i3-1-d0a513de", "why": "Hybrid mixes both but adds seams of its own; it does not win every factor, and the priority still decides."}`. Replace the third-model option with `{"t": "Have an outside consultant score both models again", "item": null, "why": "A new scorer gives new numbers but the same split; the board still has to agree which factor matters most."}`. Keep "Choose the model with the best total score". |
| i3-1-72170fc6.3 | MUST, T5 | Odd one out (missed in round 1): all three decoys end "with (automatic) failover" and the key alone lacks it; the key (31 characters) is also far shorter than every decoy (41 to 48). | Replace "Two servers in one room with automatic failover" with `{"t": "One server with a hot standby kept in sync", "item": null, "why": "A hot standby is redundancy that shortens outages staff can already wait out, at double the hardware cost."}`. Key text: "One server, with nightly backups to restore from". Runner stays the separate-zones option. |
| i3-1-f0fa565c.1 | MUST, T3 | The Microservices why says "the stem names no such split" (a why that refers to the stem; missed in round 1). | Microservices why: "Microservices are one way to build a system that can fail in parts; this design keeps going by switching to a read-only mode." |
| i3-1-8d1baaea.1 | MUST, T5 | The key alone repeats the stem's "already" ("already runs a staffed data center" / "space it already has"), which points a non-expert straight at it. | Key text: "Owned servers housed on its own premises". Key why unchanged. |
| i3-1-daf6e87f.1 | MUST, pass 1 | The region decoy's why reasons wrongly: uploads and a scheduling site tolerate delay that live video does not, so "they work as before" does not show distance is not the cause. The real reason is that the lag began with the gateway. | Why of "Video servers hosted in a nearer region": "The lag began when the gateway was added; the distance to the servers did not change." |
| i3-1-daf6e87f.3 | MUST, T5 | Length tell: the key (60 characters) is much longer than every decoy (40 to 48). | Key text: "Start-up of a function environment left idle". Why unchanged. |
| i3-1-3c8bd353.1 | MUST, T7 | Two options make the same claim ("Fully elastic, since ..."), so a test-wise reader drops both, then picks the one qualified verdict ("Not fully") over the absolute "Not scalable". The key is also the longest option (59 against 43 to 49). | Options: key `{"t": "Scalable, not fully elastic: scaling down is manual", "item": "i3-1-3c8bd353"}` (why unchanged); `{"t": "Elastic, since added servers arrive with no person", "item": "i3-1-3c8bd353", "why": "Automatic growth is half of elasticity; elasticity also scales back down on its own, quickly."}`; keep "Not scalable, since a person changes the capacity" (text may read "...removes the capacity"); `{"t": "Scaled up, since capacity grows before each holiday", "item": "i3-1-3c8bd353", "why": "Adding servers is scaling out; scaling up means a bigger machine, and the gap here is the late, manual scale down."}`. |
| i3-1-3c8bd353.3 | MUST, T5 | The key alone echoes the stem's trigger: stem "one new customer can triple the load", key "added as each new client arrives" (a synonym in the key alone). | Key text: "Cloud servers added within minutes as load grows". Why unchanged. |
| i3-1-3c464e9d.1 | MUST, T7 | The stem says rebuilding "by hand ... takes about a week", and every decoy names itself as hand work ("copied by hand", "a printed checklist each engineer follows", "share the hand work"), so plain reading rules all three out. | Options: key unchanged; `{"t": "Golden VM images loaded onto each lab host", "item": null, "why": "Images speed up each host, but the 40 networks' wiring and settings are still set up one at a time, over days."}` (runner); `{"t": "Twice as many engineers on the overnight shift", "item": null, "why": "More people halve the work at best; rebuilding 40 networks step by step still takes days."}`; `{"t": "A remote console that reaches every lab from one desk", "item": null, "why": "Remote access saves walking between labs, but each network is still rebuilt step by step from the guide."}`. Edge: "Only automation from a template rebuilds every lab in hours; images speed one part but leave the rest done step by step." |
| i3-1-27b1cde0.2 | MUST, T5 | Odd one out (select TWO): all three decoys say "each button" and neither key does. | Key 1 text: "Watching each button's traffic from the network". |
| i3-1-32c73a1a.3 | MUST, T7 and T5 | The policy "must be unable to read patient readings" is plain English for encryption, and the key is the only option about encryption, so a non-expert picks it; the key (58 characters) is also far longer than the decoys (34 to 41). | Key text: "A processor fast enough to encrypt every reading" (why unchanged). Replace "A tamper-evident case on each unit" with `{"t": "A ward gateway that encrypts readings sent onward", "item": null, "why": "The gateway encrypts only past itself, so readings still cross the ward network to it in plain text."}`. Replace "A password on each unit's settings menu" with `{"t": "A wired port on each unit instead of wireless", "item": null, "why": "A cable keeps readings off the air, but anyone who captures ward traffic can still read them."}`. Keep the VLAN option. |
| i3-1-f0fa565c.3 | SHOULD, T7 | "The broken part needed a bigger machine" is dropped by plain reading; "Interfaces added between the services" is a fragment, not a statement the ask asks for. | Replace the bigger-machine option with `{"t": "The services were not split into separate containers", "item": "i3-1-c20a9533", "why": "Containers isolate each service's software, but services in containers still stop if storage they all use fails."}`. Interfaces option text: "The split added interfaces between the services". |
| i3-1-8d1baaea.2 | SHOULD, T7 | Still as in round 1: the stem facts (public data, weekly rebuild) touch only the key; nothing makes a budget decoy tempting. | Add to the stem: "The yearly security budget still has 60,000 dollars unspent." |
| i3-1-3c8bd353.2 | SHOULD, T7 | The stem explains the mechanism only the key fixes ("so adding capacity means running more copies of all of it"). | Stem second sentence: "The site is built as one monolithic application." |
| i3-1-27b1cde0.2 | SHOULD, T1 | Still keeps the chapter's power-and-compute scenario (a fleet of battery devices; controls placed elsewhere; an agent the closest wrong) with its decision; only the device changed. | Keep the T5 fix above; to clear T1, make the decision turn on the new point (the network scan that still spends battery) or move the constraint from battery to a device that cannot take software at all. |

## PASS (35)
i3-1-ed0f0cd2.0, i3-1-ed0f0cd2.1, i3-1-ed0f0cd2.2, i3-1-ed0f0cd2.3, i3-1-17ca7779.0, i3-1-17ca7779.2,
i3-1-72170fc6.0, i3-1-72170fc6.1, i3-1-72170fc6.2, i3-1-f0fa565c.0, i3-1-f0fa565c.2, i3-1-8d1baaea.0,
i3-1-8d1baaea.3, i3-1-daf6e87f.0, i3-1-daf6e87f.2, i3-1-daf6e87f.4, i3-1-3c8bd353.0, i3-1-3c464e9d.0,
i3-1-3c464e9d.2, i3-1-3c464e9d.3, i3-1-c846fcfa.0, i3-1-c846fcfa.1, i3-1-c846fcfa.2, i3-1-c846fcfa.3,
i3-1-c846fcfa.4, i3-1-9d816ccd.0, i3-1-9d816ccd.1, i3-1-9d816ccd.2, i3-1-9d816ccd.3, i3-1-27b1cde0.0,
i3-1-27b1cde0.1, i3-1-27b1cde0.3, i3-1-32c73a1a.0, i3-1-32c73a1a.1, i3-1-32c73a1a.2.

Notes on passes the rewrites changed:
- i3-1-3c464e9d.3 (rewritten from the round 1 drop): now names the consideration a setup-speed goal sets; the
  scalability decoy tests a different confusion (more sites against faster setup) than .0, so T8 passes. No T2 with
  i3-1-4b64ee9c.1 any more.
- i3-1-f0fa565c.2: the sentence that stated the key is gone and the decoys are now considerations; the T2 note's
  difference from i3-4-fe0bb8ca.1 (failure asked there, consideration asked here) holds.
- i3-1-72170fc6.2: the odd one out is fixed ("It cannot hold ..." breaks the pattern). Optional polish (not counted):
  "fault-tolerant hardware" could be read as any redundant hardware; "It cannot hold unless failover has zero pause"
  names fault tolerance more exactly.
- i3-1-daf6e87f.2: "under a fifth of their processor time" excludes both capacity decoys, but only for a reader who
  knows idle servers rule out capacity; fair.
- i3-1-c846fcfa.3: the stem's gap (full fee paid despite missed months) is mainly about the key, but the decoys are
  real neighboring responses; passes.

## Short reasons (`short31.json`)
| card | verdict |
|---|---|
| i3-1-ed0f0cd2 | TRUE: all 7 ids exist and ask the decisions named. |
| i3-1-17ca7779 | TRUE: all 10 ids are the .0 definitions on child cards. |
| i3-1-72170fc6 | TRUE: i3-1-e8980629.4 now named (round 1 gap closed); 4 questions remain. |
| i3-1-f0fa565c | TRUE: all ids exist; i3-4-4d012c0f.0 is the fault tolerance definition, a loose but fair link to "fault-tolerant design". |
| i3-1-8d1baaea | TRUE. |
| i3-1-daf6e87f | TRUE: 5 questions remain. |
| i3-1-3c8bd353 | TRUE. |
| i3-1-3c464e9d | TRUE: i3-1-4b64ee9c.1's key is "harder to patch", close to "hard to change". |
| i3-1-c846fcfa | TRUE: rewritten as round 1 asked; the false i1-2-dddf60a9.6 claim is gone. |
| i3-1-9d816ccd | TRUE. |
| i3-1-27b1cde0 | TRUE. |
| i3-1-32c73a1a | TRUE. |

## Rubric gaps (not counted)
- A "FIRST" ask whose key is the only analysis step beside purchases (ed0f0cd2.1) is a known test-wise pattern; no T
  type names it. Here monitoring is also a non-purchase step, so it passes.
- Decoys from 5.2 cards (c846fcfa.2) in a 3.1 question: the build reported no C16 warning in round 1; I did not re-run
  the build.
</content>
</invoke>
