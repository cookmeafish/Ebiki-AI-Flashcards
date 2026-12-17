# Bank 3.1 batch C oversight (architecture considerations, 12 cards, 49 questions)

Oversight read, the last gate before the six review stamps. I wrote none of these questions and did none of the earlier
reviews. Nothing in the bank was edited. Read: `b31/wC/src/bank/3-1.json` (batch C ids from `b31/c49.json`), its t2
file, `b31/wC/short31.json`, the blind solve `b31/solveC1.json`, the A and B batch banks, the shipped-bank lookup
`dev/careers/briefs/decisions-for-3-1.md` (1.x, 2.x, 2.5, 3.3, 3.4), the course cards and chapter `d3.md` section 3.1.
Rules: `bank-review-brief.md` (FIRST CHECK), `bank-clarity-rubric.md`, `bank-writer-brief-3-1.md`, plan B3.

Related: [[bank-3-1-batchC-review]], [[bank-3-1-batchC-r2-review]], [[bank-3-1-batchC-r3-review]],
[[bank-3-1-batchA-oversight]], [[bank-3-1-batchB-oversight]].

## Verdict
NOT READY TO STAMP. MUST fails: **5 of 49 (10.2 percent)**, about at the 10 percent line; each has a small exact fix
below. SHOULD fails: 3 (fixed before the stamp, not counted). After these 8 fixes the batch can be stamped without
another full round; a re-read of only the 8 changed questions is enough.

Round 3's six applied fixes, read first and whole:
- i3-1-17ca7779.1: PASS. New key "Weigh each score by the job the platform must do" shares "score" with the decoys, no
  stem near form, no odd opening.
- i3-1-3c8bd353.1: FAIL (pass 1). The new key's reason "since scaling down is manual" brings back the claim round 3
  had removed: NIST SP 800-145 says elastic capacity is released "in some cases automatically", so manual is not what
  makes it not elastic; slowness is. The decoy why "scales back down on its own" has the same problem.
- i3-1-3c464e9d.1: FAIL (pass 1, small). The snapshot decoy is good; the golden image why says the networks' "wiring"
  must be set up one at a time. A rebuild does not re-cable, and if it did the key could not finish overnight either.
- i3-1-3c8bd353.3, i3-1-f0fa565c.3: PASS.
- i3-1-f0fa565c.1: FAIL (SHOULD). Ease of recovery decoy is good, but "High availability" is still outside the ask's
  category: the card files it under "Architecture and infrastructure concepts", not "Considerations", the same rule
  round 3 used to remove Microservices.

Build: `node dev/careers/build-bank.mjs ... --preview --allow-short --src b31/wC/src` gives no C10/C13/C14/C16/C24/C27
problem on batch C beyond the C10 warnings the t2 notes explain (decoys reusing stem words on purpose) and the
expected C22 short-card lines. No C16 lesson-order fail, so every level 1 question uses only taught decoy cards.

## Sources read this session (fetched by me)
- NIST SP 800-145 (official PDF): "Rapid elasticity. Capabilities can be elastically provisioned and released, in some
  cases automatically, to scale rapidly outward and inward commensurate with demand." Basis of the 3c8bd353.1 fail.
- NIST SP 800-146 (official PDF), Executive Summary economic paragraph: no large up-front acquisition costs; "By using
  an elastic cloud, customers may be able to avoid excessive costs from over-provisioning ... Whether or not cloud
  computing reduces overall costs ... depends on a careful analysis of all the costs". Supports 8d1baaea.1 ("likely")
  and 8d1baaea.3.
- NIST SP 800-41 Rev. 1 (official PDF), 2.1.4: the gateway "spends much more time reading and interpreting each
  packet ... some of these gateways are poorly suited to high-bandwidth or real-time applications"; a dedicated proxy
  "can be used to secure less time-sensitive services such as email". Supports daf6e87f.1.
- NIST SP 800-34 Rev. 1 (official PDF), 5.1.6: "HA systems cannot be a replacement for a solid backup strategy, as a
  corruption of data on a system may propagate through an HA system". Supports ed0f0cd2.0.
- AWS Lambda Developer Guide, "Understanding the Lambda execution environment lifecycle", Cold starts and latency:
  cold start "adds latency"; "Lambda retains the execution environment for a period of time ... can reuse the
  environment"; "varies from under 100 ms to over 1 second"; "cold starts are typically more common in development and
  test functions than production workloads. This is because development and test functions are usually invoked less
  frequently." Supports daf6e87f.3 (the t2 quote should keep the development and test context).
