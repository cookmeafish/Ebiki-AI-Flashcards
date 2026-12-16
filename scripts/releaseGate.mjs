// THE RELEASE GATE, pure half (tested in releaseGate.test.js). Users' launchers update to origin master, so nothing
// reaches master unless the full test suite, the production build and the smoke run pass on the EXACT commit pushed.
// scripts/release-check.mjs runs the steps; .githooks/pre-push runs it only when a push updates refs/heads/master.

export const MASTER_REF = 'refs/heads/master'
export const GATE_STEPS = ['tests', 'build', 'smoke'] // npx vitest run, npx vite build, node scripts/smoke.mjs
const ZERO = /^0+$/

// git's pre-push stdin: one line per ref, "<local ref> <local sha> <remote ref> <remote sha>".
export function parsePushUpdates(stdin) {
  const out = []
  for (const raw of String(stdin || '').split(/\r?\n/)) {
    const line = raw.trim()
    if (!line) continue
    const [localRef, localSha, remoteRef, remoteSha] = line.split(/\s+/)
    if (!localRef || !localSha || !remoteRef || !remoteSha) continue
    out.push({ localRef, localSha, remoteRef, remoteSha, deletes: ZERO.test(localSha) })
  }
  return out
}

// What the pre-push hook does with this push:
//   skip    nothing updates master: other branches and tags stay fast
//   gate    run the release check on each distinct commit going to master
//   refuse  the push deletes master (every user's update check would then find nothing to update to)
export function prePushDecision(updates) {
  const toMaster = (updates || []).filter((u) => u.remoteRef === MASTER_REF)
  if (!toMaster.length) return { action: 'skip', shas: [], reason: 'the push does not update master' }
  if (toMaster.some((u) => u.deletes)) return { action: 'refuse', shas: [], reason: 'the push deletes master' }
  const shas = [...new Set(toMaster.map((u) => u.localSha))]
  return { action: 'gate', shas, reason: `the push updates master to ${shas.map((s) => s.slice(0, 10)).join(', ')}` }
}

// The gate's verdict from its step results ([{ name, ok, detail }]). Every step in GATE_STEPS must have run AND
// passed: a step that never ran is a failure, never a pass. No step and no test is ever whitelisted.
export function gateVerdict(steps) {
  const byName = new Map((steps || []).map((s) => [s.name, s]))
  const failed = []
  for (const name of GATE_STEPS) {
    const s = byName.get(name)
    if (!s) failed.push(`${name} (did not run)`)
    else if (!s.ok) failed.push(name)
  }
  return { ok: failed.length === 0, failed }
}

// `--ref <commit>` (check that commit in a clean worktree; default: the working tree as it is), `--port N` (smoke port).
export function parseGateArgs(argv) {
  const out = { ref: null, port: null, errors: [] }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--ref') { out.ref = argv[++i] || null; if (!out.ref) out.errors.push('--ref needs a commit') }
    else if (a === '--port') {
      const n = Number(argv[++i])
      if (!Number.isInteger(n) || n < 1 || n > 65535 || n === 3000) out.errors.push('--port needs a free port number other than 3000')
      else out.port = n
    } else out.errors.push(`unknown argument "${a}"`)
  }
  if (out.ref && !/^[\w./][\w./-]*$/.test(out.ref)) out.errors.push(`--ref "${out.ref}" is not a commit name`)
  return out
}
