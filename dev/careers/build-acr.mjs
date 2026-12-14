// Builds dev/careers/sources/<id>/bank/acr.json (plan docs/plans/2026-11-16-exam-format-questions.md D4.2a) from the
// hand-written ALTERNATE WORDS in dev/careers/acr-alts/island-<n>.json, and checks it (a preview of exam/acrChecks.js:
// A1 shape, A2 spells, A3 never right, A4 parallel, A7 leak). Exit 1 on any failure.
//   node dev/careers/build-acr.mjs            all islands that have a file
//   node dev/careers/build-acr.mjs --only 2   check island 2 alone (nothing written)
//
// island-<n>.json: { "<acr id>": [ [context, alts], ... one per meaning, in the package's expansion order ] }.
// `alts` has one entry per letter-carrying word of the answer (words that are not "and", "of", "the", "for", "to",
// "in", "on", "a"; hyphen parts and commas split words): null keeps the word, else [alt1, alt2], two replacement
// words that keep that word's letters for the acronym (A2) and are not real terms. At least two words need alts.
// `context` ("" unless the acronym has 2+ meanings or another acronym has its letters in another case): 2 to 6 words
// naming the field, no word of the answer.
// Each question takes one of three SHAPES, an equal third of the island each, dealt by a hash of its id: the answer in the middle (three one-word
// changes), a wrong option in the middle, or a chain, so no word-sharing rule finds the answer (A7).
import fs from 'node:fs'
import path from 'node:path'
const root = new URL('../..', import.meta.url).pathname.replace(/\/$/, '')
const { fnv } = await import(root + '/src/features/legends/hash.js')
const { expansionKey } = await import(root + '/src/features/legends/exam/acronymQuiz.js')
const { spellsAcronym } = await import(root + '/dev/careers/acr-spells.mjs')
const COURSE = 'security-plus-sy0-701'
const pkg = JSON.parse(fs.readFileSync(`${root}/public/careers/${COURSE}.json`, 'utf8'))
const all = pkg.areas.flatMap((a) => a.acronyms || [])
const byId = new Map(all.map((e) => [e.id, e]))
const islandOf = new Map(pkg.areas.flatMap((a, i) => (a.acronyms || []).map((e) => [e.id, i + 1])))
const SKIP = new Set(['and', 'of', 'the', 'for', 'to', 'in', 'on', 'a'])
const LEAK_MAX = 0.35
const dir = `${root}/dev/careers/acr-alts`
const only = process.argv.includes('--only') ? Number(process.argv[process.argv.indexOf('--only') + 1]) : null
const SKIPPED = JSON.parse(fs.readFileSync(`${dir}/skipped.json`, 'utf8'))

const tokens = (s) => s.split(/([\s,\-&]+)/)
const slots = (toks) => toks.map((t, i) => (i % 2 === 0 && t && !SKIP.has(t.toLowerCase()) ? i : -1)).filter((i) => i >= 0)
function build(answer, alts, h, shapeAt) {
  const toks = tokens(answer); const pos = slots(toks)
  if (!Array.isArray(alts) || alts.length !== pos.length) throw new Error(`alts for "${answer}": ${alts?.length} given, ${pos.length} words (${pos.map((p) => toks[p]).join(', ')})`)
  const P = pos.map((p, k) => ({ p, a: alts[k] })).filter((x) => x.a)
  if (P.length < 2) throw new Error(`alts for "${answer}": at least two words need alternates`)
  for (const x of P) if (!Array.isArray(x.a) || x.a.length !== 2) throw new Error(`alts for "${answer}": "${toks[x.p]}" needs exactly 2 alternates`)
  const r = Math.floor(h / 3) % P.length; const [x, y, z] = [P[r], P[(r + 1) % P.length], P.length > 2 ? P[(r + 2) % P.length] : null]
  const sub = (base, at, w) => { const t = [...base]; t[at.p] = w; return t }
  const A = toks; const shape = ['center', 'hub', 'chain'][shapeAt]
  let o
  if (shape === 'center') o = [sub(A, x, x.a[0]), sub(A, y, y.a[0]), z ? sub(A, z, z.a[0]) : sub(A, x, x.a[1])]
  else if (shape === 'hub') { const B = sub(A, x, x.a[0]); o = [B, sub(B, y, y.a[0]), z ? sub(B, z, z.a[0]) : sub(B, y, y.a[1])] }
  else { const B = sub(A, x, x.a[0]); const C = sub(B, y, y.a[0]); o = [B, C, z ? sub(C, z, z.a[0]) : sub(C, x, x.a[1])] }
  // A CHAIN WITH A TURNED TAIL when the shape left the answer the only option missing a word the other three share
  // (a one-item giveaway, oversight 2026-12-14): answer, B (x changed), C (y changed too), D (x changed again, the
  // other way), so x's first replacement sits in two wrong options and no word is in all three. (A square tied every
  // rule at 25% but lifted the hub rule over its limit across the bank.)
  if (soleOdd(answer, o.map((t) => t.join('')))) { const B = sub(A, x, x.a[0]); const C = sub(B, y, y.a[0]); o = [B, C, sub(C, x, x.a[1])]; return { shape: 'tail', wrong: o.map((t) => t.join('')) } }
  return { shape, wrong: o.map((t) => t.join('')) }
}
// A7 per item: is the answer the ONLY option missing a word that the other three all have?
const wordSet = (s) => new Set(s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean))
function soleOdd(answer, wrong) {
  const o = [answer, ...wrong].map(wordSet)
  const odd = o.map((own, i) => { const others = o.filter((_, j) => j !== i); return [...others[0]].some((t) => others.every((s) => s.has(t)) && !own.has(t)) })
  return odd[0] && odd.filter(Boolean).length === 1
}

