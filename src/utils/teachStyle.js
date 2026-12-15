// DECK TEACHING STYLES (pure, tested by teachStyle.test.js). Design: docs/plans/2026-12-15-deck-styles-design.md;
// runbook: docs/deck-styles-guide.md. The owner (2026-12-15): every deck gets a question style, on every creation path.
//
// Style vs goal: the card's GOAL (utils/questionGoal.js) says WHAT the learner must reach; the deck's STYLE says HOW
// questions are framed (the situation, the hint, where wrong options come from, how answers are graded, the
// choice-only form). A style never chooses what is asked, and no style id equals a goal id.
//
// THE ONE DOOR: a deck's style is read only through deckTeachStyle / deckStyleInfo here. Never read the record's
// teachStyle field anywhere else (a scan test enforces it). Older decks and records from newer builds read through
// the same resolver; nothing is ever written back by a read.
import { stripAiDashes } from './dashes.js'

export const TEACH_STYLES = ['language', 'scenario', 'worked', 'identify', 'exact', 'general', 'custom']
// The styles a subject (non-language) deck may hold; `language` is decided by the record's type alone.
export const SUBJECT_STYLES = ['scenario', 'worked', 'identify', 'exact', 'general', 'custom']
export const STYLE_SOURCES = ['ai', 'user', 'course']
export const GRADINGS = ['meaning', 'result', 'wording']
const CUSTOM_PARTS = ['name', 'early', 'middle', 'mature', 'hint', 'options', 'grading', 'trap', 'choiceOnly']
const CUSTOM_MAX = 200

const str = (v) => String(v ?? '').replace(/\s+/g, ' ').trim()
const isLanguageRecord = (r) => (r?.type || 'general') === 'language'

// A style written by a model or an older/newer build (" Scenario. ", "WORKED") → a known id, or ''.
export function shapeTeachStyle(v) {
  const s = str(v).toLowerCase().replace(/[^a-z]/g, '')
  return TEACH_STYLES.includes(s) ? s : ''
}

