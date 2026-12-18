export const levels = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => n + " 层"),
  hint = "先点起柱，再点落柱。小盘在上，将全塔移至最右柱。";
export const start = (l = 0) => [
    Array.from({ length: l + 3 }, (_, i) => l + 3 - i),
    [],
    [],
  ],
  win = (b) => !b[0].length && !b[1].length;
export function shift(b, i, j) {
  const disk = b[i].at(-1);
  if (!disk || disk >= (b[j].at(-1) ?? Infinity)) return;
  const next = b.map((p) => p.slice());
  next[j].push(next[i].pop());
  return next;
}
