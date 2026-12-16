// Left navigation: rounded rows with an icon and a sentence-case label; the current screen gets a brand tint, ring
// and lit left edge (docs/ui-overhaul.md). Collapses to icons on narrow windows, or when the user collapses it with the
// toggle at the bottom (onToggle; null while a narrow window forces icon-only).
// Hovering (after FLYOUT.delayMs) or keyboard-focusing a row shows a flyout beside it: the screen's name and what it
// is for (item.desc). The flyout is portaled to <html>, OUTSIDE the zoomed body and the scrolling nav (like Dropdown):
// position:fixed in REAL px, scaled with transform:scale(zoom), so it is never clipped and hit-tests correctly.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { C, FONT, RADIUS, SHADOW } from '../config/tokens'
import { SHELL, isPhoneWidth, useViewportWidth, barSlots, moreEscCloses, morePick } from './layout'
import { useNavLayer } from '../nav/react'

const ROW_H = 46
const ICON_SIZE = 22
const ART_SIZE = 28 // a drawn icon (public/assets/nav/<art>.svg) fills its square, an emoji does not

const FLYOUT = {
  delayMs: 150,  // hover delay (keyboard focus shows at once)
  gap: 10,       // real px between the row and the flyout
  margin: 8,     // real px kept free at the viewport edges
  maxWidth: 260, // CSS px before the zoom scale
  arrow: 7,      // arrow square size (CSS px)
}
const FOCUS_TRIES = 10 // frames to wait for the picked screen's <main> to appear
const FLYOUT_ID = 'ebiki-nav-flyout'
// A host <div> under <html> (outside the body zoom). React warns about a <div> rendered straight into <html>.
function flyoutHost() {
  let h = document.getElementById('ebiki-nav-flyout-host')
  if (!h) { h = document.createElement('div'); h.id = 'ebiki-nav-flyout-host'; document.documentElement.appendChild(h) }
  return h
}

// The flyout itself. `anchor` = the row's rect in real px. Rendered hidden first, measured, then placed: to the right
// of the row (flipped left when there is no room), vertically centred on it and clamped to the viewport.
function NavFlyout({ anchor, title, desc, z }) {
  const ref = useRef(null)
  const [pos, setPos] = useState(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const box = el.getBoundingClientRect() // real px (after the scale)
    const vw = window.innerWidth, vh = window.innerHeight, M = FLYOUT.margin
    let left = anchor.right + FLYOUT.gap
    let side = 'right'
    if (left + box.width > vw - M && anchor.left - FLYOUT.gap - box.width >= M) { left = anchor.left - FLYOUT.gap - box.width; side = 'left' }
    left = Math.max(M, Math.min(left, vw - box.width - M))
    const mid = (anchor.top + anchor.bottom) / 2
    const top = Math.max(M, Math.min(mid - box.height / 2, vh - box.height - M))
    // Arrow: points at the row's middle, kept inside the box's rounded corners (intrinsic px).
    const arrowY = Math.max(10, Math.min((mid - top) / z, box.height / z - 10))
    setPos({ left, top, side, arrowY })
  }, [anchor.left, anchor.right, anchor.top, anchor.bottom, title, desc, z])
  const a = FLYOUT.arrow
  return createPortal(
    <div ref={ref} id={FLYOUT_ID} role="tooltip" style={{
      position: 'fixed', zIndex: 11000, left: pos ? pos.left : 0, top: pos ? pos.top : 0,
      visibility: pos ? 'visible' : 'hidden', pointerEvents: 'none',
      transform: `scale(${z})`, transformOrigin: 'top left',
      width: 'max-content', maxWidth: FLYOUT.maxWidth, boxSizing: 'border-box', padding: '9px 12px',
      background: C.surfaceRaised, color: C.ink, border: `1.5px solid ${C.border}`, borderRadius: RADIUS.md,
      boxShadow: SHADOW.lg, fontFamily: FONT.body, fontSize: 12.5, lineHeight: 1.4,
      textTransform: 'none', letterSpacing: 'normal', textAlign: 'left',
    }}>
      {pos && (
        <span aria-hidden="true" style={{
          position: 'absolute', top: pos.arrowY - a / 2 - 1, width: a, height: a, background: C.surfaceRaised,
          ...(pos.side === 'right'
            ? { left: -a / 2 - 1, borderLeft: `1.5px solid ${C.border}`, borderBottom: `1.5px solid ${C.border}` }
            : { right: -a / 2 - 1, borderRight: `1.5px solid ${C.border}`, borderTop: `1.5px solid ${C.border}` }),
          transform: 'rotate(45deg)',
        }} />
      )}
      <div style={{ fontWeight: 800, fontSize: 13.5 }}>{title}</div>
      {desc && <div style={{ color: C.inkDim, marginTop: 3, fontWeight: 600 }}>{desc}</div>}
    </div>,
    flyoutHost()
  )
}

