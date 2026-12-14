# Clarity rubric agreement test, 2026-12-14

Two fresh Opus reviewers judged the same 20 questions independently against dev/careers/briefs/bank-clarity-rubric.md (as of aa8ec2bfc1): 10 random 3.3 questions (the pilot bank) and 10 random shipped questions from 1.4 and 2.x, mixed (seeded draw). Brief: rubric words only, gaps outside the verdicts.

## Numbers
- Verdict agreement: 17 of 20 (85%); verdict and types: 15 of 20 (75%). Target was 90%.
- 3.3 questions: both reviewers fail 5 of 10, the same 5, with the same types.
- Shipped baseline: A fails 6 of 10, B fails 9 of 10. All 3 verdict disagreements are on shipped questions.

## Per question
| id | origin | A | B |
|---|---|---|---|
| i2-2-8b31aa6a.6 | shipped | PASS | FAIL T8 |
| i3-3-e4630a19.0 | 3.3 | FAIL T2,T4 | FAIL T2,T4 |
| i3-3-a3ea2955.5 | 3.3 | PASS | PASS |
| i2-2-95ceb31a.9 | shipped | FAIL T7 | FAIL T7 |
| i3-3-5cffdf3b.6 | 3.3 | FAIL T1 | FAIL T1 |
| i3-3-00111565.3 | 3.3 | FAIL T2 | FAIL T2 |
| i3-3-441adeab.7 | 3.3 | PASS | PASS |
| i3-3-441adeab.0 | 3.3 | PASS | PASS |
| i2-2-57f77aca.1 | shipped | PASS | FAIL T7 |
| i3-3-00111565.5 | 3.3 | FAIL T5 | FAIL T5 |
| i2-2-c4741f77.4 | shipped | FAIL T7 | FAIL T7,T4 |
| i1-4-6739a71b.9 | shipped | FAIL T8 | FAIL T8 |
| i2-2-3daafe07.6 | shipped | FAIL T1,T8 | FAIL T1,T8 |
| i3-3-00111565.8 | 3.3 | PASS | PASS |
| i2-1-aacde5b1.5 | shipped | FAIL T1,T7 | FAIL T1,T7 |
| i1-4-79529e36.5 | shipped | FAIL T8 | FAIL T8,T5 |
| i1-4-959d0133.1 | shipped | PASS | PASS |
| i2-1-28f3af6b.3 | shipped | PASS | FAIL T4 |
| i3-3-5cffdf3b.1 | 3.3 | PASS | PASS |
| i3-3-5cffdf3b.3 | 3.3 | FAIL T2 | FAIL T2 |

