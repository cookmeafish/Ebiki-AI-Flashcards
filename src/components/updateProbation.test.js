import { describe, it, expect } from 'vitest'
import {
  sweepDecision, crashReloadDecision, runProbation, onRenderCrash, SESSION_KEYS, OK_AFTER_MS, CHUNK_RELOADS,
  pageStore, clearSavedSession, isChunkError,
} from './updateProbation'

const memStore = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), m } }

describe('sweepDecision', () => {
  it('all loaded = ok', () => { expect(sweepDecision({ failed: [], reloads: 0 })).toBe('ok') })
  it('a failure reloads first (a 504 from the optimizer on the first start after a dependency change), a few times', () => {
    expect(sweepDecision({ failed: ['a'], reloads: 0 })).toBe('reload')
    expect(sweepDecision({ failed: ['a'], reloads: CHUNK_RELOADS - 1 })).toBe('reload')
  })
  it('a failure after the last reload is a crash', () => {
    expect(sweepDecision({ failed: ['a'], reloads: CHUNK_RELOADS })).toBe('crash')
  })
})

describe('crashReloadDecision', () => {
  it('on probation the first crash reloads without the saved session, never twice', () => {
    expect(crashReloadDecision({ probation: true, reloadedAlready: false })).toBe('reloadClean')
    expect(crashReloadDecision({ probation: true, reloadedAlready: true })).toBe('stay')
    expect(crashReloadDecision({ probation: false, reloadedAlready: false })).toBe('stay')
  })
})

function harness({ health, loaders, store = memStore(), local = memStore() }) {
  const posts = []
  let reloads = 0
  const visibleTimers = []
  const deps = {
    getHealth: async () => health,
    post: async (body) => { posts.push(body) },
    loaders: () => loaders,
    session: store,
    local,
    reload: () => { reloads++ },
    whenVisibleFor: (ms, fn) => { visibleTimers.push({ ms, fn }) },
    loadedAgoMs: () => 1234,
  }
  return { deps, posts, reloads: () => reloads, visibleTimers, store, local }
}

