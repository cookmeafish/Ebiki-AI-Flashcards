// Undo the one-time "each deck owns its teaching settings" move (2026-12-13) from the backup it made first, when
// the app will not start (otherwise: Settings > Data & updates > Undo the deck settings move).
//
//   node scripts/restore-deck-records.mjs              restore modes/ from the backup the move named (its marker),
//                                                      else the only local-data-backup-deck-records-* folder
//   node scripts/restore-deck-records.mjs <folder>     restore from that backup folder (name or path); needed when
//                                                      several exist and none is named (the OLDEST is usually right)
//     --all         also put chats/, features/ and discover/ back (the move never changes chats or features; this
//                   also undoes everything since)
//     --no-rerun    keep the "already moved" marker, so this version of Ebiki does not move the decks again
//     --dry-run     only say what would happen
//
// Close Ebiki first (it refuses while the app answers on port 3000). Nothing is deleted: the current folders are
// moved aside into local-data-backup-before-restore-<stamp>/ inside the data folder (same drive, so a plain rename)
// before the backup is copied in. A folder that cannot be moved (a file held open) cancels the whole restore and puts
// back what was already moved: never half a restore. Left as they are: the empty Anki decks the move may have made,
// and memory hooks / grammar notes it COPIED into the record that kept a shared deck (copies, the originals stay).
// The logic lives in src/server/deckRestore.js (shared with the in-app Undo).
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { restoreDeckRecords } from '../src/server/deckRestore.js'

export { restoreDeckRecords, resolveDataDir, listBackups, namedBackup, BACKUP_PREFIX, MARKER } from '../src/server/deckRestore.js'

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
