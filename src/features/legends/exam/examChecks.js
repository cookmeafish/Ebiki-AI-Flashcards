// THE DETERMINISTIC CHECKS of an exam question (pure, tested; docs/plans/2026-11-16-exam-format-questions.md D3.2):
// C1 to C25 as written there (C24 and C25 warn only), shared by the bank build (dev/careers/build-bank.mjs) and, later, the live writer, so
// the two can never disagree. Checks code cannot do (grammar parallelism, one family of terms, renamed copies, the
// partly flags being right, a plain deciding detail) are the reviewer's pass 3 checklist, never pretended here.
//
// A finding = { check: 'C9', level: 'fail' | 'warn', id, msg }. `checkQuestion(q, ctx)` runs the per-question checks,
// `checkSet(questions, ctx)` the ones across questions (rates, duplicates, the per-card mix). C19 (own words) and C21
// (stamps) need the outline and SHA-256, which only the build has: they take those as injected functions.
// `ctx` = courseIndex(pkg) plus optional `headingsFor(obj) → Set<string>` (C20).
import { shapeExamQuestion, cardSig, sentences } from './examQuestion.js'

// fold(x) = NFKC, lower case, every non-letter and non-digit a space, spaces collapsed.
export const fold = (x) => String(x ?? '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const tokens = (x) => fold(x).split(' ').filter(Boolean)
const letterCount = (x) => (fold(x).match(/\p{L}/gu) || []).length

// Common English words of 5+ letters that never count as content words (C10, C13).
export const STOP_WORDS = new Set(`about above across actually after again against almost along already although always among
amount another answer anyone anything appear apply around asked aside based because become becomes before begin behind being
below best better between beyond bring brings cannot cause certain change clear close comes could daily describe described
describes during early either enough entire every everyone everything exact example except fully further given going great
group happen happens having however include included includes including indeed inside instead itself large later least leave
likely little longer lower makes maybe means might minor month months moves never newer nothing notice number often option
options order other others otherwise outside overall perhaps place placed point possible prior quite rather really reason
recent right scenario second seems seven several shall short should shown shows similar since single small something sometimes
soon start state statement statements still such taken takes their theirs them themselves there thereby therefore these thing
things think third those though three through today together total toward towards under unless until upper usual usually
value various wants whatever when where whether which while whole whose within without would years yesterday young
following question questions correct describe describes describing likely mostly first next best
`.split(/\s+/).filter(Boolean))

export const ASK_OPENERS = ['Which of the following', 'Which', 'What should', 'What', 'How should', 'Where should', 'When should', 'Who should']
// Capitalized tokens that are plain words, not acronyms (C14).
export const PLAIN_CAPS = new Set(['IT', 'ID', 'PC', 'USB', 'OK', 'TV', 'CEO', 'CFO', 'HR', 'AM', 'PM', 'US', 'UK', 'EU', 'A', 'I'])
// C15: an artifact of a type at level 1 only when the card itself names that kind of thing (whole word, plural s too).
export const ARTIFACT_WORDS = {
  log: ['log'], config: ['config', 'setting'], rule: ['rule', 'ACL'], output: ['output', 'command'],
  url: ['URL', 'link', 'address'], input: ['input', 'string', 'field'], message: ['message', 'error', 'alert'],
}
export const NEG_SHARE_MAX = 0.05
export const LONGEST_SHARE_MAX = 0.35
export const LONGEST_PER_CARD_MAX = 5
export const LONGEST_FACTOR = 1.5
export const POSITION_MIN_QUESTIONS = 40
export const POSITION_SHARE = [0.15, 0.35]
export const JACCARD_MAX = 0.8
export const REAL_TLDS = ['com', 'net', 'org', 'io', 'gov', 'edu', 'co', 'info', 'biz']
export const UPPER_WORDS = ['BEST', 'MOST', 'NEXT', 'FIRST', 'NOT']

// Content words: fold tokens of 5+ letters that are not stop words (no stemming).
export const contentWords = (text) => new Set(tokens(text).filter((w) => w.length >= 5 && /^\p{L}+$/u.test(w) && !STOP_WORDS.has(w)))
const shownText = (q) => [q.stem, ...(q.bullets || []), ...(q.artifact?.lines || [])].join('\n')
// Every text field of a question (C4, C17).
export const allTexts = (q) => [q.stem, ...(q.bullets || []), q.ask, ...(q.artifact?.lines || []), ...(q.options || []).flatMap((o) => [o.t, o.why]), q.detail, q.edge || '', q.explain, q.source?.chapter || '']
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// A whole-word phrase inside folded text.
const hasPhrase = (foldedText, phrase) => !!phrase && ` ${foldedText} `.includes(` ${phrase} `)

// The package as the checks need it: cards by id (with their objective lesson index), acronyms, front tokens.
export function courseIndex(pkg) {
  const items = new Map()
  const acronyms = new Map()
  const expansionOf = new Map()
  const frontTokens = new Set()
  const cardByName = new Map() // a card's name (front without its "(...)" notes), folded → its id
  for (const a of pkg?.areas || []) {
    const lessonIdx = new Map()
    const perSection = new Map()
    for (const l of a.lessons || []) {
      const n = perSection.get(l.section) || 0
      perSection.set(l.section, n + 1)
      for (const id of l.itemIds || []) if (!lessonIdx.has(id)) lessonIdx.set(id, n)
    }
    for (const it of a.items || []) {
      items.set(it.id, { ...it, area: a.number, lesson: lessonIdx.has(it.id) ? lessonIdx.get(it.id) : null })
      if (it.kind !== 'brief') for (const n of cardNames(it.front)) if (n && !cardByName.has(n)) cardByName.set(n, it.id)
      for (const t of String(it.front || '').split(/[^\p{L}\p{N}]+/u)) if (t) frontTokens.add(t)
    }
    for (const x of a.acronyms || []) {
      const all = [...(x.expansions || []), ...(x.listed || [])]
      acronyms.set(x.acronym, [...new Set([...(acronyms.get(x.acronym) || []), ...all])])
      for (const e of all) expansionOf.set(fold(e), x.acronym)
    }
  }
  const { familyOf, familyKeys } = courseFamilies(pkg, acronyms)
  return { items, acronyms, expansionOf, frontTokens, cardByName, familyOf, familyKeys, listGroups: courseListGroups(pkg), acronymGloss: courseAcronymGloss(pkg, acronyms) }
}

// ── C24 families: the groups a card belongs to, read from the PACKAGE (never a hand list) ──
// A card's family labels: its front's "(...)" notes that are words, not acronyms ("(supply chain vector)",
// "(social engineering)"); its Category path below the objective ("... > Supply chain", "... > Motivations"); the title
// of a lesson that teaches 2+ cards ("Human vectors/social engineering (1/3)"). Each label gives match keys (folded,
// singular): the label, each "/" part, and the label without a trailing generic word ("supply chain vector" →
// "supply chain"). A key of one word must be FAMILY_MIN_WORD letters or more and not a broad word.
export const FAMILY_TAIL = new Set(['vector', 'attack', 'technique', 'type', 'method', 'term', 'category', 'path', 'kind'])
export const FAMILY_BROAD = new Set(['threat', 'attack', 'vector', 'security', 'control', 'system', 'network', 'extra', 'tool', 'data', 'type', 'other', 'application', 'indicator', 'resilience', 'vulnerability', 'technique'])
export const FAMILY_MIN_WORD = 6
const sing = (w) => (w.length > 4 && /ies$/.test(w) ? `${w.slice(0, -3)}y` : w.length > 3 && /[^su]s$/.test(w) ? w.slice(0, -1) : w)
const singFold = (x) => fold(x).split(' ').filter(Boolean).map(sing).join(' ')
export function familyKeysOf(label) {
  const out = new Set()
  const add = (k) => {
    const words = k.split(' ').filter(Boolean)
    if (!words.length) return
    if (words.length === 1 && (words[0].length < FAMILY_MIN_WORD || FAMILY_BROAD.has(words[0]) || STOP_WORDS.has(words[0]))) return
    out.add(words.join(' '))
  }
  for (const part of [label, ...String(label).split('/')]) {
    const k = singFold(part)
    add(k)
    const w = k.split(' ')
    if (w.length >= 2 && FAMILY_TAIL.has(w[w.length - 1])) add(w.slice(0, -1).join(' '))
  }
  return out
}
function courseFamilies(pkg, acronyms) {
  const familyOf = new Map() // card id → Set of keys
  const familyKeys = new Map() // key → Set of card ids
  const give = (id, label) => {
    for (const k of familyKeysOf(label)) {
      if (!familyOf.has(id)) familyOf.set(id, new Set())
      familyOf.get(id).add(k)
      if (!familyKeys.has(k)) familyKeys.set(k, new Set())
      familyKeys.get(k).add(id)
    }
  }
  const isAcronymNote = (p) => /\d/.test(p) || acronyms.has(p.trim()) || /^[A-Z][A-Za-z0-9&/-]*$/.test(p.trim()) && /[A-Z].*[A-Z]/.test(p)
  for (const a of pkg?.areas || []) {
    const quizzable = new Set((a.items || []).filter((it) => it.kind !== 'brief').map((it) => it.id))
    for (const it of a.items || []) {
      if (it.kind === 'brief') continue
      for (const m of String(it.front || '').matchAll(/\(([^)]*)\)/g)) if (!isAcronymNote(m[1])) give(it.id, m[1])
      const cat = String(it.back || '').match(/^Category:\s*(.*)$/m)?.[1] || ''
      for (const seg of cat.split('>').slice(1)) give(it.id, seg.trim())
    }
    for (const l of a.lessons || []) {
      const ids = (l.itemIds || []).filter((id) => quizzable.has(id))
      if (ids.length < 2) continue
      const title = String(l.title || '').replace(/\(\d+\/\d+\)\s*$/, '').replace(/\([^)]*\)/g, ' ').trim()
      for (const id of ids) give(id, title)
    }
  }
  // A family that is itself a card inherits that card's families: "Bluetooth (unsecure network vector)" is in
  // "unsecure network", which is the card "Unsecure networks (threat vector)", so Bluetooth is a threat vector too.
  const byName = new Map()
  for (const a of pkg?.areas || []) for (const it of a.items || []) if (it.kind !== 'brief') for (const n of cardNames(it.front).map(singFold)) if (!byName.has(n)) byName.set(n, it.id)
  for (let round = 0, grew = true; grew && round < 4; round++) {
    grew = false
    for (const [id, keys] of familyOf) for (const k of [...keys]) {
      const parent = byName.get(k)
      if (!parent || parent === id) continue
      for (const pk of familyOf.get(parent) || []) if (!keys.has(pk)) { keys.add(pk); familyKeys.get(pk).add(id); grew = true }
    }
  }
  return { familyOf, familyKeys }
}
// C24 list groups: a card back that counts out a group, "Six actor types: nation-state, unskilled attacker, ...", gives
// the group (a label of 2 or 3 plain words, "actor type") and its members (each list entry, folded and singular).
const NUMBER_WORDS = 'two|three|four|five|six|seven|eight|nine|ten|eleven|twelve'
const LIST_LABEL_SKIP = new Set(['listed', 'lists', 'list', 'common'])
function courseListGroups(pkg) {
  const out = []
  const re = new RegExp(`\\b(?:${NUMBER_WORDS}|\\d+) ([A-Za-z][A-Za-z -]{2,40}?): ([^.;\\n]+)`, 'gi')
  for (const a of pkg?.areas || []) for (const it of a.items || []) { // briefings count: they name an objective's groups
    for (const m of String(it.back || '').matchAll(re)) {
      const words = singFold(m[1]).split(' ').filter((w) => !LIST_LABEL_SKIP.has(w))
      if (words.length < 2 || words.length > 3 || words.some((w) => LINK_WORDS.has(w) || STOP_WORDS.has(w) || SMALL_STOP.has(w))) continue
      const members = m[2].split(/,|\band\b|\bor\b/).map((x) => singFold(x)).filter((x) => x && x.split(' ').length <= 4)
      if (members.length >= 3) out.push({ key: words.join(' '), members, card: it.id })
    }
  }
  return out
}
// C24 acronym glosses: the plain words the package uses for an acronym. Its expansions, and the first sentence of the
// Definition of every card whose front holds the acronym ("URL scanning checks the web address a user requests ...").
function courseAcronymGloss(pkg, acronyms) {
  const gloss = new Map()
  const add = (acr, text) => gloss.set(acr, `${gloss.get(acr) || ' '}${stemFold(text)} `)
  for (const [acr, exps] of acronyms) for (const e of exps) add(acr, e)
  for (const a of pkg?.areas || []) for (const it of a.items || []) {
    if (it.kind === 'brief') continue
    const def = String(it.back || '').match(/^Definition:\s*([^\n]*)$/m)?.[1] || ''
    const first = sentences(def)[0] || ''
    for (const tok of String(it.front || '').match(/\b[A-Z][A-Z0-9]{1,5}\b/g) || []) if (acronyms.has(tok)) add(tok, first)
  }
  return gloss
}
// Short words (under 5 letters) that never count as distinctive (C24 glosses, C25 shared words).
export const SMALL_STOP = new Set(`a an the and or of to in on for by with at as is are was were be been has had have its it this that
than then them they she her his him who why how what when one all any can may not but use used uses each only more most also
into onto over upon just some very much many such our out off own per via set get new old two four five ten yes from like
does did done make made take sees seen same must will well good real true sure once
`.split(/\s+/).filter(Boolean))

