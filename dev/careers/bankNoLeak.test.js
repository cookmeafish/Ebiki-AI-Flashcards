// Reviewer-only files never ship (oversight, 2026-12-14): bank/t2/<N-N>.json (each question's T2 note: the closest
// earlier decision and how this one differs) and bank/stamps/ stay in the sources. The real build-bank.mjs runs on a
// temp copy of the invented beekeeping fixture with a unique marker in every t2 note; nothing it writes may hold it.
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { execFileSync } from 'child_process'
import { fileURLToPath } from 'url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const FIX = path.join(HERE, 'fixtures', 'beekeeping-fixture')
const MARKER = 'ZQXJ-T2-NOTE-MARKER'

const walk = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])) : [])

describe('bank/t2 and bank/stamps stay out of the shipped bank', () => {
  it('a build with t2 notes writes only manifest.json and q-N-N.json, and no note text', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-noleak-'))
    try {
      fs.cpSync(FIX, path.join(dir, 'src'), { recursive: true })
      const qs = JSON.parse(fs.readFileSync(path.join(dir, 'src', 'bank', '7-1.json'), 'utf8'))
      fs.mkdirSync(path.join(dir, 'src', 'bank', 't2'))
      fs.writeFileSync(path.join(dir, 'src', 'bank', 't2', '7-1.json'), JSON.stringify(Object.fromEntries(qs.map((q) => [q.id, `${MARKER} closest: none; differs by its own decision.`]))))
      const out = execFileSync(process.execPath, [path.join(HERE, 'build-bank.mjs'), 'beekeeping-fixture', '--src', path.join(dir, 'src'),
        '--package', path.join(dir, 'src', 'beekeeping-fixture.json'), '--out', path.join(dir, 'bank'), '--reviews', path.join(dir, 'reviews'),
        '--allow-short', '--no-private', '--phrases', path.join(dir, 'none.json')], { encoding: 'utf8' })
      expect(out.trim().split('\n').pop()).toBe('no problems')
      expect(out).not.toContain(MARKER)
      expect(fs.readdirSync(path.join(dir, 'bank')).sort()).toEqual(['manifest.json', 'q-7-1.json'])
      for (const f of [...walk(path.join(dir, 'bank')), ...walk(path.join(dir, 'reviews'))]) {
        const text = fs.readFileSync(f, 'utf8')
        expect(text, f).not.toContain(MARKER)
        expect(text, f).not.toMatch(/"t2"/)
      }
    } finally { fs.rmSync(dir, { recursive: true, force: true }) }
  }, 30000)
})
