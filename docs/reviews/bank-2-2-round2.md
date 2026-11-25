# Question bank 2.2, round 2: re-review of the rewrites and the blind solver flags

Reviewer: an agent that did not write or earlier review these questions. Date: 2026-11-25. File
`dev/careers/sources/security-plus-sy0-701/bank/2-2.json` as of commit e608300 (re-read after the pass 4 set B fixes).
No question, stamp or bank file was edited; bank-stamp.mjs was not run.
Related: [review A](bank-2-2-review-a.md), [review B](bank-2-2-review-b.md), [pass 4](bank-2-2-pass4.md),
[fixes A](bank-2-2-fixes-a.md), [plan](../plans/2026-11-16-exam-format-questions.md).

## Sources read
- Chapter `public/careers/security-plus-sy0-701/knowledge/d2a.md` (built from r17), section 2.2: attack surface (lines
  240 to 253), image-based, file-based, drive-by, supply chain, misinformation, BEC and the vector table.
- The 2.2 cards in `public/careers/security-plus-sy0-701.json` (image-based, file-based, voice call, SMS, removable,
  vulnerable software, unsupported, default credentials, supply chain, MSP, vendor, supplier, social engineering,
  vishing, smishing, misinformation, impersonation, BEC, pretexting, watering hole, brand impersonation, typosquatting,
  drive-by).
- Every question in 2-2.json (stem, ask and key) for same-decision pairs; the steganography and image questions in
  1-1 to 2-1.
- The build rules in `src/features/legends/exam/examChecks.js` (C5, C6, C9, C10, C14, C16). Every proposed change below
  was run through `checkQuestion` and `checkSet` on a scratch copy: no fail; only C10 warnings that name a stem word in a
  WRONG option (none is a key tell).
- No outside page was opened this session. The vendor vs supplier point rests on review B's note (NIST SP 800-161r1
  uses "supplier" for any provider of a product or service); the fixes below remove any dependence on it.

## Totals
| Result | Count |
|---|---|
| Job A ids judged (33 rewrites plus 3 pass 4 set B fixes) | 36 |
| PASS both passes | 32 |
| FAIL (pass 3, same decision or near scene) | 4: 691ab9ea.4, 7ed0784b.4, 7ed0784b.9, 95ceb31a.8 |
| Job B flags | 5: all rewritten or replaced (7ed0784b.4 counted once, above) |
| 57f77aca.5 | keep `item` null, stay level 1 |

## Job A: passes 1 and 3 on the rewrites
PASS (every review point answered, no new problem, no corrected absolute back, no same decision in a near scene):
i2-2-1c5ae044.2 i2-2-1c5ae044.3 i2-2-1c5ae044.7 i2-2-1c5ae044.9 i2-2-691ab9ea.7 i2-2-ca2f801f.2 i2-2-5e6ce1db.3 i2-2-5e6ce1db.4 i2-2-5e6ce1db.7 i2-2-4037b670.2 i2-2-52b7c44c.4 i2-2-d05d1d80.3 i2-2-d05d1d80.7 i2-2-de32c64f.2 i2-2-de32c64f.3 i2-2-de32c64f.4 i2-2-7ed0784b.2 i2-2-7ed0784b.6 i2-2-65e2fa17.2 i2-2-65e2fa17.6 i2-2-867735a5.8 i2-2-57f77aca.5 i2-2-04f1fe75.8 i2-2-04f1fe75.9 i2-2-fb0ca70e.8 i2-2-56057007.3 i2-2-56057007.5 i2-2-127e20b6.4 i2-2-3508513c.8 i2-2-27f7e27b.6 i2-2-d05d1d80.6 i2-2-d05d1d80.8

(7ed0784b.2 passes job A, its role fix; job B still rewrites one option, below.)

Notes on passes (no change required):
- 1c5ae044 (.2, .3, .7, .9): every why line and explain now say the sender name "is not proven" or "can be faked"; the old
  "no built-in sender authentication" line is gone.
- 5e6ce1db.3, .4, .7: the device control and air gap absolutes are hedged as the chapter now says.
- 4037b670.2: ask and explain dropped "for good". Optional: key why "so its flaws can no longer be used" could read
  "so its flaws cannot be used while it is gone", to match the explain.
- 52b7c44c.4: option D why and explain say "normally" and name the emergency fix and paid program (pass 4 fix).
- d05d1d80.6 and .8 (pass 4 set B): "usually leaves the factory password/login in place" matches chapter line 466. 27f7e27b.6
  key why ("limit what page code can reach ... even when the browser has a flaw") matches the drive-by defenses.