// The cards a "the X card" phrase names: cards whose name (front without notes, singular) holds X as whole words,
// those of the question's own objective first.
function cardsNamed(x, ctx, obj) {
  const want = singFold(x)
  if (!want) return []
  const hits = []
  for (const [id, it] of ctx.items) {
    if (it.kind === 'brief') continue
    if (hasPhrase(singFold(String(it.front || '').replace(/\([^)]*\)/g, ' ')), want)) hits.push(id)
  }
  // An acronym names the card it abbreviates ("the MSP card" is "Managed service providers (MSPs)").
  if (!hits.length && /^[A-Z][A-Z0-9]{1,5}s?$/.test(x.trim())) {
    const acr = x.trim().replace(/s$/, '')
    for (const [id, it] of ctx.items) if (it.kind !== 'brief' && new RegExp(`\\(${escRe(acr)}s?\\)`).test(String(it.front || ''))) hits.push(id)
  }
  const own = hits.filter((id) => ctx.items.get(id).section === obj)
  return own.length ? own : hits
}
// C24: the card an option IS, as a careful reader sees it: the option's words all come from its card's front ("MSP" on
// "Managed service providers (MSPs)"), or the option is a card's name. A description ("What goal the control serves")
// that merely carries a card id belongs to no family: the reader cannot see the link.
const frontWords = (front) => new Set(singFold(front).split(' '))
const LINK_WORDS = new Set(['a', 'an', 'the', 'and', 'or', 'of', 'to', 'in', 'on', 'for', 'by', 'with'])
export function optionCard(o, ctx) {
  const words = singFold(o.t).split(' ').filter((w) => w && !LINK_WORDS.has(w))
  const own = o.item && ctx.items.get(o.item)
  if (own && words.length && words.every((w) => frontWords(own.front).has(w))) return o.item
  return namedCard(o.t, ctx.cardByName)
}
export function askGiveaway(q, ctx) {
  if (!ctx.familyKeys) return []
  const ask = q.ask.replace(/\(Select (TWO|THREE)\)$/, '')
  const askF = ` ${singFold(ask)} `
  const keys = new Set(q.options.map((o, i) => (o.ok ? i : -1)).filter((i) => i >= 0))
  const onlyKeys = (members) => members.size > 0 && members.size === keys.size && [...members].every((i) => keys.has(i)) && q.options.length - members.size >= 2
  const hits = []
  // (a) "the X card" in the ask or the stem ("She must follow the supplier card"): only the answer comes from that card.
  const seenCards = new Set()
  // A lookahead, so "the control the MSP card" also tries "the MSP card".
  for (const m of `${ask}\n${shownText(q)}`.matchAll(/\bthe (?=((?:[\p{L}\p{N}][\p{L}\p{N}'/-]* ){1,4})card\b)/giu)) {
    const x = m[1].trim()
    if (seenCards.has(singFold(x))) continue
    seenCards.add(singFold(x))
    const cards = new Set(cardsNamed(x, ctx, q.obj))
    if (!cards.size) continue
    const xf = singFold(x)
    // Here the option's card id counts too: the ask sends the reader to that card's content.
    const members = new Set(q.options.map((o, i) => (cards.has(o.item) || cards.has(optionCard(o, ctx)) || hasPhrase(singFold(o.t), xf) ? i : -1)).filter((i) => i >= 0))
    if (onlyKeys(members)) hits.push(`the ${m.index < ask.length ? 'ask' : 'stem'} names the "${x}" card and only the answer comes from it`)
  }
  // (b) a family the course defines ("supply chain path", "social engineering technique"): only the answer is in it.
  // The longest key the ask holds wins (a shorter key inside it is the same mention).
  // The question's own card as the group is the content being tested ("Which of these belong to the control plane?"
  // on the control plane card), never a giveaway.
  const ownNames = new Set(cardNames(ctx.items.get(q.item)?.front).map(singFold))
  const named = [...ctx.familyKeys.keys()].filter((k) => askF.includes(` ${k} `)).sort((a, b) => b.length - a.length)
  const used = [...ownNames].filter((n) => askF.includes(` ${n} `))
  for (const k of named) {
    if (used.some((u) => ` ${u} `.includes(` ${k} `))) continue
    used.push(k)
    const members = new Set(q.options.map((o, i) => {
      const c = optionCard(o, ctx)
      return (c && ctx.familyOf.get(c)?.has(k)) || hasPhrase(singFold(o.t), k) ? i : -1
    }).filter((i) => i >= 0))
    if (onlyKeys(members)) hits.push(`the ask names the group "${k}" and only the answer belongs to it`)
  }
  // (c) a group a card back counts out ("Six actor types: nation-state, ..."), named in the ask.
  for (const g of ctx.listGroups || []) {
    if (!askF.includes(` ${g.key} `) || used.some((u) => ` ${u} `.includes(` ${g.key} `))) continue
    const members = new Set(q.options.map((o, i) => (g.members.some((m) => hasPhrase(singFold(o.t), m)) ? i : -1)).filter((i) => i >= 0))
    if (onlyKeys(members)) hits.push(`the ask names the group "${g.key}" (a card's list) and only the answer belongs to it`)
  }
  // (d) the ask describes the answer in the plain words the package uses for an acronym in it ("one tied to web
  // addresses" when only the answer holds URL, glossed "the web address" on its card): two content words in a row
  // that no option's own text holds, found only in the answers' glosses.
  if (ctx.acronymGloss) {
    const glossOf = (o) => (o.t.match(/\b[A-Z][A-Z0-9]{1,5}\b/g) || []).map((a) => ctx.acronymGloss.get(a) || '').join(' ')
    const glosses = q.options.map(glossOf)
    const optF = q.options.map((o) => ` ${stemFold(o.t)} `)
    const w = stemFold(ask).split(' ').filter(Boolean)
    // Words the tested card itself uses are its content (a definition question restates the definition), never a tell.
    const ownCard = ctx.items.get(q.item)
    const keyCards = q.options.filter((o) => o.ok && o.item).map((o) => ctx.items.get(o.item))
    const ownText = ` ${[ownCard, ...keyCards].filter(Boolean).map((c) => stemFold(`${c.front}\n${c.back}`)).join(' ')} `
    const seen = new Set()
    for (let i = 0; i + 1 < w.length; i++) {
      const pair = [w[i], w[i + 1]]
      if (pair.some((x) => x.length < 3 || LINK_WORDS.has(x) || SMALL_STOP.has(x) || STOP_WORDS.has(x))) continue
      const b = pair.join(' ')
      if (seen.has(b) || optF.some((t) => t.includes(` ${b} `)) || ownText.includes(` ${b} `)) continue
      seen.add(b)
      const members = new Set(glosses.map((g, j) => (g.includes(` ${b} `) ? j : -1)).filter((j) => j >= 0))
      if (onlyKeys(members)) hits.push(`the ask's "${b}" is how the package glosses an acronym only the answer holds`)
    }
  }
  return hits
}
// ── C25 test-wise tells (WARN; docs/reviews/2026-11-26-giveaway-sweep-code.md) ──
// A reader who knows NO security can pick the key from how the options are written. A stem detail only a knowing reader
// maps to the key is the required deciding detail, never a tell; these look only at plain wording and form.
export const C25 = {
  shortShare: 0.6, // every key under this share of the shortest wrong option ...
  shortGap: 10, // ... and at least this many characters shorter
  longShare: 1.5, // pick 2+: every key over this share of the longest wrong option (pick 1 is C11)
  longGap: 15,
  sharedMin: 3, // a lead word or ending shared by at least this many options
  overlapMin: 1, // (b2) the answer echoes at least this many stem/ask words, more than any wrong option ...
  overlapShare: 0.25, // ... at least this share of its own distinctive words ...
  overlapWrongShare: 0.34, // ... while no wrong option echoes more than this share of its own (tuned on the 1.1 to 2.1 hand sweeps)
  absMin: 2, // (d) wrong options with an absolute beside a hedged answer
}
// "can" and "could" mostly state what something is able to do ("users can reach data"), so they count as a hedge only
// beside absolutes (d), never for "the only hedged option".
export const HEDGE_WORDS = new Set(['may', 'might', 'usually', 'often', 'typically', 'sometimes', 'generally', 'likely', 'mostly', 'some', 'most', 'partly', 'rarely', 'seldom', 'tends'])
const SOFT_HEDGES = new Set([...HEDGE_WORDS, 'can', 'could'])
export const ABSOLUTE_WORDS = new Set(['always', 'never', 'only', 'every', 'any', 'all', 'none', 'must', 'entirely', 'completely', 'guarantees', 'guaranteed'])
const KEY_ABSOLUTES = new Set([...ABSOLUTE_WORDS, 'no', 'nothing', 'nobody', 'nowhere', 'cannot', 'anyone', 'everyone', 'anything', 'everything'])
// Words so common in this course's stems that sharing one tells nothing (C25 b).
export const C25_GENERIC = new Set(['security', 'system', 'change', 'control', 'company', 'staff', 'service', 'firm'])
const TIME_EARLY = /\b(before|first|prior|beforehand|upfront|in advance|on (arrival|receipt|delivery)|at (receipt|purchase|setup|arrival|delivery|onboarding)|onboarding)\b/
const TIME_LATE = /\b(after|afterward|afterwards|once|later|then|at renewal|at the end|from then on)\b/
// A word's stem for near forms ("signs in" / "sign-in", "servers" / "server", "patched" / "patching").
export const stemWord = (w) => {
  if (/(ss|x|ch|sh|z)es$/.test(w) && w.length >= 6) return w.slice(0, -2) // "addresses" / "address"
  for (const [suf, rep] of [['ies', 'y'], ['ings', ''], ['ing', ''], ['ed', ''], ['s', '']]) {
    if (suf === 's' && /(ss|us|is)$/.test(w)) break
    if (w.length - suf.length >= 4 && w.endsWith(suf)) return w.slice(0, -suf.length) + rep
  }
  return w
}
const stemFold = (x) => tokens(x).map(stemWord).join(' ')
// Near forms: the same stem, or a negating prefix ("unsupported" / "support"). Other compounds are different words
// ("recover" / "cover", "workplace" / "place", "breach" / "reach").
const nearWord = (a, b) => a === b || (a.length >= 5 && b.length >= 5 && [a, b].some((x, i) => /^(un|non|in)/.test(x) && x.replace(/^(un|non|in)/, '') === [a, b][1 - i]))
// The distinctive words of a text, as stems: acronyms (2+ capitals) and words of 4+ letters that are not stop words.
function distinctive(text) {
  const out = new Set()
  for (const a of String(text).match(/\b[A-Z][A-Z0-9]{1,5}(?=s?\b)/g) || []) if (!PLAIN_CAPS.has(a)) out.add(a.toLowerCase())
  for (const w of tokens(text)) if (w.length >= 4 && /^\p{L}+$/u.test(w) && !STOP_WORDS.has(w) && !SMALL_STOP.has(w) && !LINK_WORDS.has(w) && !/^(card|cards)$/.test(w)) out.add(stemWord(w))
  return out
}
const hits = (set, other) => [...set].filter((s) => [...other].some((t) => nearWord(s, t)))
// The stem, artifact and ask words each option echoes (distinctive stems, near forms), as sets per option. The words
// of the tested card's own name are left out: "Which describes security lighting?" answered by "Light that ..." is
// the plain meaning of the term under test, never a slip (the 1.1 to 2.1 hand sweeps rejected every such case).
export function echoProfile(q, ctx = null) {
  const own = distinctive(String(ctx?.items?.get(q.item)?.front || '').replace(/\([^)]*\)/g, ' '))
  const shown = new Set([...distinctive(`${shownText(q)}\n${q.ask}`)].filter((s) => !C25_GENERIC.has(s) && ![...own].some((w) => nearWord(w, s))))
  return { shown, matched: q.options.map((o) => new Set(hits(shown, distinctive(o.t)))) }
}
export function formTells(q, ctx = null) {
  const out = []
  const opts = q.options
  const keys = opts.filter((o) => o.ok)
  const wrong = opts.filter((o) => !o.ok)
  if (!keys.length || wrong.length < 2) return out
  const isKey = (i) => opts[i].ok
  const quote = (xs) => xs.map((o) => `"${o.t}"`).join(' and ')

  // (b) the key alone shares a distinctive word (near forms and acronyms too) with the stem or ask.
  // A shared 4-letter word ("data", "list", "step") is too plain to point anywhere alone; it counts only beside another.
  const shownRaw = `${shownText(q)}\n${q.ask}`
  const acrs = new Set((shownRaw.match(/\b[A-Z][A-Z0-9]{1,5}(?=s?\b)/g) || []).map((a) => a.toLowerCase()))
  const strong = (s) => s.length >= 5 || acrs.has(s)
  const { shown, matched } = echoProfile(q, ctx)
  const uniq = matched.map((m, i) => [...m].filter((s) => !matched.some((n, j) => j !== i && n.has(s))))
  if (keys.length === 1) {
    const k = opts.indexOf(keys[0])
    const kU = uniq[k]
    const wMax = Math.max(...uniq.map((u, i) => (i === k ? 0 : u.length)))
    // A word C10 already reports (an exact 5+ letter stem word in the key alone) is not repeated here.
    const c10 = new Set([...contentWords(`${shownText(q)}\n${q.ask}`)].filter((w) => tokens(keys[0].t).includes(w) && !opts.some((o) => !o.ok && tokens(o.t).includes(w))).map(stemWord))
    const fresh = kU.filter((s) => !c10.has(s))
    if (fresh.length && (kU.length >= 2 ? kU.length > wMax : wMax === 0 && strong(kU[0]))) out.push(`the answer alone shares ${kU.map((s) => `"${s}"`).join(', ')} with the stem or ask`)
  } else {
    const common = [...matched[opts.indexOf(keys[0])]].filter((s) => keys.every((o) => matched[opts.indexOf(o)].has(s)) && !wrong.some((o) => matched[opts.indexOf(o)].has(s)))
    if (common.some(strong)) out.push(`only the answers share ${common.map((s) => `"${s}"`).join(', ')} with the stem or ask`)
  }
  // (b2) overlap ratio: the answer echoes the stem, artifact and ask far more than any wrong option does (a stem that
  // restates the key in its own words), even when no single word is the answer's alone.
  // Measured as a SHARE of each option's own distinctive words, so a long wrong option is not favoured.
  if (!out.length) {
    const share = (o) => { const i = opts.indexOf(o); return matched[i].size / Math.max(distinctive(o.t).size, 1) }
    const wMaxO = Math.max(...wrong.map((o) => matched[opts.indexOf(o)].size))
    const wShare = Math.max(...wrong.map(share))
    const kO = keys.map((o) => matched[opts.indexOf(o)].size)
    if (keys.every((o, j) => kO[j] >= C25.overlapMin && kO[j] > wMaxO && share(o) >= C25.overlapShare) && wShare <= C25.overlapWrongShare) {
      out.push(`${quote(keys)} echo${keys.length === 1 ? 'es' : ''} the stem or ask (${keys.map((o) => `${Math.round(share(o) * 100)}%`).join(', ')} of its words), no wrong option over ${Math.round(wShare * 100)}%`)
    }
  }

  // (c) form. Length: every key far shorter than every wrong option (or, select 2+, far longer).
  const len = (o) => o.t.trim().length
  const wMin = Math.min(...wrong.map(len))
  const wMaxL = Math.max(...wrong.map(len))
  // Not for an acronym or code answer ("OCSP", "802.1X": short by nature) or a list of terms (every option 3 words or
  // fewer): a guesser does not pick a term for being short.
  const codeLike = (o) => /^[A-Z0-9][A-Z0-9.\-/]*s?$/.test(o.t.trim())
  const termList = opts.every((o) => tokens(o.t).length <= 3)
  // Select 2+ only: one short term among phrases is the bare-term rule below; on its own, a single short answer
  // ("Key escrow" among longer names) was a false alarm every time in the 1.1 to 2.2 sweep.
  if (keys.length > 1 && !termList && keys.every((o) => !codeLike(o) && len(o) < C25.shortShare * wMin && wMin - len(o) >= C25.shortGap)) out.push(`${quote(keys)} far shorter than every wrong option (${keys.map(len).join(', ')} characters, wrong ${wMin} to ${wMaxL})`)
  if (keys.length > 1 && keys.every((o) => len(o) > C25.longShare * wMaxL && len(o) - wMaxL >= C25.longGap)) out.push(`${quote(keys)} far longer than every wrong option (${keys.map(len).join(', ')} characters, wrong ${wMin} to ${wMaxL})`)
  // A bare term (1 or 2 words) among phrases of 5+ words, or a phrase among bare terms.
  const nw = (o) => tokens(o.t).length
  if (keys.every((o) => nw(o) <= 2 && !codeLike(o)) && wrong.every((o) => nw(o) >= 5)) out.push(`${quote(keys)} a bare term among longer phrases`)
  if (keys.every((o) => nw(o) >= 5) && wrong.every((o) => nw(o) <= 2)) out.push(`${quote(keys)} a phrase among bare terms`)
  // A lead word or an ending all the others share and only the answers lack ("... on real sites"). Select 2+: every
  // answer lacks it (one odd answer of two gives nothing away). A shared WORD anywhere was tried and dropped: about
  // half its hits in the sweep were false alarms (three options naming "certificate" or "decoy" is how a family of
  // decoys reads, not a pointer to the fourth).
  // An ENDING is the exception: one answer of two alone without the ending every other option carries still stands out
  // (a reviewer's "... on real sites" case).
  const lacking = (has, partial = false) => {
    const holders = opts.map((o, i) => (has(o) ? i : -1)).filter((i) => i >= 0)
    const miss = opts.map((_, i) => i).filter((i) => !holders.includes(i))
    return holders.length >= C25.sharedMin && miss.length && (partial || miss.length === keys.length) && miss.every(isKey) ? miss : null
  }
  const folded = opts.map((o) => tokens(o.t))
  const report = new Set()
  const tell = (what, miss) => { const k = miss.join(); if (!report.has(k)) { report.add(k); out.push(`${quote(miss.map((i) => opts[i]))} alone lack${miss.length === 1 ? 's' : ''} ${what} that the others share`) } }
  const ends = new Set(folded.filter((t) => t.length >= 3).map((t) => t.slice(-2).join(' ')))
  for (const e of ends) { const miss = lacking((o) => tokens(o.t).slice(-2).join(' ') === e, true); if (miss)tell(`the ending "${e}"`, miss) }
  const leads = new Set(folded.map((t) => t[0]).filter((w) => w && w.length >= 3 && !LINK_WORDS.has(w) && (ABSOLUTE_WORDS.has(w) || !(STOP_WORDS.has(w) || SMALL_STOP.has(w)))))
  for (const l of leads) { const miss = lacking((o) => tokens(o.t)[0] === l); if (miss) tell(`the lead word "${l}"`, miss) }
  // Hedges and absolutes.
  const has = (o, set) => tokens(o.t).some((w) => set.has(w))
  if (keys.every((o) => has(o, HEDGE_WORDS)) && !wrong.some((o) => has(o, HEDGE_WORDS))) out.push(`${quote(keys)} the only hedged option${keys.length > 1 ? 's' : ''}`)
  // Timing: the answers alone in one time frame, two or more wrong options all in the other.
  const frame = (o) => { const f = fold(o.t); const e = TIME_EARLY.test(f); const l = TIME_LATE.test(f); return e === l ? null : e ? 'early' : 'late' }
  const kf = keys.map(frame)
  const wf = wrong.map(frame).filter(Boolean)
  if (kf[0] && kf.every((f) => f === kf[0]) && wf.length >= 2 && wf.every((f) => f !== kf[0])) out.push(`${quote(keys)} alone ${kf[0] === 'early' ? 'set before or on receipt' : 'set afterwards'}, every timed wrong option the other way`)

  // (d) absolutes among the wrong options beside a hedged or plain answer.
  const abs = wrong.filter((o) => has(o, ABSOLUTE_WORDS))
  // An answer that is itself absolute ("No key can turn it back", "Nothing, since ...") is no hedged answer.
  if (abs.length >= C25.absMin && !keys.some((o) => has(o, KEY_ABSOLUTES)) && keys.some((o) => has(o, SOFT_HEDGES))) out.push(`wrong options ${quote(abs)} are absolutes beside a hedged answer`)
  out.push(...markTells(q))
  return out
}

// (m) mark tells: the artifact's highlighted lines point at the answer and nothing else, so the reader picks it without
// reading the artifact. A mark over evidence that includes the answer's line beside other lines is fine (never fires).
// Shapes: which-line (options name lines; the mark is exactly the answer's line, or exactly the wrong options' lines
// with the answer printed nowhere), restated (every marked line holds a word only the answer has, no marked line backs a
// wrong option), repeated value (marked lines share a value no other line has, only the answer speaks of reuse), and
// verdict (a marked line prints the verdict the answer names, no wrong option names it).
const ORDINALS = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10 }
const LINE_REF = /^(?:the )?(?:(?:line|row|entry|record) (\d+)|(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|last) (?:line|row|entry|record))$/
// Tokens of an artifact line or option: fold words, their stems, and the compact form of a joined chunk ("AES-128" is
// also "aes128", "384-bit" also "384bit").
function refTokens(text) {
  const out = new Set(tokens(text))
  for (const w of [...out]) out.add(stemWord(w))
  for (const c of String(text).toLowerCase().split(/[\s,;=()[\]"']+/)) {
    const k = c.replace(/[^\p{L}\p{N}]/gu, '')
    if (k.length >= 3 && k !== c.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')) out.add(k)
  }
  return out
}
// A whole option printed inside a line ("www.example.test" in "DNS:www.example.test,"), on name boundaries.
const printedIn = (opt, line) => {
  const o = opt.toLowerCase().trim().replace(/^the /, '')
  if (o.length < 3) return false
  return new RegExp(`(^|[^a-z0-9.\\-])${escRe(o)}($|[^a-z0-9\\-]|\\.(?![a-z0-9]))`).test(line.toLowerCase())
}
// The one artifact line an option names, or null (none or several), or -1 (the option is printed in no line and holds
// no word only one line has).
export function optionLine(o, lines) {
  const t = fold(o.t)
  const ref = t.match(LINE_REF)
  if (ref) {
    const n = ref[1] ? Number(ref[1]) : ref[2] === 'last' ? lines.length : ORDINALS[ref[2]]
    // Lines that print their own numbers ("2  office file share ...") are named by them.
    const own = lines.findIndex((l) => new RegExp(`^\\s*${n}\\b`).test(l))
    const i = lines.every((l) => /^\s*\d+\b/.test(l)) && own >= 0 ? own : n - 1
    return i >= 0 && i < lines.length ? i : null
  }
  const printed = lines.map((l, i) => (printedIn(o.t, l) ? i : -1)).filter((i) => i >= 0)
  if (printed.length) return printed.length === 1 ? printed[0] : null
  const lt = lines.map(refTokens)
  const at = new Set()
  for (const w of refTokens(o.t)) {
    if (SMALL_STOP.has(w) || LINK_WORDS.has(w) || /^(entry|line|row|record)$/.test(w)) continue
    const where = lt.map((s, i) => (s.has(w) ? i : -1)).filter((i) => i >= 0)
    if (where.length === 1) at.add(where[0])
  }
  return at.size === 1 ? [...at][0] : at.size ? null : -1
}
// Words for the restated shape: distinctive words plus codes with letters and digits ("md5", "3des", "sha256").
const markWords = (text) => { const s = distinctive(text); for (const w of refTokens(text)) if (/\d/.test(w) && /\p{L}/u.test(w) && w.length >= 3) s.add(w); return s }
const meets = (a, b) => [...a].filter((x) => [...b].some((y) => nearWord(x, y)))
const REPEAT_WORDS = new Set(['reused', 'reuse', 'reuses', 'reusing', 'same', 'repeated', 'repeats', 'repeat', 'duplicate', 'duplicated', 'duplicates', 'identical'])
// A verdict a line prints, and how an answer names it.
const VERDICTS = [
  { line: ['invalid', 'mismatch'], key: ['invalid', 'mismatch', 'changed', 'altered', 'modified', 'tampered', 'broken'] },
  { line: ['failed', 'fail', 'failure'], key: ['failed', 'fail', 'fails', 'failure', 'failing'] },
  { line: ['revoked'], key: ['revoked', 'revocation'] },
  { line: ['expired'], key: ['expired', 'expiry', 'lapsed'] },
]
const namesVerdict = (text, words) => { const t = tokens(text); return t.some((w, i) => words.includes(w) && !/^(not|never|no)$/.test(t[i - 1] || '')) }
export function markTells(q) {
  const art = q.artifact
  const out = []
  if (!art || !art.lines?.length || !art.mark?.length) return out
  const lines = art.lines
  const marked = [...new Set(art.mark)].filter((m) => m >= 0 && m < lines.length).sort((a, b) => a - b)
  if (!marked.length || marked.length >= lines.length) return out
  const opts = q.options
  const keys = opts.filter((o) => o.ok)
  const wrong = opts.filter((o) => !o.ok)
  if (!keys.length || wrong.length < 2) return out
  const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i])
  const at = (m) => `line${m.length > 1 ? 's' : ''} ${m.map((i) => i + 1).join(', ')}`
  // (1) which line.
  const ol = opts.map((o) => optionLine(o, lines))
  const kl = keys.map((o) => ol[opts.indexOf(o)])
  const wl = wrong.map((o) => ol[opts.indexOf(o)])
  const distinct = (xs) => new Set(xs).size === xs.length
  if ([...kl, ...wl].every((i) => i !== null && i >= 0) && distinct([...kl, ...wl]) && same([...kl].sort((a, b) => a - b), marked)) {
    out.push(`the artifact marks only the answer's ${at(marked)}`)
    return out
  }
  if (kl.every((i) => i === -1) && wl.every((i) => i !== null && i >= 0) && same([...new Set(wl)].sort((a, b) => a - b), marked)) {
    out.push(`the artifact marks exactly the wrong options' ${at(marked)}, and the answer is printed nowhere`)
    return out
  }
  if (keys.length !== 1) return out
  const key = keys[0]
  // (3) verdict printed in a marked line and named by the answer alone (checked first: the plainer message).
  for (const v of VERDICTS) {
    const printed = marked.find((i) => tokens(lines[i]).some((w) => v.line.includes(w)))
    if (printed === undefined) continue
    if (namesVerdict(key.t, v.key) && !wrong.some((o) => namesVerdict(o.t, v.key))) { out.push(`marked line ${printed + 1} prints the verdict "${tokens(lines[printed]).find((w) => v.line.includes(w))}" that only the answer names`); return out }
  }
  // (2) restated: every marked line holds a word only the answer has; no marked line backs a wrong option with a word
  // only it and that line have (words every line prints, like a column label, back nothing).
  const unmarkedW = lines.filter((_, i) => !marked.includes(i)).map(markWords)
  const kw = markWords(key.t)
  const ww = wrong.map((o) => markWords(o.t))
  const keyOnly = new Set([...kw].filter((w) => !ww.some((s) => [...s].some((x) => nearWord(w, x)))))
  const mw = marked.map((i) => markWords(lines[i]))
  const restated = mw.map((s) => meets(keyOnly, s))
  const backsWrong = ww.some((s) => mw.some((m) => meets([...s].filter((w) => ![...kw].some((x) => nearWord(w, x))), [...m].filter((w) => !unmarkedW.some((u) => [...u].some((x) => nearWord(w, x))))).length))
  if (restated.every((r) => r.length) && !backsWrong) {
    out.push(`every marked line restates the answer (${[...new Set(restated.flat())].map((s) => `"${s}"`).join(', ')}) and none backs a wrong option`)
    return out
  }
  // (2b) repeated value: the marked lines share a value no other line prints; only the answer speaks of reuse.
  if (marked.length >= 2) {
    const lt = lines.map(refTokens)
    // A value (it holds a digit: "3c9e1f", "10.0.0.7"), never a label word every row of a kind repeats ("key").
    const shared = [...lt[marked[0]]].filter((w) => w.length >= 3 && /\d/.test(w) && marked.every((i) => lt[i].has(w)) && lines.every((_, i) => marked.includes(i) || !lt[i].has(w)))
    const rep = (o) => tokens(o.t).some((w) => REPEAT_WORDS.has(w))
    if (shared.length && rep(key) && !wrong.some(rep)) { out.push(`the marked lines share "${shared[0]}" and only the answer speaks of reuse`); return out }
  }
  return out
}

// "File integrity monitoring (FIM)" and "file integrity monitoring" are one card name.
export const cardName = (front) => fold(String(front || '').replace(/\([^)]*\)/g, ' ')).replace(/\s+/g, ' ').trim()
// Every name a card goes by: the whole front, and each "/" part ("Allow lists/deny lists" is also "deny list"), singular.
const singular = (n) => n.split(' ').map((w) => (w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w)).join(' ')
export const cardNames = (front) => {
  const bare = String(front || '').replace(/\([^)]*\)/g, ' ')
  return [...new Set([bare, ...bare.split('/')].map((p) => singular(cardName(p))).filter((n) => n.split(' ').length >= 2))] // one-word names ("resource") are ordinary words too
}
// The card an option names, if any: the option itself (articles dropped, singular) is a card name, or it is a card
// name with ONE added word ("A longer maintenance window"). `cardByName` from courseIndex.
export function namedCard(text, cardByName) {
  if (!cardByName) return null
  const t = singular(cardName(text).replace(/^(a|an|the) /, ''))
  if (cardByName.has(t)) return cardByName.get(t)
  const words = t.split(' ')
  if (words.length < 3) return null
  for (let i = 0; i < words.length; i++) { const k = words.filter((_, j) => j !== i).join(' '); if (cardByName.has(k) && k.split(' ').length >= 2) return cardByName.get(k) }
  return null
}

const F = (check, id, msg, level = 'fail') => ({ check, level, id, msg })
const DASHES = new RegExp(`[${String.fromCharCode(0x2013, 0x2014)}]`) // en dash, em dash

// ── per question ──
export function checkQuestion(q, ctx, { live = false } = {}) {
  const shaped = shapeExamQuestion(q, { live })
  if (!shaped.ok) return shaped.problems.map((m) => F('C1', q?.id, m))
  const out = []
  const id = q.id
  const card = ctx.items.get(q.item)

  // C2 counts
  if (q.options.filter((o) => o.ok).length !== q.pick) out.push(F('C2', id, `options with ok must equal pick (${q.pick})`))
  const [min, max] = q.pick === 1 ? [4, 7] : [5, 7]
  if (q.options.length < min || q.options.length > max) out.push(F('C2', id, `pick ${q.pick} needs ${min} to ${max} options`))
  const seen = new Set()
  for (const o of q.options) { const k = fold(o.t); if (seen.has(k)) out.push(F('C2', id, `two options read the same: "${o.t}"`)); seen.add(k) }

  // C3 refs
  if (!card) out.push(F('C3', id, `item ${q.item} is not in the package`))
  else {
    if (card.kind === 'brief') out.push(F('C3', id, `item ${q.item} is a briefing (never quizzed)`))
    if (q.obj !== card.section) out.push(F('C3', id, `obj ${q.obj} is not the card's section ${card.section}`))
  }
  for (const o of q.options) if (o.item !== null && !ctx.items.has(o.item)) out.push(F('C3', id, `option "${o.t}" names ${o.item}, not in the package`))
  if (id !== `${q.item}.${q.slot}`) out.push(F('C3', id, `id must be "${q.item}.${q.slot}"`))

  // C4 text
  const texts = allTexts(q)
  if (texts.some((s) => DASHES.test(s))) out.push(F('C4', id, 'has an en or em dash'))
  if (texts.some((s) => /<[\p{L}/]/u.test(s))) out.push(F('C4', id, 'has "<" before a letter or "/" (HTML)'))
  if ([q.stem, ...q.bullets, q.ask].some((s) => /\byou(r|rs)?\b/i.test(s))) out.push(F('C4', id, 'second person ("you") in the stem, bullets or ask'))
  // The highlight is shown only after answering (B14a): before it, "the marked line" points at nothing.
  if (q.artifact?.mark?.length && [q.stem, ...q.bullets, q.ask, ...q.options.map((o) => o.t)].some((s) => /\b(marked|highlighted)\b/i.test(s))) out.push(F('C4', id, 'says "marked" or "highlighted" while the highlight is hidden until after answering: name the line instead'))
  for (const o of q.options) {
    const f = fold(o.t)
    if (/^(all|none|both|neither) of (the )?(above|these)$/.test(f) || f === 'true' || f === 'false') out.push(F('C4', id, `banned option "${o.t}"`))
  }

  // C5 ask
  const ask = q.ask
  if (!/\?( \(Select (TWO|THREE)\))?$/.test(ask)) out.push(F('C5', id, 'ask must end with "?" or "? (Select TWO|THREE)"'))
  const suffix = ask.match(/\(Select (TWO|THREE)\)$/)?.[1] || ''
  if (suffix !== ({ 1: '', 2: 'TWO', 3: 'THREE' })[q.pick]) out.push(F('C5', id, `the (Select ...) suffix must match pick ${q.pick}`))
  if (!ASK_OPENERS.some((a) => ask.startsWith(a))) out.push(F('C5', id, `ask must start with one of: ${ASK_OPENERS.join(', ')}`))
  const upper = (w) => (ask.match(new RegExp(`\\b${w}\\b`, 'g')) || []).length
  if (q.word && upper(q.word) !== 1) out.push(F('C5', id, `"${q.word}" must appear exactly once in upper case in the ask`))
  for (const w of UPPER_WORDS) if (w !== q.word && upper(w) > 0) out.push(F('C5', id, `"${w}" in upper case but word is "${q.word}"`))

  // C6 detail
  const detailNeeded = !(q.kind === 'definition' && q.word === '')
  if (detailNeeded && !q.detail.trim()) out.push(F('C6', id, 'detail is required'))
  if (q.detail.trim() && ![q.stem, ...q.bullets, ...(q.artifact?.lines || [])].some((s) => s.includes(q.detail))) out.push(F('C6', id, 'detail is not a literal part of the stem, a bullet or an artifact line'))

  // C7 runner
  if (q.options.some((o) => o.partly && o.ok)) out.push(F('C7', id, 'partly is only for wrong options'))
  const hasPartly = q.options.some((o) => o.partly && !o.ok)
  const wantRunner = (q.word === 'BEST' || q.word === 'MOST') && hasPartly
  if (wantRunner !== (q.runner !== null)) out.push(F('C7', id, wantRunner ? 'runner is required (BEST or MOST with a partly true option)' : 'runner must be null here'))
  if (q.runner !== null && !(q.options[q.runner]?.partly && !q.options[q.runner]?.ok)) out.push(F('C7', id, 'runner must point at a partly true wrong option'))
  if ((q.edge !== null) !== (q.runner !== null)) out.push(F('C7', id, 'edge is set exactly when runner is'))

  // C8 negative (the share is a set check)
  if (q.neg !== (q.word === 'NOT')) out.push(F('C8', id, 'neg must be true exactly when word is NOT'))

  // C9 key in stem. The ask is read too (a definition question has no stem: its whole text is the ask).
  const rawShown = `${shownText(q)}\n${q.ask}`
  const shown = fold(rawShown)
  for (const o of q.options.filter((x) => x.ok)) {
    const ft = fold(o.t)
    if (letterCount(o.t) >= 4 && hasPhrase(shown, ft)) out.push(F('C9', id, `the stem gives away the answer "${o.t}"`))
    const acr = ctx.acronyms.has(o.t.trim()) ? o.t.trim() : ctx.expansionOf.get(ft)
    if (acr) {
      if (new RegExp(`(^|[^\\p{L}\\p{N}])${escRe(acr)}([^\\p{L}\\p{N}]|$)`, 'u').test(rawShown)) out.push(F('C9', id, acr === o.t.trim() ? `the stem names the answer "${acr}"` : `the stem names "${acr}", the acronym of the answer`))
      for (const e of ctx.acronyms.get(acr) || []) if (fold(e) !== ft && hasPhrase(shown, fold(e))) out.push(F('C9', id, `the stem spells out the answer "${o.t}" as "${e}"`))
    }
  }

  // C10 one-option word (stem, bullets, artifact and the ask, as C9)
  for (const w of contentWords(rawShown)) {
    const holders = q.options.filter((o) => tokens(o.t).includes(w))
    if (holders.length !== 1) continue
    if (holders[0].ok && q.pick === 1) out.push(F('C10', id, `"${w}" from the stem appears only in the answer "${holders[0].t}"`))
    else if (!holders[0].ok) out.push(F('C10', id, `"${w}" from the stem appears only in the wrong option "${holders[0].t}" (look at it in pass 3)`, 'warn'))
  }

  // C26 an option that names a course card with a qualifier but has no item (warn): C3 cannot check the option against
  // a card it does not point at, so an option like "crazing on the rim" slips past every other check. namedCard already
  // covers an option that IS a card name (or a card name with one added word); this catches a qualifier after the name.
  for (const o of q.options) {
    if (o.item !== null || namedCard(o.t, ctx.cardByName)) continue
    const words = singular(fold(o.t).replace(/^(a|an|the) /, '')).split(' ')
    for (let k = words.length - 1; k >= 2; k--) {
      const cardId = words.slice(0, k).join(' ')
      if (ctx.cardByName?.has(cardId) && QUALIFIER_WORDS.has(words[k])) {
        out.push(F('C26', id, `option "${o.t}" names the course card ${ctx.cardByName.get(cardId)} with a qualifier: set its item`, 'warn'))
        break
      }
    }
  }

  // C27 near-form tells (warn): the stem uses a word whose stem family ("unusual"/"usual") lives only in the answer,
  // so a reader who knows the family can pick the answer without knowing the card. nb() maps a word to its base:
  // stemWord, then ONE trailing "e" removed, then one un/non/in prefix stripped.
  if (q.pick === 1) {
    const nb = (w) => {
      const s = stemWord(w).replace(/e$/, '')
      const m = s.match(/^(un|non|in)(.{4,})$/)
      return m ? m[2] : s
    }
    const own = new Set(tokens(cardName(ctx.items?.get(q.item)?.front)).map(nb))
    const rests = new Set()
    for (const o of q.options) for (const t of tokens(o.t)) { const m = t.match(/^(un|non|in)(.{4,})$/); if (m) rests.add(m[2]) }
    const candidates = new Set(contentWords(rawShown))
    for (const t of tokens(rawShown)) if (rests.has(t)) candidates.add(t)
    const seenB = new Set()
    for (const w of candidates) {
      const b = nb(w)
      if (b.length < 4 || seenB.has(b) || own.has(b)) continue
      seenB.add(b)
      const holders = q.options.filter((o) => tokens(o.t).some((t) => nb(t) === b))
      if (holders.length === 1 && holders[0].ok && !tokens(holders[0].t).includes(w)) out.push(F('C27', id, `"${w}" from the stem has a near form (${b}) only in the answer "${holders[0].t}"`, 'warn'))
    }
  }

  // C29 all wrong options open the same way and the answer does not (warn): the shared opening alone gives the answer away.
  if (q.pick === 1) {
    const wrong = q.options.filter((o) => !o.ok)
    const key = q.options.find((o) => o.ok)
    if (key && wrong.length >= 3) {
      const openings = wrong.map((o) => optionOpening(o.t))
      const opening = openings[0]
      if (opening && openings.every((x) => x === opening) && optionOpening(key.t) !== opening) out.push(F('C29', id, `the wrong options all open with "${opening}" and the answer "${key.t}" does not: reword so no option stands out by its opening`, 'warn'))
    }
  }

  // C30 sibling scopes (warn): the ask names one group of a family ("staff"), so a wrong option naming another group
  // ("the cooling fans") is a decoy a reader drops from the ask alone. The key is never checked.
  if (q.pick === 1) {
    const askWords = new Set(singular(fold(q.ask)).split(' ').filter(Boolean))
    for (const family of ctx.scopeFamilies || SCOPE_FAMILIES) {
      const hits = family.filter((group) => group.some((w) => askWords.has(w)))
      if (hits.length !== 1) continue
      const own = hits[0]
      const scopeWord = own.find((w) => askWords.has(w))
      for (const o of q.options.filter((x) => !x.ok)) {
        const oWords = new Set(singular(fold(o.t)).split(' ').filter(Boolean))
        if (own.some((w) => oWords.has(w))) continue
        if (family.some((group) => group !== own && group.some((w) => oWords.has(w)))) out.push(F('C30', id, `the ask is about "${scopeWord}" but the wrong option "${o.t}" names another scope: a reader drops it from the ask alone`, 'warn'))
      }
    }
  }

  // C11 length tell (single question)
  if (q.pick === 1) {
    const lens = q.options.map((o) => o.t.length)
    const key = q.options.findIndex((o) => o.ok)
    const sorted = [...lens].sort((a, b) => a - b)
    const mid = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
    if (lens.every((l, i) => i === key || l < lens[key]) && lens[key] > LONGEST_FACTOR * mid) out.push(F('C11', id, `the answer is the longest option by far (${lens[key]} characters, median ${mid})`))
  }

  // C14 acronyms
  const capsRe = /\b[A-Z][A-Z0-9]{1,5}\b/g
  // A word of a known acronym that has a space ("PCI DSS") passes when the whole acronym stands in the option: each word
  // alone is not on the list, so "PCI DSS" read as two unknown tokens (2026-12-16).
  const multiAcr = [...ctx.acronyms.keys()].filter((a) => /\s/.test(a))
  const cardNamed = ctx.cardAcronyms || new Set()
  for (const o of q.options) {
    const inMulti = new Set(multiAcr.filter((a) => new RegExp(`(^|[^A-Za-z0-9])${escRe(a)}([^A-Za-z0-9]|$)`).test(o.t)).flatMap((a) => a.split(/\s+/)))
    for (const tok of o.t.match(capsRe) || []) {
      if (!ctx.acronyms.has(tok) && !inMulti.has(tok) && !cardNamed.has(tok) && !ctx.frontTokens.has(tok) && !PLAIN_CAPS.has(tok)) out.push(F('C14', id, `option "${o.t}": "${tok}" is not a known acronym or card term`))
    }
  }
  if (q.level === 1 && card) {
    const own = `${card.front}\n${card.back}`
    for (const s of [q.stem, ...q.bullets]) {
      for (const m of s.matchAll(capsRe)) {
        const tok = m[0]
        if (PLAIN_CAPS.has(tok)) continue
        const inCard = new RegExp(`(^|[^\\p{L}\\p{N}])${escRe(tok)}([^\\p{L}\\p{N}]|$)`, 'u').test(own)
        const spelled = /^\s*\(/.test(s.slice(m.index + tok.length))
        if (!inCard && !spelled) out.push(F('C14', id, `level 1 stem uses "${tok}", which the card does not teach and the stem does not spell out`))
      }
    }
  }

  // C15 level 1
  if (q.level === 1) {
    if (sentences(q.stem).length > 4) out.push(F('C15', id, 'level 1 stem over 4 sentences'))
    if (q.neg) out.push(F('C15', id, 'level 1 is never negative'))
    if (q.artifact && card) {
      const words = ARTIFACT_WORDS[q.artifact.type] || []
      const own = `${card.front}\n${card.back}`
      if (!words.some((w) => new RegExp(`\\b${escRe(w)}s?\\b`, 'i').test(own))) out.push(F('C15', id, `level 1 ${q.artifact.type} artifact, but the card names no ${words.join(' or ')}`))
    }
  }

  // C16 (any level): an option NAMED like a course card carries that card's id. `item: null` on a real card's name hid a
  // later objective's term from the lesson-order rule below (found by a reviewer, 2026-11-17).
  for (const o of q.options) {
    const named = o.item === null ? namedCard(o.t, ctx.cardByName) : null
    if (named) out.push(F('C16', id, `option "${o.t}" names the course card ${named}: set its item to that id`))
  }
  // C16 lesson options
  if (q.level === 1 && card) {
    for (const o of q.options) {
      if (o.ok && o.item !== null && o.item !== q.item) out.push(F('C16', id, `level 1 answer "${o.t}" must be this card or null`))
      if (!o.ok && o.item !== null) {
        const other = ctx.items.get(o.item)
        // Taught before = an earlier lesson of this objective, or any card of an EARLIER objective (oversight, 2026-12-14).
        const ok = other && ((other.section === card.section && other.lesson !== null && card.lesson !== null && other.lesson <= card.lesson) || objBefore(other.section, card.section))
        if (!ok) out.push(F('C16', id, `level 1 wrong option "${o.t}" is a card not taught by this or an earlier lesson of ${card.section}, nor in an earlier objective`))
      }
    }
  }

  // C17 artifact (addresses and host names are checked in every text of the question)
  if (q.artifact) {
    for (const m of q.artifact.mark) if (m < 0 || m >= q.artifact.lines.length) out.push(F('C17', id, `artifact mark ${m} is not a line`))
  }
  for (const s of texts) {
    for (const ip of s.match(/(?<![\d.])\d{1,3}(?:\.\d{1,3}){3}(?!\.?\d)/g) || []) if (!docIPv4(ip)) out.push(F('C17', id, `IPv4 ${ip} is not in a documentation range`))
    for (const ip of ipv6Candidates(s)) if (!/^2001:0?db8(:|$)/i.test(ip)) out.push(F('C17', id, `IPv6 ${ip} is not in 2001:db8::/32`))
    const tld = s.match(new RegExp(`\\b[\\w-]+(?:\\.[\\w-]+)*\\.(?:${REAL_TLDS.join('|')})\\b`, 'i'))
    if (tld) out.push(F('C17', id, `host "${tld[0]}" ends in a real top-level domain (use .example, .test or .invalid)`))
  }

  // C18 cardSig
  if (card && q.cardSig !== cardSig(card)) out.push(F('C18', id, `cardSig ${q.cardSig} is not the card's ${cardSig(card)} (the card changed after the passes)`))

  // C20 source
  if (card) {
    const label = { definition: 'Definition', example: 'Example', keyPoints: 'Key Points' }[q.source.card]
    if (!new RegExp(`^${label}:`, 'm').test(card.back)) out.push(F('C20', id, `the card has no "${label}:" part`))
  }
  const heads = ctx.headingsFor ? ctx.headingsFor(q.obj) : null
  if (!heads || !heads.has(q.source.chapter.trim())) out.push(F('C20', id, `source.chapter "${q.source.chapter}" is not a heading of the chapters for ${q.obj}`))

  // C24 the ask names the answer's card or group (warn for now; judged in pass 3): "Which control from the X card"
  // or "Which <family> did it use" where only the answer belongs to X or to that family gives the answer away.
  for (const why of askGiveaway(q, ctx)) out.push(F('C24', id, `${why} (the ask gives the answer away)`, 'warn'))
  // C25 test-wise tells: the answer picked from plain wording or form, no security knowledge needed (warn; pass 3 judges).
  for (const why of formTells(q, ctx)) out.push(F('C25', id, `${why} (a test-wise tell)`, 'warn'))

  // C23 article
  if (/\b(a|an)\?/.test(q.ask) || /\b(a|an) _+/.test(q.ask)) {
    const v = q.options.map((o) => /^[aeiou]/i.test((o.t.match(/\p{L}/u) || [''])[0]))
    if (!(v.every(Boolean) || v.every((x) => !x))) out.push(F('C23', id, 'the ask ends with "a" or "an": options must all start with a vowel or all with a consonant'))
  }
  return out
}

const docIPv4 = (ip) => ip.split('.').every((n) => Number(n) <= 255) && (/^192\.0\.2\.\d+$/.test(ip) || /^198\.51\.100\.\d+$/.test(ip) || /^203\.0\.113\.\d+$/.test(ip))
// IPv6-looking tokens: hex groups with "::", or 4+ colons; a MAC address (six 2-digit groups) and clock times are not.
export function ipv6Candidates(s) {
  const out = []
  for (const m of String(s).matchAll(/(?<![\w:])(?:[0-9a-f]{0,4}:){2,7}[0-9a-f]{0,4}(?![\w:])/gi)) {
    const t = m[0]
    if (/^([0-9a-f]{2}:){5}[0-9a-f]{2}$/i.test(t)) continue
    if (t.includes('::') || (t.match(/:/g) || []).length >= 4) out.push(t)
  }
  return out
}

// ── across questions ──
// `questions` = shaped questions (C1 passed) of one bank build; `opts.allowShort` = at least 6 per card, not 10;
// `opts.shortOk(cardId)` decides per card instead; it may return the card's reason string (a short card needs a
// recorded reason, see SHORT_REASON_MIN and shortNeed).
// `opts.cards` = the card ids whose questions are being built (every quizzable card of each objective present).
export function checkSet(questions, ctx, { allowShort = false, shortOk = null, shared = {}, cardPaths = null } = {}) {
  const out = []
  const knownIds = new Set(questions.map((q) => q.id))
  const byObj = groupBy(questions, (q) => q.obj)
  const byCard = groupBy(questions, (q) => q.item)

  // C3 (set): ids unique
  for (const [id, list] of groupBy(questions, (q) => q.id)) if (list.length > 1) out.push(F('C3', id, `id ${id} is used ${list.length} times`))

  for (const [obj, list] of byObj) {
    // C8 share
    const neg = list.filter((q) => q.neg).length
    if (neg && neg / list.length >= NEG_SHARE_MAX) out.push(F('C8', obj, `objective ${obj}: ${neg} of ${list.length} questions are negative (under ${NEG_SHARE_MAX * 100}% allowed)`))
    // C11 per objective
    const ones = list.filter((q) => q.pick === 1)
    const longest = ones.filter(keyStrictlyLongest)
    if (ones.length && longest.length / ones.length > LONGEST_SHARE_MAX) out.push(F('C11', obj, `objective ${obj}: the answer is the longest option in ${longest.length} of ${ones.length} questions (at most ${LONGEST_SHARE_MAX * 100}%)`))
    // C12 stored position
    const four = ones.filter((q) => q.options.length === 4)
    if (four.length >= POSITION_MIN_QUESTIONS) {
      for (let p = 0; p < 4; p++) {
        const share = four.filter((q) => q.options[p].ok).length / four.length
        if (share < POSITION_SHARE[0] || share > POSITION_SHARE[1]) out.push(F('C12', obj, `objective ${obj}: position ${'ABCD'[p]} holds the answer in ${Math.round(share * 100)}% (15 to 35%)`))
      }
    }
    // C13 near copies across cards of one objective (warn)
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      if (list[i].item === list[j].item) continue
      if (jaccard(cw(list[i]), cw(list[j])) >= JACCARD_MAX) out.push(F('C13', list[j].id, `reads like ${list[i].id} (another card of ${obj})`, 'warn'))
    }
    // C22 coverage: every quizzable card of the objective has its questions
    for (const [cid, it] of ctx.items) if (it.section === obj && it.kind !== 'brief' && !byCard.has(cid)) out.push(F('C22', cid, `card ${cid} (${it.front}) of ${obj} has no questions`))
  }

  // C13 course-wide stem duplicates
  for (const [k, list] of groupBy(questions, stemKey)) if (k && list.length > 1) out.push(F('C13', list[1].id, `same stem and ask as ${list[0].id}`))

  for (const [cid, list] of byCard) {
    // C11 per card
    const longest = list.filter((q) => q.pick === 1 && keyStrictlyLongest(q)).length
    if (longest > LONGEST_PER_CARD_MAX) out.push(F('C11', cid, `card ${cid}: the answer is the longest option in ${longest} questions (at most ${LONGEST_PER_CARD_MAX})`))
    // C13 within a card
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i]; const b = list[j]
      if (keyText(a) === keyText(b) && fold(a.detail) === fold(b.detail)) out.push(F('C13', b.id, `same answer and deciding detail as ${a.id}`))
      if (jaccard(cw(a), cw(b)) >= JACCARD_MAX) out.push(F('C13', b.id, `reads like ${a.id} (same card)`))
      // C28 (warn): the same answer on one card, any key of either (select-N included), with an overlapping deciding
      // detail: the two may ask one decision twice (rubric T8). A reader judges each flagged pair.
      if (keyText(a) === keyText(b) && fold(a.detail) === fold(b.detail)) continue
      const hit = a.options.filter((o) => o.ok).find((x) => b.options.some((y) => y.ok && sameKeyText(x.t, y.t)))
      // A key that is the card's own name is asked by many identify questions: only a shared detail word counts then.
      const isName = hit && sameKeyText(hit.t, String(ctx.items.get(cid)?.front || '').replace(/\(.*?\)/g, ' '))
      if (hit && !(isName && (!fold(a.detail) || !fold(b.detail))) && detailsOverlap(a.detail, b.detail)) out.push(F('C28', b.id, `same answer as ${a.id} ("${hit.t}") with an overlapping deciding detail: check they ask different decisions`, 'warn'))
    }
    // C22 mix and count
    const l1 = list.filter((q) => q.level === 1)
    const d = l1.filter((q) => q.kind === 'definition').length
    const s = l1.filter((q) => q.kind === 'scenario').length
    if (list.filter((q) => q.kind === 'artifact').length > 2) out.push(F('C22', cid, `card ${cid}: at most 2 artifact questions`))
    if (list.filter((q) => q.pick > 1).length > 2) out.push(F('C22', cid, `card ${cid}: at most 2 select-N questions`))
    const targets = Array.isArray(shared?.[cid]) ? shared[cid] : null
    if (targets) {
      const sec = ctx.items.get(cid)?.section
      const good = []
      for (const tid of targets) {
        const tq = byCard.get(tid)
        if (tid === cid || !tq || !ctx.items.has(tid) || !objBefore(ctx.items.get(tid).section, sec)) out.push(F('C22', cid, `card ${cid}: shares ${tid}, which is not a card with questions in an earlier objective`))
        else good.push(...tq)
      }
      if (typeof (shortOk ? shortOk(cid) : null) === 'string') out.push(F('C22', cid, `card ${cid}: listed in both shared.json and short.json`))
      // level 1 mix over own + good questions
      const pool = [...list, ...good]
      const bd = pool.filter((q) => q.level === 1 && q.kind === 'definition').length
      const bs = pool.filter((q) => q.level === 1 && q.kind === 'scenario').length
      if (bd < 2 || bs < 2) out.push(F('C22', cid, `card ${cid}: needs at least 2 definition and 2 scenario questions at level 1 counting shared (has ${bd} and ${bs})`))
      if (list.length < SHARED_OWN_MIN) out.push(F('C22', cid, `card ${cid}: ${list.length} own questions, ${SHARED_OWN_MIN} needed (shared card)`))
      if (list.length + good.length < 10) out.push(F('C22', cid, `card ${cid}: ${list.length} own + ${good.length} shared questions, 10 needed`))
      if (list.length > 10) out.push(F('C22', cid, `card ${cid}: ${list.length} questions, at most 10`))
      continue
    }
    const short = shortOk ? shortOk(cid) : allowShort
    const missing = shortReasonIds(short).filter((i) => !knownIds.has(i))
    if (missing.length) out.push(F('C22', cid, `card ${cid}: its short reason names ${missing.join(', ')}, not in the bank`))
    // A card whose decisions other questions ask (named by id) may ship with as few as one of each kind at level 1.
    const overlap = typeof short === 'string' && shortNeed(short, knownIds) === OVERLAP_SHORT_MIN
    let noL1 = false
    if (overlap && OVERVIEW_RE.test(short)) {
      const paths = cardPaths || {}
      const outside = shortReasonIds(short).filter((i) => !isUnder(paths[i.replace(/\.\d+$/, '')], paths[cid]))
      if (outside.length) out.push(F('C22', cid, `card ${cid}: its overview reason names ${outside.join(', ')}, not a card under it in the outline`))
      else noL1 = true
    }
    const mix = noL1 ? 0 : overlap ? 1 : 2
    // A reason recording that a second level 1 scenario would repeat a decision lowers ONLY the scenario count to 1.
    const mixS = typeof short === 'string' && ONE_L1_SCENARIO_RE.test(short) ? Math.min(1, mix) : mix
    if (d < mix || s < mixS) out.push(F('C22', cid, `card ${cid}: needs at least ${mix} definition and ${mixS} scenario questions at level 1 (has ${d} and ${s})`))
    const need = noL1 ? (OVERVIEW_HOLD_RE.test(short) ? OVERVIEW_HOLD_MIN : OVERVIEW_SHORT_MIN) : typeof short === 'string' ? shortNeed(short, knownIds) : short ? 6 : 10
    if (list.length < need) out.push(F('C22', cid, `card ${cid}: ${list.length} questions, ${need} needed${short ? ' (short card)' : shortOk || allowShort ? ' (6 to 9 only with --allow-short and its reason in bank/short.json)' : ''}`))
    if (list.length > 10) out.push(F('C22', cid, `card ${cid}: ${list.length} questions, at most 10`))
  }
  return out
}

