# Bank 2.4 p4 check (primary-source facts)

Pass p4 on the 101 questions in the p4-only list of dev/careers/sources/security-plus-sy0-701/bank/2-4.json. Related: [review b1](bank-2-4-review-b1.md), [review r4](bank-2-4-review-r4.md).

## Totals

- p4 PASS: 101 of 101. FAIL: 0. n/v: 0.
- 86 questions make no claim beyond the course text (dev/careers/out/next/knowledge/d2b.md section 2.4 and the package cards i2-4-*); 15 needed an outside source, all confirmed.
- Two optional wording notes (no fact is wrong): bfab7689.7 option E why, 3a55667f.4 artifact line 2.
- Hash check: the 101 questions were hashed (sha256 of each question's JSON) at start and end; all identical (combined ae7b09cd054351d8...eff706). No other file edited.

## Sources read this run

- Microsoft Learn, vssadmin delete shadows: https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/vssadmin-delete-shadows
- MITRE ATT&CK T1490 Inhibit System Recovery: https://attack.mitre.org/techniques/T1490/
- Microsoft Learn, Hooks Overview (SetWindowsHookEx, WH_KEYBOARD_LL): https://learn.microsoft.com/en-us/windows/win32/winmsg/about-hooks
- Microsoft Learn, Secure boot: https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/oem-secure-boot
- NIST CSRC glossary, accountability: https://csrc.nist.gov/glossary/term/accountability
- CISA TA14-017A, UDP-Based Amplification Attacks: https://www.cisa.gov/news-events/alerts/2014/01/17/udp-based-amplification-attacks
- IANA service names and port numbers: https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.txt
- RFC 7766 (DNS over TCP): https://datatracker.ietf.org/doc/html/rfc7766
- RFC 2827 / BCP 38 (ingress filtering): https://datatracker.ietf.org/doc/html/rfc2827
- OWASP WSTG v4.2, Testing for LDAP Injection: https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/07-Input_Validation_Testing/06-Testing_for_LDAP_Injection/
- man7 crontab(5): https://man7.org/linux/man-pages/man5/crontab.5.html ; man7 passwd(5): https://man7.org/linux/man-pages/man5/passwd.5.html
- Anti-passback, vendor product documentation (two vendors, no standards definition found): https://help.verkada.com/access-control/access/configure-access-control-areas/secure-access-control-areas-with-anti-passback and https://docs.supremainc.com/en/platform/biostar_x/settings-advanced-ac-apb

## Course chapter

No chapter sentence found wrong or too absolute among those the questions rely on. Checked against sources: the CISA amplification figures (DNS 28 to 54, NTP about 557, memcached 10,000 to 51,000) match TA14-017A; "TCP ... rare exceptions exist" matches RFC 7766 and known TCP reflection. Not checked this run: the 2013 South Korea wiper date-trigger sentence, WannaCry, PMF mandatory in WPA3 (no question here depends on them beyond course text).

## Per question

| id | p4 | claims checked and source |
|---|---|---|
| i2-4-0e97f8b5.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-0e97f8b5.9 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-cf13f8ad.1 | PASS | Accountability = actions traced uniquely to the entity: NIST CSRC glossary (SP 800-12 Rev. 1, CNSSI 4009). Rest course text. |
| i2-4-cf13f8ad.6 | PASS | `vssadmin delete shadows /all /quiet`: /all deletes all shadow copies, /quiet suppresses messages, deleted copies lose previous versions and restore points (Microsoft Learn vssadmin delete shadows); the exact command is a listed ransomware procedure for Inhibit System Recovery (MITRE ATT&CK T1490). Rest course text. |
| i2-4-96a9b23a.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-2b3c7b1d.4 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-2b3c7b1d.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-2b3c7b1d.7 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-2b3c7b1d.9 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-2110785a.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-2110785a.2 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-2110785a.6 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-2110785a.8 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-c096651a.6 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-c096651a.8 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-bfab7689.6 | PASS | SetWindowsHookEx installs hook procedures; WH_KEYBOARD_LL monitors keyboard input events (Microsoft Learn, Hooks Overview). Rest course text. |
| i2-4-bfab7689.7 | PASS | Course text for the two keylogger forms. Note (no fix required): option E why calls a network tap "an on-path technique"; a passive tap reads traffic in the path but does not relay or change it. Optional safer why: "A network tap reads traffic on the cable, not what is typed." |
| i2-4-65272121.4 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-65272121.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-65272121.6 | PASS | Cron field order minute, hour, day of month, month, day of week, so `0 2 * * *` runs daily at 02:00 (man7 crontab(5)). Shell test reads as stated. Rest course text. |
| i2-4-1cc7ed5a.3 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-1cc7ed5a.4 | PASS | Secure Boot: firmware checks the signature of each piece of boot software at startup (Microsoft Learn, Secure boot); nothing in it removes code already present, so the why holds. Rest course text. |
| i2-4-1cc7ed5a.8 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-7f6b3bb0.2 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-7f6b3bb0.3 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-7f6b3bb0.8 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-cd6298dd.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-e8724fb2.3 | PASS | Anti-passback requires an exit before the same credential re-enters an area, to stop badge pass-back (Verkada access control docs; Suprema BioStar X docs). It does not stop a badge being read. Rest course text. |
| i2-4-e8724fb2.4 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-e8724fb2.7 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-cb64fc0e.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-cb64fc0e.1 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-cb64fc0e.4 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-cb64fc0e.6 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-182a478a.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-182a478a.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-182a478a.7 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-182a478a.8 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-0690524d.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-0690524d.1 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-0690524d.2 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-0690524d.6 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-91be0d0b.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-91be0d0b.1 | PASS | Course text; CISA figures also confirmed: DNS 28 to 54, NTP 556.9, memcached 10,000 to 51,000 (CISA TA14-017A). |
| i2-4-91be0d0b.4 | PASS | Course text; ranking confirmed by CISA TA14-017A (memcached 10,000 to 51,000 > NTP 556.9 > DNS 28 to 54). |
| i2-4-91be0d0b.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-91be0d0b.9 | PASS | IANA registry: domain 53, ntp 123, snmp 161; memcached reflection via UDP/TCP port 11211 (CISA TA14-017A). So neither memcached nor SNMP answers from 53. |
| i2-4-2bbd7772.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-2bbd7772.1 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-2bbd7772.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-2bbd7772.9 | PASS | "DNS can run over TCP": RFC 7766 section 5, all general-purpose DNS implementations MUST support UDP and TCP. Rest course text. |
| i2-4-845c48e2.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-845c48e2.1 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-845c48e2.3 | PASS | Ingress filtering drops packets whose source is outside the expected prefix (RFC 2827 / BCP 38). Rest course text. |
| i2-4-845c48e2.4 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-845c48e2.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-845c48e2.6 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-845c48e2.9 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-fc7c77b6.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-fc7c77b6.2 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-fc7c77b6.3 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-fc7c77b6.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-fc7c77b6.7 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-fc7c77b6.9 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-f9828ba1.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-f9828ba1.1 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-f9828ba1.4 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-f9828ba1.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-f9828ba1.6 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-f9828ba1.9 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-347bdabe.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-347bdabe.1 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-347bdabe.2 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-347bdabe.3 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-347bdabe.9 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-018cc75e.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-018cc75e.4 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-018cc75e.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-018cc75e.7 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-018cc75e.8 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-b842e26b.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-b842e26b.1 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-b842e26b.2 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-b842e26b.4 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-b842e26b.7 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-65592187.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-65592187.1 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-65592187.3 | PASS | `*)(uid=*))(|(uid=*` is the OWASP WSTG v4.2 LDAP injection login-bypass example, making the filter always true. Rest course text. |
| i2-4-65592187.4 | PASS | /etc/passwd is named "passwd - password file" (man7 passwd(5)). Rest course text. |
| i2-4-65592187.5 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-65592187.6 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-65592187.8 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-65592187.9 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-3a55667f.0 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-3a55667f.1 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-3a55667f.2 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-3a55667f.3 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-3a55667f.4 | PASS | Course text ("crash dumps showing access violations", crash then new shell). Note: the log mixes the Windows-style term "access violation" with /bin/sh; "access violation" is also a generic name for an invalid memory access, so not wrong. Optional realism tweak to line 2: "worker crashed (segmentation fault)" with the why unchanged. |
| i2-4-3a55667f.6 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-3a55667f.8 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
| i2-4-3a55667f.9 | PASS | Every claim is in the course text (d2b.md 2.4 or the package cards); nothing beyond it to check. |
