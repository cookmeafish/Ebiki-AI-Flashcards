// THE RELEASE GATE: nothing reaches master (users' launchers update to origin master) unless all three pass:
//   1. tests   npx vitest run      (the whole suite; nothing whitelisted)
//   2. build   npx vite build      (into a temp folder; the repo's dist/ is not touched)
//   3. smoke   node scripts/smoke.mjs (the built app opens its main screens with no crash or console error)
// Exits 0 only when all three pass (scripts/releaseGate.mjs gateVerdict), 1 otherwise, 2 on bad arguments.
//
//   node scripts/release-check.mjs                 check the working tree as it is
//   node scripts/release-check.mjs --ref <commit>  check exactly that commit, in a clean temporary git worktree
//                                                  (what .githooks/pre-push does for a push to master)
//   npm run release-check                          same as the first line (Windows: same command)
import { spawnSync, execFileSync } from 'child_process'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { fileURLToPath } from 'url'
import { linkNodeModules } from './scratchTree.mjs'
import { gateVerdict, parseGateArgs } from './releaseGate.mjs'

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = parseGateArgs(process.argv.slice(2))
if (args.errors.length) { for (const e of args.errors) console.error('release-check:', e); process.exit(2) }

const steps = []
let worktree = null
let buildOut = null

function run(name, cmd, argv, opts) {
  console.log(`\n=== ${name}: ${[path.basename(cmd), ...argv].join(' ')}`)
  const t0 = Date.now()
  const r = spawnSync(cmd, argv, { stdio: 'inherit', windowsHide: true, ...opts })
  const ok = r.status === 0
  steps.push({ name, ok, detail: ok ? 'passed' : `exit ${r.status ?? r.error?.message ?? 'signal'}` })
  console.log(`=== ${name}: ${ok ? 'PASS' : 'FAIL'} (${Math.round((Date.now() - t0) / 1000)} s)`)
  return ok
}

try {
  let root = REPO
  if (args.ref) {
    const sha = execFileSync('git', ['rev-parse', '--verify', '--quiet', `${args.ref}^{commit}`], { cwd: REPO, encoding: 'utf8' }).trim()
    worktree = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-release-'))
    execFileSync('git', ['worktree', 'add', '--detach', worktree, sha], { cwd: REPO, stdio: ['ignore', 'ignore', 'inherit'] })
    linkNodeModules(path.join(REPO, 'node_modules'), path.join(worktree, 'node_modules'))
    root = worktree
    console.log(`release-check: commit ${sha} in ${worktree}`)
  } else console.log(`release-check: the working tree at ${REPO}`)

  const env = { ...process.env }
  for (const k of ['EBIKI_AUTO_EXIT', 'EBIKI_BUILT', 'EBIKI_BUILD_OUT', 'EBIKI_DATA_DIR', 'EBIKI_OPEN']) delete env[k]
  const vitest = path.join(root, 'node_modules', 'vitest', 'vitest.mjs')
  const vite = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js')
  run('tests', process.execPath, [vitest, 'run'], { cwd: root, env })
  buildOut = fs.mkdtempSync(path.join(os.tmpdir(), 'ebiki-release-build-'))
  run('build', process.execPath, [vite, 'build', '--logLevel', 'warn', '--outDir', buildOut, '--emptyOutDir'], { cwd: root, env })
  run('smoke', process.execPath, [path.join(REPO, 'scripts', 'smoke.mjs'), '--tree', root, ...(args.port ? ['--port', String(args.port)] : [])], { cwd: REPO, env })
} catch (e) {
  console.error('release-check:', e.message)
} finally {
  if (buildOut) fs.rmSync(buildOut, { recursive: true, force: true })
  if (worktree) {
    // node_modules holds links only: unlink them so nothing reaches into the real packages, then drop the worktree.
    const nm = path.join(worktree, 'node_modules')
    try { for (const n of fs.readdirSync(nm)) { const p = path.join(nm, n); if (fs.lstatSync(p).isSymbolicLink()) fs.unlinkSync(p) } } catch { /* none */ }
    try { execFileSync('git', ['worktree', 'remove', '--force', worktree], { cwd: REPO, stdio: 'ignore' }) } catch { fs.rmSync(worktree, { recursive: true, force: true }); try { execFileSync('git', ['worktree', 'prune'], { cwd: REPO, stdio: 'ignore' }) } catch { /* later */ } }
  }
}

const v = gateVerdict(steps)
console.log('\nRelease check:')
for (const s of steps) console.log(`  ${s.ok ? 'PASS' : 'FAIL'}  ${s.name} (${s.detail})`)
console.log(v.ok ? 'RELEASE CHECK PASS' : `RELEASE CHECK FAIL: ${v.failed.join(', ')}`)
process.exit(v.ok ? 0 : 1)
