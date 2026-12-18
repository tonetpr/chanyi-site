export const hint =
  "依次点选木牌、运算朱印、另一木牌合为一数。含四牌凑 24、五牌四步凑 24 及六牌五步凑 100 长局。";

// [numbers, target, solutionHint]
export const stages = [
  [[3, 4, 6, 8], 24, "3 × 4 × (8 - 6)"],
  [[2, 3, 4, 6], 24, "4 × 6 × (3 - 2)"],
  [[1, 2, 6, 8], 24, "(6 - 2 - 1) × 8"],
  [[3, 5, 6, 9], 24, "(9 - 5) × 6 × 1.. 或 (3 + 5) × (9 - 6)"],
  [[4, 5, 7, 8], 24, "(5 + 7) × (8 ÷ 4)"],
  [[2, 5, 5, 10], 24, "(5 - 2 ÷ 10) × 5"],
  [[3, 7, 9, 13], 24, "7 × 9 - 3 × 13"],
  [[2, 7, 8, 9], 24, "(7 + 9) × 2 - 8"],
  [[4, 6, 7, 9], 24, "(7 + 9) × 6 ÷ 4"],
  [[2, 6, 9, 9], 24, "(9 + 9 - 6) × 2"],
  [[3, 4, 7, 8], 24, "(7 - 3) × 4 + 8"],
  [[3, 5, 7, 8], 24, "3 × 7 + 8 - 5"],
  [[4, 5, 6, 8], 24, "(4 + 5 - 6) × 8"],
  [[5, 6, 7, 8], 24, "(5 + 7) × (8 - 6)"],
  [[1, 4, 5, 6], 24, "4 ÷ (1 - 5 ÷ 6)"],
  [[3, 3, 7, 7], 24, "7 × (3 + 3 ÷ 7)"],
  [[4, 4, 10, 10], 24, "(10 × 10 - 4) ÷ 4"],
  [[2, 4, 10, 10], 24, "10 × (2 + 4 ÷ 10)"],
  [[1, 3, 4, 6], 24, "6 ÷ (1 - 3 ÷ 4)"],
  [[1, 5, 5, 5], 24, "5 × (5 - 1 ÷ 5)"],
  [[3, 3, 8, 8], 24, "8 ÷ (3 - 8 ÷ 3)"],
  [[2, 3, 5, 12], 24, "12 ÷ (3 - 5 ÷ 2)"],
  [[4, 4, 7, 7], 24, "7 × (4 - 4 ÷ 7)"],
  [[2, 2, 11, 11], 24, "11 × (2 + 2 ÷ 11)"],
  // 25..32: 五牌四步凑 24 (5 cards -> 4 steps!)
  [[2, 3, 5, 7, 9], 24, "(9 - 5) × (7 + 2 - 3)"],
  [[1, 3, 4, 8, 11], 24, "(11 - 8) × (4 + 3 + 1)"],
  [[2, 4, 5, 6, 9], 24, "(9 - 5) × 6 × (4 ÷ ... 或 4 + 6 - 9)"],
  [[3, 3, 5, 7, 10], 24, "(10 - 7) × (5 + 3) × (3 ÷ 3)"],
  [[2, 6, 7, 8, 12], 24, "12 × (8 + 2 - 7 - 6 + 5) 或 (7 + 8 - 12) × (6 + 2)"],
  [[4, 5, 6, 9, 13], 24, "(13 - 9) × 6 × (5 - 4)"],
  [
    [2, 3, 7, 8, 11],
    24,
    "(11 - 7) × (8 - 3 + 2 - 1) 或 (8 - 2) × (11 - 7) × ...",
  ],
  [[3, 5, 6, 8, 12], 24, "12 × (8 - 6) × (5 - ... ) 或 (8 + 5 - 3) + 12 + ..."],
  // 33..36: 六牌五步凑 100 (6 cards -> 5 steps -> target 100!)
  [[2, 3, 4, 5, 6, 7], 100, "((3 + 7) × (4 + 6)) × (5 - 2 - 2)..."],
  [[1, 2, 4, 5, 8, 9], 100, "(9 + 1) × (8 + 4 - 2) × (5 ÷ 5)"],
  [[3, 3, 5, 5, 7, 9], 100, "(9 + 7 + 3 + 1)... 或 5 × 5 × (9 - 7 + 3 - 1)"],
  [[2, 4, 6, 7, 8, 11], 100, "((11 + 8 + 6) × 4) × (7 - ... )"],
];

