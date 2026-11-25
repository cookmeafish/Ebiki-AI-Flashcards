# Bank 2.2: fixes for the 21 oversight holds and 5 C24 giveaways (2026-11-25)

Sources: [fact check A](2026-11-25-oversight-2-2-factcheck-A.md), [B](2026-11-25-oversight-2-2-factcheck-B.md),
[C](2026-11-25-oversight-2-2-factcheck-C.md), [giveaway asks](2026-11-25-giveaway-asks.md). Each changed question's
`rev` went up by 1. Stamps untouched. Preview build: no problems, no C24 on any id below.

## Giveaways (oversight)
- i2-2-3508513c.1 | ask hinted "tied to web addresses" | qualifier dropped from the ask (report C text).
- i2-2-5e68d194.7 | ask named the supply chain card, wrong options from other vectors | stem now states two gaps (no security check before signing, full administrator rights); ask "Which controls close these gaps?"; wrong options are third party practices (broad access, one shared account, approval by provider size). Keys B, D.
- i2-2-de32c64f.3 | stem named the MSP card | "She wants to close that gap"; wrong options are the MSP controls the stem already covers (more MFA, narrower access) and a breach notice clause. Key moved A to D.
- i2-2-7ed0784b.3 | ask named the card | ask "Which step should come before the vendor is connected?"; wrong options are vendor access steps that are wrong or come after (watch logins once live, shared staff account, review at renewal). Key moved C to B.
- i2-2-7ed0784b.5 | ask named the vendor card | stem adds "each vendor limited to its own equipment and every vendor action traceable"; wrong options: one shared account, standing access to the whole network, unlogged phone approvals. Keys B, E.
- i2-2-65e2fa17.2 | stem named the supplier card | stem now says the manager worries a part could be altered in transit; wrong options: change factory passwords, install then update firmware, accept because the distributor is authorized. Key moved D to C.
- i2-2-65e2fa17.3 | ask named the supplier card | ask "Which purchasing rule addresses this risk?"; wrong options are purchasing rules (lowest bid, marketplace reviews, bulk from any reseller). Key moved B to A.
- i2-2-65e2fa17.7 | ask named the supplier card | stem adds the goal (keep counterfeit or tampered parts out); ask "Which controls should the policy include?"; wrong options: patch once installed, cheapest reseller, power on test. Keys B, D.

## Giveaways (C24, added by the coordinator)
- i2-2-ae80dcbc.8 | ask named the vishing card | ask "Which points belong in the module?"; wrong options are false beliefs about voice lures (carriers block spoofing, live calls only, calling back the given number proves it). Keys B, D.
- i2-2-127e20b6.5 | ask named the watering hole card | stem says code planted on the REAL site; ask "Which defenses should she put in place?"; wrong options: phishing training, registering misspellings, checking the certificate. Keys B, E.
- i2-2-3508513c.7 | ask named the typosquatting card | ask "Which defenses fit this problem?"; wrong options are domain and site measures that miss lookalikes (registrar lock, certificate renewal, new host). Keys B, D.
- i2-2-27f7e27b.5 | ask named the drive-by card | ask "Which delivery routes should the trainer describe?"; wrong options are web routes that leave trusted sites or need a file (typo domains, email links to fake sites, files the visitor opens). Keys B, D.
- i2-2-27f7e27b.6 | ask named the drive-by card | ask "Which control still helps until a patch ships?"; wrong options: apply the patch, attachment training, wait for the next update. Key stays D.

## Contested and imprecise
- i2-2-8b495cdb.8 | smishing "reserved for" SMS | ask scoped to "Security+ usage"; key why, one wrong why and the explain say "In Security+ usage"; explain notes other sources count messaging apps.
- i2-2-3daafe07.9 | guest VLAN / MAB fallback | stem adds "The switch has no guest VLAN or other fallback configured"; the two why lines and the explain say so.
- i2-2-d05d1d80.4 | "cannot be replaced" too absolute (CWE-798) | key now "Only a vendor patch can remove it"; why and explain: the owner cannot change it, only a vendor firmware fix removes it.
- i2-2-a91a6faa.6 | drive-by "no lure sent" | drive-by why uses report A text; explain: these work through a site the victim visits, even when a message pointed the way.
- i2-2-8b31aa6a.6 | objective 4.4 reference | checked against outline.md: 4.4 Tools lists "Agents/agentless" and "Vulnerability scanners" as separate items; explain now says 4.4 lists agent and agentless monitoring tools as their own item, apart from vulnerability scanners.
- i2-2-c4741f77.2 | "top three routes" undated | dated to "a large 2025 breach study" (singular) in stem, ask, detail, whys and explain; explain adds that the order shifts from year to year.
- i2-2-9587385b.2 | BEC rejected as "no payment" | stem says the email is from an outside address (payment sentence dropped); BEC why uses report C text.
- i2-2-95ceb31a.3 | "BEC is payment fraud" | BEC why: fraud request, usually for money or sensitive data, from a business mailbox.
- i2-2-ae80dcbc.5 | callback vishing name | explain adds "more often called callback phishing or telephone-oriented attack delivery (TOAD)". Key kept, as the ask asks for the chapter's name.
- i2-2-ae80dcbc.9 | "came from the real system" not in stem | smishing why: the code was most likely triggered by the attacker; the lure is the call.
- i2-2-95ceb31a.6 | false and deliberate not stated | stem adds "The claim is false, and the accounts were created last week to push it"; key why rests on that.
- i2-2-fb0ca70e.9 | "within hours" | why and explain: contact the bank at once, recovery most likely when reported within 72 hours.
- i2-2-7c218a79.3 | "never touched" | explain: "In this case the real brand's own systems are not touched."

