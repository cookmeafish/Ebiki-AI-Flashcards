# Question bank 2.2, round 4: passes 1, 3 and 4 on the late-applied and fixed questions

Reviewer: an agent that did not write or earlier review these questions. Date: 2026-11-25. No question, stamp or bank
file was edited; bank-stamp.mjs was not run.
Related: [round 2](bank-2-2-round2.md), [round 3](bank-2-2-round3.md), [pass 4](bank-2-2-pass4.md),
[review A](bank-2-2-review-a.md), [review B](bank-2-2-review-b.md), [plan](../plans/2026-11-16-exam-format-questions.md).

## Scope
- Passes 1, 3 and 4: i2-2-691ab9ea.4, 691ab9ea.7, d05d1d80.3, d05d1d80.7, de32c64f.2, 7ed0784b.4, 7ed0784b.9,
  65e2fa17.6, 95ceb31a.5, 95ceb31a.8, 04f1fe75.8, 27f7e27b.9.
- Pass 4 only: i2-2-691ab9ea.3.
- The CURRENT bank text was read (not the logs' quotes). Same-decision and near-scene checks ran against every
  question in `bank/2-2.json` (stem, bullets, artifact, ask, every option), plus a scan of 1-2, 1-3, 1-4 for the
  replacement idea below.

## Hashes
`questionHash(shapeExamQuestion(q).q)` (first 16 hex) at start and at end: identical for all 13, so nothing changed
while this review ran.

| id | hash |
|---|---|
| 691ab9ea.4 | 69b84ddf39ae3331 |
| 691ab9ea.7 | b0562b5f9c40ea6e |
| d05d1d80.3 | aac882908338304b |
| d05d1d80.7 | d4cc24addbe1c8f1 |
| de32c64f.2 | 74d5adc2d64435d8 |
| 7ed0784b.4 | 2560145cef077887 |
| 7ed0784b.9 | 3b33992680a48b79 |
| 65e2fa17.6 | 8bfe757b0a555e19 |
| 95ceb31a.5 | e59f6ce9a4b040d0 |
| 95ceb31a.8 | 4f06adbd00f6cf99 |
| 04f1fe75.8 | f62af5b9dab52fcf |
| 27f7e27b.9 | 41c1e2d5d9bb9e1a |
| 691ab9ea.3 | 940e5f85c159e681 |

## Sources read this session
- W3C SVG 2, Scripting and Interactivity (https://www.w3.org/TR/SVG2/interact.html): script element, event attributes
  as ECMAScript. W3C SVG 2 Conformance, processing modes (https://www.w3.org/TR/SVG2/conform.html): only dynamic
  interactive mode runs script; an SVG referenced as an image uses secure animated or secure static mode, no script.
- MITRE ATT&CK T1027.003 Steganography: every listed case has a loader or script extract and run the hidden payload;
  no case of viewing an image running it; "cannot be easily mitigated with preventive controls".
- MITRE ATT&CK T1027.006 HTML Smuggling: Blobs, msSaveBlob, download attribute; content filters may miss smuggled files.
- MITRE ATT&CK T1027.017 SVG Smuggling: SVG content that "Assembles malicious payloads", "Downloads malicious
  payloads", redirects, shows fake login forms; M1048 sandboxes "mitigate some of the impact", "sandbox escapes may
  still exist".
- MITRE ATT&CK T1189 Drive-by Compromise: malvertising; M1021 "Adblockers can help prevent malicious code served
  through ads from executing", "Script blocking extensions can also help"; M1048; M1051 updates "can help prevent the
  exploit phase".
- CISA AA22-131A: least privilege, MSP accounts limited to managed resources, trust-relationship networks segregated,
  "sharing accounts is not recommended", MSP accounts monitored and audited, MFA.
- CSRC glossary "supplier": SP 800-160v1r1 and SP 800-53r5 (supply of a product OR service); NIST CSF 1.1 "Product
  and service providers used for an organization's internal purposes (e.g., IT infrastructure)".
- CISA Product Security Bad Practices: no default passwords, instance-unique passwords, forced creation at setup,
  "updates that transition existing deployments from default passwords".
- CISA CSAC June 2022 MDM recommendations (PDF, text extracted): misinformation "false, but not necessarily
  intentionally so"; disinformation "purposefully seeded and/or spread"; malinformation "based on fact, but used out of
  context".
- CISA "Avoiding Social Engineering and Phishing Attacks": verify identity directly with the company; do not use
  contact details the requester provides.
- Cards (r12 and the shipped package) for 691ab9ea, d05d1d80, de32c64f, 7ed0784b, 65e2fa17, 95ceb31a, 04f1fe75,
  27f7e27b; d2a.md 2.2 sections Image-based, Drive-by, Default credentials, Supply chain, Misinformation, Impersonation.
- Failed: cisa.gov election security topic page (no definitions).

## Totals
| Pass | Judged | PASS | FAIL |
|---|---|---|---|
| p1 | 12 | 10 | 2 (de32c64f.2, 27f7e27b.9) |
| p3 | 12 | 8 | 4 (d05d1d80.3, de32c64f.2, 65e2fa17.6, 95ceb31a.5) |
| p4 | 13 | 11 | 2 (de32c64f.2, 27f7e27b.9) |

CONTESTED: 1 (de32c64f.2, the Supplier option). Pattern: the NIST "supplier" scope again (the same issue that removed
Supplier from 7ed0784b.2 was left in de32c64f.2), an absolute about a control MITRE hedges, and two same-decision
pairs no earlier round compared.

## Per question
| id | p1 | p3 | p4 | problem | fix |
|---|---|---|---|---|---|
| 691ab9ea.4 | PASS | PASS | PASS | MITRE T1027.003: every case has a program extract and run the payload. W3C: SVG script runs only as a document, so "when it is opened in a browser" is right. Decision differs from .3, .5. | none |
| 691ab9ea.7 | PASS | PASS | PASS | Key why "much of" and explain "narrow" match T1027.017 M1048 (some impact, escapes exist). .8 asks the risk, .7 the change. | none |
| d05d1d80.3 | PASS | FAIL | PASS | Same decision in a near scene as d05d1d80.6 (install checklist for new sensors with a factory password; key "Change every factory password at setup", firmware patch as the distractor) and d05d1d80.8 (BEST action: change each camera's default login, firmware as distractor). Three questions on one card key "change the factory password, not firmware". Facts true (CISA bad practices; d2a.md "usually"). | Replace with the built-in account decision no 2.2 question tests (see Exact fix). |
| d05d1d80.7 | PASS | PASS | PASS | Option A "usually" matches CISA (updates can move deployments off defaults). Applies .1's fact to a claim; different decision. | none |
| de32c64f.2 | FAIL | FAIL | FAIL | CONTESTED. Option "Supplier": NIST CSF 1.1 (CSRC glossary) defines suppliers as "product and service providers ... (e.g., IT infrastructure)" and SP 800-53r5 as supply of a product or service, so an IT support firm is a supplier; the option fairly describes the scene. The why's "In the course's three paths" does not settle it, because the ask says only "supply chain path". Same reason 7ed0784b.2 lost its Supplier option. | Replace option "Supplier" (see Exact fix). |
| 7ed0784b.4 | PASS | PASS | PASS | Key covers controllers and login (round 3 fix in). AA22-131A: trust networks segregated. Segmentation keyed nowhere else. | none |
| 7ed0784b.9 | PASS | PASS | PASS | AA22-131A: shared accounts "not recommended", monitoring, least privilege. Optional: key why "cannot be monitored" could read "cannot be told apart from staff use"; no source contradicts it. | none required |
| 65e2fa17.6 | PASS | FAIL | PASS | Mirror of de32c64f.5: both have two third parties, one remote IT firm and one hardware seller, and ask to split MSP from supplier (de32c64f.5 asks the IT firm, this one the hardware). Same decision, near scene. Facts true. | Replace (see Exact fix). |
| 95ceb31a.5 | PASS | FAIL | PASS | Bullet "Day 2: bot accounts like and share it" never says the bots are the campaign's; the why "The bots are run by the campaign" reads past the stem, and a careful solver can take day 2 as the first unaware sharing. Definitions match CISA CSAC. | Bullet 2: "Day 2: the campaign's bot accounts like and share it". Nothing else changes. |
| 95ceb31a.8 | PASS | PASS | PASS | "could have flagged" hedged; only monitoring finds a claim (d2a.md). Distinct from .2 and .7. | none |
| 04f1fe75.8 | PASS | PASS | PASS | "most likely" matches d2a.md "much harder"; CISA: verify directly. Different decision from .3 (what to do) and .7 (control). | none |
| 27f7e27b.9 | FAIL | PASS | FAIL | Key why "which stops the malicious banners from loading" and explain "Script and ad blocking stops that code from loading" are certain; MITRE T1189 M1021 says ad and script blockers "can help prevent", and d2a.md says they "reduce" drive-bys. Decision is new (.3 patch, .6 sandbox). | Key why and explain below. |
| 691ab9ea.3 | n/a | n/a | PASS | T1027.017 "Assembles malicious payloads"; T1027.006 smuggled files miss filters; W3C script runs when opened as a document. Note: the key says "built"; T1027.017 also lists downloading, which the stem does not rule out, but no option offers it, so one answer stands. | none |

## Exact fix
#### i2-2-de32c64f.2 (rev 4; only option 0 changes)
- options[0]: t "Removable device", ok false, item "i2-2-5e6ce1db", why "Nothing was carried in on media; the script came through the support firm's remote tool at every office on the same night."
- Rest unchanged. Note (out of scope, same issue): de32c64f.5 still offers "Supplier" beside a firm that "watches and patches the chain's servers", which NIST also calls a supplier; the next round should judge it.

#### i2-2-27f7e27b.9 (rev 3; only these fields change)
- options[2].why: "The card lists script and ad blocking, which can keep the malicious banners from loading while the site itself stays readable."
- explain: "Drive-by code often arrives through malicious ads on real sites. Script and ad blocking can keep that code from loading; patching and sandboxing help if it still loads."

#### i2-2-95ceb31a.5 (rev 3; only bullet 2 changes)
- bullets[1]: "Day 2: the campaign's bot accounts like and share it"

#### i2-2-d05d1d80.3 (rev 4, replaced; kind scenario, level 2, pick 1, word "", neg false)
Decision: a built-in account with a known name and a shipped blank password is the default credentials vector
(d2a.md Default credentials, first paragraph: "such as a Windows Guest account switched on with its default blank
password"). No question in 1-1 to 2-2 tests it (scanned for Guest).
- stem: "A network technician at a dental clinic audits the accounts on the clinic's new file server before it goes live."
- bullets: "Guest: built in, switched on, blank password as shipped", "frontdesk: password expired yesterday", "backup_svc: long unique password set by IT", "clinicadmin: renamed from Administrator, MFA on"
- ask: "Which account belongs under the default credentials vector?"
- options:
  0. t "Guest", ok true, item "i2-2-d05d1d80", why "Guest is a well known built-in account, and here it is switched on with its shipped blank password, which anyone can try."
  1. t "frontdesk", ok false, item null, why "An expired password forces a change at the next sign-in; it is not a published factory login."
  2. t "backup_svc", ok false, item null, why "A long password the clinic set itself is not a published default."
  3. t "clinicadmin", ok false, item null, why "Its name was changed from the default and MFA was added, so nothing about it is as shipped."
- detail: "Guest: built in, switched on, blank password as shipped"
- runner: null; edge: null
- explain: "Default credentials include built-in accounts whose names are well known and whose shipped password is blank or fixed. A Guest account switched on with its blank password is one, so turn it off or set a password before the server goes live."
- source: card "definition", chapter "Default credentials as a threat vector (factory passwords)".

#### i2-2-65e2fa17.6 (rev 4, replaced; kind scenario, level 2, pick 1, word "", neg false)
Decision: what to do with a batch already known to be tampered (keep it out of service, replace it from an authorized
source). .2 is verifying on arrival when nothing is suspected, .3 the buying rule, .9 a reply to "patches suffice".
- stem: "A risk officer at an agricultural cooperative learns that a delivered batch of soil sensors carries altered chips. The sensors are still boxed, and the field team wants them installed this week."
- ask: "Which action should the risk officer take for this batch?"
- options:
  0. t "Keep them out of use and get clean units", ok true, item "i2-2-65e2fa17", why "A tampered chip carries its weakness from the start, so the batch stays out of service and is replaced with verified units from an authorized source."
  1. t "Install them and update their firmware", ok false, item null, why "An update changes the software; it cannot remove an altered chip."
  2. t "Change the sensors' factory passwords first", ok false, item null, why "A new password does not fix tampered hardware; the altered chips stay in place."
  3. t "Install them and watch their traffic", ok false, item null, why "Watching might spot misuse later, but the tampered hardware would already be inside."
- detail: "a delivered batch of soil sensors carries altered chips"
- runner: null; edge: null
- explain: "Tampered hardware arrives already weakened, and no software update or password change removes an altered chip. The batch stays out of service and is replaced with verified parts from trusted, authorized sources."
- source: card "keyPoints", chapter "Supply chain as a threat vector: managed service providers (MSPs), vendors and suppliers".

## Not verified
- The four fixes were not run through `checkQuestion`/`checkSet` or the build preview; the writer runs them. The two
  replacements need every pass (1, 2, 2b, 3, 4) and a blind solve before stamping.
- No outside source for "built-in accounts count as default credentials" beyond d2a.md was read.
- de32c64f.5 (out of scope) carries the same contested Supplier option; not judged here.
