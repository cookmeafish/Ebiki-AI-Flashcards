// Installed packages are never writable by other users of the computer. One package shipped its native libraries
// as mode 666 (onnxruntime-node's GPU providers, 2026-12-14): on a shared machine anyone could swap one, and Ebiki
// would load it as its owner. Run after every install (postinstall); macOS and Linux only (Windows has no such bit).
// Never follows a link (lstat), so nothing outside the tree is touched.
//   node scripts/strip-world-write.mjs [dir]   default: node_modules beside this script's folder
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

// Clears the "others may write" bit on every file and folder under `root`. Returns how many it changed; a missing
// root or an entry it cannot change is skipped (an install must never fail on this).
export function stripWorldWrite(root) {
  if (process.platform === 'win32') return 0
  let changed = 0
  const walk = (p) => {
    let st
    try { st = fs.lstatSync(p) } catch { return }
    if (st.isSymbolicLink()) return
    if (st.mode & 0o002) { try { fs.chmodSync(p, st.mode & 0o7775); changed++ } catch { /* not ours: skip */ } }
    if (st.isDirectory()) {
      let names = []
      try { names = fs.readdirSync(p) } catch { return }
      for (const n of names) walk(path.join(p, n))
    }
  }
  walk(root)
  return changed
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'node_modules')
  const n = stripWorldWrite(root)
  if (n) console.log(`[install] made ${n} installed file(s) writable by this user only`)
}
