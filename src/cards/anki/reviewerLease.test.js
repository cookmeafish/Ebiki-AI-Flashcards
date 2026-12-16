// One driver of Anki's review window at a time (Phase 3 review A, finding 1): the page's reviewer requests and the
// drain's send never interleave. Time is a fake clock moved by the injected sleep.
import { describe, it, expect } from 'vitest'
import { drivesReviewer, createReviewerLease } from './reviewerLease.js'

const clock = () => {
  let t = 1_000_000
  return { now: () => t, sleep: async (ms) => { t += ms }, move: (ms) => { t += ms } }
}

describe('drivesReviewer', () => {
  it('names the actions that move or answer through the reviewer, also inside multi', () => {
    expect(drivesReviewer(JSON.stringify({ action: 'guiAnswerCard', params: { ease: 3 } }))).toBe(true)
    expect(drivesReviewer(JSON.stringify({ action: 'setDueDate' }))).toBe(true)
    expect(drivesReviewer(JSON.stringify({ action: 'multi', params: { actions: [{ action: 'findCards' }, { action: 'insertReviews' }] } }))).toBe(true)
    expect(drivesReviewer(JSON.stringify({ action: 'findCards', params: { query: 'deck:x' } }))).toBe(false)
    expect(drivesReviewer(JSON.stringify({ action: 'multi', params: { actions: [{ action: 'cardsInfo' }] } }))).toBe(false)
    expect(drivesReviewer('not json')).toBe(false)
  })
})

describe('createReviewerLease', () => {
  it('the drain waits while the page drove the reviewer in the last holdMs, then runs', async () => {
    const c = clock()
    const lease = createReviewerLease({ now: c.now, sleep: c.sleep, holdMs: 5000, waitMs: 60000 })
    await lease.pageTouch()
    expect(lease.pageBusy()).toBe(true)
    const start = c.now()
    const r = await lease.drainRun(async () => 'sent')
    expect(r).toEqual({ ran: true, value: 'sent' })
    expect(c.now() - start).toBeGreaterThanOrEqual(5000)
  })
  it('the drain gives up after waitMs while the page keeps driving, and sends nothing', async () => {
    const c = clock()
    let touches = 0
    const lease = createReviewerLease({ now: c.now, sleep: async (ms) => { c.move(ms); if (touches++ < 1000) await lease.pageTouch() }, holdMs: 5000, waitMs: 20000 })
    await lease.pageTouch()
    let ran = false
    const r = await lease.drainRun(async () => { ran = true })
    expect(r).toEqual({ ran: false })
    expect(ran).toBe(false)
  })
  it('a page request waits for the drain send to finish before it touches the reviewer', async () => {
    const c = clock()
    const lease = createReviewerLease({ now: c.now, sleep: c.sleep })
    const order = []
    let release
    const gate = new Promise((r) => { release = r })
    const drain = lease.drainRun(async () => { order.push('drain start'); await gate; order.push('drain end') })
    await Promise.resolve()
    const page = lease.pageTouch().then(() => order.push('page'))
    await Promise.resolve()
    expect(order).toEqual(['drain start'])
    release()
    await Promise.all([drain, page])
    expect(order).toEqual(['drain start', 'drain end', 'page'])
    expect(lease.pageBusy()).toBe(true) // the page now holds its own short window
  })
  it('a drain send that throws frees the lease', async () => {
    const c = clock()
    const lease = createReviewerLease({ now: c.now, sleep: c.sleep })
    await expect(lease.drainRun(async () => { throw new Error('boom') })).rejects.toThrow('boom')
    expect(lease.pageBusy()).toBe(false)
  })
})
