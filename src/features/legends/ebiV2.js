// Ebi v2 (docs/plans/2026-12-16-ebi-v2-mascot.md): ORIGINAL mascot styles, each with 14 emotes, plus the vision
// judge's scores and verdict. The style list comes from public/assets/ebi-v2/verdicts.json, so a style shows in the
// asset view as soon as it is drawn and judged. Pure: the asset view fetches the file and passes it here.

export const EBI_V2_DIR = '/assets/ebi-v2'
export const EBI_V2_EMOTES = ['default', 'happy', 'laughing', 'sad', 'crying', 'surprised', 'confused', 'idea', 'love', 'cool', 'sleep', 'book', 'camera', 'singer']
// The judge's axes, in the order the card shows them (scores 1 to 10).
export const EBI_V2_AXES = ['silhouette', 'small', 'appeal', 'originality', 'consistency', 'emotes', 'brand']
export const EBI_V2_PREFIX = 'v2:'

const SAFE_ID = /^[a-z0-9][a-z0-9-]{0,40}$/
const text = (v) => (typeof v === 'string' ? v.trim() : '')
// A name or idea may be one string or one per app language ({ en, es, zh, ja }); English, then any, is the fallback.
export function localText(v, lang) {
  if (typeof v === 'string') return v.trim()
  if (!v || typeof v !== 'object') return ''
  return text(v[lang]) || text(v.en) || Object.values(v).map(text).find(Boolean) || ''
}

// verdicts.json → [{ id, name, idea, scores: {axis: 1..10}, verdict: 'yes'|'no'|'', reasons: string[] }], in the
// file's order. Unsafe ids (a path in the asset URL) and non-objects are dropped; scores outside 1..10 are left out.
export function shapeEbiV2(json) {
  const src = json && typeof json === 'object' && !Array.isArray(json) ? (json.styles && typeof json.styles === 'object' ? json.styles : json) : {}
  const out = []
  for (const [id, s] of Object.entries(src)) {
    if (!SAFE_ID.test(id) || !s || typeof s !== 'object' || Array.isArray(s)) continue
    const scores = {}
    for (const axis of EBI_V2_AXES) {
      const n = Number(s.scores?.[axis])
      if (Number.isFinite(n) && n >= 1 && n <= 10) scores[axis] = Math.round(n * 10) / 10
    }
    const verdict = s.verdict === 'yes' || s.verdict === 'no' ? s.verdict : ''
    const reasons = Array.isArray(s.reasons) ? s.reasons.map(text).filter(Boolean).slice(0, 8) : []
    out.push({ id, name: s.name ?? id, idea: s.idea ?? '', scores, verdict, reasons })
  }
  return out
}

export const ebiV2Url = (style, emote) => `${EBI_V2_DIR}/${style}/${emote}.svg`

// IDEAS (the owner, 2026-12-17: "lets make 1 variation of each artstyle/character style", then "make me 100 each
// different"): one default pose per style, shown in the asset view's "All styles" picker so the owner picks favourites
// by eye; only picked ones get the full 14 emotes. ideas.json = { ideas: { <id>: { name, idea, family } } } (or the
// map itself), files at ideas/<id>.svg. Same id safety as the styles; file order kept.
export function shapeEbiIdeas(json) {
  const src = json && typeof json === 'object' && !Array.isArray(json) ? (json.ideas && typeof json.ideas === 'object' ? json.ideas : json) : {}
  const out = []
  for (const [id, s] of Object.entries(src)) {
    if (!SAFE_ID.test(id) || !s || typeof s !== 'object' || Array.isArray(s)) continue
    // group 'experiments' (the owner, 2026-12-17: every idea must be "modern and sleek yet effective like the
    // current"): off-brief ideas stay viewable apart, collapsed, so the Ideas group shows only mascot-grade ones.
    out.push({ id, name: s.name ?? id, idea: s.idea ?? '', family: text(s.family), experiment: s.group === 'experiments' })
  }
  return out
}
export const ebiIdeaUrl = (id) => `${EBI_V2_DIR}/ideas/${id}.svg`
// The average of the scores given (one decimal), or null with none.
export function ebiV2Average(scores) {
  const v = Object.values(scores || {}).filter((n) => Number.isFinite(n))
  return v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10 : null
}
