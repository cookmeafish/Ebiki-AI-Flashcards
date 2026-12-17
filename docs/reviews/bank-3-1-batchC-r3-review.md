# Bank 3.1 batch C review, round 3 (architecture considerations, 12 cards, 49 questions)

Fresh reviewer: I wrote none of these questions and did not do rounds 1 or 2. Passes 1 (accuracy, CONTESTED), 3 (clarity
by `dev/careers/briefs/bank-clarity-rubric.md`, T1 to T10, both tiers, the giveaway FIRST CHECK on every question) and
4 (facts against primary sources) on all 49. The 14 questions changed since round 2 were read first and whole (ask,
every option, every why, edge, explain, t2 note). Nothing in the bank was edited. Files reviewed:
`b31/wC/src/bank/3-1.json` (batch C ids from `b31/c49.json`), `b31/wC/src/bank/t2/3-1.json`, `b31/wC/short31.json`;
compared with `b31/wA` and `b31/wB` 3.1 banks (no T2 overlap found, the A microservices, IaC and serverless questions
included), the cards in `public/careers/security-plus-sy0-701.json` and chapter `d3.md` section 3.1 (plus the
Reference chapter `d0.md` nines table).

Related: [[bank-3-1-batchC-r2-review]], [[bank-3-1-batchC-review]], `dev/careers/briefs/bank-clarity-rubric.md`.

## Summary
- MUST fails: **4 of 49 (8.2 percent)**, down from 11 (22.4 percent) in round 2. Below the 10 percent target.
- Round 2 fixes: 10 of the 11 MUST fails are fixed (72170fc6.3, f0fa565c.1, 8d1baaea.1, daf6e87f.1, daf6e87f.3,
  3c8bd353.1 two-same-claim issue, 32c73a1a.3, 27b1cde0.2 rebuilt on a new decision, and the length tells). The new
  MUST fails are tells the rewrites brought in: a stem word's opposite in the key alone plus a shared word the key
  lacks (17ca7779.1), an odd-one-out shape (3c8bd353.1), a near form of the ask's word in the key alone (3c8bd353.3),
  and a decoy the stem's own numbers rule out (3c464e9d.1).
- Pass 1 / 4 fails: none. Every t2 quote I checked is in the source (details below); one location label is wrong.
- SHOULD fails: 2 (f0fa565c.1, f0fa565c.3), not counted.
- T10: no fails.
- Short reasons: all 12 TRUE.

## Sources read this session (fetched and read by me, not the writer's copies)
- NIST SP 800-146 (official PDF, nvlpubs): "users pay service charges while using a service but need not pay large
  up-front acquisition costs to build a computing infrastructure"; "By using an elastic cloud, customers may be able to
  avoid excessive costs from over-provisioning, i.e., building enough capacity for peak demand and then not using the
  capacity in non-peak periods. Whether or not cloud computing reduces overall costs for an organization depends on a
  careful analysis of all the costs ...". Confirmed word for word. **Location correction:** this text is the
  "Economic Considerations" paragraph of the Executive Summary, not "section 2" as the t2 notes for 8d1baaea.1 and
  8d1baaea.3 say. Not a fail; fix the label.
- NIST SP 800-41 Rev. 1 (official PDF), section 2.1.4 Application-Proxy Gateways: "decrypt packets (e.g.,
  SSL-protected payloads), examine them, and re-encrypt them"; "the firewall spends much more time reading and
  interpreting each packet. Because of this, some of these gateways are poorly suited to high-bandwidth or real-time
  applications"; "a dedicated proxy server ... can be used to secure less time-sensitive services such as email and
  most web traffic". Confirmed (daf6e87f.1).
- NIST SP 800-145 (official PDF): "Rapid elasticity. Capabilities can be elastically provisioned and released, in some
  cases automatically, to scale rapidly outward and inward commensurate with demand." Supports 3c8bd353.1 (the key no
  longer claims elasticity requires automation).
- NIST SP 800-34 Rev. 1 (official PDF), section 5.1.6: HA "redundancy and failover processes are built into a system
  to maximize its uptime and availability"; HA "cannot be a replacement for a solid backup strategy, as a corruption of
  data on a system may propagate through an HA system". Supports ed0f0cd2.0 and the HA backup decoys.
