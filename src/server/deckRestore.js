// Undo of the one-time deck move (2026-12-13), shared by /api/deck-migration's "restore" action (the in-app Undo) and
// scripts/restore-deck-records.mjs (when the app will not start). Node only, never deletes anything: the folders it
// replaces are moved aside into local-data-backup-before-restore-<stamp>/ inside the data folder first.
import fs from 'fs'
import path from 'path'

export const BACKUP_PREFIX = 'local-data-backup-deck-records-'
export const MARKER = '.deck-records.json'
export const JOURNAL = '.deck-records.pending.json'

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''))
const tryJson = (file) => { try { return readJson(file) } catch { return null } }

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

// Where backups live: the DATA folder (since 1.84.2: on a shared folder every computer finds the same backup, so a
// move finished or undone on another computer uses the backup taken BEFORE it), then the app folder (older runs).
const roots = (appRoot, dataDir) => [...new Set([dataDir, appRoot].filter(Boolean))]
const ls = (dir) => { try { return fs.readdirSync(dir) } catch { return [] } }

// Every backup the move made, oldest first (the stamp is an ISO time, so names sort by time).
export function listBackups(appRoot, dataDir = appRoot) {
  const out = new Set()
  for (const r of roots(appRoot, dataDir)) for (const n of ls(r)) if (n.startsWith(BACKUP_PREFIX) && fs.statSync(path.join(r, n)).isDirectory()) out.add(n)
  return [...out].sort()
}

// The full path of a backup by name, in the data folder first (null if it is nowhere or has no modes/).
export function backupPath(appRoot, dataDir, name) {
  if (typeof name !== 'string' || !name.startsWith(BACKUP_PREFIX) || /[\\/]/.test(name)) return null
  for (const r of roots(appRoot, dataDir)) if (fs.existsSync(path.join(r, name, 'modes'))) return path.join(r, name)
  return null
}

// The backup the move itself named (its marker, else its unfinished journal), if that folder still exists.
export function namedBackup(appRoot, dataDir) {
  for (const f of [MARKER, JOURNAL]) {
    const name = tryJson(path.join(dataDir, 'modes', f))?.backup
    if (backupPath(appRoot, dataDir, name)) return name
  }
  return null
}

// The name the journal or marker gives, whether or not this computer can see that folder (another computer's run).
export function journalBackupName(dataDir) {
  for (const f of [MARKER, JOURNAL]) {
    const name = tryJson(path.join(dataDir, 'modes', f))?.backup
    if (typeof name === 'string' && name.startsWith(BACKUP_PREFIX) && !/[\\/]/.test(name)) return name
  }
  return null
}

const stampNow = (now) => now.toISOString().replace(/[:.]/g, '-')

// Returns { ok, error?, backup, dataDir, parked, restored, marker, parkDir }.
// noRerun keeps the marker (adds restored: true), so this version does not move the decks again.
export function restoreDeckRecords({ appRoot, dataDir = resolveDataDir(appRoot), backup = null, all = false, noRerun = false, dryRun = false, now = new Date(), rename = fs.renameSync }) {
  let name = backup || namedBackup(appRoot, dataDir)
  if (!name) {
    const found = listBackups(appRoot, dataDir)
    if (!found.length) return { ok: false, error: `no ${BACKUP_PREFIX}* folder in ${roots(appRoot, dataDir).join(' or ')}` }
    if (found.length > 1) return { ok: false, backups: found, error: `several backups, name the one to use (the oldest is usually the state before the move):\n  ${found.join('\n  ')}` }
    name = found[0]
  }
  const from = path.isAbsolute(name) ? name : (backupPath(appRoot, dataDir, name) || path.join(appRoot, name))
  if (!fs.existsSync(path.join(from, 'modes'))) return { ok: false, error: `${from} has no modes/ folder` }
  const entries = (all ? ['modes', 'chats', 'features', 'discover'] : ['modes']).filter((e) => fs.existsSync(path.join(from, e)))
  const markerFile = path.join(dataDir, 'modes', MARKER)
  const marker = noRerun ? (tryJson(markerFile) || {}) : null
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
  // Copied beside the live folder first, then renamed into place: a copy that fails halfway (disk full, the share
  // dropped) leaves no half-restored folder; everything parked goes back and nothing was changed.
  const staged = []
  try {
    for (const e of entries) {
      const tmp = path.join(dataDir, `${e}.restoring-${stampNow(now)}`)
      fs.rmSync(tmp, { recursive: true, force: true })
      fs.cpSync(path.join(from, e), tmp, { recursive: true })
      staged.push([tmp, e])
    }
    for (const [tmp, e] of staged) rename(tmp, path.join(dataDir, e))
  } catch (err) {
    for (const [tmp] of staged) { try { fs.rmSync(tmp, { recursive: true, force: true }) } catch { /* left for a later look */ } }
    for (const e of entries) { if (!result.parked.includes(e)) { try { fs.rmSync(path.join(dataDir, e), { recursive: true, force: true }) } catch { /* */ } } }
    for (const done of [...result.parked].reverse()) { try { fs.rmSync(path.join(dataDir, done), { recursive: true, force: true }); rename(path.join(parkDir, done), path.join(dataDir, done)) } catch { /* the parked copy stays in parkDir */ } }
    try { fs.rmdirSync(parkDir) } catch { /* not empty: leave it */ }
    return { ok: false, error: `could not copy the backup back (${err.code || err.message}). Nothing was changed.` }
  }
  // The backup's modes/ predates the move: no journal, no lock, no marker. Only --no-rerun writes the marker back.
  if (marker) fs.writeFileSync(markerFile, JSON.stringify({ ...marker, backup: path.basename(from), restored: true, restoredAt: now.toISOString() }, null, 2))
  return result
}
