// Pure counting helpers for composing mock exams (plan D7.2). No imports, no
// browser APIs, no mutation of inputs. A weight or card count that is not a
// finite number above 0 counts as 0.

function positive(value) {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

// Integer counts proportional to `weights` that sum exactly to `total`.
// Each item first gets the floor of weight * total / sum; the leftover units
// go one each, larger remainder first, then the larger weight, then the
// earlier index. All zeros when the sum of weights is 0 or total <= 0; [] for [].
export function largestRemainder(weights, total) {
  const list = Array.isArray(weights) ? weights : [];
  let counts = list.map(positive);
  const zeros = counts.map(() => 0);
  if (!Number.isFinite(total) || total < 1) return zeros;
  total = Math.floor(total);
  // Huge weights would overflow the sum: scale them by the largest first.
  if (!Number.isFinite(counts.reduce((a, b) => a + b, 0))) {
    const top = Math.max(...counts);
    counts = counts.map((w) => w / top);
  }
  const sum = counts.reduce((a, b) => a + b, 0);
  if (sum <= 0) return zeros;
  // Floor of w * total / sum, corrected so the remainder w * total - floor * sum is in [0, sum). With whole weights
  // the remainders are exact integers, so true ties stay ties (decimal remainders broke the pinned tie-break).
  const result = counts.map((w) => Math.floor((w * total) / sum));
  const rem = counts.map((w, i) => {
    let r = w * total - result[i] * sum;
    while (r < 0) { result[i] -= 1; r += sum; }
    while (r >= sum) { result[i] += 1; r -= sum; }
    return r;
  });
  let leftover = total - result.reduce((a, b) => a + b, 0);
  if (leftover >= 1) {
    const order = counts
      .map((w, i) => ({ w, i }))
      .sort((a, b) => {
        const ra = rem[a.i];
        const rb = rem[b.i];
        if (rb !== ra) return rb - ra;
        if (a.w !== b.w) return b.w - a.w;
        return a.i - b.i;
      });
    for (let k = 0; k < order.length && leftover >= 1; k += 1) {
      result[order[k].i] += 1;
      leftover -= 1;
    }
  }
  return result;
}

// Share `n` questions over objectives with these card counts; an objective
// never gets more than its card count. With fewer questions than objectives
// with cards, the n objectives with the most cards get 1 each (ties: earlier
// index). Otherwise every objective with cards gets 1, then the rest go out by
// largestRemainder over the objectives that still have room (weight = card
// count, 0 when full), each capped at its room, repeated until all n are given
// or no objective has room. With fewer cards than n the total is short.
export function objectiveShares(cards, n) {
  const list = Array.isArray(cards) ? cards : [];
  // Whole cards and whole questions only (a fractional n handed out more than n).
  const counts = list.map((c) => Math.floor(positive(c)));
  const shares = counts.map(() => 0);
  const total = Math.floor(positive(n));
  const withCards = [];
  for (let i = 0; i < counts.length; i += 1) {
    if (counts[i] > 0) withCards.push(i);
  }
  if (withCards.length === 0) return shares;
  if (total < withCards.length) {
    const byMost = withCards.slice().sort((a, b) => counts[b] - counts[a] || a - b);
    for (let k = 0; k < total; k += 1) shares[byMost[k]] += 1;
    return shares;
  }
  for (const i of withCards) shares[i] = 1;
  let remaining = total - withCards.length;
  for (;;) {
    const room = counts.map((c, i) => c - shares[i]);
    if (remaining <= 0 || room.every((r) => r <= 0)) break;
    const weight = counts.map((c, i) => (room[i] > 0 ? c : 0));
    const extra = largestRemainder(weight, remaining);
    let given = 0;
    for (let i = 0; i < extra.length; i += 1) {
      const add = Math.min(extra[i], room[i]);
      shares[i] += add;
      given += add;
    }
    remaining -= given;
    if (given === 0) break;
  }
  return shares;
}