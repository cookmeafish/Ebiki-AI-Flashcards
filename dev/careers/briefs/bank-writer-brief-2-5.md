# Writer brief: Security+ question bank, objective 2.5 (purpose of mitigation techniques)

Everything in `bank-writer-brief.md`, `bank-writer-brief-2-3.md`, `bank-writer-brief-2-4.md`,
`bank-writer-brief-3-3.md` and `bank-writer-brief-3-4.md` applies: read them fully first, and
`bank-clarity-rubric.md` (tiers MUST and SHOULD, T1 to T10). This file says what differs for 2.5. One fresh reviewer
judges each half (both tiers AND the fact pass); rewrites go back to a fresh reviewer until MUST fails are about 10%
or less, then oversight.

## What differs
- Course text: the shipped package `public/careers/security-plus-sy0-701.json` (items `i2-5-*`, cardSig from it) and
  the chapter `public/careers/security-plus-sy0-701/knowledge/d2b.md`, section "## 2.5" to the start of domain 3.
  Write `<your src>/bank/2-5.json`, `obj` "2.5", format by example `bank/3-4.json` (one object per line). Check with
  `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short --src <your src> --phrases
  /data/projects/Ebiki-AI-Flashcards/dev/careers/private/forbidden-phrases.json` (copy the main checkout's
  `dev/careers/sources/security-plus-sy0-701/outline.md` and `acronyms.txt` into your src first).
- 2.5 is "explain the PURPOSE": most questions put the learner in a scene where a threat or a business need decides
  which mitigation fits, or what a mitigation already in place does and does not reduce. Artifacts fit: a firewall or
  ACL listing, a permissions listing, a `netstat`/listening ports line, an allow list policy excerpt, an asset
  disposal record, a configuration compliance report, an alert. An artifact shows evidence, never the verdict.
- Overview cards (questions only as the rubric's T2 overview rule allows, with a short reason naming child questions
  by id): `i2-5-b8a28279` Access control (children ACL `i2-5-683f8625`, Permissions `i2-5-05529a99`) and
  `i2-5-b183af4f` Hardening techniques (children the seven hardening cards). Ask the overview's own decision (why
  access control at all, what hardening as a whole reduces: the attack surface) and never a child's.
- **Two encryption cards**: `i2-5-cd941dca` Encryption (mitigation technique: protect data so a breach of the
  storage or the network path does not expose it) and `i2-5-4942a7f7` Encryption (hardening technique: turning on
  the encryption a system offers, such as disk or protocol encryption, as part of a hardened build). Each asks only
  its own card's decision, and neither repeats 1.4 (how ciphers and encryption levels work), 3.3 (`i3-3-e4630a19`,
  which method fits a data goal) or 3.4 (`i3-4-95d90355`, backups). Expect both to be short, with reasons.

## Earlier banks: T2
Read `decisions-for-2-5.md` (rows from 1.2, 1.3, 1.4, 2.1, 2.2, 2.3, 2.4, 3.3 and 3.4 that touch these mitigations:
allow and deny lists in change management (1.3), default credentials and open service ports as threat vectors (2.2),
misconfiguration and legacy (2.3), segmentation and permission restrictions as data methods (3.3), mitigations named
as answers in 2.4). A row with the same DECIDING FACT is a T2 fail. Also grep `bank/*.json` for each card's key words
before writing it. In 2.5 the decision is the MITIGATION's purpose (what it reduces, why it fits better than its
neighbor), not how the threat works (2.2, 2.3, 2.4) and not which data method fits a data goal (3.3).

**Every question carries a t2 entry** in `<your src>/bank/t2/2-5.json`, the 3.4 form:
`{ "<qid>": { "t2": "closest: <row or none close>; differs: <one sentence>", "facts": ["<each hard stem fact>"],
"decoys": { "<option text>": "a learner who confuses X with Y picks this" } } }`. Never a field on the question.
After writing the stem, list its hard facts, then check every decoy against each fact: a decoy a stem fact rules
out is replaced. A decoy with no real confusion behind it is replaced. Scope rule: an ask that names a scope ("a
host setting", "on the network") takes only decoys of that scope.

## CONTESTED in 2.5: these overlap, and every stem carries the detail that settles which
- Segmentation (divide into zones whose traffic between them is controlled) vs isolation (cut a system off so it
  reaches nothing, or only a tightly controlled path; quarantine of an infected host) vs 3.3 data segmentation.
- Access control (the umbrella) vs ACL (an ordered rule list on a resource, file or network device) vs permissions
  (what an identity may do with an object) vs least privilege (the principle of granting only what the task needs).
- Application allow list (only listed programs may run; default deny) vs a deny list vs endpoint protection
  (detecting malicious code) vs removal of unnecessary software.
- Host-based firewall (allow or block traffic by port, address, program) vs HIPS (watches host behavior and blocks
  attacks it recognizes) vs endpoint protection (anti-malware, EDR) vs monitoring (collects and alerts; detects, does
  not block by itself).
- Configuration enforcement (keeping systems at an approved baseline and correcting drift) vs hardening (reducing the
  attack surface of a build) vs patching (fixing known flaws in code) vs change management (1.3).
- Disabling ports/protocols vs host-based firewall blocking (turn the service off vs block traffic to it) vs removal
  of unnecessary software.
- Decommissioning (retiring an asset: wipe or destroy data, remove access, accounts, DNS, firewall rules and
  inventory entries) vs removal of unnecessary software vs 4.2 disposal (not taught yet: a decoy only with its card id
  where C16 allows).
- Default password changes vs a password policy vs MFA (an identity measure from 4.6, not taught yet: avoid).
- Patching reduces exposure to KNOWN flaws: never "stops" attacks, never protects against zero-days.

## Never restate as absolutes (write the safe form)
- Isolation and segmentation LIMIT what a compromised system reaches; they do not remove the flaw.
- Monitoring DETECTS and alerts; it reduces damage by speeding response, it does not prevent by itself.
- A host-based firewall or HIPS CAN be bypassed or disabled by malware running with high rights.
- An allow list blocks programs not on it; an allowed program can still be abused (scripts, interpreters).
- Changing a default password removes the published credential risk; it does not make the account safe by itself.
- Encryption protects data only while the key stays safe.
- Least privilege limits the damage a compromised account can do; it does not stop the compromise.

## Short cards and shared cards
A card with fewer than 10 sound questions gets a reason line for `bank/short.json` (name every question that asks
its other decisions by full id, e.g. `i3-3-a3ea2955.4`); never pad. A card whose decisions an earlier card really
tests may use `bank/shared.json` (the 3.3 and 3.4 banks show the form).

## Where you write
A private source copy in your scratch folder. Write ONLY `<your src>/bank/2-5.json`, `<your src>/bank/t2/2-5.json`
and your short lines (return them in your report). Never edit the repo. Ignore C21 (stamps). Clear every C26, C27,
C29 and C30 warning on your questions before handing back, and read every C10 and C28 warning. Return the count per
card, short cards with reasons, and every fact you were unsure of with the primary source you checked (NIST SP
800-41, 800-53, 800-83, 800-88, 800-94, 800-123, 800-128, 800-167, 800-40, the CSRC glossary, CIS guidance, vendor
docs; never exam-prep sites).
