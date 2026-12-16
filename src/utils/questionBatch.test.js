// STEP 10 of the question delivery design (docs/plans/2026-12-16-question-delivery-4-6-10.md): the look-ahead cards'
// question calls share 85% to 90% of their text, so up to 3 are sent as ONE call. Only the transport changes: each
// card gets its own part back as the text of a JSON array, parsed and checked exactly as a single call's reply; a part
// that is missing fails only that card (it then makes its own call).
import { describe, it, expect, vi, afterEach } from 'vitest'
import { combinePrompts, splitReply, createBatcher } from './questionBatch.js'

const prompt = (front, tier) => [
  `Card front: "${front}"`,
  `Card back: "meaning of ${front}"`,
  `TIER ${tier}: ask it at this stage.`,
  'CRITICAL RULES:',
  '- The answer never appears in the question.',
  '- One question per card.',
  'Return a JSON array of exactly 1 objects.',
  'Output ONLY raw JSON array. No markdown, no backticks.',
].join('\n')

describe('combinePrompts', () => {
  const ps = [prompt('perro', 2), prompt('gato', 3), prompt('pato', 2)]
  const out = combinePrompts(ps)
  const count = (s) => out.split(s).length - 1
  it('the shared lines once, each card\'s own lines once, in its own section', () => {
    expect(count('CRITICAL RULES:')).toBe(1)
    expect(count('- The answer never appears in the question.')).toBe(1)
    for (const f of ['perro', 'gato', 'pato']) { expect(count(`Card front: "${f}"`)).toBe(1); expect(count(`Card back: "meaning of ${f}"`)).toBe(1) }
    const s1 = out.indexOf('CARD 1'), s2 = out.indexOf('CARD 2'), s3 = out.indexOf('CARD 3')
    expect(s1).toBeGreaterThan(-1); expect(s2).toBeGreaterThan(s1); expect(s3).toBeGreaterThan(s2)
    expect(out.indexOf('Card front: "perro"')).toBeGreaterThan(s1); expect(out.indexOf('Card front: "perro"')).toBeLessThan(s2)
    expect(out.indexOf('Card front: "gato"')).toBeGreaterThan(s2); expect(out.indexOf('Card front: "gato"')).toBeLessThan(s3)
    expect(out.indexOf('TIER 3: ask it at this stage.')).toBeGreaterThan(s2); expect(out.indexOf('TIER 3: ask it at this stage.')).toBeLessThan(s3)
    // A line two cards share but the third does not is card-specific: in both sections.
    expect(count('TIER 2: ask it at this stage.')).toBe(2)
  })
  it('asks for one JSON object keyed by card number, overriding the single-array instruction', () => {
    expect(out).toMatch(/JSON object/)
    expect(out).toMatch(/"1"/); expect(out).toMatch(/"3"/)
  })
  it('one prompt comes back unchanged', () => {
    expect(combinePrompts([ps[0]])).toBe(ps[0])
  })
})

describe('splitReply', () => {
  const a = [{ question: 'q1' }], b = [{ question: 'q2' }]
  it('an object keyed "1".."n" gives each card its array as JSON text', () => {
    const parts = splitReply(JSON.stringify({ 1: a, 2: b }), 2)
    expect(parts.map((p) => JSON.parse(p))).toEqual([a, b])
  })
  it('keys like "card 2" / "card1", a fenced reply, an array of arrays', () => {
    expect(splitReply('```json\n{"card1": [{"question":"q1"}], "card 2": [{"question":"q2"}]}\n```', 2).map((p) => JSON.parse(p))).toEqual([a, b])
    expect(splitReply(JSON.stringify([a, b]), 2).map((p) => JSON.parse(p))).toEqual([a, b])
  })
  it('a lone object for a card becomes its one-item list', () => {
    expect(JSON.parse(splitReply(JSON.stringify({ 1: { question: 'q1' }, 2: b }), 2)[0])).toEqual(a)
  })
  it('a missing or empty part is null; nonsense is all null', () => {
    expect(splitReply(JSON.stringify({ 1: a, 2: [] }), 3)).toEqual([JSON.stringify(a), null, null])
    expect(splitReply('sorry, I cannot', 2)).toEqual([null, null])
  })
})

