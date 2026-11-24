# Bank 2.1: recheck of the 9 questions oversight held (passes 1, 3 and 4)

Reviewer: an agent that did not write or fix these questions. Date: 2026-11-24. File:
`dev/careers/sources/security-plus-sy0-701/bank/2-1.json`. Related: [oversight fixes](bank-2-1-oversight-fixes.md),
[2.1 pass 4](bank-2-1-pass4.md), [1.3 pass 4](bank-1-3-pass4.md).

## Scope and method
- The 9 ids below, every option, why line, explain and edge, against the cards (`cards/d2-cards.r7.json`), the chapter
  (`public/careers/security-plus-sy0-701/knowledge/d2a.md` section 2.1) and the primary sources listed.
- Pass 1: accuracy and CONTESTED. Pass 3: one defensible answer, role, real neighbor terms, tells, dashes, plain words.
  Pass 4: every claim against a primary source read this session; CONTESTED or a contradicted absolute = FAIL.
- Hash check (`questionHash(shapeExamQuestion(q).q)`) at start and at end: identical for all 9 (none edited).
  b0dd9537.6 b067f7dba632, b0dd9537.7 899093e6abae, 75573ecf.1 792ae4fac373, be91575f.2 3ef7b298e382,
  be91575f.3 821c2ce7173a, 7441fae3.6 63660a87ec6e, 32e687a4.0 e845e0bd42de, a602bca1.1 2ec207d0f8ca,
  065ea13c.5 7c686313f1da (first 12 hex). No bank or stamp file was changed.
- `build-bank.mjs --preview --allow-short`: `no problems`. C10 warnings on b0dd9537.6 ("threat" in "Insider threat")
  and be91575f.3 ("customer accounts" in a wrong option) were looked at: both pull toward a wrong option, so no tell.

## Sources read this session
- CISA AA24-241A (cisa.gov/news-events/cybersecurity-advisories/aa24-241a): Iran-based actors "associated with the
  Government of Iran" "attempt to monetize their access to victim organizations on cyber marketplaces" and work "with
  ransomware affiliates"; ransomware activity "likely not sanctioned by the GOI".
- CISA AA22-187A: "North Korean state-sponsored cyber actors have deployed Maui ransomware against Healthcare" and
  "likely assume healthcare organizations are willing to pay ransoms".
- CISA AA22-110A: "some cybercrime groups have recently publicly pledged support for the Russian government";
  disruptive attacks "likely in support of the Russian military offensive".
- MITRE ATT&CK G0117 Fox Kitten: "suspected nexus to the Iranian government"; Pay2Key listed; KeyBase accounts "to
  communicate with ransomware victims". Selling access and hack and leak are not on that page.
- MITRE ATT&CK G0007 APT28: attributed to the GRU, compromised the DNC in 2016. The DOJ 2018 GRU indictment page
  returned empty twice (not used); "spies usually keep data hidden" rests on "usually" and needs no more.
- CSRC glossary, exfiltration: "The unauthorized transfer of information from a system." (SP 800-53 Rev. 5).

## Totals
- 9 checked. Pass 1: 9 PASS. Pass 3: 9 PASS. Pass 4: 7 PASS, 2 FAIL (b0dd9537.6, b0dd9537.7). CONTESTED: 0 keys.
- Both fails are the same pattern the oversight notes 1 and 2 targeted, left in lines the fix did not touch: a profit
  sign stated as if it settles "criminal", which AA24-241A (state-associated actors selling access) and AA22-187A
  (state actors demanding ransom) contradict. The keys stay right; only wording changes.

## Oversight notes answered
| note | id | answered? |
|---|---|---|
| 1 | b0dd9537.6 | Yes for the nation-state why and the stem clause. Key why and the certain ask still FAIL p4 (below). |
| 2 | b0dd9537.7 | Yes for the nation-state why. The explain still says the money demand "marks" organized crime: FAIL p4. |
| 3 | 75573ecf.1 | Yes: option "Ethical hacker" and why "ethical (white hat) hacker" now match. |
| 4 | be91575f.2 | Yes: "without approval" removed; why matches the CSRC definition and the chapter worked example. |
| 5 | be91575f.3 | Yes: "usually" plus "nothing here shows an intelligence aim". |
| 6 | 7441fae3.6 | Yes: stem and detail say "who", so "Rival company" (item null) no longer claims an actor type. |
| 7 | 32e687a4.0 | Yes: matches the Blackmail card "pay or act" and the chapter. |
| 8 | a602bca1.1 | Yes: "often". Heads-up: chapter 2.1 still says revenge comes "most often" from insiders (unsourced). |
| 9 | 065ea13c.5 | Yes: "by or for a nation-state" matches AA22-110A and the chapter "War requires a nation-state behind it". |

## Questions
| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-1-b0dd9537.6 | PASS | PASS | FAIL | Ask "Which actor type is the seller?" and key why "Selling access with escrow, buyer support and bulk discounts is a criminal business run for profit." state certainty from profit signs alone; AA24-241A shows actors associated with a government monetizing access on cyber marketplaces. | ask: "Which actor type does the listing most likely point to?" options.3.why: "Selling access with escrow, buyer support and bulk discounts, with no tie to any government, points to a criminal business run for profit." |
| i2-1-b0dd9537.7 | PASS | PASS | FAIL | Explain "The money demand marks organized crime" is an absolute AA22-187A contradicts (state actors demanding ransom) and the chapter itself refutes ("some states also steal money, so who is behind the attack decides"). Nation-state why "marks profit driven extortion by a criminal group" leans the same way. | explain: "A threat to publish stolen data unless paid is extortion. With nothing pointing to a government, the money demand makes organized crime the most likely actor; hacktivists publish to make a point, not for payment." options.2.why: "Nothing points to a government, and a payment demand with a one week deadline fits profit driven extortion, most likely by a criminal group." |
| i2-1-75573ecf.1 | PASS | PASS | PASS | none | none |
| i2-1-be91575f.2 | PASS | PASS | PASS | Optional, not a fail: the backup why ("A backup goes to a known target") could say "A routine backup" to match its option. | none required |
| i2-1-be91575f.3 | PASS | PASS | PASS | none | none |
| i2-1-7441fae3.6 | PASS | PASS | PASS | none (Espionage card: "Typical of nation-states (and corporate competitors)") | none |
| i2-1-32e687a4.0 | PASS | PASS | PASS | none | none |
| i2-1-a602bca1.1 | PASS | PASS | PASS | none | none |
| i2-1-065ea13c.5 | PASS | PASS | PASS | none. The longer key is pick 2, outside C11; the other key is mid length. | none |

## Cards and chapter
- Agree with all 9 as fixed, except one card line: the Organized crime card (r7) keyPoints still end "tell apart from
  nation-state by the money motive", which the Nation-state card ("decide by who is behind the attack, not by the motive
  alone") and the chapter (Organized crime, Common confusions) contradict, as do AA22-187A and AA24-241A. Suggested card
  text: "tell apart from nation-state by who is behind the attack; profit with no sign of state links points to
  organized crime". No question here quotes that line directly, but b0dd9537.7's explain echoed it.
- Chapter heads-up: "Revenge ... most often by current or former insiders" (Philosophical or political beliefs section)
  carries the unsourced frequency note 8 removed from the question; "often" would match.
