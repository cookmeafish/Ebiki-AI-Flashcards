// THE LESSON SCREEN (docs/plans/2026-12-16-legends-redesign.md Task 5; mockup legui/mock/lesson.html): a focused screen
// with ✕, a 4-segment bar (read, then quiz), the place ("Island 1 · Part 2 · Lesson 15") and the title, Ebi's one-line
// intro small beside its bubble, numbered cards that open one at a time and tick "Read" once opened (meaning, an
// example box, key points with capitals), Ask Ebi / Memory hook / Add to my deck with a one-line reason, and a sticky
// footer "2 of 3 read" with Start the quiz, enabled once every card is read (lessonRead.js). Used by every teaching
// step (course lessons, adventure levels, rules, scenes); the course place shows only on a course map.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { C, FONT, RADIUS, SHADOW } from '../../config/tokens'
import { poseFile, shrimpUrl } from '../../config/shrimp'
import { ChunkyButton } from '../ui'
import LearnItPanel from '../kit/LearnItPanel'
import { itemSections } from '../kit/itemSections'
import NeedKey from './NeedKey'
import { Icon } from './icons'
import { addItemsToDeck, liveItems, isAdding, linkExisting } from './deck'
import { learnNeighbours } from './career'
import { islandAccent } from './careerProgress'
import { QUIZ_SIZE } from './prompt'
import { peekMap } from './store'
import { useWidth } from './CourseHome'
import { lessonRead, lessonKey, markRead, readSetFor, capFirst, lessonPlace, nodeLessonName, cardTitle, pointsLayout, footHint, plainCategory } from './lessonRead'
import { escClosesPage } from './courseNav'
import { useFocusHold } from '../registry'

const PHONE_BELOW = 560
const tint = (color, pct, base = C.surface) => `color-mix(in srgb, ${color} ${pct}%, ${base})`
const cardBox = { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, boxShadow: SHADOW.card }
const lab = { fontSize: 12, fontWeight: 800, color: C.inkFaint }
const tool = { display: 'inline-flex', alignItems: 'center', gap: 7, minHeight: 40, padding: '7px 14px', borderRadius: 12, border: `1px solid ${C.borderStrong}`, background: C.surface, color: C.ink, font: `800 13.5px ${FONT.body}`, cursor: 'pointer' }
const toolPhone = { ...tool, gap: 6, padding: '6px 11px', font: `800 12.5px ${FONT.body}` }
const toolFor = (phone) => (phone ? toolPhone : tool)

