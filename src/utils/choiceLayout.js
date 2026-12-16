// Study's option tiles: one column or two. Pure, tested (choiceLayout.test.js).
// A word is never broken inside a tile: at phone width (default zoom) a two-column tile holds about 6 characters of
// text beside its letter badge, so "escribió" broke into "escrib / ió". Past PHONE_TWO_COL_MAX characters the tiles
// go one column on a phone; anywhere, past WIDE_TWO_COL_MAX (a sentence) they do too.
export const PHONE_TWO_COL_MAX = 5
export const WIDE_TWO_COL_MAX = 42

export function choiceOneColumn(choices, { phone = false } = {}) {
  const longest = Math.max(0, ...(choices || []).map((c) => String(c ?? '').length))
  return longest > WIDE_TWO_COL_MAX || (phone && longest > PHONE_TWO_COL_MAX)
}