// A short card's reason (bank/short.json, recorded in the manifest) must say something: at least this many characters.
export const SHORT_REASON_MIN = 15
// A shared card keeps at least this many questions of its own (C22, shared.json).
export const SHARED_OWN_MIN = 1
// C28 helpers. Key words: 3+ letters, not a stop word, stemmed. Two keys are the same when one's words hold the
// other's, or they share at least half their words. Details overlap when either is empty or they share a 4+ letter word.
const keyWords = (t) => new Set(tokens(t).filter((w) => w.length >= 3 && !STOP_WORDS.has(w) && !SMALL_STOP.has(w)).map(stemWord))
export function sameKeyText(x, y) {
  const A = keyWords(x); const B = keyWords(y)
  if (!A.size || !B.size) return false
  const inter = [...A].filter((w) => B.has(w)).length
  return inter === A.size || inter === B.size || inter / (A.size + B.size - inter) >= 0.5
}
export function detailsOverlap(a, b) {
  if (!fold(a) || !fold(b)) return true
  const B = keyWords(b)
  return [...keyWords(a)].some((w) => w.length >= 4 && B.has(w))
}
// Acronyms a CARD teaches by name without being on the course acronym list (oversight, 2026-12-16): C14 accepts one
// only when the bank's card-acronyms.json quotes the card-back sentence that names it TOGETHER WITH what it covers
// ("public company reporting falls under laws like SOX"). The quote must stand in that card's back and hold the
// acronym as a word; whether it states a scope is judged by review, the quote kept so it can be. A bare mention fails
// review, not this code. `entries` = { ACR: { card, quote } } → { ok: Set of accepted acronyms, problems: [] }.
export function cardNamedAcronyms(entries, ctx) {
  const ok = new Set()
  const problems = []
  for (const [acr, e] of Object.entries(entries || {})) {
    const card = ctx.items.get(e?.card)
    const quote = typeof e?.quote === 'string' ? e.quote.trim() : ''
    if (!card) { problems.push(`card-acronyms.json: ${acr} names card ${e?.card}, not in the course`); continue }
    if (!quote || !card.back.includes(quote)) { problems.push(`card-acronyms.json: ${acr}: the quote is not in ${e.card}'s back`); continue }
    if (!new RegExp(`(^|[^A-Za-z0-9])${escRe(acr)}([^A-Za-z0-9]|$)`).test(quote)) { problems.push(`card-acronyms.json: ${acr}: the quote does not name it`); continue }
    ok.add(acr)
  }
  return { ok, problems }
}
// A short.json reason saying a second level 1 scenario repeats another question's decision (oversight, 2026-12-14),
// or that the card's decision resists a fair level 1 frame after three failed frames, named by their review logs
// (oversight, 2026-12-16: "resists a fair level-1 frame; 3 frames failed (logs r4-r6)").
export const ONE_L1_SCENARIO_RE = /a second level 1 scenario repeats|resists a fair level-1 frame; \d+ frames failed \(logs [^)]+\)/i
// An OVERVIEW card whose every decision its child cards ask may ship with 3 questions and no level 1 mix (oversight,
// 2026-12-16), only when its reason says "an overview whose decisions its child cards ask", names the asking questions
// by id (the overlap reason), AND every named question's card sits under this card in the outline (child or
// grandchild; `cardPaths` = card id → outline path, read by the build from the source cards). Without the paths the
// exception never applies.
export const OVERVIEW_RE = /an overview whose decisions its child cards ask/i
export const OVERVIEW_SHORT_MIN = 3
// An overview that lost a question to an oversight hold may ship at 2, only when its reason (already a valid overview
// reason) also says "dropped after an oversight hold (logs ...)" (oversight, 2026-12-16). Never below 2.
export const OVERVIEW_HOLD_RE = /dropped after an oversight hold \(logs [^)]+\)/i
export const OVERVIEW_HOLD_MIN = 2
const isUnder = (child, parent) => Array.isArray(child) && Array.isArray(parent) && child.length > parent.length && parent.every((p, i) => String(child[i]).trim().toLowerCase() === String(p).trim().toLowerCase())
// True only when objective a sits strictly before objective b (numeric parts: '2.9' before '2.10').
export function objBefore(a, b) {
  const pa = String(a).split('.')
  const pb = String(b).split('.')
  if (!pa.every((p) => /^\d+$/.test(p)) || !pb.every((p) => /^\d+$/.test(p))) return false
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i] === undefined ? 0 : Number(pa[i])
    const y = pb[i] === undefined ? 0 : Number(pb[i])
    if (x !== y) return x < y
  }
  return false
}
// Words that can qualify a card name in an option ("key escrow for backup"): the card they hang on still counts (C26).
export const QUALIFIER_WORDS = new Set(['on', 'of', 'for', 'at', 'in', 'across', 'between', 'with', 'after', 'before', 'to', 'from', 'by', 'around', 'inside', 'per'])