- Kubernetes docs, "Liveness, Readiness, and Startup Probes" (concepts page): "liveness probes could catch a deadlock,
  where an application is running, but unable to make progress." Supports ed0f0cd2.2.
- Arithmetic by hand: 30 day month 43,200 minutes; 99 percent 7.2 hours, 99.9 percent 43.2 minutes, 99.99 percent
  4.32 minutes; 99.99 percent a year about 52.6 minutes. ed0f0cd2.3 and 72170fc6.2 correct.
- Not verified against a primary source (taught by the chapter, so T10 passes): owned hardware cheaper for a steady
  load (chapter "Common confusions"), and a scan's connections waking a battery radio (27b1cde0.2).

## Fails
Options within 60 characters. Items stay as stored unless named.

| id | tier, type | problem | exact fix |
|---|---|---|---|
| i3-1-daf6e87f.1 | MUST, T9 | "Splitting video and uploads across two inspection rules" can be read as the key's own split (two rules can differ); only its why says both stay deep, the option text does not. A knowing reader can defend it. | Replace that option with `{"t": "A second gateway sharing the deep inspection load", "item": null, "why": "Two gateways halve the load, but each packet still waits while it is decrypted and inspected in depth."}` (49). Update the t2 decoy note. |
| i3-1-c846fcfa.1 | MUST, T7 | Two decoys mean the same in this scene: "Accountability for the data moves as well" and "The clinic chain answers only for data it hosts itself" (the data now sits with the provider). A reader drops both, leaving the key against "split evenly". | Replace "The clinic chain answers only for data it hosts itself" with `{"t": "The breach costs stay with the clinic chain as well", "item": "i3-1-c846fcfa", "why": "The contract does move the breach costs to the provider; what it cannot move is accountability for the data."}` (51). Update the t2 decoy note. |
| i3-1-c846fcfa.3 | MUST, T7 | Ask only the key can answer: the gap is credits nobody claimed, and the standby provider and the insurance decoys do nothing about it; a reader with no security knowledge picks "check uptime against the terms". | Replace "A second hosting company kept ready as a standby" with `{"t": "A clause letting the agency end the contract early", "item": null, "why": "An exit right is leverage, but nobody would know to use it while the misses go unchecked."}` (50) and "Cyber insurance that pays out for each outage" with `{"t": "A right-to-audit clause on the provider's systems", "item": "i3-1-bc669c02", "why": "An audit right lets the agency inspect the provider, but the misses are already in its reports; nobody compares them with the contract."}` (49). Explain unchanged. Update the t2 decoy notes. |
| i3-1-3c8bd353.1 | MUST, pass 1 | Key reason "since scaling down is manual" is contested by NIST SP 800-145 (elasticity is "in some cases automatically"); here the scale down is weeks late, which fails elasticity under both the card and NIST. The "Elastic" decoy why says "scales back down on its own". | Key text: "Scalable, not elastic, since scaling down is slow" (49; avoids the stem word "weeks" in the key alone). Key why: "Elasticity scales quickly in both directions, usually automatically; here capacity comes back down only weeks later, by hand." (unchanged). Decoy "Elastic, since added servers arrive with no person" why: "Automatic growth is half of elasticity; elasticity also scales back down quickly, and here that takes weeks." |
| i3-1-3c464e9d.1 | MUST, pass 1 | The golden image why says the 40 networks' "wiring" must be set up one at a time; a rebuild does not re-cable, and if it did the key could not finish overnight either. | Golden image why: "Images speed up each host, but the 40 networks' switch settings are still set up one at a time, over days." |
| i3-1-f0fa565c.1 | SHOULD, T7 | The ask says "Which architecture consideration"; High availability is filed under architecture and infrastructure concepts, not considerations, so the ask alone rules it out for a reader who knows the list. | Replace "High availability" with `{"t": "Scalability", "item": "i3-1-3c8bd353", "why": "Scalability adds capacity to meet demand; this design keeps going by shedding features, not by adding capacity."}`. Explain: "Resilience is keeping working, perhaps degraded, through failures and attacks and bouncing back. Availability is the result it protects. Scalability adds capacity, and ease of recovery is how fast a system comes back after a full stop." |
| i3-1-27b1cde0.2 | SHOULD, T7 | The vendor note "every incoming connection wakes a button's radio" touches only the scan, so it points at the key. The chapter already teaches that frequent scanning costs battery life, so the note is not needed. | Delete the stem's last sentence ("The vendor notes that every incoming connection wakes a button's radio."). Key why: "Each scan reaches out to every button, which must wake and answer, spending battery every hour." Update the t2 note (deciding fact: frequent scanning costs a battery device power, while the other controls use traffic it already sends). |
| i3-1-8d1baaea.1 | SHOULD, T7 | "Owned hardware placed in a rented colocation site" is dead weight: the stem's staffed data center "with spare room" makes renting space plainly pointless, with no cost knowledge needed. | Replace it with `{"t": "Private cloud servers a hosting firm runs for it", "item": "i3-1-d4d98b74", "why": "A hosted private cloud adds the firm's fees and margin every month for a steady load the credit union could run in its own paid-for room."}` (48). |

