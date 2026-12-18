export const hint =
  "依次点选第一张木牌、运算朱印、第二张木牌，将两牌合为一数。四牌尽用且得 24 即通关。";
export const hands = [
  [3, 4, 6, 8],
  [2, 3, 4, 6],
  [1, 2, 6, 8],
  [3, 5, 6, 9],
  [4, 5, 7, 8],
  [2, 5, 5, 10],
  [3, 7, 9, 13],
  [2, 7, 8, 9],
  [4, 6, 7, 9],
  [3, 3, 7, 7],
  [4, 4, 10, 10],
  [2, 4, 10, 10],
  [1, 3, 4, 6],
  [1, 5, 5, 5],
  [3, 3, 8, 8],
];
export const levels = [
  ...hands.map((_, i) => "第 " + (i + 1) + " 局"),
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
export function solve24(nums) {
  const items = nums.map((n) => ({ val: [n, 1], expr: String(n) }));
  function search(list) {
    if (list.length === 1)
      return list[0].val[0] === 24 && list[0].val[1] === 1
        ? list[0].expr
        : null;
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
    if (solve24(h)) return h;
  }
}
export function start(l = 0) {
  const nums = l < hands.length ? hands[l] : randomHand();
  return {
    nums,
    cards: nums.map((n, id) => ({
      id,
      val: [n, 1],
      expr: String(n),
      raw: true,
    })),
  };
}
export const win = (b) =>
  b.cards.length === 1 && b.cards[0].val[0] === 24 && b.cards[0].val[1] === 1;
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
