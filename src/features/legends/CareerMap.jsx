// THE COURSE SCREENS' SHARED HELPERS (the screens themselves: CourseHome.jsx, IslandScreen.jsx, LessonScreen.jsx; the
// 2026-12-16 redesign replaced the old overview and island page that lived here): loading a course package, a region
// boss's name, scrolling inside the screen's own box, a width watcher, the island briefing and a step's name.
import { useLayoutEffect, useState } from 'react'
import { C, FONT, RADIUS } from '../../config/tokens'
import { careerFor, shapePackage } from './career'
import { itemSections } from '../kit/itemSections'

// The package file of a course, shaped (null when missing or broken).
export async function loadCareer(id) {
  const c = careerFor(id)
  if (!c) return null
  try {
    const r = await fetch(c.url, { cache: 'no-cache' })
    if (!r.ok) return null
    return shapePackage(await r.json())
  } catch { return null }
}
// Which courses are installed here (their files answer): [{ id, titleKey, match }].
export async function availableCareers(list) {
  const out = []
  for (const c of list) {
    try { const r = await fetch(c.url, { method: 'HEAD', cache: 'no-cache' }); if (r.ok) out.push(c) } catch { /* not installed */ }
  }
  return out
}

// A region boss's name ("Region 2 Guardian"), the same on the map, the Continue card and in the fight.
// A mini guardian with no name of its own (a course without a names row) is just "Mini guardian".
export const regionBossName = (t, area, node) => node?.bossName || (node?.stage === 'mid' ? t('lgc_midLabel')
  : t('lg_regionBossName', { n: (area?.regions || []).find((r) => r.id === node?.region)?.n || 1 }))

// SCROLL AND FOCUS inside the SCREEN's own scroll box (<main>'s scroller), never scrollIntoView (it also scrolled the
// page root: the header left the window). Positions from getBoundingClientRect are real pixels, scrollTop is layout
// pixels: divided by the app zoom.
export function scrollBoxOf(el) {
  let box = el?.parentElement
  while (box && !/(auto|scroll)/.test(getComputedStyle(box).overflowY)) box = box.parentElement
  return box || null
}
const zoomOf = (ctx) => (typeof ctx?.getZoom === 'function' && ctx.getZoom()) || 1
const calmMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
// Centre `el` in the box (instant: a page placing itself on open must never animate; a learner's own tap may).
export function centerIn(el, box, ctx, { smooth = false } = {}) {
  if (!el || !box) return
  const z = zoomOf(ctx)
  const r = el.getBoundingClientRect(); const b = box.getBoundingClientRect()
  const top = box.scrollTop + (r.top - b.top - (b.height - Math.min(r.height, b.height)) / 2) / z
  if (smooth && !calmMotion()) box.scrollTo({ top, behavior: 'smooth' })
  else box.scrollTop = top
}
const ISLAND_COMPACT_BELOW = 520 // px of the island grid's width: below it, island cards show no picture
// Watches a box's width (layout px, before the first paint): the phone layouts switch on it. `again` = re-attach when
// the element behind the ref may have changed.
export function useNarrow(ref, below = ISLAND_COMPACT_BELOW, again = null) {
  const [narrow, setNarrow] = useState(false)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver !== 'function') return undefined
    const fit = () => setNarrow(el.clientWidth > 0 && el.clientWidth < below)
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [again]) // eslint-disable-line react-hooks/exhaustive-deps
  return narrow
}

