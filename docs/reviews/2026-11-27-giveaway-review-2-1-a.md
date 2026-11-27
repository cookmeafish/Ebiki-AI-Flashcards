# Giveaway rewrites 2.1: review A (passes 1, 3 and 4)

Reviewer: review agent A, which did not write these rewrites. Date: 2026-11-27. File:
`dev/careers/sources/security-plus-sy0-701/bank/2-1.json`. Scope: the 30 ids of the blind set `blind-a21g-1.json` (ids
only read). Related: [re-judge](2026-11-27-giveaway-rejudge-2-1.md), [fixes](2026-11-27-giveaway-fixes-2-1.md),
[calibration](2026-11-26-giveaway-calibration.md), [2.1 pass 4](bank-2-1-pass4.md), [1.3 pass 4](bank-1-3-pass4.md).
Review B does the other half.

## Method
- Hash check: `questionHash(shapeExamQuestion(q).q)` for all 30 at the start and at the end: identical. Nothing in the
  bank or stamps was edited; the stamp script was not run.
- Each rewrite was compared with its version before commit 9eb74cb (git), and each id's history in
  `docs/reviews/bank-2-1-*.md` was grepped. Fix-added clauses checked present: 765d31b4.3 explain "typically";
  b0dd9537.3 explain "though some states also steal money, so who is behind the attack decides" (kept), key and
  nation-state whys "nothing pointing to a state"; b0dd9537.5 key "skill does not decide", option 0 and 2 whys "with
  nothing pointing to a state" (kept); d01a9792.3 stem "Nobody at the mill had given him a badge or an account" (kept).
  No fix-added clause was dropped in these 30.
