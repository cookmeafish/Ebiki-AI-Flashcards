// WHERE A CUSTOM DECK'S ADVENTURE GETS ITS CARDS (docs/plans/2026-12-16-legends-redesign.md, Task 10): the ONE choice,
// shown where the adventure first starts (SourceStart, the onboarding moment) and in its settings (the map's More row
// and Settings > General > Legends: CardSourceSettings), with the same words and tiles everywhere. The rules are pure
// in ./cardSource.js; reading the deck's notes and switching the map live here.
import { useEffect, useRef, useState } from 'react'
import { C, FONT, RADIUS } from '../../config/tokens'
import { poseFile } from '../../config/shrimp'
import { srs } from '../../cards'
import { ChunkyButton, EbiSays, depthBorder } from '../ui'
import { Icon } from './icons'
import NeedKey from './NeedKey'
import { createMap, ITEMS } from './map'
import { updateMap, switchMapKind, useParkedMaps } from './store'
import {
  cardSourceOf, deckSourceReady, buildDeckMap, shapeGen, GEN_OPTIONS, DECK_AHEAD, DECK_MIN_NOTES,
} from './cardSource'

// ── Reading the deck ─────────────────────────────────────────────────────────────────────────────────────────
// How many notes the deck holds: { count } (null = could not read), re-read on `recheck` and when Anki comes up.
export function useDeckCount(ctx) {
  const deck = ctx?.subject?.modeDeck || ''
  const [state, setState] = useState({ loading: true, count: null })
  const [tick, setTick] = useState(0)
  const up = ctx?.ankiConnected
  useEffect(() => {
    let alive = true
    if (!deck) { setState({ loading: false, count: null, noDeck: true }); return undefined }
    setState((s) => ({ ...s, loading: true }))
    Promise.resolve(ctx.cards?.deckSize ? ctx.cards.deckSize(deck) : null)
      .then((n) => { if (alive) setState({ loading: false, count: n }) })
      .catch(() => { if (alive) setState({ loading: false, count: null }) })
    return () => { alive = false }
  }, [deck, tick, up]) // eslint-disable-line react-hooks/exhaustive-deps
  return { ...state, recheck: () => setTick((n) => n + 1) }
}

// The deck's notes as { noteId, front, back, tags }, oldest first, leaving out `skip` (ids already on the map or
// skipped before) and reading at most `max` of the rest. Throws when the card store can't be read.
const READ_MAX = DECK_AHEAD * ITEMS.max * 2
export async function readDeckNotes(ctx, deck, { skip = [], max = READ_MAX } = {}) {
  const ids = await srs.findNotes({ deck })
  const leave = new Set(skip.map(String))
  const todo = (ids || []).filter((id) => !leave.has(String(id))).sort((a, b) => Number(a) - Number(b)).slice(0, max)
  const out = []
  for (let i = 0; i < todo.length; i += 200) {
    for (const n of (await srs.notesInfo(todo.slice(i, i + 200))) || []) {
      if (!n || n.noteId == null) continue
      const { front, back } = ctx.cards.noteText(n)
      out.push({ noteId: n.noteId, front, back, tags: Array.isArray(n.tags) ? n.tags : [] })
    }
  }
  return out
}
// The titles a deck area gets, in the learner's language ("Cards 1 to 24", "Herbs 2").
export const deckNames = (t) => ({ range: (a, b) => t('lg_deckRange', { a, b }), part: (title, n) => t('lg_deckPart', { title, n }) })

// A new map from the deck's cards → { map } or { error: text }. No AI call.
export async function makeDeckMap(ctx, start) {
  const { t, subject } = ctx
  const deck = subject.modeDeck
  if (!deck) return { error: t('lg_srcNoDeck') }
  let notes
  try { notes = await readDeckNotes(ctx, deck) } catch { return { error: t('lg_srcReadFailed') } }
  const ready = deckSourceReady(notes.length)
  if (!ready.ok) return { error: tooFewText(t, ready) }
  const map = buildDeckMap({ modeId: subject.modeId, subject, start, notes, deck, names: deckNames(t) })
  if (!map.areas.length) return { error: tooFewText(t, { count: notes.length, need: DECK_MIN_NOTES }) }
  return { map }
}
const tooFewText = (t, r) => t(r.count === 1 ? 'lg_srcTooFewOne' : 'lg_srcTooFew', { n: r.count, need: Math.max(1, r.need) })

