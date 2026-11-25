# Bank 2.2: recheck A of the 13 reworked giveaway questions (passes 1, 3, 4)

Date: 2026-11-25. Reviewer: recheck agent A, which did not write or rework these questions. File:
`dev/careers/sources/security-plus-sy0-701/bank/2-2.json`. Related: [oversight fixes](bank-2-2-oversight-fixes.md),
[giveaway asks](2026-11-25-giveaway-asks.md), [fact check A](2026-11-25-oversight-2-2-factcheck-A.md),
[B](2026-11-25-oversight-2-2-factcheck-B.md), [C](2026-11-25-oversight-2-2-factcheck-C.md),
[1.3 pass 4 method](bank-1-3-pass4.md).

No question and no stamp was edited; the stamp script was not run.

## Hash check
`questionHash(shapeExamQuestion(q).q)` (dev/careers/bankBuild.mjs, src/features/legends/exam/examQuestion.js), first
16 hex characters, taken at start and end: identical for all 13.

| id | rev | hash |
|---|---|---|
| i2-2-3508513c.1 | 2 | 9ca4696c88ccdf48 |
| i2-2-5e68d194.7 | 2 | 5b6b04892fd6dc90 |
| i2-2-de32c64f.3 | 3 | 2f3b3bc29c9641cb |
| i2-2-7ed0784b.3 | 2 | a73adf43712b19cc |
| i2-2-7ed0784b.5 | 2 | 10b8f60962b85c98 |
| i2-2-65e2fa17.2 | 3 | 1864ee9156dcf06c |
| i2-2-65e2fa17.3 | 2 | d9337cbf88e398f0 |
| i2-2-65e2fa17.7 | 2 | 226313d77daee35a |
| i2-2-ae80dcbc.8 | 2 | 776b5db7fc3e688d |
| i2-2-127e20b6.5 | 2 | f8351962bbf99f48 |
| i2-2-3508513c.7 | 2 | 96434ef836fcd7ea |
| i2-2-27f7e27b.5 | 2 | a8d2fba67ccf3676 |
| i2-2-27f7e27b.6 | 3 | 738a09b71ad5da69 |

## Sources read this session
- CISA AA22-131A (MSP customers): MFA on all MSP accounts, "enable effective monitoring and logging", audit MSP
  account use, least privilege, contract notice of incidents, understand the MSP's supply chain risk.
- NIST SP 800-161r1 upd1 (PDF, text extracted): supplier management "purchasing from qualified original equipment
  manufacturers (OEMs) or their authorized distributors and resellers"; SR-10 "Products or components should be
  inspected prior to use", evidence of tampering; SR-11 anti-counterfeit policy, authorized suppliers; the text lists
  "suppliers, developers, system integrators, external system service providers" side by side.
- MITRE ATT&CK T1189: delivery via compromised legitimate site, malicious ads through legitimate ad providers, modified
  scripts; mitigations Application Isolation and Sandboxing, Exploit Protection, Restrict Web-Based Content, Update
  Software, User Training; "The user may be required to assist in this process by enabling scripting...".
- MITRE ATT&CK T1583.001: typosquatting aids Drive-by Compromise; M1056 "intentionally register similar domains";
  detection: monitor for domains with a similar structure.
- FBI IC3 PSA241203: AI-generated audio impersonates relations and account holders; hang up and call the number
  directly.
- CISA "Recognize and report phishing": phishing by phone call; do not call a number in the message; get contact
  details from the verified website.