- 691ab9ea.7 vs .8: same filter setting, but .8 asks for the risk and .7 for the change that fixes it; different decisions.
- de32c64f.3 vs .6 and .8: each asks for a different missing MSP control (monitoring, MFA, dedicated connection).
- fb0ca70e.8 vs .3: both include second channel verification, but .8 is a lookalike domain and adds the misspelling check
  the chapter names (FBI advice line); acceptable as a different decision.
- 65e2fa17.2: decision is the receipt check once the source is already authorized; .3 and .7 test the source rule or
  both rules as recall.
- 867735a5.8: chapter line 245 lists "people who can be tricked" in the inventory, and line 251 "staff are part of the
  attack surface".

### Job A FAILs with exact fixes (full field text in "Exact field text" below)
| id | p1 | p3 | problem | fix |
|---|---|---|---|---|
| i2-2-691ab9ea.4 | PASS | FAIL | Same decision as 691ab9ea.5 in a near scene: both ask why hiding in a picture draws no attention (.5 key "The data was hidden inside ordinary images", .4 key "The download looks like normal picture traffic"), both steganography over picture traffic. | Keep the loader scene, new decision: does merely viewing the stego picture run the code (no: something on the PC must extract and run it; the SVG form differs). |
| i2-2-7ed0784b.4 | PASS | FAIL | Near twin of 5e68d194.2 (a routine update from the software maker, attackers broke into the maker first; .2 names the category, .4 the path) with two distractors that are not supply chain paths. Also job B flag (vendor vs supplier). | Replace with the card's unused control: segment vendor access (Target style flat network). |
| i2-2-7ed0784b.9 | PASS | FAIL | Scene too near 7ed0784b.5 (a security officer writing rules for a vendor that maintains equipment remotely). The decision (spot the shared account that breaks least privilege and monitoring) is different and kept. | New role, organization and equipment; ask names "the plan"; option 1 follows the new equipment. |
| i2-2-95ceb31a.8 | PASS | FAIL | Review B changed the scene but kept the decision it had flagged: "which sign points to a deliberate campaign" (new accounts posting identical product harm claims), which 95ceb31a.2 turns on. Scene still near (identical harm claim from brand new accounts). | Keep the tent review artifact, new decision: which chapter practice would have caught it sooner (monitoring for false claims, vs the plan and the correction, which act after). |

## i2-2-57f77aca.5: keep `item` null, stay level 1
Decision: no change. The second key "Vishing: phone call" is taught on this card itself (smishing key points: "Smishing =
SMS text; vishing = voice call; phishing = email"), so the question is a lesson recall and level 1 is right. C16 lets a
level 1 key be only this card or null, so null is the correct tag; the named-card rule does not fire on "Vishing: phone
call" (checked: no C16 finding). Raising it to level 2 would mislabel a recall of this card's list just to carry a tag.

## Job B: the blind solver flags
| id | verdict | why | fix |
|---|---|---|---|
| i2-2-691ab9ea.3 (3 solvers) | REWRITE | Image-based is the course's narrower case of file-based (chapter line 314), but the stem never said which grain the record wants, so file-based was a fair answer. | Stem names the attachment as a picture file and says the register asks for the MOST SPECIFIC vector; detail, edge, explain and option 1 why follow. Options, runner and BEST kept. |
| i2-2-95ceb31a.5 (2 solvers) | REWRITE | The order of the last stages (real users vs media, and how far amplification overlaps them) varies in practice; the card's order is one telling, so a careful reader can defend another. | New decision from the same keyPoint: the stem gives the timeline as day bullets, and the ask is which day first has sharers who do not know it is false (the intent turn from disinformation to misinformation). Only one answer from the stem: day 3. |
| i2-2-27f7e27b.9 (2 solvers) | REPLACE | The question asks where "the course places" drive-by, a filing other references group as web-based or drive-by compromise; reframing it by "the weakness it exploits" would duplicate 27f7e27b.1. | New decision from the card's unused defense: script and ad blocking for malvertising when staff must keep reading the site (patching and blocking the site left out or ruled out by the stem). |
| i2-2-7ed0784b.4 (2 solvers) | REPLACE | Rev 2 already removed "Supplier", but the scene twins 5e68d194.2 (above). The card defines vendors as providers of products or services that may supply software, and NIST calls any such provider a supplier, so no question here asks for that boundary. | Segmentation question (job A row). |
| i2-2-7ed0784b.2 | REWRITE | "Supplier" for a vending company that sells, refills and repairs machines is defensible in NIST usage (a provider of products). The card's supplier is hardware or materials, but that boundary is the contested one. | Replace option 2 "Supplier" with "Open service ports" (item i2-2-0ea4ef17, lesson 8, before this card's lesson 10, so C16 passes). Rest unchanged. The key Vendor vs MSP is settled by "does not manage its IT". |

