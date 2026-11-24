# Question bank 2.1, review A: pass 1 (accuracy, CONTESTED) and pass 3 (clarity and format), 94 questions

Reviewer: an agent that did not write or earlier review these questions. Date: 2026-11-24. File
`dev/careers/sources/security-plus-sy0-701/bank/2-1.json`, the 94 questions whose ids are in the blind set `blind-a21-1`
(cards 595d0ac6, 765d31b4, 75573ecf, 28f3af6b, 5d300acf, b0dd9537, 2cf358a6, 34d297c4, d01a9792, and f924dd16.0 to .3),
read against all 187 questions of 2.1 and the stems of `bank/1-1.json` to `1-4.json` for shared scenes. No question,
stamp or bank file was edited; bank-stamp.mjs was not run.
Related: [plan](../plans/2026-11-16-exam-format-questions.md) (B3, B4, style guide), [2.1 source sweep](2026-11-24-sweep-2-1-sources.md),
[1.4 review A](bank-1-4-review-a.md).

## Sources read
- Cards with obj 2.1 in `dev/careers/sources/security-plus-sy0-701/cards/d2-cards.r7.json` (the corrected ones) and
  their ids in `public/careers/security-plus-sy0-701.json`.
- `public/careers/security-plus-sy0-701/knowledge/d2a.md` section 2.1 (corrected today).
- `docs/reviews/2026-11-24-sweep-2-1-sources.md` (the 11 corrected absolutes and its sources S1 to S8).
- CISA, "Defining Insider Threats" (read this session): insider = "any person who has or had authorized access to or
  knowledge of an organization's resources"; negligent insider "exposes an organization to a threat through
  carelessness"; collusive threat "one or more insiders collaborate with an external threat actor".
- Not re-read this session: CISA AA25-343A, NCSC ransomware paper, NIST SP 800-53 PM-16 (their quotes in the sweep were
  used only to judge whether a question restates a corrected absolute).

## Totals
| Result | Count |
|---|---|
| Questions reviewed | 94 |
| PASS on both passes | 75 |
| FAIL | 19 |
| of which pass 1 (accuracy, absolute, CONTESTED) | 8 (595d0ac6.7, 765d31b4.0, 765d31b4.3, 765d31b4.5, 2cf358a6.4, b0dd9537.0, b0dd9537.4; 2cf358a6.4 also p3) |
| of which pass 3 only (shared scene or decision, ambiguity) | 12 |

## Patterns
1. **Old absolutes restated** (pass 1): nation-state "external and at the top of the scales" (765d31b4.0), "have the
   most resources" (.3), prevention "likely to fail" (.5), organized crime "usually highly skilled" (595d0ac6.7) and
   "well funded" as a trait of the type (b0dd9537.0, .4). Each conflicts with the corrected card and chapter.
2. **CONTESTED** (2cf358a6.4): pharmacists knowingly bypassing the approved system fit CISA's negligent insider
   ("exposes an organization ... through carelessness") as well as shadow IT. Blind solver flag confirmed.
3. **Same decision or scene twice**: 595d0ac6.7 vs 8023de74.3 (ends of the capability range); 595d0ac6.8 mirrors
   67047160.6 (motive in actor field vs actor in motive field); 765d31b4.8 vs .2 (foreign agency attribution, long quiet
   theft); 75573ecf.6 vs 8023de74.2 (unseen custom implant vs public kit flagged at once); 28f3af6b.8 vs 32e687a4.2
   (protest banner, no money); 28f3af6b.6 vs 32e687a4.5 (hack and leak with a cause, no demand); b0dd9537.5 vs .3
   (ransom beats advanced skill); b0dd9537.8 vs aacde5b1.4 (encrypted servers, pay or we leak); 34d297c4.2 vs
   75573ecf.9 (unskilled attacker attributes); 34d297c4.4 vs 765d31b4.5 (capable actor: detection and response);
   34d297c4.7 vs f924dd16.2 (funding sustains a long campaign); d01a9792.3 vs 5d300acf.1 (contractor with a badge is inside).