- AWS Lambda Developer Guide, "Understanding the Lambda execution environment lifecycle", Cold starts and latency:
  "frequently referred to as a 'cold start' ... it adds latency"; "Lambda retains the execution environment for a period
  of time. During this time, if another request arrives for the same function, Lambda can reuse the environment"; "The
  duration of a cold start varies from under 100 ms to over 1 second". Confirmed. Note: the t2 quote "cold starts are
  typically more common in ... functions [that] are usually invoked less frequently" elides that the source is
  speaking of development and test functions; the general reading (infrequent calls, more cold starts) is a fair
  inference from the reuse sentence, so daf6e87f.3 passes, but the elision should be written out.
- Kubernetes documentation, "Liveness, Readiness, and Startup Probes" (concepts page): "liveness probes could catch a
  deadlock, where an application is running, but unable to make progress". Confirmed (ed0f0cd2.2; the quote is on the
  concepts page, not the task page).
- Arithmetic by hand: 30 day month = 43,200 minutes; 99 percent allows 7.2 hours, 99.9 percent 43.2 minutes, 99.99
  percent 4.32 minutes; 99.99 percent a year about 52.6 minutes.
- Still WEAK on pass 4 (taught by the chapter, so T10 passes; no primary source read): owned versus cloud cost for a
  steady load beyond 800-146's "depends on a careful analysis" (8d1baaea.1, worded as "likely"), and a scan's incoming
  connections waking a radio (27b1cde0.2, stated in the stem as a vendor note, so the question does not rest on it).

## Fails
Option texts in fixes are within 60 characters. Items stay as stored unless named.

| id | tier, type | problem | exact fix |
|---|---|---|---|
| i3-1-17ca7779.1 | MUST, T5 | The stem says members "disagree on which scores matter" and the key alone starts "Agree on the priority", a near form that points at it. Also odd one out: all three decoys contain "score" and the key alone does not. | Key text: "Weigh each score by what the system needs most" (46). Key why unchanged. Other options unchanged. |
| i3-1-3c8bd353.1 | MUST, T5 | Odd-one-out shape: all three decoys read "X, since Y" and the key alone has a colon form with "not fully", the only qualified option. | Key text: "Scalable, not elastic, since scaling down is manual" (51). Key why unchanged ("Elasticity scales quickly in both directions, usually automatically; ..."). |
| i3-1-3c8bd353.3 | MUST, T5 | The ask says "this growth pattern" and the stem "predict its growth"; the key alone says "as load grows", a near form of a distinctive ask word. | Key text: "Cloud servers added within minutes as demand rises" (50). Why unchanged. |
| i3-1-3c464e9d.1 | MUST, T7 | "Twice as many engineers on the overnight shift" is ruled out by the stem's own numbers: hand work that takes about a week, done by twice the people, still takes days. No security knowledge is needed to drop it. | Stem first sentence: "A training manager at a cybersecurity school must wipe and rebuild 40 lab networks of switches and servers overnight between courses." Replace the engineers option with `{"t": "Host snapshots reverted after each course", "item": null, "why": "Reverting snapshots resets each host, but the 40 networks' switch settings are still reset step by step."}` (41). Explain: "Automation and templates make deployment fast and consistent. Images and snapshots reset hosts, but the networks' settings are still done step by step, which cannot finish overnight." Update the t2 decoy note to match. |
| i3-1-f0fa565c.1 | SHOULD, T7 | The ask names a category ("Which architecture consideration") but "Microservices" is an architecture model, not a consideration, so the ask alone rules it out. | Replace the Microservices option with `{"t": "Ease of recovery", "item": "i3-1-9d816ccd", "why": "Ease of recovery is how fast a failed system is restored; here the catalog keeps working, degraded, through the attack."}`. Explain: drop "and microservices are one way to build resilience"; add "Ease of recovery is how fast it comes back after a full stop." |
| i3-1-f0fa565c.3 | SHOULD, T7 | The fact the stem stresses (one storage server failed, all eight stopped) is touched only by the key; the interfaces decoy does not try to explain a simultaneous stop. | Replace "The split added interfaces between the services" with `{"t": "The storage server was too small for eight services", "item": null, "why": "A busier server may fail sooner, but any single server all eight need stops them all when it fails, whatever its size."}` (51). |

