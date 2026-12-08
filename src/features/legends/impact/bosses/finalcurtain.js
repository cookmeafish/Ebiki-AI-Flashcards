// FINALCURTAIN (the Final Curtain, DRAFT): this raid boss's own fight moments, in one place (impact/bosses/README.md
// says how the files fit).
//   style    its impact style (the shape is documented at the top of impact/styles.js)
//   assault  its attack on the player when it takes a heart (impact/assault.js: travel + impact, unique per boss)
// Its own drawn parts live in ./finalcurtain.parts.jsx; its ability effects and fallen pose in fx/finalcurtain.jsx.
// Two colors: antique gold (the cornice, the teeth) and deep plum velvet. Glyph: a gold tassel.
// The knockout (2400 ms, climax 1300): struck, its gilt teeth come loose and fall, then both velvet panels drop shut
// over it like a final curtain (a shockwave as they meet), gold dust settles and tassels fall (impact/body.js
// KO_FRAMES.finalBow: a last deep bow that sags and holds).
// A first draft of the fight look (simple shapes in its own colors): a reviewer judges it later.
export default {
  style: {
    color: '#e6c35c', accent: '#4a1d3f', glyph: 'tassel',
    // a hit knocks gold dust off the cornice and the velvet shivers
    hit: [['sparks', { n: 8, color: '#ffd36b', width: 0.8 }], ['dust', { n: 6, color: '#b8892b' }]],
    // a critical: tassels fly and a gold starburst
    crit: [['burst', { n: 9, spin: 200, size: 0.7 }], ['starburst', { points: 8, inner: 0.4, spin: 90 }], ['glint', {}]],
    // a Sharpened blade slashes the velvet
    sharpen: [['blade', { angle: -30, n: 2, color: '#fff1c2', fan: 20 }], ['drops', { n: 5, size: 0.7, color: '#7a3a66' }]],
    // its strike: a white opera glove sweeps out of the velvet at you, gilt claws first
    strike: [['finalcurtainSweep', {}], ['vignette', { color: '#4a1d3f' }]],
    // its heavy blow: the amber eye flares wide and glares, the house shakes
    heavy: [['finalcurtainGlare', {}], ['quake', { n: 2, color: '#b8892b' }], ['dust', { n: 8, color: '#e6c35c' }]],
    // a block: a velvet panel swings across in front of it and swallows the blow
    block: [['finalcurtainSwish', {}], ['burst', { n: 5, size: 0.55, spin: -140 }]],
    shield: [['bubble', {}], ['deflect', { n: 5 }]],
    wind: [['heart', {}], ['drops', { n: 7, size: 0.45, color: '#ffd36b', from: 8, to: 50 }], ['dust', { n: 6, y: 34, color: '#e6c35c' }]],
    ko: [['speedlines', { color: '#e6c35c', n: 30, rot: 10 }], ['flash', { y: 45, size: 34 }], ['finalcurtainTeeth', { at: 250 }], ['finalcurtainDrop', { at: 700 }],
      ['ring', { at: 1300, color: '#e6c35c', scale: 2.3, top: 50, width: 4 }], ['dust', { at: 1320, n: 12, color: '#b8892b' }],
      ['drops', { at: 1400, n: 10, size: 0.6, color: '#ffd36b' }]],
    koMs: 2400, koPeak: 1300,
    body: { hit: 'wobble', crit: 'whiplash', sharpen: 'sever', strike: 'swipe', heavy: 'loom', block: 'jar', shield: 'rebuff', wind: 'sway', ko: 'finalBow' },
  },
  // the gloved claws sweep out in an arc to the heart and rake it
  assault: { travel: 'arc', impact: 'claws' },
}
