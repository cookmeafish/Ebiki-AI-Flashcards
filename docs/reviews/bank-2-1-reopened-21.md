# Bank 2.1: the 21 reopened questions (passes 1, 3 and 4)

Reviewer: an agent that did not write, fix or earlier review these questions. Date: 2026-11-24. File:
`dev/careers/sources/security-plus-sy0-701/bank/2-1.json`, ids `i2-1-765d31b4.0` to `.9` (Nation-state),
`i2-1-b0dd9537.0` to `.9` (Organized crime) and `i2-1-aacde5b1.4` (Blackmail). Related:
[organized crime recheck](bank-2-1-organized-crime-recheck.md), [oversight recheck](bank-2-1-oversight-recheck.md),
[1.3 pass 4](bank-1-3-pass4.md).

## Why now
Both actor cards changed in `cards/d2-cards.r10.json`: Organized crime now says "often well funded" in the definition
and key points; Nation-state's mix-up line reads "a well funded gang after money, with no sign of state links, is most
likely organized crime". b0dd9537.2, .3, .5, .8 and aacde5b1.4 were reworded after the organized crime recheck.

## Method
- Pass 1: accuracy and CONTESTED (a distractor that also fairly fits = FAIL; a contradicted absolute = FAIL).
- Pass 3: one defensible answer, a named role, real neighbor terms with the right card id, no tells, no dashes, plain
  words, no reused scene or decision.
- Pass 4: every key, why, explain and edge against a primary source read this session, the r10 cards (as shipped in
  `public/careers/security-plus-sy0-701.json`, identical text) and `knowledge/d2a.md` 2.1 (Nation-state and APT,
  Organized crime, Threat actor attributes, Comparing threat actors, Financial gain and blackmail, Data exfiltration
  and espionage).
- Fault hunted: money, ransom or a payment desk stated as PROOF of organized crime; what a state or a spy "would
  never/not" do; all criminal groups called skilled or funded; nation-states ALWAYS the most capable.
- Hash check, `questionHash(shapeExamQuestion(q))`, start and end: identical for all 21 (first 12 hex):
  765d31b4 .0 23344e8eebc4, .1 4fba441a9cc5, .2 873a641f774c, .3 3460412d14aa, .4 8133c6cfa8fa, .5 bbc8c8d27e3a,
  .6 4d89e98c1956, .7 a95d2748f863, .8 49cc9be42bb1, .9 e93d774fcb89; b0dd9537 .0 af0810496d9a, .1 b021ce572044,
  .2 46b9cde19d5c, .3 da7fb9863ea4, .4 f0ce1ecb5f64, .5 952c19fbb708, .6 80dab79468a5, .7 62a234866386,
  .8 0e471ecb033f, .9 09ce96bf4e37; aacde5b1.4 f0a5e7dc3f8b. Whole file sha256 ac15abf4...8897 at start and end.
  No bank or stamp file was changed; the stamp script was not run.