// ── The tiles ────────────────────────────────────────────────────────────────────────────────────────────────
// A radio tile (Tab reaches the group, arrows move, Enter or Space picks), stacked full width on a phone.
function Tile({ selected, onPick, icon, title, desc, children, tabIndex, onKeyDown, refEl, name }) {
  const edge = selected ? C.info : C.border
  return (
    <div ref={refEl} role="radio" aria-checked={selected} tabIndex={tabIndex} data-source-tile={name} onClick={onPick} onKeyDown={onKeyDown} className="btn-press"
      style={{
        flex: '1 1 260px', minWidth: 0, display: 'grid', gap: 8, alignContent: 'start', padding: '16px clamp(12px, 3.5vw, 18px)', borderRadius: RADIUS.lg, cursor: 'pointer',
        ...depthBorder(edge, { bottomColor: edge }), background: selected ? `color-mix(in srgb, ${C.info} 12%, ${C.surface})` : C.surface, color: C.ink, fontFamily: FONT.body, outlineOffset: 3,
      }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span aria-hidden="true" style={{ flex: 'none', width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center', background: `color-mix(in srgb, ${C.info} 16%, transparent)`, color: C.info }}>
          <Icon name={icon} size={20} />
        </span>
        <span style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 18, lineHeight: 1.2, flex: 1, minWidth: 0 }}>{title}</span>
        <span aria-hidden="true" style={{ flex: 'none', width: 20, height: 20, borderRadius: '50%', border: `2px solid ${selected ? C.info : C.borderStrong}`, display: 'grid', placeItems: 'center' }}>
          {selected && <span style={{ width: 10, height: 10, borderRadius: '50%', background: C.info }} />}
        </span>
      </div>
      <div style={{ fontSize: 14, color: C.inkDim, lineHeight: 1.5 }}>{desc}</div>
      {children}
    </div>
  )
}

const selectStyle = { fontFamily: FONT.body, fontSize: 14, fontWeight: 700, padding: '6px 8px', borderRadius: 6, border: `1px solid ${C.border}`, background: C.surfaceAlt, color: C.ink, maxWidth: '100%' }
// "More options" of Generate (Discover-style: kinds of cards, level, new cards per lesson). Clicks inside never re-pick the tile.
export function GenOptions({ t, gen, onChange, note = '' }) {
  const [open, setOpen] = useState(false)
  const g = shapeGen(gen)
  const row = (label, key, opts) => (
    <label style={{ display: 'grid', gap: 4, fontSize: 13, fontWeight: 800, color: C.ink, minWidth: 0, flex: '1 1 150px' }}>
      {label}
      <select value={String(g[key])} onChange={(e) => onChange({ ...g, [key]: /^\d+$/.test(e.target.value) ? Number(e.target.value) : e.target.value })} style={selectStyle}>
        {opts.map((o) => <option key={o} value={String(o)}>{t(`${key === 'kinds' ? 'lg_genKinds' : key === 'level' ? 'lg_genLevel' : 'lg_genPer'}_${o}`)}</option>)}
      </select>
    </label>
  )
  return (
    <div onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()} style={{ display: 'grid', gap: 8 }}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} style={{ justifySelf: 'start', display: 'flex', alignItems: 'center', gap: 6, background: 'transparent', border: 'none', padding: '4px 0', color: C.info, fontFamily: FONT.body, fontWeight: 800, fontSize: 13.5, cursor: 'pointer' }}>
        <Icon name={open ? 'up' : 'down'} size={16} />{t('lg_srcMore')}
      </button>
      {open && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {row(t('lg_genKinds'), 'kinds', GEN_OPTIONS.kinds)}
          {row(t('lg_genLevel'), 'level', GEN_OPTIONS.level)}
          {row(t('lg_genPer'), 'perLesson', GEN_OPTIONS.perLesson)}
          {note && <div style={{ flex: '1 1 100%', fontSize: 12.5, color: C.inkDim }}>{note}</div>}
        </div>
      )}
    </div>
  )
}

