import { describe, it, expect } from 'vitest'
import { pickKey } from './examStore.js'
import { makePickStore, notePicksOnce } from './pickStore.js'

// The store's key rule (src/features/storage-server.js): what the server accepts as a key.
const KEY_RULE = /^[a-z0-9][a-z0-9-]{0,63}$/

// An in-memory store shaped like featureStore(): read -> { ok, value }, write -> true/false, write refused before a
// successful read of the same key (the app's clobber rule).
function memStore({ failRead = false, failWrite = false } = {}) {
  const data = new Map(), readOk = new Set(), log = []
  return {
    data, log,
    async read(key) { log.push(['read', key]); if (failRead) return { ok: false, value: null }; readOk.add(key); return { ok: true, value: data.has(key) ? structuredClone(data.get(key)) : null } },
    async write(key, value) { log.push(['write', key]); if (failWrite || !readOk.has(key)) return false; data.set(key, structuredClone(value)); return true },
  }
}

describe('pickKey fits the store key rule', () => {
  it('every key it returns is one the store accepts (long, odd or empty mode ids too)', () => {
    const modes = [1734567890123, 'default', '', null, undefined, 'A Very Long Mode Name '.repeat(8), 'x'.repeat(200), '---', 'Ünïcödé ✓']
    for (const m of modes) for (const d of [1, 9, '12', 999]) {
      const k = pickKey(m, d)
      expect(k === null || KEY_RULE.test(k), `${String(m).slice(0, 20)} d${d} -> ${k}`).toBe(true)
    }
  })
  it('two different long mode ids never share a key', () => {
    const a = pickKey('a'.repeat(120) + 'one', 2), b = pickKey('a'.repeat(120) + 'two', 2)
    expect(a).not.toBeNull(); expect(b).not.toBeNull()
    expect(a).not.toBe(b)
  })
  it('short keys are unchanged', () => {
    expect(pickKey(1734567890123, 2)).toBe('xq-pick-1734567890123-d2')
    expect(pickKey('', 3)).toBe('xq-pick-default-d3')
  })
})

describe('makePickStore', () => {
  it('re-reads before every write (another computer saved meanwhile)', async () => {
    const mem = memStore()
    const s = makePickStore({ store: mem })
    await s.updatePick(7, 2, (st) => ({ v: 1, cards: { ...st.cards, c1: '0' } }))
    mem.data.set('xq-pick-7-d2', { v: 1, cards: { c1: '0', c2: '5' } }) // the other computer
    const after = await s.updatePick(7, 2, (st) => ({ v: 1, cards: { ...st.cards, c1: st.cards.c1 + '1' } }))
    expect(after.cards).toEqual({ c1: '01', c2: '5' })
    expect(mem.log.filter(([op]) => op === 'read').length).toBe(2)
  })
  it('never writes while the data folder is switching', async () => {
    const mem = memStore()
    let switching = true
    const s = makePickStore({ store: mem, isDataSwitching: () => switching })
    expect(await s.updatePick(7, 2, () => ({ v: 1, cards: { c1: '3' } }))).toBeUndefined()
    expect(mem.log.some(([op]) => op === 'write')).toBe(false)
    switching = false
    expect((await s.updatePick(7, 2, () => ({ v: 1, cards: { c1: '3' } }))).cards).toEqual({ c1: '3' })
  })
  it('a failed read is never followed by a write', async () => {
    const mem = memStore({ failRead: true })
    const s = makePickStore({ store: mem })
    expect(await s.updatePick(7, 2, () => ({ v: 1, cards: { c1: '3' } }))).toBeUndefined()
    expect(mem.log.some(([op]) => op === 'write')).toBe(false)
  })
  it('a newer format on disk is left alone', async () => {
    const mem = memStore()
    mem.data.set('xq-pick-7-d2', { v: 2, cards: { c1: 'zz' } })
    const s = makePickStore({ store: mem })
    expect(await s.updatePick(7, 2, () => ({ v: 1, cards: {} }))).toBeUndefined()
    expect(mem.data.get('xq-pick-7-d2')).toEqual({ v: 2, cards: { c1: 'zz' } })
  })
})

