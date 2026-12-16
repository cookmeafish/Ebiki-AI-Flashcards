import { useState, useRef, useEffect, useCallback, useId } from 'react'
import { createPortal } from 'react-dom'
import { FONT } from '../config/tokens'
import { imeActive } from '../utils/keys'

// A custom, always-scrollable dropdown to replace native <select> for lists that can grow long
// (modes, languages, decks). Native popups are positioned by the OS and can push items off the top
// of the screen (inaccessible). This menu instead:
//  - is PORTALED to document.body and positioned `fixed`, so it is never clipped by a scrolling/
//    overflow ancestor AND never mis-anchored by a `transform`-animated ancestor (e.g. the study
//    card's slideUp animation makes `position:fixed` resolve against the card, not the viewport —
//    a portal escapes that),
//  - caps its height to the space available in the real viewport and scrolls internally,
//  - opens upward or downward toward whichever side has more room, clamped on-screen,
//  - repositions on scroll/resize so it tracks the button and never drifts,
//  - is placed in LAYOUT px (real px from getBoundingClientRect / body zoom), matching the tooltip
//    convention elsewhere, so it lands correctly under the app's `body { zoom (the app zoom, --app-zoom) }`.
//
// options: [{ value, label, icon?, color?, divider?, indent?, search?, title? }]. `divider:true` draws a separator above
// the row; `indent` (a level, 0 = none) moves the row right under its parent (Anki sub-decks); `search` is the text the
// filter matches (default the label: a sub-deck shown by its short name is still found by its full path); `title` is
// the row's full name on hover.
// `ariaLabel` names the button for screen readers; `wrapStyle` merges into the wrapper (e.g. `minWidth: 0`
// so the button can shrink and ellipsize inside a flex row).
// The menu's own host element under <html> (outside the body's zoom): React warns about rendering a <div> straight
// into <html> ("div cannot appear as a child of html"). The host is unstyled, so the menu's position:fixed is still
// relative to the viewport.
const TYPE_AHEAD_MS = 700 // letters typed within this gap build one search ("sp" finds "Spanish")
const MENU_ROOM = 300 // CSS px of width a menu gets (when the window has it) before its rows ellipsize
const dropdownHost = () => {
  let h = document.getElementById('ebiki-dropdown-host')
  if (!h) { h = document.createElement('div'); h.id = 'ebiki-dropdown-host'; document.documentElement.appendChild(h) }
  return h
}

