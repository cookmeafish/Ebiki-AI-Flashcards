# Giveaway rewrites 2.1: final review (passes 1, 3 and 4)

Reviewer: an agent that did not write, fix or earlier review these questions. Date: 2026-11-27. File:
`dev/careers/sources/security-plus-sy0-701/bank/2-1.json`. Scope: the 20 ids fixed in commit 18742d5. Related:
[review A](2026-11-27-giveaway-review-2-1-a.md), [review B](2026-11-27-giveaway-review-2-1-b.md),
[re-judge](2026-11-27-giveaway-rejudge-2-1.md), [2.1 pass 4](bank-2-1-pass4.md), [1.3 pass 4 format](bank-1-3-pass4.md),
[calibration](2026-11-26-giveaway-calibration.md).

## Method
- Hash check: `questionHash(shapeExamQuestion(q).q)` for all 20 at the start and the end: identical. Nothing in the
  bank or the stamps was edited, and the stamp script was not run. (A change to `bank/2-2.json` already sat in the
  working tree. This review did not make it.)
- Each question was diffed field by field against `18742d5^`. Every fix in reviews A and B landed, word for word,
  except the four changes the build forced (all accepted, see below). Every id was also grepped in
  `docs/reviews/bank-2-1-*.md`. All clauses added by earlier fact checks are still there: b0dd9537.5 key "skill does not
  decide", option 0 and 2 whys "with nothing pointing to a state"; b0dd9537.3 explain "though some states also steal
  money, so who is behind the attack decides" and "nothing points to state direction"; 8023de74.6 "Nothing is yet
  known about its skill", "probably highly capable", key why "though not certain"; 595d0ac6.7 "typical, not a rule";
  7bd60b6b.2 "under the vendor's published bug bounty program". No clause was dropped.
- Build-forced changes checked: 28f3af6b.5 key "Lasting damage to its public image"; b0dd9537.5 key "Many such crews
  rent their tools; skill does not decide"; 2cf358a6.5 key "Have the sanctioned tool ready on day one"; 75573ecf.3
  option D item null. That card (Financial gain) is not taught by level 1, and C16 would refuse it.
- Pass 3 first question: could a reader who knows no security pick the key? Rulings: FIXABLE, or INHERENT/WEAK (passes).
- Every option's `item` was checked against the card fronts in `public/careers/security-plus-sy0-701.json`.

## Sources read this session
- CISA AA24-241A (https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-241a): Iran-based actors "collaborating
  directly with ransomware affiliates" "in exchange for a percentage of the ransom payments". Pay2Key was an information
  operation, and "the FBI does not believe the objective of Pay2Key was to obtain ransom payments".
- CISA AA22-187A (https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-187a): North Korean state-sponsored
  actors deployed Maui ransomware against healthcare and "likely assume healthcare organizations are willing to pay".
