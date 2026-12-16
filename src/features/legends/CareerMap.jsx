// CAREER MODE's map body (./career.js; docs/plans/2026-11-14-career-mode.md). TWO SCREENS
// (docs/plans/2026-11-24-course-island-page.md: one long page with the course AND an island on it was the worst screen):
//   1. the COURSE OVERVIEW (`CourseOverview`, under MapView's header with its Up next card): the library note, one card
//      (desktop) or row (phone) per island that OPENS its page, the final raid;
//   2. an ISLAND PAGE (`IslandPage`, MapView draws no header then): "All islands", the island's banner and title card,
//      "Up next here", its REGIONS (layout 1: OBJECTIVES), one open, each holding its lessons and its boss, then the
//      acronyms and the island's raid card.
// Which island is shown lives in LegendsScreen (a Back/Forward slice); the pure rules are ./courseNav.js.
// Also `loadCareer` (browser half: fetches a package file).
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { C, FONT, RADIUS } from '../../config/tokens'
import { ChunkyButton, ProgressBar, depthBorder, shade, tCount } from '../ui'
import { AreaArt, BossArt, LegendsArt, paletteColors } from './art'
import { AreaExtras } from './Extras'
import { CheatButton, CheatRow } from './CheatUI'
import { careerSections, checkpointsLeft, careerFor, shapePackage, nextCareerStep, CAREER, careerRegions, regionBossesLeft, isFinalArea, isAcronymTrack, careerTopicArt, ACRONYM_TIERS, mustKnowCovered } from './career'
import { islandRowFacts, islandOpenRegion, islandCurrent, nextOnIsland, introShown, returnFocusStep } from './courseNav'
import { itemSections } from '../kit/itemSections'
import { QUIZ_SIZE } from './prompt'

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

const required = (area) => (area.nodes || []).filter((n) => !n.optional)
// A region boss's name ("Region 2 Guardian"), the same on the map, the Continue card and in the fight.
export const regionBossName = (t, area, node) => node?.bossName || t('lg_regionBossName', { n: (area?.regions || []).find((r) => r.id === node?.region)?.n || 1 })
const islandProgress = (area) => { const r = required(area); return { done: r.filter((n) => n.status === 'done').length, total: r.length } }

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
// Is `el` wholly inside the box's visible part?
const inBox = (el, box) => { const r = el.getBoundingClientRect(); const b = box.getBoundingClientRect(); return r.top >= b.top && r.bottom <= b.bottom }
// The button of a step's tile (StepChip, a region boss row, the raid card's buttons: each carries data-step).
const stepButton = (root, id) => {
  if (!root || !id) return null
  const el = root.querySelector(`[data-step="${typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(id) : id}"]`)
  return el ? (el.matches('button') ? el : el.querySelector('button')) : null
}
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

// A DOMAIN'S BANNER (docs/plans/2026-11-15-domain-pictures.md): the domain's topic picture, with the domain's raid
// boss tucked into its own box on the LEFT (still, whole, never over the picture or any text). Both decorative: the
// card's text carries the meaning. A course or domain with no topic picture keeps its adventure banner; a map with no
// raid step (an older layout) shows the picture across the whole width.
const BANNER_BG = '#13243d' // a fixed blueprint blue in both themes, so the fixed-colour drawings read the same
const BANNER_GRID = 'repeating-linear-gradient(0deg, transparent 0 15px, rgba(143,184,232,.10) 15px 16px), repeating-linear-gradient(90deg, transparent 0 15px, rgba(143,184,232,.10) 15px 16px)'
function CareerBanner({ map, area, height: tall }) {
  const src = careerTopicArt(map, area)
  // The banner's own width (layout px, like `height`): the boss slot is capped by it, so a narrow phone at a high zoom
  // never squeezes the picture to a speck beside a big boss (an independent judge, 2026-11-15).
  const ref = useRef(null)
  const [wide, setWide] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(() => setWide(el.offsetWidth || 0))
    ro.observe(el); setWide(el.offsetWidth || 0)
    return () => ro.disconnect()
  }, [src])
  if (!src) return <AreaArt area={area} height={tall} />
  // A narrow box gets a lower banner (a 140 px banner in a 150 px wide box was mostly empty blue).
  // The picture is 2:1 and fills about 90% of the height, beside a boss slot of up to 30% of the width: height follows
  // the picture's own shape, so a narrow box has no empty blue bands (a judge).
  const height = wide ? Math.min(tall, Math.max(Math.min(76, tall), Math.round((wide * 0.7 * 0.5) / 0.9))) : tall
  const raid = (area.nodes || []).find((n) => n.stage === 'raid')?.motif
  // The boss stays secondary to the topic (the learner reads the domain from the picture): a slot about 3/4 of the
  // banner's height and never over 30% of its width, the drawing inside it with room for its 20% headroom.
  const box = Math.max(32, Math.round(Math.min(height * 0.78, wide ? wide * 0.3 : Infinity)))
  return (
    <div ref={ref} data-career-banner={area.id} aria-hidden="true" style={{
      display: 'flex', alignItems: 'center', height, overflow: 'hidden', borderRadius: RADIUS.md,
      backgroundColor: BANNER_BG, backgroundImage: BANNER_GRID, border: '1px solid rgba(143,184,232,.35)',
    }}>
      {raid && (
        <div data-banner-boss={raid} style={{ flex: 'none', width: box, height: box, marginLeft: Math.round(height * 0.06), display: 'grid', placeItems: 'center' }}>
          <LegendsArt kind="raids" motif={raid} height={Math.round(box * 0.82)} width={Math.round(box * 0.82)} round={0} />
        </div>
      )}
      <img src={src} alt="" draggable={false} style={{ flex: 1, minWidth: '55%', height: '90%', objectFit: 'contain', pointerEvents: 'none' }} />
    </div>
  )
}

// ONE LOCKED LOOK for every fight button (a bright red disabled button looked ready to fight): locked = a grey outline.
// A locked one is dimmed with a dashed edge, a 🔒 in its label and "Locked" for a screen reader (an undimmed grey
// outline read as one more ordinary button); the reason it is locked is said beside it.
export const LOCKED_STYLE = { opacity: 0.55, borderStyle: 'dashed' }
export const fightLook = (locked, color, style = {}) => (locked
  ? { color: C.inkDim, variant: 'ghost', style: { ...style, ...LOCKED_STYLE } }
  : { color, variant: 'solid', style })

// EVERY fight button on the course map. Three looks: open (the real button), locked (the locked look, disabled), and
// locked under CHEAT MODE: the purple dashed test-tool pill (CheatButton) that opens it anyway, so a test bypass never
// looks like a real, ready button (both used to be the same big button apart from a ⚡).
// `open`: an unlocked button's own look ({ variant, color }), default the solid fight look in `color`.
function FightButton({ t, locked, cheat, color, icon, label, onClick, step, style, open }) {
  if (locked && cheat) {
    return <span data-step={step} data-cheat-open=""><CheatButton tip={t('lg_cheatOpenLocked')} onClick={onClick}>⚡ {label}</CheatButton></span>
  }
  const look = locked ? fightLook(true, color, style) : open ? { ...open, style } : fightLook(false, color, style)
  return (
    <ChunkyButton {...look} data-step={step} aria-label={locked ? `${label} (${t('lg_locked')})` : undefined} disabled={locked} onClick={onClick}>
      {locked ? '🔒' : icon} {label}
    </ChunkyButton>
  )
}

const ISLAND_COMPACT_BELOW = 520 // px of the island grid's width: below it, island cards show no picture
const ISLAND_TINY_BELOW = 300   // px of the island page's width: a phone at a high zoom

// The words of an island's state (courseNav islandRowFacts), the same in the badge and the row's screen reader name.
const islandStateText = (t, f) => (f.state === 'cleared' ? t('lg_islandCleared') : f.state === 'start' ? t('lg_islandStart')
  : f.state === 'here' ? (f.region ? t('lg_islandHereRegion', { r: f.region.n, n: f.region.of }) : t('lg_islandHere')) : '')
// `short`: a phone row's badge without the region ("In progress"; the row's name keeps the region), so it fits on the
// bar's line.
function IslandBadge({ t, facts, color, short = false }) {
  const text = short && facts.state === 'here' ? t('lg_islandHere') : islandStateText(t, facts)
  if (!text || facts.state === 'cleared') return null // cleared: the crown says it
  return <span aria-hidden="true" data-island-state={facts.state} style={{ display: 'inline-block', fontSize: 11, fontWeight: 900, color, background: `color-mix(in srgb, ${color} 14%, transparent)`, borderRadius: RADIUS.pill, padding: '2px 8px', maxWidth: '100%', boxSizing: 'border-box' }}>{text}</span>
}

