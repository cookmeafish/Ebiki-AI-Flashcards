// "Question style" in How this deck teaches (design docs/plans/2026-12-15-deck-styles-design.md section 4): a tile per
// style with one example question, the custom style when the deck has one, "Let Ebi choose", "Let Ebi design one",
// the multiple-choice-only form of the picked style, and who picked it. Reads the deck only through utils/teachStyle.js.
import { useState, useEffect, useRef } from 'react'
import { S } from '../styles/theme'
import { C, RADIUS } from '../config/tokens'
import { deckStyleInfo, styleSourceKind, teachStylePatch, SUBJECT_STYLES } from '../utils/teachStyle'

const BUILT_IN = SUBJECT_STYLES.filter((s) => s !== 'custom')

export default function DeckStylePicker({ t, mode, onPatch, onRedo, hasKey }) {
  const [busy, setBusy] = useState('')
  const [note, setNote] = useState('')
  const alive = useRef(true)
  const running = useRef(null) // the deck id a "Let Ebi…" request runs for (one at a time, whichever deck is shown)
  const modeIdRef = useRef(mode?.id)
  modeIdRef.current = mode?.id
  const tilesRef = useRef(null)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])
  // A different deck: the old note goes; a request still running shows busy only on its own deck.
  useEffect(() => { setNote(''); setBusy(running.current != null && running.current === mode?.id ? busy : '') }, [mode?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!mode) return null
  const info = deckStyleInfo(mode)
  const box = { marginTop: 12, paddingTop: 10, borderTop: `1px solid ${C.border}` }
  const head = <div style={{ fontSize: 13, fontWeight: 700, color: C.ink }}>{t('ts_title')}</div>
  if (info.id === 'language') {
    return (
      <div style={box} data-deck-style="language">
        {head}
        <div style={{ fontSize: 12, color: C.inkDim, marginTop: 4, lineHeight: 1.45 }}>{t('ts_languageOnly')}</div>
      </div>
    )
  }
  const source = styleSourceKind(mode)
  const by = { ai: t('ts_byAi'), user: t('ts_byUser'), course: t('ts_byCourse'), auto: t('ts_byAuto') }[source]
  const tiles = info.custom ? [...BUILT_IN, 'custom'] : BUILT_IN
  const pick = (id) => {
    if (busy || (id === info.id && source === 'user')) return
    const patch = id === 'custom' ? teachStylePatch('custom', 'user', info.custom) : teachStylePatch(id, 'user')
    if (patch) { setNote(''); onPatch(patch) }
  }
  const redo = async (custom) => {
    if (busy || running.current != null || !onRedo) return
    const askedFor = mode.id
    running.current = askedFor
    setBusy(custom ? 'design' : 'choose'); setNote('')
    let r = 'failed'
    try { r = await onRedo({ custom }) } finally { running.current = null }
    if (!alive.current || modeIdRef.current !== askedFor) { if (alive.current) setBusy(''); return } // another deck is shown now
    setBusy('')
    setNote(r === 'ok' ? '' : r === 'guess' ? t('ts_guessNoKey') : t('ts_pickFailed'))
  }
  // A radio group: one Tab stop (the picked tile), arrows move AND pick, like the other radio tiles (choiceProps).
  const onArrows = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step || busy) return
    e.preventDefault()
    const i = Math.max(0, tiles.indexOf(info.id))
    const next = tiles[(i + step + tiles.length) % tiles.length]
    pick(next)
    tilesRef.current?.querySelector(`[data-style-tile="${next}"]`)?.focus()
  }
  const choiceForm = info.id === 'custom' ? info.custom?.choiceOnly : t(`ts_choice_${info.id}`)
  return (
    <div style={box} data-deck-style={info.id} data-style-source={source}>
      {head}
      <div style={{ fontSize: 11.5, color: C.inkDim, marginTop: 3, lineHeight: 1.45 }}>{t('ts_desc')}</div>
      <div role="radiogroup" aria-label={t('ts_title')} ref={tilesRef} onKeyDown={onArrows} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
        {tiles.map((id) => {
          const on = id === info.id
          return (
            <button key={id} type="button" role="radio" aria-checked={on} tabIndex={on || (!tiles.includes(info.id) && id === tiles[0]) ? 0 : -1} disabled={!!busy} onClick={() => pick(id)} data-style-tile={id}
              className={on ? 'ui-tab-current' : undefined}
              style={{
                ...S.ghostBtn, flex: '1 1 170px', minWidth: 0, textAlign: 'left', display: 'block', padding: '8px 10px', borderRadius: RADIUS.sm,
                cursor: busy ? 'default' : (on ? 'default' : 'pointer'), opacity: busy ? 0.5 : 1,
                border: `1px solid ${on ? C.brand : C.border}`, // one shorthand both ways: mixing it with borderColor warned on rerender
                ...(on ? { background: 'color-mix(in srgb, var(--c-brand) 10%, transparent)' } : {}),
              }}>
              <span style={{ display: 'block', fontSize: 12.5, fontWeight: 700, color: on ? C.brandText : C.ink, overflowWrap: 'anywhere' }}>
                {id === 'custom' ? `✨ ${info.custom?.name || t('ts_custom')}` : t(`ts_${id}`)}
              </span>
              <span style={{ display: 'block', fontSize: 11, color: C.inkDim, marginTop: 3, lineHeight: 1.4, overflowWrap: 'anywhere', whiteSpace: 'normal' }}>
                {id === 'custom' ? info.custom?.early : t(`ts_ex_${id}`)}
              </span>
            </button>
          )
        })}
      </div>
      <div style={{ fontSize: 11.5, color: C.inkDim, marginTop: 8, lineHeight: 1.45 }} data-style-by="">
        {by}
        {choiceForm ? <> · {t('ts_choiceOnly', { form: choiceForm })}</> : null}
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
        <button type="button" onClick={() => redo(false)} disabled={!!busy || (source === 'auto' && !hasKey)}
          style={{ ...S.ghostBtn, fontSize: 11.5, color: C.purple, borderColor: 'color-mix(in srgb, var(--c-purple) 30%, transparent)', ...(busy || (source === 'auto' && !hasKey) ? { opacity: 0.5, cursor: 'default' } : {}) }}>
          {busy === 'choose' ? t('ts_choosing') : t('ts_letEbiChoose')}
        </button>
        {hasKey && (
          <button type="button" onClick={() => redo(true)} disabled={!!busy}
            style={{ ...S.ghostBtn, fontSize: 11.5, color: C.purple, borderColor: 'color-mix(in srgb, var(--c-purple) 30%, transparent)', ...(busy ? { opacity: 0.5, cursor: 'default' } : {}) }}>
            {busy === 'design' ? t('ts_designing') : t('ts_letEbiDesign')}
          </button>
        )}
      </div>
      {note && <div role="status" style={{ fontSize: 11.5, color: C.warning, marginTop: 6 }}>{note}</div>}
    </div>
  )
}