## Exact field text
Fields not listed keep their current value (id, item, obj, slot, cardSig, source, artifact). `rev` goes up by one on
each. Stored option order does not matter (the app deals positions); keys land at A 2, B 1, C 2, D 0 among these.

#### i2-2-691ab9ea.4 (rev 3; kind scenario, level 2, pick 1, word "", neg false)
- stem: "A malware analyst at a sports apparel maker sees a loader fetch an ordinary looking PNG banner from a public site and pull its next stage out of the picture's pixel data. A colleague asks whether staff who merely view that banner in a browser are infected too."
- ask: "Which answer is accurate?"
- options:
  0. t "No; something on the PC must pull it out and run it", ok true, item "i2-2-691ab9ea", why "Code hidden in pixel values is only data; it runs when a program on the machine, here the loader, extracts and launches it."
  1. t "Yes; the hidden code runs as soon as it is shown", ok false, item null, why "A viewer only draws the pixels; nothing in the picture tells it to run the hidden bytes."
  2. t "Yes; the picture carries script like a web page", ok false, item null, why "Carrying script is the SVG form of this vector, because an SVG is XML; this banner is a PNG of pixel data."
  3. t "No; the banner opens a listening port instead", ok false, item "i2-2-0ea4ef17", why "Nothing listens here; the loader reached out and pulled the picture down."
- detail: "pull its next stage out of the picture's pixel data"
- runner: null; edge: null
- explain: "Steganography hides code in an ordinary looking image, but the hidden code is only data: malware already on the machine must extract and run it. An SVG differs, because it is XML that can carry script that runs when it is opened."

#### i2-2-7ed0784b.4 (rev 3; kind scenario, level 1, pick 1, word "", neg false)
- stem: "A network engineer at a department store chain finds that the HVAC controllers the heating vendor services remotely sit on the same flat network as the stores' payment terminals. The vendor's remote login lands on that network."
- ask: "Which change does the vendor card call for here?"
- options:
  0. t "Put the vendor's controllers on a separate segment", ok true, item "i2-2-7ed0784b", why "The card says vendor access must be segmented, so a stolen vendor login reaches the controllers, not the payment terminals."
  1. t "Give the vendor's login a longer password", ok false, item null, why "A longer password does not change what the vendor login reaches once it is used."
  2. t "Replace the factory passwords on the controllers", ok false, item null, why "Factory passwords are a different vector; the vendor's own login still lands beside the payment terminals."
  3. t "Scan the network for open service ports", ok false, item null, why "A scan lists listening services; it does not separate the vendor's equipment from the terminals."
- detail: "sit on the same flat network as the stores' payment terminals"
- runner: null; edge: null
- explain: "The vendor card says vendor access must follow least privilege and be segmented. On a flat network a stolen vendor login reaches everything; a separate segment keeps it to the equipment the vendor services."

#### i2-2-7ed0784b.9 (rev 3; kind scenario, level 2, pick 1, word "NOT", neg true)
- stem: "A compliance analyst at a cinema chain reads the draft access plan for the projector vendor, which services the digital projectors over a remote link. The plan lists four rules."
- ask: "Which rule in the plan does NOT follow the vendor card?"
- options:
  0. t "Assess the vendor's security before access", ok false, item null, why "The card says to assess vendor security before onboarding."
  1. t "Limit the vendor to the projectors", ok false, item null, why "The card asks for vendor access that is limited and segmented to what the vendor maintains."
  2. t "Give the vendor a shared staff account", ok true, item "i2-2-7ed0784b", why "A shared account hides who did what, so vendor use cannot be monitored, and it reaches whatever staff can, which breaks least privilege."
  3. t "Log and review the vendor's sign-ins", ok false, item null, why "The card asks for vendor accounts to be monitored."
- detail: "the draft access plan for the projector vendor"
- runner: null; edge: null
- explain: "Vendor access follows least privilege, is segmented, is assessed before onboarding and is monitored. A shared staff account defeats both least privilege and monitoring."

#### i2-2-95ceb31a.8 (rev 3; kind artifact, level 2, pick 1, word "", neg false)
- stem: "A trust and safety analyst at a camping gear maker pulls these reviews from a retail site. Nobody at the company noticed them until the rating of one tent had fallen for three days."
- artifact: unchanged
- ask: "Which practice from the chapter would have caught this campaign sooner?"
- options:
  0. t "A prepared communications plan", ok false, item null, why "A plan speeds the response once a false claim is known; it does not find the claim."
  1. t "Monitoring for false claims about the brand", ok true, item "i2-2-95ceb31a", why "Watching review sites and social media for false claims would have flagged the matching reviews on the first morning."
  2. t "A correction on a trusted public channel", ok false, item null, why "A correction answers a false claim after someone has found it; the gap here was three days of nobody noticing."
  3. t "Training staff to report phishing emails", ok false, item null, why "The false claims were posted as public reviews; no email reached staff."