- Option card ids checked: 765d31b4 Nation-state, b0dd9537 Organized crime, 75573ecf Unskilled attacker, 28f3af6b
  Hacktivist, 5d300acf Insider threat, 2cf358a6 Shadow IT, d01a9792 Internal vs external, f924dd16 Resources/funding,
  33ce6508 Service disruption, be91575f Data exfiltration, 7441fae3 Espionage, aacde5b1 Blackmail. All right. The
  `item: null` options are plain descriptions ("An employee who misuses access the employer gave", "A careless
  employee"), allowed by plan check C16.

## Sources read this session
- CISA AA24-241A: Iran-based actors "attempt to monetize their access to victim organizations on cyber marketplaces",
  work with ransomware affiliates "in exchange for a percentage of the ransom payments"; "the group's ransomware
  activities are likely not sanctioned by the GOI"; they hide their Iran location from affiliates.
- CISA AA22-187A: "North Korean state-sponsored cyber actors" used Maui ransomware against the Healthcare and Public
  Health Sector and "likely assume healthcare organizations are willing to pay ransoms".
- CISA AA22-108A: North Korean actors target cryptocurrency firms "to generate and launder funds to support the North
  Korean regime".
- CISA AA25-343A: pro-Russia hacktivist groups, some with state links (CARR tools "likely funded" by GRU unit 74455;
  NoName057(16) created "as a covert project" for the Kremlin), "limited capabilities", "less sophisticated,
  lower-impact attacks", public and exaggerated claims of credit.
- MITRE ATT&CK G0007 (APT28): attributed to the GRU, unit 26165; compromised the 2016 campaign and party committees
  "in an attempt to interfere with the U.S. presidential election".
- MITRE ATT&CK G0016 (APT29): attributed to the SVR; government, research and think tank targets; removed custom
  backdoors once access was achieved.
- UK NCSC and NCA, "Ransomware, extortion and the cyber crime ecosystem": "Many criminals are not experts in
  conducting attacks"; access sold to actors "who don't have the skills"; "highly organised criminals operating much
  like legitimate businesses" beside "smaller, less-organised criminal groups"; "Most ransomware incidents are not due
  to sophisticated attack techniques".
- Failed to load, not used: the 2018 DOJ GRU indictment press release (justice.gov, both the live and archive URLs
  returned an empty page); CISA's North Korea topic page (404). The hack-and-leak point rests on MITRE G0007 only.

## Totals
- 21 checked. Pass 1: 19 PASS, 2 FAIL (765d31b4.3, b0dd9537.5). Pass 3: 21 PASS. Pass 4: 19 PASS, 2 FAIL (same two).
  CONTESTED keys: 0. No key is wrong.
- Pattern: one surviving proof claim (b0dd9537.5 option 0 why "is still organized crime" with no state caveat, the
  exact hospital-ransomware case of AA22-187A), and one false why line (765d31b4.3: a home page protest "costs
  nothing").
- The five reworded questions (b0dd9537.2, .3, .5, .8, aacde5b1.4): .2, .3, .8 and aacde5b1.4 hold. .5's key and
  nation-state why now hold; only option 0's why still states the type as settled.

## Questions
| id | p1 | p3 | p4 | problem / note | exact fix |
|---|---|---|---|---|---|
| i2-1-765d31b4.0 | PASS | PASS | PASS | Explain hedges ("usually external", "typically has the most resources"), matching d2a.md and AA25-343A (some state-linked groups have limited capability). | none |
| i2-1-765d31b4.1 | PASS | PASS | PASS | "APTs use public tools too, alongside custom ones" true (G0016 tool lists). "most often linked to nation-states" hedged. | none |
| i2-1-765d31b4.2 | PASS | PASS | PASS | Attribution is in the stem; quiet year-long theft fits G0016. | none |
| i2-1-765d31b4.3 | FAIL | PASS | FAIL | Option 2 why "A protest message costs nothing, so a lone attacker could post one too." is false: a protest message on the home page means defacing the site, which needs a compromise of it. The point it should make (within a lone attacker's reach with free tools) matches the Resources card example ("a lone hacktivist relies on free tools"). Key and other lines fine. | options.2.why: "Defacing a home page with a protest message is within reach of a lone attacker using free tools." |
| i2-1-765d31b4.4 | PASS | PASS | PASS | Matches AA22-108A (state actors stealing crypto for the regime) and the r10 nuance. Org crime why decides by who is behind it. | none |
| i2-1-765d31b4.5 | PASS | PASS | PASS | BEST with partly option 1, runner 1 and edge. "Defacement is a hacktivist method" and "typical of low-skill attackers" are hedged, not exclusive. | none |
| i2-1-765d31b4.6 | PASS | PASS | PASS | none | none |
| i2-1-765d31b4.7 | PASS | PASS | PASS | Org crime why "criminals usually cash out" hedged; state attribution is given. | none |
| i2-1-765d31b4.8 | PASS | PASS | PASS | No attribution; "most likely" ask, behavior decides. Org crime why rests on observed facts (no demand, nothing offered for sale), not on a rule. | none |
| i2-1-765d31b4.9 | PASS | PASS | PASS | "Quick payment fits a criminal group" says fits, not proves. | none |
| i2-1-b0dd9537.0 | PASS | PASS | PASS | Explain "often well funded; the biggest are highly skilled, while smaller ones rent or buy their tools" matches r10 and NCSC. | none |
| i2-1-b0dd9537.1 | PASS | PASS | PASS | none | none |
| i2-1-b0dd9537.2 | PASS | PASS | PASS | Reword holds: "with nothing pointing to a government, fits organized crime". No nation-state option. | none |
| i2-1-b0dd9537.3 | PASS | PASS | PASS | Key "most likely", explain "Skill and funding do not separate ... who is behind the attack decides" match r10 and d2a.md. | none |
| i2-1-b0dd9537.4 | PASS | PASS | PASS | Explain "often well funded"; verdict tied to this group's paid staff, not to all criminals. | none |
| i2-1-b0dd9537.5 | FAIL | PASS | FAIL | Option 0 why "Renting tools lowers the skill needed, but a profit-driven group with paid roles is still organized crime." states profit and roles as settling the type, in a hospital ransomware case; AA22-187A (North Korean state actors, ransomware, hospitals, ransoms) contradicts that, and r10 says decide by who is behind the attack. Key and option 2 why are fine. | options.0.why: "Renting tools lowers the skill needed, but a profit-driven group with paid roles, with nothing pointing to a state, still fits organized crime." |
| i2-1-b0dd9537.6 | PASS | PASS | PASS | AA24-241A shows state-associated actors selling access, but their selling was "likely not sanctioned" and the stem rules out a government tie; key says "most likely". | none |
| i2-1-b0dd9537.7 | PASS | PASS | PASS | "typical of organized crime", nation-state why "most likely by a criminal group". | none |
| i2-1-b0dd9537.8 | PASS | PASS | PASS | Reword holds; both whys carry "nothing pointing to a state". | none |
| i2-1-b0dd9537.9 | PASS | PASS | PASS | Stem fixes the list to "profit-driven criminal groups". | none |
| i2-1-aacde5b1.4 | PASS | PASS | PASS | Espionage why "Spies usually keep a theft quiet" is hedged, consistent with state hack-and-leak cases (G0007, 2016 election). | none |

## Card and chapter
- r10 Organized crime and Nation-state cards agree with AA22-187A, AA22-108A, AA24-241A and NCSC.
- Heads-up, not a question fail: d2a.md "Comparing threat actors" step 3 reads "Is the goal payment? Organized crime,
  unless the clue names a state." A state actor rarely names itself; "unless a clue points to a state" would match the
  r10 wording ("no sign of state links").

## Last two
Reviewer: a separate agent that did not write, fix or earlier review these two. Date: 2026-11-24. Passes 1, 3 and 4 on
the whole of `i2-1-765d31b4.3` and `i2-1-b0dd9537.5` after the option whys above were rewritten.

- Hash check (sha256 of the question object, first 12 hex), start and end: 765d31b4.3 4024184eb7d8, b0dd9537.5
  4fac7165921f. Whole file sha256 821b274d...b26e7 at start and end. No bank or stamp file changed; the stamp script
  was not run.
- Both rewrites landed word for word as the fix column above gives them.
- Sources read this session: CISA AA22-187A ("North Korean state-sponsored cyber actors used Maui ransomware" against
  Healthcare and Public Health organizations; they "likely assume healthcare organizations are willing to pay
  ransoms"). UK NCSC and NCA, "Ransomware, extortion and the cyber crime ecosystem" ("Many criminals are not experts
  in conducting attacks"; the buy-a-build model "tends to appeal most to the smaller groups with lower skill levels";
  "highly organised criminals operating much like legitimate businesses" beside "smaller, less-organised criminal
  groups"; RaaS portals and a negotiation platform; "Most ransomware incidents are not due to sophisticated attack
  techniques"; criminals "primarily concerned with financial benefit"). The r10 cards (Organized crime "often well
  funded; skill ranges from highly professional groups to low skilled members using bought tools ... profit with no
  sign of state links points to organized crime"; Nation-state nuance "decide by who is behind the attack";
  Resources example "a lone hacktivist relies on free tools"). d2a.md 2.1: Nation-state, Hacktivist ("hacks to
  promote a ... cause rather than for profit"; defacement "replaces page content with a protest message"), Organized
  crime, Threat actor attributes, Comparing threat actors (step 3 now "unless a clue points to a state").
- Fault hunt: no money, ransom, negotiators or a portal stated as PROOF of an actor (both b0dd9537.5 whys that name
  the type carry "with nothing pointing to a state" and say "fits"); no "would never" claim (the stem's "would write
  its own malware" is the board member's claim the key refutes); no line calls all criminals skilled or funded (the
  key and explain say they vary, as NCSC does); nation-state resources hedged ("typically").

| id | p1 | p3 | p4 | note | fix |
|---|---|---|---|---|---|
| i2-1-765d31b4.3 | PASS | PASS | PASS | New option 2 why is true (a defacement is within a lone attacker's reach; the chapter's hacktivist range runs from "lone people with free tools"; the Resources card example). Key (custom tools, years-long campaign) matches the Nation-state card and d2a.md "can afford zero-day exploits and custom implants". Flood script and reused password whys true. One defensible answer; role (security director, utility) stays the same; option ids right (null item a plain description, C16). No dashes. | none |
| i2-1-b0dd9537.5 | PASS | PASS | PASS | New option 0 why hedged and true; key why matches NCSC (skilled groups to buy-a-build smaller ones) and r10. Option 2 why matches AA22-187A (criminals and some states hit hospitals). Option 3 why ("hacktivists act for a cause, not money") is the card and chapter definition, not a contradicted absolute about a source case. Explain "the biggest groups write their own tools, while smaller ones rent or buy them" matches NCSC's in-house and buy-a-build models. Role (board member, hospital group) consistent; one defensible answer. | none |

Totals for the last two: pass 1 2 PASS, pass 3 2 PASS, pass 4 2 PASS. With the 19 above, all 21 reopened questions
now pass.