// Sibling scopes (C30): each family is a list of groups of words; an ask naming one group limits the decoys to it.
export const SCOPE_FAMILIES = [
  [
    ['people', 'staff', 'personnel', 'employee', 'roster'],
    ['technology', 'server', 'software', 'hardware', 'application', 'cpu', 'processor'],
    ['infrastructure', 'power', 'cooling', 'facility', 'rack'],
  ],
]

// The opening of an option (C29): first word, or the first two after a pronoun or small linking word.
const OPENING_PAIR_WORDS = new Set(['it', 'its', 'they', 'their', 'this', 'these', 'that', 'those', 'to', 'by', 'only', 'each', 'every', 'no'])
export function optionOpening(t) {
  const words = singular(fold(t).replace(/^(a|an|the) /, '')).split(' ').filter(Boolean)
  if (!words.length) return ''
  if (OPENING_PAIR_WORDS.has(words[0]) && words.length > 1) return `${words[0]} ${words[1]}`
  return words[0]
}
export const shortReasonOk = (r) => typeof r === 'string' && r.trim().length >= SHORT_REASON_MIN

// A card may ship with 4 or 5 questions only when its recorded reason says "its decisions are asked by" and NAMES the
// questions that ask them by full id (i1-3-abc0c1a4.5), in any bank, a sibling card's included (oversight
// 2026-12-16: a bank name alone could not be checked, and a dropped question would leave the reason false). A plain
// short reason keeps 6; no reason keeps 10. `known` = the ids in the bank: a named id missing there does not count.
export const OVERLAP_SHORT_MIN = 4
export const SHORT_ID_RE = /\bi\d+-\d+-[0-9a-f]{8}\.\d+\b/g
export const shortReasonIds = (reason) => (typeof reason === 'string' ? reason.match(SHORT_ID_RE) || [] : [])
export function shortNeed(reason, known = null) {
  if (typeof reason !== 'string' || reason.trim().length < SHORT_REASON_MIN) return 10
  if (/its decisions are asked by/i.test(reason)) {
    const ids = shortReasonIds(reason)
    if (ids.length && (!known || ids.every((i) => known.has(i)))) return OVERLAP_SHORT_MIN
  }
  return 6
}