// One island of the overview: it OPENS the island's page (it used to select the island drawn below the list). The whole
// card or row is the button; its name says the domain, the title, the progress and the state in words.
function IslandCard({ t, map, area, onOpen, compact = false }) {
  const colors = paletteColors(area.palette)
  const f = islandRowFacts(area, map)
  const aria = t('lg_islandRowAria', { n: area.number, title: area.title, i: f.done, total: f.total, state: islandStateText(t, f) }).trim()
  if (compact) {
    // One COMPACT row per island on a phone (about 72 px; four stacked lines made each 110 to 180 px): the topic picture
    // at the row's height on the left; line 1 the domain number as a chip and the title; line 2 the state, a thin bar
    // and the steps; a chevron (the row opens something). At a very high zoom the text goes under the picture.
    const topic = careerTopicArt(map, area)
    return (
      <button type="button" onClick={onOpen} data-island-row={area.id} aria-label={aria} className="btn-press" style={{
        display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', columnGap: 8, rowGap: 6, padding: '6px 6px 6px 8px', minHeight: 56, width: '100%', boxSizing: 'border-box', textAlign: 'left', cursor: 'pointer', minWidth: 0,
        borderRadius: RADIUS.md, background: C.surface, color: C.ink, fontFamily: FONT.body,
        ...depthBorder(C.border, { width: 2, bottomColor: C.border }),
      }}>
        {/* Each domain keeps its topic picture (the owner asked for one per domain). */}
        {topic ? <img src={topic} alt="" width={48} height={40} style={{ flex: 'none', width: 48, minHeight: 32, height: 'auto', objectFit: 'contain', borderRadius: RADIUS.sm, background: BANNER_BG }} /> : null}
        <span aria-hidden="true" style={{ flex: '1 1 140px', minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4 }}>
          <span style={{ display: 'flex', alignItems: 'flex-start', gap: 4 }}>
            <span style={{ flex: 1, minWidth: 0, fontFamily: FONT.display, fontWeight: 900, fontSize: 13, lineHeight: 1.22 }}>
              <span style={{ display: 'inline-block', padding: '0 5px', marginRight: 6, borderRadius: RADIUS.sm, background: colors.deep, color: '#fff', fontFamily: FONT.body, fontSize: 11.5, lineHeight: 1.45 }}>{area.number}</span>
              {area.title}{area.status === 'done' ? ' 👑' : ''}
            </span>
          </span>
          {/* The chevron ends line 2 (beside the title it took the width a title needs to stay on one line). */}
          <span style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '4px 6px' }}>
            <IslandBadge short t={t} facts={f} color={C.success} />
            <span style={{ flex: '1 1 16px', minWidth: 16 }}><ProgressBar value={f.done} max={f.total} color={colors.deep} height={5} /></span>
            <span style={{ fontSize: 11.5, color: C.inkDim, fontWeight: 800, whiteSpace: 'nowrap' }}>{f.done}/{f.total} <span style={{ fontSize: 18, lineHeight: 0.8, fontWeight: 700, marginLeft: 4 }}>›</span></span>
          </span>
        </span>
      </button>
    )
  }
  return (
    <button type="button" onClick={onOpen} data-island-row={area.id} aria-label={aria} className="btn-press" style={{
      display: 'flex', flexDirection: 'column', gap: 6, padding: 0, overflow: 'hidden', textAlign: 'left', cursor: 'pointer', minWidth: 0, width: '100%', height: '100%', boxSizing: 'border-box',
      borderRadius: RADIUS.md, background: C.surface, color: C.ink, fontFamily: FONT.body,
      ...depthBorder(C.border, { width: 2, bottomColor: C.border }),
    }}>
      <CareerBanner map={map} area={area} height={76} />
      <div aria-hidden="true" style={{ padding: '0 10px 10px', display: 'flex', flexDirection: 'column', gap: 4, width: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 900, letterSpacing: '.04em', color: colors.deep, textTransform: 'uppercase' }}>
          {t('lg_careerDomain', { n: area.number })}
          {area.status === 'done' && <span>👑</span>}
          <span style={{ marginLeft: 'auto', fontSize: 18, lineHeight: 1, color: C.inkDim, textTransform: 'none' }}>›</span>
        </div>
        <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 14.5, lineHeight: 1.2, overflowWrap: 'break-word' }}>{area.title}</div>
        {(f.state === 'start' || f.state === 'here') && <div><IslandBadge t={t} facts={f} color={C.success} /></div>}
        <ProgressBar value={f.done} max={f.total} color={colors.deep} height={8} />
        {/* Steps and exam weight on one line; the badge above names the region. No "bosses beaten" count (the walk's
            judge: "1 of 5 bosses beaten" beside "0 of 5 islands cleared" read as two counts that disagree). */}
        <div style={{ fontSize: 11.5, color: C.inkDim, fontWeight: 700, lineHeight: 1.35 }}>{t('lg_stepsDone', { i: f.done, n: f.total })}{area.weight > 0 ? ` · ${t('lg_careerWeight', { p: area.weight })}` : ''}</div>
      </div>
    </button>
  )
}