- Pass 3 first question for each: could a reader who knows no security pick the key? Each tell is ruled FIXABLE (exact
  fix) or INHERENT/WEAK (passes). Artifact marks checked (5d300acf.8 marks entries 2 and 3, both exports;
  2cf358a6.8 marks lines 1 and 2, both uploads: evidence, not only the answer's line).
- Option `item` ids were checked against what each option names: seven rewrites kept the old option's card id after the
  option text changed (listed as pass 3 fails, exact id given).

## Sources read this session
- CISA AA24-241A, https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-241a : Iran-based actors worked with
  NoEscape, Ransomhouse and ALPHV affiliates "in exchange for a percentage of the ransom payments"; Pay2Key hack and leak
  was an information operation, not for ransom.
- CISA AA22-187A, https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-187a : North Korean state-sponsored
  actors used Maui ransomware against healthcare, expecting payment.
- Microsoft, Moonstone Sleet (2024-05-28),
  https://www.microsoft.com/en-us/security/blog/2024/05/28/moonstone-sleet-emerges-as-new-north-korean-threat-actor-with-new-bag-of-tricks/ :
  a North Korean actor deployed custom ransomware (FakePenny), demanded $6.6M, "both intelligence collection and revenue
  generation".
- NCSC and NCA, Ransomware, extortion and the cyber crime ecosystem,
  https://www.ncsc.gov.uk/whitepaper/ransomware-extortion-and-the-cyber-crime-ecosystem : RaaS with affiliates and leak
  sites, a share of about 45% falling; buy-a-build appeals to smaller, lower skill groups; in-house development by
  groups such as Cuba and Vice Society; Russian-language groups' state links mostly tolerance.
- NIST CSRC glossary, advanced persistent threat, https://csrc.nist.gov/glossary/term/advanced_persistent_threat :
  "sophisticated levels of expertise and significant resources", pursues objectives repeatedly over an extended period,
  adapts to defenders.
- NIST CSRC glossary, threat source, https://csrc.nist.gov/glossary/term/threat_source : includes a situation that may
  "accidentally trigger a vulnerability" and human error.
- CISA, Defining Insider Threats,
  https://www.cisa.gov/topics/physical-security/insider-threat-mitigation/defining-insider-threats : insider = "any person
  who has or had authorized access to or knowledge of an organization's resources"; negligent and accidental insiders.
- MITRE ATT&CK Sandworm Team G0034, https://attack.mitre.org/groups/G0034/ (first 100,000 characters): a group profile
  lists "Techniques Used" (spearphishing T1566.001, exploit public-facing application T1190) and software.
- Cards `i2-1-*` (and i2-5-7397fe38, i4-8-e151355b, i2-3-0a880ba1, i1-2-f7da1d02) in
  `public/careers/security-plus-sy0-701.json`.
- Not read: the chapter `d2a.md` was not reopened (cards used); no source for shadow IT beyond the card.

## Totals
- Pass 1: 28 PASS, 2 FAIL. Pass 3: 19 PASS, 11 FAIL. Pass 4: 26 PASS, 4 FAIL.
- PASS all three: 15 of 30.

## Writer's doubts and blind solver flag
- b0dd9537.3: the no-state meaning is still carried (key why and nation-state why "nothing points to state direction",
  explain "who is behind the attack decides"), and the new stem gives positive evidence of a criminal business (leak
  site, many victims, affiliate recruiting). Not contested: no source read shows a state RUNNING an affiliate program.
  One word fails pass 4: the nation-state why says the victim list and paid affiliates "mark" a criminal business, while
  AA24-241A shows state-linked actors working inside ransomware operations for a share of payments. Fix below.
- 765d31b4.6: the blind solver's tell ("keeps coming back" maps to "Persistence") is INHERENT: persistence is the
  plain meaning of the P in APT. Passes 3. The explain's "the defining trait" fails pass 4 (fix below).

## Per question

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-1-595d0ac6.1 | PASS | PASS | PASS | Tell removed: all four "An actor is ..." about people. Key matches the threat source glossary (accidental). | none |
| i2-1-595d0ac6.3 | PASS | PASS | PASS | INHERENT: only the key speaks of the attacker, which is what knowing the actor means. | none |
| i2-1-595d0ac6.4 | PASS | PASS | PASS | Decoys are real neighbors (competitor was on SY0-601). | none |
| i2-1-595d0ac6.5 | PASS | PASS | PASS | INHERENT: payment versus protest is the plain meaning of motive. Soft: resources why says "cheap" kits, a word the stem never uses. | optional: options[2].why "Both rented ready-made kits from a forum, so nothing points to a difference in resources." |
| i2-1-595d0ac6.6 | PASS | FAIL | PASS | Two option items are left from the old options: option 0 ("Agree, since only harmful intent makes an actor") carries the hacktivist card, option 3 ("Agree, until data is shown to have leaked") the organized crime card; neither names those. | options[0].item: null. options[3].item: "i2-1-be91575f" (data leaving) or null. |
| i2-1-595d0ac6.7 | PASS | FAIL | PASS | (1) The key is still a caveat true of any ranking ("typical, and single groups vary"), pickable without knowledge. (2) Option "The order ranks how much each type wants harm" is ruled out by the stem's own "ranks actor types by capability". (3) Items left from old options: that option carries the unskilled card, "Insiders rank low..." carries the shadow IT card. | options[0].t: "Some state-backed groups have limited skill" (why unchanged). options[2].t: "The order also shows how often each type attacks", options[2].why: "Capability is not frequency; the ranking says nothing about how often each type attacks.", options[2].item: null. options[3].item: "i2-1-5d300acf". |
| i2-1-595d0ac6.9 | PASS | FAIL | FAIL | CONTESTED: real actor profiles list the vectors an actor uses (MITRE ATT&CK G0034 "Techniques Used": spearphishing, exploit public-facing application), so "The threat vectors it tends to use" fairly answers "Which details should each profile include?". | ask: "Which two bases does SY0-701 use to compare them? (Select TWO)". options[1].why: "Real profiles often list vectors too, but SY0-701 compares actors by attributes and motivation; vectors are a separate topic." |
| i2-1-765d31b4.3 | PASS | FAIL | PASS | INHERENT pull (custom work costs more) passes. Item left from the old option: "A phishing kit with a fake login page" carries the hacktivist card. | options[2].item: null. |
| i2-1-765d31b4.6 | PASS | PASS | FAIL | p3 INHERENT (blind solver flag). The explain calls persistence "the defining trait of an APT"; NIST (SP 800-39 via the CSRC glossary) defines an APT by sophisticated expertise and significant resources as well as persistence. | explain: "Persistence is a core trait of an APT: when a route is blocked, the actor adapts and returns rather than giving up." |
| i2-1-765d31b4.7 | PASS | PASS | PASS | INHERENT: a military intelligence unit is the plain meaning of a state actor; the attribution is evidence now. | none |
| i2-1-75573ecf.3 | FAIL | FAIL | PASS | (1) Option 3 why says "No demand was made"; the stem never says so (invented fact). (2) Option 2 "Attackers using public exploits rarely do lasting harm" is contradicted by the scene itself (the server was wiped). (3) Option 3 carries the hacktivist card left from the old "protest group" option. | options[3].why: "Nothing here shows a demand; wiping a server does not point to ransom or to any one motive." options[3].item: "i2-1-fe8ab197". options[2].t: "Antivirus would have stopped this exploit", options[2].why: "Nothing says antivirus would catch it; a public exploit against an unpatched server is stopped by the patch it targets." |
| i2-1-75573ecf.4 | PASS | PASS | PASS | INHERENT (basic hygiene for downloaded tools). Soft: zero-day why "free downloaded tools use flaws that already have patches" is absolute (public exploits for unpatched flaws do appear); no source read this session contradicts it. | optional: options[1].why "...free downloaded tools mostly use flaws that already have patches." |
| i2-1-75573ecf.9 | PASS | PASS | PASS | Opposite pairs are fair lures; "outsiders" no longer in the stem. | none |
| i2-1-28f3af6b.5 | PASS | FAIL | PASS | Tell kept: the ask is about the communications team and only the key ("reputation") connects to communications. | stem: "An incident response lead at a vaccine maker reviews the response plan after protest groups threaten the company over animal testing." ask: "Which kind of harm should the plan expect most from these groups?" options: key "Public damage to the company's reputation" (why unchanged); "A payment demand to unlock files" (item b0dd9537, why unchanged); "Data theft kept hidden for years" (item 765d31b4, why unchanged); "Sabotage by a staff member" (item 5d300acf, why "Hacktivists are usually external, so staff sabotage is not what these groups bring."). explain unchanged. |
| i2-1-5d300acf.8 | PASS | PASS | PASS | Mark now on both exports (entries 2 and 3). INHERENT: an all-records export at night is the plain meaning of misuse. | none |
| i2-1-5d300acf.9 | PASS | PASS | PASS | INHERENT: removing access at departure is the plain fix for former staff accounts. | none |
| i2-1-b0dd9537.3 | PASS | PASS | FAIL | No-state meaning carried (see doubts). Nation-state why "a wide victim list and paid affiliates mark a criminal business" reads as proof; AA24-241A shows state-linked actors in ransomware operations for a share of payments. | options[1].why: "Skill and custom tools fit a state too, but nothing points to state direction: a wide victim list and paid affiliates point to a criminal business." |
| i2-1-b0dd9537.5 | PASS | FAIL | FAIL | (1) p3: the key is still the only "it varies" answer among assertive decoys. (2) p4: new option 3 why "Only the biggest criminal groups tend to write their own malware" is absolute; NCSC names in-house developers such as Cuba and Vice Society and says buy-a-build suits smaller groups, not that only the biggest build. (3) Option 3 carries the hacktivist card. | options[1].t: "Many criminal groups rent malware; skill does not decide" (keeps the fix-added clause). options[3].why: "Many criminal groups rent or buy kits rather than write their own, so renting does not rule out organized crime." options[3].item: "i2-1-8023de74". |
| i2-1-2cf358a6.3 | PASS | PASS | PASS | INHERENT: unmanaged is the meaning of shadow IT. | none |
| i2-1-2cf358a6.5 | PASS | FAIL | PASS | Tell kept: key "quick to get" still restates the stem's two-week setup. Option "Discipline staff who skipped approval" carries the insider card but names no insider. | options[3].t: "Pre-approve a shared service for every project", options[3].why: "A service that is ready for every project removes the two-week wait that sent staff around IT." edge: "The cause is a slow approved route. Making the approved service ready at once removes it, while a ban leaves it in place." options[1].item: null. |
| i2-1-2cf358a6.6 | PASS | PASS | PASS | INHERENT ("shadow" means hidden; IT runs this PC). | none |
| i2-1-2cf358a6.8 | PASS | PASS | PASS | Status fields gone; approved list in the stem; mark on two uploads. | none |
| i2-1-2cf358a6.9 | FAIL | FAIL | PASS | CONTESTED inside the bank: an unpatched shadow IT system can be the way in for a ransom attack (2cf358a6.3 is a breached shadow server; this explain says shadow IT "leaves systems unpatched"), so "A ransom demand from a criminal group" is a fair risk to name. It also carries the nation-state card. | options[4].t: "Staff selling customer data on purpose", options[4].why: "Selling data on purpose is a malicious insider for money; staff who pick unapproved tools usually mean no harm.", options[4].item: "i2-1-fe8ab197". |
| i2-1-34d297c4.3 | PASS | PASS | PASS | INHERENT ("outside crew" versus her own system is the plain meaning of position). | none |
| i2-1-34d297c4.5 | PASS | FAIL | PASS | INHERENT pull passes. Option 3 "Finding a new flaw reveals the motive" carries the nation-state card (left from "needs a state budget"). | options[3].item: "i2-1-67047160". |
| i2-1-34d297c4.6 | PASS | PASS | PASS | All four "Move it to ..."; revenge is plainly a motive (INHERENT). | none |
| i2-1-34d297c4.9 | PASS | PASS | PASS | INHERENT (salaried people = resources). | none |
| i2-1-d01a9792.3 | PASS | PASS | PASS | Fix-added stem kept; matches CISA (no authorized access, so external). | none |
| i2-1-d01a9792.4 | PASS | PASS | PASS | INHERENT (finding the few sets in minutes = knowing where data lives). | none |
| i2-1-d01a9792.5 | PASS | FAIL | PASS | The key alone names two controls ("X and Y"), matching the plural ask; every decoy names one. | options[0].t: "DLP and encryption on outbound mail"; options[2].t: "Offsite backups and a tested restore"; options[3].t: "Separation of duties and job rotation" (whys unchanged in meaning: none stops a first foothold). |

## Still weak
- Several passes rest on INHERENT pulls (motive from payment versus protest, state from a military unit, position from
  "outside crew"); the rewrites remove named-away and restated tells, not that pull.
- My proposed texts are not blind solved or built; the writer should run the build preview and one blind solve on them.
- Scene and decision reuse was checked only inside 2-1.json for the new decisions proposed here (no clash found), not
  across all banks.
