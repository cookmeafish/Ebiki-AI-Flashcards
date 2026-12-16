// index.html's boot watchdog (the update rollback), run for real: its inline script is taken from index.html and
// executed in a sandbox with a fake window, document, storage, fetch and timers. Only a SCRIPT or module failure
// before the first render counts; a font, image or stylesheet that fails (offline) never does; a failure reloads up
// to CHUNK_RELOADS times before anything is posted; with no storage at all a post is weighted once.
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import vm from 'vm'
import { CHUNK_RELOADS } from './updateProbation'

const html = fs.readFileSync(path.resolve(__dirname, '..', '..', 'index.html'), 'utf8')
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1])
const WATCHDOG = scripts.find((s) => s.includes('/api/update-health'))

function page({ storage = 'ok', name = '', health = { probation: true, startSha: 'a'.repeat(40) } } = {}) {
  const listeners = []
  const timers = []
  const posts = []
  const store = new Map()
  const p = { reloads: 0, posts, store, name }
  const sessionStorage = {
    getItem: (k) => { if (storage !== 'ok') throw new Error('SecurityError'); return store.has(k) ? store.get(k) : null },
    setItem: (k, v) => { if (storage !== 'ok') throw new Error('SecurityError'); store.set(k, String(v)) },
  }
  const root = { childElementCount: 0 }
  const win = {
    addEventListener: (type, fn) => { if (type === 'error') listeners.push(fn) },
    location: { search: '', reload: () => { p.reloads++ } },
    performance: { now: () => 15000 },
    fetch: (url, init) => {
      if (init && init.method === 'POST') { posts.push(JSON.parse(init.body)); return Promise.resolve({ ok: true }) }
      return Promise.resolve({ ok: !!health, json: () => Promise.resolve(health) })
    },
    setTimeout: (fn) => { timers.push(fn) },
    URLSearchParams,
    JSON,
    Number,
    String,
    Promise,
  }
  Object.defineProperty(win, 'sessionStorage', { get: () => { if (storage === 'throwsOnAccess') throw new Error('SecurityError'); return sessionStorage } })
  Object.defineProperty(win, 'name', {
    get: () => { if (storage === 'none') throw new Error('no name'); return p.name },
    set: (v) => { if (storage === 'none') throw new Error('no name'); p.name = v },
  })
  win.window = win
  win.document = { getElementById: () => root }
  vm.createContext(win)
  vm.runInContext(WATCHDOG, win)
  p.fire = (target) => listeners.forEach((fn) => fn(target ? { target } : { target: win, message: 'Uncaught SyntaxError', error: new Error('x') }))
  p.tick = async () => { const t = timers.splice(0); t.forEach((fn) => fn()); for (let i = 0; i < 10; i++) await Promise.resolve() }
  p.render = () => { root.childElementCount = 1 }
  return p
}

// One page life after another, sharing what survives a reload (session storage, window.name).
async function lives(n, setup, opts = {}) {
  let carry = { store: null, name: '' }
  const out = []
  for (let i = 0; i < n; i++) {
    const p = page({ ...opts, name: carry.name })
    if (carry.store) for (const [k, v] of carry.store) p.store.set(k, v)
    setup(p)
    await p.tick()
    out.push(p)
    carry = { store: p.store, name: p.name }
  }
  return out
}

describe('the boot watchdog in index.html', () => {
  it('exists', () => { expect(WATCHDOG).toBeTruthy() })
  it('a font, an image or a stylesheet that fails to load never counts (offline, a cold start)', async () => {
    for (const tagName of ['LINK', 'IMG', 'STYLE', 'VIDEO']) {
      const [p] = await lives(1, (p) => p.fire({ tagName }))
      expect(p.posts, tagName).toEqual([])
      expect(p.reloads, tagName).toBe(0)
    }
  })
  it('a module script that 504s once and then loads is absorbed by a reload: nothing posted', async () => {
    const [a, b] = await lives(2, (p) => { if (!p.store.size) p.fire({ tagName: 'SCRIPT' }); else p.render() })
    expect(a.reloads).toBe(1)
    expect(a.posts).toEqual([])
    expect(b.posts).toEqual([])
  })
  it('a script that keeps failing reloads CHUNK_RELOADS times, then posts one boot crash', async () => {
    const all = await lives(CHUNK_RELOADS + 1, (p) => p.fire({ tagName: 'SCRIPT' }))
    expect(all.slice(0, CHUNK_RELOADS).every((p) => p.reloads === 1 && !p.posts.length)).toBe(true)
    const last = all[CHUNK_RELOADS]
    expect(last.reloads).toBe(0)
    expect(last.posts).toEqual([{ kind: 'crash', chunk: 'boot', loadedAgoMs: 15000 }])
  })
  it('an uncaught error from the app\'s code before the first render counts like a script failure', async () => {
    const [p] = await lives(1, (p) => p.fire(null))
    expect(p.reloads).toBe(1)
  })
  it('a page that rendered is never reported', async () => {
    const [p] = await lives(1, (p) => { p.fire({ tagName: 'SCRIPT' }); p.render() })
    expect(p.reloads + p.posts.length).toBe(0)
  })
  it('not on probation: nothing happens', async () => {
    const [p] = await lives(1, (p) => p.fire({ tagName: 'SCRIPT' }), { health: { probation: false } })
    expect(p.reloads + p.posts.length).toBe(0)
  })
  it('sessionStorage throws: the count lives in window.name, so it still reloads first', async () => {
    const all = await lives(CHUNK_RELOADS + 1, (p) => p.fire({ tagName: 'SCRIPT' }), { storage: 'throwsOnAccess' })
    expect(all[0].reloads).toBe(1)
    expect(all[CHUNK_RELOADS].posts).toEqual([{ kind: 'crash', chunk: 'boot', loadedAgoMs: 15000 }])
  })
  it('no storage at all: no reload loop, one post weighted once', async () => {
    const [p] = await lives(1, (p) => p.fire({ tagName: 'SCRIPT' }), { storage: 'none' })
    expect(p.reloads).toBe(0)
    expect(p.posts).toEqual([{ kind: 'crash', chunk: 'boot', loadedAgoMs: 15000, once: true }])
  })
})
