// DEATHMOTH (the Death's-Head Moth, DRAFT): this raid boss's own fight moments, in one place (impact/bosses/README.md
// says how the files fit).
//   style    its impact style (the shape is documented at the top of impact/styles.js)
//   assault  its attack on the player when it takes a heart (impact/assault.js: travel + impact, unique per boss)
//   body     body moves of its OWN, per moment, named deathmoth<Move>
// Its own drawn parts live in ./deathmoth.parts.jsx; its drawing acts every moment from there (strike moments) and from
// fx/deathmoth.jsx (its attack on the player, the Bookworm effect, the fallen pose).
// Two colors: the moth dust's old-paper gold and its oxblood hindwing red. Glyph: a torn page (the books it eats).
// The knockout (2500 ms, climax 1400): struck white hot, it beats its wings in a panic and sheds clouds of moth dust,
// the pages it ate burst out of it and whirl away, then a great brass specimen pin drives in at an angle through its
// thorax (a shockwave from the chest), the wings slam flat and spread, the skull's light gutters out and its jaw shuts,
// the book drops, and torn pages flutter down over a moth pinned like a specimen (impact/body.js KO_FRAMES.pinned).
export default {
  style: {
    color: '#f2c879', accent: '#5b1430', glyph: 'page',
    // P3's skull fills the box down to its foot: powers play in the free bottom-right corner, never on the face
    powerStage: { 3: { left: 0.76, width: 0.26, height: 0.3 } },
    // a hit beats moth dust off its wings
    hit: [['deathmothDust', { n: 10 }], ['sparks', { n: 6, color: '#fff1cf', width: 0.8 }]],
    // a critical blows a whole cloud of dust off both wings and tears pages loose
    crit: [['deathmothDust', { n: 16, big: true }], ['burst', { n: 8, spin: 260, size: 0.75 }], ['starburst', { points: 6, inner: 0.42, spin: 120 }]],
    // a Sharpened blade slices the wing: torn scales and paper fall
    sharpen: [['blade', { angle: 35, n: 2, color: '#fff1cf', fan: 24 }], ['drops', { n: 6, glyph: 'page', size: 0.8, color: '#e0b46a' }]],
    // its strike: the proboscis uncoils and lashes at you, flicking ink
    strike: [['deathmothLash', {}], ['vignette', { color: '#5b1430' }]],
    // its heavy blow: it SHRIEKS, and the hindwing eyes snap open and glare at you
    heavy: [['deathmothGlare', {}], ['quake', { n: 2, color: '#b23a5a' }], ['dust', { n: 10, color: '#e0b46a' }]],
    // a block: the book snaps shut in front of it and loose pages fly
    block: [['deathmothTome', {}], ['burst', { n: 6, glyph: 'page', size: 0.6, spin: -160 }]],
    shield: [['bubble', {}], ['deflect', { n: 6, glyph: 'page' }]],
    wind: [['heart', {}], ['drops', { n: 8, glyph: 'page', size: 0.4, color: '#fff1cf', from: 8, to: 50 }], ['dust', { n: 6, y: 34, color: '#e0b46a' }]],
    ko: [['speedlines', { color: '#f2c879', n: 32, rot: -14 }], ['flash', { y: 63, size: 36 }], ['deathmothScales', { at: 200 }], ['deathmothPages', { at: 820 }],
      ['deathmothPin', { at: 1300 }], ['ring', { at: 1400, color: '#f2c879', scale: 2.4, top: 63, width: 4 }], ['dust', { at: 1420, n: 12, color: '#9a8670' }],
      ['drops', { at: 1500, n: 14, glyph: 'page', size: 0.6, color: '#f6e6c4' }]],
    koMs: 2500, koPeak: 1400,
    body: { hit: 'flicker', crit: 'jolt', sharpen: 'carve', strike: 'deathmothProbe', heavy: 'deathmothShriek', block: 'stumble', shield: 'ricochet', wind: 'shrink', ko: 'pinned' },
  },
  // the proboscis lunges out of the box and DRINKS your heart: its life runs back up the line to the moth
  // its proboscis shoots out of its mouth to the heart, pierces it and drinks it back up the tube (phase 3: from the
  // skull's jaw); `from` = the mouth per phase (fractions of the boss box from its center)
  assault: { travel: 'tube', impact: 'sip', from: { 1: [0, -0.22], 2: [0.01, -0.13], 3: [0, 0.3] } },
  body: {
    strike: {
      // it draws back, then darts head first at the camera on the uncoiling proboscis and snaps back
      deathmothProbe: '0% { transform: none } 22% { transform: translateY(-8px) scale(.95, 1.03) } 40% { transform: translate(2px, 12px) scale(1.2) } 52% { transform: translate(-2px, 8px) scale(1.14) } 74% { transform: translateY(2px) scale(1.03) } 100% { transform: none }',
    },
    heavy: {
      // the shriek: it swells up wide, shivering with the sound, and leans at you
      deathmothShriek: '0% { transform: none } 18% { transform: translateY(4px) scale(.94) } 34% { transform: translateY(-6px) scale(1.26, 1.16) } 40% { transform: translate(-3px, -6px) scale(1.28, 1.17) } 46% { transform: translate(3px, -6px) scale(1.27, 1.17) } 52% { transform: translate(-3px, -5px) scale(1.28, 1.16) } 58% { transform: translate(3px, -4px) scale(1.24, 1.14) } 76% { transform: translateY(-1px) scale(1.06) } 100% { transform: none }',
    },
  },
}