- detail: "Nobody at the company noticed them until the rating of one tent had fallen for three days"
- runner: null; edge: null
- explain: "The chapter names monitoring for false claims, a prepared communications plan and a trusted public channel for corrections. Only monitoring finds a campaign early; the plan and the correction act after it is found."

#### i2-2-691ab9ea.3 (rev 2; kind scenario, level 2, pick 1, word "BEST", neg false)
- stem: "An analyst at a moving company has already logged email as the delivery channel for a lure. The attachment, a picture file named 'move_quote.svg', ran JavaScript when opened that sent the browser to a fake sign-in page. Her register asks for the most specific vector of the attachment itself."
- ask: "Which threat vector BEST describes the attachment?"
- options:
  0. t "Instant messaging", ok false, item "i2-2-8b495cdb", why "The channel is already logged as email, and no chat platform was involved."
  1. t "File-based", ok false, partly true, item "i2-2-05a2b6bb", why "An SVG is a file, so file-based is true, but it is the general group; the register asks for the most specific one, and image-based is the case for picture files."
  2. t "Removable device", ok false, item "i2-2-5e6ce1db", why "Nothing arrived on physical media; the attachment came by mail."
  3. t "Image-based", ok true, item "i2-2-691ab9ea", why "The attachment is a picture file, an SVG, that carried script; the image-based vector names exactly that case."
- detail: "Her register asks for the most specific vector of the attachment itself"
- runner: 1; edge: "The register asks for the most specific vector. File-based covers every file, while image-based is the narrower case for picture files such as this SVG."
- explain: "File-based means the payload rides inside a file, and image-based is the special case using pictures. The register wants the most specific vector, and a scripted SVG is a picture file, so image-based fits best."

#### i2-2-95ceb31a.5 (rev 2; kind scenario, level 1, pick 1, word "", neg false)
- stem: "A social media analyst at a frozen dessert maker writes up, day by day, how a false story about the brand grew."
- bullets: "Day 1: fake accounts run by the campaign post the story", "Day 2: bot accounts like and share it", "Day 3: ordinary customers with no link to the campaign repeat it", "Day 4: a news site reports it"
- ask: "Which day is the first on which sharers did not know the story was false?"
- options:
  0. t "The first day", ok false, item null, why "Whoever runs the fake accounts made the story up, so they know it is false: that is disinformation."
  1. t "The second day", ok false, item null, why "The bots are run by the campaign to amplify the story; no unaware person is sharing yet."
  2. t "The third day", ok true, item "i2-2-95ceb31a", why "Ordinary customers with no link to the campaign repeat a story they believe, which is misinformation, a day before the news site."
  3. t "The fourth day", ok false, item null, why "The news site may not know either, but the customers repeated the story a day earlier."
- detail: "ordinary customers with no link to the campaign repeat it"
- runner: null; edge: null
- explain: "A disinformation campaign is seeded by fake accounts and amplified by bots, all run by people who know the story is false. Once real people with no link to it repeat the story, they spread misinformation: the difference is intent."

#### i2-2-27f7e27b.9 (rev 2; kind scenario, level 1, pick 1, word "", neg false)
- stem: "A security engineer at a law firm learns that drive-by code is reaching staff through ads on a trade news site they must keep reading. She wants a control that keeps those banners from running in staff browsers while the site stays open to them."
- ask: "Which control from the drive-by card fits this need?"
- options:
  0. t "Removing USB storage from staff laptops", ok false, item null, why "Removable media is a different vector; the code arrives in ads on a web page."
  1. t "Scanning email attachments for macros", ok false, item null, why "No file or email is involved; the page delivers the code as staff read it."
  2. t "Script and ad blocking in the browser", ok true, item "i2-2-27f7e27b", why "The card lists script and ad blocking, which stops the malicious banners from loading while the site itself stays readable."
  3. t "Blocking the news site at the proxy", ok false, item null, why "The stem says staff must keep reading the site, so blocking it does not meet the need."
- detail: "keeps those banners from running in staff browsers while the site stays open to them"
- runner: null; edge: null
- explain: "Drive-by code often arrives through malicious ads on real sites. Script and ad blocking stops that code from loading; patching and sandboxing limit the damage if it does load."

