export const levels = [
    "独钻 · 标准局",
    "小十字 · 六子",
    "正十字 · 九子",
    "暖阁炉 · 十一子",
    "金字塔 · 十六子",
    "菱钻阵 · 廿四子",
  ],
  hint = "选中玉子，隔一子直跳到亮起的空穴。只留一子即胜。",
  sound = "jade";
const presets = [
  null,
  [10, 16, 17, 18, 24, 31],
  [10, 17, 22, 23, 24, 25, 26, 31, 38],
  [2, 3, 4, 9, 10, 11, 16, 17, 18, 23, 25],
  [10, 16, 17, 18, 22, 23, 24, 25, 26, 28, 29, 30, 31, 32, 33, 34],
  [
    3, 9, 10, 11, 15, 16, 17, 18, 19, 21, 22, 23, 25, 26, 27, 29, 30, 31, 32,
    33, 37, 38, 39, 45,
  ],
];
export const start = (l = 0) => {
  const pegs = presets[l];
  return Array.from({ length: 49 }, (_, i) =>
    Math.abs((i % 7) - 3) > 1 && Math.abs(Math.floor(i / 7) - 3) > 1
      ? null
      : pegs
        ? Number(pegs.includes(i))
        : Number(i !== 24),
  );
};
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