// A BRIEFING (the domain's or an objective's overview, kind 'brief'): background to read first, laid out like a
// mission briefing, never like a flashcard (the owner: "make sure it looks like a briefer"): no card front, no Add to
// deck, no hook, never quizzed. Collapsible; `open` = shown open at first. `row`: one quiet line inside a card (the
// island's title card: a dashed box of its own pushed the regions down a fifth of a phone screen); its name still says
// it is not quizzed.
export function Briefing({ t, item, colors, label, open: startOpen = false, row = false, short = false }) {
  const [open, setOpen] = useState(startOpen)
  if (!item) return null
  const secs = itemSections(item.back)
  const what = secs.find((x) => x.role === 'meaning')?.text || ''
  const example = secs.find((x) => x.role === 'example')?.text || ''
  const points = secs.find((x) => x.role === 'points')?.points || []
  return (
    <div data-briefing="" data-briefing-row={row ? '' : undefined} style={row ? { marginTop: 8, borderTop: `1px solid ${C.border}` } : { borderRadius: RADIUS.md, background: C.surface, border: `2px dashed color-mix(in srgb, ${colors.deep} 60%, ${C.border})` }}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={row || short ? `${label}. ${t('lg_briefingSub')}` : undefined} className="card-head" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: row ? 8 : 10, width: '100%', minHeight: row ? 44 : undefined, padding: row ? '6px 0' : '10px 14px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: FONT.body, color: C.ink }}>
        <span aria-hidden="true" style={{ fontSize: row ? 15 : 18 }}>📋</span>
        {row ? (
          <span style={{ flex: '1 1 8em', minWidth: 0, fontSize: 12.5, lineHeight: 1.35 }}>
            {/* `short` (a phone): the label only on screen; the name still says "not quizzed". */}
            <span style={{ fontWeight: 900, color: colors.deep }}>{label}</span>{!short && <span style={{ color: C.inkDim }}> · {t('lg_briefingSub')}</span>}
          </span>
        ) : (
          <span style={{ flex: '1 1 8em', minWidth: 0 }}>
            <span style={{ display: 'block', fontSize: 11, fontWeight: 900, letterSpacing: '.08em', textTransform: 'uppercase', color: colors.deep }}>{label}</span>
            {!short && <span style={{ display: 'block', fontSize: 12.5, color: C.inkDim }}>{t('lg_briefingSub')}</span>}
          </span>
        )}
        <span aria-hidden="true" style={{ fontSize: 13, color: C.inkDim, transform: open ? 'rotate(90deg)' : 'none', transition: 'transform .15s' }}>▸</span>
      </button>
      {open && <BriefingBody t={t} what={what} points={points} example={example} style={{ padding: row ? '0 0 8px' : '0 16px 14px' }} />}
    </div>
  )
}
function BriefingBody({ t, what, points, example, style }) {
  return (
    <div style={{ fontSize: 14, lineHeight: 1.6, color: C.ink, display: 'grid', gap: 8, ...style }}>
      {what && <div>{what}</div>}
      {points.length > 0 && <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 2 }}>{points.map((x, i) => <li key={i}>{x}</li>)}</ul>}
      {example && <div><b>{t('lg_briefingInPractice')}</b> {example}</div>}
    </div>
  )
}
// THE NEXT STEP, one obvious button (the owner found the course map overwhelming).
// The name of a course's next step (nextCareerStep's answer), shared by the Continue card and the result's Next button.
// `icon: false` drops the leading picture (a button label and a screen reader name: "blue book" was read out).
export function careerStepLabel(t, { area, node, section }, { icon = true } = {}) {
  const [pic, text] = node.stage === 'mid' ? ['⚔️', node.bossName ? `${t('lgc_midLabel')}: ${node.bossName}` : t('lgc_midLabel')]
    : node.stage === 'region' ? ['⚔️', `${t('lg_regionBoss')}: ${regionBossName(t, area, node)}`]
    : node.stage === 'final' ? ['👑', `${t('lg_finalRaid')}: ${t('lg_finalRaidName')}`]
    : node.kind === 'boss' ? ['🐉', `${node.stage === 'raid' ? t('lg_careerRaid') : t('lg_careerBoss')}: ${area.bossName || t('lg_boss')}`]
    : node.kind === 'checkpoint' ? ['🚩', `${t('lg_careerCheckpoint')}: ${section?.short || ''}`] : ['📘', t('lg_continueLesson', { title: node.title })]
  return icon ? `${pic} ${text}` : text
}

