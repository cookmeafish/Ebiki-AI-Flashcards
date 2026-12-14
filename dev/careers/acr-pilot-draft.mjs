// Writes the domain 1 pilot of dev/careers/sources/<id>/bank/acr.json (D4.2a). Drafted near misses; reviewers check.
import fs from 'node:fs'
const root = new URL('../..', import.meta.url).pathname.replace(/\/$/, '')
const { fnv } = await import(root + '/src/features/legends/hash.js')
const pkg = JSON.parse(fs.readFileSync(root + '/public/careers/security-plus-sy0-701.json', 'utf8'))
const byId = new Map(pkg.areas.flatMap((a) => a.acronyms || []).map((e) => [e.id, e]))
// id -> [ [context, wrong x3] per meaning, in the entry's expansion order ]
const D = {
  'acr-tls': [['', 'Transport Link Security', 'Transfer Layer Security', 'Trusted Layer Security']],
  'acr-aaa': [['', 'Authentication, Authorization, and Assurance', 'Authentication, Authorization, and Archiving', 'Assurance, Authorization, and Accountability']],
  'acr-pki': [['', 'Private Key Infrastructure', 'Public Key Integration', 'Public Key Identity']],
  'acr-tpm': [['', 'Trusted Protection Module', 'Trusted Platform Manager', 'Total Platform Module']],
  'acr-hsm': [['', 'Hardware Storage Module', 'Hardware Security Manager', 'Hybrid Security Module']],
  'acr-cia': [['', 'Confidentiality, Integrity, Authentication', 'Confidentiality, Identity, Availability', 'Control, Integrity, Availability']],
  'acr-crl': [['', 'Certificate Renewal List', 'Certificate Revocation Log', 'Credential Revocation List']],
  'acr-ocsp': [['', 'Online Certificate Signing Protocol', 'Open Certificate Status Protocol', 'Online Credential Status Protocol']],
  'acr-csr': [['', 'Certificate Submission Record', 'Certificate Storage Request', 'Credential Signing Request']],
  'acr-ca': [['', 'Certificate Agent', 'Credential Authority', 'Certificate Administrator']],
  'acr-aes': [['', 'Advanced Encryption System', 'Automated Encryption Standard', 'Applied Encryption Standard']],
  'acr-sha': [['', 'Secure Hash Authentication', 'Standard Hash Algorithm', 'Signed Hash Algorithm']],
  'acr-rsa': [['', 'Rivest, Shannon, & Adleman', 'Rivest, Shamir, & Anderson', 'Ritchie, Shamir, & Adleman']],
  'acr-ecc': [['', 'Elliptic Curve Certificates', 'Encrypted Curve Cryptography', 'Elliptic Cipher Cryptography']],
  'acr-psk': [['', 'Private Shared Key', 'Pre-signed Key', 'Public Shared Key']],
  'acr-des': [['', 'Data Encryption System', 'Digital Encoding Standard', 'Data Encoding Standard']],
  'acr-tacacs-': [['', 'Terminal Authentication Controller Access-Control System Plus', 'Trusted Access Controller Access-Control System Plus', 'Terminal Access Controller Authentication-Control System Plus']],
  'acr-irp': [['', 'Incident Recovery Plan', 'Incident Reporting Plan', 'Intrusion Response Plan']],
  'acr-nfc': [['', 'Near Field Connection', 'Network Field Communication', 'Near Frequency Communication']],
  'acr-rc4': [['', 'Rapid Cipher version 4', 'Random Cipher version 4', 'Rivest Cryptography version 4']],
  'acr-hmac': [['', 'Hash-based Message Access Code', 'Hash-based Message Authentication Cipher', 'Hash-based Media Authentication Code']],
  'acr-ra': [['when lost encryption keys are restored', 'Recovery Authority', 'Restore Agent', 'Retrieval Agent'],
    ['in certificate issuing', 'Revocation Authority', 'Request Authority', 'Renewal Authority']],
  'acr-san': [['for shared disk arrays', 'Storage Access Network', 'Shared Area Network', 'Secure Area Network'],
    ['in a certificate\'s fields', 'Subject Alias Name', 'Secondary Alternative Name', 'Signed Alternative Name']],
  'acr-dhe': [['', 'Diffie-Hellman Encryption', 'Diffie-Hellman Extended', 'Diffie-Hellman Enhanced']],
  'acr-ecdhe': [['', 'Elliptic Curve Diffie-Hellman Encryption', 'Elliptic Curve Diffie-Hellman Extended', 'Elliptic Curve Diffie-Hellman Enhanced']],
  'acr-pfs': [['', 'Perfect Forward Signature', 'Public Forward Secrecy', 'Perfect Final Secrecy']],
  'acr-gcm': [['', 'Galois Cipher Mode', 'Galois Chain Mode', 'Generic Counter Mode']],
  'acr-iv': [['', 'Integrity Vector', 'Identity Vector', 'Isolation Vector']],
  'acr-bgp': [['', 'Border Gateway Policy', 'Basic Gateway Protocol', 'Boundary Gateway Protocol']],
  'acr-ecdsa': [['', 'Elliptic Curve Digital Security Algorithm', 'Elliptic Curve Data Signature Algorithm', 'Encrypted Curve Digital Signature Algorithm']],
  'acr-mbr': [['', 'Main Boot Record', 'Master Backup Record', 'Master Boot Registry']],
  'acr-tgt': [['', 'Ticket Generating Ticket', 'Token Granting Ticket', 'Ticket Granting Token']],
  'acr-efs': [['', 'Enhanced File System', 'Encrypted File Storage', 'External File System']],
  'acr-ntfs': [['', 'New Technology File Storage', 'Network Transfer File System', 'New Trusted File System']],
  'acr-pbkdf2': [['', 'Password-based Key Derivation Format 2', 'Password-based Key Distribution Function 2', 'Password-bound Key Derivation Function 2']],
  'acr-cctv': [['', 'Closed-circuit Transmission', 'Closed-camera Television', 'Central-circuit Television']],
  'acr-cbc': [['', 'Cipher Byte Chaining', 'Cipher Block Coding', 'Code Block Chaining']],
  'acr-cfb': [['', 'Cipher Forwarding', 'Code Feedback', 'Cipher Filtering']],
  'acr-cto': [['', 'Chief Threat Officer', 'Chief Testing Officer', 'Chief Telemetry Officer']],
  'acr-dsa': [['', 'Digital Security Algorithm', 'Data Signature Algorithm', 'Digital Signing Authority']],
  'acr-esn': [['', 'Electronic Security Number', 'Encrypted Serial Number', 'Embedded Serial Number']],
  'acr-gre': [['', 'General Routing Encapsulation', 'Generic Routing Encryption', 'Generic Relay Encapsulation']],
  'acr-idf': [['', 'Internal Distribution Frame', 'Intermediate Data Frame', 'Independent Distribution Frame']],
  'acr-kek': [['', 'Key Encoding Key', 'Key Escrow Key', 'Key Expiration Key']],
  'acr-mdf': [['', 'Main Data Frame', 'Main Delivery Frame', 'Main Division Frame']],
  'acr-mschap': [['', 'Microsoft Challenge Handshake Access Protocol', 'Microsoft Client Handshake Authentication Protocol', 'Microsoft Challenge Hash Authentication Protocol']],
  'acr-p2p': [['', 'Pair to Pair', 'Peer to Proxy', 'Port to Port']],
  'acr-pbx': [['', 'Public Branch Exchange', 'Private Billing Exchange', 'Private Bridge Exchange']],
  'acr-ptz': [['', 'Pan-track-zoom', 'Position-tilt-zoom', 'Pan-tilt-zone']],
  'acr-rtbh': [['', 'Routing Triggered Black Hole', 'Remotely Tracked Black Hole', 'Remotely Triggered Blocking Host']],
  'acr-scep': [['', 'Simple Certificate Exchange Protocol', 'Secure Certificate Enrollment Protocol', 'Simple Credential Enrollment Protocol']],
  'acr-soc-ulu': [['', 'Security on Chip', 'System on Card', 'Storage on Chip']],
  'acr-tsig': [['', 'Transfer Signature', 'Transaction Security', 'Trusted Signature']],
  'acr-uav': [['', 'Unmanned Autonomous Vehicle', 'Unattended Aerial Vehicle', 'Unmanned Aerial Viewer']],
  'acr-utp': [['', 'Unsecured Twisted Pair', 'Unshielded Twin Pair', 'Unshielded Twisted Port']],
  'acr-vba': [['', 'Visual Basic for Automation', 'Virtual Basic for Applications', 'Visual Builder for Applications']],
  'acr-vtc': [['', 'Voice Teleconferencing', 'Video Telecasting', 'Virtual Teleconferencing']],
  'acr-xor': [['', 'Extended Or', 'Exclusive One', 'Exclusive Order']],
}
// Not covered (typed recall only): acr-p12 (PKCS #12 has no letters to keep), acr-usb-otg (On the Go: initials fall away).
const questions = []
for (const [acr, metas] of Object.entries(D)) {
  const e = byId.get(acr); if (!e) throw new Error('unknown ' + acr)
  if (metas.length !== e.expansions.length) throw new Error('meanings ' + acr)
  const sig = fnv(e.expansions.join('\u0001'))
  metas.forEach(([context, ...wrong], i) => questions.push({ id: `${acr}.${i}`, acr, answer: e.expansions[i], context, wrong, sig }))
}
const out = root + '/dev/careers/sources/security-plus-sy0-701/bank/acr.json'
fs.writeFileSync(out, JSON.stringify({ course: 'security-plus-sy0-701', format: 1, pilot: 'domain 1', skipped: { 'acr-p12': 'PKCS #12: no letters to keep', 'acr-usb-otg': 'On the Go: the initials fall away' }, questions }, null, 1) + '\n')
console.log(questions.length, 'questions ->', out)
