// One deck everywhere, across windows (2026-12-13): when another window or tab (or another computer on a shared data
// folder) changes the deck records or the selected deck, this window follows. Pure: App reads the saved records and
// applies the plan; the plan never writes anything (following is reading, so two windows can never ping-pong).
//
//   planFollow({ modes, activeId }, { modes, activeId }, { liveSession }) → {
//     list:     the records to adopt, or null when nothing changed,
//     switchTo: the record id to select, or null,
//     held:     the record id another window selected while this one runs a study session (shown as a notice, not
//               switched: switching would end the session the learner is in the middle of),
//   }

const idKey = (id) => String(id)

// The saved list as the app keeps it: numeric ids, records only (a broken entry is skipped, like the load does).
export function shapeRecords(list) {
  if (!Array.isArray(list)) return []
  // A repeated id (two shared folders merged) keeps its FIRST record, like the load's repair; the repair itself (new
  // ids, saved) is the load's job, never a follower's: following only reads.
  const seen = new Set()
  return list.filter((m) => m && typeof m === 'object' && Number.isFinite(Number(m.id))).map((m) => ({ ...m, id: Number(m.id) }))
    .filter((m) => (seen.has(m.id) ? false : (seen.add(m.id), true)))
}

// Stable comparison: key order never counts as a change.
const stable = (v) => {
  if (Array.isArray(v)) return `[${v.map(stable).join(',')}]`
  if (v && typeof v === 'object') return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable(v[k])}`).join(',')}}`
  return JSON.stringify(v ?? null)
}

export function planFollow(current, incoming, { liveSession = false } = {}) {
  const none = { list: null, switchTo: null, held: null }
  const saved = shapeRecords(incoming?.modes)
  // A failed or empty read is never "every deck is gone": nothing is followed.
  if (!saved.length) return none
  const mine = Array.isArray(current?.modes) ? current.modes : []
  const list = stable(mine) === stable(saved) ? null : saved
  const want = Number(incoming?.activeId)
  // The saved choice must name a record that exists; otherwise this window keeps its own.
  const target = saved.find((m) => idKey(m.id) === idKey(want))
  // This window's record was deleted elsewhere: it follows the saved choice (or the first record).
  const mineGone = !saved.some((m) => idKey(m.id) === idKey(current?.activeId))
  const to = target ? target.id : mineGone ? saved[0].id : null
  if (to == null || idKey(to) === idKey(current?.activeId)) return { ...none, list }
  if (liveSession && !mineGone) return { list, switchTo: null, held: to }
  return { list, switchTo: to, held: null }
}