// ── what each style does ─────────────────────────────────────────────────────────────────────────────────────────
// Stage = where the card sits on the question ladder: early (tiers 0-1), middle (2-3), mature (4-5).
export const stageOf = (tier) => {
  const t = Number.isFinite(Number(tier)) ? Math.round(Number(tier)) : 2
  return t <= 1 ? 'early' : t <= 3 ? 'middle' : 'mature'
}
// Prompt text only (English, like every prompt rule; the learner never reads it). No dashes (the app's rule).
const STYLE_SPEC = {
  language: {
    label: 'language',
    use: 'learning a language: vocabulary, expressions, grammar, characters',
    early: 'show the meaning (and the card\'s example when it has one) and ask for the word',
    middle: 'a fresh sentence with a gap that only this word fills',
    mature: 'a collocation, the right register, or the other direction (meaning from the word in a new sentence)',
    hint: 'the app adds the prefix hint itself; add only a sense cue that rules out synonyms',
    options: 'studied words of the same kind sharing the shown prefix, the learner\'s past wrong answers, other forms only when the sentence forces one',
    grading: 'meaning',
    trap: 'a synonym also fits the cue; the learner is asked to recite a rule instead of using it',
    choiceOnly: 'pick the word that fills the gap; with too few fair options, pick the meaning of the shown word',
  },
  scenario: {
    label: 'scenario',
    use: 'certifications, medicine, nursing, law, first aid, management, soft skills, driving, pilot or sailing theory, chess',
    early: 'what it does, or name it from its features',
    middle: 'a two line case told through what someone SEES or reports (a symptom, a log line, a request), never the card\'s own wording: which one applies here',
    mature: 'decide or prioritise when one detail of the case changes, or troubleshoot',
    hint: 'a class cue (the layer, body system, area of law, phase of flight), never letters',
    options: 'sibling items of the same deck and close differentials, or plausible but worse actions a real newcomer would take; every option the same length and form as the right one',
    grading: 'meaning',
    trap: 'two answers are defensible (pin the case to the deck\'s stated standard); past tier 1 the case only rewords the card\'s back so the name comes back; the right option is the only long or reasoned one; a wrong option nobody would ever choose',
    choiceOnly: 'pick the best action, or the item that applies to the case',
  },
  worked: {
    label: 'worked',
    use: 'maths, statistics, physics, chemistry, programming, accounting, music theory spelling',
    early: 'apply it once to small, friendly numbers and ask for the RESULT (a number, a value, an output)',
    middle: 'compute it in a short everyday case, or predict the output',
    mature: 'a short word problem that needs it, or find the wrong step in a worked attempt',
    hint: 'the quantity asked for, or the first step, never digits of the result',
    options: 'the results real learners get from real slips in THIS problem (a swapped variable, dividing by the wrong value, off by one, a sign error, a unit mix up), each stated in the same form and length as the right result',
    grading: 'result',
    trap: 'heavy arithmetic becomes the test instead of the idea; the learner must type a setup, a formula or an expression instead of a result (equivalent forms would be marked wrong)',
    choiceOnly: 'pick the result; every wrong option is the result of a named slip',
  },
  identify: {
    label: 'identify',
    use: 'history, geography, flags, biology, anatomy, art history, birds, plants, wine, signs',
    early: 'name it from a description (or the card\'s picture or sound)',
    middle: 'name it from at most TWO of its traits, freshly worded (never the card\'s own sentence), so it must be told from its neighbours',
    mature: 'name it from the ONE trait on the card that sets it apart from a close neighbour, or from a classmate\'s claim that mixes it up with that neighbour; the answer is still its name, using ONLY what the card states',
    hint: 'ONE more trait from the card that the question did not show (never a fact the card lacks, never a word already on screen, never letters); none when the card has no trait left',
    options: 'neighbours in space or time, far enough apart to tell apart, never one the question already rules out; each option names ONE different item',
    answer: 'type "recall"; acceptedAnswers = the name in its usual forms (with and without an article or a word like "river")',
    grading: 'meaning',
    trap: 'past tier 1 the question restates the card\'s back so the name comes straight back; it asks for facts the card never gives; the answer\'s name appears in more than one option; isolated trivia; options so close only a specialist could tell; an exact year asked when the card is not about a date',
    choiceOnly: 'pick among neighbours in space or time',
  },
  exact: {
    label: 'exact',
    use: 'text learned word for word: scripture, poems, quotes, play lines, fixed definitions',
    early: 'most of the line shown with its last words missing: type the rest (accepted: the missing words AND the whole line)',
    middle: 'only its first word or two shown: type the whole line',
    mature: 'from its reference alone (title and line number, or the line before it when the card gives it), no words of the line shown: type the whole line. Accepted answers: the missing words AND the whole line',
    hint: 'the NEXT whole word not shown yet (never words already on screen, never letters); none when nothing is left to give',
    options: 'close misquotes of the right line (one word changed) and neighbouring lines, every one starting with the words already shown, all the same length',
    grading: 'wording',
    trap: 'a paraphrase is accepted as the passage; the question is open (an explanation) or has no accepted answer, when only the exact words count; the question opens on who said it instead of the words',
    choiceOnly: 'pick the true next line among neighbouring lines',
  },
  general: {
    label: 'general',
    use: 'anything else: cooking, philosophy, economics, psychology, a vague topic',
    early: 'what it is',
    middle: 'which one fits this need',
    mature: 'tell it from its siblings, or apply it',
    hint: 'a sense cue only',
    options: 'sibling items of the same deck',
    grading: 'meaning',
    trap: '',
    choiceOnly: 'pick the right item among siblings of the same deck',
  },
}
export const styleSpec = (id) => STYLE_SPEC[id] || null

// ── custom styles ────────────────────────────────────────────────────────────────────────────────────────────────
// A hint that names letters or a length gives the answer away (the owner: no letter counts anywhere).
const LETTER_HINT = /\b(letters?|initials?|characters?|length|spelled|spelling|starts? with|first (?:few )?(?:letters?|characters?)|letras?|inicial|longitud|lettres?|longueur)\b|字数|文字数|首字母|頭文字|字母/iu
const clip = (s) => {
  const t = str(stripAiDashes(String(s ?? ''))).replace(/[—–]/g, ', ')
  return t.length > CUSTOM_MAX ? t.slice(0, CUSTOM_MAX).replace(/\s+\S*$/, '').trim() : t
}
// A custom style from a model (or a record) → every part present and capped, or null when nothing usable came.
// Missing or bad parts are filled from `general`; at least two of the three stages must be the model's own.
export function shapeCustomStyle(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const g = STYLE_SPEC.general
  const own = ['early', 'middle', 'mature'].filter((k) => clip(raw[k]).length >= 4)
  if (own.length < 2) return null
  const out = {}
  for (const k of CUSTOM_PARTS) {
    if (k === 'grading') { const v = str(raw.grading).toLowerCase(); out.grading = GRADINGS.includes(v) ? v : 'meaning'; continue }
    let v = clip(raw[k])
    if (k === 'hint' && LETTER_HINT.test(v)) v = ''
    out[k] = v || (k === 'name' ? 'custom' : g[k] || '')
  }
  return out
}

