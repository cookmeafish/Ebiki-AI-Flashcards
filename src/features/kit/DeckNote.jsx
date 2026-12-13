// Where a feature's cards go, the same on every screen (2026-12-13, one deck everywhere): the SELECTED deck, read
// only, or, with none, one "Choose a deck" button that opens the header picker (ctx.cards.chooseDeck). A feature never
// shows a deck picker of its own: a second picker let a screen and the header disagree about the deck.
import { C, FONT, RADIUS } from '../../config/tokens'

export default function DeckNote({ ctx, label, style }) {
  const { t, subject, cards } = ctx
  const deck = subject?.modeDeck || ''
  if (ctx.ankiConnected === false) return <span style={{ fontSize: 12.5, color: C.warning, ...style }}>{t(deck ? 'lg_noAnki' : 'lg_noDeck')}</span>
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 12.5, fontWeight: 700, color: C.inkDim, ...style }}>
      {label ?? t('lg_deckFor')}
      {deck
        ? <strong data-screen-deck="" style={{ color: C.ink, overflowWrap: 'anywhere' }}>{deck}</strong>
        : (
          <button type="button" data-choose-deck="" onClick={() => cards?.chooseDeck?.()} className="ui-btn"
            style={{ background: 'transparent', color: C.brandText, border: `1px solid ${C.border}`, borderRadius: RADIUS.md, padding: '3px 10px', fontSize: 12.5, fontWeight: 700, fontFamily: FONT.body, cursor: 'pointer' }}>
            {t('deck_chooseTarget')}
          </button>
        )}
    </span>
  )
}
