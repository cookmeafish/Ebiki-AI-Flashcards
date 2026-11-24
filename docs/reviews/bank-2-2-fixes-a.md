# Question bank 2.2, fixes for reviews A and B

Date: 2026-11-24. Applies every FAIL row of [review A](bank-2-2-review-a.md) (12) and [review B](bank-2-2-review-b.md)
(20) to `dev/careers/sources/security-plus-sy0-701/bank/2-2.json`. 31 questions changed, each now `rev` 2; id, item,
obj, slot, kind and cardSig kept. One FAIL (57f77aca.5) could not be applied (below). No other question touched
(checked by a whole-file diff against the copy taken before the edit: 31 lines differ). bank-stamp.mjs was not run.
Review A's ca2f801f.2 replacement was applied; review B kept its twin ae80dcbc.3.

Check: `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short` prints "no problems". The C10
warnings left on these ids all name a stem word found only in a WRONG option; none is a key tell.

## Where the reviewers' text was changed, and why
- 691ab9ea.4: key "The download looks like normal picture traffic" instead of "ordinary" (C10: "ordinary" from the stem
  sat only in the key).
- 691ab9ea.7: wrong option "Allow these files only from known senders" instead of "SVG files" (C14: "SVG" is not a
  known acronym in an option).
- 5e6ce1db.4: stem and detail "wants something that refuses USB gadgets IT has not cleared, of any kind" instead of
  "a control ... not approved" (C10: "control" and "approved" sat only in the key).
- 7ed0784b.4: the new wrong option is "Default credentials" (item i2-2-d05d1d80, why "No factory login was involved;
  the backdoor came in the software maker's own update.") instead of "Watering hole" (C16: watering hole is taught
  after this card, so a level 1 question may not name it; item null would fail C16's named-card rule). The reviewer's
  aim, removing the contested "Supplier", is kept.
- 7ed0784b.9: level 2, word "NOT", ask "Which proposed rule does NOT follow the vendor card?" instead of level 1, word
  "" and "goes against" (C15: level 1 is never negative; C8: neg needs word NOT).
- 65e2fa17.2: key "Verify each part's integrity on arrival" instead of "the cards'" (C10: "cards" from the stem and ask
  sat only in the key).
- 3508513c.8: ask "Which term MOST precisely names this attack, given how the staff reached the page?" (C5: an ask
  must start with Which, What and so on; same words reordered).
- Key spread: the six replacement questions all had their key first; options were swapped (no runners) so the changed
  single-answer keys sit A 7, B 10, C 6, D 7. Moved: 691ab9ea.4 to C, 691ab9ea.7 to D, ca2f801f.2 to D, 7ed0784b.9 to
  C, 65e2fa17.2 to D, 95ceb31a.8 to C. No changed key is the longest option by more than 1.07 times.

## Not applied
- 57f77aca.5: review B's fix (options[3].item "i2-2-ae80dcbc") is refused by C16: a level 1 question's answer must be
  this card or null. Left unchanged (rev 1). Needs a reviewer decision: keep null, or raise the question to level 2.

## Per id
| id | change |
|---|---|
| 1c5ae044.2 | Option 2 why: sender name on a text is not proven to the reader. |
| 1c5ae044.3 | Key "The sender name on a text can be faked", its why and explain. |
| 1c5ae044.7 | Key and option 3 whys, explain: records cover mail, not texts. |
| 1c5ae044.9 | Option 3 why: sender name not proven, easy to fake. |
| 5e6ce1db.3 | Explain names the limit of allow lists. |
| 5e6ce1db.4 | Stem, detail (adapted), key why and explain name the limit. |
| 5e6ce1db.7 | Explain: an air gap does not stop a carried drive. |
| 4037b670.2 | Ask and explain drop "for good". |
| 691ab9ea.4 | Replaced: what the attacker gains by hiding code in a picture (key adapted, moved to C). |
| 691ab9ea.7 | Replaced: filter change for a scripted SVG (option adapted, key moved to D). |
| ca2f801f.2 | Replaced: call tampering by changed VoIP routing (key moved to D). |
| d05d1d80.3 | Explain names the real options. |
| d05d1d80.7 | Key why: anyone with the manual who can reach the login. |
| de32c64f.2 | Stem: incident responder role. |
| de32c64f.3 | Stem, key, detail, explain: monitoring is the missing control. |
| de32c64f.4 | Stem: IT director role. |
| 7ed0784b.2 | Stem: security analyst role. |
| 7ed0784b.4 | Stem says the maker does not manage the firm; "Supplier" option replaced (adapted). |
| 7ed0784b.6 | Stem: security analyst role. |
| 7ed0784b.9 | Replaced: which rule does NOT follow the vendor card (adapted to level 2 NOT, key moved to C). |
| 65e2fa17.2 | Replaced: verify integrity on arrival (key adapted, moved to D). |
| 65e2fa17.6 | Stem: risk officer role. |
| 867735a5.8 | Replaced: what the attack surface inventory is missing (staff). |
| 95ceb31a.8 | Replaced scene: identical tent reviews from day-old accounts (key moved to C). |
| 04f1fe75.8 | Log line 0 and key why: elevator technician. |
| 04f1fe75.9 | Stem, whys and detail: building security office and door system. |
| fb0ca70e.8 | Replaced scene: lookalike domain; keys check addresses and second channel. |
| 56057007.3 | Stem and detail: threat analyst role. |
| 56057007.5 | Stem: incident handler role. |
| 127e20b6.4 | Stem and detail: threat analyst role. |
| 3508513c.8 | Ask names the deciding clue (adapted word order). |
| 57f77aca.5 | Not applied (C16). |
