# Question bank 2.1, review B: pass 1 (accuracy, CONTESTED) and pass 3 (clarity and format)

Reviewer: an agent that did not write or earlier review these questions. Date: 2026-11-24. File
`dev/careers/sources/security-plus-sy0-701/bank/2-1.json`, the 93 questions listed in the blind solve set
`blind-a21-2.json` (cards Resources/funding .4 to .9, Sophistication, Motivations, Data exfiltration, Espionage,
Service disruption, Blackmail, Financial gain, Beliefs, Ethical, Revenge, Disruption/chaos, War). Read against the
other 94 questions of 2.1 and the stems of `bank/1-1.json` to `1-4.json` for shared scenes. No question, stamp or bank
file was edited; bank-stamp.mjs was not run.
Related: [plan](../plans/2026-11-16-exam-format-questions.md) (B3, B4, D2.1), [2.1 source sweep](2026-11-24-sweep-2-1-sources.md),
[1.4 review A](bank-1-4-review-a.md).

## Sources read
- The 23 cards with obj 2.1 in `dev/careers/sources/security-plus-sy0-701/cards/d2-cards.r7.json` (corrected today)
  and their ids in `public/careers/security-plus-sy0-701.json`; every option `item` outside 2.1 was looked up there
  (zero-day, DLP, load balancer, snapshots, encryption, high availability, keylogger, DDoS, spyware, typosquatting,
  ransomware): all exist and match their option text.
- `public/careers/security-plus-sy0-701/knowledge/d2a.md` section 2.1 (lines 4 to 236, corrected text).
- `docs/reviews/2026-11-24-sweep-2-1-sources.md` and the primary sources it cites (CISA insider threat page, CISA
  advisory AA25-343A, NCSC ransomware ecosystem paper, NIST SP 800-53 PM-16, CSRC glossary, Verizon 2025 DBIR
  summary). Not re-read this session: the facts they back were taken from that log. No FAIL below rests on a fact
  outside the card, the chapter and that log.

## Totals
| Result | Count |
|---|---|
| Questions reviewed | 93 |
| PASS on both passes | 83 |
| FAIL | 10 |
| of which pass 1 (accuracy, absolute or CONTESTED) | 5 (f924dd16.9, 8023de74.3, 8023de74.6, 7bd60b6b.2, cc44e0ba.3) |
| of which pass 1 and pass 3 (two could fit) | 1 (7441fae3.4) |
| of which pass 3 only (scene or decision reused) | 4 (f924dd16.6, 8023de74.7, 7441fae3.5, 33ce6508.2) |

## Patterns
1. **Old absolutes restated** (the corrected cards hedge them): 8023de74.3 says organized crime "is usually skilled"
   (card r7: skill ranges from professional groups to low skilled members with bought tools); f924dd16.9 says
   nation-states "have the highest resources of any actor type" without the card's "typically". 8023de74.6 rests its
   whole key on "skill usually follows funding", a B3 "usually" judgment as the deciding point.