- UK NCSC and NCA, Ransomware, extortion and the cyber crime ecosystem
  (https://www.ncsc.gov.uk/whitepaper/ransomware-extortion-and-the-cyber-crime-ecosystem): RaaS with affiliates; Conti
  mostly in-house; Cuba and Vice Society not for sale; "buy-a-build ... appeal most to the smaller groups with lower skill
  levels"; developing zero-days "is expensive"; ransomware actors "buy exploit code from other criminals, or modify
  exploit code from GitHub".
- NIST CSRC glossary, advanced persistent threat (https://csrc.nist.gov/glossary/term/advanced_persistent_threat): an
  adversary with sophisticated expertise and significant resources. It pursues objectives repeatedly over an extended
  period and adapts to defenders.
- CISA BOD 20-01 (https://www.cisa.gov/news-events/directives/bod-20-01-develop-and-publish-vulnerability-disclosure-policy):
  good faith research; an agency may ask for a defined window before disclosure (45 to 90 days is common, past 90
  "veer[s] away from what is reasonable"); disclosure after a fix is ideal.
- The 2.1 cards and the cards named by options (i4-4-2439898f DLP, i2-5-cd941dca Encryption, i3-4-b37aeb7c, i3-4-f4565630,
  i3-1-ed0f0cd2).
- Not reopened: `d2a.md` (I relied on the cards, and on the chapter quotes in review B). For shadow IT, the only source
  is the card.

## Totals
- Pass 1: 20 PASS, 0 FAIL. Pass 3: 20 PASS, 0 FAIL. Pass 4: 20 PASS, 0 FAIL, 0 CONTESTED.
- PASS all three: 20 of 20. Every fix landed. No clause was dropped and no stale `item` is left.

## Blind solver flags
- b0dd9537.5: WEAK, passes. The key is the only option with two clauses because its second clause ("skill does not
  decide") was added by a fact check and must stay. It rebuts the board member's premise directly, but option D
  ("Agreed, since criminal groups write their own tools") answers that premise just as directly in the other direction.
  So a non-knower is left with a coin flip, not the key. A parallel rewrite would drop the fact-check clause or add one
  more round for a mild tell.
- 765d31b4.6: INHERENT, confirmed. Persistence is the plain meaning of the P in APT (CSRC: "pursues its objectives
  repeatedly ... adapts to defenders' efforts").
- 595d0ac6.7: one answer. Option D's claim (insiders need no skill, so they rank low) is wrong by its own why.
- 67047160.6: one answer. Option D ("a vector") is false: insider threat is an actor type.
- be91575f.5: exactly one defensible pair. DLP blocks data leaving, and encryption of stored data limits the harm of
  records taken out ("reduce the risk and harm"). Offsite backups, replication and redundant power do neither.

## Per question

| id | p1 | p3 | p4 | note | fix |
|---|---|---|---|---|---|
| i2-1-595d0ac6.6 | PASS | PASS | PASS | Items fixed (option A null; option D the data exfiltration card, which it names). INHERENT: "listed actor type" answers a register objection. | none |
| i2-1-595d0ac6.7 | PASS | PASS | PASS | New key is a specific claim, not a caveat true of any ranking; "frequency" decoy is not ruled out by the stem wording alone. Items fixed. Matches NCSC (skill varies inside crime). | none |
| i2-1-595d0ac6.9 | PASS | PASS | PASS | Ask now names SY0-701's bases, so "vectors" (real in MITRE profiles) is no longer a second answer; its why concedes that. | none |
| i2-1-765d31b4.3 | PASS | PASS | PASS | Item fixed (null). Whys match NCSC (zero-days expensive, kits bought). | none |
| i2-1-765d31b4.6 | PASS | PASS | PASS | Explain "a core trait" matches CSRC (expertise and resources as well as persistence). INHERENT (see flags). | none |
| i2-1-75573ecf.3 | PASS | PASS | PASS | Invented fact gone ("Nothing here shows a demand"); self-contradicting decoy replaced by the antivirus one. Option D item null (C16). Option A keeps the nation-state card: a highly skilled team is that card's trait, and the sophistication card may fail C16 at level 1. Not wrong. | none |
| i2-1-28f3af6b.5 | PASS | PASS | PASS | The ask no longer names communications. All four options are kinds of harm; "hidden" and "staff" rule out two only for a reader who knows hacktivists act in public and from outside. INHERENT pull: protest leads to public harm. "Lasting" is a mild add, true of reputational harm. | none |
| i2-1-b0dd9537.3 | PASS | PASS | PASS | Nation-state why now says "point to", not "mark" (AA24-241A: state-linked actors inside ransomware operations). Fact-check clauses kept. | none |
| i2-1-b0dd9537.5 | PASS | PASS | PASS | Option D why now hedged ("Many criminal groups rent or buy"), matching NCSC. Item 8023de74 fits a "write their own tools" (capability) claim. WEAK tell (see flags). Explain matches NCSC (Conti in-house, buy-a-build for smaller groups). | none |
| i2-1-2cf358a6.5 | PASS | PASS | PASS | WEAK: the key answers the stem's named cause. A BEST question needs that cause stated for one defensible answer, and the decoys (block, discipline, train) are the usual answers a non-knower reaches for. Option B item null. Edge rewritten to match. | none |
| i2-1-2cf358a6.9 | PASS | PASS | PASS | Ransom decoy (a defensible shadow IT consequence) replaced by deliberate data selling (fe8ab197 Financial gain, fits). WEAK: two decoys say "deliberate" or "on purpose" and the stem never shows intent, but that rules out only what a knower also rules out. | none |
| i2-1-34d297c4.5 | PASS | PASS | PASS | Option D item is now the motivations card, which it names. | none |
| i2-1-d01a9792.5 | PASS | PASS | PASS | Every option now names two controls; the key is no longer the lone plural. Whys true. | none |
| i2-1-8023de74.4 | PASS | PASS | PASS | Option D item is Financial gain (quick payment). | none |
| i2-1-8023de74.6 | PASS | PASS | PASS | The stem now gives a position, motive and target, so each decoy's attribute is present. INHERENT: funding buys capability is the plain meaning. Oversight clauses kept; detail is a literal substring. | none |
| i2-1-67047160.5 | PASS | PASS | PASS | Items fixed (shadow IT, espionage, blackmail cards). WEAK: the keys say "may" or "Some", the decoys "usually", but both are hedges and each decoy is false on its content. | none |
| i2-1-67047160.6 | PASS | PASS | PASS | Option D item is now Threat actors (actor vs vector). | none |
| i2-1-be91575f.5 | PASS | PASS | PASS | Items fixed to backups, replication and high availability cards, which the options name. One defensible pair (see flags). | none |
| i2-1-33ce6508.5 | PASS | PASS | PASS | Option C item null (integrity change, no 2.1 card). Mark [1,2] is evidence, and the ask is not a line pick. | none |
| i2-1-7bd60b6b.2 | PASS | PASS | PASS | Items null. Soft, not failed: per BOD 20-01, a researcher may disclose after a reasonable window even if unfixed, so "until the fix" goes past the 60 days asked. But every other option discloses earlier, so there is no second defensible answer. | none |

## Still weak, said plainly
- Most of the 20 pass on INHERENT or WEAK pulls (protest leads to reputation, money buys skill, a slow route is the cause).
  These remove the named-away and restated tells, not the term's plain meaning.
- Not re-run: the build preview and C-checks. I relied on the coordinator's report that the build forced the four wording
  changes.
- I checked scene and decision reuse only against the reviews' notes, not across every bank.