// Items already cards in the mode's deck show "In your deck" without a click (deck.js linkExisting): once per list and
// deck, in the background; the caller re-renders when something was linked.
export function useLinkExisting(ctx, modeId, areaId, itemIds) {
  const [, force] = useState(0)
  const deck = ctx?.subject?.modeDeck
  const key = `${modeId}|${areaId}|${deck}|${ctx?.ankiConnected}|${(itemIds || []).join(',')}`
  useEffect(() => {
    if (!ctx || !deck || ctx.ankiConnected === false) return undefined
    let live = true
    linkExisting(ctx, modeId, areaId, liveItems(modeId, areaId, itemIds)).then((n) => { if (live && n) force((x) => x + 1) })
    return () => { live = false }
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps
}

// Why adding is not possible right now (finding 3: a disabled button with no reason), or '' when it is.
const addBlocked = (ctx) => (ctx.ankiConnected === false ? ctx.t('lg_noAnki') : !ctx.subject?.modeDeck ? ctx.t('lgc_addNeedsDeck') : '')

// One card's "Add to my deck", the reason line under it (what adding does, or why it can't now).
// A hook (its state lives in the card): → { button, note, warn }.
function useAddMine({ ctx, modeId, areaId, it, onAdded, phone }) {
  const { t } = ctx
  const tool = toolFor(phone)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')
  const blocked = addBlocked(ctx)
  if (it.cardNoteId) return { button: <span data-in-deck="" style={{ ...tool, cursor: 'default', borderColor: 'transparent', color: C.success, marginLeft: phone ? 0 : 'auto' }}><Icon name="check" size={16} stroke={3} />{t('lg_inDeck')}</span>, note: '' }
  const add = async () => {
    if (busy || blocked || isAdding(modeId, it.id)) return
    setBusy(true); setNote('')
    const r = await addItemsToDeck(ctx, modeId, areaId, [it])
    setBusy(false)
    if (!r.added && (r.failed || r.message)) setNote(r.message || t('lg_addFailed'))
    onAdded?.()
  }
  return {
    button: (
      <button type="button" onClick={add} disabled={busy || !!blocked} aria-describedby={`add-why-${it.id}`}
        style={{ ...tool, marginLeft: phone ? 0 : 'auto', color: C.success, borderColor: `color-mix(in srgb, ${C.success} 45%, transparent)`, opacity: busy || blocked ? 0.5 : 1, cursor: busy || blocked ? 'default' : 'pointer' }}>
        <Icon name="plus" size={16} stroke={2.6} />{busy ? t('lg_adding') : t('lgc_addToMyDeck')}
      </button>
    ),
    note: note || (blocked ? '' : t('lgc_addReason')),
    warn: !!note,
  }
}

// One numbered card: the header row toggles it; opened, its sections, its hooks and the three tools.
function LessonCard({ ctx, modeId, area, it, n, open, read, acc, phone, onToggle, onNext, last, heading }) {
  const { t } = ctx
  const [learnOpen, setLearnOpen] = useState(false)
  const [hooks, setHooks] = useState(() => { try { return ctx.learn?.savedHooks?.(it.cardNoteId || null, it.front) || [] } catch { return [] } })
  const [hookBusy, setHookBusy] = useState(false)
  const [, force] = useState(0)
  const alive = useRef(true)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])
  const canHook = !!ctx.learn?.makeHook
  const makeHook = async () => {
    if (hookBusy || !canHook || !ctx.ai?.hasKey) return
    setHookBusy(true)
    try { const h = await ctx.learn.makeHook(it.front, it.back || '', hooks, 'auto', it.cardNoteId || null); if (alive.current && h) setHooks((l) => (l.includes(h) ? l : [...l, h])) } catch { /* fail soft */ } finally { if (alive.current) setHookBusy(false) }
  }
  const sections = itemSections(it.back)
  const add = useAddMine({ ctx, modeId, areaId: area.id, it, onAdded: () => force((x) => x + 1), phone })
  const tool = toolFor(phone)
  const done = read && !open
  const state = open ? t('lgc_reading') : read ? t('lgc_read') : t('lgc_tapToOpen')
  const icon = { meaning: 'book', example: 'bulb', points: 'star', category: 'list', grammar: 'list', similar: 'cards', sound: 'chat' }
  const hookLabel = hookBusy ? t('lg_hookMaking') : hooks.length ? t('lg_hookAnother') : t('lg_hookMake')
  const noKey = !ctx.ai?.hasKey
  return (
    <div data-lesson-card={read ? 'read' : 'unread'} style={{ ...cardBox, padding: 0, overflow: 'hidden' }}>
      <h2 style={{ margin: 0, font: 'inherit' }}>
        <button type="button" className="card-head" aria-expanded={open} onClick={onToggle}
          style={{ display: 'flex', gap: phone ? 10 : 14, alignItems: 'center', width: '100%', minHeight: 56, padding: phone ? '12px 14px' : '16px 20px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', font: 'inherit', color: C.ink }}>
          <span aria-hidden="true" style={{ width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', fontWeight: 900, flex: 'none', ...(done ? { background: acc, color: C.surface } : { background: C.surfaceAlt, color: C.inkDim }) }}>
            {done ? <Icon name="check" size={16} stroke={3} /> : n}
          </span>
          {/* On a phone the state sits under the title: beside it, the title wrapped to three lines. */}
          <span style={{ flex: 1, minWidth: 0, display: 'grid', gap: 1 }}>
            <b style={{ fontFamily: FONT.display, fontSize: phone ? 16 : 17.5, lineHeight: 1.25, overflowWrap: 'break-word' }}>{heading || it.front}</b>
            {phone && <span style={{ fontSize: 11.5, fontWeight: 800, color: done ? C.success : C.inkDim }}>{state}</span>}
          </span>
          {!phone && <span style={{ fontSize: 12.5, fontWeight: 800, color: done ? C.success : C.inkDim, whiteSpace: 'nowrap' }}>{state}</span>}
          <Icon name={open ? 'up' : 'down'} size={16} color={C.inkFaint} />
        </button>
      </h2>
      {open && (
        <div style={{ padding: phone ? '0 14px 16px' : '2px 20px 18px 68px', display: 'grid', gap: 12, fontSize: 14.5, maxWidth: phone ? undefined : 'calc(66ch + 88px)', boxSizing: 'border-box' }}>
          {it.kind === 'rule' && <div style={{ ...lab, color: C.purple }}>{t('lg_itemRule')}</div>}
          {it.kind === 'skill' && <div style={{ ...lab, color: C.info }}>{t('lg_itemSkill')}</div>}
          {sections.map((sec, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '22px 1fr', gap: 10, alignItems: 'start', fontSize: 14.5, lineHeight: 1.5, color: C.ink }}>
              <span style={{ color: C.inkFaint, marginTop: 2 }}>{icon[sec.role] ? <Icon name={icon[sec.role]} size={18} /> : null}</span>
              {sec.role === 'example' ? (
                <div style={{ background: tint(acc, 10, C.surfaceSunken), borderRadius: 12, padding: '10px 14px', minWidth: 0 }}>
                  <div style={lab}>{sec.label}</div><div style={{ whiteSpace: 'pre-wrap' }}>{sec.text}</div>
                </div>
              ) : sec.role === 'points' ? (
                <div style={{ minWidth: 0 }}>
                  <div style={lab}>{sec.label}</div>
                  {/* Short phrases read as tags (a bare "Deterrent" bullet looked broken); sentences as a list. */}
                  {pointsLayout(sec.points) === 'chips'
                    ? <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>{sec.points.map((p, k) => <span key={k} style={{ fontSize: 13.5, fontWeight: 700, padding: '3px 10px', borderRadius: 10, background: tint(acc, 10, C.surfaceSunken), border: `1px solid color-mix(in srgb, ${acc} 28%, transparent)` }}>{capFirst(p)}</span>)}</div>
                    : <ul style={{ margin: '4px 0 0', paddingLeft: 18, display: 'grid', gap: 3 }}>{sec.points.map((p, k) => <li key={k}>{capFirst(p)}</li>)}</ul>}
                </div>
              ) : sec.role === 'category' ? (
                <div style={{ minWidth: 0 }}>
                  <div style={lab}>{t('lgc_cardTopic')}</div>
                  <div style={{ color: C.inkDim }}>{plainCategory(sec.text)}</div>
                </div>
              ) : (
                <div style={{ minWidth: 0 }}>
                  {sec.label && <div style={lab}>{sec.label}</div>}
                  <div style={{ whiteSpace: 'pre-wrap' }}>{sec.text}</div>
                </div>
              )}
            </div>
          ))}
          {hooks.map((h, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '22px 1fr', gap: 10, fontSize: 14, lineHeight: 1.5, color: C.ink }}>
              <span style={{ color: C.purple, marginTop: 2 }}><Icon name="brain" size={18} /></span>
              <div style={{ background: tint(C.purple, 9), border: `1px solid color-mix(in srgb, ${C.purple} 30%, transparent)`, borderRadius: 12, padding: '8px 12px', whiteSpace: 'pre-wrap' }}>{h.replace(/\*\*/g, '')}</div>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 4, alignItems: 'center' }}>
            <button type="button" onClick={() => setLearnOpen(true)} aria-label={`${t('lgc_askEbi')}: ${it.front}`} style={tool}><Icon name="chat" size={16} />{t('lgc_askEbi')}</button>
            {canHook && (
              <button type="button" onClick={makeHook} disabled={hookBusy || noKey} aria-label={`${hookLabel}: ${it.front}`} className={noKey ? 'tip' : undefined} data-tip={noKey ? t('lg_needKey') : undefined}
                style={{ ...tool, opacity: hookBusy || noKey ? 0.5 : 1, cursor: hookBusy || noKey ? 'default' : 'pointer' }}><Icon name="brain" size={16} />{hookLabel}</button>
            )}
            {add.button}
          </div>
          {add.note && <div id={`add-why-${it.id}`} style={{ fontSize: 12.5, fontWeight: 700, color: add.warn ? C.warning : C.inkDim }}>{add.note}</div>}
          {!last && (
            <button type="button" onClick={onNext} style={{ ...tool, justifySelf: 'end', color: acc, borderColor: `color-mix(in srgb, ${acc} 50%, transparent)` }}>{t('lgc_nextCard')}<Icon name="chevron" size={16} /></button>
          )}
        </div>
      )}
      {learnOpen && <LearnItPanel ctx={ctx} item={{ front: it.front, back: it.back, noteId: it.cardNoteId || null, related: learnNeighbours(area, it) }} onClose={() => setLearnOpen(false)} />}
    </div>
  )
}

