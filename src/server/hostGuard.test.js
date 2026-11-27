// The loopback host rule and its opt-in extra hosts (src/server/hostGuard.js). The /api guard built on it is tested end
// to end in src/keys/api-guard.test.js.
import { describe, it, expect } from 'vitest'
import { parseHost, extraHostKeys, extraHostNames } from './hostGuard.js'

const NONE = new Set()

describe('parseHost', () => {
  it('loopback names pass with any port, others do not', () => {
    expect(parseHost('localhost:3001', NONE).ok).toBe(true)
    expect(parseHost('127.0.0.1', NONE).ok).toBe(true)
    expect(parseHost('[::1]:3000', NONE).ok).toBe(true)
    expect(parseHost('evil.example:3000', NONE).ok).toBe(false)
    expect(parseHost('evil@localhost', NONE).ok).toBe(false)
    expect(parseHost('', NONE)).toMatchObject({ ok: false, empty: true })
  })
  it('an extra host passes only with its exact port', () => {
    const extra = extraHostKeys('box.tailnet-example.ts.net:8444')
    expect(parseHost('box.tailnet-example.ts.net:8444', extra)).toMatchObject({ ok: true, key: 'box.tailnet-example.ts.net:8444' })
    expect(parseHost('BOX.tailnet-example.ts.net:8444', extra).ok).toBe(true)
    expect(parseHost('box.tailnet-example.ts.net:8445', extra).ok).toBe(false)
    expect(parseHost('box.tailnet-example.ts.net', extra).ok).toBe(false)
    expect(parseHost('evil@box.tailnet-example.ts.net:8444', extra).ok).toBe(false)
  })
})

describe('extraHostKeys', () => {
  it('is empty when unset, so nothing changes by default', () => {
    expect([...extraHostKeys('')]).toEqual([])
    expect([...extraHostKeys(undefined)]).toEqual([])
  })
  it('reads a comma list, lowercases it, and drops junk, userinfo, paths and loopback names', () => {
    expect([...extraHostKeys(' A.example.ts.net:8444 , b.example.ts.net ,, x@y.example, c.example/path, localhost:9, ::bad')])
      .toEqual(['a.example.ts.net:8444', 'b.example.ts.net'])
  })
  it('refuses wildcard-looking names (Vite would read ".x" as every subdomain)', () => {
    expect([...extraHostKeys('.example.ts.net,*.example.ts.net:8444')]).toEqual([])
  })
  it('a 443 entry matches the bare Host an HTTPS browser sends', () => {
    const extra = extraHostKeys('box.example.ts.net:443')
    expect([...extra]).toEqual(['box.example.ts.net'])
    expect(parseHost('box.example.ts.net', extra)).toMatchObject({ ok: true, extra: true })
    expect(parseHost('localhost:3001', extra)).toMatchObject({ ok: true, extra: false })
  })
  it('gives Vite the bare names', () => {
    expect(extraHostNames(extraHostKeys('a.example.ts.net:8444,a.example.ts.net:9000,b.example.ts.net'))).toEqual(['a.example.ts.net', 'b.example.ts.net'])
  })
})
