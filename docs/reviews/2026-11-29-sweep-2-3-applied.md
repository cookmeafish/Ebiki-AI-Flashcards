# Objective 2.3 source sweep: fixes applied

Source report: [2026-11-29-sweep-2-3-sources.md](2026-11-29-sweep-2-3-sources.md) (source ids S1 to S25 there).
New versions (the old ones are untouched): `dev/careers/sources/security-plus-sy0-701/cards/d2-cards.r14.json` (from r13)
and `dev/careers/sources/security-plus-sy0-701/knowledge/d2a-knowledge.r20.md` (from r19). Same card count, same fields
in the same order, same line count; only the text below changed. Applied by a script that asserted each old text
appears exactly once (and, for cards, inside the named card and field) and that no other field changed.

Applied: 18 (1 WRONG, 11 OVERSTATED, 6 of the 10 doubtful items, card 85 and chapter line 990 counted as one item).
Left unchanged: 4 doubtful items.

## WRONG and OVERSTATED (report rows 1 to 12)

1. knowledge line 800. Old: "5. Systems past end of support get no fixes and must be upgraded or isolated." New: "5. Systems past end of support normally get no more fixes, apart from paid extended update programs or a rare emergency patch, so they must be upgraded, replaced or isolated; isolating only limits who can reach a flaw." Source: S1, S2.
2. knowledge line 804. Old: "differs from unsupported (no fix will come)". New: "differs from unsupported (normally no fix will come)". Source: S1, S2.
3. cards index 71 (End-of-life), definition. Old: "new flaws stay unfixed." New: "new flaws normally stay unfixed." Source: S1, S2.
4. knowledge line 856, last sentence. Old: "End-of-life hardware stops getting firmware updates, which turns firmware flaws permanent." New: "End-of-life hardware normally stops getting firmware updates, so firmware flaws found after that usually stay open." Source: S1, S2.
5. knowledge line 867. Old: "4. After that, every new flaw stays open, and the device must be replaced, isolated or covered by compensating controls." New: "4. After that, new flaws normally stay open, so the device must be replaced, isolated or covered by compensating controls; isolation and compensating controls limit who can reach a flaw but do not remove it." Source: S1, S2.
6. knowledge line 871. Old: "EOL after support means no fix will come." New: "EOL after support means no fix is normally coming." Source: S1, S2.
7. knowledge line 1017. Old: "A flaw on an unsupported system that will never get a patch is not a zero-day once it is publicly known." New: "A flaw on an unsupported system that is not expected to get a patch is usually not called a zero-day once it is publicly known." Source: S1, S13.
8. knowledge line 1067 (table). Old: "Unsupported will never get fixes; unpatched has fixes not yet applied". New: "Unsupported normally gets no more fixes; unpatched has fixes not yet applied". Source: S1, S2.
9. cards index 70 (Firmware), definition. Old: "Only the manufacturer can fix it, and updates are often rare or ignored." New: "Fixes normally come only from the manufacturer, and updates are often rare or ignored." Source: S4.
10. knowledge line 856, first sentence. Old: "and only the manufacturer can fix it." New: "and its fixes normally come from the manufacturer of the system or the component." Source: S4.
11. cards index 77 (Supply chain), example. Old: "making every application that includes it vulnerable". New: "making many applications that include it vulnerable". Source: S5, S6.
12. knowledge line 927. Old: "a breach at a provider exposes every client's data or access;". New: "a breach at a provider can expose many or all clients' data or access;". Source: S7.

## Doubtful items (report "Softening suggested" 1 to 10)

1. knowledge line 876. Old: "It is the most serious virtualization vulnerability." New: "It is one of the most serious virtualization vulnerabilities." No source ranks it; the hedge matches card 74. Applied.
2. cards index 76 (Cloud-specific), keyPoints "Most cloud breaches come from customer misconfiguration, not the provider". Left unchanged: the proposed wording rests on the NSA guidance, which could not be opened (403, search extracts only), so no primary source read supports the new claim. Worth fixing once that source is read.
3. knowledge line 917 "multifactor authentication for every console and API user". Left unchanged: no primary source named, and the proposed text adds a new claim (short lived scoped keys) with no source.
4. cards index 86 (Zero-day), keyPoints. Old: "No patch exists, so signature-based tools miss it;". New: "No patch and often no signature exists yet, so signature-based tools may miss it;". Applied: removes an unsourced cause and absolute; matches chapter line 1015 and S13 (zero day = previously unknown flaw).
5. knowledge line 990 and cards index 85 (Jailbreaking), example. Old: "Both give the user, and any app, full control of the device," and "lets any app reach system files." New: "Both give the user, and any app granted root, full control of the device," and "lets apps granted root reach system files." Applied as a "not every app" hedge. Doubt: the report found no primary source either way; the change narrows the claim, it adds no new fact.
6. cards index 83 (Mobile device), keyPoints. Old: "mobile device management (MDM) that detects and blocks them". New: "mobile device management (MDM) that can detect and block them". Applied: chapter line 997 says detection is not perfect.
7. cards index 68 (XSS), keyPoints. Old: "main fix: output encoding;". New: "main fixes: framework protections and output encoding for the context;". Source: S18. Applied; matches chapter line 835.
8. knowledge line 793 "The most common impacts are privilege escalation ... and remote code execution". Left unchanged: the report proposes no change and found no contradicting source.
9. card 84 and knowledge line 981 (EU marketplaces only). Left unchanged: dated, not wrong (S24, S25); the report says nothing needs to change now.
10. knowledge line 915 ("widely reported"). Left unchanged: the report proposes no change; the primary source could not be opened.

## Checks run

- No check mode exists in `dev/careers/build-career.mjs` (only `--knowledge <mode>`), so it was not run; the course rebuild stays held for the next bank ship.
- r14 parses as JSON; 30 obj 2.3 cards and all others unchanged except the 7 named fields.
- No em dash, en dash or " - " in any new text.

## Open

- Bank strings and card signatures that quote the changed card text (cards 68, 70, 71, 77, 83, 85, 86) were not touched, as asked. The next bank ship has to pick up r14 (as the 2.2 SMS fix did with its bank strings and cardSig).
