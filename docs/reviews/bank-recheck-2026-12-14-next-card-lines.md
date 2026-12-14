# Card line changes behind the 2026-12-14 "next" bank re-check

This file sorts the 28 changed lines on 27 cards. They come from `c18-recheck.md`, plus the corrected i2-4-cf13f8ad line taken from `dev/careers/out/next/security-plus-sy0-701.json`. The question verdicts are in `bank-recheck-2026-12-14-next.json`.

The three classes:
- **HEDGE:** the line is only softened or qualified.
- **REWORD:** same facts, other words.
- **FACT:** a fact is weakened, removed, changed or added.

Totals: 18 HEDGE, 0 REWORD, 10 FACT.

## Every changed line

| Card | Line | Class | What changed |
|---|---|---|---|
| i1-4-ad6185df Blockchain | Example | FACT | The cryptocurrency and supply chain uses are gone; a made-up shipping consortium scenario shows the tamper evidence instead |
| i2-2-1c5ae044 SMS | Key Points | HEDGE | "In most places" now qualifies the claim that a text's sender is not proven |
| i2-3-61f00942 Memory injection | Key Points | HEDGE | "detected by EDR" became "EDR can detect it" |
| i2-3-5aa8abf4 XSS | Key Points | FACT | The main fix was output encoding; now framework protections and output encoding for the context are both main fixes |
| i2-3-8784cc77 Firmware | Definition | HEDGE | "Only the manufacturer can fix it" became "fixes normally come from the device or component manufacturer" |
| i2-3-820fe2b5 EOL | Definition | HEDGE | "normally" added before "stay unfixed" |
| i2-3-01cada93 Cloud | Key Points | FACT | "Most cloud breaches come from customer misconfiguration" became "misconfiguration is rated the most common cloud weakness", plus customer-controlled settings are the customer's job |
| i2-3-1e399052 Supply chain | Example | HEDGE | "every application" became "many applications" (Log4j) |
| i2-3-72607afc Service provider | Example | HEDGE | "every client's" became "many clients'" (made-up example) |
| i2-3-4153d393 Mobile | Key Points | HEDGE | "detects and blocks" became "can detect and block" |
| i2-3-602a2706 Jailbreaking | Example | HEDGE | "any app" became "apps" |
| i2-3-0a880ba1 Zero-day | Key Points | HEDGE | "often no signature", and signature tools "may miss" it |
| i2-4-cf13f8ad Ransomware | Example (corrected line) | FACT | Removed "per computer" and "doubling if not paid within three days"; added the countdown timer; the Europol count is kept as "at least 150 countries" |
| i2-4-96a9b23a Trojan | Definition | HEDGE | "usually relies on the user installing or running it" |
| i2-4-65272121 Logic bomb | Key Points | FACT | The 2013 South Korea case: "a logic bomb ... at a set time, taking ATMs offline" became "malware ... locking bank customers out of their online accounts; one variant waited for a set date and time" |
| i2-4-e8724fb2 RFID cloning | Key Points | FACT | The "$10 to $60" cloner price range is gone |
| i2-4-2bbd7772 Reflected DDoS | Key Points | HEDGE | "most real attacks" became "many real attacks" |
| i2-4-347bdabe Credential replay | Key Points | HEDGE | MFA is now qualified with "(against reuse of captured passwords)" |
| i2-4-018cc75e Malicious code | Example | FACT | The Magecart victim changed from an airline to an online shop |
| i2-4-65592187 Injection | Key Points | HEDGE | "caught by EDR" became "which EDR can catch" |
| i2-4-290bfb08 Forgery | Key Points | HEDGE | "unless a SameSite cookie setting blocks it" added |
| i2-4-0f55604e Directory traversal | Definition | FACT | "read" became "read, or sometimes write" |
| i2-4-d1d7e5a4 Password attacks | Key Points | HEDGE | "triggers lockout" became "can trigger lockout" |
| i2-4-e1e9db1e Brute force | Key Points | FACT | Offline cracking was "limited only by computing power"; now it is "slowed by computing limits, slow salted hashing and long passwords" (also "can trigger" lockout) |
| i2-4-51bdc35c Botnet / C2 | Key Points | HEDGE | Blocking known C2 "can cut bots off, though many have fallback channels or generated domains" |
| i2-4-c38bb400 Fileless | Key Points | HEDGE | Signature scanning "often misses" it, and other tools "can find" it |
| i2-4-dde8a1a9 Dictionary etc. | Example | HEDGE | "every account" became "many accounts" |
| i2-4-dde8a1a9 Dictionary etc. | Key Points | HEDGE | MFA and unique passwords now "largely stop" stuffing |