describe('createBatcher', () => {
  afterEach(() => vi.useRealTimers())
  it('calls within the wait are sent as one call; each ask gets its own part', async () => {
    vi.useFakeTimers()
    const call = vi.fn(async (system, user, opts) => JSON.stringify({ 1: [{ question: 'A' }], 2: [{ question: 'B' }] }))
    const b = createBatcher({ call, waitMs: 100, max: 3 })
    const p1 = b.ask('SYS', prompt('perro', 2)), p2 = b.ask('SYS', prompt('gato', 3))
    await vi.advanceTimersByTimeAsync(150)
    expect(call).toHaveBeenCalledTimes(1)
    expect(call.mock.calls[0][0]).toBe('SYS')
    expect(call.mock.calls[0][1]).toContain('CARD 2')
    expect(call.mock.calls[0][2]).toMatchObject({ batch: 2 })
    expect(JSON.parse(await p1)).toEqual([{ question: 'A' }])
    expect(JSON.parse(await p2)).toEqual([{ question: 'B' }])
  })
  it('one ask alone is sent as it is', async () => {
    vi.useFakeTimers()
    const call = vi.fn(async () => '[{"question":"solo"}]')
    const b = createBatcher({ call, waitMs: 100 })
    const p = b.ask('SYS', 'just me')
    await vi.advanceTimersByTimeAsync(150)
    expect(call).toHaveBeenCalledWith('SYS', 'just me', {})
    expect(await p).toBe('[{"question":"solo"}]')
  })
  it('never more than max in one call; the rest form the next group', async () => {
    vi.useFakeTimers()
    const call = vi.fn(async (s, u, o) => JSON.stringify(Object.fromEntries(Array.from({ length: o?.batch || 1 }, (_, i) => [String(i + 1), [{ question: 'x' }]]))))
    const b = createBatcher({ call, waitMs: 100, max: 2 })
    const ps = [b.ask('S', prompt('a1', 1)), b.ask('S', prompt('a2', 1)), b.ask('S', prompt('a3', 1))]
    await vi.advanceTimersByTimeAsync(300)
    expect(call).toHaveBeenCalledTimes(2)
    expect((await Promise.all(ps)).length).toBe(3)
  })
  it('a missing part rejects only that ask; a failed call rejects the group', async () => {
    vi.useFakeTimers()
    const call = vi.fn(async () => JSON.stringify({ 1: [{ question: 'A' }] }))
    const b = createBatcher({ call, waitMs: 50 })
    const p1 = b.ask('S', prompt('perro', 1)), p2 = b.ask('S', prompt('gato', 1))
    const r2 = p2.catch((e) => e)
    await vi.advanceTimersByTimeAsync(100)
    expect(JSON.parse(await p1)).toEqual([{ question: 'A' }])
    expect(String(await r2)).toMatch(/batch/)
    const bad = createBatcher({ call: vi.fn(async () => { throw new Error('API 529: overloaded') }), waitMs: 50 })
    const q1 = bad.ask('S', prompt('x', 1)).catch((e) => e), q2 = bad.ask('S', prompt('y', 1)).catch((e) => e)
    await vi.advanceTimersByTimeAsync(100)
    expect(String(await q1)).toMatch(/529/); expect(String(await q2)).toMatch(/529/)
  })
  it('different system prompts never share a call', async () => {
    vi.useFakeTimers()
    const call = vi.fn(async () => '[{"question":"x"}]')
    const b = createBatcher({ call, waitMs: 50 })
    b.ask('S1', 'one'); b.ask('S2', 'two')
    await vi.advanceTimersByTimeAsync(100)
    expect(call).toHaveBeenCalledTimes(2)
  })
})