const groupBy = (list, fn) => { const m = new Map(); for (const x of list) { const k = fn(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x) } return m }
export const stemKey = (q) => fold(`${q.stem} ${q.ask}`).replace(/\d+/g, '#')
const keyText = (q) => q.options.filter((o) => o.ok).map((o) => fold(o.t)).sort().join('|')
const cw = (q) => contentWords([q.stem, ...q.bullets, q.ask, ...(q.artifact?.lines || [])].join('\n'))
export const jaccard = (a, b) => {
  if (!a.size && !b.size) return 0
  let n = 0
  for (const x of a) if (b.has(x)) n++
  return n / (a.size + b.size - n)
}
const keyStrictlyLongest = (q) => {
  const k = q.options.findIndex((o) => o.ok)
  return q.options.every((o, i) => i === k || o.t.length < q.options[k].t.length)
}

// C19 own words: `findCopies(texts) → [{ where, run }]` (the build passes verbatim.mjs against the outline).
export const questionTexts = (q) => [
  { where: `${q.id} stem`, text: q.stem }, ...q.bullets.map((b, i) => ({ where: `${q.id} bullet ${i}`, text: b })),
  { where: `${q.id} ask`, text: q.ask }, ...(q.artifact?.lines || []).map((l, i) => ({ where: `${q.id} artifact ${i}`, text: l })),
  ...q.options.flatMap((o, i) => [{ where: `${q.id} option ${i}`, text: o.t }, { where: `${q.id} why ${i}`, text: o.why }]),
  { where: `${q.id} explain`, text: q.explain }, ...(q.edge ? [{ where: `${q.id} edge`, text: q.edge }] : []),
]
export function checkOwnWords(q, findCopies) {
  return findCopies(questionTexts(q)).map((c) => F('C19', q.id, `shares wording with the outline, rewrite it: ${c.where}: "${c.run}"`))
}

