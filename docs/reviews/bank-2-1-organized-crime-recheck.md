# Bank 2.1: recheck of the 10 organized crime questions (passes 1, 3 and 4)

Reviewer: an agent that did not write, fix or earlier review these questions. Date: 2026-11-24. File:
`dev/careers/sources/security-plus-sy0-701/bank/2-1.json`, ids `i2-1-b0dd9537.0` to `.9`. Related:
[oversight recheck](bank-2-1-oversight-recheck.md), [1.3 pass 4](bank-1-3-pass4.md).

## Why now
The Organized crime card's key point changed in `cards/d2-cards.r9.json` to "tell apart from nation-state by who is
behind the attack; profit with no sign of state links points to organized crime" (was "by the money motive"), and .6
and .7 were reworded. Every line of all 10 was checked against that card, the chapter
(`public/careers/security-plus-sy0-701/knowledge/d2a.md` section 2.1: Organized crime, Comparing threat actors,
Financial gain) and the sources below. The fault hunted: a line treating profit or a ransom as PROOF of organized
crime, a claim of what a state "would never" do, or calling all criminal groups highly skilled or well funded.

## Method
- Pass 1: accuracy and CONTESTED (a distractor that also fairly fits = FAIL; a contradicted absolute = FAIL).
- Pass 3: one defensible answer, a named role, real neighbor terms with the right card id, no tells, no dashes, plain
  words, no reused scene.
- Pass 4: every claim against a primary source read this session.
- Hash check, `questionHash(shapeExamQuestion(q).q)`, at start and end: identical for all 10, first 12 hex:
  .0 b55879511ee8, .1 90474ac12571, .2 c9f9629e364b, .3 f034cbf7a805, .4 30193514933b, .5 39159f77a059,
  .6 720cd01658da, .7 686228aeb0cc, .8 2d970fedf26f, .9 ed90625552c1. No bank or stamp file was changed.
- Option card ids checked against `public/careers/security-plus-sy0-701.json`: 765d31b4 Nation-state, 28f3af6b
  Hacktivist, 5d300acf Insider threat, 75573ecf Unskilled attacker, 2cf358a6 Shadow IT, d01a9792 Internal vs external,
  f924dd16 Resources/funding. All right. Stem organizations (furniture importer, trucking company, hotel chain, hospital
  group, freight broker, law firm, county library, regional bank) recur in other banks only as generic employers; no
  scene or decision is reused.

## Sources read this session
- CISA AA24-241A: Iran-based actors associated with the Government of Iran "attempt to monetize their access to victim
  organizations on cyber marketplaces", collaborate "directly with ransomware affiliates" for a share of ransoms; the
  ransomware activity is "likely not sanctioned by the GOI".
- CISA AA22-187A: North Korean state-sponsored actors "have deployed Maui ransomware against Healthcare and Public
  Health Sector organizations" and "likely assume healthcare organizations are willing to pay ransoms".
- UK NCSC and NCA white paper "Ransomware, extortion and the cyber crime ecosystem"
  (ncsc.gov.uk/whitepaper/ransomware-extortion-and-the-cyber-crime-ecosystem): "Many criminals are not experts in
  conducting attacks"; groups sell access to actors "who don't have the skills"; RaaS, IABs and marketplaces have
  "lowered barriers to entry"; "smaller, less-organised criminal groups" beside "highly organised criminals operating
  much like legitimate businesses"; most incidents come from poor hygiene, not sophisticated techniques.
- Verizon DBIR 2025: 28 percent of nation-state-linked cases aimed at financial gain. Read through SecurityWeek's
  quotation of the report (securityweek.com, "Verizon DBIR flags major patch delays"); the Verizon PDFs were too large
  or unreadable here, so this figure rests on that secondary quotation. It is used only as support, not as the sole
  basis of a FAIL.

