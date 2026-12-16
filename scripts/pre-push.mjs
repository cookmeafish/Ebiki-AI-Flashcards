// Called by .githooks/pre-push with git's arguments (remote name, url) and the refs being pushed on stdin. Runs the
// release gate (scripts/release-check.mjs --ref <sha>) for every commit going to refs/heads/master; any other push
// returns at once. Decision logic: prePushDecision in scripts/releaseGate.mjs (tested).
import { spawnSync } from 'child_process'
import path from 'path'
import { fileURLToPath } from 'url'
import { parsePushUpdates, prePushDecision } from './releaseGate.mjs'

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const chunks = []
for await (const c of process.stdin) chunks.push(c)
const decision = prePushDecision(parsePushUpdates(Buffer.concat(chunks).toString('utf8')))

if (decision.action === 'skip') process.exit(0)
if (decision.action === 'refuse') {
  console.error(`pre-push: refused, ${decision.reason}.`)
  process.exit(1)
}
console.error(`pre-push: ${decision.reason}: running the release check (tests, build, smoke). This takes a few minutes.`)
for (const sha of decision.shas) {
  const r = spawnSync(process.execPath, [path.join(REPO, 'scripts', 'release-check.mjs'), '--ref', sha], { cwd: REPO, stdio: ['ignore', 'inherit', 'inherit'] })
  if (r.status !== 0) {
    console.error(`pre-push: the release check FAILED for ${sha.slice(0, 10)}, so nothing was pushed to master. Fix it, commit, and push again.`)
    process.exit(1)
  }
}
console.error('pre-push: release check passed.')
process.exit(0)
