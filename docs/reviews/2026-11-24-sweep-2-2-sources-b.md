# Sweep 2.2 (b): five doubted claims, checked 2026-11-24

Files checked (not edited):
- dev/careers/sources/security-plus-sy0-701/cards/d2-cards.r10.json (obj 2.2)
- dev/careers/sources/security-plus-sy0-701/knowledge/d2a-knowledge.r14.md (section 2.2)

Summary: 2 small fixes (claims 1 and 3), 3 fine (2, 4, 5).

## 1. SMS card: "SMS has no built-in sender authentication": OVERSTATED (small)

Where: card "Short Message Service (SMS) (threat vector)", keyPoints.

What the sources say:
- 3GPP TS 23.040 v17.2.0 (ETSI TS 123 040, read as PDF this session). The network does authenticate the sending phone: the error list includes "Illegal Subscriber: The PLMN rejects the short message TPDU because the MS failed authentication." But TP-OA is only the "Address of the originating SME", and an SME can be a gateway or an application, so the origin address can be text such as an alphanumeric name. The spec admits spoofing is possible and adds detection on top, not protection: the MT Correlation ID helps with "detection of "fake" and "spoofed" SMs". It also warns that the Reply Address element "might open the door to potential abuse".
- arXiv 2310.11052v3 (an SMS origin spoofing study): "the originating number of an SMS can be spoofed". It also says spoofing "depends on the MNO's delivery technology or security policies", with SMPP used in its test.
- Scamwatch (Australian government): unregistered sender IDs "will show as 'Unverified'". That label is a national add-on registry, not part of the SMS protocol.

Verdict: the point is right. The person receiving a text gets no proof of who sent it, and the name or number shown can be faked. But "no built-in sender authentication" is too broad: the network does authenticate a phone sending from its own SIM. Spoofing comes in through gateways, bulk senders and interconnects that set their own origin address.

Exact current text:
"SMS has no built-in sender authentication, so spoofing is easy; mobile screens hide full URLs; attack name: smishing"

Replacement:
"The sender name or number on a text is not proven to the person receiving it, so it is easy to fake; mobile screens hide full URLs; attack name: smishing"

## 2. Voice card: "caller ID is easily spoofed": FINE

Where: card "Voice call (threat vector)", keyPoints (also the Vishing card and the chapter, which say "can be spoofed" or "is not proof of identity").

What the sources say:
- FCC "Caller ID Spoofing" consumer guide (fcc.gov/consumers/guides/spoofing, read with curl, reviewed 2024-11-13): "Spoofing is when a caller deliberately falsifies the information transmitted to your caller ID display"; "You may not be able to tell right away if an incoming call is spoofed."
- FCC "Combating Spoofed Robocalls with Caller ID Authentication" (fcc.gov/call-authentication, read with curl): STIR/SHAKEN "erodes the ability of callers to illegally spoof a caller ID". It works only "for calls carried over Internet Protocol (IP) networks", and "the STIR/SHAKEN framework is only operational in IP networks".
- RFC 8224: without cryptographic signing, "the recipient of a SIP request has no way to verify that the From header field has been populated appropriately". RFC 8588: attestation has three levels (full, partial, gateway), because the phone network still "has calls with no authentication".

Verdict: true for the exam and for the world. STIR/SHAKEN makes spoofing harder on US IP networks, but it does not cover non-IP or many foreign routes, and it labels calls rather than blocking them. Caller ID is still easy to fake and is not proof of identity. No change needed. Optional wording if a writer wants to avoid "easily": "caller ID can be faked and is not proof of who is calling".

## 3. Chapter, removable media: two sentences

### 3a. "blocking storage alone does not stop it (device control and port controls do)": OVERSTATED in the parenthesis

Where: chapter line 344.

What the sources say:
- The first half is right. A keystroke injector presents itself as a keyboard (a HID device), not as storage, so blocking storage does not touch it.
- arXiv 2409.12850 (USBIPS, read as PDF this session): the Hermes attack "copies all attributes that are in the allowlist of the USB firewall product. This attack method limits the effectiveness of firewall-based mechanisms." It also says "Allowlisting-based methods, such as USBGuard and USBFilter, have limited effectiveness in thwarting cross-layer attacks."
- So device control that allows devices by their identifiers can be fooled by a device copying an approved keyboard. Device control and port controls reduce the risk; they do not reliably "stop" it.

Exact current text:
"Removable device is a vector; a USB keystroke injector is a malicious hardware device, not storage, so blocking storage alone does not stop it (device control and port controls do)."