## FACT lines: are the new versions supported?

### i1-4-ad6185df Blockchain (Example)
- OLD: Example: Cryptocurrencies record transactions on a blockchain; supply chain systems use it to track goods.
- NEW: Example: Five shipping partners each keep a copy of a blockchain that logs every container handoff. When one partner quietly edits an old delivery date, that block's hash no longer matches the copy stored in the next block, and the other four copies expose the change.
- **Supported.** The scenario is made up. The mechanism it shows is NIST's own description: each block holds the previous header's hash, so an edited block changes every later hash and "makes it possible to easily detect and reject altered blocks" ([NIST IR 8202](https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf)).
- **What was lost:** the true, exam-relevant fact that cryptocurrencies run on blockchains. Question i1-4-ad6185df.2 still teaches it, so nothing breaks.

### i2-3-5aa8abf4 XSS (Key Points)
- OLD: ... main fix: output encoding; ...
- NEW: ... main fixes: framework protections and output encoding for the context; ...
- **Supported.** OWASP's [XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) starts with framework security and context-aware output encoding, and notes that frameworks have gaps.
- **Knock-on effect:** questions .6 and .9 still call encoding "the main fix". Both are marked REWRITE in the JSON.

### i2-3-01cada93 Cloud-specific vulnerabilities (Key Points)
- OLD: Most cloud breaches come from customer misconfiguration, not the provider; ...
- NEW: Misconfiguration is rated the most common cloud weakness, and the settings the customer controls are its job, not the provider's; ...
- **Supported.** NSA's "Mitigating Cloud Vulnerabilities" (22 Jan 2020) says "misconfiguration of cloud resources remains the most prevalent cloud vulnerability". It also rates shared tenancy and supply chain as the least prevalent ([SecurityWeek summary of the NSA report](https://www.securityweek.com/nsa-shares-guidance-mitigating-cloud-vulnerabilities)).
- **Not checked:** I did not open the NSA PDF itself this turn, only press coverage that quotes it.

