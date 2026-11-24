# Question bank 2.2, review A: pass 1 (accuracy, CONTESTED) and pass 3 (clarity and format), 165 questions

Reviewer: an agent that did not write or earlier review these questions. Date: 2026-11-24. File
`dev/careers/sources/security-plus-sy0-701/bank/2-2.json`, the 165 questions whose ids are in the blind set `blind-a22-1`
(cards a91a6faa, c4741f77, 1c5ae044, 8b495cdb, 691ab9ea, 05a2b6bb, ca2f801f, 5e6ce1db, 4037b670, 8b31aa6a, 52b7c44c,
307fa1c4, 14b90d03, 3daafe07, e2b7ce9e, 0ea4ef17, d05d1d80.0 to .4). Each stem, ask and correct option was compared by word
overlap against every question in `bank/*.json` (1-1 to 2-2) and the close pairs read by hand. No question, stamp or
bank file was edited; bank-stamp.mjs was not run.
Related: [2.2 source sweep](2026-11-24-sweep-2-2-sources.md), [2.2 sweep b](2026-11-24-sweep-2-2-sources-b.md),
[2.1 review A](bank-2-1-review-a.md), [2.1 round 2](bank-2-1-round2.md), [plan](../plans/2026-11-16-exam-format-questions.md).

## Sources read
- Cards with obj 2.2 in `cards/d2-cards.r12.json` (the 17 cards above, corrected wording) and the package ids in
  `public/careers/security-plus-sy0-701.json`.