// C21 stamps: every required pass stamped with the hash of the text as it is now. `hashOf(q)` is injected (SHA-256).
export const REQUIRED_PASSES = ['p1', 'p2', 'p3', 'p4', 'oversight']
export const requiredPasses = (q) => ((q.word === 'BEST' || q.word === 'MOST') ? ['p1', 'p2', 'p2b', 'p3', 'p4', 'oversight'] : REQUIRED_PASSES)
export function checkStamps(q, stamp, hashOf) {
  const h = hashOf(q)
  const missing = requiredPasses(q).filter((p) => !stamp || !stamp[p])
  const stale = requiredPasses(q).filter((p) => stamp && stamp[p] && stamp[p] !== h)
  const out = []
  if (missing.length) out.push(F('C21', q.id, `not stamped by ${missing.join(', ')}`))
  if (stale.length) out.push(F('C21', q.id, `changed after ${stale.join(', ')} (the stamp no longer matches the text)`))
  // A blind solver who picked another answer on THIS exact text is evidence a learner will too: it never ships until the
  // text changes (bank-stamp.mjs `miss` records the hash; a later agreeing solver does not settle it).
  if (Array.isArray(stamp?.miss) && stamp.miss.includes(h)) out.push(F('C21', q.id, 'a blind solver picked another answer on this exact text: rewrite it'))
  return out
}