// A BRIEFING (the domain's or an objective's overview, kind 'brief'): background to read first, laid out like a
// mission briefing, never like a flashcard (the owner: "make sure it looks like a briefer"): no card front, no Add to
// deck, no hook, never quizzed. Collapsible; `open` = shown open at first. `row`: one quiet line inside a card (the
// island's title card: a dashed box of its own pushed the regions down a fifth of a phone screen); its name still says
// it is not quizzed.
function Briefing({ t, item, colors, label, open: startOpen = false, row = false, short = false }) {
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
// The domain briefing as a PILL beside Story and Codex (a phone: its own row pushed the lessons down); open, its text
// takes the whole width under the pills. Same name as the row: it says it is not quizzed.
function BriefingPill({ t, item, colors, label, name = label }) {
  const [open, setOpen] = useState(false)
  if (!item) return null
  const secs = itemSections(item.back)
  return (<>
    <button type="button" data-briefing="" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={`${name}. ${t('lg_briefingSub')}`}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 4, minHeight: 32, padding: '3px 10px', borderRadius: RADIUS.pill, border: `2px dashed color-mix(in srgb, ${colors.deep} 60%, ${C.border})`, background: 'transparent', color: colors.deep, fontFamily: FONT.body, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
      <span aria-hidden="true">📋</span> {label} <span aria-hidden="true" style={{ color: C.inkDim, transform: open ? 'rotate(90deg)' : 'none' }}>▸</span>
    </button>
    {open && <BriefingBody t={t} what={secs.find((x) => x.role === 'meaning')?.text || ''} points={secs.find((x) => x.role === 'points')?.points || []} example={secs.find((x) => x.role === 'example')?.text || ''} style={{ flexBasis: '100%', paddingTop: 4 }} />}
  </>)
}

// THE NEXT STEP, one obvious button (the owner found the course map overwhelming).
// The name of a course's next step (nextCareerStep's answer), shared by the Continue card and the result's Next button.
// `icon: false` drops the leading picture (a button label and a screen reader name: "blue book" was read out).
export function careerStepLabel(t, { area, node, section }, { icon = true } = {}) {
  const [pic, text] = node.stage === 'region' ? ['⚔️', `${t('lg_regionBoss')}: ${regionBossName(t, area, node)}`]
    : node.stage === 'final' ? ['👑', `${t('lg_finalRaid')}: ${t('lg_finalRaidName')}`]
    : node.kind === 'boss' ? ['🐉', `${node.stage === 'raid' ? t('lg_careerRaid') : t('lg_careerBoss')}: ${area.bossName || t('lg_boss')}`]
    : node.kind === 'checkpoint' ? ['🚩', `${t('lg_careerCheckpoint')}: ${section?.short || ''}`] : ['📘', t('lg_continueLesson', { title: node.title })]
  return icon ? `${pic} ${text}` : text
}

// THE COURSE'S UP NEXT CARD, in the overview's header (before its buttons: the first Tab stop, and on a phone at 150%
// it stays on the first screen). Continue opens the step (`onContinue(next)`: LegendsScreen puts the island page
// under it, so Back from the step lands there); the link opens the step's island page at the step (`onShow(next)`).
export function ContinueCard({ t, map, onContinue, onShow }) {
  // A phone: the meta line is the domain and region with the link on the same line (the objective name made it three
  // lines and left a dangling " ·" when the link wrapped).
  const cardRef = useRef(null)
  const narrow = useNarrow(cardRef)
  const next = nextCareerStep(map.areas)
  if (!next) return null
  const { area, section, region } = next
  const colors = paletteColors(area.palette)
  const label = careerStepLabel(t, next)
  const final = isFinalArea(area)
  return (
    <div ref={cardRef} data-continue="" role="region" aria-label={t('lg_continueNext')} style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap', rowGap: narrow ? 8 : 14, marginTop: 12, padding: narrow ? '10px 14px 12px' : '14px 16px', borderRadius: RADIUS.lg, background: C.surface, ...depthBorder(C.success, { bottomColor: shade(C.success, 30) }) }}>
      {/* First in the page's Tab order (a keyboard learner reaches Continue in one Tab), drawn after the text (order). */}
      <ChunkyButton color={C.success} aria-label={`${t('lg_continue')}: ${careerStepLabel(t, next, { icon: false })}`} onClick={() => onContinue(next)} style={{ order: 2 }}>▶ {t('lg_continue')}</ChunkyButton>
      <div style={{ flex: '1 1 220px', minWidth: 0 }}>
        <div style={{ fontSize: 11.5, fontWeight: 900, letterSpacing: '.06em', textTransform: 'uppercase', color: C.success }}>{t('lg_continueNext')}</div>
        <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 18, color: C.ink, lineHeight: 1.25, overflowWrap: 'break-word' }}>{label}</div>
        <div style={{ fontSize: 12.5, color: C.inkDim, fontWeight: 700 }}>
          {/* A phone: the region and the link only (the link names the domain), one line. */}
          {final ? <span style={{ color: colors.deep }}>{t('lg_finalRaidAll')}</span> : narrow && region ? <span style={{ color: colors.deep }}>{t('lg_region', { n: region.n })}</span> : <span style={{ color: colors.deep }}>{t('lg_careerDomain', { n: area.number })}</span>}{region && !narrow ? ` · ${t('lg_region', { n: region.n })}` : ''}{section && !narrow ? ` · ${section.id} ${section.short}` : ''}
          {/* A real tap target (28 px tall): as bare text it was a thin word on a phone. On a course it opens the island
              page, so it names the island ("Show on map" sounded like the adventure map). The separator and the link
              stay together, and "Domain 1.0" never splits. */}
          {' '}<span style={{ whiteSpace: 'nowrap' }}>· <button type="button" data-show-step="" onClick={() => onShow(next)} style={{ display: 'inline-block', minHeight: 28, lineHeight: '28px', padding: '0 6px', margin: '0 -6px', fontFamily: FONT.body, fontSize: 12.5, fontWeight: 800, color: C.brandText, background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', whiteSpace: 'nowrap' }}>{final ? t('lg_showOnMap') : t('lg_showOnIsland', { n: area.number })}</button></span>
        </div>
      </div>
    </div>
  )
}

// `tight` (a phone): less padding around the label, so a long word ("Confidentiality") keeps a line of its own at a
// high zoom instead of breaking mid-word.
function StepChip({ t, node, onOpen, colors, cheat, area, tight = false }) {
  const locked = node.status === 'locked'
  const done = node.status === 'done'
  const check = node.kind === 'checkpoint'
  const icon = locked ? '🔒' : check ? '🚩' : done ? '✅' : '📘'
  const label = check ? t('lg_careerCheckpoint') : node.title || t(`lg_kind_${node.kind}`)
  // 210 px at least: at 170 px three tiles fit a row and long words ("Confidentiality") broke mid-word.
  return (
    <div data-step={node.id} style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: check ? '1 1 100%' : '1 1 210px', minWidth: 0 }}>
      <button type="button" disabled={locked && !cheat} onClick={() => onOpen(node)} className={locked && !cheat ? undefined : 'btn-press'}
        aria-label={`${label}${locked ? ` (${t('lg_locked')})` : done ? ` (${t('lg_done')})` : ''}`}
        style={{
          display: 'flex', alignItems: 'center', gap: tight ? 6 : 10, padding: tight ? '9px 8px' : check ? '12px 14px' : '10px 12px', borderRadius: RADIUS.md, textAlign: 'left', minWidth: 0,
          background: locked ? C.surfaceSunken : check ? `color-mix(in srgb, ${colors.deep} 14%, ${C.surface})` : C.surface, color: locked ? C.inkFaint : C.ink,
          ...depthBorder(locked ? C.border : done ? C.warning : colors.deep, { width: 2, depth: 4, bottomColor: locked ? C.border : shade(done ? C.warning : colors.deep, 30) }),
          cursor: locked && !cheat ? 'default' : 'pointer', fontFamily: FONT.body,
        }}>
        <span aria-hidden="true" style={{ fontSize: check ? 22 : tight ? 15 : 18, filter: locked ? 'grayscale(1)' : 'none' }}>{icon}</span>
        <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1 }}>
          {/* break-word, not anywhere: "anywhere" let the label shrink below its longest word, so a phone at 150% broke
              "Categ/ories" mid-word (a judge); now a word moves whole to the next line. */}
          <span style={{ fontWeight: 800, fontSize: check ? 14.5 : 13.5, lineHeight: 1.25, overflowWrap: 'break-word' }}>{label}</span>
          {check && <span style={{ fontSize: 12, color: C.inkDim, fontWeight: 600 }}>{t('lg_careerCheckpointDesc', { n: Math.min(QUIZ_SIZE.checkpoint, (node.itemIds || []).length * 3), p: 70 })}</span>}
        </span>
        {done && <span aria-hidden="true" style={{ fontSize: 12, whiteSpace: 'nowrap' }}>{'⭐'.repeat(Math.max(1, node.stars || 1))}</span>}
      </button>
      {cheat && (
        <CheatRow>
          {!done && <CheatButton tip={t('lg_cheatCompleteStep')} onClick={() => cheat.completeStep(area.id, node.id)}>⚡✓</CheatButton>}
          {(done || node.attempts > 0) && <CheatButton tip={t('lg_cheatResetStep')} onClick={() => cheat.resetStep(area.id, node.id)}>⚡↺</CheatButton>}
        </CheatRow>
      )}
    </div>
  )
}

// A region or objective header: a real heading (h3, under the island page's h2) WRAPPING its toggle button (never a
// button given role="heading"); the button says whether its body is open and which element that body is.
const headStyle = { margin: 0, font: 'inherit' }
// In the button's name, not on screen (a phone's closed region shows its first objective only).
const visuallyHidden = { position: 'absolute', width: 1, height: 1, margin: -1, padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 }
function ObjectiveCard({ t, area, section, open, onToggle, onOpen, colors, cheat, narrow = false }) {
  const frac = section.lessons ? section.lessonsDone / section.lessons : 0
  const cp = section.checkpoint
  const status = section.done ? `✅ ${t('lg_careerCleared')}` : cp && cp.status === 'open' ? `🚩 ${t('lg_careerCheckpointReady')}` : t('lg_careerLessons', { i: section.lessonsDone, n: section.lessons })
  const bodyId = `lg-obj-${area.id}-${section.id}`.replace(/[^\w-]/g, '_')
  return (
    <div data-region={section.id} style={{ borderRadius: RADIUS.lg, background: C.surface, ...depthBorder(section.done ? C.warning : open ? colors.deep : C.border, { bottomColor: section.done ? shade(C.warning, 30) : open ? shade(colors.deep, 30) : C.border }) }}>
      <h3 style={headStyle}><button type="button" onClick={onToggle} aria-expanded={open} aria-controls={open ? bodyId : undefined} className="card-head" style={{
        display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', width: '100%', padding: '12px 14px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: FONT.body, color: C.ink,
      }}>
        {!narrow && <span style={{ flex: 'none', minWidth: 44, padding: '6px 8px', borderRadius: RADIUS.sm, background: colors.deep, color: '#fff', fontWeight: 900, fontSize: 14, textAlign: 'center' }}>{section.id}</span>}
        <span style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, flex: '1 1 150px', overflowWrap: 'break-word' }}>
          <span style={{ fontWeight: 900, fontSize: 15, lineHeight: 1.25 }}>
            {narrow && <span style={{ display: 'inline-block', padding: '1px 6px', marginRight: 6, borderRadius: RADIUS.sm, background: colors.deep, color: '#fff', fontSize: 12.5, lineHeight: 1.3 }}>{section.id}</span>}
            {section.short}
          </span>
          <span style={{ fontSize: 12.5, color: C.inkDim, lineHeight: 1.35 }}>{section.title}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ flex: 1, minWidth: 60 }}><ProgressBar value={section.done ? 1 : frac} max={1} color={section.done ? C.warning : colors.deep} height={7} /></span>
            <span style={{ fontSize: 12, fontWeight: 800, color: section.done ? C.warning : C.inkDim, whiteSpace: 'nowrap' }}>{status}</span>
          </span>
        </span>
        <span aria-hidden="true" style={{ fontSize: 14, color: C.inkDim, transform: open ? 'rotate(90deg)' : 'none', transition: 'transform .15s' }}>▸</span>
      </button></h3>
      {open && (
        <div id={bodyId} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, padding: narrow ? '0 8px 10px' : '0 14px 14px' }}>
          {section.brief && <div style={{ flex: '1 1 100%' }}><Briefing t={t} colors={colors} label={t('lg_briefingObjective', { id: section.id })} item={(area.items || []).find((it) => it.id === section.brief)} /></div>}
          {section.nodes.map((n) => <StepChip key={n.id} tight={narrow} t={t} node={n} area={area} colors={colors} cheat={cheat} onOpen={(node) => onOpen(area, node)} />)}
        </div>
      )}
    </div>
  )
}

