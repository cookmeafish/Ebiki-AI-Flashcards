# Bank 3.4 batch 1: fresh re-review of the 23 rewritten questions

Reviewer: independent, did not write the questions or the earlier review. Date: 2026-12-14. Rubric:
`dev/careers/briefs/bank-clarity-rubric.md`. Source: the scratch bank `src34/bank/3-4.json`; cards from
`dev/careers/out/next/security-plus-sy0-701.json`; chapter `dev/careers/out/next/knowledge/d3.md` (3.4).

## Counts
- Reviewed: 23 (the brief listed 25 but named 23 ids).
- Blind solve: 23 of 23 picks match the key.
- MUST fails: 8 of 23 (34.8%): T5 x2 (09c1e446.5; 381665e2.6 also), T6 x1, T7 x3, T8 x2, T9 x1.
- Fact FAIL: 1 (9f5839a4.2).
- SHOULD fails: 2 (cd363a96.0 T7, 381665e2.4 T7 on B), plus 2 optional wording notes (61e60577.5, fe0bb8ca.4).

## Rows
| id | blind pick | verdict | MUST / SHOULD | fact | fix |
|---|---|---|---|---|---|
| i3-4-8f93d34f.5 | C (match) | PASS | - | PASS | - |
| i3-4-61e60577.0 | D (match) | PASS | - | PASS | - |
| i3-4-61e60577.1 | D (match) | PASS | - | PASS | - |
| i3-4-61e60577.3 | D (match) | FAIL | T6: the clause 'so two servers taking orders cannot each keep their own separate copy of the seat map' exists only to rule out option A (independent servers) and points at 'shared storage' by contrast | PASS | Stem: end at 'A seat must never be sold twice.' (drop the 'so two servers ...' clause). Why A: 'Independent databases behind a load balancer would each sell from their own seat map, so one seat could be sold twice.' |
| i3-4-61e60577.4 | D (match) | PASS | - | PASS | - |
| i3-4-61e60577.5 | D (match) | PASS | - | PASS (precision note) | Optional: why D 'so only one side can run' -> 'so at most one side can run'; with an even 2/2 split and no witness, neither half has a majority and both stop. |
| i3-4-cd363a96.0 | B (match) | PASS | T7 (SHOULD): D 'A pool of servers behind one load balancer' is not a site at all, so the ask 'describes a hot site' makes it plainly irrelevant; the real choice is among three | PASS | Replace D with another site type allowed at this level by C16, e.g. a mobile site: 'A transportable unit driven to where it is needed' (with that card's id), or a warm-site description if the warm card is taught by then. |
| i3-4-cd363a96.1 | A (match) | PASS | - | PASS | - |
| i3-4-cd363a96.3 | D (match) | PASS | - | PASS | - |
| i3-4-09c1e446.1 | D (match) | PASS | - | PASS | - |
| i3-4-09c1e446.3 | B (match) | FAIL | T8: same key (warm site) and same deciding fact as .0 (servers in place, data restored from backups when needed), only moved from a definition into a two-site scene with the same siblings (hot/cold) | PASS | Keep the scene, change the decision, e.g. ask 'How long should planners expect Site Y to take to resume work?' key 'Hours to days' vs 'Seconds, with no interruption', 'Minutes, like Site X', 'Weeks, while servers are bought'. |
| i3-4-09c1e446.5 | A,C (match) | FAIL | T5: 'software' (stem: 'run the software release') appears in key A alone among the options | PASS | Stem: 'Its servers were last updated three months ago.' (key A keeps 'Loading the current production software versions'); or keep the stem and reword A to 'Bringing the applications up to the production release'. |
| i3-4-381665e2.0 | A (match) | PASS | - | PASS | - |
| i3-4-381665e2.4 | D (match) | FAIL | T7: C 'Loss of the copy's encryption once it crosses borders' is an absurd claim a non-expert discards; T7 (SHOULD): B 'A need to ship the nightly copy on tape' is weak; nothing in the scene suggests the link cannot carry the copy | PASS | Replace C with 'Losing more than a day of claims if the main site fails' (why: a nightly copy loses at most about one day, and distance does not lengthen that). |
| i3-4-381665e2.6 | A (match) | FAIL | T7: C 'A second server in the same data center' and D 'A larger server in the same data center' are ruled out by the stem's 'survive the loss of that data center' without any security knowledge; T5: B alone carries a doubled qualifier ('on a distant continent, far away') | PASS (AZs are separate data center groups in one region with low-latency links; matches chapter and AWS/Azure docs) | B: 'A second region on another continent'. C: 'A second region in a neighbouring country' (survives, but more delay and cost than needed). D: 'Nightly snapshots copied to another region' (cheap and survives, but copies lag up to a day). |
| i3-4-fe0bb8ca.4 | A (match) | PASS | - | PASS (explain wording note) | Optional: explain sentence 'They work together, because only diverse copies avoid sharing the same flaw.' reads muddled; suggest 'The two work together: redundancy survives a failed part, diversity survives a shared flaw.' |
| i3-4-08d9118e.4 | A (match) | PASS | - | PASS | - |
| i3-4-08d9118e.6 | A,B (match) | FAIL | T7: D 'Each provider's default settings left as shipped' is not a control at all, so the ask 'Which TWO controls' rules it out without knowledge | PASS | D: 'Autoscaling rules at each provider' (why: autoscaling handles load; it neither protects data between providers nor brings alerts together). |
| i3-4-9f5839a4.1 | C (match) | FAIL | T9: D 'A review of lessons learned after an incident' is defensible as part of a continuity program; FEMA continuity guidance includes after-action reviews and corrective action in reconstitution and testing | PASS (the why lines are true; the problem is T9, not a false statement) | Replace D with a clearly non-continuity item a learner has met, e.g. 'Rules for keeping evidence in a chain of custody' (with that card's id if taught by this level). |
| i3-4-9f5839a4.2 | B (match) | FAIL | - | FAIL: the scene ('the person who may approve emergency spending') describes a delegation of authority (who may make specific decisions), not an order of succession (who takes over a leadership post). Source: FEMA continuity brochure and FCD-1 (separate elements: orders of succession vs delegations of authority). | Stem: 'Its continuity plan names the finance director to act as chief executive until either returns.' Why B: 'Naming who takes over a leader's post when leaders are unreachable is an order of succession.' |
| i3-4-9f5839a4.3 | A (match) | FAIL | T8: same key (continuity of operations) and same deciding fact as .4 and .0: staff keep only essential work going by an alternate arrangement while the office or systems are out | PASS | Keep the scene, ask a different element: 'The plan names loan closings and customer payments as the only work to keep. Which element of the plan is this?' key 'The list of essential functions' vs 'An order of succession', 'The communications plan', 'The return to normal operations'. |
| i3-4-4d012c0f.6 | A,B (match) | PASS | - | PASS | - |
| i3-4-33c884d9.0 | A (match) | PASS | - | PASS | - |

## Rubric gaps (for oversight, not counted)
- T8 between a definition question and a scene that only restates the definition's traits: the rubric's ruling names
  "scene then artifact" and "definition then misconception" but not "definition then identify-from-scene". I failed it
  where the scene reproduces the definition's distinguishing traits with the same siblings (09c1e446.3, 9f5839a4.3 with
  .4), and passed it where the decoys test a different confusion (8f93d34f.5 vs .2, cd363a96.3 vs .0).
- 381665e2.0 (definition) and the untouched 381665e2.1 ("which event it protects against") rest on the same fact;
  the same pattern is in fe0bb8ca.0/.1. Not failed here since .1 is outside this batch.

## Sources
- FEMA continuity brochure (orders of succession vs delegations of authority):
  https://fema.gov/sites/default/files/2020-07/fema_brochure-continuity-ncp_082318_0.pdf
- FEMA Federal Continuity Directive 1 (2017): https://FEMA.Gov/sites/default/files/2020-07/January2017FCD1.pdf
- Chapter d3.md 3.4 (NIST SP 800-34 site types, availability zones, multi-cloud controls) as already sourced there.