## PASS (43 on MUST; 41 on both tiers)
Pass both tiers: i3-1-ed0f0cd2.0, i3-1-ed0f0cd2.1, i3-1-ed0f0cd2.2, i3-1-ed0f0cd2.3, i3-1-17ca7779.0,
i3-1-17ca7779.2, i3-1-72170fc6.0, i3-1-72170fc6.1, i3-1-72170fc6.2, i3-1-72170fc6.3, i3-1-f0fa565c.0,
i3-1-f0fa565c.2, i3-1-8d1baaea.0, i3-1-8d1baaea.1, i3-1-8d1baaea.2, i3-1-8d1baaea.3, i3-1-daf6e87f.0,
i3-1-daf6e87f.1, i3-1-daf6e87f.2, i3-1-daf6e87f.3, i3-1-daf6e87f.4, i3-1-3c8bd353.0, i3-1-3c8bd353.2,
i3-1-3c464e9d.0, i3-1-3c464e9d.2, i3-1-3c464e9d.3, i3-1-c846fcfa.0, i3-1-c846fcfa.1, i3-1-c846fcfa.2,
i3-1-c846fcfa.3, i3-1-c846fcfa.4, i3-1-9d816ccd.0, i3-1-9d816ccd.1, i3-1-9d816ccd.2, i3-1-9d816ccd.3,
i3-1-27b1cde0.0, i3-1-27b1cde0.1, i3-1-27b1cde0.2, i3-1-27b1cde0.3, i3-1-32c73a1a.0, i3-1-32c73a1a.1,
i3-1-32c73a1a.2, i3-1-32c73a1a.3.
(That list is 43; f0fa565c.1 and f0fa565c.3 pass MUST and fail SHOULD only.)

Notes on the changed questions that pass:
- i3-1-72170fc6.3: odd one out fixed (two options now start "One server", two say "failover"); key length in range.
  Backups as the KEY here is a different decision from the chapter's HA scenario, where backups are the wrong answer.
- i3-1-8d1baaea.1: key no longer repeats "already"; two owned and two cloud options keep the shapes balanced.
- i3-1-8d1baaea.2: the unspent budget sentence is positive and makes the budget decoy tempting; it is not a negation.
- i3-1-daf6e87f.1: the region why now reasons correctly (the lag began with the gateway).
- i3-1-daf6e87f.3: key length now in range and "function" appears in a decoy too. T10: the chapter teaches "start-up
  delay on first call" and the card teaches short-lived environments, so the quiet-hours pattern is reasonable from
  course text.
- i3-1-27b1cde0.2: the new decision (which network-side control still spends a battery device's power) is not in the
  chapter's battery sensor scenario, so T1 clears; the chapter's "frequent scanning ... cost cycles and battery life"
  teaches the key. Every option names a plan part and says "button", so no odd one out.
- i3-1-32c73a1a.3: two encryption options now (the key and the ward gateway), so "unable to read" no longer points at
  one; the gateway decoy turns on where encryption starts, which only a knowing reader weighs. The chapter's own
  scenario has the gateway as the answer; here it is wrong for a stated reason, a different decision (T1 passes).

## Short reasons (`short31.json`)
| card | verdict |
|---|---|
| i3-1-ed0f0cd2 | TRUE: 7 ids, all exist; 4 questions remain. |
| i3-1-17ca7779 | TRUE: 10 ids, all .0 definitions on child cards; 3 questions (overview rule). |
| i3-1-72170fc6 | TRUE: 7 ids exist; i3-1-e8980629.4 asks ICS priorities (availability after safety); 4 remain. |
| i3-1-f0fa565c | TRUE: 6 ids exist; 4 remain. |
| i3-1-8d1baaea | TRUE: 5 ids exist; 4 remain. |
| i3-1-daf6e87f | TRUE: 3 ids exist; 5 remain. |
| i3-1-3c8bd353 | TRUE: 6 ids exist; 4 remain. |
| i3-1-3c464e9d | TRUE: 5 ids exist; i3-1-12406f1e.1 is scanning before deploy, i3-1-4b64ee9c.1 includes "harder to patch". |
| i3-1-c846fcfa | TRUE: 3 ids exist; 5 remain. |
| i3-1-9d816ccd | TRUE: 7 ids exist; 4 remain. |
| i3-1-27b1cde0 | TRUE: 6 ids exist; still accurate after .2 moved to the scan decision; 4 remain. |
| i3-1-32c73a1a | TRUE: 3 ids exist; i3-1-27b1cde0.1 is the power-not-compute question; 4 remain. |

## Rubric gaps (not counted)
- i3-1-32c73a1a.2 and i3-1-3c8bd353.3 both end on "elastic cloud beats one bigger owned box under growth". Their
  deciding facts differ (a security function dropped when compute runs out, against a six week hardware lead time),
  so I pass both on T2, but the shared runner shape is close to the line.
- i3-1-27b1cde0.2's vendor note (incoming connections wake the radio) is the mechanism the key needs; it touches only
  the scan. The rubric's "stem fact only the key touches" line is SHOULD; here the note is required to make the
  question answerable from course text, so I did not fail it.
</content>
</invoke>