## PASS
On both tiers (41): i3-1-ed0f0cd2.0, i3-1-ed0f0cd2.1, i3-1-ed0f0cd2.2, i3-1-ed0f0cd2.3, i3-1-17ca7779.0,
i3-1-17ca7779.1, i3-1-17ca7779.2, i3-1-72170fc6.0, i3-1-72170fc6.1, i3-1-72170fc6.2, i3-1-72170fc6.3,
i3-1-f0fa565c.0, i3-1-f0fa565c.2, i3-1-f0fa565c.3, i3-1-8d1baaea.0, i3-1-8d1baaea.2, i3-1-8d1baaea.3,
i3-1-daf6e87f.0, i3-1-daf6e87f.2, i3-1-daf6e87f.3, i3-1-daf6e87f.4, i3-1-3c8bd353.0, i3-1-3c8bd353.2,
i3-1-3c8bd353.3, i3-1-3c464e9d.0, i3-1-3c464e9d.2, i3-1-3c464e9d.3, i3-1-c846fcfa.0, i3-1-c846fcfa.2,
i3-1-c846fcfa.4, i3-1-9d816ccd.0, i3-1-9d816ccd.1, i3-1-9d816ccd.2, i3-1-9d816ccd.3, i3-1-27b1cde0.0,
i3-1-27b1cde0.1, i3-1-27b1cde0.3, i3-1-32c73a1a.0, i3-1-32c73a1a.1, i3-1-32c73a1a.2, i3-1-32c73a1a.3.
On MUST only (44): the 41 above plus i3-1-f0fa565c.1, i3-1-27b1cde0.2, i3-1-8d1baaea.1.

T1 (chapter Scenario paragraphs, examples, decision tables): no fail. Closest: f0fa565c.1 (degraded mode under attack
against the chapter's failed recommendation feature: different situation, same decision, passes); 3c8bd353.3
(unforecastable growth and a six week lead time against the weekly ticket rush: different situation); 32c73a1a.3 and
72170fc6.3 keep a chapter situation's area but reverse the decision (gateway and backups are wrong there, right
here), which the ruling allows.
T2 (shipped banks, A and B batches): no fail. Closest: f0fa565c.2 against i3-4-fe0bb8ca.1 (what diversity guards
against vs which consideration it serves); 72170fc6.3 against i3-4-4d012c0f.3 (tolerated pause picks the design:
a day vs a minute); 3c464e9d.1 against i3-1-9d816ccd.1 (template rebuild for a time limit vs for a known good state).
T8: no fail; c846fcfa has two uptime credit questions (.3 enforcement, .4 which clause transfers), at the SHOULD limit
of 2.
Level 1: every level 1 question uses terms its lesson or earlier ones teach (build C16 clean).

## Short reasons (`short31.json`)
All 12 TRUE; every named id exists in the A, B, C or shipped banks and asks what the reason says. Wording note only:
i3-1-9d816ccd glosses i3-4-8f93d34f.4 as "snapshots and backups for a fast return"; that question is "a nightly
backup, since a deletion copies to both nodes". Suggested gloss: "(a backup beside high availability)".

## Rubric gaps (not counted)
- i3-1-17ca7779.1, i3-1-8d1baaea.2, i3-1-f0fa565c.3, i3-1-daf6e87f.2 and .3: the reasoning a learner needs is close
  to everyday sense (weigh by priority, price against loss, a shared part stops all, distance adds delay, only idle
  hours are slow). That is the card's teaching, not a wording tell, so they pass; the rubric has no line for "the
  concept itself is common sense".
- i3-1-32c73a1a.2 and i3-1-3c8bd353.3 both end on elastic cloud over a bigger owned box (round 3 noted it); deciding
  facts differ.
