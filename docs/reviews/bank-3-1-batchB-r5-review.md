# Bank 3.1 batch B: round 5 review (5 changed questions)

Reviewer: independent; wrote none of these questions and none of the earlier rounds. Scope: i3-1-199c531a.4,
i3-1-199c531a.3, i3-1-ef2db9e6.2, i3-1-80f0f7b9.6 and i3-1-d26e9140.2 in the scratch copy `b31/wB/src/bank/3-1.json`,
their t2 notes (`wB/src/bank/t2/3-1.json`) and the short reasons of i3-1-ef2db9e6 and i3-1-80f0f7b9 in
`wB/short31.json`. Judged by `bank-review-brief.md` (FIRST CHECK, passes 1 and 3), `bank-clarity-rubric.md` (T1 to T10,
both tiers) and `decisions-for-3-1.md` (2.5 included). Nothing was edited but this file.

Related: [round 4](bank-3-1-batchB-r4-review.md), [oversight check](bank-3-1-batchB-oversight.md).

## Totals
- 5 questions: **4 PASS**, **1 FAIL** (MUST: i3-1-199c531a.4, T2).
- Pass 1: no fails. The d26e9140.2 whys and t2 quotes match RFC 7426 word for word.
- Short reasons: i3-1-ef2db9e6 and i3-1-80f0f7b9 are true (both dropped ids are absent; every named id exists and asks
  what its label says). i3-1-199c531a needs new text if .4 is dropped (below).

## Sources read this session
- Course: cards i3-1-ef2db9e6, i3-1-80f0f7b9, i3-1-d26e9140, i3-1-199c531a, i2-5-683f8625 (ACL), i2-5-62e91e64
  (monitoring, "Detective, not preventive"), i1-4-bc32a6d5 (transport encryption) in
  `public/careers/security-plus-sy0-701.json`; card order (ef2db9e6 at 11, 80f0f7b9 at 12, d26e9140 at 13, high
  availability i3-1-ed0f0cd2 at 22, 199c531a at 33 in 3.1); no card for data diodes exists (key item null is right).
