// AN ISLAND OF A COURSE (docs/plans/2026-12-16-legends-redesign.md, Task 3; mockup legui/mock/island.html): the
// banner on the island's lair, its Parts (the current one opened as a winding path of lesson bubbles ending at its
// Guardian, the others folded with their guardian portrait), a sticky rail (the island boss big, lessons and cards,
// Acronyms, Practice your misses, About this island). No All islands strip (the owner, 2026-12-16: the home shows them). Layout-1 courses (objectives with
// checkpoints) draw the same way: an objective is a Part, its checkpoint its Guardian (careerProgress islandParts).
// Focus placement keeps CareerMap.jsx IslandPage's contract (`focus` { on: 'island', island, mode, step }; every step's
// button sits in a `data-step` element).
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { C, FONT, RADIUS, SHADOW } from '../../config/tokens'
import { ProgressBar } from '../ui'
import { Icon } from './icons'
import { CheatButton, useTestTools, TestToolsPill } from './CheatUI'
import { LegendsArt } from './art'
import { Briefing, scrollBoxOf, centerIn, careerStepLabel } from './CareerMap'
import { guardianName } from './CourseHome'
import { careerTopicArt, isFinalArea, isAcronymTrack, ACRONYM_TIERS, CAREER } from './career'
import { islandCurrent, nextOnIsland, returnFocusStep, escClosesPage } from './courseNav'
import { islandProgress, islandParts, islandAccent, islandNumber, acronymFacts } from './careerProgress'
import { nodeLessonName, topicStarts } from './lessonRead'
import { QUIZ_SIZE } from './prompt'

const PHONE_BELOW = 600
const SWING = { wide: 48, phone: 10 } // px the lesson path winds sideways
const accentOf = (name) => C[name] || C.teal
const tint = (color, pct, base = C.surface) => `color-mix(in srgb, ${color} ${pct}%, ${base})`
const card = { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, boxShadow: SHADOW.card }
const eyebrow = { fontSize: 12, fontWeight: 800, color: C.inkFaint }
const track = { background: `color-mix(in srgb, ${C.ink} 12%, transparent)`, boxShadow: 'none' }
const Bar = ({ value, max, color, label }) => <ProgressBar value={value} max={max} color={color} height={10} label={label} style={track} />
const zoomOf = (ctx) => (typeof ctx?.getZoom === 'function' && ctx.getZoom()) || 1
const stepButton = (root, id) => {
  if (!root || !id) return null
  const el = root.querySelector(`[data-step="${typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(id) : id}"]`)
  return el ? (el.matches('button') ? el : el.querySelector('button')) : null
}
const bossName = (t, area) => area?.bossName || t('lg_boss')

// A round lock badge (locked portraits, the island boss).
function LockBadge({ size = 26, style }) {
  return <span aria-hidden="true" style={{ display: 'grid', placeItems: 'center', width: size, height: size, borderRadius: '50%', background: C.ink, color: C.surface, border: `2px solid ${C.surface}`, boxShadow: SHADOW.sm, ...style }}><Icon name="lock" size={Math.round(size * 0.58)} stroke={2.6} /></span>
}