4. **Missing deciding detail** (5d300acf.5): nothing said the technicians' work did not need admin rights, so monitoring
   was defensible. **Line numbering** (595d0ac6.8): the form's header line made "Line 3" ambiguous.

## Flags and pairs given to this review
| Item | Verdict | Reason |
|---|---|---|
| 5d300acf.5 least privilege vs monitoring | FAIL | Stem never says the rights exceed the job; fix adds it and asks what PREVENTS. |
| 2cf358a6.4 shadow IT vs negligent insider | FAIL | CONTESTED (CISA negligent insider). Also same scene as 2cf358a6.2. Rewritten to a different decision. |
| 765d31b4.4 state unit stealing money | PASS | Card keyPoints and chapter ("A state unit that steals money is still a nation-state actor, so decide by who is behind the attack"); the stem names a government-run unit. One defensible answer. |
| 595d0ac6.8 line numbering | FAIL | Header line counts as line 1 or not; also mirrors 67047160.6. Options now name fields; the wrong entry is a vulnerability. |
| 67047160.5 vs 34d297c4.6 | Not the same decision | .5 = which motives exist (war, ethical); 34d.6 = an attribute list holding a motive. No change. |
| 32e687a4.2 vs 28f3af6b.8 | Same decision (protest banner, no money: cause) | Change 28f3af6b.8 (fix below). 32e687a4.2 stays. |
| aacde5b1.4 vs b0dd9537.8 | Same scene, different decision | Change b0dd9537.8: drop its leak line so the business features alone decide. |

## Per question
PASS (p1 and p3): 595d0ac6.0 .1 .2 .3 .4 .5 .6 .9; 765d31b4.1 .2 .4 .6 .7 .9; 75573ecf.0 .1 .2 .3 .4 .5 .7 .8 .9;
28f3af6b.0 .1 .2 .3 .4 .5 .7 .9; 5d300acf.0 .1 .2 .3 .4 .6 .7 .8 .9; b0dd9537.1 .2 .3 .6 .7 .9; 2cf358a6.0 .1 .2 .3 .5 .6 .7
.8 .9; 34d297c4.0 .1 .3 .5 .6 .8 .9; d01a9792.0 .1 .2 .4 .5 .6 .7 .8 .9; f924dd16.0 .1 .2 .3.

Notes on passes: b0dd9537.6 "the seller" could in principle be one person, but escrow, a help desk and bulk pricing
leave organized crime the only defensible option. 595d0ac6.6 key names shadow IT with item 595d0ac6 (data only, optional:
i2-1-2cf358a6).

### FAILs with exact fixes

**i2-1-595d0ac6.7** | p1 FAIL, p3 FAIL | why of option 0 says organized crime is "usually ... highly skilled"; decision duplicates 8023de74.3. Replace:
- stem: "A CISO at a satellite imaging firm drafts a board slide that ranks actor types by capability, from unskilled attackers at the bottom to nation-states at the top. A reviewer asks for one accurate caveat under the ranking."
- ask: "Which caveat is accurate?"
- options:
  - {t: "The order is typical; single groups vary", ok: true, item: "i2-1-595d0ac6", why: "The ranking shows typical values: some state-backed groups have limited skill, and some hacktivists and criminal groups are highly skilled."}
  - {t: "Organized crime ranks below hacktivists", ok: false, item: "i2-1-b0dd9537", why: "No such rule holds: organized crime is often well funded and its biggest groups are highly skilled, while hacktivist skill varies widely."}
  - {t: "Low capability means low damage", ok: false, item: "i2-1-75573ecf", why: "A ready-made exploit against an unpatched system does real damage whoever runs it."}
  - {t: "Shadow IT ranks above nation-states", ok: false, item: "i2-1-2cf358a6", why: "Shadow IT is usually low in sophistication; staff adopt tools for convenience, not to attack."}
- detail: "ranks actor types by capability"; runner null; edge null
- explain: "Capability usually runs from unskilled attackers up to nation-states, but the order is typical, not a rule: some state-backed groups have limited skill, and some hacktivists and criminal groups are highly skilled."
- source.chapter: "Comparing threat actors (nation-state, organized crime, hacktivist, unskilled, insider, shadow IT)"

