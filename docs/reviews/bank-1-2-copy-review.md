# Bank 1.2 review of the 50 scenario-copy rewrites (rv12)

Scope: the 50 ids rewritten in [bank-1-2-fixes-copy.md](bank-1-2-fixes-copy.md) after the
[scenario copy sweep](bank-1-x-scenario-copy-sweep.md). Each was read whole (stem, artifact, ask, every option and why,
explain, edge) and compared with every **Scenario:**, example, worked example and common confusion of
dev/careers/out/next/knowledge/d1.md section 1.2, with the other questions of its card, and (by a scene-word overlap
scan) with bank/1-1.json to 2-4.json. Blind solve notes weighed: [bank-1-2-copy-blind-solve.json](bank-1-2-copy-blind-solve.json)
(48 of 50 right and confident). The retelling line follows [review r9](bank-2-4-review-r9.md) and the 1.1/1.3 review:
a question FAILS when it keeps a chapter passage's own beats or decisive clue with only names changed; the card's
defining evidence in a new scene is WEAK, not a fail. Tells are judged by the
[calibration](2026-11-26-giveaway-calibration.md) (inherent keys are left).

## Totals
- Reviewed 50. Pass p1, p3 and p4 as they stand: 30. FAIL: 20 (p1 2, p3 18, p4 0).
- Fixed: 13. Dropped: 7, each a retelling whose decision is already asked on its card: i1-2-0b9395bf.4,
  i1-2-b241c9e1.4, i1-2-bbe3e8cc.6, i1-2-1d27ddab.2, i1-2-1227072e.3, i1-2-cd158454.3, i1-2-16c4c6d2.7 (reasons below).
  Every dropped id is level 2, or a level 1 scenario on a card with a third one, so C22 holds (each card keeps 2 level
  1 definitions and 2 level 1 scenarios). New wrong options name only cards already named on that question, or null
  (C16).
- The two unsure blind solves are settled: 92e8e207.6 now asks for detection across the whole room (a mat covers one
  spot), and 1d176e79.5 now says the partners open the exports as agreed (so a file opening proves nothing) and that
  the worry is records passed on, and from which partner.
- Writer's still-weak notes: b1e0e898.7 (heater false alarm) asks a different decision from 92e8e207.5 (which unit
  cuts oven false alarms): kept. 7daeebda.3: the card names lost badges as the risk, the chapter says a lost badge is
  disabled centrally, and the key is the plain everyday answer: kept (WEAK). 218c54fb.5, 4464ac34.2, a47c7ca5.2 narrow
  to two at most for a non-knower: kept.
- Proof: fixes `/tmp/claude-1000/s/787807346055/scratchpad/rv12/fixes-1-2.mjs`, drop reasons
  `/tmp/claude-1000/s/787807346055/scratchpad/rv12/short-add.json`, applied by
  `/tmp/claude-1000/s/787807346055/scratchpad/rv12/prove.sh` to a fresh copy of the repo source
  (`/tmp/claude-1000/s/787807346055/scratchpad/rv12src`, re-copied for the final run): `.scratch/bank-2-4/apply-fixes.mjs`,
  drops removed, short.json reasons added, then `build-bank.mjs --preview --allow-short --src <copy> --package
  dev/careers/out/next/security-plus-sy0-701.json`: "2360 questions ... no problems", no C10 warning on any 1.2 id.
  The preview was then rebuilt from the repo source: "2367 questions ... no problems". The repo bank was not edited.
- p4 (facts beyond the course text): heaters as a cause of PIR false alarms (b1e0e898.7) is backed by manufacturer
  guidance found by search: Tuya support (do not expose to heaters or stoves), Leviton (heat sources nearby can falsely
  register as motion), the GE Interlogix AP950PI instructions (avoid heaters or radiators in view). Everything else
  rests on the cards and d1.md.

## Drop reasons (short.json additions)
- i1-2-0b9395bf: Shrinking the zone with an enforcement point near each resource is asked by .1, .3 and .9, and .8
  reads which systems still share a zone; an intruder reaching every server behind one gateway, fixed in line with
  Zero Trust, retold the chapter's implicit trust zone scenario.