// ── THE RESOLVER ─────────────────────────────────────────────────────────────────────────────────────────────────
// record → { id, source, custom }:
//   a language record → language (never stored); a valid stored pick → it (source ai | user | course);
//   else the keyword guess from the description and name (source 'guess'); nothing found → general ('default').
// A stored `language` on a subject deck (switched back from a language) is ignored; a stored `custom` without a
// usable customStyle falls to the guess. Nothing is written.
export function deckStyleInfo(record) {
  if (isLanguageRecord(record)) return { id: 'language', source: 'type', custom: null }
  const stored = shapeTeachStyle(record?.teachStyle)
  if (stored && SUBJECT_STYLES.includes(stored)) {
    const src = STYLE_SOURCES.includes(record?.teachStyleSource) ? record.teachStyleSource : 'ai'
    if (stored !== 'custom') return { id: stored, source: src, custom: null }
    const custom = shapeCustomStyle(record?.customStyle)
    if (custom) return { id: 'custom', source: src, custom }
  }
  const guess = guessTeachStyle({ description: record?.description, name: record?.ankiDeck || record?.name })
  return guess ? { id: guess, source: 'guess', custom: null } : { id: 'general', source: 'default', custom: null }
}
export const deckTeachStyle = (record) => deckStyleInfo(record).id

// The patch that STORES a pick (creation JSON, the deck.style job, the picker, a course). Bad input → null (store
// nothing). A custom pick needs a usable custom style.
export function teachStylePatch(style, source, customStyle) {
  const id = shapeTeachStyle(style)
  if (!id || !SUBJECT_STYLES.includes(id) || !STYLE_SOURCES.includes(source)) return null
  if (id === 'custom') {
    const custom = shapeCustomStyle(customStyle)
    return custom ? { teachStyle: 'custom', teachStyleSource: source, customStyle: custom } : null
  }
  return { teachStyle: id, teachStyleSource: source }
}
// The style part of a NEW record (createMode, Studio, a course): {} when the record is a language or the pick is
// unusable (the resolver then guesses).
// `reply`: a model's JSON ({ teachStyle, customStyle }); `style`: a declared id (a course).
export function creationStylePatch({ isLanguage = false, reply = null, style, source = 'ai' } = {}) {
  if (isLanguage) return {}
  return teachStylePatch(style ?? reply?.teachStyle, source, reply?.customStyle) || {}
}
// Ebi Studio: a create takes the spec's pick; an EDIT keeps the deck's pick unless the spec names another one.
export function studioStylePatch(spec, existing, isLanguage) {
  if (isLanguage) return {}
  const id = shapeTeachStyle(spec?.teachStyle)
  if (!id) return {}
  // An edit is shown the RESOLVED style (a guess included): echoing it back is no change, so a guess is never stored
  // as a pick and a learner's own pick is never relabelled. Only a different style is written.
  if (existing && id !== 'custom' && id === deckTeachStyle(existing)) return {}
  return teachStylePatch(id, 'ai', spec?.customStyle) || {}
}

// EVERY WAY A DECK RECORD IS CREATED (the runbook docs/deck-styles-guide.md). Keys are the App.jsx functions that
// mint a record id; a scan (teachStyleScan.test.js) fails a mintModeId( call outside them, so a new path must be
// listed here and say where its style comes from.
export const DECK_CREATION_PATHS = {
  selectDeck: 'a new subdeck copies its parent record (its stored pick too); else the one-time deck.style job; else the guess',
  createMode: 'the "teachStyle" field of the same creation reply (catalogue in the prompt)',
  createCourseMode: 'the course\'s declared style (career.js CAREERS `style`, source course)',
  buildModeFromSpec: 'Ebi Studio (applyStudioSpec): the "teachStyle" field of the spec; an edit keeps the pick unless the spec names another',
}

// The style a patch from teachStylePatch / parseStylePick sets ('' when none), so callers never read the field.
export const patchStyle = (patch) => shapeTeachStyle(patch?.teachStyle) || ''
// A changed description drops a pick Ebi made (so it is made again); the learner's own pick stays.
export function descriptionChangePatch(record) {
  if (!record || record.teachStyleSource === 'user' || record.teachStyleSource === 'course' || !record.teachStyle) return null
  return { teachStyle: undefined, teachStyleSource: undefined, customStyle: undefined }
}
// Who picked it, for "How this deck teaches": 'ai' | 'user' | 'course' | 'auto' (type, guess, default).
export const styleSourceKind = (record) => {
  const s = deckStyleInfo(record).source
  return STYLE_SOURCES.includes(s) ? s : 'auto'
}

