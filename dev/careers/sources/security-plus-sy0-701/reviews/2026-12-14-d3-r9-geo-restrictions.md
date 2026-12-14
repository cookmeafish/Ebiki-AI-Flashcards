# d3 cards r8 to r9: "Geographic restrictions" card review

Reviewed: `cards/d3-cards.r9.json` against `cards/d3-cards.r8.json`. Reviewer did not write the change. Date: 2026-12-14.
Related: [[d3-knowledge.r9]] section 3.3, `outline.md` lines 370 to 392.

## The change
One card, "Geographic restrictions (method to secure data)" (obj 3.3):
- definition: adds "or where data may be stored" ("Allowing or blocking access to data or systems, or where data may be
  stored, based on location, such as country, region or a defined area (geofencing).").
- keyPoints: now opens with "A technical control that enforces location limits: blocking access from outside allowed
  regions or keeping storage in allowed regions", and replaces "also used to meet data sovereignty rules" with "a rule
  that data must stay in a country is data sovereignty (the law), and geographic restrictions are one technical way to
  meet it". "uses geolocation and geofencing" and the VPN caveat are kept.
Example, term, path and category unchanged. Diff confirmed one card only.

## Check 1: claims true and placement right: PASS
Sources read this session:
- Microsoft Learn, Conditional Access network signals (learn.microsoft.com/en-us/entra/identity/conditional-access/concept-assignment-network):
  named locations can be countries or regions, resolved from IP address or GPS; a listed use is "Blocking access from
  specific countries your organization never operates from"; with a cloud proxy or VPN the evaluated address "is the IP
  address of the proxy". Supports blocking access by location, geolocation as the input, and the VPN caveat.
- AWS Control Tower, Region deny control (docs.aws.amazon.com/controltower/latest/userguide/region-deny.html):
  "Disallows access to unlisted operations ... outside of the specified Regions"; "you will not be able to deploy
  resources in the denied Regions". Supports "keeping storage in allowed regions" as a technical control.
- Google Cloud, resource locations constraint (docs.cloud.google.com/resource-manager/docs/organization-policy/defining-locations):
  "You can limit the physical location of a new resource". It also warns the constraint "controls only where resources
  are created" and is not a data storage commitment. The card's "keeping storage in allowed regions" stays true as a
  description of what the control aims at; it does not claim the control guarantees residency. Acceptable at card level.
- EDPS, international transfers (edps.europa.eu, reference library): personal data may leave the EU/EEA only when
  Chapter V conditions are met. Supports sovereignty as a legal rule about data location and transfer, separate from the
  technical control.
- Placement: `outline.md` lists Data sovereignty and Geolocation under "General data considerations" and Geographic
  restrictions under "Methods to secure data". The card's category "3.3 Protecting data > Methods to secure data" and
  the words "A technical control" match that placement.
Not verified this session: the NIST CSRC glossary (csrc.nist.gov timed out twice, for "geofencing" and "data
sovereignty"). The geofencing wording is unchanged from r8, so no new claim rests on it.

## Check 2: agrees with siblings and the chapter: PASS for the cards, FAIL for 3 chapter lines
- Card "Data sovereignty": principle plus "Some laws require certain data to stay within national or regional borders".
  Agrees.
- Card "Geolocation (data consideration)": finding location, "informs data sovereignty compliance". Agrees.
- Chapter `knowledge/d3-knowledge.r9.md`: the chain line (sovereignty states the requirement, geolocation supplies the
  fact, geographic restrictions enforce), "Data residency: restricting where data may be stored ... supports data
  sovereignty compliance", the confusions line and the decision table rows ("Records must stay in the country" -> design
  for data sovereignty) all agree. Three lines still describe geographic restrictions as access only, and one of them
  gives a reason the new card contradicts:

1. Line 1243, replace
   "Geographic restrictions use that information as a control: access is allowed or blocked by country, region or a defined area, the last being called geofencing."
   with
   "Geographic restrictions use that information as a control: access is allowed or blocked by country, region or a defined area, the last being called geofencing, and storage can be limited to allowed regions."
2. Line 1264 (comparison table, "What it is" cell for Geographic restrictions), replace
   "Allowing or blocking access based on location"
   with
   "Allowing or blocking access, or limiting where data is stored, based on location"
3. Line 1272 (worked scenario), replace
   "Geographic restrictions is the closest wrong answer: that term describes blocking or allowing access by location, while the clue is a legal rule about where data is stored."
   with
   "Geographic restrictions is the closest wrong answer: they are a technical control that could enforce this rule, such as keeping storage in in-country regions, while the clue names the legal rule itself."
   (This is the one real contradiction: under the new card, geographic restrictions DO cover where data is stored, so
   the old reason is no longer true. The answer, data sovereignty, is unchanged.)

## Check 3: style: PASS
No dashes of any kind in the card (scanned). Plain words, no filler. No absolute a source contradicts: "can be bypassed
with VPNs" is hedged and matches the Microsoft proxy note; "one technical way to meet it" avoids claiming it is the only
way. No wording about what the real exam asks. Minor: keyPoints is now four clauses long; acceptable, no change required.

## Verdict
Card r9: approved. Chapter: apply the three replacements above in the next chapter pass (not edited here).