2. **Ethical line**: only 7bd60b6b.2 leaned on disclosure alone ("reporting ... and waiting for a fix is responsible
   disclosure"), without saying the testing was inside the bounty program. The chapter says permission, not good
   intent, separates ethical hacking from a crime. Fixed by putting the testing inside the program. No other question
   rests on unauthorized but disclosed testing (7bd60b6b.3 contract, .5 written authorization, .6 policy grants it,
   .4 is blackmail).
3. **Reused scenes and decisions**: 8023de74.5 and .7 (one attacker found a flaw, one reused it: which is more
   capable); 8023de74.3 and 595d0ac6.7 (ends of the capability range); f924dd16.6 and f924dd16.2 (paid staff in
   shifts); 7441fae3.5 and 765d31b4.8 (forensic table: 22 months, no demands, no sale listing); 33ce6508.2 and
   aacde5b1.7 (site flooded, then pay or it happens again). 8023de74.7 and 33ce6508.4 also shared "a regional airline
   sees two attacks on its booking site"; the 8023de74.7 rewrite removes it.

## Solver flags
- **i2-1-8023de74.6**: FAIL. "Unknowable until it attacks" is a fair answer to a prediction under uncertainty, and the
  key depends on "usually" (B3). Rewritten to ask which link between attributes supports the analyst's estimate; the
  key is the card's own statement, hedged.
- **i2-1-7441fae3.4**: FAIL. The stem stresses data leaving (hides papers in update traffic, sends them out) as much as
  stealth, so data exfiltration fits a "motivation" ask too; the chapter's rule ("stresses stealth" vs "stresses data
  leaving") cannot settle it. Rewritten: the analyst has already logged the act as exfiltration and must record the
  goal; MOST, runner and edge removed.
- **i2-1-cc44e0ba.3**: FAIL (fixable in place). The key is right: the attacker says the trouble was the point. But the
  runner's why and the explain say service disruption "names an outage serving another goal" as a rule, while the
  card defines it by its effect and the chapter says "often to serve another goal". Stem sharpened, why and explain
  hedged.
- **Ethical card "or responsible disclosure"**: see pattern 2; only 7bd60b6b.2 is affected.

## Per question
Every id not in the FAIL table passed both passes: f924dd16.4, .5, .7, .8; 8023de74.0, .1, .2, .4, .5, .8, .9;
67047160.0 to .6; be91575f.0 to .6; 7441fae3.0, .1, .2, .3, .6; 33ce6508.0, .1, .3, .4, .5, .6; aacde5b1.0 to .7;
fe8ab197.0 to .7; 32e687a4.0 to .6; 7bd60b6b.0, .1, .3, .4, .5, .6; a602bca1.0 to .6; cc44e0ba.0, .1, .2, .4, .5;
065ea13c.0 to .5.
Notes on passes that came close: be91575f.2's key why says "without approval" though the stem only says "unknown
storage site" (the backup option still fails clearly); 7bd60b6b.1 and a602bca1.1 have the longest key by about 8
characters (not a tell); 8023de74.2 shares the custom implant vs public kit contrast with 75573ecf.6 but asks a
different thing (attribute vs actor type).

| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| i2-1-f924dd16.6 | PASS | FAIL | Same scene as f924dd16.2 (outside group paying staff in shifts) on the same card. | stem: "A SOC manager at a stock exchange learns that an outside group spent eleven months on reconnaissance alone before its first move against the exchange, with no pressure to show quick results." ask: "Which part of the resources attribute does this patience show?" options: 0 "Money spent on purchased exploits" (null) why "Nothing in the stem mentions buying exploits."; 1 "Custom tooling built in house" (null) why "The stem describes how long the group waited, not its tools."; 2 "Legitimate access granted by the exchange" (null) why "The group is outside; its patience says nothing about granted access."; 3 key "Time the group can commit" (i2-1-f924dd16) why "Resources include time; eleven months of reconnaissance with no pressure for results shows time the group can afford to spend." detail: "spent eleven months on reconnaissance alone before its first move". explain: "Resources and funding include money, people, time and tooling. Months of patient reconnaissance show time a group can commit to one target." |
| i2-1-f924dd16.9 | FAIL | PASS | Nation-state why states an absolute the corrected card hedges ("Typically the highest funding"). | option 1 why: "Nation-states typically have the highest resources of any actor type." explain: "Nation-states and organized crime typically have the most resources; unskilled attackers and many hacktivists have the least." |
| i2-1-8023de74.3 | FAIL | FAIL | Option 3 why "Organized crime is usually skilled" overstates the corrected card (skill ranges from professional groups to low skilled members). Same decision as 595d0ac6.7 (bottom of the capability ranking). | Replace the question (slot kept). stem: "During a risk briefing at a shipping insurer, a board member tells the security director that any group backed by a government is always more capable than any criminal group." ask: "Which reply should the security director give?" options: 0 key "Typically true, but single groups vary" (i2-1-8023de74) why "Nation-states typically sit at the top of the range, but some state-backed groups are far less capable than skilled criminal groups."; 1 "True, since funding fixes skill" (i2-1-f924dd16) why "Skill often follows funding but not always, and some state-backed groups have limited capability."; 2 "False, since criminals are always more skilled" (i2-1-b0dd9537) why "Criminal skill ranges from highly professional groups to low skilled members using bought tools."; 3 "False, since states never fund attacks" (i2-1-765d31b4) why "Governments do run and fund attack groups; that is what makes them nation-state actors." detail: "any group backed by a government is always more capable than any criminal group". explain: "Sophistication typically runs from unskilled attackers to nation-states, though single groups vary: some state-backed groups have limited capability, and many criminal groups are highly skilled." word "", runner null, edge null. |
| i2-1-8023de74.6 | FAIL | FAIL | Blind solve split; "Unknowable until it attacks" is defensible for a prediction, and the key rests on a "usually" judgment (B3). | stem: "A threat analyst at a telecom provider learns that a newly seen group has a very large budget, paid staff and money to spend on tools. Nothing is yet known about its skill, and the analyst records the group as probably highly capable." ask: "Which relationship between attributes supports the analyst's estimate?" options: 0 key "Funding often drives capability" (i2-1-8023de74) why "The cards note that funding usually drives capability, so a large budget makes high skill likely, though not certain."; 1 "Position decides capability" (i2-1-d01a9792) why "Internal or external position says where the actor sits, not how skilled it is."; 2 "Motive decides capability" (i2-1-67047160) why "Motive says why an actor attacks; the same motive appears at every skill level."; 3 "New groups lack capability" (null) why "Being new says nothing about skill, and the estimate here points the other way." detail: "a very large budget, paid staff and money to spend on tools". explain: "Sophistication often follows funding, although not always: a lone expert can be skilled and poor. That link lets an analyst estimate a well funded group's skill before seeing its tools, as a likelihood rather than a fact." word "", runner null, edge null, no partly. |
| i2-1-8023de74.7 | PASS | FAIL | Same decision as 8023de74.5 (one attacker found a new flaw, the other reused an exploit: which is more capable); also the "regional airline, two attacks on its booking site" scene of 33ce6508.4. | stem: "A vulnerability manager at a ferry operator ranks three attackers seen this quarter. A ran a public exploit unchanged. B rewrote a public tool so antivirus no longer flagged it. C found a flaw nobody had reported and wrote an exploit for it." ask: "Which ranking orders the attackers from least to most sophisticated?" options: 0 key "A, B, C" (i2-1-8023de74) why "Running a tool unchanged is the low end, adapting a tool to evade antivirus takes more skill, and finding an unreported flaw sits at the top."; 1 "B, A, C" (null) why "Rewriting a tool to evade antivirus takes more skill than running one unchanged, so B is above A."; 2 "C, B, A" (null) why "This reverses the range: finding an unreported flaw is the most skilled act here."; 3 "A, C, B" (null) why "Finding and exploiting an unreported flaw takes more skill than adapting a known tool, so C belongs last." detail: "B rewrote a public tool so antivirus no longer flagged it". explain: "Sophistication runs from running others' tools unchanged, through adapting them, up to finding new flaws and writing exploits for them." |
| i2-1-7441fae3.4 | FAIL | FAIL | Blind solve split: the stem stresses data leaving as much as stealth, so data exfiltration also fits "which motivation"; BEST/MOST edge is not settled by the chapter rule. Its "hides files and sends them out a few at a time" also echoes 765d31b4.2. | stem: "A threat analyst at a provincial trade ministry finds a hidden program that has copied every new draft of the ministry's trade negotiation papers to an outside server for months. No demand has ever arrived. The analyst has already logged the copying itself as data exfiltration and must now record the goal behind it." ask: "Which motivation should the analyst record as the goal?" word "", runner null, edge null; option 0 drop `partly`, why "Already logged: it names the act of moving the papers out, which can serve many goals, not the goal itself."; option 1 (key) why "Quietly collecting negotiation papers for months, with no demand, is gathering intelligence: the information is the prize."; option 3 why "Nothing stopped working; the program stayed hidden." detail: "copied every new draft of the ministry's trade negotiation papers to an outside server for months". explain: "Exfiltration is the act of moving data out and can serve many goals; espionage is the goal of gathering secret information while staying hidden, which months of quiet collection with no demand shows." |
| i2-1-7441fae3.5 | PASS | FAIL | Artifact nearly identical to 765d31b4.8 (22 months inside, no demands, no sale listing). | stem: "An analyst at a wind turbine maker reviews the findings table a forensics contractor delivered after the company lost a contract bid." artifact lines: "Data taken: bid price model and cost sheets", "Taken: two weeks before the bid deadline", "Ransom demands: none", "Sale listings found: none", "Access: hidden, traces removed after use"; mark [0, 2, 3]. option whys: Financial gain "No ransom was asked and no sale listing was found; the value lay in knowing the bid."; Blackmail "No threat or demand was made."; Disruption and chaos "The intruder hid and removed its traces instead of causing trouble."; Espionage (key) "Quietly taking a bid model and cost sheets, with no demand and no sale, fits spying for secret information." detail: "Data taken: bid price model and cost sheets". explain: "Hidden theft of bid secrets, with no demand and no sale listing, fits espionage: the information itself is the prize, as with a rival's trade secrets." |
| i2-1-33ce6508.2 | PASS | FAIL | Same scene as aacde5b1.7 (sales site knocked offline, then a message demanding payment or it happens again). | stem: "An operations manager at a concert ticket seller watches the sales site go offline for three hours during a big presale. No maintenance was scheduled, and no records were read or changed; buyers simply could not reach the site." option 3 why: "Nobody at the company scheduled maintenance, so the outage was not planned." option 1 why: "Spying stays hidden and needs the target running. This attack was loud and public." explain: "Taking the site offline is service disruption, an attack on availability. What the outage serves would be read from other clues, such as a demand or a message." (detail unchanged.) |
| i2-1-7bd60b6b.2 | FAIL | PASS | Key why and explain rest on disclosure alone; the stem never says the testing was inside the program, and the chapter says permission, not good intent, makes hacking ethical. | stem: "A security researcher tests a travel booking app under the vendor's published bug bounty program, finds a login flaw, reports it through that program and waits for the fix before saying anything in public." option 2 (key) why: "Testing under the vendor's program gives permission, and reporting through it and waiting for a fix keeps the finding aimed at getting it fixed." explain: "Testing with the permission a bounty program gives, reporting to the vendor and holding back until a fix is out is the ethical motivation." detail: "tests a travel booking app under the vendor's published bug bounty program" |
| i2-1-cc44e0ba.3 | FAIL | PASS | Runner why and explain state as a rule that service disruption "names an outage serving another goal"; the card defines it by effect and the chapter says "often". Blind solver split on it. Key stays. | stem: "A broadcast engineer at a community radio station sees a traffic flood knock its live stream offline for an hour. The attacker posts that the outage itself was never the aim: hearing listeners complain was the whole point, and he asks for nothing." option 3 why: "The stream did go down, which is the effect on availability, but the attacker says the trouble itself was the point, and a motive with no goal beyond the trouble is disruption and chaos." edge: "The attacker says the outage was never the aim and the complaints were the point, so there is no further goal for the outage to serve." explain: "Service disruption names the effect on availability and usually serves another goal; when the attacker wants nothing beyond the trouble itself, the motive is disruption and chaos." |
