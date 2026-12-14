// The acronym choice bank's code checks (plan docs/plans/2026-11-16-exam-format-questions.md D4.2a, A1 to A4,
// A6 and A7). Invented acronyms, plus two real course acronyms for the per-item A7 case.
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import { spellsAcronym, acrSig, checkAcrQuestions, wordShareLeak, ACR_LEAK_MAX } from './acrChecks.js'

const ACRS = [
  { id: 'acr-zqp', acronym: 'ZQP', expansions: ['Zonal Query Protocol'] },
  { id: 'acr-mrk', acronym: 'MRK', expansions: ['Managed Relay Key', 'Message Routing Kernel'] },
  { id: 'acr-dgx', acronym: 'DGX', expansions: ['Data Gate Exchange'], listed: ['Digital Gate Exchange'] },
  { id: 'acr-qra', acronym: 'QRA', expansions: ['Quill, Reed, & Ash'] },
  { id: 'acr-pkx', acronym: 'PKX', expansions: ['Pre-keyed Exchange'] },
]
const q = (over = {}) => ({ id: 'acr-zqp.0', acr: 'acr-zqp', answer: 'Zonal Query Protocol', context: '',
  wrong: ['Zonal Quota Protocol', 'Zone Query Protocol', 'Zonal Query Profile'], sig: acrSig(ACRS[0]), ...over })
const codes = (qs) => checkAcrQuestions(qs, ACRS).map((f) => f.code)

describe('spellsAcronym (A2): the words give every letter of the acronym, in order', () => {
  it('a word gives its first letter, then any later letters in order; a word may give none, but the first gives the first', () => {
    expect(spellsAcronym('ZQP', 'Zonal Query Protocol')).toBe(true)
    expect(spellsAcronym('QRA', 'Quill, Reed, & Ash')).toBe(true)
    expect(spellsAcronym('MSB', 'Moonstone Bay')).toBe(true) // "Moonstone" carries M and S
    expect(spellsAcronym('KC4', 'Kelp Cipher version 4')).toBe(true)
    expect(spellsAcronym('SoK', 'Shell on Kelp')).toBe(true)
    expect(spellsAcronym('ZQP', 'Query Zonal Protocol')).toBe(false)
  })
  it('X from a word starting "ex" or "cross", a digit run from the number or its number word, "+" from "Plus"', () => {
    expect(spellsAcronym('XQ', 'Exterior Quay')).toBe(true)
    expect(spellsAcronym('XQ', 'Cross-quay')).toBe(true)
    expect(spellsAcronym('R2R', 'Reef to Reef')).toBe(true)
    expect(spellsAcronym('KEL-256', 'Kelp Exchange Layer 256-bit')).toBe(true)
    expect(spellsAcronym('KAB+', 'Kelp Access Board Plus')).toBe(true)
  })
  it('THE SIX THE FIRST RULE MISSED (each drops a letter carried inside a word): all fail', () => {
    expect(spellsAcronym('VTC', 'Venue Transmission')).toBe(false)
    expect(spellsAcronym('CCTV', 'Closed-camera Transmission')).toBe(false)
    expect(spellsAcronym('CFB', 'Cipher Forwarding')).toBe(false)
    expect(spellsAcronym('CFB', 'Cipher Filtering')).toBe(false)
    expect(spellsAcronym('XOR', 'Extended Output')).toBe(false)
    expect(spellsAcronym('TSIG', 'Transaction Security')).toBe(false)
    // and their real answers pass
    for (const [a, t] of [['VTC', 'Video Teleconferencing'], ['CCTV', 'Closed-circuit Television'], ['CFB', 'Cipher Feedback'], ['XOR', 'Exclusive Or'], ['TSIG', 'Transaction Signature']]) expect(spellsAcronym(a, t)).toBe(true)
  })
})