describe('runProbation', () => {
  it('not on probation: nothing is posted, nothing swept', async () => {
    let swept = false
    const h = harness({ health: { probation: false }, loaders: [['x', async () => { swept = true }]] })
    await runProbation(h.deps)
    expect(h.posts).toEqual([])
    expect(swept).toBe(false)
  })
  it('a rollback clears the saved study and chat session before the app reads them', async () => {
    const h = harness({ health: { probation: false, clearSession: true, rolledBack: { old: 'a', new: 'b' } }, loaders: [] })
    for (const k of SESSION_KEYS) h.local.setItem(k, '{}')
    const out = await runProbation(h.deps)
    for (const k of SESSION_KEYS) expect(h.local.getItem(k)).toBe(null)
    expect(out.notice).toBe('rolledBack')
  })
  it('the manual state gives the manual notice', async () => {
    const h = harness({ health: { probation: false, manual: true }, loaders: [] })
    expect((await runProbation(h.deps)).notice).toBe('manual')
  })
  it('on probation: load, sweep every chunk, then ok after a minute visible', async () => {
    const seen = []
    const h = harness({ health: { probation: true, startSha: 'b'.repeat(40) }, loaders: [['a', async () => seen.push('a')], ['b', async () => seen.push('b')]] })
    await runProbation(h.deps)
    expect(seen).toEqual(['a', 'b'])
    expect(h.posts).toEqual([{ kind: 'load' }])
    expect(h.visibleTimers[0].ms).toBe(OK_AFTER_MS)
    await h.visibleTimers[0].fn()
    expect(h.posts).toEqual([{ kind: 'load' }, { kind: 'ok' }])
  })
  it('a chunk that 504s once and then loads is NOT a failure: one reload, then ok', async () => {
    const store = memStore()
    let first = true
    const loaders = [['legends', async () => { if (first) { first = false; throw new Error('504 Outdated Optimize Dep') } }]]
    const h1 = harness({ health: { probation: true, startSha: 'c'.repeat(40) }, loaders, store })
    await runProbation(h1.deps)
    expect(h1.reloads()).toBe(1)
    expect(h1.posts.filter((p) => p.kind === 'crash')).toEqual([])
    // the reloaded page
    const h2 = harness({ health: { probation: true, startSha: 'c'.repeat(40) }, loaders, store })
    await runProbation(h2.deps)
    expect(h2.reloads()).toBe(0)
    expect(h2.posts.filter((p) => p.kind === 'crash')).toEqual([])
    expect(h2.visibleTimers).toHaveLength(1)
  })
  it('a chunk that still fails after the reloads is a crash naming it, and no ok follows', async () => {
    const store = memStore()
    const loaders = [['raid', async () => { throw new Error('SyntaxError') }]]
    for (let i = 0; i < CHUNK_RELOADS; i++) {
      const h = harness({ health: { probation: true, startSha: 'd'.repeat(40) }, loaders, store })
      await runProbation(h.deps)
      expect(h.reloads()).toBe(1)
      expect(h.posts.filter((p) => p.kind === 'crash')).toEqual([])
    }
    const last = harness({ health: { probation: true, startSha: 'd'.repeat(40) }, loaders, store })
    await runProbation(last.deps)
    expect(last.posts).toContainEqual({ kind: 'crash', chunk: 'raid', loadedAgoMs: 1234 })
    expect(last.reloads()).toBe(0)
    expect(last.visibleTimers).toHaveLength(0)
  })
  it('a render crash on probation posts it and reloads once without the saved session; the second does not reload', async () => {
    const h = harness({ health: { probation: true, startSha: 'e'.repeat(40) }, loaders: [] })
    await runProbation(h.deps)
    const posts = []
    let reloads = 0
    for (const k of SESSION_KEYS) h.local.setItem(k, '{}')
    const args = { post: (b) => posts.push(b), session: h.store, local: h.local, reload: () => { reloads++ }, loadedAgoMs: () => 50 }
    expect(onRenderCrash(args)).toBe('reloadClean')
    expect(reloads).toBe(1)
    for (const k of SESSION_KEYS) expect(h.local.getItem(k)).toBe(null)
    expect(onRenderCrash(args)).toBe('stay')
    expect(reloads).toBe(1)
    expect(posts).toEqual([{ kind: 'crash', loadedAgoMs: 50 }, { kind: 'crash', loadedAgoMs: 50 }])
  })
  it('a server that does not answer is not a verdict', async () => {
    const h = harness({ health: null, loaders: [] })
    expect(await runProbation(h.deps)).toEqual({ notice: null, probation: false })
  })
})

// ── review fixes (2026-12-16) ─────────────────────────────────────────────
const throwing = { getItem: () => { throw new Error('SecurityError') }, setItem: () => { throw new Error('SecurityError') }, removeItem: () => { throw new Error('SecurityError') } }
const nameBox = () => { let v = ''; return { get: () => v, set: (s) => { v = s } } }

describe('storage that throws', () => {
  it('pageStore falls back to the window name, so a reload count survives the reload', () => {
    const box = nameBox()
    const s1 = pageStore(() => throwing, box)
    s1.setItem('k', '2')
    const s2 = pageStore(() => { throw new Error('no sessionStorage at all') }, box) // the reloaded page
    expect(s2.getItem('k')).toBe('2')
  })
  it('no sessionStorage: the first 504 reloads (counted in the fallback), never rolls back at once', async () => {
    const box = nameBox()
    let first = true
    const loaders = [['legends', async () => { if (first) { first = false; throw new Error('504') } }]]
    const h1 = harness({ health: { probation: true, startSha: 'f'.repeat(40) }, loaders, store: pageStore(() => throwing, box) })
    await runProbation(h1.deps)
    expect(h1.reloads()).toBe(1)
    expect(h1.posts.filter((p) => p.kind === 'crash')).toEqual([])
    const h2 = harness({ health: { probation: true, startSha: 'f'.repeat(40) }, loaders, store: pageStore(() => throwing, box) })
    await runProbation(h2.deps)
    expect(h2.posts.filter((p) => p.kind === 'crash')).toEqual([])
  })
  it('no storage at all: the failure is posted ONCE-weighted (one event never counts as two)', async () => {
    const dead = { get: () => { throw new Error('x') }, set: () => { throw new Error('x') } }
    const h = harness({ health: { probation: true, startSha: 'f'.repeat(40) }, loaders: [['raid', async () => { throw new Error('x') }]], store: pageStore(() => throwing, dead) })
    await runProbation(h.deps)
    expect(h.reloads()).toBe(0)
    expect(h.posts).toContainEqual({ kind: 'crash', chunk: 'raid', loadedAgoMs: 1234, once: true })
  })
})

