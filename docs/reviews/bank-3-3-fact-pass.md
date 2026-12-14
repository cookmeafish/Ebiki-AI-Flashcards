# Bank 3.3 fact pass (p1 accuracy + p4)

Date: 2026-12-14. Source: `src33/bank/3-3.json` (50 questions). Judged against the course chapter `dev/careers/out/next/knowledge/d3.md` section 3.3 and well-established security knowledge. Style and clarity not judged.

## p2b blind solve

- `i3-3-441adeab.3`: picked option 3 ("To slow analysts and get past signature scanners"), confidence high (about 95%).
- Second BEST option: none. Option 4 (stop copying) is a vendor's reason, weaker for an attacker's malware; options 1 and 2 are wrong.
- Matches the bank key (index 2).

## Per question

| id | verdict | false or overstated claim | corrected wording | source |
|---|---|---|---|---|
| i3-3-ce081e9d.0 | PASS | | | |
| i3-3-ce081e9d.2 | PASS | | | |
| i3-3-ce081e9d.4 | PASS | | | |
| i3-3-ce081e9d.6 | PASS | | | |
| i3-3-ce081e9d.7 | PASS | | | |
| i3-3-009bbb13.0 | PASS | | | |
| i3-3-009bbb13.1 | PASS | | | |
| i3-3-009bbb13.3 | PASS | | | |
| i3-3-009bbb13.6 | PASS | | | |
| i3-3-c9e2e81c.0 | PASS | | | |
| i3-3-c9e2e81c.3 | PASS | | | |
| i3-3-c9e2e81c.6 | PASS | | | |
| i3-3-08b20131.0 | PASS | | | |
| i3-3-08b20131.1 | PASS | | | |
| i3-3-08b20131.2 | PASS | | | |
| i3-3-08b20131.3 | PASS | | | |
| i3-3-08b20131.4 | PASS | | | |
| i3-3-08b20131.6 | PASS | | | |
| i3-3-413e22f2.0 | PASS | | | |
| i3-3-413e22f2.1 | PASS | | | |
| i3-3-413e22f2.5 | PASS | | | |
| i3-3-413e22f2.6 | PASS | | | |
| i3-3-413e22f2.7 | PASS | | | |
| i3-3-413e22f2.8 | PASS | | | |
| i3-3-e4630a19.3 | PASS | | | |
| i3-3-a017f61f.7 | PASS | | | |
| i3-3-5cffdf3b.1 | FAIL | `explain`: "it is not a defense for stored or moving data" | Overstated: static masking permanently replaces real values in a stored copy (test data), which does protect that copy if it is stolen. Corrected `explain` tail: "it does not protect the stored original or data on the network." | Course chapter d3.md "Data masking" (dynamic vs static, line 1311-1312, and the comparison table line 1399); Microsoft Learn "Dynamic data masking" (stored data unchanged) and Oracle Data Masking and Subsetting docs (static masking alters copies). Reference docs cited from knowledge, not re-fetched this turn. |
| i3-3-5cffdf3b.2 | FAIL | option 0 `why`: "Masking changes what is shown, not what is stored" | True only of dynamic (screen) masking; static masking changes the stored copy. Corrected: "Screen masking changes what is shown, not what is stored; giving everyone full view removes its benefit." | d3.md line 1322: "Dynamic masking changes what is shown, not what is stored"; line 1312 static masking. |
| i3-3-4e539371.1 | PASS | | | |
| i3-3-4e539371.7 | PASS | | | |
| i3-3-441adeab.1 | PASS | | | |
| i3-3-441adeab.3 | PASS | | | |
| i3-3-441adeab.5 | PASS | | | |
| i3-3-441adeab.7 | PASS | | | |
| i3-3-a3ea2955.0 | PASS | | | |
| i3-3-a3ea2955.1 | FAIL | option 0 (key) `why`: "a breach exposes only what lives there" | Absolute: segmentation limits, not guarantees, what a breach reaches (attackers can still pivot through allowed flows). Corrected: "Keeping sensitive data in its own area limits the blast radius: a breach of one area reaches far less of the data." | d3.md line 144 ("limits lateral movement and shrinks the blast radius") and line 1368; NIST SP 800-207 / SP 800-125B describe segmentation as limiting lateral movement, not preventing it. |
| i3-3-a3ea2955.2 | PASS | | | |
| i3-3-a3ea2955.3 | PASS | | | |
| i3-3-a3ea2955.5 | PASS | | | |
| i3-3-a3ea2955.6 | PASS | | | |
| i3-3-a3ea2955.7 | PASS | | | |
| i3-3-a3ea2955.8 | PASS | | | |
| i3-3-a3ea2955.9 | PASS | | | |
| i3-3-00111565.0 | PASS | | | |
| i3-3-00111565.1 | PASS | | | |
| i3-3-00111565.2 | FAIL | option 2 `why`: "Anyone who can decrypt the results could also change them" | Overstated: being able to decrypt does not by itself give write access to the stored file. Corrected: "Encryption decides who can read the results, not who may change them; it does not split read from change." | Well established: confidentiality controls (encryption) and modify rights (permissions/ACLs) are separate; d3.md line 1386 pairs permissions with encryption for this reason. |
| i3-3-00111565.6 | PASS | | | |
| i3-3-00111565.7 | PASS | | | |
| i3-3-00111565.8 | PASS | | | |
| i3-3-00111565.9 | PASS | | | |

## Totals

- PASS: 46
- FAIL: 4 (all wording overstatements; every key is correct and every wrong option is wrong in its scene)
- No `basis` field is present on any question, so there was none to check.

## Notes (PASS, worth knowing)

- TEE lines (`08b20131.3`, `.4`) say operators or administrators "cannot read" enclave memory. Kept: that is the stated design guarantee in d3.md line 1215 and the Confidential Computing Consortium definition; side-channel research exists but is beyond this level.
- `413e22f2.8` option 0 says impossible travel alerts "stop none" of the sign-ins. Kept because the option names alerts; some products can feed the same risk signal into a blocking sign-in policy.
- `441adeab.3` option 0 says obfuscation "only makes it harder to read"; reading here covers scanners too, so it does not contradict the key.