**i2-1-595d0ac6.8** | p3 FAIL | "Line 3" ambiguous (header line); motive-in-actor-field mirrors 67047160.6. Replace:
- artifact.lines: ["Incident 2291  ransomware on plant scheduling server", "Threat vector:   malicious invoice attachment", "Threat actor:    macros enabled on finance PCs", "Motive:          financial gain", "Impact:          scheduling down 26 hours"]; mark [2]
- ask: "Which field of the form holds the wrong kind of entry?"
- options:
  - {t: "Threat vector", ok: false, item: null, why: "An attachment is a path into the organization, which is what the vector field asks for."}
  - {t: "Threat actor", ok: true, item: "i2-1-595d0ac6", why: "Enabled macros are a weakness that was exploited, a vulnerability. The actor field should name who attacked, such as a criminal group."}
  - {t: "Motive", ok: false, item: "i2-1-67047160", why: "Financial gain is why someone attacks, which fits the motive field."}
  - {t: "Impact", ok: false, item: null, why: "Hours of downtime describe the harm, which fits the impact field."}
- detail: "Threat actor:    macros enabled on finance PCs"
- explain: "A threat actor is who attacks; enabled macros are the vulnerability the attack used. The actor field should name the person or group."

**i2-1-765d31b4.0** | p1 FAIL | explain "It is external and sits at the top of the resource and sophistication scales" restates the corrected absolute.
- explain: "A nation-state actor is a government or a group working for one. It is usually external and typically has the most resources and sophistication of any actor type."
- options[3].item: "i2-1-5d300acf" (the option describes an insider threat; the other descriptive options carry their card ids)

**i2-1-765d31b4.3** | p1 FAIL | explain "Nation-states have the most resources" unhedged.
- explain: "Nation-states typically have the most resources, so a unit like this one can build custom tools, buy exploits and sustain campaigns for years."

**i2-1-765d31b4.5** | p1 FAIL | key why "will likely get in" and explain "prevention is likely to fail" restate the corrected chapter line ("may not keep it out").
- options[2].why: "An actor that can buy zero-days may get past prevention, so logging, detection and response are needed."
- explain: "Against a nation-state with zero-day exploits, prevention alone may not keep it out, so detection, logging and response plans matter most. Stronger perimeter prevention helps but does not cover an intruder who gets past it."

**i2-1-765d31b4.8** | p3 FAIL | same decision as .2 (attribution to a foreign agency after long quiet theft). Remove the attribution so behavior decides:
- artifact.lines[4]: "Collected: design files and program schedules only"; mark [0, 4]
- ask: "Which actor type does this summary most likely describe?"
- options[1].why: "Nearly two years of hidden access, custom tools, no demands and only defense secrets taken fit a nation-state on a long espionage campaign."
- detail: "Collected: design files and program schedules only"
- explain: "With no attribution given, the behavior decides it: a long dwell time, custom tooling, no demands and a pure focus on defense secrets point to a nation-state running an APT."

**i2-1-75573ecf.6** | p3 FAIL | same scene as 8023de74.2 (unseen custom implant vs public kit antivirus flags at once).
- stem: "A SOC analyst at a dairy cooperative reviews two blocked intrusions. The first used a custom implant built for the cooperative's own billing software. The second fired a public exploit for a server product the cooperative does not use, hundreds of times from one address."
- options[0].why: "Firing a public exploit at software that is not there, over and over, shows someone running others' tools with no research."
- options[1].why: "A custom implant built for the cooperative's own software fits the first intrusion, not the second."
- options[3].why: "Nothing shows misuse of granted access; the attempts came from an outside address."
- detail: "a public exploit for a server product the cooperative does not use"
- explain: "Unskilled attackers fire ready-made tools with no research, often at systems that are not even there; custom implants built for one target point to skilled, well funded actors."

