# Giveaway fixes: bank objective 2.1

Date: 2026-11-27. File: `dev/careers/sources/security-plus-sy0-701/bank/2-1.json`. Related:
[re-judge](2026-11-27-giveaway-rejudge-2-1.md), [sweep](2026-11-26-giveaway-sweep-1-4-and-2-1.md),
[calibration](2026-11-26-giveaway-calibration.md), [1.4 fixes](2026-11-26-giveaway-fixes-1-4.md).

One writer, 60 STRONG ids from the re-judge. 59 rewritten (rev +1 each, nothing else touched), 1 kept. Every key keeps
its meaning, slot, kind, level and pick. Each id's history in `bank-2-1-*.md` was read first; clauses an earlier
fix added were kept (7441fae3.4 "already logged as data exfiltration" and "No demand has ever arrived"; cc44e0ba.3
"the outage itself was never the aim"; 33ce6508.2 "no records were read or changed"; 7bd60b6b.2 "under the vendor's
published bug bounty program"; 7441fae3.5 "Ransom demands: none", "Sale listings found: none"; the whys reviewers
fixed on b0dd9537.5 and 765d31b4.3 option 2 were either kept or their option replaced). The 2.1 lessons hold: no why
says money proves an actor, states can steal money, nation-states and organized crime are "typically" most capable.
Build preview (`--preview --allow-short`): no problems; no C24 or C25 on any of these ids; C10 warnings left on them
are stem words in wrong options (deliberate lures). Exam and bank tests: 241 passed.

