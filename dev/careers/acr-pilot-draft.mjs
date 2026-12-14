// Builds the island 1 pilot of dev/careers/sources/<id>/bank/acr.json (plan D4.2a) from hand-written ALTERNATE WORDS
// per word position, so the three wrong options do not all sit one word away from the answer (that made the answer
// the option sharing the most words: 83% found it with no knowledge). Each question takes one of three SHAPES in
// rotation: answer in the middle (three one-word changes), a wrong option in the middle (two further changes from
// it), or a chain (each option one change from the next). Prints the word-share leak measurement (plan D4.2a, A7).
import fs from 'node:fs'
const root = new URL('../..', import.meta.url).pathname.replace(/\/$/, '')
const { fnv } = await import(root + '/src/features/legends/hash.js')
const { spellsAcronym } = await import(root + '/dev/careers/acr-spells.mjs')
const pkg = JSON.parse(fs.readFileSync(root + '/public/careers/security-plus-sy0-701.json', 'utf8'))
const byId = new Map(pkg.areas.flatMap((a) => a.acronyms || []).map((e) => [e.id, e]))
const SKIP = new Set(['and', 'of', 'the', 'for', 'to', 'in', 'on', 'a'])

// id -> one entry per meaning: [context, alts per initial-bearing word (null = keep)]. Every alternate starts with the
// same letter as the word it replaces; reviewed against being a real expansion (plan D4.2a p2/p4).
const D = {
  'acr-tls': [['', [['Transfer', 'Trusted'], ['Link', 'Level'], ['Service', 'Scheme']]]],
  'acr-aaa': [['', [['Assurance', 'Attestation'], ['Approval', 'Allocation'], ['Archiving', 'Alerting']]]],
  'acr-pki': [['', [['Private', 'Protected'], ['Keystore', 'Kernel'], ['Integration', 'Identity']]]],
  'acr-tpm': [['', [['Total', 'Tamper'], ['Protection', 'Processor'], ['Manager', 'Monitor']]]],
  'acr-hsm': [['', [['Hybrid', 'Hosted'], ['Storage', 'Signing'], ['Manager', 'Monitor']]]],
  'acr-cia': [['', [['Control', 'Classification'], ['Identity', 'Isolation'], ['Authentication', 'Accountability']]]],
  'acr-crl': [['', [['Credential', 'Cryptographic'], ['Renewal', 'Registration'], ['Log', 'Ledger']]]],
  'acr-ocsp': [['', [['Open', 'Offline'], ['Credential', 'Cipher'], ['Signing', 'Session'], ['Policy', 'Process']]]],
  'acr-csr': [['', [['Credential', 'Cipher'], ['Storage', 'Submission'], ['Record', 'Registry']]]],
  'acr-ca': [['', [['Credential', 'Configuration'], ['Agent', 'Administrator']]]],
  'acr-aes': [['', [['Automated', 'Applied'], ['Exchange', 'Encoding'], ['System', 'Scheme']]]],
  'acr-sha': [['', [['Standard', 'Signed'], ['Header', 'Hybrid'], ['Archive', 'Agent']]]],
  'acr-rsa': [['', [['Ritchie', 'Rogers'], ['Shannon', 'Schneier'], ['Anderson', 'Atkins']]]],
  'acr-ecc': [['', [['Encrypted', 'Exponential'], ['Cipher', 'Circle'], ['Certificates', 'Checksum']]]],
  'acr-psk': [['', [['Port', 'Pass'], ['signed', 'synced'], ['Keyring', 'Kit']]]],
  'acr-des': [['', [['Dynamic', 'Direct'], ['Encoding', 'Exchange'], ['System', 'Scheme']]]],
  'acr-tacacs-': [['', [['Trusted', 'Transport'], null, ['Configuration', 'Connection'], null, null, ['Service', 'Scheme'], null]]],
  'acr-irp': [['', [['Intrusion', 'Internal'], ['Recovery', 'Reporting'], ['Portfolio', 'Pipeline']]]],
  'acr-nfc': [['', [['Network', 'Narrow'], ['Frequency', 'Format'], ['Connection', 'Channel']]]],
  'acr-rc4': [['', [['Rapid', 'Random'], ['Checksum', 'Compression'], ['variant', 'value'], null]]],
  'acr-hmac': [['', [['Header', 'Hybrid'], null, ['Media', 'Memory'], ['Access', 'Assurance'], ['Cipher', 'Check']]]],
  'acr-ra': [['when lost encryption keys are restored', [['Restore', 'Retrieval'], ['Authority', 'Archive']]],
    ['in certificate issuing', [['Request', 'Renewal'], ['Archive', 'Assembly']]]],
  'acr-san': [['for shared disk arrays', [['Secure', 'Shared'], ['Access', 'Aggregate'], ['Node', 'Namespace']]],
    ['in a certificate\'s fields', [['Secondary', 'Signed'], ['Alias', 'Additional'], ['Node', 'Notation']]]],
  'acr-dhe': [['', [['Dixon', 'Dalton'], ['Hoffman', 'Hartman'], ['Envelope', 'Extended']]]],
  'acr-ecdhe': [['', [['Encrypted', 'Exponential'], ['Cipher', 'Chain'], null, null, ['Enhanced', 'Embedded']]]],
  'acr-pfs': [['', [['Persistent', 'Private'], ['Fixed', 'Final'], ['Signature', 'Session']]]],
  'acr-gcm': [['', [['Generic', 'Global'], ['Cipher', 'Chain'], ['Method', 'Mask']]]],
  'acr-iv': [['', [['Integrity', 'Identity'], ['Variable', 'Verifier']]]],
  'acr-bgp': [['', [['Boundary', 'Basic'], ['Group', 'Grid'], ['Policy', 'Process']]]],
  'acr-ecdsa': [['', [['Encrypted', 'Exponential'], ['Cipher', 'Circle'], ['Data', 'Distributed'], ['Security', 'Secure'], ['Authority', 'Architecture']]]],
  'acr-mbr': [['', [['Main', 'Machine'], ['Backup', 'Binary'], ['Registry', 'Region']]]],
  'acr-tgt': [['', [['Token', 'Trust'], ['Generating', 'Gateway'], ['Table', 'Token']]]],
  'acr-efs': [['', [['Enhanced', 'External'], ['Format', 'Folder'], ['Storage', 'Service']]]],
  'acr-ntfs': [['', [['Network', 'Native'], ['Transfer', 'Trusted'], ['Format', 'Folder'], ['Storage', 'Service']]]],
  'acr-pbkdf2': [['', [['Protocol', 'Private'], null, ['Kernel', 'Keyring'], ['Distribution', 'Delivery'], ['Format', 'Filter'], null]]],
  'acr-cctv': [['', [['Central', 'Controlled'], ['camera', 'channel'], ['Teleview', 'Televising']]]],
  'acr-cbc': [['', [['Code', 'Checksum'], ['Byte', 'Buffer'], ['Coding', 'Compression']]]],
  'acr-cfb': [['', [['Code', 'Checksum'], ['Forward Block', 'Filter Block']]]],
  'acr-cto': [['', [['Central', 'Corporate'], ['Threat', 'Testing'], ['Operator', 'Overseer']]]],
  'acr-dsa': [['', [['Data', 'Distributed'], ['Security', 'Signing'], ['Authority', 'Architecture']]]],
  'acr-esn': [['', [['Encrypted', 'Embedded'], ['Security', 'System'], ['Node', 'Name']]]],
  'acr-gre': [['', [['General', 'Global'], ['Relay', 'Remote'], ['Encryption', 'Exchange']]]],
  'acr-idf': [['', [['Internal', 'Independent'], ['Data', 'Delivery'], ['Fabric', 'Field']]]],
  'acr-kek': [['', [['Kernel', 'Keyring'], ['Encoding', 'Escrow'], ['Kernel', 'Keyring']]]],
  'acr-mdf': [['', [['Middle', 'Mesh'], ['Data', 'Delivery'], ['Fabric', 'Field']]]],
  'acr-mschap': [['', [null, ['Client', 'Cipher'], ['Hash', 'Header'], ['Access', 'Assurance'], ['Process', 'Policy']]]],
  'acr-p2p': [['', [['Pair', 'Port'], ['Proxy', 'Path']]]],
  'acr-pbx': [['', [['Public', 'Protected'], ['Bridge', 'Billing'], ['Extension', 'Express']]]],
  'acr-ptz': [['', [['Pivot', 'Push'], ['track', 'turn'], ['zone', 'zero']]]],
  'acr-rtbh': [['', [['Routing', 'Randomly'], ['Tracked', 'Timed'], ['Blocking', 'Bounded'], ['Host', 'Header']]]],
  'acr-scep': [['', [['Signed', 'Staged'], ['Credential', 'Cipher'], ['Exchange', 'Escrow'], ['Policy', 'Process']]]],
  'acr-soc-ulu': [['in hardware design', [['Security', 'Storage'], ['Card', 'Circuit']]]],
  'acr-tsig': [['', [['Transfer', 'Trusted'], ['Signal', 'Sigma']]]],
  'acr-uav': [['', [['Unattended', 'Unified'], ['Acoustic', 'Arctic'], ['Vector', 'Venture']]]],
  'acr-utp': [['', [['Unsecured', 'Uncoated'], ['Twin', 'Tangled'], ['Port', 'Patch']]]],
  'acr-vba': [['', [['Virtual', 'Vector'], ['Builder', 'Binary'], ['Automation', 'Analytics']]]],
  'acr-vtc': [['', [['Venue', 'Vocal'], ['Telecasting', 'Teleconnecting']]]],
  'acr-xor': [['', [['Extended', 'Exempt'], ['Order', 'Origin']]]],
}
const SKIPPED = {
  'acr-p12': 'Written "PKCS #12": its letters do not spell out words, so there is nothing to vary.',
  'acr-usb-otg': 'Written "USB On the Go": "on" and "the" carry no letter, so options cannot keep the letters.',
}