// `filterable`: typing narrows the open list to options whose label CONTAINS the typed text (accents and case ignored;
// Backspace edits it; an option with `keep: true`, such as an action row, always stays). Without it, letters jump.
const fold = (s) => String(s ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
export default function Dropdown({ value, onChange, options: allOptions, style = {}, menuAlign = 'left', title, getZoom, ariaLabel, wrapStyle, filterable = false, filterLabel = '', placeholder = '' }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const options = filterable && query ? allOptions.filter((o) => o.keep || fold(o.search ?? o.label).includes(fold(query))) : allOptions
  const [menu, setMenu] = useState({ left: 0, top: undefined, bottom: undefined, width: 0, maxH: 300 })
  const wrapRef = useRef(null)
  const btnRef = useRef(null)
  const menuRef = useRef(null)
  // Keyboard: focus stays on the button; the highlighted option is `active` (aria-activedescendant).
  const [active, setActive] = useState(-1)
  const [kbd, setKbd] = useState(false) // the ring shows only while the keyboard drives it (hover keeps the old look)
  const typedRef = useRef({ s: '', at: 0 }) // type-ahead buffer (see onBtnKey)
  const baseId = useId()

  const current = allOptions.find((o) => String(o.value) === String(value))

  // Position the menu in REAL px. The menu is portaled to document.documentElement (the <html>,
  // which is NOT zoomed — CSS zoom (the app zoom, --app-zoom) lives on <body>) and scaled with transform:scale(z).
  // WHY: a position:fixed element inside a zoomed ancestor has a broken hit-test region in Chromium
  // (its clickable box is only 1/zoom of its visual box, top-anchored) so lower items are unclickable
  // (the "can't select past the middle" bug). Escaping the zoom (portal to <html>) and using a CSS
  // TRANSFORM to scale (transforms hit-test correctly, unlike zoom) makes every item clickable while
  // still matching the app's visual scale. All geometry below is therefore in REAL px; the menu's
  // INTRINSIC (pre-transform) sizes are the real space divided by z, since scale(z) multiplies them.
  const place = useCallback(() => {
    if (!btnRef.current) return
    const z = getZoom ? getZoom() : 1
    const r = btnRef.current.getBoundingClientRect()
    const vw = window.innerWidth, vh = window.innerHeight
    const M = 8
    const below = vh - r.bottom - M
    const above = r.top - M
    const up = below < above
    const avail = Math.max(160, up ? above : below)     // real px of vertical room
    let left = menuAlign === 'right' ? (r.right - r.width) : r.left
    left = Math.max(M, Math.min(left, vw - r.width - M))
    // Near the right edge (a phone header's deck picker), slide the menu left so its names get MENU_ROOM px instead
    // of being cut to "Common Phrasal V...".
    const want = Math.min(vw - 2 * M, MENU_ROOM * z)
    if (vw - left - M < want) left = Math.max(M, vw - M - want)
    // Intrinsic sizes = visual room / z (transform scales them back up to the room).
    setMenu({
      left,
      top: up ? undefined : r.bottom + 4,
      bottom: up ? (vh - r.top + 4) : undefined,
      up, z,
      minW: r.width / z,
      maxW: (vw - left - M) / z,
      maxH: avail / z,
    })
  }, [getZoom, menuAlign])

  const openMenu = () => {
    place()
    setQuery('')
    setActive(Math.max(0, allOptions.findIndex((o) => String(o.value) === String(value))))
    setKbd(false)
    setOpen(true)
  }
  const toggle = () => {
    if (open) { setOpen(false); return }
    openMenu()
  }
  const pick = (o) => { onChange(o.value); setOpen(false) }
  // Arrow keys / Home / End move, Enter or Space picks, Tab closes (the menu was mouse-only).
  const onBtnKey = (e) => {
    if (imeActive(e)) return
    const k = e.key
    // Typing letters jumps to the first option starting with them (a long deck list), as a native select does.
    const letter = k.length === 1 && k !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey
    if (filterable && (letter || (k === ' ' && query) || (k === 'Backspace' && open))) {
      e.preventDefault()
      const next = k === 'Backspace' ? query.slice(0, -1) : query + k
      if (!open) openMenu()
      setQuery(next); setKbd(true); setActive(0)
      return
    }
    if (letter) {
      const now = Date.now()
      const buf = (now - typedRef.current.at < TYPE_AHEAD_MS ? typedRef.current.s : '') + k.toLowerCase()
      typedRef.current = { s: buf, at: now }
      const i = options.findIndex((o) => String(o.label ?? '').toLowerCase().startsWith(buf))
      if (i < 0) return
      e.preventDefault()
      if (!open) openMenu()
      setKbd(true); setActive(i)
      return
    }
    if (!open) {
      if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); openMenu() }
      return
    }
    if (k === 'Tab') { setOpen(false); return }
    const n = options.length
    if (!n) return
    setKbd(true)
    if (k === 'ArrowDown') { e.preventDefault(); setActive((i) => (i + 1) % n) }
    else if (k === 'ArrowUp') { e.preventDefault(); setActive((i) => (i <= 0 ? n - 1 : i - 1)) }
    else if (k === 'Home') { e.preventDefault(); setActive(0) }
    else if (k === 'End') { e.preventDefault(); setActive(n - 1) }
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (options[active]) pick(options[active]) }
  }
  // Keep the highlighted option in view while stepping through a long list.
  useEffect(() => {
    if (!open || active < 0) return
    try { document.getElementById(`${baseId}-o${active}`)?.scrollIntoView({ block: 'nearest' }) } catch { /* not mounted */ }
  }, [open, active, baseId])

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (wrapRef.current && wrapRef.current.contains(e.target)) return
      if (menuRef.current && menuRef.current.contains(e.target)) return
      setOpen(false)
    }
    // preventDefault marks this Esc as HANDLED, so the modal around the menu (Settings) stays open.
    const onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); setOpen(false) } }
    // Scrolling the PAGE (or any ancestor) while open closes the menu — the standard select behavior,
    // and it avoids the menu appearing to float around as the page moves under it. Scrolls that
    // originate INSIDE the menu's own list (paging through the options) are ignored. Resize closes too.
    const onScroll = (e) => {
      if (e && e.target && menuRef.current && menuRef.current.contains && menuRef.current.contains(e.target)) return
      setOpen(false)
    }
    const onResize = () => setOpen(false)
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onResize)
    }
  }, [open, place])

  return (
    // A width passed in `style` must apply to the WRAPPER (the button's width:100% would be
    // circular against an inline-block wrapper that shrink-wraps its content).
    <div ref={wrapRef} style={{ position: 'relative', display: 'inline-block', width: style.width, ...wrapStyle }}>
      <button ref={btnRef} type="button" onClick={toggle} onKeyDown={onBtnKey} title={title} className="ui-btn"
        aria-label={ariaLabel} aria-haspopup="listbox" aria-expanded={open}
        aria-controls={open ? `${baseId}-menu` : undefined} aria-activedescendant={open && active >= 0 ? `${baseId}-o${active}` : undefined}
        style={{ boxSizing: 'border-box', ...style, display: 'inline-flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}>
        <span style={{ flex: 1, textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {current ? `${current.icon ? current.icon + ' ' : ''}${current.label}` : placeholder}
        </span>
        <span style={{ fontSize: 10, opacity: 0.8 }}>▾</span>
      </button>
      {open && createPortal(
        // Portaled to document.documentElement (the <html>) — OUTSIDE the body's CSS zoom (the app zoom, --app-zoom) — and
        // scaled with transform:scale(z). A position:fixed element INSIDE the zoomed body has a broken
        // hit-test box (only 1/zoom tall, top-anchored), so its lower items are unclickable (the
        // "can't select past the middle of the mode list" bug). Escaping the zoom and scaling via a
        // TRANSFORM (which hit-tests correctly) makes every item clickable at the right visual size.
        <div ref={menuRef} id={`${baseId}-menu`} role="listbox" style={{
          position: 'fixed', zIndex: 10000,
          left: menu.left, top: menu.top, bottom: menu.bottom,
          transform: `scale(${menu.z || 1})`, transformOrigin: menu.up ? 'bottom left' : 'top left',
          minWidth: menu.minW, width: 'max-content', maxWidth: menu.maxW,
          maxHeight: menu.maxH, overflowY: 'auto', overflowX: 'hidden',
          background: 'var(--c-surface)', border: '1px solid var(--c-border)',
          borderRadius: 12, boxShadow: 'var(--sh-lg)', padding: 5,
          // Portaled to <html>, which is OUTSIDE the body's font-family, so set it
          // explicitly or the menu falls back to the browser default (serif).
          fontFamily: FONT.body,
        }}>
          {filterable && query && (
            <div aria-live="polite" style={{ padding: '4px 10px 6px', fontSize: 11.5, color: 'var(--c-ink-dim)', whiteSpace: 'nowrap' }}>{filterLabel ? `${filterLabel}: ` : ''}"{query}"</div>
          )}
          {options.map((o, i) => {
            const selected = String(o.value) === String(value)
            const lit = i === active && !selected
            return (
              <div key={o.value} id={`${baseId}-o${i}`} role="option" aria-selected={selected}
                onClick={() => pick(o)} title={o.title || undefined}
                style={{
                  padding: '7px 10px', paddingLeft: 10 + 14 * (o.indent > 0 && !query ? Math.min(o.indent, 4) : 0), borderRadius: 8, cursor: 'pointer', whiteSpace: 'nowrap', fontSize: 13,
                  overflow: 'hidden', textOverflow: 'ellipsis',
                  fontWeight: selected ? 700 : 500, color: o.color || 'var(--c-ink)',
                  background: selected ? 'var(--c-brand-tint)' : lit ? 'var(--c-surface-alt)' : 'transparent',
                  outline: kbd && i === active ? '2px solid var(--c-brand-line)' : undefined, outlineOffset: -2,
                  borderTop: o.divider ? '1px solid var(--c-border)' : undefined,
                  marginTop: o.divider ? 4 : 0, paddingTop: o.divider ? 8 : 6,
                }}
                onMouseEnter={() => { setActive(i); setKbd(false) }}>
                {o.icon ? `${o.icon} ` : ''}{query && o.search ? o.search : o.label}{/* filtering: the full name, no tree left to read it from */}
              </div>
            )
          })}
        </div>,
        dropdownHost()
      )}
    </div>
  )
}