// A REGION of an island (career.js cutRegions: about 30 new things): its objectives' lessons in order, then its boss.
// An objective's name in a region, with "(part 2 of 3)" when regions share it (a big objective is split evenly).
const partLabel = (t, sec, region, regions) => {
  const holders = regions.filter((r) => r.sections.some((s) => s.id === sec.id))
  // The part count never splits over two lines ("(2 / of 3)", ja "（2 / 部中 1）"): spaces non-breaking, and a word
  // joiner between CJK characters (which may break anywhere).
  const part = t('lg_regionPart', { i: holders.indexOf(region) + 1, n: holders.length }).replace(/ /g, ' ').replace(/(?<=[　-鿿＀-￯])(?=\S)|(?<=\S)(?=[　-鿿＀-￯])/g, '⁠')
  return holders.length > 1 ? `${sec.short} ${part}` : sec.short
}

// `narrow` (a phone): the region badge sits inline before the title (as its own column it squeezed the title to four
// lines and pushed the lessons down).
function RegionCard({ t, area, region, regions, open, onToggle, onOpen, colors, cheat, narrow = false }) {
  const boss = region.boss
  const frac = region.lessons ? region.lessonsDone / region.lessons : 0
  const status = region.done ? `✅ ${t('lg_careerCleared')}` : boss && boss.status === 'open' ? `⚔️ ${t('lg_regionReady')}` : t('lg_careerLessons', { i: region.lessonsDone, n: region.lessons })
  const items = new Set(region.nodes.filter((n) => n.kind !== 'boss').flatMap((n) => n.itemIds || [])).size
  const bodyId = `lg-region-${area.id}-${region.id}`.replace(/[^\w-]/g, '_')
  const [showDone, setShowDone] = useState(false)
  // Locked lessons past the first one fold behind one button (the walk's judge: an open region listing every locked
  // tile buried the next step); the first locked one stays, so the learner sees what comes next.
  const [showLocked, setShowLocked] = useState({}) // objective id -> its locked lessons shown
  return (
    <div data-region={region.id} style={{ borderRadius: RADIUS.lg, background: C.surface, ...depthBorder(region.done ? C.warning : open ? colors.deep : C.border, { bottomColor: region.done ? shade(C.warning, 30) : open ? shade(colors.deep, 30) : C.border }) }}>
      <h3 style={headStyle}><button type="button" onClick={onToggle} aria-expanded={open} aria-controls={open ? bodyId : undefined} className="card-head" style={{
        display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', width: '100%', padding: '12px 14px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: FONT.body, color: C.ink,
      }}>
        {!narrow && <span style={{ flex: 'none', minWidth: 44, padding: '6px 8px', borderRadius: RADIUS.sm, background: colors.deep, color: '#fff', fontWeight: 900, fontSize: 13, textAlign: 'center', lineHeight: 1.15 }}>{t('lg_regionShort', { n: region.n })}</span>}
        <span style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, flex: '1 1 150px', overflowWrap: 'break-word' }}>
          {/* A phone: a CLOSED region is at most two lines, its name cut short (the whole name stays in its button's
              name) and its state beside it; the summary is left out (the bar and "Lessons: i/n" say it). Three closed four-line
              headers pushed the lessons in progress a screen down. */}
          {narrow && !open ? (
            <span style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '2px 8px', minWidth: 0 }}>
              <span style={{ position: 'relative', flex: '1 1 130px', minWidth: 0, fontWeight: 900, fontSize: 14.5, lineHeight: 1.25, display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2, overflow: 'hidden' }}>
                <span style={{ display: 'inline-block', padding: '1px 6px', marginRight: 6, borderRadius: RADIUS.sm, background: colors.deep, color: '#fff', fontSize: 12.5, lineHeight: 1.3 }}>{t('lg_regionShort', { n: region.n })}</span>
                {/* Only its first objective's name (the full list cut mid-word: "Cryptographi..."); opened, it shows all. */}
                {region.sections[0] ? partLabel(t, region.sections[0], region, regions) : ''}
                <span style={visuallyHidden}>{region.sections.slice(1).map((s) => ` · ${partLabel(t, s, region, regions)}`).join('')}</span>
              </span>
              <span style={{ flex: 'none', fontSize: 12, fontWeight: 800, color: region.done ? C.warning : C.inkDim, whiteSpace: 'nowrap' }}>{status}</span>
            </span>
          ) : (<>
            <span style={{ fontWeight: 900, fontSize: 15, lineHeight: 1.25 }}>
              {narrow && <span style={{ display: 'inline-block', padding: '1px 6px', marginRight: 6, borderRadius: RADIUS.sm, background: colors.deep, color: '#fff', fontSize: 12.5, lineHeight: 1.3 }}>{t('lg_regionShort', { n: region.n })}</span>}
              {region.sections.map((s) => partLabel(t, s, region, regions)).join(' · ')}
            </span>
            {!narrow && <span style={{ fontSize: 12.5, color: C.inkDim, lineHeight: 1.35 }}>{t('lg_regionSummary', { ids: region.sections.map((s) => s.id).join(', '), k: items, l: region.lessons })}</span>}
            <span style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {/* Hidden from screen readers: its value ("0") was read into the header's name; the status beside it says it. */}
              <span aria-hidden="true" style={{ flex: 1, minWidth: 60 }}><ProgressBar value={region.done ? 1 : frac} max={1} color={region.done ? C.warning : colors.deep} height={7} /></span>
              <span style={{ fontSize: 12, fontWeight: 800, color: region.done ? C.warning : C.inkDim, whiteSpace: 'nowrap' }}>{status}</span>
            </span>
          </>)}
        </span>
        <span aria-hidden="true" style={{ fontSize: 14, color: C.inkDim, transform: open ? 'rotate(90deg)' : 'none', transition: 'transform .15s' }}>▸</span>
      </button></h3>
      {open && (
        <div id={bodyId} style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: narrow ? '0 8px 10px' : '0 14px 14px' }}>
          {region.sections.map((s) => {
            const own = region.nodes.filter((n) => n.section === s.id && n.kind !== 'boss')
            const startsHere = own.some((n) => /-l1$/.test(n.id))
            // On a phone the lessons already done at the start of an objective fold into one line (a returning learner
            // scrolled past a screen of finished tiles to the next one); one tap shows them.
            const lead = own.findIndex((n) => n.status !== 'done')
            const doneLead = narrow ? (lead < 0 ? own.length : lead) : 0
            const fold = doneLead >= 2 && !showDone
            const firstLocked = own.findIndex((n) => n.status === 'locked')
            const lockedTail = firstLocked < 0 ? 0 : own.slice(firstLocked + 1).filter((n) => n.status === 'locked').length
            const foldLocked = lockedTail >= 2 && !showLocked[s.id]
            const shown = (fold ? own.slice(doneLead) : own).filter((n) => !foldLocked || n.status !== 'locked' || n === own[firstLocked])
            return (
              <div key={s.id} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 12, fontWeight: 900, color: colors.deep, letterSpacing: '.03em', minWidth: 0 }}>{s.id} · {s.short}</span>
                  {doneLead >= 2 && (
                    <button type="button" data-done-fold="" aria-expanded={!fold} aria-label={t('lg_doneFold', { n: doneLead })} onClick={() => setShowDone((v) => !v)} style={{ flex: 'none', minHeight: 36, minWidth: 44, padding: '4px 10px', borderRadius: RADIUS.pill, border: `2px solid color-mix(in srgb, ${C.warning} 45%, transparent)`, background: 'transparent', color: C.ink, fontFamily: FONT.body, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
                      <span aria-hidden="true">✅ {doneLead} <span style={{ color: C.inkDim }}>{fold ? '▸' : '▾'}</span></span>
                    </button>
                  )}
                </div>
                {startsHere && s.brief && <Briefing short={narrow} t={t} colors={colors} label={t('lg_briefingObjective', { id: s.id })} item={(area.items || []).find((it) => it.id === s.brief)} />}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {shown.map((n) => <StepChip key={n.id} tight={narrow} t={t} node={n} area={area} colors={colors} cheat={cheat} onOpen={(node) => onOpen(area, node)} />)}
                </div>
                {/* One toggle per objective, kept on screen both ways (it vanished on open: focus fell to the page top
                    and the list could not fold again); no lock icon (the button itself is never locked). */}
                {lockedTail >= 2 && (
                  <button type="button" data-locked-fold="" aria-expanded={!foldLocked} onClick={() => setShowLocked((v) => ({ ...v, [s.id]: !v[s.id] }))} style={{ alignSelf: 'flex-start', minHeight: 36, padding: '4px 12px', borderRadius: RADIUS.pill, border: `2px solid ${C.border}`, background: 'transparent', color: C.inkDim, fontFamily: FONT.body, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
                    {foldLocked ? t('lg_lockedFold', { n: lockedTail }) : t('lg_lockedFoldLess')} <span aria-hidden="true">{foldLocked ? '▸' : '▴'}</span>
                  </button>
                )}
              </div>
            )
          })}
          {boss && <RegionBossRow t={t} area={area} region={region} node={boss} colors={colors} cheat={cheat} onOpen={() => onOpen(area, boss)} />}
        </div>
      )}
    </div>
  )
}

