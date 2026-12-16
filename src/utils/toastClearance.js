// How far above the window's bottom the toast stack must sit so it never covers a composer (Chat, Ebi Call, Roleplay,
// Legends Talk: elements marked `data-composer`). The stack is fixed at the bottom; at 900px and zoom 2 a red toast sat
// on Ebi Call's input and Send. Pure: rects are real px (getBoundingClientRect), the answer is LAYOUT px (the body
// zoom divides it, like every fixed box). Never lifts the stack past `maxShare` of the window: a tall composer would
// otherwise push the toasts off the top. `avoid` keeps a page's main button near the bottom clear of the toasts:
// those rects count like composer rects, but only when visible and in the lower part of the window
// (`top >= viewportH * avoidFrom`); rects higher up are ignored.
export const TOAST_BASE = 16
export const TOAST_GAP = 8

export function toastClearance(rects, viewportH, zoom = 1, { base = TOAST_BASE, gap = TOAST_GAP, maxShare = 0.6, avoid = [], avoidFrom = 0.5 } = {}) {
  const z = zoom > 0 ? zoom : 1
  const vh = Number(viewportH) || 0
  let lift = base
  for (const r of rects || []) {
    if (!r || !(r.height > 0) || !(r.width > 0)) continue // hidden (display: none / unmounted tab)
    if (r.bottom <= 0 || r.top >= vh) continue // off screen
    lift = Math.max(lift, (vh - r.top) / z + gap)
  }
  for (const r of avoid || []) {
    if (!r || !(r.height > 0) || !(r.width > 0)) continue // hidden
    if (r.bottom <= 0 || r.top >= vh) continue // off screen
    if (r.top < vh * avoidFrom) continue // starts higher up, away from the toast stack
    lift = Math.max(lift, (vh - r.top) / z + gap)
  }
  const cap = (vh / z) * maxShare
  return Math.round(Math.min(lift, Math.max(base, cap)))
}

// The stack's lift for the window it is in. On a PHONE (bottom bar) the toasts sit just above the bar and only a
// composer lifts them: a screen's main button (`avoid`) lifted them into the middle of the page, over the content
// (an island page, the Practice cards). Elsewhere: toastClearance as before.
export function toastLift({ composers = [], avoid = [], viewportH, zoom = 1, phone = false, barHeight = 0 } = {}) {
  if (!phone) return toastClearance(composers, viewportH, zoom, { avoid })
  return toastClearance(composers, viewportH, zoom, { base: barHeight + TOAST_GAP })
}
