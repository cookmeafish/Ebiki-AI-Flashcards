# Giveaway review 2.1, set B: passes 1, 3 and 4 (no edits)

Reviewer: an agent that did not write, re-judge or fix these questions. Date: 2026-11-27. File:
`dev/careers/sources/security-plus-sy0-701/bank/2-1.json`. Related: [re-judge](2026-11-27-giveaway-rejudge-2-1.md),
[fixes](2026-11-27-giveaway-fixes-2-1.md), [calibration](2026-11-26-giveaway-calibration.md),
[2.1 pass 4](bank-2-1-pass4.md), [1.3 pass 4 format](bank-1-3-pass4.md), [set A](2026-11-27-giveaway-review-2-1-a.md).

## Scope and method
- 29 ids (the rewrites in the blind set b14/blind-a21g-2.json; only the ids were used, then the bank was read).
- Hashes `questionHash(shapeExamQuestion(q).q)` taken at the start and the end: all 29 identical. Nothing in the
  bank or the stamps was edited; the stamp script was not run.
- Each question was diffed against the version before commit 9eb74cb, and each id's history in `bank-2-1-*.md` was
  grepped: no clause an earlier fact-check or oversight round added was dropped (7441fae3.4 "already logged as data
  exfiltration" and "No demand has ever arrived"; 7441fae3.5 "Ransom demands: none", "Sale listings found: none";
  cc44e0ba.3 "the outage itself was never the aim"; 33ce6508.2 "no records were read or changed"; 7bd60b6b.2 "under
  the vendor's published bug bounty program"; 8023de74.6 "Nothing is yet known about its skill" and "probably highly
  capable" with the key why's "though not certain"). The clauses the giveaway fix removed (7441fae3.2 "never changed a
  file", f924dd16.5 "rather than finding one itself", 8023de74.2 "similar budgets", 33ce6508.3 "nothing was read or
  copied") appear in no fact-check record, only in the giveaway sweep and re-judge.
- Pass 3 first asked: can a reader who knows no security pick the key? Rulings: FIXABLE (exact fix) or
  INHERENT/WEAK (passes). Following the 1.4 precedent, a tell that only narrows to two passes.
- Every option's `item` was checked against the card it names (rewrites replaced options but left several old ids).

## Sources read this session
- CISA AA24-241A (https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-241a): Iran-based actors
  collaborating with ransomware affiliates, monetizing access on marketplaces, espionage for the state; Pay2Key
  hack-and-leak judged an information operation, not for ransom.
- CISA AA22-187A (https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-187a): North Korean state actors using
  Maui ransomware on healthcare, assuming victims will pay.
- UK NCSC and NCA, Ransomware, extortion and the cyber crime ecosystem
  (https://www.ncsc.gov.uk/whitepaper/ransomware-extortion-and-the-cyber-crime-ecosystem): criminals buy exploit code;
  developing zero-days is expensive; leak threats add pressure to pay; access brokers.
- CISA BOD 20-01 (https://www.cisa.gov/news-events/directives/bod-20-01-develop-and-publish-vulnerability-disclosure-policy):
  good-faith research authorized, scope, a defined window before publication, no disclosure of personal data to third
  parties, anonymous reports treated the same.
- NIST CSRC glossary: advanced persistent threat (SP 800-30 Rev. 1, SP 800-172r3), exfiltration (SP 800-53 Rev. 5),
  data loss prevention (CNSSI 4009-2022), denial of service (CNSSI 4009-2022, SP 800-12 Rev. 1, SP 800-82r3).
- The 2.1 cards in `public/careers/security-plus-sy0-701.json` and `knowledge/d2a.md` section 2.1 (Data exfiltration
  and espionage; Service disruption, disruption and chaos, and war; Comparing threat actor motivations).
- Resting on the card and chapter only (no primary source read names it, none contradicting found): disruption and
  chaos as a motive, war requiring a nation behind it, the sophistication ranking wording.

## Totals
- p1: 29 PASS, 0 FAIL. p4: 29 PASS, 0 FAIL, 0 CONTESTED. p3: 22 PASS, 7 FAIL.
- Pattern: 6 of the 7 pass 3 fails are stale `item` ids left on options the rewrite replaced (the option text changed,
  the old card id stayed). One is a real tell (8023de74.6: only funding is described, so the key restates the stem).
- Still weak, said plainly: most of these keep an inherent plain-English pull (espionage from hidden reading, chaos
  from "the fun part", resources from "salaried developers"). That is the term's plain meaning, not a fixable tell.

## Questions

| id | p1 | p3 | p4 | note | exact fix |
|---|---|---|---|---|---|
| i2-1-f924dd16.4 | PASS | PASS | PASS | INHERENT: "pays salaried developers" vs "lone activist" is the plain meaning of resources. Whys match NCSC (zero-days expensive, criminals buy exploits). Optional: explain "sit at the top" could read "typically sit at the top" (card wording "Highest", passed oversight before). | none |
| i2-1-f924dd16.5 | PASS | PASS | PASS | INHERENT: paying a large sum is plain money. | none |
| i2-1-f924dd16.7 | PASS | PASS | PASS | WEAK: "no budget" leads to the key, but two decoys also speak to funding (state backing, free tools). | none |
| i2-1-f924dd16.8 | PASS | PASS | PASS | Mark [2,3] covers the key and line 4: narrows to two, not a giveaway. Whys hedged ("typically", "many hacktivists"). | none |
| i2-1-8023de74.2 | PASS | PASS | PASS | INHERENT: funding must be held equal for one defensible answer, so the stem equalizes it; the card's own example is custom implants vs a public kit. | none |
| i2-1-8023de74.3 | PASS | PASS | PASS | INHERENT. B why keeps "nothing ties her to a government" (no state absolute). | none |
| i2-1-8023de74.4 | PASS | FAIL | PASS | Tell only narrows to two (unskilled and "quick" are contradicted by plain reading; internal position stays live): passes. FAIL is the stale item: option 4 "A goal of quick payment" names i2-1-28f3af6b (Hacktivist). | options[3].item: "i2-1-28f3af6b" -> "i2-1-fe8ab197" |
| i2-1-8023de74.6 | PASS | FAIL | PASS | FIXABLE: the stem describes only funding, so the one option naming it restates the stem; the decoys rely on absence (D's why says nothing is known of targets). Give the stem a position, motive and target so every decoy's attribute is present and only the knower picks funding. Oversight clauses kept. | stem: "A threat analyst at a telecom provider learns that a newly seen outside group, which demands ransom from telecom firms, has a very large budget, paid staff and money to spend on tools. Nothing is yet known about its skill, and the analyst records the group as probably highly capable." options[1].why: "Its outside position says where it sits, not how skilled it is; outside groups range from novices to experts." options[2].why: "Demanding ransom is why it attacks; groups at every skill level demand ransom." options[3].why: "Telecom firms draw attackers of every skill level, so the target says nothing about skill." Key, its why, detail and explain unchanged (detail still a literal substring). |
| i2-1-8023de74.7 | PASS | PASS | PASS | INHERENT: the three descriptions are the content tested; stem order A, B, C no longer matches the key. | none |
| i2-1-8023de74.8 | PASS | PASS | PASS | Mark [0,2] covers the key and line 1: narrows to two. | none |
| i2-1-67047160.3 | PASS | PASS | PASS | WEAK: three acts listed lead to "several motives", but all options are now hedged alike. Chapter: one attack can show several motives. | none |
| i2-1-67047160.4 | PASS | PASS | PASS | INHERENT: "offered for resale" is plain money. Mark empty, labels gone. | none |
| i2-1-67047160.5 | PASS | FAIL | PASS | All five hedged alike. "Espionage stays hidden" matches d2a.md (espionage is a goal of gathering while staying hidden); AA24-241A's Pay2Key leak is an influence operation, not espionage, so not contradicted. FAIL is stale items after the options were rearranged. | options[1].item: "i2-1-5d300acf" -> "i2-1-2cf358a6"; options[3].item: "i2-1-28f3af6b" -> "i2-1-7441fae3"; options[4].item: "i2-1-2cf358a6" -> "i2-1-aacde5b1" |
| i2-1-67047160.6 | PASS | FAIL | PASS | INHERENT pull (blind close call, still one answer): "vector, not a motive" is a live lure. FAIL is the stale item: option 4 "Insider threat is a vector, not a motive" still names i2-1-d01a9792 (internal vs external, from the old option "Insider threats are external actors"); the actor vs vector confusion sits under the Threat actor section, card i2-1-595d0ac6. | options[3].item: "i2-1-d01a9792" -> "i2-1-595d0ac6" |
| i2-1-be91575f.5 | PASS | FAIL | PASS | INHERENT pull ("data loss prevention" reads as its meaning). DLP and encryption match CSRC and the card. FAIL is stale items from the old options Load balancer and Snapshots. | options[1].item: "i3-2-a4a928bb" -> "i3-4-b37aeb7c" (Onsite vs. offsite backups); options[2].item: "i3-4-4a34f17a" -> "i3-4-f4565630" (Replication (backups)); options[4] i3-1-ed0f0cd2 (High availability, redundancy incl. power) stays |
| i2-1-7441fae3.2 | PASS | PASS | PASS | INHERENT: hidden reading for 18 months is the plain meaning of spying. A hidden forwarding rule is also a fraud pattern, but no option offers fraud and the target is engineers' email. | none |
| i2-1-7441fae3.4 | PASS | PASS | PASS | INHERENT; fix-added clauses kept. | none |
| i2-1-7441fae3.5 | PASS | PASS | PASS | Blind close call checked: a rival's bid theft helps it earn money only indirectly; the card and chapter place a competitor's trade secrets under espionage, and financial gain is ransom, fraud, theft or sale. Not contested. Mark [0,1,4] highlights evidence lines (what, when, how), not an answer line. Fix-added lines kept. | none |
| i2-1-33ce6508.2 | PASS | PASS | PASS | INHERENT; fix-added clause kept; level 1 untaught options carry no item. Matches the CSRC DoS definition. | none |
| i2-1-33ce6508.3 | PASS | PASS | PASS | INHERENT: a stopped line is the plain meaning. | none |
| i2-1-33ce6508.5 | PASS | FAIL | PASS | Mark [1,2] is evidence; the ask is not a line pick. FAIL is the stale item: option 3 "Altering stored order records" (an integrity change) still names i2-1-7441fae3 (Espionage), from the old option "Collecting secrets quietly". | options[2].item: "i2-1-7441fae3" -> null |
| i2-1-aacde5b1.5 | PASS | PASS | PASS | INHERENT. Key why and explain ("espionage keeps it secret") match d2a.md and the blackmail scenario there; no claim that a spy never announces. | none |
| i2-1-fe8ab197.6 | PASS | PASS | PASS | All five hedged. C why keeps "though some also steal money" (AA22-187A, AA24-241A). | none |
| i2-1-7bd60b6b.2 | PASS | FAIL | PASS | WEAK: the key follows the vendor's stated request, which the stem needs for one defensible answer; BOD 20-01 allows a defined window. Soft: "until the fix" goes past the 60-day ask, but no option is better. FAIL is stale items from the old money options. | options[1].item: "i2-1-fe8ab197" -> null; options[2].item: "i2-1-aacde5b1" -> null |
| i2-1-7bd60b6b.4 | PASS | PASS | PASS | INHERENT: a threat for money is the plain opposite of ethical hacking. D why matches BOD 20-01 (anonymous reports). | none |
| i2-1-7bd60b6b.5 | PASS | PASS | PASS | INHERENT; "publish once the test ends" is a live lure. A and E whys match BOD 20-01 (personal data, scope). | none |
| i2-1-cc44e0ba.3 | PASS | PASS | PASS | Blind close call checked: the fix-added "the outage itself was never the aim" decides it (d2a.md: service disruption names the effect, chaos a motive with no further goal); one answer. | none |
| i2-1-cc44e0ba.4 | PASS | PASS | PASS | INHERENT; mark [1,2] is evidence, the ask is not a line pick. | none |
| i2-1-065ea13c.3 | PASS | PASS | PASS | INHERENT; "No soldiers or weapons" is a good lure. Key why fits d2a.md and the groups-acting-for-a-state note (still one nation attacking). | none |

## Not verified
- No blind re-solve after the proposed 8023de74.6 stem; the writer should send it to a blind solver.
- Option lengths and the build preview were not run by this reviewer.
