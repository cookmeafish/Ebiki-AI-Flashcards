// Owner-fixes item 8: the local model reads every course card's example and flags abstract ones; Claude reads every flag.
// Run it on its OWN engine inside one gpu-turn per chunk (127.0.0.1:11435 is the lane worker's per-ticket engine, not a
// service: calling it hangs). Start the engine with /opt/local-ai/lib/llama_engine.serving(model, ollama) on
// LOCAL_AI_LLAMA_PORT (e.g. 11436), point LOCAL_URL at <url>/v1/chat/completions, run `--max 200`, and loop while the
// output reads "read N" with N > 0 and not "left 0" ("read 0" = nothing answered: stop, never loop).
// Output (resumable, one line per card): dev/local-tasks/card-examples-flags.jsonl
import fs from 'node:fs'
import path from 'node:path'
import { latestCardFiles, exampleInput, parseExampleVerdict } from './cards-lib.mjs'

const DIR = 'dev/careers/sources/security-plus-sy0-701/cards'
const OUT = 'dev/local-tasks/card-examples-flags.jsonl'
const URL = process.env.LOCAL_URL || 'http://127.0.0.1:11435/v1/chat/completions'
const MAX = Number(process.argv[process.argv.indexOf('--max') + 1]) || 100
const SYSTEM = 'You check study cards. Answer ONLY with JSON: {"abstract":"YES" or "NO","reason":"under 12 words"}. ' +
  'abstract=YES when the Example is not a concrete situation: it only restates the definition, names no actor, system, ' +
  'number or event, or is a generic sentence such as "an organization uses it to improve security". abstract=NO when ' +
  'it shows someone or something doing a specific thing.'

const done = new Set(fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').split('\n').filter(Boolean)
  .map((l) => { try { const j = JSON.parse(l); return j.abstract ? `${j.file}#${j.i}` : '' } catch { return '' } }) : [])
const todo = []
for (const file of latestCardFiles(fs.readdirSync(DIR))) {
  JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8')).forEach((card, i) => {
    if (card.kind !== 'brief' && !done.has(`${file}#${i}`)) todo.push({ file, i, card })
  })
}
let n = 0
for (const { file, i, card } of todo.slice(0, MAX)) {
  let text = ''
  try {
    const r = await fetch(URL, { method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(300000),
      body: JSON.stringify({ model: 'local-qwen4-uncensored:latest', temperature: 0, max_tokens: 300,
        chat_template_kwargs: { enable_thinking: false },
        messages: [{ role: 'system', content: SYSTEM }, { role: 'user', content: exampleInput(card) }] }) })
    text = (await r.json()).choices?.[0]?.message?.content || ''
  } catch (e) { text = '' }
  const v = parseExampleVerdict(text)
  fs.appendFileSync(OUT, JSON.stringify({ file, i, term: card.term, ...v }) + '\n')
  if (v.abstract) n++
}
console.log(`read ${n} left ${Math.max(0, todo.length - n)}`)
