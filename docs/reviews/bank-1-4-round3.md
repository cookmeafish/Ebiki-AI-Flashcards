# Question bank 1.4, round 3 review (passes 1 and 3)

Date: 2026-11-24. Reviewer did not write or earlier review these. Scope: the six questions rewritten in
[fixes C](bank-1-4-fixes-c.md), current text in `dev/careers/sources/security-plus-sy0-701/bank/1-4.json`. Scene and
decision reuse checked against every question in bank/1-1.json to 1-4.json. Nothing in the bank or stamps was edited.
Related: [fixes A](bank-1-4-fixes-a.md), [fixes B](bank-1-4-fixes-b.md).

Sources read this session: the course cards (i1-4-959d0133, 6b4f11cb, b7ab40d7, a5317701, 27320b93, 95a8f79d,
84899d00, 75d0df84, 79e80afb), chapter `d1.md` sections "Partition encryption and volume encryption", "Record
encryption", "Encryption vs hashing vs encoding vs obfuscation", "Root of trust"; Microsoft Learn "BitLocker FAQ"
(Key Management: "Raw data is encrypted with the full volume encryption key ... stored in the encrypted drive";
"How do I lock a data drive?": fixed and removable data drives lock one by one with `manage-bde -lock`); CSRC glossary
"roots of trust" (SP 800-172r3: "Highly reliable hardware, firmware, and software components").

## Totals
- p1: 4 PASS, 2 FAIL (a5317701.7, 84899d00.5).
- p3: 2 PASS, 4 FAIL (959d0133.1, 6b4f11cb.9, b7ab40d7.3, a5317701.9).
- PASS on both: none.

## Rows

| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| i1-4-959d0133.1 | PASS | FAIL | Key "Its data is readable to signed-in users once mounted" is the same decision as i1-4-959d0133.4 (key "Once unlocked, it reads normally for users": signed-in staff read the mounted partition). | Key option t: "Its scope is narrower than full-disk encryption"; its why: "It covers only the chosen partition, while full-disk encryption covers the whole drive." explain: "Partition encryption is narrower than full-disk encryption: it protects only a selected partition and leaves the others as they are." Other options unchanged (the card key point "Narrower than full-disk" backs it). |
| i1-4-6b4f11cb.9 | PASS | FAIL | (1) Length tell: the two keys are the two longest options (54 and 47 characters against 30 to 39). (2) Key B "A server's data drive, with its system drive left clear" is the cue that i1-4-959d0133.2 and .3 key as PARTITION encryption, so the same scene gets two answers across the card set. p1 note: key A's why is backed by the BitLocker FAQ (a key per encrypted drive, data drives locked one by one). | Option A t: "Payroll and archive drives unlocked separately" (why unchanged). Option B t: "A data drive pooled across two server disks"; why: "A logical volume can span several physical disks, which a partition cannot." Option C t: "One fare column in the ticket sales database". Option D t: "A single route planner's spreadsheet". Option E t: "Fare data sent from buses to the main office". explain: "Volume encryption protects chosen logical volumes, including one that spans several disks, and each encrypted volume unlocks on its own." Residual: B reuses the spanning cue of i1-4-6b4f11cb.2 (every volume fact is already used by this card); acceptable inside a select TWO list, judged lesser than the partition clash. |
| i1-4-b7ab40d7.3 | PASS | FAIL | The key's gloss "(chosen fields)" echoes the stem's "field-level", so the word match answers it (C10 in spirit). The ask "Which encryption level from the course is this?" is not an exam phrase ("from the course" is meta). | Key option t: "Record encryption (selected values)"; why unchanged. ask: "Which encryption level does this design use?" Other options unchanged. |
| i1-4-a5317701.7 | FAIL | PASS | Absolutes: A's why "Plan one has no key to steal" and D's why "Plan one uses no key at all" overreach: a token vault holds the real numbers and is itself protected (the card notes PCI also describes key-made tokens). Key "No key can reverse what it stores" is ambiguous: what the vault STORES is the real numbers. (Vault encryption under PCI DSS was not read this session: the PCI PDF did not extract; the fix removes the claim instead of relying on it.) | Key option t: "No key turns its substitutes back into numbers"; key why unchanged. A why: "That is true of plan two, where the key decrypts every number. A plan one substitute is not decrypted; it is looked up in the vault." D why: "Plan one's substitutes come from a vault lookup, not from a public and private key pair." |
| i1-4-a5317701.9 | PASS | FAIL | Masking cue "real names must show only initials" near-copies i1-4-95a8f79d.7 (name shows "only its first character"). Overlap with i1-4-a5317701.2 (vault substitutes plus partial display) accepted: .2 asks the umbrella category, .9 asks to tell the two members apart. | stem: "A data protection officer at a broadcaster lets a partner's analysts work with viewer records. On their screens, phone numbers must show only the area code with the other digits hidden, and full account numbers must be replaced by substitutes that only the broadcaster can turn back into real numbers to link results to each viewer." detail: "phone numbers must show only the area code". Data masking why: "Masking hides every digit after the area code on the analysts' screens while the stored records stay usable." explain: "Data masking hides part of a value on screen, here the phone digits after the area code; tokenization swaps the account numbers for substitutes only the vault holder can turn back." |
| i1-4-84899d00.5 | FAIL | PASS | CONTESTED: runner A's why "firmware is software that could be changed" and the edge "firmware can be rewritten" are absolutes the CSRC glossary contradicts (roots of trust can be firmware; immutable boot ROM firmware is the classic case), and the chapter quotes the same. Option C's why assumes storage the stem never names. Reuse with .3 (identify read-only chip code) accepted: .5 chooses hardware over a changeable firmware anchor. | Option A t: "A root CA certificate in updatable firmware"; why: "It can anchor trust, but a firmware update can replace it, and the stem rules out keys software can change." edge: "A root certificate in updatable firmware gives a starting point, but an update can rewrite it. A hardware root is built unchangeable." Option C why: "A self-signed certificate vouches only for itself, and software can replace it." |

## Not verified
- PCI tokenization guidance on vault encryption (file did not extract); the a5317701.7 fix avoids depending on it.
- The fixes are not re-solved; all six need the blind solve and reviews again after the writer applies them.
- Fixed text lengths counted by hand; run the build preview (C9 to C13) after applying.
