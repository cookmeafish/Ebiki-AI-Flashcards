// FINALCURTAIN (the Final Curtain, DRAFT): this raid boss's own fight moments, in one place (impact/bosses/README.md
// says how the files fit).
//   style    its impact style (the shape is documented at the top of impact/styles.js)
//   assault  its attack on the player when it takes a heart (impact/assault.js: travel + impact, unique per boss)
// Its own drawn parts and the drawing's moves in every moment live in ./finalcurtain.parts.jsx; its ability effects,
// its attack on the player's drawing side and its fallen pose in fx/finalcurtain.jsx.
// Two colors: antique gold (the cornice, the teeth) and deep plum velvet. Glyph: a gold tassel.
// The knockout (2400 ms, climax 1300): struck wide-eyed, it shudders while its gilt teeth come loose and fall, then the
// curtain falls: both velvet panels drop shut over it (a shockwave as they meet), the rail breaks loose and drops at
// one end, the velvet slumps, the eye shuts, the gloves go limp, phase 3's gilt head drops on its neck; gold dust
// settles (impact/body.js KO_FRAMES.finalBow: a last deep bow that sags and holds).
export default {
  style: {
    color: '#e6c35c', accent: '#4a1d3f', glyph: 'tassel',
    // P3's gilt head sits low and left: powers play over the drape on the right, never on the face
    powerStage: { 3: { left: 0.55, width: 0.45, height: 0.45 } },
    // a hit knocks gold dust off the cornice and the velvet shivers
    hit: [['sparks', { n: 8, color: '#ffd36b', width: 0.8 }], ['dust', { n: 6, color: '#b8892b' }]],
    // a critical: tassels fly and a gold starburst
    crit: [['burst', { n: 9, spin: 200, size: 0.7 }], ['starburst', { points: 8, inner: 0.4, spin: 90 }], ['glint', {}]],
    // a Sharpened blade slashes the velvet
    sharpen: [['blade', { angle: -30, n: 2, color: '#fff1c2', fan: 20 }], ['drops', { n: 7, size: 1.6, color: '#c8679f' }]],
    // its strike: the reaching glove lashes out and gilt claw rakes tear out of its fingertips at you
    strike: [['finalcurtainClaws', {}], ['vignette', { color: '#4a1d3f' }]],
    // its heavy blow: its own amber eye swells and glares, footlight beams out of it at you, the house shakes
    heavy: [['finalcurtainGlare', {}], ['quake', { n: 2, color: '#b8892b' }], ['dust', { n: 8, color: '#e6c35c' }]],
    // a block: the curtain closes and a velvet fold swallows the blow
    block: [['finalcurtainSwish', {}], ['burst', { n: 5, size: 0.55, spin: -140 }]],
    shield: [['bubble', {}], ['deflect', { n: 5 }]],
    wind: [['heart', {}], ['drops', { n: 7, size: 0.45, color: '#ffd36b', from: 8, to: 50 }], ['dust', { n: 6, y: 34, color: '#e6c35c' }]],
    ko: [['speedlines', { color: '#e6c35c', n: 30, rot: 10 }], ['flash', { y: 45, size: 34 }], ['finalcurtainTeeth', { at: 250 }], ['finalcurtainDrop', { at: 700 }],
      ['ring', { at: 1300, color: '#e6c35c', scale: 2.3, top: 50, width: 4 }], ['dust', { at: 1320, n: 12, color: '#b8892b' }],
      ['drops', { at: 1400, n: 10, size: 0.6, color: '#ffd36b' }]],
    koMs: 2400, koPeak: 1300,
    body: { hit: 'wobble', crit: 'whiplash', sharpen: 'sever', strike: 'finalcurtainLash', heavy: 'loom', block: 'jar', shield: 'rebuff', wind: 'sway', ko: 'finalBow' },
  },
  // its gloved arm reaches out of the velvet on a long plum sleeve, low under the hearts, and the gilt claws close on
  // the heart and pluck it back to the curtain; `from` = the reaching glove per phase (fractions of the boss box from its
  // center)
  body: {
    strike: {
      // the lash: a small gather back, then the whole curtain leans hard TOWARD the hearts (right) with the reaching
      // glove and swings back; never out past the left edge (phase 3's gilt head sits there)
      finalcurtainLash: '0% { transform: none } 22% { transform: translateX(-3px) rotate(-2deg) scale(.98) } 46% { transform: translateX(14px) rotate(3deg) scale(1.08) } 60% { transform: translateX(10px) rotate(2deg) scale(1.05) } 80% { transform: translateX(2px) rotate(.5deg) } 100% { transform: none }',
    },
  },
  assault: { travel: 'reach', impact: 'pluck', from: { 1: [0.4, 0.12], 2: [0.42, -0.36], 3: [0.42, 0.36] } },
}