// PHONE WIDTH (SHELL.phoneBelow): the nav becomes a BOTTOM BAR (a side column took a third of a phone's width). The
// shell row is flipped to a column with the nav last (column-reverse on the nav's parent), so the bar sits under the
// screen. At most BAR_SLOTS slots, each an icon WITH its label (barSlots, layout.js): the first screens keep a slot,
// the rest (plus `extras`, e.g. Settings) open from the last slot, "More", as a sheet over the bar. A bar of 9 bare
// icons scrolled sideways and always cut one off at an edge. No flyouts there (touch has no hover). `bar` lets the
// App decide; left out, the Sidebar measures the window itself.
const BAR_BTN = 50 // touch target height (CSS px)
const BAR_ART = 24 // icon size in the bar (the label sits under it)
const MORE_ID = 'ebiki-nav-more'

// One bar slot: icon over a short label. `dot` marks something waiting (Settings without a key).
function BarIcon({ it }) {
  return it.art
    ? <img src={`/assets/nav/${it.art}.svg`} alt="" aria-hidden="true" draggable={false} width={BAR_ART} height={BAR_ART} style={{ display: 'block' }} />
    : <span aria-hidden="true" style={{ fontSize: BAR_ART - 3, lineHeight: `${BAR_ART}px`, height: BAR_ART }}>{it.icon}</span>
}
const dotStyle = { position: 'absolute', top: 4, right: 'calc(50% - 18px)', width: 7, height: 7, borderRadius: '50%', background: C.danger }
const barLabel = { fontSize: 10.5, fontWeight: 800, lineHeight: 1.1, maxWidth: '100%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', letterSpacing: '.01em' }