const real = new Map(); for (const e of all) for (const x of [...e.expansions, ...(e.listed || [])]) real.set(expansionKey(x), e.acronym)
const words = (s) => String(s).split(/[\s\-]+/).filter(Boolean).length
const sameLettersOther = (e) => all.some((o) => o.id !== e.id && o.acronym.toLowerCase() === e.acronym.toLowerCase())
const problems = []
const questions = []
const files = fs.readdirSync(dir).filter((f) => /^island-\d+\.json$/.test(f)).sort()
for (const f of files) {
  const n = Number(f.match(/\d+/)[0]); if (only && n !== only) continue
  const D = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))
  // shapes in equal thirds per island, dealt in the order of a hash of the question id (never id order): hash % 3
  // alone gave one island 55% answer-in-the-middle questions, which the most-shared rule always finds
  // An acronym dropped AFTER its island was stamped stays in the file as "skip" (reason in skipped.json): it keeps its
  // place in this deal, so the other questions keep their shapes and stamps.
  const ids = Object.entries(D).flatMap(([acr, metas]) => (Array.isArray(metas) ? metas.map((_, i) => `${acr}.${i}`) : metas === 'skip' ? [`${acr}.0`] : []))
  const rank = new Map(ids.map((id) => [id, parseInt(fnv(`shape:${id}`), 36)]).sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1)).map(([id], k) => [id, k % 3]))
  for (const [acr, metas] of Object.entries(D)) {
    const e = byId.get(acr); if (!e) { problems.push(`${f}: unknown acronym id ${acr}`); continue }
    if (islandOf.get(acr) !== n) problems.push(`${acr}: the package puts it in island ${islandOf.get(acr)}, not ${n}`)
    if (metas === 'skip') { if (!SKIPPED[acr]) problems.push(`${acr}: "skip" needs a reason in skipped.json`); continue }
    if (!Array.isArray(metas) || metas.length !== e.expansions.length) { problems.push(`${acr}: ${e.expansions.length} meanings, ${metas?.length} entries`); continue }
    const sig = fnv(e.expansions.join('\u0001'))
    metas.forEach(([context, alts], i) => {
      const id = `${acr}.${i}`; const answer = e.expansions[i]
      let built; try { built = build(answer, alts, parseInt(fnv(id), 36), rank.get(id)) } catch (err) { problems.push(`${id}: ${err.message}`); return }
      const needCtx = e.expansions.length > 1 || sameLettersOther(e)
      if (needCtx && !context) problems.push(`${id}: needs a context (2+ meanings or another acronym with these letters)`)
      if (!needCtx && context) problems.push(`${id}: context only for 2+ meanings or a letter clash`)
      if (context) {
        const cw = context.toLowerCase().split(/\W+/); const aw = answer.toLowerCase().split(/\W+/).filter((w) => w.length > 2)
        if (aw.some((w) => cw.includes(w))) problems.push(`${id}: context names a word of the answer`)
        if (cw.filter(Boolean).length < 2 || cw.filter(Boolean).length > 6) problems.push(`${id}: context must be 2 to 6 words`)
      }
      if (soleOdd(answer, built.wrong)) problems.push(`${id}: A7 the answer is the only option missing a word the other three share`)
      const keys = new Set([expansionKey(answer)])
      for (const w of built.wrong) {
        if (!spellsAcronym(e.acronym, w)) problems.push(`${id}: A2 "${w}" cannot spell ${e.acronym}`)
        const k = expansionKey(w)
        if (real.has(k)) problems.push(`${id}: A3 "${w}" is a real expansion of ${real.get(k)}`)
        if (keys.has(k)) problems.push(`${id}: A3 "${w}" repeats an option`); keys.add(k)
        if (Math.abs(words(w) - words(answer)) > 1) problems.push(`${id}: A4 "${w}" word count`)
        if (Math.abs(w.length - answer.length) > 0.4 * answer.length) problems.push(`${id}: A4 "${w}" length ${w.length} vs ${answer.length}`)
        if (/[‐-―<]/.test(w)) problems.push(`${id}: A1 "${w}" has a dash or <`)
      }
      questions.push({ id, acr, answer, context: context || '', wrong: built.wrong, sig, shape: built.shape, island: n })
    })
  }
}