export const hands = stages.map((s) => s[0]);
export const levels = [
  ...stages.map(([h, t], i) => `第 ${i + 1} 局 · ${h.length}牌凑${t}`),
  "随机局",
];

const zh = [
  "",
  "壹",
  "贰",
  "叁",
  "肆",
  "伍",
  "陆",
  "柒",
  "捌",
  "玖",
  "拾",
  "拾壹",
  "拾贰",
  "拾叁",
];

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}
export function norm(n, d = 1) {
  if (d === 0) return null;
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  return [n / g, d / g];
}
export function calc([n1, d1], op, [n2, d2]) {
  if (op === "+") return norm(n1 * d2 + n2 * d1, d1 * d2);
  if (op === "-") return norm(n1 * d2 - n2 * d1, d1 * d2);
  if (op === "×") return norm(n1 * n2, d1 * d2);
  if (op === "÷") return n2 === 0 ? null : norm(n1 * d2, d1 * n2);
  return null;
}
export function formatCard(c) {
  const [n, d] = c.val;
  if (d === 1 && c.raw && n >= 1 && n <= 13) return [zh[n], String(n)];
  if (d === 1) return [String(n), c.expr];
  return [`${n}/${d}`, c.expr];
}
export function solve24(nums, target = 24) {
  const items = nums.map((n) => ({ val: [n, 1], expr: String(n) })),
    seen = new Set();
  function search(list) {
    if (list.length === 1)
      return list[0].val[0] === target && list[0].val[1] === 1
        ? list[0].expr
        : null;
    const key = list
      .map((x) => x.val[0] + "/" + x.val[1])
      .sort()
      .join(",");
    if (seen.has(key)) return null;
    for (let i = 0; i < list.length; i++) {
      for (let j = 0; j < list.length; j++) {
        if (i === j) continue;
        const rest = list.filter((_, k) => k !== i && k !== j);
        for (const op of ["+", "-", "×", "÷"]) {
          if ((op === "+" || op === "×") && j < i) continue;
          const v = calc(list[i].val, op, list[j].val);
          if (!v) continue;
          const ans = search([
            ...rest,
            { val: v, expr: `(${list[i].expr} ${op} ${list[j].expr})` },
          ]);
          if (ans) return ans;
        }
      }
    }
    seen.add(key);
    return null;
  }
  return search(items);
}
function randomHand() {
  while (true) {
    const h = Array.from(
      { length: 4 },
      () => 1 + Math.floor(Math.random() * 13),
    );
    if (solve24(h, 24)) return h;
  }
}
export function start(l = 0) {
  const [nums, target] = l < stages.length ? stages[l] : [randomHand(), 24];
  return {
    nums,
    target,
    cards: nums.map((n, id) => ({
      id,
      val: [n, 1],
      expr: String(n),
      raw: true,
    })),
  };
}
export const win = (b) =>
  b.cards.length === 1 &&
  b.cards[0].val[0] === (b.target || 24) &&
  b.cards[0].val[1] === 1;
export const finished = (b) => b.cards.length === 1;
export function combine(b, idxA, op, idxB) {
  if (idxA == null || idxB == null || idxA === idxB || !op) return;
  const a = b.cards[idxA],
    c = b.cards[idxB];
  if (!a || !c) return;
  const val = calc(a.val, op, c.val);
  if (!val) return;
  const cards = b.cards.filter((_, k) => k !== idxA && k !== idxB);
  cards.splice(Math.min(idxA, idxB), 0, {
    id: Date.now() + Math.random(),
    val,
    expr: `${a.expr}${op}${c.expr}`,
    raw: false,
  });
  return { ...b, cards };
}
