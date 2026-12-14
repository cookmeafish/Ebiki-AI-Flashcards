// The per-objective breakdown inside each domain for the mock exam result
// (plan docs/plans/2026-11-16-exam-format-questions.md, D7.6).
// Pure ES module; inputs are never mutated and no browser APIs are used.
//
// TOO_FEW: asked below this count, an objective's pct is not shown (null).
//
// objectiveBreakdown(byObj, pkg) -> { <domain>: [row, ...] }
// byObj = { '<objective id like 2.10>': { asked, right } } (from examScore.js scoreRun).
// pkg = { areas: [{ sections: [{ id, title, short? }] }] }; a missing or empty pkg simply
// means no names (titles fall back to the id). Entries that are not objects, whose asked
// or right is not an integer, or whose asked is 0 are skipped. The domain is the part of
// the objective id before the first '.'; rows inside a domain are sorted by id
// numerically (2.2 before 2.10).
// row = { id, title, short, asked, right, tooFew, pct } with
// title the section's title (else the id), short the section's short (else its title,
// else the id), tooFew = asked < TOO_FEW and pct = tooFew ? null : Math.round(right / asked * 100).

export const TOO_FEW = 3

function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v)
}

function nonEmptyString(v) {
  return typeof v === 'string' && v !== ''
}

export function objectiveBreakdown(byObj, pkg) {
  if (!isPlainObject(byObj)) return {}

  // Section lookup by id; first occurrence wins if a package repeats one.
  const sections = new Map()
  const areas = Array.isArray(pkg?.areas) ? pkg.areas : []
  for (const area of areas) {
    const list = Array.isArray(area?.sections) ? area.sections : []
    for (const s of list) {
      if (!isPlainObject(s) || !nonEmptyString(s.id)) continue
      if (!sections.has(s.id)) sections.set(s.id, s)
    }
  }

  const byDomain = {}
  for (const [id, entry] of Object.entries(byObj)) {
    if (!isPlainObject(entry)) continue
    const { asked, right } = entry
    if (!Number.isInteger(asked) || !Number.isInteger(right) || asked === 0) continue

    const domain = id.split('.')[0]
    const sec = sections.get(id) || null
    const title = sec && nonEmptyString(sec.title) ? sec.title : id
    const short = sec && nonEmptyString(sec.short) ? sec.short : title
    const tooFew = asked < TOO_FEW

    if (!byDomain[domain]) byDomain[domain] = []
    byDomain[domain].push({
      id,
      title,
      short,
      asked,
      right,
      tooFew,
      pct: tooFew ? null : Math.round((right / asked) * 100),
    })
  }

  for (const rows of Object.values(byDomain)) {
    rows.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }))
  }
  return byDomain
}