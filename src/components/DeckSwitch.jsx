import { useEffect, useRef, useState } from 'react'
import Dropdown from './Dropdown'
import { C, RADIUS, FONT, SHADOW } from '../config/tokens'

// The header's deck picker (2026-12-13: a deck owns its teaching settings, so the user only ever picks a deck). One
// shell: the deck on the left, a button on the right opening THAT deck's "How this deck teaches". Presentation only:
// App passes the options and handlers (selectDeck / switchActiveMode), so every guard they carry still applies.
// compact (phone width): the control fills its row.
const SEG_MAX = 260 // CSS px before the deck name ellipsizes

const shell = (compact) => ({
  display: compact ? 'flex' : 'inline-flex', alignItems: 'stretch', minWidth: 0, maxWidth: '100%', ...(compact ? { width: '100%' } : {}),
  border: `1px solid ${C.border}`, borderRadius: RADIUS.md, background: C.surface, cursor: 'default', boxShadow: SHADOW.sm,
})
const deckSeg = (compact) => ({
  padding: compact ? '6px 9px' : '7px 11px', fontSize: compact ? 12.5 : 13, fontFamily: FONT.body, fontWeight: 700, cursor: 'pointer',
  color: C.success, background: 'transparent', border: 'none', borderRadius: `${RADIUS.md - 1}px 0 0 ${RADIUS.md - 1}px`,
  minWidth: 0, maxWidth: '100%', ...(compact ? { width: '100%' } : {}),
})
const gearBtn = {
  padding: '0 10px', fontSize: 14, background: 'transparent', border: 'none', borderLeft: `1px solid ${C.border}`,
  borderRadius: `0 ${RADIUS.md - 1}px ${RADIUS.md - 1}px 0`, color: C.inkDim, cursor: 'pointer', flex: 'none',
}

// The ONE way any screen asks for a deck (2026-12-13, no second pickers): open THIS picker, focus in it. Returns false
// when the header has no picker to open (no decks known yet).
export function openHeaderDeckPicker() {
  const pick = typeof document !== 'undefined' ? document.querySelector('[data-header-deck] button[aria-haspopup]:not([disabled])') : null
  if (!pick) return false
  pick.scrollIntoView?.({ block: 'nearest' })
  pick.focus()
  pick.click()
  return true
}

// The one "no deck here" control every screen uses: opens the header picker (never a picker of its own).
export function ChooseDeckButton({ label, style }) {
  return (
    <button type="button" data-choose-deck="" onClick={() => openHeaderDeckPicker()} className="ui-btn"
      style={{ background: 'transparent', color: C.brandText, border: `1px solid ${C.border}`, borderRadius: RADIUS.md, padding: '4px 10px', fontSize: 12, fontWeight: 700, fontFamily: FONT.body, cursor: 'pointer', ...style }}>
      {label}
    </button>
  )
}

// Seen by screen readers only (the switch announcement).
const srOnly = { position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 }

// offline (Anki not connected): the picker still switches between known decks' settings, and says Anki is down (a
// dimmed name, an amber dot, the tooltip) so a closed Anki is visible from the header.
// namedLabel(deck): the picker's accessible name WITH the deck ("Deck: X, change deck"); nowLabel(deck): what a polite
// live region says after the deck changes (any cause: this picker, a "Choose a deck" button, another window).
export default function DeckSwitch({ value, options, onChange, ariaLabel, namedLabel, nowLabel, placeholder = '', tip, onSettings, settingsLabel, offlineLabel, getZoom, compact = false, offline = false }) {
  const picked = options.find((o) => o.value === value)
  const current = picked?.title || picked?.label || '' // a sub-deck's full path (its label is the short name)
  // The segment's color says the state: green for a deck in Anki, amber for one missing or none linked (the entry's own
  // color), neutral while nothing is chosen.
  const stateColor = picked ? (picked.color || C.success) : C.inkDim
  const [said, setSaid] = useState('')
  const lastRef = useRef(null)
  useEffect(() => {
    if (lastRef.current !== null && lastRef.current !== current && current && nowLabel) setSaid(nowLabel(current))
    lastRef.current = current
  }, [current]) // eslint-disable-line react-hooks/exhaustive-deps
  // Nothing selected yet (a first run): the picker says so ("Choose a deck…"), never an empty box.
  const name = current && namedLabel ? namedLabel(current) : placeholder ? `${ariaLabel}: ${placeholder}` : ariaLabel
  const wrap = compact ? { display: 'flex', minWidth: 0, flex: '1 1 0' } : { display: 'flex', minWidth: 0, flex: '0 1 auto', maxWidth: SEG_MAX }
  const opts = compact ? options.map(({ icon, ...o }) => o) : options // eslint-disable-line no-unused-vars
  const groupTip = offline && options.length ? `${offlineLabel}. ${tip}` : tip
  return (
    <div role="group" aria-label={groupTip} className="tip tip-b" data-tip={groupTip} data-header-deck="" style={shell(compact)}>
      {options.length ? (<>
        <Dropdown filterable value={value} getZoom={getZoom} onChange={onChange} options={opts} placeholder={placeholder} ariaLabel={offline ? `${name} (${offlineLabel})` : name} wrapStyle={wrap} style={{ ...deckSeg(compact), color: offline ? C.inkDim : stateColor }} />
        {offline && <span aria-hidden="true" style={{ alignSelf: 'center', width: 8, height: 8, borderRadius: '50%', background: C.warning, margin: '0 8px 0 2px', flex: 'none' }} />}
      </>
      ) : (
        <button type="button" disabled aria-label={offlineLabel}
          style={{ ...deckSeg(compact), color: C.inkDim, opacity: 0.5, cursor: 'default', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {offlineLabel}
        </button>
      )}
      <span role="status" aria-live="polite" style={srOnly}>{said}</span>
      <button type="button" onClick={onSettings} aria-label={settingsLabel} className="ui-btn tip tip-b" data-tip={settingsLabel} style={gearBtn}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
        </svg>
      </button>
    </div>
  )
}
