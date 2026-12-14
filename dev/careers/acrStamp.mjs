// REVIEW STAMPS for the acronym choice bank (plan docs/plans/2026-11-16-exam-format-questions.md D4.2a, the same gate
// as D3.2): a stamp records that a pass was done on a question's text exactly as it is now. Any later edit changes the
// hash and the question stops shipping until that pass is done again.
//   p1 author (wrote it, all code checks pass), p2 blind check (a reader seeing only the acronym, the context and the
//   sorted options marks every option that is a real expansion: exactly the answer), p3 checklist (the A checks of
//   build-acr.mjs pass on this text), p4 fact check (answer matches the public list or its reviewed fix, no wrong
//   option a recognized meaning), oversight (the reviewing session looked at it).
//
//   node dev/careers/acrStamp.mjs <pass> [qid ...]      no ids = every question in the source bank
import fs from 'node:fs'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'

export const ACR_PASSES = ['p1', 'p2', 'p3', 'p4', 'oversight']
export const acrHash = (q) => crypto.createHash('sha256')
  .update(JSON.stringify({ id: q.id, acr: q.acr, answer: q.answer, context: q.context || '', wrong: q.wrong, sig: q.sig }))
  .digest('hex')
export const acrStamped = (q, stamp) => ACR_PASSES.every((p) => stamp?.[p] === acrHash(q))

const ROOT = new URL('../..', import.meta.url).pathname.replace(/\/$/, '')
export const acrPaths = (course = 'security-plus-sy0-701') => ({
  src: `${ROOT}/dev/careers/sources/${course}/bank/acr.json`,
  stamps: `${ROOT}/dev/careers/sources/${course}/bank/stamps/acr.json`,
  out: `${ROOT}/public/careers/${course}/bank/acr.json`,
})

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [pass, ...ids] = process.argv.slice(2)
  if (!ACR_PASSES.includes(pass)) { console.error(`usage: node dev/careers/acrStamp.mjs <${ACR_PASSES.join('|')}> [qid ...]`); process.exit(2) }
  const P = acrPaths()
  const { questions } = JSON.parse(fs.readFileSync(P.src, 'utf8'))
  const stamps = fs.existsSync(P.stamps) ? JSON.parse(fs.readFileSync(P.stamps, 'utf8')) : {}
  const want = ids.length ? new Set(ids) : null
  let n = 0
  for (const q of questions) if (!want || want.has(q.id)) { stamps[q.id] = { ...stamps[q.id], [pass]: acrHash(q) }; n++ }
  const missing = want ? [...want].filter((id) => !questions.some((q) => q.id === id)) : []
  for (const id of missing) console.log(`no question ${id}`)
  fs.mkdirSync(new URL('.', `file://${P.stamps}`).pathname, { recursive: true })
  fs.writeFileSync(P.stamps, JSON.stringify(Object.fromEntries(Object.keys(stamps).sort().map((k) => [k, stamps[k]])), null, 1) + '\n')
  console.log(`stamped ${pass} on ${n} question(s)${missing.length ? `, ${missing.length} unknown` : ''}`)
  process.exit(missing.length ? 1 : 0)
}