- `public/careers/security-plus-sy0-701/knowledge/d2a.md` section 2.2 (lines 240 to 460 read whole; the rest by search).
- The two 2.2 sweep logs and the quotes they record (MSRC WannaCry, RFC 7489, 3GPP TS 23.040, arXiv 2409.12850 USBIPS,
  NIST SP 800-82r3, CERT/CC VU#240311, FCC caller ID pages, Wi-Fi Alliance). No primary page was re-opened this
  session; every FAIL rests on the corrected chapter or card plus the sweep's quoted source.

## Totals
| Result | Count |
|---|---|
| Reviewed | 165 |
| PASS both passes | 153 |
| FAIL | 12 |
| of which pass 1 (an absolute the sweeps corrected, restated) | 8 (1c5ae044.2, .3, .7, .9; 5e6ce1db.3, .4, .7; 4037b670.2) |
| of which pass 3 (same decision and scene as another question; explain/option mismatch) | 4 (691ab9ea.4, 691ab9ea.7, ca2f801f.2, d05d1d80.3) |

## Patterns
1. **The old SMS line survived in four questions** (1c5ae044.2, .3, .7, .9): "SMS has no built-in sender authentication".
   Sweep b (3GPP TS 23.040: the network authenticates the sending phone; the origin address shown can be set by a
   gateway) replaced it on the card with "the sender name or number on a text is not proven to the person receiving it".
   In 1c5ae044.3 it is the key option itself.
2. **Removable media absolutes** (5e6ce1db.3 explain "device control and port controls do"; 5e6ce1db.4 "stops ... is
   refused"; 5e6ce1db.7 explain "An air gap protects only until"): arXiv 2409.12850 (a device copying an approved
   keyboard's identity passes allow lists) and NIST SP 800-82r3, as recorded in sweep b; chapter lines 342 and 344.
3. **"For good"** (4037b670.2 ask and explain): chapter line 245 now says each removal shrinks the surface "until a change or
   reinstall adds it back".
4. **Same decision, near scene**: 691ab9ea.4 vs i1-4-7f91bf9e.3 (malware pulls code from a public picture's pixel data:
   which technique); ca2f801f.2 vs i2-2-ae80dcbc.3 (help desk call from an "executive" wanting an urgent reset, caller ID
   matches, key call back on the number on file); 691ab9ea.7 vs 691ab9ea.2 (and .6): "every mailed picture" vs "the sign is
   hidden script", three times on one card.

## Flags given to this review
| Item | Verdict | Reason |
|---|---|---|
| 691ab9ea.3 image vs file for a scripted SVG (blind solver; writer IMG.3) | PASS | BEST with File-based marked partly true, runner and edge. Chapter line 314: "File-based means the payload rides inside a file; image-based is a special case using pictures", and the image-based card's own example is a scripted SVG attachment. The stem already logs email as the channel, so email is not a fair answer. |
| 5e6ce1db.1 cable-connected phone as removable (blind solver) | PASS | Chapter line 334: "USB drives, external disks, memory cards and even phones connected by cable". The other three options are clearly other vectors. |
| a91a6faa.8 voice as a message channel (blind solver) | PASS | The objective and the card list message-based as email, SMS and IM; voice call is its own vector (chapter table line 701). |
| 05a2b6bb.9 email also correct (writer FILE.9) | PASS | Stem: "Her report must name the vector of the payload itself"; the Email why says so. |
| 5e6ce1db.4 device control vs a spoofed device ID (writer REM.4) | FAIL | The key is still the right choice among the four, but the stem ("stops unknown USB gadgets ... from working") and why ("refused too") restate the absolute sweep b removed. Fix keeps the key and names the limit. |
| 691ab9ea.6 code that ran vs the redirect (writer IMG.6) | PASS | The ask is "the sign that marks this as an image-based attack"; the page load is the result and its why says so. |
| e2b7ce9e.3 bluesnarfing vs BlueBorne (writer BT.3) | PASS | BlueBorne is not an option; data taken from a discoverable phone without pairing is bluesnarfing, and Bluejacking (push) is the near miss. |
| SMS questions with the old sender line (writer) | FAIL x4 | 1c5ae044.2, .3, .7, .9 (fixes below). No other question in this set carries it. |
| Other corrected absolutes (DMARC "stops spoofing", BEC "only", built-in accounts "published", MSP "every", "open forever") | none found | c4741f77.3 and .6 match the corrected chapter line 268; 52b7c44c.* say "normally" or "regular"; no MSP or BEC question is in this set. |

## Per question
PASS (p1 and p3), 153:
i2-2-a91a6faa.0 i2-2-a91a6faa.1 i2-2-a91a6faa.2 i2-2-a91a6faa.3 i2-2-a91a6faa.4 i2-2-a91a6faa.5 i2-2-a91a6faa.6 i2-2-a91a6faa.7 i2-2-a91a6faa.8 i2-2-a91a6faa.9 i2-2-c4741f77.0 i2-2-c4741f77.1 i2-2-c4741f77.2 i2-2-c4741f77.3 i2-2-c4741f77.4 i2-2-c4741f77.5 i2-2-c4741f77.6 i2-2-c4741f77.7 i2-2-c4741f77.8 i2-2-c4741f77.9 i2-2-1c5ae044.0 i2-2-1c5ae044.1 i2-2-1c5ae044.4 i2-2-1c5ae044.5 i2-2-1c5ae044.6 i2-2-1c5ae044.8 i2-2-8b495cdb.0 i2-2-8b495cdb.1 i2-2-8b495cdb.2 i2-2-8b495cdb.3 i2-2-8b495cdb.4 i2-2-8b495cdb.5 i2-2-8b495cdb.6 i2-2-8b495cdb.7 i2-2-8b495cdb.8 i2-2-8b495cdb.9 i2-2-691ab9ea.0 i2-2-691ab9ea.1 i2-2-691ab9ea.2 i2-2-691ab9ea.3 i2-2-691ab9ea.5 i2-2-691ab9ea.6 i2-2-691ab9ea.8 i2-2-691ab9ea.9 i2-2-05a2b6bb.0 i2-2-05a2b6bb.1 i2-2-05a2b6bb.2 i2-2-05a2b6bb.3 i2-2-05a2b6bb.4 i2-2-05a2b6bb.5 i2-2-05a2b6bb.6 i2-2-05a2b6bb.7 i2-2-05a2b6bb.8 i2-2-05a2b6bb.9 i2-2-ca2f801f.0 i2-2-ca2f801f.1 i2-2-ca2f801f.3 i2-2-ca2f801f.4 i2-2-ca2f801f.5 i2-2-ca2f801f.6 i2-2-ca2f801f.7 i2-2-ca2f801f.8 i2-2-ca2f801f.9 i2-2-5e6ce1db.0 i2-2-5e6ce1db.1 i2-2-5e6ce1db.2 i2-2-5e6ce1db.5 i2-2-5e6ce1db.6 i2-2-5e6ce1db.8 i2-2-5e6ce1db.9 i2-2-4037b670.0 i2-2-4037b670.1 i2-2-4037b670.3 i2-2-4037b670.4 i2-2-4037b670.5 i2-2-4037b670.6 i2-2-4037b670.7 i2-2-4037b670.8 i2-2-4037b670.9 i2-2-8b31aa6a.0 i2-2-8b31aa6a.1 i2-2-8b31aa6a.2 i2-2-8b31aa6a.3 i2-2-8b31aa6a.4 i2-2-8b31aa6a.5 i2-2-8b31aa6a.6 i2-2-8b31aa6a.7 i2-2-8b31aa6a.8 i2-2-8b31aa6a.9 i2-2-52b7c44c.0 i2-2-52b7c44c.1 i2-2-52b7c44c.2 i2-2-52b7c44c.3 i2-2-52b7c44c.4 i2-2-52b7c44c.5 i2-2-52b7c44c.6 i2-2-52b7c44c.7 i2-2-52b7c44c.8 i2-2-52b7c44c.9 i2-2-307fa1c4.0 i2-2-307fa1c4.1 i2-2-307fa1c4.2 i2-2-307fa1c4.3 i2-2-307fa1c4.4 i2-2-307fa1c4.5 i2-2-307fa1c4.6 i2-2-307fa1c4.7 i2-2-307fa1c4.8 i2-2-307fa1c4.9 i2-2-14b90d03.0 i2-2-14b90d03.1 i2-2-14b90d03.2 i2-2-14b90d03.3 i2-2-14b90d03.4 i2-2-14b90d03.5 i2-2-14b90d03.6 i2-2-14b90d03.7 i2-2-14b90d03.8 i2-2-14b90d03.9 i2-2-3daafe07.0 i2-2-3daafe07.1 i2-2-3daafe07.2 i2-2-3daafe07.3 i2-2-3daafe07.4 i2-2-3daafe07.5 i2-2-3daafe07.6 i2-2-3daafe07.7 i2-2-3daafe07.8 i2-2-3daafe07.9 i2-2-e2b7ce9e.0 i2-2-e2b7ce9e.1 i2-2-e2b7ce9e.2 i2-2-e2b7ce9e.3 i2-2-e2b7ce9e.4 i2-2-e2b7ce9e.5 i2-2-e2b7ce9e.6 i2-2-e2b7ce9e.7 i2-2-e2b7ce9e.8 i2-2-e2b7ce9e.9 i2-2-0ea4ef17.0 i2-2-0ea4ef17.1 i2-2-0ea4ef17.2 i2-2-0ea4ef17.3 i2-2-0ea4ef17.4 i2-2-0ea4ef17.5 i2-2-0ea4ef17.6 i2-2-0ea4ef17.7 i2-2-0ea4ef17.8 i2-2-0ea4ef17.9 i2-2-d05d1d80.0 i2-2-d05d1d80.1 i2-2-d05d1d80.2 i2-2-d05d1d80.4

Notes on passes (no change required):
- 52b7c44c.4: explain "Only an upgrade or replacement removes it" matches chapter step 4, but the chapter's line 378 also
  allows "a rare emergency fix". Optional: "The flaw normally stays until the system is upgraded or replaced."
- a91a6faa.9: option 0 why "Mail filtering is the most common filter" is an unsourced ranking. Optional: "Mail filters are
  common; nothing makes filtering work on chat only."
- 8b31aa6a.7: key "A PayPortal breach reaches every user who connects" follows the card ("one compromised central system
  reaches every user"). Optional softening: "can reach".
- 4037b670.5 and .9 both rule out Unsupported because a fix exists; scenes (cashier browser vs print server with a
  changed password) and the deciding trap differ.
- 1c5ae044.4 and 8b495cdb.8 both move a chat lure off the SMS label; one is a consumer messenger with a CEO photo, the
  other the term "smishing" in a company chat tool.
- e2b7ce9e.2 and .9 both name bluejacking; .9's trap is the smishing label.

### FAILs with exact fixes
| id | p1 | p3 | problem | exact fix |
|---|---|---|---|---|
| i2-2-1c5ae044.2 | FAIL | PASS | options[2].why: "SMS has no built-in sender authentication" (sweep b, 3GPP TS 23.040). | options[2].why: "The sender name or number on a text is not proven to the reader, so it can be faked." |
| i2-2-1c5ae044.3 | FAIL | PASS | The key option text, its why and the explain all state the old line. | options[1].t: "The sender name on a text can be faked"; options[1].why: "The name or number a text shows is not proven to the person receiving it, so an attacker can set it to the district's name."; explain: "The sender name or number on a text is not proven to the person receiving it, so it is easy to fake and proves nothing on its own." |
| i2-2-1c5ae044.7 | FAIL | PASS | Key why, option 3 why and explain state the old line. | options[2].why: "Sender records apply to email only; they do not reach texts, and the sender name on a text is not proven to the reader."; options[3].why: "Encryption is not the reason; the records simply cover mail, not texts."; explain: "Sender authentication records protect email and do not reach texts. The sender name on a text is not proven to the reader, so a text can show the marina's name whatever records the mail domain has." |
| i2-2-1c5ae044.9 | FAIL | PASS | options[3].why states the old line. | options[3].why: "The sender name on a text is not proven to the reader and is easy to fake, so a matching name proves nothing." |
| i2-2-5e6ce1db.3 | FAIL | PASS | Explain "device control and port controls do" (sweep b 3a: a gadget copying an approved keyboard passes allow lists, arXiv 2409.12850). | explain: "Some USB devices act as keyboards (keystroke injection), so blocking storage alone does not stop them. Device control rules for keyboards, locked ports and watching for odd typing help, though a gadget that copies an approved keyboard's identity can slip past simple allow lists." |
| i2-2-5e6ce1db.4 | FAIL | PASS | Stem "stops unknown USB gadgets of any kind from working" plus key why "is refused too" claim device control stops injectors (same source). Key stays. | stem: "After finding a keystroke injection gadget under a teller's desk, the IT lead at a savings bank wants a control that refuses USB gadgets IT has not approved, of any kind."; detail: "refuses USB gadgets IT has not approved, of any kind"; options[2].why: "Device control limits which USB devices may connect, so an unapproved keyboard gadget is refused too, though one that copies an approved device's identity can still slip past."; explain: "A keystroke injector is not storage, so storage blocks and autorun settings miss it. Device control, which allows only approved devices, covers keyboard-like gadgets too, though a gadget that copies an approved device's identity can slip past simple allow lists." |
| i2-2-5e6ce1db.7 | FAIL | PASS | Explain "An air gap protects only until someone carries a drive across it" (sweep b 3b, NIST SP 800-82r3; chapter line 342 now reworded). | explain: "An air gap does not stop malware that a person carries across it on a drive. With no outside connection, removable media is the likely path in." |
| i2-2-4037b670.2 | FAIL | PASS | Ask and explain say removal shrinks the surface "for good" (chapter line 245 corrected: "until a change or reinstall adds it back"). | ask: "Which action takes these programs out of the attack surface?"; explain: "Removing unneeded software shrinks the attack surface until something reinstalls it, so later checks confirm it stays gone. Watching or working around it leaves the flaws in place." |
| i2-2-691ab9ea.4 | PASS | FAIL | Same decision and near scene as i1-4-7f91bf9e.3 (malware fetches a normal picture from a public site and reads its next stage from the pixel data; ask: which technique; key Steganography). Replace (slot, kind, level 2, pick 1 kept). | stem: "A malware analyst at a sports apparel maker sees a loader fetch an ordinary looking PNG banner from a public site and pull its next stage out of the picture's pixel data, instead of downloading a program directly."; ask: "Which of the following does the attacker gain by hiding the code in a picture?"; options: [ {t: "The download looks like ordinary picture traffic", ok: true, item: "i2-2-691ab9ea", why: "People and many filters treat pictures as harmless, so fetching a picture draws less attention than downloading a program."}, {t: "The code can no longer be found by any tool", ok: false, item: null, why: "A tool that knows the method can pull hidden code out; the gain is that the traffic looks normal."}, {t: "The picture runs the code when it is viewed", ok: false, item: null, why: "A PNG holds pixels, not script; the loader, not a viewer, pulled the code out and ran it."}, {t: "The banner opens a listening port on the PC", ok: false, item: "i2-2-0ea4ef17", why: "Nothing listens here; the loader reached out and pulled the picture down."} ]; detail: "pull its next stage out of the picture's pixel data, instead of downloading a program directly"; explain: "Steganography hides code inside an ordinary looking image, so the download looks like picture traffic, which people and many filters treat as harmless. The loader, not the picture, runs the code." |
| i2-2-691ab9ea.7 | PASS | FAIL | Same decision as 691ab9ea.2 (alert on every mailed picture vs script behavior) and .6: "every mailed picture" vs "the sign is hidden script" asked three times on one card; .2 and .7 share the scene (a lead proposing a rule for every picture that arrives by mail). Replace with the fix decision (chapter line 295, table line 699). Slot, kind, level 1, pick 1 kept. | stem: "A security engineer at an architecture firm learns that a mailed 'site_plan.svg' opened in a browser and ran a script. The mail filter treats SVG files like ordinary photos."; ask: "Which change to the filter addresses this?"; options: [ {t: "Handle SVGs as active content in a sandbox", ok: true, item: "i2-2-691ab9ea", why: "An SVG is XML that can carry script, so treating it as active content and opening it in a sandbox catches what a photo check misses."}, {t: "Block attachments above a set file size", ok: false, item: null, why: "Size says nothing about script, and a scripted SVG can be very small."}, {t: "Allow SVG files only from known senders", ok: false, item: null, why: "A known sender's account can be hijacked, and the file can still carry script."}, {t: "Scan only the message body for links", ok: false, item: null, why: "The script sat in the attachment, so a body scan misses it."} ]; detail: "The mail filter treats SVG files like ordinary photos"; explain: "An SVG is text in XML that can hold script, so a filter that treats it like a photo lets it through. Treating SVG like active content and sandboxing attachments close that gap." |
| i2-2-ca2f801f.2 | PASS | FAIL | Same decision and scene as i2-2-ae80dcbc.3 (help desk, caller posing as a leader who needs an urgent reset, caller ID matches, key: call back on the number on file; both have a "confirm the number" trap). Replace here unless the other reviewer replaces ae80dcbc.3. Slot, kind, level 1, pick 1 kept. | stem: "A telecom lead at a pharmacy chain finds that calls to the prescription line drop mid-conversation and some never ring through. An outsider had changed the VoIP call routing to block them."; ask: "Which voice call threat does this describe?"; options: [ {t: "Call tampering", ok: true, item: "i2-2-ca2f801f", why: "Disrupting or denying calls is call tampering, here done by changing the call routing."}, {t: "War dialing", ok: false, item: "i2-2-ca2f801f", why: "War dialing dials out across number ranges to find systems that answer; here calls to the line were cut or blocked."}, {t: "Spam over internet telephony", ok: false, item: "i2-2-ca2f801f", why: "SPIT floods lines with automated spam calls; here real calls were cut or never arrived."}, {t: "Callback phishing", ok: false, item: "i2-2-ca2f801f", why: "Callback phishing gets a victim to phone the attacker's number; nothing here tricks a caller."} ]; detail: "An outsider had changed the VoIP call routing to block them"; explain: "Call tampering disrupts or denies calls, such as by changing VoIP call routing. War dialing searches number ranges, SPIT is automated spam calls, and callback phishing gets the victim to place the call." |
| i2-2-d05d1d80.3 | PASS | FAIL | Explain names "switching the device off", which is not an option; the options are a firmware update, a port scan and a factory reset. | explain: "The card says to change default credentials at installation. A firmware update, a port scan or a factory reset leaves the published login working." |

## Not verified
- No primary source page was opened this session; FAILs rest on the corrected card and chapter and on the quotes the
  two 2.2 sweep logs record.
- The three replacement questions have not been built (`build-bank.mjs`) or blind solved; option lengths were checked by
  hand (largest ratio about 1.3; the ca2f801f.2 options are single terms, like ca2f801f.3).
- Call tampering appears only in the voice call card's keyPoints; the chapter's voice section was not read for a fuller
  definition.
- Cross-bank scene checks used word overlap on stem, ask and key (threshold 0.28) plus reading; a same-decision pair in
  different words could still be missed.