// ── the keyword guess (no AI call; for no key, older decks, and before a pick lands) ──────────────────────────────
// Data, four locales. Latin words match on word boundaries; CJK on substrings. `exact` only from a STRONG word.
const GUESS_TABLE = [
  ['exact', [
    // Only words that say the TEXT itself is learned: "poems" or "scripture" alone can be an analysis or history deck.
    'verbatim', 'word for word', 'recite', 'reciting', 'recitation', 'memorize the text', 'memorise the text', 'by heart',
    'bible verse', 'bible verses', 'memory verse', 'memory verses', 'play lines', 'my lines', 'monologue',
    'palabra por palabra', 'al pie de la letra', 'recitar', 'de memoria', 'versículos de memoria',
  ], ['背诵', '背下', '暗唱', '暗記する文', '台詞', '台词']],
  ['scenario', [
    'certification', 'certifications', 'certified', 'comptia', 'security+', 'network+', 'a+', 'ccna', 'cissp', 'aws', 'azure',
    'medicine', 'medical', 'nursing', 'nurse', 'pharmacology', 'pharmacy', 'clinical', 'diagnosis', 'emt', 'paramedic',
    'law school', 'contract law', 'criminal law', 'legal', 'bar exam', 'first aid', 'cpr', 'management', 'leadership', 'sales', 'soft skills', 'negotiation',
    'customer service', 'driving', "driver's license", 'driving test', 'pilot', 'aviation', 'flight', 'sailing', 'chess',
    'certificación', 'medicina', 'enfermería', 'farmacología', 'derecho', 'primeros auxilios', 'liderazgo', 'ventas',
    'conducir', 'piloto', 'aviación', 'ajedrez',
  ], ['认证', '医学', '护理', '药理', '法律', '急救', '管理', '驾驶', '飞行', '国际象棋', '資格', '医療', '看護', '薬理', '法律', '救急', '運転', '操縦', 'チェス']],
  ['worked', [
    'math', 'maths', 'mathematics', 'algebra', 'calculus', 'geometry', 'trigonometry', 'statistics', 'probability', 'physics', 'circuits', 'electronics',
    'chemistry', 'programming', 'coding', 'python', 'javascript', 'java', 'sql', 'algorithms', 'accounting',
    'bookkeeping', 'music theory', 'intervals', 'chords',
    'matemáticas', 'álgebra', 'cálculo', 'estadística', 'física', 'química', 'programación', 'contabilidad', 'teoría musical',
  ], ['数学', '代数', '微积分', '统计', '物理', '化学', '编程', '会计', '乐理', '統計', '微分', 'プログラミング', '会計', '簿記', '音楽理論']],
  ['identify', [
    'history', 'geography', 'capitals', 'capital cities', 'flags', 'countries', 'biology', 'anatomy', 'art history', 'painters',
    'paintings', 'artists', 'bird', 'birds', 'birding', 'plant', 'plants', 'tree', 'trees', 'mushroom', 'mushrooms', 'wine', 'wines', 'sign language', 'road signs',
    'traffic signs', 'constellations', 'dinosaurs',
    'historia', 'geografía', 'capitales', 'banderas', 'países', 'biología', 'anatomía', 'historia del arte', 'aves',
    'pájaros', 'plantas', 'árboles', 'vino', 'vinos', 'lengua de señas',
  ], ['历史', '地理', '首都', '国旗', '生物', '解剖', '美术史', '鸟类', '植物', '葡萄酒', '手语', '歴史', '地理', '国旗', '解剖', '美術史', '野鳥', '植物', 'ワイン', '手話']],
]
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const GUESS_RE = GUESS_TABLE.map(([id, words, cjk]) => ({
  id,
  // A word ends where no letter or digit follows (so "law" never matches "lawn", "a+" never "a+b").
  re: new RegExp(`(?<![\\p{L}\\p{N}])(?:${words.map(esc).join('|')})(?![\\p{L}\\p{N}])`, 'iu'),
  cjk,
}))
export function guessTeachStyle({ description = '', name = '' } = {}) {
  const text = `${str(name).replace(/::/g, ' ')} ${str(description)}`.toLowerCase()
  if (!text.trim()) return ''
  for (const { id, re, cjk } of GUESS_RE) {
    if (re.test(text) || cjk.some((w) => text.includes(w))) return id
  }
  return ''
}

