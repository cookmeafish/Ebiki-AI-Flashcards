import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { parsePushUpdates, prePushDecision, gateVerdict, parseGateArgs, GATE_STEPS, MASTER_REF } from './releaseGate.mjs'

const ROOT = path.resolve(__dirname, '..')
const A = 'a'.repeat(40), B = 'b'.repeat(40), Z = '0'.repeat(40)
const line = (lr, ls, rr, rs) => `${lr} ${ls} ${rr} ${rs}`

describe('pre-push: which pushes run the gate', () => {
  it('reads git\'s stdin lines, CRLF and blank lines too', () => {
    const u = parsePushUpdates(`${line('refs/heads/app', A, 'refs/heads/app', B)}\r\n\n${line('refs/heads/app', A, MASTER_REF, Z)}\n`)
    expect(u).toHaveLength(2)
    expect(u[1]).toMatchObject({ remoteRef: MASTER_REF, localSha: A, deletes: false })
    expect(parsePushUpdates('')).toEqual([])
    expect(parsePushUpdates('garbage')).toEqual([])
  })

  it('a push to another branch or a tag skips the gate', () => {
    expect(prePushDecision(parsePushUpdates(line('refs/heads/app', A, 'refs/heads/app-expansion', B))).action).toBe('skip')
    expect(prePushDecision(parsePushUpdates(line('refs/tags/v1', A, 'refs/tags/v1', Z))).action).toBe('skip')
    // a branch merely NAMED like master elsewhere is not master
    expect(prePushDecision(parsePushUpdates(line('refs/heads/master', A, 'refs/heads/old/master', B))).action).toBe('skip')
    expect(prePushDecision([]).action).toBe('skip')
  })

  it('any update of refs/heads/master runs the gate on the exact commit pushed', () => {
    const d = prePushDecision(parsePushUpdates(line('refs/heads/app-expansion', A, MASTER_REF, B)))
    expect(d).toMatchObject({ action: 'gate', shas: [A] })
    // a new master (remote sha zero) too, and HEAD:master
    expect(prePushDecision(parsePushUpdates(line('HEAD', B, MASTER_REF, Z))).shas).toEqual([B])
    // mixed with other refs: only master's commit is checked
    const mixed = prePushDecision(parsePushUpdates([line('refs/heads/x', A, 'refs/heads/x', Z), line('refs/heads/y', B, MASTER_REF, A)].join('\n')))
    expect(mixed.shas).toEqual([B])
  })

  it('deleting master is refused', () => {
    expect(prePushDecision(parsePushUpdates(line('(delete)', Z, MASTER_REF, A))).action).toBe('refuse')
  })
})

describe('the gate\'s verdict', () => {
  const all = (ok) => GATE_STEPS.map((name) => ({ name, ok }))
  it('passes only when tests, build and smoke all ran and passed', () => {
    expect(GATE_STEPS).toEqual(['tests', 'build', 'smoke'])
    expect(gateVerdict(all(true))).toEqual({ ok: true, failed: [] })
  })
  it('any failed step fails it (nothing is whitelisted)', () => {
    for (const name of GATE_STEPS) {
      const v = gateVerdict(GATE_STEPS.map((n) => ({ name: n, ok: n !== name })))
      expect(v).toEqual({ ok: false, failed: [name] })
    }
  })
  it('a step that never ran is a failure, never a pass', () => {
    expect(gateVerdict([{ name: 'tests', ok: true }])).toEqual({ ok: false, failed: ['build (did not run)', 'smoke (did not run)'] })
    expect(gateVerdict([]).ok).toBe(false)
    expect(gateVerdict(undefined).ok).toBe(false)
  })
})

describe('release-check arguments', () => {
  it('takes a commit and a port, never port 3000 or an option-looking ref', () => {
    expect(parseGateArgs(['--ref', A, '--port', '3101'])).toMatchObject({ ref: A, port: 3101, errors: [] })
    expect(parseGateArgs([]).errors).toEqual([])
    expect(parseGateArgs(['--port', '3000']).errors).toHaveLength(1)
    expect(parseGateArgs(['--ref', '--upload-pack=x']).errors.length).toBeGreaterThan(0)
    expect(parseGateArgs(['--ref']).errors).toHaveLength(1)
    expect(parseGateArgs(['--what']).errors).toHaveLength(1)
  })
})

describe('the hook is wired', () => {
  it('.githooks/pre-push hands git\'s arguments and stdin to scripts/pre-push.mjs, with LF endings', () => {
    const hook = fs.readFileSync(path.join(ROOT, '.githooks', 'pre-push'), 'utf8')
    expect(hook.startsWith('#!/bin/sh\n')).toBe(true)
    expect(hook).not.toMatch(/\r/)
    expect(hook).toMatch(/scripts\/pre-push\.mjs" "\$@"/)
    expect(fs.readFileSync(path.join(ROOT, '.gitattributes'), 'utf8')).toMatch(/^\.githooks\/\* text eol=lf$/m)
    expect(fs.readFileSync(path.join(ROOT, 'scripts', 'pre-push.mjs'), 'utf8')).toMatch(/release-check\.mjs'\), '--ref', sha/)
  })
  it('npm run smoke and npm run release-check exist', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
    expect(pkg.scripts.smoke).toBe('node scripts/smoke.mjs')
    expect(pkg.scripts['release-check']).toBe('node scripts/release-check.mjs')
  })
})