function RegionBossRow({ t, area, region, node, colors, cheat, onOpen }) {
  const locked = node.status === 'locked'
  const done = node.status === 'done'
  return (
    <div data-region-boss={region.id} data-step={node.id} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', padding: 12, borderRadius: RADIUS.md, background: `color-mix(in srgb, ${colors.deep} 12%, ${C.surface})`, ...depthBorder(locked ? C.border : colors.deep, { width: 2, bottomColor: locked ? C.border : shade(colors.deep, 30) }) }}>
      <BossArt area={{ ...area, motif: node.motif || area.motif }} size={56} locked={locked} />
      <div style={{ flex: '1 1 180px', minWidth: 0 }}>
        <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: '.05em', textTransform: 'uppercase', color: colors.deep }}>⚔️ {t('lg_regionBoss')}</div>
        <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 16, color: C.ink }}>{regionBossName(t, area, node)} {done ? '👑' : ''}</div>
        <div style={{ fontSize: 12.5, color: C.inkDim, fontWeight: 600 }}>{locked ? `🔒 ${t('lg_regionBossLocked')}` : t('lg_regionBossDesc', { q: node.count || CAREER.regionQuestions })}</div>
      </div>
      <FightButton t={t} locked={locked} cheat={cheat} color={C.danger} icon="⚔️" label={done ? t('lg_careerBossAgain') : t('lg_careerBossFight')} onClick={onOpen} style={{ fontSize: 13, padding: '8px 14px' }} />
      {cheat && !done && <CheatButton tip={t('lg_cheatCompleteStep')} onClick={() => cheat.completeStep(area.id, node.id)}>⚡✓</CheatButton>}
    </div>
  )
}

// The FINAL RAID (every island in one fight): locked until every island's raid is beaten, then the course's last step.
export function FinalRaidCard({ t, map, onOpen, cheat, tight = false }) {
  const area = (map.areas || []).find(isFinalArea)
  const node = area?.nodes?.[0]
  if (!area || !node) return null
  const islands = map.areas.filter((a) => !isFinalArea(a))
  const cleared = islands.filter((a) => a.status === 'done').length
  const locked = node.status === 'locked'
  const done = node.status === 'done'
  if (locked && tight) {
    // A phone: ONE line (the two-line row with its picture took a third of a screen); the full lock sentence is read
    // out, the picture comes with the full card once it opens.
    return (
      <div data-final-raid="" data-locked="" style={{ position: 'relative', display: 'flex', gap: 8, alignItems: 'center', padding: '8px 12px', borderRadius: RADIUS.md, background: C.surfaceSunken, border: `2px solid ${C.border}`, fontSize: 13, color: C.inkDim, fontWeight: 700 }}>
        <span style={{ flex: '1 1 0', minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          <span style={{ color: C.ink, fontWeight: 900 }}>👑 {t('lg_finalRaid')}: {t('lg_finalRaidName')}</span>
          <span style={visuallyHidden}>. {t('lg_finalRaidLocked', { i: cleared, n: islands.length })}</span>
        </span>
        <span aria-hidden="true" style={{ flex: 'none', whiteSpace: 'nowrap' }}>🔒 {cleared}/{islands.length}</span>
        {cheat && <CheatButton tip={t('lg_careerBossFight')} onClick={() => onOpen(area, node)}>⚡ 👑</CheatButton>}
      </div>
    )
  }
  if (locked) {
    // Locked: one short row (a full card with a fight button looked ready to play and filled a phone screen). Cheat
    // mode adds only a small ⚡ bypass in the locked grey look.
    return (
      <div data-final-raid="" data-locked="" style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', padding: '8px 12px', borderRadius: RADIUS.md, background: C.surfaceSunken, border: `2px solid ${C.border}` }}>
        <LegendsArt kind="raids" motif={node.motif} height={40} width={40} round={RADIUS.sm} locked />
        <div style={{ flex: '1 1 140px', minWidth: 0, fontSize: 13, color: C.inkDim, fontWeight: 700, lineHeight: 1.35 }}>
          <span style={{ color: C.ink, fontWeight: 900 }}>👑 {t('lg_finalRaid')}: {t('lg_finalRaidName')}</span><br />
          🔒 {t('lg_finalRaidLocked', { i: cleared, n: islands.length })}
        </div>
        {cheat && <CheatButton tip={t('lg_careerBossFight')} onClick={() => onOpen(area, node)}>⚡ 👑</CheatButton>}
      </div>
    )
  }
  return (
    <div data-final-raid="" style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap', padding: 14, borderRadius: RADIUS.lg, background: C.surface, ...depthBorder(locked ? C.border : C.warning, { bottomColor: locked ? C.border : shade(C.warning, 30) }) }}>
      <LegendsArt kind="raids" motif={node.motif} height={84} width={84} round={RADIUS.md} locked={locked} />
      <div style={{ flex: '1 1 220px', minWidth: 0 }}>
        <div style={{ fontSize: 11.5, fontWeight: 900, letterSpacing: '.05em', textTransform: 'uppercase', color: C.warning }}>👑 {t('lg_finalRaid')}</div>
        <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 19, color: C.ink }}>{t('lg_finalRaidName')} {done ? '🏆' : ''}</div>
        <div style={{ fontSize: 13, color: C.inkDim, fontWeight: 600 }}>{locked ? `🔒 ${t('lg_finalRaidLocked', { i: cleared, n: islands.length })}` : done ? t('lg_finalRaidDone') : t('lg_finalRaidDesc', { q: node.count || CAREER.finalQuestions, n: islands.length })}</div>
      </div>
      {/* Locked under cheat mode: the grey locked look with ⚡ (the bypass), never a solid ready-to-fight button. */}
      <FightButton t={t} locked={locked} cheat={cheat} color={C.warning} icon="👑" label={done ? t('lg_careerBossAgain') : t('lg_careerBossFight')} onClick={() => onOpen(area, node)} />
    </div>
  )
}

// THE ACRONYM TRACK of an island (career.js withAcronyms): short sets to learn, a drill over all of them. Any time,
// never locks a boss; the drill is the one big button, the sets open below it.
function AcronymCard({ t, area, colors, cheat, onOpen }) {
  const [open, setOpen] = useState(false)
  const track = (area.nodes || []).filter(isAcronymTrack)
  const lessons = track.filter((n) => n.kind === 'learn')
  const drill = track.find((n) => n.kind === 'practice' && n.id.endsWith('acr-drill'))
  const drillAll = track.find((n) => n.kind === 'practice' && n.id.endsWith('acr-drill-all'))
  if (!lessons.length) return null
  const count = (area.items || []).filter((it) => it.kind === 'acronym').length
  const done = lessons.filter((n) => n.status === 'done').length
  // By importance (career.js ACRONYM_TIERS): Core open, the other tiers folded but always there. Untiered = one group.
  const tiers = ACRONYM_TIERS.map((tier) => ({ tier, sets: lessons.filter((n) => n.tier === tier) })).filter((g) => g.sets.length)
  const coreCount = (area.items || []).filter((it) => it.kind === 'acronym' && it.tier === 'must').length
  const covered = mustKnowCovered(area)
  const chips = (sets) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      {sets.map((n) => <StepChip key={n.id} t={t} node={n} area={area} colors={colors} cheat={cheat} onOpen={(node) => onOpen(area, node)} />)}
    </div>
  )
  const tierHead = (g) => {
    const d = g.sets.filter((n) => n.status === 'done').length
    return (
      <span style={{ display: 'inline-flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
        <span style={{ fontWeight: 900, color: C.ink, fontSize: 14 }}>{t(`lg_acrTier_${g.tier}`)} <span style={{ fontWeight: 800, color: C.inkDim, fontSize: 12 }}>· {t('lg_acronymsSets', { i: d, n: g.sets.length })}</span></span>
        <span style={{ fontSize: 12, color: C.inkDim, fontWeight: 600 }}>{t(`lg_acrTierHint_${g.tier}`)}</span>
      </span>
    )
  }
  return (
    <div data-acronyms="" style={{ borderRadius: RADIUS.lg, background: C.surface, padding: 14, display: 'flex', flexDirection: 'column', gap: 10, ...depthBorder(C.info, { bottomColor: shade(C.info, 30) }) }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <span aria-hidden="true" style={{ fontSize: 30 }}>🔤</span>
        <div style={{ flex: '1 1 200px', minWidth: 0 }}>
          <div style={{ fontSize: 11.5, fontWeight: 900, letterSpacing: '.05em', textTransform: 'uppercase', color: C.info }}>{t('lg_acronyms')}</div>
          <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 18, color: C.ink }}>{coreCount && coreCount < count ? t('lg_acronymsTitleCore', { n: count, c: coreCount }) : t('lg_acronymsTitle', { n: count })}</div>
          <div style={{ fontSize: 13, color: C.inkDim, lineHeight: 1.4 }}>{tiers.length > 1 || tiers[0]?.tier ? t('lg_acronymsDescTiers') : t('lg_acronymsDesc', { k: lessons.length })}</div>
          {covered && <div data-core-covered="" style={{ marginTop: 6, display: 'inline-block', fontSize: 12.5, fontWeight: 900, color: C.success, background: `color-mix(in srgb, ${C.success} 14%, transparent)`, borderRadius: RADIUS.pill, padding: '3px 10px' }}>✓ {t('lg_acrCoreCovered')}</div>}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
            <span style={{ flex: 1, minWidth: 60 }}><ProgressBar value={done} max={lessons.length} color={C.info} height={7} /></span>
            <span style={{ fontSize: 12, fontWeight: 800, color: C.inkDim, whiteSpace: 'nowrap' }}>{t('lg_acronymsSets', { i: done, n: lessons.length })}</span>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <ChunkyButton color={C.info} onClick={() => setOpen((v) => !v)} aria-expanded={open}>📘 {open ? t('lg_acronymsHide') : t('lg_acronymsLearn')}</ChunkyButton>
        {drill && <ChunkyButton variant="ghost" color={C.info} data-step={drill.id} onClick={() => onOpen(area, drill)}>🎯 {drill.tier === 'must' ? t('lg_acronymsDrillCore', { q: drill.count || CAREER.acronymDrill }) : t('lg_acronymsDrill', { q: drill.count || CAREER.acronymDrill })}</ChunkyButton>}
        {drillAll && <ChunkyButton variant="ghost" color={C.info} data-step={drillAll.id} onClick={() => onOpen(area, drillAll)}>🎯 {t('lg_acronymsDrillAll', { q: drillAll.count || CAREER.acronymDrill })}</ChunkyButton>}
      </div>
      {open && (!tiers.length || !tiers[0].tier ? chips(lessons) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {tiers.map((g) => g.tier === 'must'
            ? <div key={g.tier} data-acr-tier={g.tier} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{tierHead(g)}{chips(g.sets)}</div>
            : (
              <details key={g.tier} data-acr-tier={g.tier} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <summary style={{ cursor: 'pointer', listStylePosition: 'outside', marginLeft: 16 }}>{tierHead(g)}</summary>
                <div style={{ marginTop: 8 }}>{chips(g.sets)}</div>
              </details>
            ))}
        </div>
      ))}
    </div>
  )
}