## Totals
- 10 checked. Pass 1: 9 PASS, 1 FAIL (.5). Pass 3: 10 PASS. Pass 4: 7 PASS, 3 FAIL (.2, .5, .8). CONTESTED keys: 0.
- Pattern: the same fault the oversight recheck found in .6 and .7, left in three questions nobody touched: payment
  features stated as if they settle "organized crime" (.2, .8), and in .5 an option that says outright "profit decides
  it" plus a why saying the payment goal argues against a state in a hospital ransomware case, which is exactly
  AA22-187A. Every key stays right; only wording changes.
- .6 and .7 as reworded: PASS all three passes.

## Questions
| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-1-b0dd9537.0 | PASS | PASS | PASS | Explain says "often well funded", "the biggest are highly skilled, while smaller ones rent or buy their tools": matches NCSC. | none |
| i2-1-b0dd9537.1 | PASS | PASS | PASS | none | none |
| i2-1-b0dd9537.2 | PASS | PASS | FAIL | Key why "A profit-driven group running hundreds of frauds with paid helpers is organized crime." states the type as settled by profit and scale; the stem never rules out a state, and AA24-241A and the DBIR (28%) show state-linked actors also run for money. No nation-state option, so the key is safe; the line teaches the wrong rule. | options.3.why: "A profit-driven group running hundreds of frauds with paid helpers, with nothing pointing to a government, fits organized crime." |
| i2-1-b0dd9537.3 | PASS | PASS | PASS | Matches the chapter scenario and the new key point. Optional: key why "with no state links" could read "with no sign of state links" to match the stem. | none required |
| i2-1-b0dd9537.4 | PASS | PASS | PASS | Explain says "often well funded" and ties the verdict to this group's paid staff. | none |
| i2-1-b0dd9537.5 | FAIL | PASS | FAIL | Key option "Criminal groups vary in skill; profit decides it" contradicts the card ("tell apart from nation-state by who is behind the attack") and chapter ("who is behind the attack decides"). Nation-state why "nothing points to state direction, and the goal is payment" offers payment as evidence against a state in a hospital ransomware case, which AA22-187A (North Korean state actors, Maui ransomware, hospitals, ransoms) contradicts. Key why "the paid roles and ransom mark a criminal business" leans the same way. | options.1.t: "Criminal groups vary in skill; skill does not decide" options.1.why: "Organized crime ranges from highly skilled groups to ones that rent or buy tools; a group with paid roles chasing a ransom, with nothing pointing to a state, fits a criminal business." options.2.why: "Criminals and some states both hit hospitals, so the target alone points to no actor, and nothing here points to state direction." |
| i2-1-b0dd9537.6 | PASS | PASS | PASS | Reword holds: "most likely", "with no tie to any government, points to". The nation-state why still says the trappings "point to a business run for profit", true even of AA24-241A's actors, whose selling was likely not state sanctioned. | none |
| i2-1-b0dd9537.7 | PASS | PASS | PASS | Reword holds: explain "With nothing pointing to a government ... most likely actor"; nation-state why "most likely by a criminal group". | none |
| i2-1-b0dd9537.8 | PASS | PASS | FAIL | Key why "show a profit-driven criminal business" and nation-state why "mark a criminal business" treat a price, a payment desk and a test decryption as proof; AA22-187A (state actors running ransomware for ransom) and AA24-241A (state-associated actors working with ransomware affiliates) contradict that. The ask already says "most likely". | options.1.why: "A price, a support desk for payment and a free test decryption, with nothing pointing to a state, fit a profit-driven criminal business." options.2.why: "Nothing in the note points to a state; the price, payment desk and free test decryption fit a criminal business." |
| i2-1-b0dd9537.9 | PASS | PASS | PASS | The stem fixes the list to "profit-driven criminal groups", so no proof claim is made. | none |

## Card and chapter
- Card r9 key point and the chapter (Organized crime and Comparing threat actors common confusions) agree with each
  other and with AA22-187A, AA24-241A and the DBIR.
- Heads-up, not a question fail: the card DEFINITION still says "They are well funded, organized like businesses and
  often skilled", while its own key points say "often well funded" and the NCSC paper describes "smaller,
  less-organised criminal groups". Suggested: "They are often well funded, organized like businesses and often skilled."
  The chapter's comparison table (Resources High, Sophistication High) is labelled "typical values, not rules", so it
  passes.