### i2-4-cf13f8ad Ransomware (Example, corrected line)
- OLD: WannaCry (May 2017) hit more than 200,000 victims in more than 150 countries (Europol's estimate) and demanded about $300 in Bitcoin per computer, doubling if not paid within three days.
- NEW: WannaCry (May 2017) hit more than 200,000 victims in at least 150 countries (Europol's count at the time), and its ransom note demanded about $300 in Bitcoin, with a countdown timer.
- **Supported.** On 14 May 2017 Europol Director Rob Wainwright gave "more than 200,000 victims in at least 150 countries" as a provisional count ([Al Jazeera](https://www.aljazeera.com/news/2017/5/14/ransomware-attack-hit-200000-victims-in-150-countries), [Times of Israel](https://www.timesofisrael.com/friday-cyberattack-hit-200000-victims-in-over-150-countries/)). "Count at the time" is the right hedge.
- **Not checked:** I did not re-check the $300 and countdown timer details this turn.
- **Questions:** none of cf13f8ad's questions mention WannaCry or its numbers, so all 10 HOLD.

### i2-4-65272121 Logic bomb (Key Points) — needs a fix
- OLD: ... real case: in March 2013 a logic bomb at South Korean banks and broadcasters wiped drives and boot records at a set time, taking ATMs offline
- NEW: ... real case: in March 2013 malware at South Korean banks and broadcasters wiped drives and boot records, locking bank customers out of their online accounts; one variant waited for a set date and time before wiping, which is why it is often called a logic bomb
- **Mostly supported:**
  - Sophos's analysis shows Wiper B sleeps until 20 March 2013 14:00 and then overwrites the MBR, VBR and drives, while Wiper A does not check the time ([Sophos](https://www.sophos.com/research/wiper-malware-analysis-attacking-korean-financial-sector)). That supports "one variant waited for a set date and time".
  - Korea's Financial Services Commission confirms network failures at Nonghyup, Shinhan and Cheju banks ([FSC, 21 Mar 2013](https://fsc.go.kr/eng/pr010101/22018)).
- **Not supported:** "locking bank customers out of their online accounts" is not backed by a primary source I could read.
  - The FSC release mentions neither online banking nor ATMs.
  - [PBS NewsHour](https://www.pbs.org/newshour/classroom/posts/2013/04/south-korea-hit-hard-by-massive-cyber-attack) says "computer systems and ATMs at three of the country's largest banks stopped functioning", which supports the ATM detail the new line dropped.
  - One search summary attributes a two-hour Shinhan outage, covering online banking and ATMs, to an AP story. That page refused automated access (HTTP 403), so it is unverified.
  - "Locked out of accounts" also suggests account lockouts, which nobody reported.
- **Suggested wording:** "malware at South Korean banks and broadcasters wiped drives and boot records, knocking bank computer systems and ATMs out of service; one variant waited for a set date and time before wiping, which is why it is often called a logic bomb".
- **Questions:** none of the logic bomb questions cite this case, so all 10 HOLD.

### i2-4-e8724fb2 RFID cloning (Key Points)
- OLD: ... cheap handheld cloners for these unencrypted 125 kHz badges sell for roughly $10 to $60, ...
- NEW: ... cheap handheld cloners can copy these unencrypted 125 kHz badges, ...
- **Supported.** Removing a price range that goes stale is safe. The claim that remains is backed as follows:
  - IPVM reports the 125 kHz weakness cannot be fixed in firmware and that HID's answer is to migrate credentials ([IPVM](https://ipvm.com/reports/hid-125), [IPVM migration report](https://ipvm.com/reports/125khz-migration)).
  - HID markets Seos as not sending identifiers that could be cloned ([HID Seos](https://www.hidglobal.com/product-mix/seos)).
- **Weaker evidence:** IPVM is an industry analyst, not a primary source, and I found no HID page this turn that states outright that Prox cards can be cloned.

### i2-4-018cc75e Malicious code (Example)
- OLD: Example: Attackers injected card-skimming JavaScript into an airline's payment page, ... (a Magecart attack).
- NEW: Example: Attackers injected card-skimming JavaScript into an online shop's payment page, ... (a Magecart attack).
- **Supported.** In 2018 a Magecart skimmer ran on Newegg's checkout page for about a month, found by RiskIQ and Volexity ([SecurityWeek](https://www.securityweek.com/card-data-scraping-magecart-code-found-newegg), [The Register](https://www.theregister.com/2018/09/20/newegg_hacked_magecart)). The old airline case (British Airways) was also real, so this is a change of example, not a correction.

### i2-4-0f55604e Directory traversal (Definition)
- OLD: ... to read files outside the folder ...
- NEW: ... to read, or sometimes write, files outside the folder ...
- **Supported.** MITRE's [CWE-22](https://cwe.mitre.org/data/definitions/22.html) lists both reading and modifying files as impacts, for example adding an account to a password file.

### i2-4-e1e9db1e Brute force (Key Points)
- OLD: Online: slow and triggers account lockout; offline: no lockout, limited only by computing power; ...
- NEW: Online: slow and can trigger account lockout; offline: no lockout, slowed by computing limits, slow salted hashing and long passwords; ...
- **Supported.** NIST [SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html) requires stored passwords to resist offline attack by being salted and hashed with a costly function. It also says low-complexity secrets can still fall to dictionary or exhaustive search, so long passwords matter.