function BossCard({ t, area, colors, onOpen, onLegendary, ctx, cheat }) {
  const boss = (area.nodes || []).find((n) => n.kind === 'boss' && n.stage !== 'region')
  const weak = (area.nodes || []).find((n) => n.kind === 'weak')
  if (!boss) return null
  const raid = boss.stage === 'raid'
  const left = raid ? regionBossesLeft(area) : checkpointsLeft(area)
  const locked = boss.status === 'locked'
  const weakLocked = !!weak && weak.status === 'locked'
  return (
    <div style={{ borderRadius: RADIUS.lg, padding: 14, background: `color-mix(in srgb, ${colors.sky} 35%, ${C.surface})`, ...depthBorder(colors.deep, { bottomColor: shade(colors.deep, 30) }), display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
        {raid ? <LegendsArt kind="raids" motif={boss.motif} height={84} width={84} round={RADIUS.md} locked={locked} /> : <BossArt area={area} size={76} locked={locked} />}
        <div data-raid-card={raid ? '' : undefined} style={{ flex: '1 1 200px', minWidth: 0 }}>
          <div style={{ fontSize: 11.5, fontWeight: 900, letterSpacing: '.05em', textTransform: 'uppercase', color: colors.deep }}>{raid ? `🐉 ${t('lg_careerRaid')}` : `👑 ${t('lg_careerBoss')}`}</div>
          <div style={{ fontFamily: FONT.display, fontWeight: 900, fontSize: 19, color: C.ink }}>{area.bossName || t('lg_boss')}</div>
          <div style={{ fontSize: 13, color: C.inkDim, fontWeight: 600 }}>{raid ? t('lg_careerRaidDesc', { q: boss.count || CAREER.raidQuestions }) : t('lg_careerBossDesc', { n: QUIZ_SIZE.boss, k: CAREER.bossItems })}</div>
          {locked && <div style={{ fontSize: 13, color: C.ink, fontWeight: 800, marginTop: 4 }}>🔒 {raid ? t('lg_careerRaidLocked', { n: left }) : t('lg_careerBossLocked', { n: left })}</div>}
          {weakLocked && <div style={{ fontSize: 12.5, color: C.inkDim, fontWeight: 700, marginTop: 2 }}>🔒 {t('lg_weakLocked')}</div>}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {weak && <FightButton t={t} locked={weakLocked} cheat={cheat} color={C.warning} open={{ variant: 'ghost', color: C.warning }} icon="🎯" label={`${t('lg_kind_weak')}${area.bonusLife ? ' 💖' : ''}`} step={weak.id} onClick={() => onOpen(area, weak)} />}
        <FightButton t={t} locked={locked} cheat={cheat} color={C.danger} icon="⚔️" label={boss.status === 'done' ? t('lg_careerBossAgain') : t('lg_careerBossFight')} step={boss.id} onClick={() => onOpen(area, boss)} />
        {area.status === 'done' && (
          <ChunkyButton variant="ghost" color={C.purple} data-step={`${area.id}-legendary`} disabled={!ctx.ai.hasKey} onClick={() => onLegendary(area)}>🏅 {area.legendary ? t('lg_legendaryAgain') : t('lg_legendaryStart')}</ChunkyButton>
        )}
      </div>
      {cheat && (
        <CheatRow style={{ justifyContent: 'flex-start' }}>
          {area.status !== 'done' && <CheatButton onClick={() => cheat.completeArea(area.id)}>⚡ {t('lg_cheatCompleteArea')}</CheatButton>}
          {(area.frozen || area.status === 'done') && <CheatButton onClick={() => cheat.resetArea(area.id)}>⚡ {t('lg_cheatResetArea')}</CheatButton>}
        </CheatRow>
      )}
    </div>
  )
}

// THE COURSE IS A LIBRARY, THE DECK IS YOURS (the owner: "make the separation easy to understand"): two tiles side by
// side, what lives where and who uses it. Counts from the map (cards = taught items, never briefings or acronyms).
function LibraryNote({ t, map, deck }) {
  const items = map.areas.flatMap((a) => a.items || []).filter((it) => it.kind !== 'brief')
  const inDeck = items.filter((it) => it.cardNoteId).length
  const tile = (icon, title, body, color) => (
    <div style={{ flex: '1 1 220px', minWidth: 0, display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 12px', borderRadius: RADIUS.md, background: `color-mix(in srgb, ${color} 9%, ${C.surface})`, border: `1px solid color-mix(in srgb, ${color} 30%, transparent)` }}>
      <span aria-hidden="true" style={{ fontSize: 22, lineHeight: 1.1 }}>{icon}</span>
      <span style={{ minWidth: 0 }}>
        <span style={{ display: 'block', fontWeight: 900, color: C.ink, fontSize: 14, overflowWrap: 'anywhere' }}>{title}</span>
        <span style={{ display: 'block', fontSize: 12.5, color: C.inkDim, fontWeight: 600, lineHeight: 1.4 }}>{body}</span>
      </span>
    </div>
  )
  // Shown in full until the first step is done; after that one quiet line that opens it (it took the space under Up
  // next on every visit).
  const started = map.areas.some((a) => (a.nodes || []).some((n) => n.status === 'done'))
  const [open, setOpen] = useState(false)
  const tiles = (
    <div data-library-note="" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      {tile('📚', t('lg_libraryTitle', { n: items.length }), t('lg_libraryBody'), C.info)}
      {tile('🃏', deck ? t('lg_yourDeckTitle', { deck }) : t('lg_yourDeckNone'), tCount(t, 'lg_yourDeckBody', inDeck), C.success)}
    </div>
  )
  if (!started) return tiles
  // One toggle line that stays in place (focus stays on it) and opens and closes the tiles below it.
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <button type="button" data-library-toggle="" aria-expanded={open} onClick={() => setOpen((v) => !v)} style={{ alignSelf: 'flex-start', textAlign: 'left', fontFamily: FONT.body, fontSize: 12.5, fontWeight: 800, color: C.inkDim, background: 'none', border: 'none', padding: '4px 0', cursor: 'pointer', minHeight: 28 }}>
        <span aria-hidden="true">{open ? '▾' : '▸'} 📚</span> {t('lg_libraryTitle', { n: items.length })} · <span aria-hidden="true">🃏</span> {deck ? t('lg_yourDeckTitle', { deck }) : t('lg_yourDeckNone')}
      </button>
      {open && tiles}
    </div>
  )
}

const sectionHead = { margin: 0, fontSize: 12.5, fontWeight: 900, color: C.inkDim, letterSpacing: '.05em', textTransform: 'uppercase' }

// THE COURSE OVERVIEW (under MapView's header and its Up next card): the library note, the island list, the final raid.
// Nothing of one island is drawn here. `focus` (LegendsScreen, one request): { on: 'overview', island } = back from that
// island's page (the overview's old scroll place, focus on its row), { on: 'overview', final } = the final raid card.
// A request is cleared (onFocusDone) only after focus really landed (StrictMode mounts twice).
export function CourseOverview({ ctx, map, cheat, onOpen, onIsland, focus = null, onFocusDone, scrollMemo }) {
  const { t } = ctx
  const rootRef = useRef(null)
  // On a narrow screen the island cards become short rows with a small topic picture (five stacked full cards filled
  // about 4 phone screens). Measured before the first paint: a phone drew five picture cards first and swapped them.
  const gridRef = useRef(null)
  const narrowGrid = useNarrow(gridRef, ISLAND_COMPACT_BELOW)
  // The overview's scroll place, kept while it scrolls, so Back from an island page returns there. A LAYOUT effect: its
  // cleanup runs before the island page puts the box at 0 (a passive one heard that and kept 0).
  useLayoutEffect(() => {
    const box = scrollBoxOf(rootRef.current)
    if (!box || !scrollMemo) return undefined
    const keep = () => { scrollMemo.current = box.scrollTop }
    box.addEventListener('scroll', keep, { passive: true })
    return () => box.removeEventListener('scroll', keep)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const placed = useRef(false)
  useLayoutEffect(() => {
    const root = rootRef.current
    const box = scrollBoxOf(root)
    if (!root || !box) return
    const gw = gridRef.current?.clientWidth || 0 // wait for the final width class (see IslandPage)
    if (gw > 0 && (gw < ISLAND_COMPACT_BELOW) !== narrowGrid) return
    const mine = focus?.on === 'overview'
    if (mine && focus.island) {
      box.scrollTop = scrollMemo?.current || 0
      const row = root.querySelector(`[data-island-row="${typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(focus.island) : focus.island}"]`)
      if (row) {
        // Any part of the row visible at the old place: stay there (centring it moved a page the learner had left
        // at its top); wholly out of view: bring it in.
        const r = row.getBoundingClientRect(); const b = box.getBoundingClientRect()
        if (r.bottom <= b.top || r.top >= b.bottom) centerIn(row, box, ctx)
        row.focus({ preventScroll: true })
        onFocusDone?.()
      }
    } else if (mine && focus.final) {
      const card = root.querySelector('[data-final-raid]')
      if (card) {
        centerIn(card, box, ctx, { smooth: !!focus.smooth })
        card.querySelector('button')?.focus({ preventScroll: true })
        onFocusDone?.()
      }
    } else if (!placed.current) box.scrollTop = 0 // the overview opens at its top
    placed.current = true
  }, [focus, narrowGrid]) // eslint-disable-line react-hooks/exhaustive-deps
  const islands = map.areas.filter((a) => !isFinalArea(a))
  const finalNode = map.areas.find(isFinalArea)?.nodes?.[0]
  const finalCompact = !finalNode || finalNode.status === 'locked' // FinalRaidCard's one-line look
  return (
    <div ref={rootRef} data-course-overview="" style={{ display: 'flex', flexDirection: 'column', gap: narrowGrid ? 12 : 16, padding: '12px 0 4px' }}>
      <LibraryNote t={t} map={map} deck={ctx.subject?.modeDeck} />
      <div>
        <h2 id="lg-course-islands" style={{ ...sectionHead, marginBottom: 8 }}><span aria-hidden="true">🏝️ </span>{narrowGrid ? t('lg_islandsHead') : t('lg_careerIslands', { course: map.career?.title || '' })}</h2>
        <ul ref={gridRef} role="list" aria-labelledby="lg-course-islands" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: narrowGrid ? 'minmax(0, 1fr)' : 'repeat(auto-fill, minmax(150px, 1fr))', gap: narrowGrid ? 6 : 10 }}>
          {islands.map((a) => <li key={a.id} style={{ minWidth: 0, display: 'flex' }}><IslandCard t={t} map={map} area={a} compact={narrowGrid} onOpen={() => onIsland(a.id)} /></li>)}
          {/* Wide: the final raid takes the grid's free cell (five islands leave one); its own row made the overview
              longer than a screen and a half. */}
          {/* The full card (open, or cheat mode) takes a row of its own: in a cell it stretched two island cards to
              over 400 px. */}
          {!narrowGrid && <li style={{ minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', ...(finalCompact ? {} : { gridColumn: '1 / -1' }) }}><FinalRaidCard t={t} map={map} onOpen={onOpen} cheat={cheat} /></li>}
        </ul>
        {narrowGrid && <div style={{ marginTop: 10 }}><FinalRaidCard tight t={t} map={map} onOpen={onOpen} cheat={cheat} /></div>}
        {careerFor(map.career?.id)?.noticeKey && <div style={{ fontSize: narrowGrid ? 10.5 : 11.5, lineHeight: 1.35, color: C.inkFaint, marginTop: 8 }}>{t(careerFor(map.career.id).noticeKey)}</div>}
      </div>
    </div>
  )
}

// "‹ All islands": at the top of the island page and again at its end, where a phone's thumb is after scrolling.
function AllIslandsButton({ t, onBack }) {
  return (
    <ChunkyButton variant="ghost" color={C.inkDim} data-islands-back="" aria-label={t('lg_islandsBackAria')} onClick={onBack} style={{ fontSize: 12, padding: '7px 12px', minHeight: 44 }}>
      <span aria-hidden="true">‹</span> {t('lg_islandsBack')}
    </ChunkyButton>
  )
}

// AN ISLAND'S OWN PAGE (MapView draws no header above it): the back row, the banner (topic picture + the island's raid
// boss), the title card (the island's h1, story, codex, the domain briefing as one row), "Up next here", its regions
// (one open), acronyms and the raid card. `focus` (LegendsScreen): { on: 'island', island, mode } with mode 'top' (a
// fresh open: the page at its top, focus on its heading), 'show' (Show on Domain N: that step centred and focused) or
// 'return' (back from a step: the step just played, else the island's next step, else the heading).
export function IslandPage({ ctx, map, area, cheat, error = '', busy = '', onOpen, onLegendary, onUpNext, onBack, regionMemo = null, onRegionMemo, focus = null, onFocusDone }) {
  const { t } = ctx
  const rootRef = useRef(null)
  const headRef = useRef(null)
  const narrow = useNarrow(rootRef, ISLAND_COMPACT_BELOW)
  const tiny = useNarrow(rootRef, ISLAND_TINY_BELOW) // a phone at a high zoom: no steps beside "All islands", a lower banner
  const mine = focus?.on === 'island' && focus.island === area.id ? focus : null
  // Which region is open: the one in progress, unless the learner opened another on this island in this page life
  // (courseNav islandOpenRegion: progress beats that memory). Show on Domain N opens the step's region.
  const [memo, setMemo] = useState(() => {
    const step = mine?.mode === 'show' ? (area.nodes || []).find((n) => n.id === mine.step) : null
    const at = step?.region || step?.section
    return at ? { chosen: at, atCurrent: islandCurrent(area) } : regionMemo
  })
  const openId = islandOpenRegion(area, memo)
  // A toggle keeps the tapped header where it was (opening region 3 closed region 2 above it, and the header jumped up
  // off a phone screen): its position before, the box moved by the difference after layout. Instant, never animated.
  const anchor = useRef(null)
  const toggle = (id, el) => {
    anchor.current = el ? { el, top: el.getBoundingClientRect().top } : null
    const next = { chosen: openId === id ? null : id, atCurrent: islandCurrent(area) }
    setMemo(next)
    onRegionMemo?.(area.id, next)
  }
  useLayoutEffect(() => {
    const a = anchor.current
    anchor.current = null
    const box = scrollBoxOf(rootRef.current)
    if (!a || !box || !a.el.isConnected) return
    box.scrollTop += (a.el.getBoundingClientRect().top - a.top) / zoomOf(ctx)
  }, [openId]) // eslint-disable-line react-hooks/exhaustive-deps
  // Placing the page: a layout effect (before the first paint), run again only for a new request.
  const placed = useRef(false)
  useLayoutEffect(() => {
    const root = rootRef.current
    const box = scrollBoxOf(root)
    if (!root) return
    // The phone layout is measured in the same commit (useNarrow): place the page once it is drawn in its final width
    // class, else the tile moved after it was centred (a phone landed with the played tile off screen).
    const w = root.clientWidth
    if (w > 0 && ((w < ISLAND_COMPACT_BELOW) !== narrow || (w < ISLAND_TINY_BELOW) !== tiny)) return
    // The page at its top, focus on its heading; at a high zoom the heading can sit below the first screen, and a focus
    // the learner cannot see is lost: then the box scrolls to it (never the page root).
    const top = () => {
      if (box) box.scrollTop = 0
      const h = headRef.current
      if (!h) return
      if (box && !inBox(h, box)) { const r = h.getBoundingClientRect(); const b = box.getBoundingClientRect(); box.scrollTop += (r.top - b.top) / zoomOf(ctx) - 8 }
      h.focus({ preventScroll: true })
    }
    if (mine) {
      if (mine.mode === 'top') top()
      else {
        const id = mine.mode === 'show' ? mine.step : returnFocusStep(map, area, mine.step, (s) => !!stepButton(root, s))
        const btn = id ? stepButton(root, id) : null
        if (btn) { centerIn(btn, box, ctx); btn.focus({ preventScroll: true }) } else top()
      }
      onFocusDone?.()
    } else if (!placed.current && box) box.scrollTop = 0 // an island page always opens at its own top
    placed.current = true
  }, [focus, narrow, tiny]) // eslint-disable-line react-hooks/exhaustive-deps

  const colors = paletteColors(area.palette)
  const byRegion = !!area.regions?.length // a course built with regions (older courses: objectives + checkpoints)
  const sections = careerSections(area)
  const p = islandProgress(area)
  const intro = introShown(area)
  const here = nextOnIsland(map, area.id)
  const art = careerTopicArt(map, area)
  const headId = `lg-island-${area.id}`.replace(/[^\w-]/g, '_')
  const legendary = (a) => onLegendary?.(a, { id: `${a.id}-legendary`, kind: 'legendary', title: '', itemIds: (a.items || []).map((x) => x.id) })
  const howLine = <div data-regions-how="" style={{ fontSize: 13, color: C.inkDim, marginTop: narrow ? 0 : -6 }}>{t('lg_careerRegionsHow')}</div>
  return (
    <section ref={rootRef} data-island-page={area.id} data-island-tiny={tiny ? '' : undefined} aria-labelledby={headId} style={{ display: 'flex', flexDirection: 'column', gap: narrow ? 10 : 12, padding: '8px 0 24px', overflowAnchor: 'none' /* the toggle anchors itself; the browser's own anchoring moved it twice */ }}>
      {/* A phone at a high zoom (under 300 px): region and lesson names a size smaller, so a long word
          ("infrastructure", "responsibilities") keeps a line of its own instead of splitting mid-word. */}
      {tiny && <style>{'[data-island-tiny] [data-region] h3 button span, [data-island-tiny] [data-step] > button span, [data-island-tiny] [data-region] > div span { font-size: 12px !important; letter-spacing: 0 !important }'}</style>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <AllIslandsButton t={t} onBack={onBack} />
        {/* Where this page is, without the overview's header: the domain and the course (not a heading), one line. */}
        {/* On a phone the course name cannot fit beside the button: the steps done there (the title card names the domain). */}
        {!tiny && <span title={narrow ? undefined : map.career?.title || undefined} style={{ flex: '1 1 0', minWidth: 0, fontSize: 12, fontWeight: 800, color: C.inkDim, textAlign: 'right', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{narrow ? t('lg_stepsDone', { i: p.done, n: p.total }) : <><span style={{ color: colors.deep }}>{t('lg_careerDomain', { n: area.number })}</span> · {map.career?.title || t('lg_title')}</>}</span>}
      </div>
      {busy && <div style={{ fontSize: 13, fontWeight: 700, color: C.info }}>⏳ {busy}</div>}
      {error && <div role="alert" style={{ fontSize: 13, color: C.danger }}>{error}</div>}
      <div style={{ position: 'relative' }}>
        {/* The domain's picture with its raid boss (the owner's rule); lower on a phone, never below 110 (the boss slot). */}
        <CareerBanner map={map} area={area} height={art ? (tiny ? 64 : narrow ? 110 : 140) : 120} />
        <div style={{ position: 'relative', margin: art ? '10px 0 0' : '-30px 14px 0', padding: '10px 14px', borderRadius: RADIUS.lg, background: C.surface, ...depthBorder(colors.deep, { bottomColor: shade(colors.deep) }) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 11.5, fontWeight: 900, letterSpacing: '.05em', textTransform: 'uppercase', color: colors.deep }}>{t('lg_careerDomain', { n: area.number })}{area.weight ? ` · ${t('lg_careerWeight', { p: area.weight })}` : ''}</span>
            {area.status === 'done' && <span style={{ fontSize: 11.5, fontWeight: 800, color: C.warning }}>👑 {t('lg_areaDone')}</span>}
            {area.legendary && <span style={{ fontSize: 11.5, fontWeight: 800, color: C.purple }}>🏅 {t('lg_legendaryDone')}</span>}
            {!narrow && <span style={{ marginLeft: 'auto', fontSize: 12, fontWeight: 800, color: C.inkDim }}>{t('lg_stepsDone', { i: p.done, n: p.total })}</span>}
          </div>
          <h1 ref={headRef} id={headId} tabIndex={-1} style={{ margin: 0, fontFamily: FONT.display, fontWeight: 900, fontSize: tiny ? 17 : 21 /* a long word ("Architecture") split mid-word at a high zoom */, color: C.ink, lineHeight: 1.2, overflowWrap: 'break-word' }}>{area.title}</h1>
          {/* The course's next step when it is on this island: the page's one solid button, right under the title (the
              walk's judge: below the story, codex and briefing it started at the fold). Full width on a phone. */}
          {here && (
            <ChunkyButton color={C.success} data-up-next-here="" aria-label={t('lg_upNextHere', { step: careerStepLabel(t, here, { icon: false }) })} onClick={() => onUpNext(here)}
              style={{ width: narrow ? '100%' : undefined, alignSelf: narrow ? 'stretch' : 'flex-start', margin: '4px 0', textTransform: 'none', letterSpacing: 0, fontSize: narrow ? 14 : 15, ...(narrow ? { padding: '9px 14px' } : {}), lineHeight: 1.3, overflowWrap: 'break-word', whiteSpace: 'normal', textAlign: 'left' }}>
              <span aria-hidden="true">▶</span> {t('lg_upNextHere', { step: careerStepLabel(t, here, { icon: false }) })}
            </ChunkyButton>
          )}
          {/* The island's one-line theme: always on a wide screen; on a phone with the intro (a returning learner knows it). */}
          {area.theme && (!narrow || intro) && <div style={{ fontSize: 13, color: C.inkDim, lineHeight: 1.4 }}>{area.theme}</div>}
          {/* The story opens for a first visit (until 2 steps are done: a learner who only pressed Continue first lands
              here after lesson 1); on a phone it starts as one tap (it pushed the lessons down). */}
          {/* Keyed on the width class: it is measured before the first paint, and the story's first state follows it. */}
          {/* The domain briefing, closed (open, it was a wall of text before the lessons): one quiet row, on a phone a
              pill beside Story and Codex. */}
          <AreaExtras key={narrow ? 'narrow' : 'wide'} ctx={ctx} modeId={ctx.subject.modeId} area={area} storyOpen={!narrow && intro && !area.storySeen}
            extra={narrow && area.brief ? <BriefingPill t={t} colors={colors} label={t('lg_briefing')} name={t('lg_briefingDomain', { n: area.number })} item={(area.items || []).find((it) => it.id === area.brief)} /> : null} />
          {!narrow && area.brief && <Briefing row t={t} colors={colors} label={t('lg_briefingDomain', { n: area.number })} item={(area.items || []).find((it) => it.id === area.brief)} />}
        </div>
      </div>
      {byRegion ? (<>
        <h2 style={sectionHead}>{t('lg_careerRegions', { n: area.regions.length })}</h2>
        {/* How regions work: for a first visit (until 2 steps are done). On a phone it follows the open region (above it,
            three lines pushed the first lesson off the first one and a half screens). */}
        {intro && !narrow && howLine}
        {careerRegions(area).map((r, _i, regions) => (<Fragment key={r.id}>
          <RegionCard t={t} area={area} region={r} regions={regions} colors={colors} cheat={cheat} open={openId === r.id} narrow={narrow}
            onToggle={(e) => toggle(r.id, e?.currentTarget)} onOpen={onOpen} />
          {intro && narrow && r.id === (openId || regions[0]?.id) && howLine}
        </Fragment>))}
      </>) : (<>
        <h2 style={sectionHead}>{t('lg_careerObjectives', { n: sections.length })}</h2>
        {sections.map((s) => (
          <ObjectiveCard key={s.id} t={t} area={area} section={s} colors={colors} cheat={cheat} open={openId === s.id} narrow={narrow}
            onToggle={(e) => toggle(s.id, e?.currentTarget)} onOpen={onOpen} />
        ))}
      </>)}
      <AcronymCard t={t} area={area} colors={colors} cheat={cheat} onOpen={onOpen} />
      <BossCard t={t} ctx={ctx} area={area} colors={colors} cheat={cheat} onOpen={onOpen} onLegendary={legendary} />
      <div><AllIslandsButton t={t} onBack={onBack} /></div>
    </section>
  )
}