- Wikipedia Typosquatting ("also called URL hijacking"), Wikipedia Domain hijacking ("changing the registration of a
  domain name without the permission of its original registrant") (secondary).
- Failed: FCC spoofing guide (403), ICANN hijacking page (redirect to archive, not followed), ICANN SAC-007 (404).
- Course cards for the 8 items (public/careers/security-plus-sy0-701.json) and every 2.2 bank question on the same 8
  cards (scene and decision overlap scan).

## Totals
- 13 checked. p1: 13 PASS, 0 FAIL. p3: 3 PASS, 10 FAIL. p4: 10 PASS, 3 FAIL. PASS on all three: 3 (corrected from 4 PASS, 9 FAIL and 4: the table has 3 p3 PASS).
- Pattern: the asks no longer name a card, but in 8 questions the wrong options are not from the key's family in a way
  that matters: they are obvious bad practices ("one shared account", "any reseller", "lowest bid"), absolutes
  ("every", "only", "proves") or options the stem's own words rule out ("no patch yet", "once it is live"), so a reader
  who knows nothing picks the keys by common sense or test-wiseness. One key (3508513c.7, DNS filtering) does not reach
  the victims the stem names. One near decision: 65e2fa17.7 repeats the decisions of .2 and .3.
- Rule (3), the supplier/vendor/MSP boundary: no answer turns on it in any of the 13 (NIST 800-161r1 lists the
  provider kinds side by side; each key rests on a stated gap, not on which kind of provider it is).

## Questions

| id | p1 | p3 | p4 | problem | exact fix |
|---|---|---|---|---|---|
| i2-2-3508513c.1 | PASS | PASS | PASS | Two "hijacking" options leave a non-knower at 50/50, not a giveaway. URL hijacking (Wikipedia), domain hijacking is registration takeover (Wikipedia). | none |
| i2-2-5e68d194.7 | PASS | FAIL | PASS | Keys are named controls; wrong options are bad practices ("Broad access so support is faster" restates the gap), so common sense picks the keys (form tell). | Replace the three wrong options: "A breach notice clause in each contract" (why: "A notice clause covers what a provider reports after an incident; it checks nothing before signing and leaves the full rights in place."); "Multifactor authentication on provider logins" (why: "MFA protects how a provider signs in; the full administrator rights stay and no one checks its security before signing."); "Monitoring of provider sessions" (why: "Monitoring records what providers do; it neither removes the full administrator rights nor checks a provider before signing."). Keys unchanged. |
| i2-2-de32c64f.3 | PASS | PASS | PASS | Wrong options are real MSP controls (CISA AA22-131A) each ruled out by a stated stem fact; key matches CISA monitoring and logging. | none |
| i2-2-7ed0784b.3 | PASS | FAIL | PASS | Two wrong options say they happen after connection ("once it is live", "at renewal"), the third is a bad practice, and the key says "first": the ask's timing alone picks it. Stem gives no gap, so other pre-connection steps would also be fair once distractors are fixed. | Stem: "A school district's new bus routing vendor will receive a login to student address data next month. The district's IT lead does not yet know how well the vendor protects the data it holds." Ask: "Which step addresses her concern before the vendor is connected?" Key text: "Assess the vendor's security" (why unchanged). Wrong: "Set the vendor's login to expire when the contract ends" (why: "An end date limits how long the login works; it shows nothing about how the vendor protects the data."); "Require multifactor authentication on the vendor's login" (why: "MFA protects the login; it says nothing about the vendor's own security."); "Limit the login to the address fields the routes need" (why: "Least privilege narrows what the vendor sees; it does not show how well the vendor protects what it receives."). detail: "does not yet know how well the vendor protects the data". |
| i2-2-7ed0784b.5 | PASS | FAIL | PASS | Same tell as 5e68d194.7: wrong options are anti-patterns (shared account, standing access to everything, unlogged approvals). | Replace the three wrong options: "Assessing each vendor before onboarding" (why: "An assessment comes before access; it neither limits a vendor to its equipment nor records what it does."); "A breach notice clause in each contract" (why: "A notice clause covers incident reports; it limits no access and records no action."); "Encrypted remote connections for vendors" (why: "Encryption protects the traffic; it neither limits what a vendor reaches nor records its actions."). Keys unchanged. |
| i2-2-65e2fa17.2 | PASS | PASS | PASS | Wrong options are hardware steps, each failing "altered in transit" or "before installing". SR-10: inspect prior to use. | none |
| i2-2-65e2fa17.3 | PASS | FAIL | PASS | Wrong options carry "any seller", "any reseller", "lowest bid": only the key sounds safe. | Replace the three wrong options: "Require a two-year warranty on each monitor" (why: "A warranty covers repairs; it does not show a part is genuine."); "Buy only the newest model" (why: "A new model can still be counterfeited; the source decides that risk."); "Standardize on one model across the hospital" (why: "One model eases support; it does not keep counterfeit parts out."). Key unchanged. |
| i2-2-65e2fa17.7 | PASS | FAIL | PASS | Near scene and same decision as .3 (purchasing role, counterfeit goal, buy from authorized sources) and its second key is .2's decision; "Choose the cheapest reseller" is also a giveaway option. | Turn it into a NOT question: neg true, word "NOT", pick 1. Ask: "Which item in the draft policy does NOT help keep counterfeit or tampered parts out?" Options: "Buy from the maker or its authorized distributors" (why: "NIST SP 800-161 names authorized sources against counterfeits."); "Inspect parts for tampering before use" (why: "Inspection before use can find tampering."); "Confirm serial numbers with the maker on receipt" (why: "Checking with the maker tests a part's authenticity."); key "Patch firmware after the parts are installed" (why: "Patching fixes known flaws after the part is in use; it neither keeps a counterfeit out nor reveals tampering."). explain: "Authorized sources and checks on receipt keep counterfeit or tampered parts out; a patch comes after a part is installed and does not check whether it is genuine." detail: "keep counterfeit or tampered parts out". |
| i2-2-ae80dcbc.8 | PASS | FAIL | PASS | Wrong options are absolutes ("every", "only", "proves") and the keys are the only hedge-free true lines: test-wiseness picks them. | Ask: "Which points explain why voice lures are hard to spot? (Select TWO)". Replace the wrong options with voice warning signs: "A caller asks you to read back a one-time code" (why: "This is a warning sign training teaches staff to notice; it helps spot a lure."); "A caller will not let you call back on a known number" (why: "Refusing a callback is a warning sign; it helps staff spot the lure."); "A voicemail asks you to call the number it gives" (why: "A number supplied by the message is a known warning sign; CISA advises not to call it."). Keys unchanged. |
| i2-2-127e20b6.5 | PASS | FAIL | PASS | Keys are one or two words ("Patching", "Web filtering"), every wrong option is a long phrase: a form tell. | Key texts: "Keeping browsers and plugins patched" (why: "The card lists patching, so browsers and plugins lack the known flaws the planted code needs.") and "Filtering web traffic for malicious content" (why: "The card lists web filtering, which can block the planted code or the server it calls."). Wrong options unchanged. |
| i2-2-3508513c.7 | PASS | FAIL | PASS | The victims are customers, so DNS filtering on the grocer's side cannot protect them: the key does not fit the stem. Also the keys are the only options naming misspellings or lookalikes. | Stem: "A security manager at an online grocer learns that attackers keep registering misspelled versions of the grocer's staff portal domain to catch employees who mistype it." Keys: "Filtering lookalike domains on the grocer's DNS" (why unchanged) and "Registering common misspellings of the portal domain" (why unchanged). Keep "Locking the grocer's domain at the registrar". Replace "Renewing the site's certificate" with "Adding the misspelled names to the portal's certificate" (why: "A certificate can name only domains the grocer controls; the attackers own these."); replace "Moving the site to a new host" with "Signing the portal domain's DNS records (DNSSEC)" (why: "DNSSEC protects the grocer's own records from forgery; the lookalikes are separate domains."). detail: "registering misspelled versions of the grocer's staff portal domain". |
| i2-2-27f7e27b.5 | PASS | FAIL | FAIL | p3: the stem says "trusted, everyday websites" and only the two keys mention real or legitimate sites. p4: wrong why "simply loading the page runs the code" is an absolute MITRE T1189 contradicts (the user may need to enable scripting; some need a second visit). | Replace "Email links to fake sites" with "A download button on a real site that staff click and run" (why: "Running a file the visitor chose is not a drive-by; a drive-by needs no file opened."). Replace "Files the visitor chooses to open" with "A pop-up on a real site asking staff to call support" (why: "A support pop-up lures a phone call; it installs no code by itself."). Keep "Lookalike domains reached by typos". |
| i2-2-27f7e27b.6 | PASS | FAIL | FAIL | p3: two wrong options are ruled out by the stem's own words ("no patch yet"), leaving the key by elimination; the key is a term, the rest sentences. p4: why "loading the page is enough" is contradicted by MITRE T1189 (user may need to assist). | Key text: "Running the browser in a sandbox or isolated session" (why unchanged). Wrong options: "Forcing HTTPS-only browsing" (why: "Compromised and ad-serving sites use HTTPS too; encryption does not stop page code exploiting the flaw."); "Clearing the browser cache every day" (why: "Clearing the cache removes stored files later; it does not stop the exploit when the page loads."); "Turning on the browser's password manager" (why: "A password manager protects saved logins; it does not limit what exploit code can reach."). Keep script and ad blocking out of the options (27f7e27b.9 uses it). |

## Near scenes and decisions in 2.2 (rule 5)
- 65e2fa17.7 vs .3 and .2: FAIL, fixed above by the NOT form.
- 5e68d194.7 and 7ed0784b.5 share the least privilege key but answer different stated gaps (no pre-check plus full
  rights vs per-vendor limit plus traceability): accepted, as are 7ed0784b.3 vs 5e68d194.7 (different scenes).
- 127e20b6.5 vs 127e20b6.2 (both a trade association site): .2 names the attack, .5 picks defenses; accepted.
- No other overlap found in a pattern scan over all 2.2 stems and asks.

## Not verified
- Domain hijacking and URL hijacking rest on Wikipedia only (ICANN pages failed to load).
- The fix wording above has not been run through the preview build or C24; the writer should run both.