**i2-1-28f3af6b.6** | p3 FAIL | same scene and decision as 32e687a4.5 (leak with a cause, no demand). Keep the stem; ask the method:
- ask: "Which hacktivist method does this describe?"
- options:
  - {t: "Doxxing", ok: false, item: null, why: "Doxxing publishes private personal details such as home addresses; these are internal company emails."}
  - {t: "Hack and leak", ok: true, item: "i2-1-28f3af6b", why: "Stealing internal documents and publishing them to embarrass the target is hack and leak."}
  - {t: "Website defacement", ok: false, item: null, why: "Defacement replaces a site's own content; these emails were posted on another public site."}
  - {t: "Flooding the site with traffic", ok: false, item: null, why: "A flood takes a service offline; nothing here went offline."}
- detail: "internal emails about a spill posted on a public site"
- explain: "Hack and leak steals internal documents and publishes them to embarrass the target over a cause. Doxxing exposes private personal details instead."

**i2-1-28f3af6b.8** | p3 FAIL | same decision as 32e687a4.2 (protest banner, no money). New boundary: an angry former employee's leak is an insider threat, not hacktivism (chapter, Hacktivist, common confusions).
- stem: "A web administrator at a cosmetics company finds this text on a public forum, beside a link to a folder of the board's emails."
- artifact.lines: ["Eleven years I gave this firm, and last Friday they walked me out.", "My login still works, so here are the board's private emails.", "Let them explain these to the shareholders."]; mark [0, 1]
- ask: "Which actor type most likely posted this message?"
- options:
  - {t: "Organized crime", ok: false, item: "i2-1-b0dd9537", why: "Nothing is sold and no payment is asked for, so the profit motive is missing."}
  - {t: "Insider threat", ok: true, item: "i2-1-5d300acf", why: "A former employee using access that was never removed, to get back at the firm, is an insider threat."}
  - {t: "Nation-state", ok: false, item: "i2-1-765d31b4", why: "A state collecting secrets would keep them hidden, not post them with a personal complaint."}
  - {t: "Hacktivist", ok: false, item: "i2-1-28f3af6b", why: "Leaking documents is a hacktivist method, but the post airs a personal grievance, not a cause."}
- detail: "My login still works"
- explain: "A leak by an angry current or former employee is an insider threat, not hacktivism, unless a cause is stressed. Here the post names a personal grievance and uses access that was never removed."

**i2-1-5d300acf.5** | p3 FAIL | blind solver flag confirmed: nothing says the rights exceed the job, so monitoring was defensible.
- stem: "An auditor at a property management firm finds that every help desk technician has full administrator rights, although their tickets only call for password resets and printer setup. One technician used those rights to read the owners' private mailboxes out of curiosity."
- ask: "Which control BEST prevents this kind of insider misuse?"
- detail: "although their tickets only call for password resets and printer setup"
- edge: "The rights exceed what the tickets need. Least privilege removes them before misuse; monitoring only notices misuse after it happens."

**i2-1-2cf358a6.4** | p1 FAIL (CONTESTED), p3 FAIL | pharmacists knowingly bypassing the approved system fit CISA's negligent insider too; also the same scene as 2cf358a6.2. Replace with a single-answer contrast (word "", runner null, edge null):
- stem: "A compliance lead at a pharmacy chain reviews four findings from an internal audit."
- ask: "Which finding is an example of shadow IT?"
- options:
  - {t: "A pharmacist deleted refill records after a demotion", ok: false, item: "i2-1-5d300acf", why: "Deliberate misuse of granted access to get even is a malicious insider, not shadow IT."}
  - {t: "A clerk sent a refill list to the wrong branch", ok: false, item: "i2-1-5d300acf", why: "An honest mistake with granted access is an accidental insider."}
  - {t: "Buyers track orders in an unapproved cloud planner", ok: true, item: "i2-1-2cf358a6", why: "Technology used for work without IT approval is shadow IT, whatever the intent."}
  - {t: "A technician skipped patches he knew were due", ok: false, item: "i2-1-5d300acf", why: "Knowingly ignoring a rule with granted access is a negligent insider."}
- detail: "an unapproved cloud planner"
- explain: "Shadow IT is defined by unapproved technology adopted for work. The other findings misuse granted access, on purpose, by mistake or by ignoring a rule, which makes them insider threats."