## Recheck A ([recheck A](bank-2-2-oversight-recheck-a.md): wrong options were bad practices, absolutes or ruled out by the stem)
- i2-2-5e68d194.7 | wrong options were bad practices | three wrong options replaced as written (notice clause, MFA, session monitoring). Keys moved to A, C.
- i2-2-7ed0784b.3 | the ask's timing picked the key | stem, ask, detail and wrong options as written; key text "Assess the vendor's own security controls" (review: "Assess the vendor's security"; lengthened so the key is not far the shortest beside 53 to 56 character options). Key moved to C.
- i2-2-7ed0784b.5 | wrong options were anti-patterns | the three replacements reworded to the keys' "X of vendor Y" form (assessment of each vendor before onboarding, breach notice clauses in vendor contracts, encryption of vendor remote connections; whys as written), so the two keys are not the only "vendor" noun phrases. Keys moved to C, E.
- i2-2-65e2fa17.3 | "any seller", "lowest bid" | wrong options replaced; "Buy only the newest model" written "Buy the newest model available" (no absolute in a wrong option). Key moved to D.
- i2-2-65e2fa17.7 | same decision as .3 and .2 | NOT question as written: neg true, word "NOT", pick 1, level raised 1 to 2 (C8/C15), options, explain and detail as written. Key A.
- i2-2-ae80dcbc.8 | absolutes picked the keys | ask and wrong options as written; key texts reworded to the warning signs' "A ..." form ("A cloned voice can sound like a real colleague", "A spoofed caller ID can show a trusted number"; whys unchanged), so the keys are not the only short general facts. Keys A, D.
- i2-2-127e20b6.5 | one-word keys | key texts and whys as written except "Filtering web traffic for malware" (review: "...for malicious content", which made a key the longest option). Keys B, E.
- i2-2-3508513c.7 | DNS filtering did not reach customers | stem, keys, detail and options as written except "Signing the portal domain's DNS records" without "(DNSSEC)" and its why "Signed records protect the grocer's own DNS answers from forgery; the lookalikes are separate domains." (C14 refused DNSSEC as not a known acronym or card term). Keys A, D.
- i2-2-27f7e27b.5 | only keys named real sites; absolute why | the two replacements shortened to the keys' noun-phrase form: "Download buttons on real sites", "Support pop-ups on real sites" (whys as written), so "on real sites" is no longer only in the keys. Keys B, D.
- i2-2-27f7e27b.6 | wrong options ruled out by "no patch yet"; key a term | wrong options as written; key text "Isolating the browser in a sandbox" (review: "Running the browser in a sandbox or isolated session", which was the longest option by 11 characters; why unchanged). Key moved to B.
- Preview build: no problems; no C24 on these ids. C10 warnings on 7ed0784b.3 ("address"), 65e2fa17.3 ("hospital") and 3508513c.7 ("misspelled") are real decoys (least privilege, a standard model, a certificate) that fail a stated stem detail.

## Recheck C ([recheck C](bank-2-2-oversight-recheck-c.md): test-wise tells a reader with no security knowledge could use)
- i2-2-d05d1d80.4 | key restated the stem; "worse" ruled out two options | stem (second sentence dropped), key, three wrong options, whys and detail as written. Rev 4.
- i2-2-7ed0784b.3 | key paraphrased the stem's concern | stem, ask, key, three wrong options, whys and detail as written. Rev 4.
- i2-2-65e2fa17.3 | key the only option about genuine parts | warranty and one-model options replaced as written (seller declaration, marketplace ratings). Rev 4.
- i2-2-65e2fa17.7 | key the only after-installation item | key now the warranty, inspection option reworded, explain as written; all four items set at purchase or receipt. Rev 4.
- i2-2-ae80dcbc.5 | ask defined the key | ask shortened; Typosquatting replaced by "Caller ID spoofing" (item i2-2-ae80dcbc; caller ID spoofing is on the vishing card and in d2a.md 2.2). Rev 4.
- i2-2-ae80dcbc.8 | keys and wrong options split by shape | two warning-sign options replaced as written (codes, screen). Rev 4.
- i2-2-95ceb31a.6 | stem ruled out brand impersonation in plain words | stem, brand impersonation why, detail and explain as written; Watering hole replaced in its slot by "Malinformation" (item i2-2-95ceb31a; defined on the card and in d2a.md 2.2). Rev 4.
- i2-2-127e20b6.5 | misspelled domains ruled out by "the real site" | replaced by "Blocking pop-up windows in browsers" as written. Rev 4.
- i2-2-3508513c.7 | key echoed the stem's "registering misspelled" | key D text "Buying likely variants of the portal domain" as written. Rev 4.
- i2-2-27f7e27b.5 | lookalike option ruled out by "never leave trusted sites" | replaced by "Extensions from the browser's official store" as written. Beyond the review: the keys were the only options carrying a word of harm ("Compromised", "Malicious"), so the two "on real sites" decoys read "Fake download buttons on real sites" and "Fake support pop-ups on real sites" (that why now says "A fake support pop-up"). Rev 4.
- Preview build: no problems; no C24 on these ids. C10 warnings on 7ed0784b.3 ("school"), 65e2fa17.3 ("parts"), ae80dcbc.5 ("email"), 95ceb31a.6 ("brand") and 3508513c.7 ("misspelled") are decoys that share a stem word on purpose and fail a stated detail.

## Left open
- The chapter `d2a.md` still says BEC "recovery depends on reporting within hours" and brand impersonation's systems are "never touched": same imprecision as the two questions, not changed here (chapter edits were out of scope).