#### i2-2-7ed0784b.2 (rev 3; kind scenario, level 1, pick 1, word "", neg false)
- stem: "A security analyst at a hospital finds that attackers used login details stolen from a vending machine company's service account to reach the hospital's internal network. The vending company refills and repairs the hospital's machines and does not manage its IT."
- ask: "Which supply chain path does this show?"
- options:
  0. t "Default credentials", ok false, item "i2-2-d05d1d80", why "The login was stolen from the vendor, not a factory password left unchanged."
  1. t "Managed service provider", ok false, item "i2-2-de32c64f", why "The stem says the vending company does not manage the hospital's IT."
  2. t "Open service ports", ok false, item "i2-2-0ea4ef17", why "The way in was a stolen service login, not a listening service reached without one."
  3. t "Vendor", ok true, item "i2-2-7ed0784b", why "A third party that provides a service and holds network access is a vendor, and its stolen login was the way in."
- detail: "The vending company refills and repairs the hospital's machines and does not manage its IT"
- runner: null; edge: null
- explain: "Credentials given to a service vendor became the attacker's way in. The vendor runs no IT for the hospital, so the path is a vendor, not an MSP."

For 7ed0784b.2 only option 2 changes (above); stem, ask, other options, detail and explain stay as they are.

## Not verified
- The rewrites have not been blind solved; option lengths were checked by the build (no C11 tell).
- No outside source was opened this session; every fact in the new text rests on the r17 chapter and the cards.
- Same-decision checks covered all of 2-2.json and the picture questions of 1-1 to 2-1; other banks were not re-scanned.

## After round 2
Two changes after the blind solves of round 2 (2026-11-25). Not stamped, not committed.

#### i2-2-7ed0784b.2 (rev 3)
- options[2] was "Supplier" (i2-2-65e2fa17). A blind solver chose it: a company that sells and repairs machines is a
  supplier in common usage, so the option was defensible. Now t "Open service ports", ok false, item "i2-2-0ea4ef17",
  why "The way in was a stolen service login, not a listening service reached without one." (job B item 5).
- The vendor key's why and the explain name no supplier and still read right; nothing else changed.

#### i2-2-691ab9ea.3 (rev 2, replaced; kind scenario, level 2, pick 1, word "", neg false)
- Why: four blind solvers kept finding "File-based" as defensible as "Image-based" for a scripted SVG attachment,
  even after a rewrite asking for the most specific vector. The question no longer asks which vector an image belongs
  to. It now tests a decision no other question of the card tests (.0 to .9: definition, why SVG carries script, an
  alert, steganography for delivery and theft, the log sign, the filter change, the filter risk, the two forms): how
  SVG smuggling gets a payload past a gateway that blocks it, by assembling it in the browser (chapter, "How each
  works" 1: "assembles and downloads a payload").
- stem: "A security analyst at a bicycle courier firm traces a ZIP archive that appeared in a laptop's Downloads folder seconds after its user opened a mailed 'route_map.svg' in a browser. The user opened nothing else and plugged in no drive, and the mail gateway, which blocks archives, logged only the SVG in that message."
- ask: "Which of the following explains how the archive reached the laptop?"
- options:
  0. t "A macro in a mailed document downloaded it", ok false, item "i2-2-05a2b6bb", why "The user opened nothing else, so no document ran a macro."
  1. t "Script inside the picture built and saved it", ok true, item "i2-2-691ab9ea", why "An SVG is XML that can carry script; opened in a browser, that script can assemble a file and save it, so the archive never passed the gateway."
  2. t "Someone copied it from a flash drive", ok false, item "i2-2-5e6ce1db", why "The stem says the user plugged in no drive."
  3. t "It was attached to the message beside the picture", ok false, item null, why "The gateway blocks archives and logged only the SVG in that message."
- detail: "seconds after its user opened a mailed 'route_map.svg' in a browser"
- runner: null; edge: null (no option is partly true: each wrong one fails a stated detail)
- explain: "An SVG is XML that can carry script, and opened in a browser that script can assemble a file and save it to disk. The archive never crossed the gateway as an attachment, so the block on archives never saw it."
- source: keyPoints, "Image-based threat vector (SVG smuggling and steganography)".
- Key at index 1 (the card's other keys sit at 0 twice, 1 once, 2 three times, 3 three times; the old .3 key was at
  3), so the spread is now 2/2/3/3. The key is not the longest option (option 3 is).
- Build: `build-bank.mjs --preview --allow-short` says "no problems"; C10 warns only on wrong options ("mailed",
  "drive", "message"), which are the details each fails on, by design.

### Not verified
- Neither change has been blind solved yet.
