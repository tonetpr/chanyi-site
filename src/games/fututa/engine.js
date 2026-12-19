const scattered = [
  ["残塔 · 五层分鼎", [[5, 2], [4, 1], [3]]],
  ["残塔 · 六层双峰", [[6, 4, 2], [5, 3, 1], []]],
  [
    "残塔 · 七层星散",
    [
      [7, 4, 1],
      [6, 3],
      [5, 2],
    ],
  ],
  [
    "残塔 · 八层交错",
    [
      [8, 5, 2],
      [7, 4, 1],
      [6, 3],
    ],
  ],
  [
    "残塔 · 九层归宗",
    [
      [9, 6, 3],
      [8, 5, 2],
      [7, 4, 1],
    ],
  ],
];

export const levels = [
    ...[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => n + " 层正塔"),
    ...scattered.map((s) => s[0]),
  ],
  hint =
    "先点起柱，再点落柱。小盘在上，将全部木盘归并至最右柱。后五关为三柱散盘残塔。";

export const start = (l = 0) =>
    l < 10
      ? [Array.from({ length: l + 3 }, (_, i) => l + 3 - i), [], []]
      : scattered[l - 10][1].map((p) => p.slice()),
  win = (b) => !b[0].length && !b[1].length;

export function totalDisks(b) {
  return b[0].length + b[1].length + b[2].length;
}

export function minSteps(b) {
  const n = totalDisks(b);
  function need(disk, dest) {
    if (disk <= 0) return 0;
    const cur = b.findIndex((p) => p.includes(disk));
    if (cur === dest) return need(disk - 1, dest);
    const aux = 3 - cur - dest;
    return need(disk - 1, aux) + (1 << (disk - 1));
  }
  return need(n, 2);
}

export function shift(b, i, j) {
  const disk = b[i].at(-1);
  if (!disk || disk >= (b[j].at(-1) ?? Infinity)) return;
  const next = b.map((p) => p.slice());
  next[j].push(next[i].pop());
  return next;
}