- i1-2-b241c9e1: The device weighed along with the account is asked by .5 and .8; a same-account, two-device comparison
  retold the chapter's subject and system scenario and named the only difference in its stem.
- i1-2-bbe3e8cc: See-through versus opaque fencing is asked by .1 and .3; keeping people out while observers outside
  watch the grounds retold the chapter's fencing scenario with the observers renamed.
- i1-2-1d27ddab: Light for unusable night footage is asked by .8 and .9; a dark clip fixed by lighting rather than more
  cameras retold the chapter's lighting scenario.
- i1-2-1227072e: A pressure sensor for one exact spot is asked by .2 and .9; a single step with people passing close by
  retold the chapter's display case scenario.
- i1-2-cd158454: A microwave unit sensing through a light wall is asked by .6, .7 and .9; night alarms from people
  beyond a wall retold the chapter's sensor comparison scenario.
- i1-2-16c4c6d2: Why any contact with a decoy is suspicious is asked by .1 and .9; an alert on a decoy server,
  investigated at once because no one should touch it, retold the chapter's honeypot example.

## Verdicts

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i1-2-dddf60a9.5 | PASS | PASS | n/a | WEAK: confidentiality is the plain meaning once "read the passport details"; a misdirected send, not the chapter's emailed list | none |
| i1-2-b6050128.2 | PASS | PASS | n/a | WEAK: court-checkable proof of the filer is the card's own evidence; .4 asks signature vs shared key, this one vs hash | none |
| i1-2-b6050128.8 | PASS | PASS | n/a | none; marked lines are evidence, integrity is not an option | none |
| i1-2-0a8d33e2.3 | PASS | PASS | n/a | WEAK: signed in but blocked is the card's definition; scene differs from the chapter's denied share | none |
| i1-2-f3ff4328.3 | PASS | PASS | n/a | WEAK: two knowledge items is the card's key point; the memorized pattern is a new item | none |
| i1-2-bcae1bd8.3 | PASS | PASS | n/a | WEAK: "is this device ours" is the card's concept; decoys are all device-side now | none |
| i1-2-bcae1bd8.4 | PASS | PASS | n/a | WEAK: close to .3 (both choose device certificates); kept as before, .4's decision is the MAC runner after a proven copy | none |
| i1-2-bcae1bd8.8 | PASS | FAIL | n/a | key why ended "the log says nothing about the console's patch level", naming something no option or log line shows (whole-read rule) | key why: "The console showed a certificate from the network's device CA and proved it holds the matching private key, so the switch knows which device connected." |
| i1-2-218c54fb.4 | PASS | PASS | n/a | INHERENT: rights tied to job titles is the definition of role-based access; no other RBAC evidence exists | none |
| i1-2-218c54fb.5 | PASS | PASS | n/a | WEAK: decoys are process fixes that keep per-person grants; narrows to two at most | none |
| i1-2-ffabbe55.6 | PASS | PASS | n/a | none; own team and a costed plan settle gap analysis over the audit | none |
| i1-2-11f54fd8.4 | PASS | PASS | n/a | WEAK: near 479731d1.3 (network trust removed), but that card asks policy vs location | none |
| i1-2-d7797bd7.5 | PASS | FAIL | n/a | no role in the stem | stem: "A network engineer at a stadium operator notes that a software agent on each staff laptop holds back traffic to the ticketing system until a central risk service tells it a session may start." |
| i1-2-b7e50561.2 | PASS | PASS | n/a | WEAK: an unfamiliar device raising verification is the card's example; .3 asks the benefit | none |
| i1-2-b7e50561.4 | PASS | PASS | n/a | WEAK: allow, step up, refuse is the card's concept; signals are new | none |
| i1-2-380bde66.2 | PASS | FAIL | n/a | no role in the stem | stem: "The IT manager of a stock photo agency used to give freelance photographers a login to its whole file server. Now each freelancer gets an upload page that reaches only that freelancer's own folder." |
| i1-2-380bde66.3 | PASS | FAIL | n/a | kept the chapter's threat scope Scenario beats (one device compromised, reached only the one allowed service, adaptive identity decoy) with names changed; no role | stem: "The network lead of a city parking company places each pay station in its own small network zone. From that zone, a pay station can reach the card payment service and nothing else on the company network." ask: "Which of the following Zero Trust concepts does this design apply?" detail: "can reach the card payment service and nothing else". options: KEY Threat scope reduction (Each pay station gets only the access its job needs, so a station taken over by an attacker could reach almost nothing.); Adaptive identity (Nothing in the design changes how much verification is asked; it limits what each pay station can reach.); Multifactor authentication (No one signs in here; the design limits what each pay station can reach.); Gap analysis (A gap analysis is a planning study that compares a program with a standard; it does not limit a device.). explain: "Threat scope reduction limits what any one account or device can reach, so if it is compromised the incident stays small." |
| i1-2-380bde66.8 | PASS | PASS | n/a | INHERENT: narrower grant means less reach | none |
| i1-2-479731d1.2 | PASS | PASS | n/a | WEAK: role, device and time in one central rule is the card's own example; the duty roster is new | none |
| i1-2-2ba8977f.2 | PASS | PASS | n/a | WEAK: credential plus gateway setup after approval is the card's example | none |
| i1-2-2ba8977f.8 | PASS | PASS | n/a | none; agent, gateway and teardown in one sender's messages | none |
| i1-2-d12236b3.8 | PASS | PASS | n/a | none; a time rule and DENY differ from .7's trust score | none |
| i1-2-0b9395bf.3 | PASS | FAIL | n/a | no role in the stem | stem: "A network engineer at a brewery reviews the network drawing. One gateway sits in front of a single segment that holds the brewing controls, the order database and the staff email server, and nothing checks traffic between those systems once it is past the gateway." detail: "nothing checks traffic between those systems once it is past the gateway" |
| i1-2-0b9395bf.4 | PASS | FAIL | n/a | retold the chapter's implicit trust zone Scenario (past one gateway every server reachable, fix in line with Zero Trust, stronger firewall runner) | DROP (reason above) |
| i1-2-0b9395bf.8 | PASS | FAIL | n/a | retold the chapter's before/after example; key was its wording ("each zone holding one service"); line 3 printed the verdict | stem: "Halfway through a redesign, a network architect at a hydroelectric utility tests what an operator console can reach after it is admitted only to turbine-hmi." ask: "Which of the following systems still share an implicit trust zone with turbine-hmi?" artifact (output, mark []): "console admitted to turbine-hmi" / "dam-gates blocked at its own gateway" / "billing reachable, no further check" / "mail reachable, no further check" / "file-share blocked at its own gateway". detail: "reachable, no further check". options (all 0b9395bf): KEY "Billing and mail", "Dam-gates and file-share", "Dam-gates and billing", "Mail and file-share" (each system appears twice); whys and explain in the fixes file |
| i1-2-b241c9e1.2 | PASS | PASS | n/a | WEAK: a non-human requester is the card's definition | none |
| i1-2-b241c9e1.4 | PASS | FAIL | n/a | retold the chapter's subject and system Scenario (valid account, flawed device, read-only); "same account" left only the device as a difference (stem rules out the decoys) | DROP (reason above) |
| i1-2-b241c9e1.8 | PASS | FAIL | n/a | the record showed only the host's state, so every wrong option was ruled out by absence; also the chapter's request record | stem: "A security analyst at a zoo reviews the access record below after a ticketing sync job was refused." ask: "Which of the following does this record show led to the refusal?" artifact adds network "office LAN" and threat_feed "no match" lines; options: "The service account's credential" (shown valid), "The network the request came from" (named, nothing flagged), KEY "The state of the host it came from", "A match on a threat intelligence feed" (no match shown) |
| i1-2-2dbfd6d2.8 | PASS | FAIL | n/a | "the box in front of the ticket API" in the stem is the chapter's PEP clue and settled the answer before the log | stem: "A security analyst at a concert hall reviews the log below for a tablet's connection to the ticket API." |
| i1-2-4464ac34.2 | PASS | PASS | n/a | INHERENT: posts that stop trucks while people walk between is the card's definition | none |
| i1-2-a47c7ca5.2 | PASS | PASS | n/a | WEAK: one-at-a-time entry is the card's definition; turnstile scene is new | none |
| i1-2-a47c7ca5.7 | PASS | PASS | n/a | none | none |
| i1-2-bbe3e8cc.6 | PASS | FAIL | n/a | retold the chapter's fencing Scenario (keep out, observers outside see in, opaque wall runner) with cameras renamed patrols; .1 asks see-through fencing | DROP (reason above) |
| i1-2-bbe3e8cc.7 | PASS | PASS | n/a | INHERENT: "boundary mesh" is the plain meaning of fencing | none |
| i1-2-0b16de98.7 | PASS | PASS | n/a | INHERENT: a camera's face match and clip is video surveillance | none |
| i1-2-7daeebda.3 | PASS | PASS | n/a | WEAK: see totals | none |
| i1-2-1d27ddab.2 | PASS | FAIL | n/a | retold the chapter's lighting Scenario (unusable night footage, lighting not more cameras); .8 asks the same decision | DROP (reason above) |
| i1-2-92e8e207.6 | FAIL | PASS | n/a | blind solver unsure: nothing ruled out a pressure mat as the second pick | stem: "The general manager of a boutique hotel needs motion detection across the whole luggage storage room at night. The room shares a thin plywood wall with the lobby, where guests check in around the clock, and lobby movement must not set off the alarm." |
| i1-2-b1e0e898.7 | PASS | PASS | PASS | none; every option names the heater, the zone type decides | none |
| i1-2-1227072e.3 | PASS | FAIL | n/a | retold the chapter's display case Scenario (one spot, people pass nearby, area sensor wrong); .2 asks the same decision | DROP (reason above) |
| i1-2-cd158454.3 | PASS | FAIL | n/a | retold the chapter's sensor comparison Scenario (alarms from people beyond a light wall); .6, .7, .9 ask it | DROP (reason above) |
| i1-2-cd158454.6 | PASS | PASS | n/a | WEAK: sensing through drywall is the card's key point; wiring constraint is new | none |
| i1-2-cd158454.7 | PASS | FAIL | n/a | the fix line printed the problem and two decoys named other sensor types than the log's microwave zone (all ruled out by the log) | ask: "Which of the following changes stops these alarms and keeps the whole packing room covered?" artifact: fix line removed. options: "Raise the unit's sensitivity", "Swap the unit for a mat at the room's door" (1227072e), KEY "Limit the unit's range to the room", "Add a second microwave unit in the room"; explain names range limits |
| i1-2-16c4c6d2.7 | PASS | FAIL | n/a | retold the chapter's honeypot example (decoy contacted, investigate the address at once); .1 asks why decoy contact is suspicious | DROP (reason above) |
| i1-2-16c4c6d2.8 | PASS | FAIL | n/a | the ask ("taken and then used outside") defined the right alert, so reading alone found it | ask: "Which alert came from a honeytoken?" whys: first = honeypot, second = honeyfile, fourth = honeynet, third = planted number used (honeytoken) |
| i1-2-36635eb8.2 | PASS | FAIL | n/a | a team, not a role, in the stem | stem: "The threat hunting lead of a satellite operator wants to record ..." (rest unchanged) |
| i1-2-36635eb8.7 | PASS | PASS | n/a | INHERENT: a list of linked fake hosts is a honeynet | none |
| i1-2-2b388cf0.2 | PASS | PASS | n/a | WEAK: a bait file alerting on access is the card's example; copy trigger is new | none |
| i1-2-2b388cf0.7 | PASS | PASS | n/a | WEAK: .6 chooses the callback, this one reads it from a record (a scene and an artifact are different evidence, r9) | none |
| i1-2-1d176e79.5 | FAIL | PASS | n/a | blind solver: a honeyfile also fit, since partners receive whole export files | stem: "The privacy lead of a genealogy website sends family tree exports to three research partners, who open them and load the records into their own databases as agreed. She worries that one partner might resell the records, and she wants to learn if any of them ever reach anyone else, and from which partner." detail: "wants to learn if any of them ever reach anyone else". Honeyfile why: "A honeyfile alerts when that decoy file is opened, and the partners open the exports as agreed; resold records can travel without the file." edge: "The partners open the exports as agreed, so a file opening proves nothing; fake records placed in each export are noticed wherever the data turns up, even far from the site." |