describe('checkAcrQuestions', () => {
  it('a clean question passes', () => expect(codes([q()])).toEqual([]))
  it('A1 shape: exactly 3 non-empty string wrong options, no dash or <, a known acronym, an answer that is one of its expansions', () => {
    expect(codes([q({ wrong: ['Zonal Quota Protocol', 'Zone Query Protocol'] })])).toContain('A1')
    expect(codes([q({ wrong: ['Zonal Quota Protocol', 'Zone Query Protocol', 7] })])).toContain('A1')
    expect(codes([q({ wrong: ['Zonal Quota Protocol', 'Zone Query — Protocol', 'Zonal Query Profile'] })])).toContain('A1')
    expect(codes([q({ wrong: ['Zonal Quota Protocol', 'Zone <b>Query</b> Protocol', 'Zonal Query Profile'] })])).toContain('A1')
    expect(codes([q({ acr: 'acr-nope' })])).toContain('A1')
    expect(codes([q({ answer: 'Zonal Quiet Protocol' })])).toContain('A1')
  })
  it('A1 context: required exactly when the acronym has 2+ meanings, and never a word of the answer', () => {
    const two = { id: 'acr-mrk.0', acr: 'acr-mrk', answer: 'Managed Relay Key', context: 'in courier networks',
      wrong: ['Managed Relay Kit', 'Mapped Relay Key', 'Managed Route Key'], sig: acrSig(ACRS[1]) }
    expect(codes([two])).toEqual([])
    expect(codes([{ ...two, context: '' }])).toContain('A1')
    expect(codes([{ ...two, context: 'for relay networks' }])).toContain('A1')
    expect(codes([q({ context: 'in queries' })])).toContain('A1')
  })
  it('A1 context: 2 to 6 words, and a string (review 2026-12-14: the build checks both, the first port did not)', () => {
    const two = { id: 'acr-mrk.0', acr: 'acr-mrk', answer: 'Managed Relay Key', context: 'in courier networks',
      wrong: ['Managed Relay Kit', 'Mapped Relay Key', 'Managed Route Key'], sig: acrSig(ACRS[1]) }
    expect(codes([{ ...two, context: 'couriers' }])).toContain('A1')
    expect(codes([{ ...two, context: 'in the field of busy courier networks today' }])).toContain('A1')
    expect(codes([{ ...two, context: 'in busy courier networks today' }])).toEqual([])
    expect(codes([q({ context: 5 })])).toContain('A1')
  })
  it('wordShareLeak never crashes on a bad question (it skips it)', () => {
    expect(() => wordShareLeak([null, { answer: 5, wrong: ['a', 'b', 'c'] }, q()])).not.toThrow()
    expect(wordShareLeak([null, q()])).toEqual(wordShareLeak([q()]))
  })
  it('A2: every wrong option spells the acronym (spellsAcronym)', () => {
    expect(codes([q({ wrong: ['Zonal Quota Protocol', 'Zone Query Protocol', 'Zonal Request Protocol'] })])).toContain('A2')
    expect(codes([q({ wrong: ['Zonal Quota Protocol', 'Zone Query Protocol', 'Zonal Quarter'] })])).toContain('A2')
  })
  it('A3 never right: not the answer, not each other, not any expansion or listed spelling of any acronym (by meaning)', () => {
    expect(codes([q({ wrong: ['Zonal Quota Protocol', 'The Zonal Query Protocols', 'Zonal Query Profile'] })])).toContain('A3')
    expect(codes([q({ wrong: ['Zonal Quota Protocol', 'Zonal Quota Protocol', 'Zonal Query Profile'] })])).toContain('A3')
    const dgx = { id: 'acr-dgx.0', acr: 'acr-dgx', answer: 'Data Gate Exchange', context: '', sig: acrSig(ACRS[2]),
      wrong: ['Digital Gate Exchange', 'Data Grid Exchange', 'Data Gate Export'] }
    expect(codes([dgx])).toContain('A3')
    const mrk = { id: 'acr-mrk.0', acr: 'acr-mrk', answer: 'Managed Relay Key', context: 'in courier networks', sig: acrSig(ACRS[1]),
      wrong: ['Message Routing Kernel', 'Mapped Relay Key', 'Managed Route Key'] }
    expect(codes([mrk])).toContain('A3')
  })
  it('A4 parallel: word count within 1 and length within 40% of the answer', () => {
    expect(codes([q({ wrong: ['Zonal Quota Protocol', 'Zone Query Protocol', 'Zonal Quite Unusually Long Query Protocol'] })])).toContain('A4')
    expect(codes([q({ wrong: ['Zonal Quota Protocol', 'Zone Query Protocol', 'Z Q Pro'] })])).toContain('A4')
  })
  it('A4 case tell: no option is the only one with a capitalised word where the others are lower case', () => {
    // the answer alone capitalised at word 2
    expect(codes([q({ wrong: ['Zonal quota Protocol', 'Zone quarry Protocol', 'Zonal query Profile'] })])).toContain('A4')
    // a wrong option alone capitalised at word 2 (an answer with a lower-case word: "Pre-keyed Exchange")
    const pkx = { id: 'acr-pkx.0', acr: 'acr-pkx', answer: 'Pre-keyed Exchange', context: '', sig: acrSig(ACRS[4]),
      wrong: ['Pre-Keyed Exchequer', 'Pre-keyed Expanse', 'Pro-keyed Exchange'] }
    expect(checkAcrQuestions([pkx], ACRS).some((f) => f.code === 'A4' && f.msg.includes('Pre-Keyed Exchequer'))).toBe(true)
    expect(checkAcrQuestions([{ ...pkx, wrong: ['Pre-kept Exchequer', 'Pre-keyed Expanse', 'Pro-keyed Exchange'] }], ACRS).map((f) => f.code)).not.toContain('A4')
    // two capitalised at a position: no single tell
    expect(codes([q({ wrong: ['Zonal Quota Protocol', 'Zone query Protocol', 'Zonal query Profile'] })])).not.toContain('A4')
    // the reverse: the only LOWER-case option where the other three are capitalised (review 2026-12-14)
    expect(codes([q({ wrong: ['Zonal quota Protocol', 'Zone Query Protocol', 'Zonal Query Profile'] })])).toContain('A4')
    // only letters count: words starting with a digit or a symbol are no tell (review 2026-12-14)
    const caseTell = (x) => checkAcrQuestions([x], ACRS).filter((f) => f.code === 'A4' && / at word \d/.test(f.msg))
    expect(caseTell(q({ wrong: ['Zonal 3 Protocol', 'Zone & Protocol', 'Zonal ( Protocol'] }))).toEqual([])
    // options of different word counts shift the positions: not judged by case (word count has its own A4 rule)
    expect(caseTell(q({ wrong: ['Zonal and quota Protocol', 'Zone and query Protocol', 'Zonal and query Profile'] }))).toEqual([])
    // a malformed question (not exactly 3 wrong options) gets A1, never extra case findings
    expect(caseTell(q({ wrong: [] }))).toEqual([])
    expect(caseTell(q({ wrong: ['zonal quota protocol'] }))).toEqual([])
  })
  it('the shipped Security+ bank passes every check (the build runs these same checks)', () => {
    const read = (p) => JSON.parse(fs.readFileSync(new URL(`../../../../public/careers/${p}`, import.meta.url), 'utf8'))
    const acronyms = read('security-plus-sy0-701.json').areas.flatMap((a) => a.acronyms || [])
    const { questions } = read('security-plus-sy0-701/bank/acr.json')
    expect(questions.length).toBeGreaterThan(300)
    expect(checkAcrQuestions(questions, acronyms)).toEqual([])
  })
  it('A6 sig: must equal acrSig of the package entry (a changed list drops the question)', () => {
    expect(codes([q({ sig: 'zzz' })])).toContain('A6')
    expect(acrSig(ACRS[0])).toBe(acrSig({ ...ACRS[0], tier: 'must' }))
    expect(acrSig(ACRS[0])).not.toBe(acrSig({ ...ACRS[0], expansions: ['Zonal Query Protocols'] }))
  })
  it('A1 context: also required when another acronym has the same letters in another case', () => {
    const acrs = [...ACRS, { id: 'acr-zqp-uul', acronym: 'ZQp', expansions: ['Zonal Query pipe'] }]
    expect(checkAcrQuestions([q()], acrs).map((f) => f.code)).toContain('A1')
    expect(checkAcrQuestions([q({ context: 'in tide charts' })], acrs).map((f) => f.code)).not.toContain('A1')
  })
  it('A7 word-share leak: over 20+ questions, neither the most-shared nor the least-shared option may find the answer over ACR_LEAK_MAX', () => {
    expect(ACR_LEAK_MAX).toBe(0.35)
    // every wrong option one word from the answer: the answer shares the most words every time
    const center = Array.from({ length: 20 }, () => q())
    expect(wordShareLeak(center).most).toBe(1)
    expect(codes(center)).toContain('A7')
    // the answer at the end of a chain, a wrong option in the middle, or the answer in the middle, mixed
    const hub = q({ wrong: ['Zonal Quota Protocol', 'Zonal Quota Profile', 'Zone Quota Protocol'] })
    const chain = q({ wrong: ['Zonal Quota Protocol', 'Zonal Quota Profile', 'Zone Quota Profile'] })
    const mixed = Array.from({ length: 21 }, (_, i) => [q(), hub, chain][i % 3])
    const leak = wordShareLeak(mixed)
    expect(leak.most).toBeLessThanOrEqual(0.35); expect(leak.least).toBeLessThanOrEqual(0.35)
    // the HUB (most options one word away) and a CHAIN END (exactly one option one word away) count the same way
    expect(leak.hub).toBeLessThanOrEqual(0.35); expect(leak.end).toBeLessThanOrEqual(0.35)
    expect(wordShareLeak(center).hub).toBe(1)
    expect(codes(mixed)).not.toContain('A7')
    // under 20 questions the leak is not judged
    expect(codes(center.slice(0, 5))).not.toContain('A7')
  })
  it('A7 per item: the answer is never the ONLY option missing a word the other three share', () => {
    // three wrong options sharing "Signed" / "Accord", the answer without it
    const acrs = [...ACRS, { id: 'acr-ssh', acronym: 'SSH', expansions: ['Secure Shell'] },
      { id: 'acr-ra', acronym: 'RA', expansions: ['Recovery Agent', 'Registration Authority'] }]
    const ssh = { id: 'acr-ssh.0', acr: 'acr-ssh', answer: 'Secure Shell', context: '', sig: acrSig(acrs[5]),
      wrong: ['Signed Shell', 'Signed Stash', 'Signed Switch'] }
    const ra1 = { id: 'acr-ra.1', acr: 'acr-ra', answer: 'Registration Authority', context: 'in certificate issuing', sig: acrSig(acrs[6]),
      wrong: ['Registration Accord', 'Request Accord', 'Renewal Accord'] }
    const per = (x) => checkAcrQuestions([x], acrs).map((f) => f.code)
    expect(per(ssh)).toContain('A7')
    expect(per(ra1)).toContain('A7')
    expect(checkAcrQuestions([ssh], acrs).find((f) => f.code === 'A7').id).toBe('acr-ssh.0')
    // fine when another option is odd too (the far wrong option lacks a shared word as well), or no word is shared by all three
    expect(per({ ...ssh, wrong: ['Signed Shell', 'Signed Search', 'Sealed Search'] })).not.toContain('A7')
    expect(codes([q()])).not.toContain('A7')
  })
  it('ids: "<acr>.<meaning index>", unique; findings carry code, id and a message; inputs are never mutated', () => {
    expect(codes([q({ id: 'acr-zqp.1' })])).toContain('A1')
    expect(codes([q(), q()])).toContain('A1')
    const one = q(); const copy = structuredClone(one)
    const f = checkAcrQuestions([{ ...one, wrong: ['x', 'y', 'z'] }], ACRS)[0]
    expect(f).toMatchObject({ id: 'acr-zqp.0' }); expect(typeof f.msg).toBe('string')
    expect(one).toEqual(copy)
  })
})