// "Add all N to my deck" for the lesson (owner decision 2: one tap per card or per lesson).
function AddLesson({ ctx, modeId, area, items, onAdded }) {
  const { t } = ctx
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')
  const todo = items.filter((it) => !it.cardNoteId)
  if (todo.length < 2) return null
  const blocked = addBlocked(ctx)
  const add = async () => {
    if (busy || blocked) return
    setBusy(true); setNote('')
    const r = await addItemsToDeck(ctx, modeId, area.id, todo)
    setBusy(false)
    setNote(r.added ? t('lg_added', { n: r.added, deck: ctx.subject.modeDeck }) : r.failed || r.message ? r.message || t('lg_addFailed') : '')
    onAdded?.()
  }
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <button type="button" onClick={add} disabled={busy || !!blocked} style={{ ...tool, color: C.success, borderColor: `color-mix(in srgb, ${C.success} 45%, transparent)`, opacity: busy || blocked ? 0.5 : 1, cursor: busy || blocked ? 'default' : 'pointer' }}>
        <Icon name="plus" size={16} stroke={2.6} />{busy ? t('lg_adding') : t('lgc_addAllLesson', { n: todo.length })}
      </button>
      {note && <span style={{ fontSize: 12.5, fontWeight: 700, color: C.inkDim }}>{note}</span>}
    </div>
  )
}