// What the deck tile says under its description: the count, too few, no deck, or unreadable.
function DeckStatus({ ctx, count }) {
  const { t } = ctx
  const line = { fontSize: 13.5, fontWeight: 700, lineHeight: 1.45 }
  const stop = (e) => e.stopPropagation()
  if (count.noDeck) {
    return (
      <div style={{ display: 'grid', gap: 6 }} onClick={stop} onKeyDown={stop}>
        <div style={{ ...line, color: C.warning }}>{t('lg_srcNoDeck')}</div>
        {ctx.cards?.chooseDeck && <ChunkyButton variant="ghost" color={C.info} onClick={() => ctx.cards.chooseDeck()} style={{ justifySelf: 'start', fontSize: 13, padding: '6px 12px' }}>{t('lg_srcChooseDeck')}</ChunkyButton>}
      </div>
    )
  }
  if (count.loading) return <div style={{ ...line, color: C.inkFaint }}>{t('lg_srcCounting')}</div>
  const r = deckSourceReady(count.count)
  if (r.unknown) {
    return (
      <div style={{ display: 'grid', gap: 6 }} onClick={stop} onKeyDown={stop}>
        <div style={{ ...line, color: C.warning }}>{t('lg_srcUnknown')}</div>
        <ChunkyButton variant="ghost" color={C.info} onClick={count.recheck} style={{ justifySelf: 'start', fontSize: 13, padding: '6px 12px' }}>{t('lg_srcRecheck')}</ChunkyButton>
      </div>
    )
  }
  if (!r.ok) return <div data-too-few="" style={{ ...line, color: C.warning }}>{tooFewText(t, r)}</div>
  return <div style={{ ...line, color: C.success }}>{t(r.count === 1 ? 'lg_srcCountOne' : 'lg_srcCount', { n: r.count })}</div>
}

// The two tiles. `value`: 'generate' | 'deck' | null (nothing picked yet). `gen`/`onGen`: Generate's options (null hides them).
export function CardSourceChoice({ ctx, value, onChange, count, gen = null, onGen = null, genNote = '' }) {
  const { t } = ctx
  const refs = { generate: useRef(null), deck: useRef(null) }
  const order = ['generate', 'deck']
  const key = (name) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChange(name); return }
    if (['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) {
      e.preventDefault()
      const next = order[(order.indexOf(name) + 1) % order.length] // two tiles: either arrow moves to the other
      onChange(next); refs[next].current?.focus()
    }
  }
  const tab = (name) => (value ? (value === name ? 0 : -1) : name === 'generate' ? 0 : -1)
  // "In use" only while another tile is picked (beside the selected radio it said the same thing twice).
  return (
    <div role="radiogroup" aria-label={t('lg_srcSetting')} style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
      <Tile name="generate" refEl={refs.generate} selected={value === 'generate'} onPick={() => onChange('generate')} onKeyDown={key('generate')} tabIndex={tab('generate')}
        icon="sparkle" title={t('lg_srcGen')} desc={t('lg_srcGenDesc')}>
        {value === 'generate' && onGen && <GenOptions t={t} gen={gen} onChange={onGen} note={genNote} />}
        {value === 'generate' && !ctx.ai?.hasKey && <div onClick={(e) => e.stopPropagation()}><NeedKey ctx={ctx} textKey="lg_srcGenNeedsKey" /></div>}
      </Tile>
      <Tile name="deck" refEl={refs.deck} selected={value === 'deck'} onPick={() => onChange('deck')} onKeyDown={key('deck')} tabIndex={tab('deck')}
        icon="cards" title={t('lg_srcDeck')} desc={t('lg_srcDeckDesc')}>
        {count && <DeckStatus ctx={ctx} count={count} />}
      </Tile>
    </div>
  )
}

// Can the picked source start now? (Continue / Switch stay off until it can.)
export function sourceReady(ctx, value, count) {
  if (value === 'generate') return !!ctx.ai?.hasKey
  if (value === 'deck') return !count?.loading && deckSourceReady(count?.count).ok
  return false
}

// ── The first start (the onboarding moment) ──────────────────────────────────────────────────────────────────
// Before the questionnaire: nothing picked, Continue off until a source can start. `onGenerate(gen)` goes on to the
// questionnaire; "Only my deck" builds the map here (or brings back a deck map parked earlier) and calls `onBuilt`.
export function SourceStart({ ctx, onBack, onGenerate, onBuilt }) {
  const { t } = ctx
  const [value, setValue] = useState(null)
  const [gen, setGen] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const count = useDeckCount(ctx)
  const parked = useParkedMaps(ctx.subject.modeId)
  const runRef = useRef(false)
  const go = async () => {
    if (runRef.current || !sourceReady(ctx, value, count)) return
    if (value === 'generate') { onGenerate(shapeGen(gen)); return }
    runRef.current = true; setBusy(true); setError('')
    try {
      const modeId = ctx.subject.modeId
      if (parked.deck) { if (!(await switchMapKind(modeId, 'deck'))) { setError(t('lg_errSave')); return } onBuilt(); return }
      const r = await makeDeckMap(ctx, { reason: 'other', selfRating: 1, goal: 'normal', path: 'deck', placement: null })
      if (r.error) { setError(r.error); return }
      if (modeId !== ctx.subject.modeId) return
      const saved = await updateMap(modeId, (m) => (m && m.areas?.length ? m : r.map))
      if (!saved) { setError(t('lg_errSave')); return }
      onBuilt()
    } finally { runRef.current = false; setBusy(false) }
  }
  const ok = sourceReady(ctx, value, count) && !busy
  return (
    <div data-source-start="" style={{ maxWidth: 680, margin: 'clamp(8px, 4vw, 30px) auto', display: 'grid', gap: 'clamp(12px, 3vw, 18px)' }}>
      <EbiSays pose={poseFile('book')} size={64} basis={140}>{t('lg_srcTitle', { deck: ctx.subject.label || ctx.subject.name })}</EbiSays>
      <CardSourceChoice ctx={ctx} value={value} onChange={(v) => { setValue(v); setError('') }} count={count} gen={gen} onGen={setGen} />
      <div style={{ fontSize: 13.5, color: C.inkDim }}>{t('lg_srcLater')}</div>
      {error && <div role="alert" style={{ color: C.danger, fontSize: 13.5, fontWeight: 700 }}>{error}</div>}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
        <ChunkyButton variant="ghost" color={C.inkDim} onClick={onBack}>{t('lg_back')}</ChunkyButton>
        <ChunkyButton color={C.success} disabled={!ok} data-source-continue="" onClick={go}>{busy ? t('lg_srcBuilding') : t('lg_continue')}</ChunkyButton>
      </div>
    </div>
  )
}