| id | result | tell | what changed |
|---|---|---|---|
| i2-1-595d0ac6.1 | rewritten | decoys named non-people (path, flaw, data); key alone differed in form | All four "An actor is ..." about people: outside the organization, broke a law, group with a budget; key "whoever causes the harm, even carelessly" |
| i2-1-595d0ac6.3 | rewritten | decoys absolute or absurd | Decoys are other analyses: asset inventory, vulnerability scan, breach cost |
| i2-1-595d0ac6.4 | rewritten | decoys were attacks and flaws, not actors (C24) | Decoys Competitor, Script kiddie (old name, row exists), Advanced persistent threat (campaign style); ask "Which entry"; explain names why each is out |
| i2-1-595d0ac6.5 | rewritten | stem named away skill, position and tools | Stem shows evidence: both phished staff, each rented an off-the-shelf kit (different kits); whys read the attributes from it |
| i2-1-595d0ac6.6 | rewritten | decoys absurd | Replies to the manager: agree (intent required), keep but blame the cloud provider, agree until a leak; key "Keep it, since shadow IT is a listed actor type" |
| i2-1-595d0ac6.7 | rewritten | key the only hedged caveat | Wrongs hedged or neutral: hacktivists usually above organized crime, order ranks wanting harm, insiders rank low; old organized crime why kept |
| i2-1-595d0ac6.9 | rewritten | absurd decoys (firewall vendor, news, hours) | Decoys threat vectors, vulnerabilities targeted, size of damage |
| i2-1-765d31b4.3 | rewritten | key restated "years"; decoys trivially cheap | Key "Custom implants and zero-day exploits"; decoys cheap but real: rented botnet, phishing kit, bulk stolen passwords |
| i2-1-765d31b4.6 | rewritten | ask "advanced persistent threat" shared "Persistence" | Ask "Which trait linked to nation-state campaigns" |
| i2-1-765d31b4.7 | rewritten | stem named away payment, skill and cause | "nobody demanded payment" dropped; attribution shown as evidence (control servers traced to a military intelligence unit) |
| i2-1-75573ecf.3 | rewritten | decoys absolutes ("proves", "must") | Decoys: damage shows a skilled team, public exploits rarely do lasting harm, wiping shows ransom |
| i2-1-75573ecf.4 | rewritten | key restated maker's login and missing fixes | Stem gives only free downloadable tools; whys and edge carry the default password and patch reasoning |
| i2-1-75573ecf.9 | rewritten | "outsiders" restated as external; lone hedged key | Stem drops "outsiders" and "no research"; wrongs in pairs: Usually internal, High sophistication, Often very well funded |
| i2-1-28f3af6b.5 | rewritten | only the key spoke of what the team handles | All four "The X is often Y": demand for payment, hidden for years, staff member |
| i2-1-5d300acf.8 | rewritten | mark only on the answer's line | Mark on entries 2 and 3 (both exports) |
| i2-1-5d300acf.9 | rewritten | keys restated the finding; decoys perimeter | Finding as evidence (former staff accounts active, rights piling up); keys deprovisioning and access recertification; decoys other insider controls (separation of duties, mandatory vacations, training) |
| i2-1-b0dd9537.3 | rewritten | stem "no political message, no sign of state links" | Positive evidence of a criminal business (leak site, many victims, affiliates recruited on underground forums for a share); whys keep "nothing points to a state" |
| i2-1-b0dd9537.5 | rewritten | key the only hedged; non sequitur decoys | Hacktivist decoy replaced by "Agreed, since criminal groups write their own tools"; fixed whys kept |
| i2-1-2cf358a6.3 | rewritten | key restated "never on the asset list"; attacker named away | Key "It sat outside IT's patch process"; attacker decoy replaced by "Its patches failed to install" |
| i2-1-2cf358a6.5 | rewritten | two absurd decoys | Discipline staff, train on the policy, in place of malicious insiders and firewall vendor |
| i2-1-2cf358a6.6 | rewritten | absurd decoys | Shadow IT covers only software, still gets antivirus updates, unsupported systems as an actor type |
| i2-1-2cf358a6.8 | rewritten | mark on the answer's line, which printed status=not_on_list | Status fields removed; approved services named in the stem; mark lines 1 and 2 |
| i2-1-2cf358a6.9 | rewritten | "nobody intends harm" named away sabotage; absurd decoys | Clause dropped; decoys defacement and a ransom demand; key "Privacy rules broken by where data is kept" |
| i2-1-34d297c4.3 | rewritten | "no technical training" vs "skilled crew" | Evidence instead: system she uses every day; crew wrote custom malware |
| i2-1-34d297c4.5 | rewritten | key restated the stem; absolute decoys | Key "Skill and funding can sit at opposite levels"; wrongs "count as one attribute", "lone actor most likely an insider", "finding a flaw reveals the motive" |
| i2-1-34d297c4.6 | rewritten | key alone lacked "Move it to" | Key "Move it to the motivation section" |
| i2-1-34d297c4.9 | rewritten | note shared "funded" and "writes its own malware" with keys | Note: forty people on salary, implants antivirus has never seen, unreported flaws |
| i2-1-d01a9792.3 | rewritten | key restated "no badge or account" | Key "External, since location does not decide it"; decoy "reached the control network"; fixed stem kept |
| i2-1-d01a9792.4 | rewritten | key restated "an outsider would search for weeks" | Evidence: few sets among thousands with similar names, within minutes of logging in |
| i2-1-d01a9792.5 | rewritten | all decoys staff controls | Decoys DLP on outbound mail, offsite backups, separation of duties |
| i2-1-f924dd16.4 | rewritten | "large budget" vs "free tools"; absurd absolutes | Stem: salaried developers and affiliates vs a shared flood tool; decoys "exploits are sold cheaply", "zero-days are found, not bought" |
| i2-1-f924dd16.5 | rewritten | "rather than finding one itself" named away skill | Clause dropped |
| i2-1-f924dd16.6 | kept | key "time" vs eleven months | Inherent: the card point is that time is a resource, so a fair question must show a duration; money and tooling are not described, so no decoy is named away by wording |
| i2-1-f924dd16.7 | rewritten | absolute decoys | "activists often get state backing", "activists rarely repeat attacks"; checked whys kept |
| i2-1-f924dd16.8 | rewritten | mark only on the answer's line | Mark lines 3 and 4 |
| i2-1-8023de74.2 | rewritten | "similar budgets", "two outside groups" | Two ransomware crews of similar size that pay salaried staff; whys read position and motive from that |
| i2-1-8023de74.3 | rewritten | key restated "what she built"; absolute "must back her" | Key "Rate it high, whatever her position"; decoy "a state likely backs her" |
| i2-1-8023de74.4 | rewritten | key restated stealth and persistence; "noisy" contradicted | Key "A high level of sophistication"; decoys unskilled with a public kit, quick payment goal |
| i2-1-8023de74.6 | rewritten | key the only hedged | All four "X often drives capability" (position, motive, target choice); key why reworded per the oversight note |
| i2-1-8023de74.7 | rewritten | key was the stem's A, B, C order | Stem order now flaw finder, unchanged runner, rewriter; key "B, C, A"; whys follow |
| i2-1-8023de74.8 | rewritten | mark only on the answer's line | Mark lines 1 and 3 |
| i2-1-67047160.3 | rewritten | key the only hedged | Wrongs hedged with "usually" |
| i2-1-67047160.4 | rewritten | mark on the line labeled "Goal" | Labels removed, mark removed, options "Line 1" to "Line 4", ask "points to" |
| i2-1-67047160.5 | rewritten | keys hedged beside absolutes | Wrongs hedged: shadow IT meant to harm, espionage ends in ransom, blackmail the end goal |
| i2-1-67047160.6 | rewritten | absurd decoys | "It should say malicious insider", "Insider threat is a vector" |
| i2-1-be91575f.5 | rewritten | keys alone shared "data" | Decoys offsite data backups, database replication, redundant data center power |
| i2-1-7441fae3.2 | rewritten | stem named away every other goal | Evidence: hidden forwarding rule, log entries deleted weekly; whys reason from stealth |
| i2-1-7441fae3.4 | rewritten | stem named away exfiltration and blackmail | Fix-added clauses kept; Blackmail decoy replaced by Financial gain (not named away) |
| i2-1-7441fae3.5 | rewritten | lines named away money, blackmail, chaos | Fix-added lines kept; Blackmail and Disruption and chaos replaced by Revenge and Political beliefs; mark moved to the what, when and how lines |
| i2-1-33ce6508.2 | rewritten | stem named away exfiltration, espionage, maintenance | Fix-added stem kept; decoys Defacement of the site and Credential theft (level 1: untaught cards not allowed) |
| i2-1-33ce6508.3 | rewritten | stem "nothing read or copied"; absurd licensing decoy | Evidence: logs show only write commands; decoy Financial fraud |
| i2-1-33ce6508.5 | rewritten | quiet vs 2.1 million; absurd price change | Decoys altering stored order records, defacing the checkout page |
| i2-1-aacde5b1.5 | rewritten | key restated the price email; decoy contradicted "stole" | Key "The intruder made the theft known"; decoy "stayed weeks, not years" |
| i2-1-fe8ab197.6 | rewritten | keys hedged beside absolutes | Wrongs "usual motive of hacktivists", "mostly drives nation-state attacks", "rarely involves stealing data" |
| i2-1-7bd60b6b.2 | rewritten | plainly unethical decoys; key restated the vendor's ask | Decoys partial write-up now, post in 30 days, share with peers; key "Keep the details private until the fix" (no claim about publishing after) |
| i2-1-7bd60b6b.4 | rewritten | key restated the threat; decoys not reasons | Key "Disclosure is used as leverage for money"; decoys email channel, payment page, no real name |
| i2-1-7bd60b6b.5 | rewritten | plainly unethical decoys | Keep full copies of personal data, publish once the test ends, test linked partner systems |
| i2-1-cc44e0ba.3 | rewritten | stem named away service disruption and money | The service disruption clause is the fix-added edge (kept, it is the deciding detail); Financial gain decoy replaced by Political beliefs |
| i2-1-cc44e0ba.4 | rewritten | post named away money and the city; mark on that line | Post shows evidence (fun of the angry replies, any site); mark lines 2 and 3 |
| i2-1-065ea13c.3 | rewritten | absurd decoys | "No soldiers or weapons were involved", "The outage lasted less than a day" |

## Still weak (said plainly)
- Several 2.1 questions keep an inherent plain-English pull once the deciding detail is shown (espionage from hidden
  reading, war from "criminal group", motive from payment versus protest). The rewrites remove the named-away and
  restated tells, not that pull.
- b0dd9537.3: "shows no sign of state links" is now carried by positive evidence of a criminal business and by the
  whys; a fact checker may want the clause back.
- 7441fae3.5 and 7441fae3.4 keep fix-added lines that still rule out Financial gain; the other decoys are no longer
  named away.
- Not yet read by an independent reviewer or a blind solver.