describe('unsynced study answers survive a rollback', () => {
  const unsynced = JSON.stringify({ studyCardState: [{ cardId: 7, done: true, ease: 3 }], syncedIds: [] })
  const synced = JSON.stringify({ studyCardState: [{ cardId: 7, done: true, ease: 3 }], syncedIds: [7] })
  it('clearSession keeps a study session holding ratings Anki has not received, clears the rest', async () => {
    const h = harness({ health: { probation: false, clearSession: true, rolledBack: { old: 'a', new: 'b' } }, loaders: [] })
    h.local.setItem('ebiki-study-session', unsynced)
    h.local.setItem('ebiki-chat-session', '{}')
    await runProbation(h.deps)
    expect(h.local.getItem('ebiki-study-session')).toBe(unsynced)
    expect(h.local.getItem('ebiki-chat-session')).toBe(null)
  })
  it('a study session with everything synced, or one a call may have recorded, is handled by the same rule', () => {
    const local = memStore()
    local.setItem('ebiki-study-session', synced)
    clearSavedSession(local)
    expect(local.getItem('ebiki-study-session')).toBe(null)
    const maybe = JSON.stringify({ studyCardState: [], syncedIds: [], uncertainSync: { 9: 123 } })
    local.setItem('ebiki-study-session', maybe)
    clearSavedSession(local)
    expect(local.getItem('ebiki-study-session')).toBe(maybe)
  })
  it('the render-crash clean reload keeps unsynced answers too', async () => {
    const h = harness({ health: { probation: true, startSha: '1'.repeat(40) }, loaders: [] })
    await runProbation(h.deps)
    h.local.setItem('ebiki-study-session', unsynced)
    onRenderCrash({ post: () => {}, session: memStore(), local: h.local, reload: () => {}, loadedAgoMs: () => 1 })
    expect(h.local.getItem('ebiki-study-session')).toBe(unsynced)
  })
})

describe('a lazy screen that fails to import inside the app goes through the chunk path', () => {
  it('isChunkError knows the browsers\' import failures, and nothing else', () => {
    expect(isChunkError(new TypeError('Failed to fetch dynamically imported module: http://localhost:3000/src/x.jsx'))).toBe(true)
    expect(isChunkError(new TypeError('Importing a module script failed.'))).toBe(true)
    expect(isChunkError(new TypeError('error loading dynamically imported module'))).toBe(true)
    expect(isChunkError(Object.assign(new Error('Loading chunk 3 failed'), { name: 'ChunkLoadError' }))).toBe(true)
    expect(isChunkError(new TypeError("Cannot read properties of undefined (reading 'x')"))).toBe(false)
  })
  it('reloads quietly up to the chunk budget, then posts a chunk crash', async () => {
    const h = harness({ health: { probation: true, startSha: '2'.repeat(40) }, loaders: [] })
    await runProbation(h.deps)
    const session = memStore()
    const posts = []
    let reloads = 0
    const err = new TypeError('Failed to fetch dynamically imported module: /src/features/x.jsx')
    const args = { error: err, post: (b) => posts.push(b), session, local: memStore(), reload: () => { reloads++ }, loadedAgoMs: () => 5 }
    for (let i = 0; i < CHUNK_RELOADS; i++) expect(onRenderCrash(args)).toBe('reload')
    expect(posts).toEqual([])
    expect(reloads).toBe(CHUNK_RELOADS)
    expect(onRenderCrash(args)).toBe('stay')
    expect(posts).toEqual([{ kind: 'crash', chunk: 'render', loadedAgoMs: 5 }])
  })
})
