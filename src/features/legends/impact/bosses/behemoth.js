// BEHEMOTH (the Arena Mammoth, DRAFT): this raid boss's own fight moments, in one place (impact/bosses/README.md says
// how the files fit).
//   style    its impact style (the shape is documented at the top of impact/styles.js)
//   assault  its attack on the player when it takes a heart (impact/assault.js: travel + impact, unique per boss)
// Its own drawn parts and the drawing's moves in every moment live in ./behemoth.parts.jsx; its ability effect (the
// wall slam), its attack on the player's drawing side and its fallen pose in fx/behemoth.jsx.
// Two colors: old ivory (the tusks) and arena bronze (the tusk caps, the war cloth's studs). Glyph: an ivory tusk.
// The knockout (2400 ms, climax 1300): struck, it shudders and the spears of old champions shake loose from its hide and
// fall; it heaves up for one last stamp that MISSES, then drops forward onto its knees: the tusks plough two furrows of
// sand (a shockwave as it lands), the serpent trunk falls limp, the eyes close, the head stays lifted, proud
// (impact/body.js KO_FRAMES.kneel: a low, heavy squash that holds).
export default {
  style: {
    color: '#efe4c8', accent: '#b07a38', glyph: 'tusk',
    // P3's face, tusks and trunk sit high on the LEFT (it rears side-on): powers play low on the right, over its flank
    // and hind legs, never on the face
    powerStage: { 3: { left: 0.48, width: 0.52, height: 0.42 } },
    // a hit rings off the bronze in its hide and knocks a puff of sand loose
    hit: [['sparks', { n: 7, color: '#e0a75a', width: 0.9 }], ['dust', { n: 5, color: '#d9b77a' }]],
    // a critical: ivory chips fly in a bronze starburst
    crit: [['burst', { n: 8, spin: -160, size: 0.75 }], ['starburst', { points: 10, inner: 0.5, spin: -60 }], ['sparks', { n: 10, color: '#ffd08a' }]],
    // a Sharpened blade scores its hide: a long cut and grey hair torn loose
    sharpen: [['blade', { angle: 24, n: 1, color: '#fff4d8', fan: 0 }], ['drops', { n: 6, size: 1.2, color: '#8592a3' }]],
    // its strike: the tusks swing up and two ivory sweeps rip out at you
    strike: [['behemothTusks', {}], ['vignette', { color: '#5b6878' }]],
    // its heavy blow: it rears and STAMPS: its foot comes down low on the ground line, the ground splits under it
    // (behemothStomp draws the fissures there: the shared crack sits mid-box, over its face) and the arena shakes
    heavy: [['behemothStomp', {}], ['quake', { n: 3, color: '#d9b77a', top: 94 }]],
    // a block: the blow glances off its studded hide, a bronze war plate swings into the way
    block: [['behemothBrace', {}], ['sparks', { n: 6, color: '#e0a75a', width: 0.7 }]],
    shield: [['bubble', {}], ['deflect', { n: 4 }], ['dust', { n: 4, color: '#d9b77a' }]],
    // second wind: the heart rises, grey hair and sand drift down off its flanks
    wind: [['heart', {}], ['drops', { n: 6, size: 0.5, color: '#8592a3', from: 10, to: 50 }], ['dust', { n: 5, y: 32, color: '#d9b77a' }]],
    ko: [['speedlines', { color: '#efe4c8', n: 26, rot: -8 }], ['flash', { y: 50, size: 36 }], ['behemothSpears', { at: 300 }], ['behemothPlough', { at: 1250 }],
      ['ring', { at: 1300, color: '#d9b77a', scale: 2.5, top: 78, width: 5 }], ['dust', { at: 1320, n: 14, color: '#d9b77a' }],
      ['sparks', { at: 1450, n: 8, color: '#e0a75a' }]],
    koMs: 2400, koPeak: 1300,
    body: { hit: 'clank', crit: 'buckle', sharpen: 'carve', strike: 'behemothToss', heavy: 'behemothStamp', block: 'stumble', shield: 'skid', wind: 'falter', ko: 'kneel' },
  },
  // its own body moves: the strike is a TUSK TOSS (head down, then the whole mass heaves up and to the right, toward the
  // hearts), the heavy blow a REAR AND STAMP (up off the ground, then down with all its weight and a squash)
  body: {
    strike: {
      behemothToss: '0% { transform: none } 22% { transform: translate(-3px, 3px) rotate(-2deg) scale(1.02, .96) } 44% { transform: translate(10px, -8px) rotate(4deg) scale(1.06) } 60% { transform: translate(7px, -5px) rotate(3deg) scale(1.04) } 82% { transform: translate(1px, 0) rotate(.5deg) } 100% { transform: none }',
    },
    heavy: {
      // the rear is a TILT back onto the hind feet with a small lift (at most 7 px): phase 3's head sits at the box's top
      // left corner and a 20 px rise carried it off the top of the card; the weight is in the slam's squash
      behemothStamp: '0% { transform: none } 26% { transform: translateY(-5px) rotate(-3deg) scale(1.01, 1.03) } 40% { transform: translateY(-7px) rotate(-4deg) scale(1, 1.04) } 52% { transform: translateY(8px) scale(1.16, .82) } 60% { transform: translateY(2px) scale(1.06, .94) } 70% { transform: translate(-3px, 3px) scale(1.08, .92) } 80% { transform: translate(3px, 1px) scale(1.02, .98) } 100% { transform: none }',
    },
  },
  // a stampede: its tusk charges low and straight at the heart with sand kicking up behind it, and the heart is GORED by
  // two tusks thrust up from under it
  assault: { travel: 'charge', impact: 'gore' },
}