// THE FORBIDDEN PHRASES check (a local, gitignored list): a question must not contain a near match of a listed
// phrase in anything the learner sees: stem, bullets, ask, artifact lines, options, why lines, and the explanation's
// explain, edge and detail. A content word HERE is 3+ letters and not a small or stop word (stricter than C10's 5+
// letters, so short phrases still count). Near match, after fold: the whole phrase; a
// run of 3+ consecutive phrase words that holds at least one content word (a bare "of the following" is not a match);
// or, for a phrase with 3+ content words, 70% or more of them inside any 12-word window.
export const PHRASE_RUN = 3
export const PHRASE_SHARE = 0.7
export const PHRASE_WINDOW = 12
const isContent = (w) => w.length >= 3 && !SMALL_WORDS.has(w) && !STOP_WORDS.has(w)
const SMALL_WORDS = new Set('the and for with from that this into onto its are was were has have had not but nor can may will his her him she they them their our you your who whom what when which why how all any each its own per via one two out off too than then also only such these those there here'.split(' '))
export function phraseHit(text, phrase) {
  const t = tokens(text)
  const p = tokens(phrase)
  if (!p.length || !t.length) return null
  const tj = ` ${t.join(' ')} `
  if (tj.includes(` ${p.join(' ')} `)) return `the whole phrase`
  for (let i = 0; i + PHRASE_RUN <= p.length; i++) {
    for (let n = p.length - i; n >= PHRASE_RUN; n--) {
      const run = p.slice(i, i + n)
      if (!run.some(isContent)) continue
      if (tj.includes(` ${run.join(' ')} `)) return `a ${n}-word run "${run.join(' ')}"`
    }
  }
  const content = [...new Set(p.filter(isContent))]
  if (content.length >= 3) {
    for (let i = 0; i < Math.max(1, t.length - PHRASE_WINDOW + 1); i++) {
      const win = new Set(t.slice(i, i + PHRASE_WINDOW))
      const n = content.filter((w) => win.has(w)).length
      if (n / content.length >= PHRASE_SHARE) return `${n} of its ${content.length} content words in 12 words`
    }
  }
  return null
}
export function checkForbidden(q, phrases) {
  const where = [['stem', q.stem], ...q.bullets.map((b, i) => [`bullet ${i}`, b]), ['ask', q.ask],
    ...(q.artifact?.lines || []).map((l, i) => [`artifact ${i}`, l]),
    ...q.options.flatMap((o, i) => [[`option ${i}`, o.t], [`why ${i}`, o.why]]),
    ['explain', q.explain], ['edge', q.edge || ''], ['detail', q.detail]]
  const out = []
  phrases.forEach((ph, k) => {
    for (const [w, text] of where) {
      const hit = phraseHit(text, ph)
      // The listed phrase itself is never printed (the list stays private): only its number.
      if (hit) { out.push(F('CF', q.id, `${w} near-matches forbidden phrase #${k + 1} (${hit.replace(/".*"/, 'a run')})`)); break }
    }
  })
  return out
}