- Chapter `knowledge/d3.md` 3.1: Physical isolation and air-gapped networks (step 3 names data diodes "where data must
  only flow out"), Logical segmentation (step 1 "Group systems by trust, function or sensitivity"), SDN (Common
  confusions: SDN "inside a site or data center", SD-WAN "links between sites", "Separating the planes does not remove
  the data plane"), ICS/SCADA ("one-way gateways"), High availability (standby takes over), Patch availability vs
  inability to patch (step 3 "Document the exception and review it", root fix "changing how the system is run").
- **NIST SP 800-82 Rev. 3** (`wB/srcs/82.txt`): E.1.2 "Unidirectional gateways, also referred to as data diodes, are
  designed to only allow data transmission in a single direction. Unlike a firewall, data diodes cannot be programmed
  to allow data to flow in both directions because the hardware is incapable ... allow network traffic to leave the
  operational network but not enter"; 5.2.x "An alternative to firewalls is a unidirectional gateway or data diode";
  "data diodes, firewalls, and ACLs can be used to restrict the information flow".
- **NIST SP 800-40 Rev. 4** (`wB/srcs/40.txt`) 3.5.5: "All exceptions to maintenance plans should be reviewed regularly
  to determine if the maintenance plan can be implemented now."
- **RFC 7426**, fetched from rfc-editor.org this session: section 1 "SDN refers to the ability of software applications
  to program individual network devices dynamically"; section 2 Forwarding Plane "The collection of resources across
  all network devices responsible for forwarding traffic"; Control Plane "pushing such decisions down to the network
  devices for execution". The three t2 quotes are exact.
- T2: every shipped bank in `dev/careers/sources/security-plus-sy0-701/bank/*.json` and the wB draft searched for
  diodes, one-way flow, outbound-only rules, standby and restart, exceptions, SD-WAN, VLAN grouping; the 1.3, 1.1 and
  2.5 sections of `decisions-for-3-1.md` read for those keys. Full rows read: i1-3-14ab29d1.4 and .6,
  i2-5-a9fb6900.4, i2-5-a7bcfccc.2 and .5, i2-5-683f8625.2, i2-5-14e52b8f.2, i2-4-2b3c7b1d.3, i3-1-db898bcf.2,
  i3-1-c06713e4.2.

## Per question
Columns: id | verdict | type, tier | notes and exact fix.

| id | verdict | type, tier | notes and exact fix |
|---|---|---|---|
| i3-1-199c531a.4 | FAIL | T2 (MUST); also T7 (SHOULD) | The r4 decoy fix landed (A second network link, B saved settings), but the deciding fact is already asked in 1.3: i1-3-14ab29d1.6 ("keep any outage riders see as short as possible", keys "Fail traffic over to a second site during the work" and "Upgrade one node at a time behind the load balancer", decoy "Take a full backup ... before starting") and i1-3-14ab29d1.4 (move traffic to a standby copy, upgrade the primary, move back). Both turn on: redundancy lets one unit be taken down for a change while the service keeps running. Here a standby controller lets the controller be restarted for the fix while the machine runs: the same property, and even the same backup decoy. The t2 note ("none close") misses these rows. Secondary (moot if dropped): the stem's only stated reason (no restart while running) is touched by the key alone, so a non-knower reaches it by logic (T7 SHOULD). Fix: **drop i3-1-199c531a.4** and replace the i3-1-199c531a short reason with: "Its decisions are asked by its own i3-1-199c531a.0 (definition), i3-1-199c531a.1 (uptime blocking a fix), i3-1-199c531a.2 (reading an exceptions register) and i3-1-199c531a.3 (documenting and reviewing the exception), by i1-3-14ab29d1.6 (redundancy lets one unit be changed while the service keeps running, the root fix for an uptime block), by i2-2-52b7c44c.4 and i1-1-e28fd41b.9 (what compensating controls do and do not do), and a missing fix by the patch availability card (i3-1-e1913e3f.4), so no further distinct decision exists." Then rebuild and confirm the build accepts 4 questions on the card and its level mix (.0, .1, .3 level 1; .2 level 2). |
| i3-1-199c531a.3 | PASS | | r4 SHOULD fix landed (A "Reviewing the segment's firewall rules every quarter", item null, why and t2 note as given). The stressed fact (time passing) now touches A (quarterly), C (when it was made) and the key, so no lone pointer. No stem word in the key alone ("exception" is not in the stem). B and C are real steps a knowing reader weighs and rejects because neither brings anyone back to the certified update. Key fits the chapter (step 3) and SP 800-40r4 3.5.5. Level 1: the deciding step is in the card's chapter section. No T2 row asks exception review (i1-1-e28fd41b.6 and .8 ask compensating controls under an exception). |
| i3-1-ef2db9e6.2 | PASS | | Three new decoys, each a real earlier card with its id (ACL i2-5-683f8625, monitoring i2-5-62e91e64, transport encryption i1-4-bc32a6d5), all taught before 3.1, so C16 holds at level 1; the key is in the chapter (step 3, data diodes), so T10 holds. **The writer's worry (monitoring vs "never"):** not a fail. "Never toward them" is a requirement, not a sentence that names or negates monitoring (brief: "A requirement is not a tell"); rejecting monitoring needs the card's own point "Detective, not preventive". It is the weakest of the three decoys, since everyday sense says watching does not block, but the stem does not rule it out and the ACL decoy remains the knowing reader's trap. Second defensible answer: a knowing reader could argue an outbound-only ACL meets "only away", but SP 800-82r3 E.1.2 draws exactly this line (a firewall can be programmed both ways, a diode cannot), the chapter's air-gap scenario teaches that one wrong rule opens a path, and a stateful outbound rule lets replies flow back toward the turbines; the ACL why states this. Shapes: lengths 37 to 50, two article plus noun and two nominal forms, no odd one out; the key shares no distinctive stem word. T2: i2-5-a9fb6900.4 (outbound only to known peers on a host firewall) is a different decision; no bank asks one-way transfer. Explain fits E.1.2 and the chapter's air-gap definition. |
| i3-1-80f0f7b9.6 | PASS | | Unchanged text, now level 1. The deciding fact is the chapter's step 1 (group by trust, function or sensitivity), which a learner meets in this card's section, so level 1 is answerable. All four options share "Group by X, since Y" at 51 to 54 characters; the key's "job", "sensitivity" and "trust" are not stem words; B (patching) is also a security reason, so a non-knower narrows to two at best. Decoys carry no card (floor, operating system, switch are not course cards), so null items are right. T1: step 1 is a listed step applied to a new scene (a floor-based proposal), not a chapter Scenario. T2: i3-3-a3ea2955.0 defines data segmentation by sensitivity, a different ask; i2-5-a7bcfccc.2 asks filtering between VLANs. T8 inside the card: .0 definition, .2 tag hopping, .3 audit scope, .6 grouping basis, all distinct. |
| i3-1-d26e9140.2 | PASS | | Whys softened as described. Key "It programs the switches inside a site or data center" is the chapter's scope line and is true under RFC 7426 section 1 (it is not written as "only", so SDN WANs do not contradict it). Key why ("a controller programs the network devices, such as the switches of a site or data center") and A why ("SDN is the broader idea of programming network devices") match RFC 7426 section 1. D why ("The switches still forward packets in the data plane; only the decisions move to the controller") matches RFC 7426 section 2 (Forwarding Plane across all network devices; Control Plane pushes decisions down). C why matches the chapter (SDN manages segmentation, separate hardware strongest). D is i3-1-d26e9140.4's deciding point, allowed as a clearly wrong decoy here (T8 ruling). The key's "programs" is the plain meaning of "software-defined", not a tell. SD-WAN at level 1: named in this card's own chapter section, so not an unseen term. Note only (not a fail): A's why calls SDN "the broader idea" while the explain calls SD-WAN "a different idea"; both are true, and they do not conflict for a learner. |

## Short reasons (short31.json)
| card | verdict | notes |
|---|---|---|
| i3-1-ef2db9e6 | True | i3-1-ef2db9e6.5 is absent. Named ids exist and match their labels: i3-1-c06713e4.2 (one cable makes the safety network isolated but not air-gapped), i2-5-14e52b8f.2 (scan every piece of media first), own .0 (definition), .2 (data diode), .3 (fixes carried in by hand), .4 (which system suits a gap). The card's remaining key point (insiders) is plain once a scene shows it, as the reason says. |
| i3-1-80f0f7b9 | True | i3-1-80f0f7b9.5 is absent. Named ids exist and match: i2-5-a7bcfccc.5 (separate switches behind a firewall, one wrong setting), i2-5-a7bcfccc.2 (block all but needed flows between VLANs), i2-5-683f8625.2 (move the deny entry above the older rule), i2-4-2b3c7b1d.3 (patching, firewall rules and segmentation against worms), i3-1-db898bcf.2 (a mix per zone, cheapest where enough), own .0, .2, .3, .6. The last clause ("a second level 1 definition would restate i3-1-80f0f7b9.2") is true for the shared-hardware point; the card's other key points (cost, lateral movement) are already covered by db898bcf.2 and 2b3c7b1d.3 named earlier in the same reason, so the reason holds as written. |
| i3-1-199c531a | Needs new text | Only if .4 is dropped as above: use the text in the 199c531a.4 row. |

## Rubric gaps (not counted)
- **Common-sense root fixes.** A question whose ask is "remove the stated reason" lets a non-knower reason to the key
  when only one option addresses that reason. T7's SHOULD line on stressed facts covers it loosely; a direct line for
  "the ask names the stem's own constraint" would help writers.
- **T2 across objectives on general principles.** "Redundancy lets one unit go down for a change" was first asked in
  1.3 change management; the t2 note looked only at patch cards. Writers of an architecture card whose fix is a
  general practice (redundancy, backups, review) should grep the change management and resilience rows too.