// ── In the settings (the map's More row, Settings > General > Legends) ─────────────────────────────────────────
// The source in use, the other one to switch to (its map parked earlier comes back; else a new one: built from the
// deck, or an empty generated map Ebi plans), and Generate's options for the map in use (new areas only).
export function CardSourceSettings({ ctx, map, onSwitched = null }) {
  const { t } = ctx
  const modeId = ctx.subject.modeId
  const current = map ? cardSourceOf(map) : null
  const [value, setValue] = useState(current)
  useEffect(() => { setValue(current) }, [current, modeId])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const count = useDeckCount(ctx)
  const parked = useParkedMaps(modeId)
  const runRef = useRef(false)
  const other = value && value !== current
  const willResume = other && (value === 'deck' ? !!parked.deck : !!parked.adventure)
  const canSwitch = other && !busy && (willResume || sourceReady(ctx, value, count))
  const switchNow = async () => {
    if (runRef.current || !canSwitch) return
    runRef.current = true; setBusy(true); setError('')
    try {
      let fresh = null
      if (!willResume && value === 'deck') {
        const r = await makeDeckMap(ctx, { ...(map?.start || {}), path: 'deck', placement: null })
        if (r.error) { setError(r.error); return }
        fresh = r.map
      }
      if (!willResume && value === 'generate') fresh = createMap({ modeId, subject: ctx.subject, start: { reason: 'other', selfRating: 1, goal: 'normal', ...(map?.start || {}), path: 'new', placement: null }, plan: [] })
      if (modeId !== ctx.subject.modeId) return
      if (!(await switchMapKind(modeId, value === 'deck' ? 'deck' : 'adventure', { fresh }))) { setError(t('lg_errSave')); return }
      onSwitched?.(value)
    } finally { runRef.current = false; setBusy(false) }
  }
  // Generate's options belong to the generated map in use: saved on it at once, for the areas Ebi writes from now on.
  const saveGen = (g) => updateMap(modeId, (m) => (m && cardSourceOf(m) === 'generate' && !m.career ? { ...m, start: { ...(m.start || {}), gen: shapeGen(g) } } : m))
  return (
    <div data-source-settings="" style={{ display: 'grid', gap: 10 }}>
      <CardSourceChoice ctx={ctx} value={value} onChange={(v) => { setValue(v); setError('') }} count={count}
        gen={map?.start?.gen} onGen={current === 'generate' && value === 'generate' ? saveGen : null} genNote={t('lg_genLater')} />
      {other && (
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 13.5, color: C.inkDim, flex: '1 1 240px', minWidth: 0 }}>{t(willResume ? 'lg_srcSwitchBack' : 'lg_srcSwitchNote')}</div>
          <button type="button" className="duo-cta green btn-press" disabled={!canSwitch} data-source-switch="" onClick={switchNow} style={{ padding: '10px 20px', fontSize: 14, borderRadius: 12, textTransform: 'none', letterSpacing: 0, opacity: canSwitch ? 1 : 0.5, cursor: canSwitch ? 'pointer' : 'default' }}>{busy ? t('lg_srcBuilding') : t('lg_srcSwitch')}</button>
        </div>
      )}
      {error && <div role="alert" style={{ color: C.danger, fontSize: 13.5, fontWeight: 700 }}>{error}</div>}
    </div>
  )
}