## Still weak (for the next blind solve)
- No blind solve was run on the 13 fixed questions.
- 0b9395bf.8 (new): a non-knower may map "no further check" to a shared zone; the 2 by 2 options are balanced.
- cd158454.7 (new): the range limit is the sensible fix even to a non-knower; the second microwave unit and the mat are
  the lures.
- b241c9e1.8 (new): "not reporting" reads as negative to anyone; the record now shows every option's input.
- 92e8e207.6 keeps a thin wall to a busy space, near b1e0e898.8 (plasterboard wall to a hall), which asks a different
  decision (the passive unit, by its no-signal requirement).

Sources (p4): [Tuya support](https://support.tuya.com/en/help/_detail/K9hw4enjqq1jx),
[Leviton sensor placement](https://leviton.com/support/resources/product-support/timers-and-sensors/sensor-light-switches/what-installation-and-placement-considerations-should-be-made-for-sensors),
[GE Interlogix AP950PI instructions](https://www.homecontrols.com/blogs/product-manuals-documentation/ge-interlogix-ap950pi-pir-detector-installation-instructions).

## Round 2 (after the blind solve of the 13 fixes)

The blind solve (docs/reviews/bank-1-2-copy2-blind-solve.json) got all 13 fixed questions right but flagged
four as retellings of the chapter. Fix module: `rv12/fix2-1-2.mjs` (2 rewrites, 2 drops); drop reasons merged into
the card's one short.json reason: `rv12/short-add2.json`. Proof on a fresh copy of the current repo source:
2358 questions, no problems. Preview rebuilt from the repo source: 2360 questions, no problems.

| id | verdict | change |
|---|---|---|
| i1-2-0b9395bf.3 | rewritten | The brewery scene kept the chapter's beat (one gateway, free reach past it). New decision: a trainer shows four gateway placements and the learner picks the one that leaves the largest implicit trust zone. No intrusion, no "fix it" step. Needed for C22 (the card's second level-1 scenario), so not dropped. |
| i1-2-92e8e207.6 | rewritten | Plywood wall beside a busy lobby retold the infrared and ultrasonic Scenarios. New decision (still Select TWO): whole-floor coverage in a seed bank drying room where fans blow unheated air all night and the walls are steel lined. Infrared and microwave fit; ultrasonic fails on strong drafts (course text); mat and door contact cover one point. A first draft about motion straight toward a stair unit was rejected: it reused b1e0e898.6's decision. |
| i1-2-36635eb8.2 | dropped | Recording an intruder moving between fake machines is the chapter's honeynet Scenario in other words. The decision is asked by .1 (what a honeynet shows that a honeypot cannot) and .7; .3 and .4 keep C22. New short.json reason for the card. |
| i1-2-cd158454.7 | dropped | The key restated the chapter's installer example and comparison fix ("range reduced"), and the only textbook alternative (swap for PIR) could not be added without a second right answer. Through-wall sensing is asked by .6 and .9; .2 and .4 keep C22. The card's existing reason was rewritten to stop citing .7 and to name this drop. |
| i1-2-16c4c6d2.8 | kept (judge only) | The four alerts follow the comparison table's four rows, but each in a new scene; that is the card's defining evidence used freshly, WEAK by the r9 line, not a retelling. |
| i1-2-b241c9e1.8 | kept (judge only) | The record rules out the credential and the threat feed, but reading the record IS the skill of an artifact question, and the network option stays plausible until the host line is read. WEAK, no change. |

p4 for the rewrites: every fact is in the course text (d1.md: PIR senses body heat and is affected by heat sources;
microwave does not pass metal; ultrasonic "Strong drafts can disturb motion detectors"; implicit trust zone = what is
past one enforcement point, kept small). No outside fact added.