// THE WORD-SHARE LEAK (A7): four guessing rules, ties split; each must pick the answer at most LEAK_MAX.
const fold = (s) => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
function shareRule(q, pickMax) {
  const opts = [q.answer, ...q.wrong].map((s) => new Set(fold(s)))
  const sc = opts.map((a, i) => opts.reduce((m, b, j) => (i === j ? m : m + [...a].filter((w) => b.has(w)).length), 0))
  const best = pickMax ? Math.max(...sc) : Math.min(...sc)
  const tied = sc.map((s, i) => (s === best ? i : -1)).filter((i) => i >= 0)
  return tied.includes(0) ? 1 / tied.length : 0
}
const oneSwap = (a, b) => { const x = a.split(/[\s,\-&]+/), y = b.split(/[\s,\-&]+/); return x.length === y.length && x.filter((w, i) => w !== y[i]).length === 1 }
function nbRule(q, pick) {
  const o = [q.answer, ...q.wrong]; const nb = o.map((a, i) => o.filter((b, j) => i !== j && oneSwap(a, b)).length)
  const tied = pick === 'hub' ? nb.map((v, i) => (v === Math.max(...nb) ? i : -1)) : nb.map((v, i) => (v === 1 ? i : -1))
  const t = tied.filter((i) => i >= 0); return t.length ? (t.includes(0) ? 1 / t.length : 0) : 0.25
}
const leak = (qs) => {
  const avg = (fn) => qs.reduce((m, q) => m + fn(q), 0) / qs.length
  return { most: avg((q) => shareRule(q, true)), least: avg((q) => shareRule(q, false)), hub: avg((q) => nbRule(q, 'hub')), end: avg((q) => nbRule(q, 'end')) }
}
const pct = (l) => Object.entries(l).map(([k, v]) => `${k} ${(100 * v).toFixed(1)}%`).join(', ')
for (const n of [...new Set(questions.map((q) => q.island))]) {
  const qs = questions.filter((q) => q.island === n)
  console.log(`island ${n}: ${qs.length} questions; picks the answer: ${pct(leak(qs))}`)
}
if (questions.length >= 20) {
  const l = leak(questions); console.log(`all: ${questions.length} questions; ${pct(l)} (chance 25%, limit 35%)`)
  for (const [k, v] of Object.entries(l)) if (v > LEAK_MAX) problems.push(`A7: the ${k} rule picks the answer ${(100 * v).toFixed(1)}%`)
}
for (const p of problems) console.log('FAIL', p)
if (problems.length) { console.log(`${problems.length} problems; nothing written`); process.exit(1) }
if (only) { console.log('ok (check only)'); process.exit(0) }
const out = `${root}/dev/careers/sources/${COURSE}/bank/acr.json`
const scope = `islands ${[...new Set(questions.map((q) => q.island))].join(', ')} (the package assigns each acronym to the island whose cards use it; the public list has no domains)`
fs.writeFileSync(out, JSON.stringify({ course: COURSE, format: 1, scope, skipped: SKIPPED,
  questions: questions.map(({ shape, island, ...q }) => q) }, null, 1) + '\n')
console.log(questions.length, 'questions ->', out)

// THE SHIPPING GATE: only questions whose every stamp (acrStamp.mjs) equals the hash of the text being shipped go to
// public/. A stamp on older text does not count.
const { acrStamped, acrPaths } = await import(root + '/dev/careers/acrStamp.mjs')
const P = acrPaths(COURSE)
const stamps = fs.existsSync(P.stamps) ? JSON.parse(fs.readFileSync(P.stamps, 'utf8')) : {}
const ship = questions.map(({ shape, island, ...q }) => q).filter((q) => acrStamped(q, stamps[q.id]))
if (ship.length) {
  const rev = fnv(JSON.stringify(ship))
  fs.mkdirSync(path.dirname(P.out), { recursive: true })
  fs.writeFileSync(P.out, JSON.stringify({ course: COURSE, format: 1, rev, questions: ship }) + '\n')
} else if (fs.existsSync(P.out)) fs.rmSync(P.out)
console.log(`shipped ${ship.length} of ${questions.length} (the rest lack a stamp on this exact text) -> ${ship.length ? P.out : 'nothing'}`)
