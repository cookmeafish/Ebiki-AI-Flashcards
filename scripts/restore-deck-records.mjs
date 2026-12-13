// Undo the one-time "each deck owns its teaching settings" move (2026-12-13) from the backup it made first.
//
//   node scripts/restore-deck-records.mjs              restore modes/ from THE local-data-backup-deck-records-* folder
//   node scripts/restore-deck-records.mjs <folder>     restore from that backup folder (name or path); needed when there
//                                                      are several (a retried move may back up a half-moved state too,
//                                                      so the right one is usually the OLDEST)
//     --all         also put chats/ and features/ back (the move never changes them; this also undoes later chats)
//     --no-rerun    keep the "already moved" marker, so this version of Ebiki does not move the decks again
//     --dry-run     only say what would happen
//
// Close Ebiki first (it refuses while the app answers on port 3000). Nothing is deleted: the current folders are
// moved aside into local-data-backup-before-restore-<stamp>/ inside the data folder (same drive, so a plain rename)
// before the backup is copied in. A folder that cannot be moved (a file held open) cancels the whole restore and puts
// back what was already moved: never half a restore.
// The move only rewrites modes/ (the records, plus the marker modes/.deck-records.json). Without --no-rerun the
// marker goes too, so this version moves the decks again at its next start: to stay on the old records for good,
// also go back to the previous Ebiki version. Left as they are: the empty Anki deck the move may have made, and
// memory hooks / grammar notes it COPIED into the record that kept a shared deck (copies, the originals stay).
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

export const BACKUP_PREFIX = 'local-data-backup-deck-records-'
export const MARKER = '.deck-records.json'

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''))

// The data folder exactly as the server picks it: EBIKI_DATA_DIR, else datadir.json's dataDir, else the app folder.
export function resolveDataDir(appRoot, env = process.env) {
  const fromEnv = String(env.EBIKI_DATA_DIR || '').trim()
  if (fromEnv) return path.resolve(fromEnv)
  try {
    const saved = String(readJson(path.join(appRoot, 'datadir.json')).dataDir || '').trim()
    if (saved) return path.resolve(saved)
  } catch { /* no pointer file: the app folder */ }
  return appRoot
}

// Every backup the move made, oldest first (the stamp is an ISO time, so names sort by time).
export function listBackups(appRoot) {
  return fs.readdirSync(appRoot).filter((n) => n.startsWith(BACKUP_PREFIX) && fs.statSync(path.join(appRoot, n)).isDirectory()).sort()
}

const stampNow = (now) => now.toISOString().replace(/[:.]/g, '-')

// Returns { ok, error?, backup, dataDir, parked, restored, marker } and never deletes anything.
export function restoreDeckRecords({ appRoot, dataDir = resolveDataDir(appRoot), backup = null, all = false, noRerun = false, dryRun = false, now = new Date(), rename = fs.renameSync }) {
  let name = backup
  if (!name) {
    const found = listBackups(appRoot)
    if (!found.length) return { ok: false, error: `no ${BACKUP_PREFIX}* folder in ${appRoot}` }
    if (found.length > 1) return { ok: false, backups: found, error: `several backups, name the one to use (the oldest is usually the state before the move):\n  ${found.join('\n  ')}` }
    name = found[0]
  }
  const from = path.isAbsolute(name) ? name : path.join(appRoot, name)
  if (!fs.existsSync(path.join(from, 'modes'))) return { ok: false, error: `${from} has no modes/ folder` }
  const entries = (all ? ['modes', 'chats', 'features'] : ['modes']).filter((e) => fs.existsSync(path.join(from, e)))
  const markerFile = path.join(dataDir, 'modes', MARKER)
  const marker = noRerun && fs.existsSync(markerFile) ? fs.readFileSync(markerFile, 'utf8') : null
  const parkDir = path.join(dataDir, `local-data-backup-before-restore-${stampNow(now)}`)
  const result = { ok: true, backup: from, dataDir, parked: [], restored: entries, marker: noRerun ? 'kept' : 'removed', parkDir }
  if (dryRun) return { ...result, dryRun: true }
  for (const e of entries) {
    const live = path.join(dataDir, e)
    if (!fs.existsSync(live)) continue
    fs.mkdirSync(parkDir, { recursive: true })
    try { rename(live, path.join(parkDir, e)) } catch (err) {
      for (const done of [...result.parked].reverse()) rename(path.join(parkDir, done), path.join(dataDir, done))
      try { fs.rmdirSync(parkDir) } catch { /* not empty: leave it */ }
      return { ok: false, error: `could not move ${live} aside (${err.code || err.message}): is Ebiki or another program (antivirus, a sync tool) still using it? Nothing was changed.` }
    }
    result.parked.push(e)
  }
  for (const e of entries) fs.cpSync(path.join(from, e), path.join(dataDir, e), { recursive: true })
  if (marker !== null) fs.writeFileSync(markerFile, marker)
  else if (noRerun) fs.writeFileSync(markerFile, JSON.stringify({ at: now.toISOString(), restored: true, report: [] }, null, 2))
  return result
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

async function main(argv) {
  const flags = new Set(argv.filter((a) => a.startsWith('--')))
  const backup = argv.find((a) => !a.startsWith('--')) || null
  const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
  if (!flags.has('--dry-run') && await appRunning(3000)) {
    console.error('Ebiki is still running. Close it (and wait a few seconds), then run this again.')
    return 1
  }
  const r = restoreDeckRecords({ appRoot, backup, all: flags.has('--all'), noRerun: flags.has('--no-rerun'), dryRun: flags.has('--dry-run') })
  if (!r.ok) { console.error(r.error); return 1 }
  console.log(`${r.dryRun ? 'Would restore' : 'Restored'} ${r.restored.join(', ')} from ${r.backup}`)
  console.log(`into ${r.dataDir}`)
  if (!r.dryRun && r.parked.length) console.log(`The folders that were there are kept in ${r.parkDir}`)
  console.log(r.marker === 'kept'
    ? 'This version of Ebiki will NOT move the decks again.'
    : 'This version of Ebiki moves the decks again at its next start (a new backup first). To stay on the old records, also go back to the previous Ebiki version, or run this with --no-rerun.')
  return 0
}

// Run as a command (not when a test imports it). Compared through realpath and, on Windows, ignoring case: a lower-case
// drive letter or a junction made the two paths differ and the script did nothing.
const sameFile = (a, b) => {
  const real = (p) => { try { return fs.realpathSync(p) } catch { return path.resolve(p) } }
  const x = real(a), y = real(b)
  return process.platform === 'win32' ? x.toLowerCase() === y.toLowerCase() : x === y
}
if (process.argv[1] && sameFile(fileURLToPath(import.meta.url), process.argv[1])) {
  main(process.argv.slice(2)).then((code) => { process.exitCode = code })
}
