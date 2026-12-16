// A throwaway copy of the app for the smoke run and the release gate (scripts/smoke.mjs, scripts/release-check.mjs).
// Everything the server writes (applang.json, active-deck.json, player.json, logs/, .local-sync/, the optimized build)
// lands in the COPY, so the owner's app folder and data are never read or written. node_modules is not copied: a real
// node_modules folder holds one link per package (a junction on Windows, no admin needed), so Vite's own cache
// (node_modules/.vite) is the copy's and never shared with a server running from the real folder.
import { execFileSync } from 'child_process'
import fs from 'fs'
import path from 'path'

// Never copied: dependencies (linked instead), git data, build output, caches, machine-local and user data folders.
export const SKIP_TOP = new Set(['node_modules', '.git', 'dist', '.ebiki-build', '.ebiki-build.tmp', '.cache', 'logs',
  '.scratch', '.local-sync', '.local-home', '.local-offline', 'modes', 'decks', 'chats', 'discover', 'cache', 'features',
  'players', 'devices', '.ebiki-store'])
// Never linked from node_modules: Vite's and other tools' caches belong to the copy.
export const SKIP_NM = new Set(['.vite', '.cache', '.vitest'])

// The files that make up the app at `src`: git's view when it is a repository (tracked plus new, not ignored), else a
// walk that leaves out SKIP_TOP. Paths come back relative, with forward slashes.
export function listAppFiles(src) {
  if (fs.existsSync(path.join(src, '.git'))) {
    try {
      const out = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { cwd: src, maxBuffer: 256 * 1024 * 1024 })
      return out.toString('utf8').split('\0').filter(Boolean).filter((f) => !SKIP_TOP.has(f.split('/')[0]))
    } catch { /* no git on PATH: walk */ }
  }
  const out = []
  const walk = (rel) => {
    for (const e of fs.readdirSync(path.join(src, rel), { withFileTypes: true })) {
      const r = rel ? `${rel}/${e.name}` : e.name
      if (!rel && SKIP_TOP.has(e.name)) continue
      if (e.isDirectory()) walk(r)
      else if (e.isFile()) out.push(r)
    }
  }
  walk('')
  return out
}

export function linkNodeModules(fromNm, toNm) {
  const real = fs.realpathSync(fromNm)
  fs.mkdirSync(toNm, { recursive: true })
  for (const e of fs.readdirSync(real, { withFileTypes: true })) {
    if (SKIP_NM.has(e.name)) continue
    const from = path.join(real, e.name)
    const to = path.join(toNm, e.name)
    if (fs.existsSync(to)) continue
    if (e.isDirectory() || (e.isSymbolicLink() && fs.statSync(from).isDirectory())) fs.symlinkSync(from, to, process.platform === 'win32' ? 'junction' : 'dir')
    else fs.copyFileSync(from, to)
  }
}

// Copies the app at `src` into `dest` (made fresh) and links its node_modules from `nodeModulesFrom`.
export function stageTree(src, dest, { nodeModulesFrom = path.join(src, 'node_modules') } = {}) {
  fs.rmSync(dest, { recursive: true, force: true })
  fs.mkdirSync(dest, { recursive: true })
  let n = 0
  for (const rel of listAppFiles(src)) {
    const from = path.join(src, ...rel.split('/'))
    let st
    try { st = fs.statSync(from) } catch { continue } // deleted in the working tree, still in git's index
    if (!st.isFile()) continue
    const to = path.join(dest, ...rel.split('/'))
    fs.mkdirSync(path.dirname(to), { recursive: true })
    fs.copyFileSync(from, to)
    n++
  }
  if (!fs.existsSync(nodeModulesFrom)) throw new Error(`no node_modules at ${nodeModulesFrom}: run npm install first`)
  linkNodeModules(nodeModulesFrom, path.join(dest, 'node_modules'))
  return n
}

// Removes a scratch folder. Links inside node_modules are removed as links (never followed into the real packages).
export function removeTree(dir) {
  const nm = path.join(dir, 'node_modules')
  try {
    for (const name of fs.readdirSync(nm)) {
      const p = path.join(nm, name)
      const st = fs.lstatSync(p)
      if (st.isSymbolicLink()) fs.unlinkSync(p) // Node's lstat reports a Windows junction as a link too
    }
  } catch { /* no node_modules */ }
  fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