const tokens = (s) => s.split(/([\s,\-&]+)/)
const slots = (toks) => toks.map((t, i) => (i % 2 === 0 && t && !SKIP.has(t.toLowerCase()) ? i : -1)).filter((i) => i >= 0)
function build(answer, alts, h) {
  const toks = tokens(answer); const pos = slots(toks)
  if (alts.length !== pos.length) throw new Error(`alts ${answer}: ${alts.length} for ${pos.length} words`)
  const P = pos.map((p, k) => ({ p, a: alts[k] })).filter((x) => x.a)
  const r = Math.floor(h / 3) % P.length; const [x, y, z] = [P[r], P[(r + 1) % P.length], P.length > 2 ? P[(r + 2) % P.length] : null]
  const sub = (base, at, w) => { const t = [...base]; t[at.p] = w; return t }
  const A = toks; const shape = ['center', 'hub', 'chain'][h % 3]
  let o
  if (shape === 'center') o = [sub(A, x, x.a[0]), sub(A, y, y.a[0]), z ? sub(A, z, z.a[0]) : sub(A, x, x.a[1])]
  else if (shape === 'hub') { const B = sub(A, x, x.a[0]); o = [B, sub(B, y, y.a[0]), z ? sub(B, z, z.a[0]) : sub(B, y, y.a[1])] }
  else { const B = sub(A, x, x.a[0]); const C = sub(B, y, y.a[0]); o = [B, C, z ? sub(C, z, z.a[0]) : sub(C, x, x.a[1])] }
  return { shape, wrong: o.map((t) => t.join('')) }
}
const questions = []
const SALT = process.env.ACR_SALT || ''
for (const [acr, metas] of Object.entries(D)) {
  const e = byId.get(acr); if (!e) throw new Error('unknown ' + acr)
  if (metas.length !== e.expansions.length) throw new Error('meanings ' + acr)
  const sig = fnv(e.expansions.join('\u0001'))
  metas.forEach(([context, alts], i) => {
    const { shape, wrong } = build(e.expansions[i], alts, parseInt(fnv(`${acr}.${i}${SALT}`), 36))
    for (const w of wrong) if (!spellsAcronym(e.acronym, w)) throw new Error(`A2: "${w}" cannot spell ${e.acronym}`)
    questions.push({ id: `${acr}.${i}`, acr, answer: e.expansions[i], context, wrong, sig, shape })
  })
}
// THE WORD-SHARE LEAK (A7): score each option by the words it shares with the other options; how often does the
// highest (or lowest) score pick the answer? Ties split.
const fold = (s) => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
function rule(q, pickMax) {
  const opts = [q.answer, ...q.wrong].map((s) => new Set(fold(s)))
  const sc = opts.map((a, i) => opts.reduce((m, b, j) => (i === j ? m : m + [...a].filter((w) => b.has(w)).length), 0))
  const best = pickMax ? Math.max(...sc) : Math.min(...sc)
  const tied = sc.map((s, i) => (s === best ? i : -1)).filter((i) => i >= 0)
  return tied.includes(0) ? 1 / tied.length : 0
}
const rate = (pickMax) => questions.reduce((m, q) => m + rule(q, pickMax), 0) / questions.length
const oneSwap = (a, b) => { const x = a.split(/[\s,\-&]+/), y = b.split(/[\s,\-&]+/); return x.length === y.length && x.filter((w, i) => w !== y[i]).length === 1 }
function nbRule(q, pick) {
  const o = [q.answer, ...q.wrong]; const nb = o.map((a, i) => o.filter((b, j) => i !== j && oneSwap(a, b)).length)
  const tied = pick === 'hub' ? nb.map((v, i) => (v === Math.max(...nb) ? i : -1)) : nb.map((v, i) => (v === 1 ? i : -1))
  const t = tied.filter((i) => i >= 0); return t.length ? (t.includes(0) ? 1 / t.length : 0) : 0.25
}
const nbRate = (pick) => questions.reduce((m, q) => m + nbRule(q, pick), 0) / questions.length
const out = root + '/dev/careers/sources/security-plus-sy0-701/bank/acr.json'
const scope = 'pilot: the acronyms the package assigns to island 1 (General Security Concepts) by where its cards use them; the public list has no domains'
fs.writeFileSync(out, JSON.stringify({ course: 'security-plus-sy0-701', format: 1, scope, skipped: SKIPPED,
  questions: questions.map(({ shape, ...q }) => q) }, null, 1) + '\n')
console.log(questions.length, 'questions ->', out)
console.log('shapes', Object.entries(questions.reduce((m, q) => ((m[q.shape] = (m[q.shape] || 0) + 1), m), {})))
console.log(`picks the answer: most-shared ${(100 * rate(true)).toFixed(1)}%, least-shared ${(100 * rate(false)).toFixed(1)}%, hub ${(100 * nbRate('hub')).toFixed(1)}%, chain end ${(100 * nbRate('end')).toFixed(1)}% (chance 25%)`)
