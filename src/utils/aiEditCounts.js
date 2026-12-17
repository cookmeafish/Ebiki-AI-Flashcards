// How often an AI card suggestion is applied or refused, per path (plan docs/plans/2026-12-17-ai-edit-paths.md,
// section 6). COUNTS ONLY: never card text, kept on this computer (platform.kv), never sent anywhere.
// Paths: bulk (bulk edit Accept), merge (duplicate merges), chat (feedback chat update_card), leech (Leech Doctor).
// Outcomes: applied, or a refusal kind (markup, formatting, layout, credit).

import { platform } from '../platform'

export const AI_EDIT_COUNTS_KEY = 'ebiki-ai-edit-counts'
export const AI_EDIT_PATHS = ['bulk', 'merge', 'chat', 'leech']
// Option B comes back to oversight when, over at least TRIGGER_MIN suggestions, more than TRIGGER_SHARE are refused.
export const TRIGGER_MIN = 50
export const TRIGGER_SHARE = 0.2

// Pure: the counts with one outcome added. Unknown paths are ignored; a damaged store starts over.
export function addAiEdit(counts, path, outcome) {
  if (!AI_EDIT_PATHS.includes(path) || typeof outcome !== 'string' || !outcome) return counts
  const base = counts && typeof counts === 'object' && !Array.isArray(counts) ? counts : {}
  const row = base[path] && typeof base[path] === 'object' ? base[path] : {}
  const n = Number(row[outcome]) || 0
  return { ...base, [path]: { ...row, [outcome]: n + 1 } }
}

// Pure: { total, refused, share, trigger } for one path.
export function aiEditSummary(counts, path) {
  const row = (counts && counts[path]) || {}
  let total = 0, refused = 0
  for (const [k, v] of Object.entries(row)) { const n = Number(v) || 0; total += n; if (k !== 'applied') refused += n }
  const share = total ? refused / total : 0
  return { total, refused, share, trigger: total >= TRIGGER_MIN && share > TRIGGER_SHARE }
}

export function recordAiEdit(path, outcome) {
  const next = addAiEdit(platform.kv.getJson(AI_EDIT_COUNTS_KEY, {}), path, outcome)
  platform.kv.setJson(AI_EDIT_COUNTS_KEY, next)
}

export const readAiEditCounts = () => platform.kv.getJson(AI_EDIT_COUNTS_KEY, {}) || {}
