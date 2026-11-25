# Giveaway asks (check C24), Security+ bank objectives 1.1 to 2.2

Date: 2026-11-25. Run: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short` (1,671
questions, build result "no problems"; C24 only warns). Rule: `askGiveaway` in
`src/features/legends/exam/examChecks.js`, documented in docs/plans/2026-11-16-exam-format-questions.md D3.2.

**Result: 10 hits (1.1: 0, 1.2: 0, 1.3: 0, 1.4: 1, 2.1: 0, 2.2: 9). Judged 10 real (1 of them borderline), 0 false
alarms.** The two old 2.2 asks that reviewers found (`i2-2-27f7e27b.9` "Which control from the drive-by card fits
this need?" and `i2-2-de32c64f.2` "Which supply chain path did the attack use?") both fire in their old form
(tests in `dev/careers/bank-giveaway.test.js`); their current text no longer fires.

"Real" means a careful test taker could pick the key from the ask alone, knowing only what the named card or group
is about, not the card's content. `*` marks a key; "in X" marks an option the detector puts in the named card or group.

## How the detector decides
1. **"the X card"** in the ask: the cards whose name holds X (this objective's first). An option belongs if its card
   id is one of them, it names one, or its text holds X.
2. **A group the package defines**, named in the ask: a card front's word note (`(supply chain vector)`,
   `(social engineering)`), a Category segment below the objective (`> Supply chain`, `> Motivations`), a lesson title
   over 2 or more cards. Keys are folded and singular, with a trailing generic word dropped ("supply chain vector"
   gives "supply chain"); a one-word key needs 6+ letters and is not a broad word. A group that is itself a card
   inherits that card's groups (Bluetooth is an unsecure network vector, so a threat vector too). An option belongs
   if it IS a card in the group: its words all come from its card's front, or it is a card's name.
3. It fires when the members are exactly the keys and at least 2 options are outside. The question's own card as the
   group is skipped (asking which parts belong to the control plane, on the control plane card, is the content).

## Tuning (false alarms removed)
| Round | Hits | What was wrong | Change |
|---|---|---|---|
| 1 | 119 | Descriptions ("What goal the control serves") counted as members because they carry the question's card id; the reader cannot see that link | For groups, an option counts only when its text is the card (its words come from the card's front) or names a card |
| 2 | 14 | "Which of these belong to the control plane / data plane?" on that very card (3 hits): the group IS the tested content. "Which threat vector did the data leave through?" counted Bluetooth outside "threat vector" (its front says "unsecure network vector") | Own card as group skipped; groups inherit their parent card's groups |
| 3 | 10 | none found | |

## The hits
### i1-4-6739a71b.0 (Open public ledger) group "blockchain": REAL, borderline
Ask: "Which of the following is the shared, publicly viewable record of every transaction on a permissionless
blockchain?"
- Token vault
- Key escrow
- \* Open public ledger (in blockchain)
- Digital signature

Only one option is a blockchain term, and "publicly ... record" points straight at "public ledger". Borderline
because it is a level 1 definition question whose ask is the definition; the fix is a family of blockchain-adjacent
terms or a stem that does not echo "public".

### i2-2-5e68d194.7 (Supply chain) card "supply chain": REAL
Ask: "Which controls does the supply chain card name? (Select TWO)"
- Registering misspelled company domains
- Blocking macros in office documents
- \* Least privilege for third parties (in card)
- Disabling Bluetooth discovery on phones
- \* Vendor risk assessment (in card)

Each wrong option is plainly another vector's control (typosquatting, file-based, Bluetooth); "third parties" and
"vendor" are the only supply chain words.

### i2-2-7ed0784b.5 (Vendors) card "vendor": REAL
Ask: "Which controls does the vendor card name for their access? (Select TWO)"
- \* Least privilege for vendor accounts (in card)
- Blocking macros in all documents
- Registering misspelled domains
- \* Monitoring of vendor accounts (in card)
- Turning off Bluetooth discovery

The ask's "vendor" and "access" appear only in the two keys.

### i2-2-65e2fa17.3 (Suppliers) card "supplier": REAL
Ask: "Which purchasing rule fits the supplier card?"
- Change factory passwords at setup
- \* Buy from authorized, trusted sources (in card)
- Require multifactor sign-in for sellers
- Block email from unknown sellers

Only the key is a purchasing rule at all; "purchasing" plus "supplier" picks it.

### i2-2-65e2fa17.7 (Suppliers) card "supplier": REAL
Ask: "Which controls does the supplier card name? (Select TWO)"
- \* Buy from trusted, authorized sources (in card)
- \* Verify integrity on receipt (in card)
- Register lookalike company domains
- Change default passwords at setup
- Require multifactor for provider accounts

The keys are the only two about buying and receiving goods. "Provider accounts" is the one nearby distractor (MSP),
not enough to hide them.

### i2-2-ae80dcbc.8 (Vishing) card "vishing": REAL
Ask: "Which points does the vishing card give? (Select TWO)"
- \* Caller ID can be spoofed (in card)
- Misspelled domains look genuine
- \* AI voice cloning sounds real (in card)
- Macros run when a file opens
- Short links hide the destination

Knowing only that vishing is voice phishing, the two phone and voice options are the keys.

### i2-2-127e20b6.5 (Watering hole) card "watering hole": REAL
Ask: "Which defenses does the watering hole card name? (Select TWO)"
- \* Patching (in card)
- \* Web filtering (in card)
- Verifying payment changes by phone
- Registering misspelled domains
- Changing factory passwords

The wrong options are other cards' defenses (BEC, typosquatting, default credentials); knowing a watering hole is a
compromised website is enough. The weakest of the card hits, since "Registering misspelled domains" is also web
related.

### i2-2-3508513c.7 (Typosquatting) card "typosquatting": REAL
Ask: "Which defenses does the typosquatting card name? (Select TWO)"
- Patching every browser monthly
- \* Registering common misspellings (in card)
- \* Filtering lookalikes at name lookup (in card)
- Verifying payment changes by phone
- Turning off Bluetooth discovery

"Typo" leads to "misspellings" and "lookalikes"; nothing else is about names.

### i2-2-27f7e27b.5 (Drive-by download) card "drive-by": REAL
Ask: "Which delivery routes does the drive-by card list? (Select TWO)"
- Voice calls from fake IT staff
- \* Malicious ads on real sites (in card)
- Links sent in SMS texts
- \* Compromised legitimate sites (in card)
- USB drives left in lobbies

Drive-by means browsing; only the two website options fit.

### i2-2-27f7e27b.6 (Drive-by download) card "drive-by": REAL
Ask: "Which control from the drive-by card still helps until a patch ships?"
- Registering misspelled domains
- Applying the browser patch
- Changing factory passwords
- \* Sandboxing and isolation (in card)

The ask itself rules out the patch ("until a patch ships"), and the other two are other cards' controls. The
detector counts the patch option as outside the card (it has no card id), although patching is on the drive-by card;
the verdict holds either way, because the ask alone removes it.

## What it does not catch (known limits)
- A group named in other words than the package uses ("actor type" when the package says "threat actor"): no group
  key matches, so no hit. Wording the package does use is caught ("message-based", "supply chain", "social
  engineering", "motivation").
- Options that are descriptions, not terms: their group cannot be read from data, so "Which motivation..." with four
  descriptions never fires even when only the key describes a motivation.
- "Odd one out" asks, where every wrong option is in the named group and the key is not (seen in some "threat
  vector" asks): a different tell, not checked here.
- Bare "the card" (no name) is skipped: it names no topic the reader can match.