describe('notePicksOnce', () => {
  it('a double mount of one quiz writes the picks once', async () => {
    const mem = memStore()
    const s = makePickStore({ store: mem })
    const once = new Map()
    const args = { modeId: 7, domain: 2, onceKey: '7|area-3|node-5', picks: { c1: [4] } }
    const [a, b] = await Promise.all([notePicksOnce(s, once, args), notePicksOnce(s, once, args)])
    expect(a).toEqual(b)
    expect(mem.log.filter(([op]) => op === 'write').length).toBe(1)
    expect(mem.data.get('xq-pick-7-d2').cards.c1).toBe('4')
  })
  it('another quiz (another onceKey) writes again', async () => {
    const mem = memStore()
    const s = makePickStore({ store: mem })
    const once = new Map()
    await notePicksOnce(s, once, { modeId: 7, domain: 2, onceKey: 'q1', picks: { c1: [4] } })
    await notePicksOnce(s, once, { modeId: 7, domain: 2, onceKey: 'q2', picks: { c1: [6] } })
    expect(mem.data.get('xq-pick-7-d2').cards.c1).toBe('46')
  })
  it('a failed save never throws and never blocks the quiz', async () => {
    const mem = memStore({ failWrite: true })
    const s = makePickStore({ store: mem })
    await expect(notePicksOnce(s, new Map(), { modeId: 7, domain: 2, onceKey: 'q', picks: { c1: [1] } })).resolves.toBeUndefined()
  })
  it('one quiz over several domains saves each domain (once per quiz AND file)', async () => {
    const mem = memStore()
    const s = makePickStore({ store: mem })
    const once = new Map()
    await notePicksOnce(s, once, { modeId: 7, domain: 2, onceKey: 'final', picks: { c1: [1] } })
    await notePicksOnce(s, once, { modeId: 7, domain: 3, onceKey: 'final', picks: { c9: [2] } })
    expect(mem.data.get('xq-pick-7-d2').cards.c1).toBe('1')
    expect(mem.data.get('xq-pick-7-d3').cards.c9).toBe('2')
  })
  it('a save that failed (a data switch) is tried again by the next call with the same key', async () => {
    const mem = memStore()
    let switching = true
    const s = makePickStore({ store: mem, isDataSwitching: () => switching })
    const once = new Map()
    const args = { modeId: 7, domain: 2, onceKey: 'q', picks: { c1: [3] } }
    expect(await notePicksOnce(s, once, args)).toBeUndefined()
    switching = false
    await notePicksOnce(s, once, args)
    expect(mem.data.get('xq-pick-7-d2').cards.c1).toBe('3')
  })
  it('a missing onceKey or an invalid domain saves nothing', async () => {
    const mem = memStore()
    const s = makePickStore({ store: mem })
    for (const bad of [{ onceKey: undefined, domain: 2 }, { onceKey: '', domain: 2 }, { onceKey: 'q', domain: 0 }]) {
      expect(await notePicksOnce(s, new Map(), { modeId: 7, picks: { c1: [1] }, ...bad })).toBeUndefined()
    }
    expect(mem.log).toEqual([])
  })
  it('pickKey refuses a domain too big for a key', () => {
    expect(pickKey(1, 1e21)).toBeNull()
    expect(pickKey(1, '9'.repeat(70))).toBeNull()
    expect(pickKey(1, 9999)).toBe('xq-pick-1-d9999')
  })
  it('no picks: no read, no write', async () => {
    const mem = memStore()
    const s = makePickStore({ store: mem })
    await notePicksOnce(s, new Map(), { modeId: 7, domain: 2, onceKey: 'q', picks: {} })
    expect(mem.log).toEqual([])
  })
})