Replacement:
"Removable device is a vector; a USB keystroke injector is a malicious hardware device that acts as a keyboard, not storage, so blocking storage alone does not stop it. Device control rules for keyboards and other device types, disabled or locked ports, and watching for odd typing help, though a device that copies an approved keyboard's identity can still slip past simple allow lists."

### 3b. "An air gap protects only until someone carries a drive across it.": OVERSTATED (small)

Where: chapter line 342.

What the sources say:
- NIST SP 800-82r3 (read as PDF this session): "relying on traditional measures (e.g., air gaps) is not enough to protect such systems from cyber attacks." Removable media is one way across an isolated network, but not the only one. The same document lists connections added over time, and the card's own Stuxnet example shows drives as one such path.
- The sentence says the gap holds "only until" a drive crosses, which suggests drives are the one way in, and that the gap stops nothing once a drive has crossed. Both readings go too far.

Exact current text:
"An air gap protects only until someone carries a drive across it."

Replacement:
"An air gap does not stop malware that a person carries across it on a drive."

## 4. Bluetooth card and chapter: BlueBorne reached non-discoverable devices; "patching matters more than hiding": FINE

Where: Bluetooth card keyPoints; chapter lines 429 and 433.

What the sources say:
- CERT/CC VU#240311 (kb.cert.org, read this session): "An unauthenticated, remote attacker may be able to obtain private information". Patches are listed for Windows, iOS, the Linux kernel and Android, and "Affected users should consider disabling Bluetooth on affected devices if Bluetooth is unused or unnecessary." The page does not mention discoverable mode.
- Armis's own white paper was NOT read (armis.com/research/blueborne returned 403; go.armis.com white paper PDF returned a login page). Its key sentence was read as quoted in Bitdefender's 2017 report (bitdefender.com, read this session): "The attack does not require the targeted device to be set on discoverable mode or to be paired to the attacker's device." Malwarebytes Labs 2017 (read this session) says the same: "devices are susceptible even when Bluetooth is in non-discoverable mode". It adds that the attacker still needs the device's address, which sniffing hardware makes easy to collect.
- NIST SP 800-121r2 upd1 (read as PDF this session) still recommends making devices "undiscoverable and remain undiscoverable except as needed for pairing" (checklist item 18) and says "Discoverable and/or connectable devices are prone to attack" (vulnerability 25). Hiding a device is good advice; it is just not enough.

Verdict: accurate. The chapter already credits the claim to "the researchers who found the flaws", which fits, since the primary source was read only through quotes. "Patching (or turning Bluetooth off) protects more than hiding" matches CERT/CC's fixes (patch; else turn Bluetooth off). It does not contradict NIST, which treats hiding as one layer. No change needed.

## 5. Chapter, 802.1X: unauthorized port "passes essentially only authentication frames": FINE

Where: chapter line 415.

What the sources say:
- Extreme Networks SLX-OS docs, "Controlled and uncontrolled ports" (read this session): "The uncontrolled port allows only EAPOL frames to be exchanged between the client and the authenticator." "The controlled port is in the unauthorized state and allows no traffic to pass through."
- Cisco IOS "Configuring IEEE 802.1X Port-Based Authentication" (15-E guide, read this session): an unauthorized port that is not a voice VLAN port "disallows all ingress traffic except for IEEE 802.1X authentication, Cisco Discovery Protocol (CDP), and STP packets". A voice VLAN port also "allows VoIP traffic" before authentication.

Verdict: accurate. "Essentially only" covers the small control-protocol exceptions (CDP, STP) some switches add. Not covered, and not needed at this level: deployments that open more on purpose (voice VLAN, MAC authentication bypass, guest VLANs, low-impact or monitor modes). The IEEE 802.1X standard itself was not read (paywalled); two vendor docs stand in for it. No change needed.

## Pages that failed
- fcc.gov/robotext-scams-rise: 403 (both WebFetch and curl).
- fcc.gov/call-authentication: 403 on WebFetch; read with curl instead.
- web.archive.org: the fetch tool cannot reach it.
- armis.com/research/blueborne: 403. go.armis.com BlueBorne white paper: login page.
- smartnation.gov.sg/initiatives/ssir: 404. comreg.ie sender ID registry: 307 redirect, not followed. ncsc.gov.uk scam-text page: 404.
- NIST SP 800-111 and a CISA removable-media page were not needed in the end and were not read.
- 3GPP TS 24.011 (where the relay-layer origin address is set): the ETSI URL tried returned 404, so how the network fills in the origin address for a phone was not checked against that spec.
