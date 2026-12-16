// How a deck name reads in a list: Anki names a sub-deck by its whole path ("Parent::Child"), which in a narrow
// picker was cut to "Parent::Ch...". A list shows the LAST part, indented one level per "::" under its parent (Anki
// lists parents before their children). Pure.
export const DECK_SEP = '::'

export function deckTreeLabel(name) {
  const full = String(name ?? '')
  const parts = full.split(DECK_SEP).map((p) => p.trim())
  if (parts.length < 2 || parts.some((p) => !p)) return { short: full, depth: 0, full }
  return { short: parts[parts.length - 1], depth: parts.length - 1, full }
}
