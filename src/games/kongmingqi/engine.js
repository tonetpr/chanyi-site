export const levels = ["十字棋盘"],
  hint = "选中玉子，隔一子直跳到亮起的空穴。只留一子即胜。",
  sound = "jade";
export const start = () =>
  Array.from({ length: 49 }, (_, i) =>
    Math.abs((i % 7) - 3) > 1 && Math.abs(Math.floor(i / 7) - 3) > 1
      ? null
      : Number(i !== 24),
  );
export const count = (b) => b.filter(Boolean).length,
  win = (b) => count(b) === 1;
export function targets(b, i) {
  return b[i]
    ? [i + 2, i - 2, i + 14, i - 14].filter(
        (j) => b[j] === 0 && b[(i + j) / 2] && Math.abs((i % 7) - (j % 7)) <= 2,
      )
    : [];
}
export function jump(b, i, j) {
  if (targets(b, i).includes(j)) {
    const a = b.slice();
    a[i] = a[(i + j) / 2] = 0;
    a[j] = 1;
    return a;
  }
}