**i2-1-b0dd9537.0** | p1 FAIL | explain states "well funded" as a trait of every group (sweep #6, chapter line 89).
- explain: "Organized crime groups attack for financial gain and run like businesses. They are external and often well funded; the biggest are highly skilled, while smaller ones rent or buy their tools."

**i2-1-b0dd9537.4** | p1 FAIL | key why "Organized crime groups ... are well funded" and explain generalize.
- options[1].why: "This group attacks from outside and is well funded, as its paid staff of specialists shows."
- explain: "On the attributes, organized crime is external and often well funded; this group's paid staff shows high resources."

**i2-1-b0dd9537.5** | p3 FAIL | same decision as .3 (ransom beats advanced skill). New decision from the corrected card: skill varies inside organized crime.
- stem: "A ransomware group with paid negotiators and a payment portal hit a hospital group using a rented, ready-made ransomware kit. A board member argues that it cannot be organized crime, because organized crime would write its own malware."
- ask: "Which response to the board member is accurate?"
- options:
  - {t: "A rented kit makes it an unskilled attacker", ok: false, item: "i2-1-75573ecf", why: "Renting tools lowers the skill needed, but a profit-driven group with paid roles is still organized crime."}
  - {t: "Criminal groups vary in skill; profit decides it", ok: true, item: "i2-1-b0dd9537", why: "Organized crime ranges from highly skilled groups to ones that rent or buy tools; the paid roles and ransom mark a criminal business."}
  - {t: "A hospital target points to a nation-state", ok: false, item: "i2-1-765d31b4", why: "Hospitals are common ransomware targets; nothing points to state direction, and the goal is payment."}
  - {t: "Paid negotiators point to a hacktivist group", ok: false, item: "i2-1-28f3af6b", why: "Negotiators exist to collect payment; hacktivists act for a cause, not money."}
- detail: "paid negotiators and a payment portal"
- explain: "Organized crime is defined by profit and business-like organization, not by skill: the biggest groups write their own tools, while smaller ones rent or buy them."

**i2-1-b0dd9537.8** | p3 FAIL | same scene as aacde5b1.4 (encrypted servers, pay or the records go public).
- artifact.lines[2]: "Send us one file and we will decrypt it free to prove we can."; mark [0, 1]
- options[1].why: "A price, a support desk for payment and a free test decryption show a profit-driven criminal business."
- explain: "Ransomware with a price, payment support and a free test decryption is how organized crime earns money; it runs like a business."

**i2-1-34d297c4.2** | p3 FAIL | same decision as 75573ecf.9 (attributes of unskilled attackers).
- stem: "A risk analyst at a canal authority writes an attribute profile for a lock operator who used his own login to change gate schedules after a dispute. He has no technical training and used nothing beyond the normal console."
- ask: "Which profile fits this actor?"
- options:
  - {t: "External, low funding, low skill", ok: false, item: "i2-1-d01a9792", why: "He used his own granted login, so he is internal, not external."}
  - {t: "Internal, low funding, low skill", ok: true, item: "i2-1-34d297c4", why: "His own login makes him internal, and no training and no tools mean low funding and skill."}
  - {t: "Internal, high funding, high skill", ok: false, item: "i2-1-f924dd16", why: "He spent nothing and used only the normal console, so neither funding nor skill is high."}
  - {t: "Internal, low funding, high skill", ok: false, item: "i2-1-8023de74", why: "He has no technical training and wrote nothing, so his skill is low."}
- detail: "used his own login"
- explain: "Attributes are read from the evidence: granted access makes an actor internal, and an insider can be dangerous with little money or skill, because access substitutes for skill."

**i2-1-34d297c4.4** | p3 FAIL | same decision as 765d31b4.5. New decision: position comes first (chapter, attributes, "How to apply").
- stem: "A CISO at a national rail operator has budget for one program. Her threat profile names a low-skill, poorly funded actor that already holds valid staff accounts."
- ask: "Which investment BEST fits this profile?"
- options:
  - {t: "Patching and configuration basics", ok: false, partly: true, item: null, why: "Basics suit low-capability actors, but this one already holds valid accounts and needs no flaw to exploit."}
  - {t: "A stronger perimeter firewall", ok: false, item: null, why: "The actor already holds valid accounts, so it is past the perimeter."}
  - {t: "Research into zero-day flaws", ok: false, item: "i2-3-0a880ba1", why: "A low-skill, poorly funded actor does not use zero-days, and this one needs no exploit at all."}
  - {t: "Least privilege and activity monitoring", ok: true, item: "i2-5-7397fe38", why: "An internal actor uses access it already holds, so controls must work inside: limit rights and watch their use."}
- runner: 0; detail: "already holds valid staff accounts"
- edge: "The actor already holds valid accounts, so controls must work inside; patching mainly stops outsiders using known flaws."
- explain: "Position comes first: an actor with valid accounts bypasses the perimeter, so least privilege and monitoring matter most. Patching basics suit low-capability outsiders, but this actor needs no flaw to exploit."

**i2-1-34d297c4.7** | p3 FAIL | same decision as f924dd16.2 (funding sustains a long campaign). New: read a full profile from evidence.
- stem: "A security architect at a city transit agency reads a briefing on a foreign defense ministry's cyber command. A leaked national budget gives it a large line item, and its implants, found on other agencies' systems, were written from scratch and used two unreported flaws."
- ask: "Which attribute profile fits this command?"
- options:
  - {t: "Internal, very high funding, very high skill", ok: false, item: "i2-1-d01a9792", why: "The command attacks from another country and holds no access the agency granted, so it is external."}
  - {t: "External, very high funding, very high skill", ok: true, item: "i2-1-34d297c4", why: "A large budget line shows very high resources, and implants written from scratch with unreported flaws show very high skill."}
  - {t: "External, very high funding, low skill", ok: false, item: "i2-1-8023de74", why: "Writing implants from scratch and using unreported flaws is high skill, not low."}
  - {t: "External, low funding, very high skill", ok: false, item: "i2-1-f924dd16", why: "A large line item in a national budget is a very high level of resources."}
- detail: "were written from scratch and used two unreported flaws"
- explain: "Each attribute is read from the evidence: no granted access makes it external, a large budget shows very high resources, and custom implants with new flaws show very high sophistication. Nation-states typically sit here, though single state-backed groups vary."

**i2-1-d01a9792.3** | p3 FAIL | same decision as 5d300acf.1 (a contractor with a badge counts as inside). New: physical presence is not position.
- stem: "A plant security lead at a paper mill finds that a stranger followed a worker through the badge door, then plugged a laptop into a control network jack. Nobody at the mill had given him a badge or an account."
- ask: "How should the lead classify the stranger's position?"
- options:
  - {t: "Internal, since he was inside the building", ok: false, item: null, why: "Being in the building grants no access; he got in by following someone, so he stays external."}
  - {t: "External, since no access was granted to him", ok: true, item: "i2-1-d01a9792", why: "Position depends on legitimate access. He had none, so he is an external actor even inside the building."}
  - {t: "Internal, since the network jack was live", ok: false, item: null, why: "A live jack is a weakness he used, not access the mill gave him."}
  - {t: "Neither, since no malware was found", ok: false, item: null, why: "Position does not depend on whether malware was found."}
- detail: "Nobody at the mill had given him a badge or an account"
- explain: "Position depends on legitimate access, not on where the actor stands. A stranger who follows a worker through a door has no granted access, so he is external, like an outsider using a stolen password."

## For the other half (not reviewed here, seen while checking scenes)
- 8023de74.3 option 3 why "Organized crime is usually skilled" restates the corrected absolute (chapter: biggest groups
  highly skilled, smaller ones rent or buy). Suggest "Organized crime is often skilled, and hacktivist skill varies".
- The 28f3af6b / 32e687a4 cards mirror each other on three scenes; with the two fixes above, 28f3af6b.2 vs 32e687a4.4
  remains (flood plus a cause), acceptable because 32e687a4.4 tests motive versus method.

## Not verified
- The rewritten questions have not been blind solved, built (`build-bank.mjs`) or checked for C10 length tells; they go
  back through every pass. Key positions changed in 28f3af6b.8 and 2cf358a6.4 (order does not matter per the brief).
