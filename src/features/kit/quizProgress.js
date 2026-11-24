// THE QUIZ COUNT THAT NEVER GROWS (learners saw "Question 1 of 10" turn into "4 of 12" after misses, and a boss fight
// count 24, 25, 26): the main set is counted on its own; a missed question asked once more at the end (`_retry`) and a
// question a fight put in (`_extra`, an attack) are labelled apart and never change the total.
// → { kind: 'main' | 'retry' | 'extra', i, n, done, ri, rn }
//   i/n = position in the main set (1-based) and its size; done = main questions finished (for the progress bar);
//   ri/rn = position among the retries and their count (kind 'retry').
export function quizProgress(questions, idx, answered = false) {
  const list = questions || []
  const isMain = (q) => !!q && !q._retry && !q._extra
  const n = list.filter(isMain).length
  const q = list[idx]
  const mainBefore = list.slice(0, idx).filter(isMain).length
  const kind = !q ? 'main' : q._retry ? 'retry' : q._extra ? 'extra' : 'main'
  const done = Math.min(n, mainBefore + (kind === 'main' && answered ? 1 : 0))
  const retries = list.filter((x) => x && x._retry)
  const ri = kind === 'retry' ? list.slice(0, idx + 1).filter((x) => x && x._retry).length : 0
  return { kind, i: kind === 'main' ? mainBefore + 1 : Math.max(1, mainBefore), n, done, ri, rn: retries.length }
}
