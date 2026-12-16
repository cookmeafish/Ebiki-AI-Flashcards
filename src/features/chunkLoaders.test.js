// The update rollback loads EVERY on-demand chunk once while a new version is on probation
// (src/components/updateProbation.js). That only works if every lazyComponent registers its loader, optional features
// that are switched off included.
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { allChunkLoaders } from './registry'
import './index'

const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]))

describe('allChunkLoaders', () => {
  it('lists one loader per lazyComponent call in the features, off optional ones included', () => {
    const calls = walk(HERE)
      .filter((f) => /\.(js|jsx)$/.test(f) && !/\.test\.js$/.test(f) && !f.endsWith('registry.jsx'))
      .reduce((n, f) => n + (fs.readFileSync(f, 'utf8').match(/\blazyComponent\(/g) || []).length, 0)
    expect(calls).toBeGreaterThan(5)
    expect(allChunkLoaders().length).toBeGreaterThanOrEqual(calls)
    for (const [name, load] of allChunkLoaders()) {
      expect(typeof name).toBe('string')
      expect(typeof load).toBe('function')
    }
  })
})