// ── prompt lines ─────────────────────────────────────────────────────────────────────────────────────────────────
// The style's framing for one question, placed right after goalLine. '' for general (today's behaviour unchanged).
// Framing, hint and option rules only: the GOAL still decides what is tested, and the fixed rules (leak, hint, the
// teaching style) win over these notes.
export function styleLine(style, goal = '', tier = 2, custom = null) {
  const spec = style === 'custom' ? shapeCustomStyle(custom) : STYLE_SPEC[style]
  // general and language add nothing: language decks are already framed by the ladder, the goal and the language rules
  // (a second, looser language line contradicted the ladder at tiers 2 and 4).
  if (!spec || style === 'general' || style === 'language') return ''
  const stage = stageOf(tier)
  const head = style === 'custom'
    ? `DECK NOTES (a style designed for this deck, "${spec.name}"; the rules above win where they disagree):`
    : `THE DECK STYLE (${spec.label}):`
  const parts = [
    `${head} it only FRAMES the question; the card's goal and tier above decide what is tested. At this tier, ${spec[stage]}.`,
    spec.hint && style !== 'language' ? `Hint, if any: ${spec.hint}.` : '',
    spec.answer ? `Answer: ${spec.answer}.` : '',
    spec.trap ? `Avoid: ${spec.trap}.` : '',
  ]
  return parts.filter(Boolean).join(' ')
}
// Where wrong options come from (choice planning and the options prompt).
export function styleOptionsLine(style, custom = null) {
  const spec = style === 'custom' ? shapeCustomStyle(custom) : STYLE_SPEC[style]
  // + what the judge failed on real options: a right option that stands out by length or reasoning, a wrong one nobody
  // would choose, the answer's name in two options.
  return spec && style !== 'general' && style !== 'language'
    ? `Wrong options for this deck: ${spec.options}. Each wrong option is a mistake a real learner makes, in the same form and about the same length as the right one (the right one never stands out by length, detail or reasoning), and the answer itself appears in no other option.`
    : ''
}
// The same from a feature subject (ctx.subject.deckStyle = deckStyleInfo, or courseStyle on a course map).
export function subjectOptionsLine(subject) {
  const ds = subject?.deckStyle
  return ds && !subject?.isLanguage ? styleOptionsLine(ds.id, ds.custom) : ''
}
// The trap the review pass rejects for this deck ('' for general).
export function styleReviewLine(style, custom = null) {
  const spec = style === 'custom' ? shapeCustomStyle(custom) : STYLE_SPEC[style]
  return spec && spec.trap && style !== 'general' && style !== 'language' ? `- For this deck (${style === 'custom' ? spec.name : spec.label} style), reject a question where ${spec.trap}.` : ''
}
// The card goal used when a card's shape says nothing clearer (utils/questionGoal.js `fallback`): a line of a text
// learned word for word is a FACT to reproduce, a worked problem's rule is a FORMULA to apply; '' = the usual concept.
// (identify: the answer is the item's name from its traits at every tier; a "concept" goal would forbid exactly that.)
const GOAL_FALLBACK = { exact: 'fact', worked: 'formula', identify: 'fact' }
export function styleGoalFallback(style) { return GOAL_FALLBACK[shapeTeachStyle(style)] || '' }
export function subjectGoalFallback(subject) {
  return subject?.deckStyle && !subject?.isLanguage ? styleGoalFallback(subject.deckStyle.id) : ''
}
// The same for a feature subject (the Legends and raid review pass, legends/prompt.js buildQuizCheckPrompt).
export function subjectReviewLine(subject) {
  const ds = subject?.deckStyle
  return ds && !subject?.isLanguage ? styleReviewLine(ds.id, ds.custom) : ''
}
// How answers are graded: 'meaning' (today), 'result' (worked: the final value decides) or 'wording' (exact passages).
export function styleGrading(style, custom = null) {
  if (style === 'custom') return shapeCustomStyle(custom)?.grading || 'meaning'
  return STYLE_SPEC[style]?.grading || 'meaning'
}
// The grader's extra rule ('' unless the deck grades on WORDING: exact passages, or a custom style asking for it).
// Decided in the design: on a passage question the wording is the point, so a different word is a miss; a spelling
// slip making no other word is Hard; case and punctuation never count; other questions keep the understanding rule.
export const WORDING_GRADE_RULE = '- WORD FOR WORD (this deck teaches a text by heart): on a question asking for the text\'s own words (the next phrase or line, a passage from its reference), the exact wording IS the answer. A different word (even a synonym), a missing word or an extra word is INCORRECT: the feedback quotes the right words and names where the answer differs. A spelling slip that makes no other word is CORRECT with ONE note {"type": "correction", "penalize": true} naming the right spelling. Capital letters and punctuation never matter. A question about who wrote it, where it comes from or what it means is graded on understanding as usual.'
export function styleGradingRule(style, custom = null) {
  return styleGrading(style, custom) === 'wording' ? WORDING_GRADE_RULE : ''
}
// The same for a feature subject (fight graders: kit/fightJudge.js tierJudgeLine).
export function subjectGradingRule(subject) {
  const ds = subject?.deckStyle
  return ds && !subject?.isLanguage ? styleGradingRule(ds.id, ds.custom) : ''
}
// The appeal's line for such a deck: an appeal never turns a paraphrase into the passage.
export function styleAppealRule(style, custom = null) {
  return styleGrading(style, custom) === 'wording'
    ? 'This deck teaches a text WORD FOR WORD: on a question asking for the text\'s own words, a paraphrase or a synonym is NOT correct (a spelling slip that makes no other word is); capital letters and punctuation never matter.'
    : ''
}