// The lesson's frame: close, the Learn · Quiz progress, where it is and its name. Shared with the quiz's error page
// (NodeRun), so a failed quiz keeps the learner in the same frame instead of a bare message.
export function LessonHead({ t, area, node, place, acc, phone, bar, barText, onQuit }) {
  const name = nodeLessonName(area, node)
  return (<>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        <button type="button" onClick={onQuit} aria-label={t('lgc_closeLesson')} className="btn-press" style={{ width: 44, height: 44, borderRadius: 12, display: 'grid', placeItems: 'center', background: C.surfaceAlt, color: C.inkDim, border: 'none', cursor: 'pointer', flex: 'none' }}><Icon name="x" size={18} stroke={2.6} /></button>
        <div role="progressbar" aria-label={t('lgc_learnQuiz')} aria-valuemin={0} aria-valuemax={4} aria-valuenow={bar} aria-valuetext={barText} style={{ flex: 1, display: 'flex', gap: 6 }}>
          {[0, 1, 2, 3].map((i) => <i key={i} style={{ flex: 1, height: 10, borderRadius: 99, background: i < bar ? acc : `color-mix(in srgb, ${C.ink} 12%, transparent)` }} />)}
        </div>
        {!phone && <span style={{ fontSize: 12.5, fontWeight: 800, color: C.inkDim, whiteSpace: 'nowrap' }}>{t('lgc_learnQuiz')}</span>}
      </div>
      <div>
        {place && <div style={{ fontSize: 12.5, fontWeight: 800, color: acc === C.teal ? C.teal : C.inkDim }}>{t('lgc_lessonEyebrow', { i: place.island, p: place.part, n: place.lesson })}</div>}
        {!place && area.title && <div style={{ fontSize: 12.5, fontWeight: 800, color: C.inkDim }}>{area.title}</div>}
        <h1 style={{ margin: 0, fontFamily: FONT.display, fontWeight: 800, fontSize: phone ? 23 : 30, lineHeight: 1.15, color: C.ink, overflowWrap: 'break-word' }}>{name.name || t('lg_kind_learn')}</h1>
      </div>
  </>)
}

