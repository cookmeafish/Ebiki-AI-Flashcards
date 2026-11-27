# Giveaway re-judge: the C24/C25 flags left in the bank (2026-11-27)

After the 1.1 to 2.2 rewrites, 29 shipped questions still raised a C24 or C25 warning. Earlier records judged them by
mixed means (code review, readers, some twice), so one fresh reader judged all 29 on the SHIPPED text against
[the calibration](2026-11-26-giveaway-calibration.md), seeing nothing else. WEAK, INHERENT and CLEAN go to
`dev/careers/sources/security-plus-sy0-701/bank/tells-judged.json` with the question hash (an edit reopens them);
STRONG goes to a writer.

Counts: STRONG 16, WEAK 8, INHERENT 4, CLEAN 1.

Reader note: i1-4-6b4f11cb.0 option B (a volume is not "one section of one physical disk") may contradict its sibling
i1-4-6b4f11cb.4 (a volume can be a single partition); checked with the rewrite.

| id | verdict | reason |
|---|---|---|
| i1-2-7daeebda.7 | STRONG | The marked log lines print 'DENIED rule=hours', so the key 'blocked by the time rule' just reads the artifact back. |
| i1-2-b1e0e898.6 | WEAK | 'Walking straight toward it' hints at crossing the view and the lights-off decoy is silly, but the glass-door and signal-strength decoys still need PIR knowledge. |
| i1-2-b241c9e1.5 | STRONG | The stem says checking only the user or only the laptop each fails, so 'the account and the laptop together' is forced; the three decoys all start with 'Only'. |
| i1-2-b7e50561.8 | STRONG | The two records differ only in the marked network line (device compliant, password ok in both), which rules out every other option. |
| i1-2-dddf60a9.3 | STRONG | 'If one web server fails' points at the only option naming servers; the decoys are all crypto terms from a different category. |
| i1-2-ffabbe55.7 | STRONG | The 'risk analyst' in the stem shares 'risk' with only the key, and rating likelihood and harm is the word-for-word meaning of risk assessment. |
| i1-2-ffabbe55.8 | STRONG | The only Red row is also the only marked line, so the artifact gives the priority with no security knowledge needed. |
| i1-3-49f9d06c.7 | STRONG | The marked unchecked 'map revised' and 'runbook revised' boxes say the records are out of date, and nothing in the record bears on scope, downtime or rollback. |
| i1-3-734d6e30.0 | INHERENT | 'Old, fragile, often unsupported' is the plain everyday meaning of 'legacy'. |
| i1-3-734d6e30.8 | WEAK | The 'No risk' and 'Not rated' decoys are absurd, but 'lower risk, since the old program is not changed' stays a fair choice against the key. |
| i1-3-f9c862ac.1 | STRONG | Only the key is hedged ('usually'); the three decoys are absolutes (only large changes, written after failure, backups make it unnecessary). |
| i1-4-0208d295.5 | CLEAN | Keeping the key secret or making it longer look plausible to a non-knower; choosing the CA-signed certificate takes PKI knowledge. |
| i1-4-0efce9eb.9 | WEAK | The decoys lean on absolutes ('automatically', 'only', 'by default'), but key E is not hedged and telling SAN from wildcard still takes knowledge. |
| i1-4-1cd176a8.1 | INHERENT | 'The key' is the everyday meaning of what stays secret; the algorithm-design decoy still tempts someone who doesn't know Kerckhoffs. |
| i1-4-2c8a9b3f.8 | WEAK | The artifact excludes C ('export blocked') and D is absurd, but 'opens with the usual startup code' stays fair unless you understand sealing to boot measurements. |
| i1-4-415b3a42.3 | STRONG | Only the key answers the stem's at-rest versus network contrast; the decoys make unrelated claims that don't address the flawed conclusion. |
| i1-4-4b849629.1 | STRONG | The key echoes the term itself ('linking' for chain, 'trusted root' for trust); no decoy shares either word. |
| i1-4-6739a71b.0 | STRONG | 'Publicly viewable record' in the ask is restated by the only option containing 'public', and the key is close to a definition of 'ledger'. |
| i1-4-6b4f11cb.0 | WEAK | The key is the only hedged option ('may span'), but the decoys are fair scope descriptions rather than absolutes, and volume versus partition needs knowledge. |
| i1-4-6b4f11cb.4 | STRONG | Only the key is hedged ('can'); the decoys are 'Only', 'always' and an absurd USB claim, and the stem casts the colleague as the one who is wrong. |
| i1-4-82dc7dfc.2 | WEAK | The planted not-after date and the lone hedge point toward C, but decoy D also leans on expiry, so it only narrows to two. |
| i1-4-87d6f423.8 | STRONG | The marked lines show identical iv values side by side, so 'An IV was reused' is read straight off the artifact. |
| i1-4-959d0133.3 | STRONG | The key restates the stem's need with 'can', while every decoy is an 'only' limit or an absurd public-key claim, and the doubting manager is cast as wrong. |
| i1-4-959d0133.9 | WEAK | Only C shares 'data section' with the stem and E is an absolute ('alone'), but picking the container over partition or volume encryption for the bundle still takes knowledge. |
| i1-4-9c84aaa9.8 | STRONG | The only marked line is the answer, which also spells out 'clustered appliances ... 38 servers' for 'shared by many systems'. |
| i1-4-f0f88c9f.8 | STRONG | The only marked line is the answer's line, so the mark picks it without any need to know key pair means asymmetric. |
| i2-1-065ea13c.5 | INHERENT | War is between nations by its plain meaning, so the two options naming nations are the everyday reading of the term. |
| i2-2-7ed0784b.4 | WEAK | 'Same flat network' leans toward segmenting, but replacing factory passwords is a fair, real hardening choice that tempts a non-knower. |
| i2-2-9587385b.0 | INHERENT | 'Fake messages, usually email' is the commonly known meaning of phishing; the vishing and smishing decoys need knowledge to rule out. |