// The choice-only form (the token-saving mode: multiple choice, no AI grading).
export function styleChoiceForm(style, custom = null) {
  const spec = style === 'custom' ? shapeCustomStyle(custom) : STYLE_SPEC[style]
  return (spec || STYLE_SPEC.general).choiceOnly
}
// The question-reuse signature suffix: '' for general (old saved sets stay), else |ts:<style> (custom: + a hash of its
// parts, so editing the custom style retires its sets).
export function styleSignature(style, custom = null) {
  const id = shapeTeachStyle(style)
  if (!id || id === 'general') return ''
  if (id !== 'custom') return `|ts:${id}`
  const c = shapeCustomStyle(custom)
  if (!c) return ''
  let h = 2166136261
  for (const ch of JSON.stringify(c)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0 }
  return `|ts:custom:${h.toString(36)}`
}

// THE ONE-TIME PICK (job deck.style): a subject deck with no stored style, a key and a description of 4+ words.
export const STYLE_PICK_MIN_WORDS = 4
export function needsStylePick(record) {
  if (!record || isLanguageRecord(record)) return false
  const src = deckStyleInfo(record).source
  if (src !== 'guess' && src !== 'default') return false
  return str(record.description).split(' ').filter((w) => /\p{L}|\p{N}/u.test(w)).length >= STYLE_PICK_MIN_WORDS
}
// `custom`: the learner asked Ebi to DESIGN one ("Let Ebi design one"): the built-ins are examples only.
export function buildStylePickPrompt({ name = '', description = '', custom = false } = {}) {
  return [
    `A learner's flashcard deck "${str(name).slice(0, 120)}". What it is about, in their words: "${str(description).slice(0, 600) || '(no description)'}"`,
    '',
    custom ? 'Design a question style made for THIS deck. These built-in styles are examples of what a style says:' : 'Pick how this deck\'s quiz questions are best framed, one of:',
    styleCatalogue(),
    '',
    custom
      ? 'Return ONLY JSON: {"teachStyle": "custom", "customStyle": {...}} with every part of customStyle filled for this deck.'
      : 'Return ONLY JSON: {"teachStyle": "<one id>"} (with "customStyle" only for "custom").',
  ].join('\n')
}
// parsed: the reply through parseAiJson → the patch to store, or null (unreadable, unknown, language).
export const parseStylePick = (parsed) => (parsed && typeof parsed === 'object' ? teachStylePatch(parsed.teachStyle ?? parsed.style, 'ai', parsed.customStyle) : null)

// The catalogue a model picks from (createMode, Studio, the deck.style job): one line per subject style.
export function styleCatalogue() {
  return SUBJECT_STYLES.filter((s) => s !== 'custom').map((s) => `- "${s}": ${STYLE_SPEC[s].use}. Early: ${STYLE_SPEC[s].early}; later: ${STYLE_SPEC[s].mature}.`)
    .concat('- "custom": only when none of the above fits; then also return "customStyle": {"name", "early", "middle", "mature", "hint", "options", "grading": "meaning" | "result" | "wording", "trap", "choiceOnly"} (each one short sentence; a hint never names letters or a length).')
    .join('\n')
}