## Evidence per fail
- i2-2-8b31aa6a.6 (B): No option is about scanners, so the question reduces to what agentless means; its key 'software users reach centrally' repeats the same card's .1 definition key 'Nothing installed; users reach a central system'.
- i3-3-e4630a19.0 (A): 1.4 .0 already asks 'Which of the following describes encryption?' with the key 'Turning plaintext into ciphertext a key can reverse', the same ask and key as here. The decoys describe tokenization, hashing and masking, which all have cards (the 1.4 ones taught earlier), yet each has item null.
- i3-3-e4630a19.0 (B): The 1.4 bank's i1-4-e6e8fe7f.0 already asks 'Which of the following describes encryption?' (key 'Turning plaintext into ciphertext a key can reverse'). The three decoys define tokenization, hashing and masking with item null, although the 1.4 cards for them (i1-4-27320b93, i1-4-6f84eadd, i1-4-95a8f79d) are taught earlier.
- i2-2-95ceb31a.9 (A): All three decoys (USB drives in a lobby, open Telnet ports, counterfeit switches) are attack vectors, not ways to spread false information. A reader with no security knowledge picks bots and fake reviews from 'how false information could spread' alone.
- i2-2-95ceb31a.9 (B): USB drives in a lobby, open Telnet ports and counterfeit switches are not ways to spread false claims, so a reader who knows no security picks bots on social media and fake reviews.
- i3-3-5cffdf3b.6 (A): The chapter's own dynamic masking example is a support agent seeing XXXX-XXXX-XXXX-4321 while a privileged role sees the full value. The artifact keeps that situation (agent role sees X's plus the last four digits, admin role sees the full number) and its decision (dynamic masking), changing only the digits.
- i3-3-5cffdf3b.6 (B): The chapter's dynamic masking example is a support agent seeing XXXX-XXXX-XXXX-4321 while a privileged role sees the full value. This artifact shows an agent role seeing XXXX-XXXX-XXXX-7719 and an admin role seeing the full number, with the same answer: dynamic masking.
- i3-3-00111565.3 (A): 2.1 bank i2-1-5d300acf.9 already decides on 'rights piling up as people move between jobs', with the key 'Regular access recertification'. Here the same fact (rights kept after a move from sales to finance) is decided by 'Scheduled access reviews'.
- i3-3-00111565.3 (B): The 2.1 bank's i2-1-5d300acf.9 already keys 'Regular access recertification' on rights piling up as people move between jobs. Here, rights left over after a move from sales to finance are keyed to 'Scheduled access reviews'.
- i2-2-57f77aca.1 (B): No text message asks its reader to plug in a found USB stick (a dropped-media situation), and a text cannot carry an attached macro document. That leaves 'Tap a link or give personal details' against the vishing call request only.
- i3-3-00111565.5 (A): All three decoys follow the pattern '<Method> of <object>' (Masking of billing fields, Tokenization of card fields, Obfuscation of the table). The key alone is a bare term, 'Permission restrictions'.
- i3-3-00111565.5 (B): All three decoys have the shape '<method> of <object>' ('Masking of billing fields', 'Tokenization of card fields', 'Obfuscation of the table'), while the key alone is the bare 'Permission restrictions'.
- i2-2-c4741f77.4 (A): 'Turning off Bluetooth discovery' and 'Disabling unused switch ports' have nothing to do with incoming mail, and the question asks for a control 'on the defense list for email'. The real choice is between training and filtering.
- i2-2-c4741f77.4 (B): The ask limits the options to the email defense list, so 'Turning off Bluetooth discovery' and 'Disabling unused switch ports' drop out without any security knowledge, and 'checks incoming messages before they arrive' rules out training. 'User training' is a plain paraphrase of the 5.6 card 'User guidance and training' (i5-6-71049b57) but has item null.
- i1-4-6739a71b.9 (A): Sibling .1 already has the key 'Anyone can read it and verify its entries', with nearly the same decoys (single owner, hidden entries, encrypted amounts). This select-two repeats that key ('Anyone can inspect and verify entries') together with .3's 'each node keeps its own copy'.
- i1-4-6739a71b.9 (B): Its two keys repeat the same card's .1 key ('Anyone can read it and verify its entries') and .3 key ('Full nodes each keep their own copy'), with the same deciding fact (open and public means copied and readable by all).
- i2-2-3daafe07.6 (A): The chapter scenario is a small device found behind a printer, plugged into a live wall jack and sending data out for weeks: answer wired, closest wrong a rogue wireless AP 'because the device used a cable, not radio'. This question moves it under a desk and keeps the rest. Sibling .2 also has the key 'Wired' from a device in a wall jack, with the same four options.
- i2-2-3daafe07.6 (B): The chapter scenario is a small device behind a printer, plugged into a live wall jack and sending data out for weeks, answer wired (wireless is wrong because 'the device used a cable, not radio'). This stem moves the device under a reception desk, and its Wireless why repeats that sentence. The same card's .2 already keys 'Wired' on a device plugged into a wall jack.
- i2-1-aacde5b1.5 (A): The chapter scenario is attackers emailing an executive to post stolen data unless paid: blackmail, with espionage the closest wrong 'because the attacker announces the theft to extract payment'. This question keeps that situation and decision. Its decoys are 'No data left the network' (the stem contradicts it), 'little secret value' (not a security term) and 'an insider' (nothing points to it).
- i2-1-aacde5b1.5 (B): The chapter scenario is an attacker who emails an executive and will post stolen data unless paid; espionage is wrong because the attacker announces the theft to extract payment. The stem and key keep exactly that ('The theft was revealed to get paid'). 'No data left the network' and 'little secret value' contradict the stem itself, and 'insider' has no support in it.
- i1-4-79529e36.5 (A): Sibling .9 already decides forward secrecy for recorded sessions after a later key theft: key ECDHE (with DHE), decoys static RSA, static DH and a longer RSA key. This question has the same key, deciding fact and decoys, adding only an AES-GCM suffix.
- i1-4-79529e36.5 (B): The same card's .9 already asks which key exchange methods keep recorded sessions safe after a later server key leak (keys DHE and ECDHE), the deciding fact here. All three decoys open with 'Static ...' and the key alone does not.
- i2-1-28f3af6b.3 (B): 'Flooding the site with traffic' describes distributed denial of service, which has the card i2-4-0690524d (2.4, taught after 2.1), but its item is null in a level 1 question.
- i3-3-5cffdf3b.3 (A): 1.4 masking .6 already decides that an analyst whose filter queries on a masked column infer the hidden values shows masking hides only the display (key: restrict her ad hoc access). This question asks the cause of the same deciding fact.
- i3-3-5cffdf3b.3 (B): The 1.4 bank's i1-4-95a8f79d.6 has an analyst whose queries filtering on a masked column reveal its values (fix: restrict her ad hoc access). This question has the same inference through range filters on a masked salary column and asks the cause.

## Re-judge of the 3 disputed questions under the tiered rubric (b71926acba)
| id | A | B |
|---|---|---|
| i2-2-8b31aa6a.6 | FAIL T7 (MUST): "never needs patches" decoy | FAIL T7 (MUST): same decoy |
| i2-2-57f77aca.1 | PASS | FAIL T7 (SHOULD): found USB stick decoy |
| i2-1-28f3af6b.3 | FAIL T4 (SHOULD): DDoS paraphrase with no id | FAIL T4 (SHOULD): same |
| i1-4-79529e36.5, T5 only | PASS | FAIL T5: three decoys start "Static", key alone does not |

- Verdict agreement over the 20: 19 of 20 (95%). On the MUST tier alone: 20 of 20 (57f77aca.1 is no MUST fail for
  either; 79529e36.5 already fails MUST under T8 for both).
- The two remaining gaps got rubric lines: the absolute-decoy line is MUST, and an odd-one-out shape (every decoy
  shares an opening the key lacks) is a T5 MUST fail even when the differing word is the decision.
- Shipped 10 on MUST: 3 certain T8 repeats (3daafe07.6, 79529e36.5, 6739a71b.9), plus 8b31aa6a.6 (an absolute decoy)
  and aacde5b1.5 (a decoy the stem contradicts): 5 of 10 under the final rubric.
