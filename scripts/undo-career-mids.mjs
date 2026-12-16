// Undo the one-time "mini guardians" conversion of saved Legends courses (1.106.0; src/server/dataConversions.js
// 'career-mid-bosses'), when the app is not at hand (otherwise: Settings > Data & updates > Undo mini guardians).
//
//   node scripts/undo-career-mids.mjs              every course the conversion changed loses its mini guardians
//     --dry-run     only say what would happen
//
// Close Ebiki first (it refuses while the app answers on port 3000). Each course keeps every lesson, guardian and
// island finished since; a guardian not beaten yet asks about its whole Part again, as before. The course is marked
// so the conversion does not add them again, and its version goes back to the one the older build wrote (2), so an
// older Ebiki reads it again. Nothing is deleted: each file it changes is first copied next to itself as
// <name>.before-undo-<stamp>.json. The backup the conversion made (map-<mode>-pre-mids.json) stays.
// The removal itself is the app's own removeMidBosses (src/features/legends/career.js), loaded through Vite.
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { resolveDataDir } from '../src/server/deckRestore.js'

export { resolveDataDir }
export const MARKER = path.join('features', 'legends', 'career-mids.json')
const BACKUP_RE = /^map-(.+)-pre-mids\.json$/

const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^﻿/, ''))
function writeAtomic(file, value) {
  const tmp = `${file}.${process.pid}.tmp`
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2))
  fs.renameSync(tmp, file)
}

// → { ok, dataDir, changed: [file], skipped: [{ file, why }], modes: [id], dryRun } | { ok: false, error }
// `remove(map, backup)` = removeMidBosses; it returns the map itself when there is nothing to remove.
// `canRead(map)` = the app's own version check (shapeMap(map) != null): a map this build cannot read (written by a
// NEWER Ebiki) is skipped and named, never rewritten (that would downgrade it).
// A mode whose marker entry is `fresh` (a course started with its minis, not a converted one) is skipped and named:
// the in-app Undo is not offered for it either.
export function undoCareerMids({ dataDir, remove, canRead, dryRun = false, now = new Date() }) {
  const dir = path.join(dataDir, 'features', 'legends')
  let names
  try { names = fs.readdirSync(dir) } catch (e) { return e.code === 'ENOENT' ? { ok: true, dataDir, changed: [], skipped: [], modes: [], dryRun } : { ok: false, error: `Could not read ${dir}: ${e.message}` } }
  const stamp = now.toISOString().replace(/[:.]/g, '-')
  const changed = [], skipped = [], modes = []
  let markerNow = null
  try { markerNow = readJson(path.join(dataDir, MARKER)) } catch { /* none or damaged: no entry is fresh */ }
  for (const name of names.filter((n) => BACKUP_RE.test(n)).sort()) {
    const id = name.match(BACKUP_RE)[1]
    if (markerNow?.modes?.[id]?.fresh) { skipped.push({ file: name, why: 'this course was started with its mini guardians (not converted), left as it is' }); continue }
    let backup = null
    try { backup = readJson(path.join(dir, name)) } catch (e) { skipped.push({ file: name, why: `backup unreadable (${e.message}); guardians not beaten are rebuilt from the course` }) }
    let touched = false
    for (const file of [`map-${id}.json`, `park-${id}-course.json`]) {
      const full = path.join(dir, file)
      if (!fs.existsSync(full)) continue
      let map
      try { map = readJson(full) } catch (e) { skipped.push({ file, why: `unreadable (${e.message}), left as it is` }); continue }
      if (!canRead(map)) { skipped.push({ file, why: `written by a newer Ebiki (version ${map?.version}), left as it is` }); continue }
      const back = remove(map, backup)
      if (back === map) continue
      touched = true
      changed.push(file)
      if (dryRun) continue
      fs.copyFileSync(full, path.join(dir, file.replace(/\.json$/, `.before-undo-${stamp}.json`)))
      writeAtomic(full, back)
    }
    modes.push(id)
    if (dryRun || !touched) continue
    const markerFile = path.join(dataDir, MARKER)
    let marker = { v: 1, modes: {} }
    try { marker = readJson(markerFile) } catch { /* none yet or damaged: a fresh one */ }
    const all = marker && typeof marker.modes === 'object' && marker.modes ? marker.modes : {}
    writeAtomic(markerFile, { ...marker, v: 1, modes: { ...all, [id]: { ...(all[id] || {}), undone: true, undoneAt: now.getTime() } } })
  }
  return { ok: true, dataDir, changed, skipped, modes, dryRun }
}

async function appRunning(port) {
  try {
    const ctl = new AbortController()
    const timer = setTimeout(() => ctl.abort(), 1500)
    await fetch(`http://localhost:${port}/api/alive`, { signal: ctl.signal })
    clearTimeout(timer)
    return true
  } catch { return false }
}

// The app's own removeMidBosses and shapeMap (its version check), loaded through Vite (extensionless imports).
async function loadAppParts(appRoot) {
  const { createServer } = await import('vite')
  const server = await createServer({ root: appRoot, configFile: false, logLevel: 'silent', server: { middlewareMode: true, hmr: false }, appType: 'custom', optimizeDeps: { noDiscovery: true } })
  try {
    const { removeMidBosses } = await server.ssrLoadModule('/src/features/legends/career.js')
    const { shapeMap } = await server.ssrLoadModule('/src/features/legends/map.js')
    return { remove: removeMidBosses, canRead: (m) => shapeMap(m) != null }
  } finally { await server.close() }
}

async function main(argv) {
  const dryRun = argv.includes('--dry-run')
  const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
  if (!dryRun && await appRunning(Number(process.env.EBIKI_PORT) || 3000)) { // EBIKI_PORT: the app on another port
    console.error('Ebiki is still running. Close it (and wait a few seconds), then run this again.')
    return 1
  }
  const { remove, canRead } = await loadAppParts(appRoot)
  const r = undoCareerMids({ dataDir: resolveDataDir(appRoot), remove, canRead, dryRun })
  if (!r.ok) { console.error(r.error); return 1 }
  for (const s of r.skipped) console.log(`Skipped ${s.file}: ${s.why}`)
  if (!r.changed.length) { console.log(`No course in ${r.dataDir} has mini guardians to remove.`); return 0 }
  console.log(`${r.dryRun ? 'Would remove' : 'Removed'} the mini guardians from ${r.changed.join(', ')}`)
  console.log(`in ${path.join(r.dataDir, 'features', 'legends')}`)
  if (!r.dryRun) console.log('Every lesson and guardian you finished is kept. The old files are kept next to them as *.before-undo-*.json.')
  return 0
}

const sameFile = (a, b) => {
  const real = (p) => { try { return fs.realpathSync(p) } catch { return path.resolve(p) } }
  const x = real(a), y = real(b)
  return process.platform === 'win32' ? x.toLowerCase() === y.toLowerCase() : x === y
}
if (process.argv[1] && sameFile(fileURLToPath(import.meta.url), process.argv[1])) {
  main(process.argv.slice(2)).then((code) => { process.exitCode = code })
}