export default function Sidebar({ items, active, onPick, collapsed, onToggle, toggleLabel, getZoom, bar, extras = [], moreLabel = 'More' }) {
  const viewportW = useViewportWidth(getZoom)
  const asBar = typeof bar === 'boolean' ? bar : isPhoneWidth(viewportW)
  const [tip, setTip] = useState(null) // { key, title, desc, anchor, z }
  const timer = useRef(null)
  const clearTimer = () => { if (timer.current) { clearTimeout(timer.current); timer.current = null } }
  const hide = useCallback(() => { clearTimer(); setTip(null) }, [])
  // A screen picked from the KEYBOARD (Enter/Space: click detail 0) takes the focus, so the next Tab is inside it, not
  // in the nav again. Mouse clicks, the first load and Back/Forward leave focus alone. The screen's <main> gets
  // tabIndex -1 (focusable by script only) and no outline: it is a region, not a control.
  const navRef = useRef(null)
  const focusScreen = () => {
    let tries = 0
    const step = () => {
      const main = navRef.current?.parentElement?.querySelector('main')
      if (!main) { if (++tries < FOCUS_TRIES) requestAnimationFrame(step); return }
      if (!main.hasAttribute('tabindex')) { main.setAttribute('tabindex', '-1'); main.style.outline = 'none' }
      main.focus({ preventScroll: true })
    }
    requestAnimationFrame(() => requestAnimationFrame(step)) // after the new screen renders
  }
  const show = (el, key, title, desc) => {
    clearTimer()
    const r = el.getBoundingClientRect()
    const z = (typeof getZoom === 'function' && getZoom()) || 1
    setTip({ key, title, desc, z, anchor: { left: r.left, right: r.right, top: r.top, bottom: r.bottom } })
  }
  // Hover waits a moment; keyboard focus shows at once (a mouse click also focuses, but not :focus-visible).
  const tipProps = (key, title, desc) => ({
    onMouseEnter: (e) => { const el = e.currentTarget; clearTimer(); timer.current = setTimeout(() => show(el, key, title, desc), FLYOUT.delayMs) },
    onMouseLeave: hide,
    onFocus: (e) => { let kb = true; try { kb = e.currentTarget.matches(':focus-visible') } catch { /* old engine */ } if (kb) show(e.currentTarget, key, title, desc) },
    onBlur: hide,
    'aria-describedby': tip && tip.key === key ? FLYOUT_ID : undefined,
  })
  useEffect(() => {
    if (!tip) return
    const onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); hide() } }
    window.addEventListener('scroll', hide, true)
    window.addEventListener('resize', hide)
    window.addEventListener('keydown', onKey, true)
    return () => {
      window.removeEventListener('scroll', hide, true)
      window.removeEventListener('resize', hide)
      window.removeEventListener('keydown', onKey, true)
    }
  }, [tip, hide])
  useEffect(() => hide, [hide]) // unmount: no timer left behind
  useEffect(() => { hide() }, [collapsed, active, asBar, hide]) // the row moved or changed under the flyout
  // Bar mode: the shell row (the nav's parent) stacks the screen over the bar. Only this one style property is set,
  // and put back when the bar goes away (a wider window, or unmount).
  useLayoutEffect(() => {
    const row = navRef.current?.parentElement
    if (!row || !asBar) return
    const before = row.style.flexDirection
    row.style.flexDirection = 'column-reverse'
    return () => { row.style.flexDirection = before }
  }, [asBar])
  // Bar mode: the More sheet. Closes on a pick, Esc, a tap outside, Back (a nav layer), a screen change or leaving
  // bar mode; Esc puts the focus back on More.
  const [moreOpen, setMoreOpen] = useState(false)
  const moreBtnRef = useRef(null)
  const sheetRef = useRef(null)
  const closeMore = useCallback((refocus) => { setMoreOpen(false); if (refocus) moreBtnRef.current?.focus() }, [])
  useNavLayer('shell.more', asBar && moreOpen, () => setMoreOpen(false))
  useEffect(() => { setMoreOpen(false) }, [active, asBar])
  useEffect(() => {
    if (!moreOpen) return undefined
    const onKey = (e) => {
      const dialogUp = !!document.querySelector('[data-app-dialog],[data-top-overlay]') // its own Esc wins
      if (moreEscCloses({ key: e.key, defaultPrevented: e.defaultPrevented, dialogUp })) { e.preventDefault(); closeMore(true) }
    }
    const onDown = (e) => { if (!navRef.current?.contains(e.target)) closeMore(false) }
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('pointerdown', onDown, true)
    sheetRef.current?.querySelector('button')?.focus({ preventScroll: true })
    return () => { window.removeEventListener('keydown', onKey, true); window.removeEventListener('pointerdown', onDown, true) }
  }, [moreOpen, closeMore])

  if (asBar) {
    const all = [...items, ...extras]
    const { shown, more, moreActive } = barSlots(all, active)
    const pick = (it, e) => {
      setMoreOpen(false)
      if (it.onPick) { it.onPick(); return } // an extra (Settings): an action, not a screen
      if (it.id !== active) { onPick(it.id); if (e.detail === 0) focusScreen() }
    }
    // A pick from the More sheet: its button vanishes with the sheet, so focus goes to the new screen or back to More
    // (never dropped to <body>).
    const pickFromSheet = (it) => {
      const plan = morePick(it, active)
      closeMore(plan.focus === 'more')
      if (plan.action === 'run') it.onPick()
      else if (plan.action === 'open') { onPick(it.id); focusScreen() }
    }
    const slot = (on) => ({
      flex: '1 1 0', minWidth: 0, height: BAR_BTN, padding: '4px 2px 3px', boxSizing: 'border-box', position: 'relative',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3, borderRadius: RADIUS.md,
      border: `1px solid ${on ? C.border : 'transparent'}`, background: on ? C.surfaceRaised : 'transparent',
      ...(on ? { boxShadow: `inset 0 -3px 0 ${C.brand}` } : {}), cursor: on ? 'default' : 'pointer',
      color: on ? C.brandText : C.inkDim, fontFamily: FONT.body,
    })
    const moreDot = more.some((it) => it.dot)
    return (
      <nav ref={navRef} aria-label="Ebiki" data-nav-bar="" style={{
        width: '100%', height: SHELL.barHeight, flexShrink: 0, boxSizing: 'border-box', padding: '3px 6px',
        borderTop: `1px solid ${C.border}`, display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 2,
        background: C.surface, position: 'relative', zIndex: 30,
      }}>
        {shown.map((it) => {
          const on = it.id === active
          return (
            <button key={it.id} type="button" data-nav-id={it.id} onClick={(e) => pick(it, e)}
              aria-current={on ? 'page' : undefined} aria-label={it.label}
              className={on ? 'ui-tab-current' : 'click-dim'} style={slot(on)}>
              <BarIcon it={it} />
              <span aria-hidden="true" style={barLabel}>{it.label}</span>
              {it.dot && <span aria-hidden="true" style={dotStyle} />}
            </button>
          )
        })}
        {more.length > 0 && (
          <button ref={moreBtnRef} type="button" data-nav-more="" onClick={() => setMoreOpen((o) => !o)}
            aria-expanded={moreOpen} aria-controls={MORE_ID} aria-haspopup="dialog"
            aria-label={moreActive ? `${moreLabel}: ${all.find((it) => it.id === active)?.label || ''}` : moreLabel}
            aria-current={moreActive ? 'page' : undefined}
            className={moreActive || moreOpen ? 'ui-tab-current' : 'click-dim'} style={{ ...slot(moreActive || moreOpen), cursor: 'pointer' }}>
            <svg width={BAR_ART} height={BAR_ART} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" style={{ display: 'block' }}>
              <circle cx="5" cy="12" r="2.3" /><circle cx="12" cy="12" r="2.3" /><circle cx="19" cy="12" r="2.3" />
            </svg>
            <span aria-hidden="true" style={barLabel}>{moreLabel}</span>
            {moreDot && <span aria-hidden="true" style={dotStyle} />}
          </button>
        )}
        {moreOpen && more.length > 0 && (
          <div ref={sheetRef} id={MORE_ID} role="dialog" aria-label={moreLabel} className="ui-pop" style={{
            position: 'absolute', left: 6, right: 6, bottom: 'calc(100% + 6px)', boxSizing: 'border-box', padding: 8,
            display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 6,
            background: C.surfaceRaised, border: `1px solid ${C.border}`, borderRadius: RADIUS.lg, boxShadow: SHADOW.lg,
          }}>
            {more.map((it) => {
              const on = it.id === active
              return (
                <button key={it.id} type="button" data-nav-more-item={it.id} onClick={() => pickFromSheet(it)}
                  aria-current={on ? 'page' : undefined} aria-label={it.label}
                  className={on ? 'ui-tab-current' : 'click-dim'} style={{ ...slot(on), height: 64, gap: 5 }}>
                  <BarIcon it={it} />
                  <span aria-hidden="true" style={{ ...barLabel, fontSize: 11.5 }}>{it.label}</span>
                  {it.dot && <span aria-hidden="true" style={dotStyle} />}
                </button>
              )
            })}
          </div>
        )}
      </nav>
    )
  }

  return (
    <nav ref={navRef} aria-label="Ebiki" style={{
      width: collapsed ? SHELL.sidebarCollapsed : SHELL.sidebarWidth, flexShrink: 0, boxSizing: 'border-box',
      // UI overhaul (docs/ui-overhaul.md): a quiet glass column with a hairline edge.
      padding: '14px 10px', borderRight: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', gap: 4,
      overflowY: 'auto', background: `color-mix(in srgb, ${C.surface} 35%, transparent)`,
    }}>
      {items.map((it) => {
        const on = it.id === active
        return (
          <button key={it.id} data-nav-id={it.id} onClick={(e) => { hide(); if (!on) { onPick(it.id); if (e.detail === 0) focusScreen() } }} aria-current={on ? 'page' : undefined} aria-label={it.label}
            className={on ? 'ui-tab-current' : 'click-dim'}
            {...tipProps(it.id, it.label, it.desc)}
            style={{
              display: 'flex', alignItems: 'center', gap: 14, height: ROW_H, padding: collapsed ? 0 : '0 14px',
              justifyContent: collapsed ? 'center' : 'flex-start', boxSizing: 'border-box', width: '100%',
              // Current screen (second pass): a raised card with a red marker, no pink wash. Red stays the accent.
              borderRadius: RADIUS.md, border: `1px solid ${on ? C.border : 'transparent'}`,
              background: on ? C.surface : 'transparent',
              ...(on ? { boxShadow: `inset 3px 0 0 ${C.brand}, ${SHADOW.card}` } : {}),
              color: on ? C.ink : C.inkDim, cursor: on ? 'default' : 'pointer',
              fontFamily: FONT.body, fontWeight: on ? 800 : 700, fontSize: 14.5, letterSpacing: '.01em',
            }}>
            {it.art
              ? <img src={`/assets/nav/${it.art}.svg`} alt="" aria-hidden="true" draggable={false} width={ART_SIZE} height={ART_SIZE} style={{ flexShrink: 0, display: 'block' }} />
              : <span style={{ fontSize: ICON_SIZE, lineHeight: 1, width: ICON_SIZE + 6, textAlign: 'center' }}>{it.icon}</span>}
            {!collapsed && <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.label}</span>}
          </button>
        )
      })}
      {onToggle && (
        <button type="button" onClick={() => { hide(); onToggle() }} aria-label={toggleLabel} aria-expanded={!collapsed}
          className="click-dim" {...tipProps('__toggle', toggleLabel, '')}
          style={{
            marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start',
            gap: 14, height: ROW_H - 8, padding: collapsed ? 0 : '0 14px', width: '100%', boxSizing: 'border-box', flexShrink: 0,
            borderRadius: RADIUS.md, border: '1px solid transparent', background: 'transparent', color: C.inkFaint,
            cursor: 'pointer', fontFamily: FONT.body, fontWeight: 700, fontSize: 12.5, letterSpacing: '.01em',
          }}>
          <span aria-hidden="true" style={{ fontSize: 18, lineHeight: 1, width: ICON_SIZE + 6, textAlign: 'center' }}>{collapsed ? '»' : '«'}</span>
          {!collapsed && <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{toggleLabel}</span>}
        </button>
      )}
      {tip && <NavFlyout key={tip.key} anchor={tip.anchor} title={tip.title} desc={tip.desc} z={tip.z} />}
    </nav>
  )
}