// A lesson page that is not the reading (the quiz could not be made): the same frame, its own body.
export function LessonFrame({ ctx, modeId, area, node, items, onQuit, children }) {
  const { t } = ctx
  const rootRef = useRef(null)
  const width = useWidth(rootRef)
  const phone = width > 0 && width < PHONE_BELOW
  const map = peekMap(modeId)
  const acc = map?.career ? (C[islandAccent(map, area)] || C.teal) : C.teal
  const r = lessonRead(items.map((it) => it.id), readSetFor(lessonKey(modeId, area.id, node.id)), { done: node.status === 'done' })
  return (
    <div ref={rootRef} data-lesson-frame="" style={{ maxWidth: 980, margin: '0 auto', display: 'grid', gap: phone ? 14 : 18 }}>
      <LessonHead t={t} area={area} node={node} place={lessonPlace(map, area, node.id)} acc={acc} phone={phone} bar={r.bar} barText={t('lgc_readCount', { i: r.read, n: r.total })} onQuit={onQuit} />
      {children}
    </div>
  )
}

export default function LessonScreen({ ctx, modeId, area, node, items, onStart, onQuit }) {
  const { t, ai } = ctx
  const rootRef = useRef(null)
  const width = useWidth(rootRef)
  const phone = width > 0 && width < PHONE_BELOW
  const ids = items.map((it) => it.id)
  useLinkExisting(ctx, modeId, area.id, ids)
  // The footer pins at the scroll box's very bottom: a sticky bar rests above the box's bottom padding, and the cards
  // scrolling past showed through that band.
  const [padB, setPadB] = useState(0)
  useLayoutEffect(() => {
    let p = rootRef.current?.parentElement
    while (p && !/(auto|scroll)/.test(getComputedStyle(p).overflowY)) p = p.parentElement
    if (p) setPadB(parseFloat(getComputedStyle(p).paddingBottom) || 0)
  }, [])
  const [, force] = useState(0)
  const live = liveItems(modeId, area.id, ids)
  const key = lessonKey(modeId, area.id, node.id)
  const [readSet, setReadSet] = useState(() => {
    const s = readSetFor(key)
    if (ids[0] && !s.has(ids[0])) { markRead(key, ids[0]); s.add(ids[0]) }
    return s
  })
  // The first card starts open (and so read); afterwards one at a time.
  const [openId, setOpenId] = useState(() => (node.status === 'done' ? null : ids[0] || null))
  const openCard = (id) => {
    if (openId === id) { setOpenId(null); return }
    setOpenId(id)
    markRead(key, id)
    setReadSet(readSetFor(key))
  }
  const r = lessonRead(ids, readSet, { done: node.status === 'done' })
  const map = peekMap(modeId)
  const place = lessonPlace(map, area, node.id)
  const acc = map?.career ? (C[islandAccent(map, area)] || C.teal) : C.teal
  const q = QUIZ_SIZE[node.kind] || QUIZ_SIZE.learn
  const intro = node.kind === 'rule' ? t('lg_teachRule') : live.length === 1 ? t('lgc_lessonIntroOne', { q }) : t('lgc_lessonIntro', { n: live.length, q })
  const canStart = r.allRead && ai.hasKey
  const blocked = addBlocked(ctx)
  const name = nodeLessonName(area, node)
  const fronts = live.map((it) => it.front)
  // Nothing pops up over a lesson being read (the streak celebration waited for the quiz to end; adding a card fired it).
  useFocusHold(true)
  // Esc closes the lesson like its ✕ (never with Ask Ebi or a dialog open, never while typing).
  const quitRef = useRef(onQuit)
  quitRef.current = onQuit
  useEffect(() => {
    const onKey = (e) => {
      if (!escClosesPage(e, { dialogOpen: !!document.querySelector('[data-app-dialog], [data-top-overlay], [role="dialog"]') })) return
      e.preventDefault(); quitRef.current?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <div ref={rootRef} data-lesson-screen="" style={{ maxWidth: 980, margin: '0 auto', display: 'grid', gap: phone ? 14 : 18 }}>
      <LessonHead t={t} area={area} node={node} place={place} acc={acc} phone={phone} bar={r.bar} barText={t('lgc_readCount', { i: r.read, n: r.total })} onQuit={onQuit} />
      <div style={{ display: 'flex', gap: phone ? 10 : 18, alignItems: phone ? 'flex-end' : 'center' }}>
        <img src={shrimpUrl(poseFile(node.kind === 'rule' ? 'science' : 'book'))} alt="" width={phone ? 44 : 64} style={{ flex: 'none', height: 'auto' }} />
        <div style={{ ...cardBox, borderRadius: 18, padding: phone ? '10px 14px' : '14px 18px', fontWeight: 700, fontSize: phone ? 13.5 : 15, color: C.ink, minWidth: 0 }}>{intro}</div>
      </div>
      {/* Why cards can't be added right now, said ONCE for the lesson (each card used to repeat it). */}
      {blocked && live.some((it) => !it.cardNoteId) && <div data-add-blocked="" style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, fontWeight: 700, color: C.warning }}><Icon name="info" size={16} />{blocked}</div>}
      <div style={{ display: 'grid', gap: 14 }}>
        {live.map((it, i) => (
          <LessonCard key={it.id} ctx={ctx} modeId={modeId} area={area} it={it} n={i + 1} phone={phone} acc={acc} heading={cardTitle(it.front, fronts, name.topic)}
            open={openId === it.id} read={r.allRead || readSet.has(it.id)} last={i === live.length - 1}
            onToggle={() => openCard(it.id)} onNext={() => openCard(live[i + 1].id)} />
        ))}
      </div>
      <AddLesson ctx={ctx} modeId={modeId} area={area} items={live} onAdded={() => force((x) => x + 1)} />
      <div data-lesson-foot="" style={{ position: 'sticky', bottom: -padB, zIndex: 2, marginInline: phone ? -12 : -20,padding: phone ? '10px 12px' : '16px 20px', background: C.surface, borderTop: `1px solid ${C.border}`, borderRadius: '16px 16px 0 0', boxShadow: SHADOW.card, display: 'grid', gap: 8 }}>
        {!ai.hasKey && <NeedKey ctx={ctx} textKey="lg_quizNeedsKey" />}
        <div style={{ display: 'flex', gap: phone ? 10 : 14, alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 0 }} aria-live="polite">
            <b style={{ fontSize: phone ? 13.5 : 14.5, color: C.ink }}>{t('lgc_readCount', { i: r.read, n: r.total })}</b>
            {/* A phone keeps the footer to one line (with the bottom bar it took a quarter of the screen); the no-key line stays. */}
            {(!phone || !ai.hasKey) && <div style={{ fontSize: phone ? 11.5 : 12.5, fontWeight: 700, color: C.inkDim, lineHeight: 1.3 }}>{t(footHint(r, ai.hasKey))}</div>}
          </div>
          <ChunkyButton onClick={onStart} color={C.success} disabled={!canStart} data-toast-avoid="" data-start-quiz=""
            style={{ flex: 'none', ...(phone ? { padding: '10px 12px', fontSize: 12.5, letterSpacing: '.02em' } : {}) }}>{t('lgc_startQuiz')}</ChunkyButton>
        </div>
      </div>
    </div>
  )
}
