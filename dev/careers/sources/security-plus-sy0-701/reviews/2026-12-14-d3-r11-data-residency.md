# d3 chapter r10 to r11: "Data residency" line review

Reviewed: `knowledge/d3-knowledge.r11.md` against `knowledge/d3-knowledge.r10.md`. Reviewer did not write the change.
Date: 2026-12-14. Related: [[2026-12-14-d3-r9-geo-restrictions]], `cards/d3-cards.r9.json`, section 3.3.

## The change
`diff` confirms one line differs, line 1249 (step 4 of "Geolocation and geographic restrictions (geofencing)"):
- r10: "4. Data residency: restricting where data may be stored or accessed from supports data sovereignty compliance."
- r11: "4. Data residency: a rule that data must be stored only in certain countries or regions comes from data
  sovereignty, and geographic restrictions are the control that enforces it, by limiting where the data may be stored
  or accessed from."

## Check 1: accurate: FAIL (overclaims on two points)
Sources read this session:
- IBM, "Data sovereignty versus data residency" (ibm.com/think/topics/data-sovereignty-vs-data-residency): data
  residency "refers to the geographical location of data"; data sovereignty is "the principle that nations have legal
  and regulatory authority over data"; residency requirements "often originate from an organization's internal policy
  requirements", and can also come from contracts. So a residency rule does not always come from sovereignty law.
- Microsoft Learn, "What are Azure regions?" (learn.microsoft.com/en-us/azure/reliability/regions-overview): each
  geography "serves as a fixed data residency boundary"; choose regions "within a data residency boundary that your
  organization requires"; sovereign cloud regions serve areas "with stringent data residency regulations". Supports
  that residency can be an organization's requirement or a legal one, and that region choice is how it is met.
- EDPS, international transfers (edps.europa.eu, reference library): personal data may leave the EU/EEA when the
  Chapter V conditions are met; remote access from a third country counts as a transfer. Supports that the chapter's
  access wording ("or accessed from") is relevant, and that GDPR sets transfer conditions rather than a blanket
  storage ban (the chapter's step 4 under Data sovereignty already says this correctly).
- Web search results (vendor explainers: Scaleway, Teradata, CData, Atlantic.Net) agree residency rules can be legal,
  contractual, regulatory or internal. Screened as vendor content; used only as agreement with IBM and Microsoft.
Not reachable this session: NIST CSRC glossary pages for "data sovereignty" and "data residency" (HTTP 404); AWS GDPR
whitepaper page and a Google Cloud residency page returned no body (404 or empty). No claim below rests on them.

Problems:
1. "a rule that data must be stored only in certain countries or regions comes from data sovereignty" says every
   residency rule is a sovereignty (legal) rule. IBM and Microsoft both show residency is often set by the
   organization's own policy or a contract. Only a LEGAL location rule is data sovereignty.
2. "geographic restrictions are the control that enforces it" says it is the only control. The card r9 says "one
   technical way to meet it", and line 1253 says geographic restrictions should be "one layer among others". The
   definite article contradicts both.

Exact replacement for line 1249:
"4. Data residency: keeping data stored only in chosen countries or regions. When a law requires it, that rule is data
sovereignty; it can also come from a contract or the organization's own policy. Geographic restrictions are one
technical way to enforce it, by limiting where the data may be stored or accessed from."

## Check 2: consistent with the section, the comparison and the cards: PASS with the fix, plus 1 line to fix
Read r11 lines 1226 to 1275 and the cards "Data sovereignty", "Geolocation (data consideration)" and "Geographic
restrictions (method to secure data)" in `cards/d3-cards.r9.json`.
- With the replacement above, step 4 agrees with the card ("a rule that data must stay in a country is data
  sovereignty (the law), and geographic restrictions are one technical way to meet it"), with line 1243 (storage can be
  limited to allowed regions), line 1253 (one layer among others; sovereignty is the law), line 1266 (sovereignty
  states the requirement, geographic restrictions enforce) and the comparison table (line 1264).
- Remaining contradiction, line 1272 (comparison scenario): "A policy says ..." then "the clue names the legal rule
  itself". An organization's policy is not a law, so under the model the clue would not be sovereignty. Replace
  "**Scenario:** A policy says "customer records of this country may be stored only in data centers inside its borders"."
  with
  "**Scenario:** A national law says "customer records of this country may be stored only in data centers inside its borders"."
  The rest of that line stays.
- Minor, outside the asked range: line 1432 decision table "Records must stay in the country" -> "Design for data
  sovereignty". Reads as legal in context; optional tweak "The law says records must stay in the country".

## Check 3: style: PASS
No em or en dashes on line 1249 (scanned). Plain words. Own wording: no run of 8 or more words matches any source read
above. The proposed replacement is also dash free.

## Verdict
FAIL as written: two overclaims (every residency rule is sovereignty; geographic restrictions are the only control).
Apply the line 1249 replacement and the line 1272 replacement above; then the section, comparison and cards agree.

## Applied (2026-12-14)
All three fixes above were applied word for word in d3-knowledge.r11.md (line 1249, the line 1272 scenario, and the optional decision-table row). The course build reports no problems.