// One lesson bubble on the path: done (accent, a check), up next (bigger, a ring, "Up next"), open, locked (grey lock).
function LessonNode({ t, area, l, nm, topicStart, acc, x, phone, cur, cheat, onOpen }) {
  const n = l.node
  const done = n.status === 'done'
  const locked = n.status === 'locked'
  const size = phone ? (cur ? 50 : 44) : cur ? 76 : 62
  const state = done ? t('lgc_lessonDone') : locked ? t('lgc_lessonLocked') : cur ? t('lgc_upNextTag') : t('lgc_lessonOpen')
  const sub = l.cards === 1 ? t('lgc_lessonSubOne', { n: l.no }) : t('lgc_lessonSub', { n: l.no, c: l.cards })
  const face = done || cur || !locked ? { background: acc, color: C.surface, boxShadow: `0 5px 0 color-mix(in srgb, ${acc} 60%, ${C.ink})${cur ? `, 0 0 0 ${phone ? 5 : 7}px color-mix(in srgb, ${acc} 22%, transparent)` : ''}` }
    : { background: C.surfaceAlt, color: C.inkFaint, boxShadow: `0 5px 0 ${C.border}` }
  const go = () => { if (!locked || cheat) onOpen(area, n) }
  return (
    <div data-step={n.id} data-lesson-state={done ? 'done' : locked ? 'locked' : cur ? 'current' : 'open'} style={{ display: 'flex', alignItems: 'center', gap: phone ? 12 : 16, minHeight: cur ? (phone ? 72 : 96) : phone ? 62 : 84, padding: phone ? '4px 0' : 0, paddingLeft: x }}>
      <button type="button" onClick={go} aria-disabled={locked && !cheat ? 'true' : undefined} aria-label={t('lgc_lessonAria', { n: l.no, title: nm.name, state })}
        className={locked && !cheat ? undefined : 'btn-press'}
        style={{ width: size, height: size, borderRadius: '50%', border: 'none', flex: 'none', display: 'grid', placeItems: 'center', cursor: locked && !cheat ? 'default' : 'pointer', ...face }}>
        <Icon name={done ? 'check' : locked ? 'lock' : 'book'} size={phone ? 20 : cur ? 28 : 24} stroke={done ? 3 : 2.4} />
      </button>
      <div style={{ minWidth: 0, display: 'grid', gap: 2 }}>
        {/* A lesson is named by its cards ("Topic: a, b, c"). Rows lead with their cards (two lines at most); the topic
            is a small label on the first row of each run (topicStarts): a long shared prefix on every row wrapped them to
            three lines and lessons of one topic read alike. */}
        {nm.list ? (<>
          {topicStart && <span data-lesson-topic="" style={{ fontSize: phone ? 11.5 : 12, color: acc, fontWeight: 900, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{nm.topic}</span>}
          <b style={{ fontSize: phone ? 13.5 : 15, color: locked ? C.inkDim : C.ink, lineHeight: 1.25, overflowWrap: 'break-word', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{nm.list}</b>
        </>) : (
          <b style={{ fontSize: phone ? 13.5 : 15, color: locked ? C.inkDim : C.ink, lineHeight: 1.25, overflowWrap: 'break-word', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{nm.name}</b>
        )}
        <span style={{ fontSize: phone ? 11.5 : 12.5, color: C.inkFaint, fontWeight: 700 }}>{sub}{cur && phone ? <span style={{ color: acc, fontWeight: 900 }}> · {t('lgc_upNextTag')}</span> : ''}</span>
        {locked && cheat && <span><CheatButton onClick={() => onOpen(area, n)}>⚡ {t('lgc_testOpen')}</CheatButton></span>}
      </div>
      {cur && !phone && <span style={{ fontSize: 12, fontWeight: 900, color: acc, background: C.surface, border: `2px solid ${acc}`, borderRadius: 10, padding: '3px 10px', whiteSpace: 'nowrap' }}>{t('lgc_upNextTag')}</span>}
    </div>
  )
}

// A Part's guardian at the end of its path: portrait (the guardian's own drawing), name, what opens it, Fight.
function GuardianRow({ t, area, part, x, acc, cheat, onOpen, phone }) {
  const g = part.guardian
  if (!g) return null
  const locked = g.status === 'locked'
  const done = g.status === 'done'
  const last = part.lessons[part.lessons.length - 1]?.no || 0
  const q = g.count || (g.kind === 'checkpoint' ? QUIZ_SIZE.checkpoint : CAREER.regionQuestions)
  const line = done ? t('lgc_guardianBeaten') : locked ? t('lgc_guardianOpens', { q, n: last }) : t('lgc_guardianOpen', { q })
  const size = phone ? 58 : 92
  return (
    <div data-step={g.id} data-guardian={done ? 'beaten' : locked ? 'locked' : 'open'} style={{ display: 'flex', gap: 14, alignItems: 'center', minHeight: phone ? 96 : 112, paddingLeft: Math.max(0, x - 14) }}>
      <div style={{ position: 'relative', flex: 'none' }}>
        <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', background: C.surfaceSunken, border: `3px solid ${done ? C.success : locked ? C.borderStrong : acc}`, display: 'grid', placeItems: 'center' }}>
          {g.motif ? <LegendsArt kind="bosses" motif={g.motif} height={size - 6} width={size - 6} round={0} locked={locked} /> : <Icon name="shield" size={size / 2} color={acc} />}
        </div>
        {locked && <LockBadge size={30} style={{ position: 'absolute', right: -2, bottom: -2 }} />}
        {done && <span aria-hidden="true" style={{ position: 'absolute', right: -2, bottom: -2, width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', background: C.successFill, color: C.white, border: `2px solid ${C.surface}` }}><Icon name="check" size={16} stroke={3} /></span>}
      </div>
      <div style={{ minWidth: 0, display: 'grid', gap: 3 }}>
        <div style={eyebrow}>{t('lgc_guardianOf', { n: part.n })}</div>
        <b style={{ fontSize: phone ? 14 : 16, color: C.ink, overflowWrap: 'break-word' }}>{guardianName(t, area, g)}</b>
        <span style={{ fontSize: 12.5, color: C.inkFaint, fontWeight: 700 }}>{line}</span>
        <span style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
          {!locked && <button type="button" className="btn-press" onClick={() => onOpen(area, g)} style={fightBtn(acc)}>{done ? t('lgc_fightAgain') : t('lgc_fight')}</button>}
          {locked && <button type="button" aria-disabled="true" aria-label={`${t('lgc_fight')}: ${t('lgc_locked')}. ${line}`} style={lockedBtn}><Icon name="lock" size={14} />{t('lgc_locked')}</button>}
          {locked && cheat && <CheatButton onClick={() => onOpen(area, g)}>⚡ {t('lgc_testFight')}</CheatButton>}
        </span>
      </div>
    </div>
  )
}
// A MINI GUARDIAN on the path, after the last lesson of its stretch (docs/plans/2026-12-16-legends-redesign.md, Task 11):
// a small portrait, a "Mini" pill, its name and what it asks. Passed with the guardian (a course converted after the
// Part was done) reads muted; a catch-up one (lessons after it were already done) says Optional.
function MiniRow({ t, area, mini, x, acc, cheat, onOpen, phone }) {
  const m = mini.node
  const locked = m.status === 'locked'
  const done = m.status === 'done'
  const passed = done && m.passed === 'guardian'
  const q = m.count || CAREER.midMin
  const range = { q, a: mini.from, b: mini.to }
  const line = passed ? t('lgc_midPassed') : done ? t('lgc_guardianBeaten') : m.optional ? t('lgc_midOptional', range) : t('lgc_midLine', range)
  const size = phone ? 40 : 44
  return (
    <div data-step={m.id} data-mini={passed ? 'passed' : done ? 'beaten' : locked ? 'locked' : m.optional ? 'optional' : 'open'}
      style={{ display: 'flex', gap: 12, alignItems: 'center', minHeight: phone ? 66 : 76, paddingLeft: Math.max(0, x - 4), opacity: passed ? 0.72 : 1 }}>
      <div style={{ position: 'relative', flex: 'none' }}>
        <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', background: C.surfaceSunken, border: `2px solid ${done ? C.success : locked ? C.borderStrong : acc}`, display: 'grid', placeItems: 'center' }}>
          {m.motif ? <LegendsArt kind="bosses" motif={m.motif} height={size - 4} width={size - 4} round={0} locked={locked} /> : <Icon name="shield" size={size / 2} color={acc} />}
        </div>
        {locked && <LockBadge size={20} style={{ position: 'absolute', right: -4, bottom: -4 }} />}
        {done && <span aria-hidden="true" style={{ position: 'absolute', right: -4, bottom: -4, width: 20, height: 20, borderRadius: '50%', display: 'grid', placeItems: 'center', background: C.successFill, color: C.white, border: `2px solid ${C.surface}` }}><Icon name="check" size={11} stroke={3} /></span>}
      </div>
      <div style={{ minWidth: 0, display: 'grid', gap: 2 }}>
        <span style={{ display: 'flex', gap: 6, alignItems: 'center', minWidth: 0 }}>
          {m.bossName && <span style={{ fontSize: 10.5, fontWeight: 900, color: acc, background: tint(acc, 12), border: `1px solid color-mix(in srgb, ${acc} 35%, transparent)`, borderRadius: 999, padding: '1px 7px', flex: 'none' }}>{t('lgc_midPill')}</span>}
          <b style={{ fontSize: phone ? 13 : 14, color: locked ? C.inkDim : C.ink, overflowWrap: 'break-word', minWidth: 0 }}>{guardianName(t, area, m)}</b>
        </span>
        <span style={{ fontSize: phone ? 11.5 : 12, color: C.inkFaint, fontWeight: 700 }}>{line}</span>
        {(!locked || cheat) && !passed && (
          <span style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 2 }}>
            {!locked && <button type="button" className="btn-press" onClick={() => onOpen(area, m)} aria-label={`${t('lgc_fight')}: ${t('lgc_midLabel')} ${guardianName(t, area, m)}`} style={{ ...fightBtn(acc), fontSize: 12.5, padding: '5px 12px' }}>{done ? t('lgc_fightAgain') : t('lgc_fight')}</button>}
            {locked && cheat && <CheatButton onClick={() => onOpen(area, m)}>⚡ {t('lgc_testFight')}</CheatButton>}
          </span>
        )}
      </div>
    </div>
  )
}
const fightBtn = (acc) => ({ font: `800 13.5px ${FONT.body}`, color: acc, background: tint(acc, 8), border: `1px solid color-mix(in srgb, ${acc} 55%, transparent)`, borderRadius: 12, padding: '7px 14px', cursor: 'pointer' })
const lockedBtn = { font: `800 13.5px ${FONT.body}`, color: C.inkDim, background: 'transparent', border: `1px dashed ${C.borderStrong}`, borderRadius: 12, padding: '7px 14px', cursor: 'default', opacity: 0.75, display: 'inline-flex', gap: 6, alignItems: 'center' }

// A Part: folded (done or later) as one row, opened as its path.
function PartCard({ t, area, part, open, onToggle, acc, phone, cheat, onOpen, curId }) {
  const g = part.guardian
  const head = part.objectives[0]?.short || part.objectives[0]?.title || '' // "Part N · objective title" only (journey item 12)
  const sub = part.state === 'done' ? t('lgc_partDone', { n: part.lessons.length, name: g ? guardianName(t, area, g) : '' })
    : part.lessonsDone > 0 ? t('lgc_partProgress', { i: part.lessonsDone, n: part.lessons.length, name: g ? guardianName(t, area, g) : '' })
      : t('lgc_partTodo', { n: part.lessons.length, name: g ? guardianName(t, area, g) : '' })
  const names = part.lessons.map((l) => nodeLessonName(area, l.node))
  const starts = topicStarts(names)
  const swing = phone ? SWING.phone : SWING.wide
  return (
    <div data-part={part.id} style={{ ...card, padding: 0, overflow: 'hidden' }}>
      <h3 style={{ margin: 0, font: 'inherit' }}>
        <button type="button" className="card-head" aria-expanded={open} onClick={(e) => onToggle(e.currentTarget)} style={{ display: 'flex', gap: 12, alignItems: 'center', width: '100%', padding: phone ? '10px 12px' : '12px 16px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', font: 'inherit', color: C.ink }}>
          <span aria-hidden="true" style={{ width: 34, height: 34, borderRadius: 10, display: 'grid', placeItems: 'center', fontWeight: 900, flex: 'none', ...(part.state === 'done' ? { background: tint(C.success, 18), color: C.success } : { background: C.surfaceAlt, color: open ? acc : C.inkDim }) }}>{part.state === 'done' ? <Icon name="check" size={16} stroke={3} /> : part.n}</span>
          <span style={{ minWidth: 0, flex: 1 }}>
            <b style={{ display: 'block', fontSize: phone ? 13.5 : 14.5 }}>{t('lgc_partTitle', { n: part.n, title: head })}</b>
            <span style={{ display: 'block', fontSize: phone ? 11.5 : 12.5, color: C.inkDim }}>{sub}</span>
          </span>
          {!open && !phone && g?.motif && part.state !== 'done' && (
            <span aria-hidden="true" style={{ position: 'relative', flex: 'none' }}>
              <LegendsArt kind="bosses" motif={g.motif} height={44} width={44} round={0} locked={g.status === 'locked'} />
              {g.status === 'locked' && <LockBadge size={22} style={{ position: 'absolute', right: -6, bottom: -4 }} />}
            </span>
          )}
          <span aria-hidden="true" style={{ color: C.inkFaint, display: 'inline-flex', transform: open ? 'rotate(90deg)' : 'none', transition: 'transform .15s' }}><Icon name="chevron" size={16} /></span>
        </button>
      </h3>
      {open && (
        <div style={{ padding: phone ? '4px 12px 16px' : '6px 20px 20px' }}>
          {part.lessons.map((l, i) => {
            const mini = (part.minis || []).find((mm) => mm.after === l.node.id)
            return (
              <div key={l.node.id} style={{ display: 'contents' }}>
                <LessonNode t={t} area={area} l={l} nm={names[i]} topicStart={starts[i]} acc={acc} phone={phone} cheat={cheat} onOpen={onOpen} cur={l.node.id === curId}
                  x={Math.round(swing + Math.sin(i * 0.9) * swing)} />
                {mini && <MiniRow t={t} area={area} mini={mini} acc={acc} phone={phone} cheat={cheat} onOpen={onOpen} x={Math.round(swing + Math.sin((i + 0.5) * 0.9) * swing)} />}
              </div>
            )
          })}
          <GuardianRow t={t} area={area} part={part} acc={acc} phone={phone} cheat={cheat} onOpen={onOpen} x={Math.round(swing + Math.sin(part.lessons.length * 0.9) * swing)} />
        </div>
      )}
    </div>
  )
}

function RailRow({ icon, title, desc, onClick, expanded, data, disabled }) {
  return (
    <button type="button" onClick={onClick} aria-expanded={expanded} aria-disabled={disabled ? 'true' : undefined} aria-label={disabled ? `${title}. ${desc}` : undefined} data-rail={data} className="card-head"
      style={{ display: 'flex', gap: 12, alignItems: 'center', width: '100%', padding: '13px 16px', background: 'transparent', border: 'none', borderTop: `1px solid ${C.border}`, cursor: disabled ? 'default' : 'pointer', textAlign: 'left', font: 'inherit', color: C.ink, opacity: disabled ? 0.7 : 1 }}>
      <span aria-hidden="true" style={{ width: 36, height: 36, borderRadius: 11, background: C.surfaceAlt, color: C.inkDim, display: 'grid', placeItems: 'center', flex: 'none' }}><Icon name={icon} size={18} /></span>
      <span style={{ minWidth: 0, flex: 1 }}><b style={{ display: 'block', fontSize: 14 }}>{title}</b><span style={{ fontSize: 12.5, color: C.inkDim, lineHeight: 1.35 }}>{desc}</span></span>
      <span aria-hidden="true" style={{ color: C.inkFaint, display: 'inline-flex', transform: expanded ? 'rotate(90deg)' : 'none' }}><Icon name={disabled ? 'lock' : 'chevron'} size={15} /></span>
    </button>
  )
}

// The island's acronym sets, by importance, and its drills (opened from the rail).
function AcronymSets({ t, area, acc, cheat, onOpen }) {
  const track = (area.nodes || []).filter(isAcronymTrack)
  const sets = track.filter((n) => n.kind === 'learn')
  const drills = track.filter((n) => n.kind === 'practice')
  const tiers = ACRONYM_TIERS.map((tier) => ({ tier, sets: sets.filter((n) => n.tier === tier) })).filter((g) => g.sets.length)
  const groups = tiers.length ? tiers : [{ tier: '', sets }]
  return (
    <div data-acronyms="" style={{ padding: '4px 16px 16px', display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {drills.map((d) => <span key={d.id} data-step={d.id}><button type="button" className="btn-press" onClick={() => onOpen(area, d)} style={fightBtn(acc)}>{d.id.endsWith('acr-drill-all') ? t('lg_acronymsDrillAll', { q: d.count || CAREER.acronymDrill }) : d.tier === 'must' ? t('lg_acronymsDrillCore', { q: d.count || CAREER.acronymDrill }) : t('lgc_acronymDrill', { q: d.count || CAREER.acronymDrill })}</button></span>)}
      </div>
      {groups.map((g) => (
        <div key={g.tier || 'all'} style={{ display: 'grid', gap: 6 }}>
          {g.tier && <div style={eyebrow}>{t(`lg_acrTier_${g.tier}`)} · {t('lgc_nOfM', { i: g.sets.filter((n) => n.status === 'done').length, n: g.sets.length })}</div>}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {g.sets.map((n, i) => (
              <span key={n.id} data-step={n.id}>
                <button type="button" onClick={() => (n.status !== 'locked' || cheat) && onOpen(area, n)} style={{ font: `800 12.5px ${FONT.body}`, display: 'inline-flex', gap: 4, alignItems: 'center', padding: '5px 10px', borderRadius: RADIUS.pill, cursor: 'pointer', color: n.status === 'done' ? C.success : C.ink, background: n.status === 'done' ? tint(C.success, 12) : C.surface, border: `1px solid ${n.status === 'done' ? `color-mix(in srgb, ${C.success} 45%, transparent)` : C.borderStrong}` }}>
                  {n.status === 'done' && <Icon name="check" size={12} stroke={3} />}{n.title || `${i + 1}`}
                </button>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// `focus`, `onFocusDone`, `onBack`, `onOpen(area, node)`, `onLegendary`.
export default function IslandScreen({ ctx, map, area, cheat: cheatOn, error = '', busy = '', onOpen, onLegendary, onUpNext, onBack, focus = null, onFocusDone }) {
  const { t } = ctx
  const [tools, toggleTools] = useTestTools()
  const cheat = cheatOn && tools ? cheatOn : null // the ⚡ buttons only while the Test tools pill is open
  const rootRef = useRef(null)
  const headRef = useRef(null)
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return undefined
    const fit = () => setWidth(el.clientWidth || 0)
    fit()
    if (typeof ResizeObserver !== 'function') return undefined
    const ro = new ResizeObserver(fit); ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const phone = width > 0 && width < PHONE_BELOW
  const wide = width >= 860
  const mine = focus?.on === 'island' && focus.island === area.id ? focus : null
  const current = islandCurrent(area)
  const parts = islandParts(area, current)
  const curPart = parts.find((p) => p.state === 'current')?.id || parts.find((p) => p.state !== 'done')?.id || null
  const [openId, setOpenId] = useState(() => {
    const step = mine?.mode === 'show' ? (area.nodes || []).find((n) => n.id === mine.step) : null
    return step?.region || step?.section || curPart
  })
  const [rail, setRail] = useState(() => (mine?.mode === 'acronyms' ? 'acronyms' : '')) // acronyms | about (the home's Acronyms tile opens them)
  const anchor = useRef(null)
  const toggle = (id, el) => { anchor.current = el ? { el, top: el.getBoundingClientRect().top } : null; setOpenId((o) => (o === id ? null : id)) }
  useLayoutEffect(() => {
    const a = anchor.current; anchor.current = null
    const box = scrollBoxOf(rootRef.current)
    if (a && box && a.el.isConnected) box.scrollTop += (a.el.getBoundingClientRect().top - a.top) / zoomOf(ctx)
  }, [openId]) // eslint-disable-line react-hooks/exhaustive-deps
  const placed = useRef(false)
  useLayoutEffect(() => {
    const root = rootRef.current
    const box = scrollBoxOf(root)
    if (!root || !width) return
    const top = () => { if (box) box.scrollTop = 0; headRef.current?.focus({ preventScroll: true }) }
    if (mine) {
      if (mine.mode === 'top') top()
      else if (mine.mode === 'acronyms') {
        const btn = root.querySelector('[data-rail="acronyms"]')
        if (btn) { centerIn(btn, box, ctx); btn.focus({ preventScroll: true }) } else top()
      }
      else {
        const id = mine.mode === 'show' ? mine.step : returnFocusStep(map, area, mine.step, (s) => !!stepButton(root, s))
        const btn = id ? stepButton(root, id) : null
        if (btn) { centerIn(btn, box, ctx); btn.focus({ preventScroll: true }) } else top()
      }
      onFocusDone?.()
    } else if (!placed.current && box) box.scrollTop = 0
    placed.current = true
  }, [focus, !!width, phone]) // eslint-disable-line react-hooks/exhaustive-deps

  // Esc goes back to the course home, like the Back link (never with a dialog up or while typing).
  const backRef = useRef(onBack)
  backRef.current = onBack
  useEffect(() => {
    const onKey = (e) => {
      if (!escClosesPage(e, { dialogOpen: !!document.querySelector('[data-app-dialog], [data-top-overlay], [role="dialog"]') })) return
      e.preventDefault(); backRef.current?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const acc = accentOf(islandAccent(map, area))
  const topicSrc = careerTopicArt(map, area)
  const no = islandNumber(map, area)
  const islands = map.areas.filter((a) => !isFinalArea(a))
  const p = islandProgress(area, map)
  const boss = p.boss
  const bossLocked = boss?.status === 'locked'
  const weak = (area.nodes || []).find((n) => n.kind === 'weak')
  const acr = acronymFacts([area])
  const brief = area.brief && (area.items || []).find((it) => it.id === area.brief)
  const here = nextOnIsland(map, area.id)
  const headId = `lg-island-${area.id}`.replace(/[^\w-]/g, '_')
  const legendary = () => onLegendary?.(area, { id: `${area.id}-legendary`, kind: 'legendary', title: '', itemIds: (area.items || []).map((x) => x.id) })
  const bossQ = boss?.count || (boss?.stage === 'raid' ? CAREER.raidQuestions : QUIZ_SIZE.boss)

  // The island boss as ONE compact block (the owner, 2026-12-16): its portrait small, its name, guardians beaten, and
  // what opens it said once with one lock (a tall art card showed the lock four times).
  const bossOpens = t('lgc_islandBossOpens', { n: p.guardians, i: p.guardiansBeaten })
  const bossCard = boss && (
    <div data-raid-card="" data-step={boss.id} style={{ ...card, padding: phone ? '12px 14px 14px' : '14px 16px 16px', display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center', minWidth: 0 }}>
        <span aria-hidden="true" style={{ width: 76, height: 76, borderRadius: 18, flex: 'none', overflow: 'hidden', display: 'grid', placeItems: 'end center', background: tint(acc, 16, C.surfaceSunken), border: `2px solid ${bossLocked ? C.borderStrong : p.bossBeaten ? C.success : acc}` }}>
          {boss.motif && <LegendsArt kind={boss.stage === 'raid' ? 'raids' : 'bosses'} motif={boss.motif} height={72} width={72} round={0} locked={bossLocked} />}
        </span>
        <div style={{ minWidth: 0, display: 'grid', gap: 2 }}>
          <div style={eyebrow}>{t('lgc_islandBoss')}</div>
          <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 18, color: C.ink, lineHeight: 1.15, overflowWrap: 'break-word' }}>{bossName(t, area)}{p.bossBeaten && <Icon name="trophy" size={16} color={C.warning} style={{ marginLeft: 6, verticalAlign: '-2px' }} />}</div>
          <div style={{ fontSize: 12.5, color: C.inkDim, lineHeight: 1.35 }}>{p.bossBeaten ? t('lgc_islandBossBeaten') : t('lgc_islandBossDesc', { q: bossQ })}</div>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 6 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 13, color: C.ink }}><span>{t('lgc_guardiansBeaten')}</span><span>{t('lgc_nOfM', { i: p.guardiansBeaten, n: p.guardians })}</span></div>
        <Bar value={p.guardiansBeaten} max={p.guardians} color={acc} label={t('lgc_guardiansBeaten')} />
      </div>
      {bossLocked && (
        <button type="button" aria-disabled="true" aria-label={`${t('lgc_fight')}: ${t('lgc_locked')}. ${bossOpens}`}
          style={{ display: 'flex', gap: 8, alignItems: 'center', width: '100%', textAlign: 'left', font: `800 13px ${FONT.body}`, color: C.ink, background: C.surfaceSunken, border: 'none', borderRadius: 12, padding: '9px 12px', cursor: 'default' }}>
          <Icon name="lock" size={15} /><span>{bossOpens}</span>
        </button>
      )}
      {(!bossLocked || area.status === 'done' || (bossLocked && cheat)) && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {!bossLocked && <button type="button" className="duo-cta btn-press" onClick={() => onOpen(area, boss)} style={{ padding: '10px 20px', fontSize: 14, borderRadius: 12 }}>{p.bossBeaten ? t('lgc_fightAgain') : t('lgc_fight')}</button>}
          {bossLocked && cheat && <CheatButton onClick={() => onOpen(area, boss)}>⚡ {t('lgc_testFight')}</CheatButton>}
          {area.status === 'done' && <span data-step={`${area.id}-legendary`}><button type="button" disabled={!ctx.ai?.hasKey} onClick={legendary} style={fightBtn(C.purple)}>{t('lgc_legendary')}{area.legendary ? ' ✓' : ''}</button></span>}
        </div>
      )}
      {cheat && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {area.status !== 'done' && <CheatButton onClick={() => cheat.completeArea(area.id)}>⚡ {t('lg_cheatCompleteArea')}</CheatButton>}
          {(area.frozen || area.status === 'done') && <CheatButton onClick={() => cheat.resetArea(area.id)}>⚡ {t('lg_cheatResetArea')}</CheatButton>}
        </div>
      )}
    </div>
  )
  const stats = (
    <div style={{ ...card, padding: '16px 18px', display: 'grid', gap: 12 }}>
      {[[t('lgc_lessons'), p.lessonsDone, p.lessons, acc], [t('lgc_cardsLearned'), p.cardsLearned, p.cards, C.success]].map(([k, i, n, c]) => (
        <div key={k} style={{ display: 'grid', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 13.5, color: C.ink }}><span>{k}</span><span>{t('lgc_nOfM', { i, n })}</span></div>
          <Bar value={i} max={n} color={c} label={k} />
        </div>
      ))}
    </div>
  )
  const weakLocked = weak?.status === 'locked'
  const list = (
    <div style={{ ...card, padding: 0, overflow: 'hidden' }}>
      <div style={{ marginTop: -1 }}>
        {acr.sets > 0 && <RailRow icon="list" data="acronyms" title={t('lgc_acronyms')} desc={t('lgc_acronymsIsland', { n: acr.all, c: acr.core, i: acr.setsDone, s: acr.sets })} expanded={rail === 'acronyms'} onClick={() => setRail((r) => (r === 'acronyms' ? '' : 'acronyms'))} />}
        {rail === 'acronyms' && <AcronymSets t={t} area={area} acc={acc} cheat={cheat} onOpen={onOpen} />}
        {weak && (
          <div data-step={weak.id}>
            <RailRow icon="target" data="misses" disabled={weakLocked && !cheat} title={`${t('lgc_practiceMisses')}${area.bonusLife ? ' ' : ''}`} desc={weakLocked ? t('lgc_practiceMissesLocked') : t('lgc_practiceMissesDesc')} onClick={() => { if (!weakLocked || cheat) onOpen(area, weak) }} />
          </div>
        )}
        {brief && <RailRow icon="doc" data="about" title={t('lgc_aboutIsland')} desc={t('lgc_aboutIslandDesc')} expanded={rail === 'about'} onClick={() => setRail((r) => (r === 'about' ? '' : 'about'))} />}
        {rail === 'about' && brief && <div style={{ padding: '0 16px 12px' }}><Briefing t={t} item={brief} colors={{ deep: acc }} label={t('lgc_aboutIsland')} open /></div>}
      </div>
    </div>
  )
  return (
    <section ref={rootRef} data-island-page={area.id} aria-labelledby={headId} style={{ display: 'grid', gap: phone ? 14 : 20, padding: '8px 0 32px', overflowAnchor: 'none' }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <button type="button" data-islands-back="" aria-label={t('lg_islandsBackAria')} onClick={onBack} style={{ font: `800 14px ${FONT.body}`, color: C.inkDim, background: 'none', border: 'none', cursor: 'pointer', display: 'inline-flex', gap: 4, alignItems: 'center', padding: '8px 4px', minHeight: 44 }}>
          <Icon name="chevronLeft" size={16} stroke={2.6} />{t('lgc_allIslands')}
        </button>
        <span style={{ marginLeft: 'auto', display: 'flex', gap: 10, alignItems: 'center', minWidth: 0 }}>
          {!phone && <span style={{ fontSize: 12.5, fontWeight: 800, color: C.inkDim, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{map.career?.title}</span>}
          {cheatOn && <TestToolsPill t={t} open={tools} onToggle={toggleTools} />}
        </span>
      </div>
      {busy && <div style={{ fontSize: 13, fontWeight: 700, color: C.info }}>{busy}</div>}
      {error && <div role="alert" style={{ fontSize: 13, color: C.danger }}>{error}</div>}
      {/* The banner shows the island's own topic picture (the same file as its home card), on the island's tint, with a
          scrim under the text (the old adventure lair art was about no topic). A phone puts the picture in a band on top. */}
      <div data-island-banner="" style={{ position: 'relative', borderRadius: phone ? 18 : 24, overflow: 'hidden', boxShadow: SHADOW.lg, minHeight: phone ? 0 : 190, background: tint(acc, 16) }}>
        {topicSrc && !phone && <img data-island-art="" src={topicSrc} alt="" aria-hidden="true" draggable={false} style={{ position: 'absolute', right: 0, top: 0, height: '100%', width: '48%', objectFit: 'contain', objectPosition: '100% 50%' }} />}
        {topicSrc && phone && <div aria-hidden="true" style={{ height: 112, overflow: 'hidden', display: 'grid', placeItems: 'center' }}><img data-island-art="" src={topicSrc} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'contain' }} /></div>}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6, minHeight: phone ? 0 : 190, padding: phone ? '14px 16px 18px' : '0 30px',
          background: phone ? C.surface : `linear-gradient(90deg, ${C.surface} 0%, ${C.surface} 46%, color-mix(in srgb, ${C.surface} 70%, transparent) 56%, transparent 72%)` }}>
          <div style={{ ...eyebrow, color: acc }}>{t('lgc_islandOfN', { i: no, n: islands.length })}{p.weight ? ` · ${t('lgc_examShare', { p: p.weight })}` : ''}{p.state === 'cleared' ? ` · ${t('lgc_cleared')}` : ''}</div>
          <h1 ref={headRef} id={headId} tabIndex={-1} style={{ margin: 0, fontFamily: FONT.display, fontWeight: 800, fontSize: phone ? 24 : 30, color: C.ink, lineHeight: 1.1, maxWidth: phone ? undefined : '62%', overflowWrap: 'break-word', outline: 'none' }}>{area.title}</h1>
          {area.theme && <div style={{ fontSize: 13.5, color: C.inkDim, lineHeight: 1.45, maxWidth: phone ? undefined : '58%' }}>{area.theme}</div>}
          {here && (
            <div style={{ marginTop: 6 }}>
              <button type="button" className="duo-cta green btn-press" data-up-next-here="" aria-label={`${t('lgc_continue')}: ${careerStepLabel(t, here, { icon: false })}`} onClick={() => (onUpNext ? onUpNext(here) : onOpen(here.area, here.node))} style={{ padding: '10px 20px', fontSize: 14, borderRadius: 12 }}>{t('lgc_continue')}</button>
            </div>
          )}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: wide ? 'minmax(0,1.35fr) minmax(300px,1fr)' : 'minmax(0,1fr)', gap: wide ? 26 : 16, alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 12, minWidth: 0 }}>
          {parts.map((part) => <PartCard key={part.id} t={t} area={area} part={part} acc={acc} phone={phone} cheat={cheat} onOpen={onOpen} curId={here?.area?.id === area.id ? here.node.id : null}
            open={openId === part.id} onToggle={(el) => toggle(part.id, el)} />)}
        </div>
        <aside style={{ display: 'grid', gap: 16, position: wide ? 'sticky' : 'static', top: 12, minWidth: 0 }}>
          {bossCard}{stats}{list}
        </aside>
      </div>
    </section>
  )
}
