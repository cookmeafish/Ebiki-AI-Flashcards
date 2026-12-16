// FIGHTS ALWAYS SHOW 4 CHOICES (the owner, 2026-12-16, rule B): the deck's own fitting cards first; when the deck
// cannot give 4 sensible ones (at ANY deck size), made-up options fill the rest. Never an option that is also right.
import { describe, it, expect } from 'vitest'
import { checkChoices, FULL_SET } from './choiceCheck'
import { withPoolChoices } from './fightChoices'

const json = (s) => JSON.parse(s)
// A fake review model: the option check flags nothing (unless told), the fresh-options call answers `fresh(user)`.
const stubAi = (fresh, { flag = () => false, failFresh = false } = {}) => {
  const calls = []
  return {
    calls,
    json,
    call: async (system, user) => {
      if (/You write WRONG options/.test(system)) {
        calls.push({ kind: 'fresh', user })
        if (failFresh) throw new Error('down')
        return JSON.stringify(fresh(user))
      }
      calls.push({ kind: 'check', user })
      const rows = [...user.matchAll(/^(\d+)\. Question:[\s\S]*?Wrong options: (.+)$/gm)].map((m) => ({ i: +m[1], opts: [...m[2].matchAll(/"([^"]+)"/g)].map((x) => x[1]) }))
      return JSON.stringify({ flagged: rows.map((r) => ({ i: r.i, options: r.opts.filter(flag) })).filter((r) => r.options.length) })
    },
  }
}
const setOf = (q) => (q.kind === 'choice' ? q.choices : q.alt.choices)

describe('fights: always 4 choices, the deck first, made-up ones to fill', () => {
  const short = { kind: 'typed', prompt: 'Which river crosses the capital?', accepted: ['Vltava'], alt: { choices: ['Vltava', 'Elbe'], answerIdx: 0 } }
  it('a set of 2 is topped up to 4 in one call, its own wrong option kept', async () => {
    const ai = stubAi(() => ({ options: [{ i: 0, wrong: ['Oder', 'Morava', 'Vltava'] }] }))
    const got = (await checkChoices(ai, [short], { isLanguage: false })).get(0)
    expect(setOf(got)).toHaveLength(FULL_SET)
    expect(setOf(got)).toContain('Elbe')
    expect([...setOf(got)].sort()).toEqual(['Elbe', 'Morava', 'Oder', 'Vltava']) // the answer never twice
    expect(got.alt.choices[got.alt.answerIdx]).toBe('Vltava')
    const fresh = ai.calls.filter((c) => c.kind === 'fresh')
    expect(fresh).toHaveLength(1)
    expect(fresh[0].user).toMatch(/Already offered as wrong options \(keep them; write 2 DIFFERENT ones\): "Elbe"/)
  })
  it('a made-up option that is also right never joins (the code guard)', async () => {
    const ai = stubAi(() => ({ options: [{ i: 0, wrong: ['vltava', 'Oder', 'Elbe'] }] }))
    const got = (await checkChoices(ai, [short], {})).get(0)
    expect([...setOf(got)].sort()).toEqual(['Elbe', 'Oder', 'Vltava'])
  })
  it('a failed top-up keeps the short set as it was (never typed only)', async () => {
    const ai = stubAi(() => ({}), { failFresh: true })
    const out = await checkChoices(ai, [short], {})
    expect(out.has(0)) .toBe(false)
  })
  it('a full set asks for nothing more', async () => {
    const full = { ...short, alt: { choices: ['Vltava', 'Elbe', 'Oder', 'Morava'], answerIdx: 0 } }
    const ai = stubAi(() => ({ options: [] }))
    await checkChoices(ai, [full], {})
    expect(ai.calls.filter((c) => c.kind === 'fresh')).toHaveLength(0)
  })
  it('a true/false question stays two options', async () => {
    const q = { kind: 'choice', prompt: 'True or false: SSH uses port 22.', choices: ['True', 'False'], answerIdx: 0 }
    const ai = stubAi(() => ({ options: [{ i: 0, wrong: ['Maybe', 'Sometimes'] }] }))
    await checkChoices(ai, [q], {})
    expect(ai.calls.filter((c) => c.kind === 'fresh')).toHaveLength(0)
  })
  it('a choice-only question short of 4 is topped up too', async () => {
    const q = { kind: 'choice', prompt: 'Which port does SSH use?', choices: ['22', '80', '443'], answerIdx: 0 }
    const ai = stubAi(() => ({ options: [{ i: 0, wrong: ['25'] }] }))
    const got = (await checkChoices(ai, [q], {})).get(0)
    expect([...got.choices].sort()).toEqual(['22', '25', '443', '80'])
    expect(got.choices[got.answerIdx]).toBe('22')
  })
  it('an option flagged as also right is dropped, then the set is filled back to 4', async () => {
    const q = { kind: 'typed', prompt: 'Which protocol resolves names to addresses?', accepted: ['DNS'], alt: { choices: ['DNS', 'Domain Name System', 'DHCP', 'ARP'], answerIdx: 0 } }
    const ai = stubAi(() => ({ options: [{ i: 0, wrong: ['NTP'] }] }), { flag: (o) => o === 'Domain Name System' })
    const got = (await checkChoices(ai, [q], {})).get(0)
    expect([...setOf(got)].sort()).toEqual(['ARP', 'DHCP', 'DNS', 'NTP'])
  })
  it('a question that came with no options still gets them: deck words, else fresh made-up ones', async () => {
    const card = { front: 'Vltava', back: 'the river through Prague' }
    const bare = { kind: 'typed', prompt: 'Which river runs through Prague?', accepted: ['Vltava'] }
    const withDeck = withPoolChoices(bare, { card, pool: [card, { front: 'Elbe', back: 'a river of central Europe' }], isLanguage: false })
    expect([...withDeck.alt.choices].sort()).toEqual(['Elbe', 'Vltava'])
    const alone = withPoolChoices(bare, { card, pool: [card], isLanguage: false })
    expect(alone.alt).toBeUndefined()
    expect(alone.needChoices).toMatchObject({ answer: 'Vltava' })
    const ai = stubAi(() => ({ options: [{ i: 0, wrong: ['Oder', 'Morava', 'Danube'] }] }))
    const got = (await checkChoices(ai, [alone], {})).get(0)
    expect(setOf(got)).toHaveLength(FULL_SET)
  })
  it('the deck\'s fitting word comes before the model\'s made-up ones (fightChoices)', () => {
    // A deck of rivers with ONE other river: the plan finds it but too few for a set; the model's fair options fill.
    const card = { front: 'Vltava', back: 'the river through Prague' }
    const pool = [{ front: 'Elbe', back: 'a river of central Europe' }, { front: 'Vltava', back: 'the river through Prague' }]
    // The model's set has one fair option ("Seine"); the others are the answer again in another shape.
    const q = { kind: 'typed', prompt: 'Which river runs through Prague?', accepted: ['Vltava'], alt: { choices: ['Vltava', 'Seine', 'vltava', 'VLTAVA'], answerIdx: 0 } }
    const out = withPoolChoices(q, { card, pool, isLanguage: false, rnd: () => 0.5 })
    expect([...out.alt.choices].sort()).toEqual(['Elbe', 'Seine', 'Vltava'])
    expect(out.alt.choices[out.alt.answerIdx]).toBe('Vltava')
  })
})
