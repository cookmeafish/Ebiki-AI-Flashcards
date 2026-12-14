// Installed packages must never be writable by other users of the computer (a package shipped native libraries as
// 666: anyone on the machine could swap one, and Ebiki would load it as its owner).
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { stripWorldWrite } from './strip-world-write.mjs'

const posix = process.platform !== 'win32'
describe.skipIf(!posix)('stripWorldWrite', () => {
  it('removes write-for-everyone from every file and folder under the tree, keeps every other bit, never follows links', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sww-'))
    const dir = path.join(root, 'pkg', 'bin'); fs.mkdirSync(dir, { recursive: true })
    const lib = path.join(dir, 'lib.so'); fs.writeFileSync(lib, 'x'); fs.chmodSync(lib, 0o777)
    const ok = path.join(dir, 'ok.js'); fs.writeFileSync(ok, 'x'); fs.chmodSync(ok, 0o644)
    fs.chmodSync(dir, 0o777)
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), 'sww-out-')); const target = path.join(outside, 't'); fs.writeFileSync(target, 'x'); fs.chmodSync(target, 0o666)
    fs.symlinkSync(target, path.join(dir, 'link'))
    const n = stripWorldWrite(root)
    expect(fs.statSync(lib).mode & 0o777).toBe(0o775)
    expect(fs.statSync(dir).mode & 0o777).toBe(0o775)
    expect(fs.statSync(ok).mode & 0o777).toBe(0o644)
    expect(fs.statSync(target).mode & 0o777).toBe(0o666) // a link's target outside the tree is left alone
    expect(n).toBe(2)
    expect(stripWorldWrite(root)).toBe(0)
    expect(stripWorldWrite(path.join(root, 'missing'))).toBe(0)
    fs.rmSync(root, { recursive: true, force: true }); fs.rmSync(outside, { recursive: true, force: true })
  })
})
