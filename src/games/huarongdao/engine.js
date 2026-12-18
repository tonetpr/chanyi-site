export const levels = [
    "兵临曹营",
    "四路进兵",
    "守口如瓶",
    "近在咫尺",
    "水泄不通",
    "兵分三路",
    "插翅难飞",
    "指挥若定",
    "层层设防",
    "横刀立马",
  ],
  hint = "拖动棋子，或点击快移。多方向时点亮起的空格。将曹操移至底部中央。";
export const names = [
  "曹操",
  "关羽",
  "张飞",
  "赵云",
  "黄忠",
  "马超",
  "兵",
  "兵",
  "兵",
  "兵",
];
export const start = (l = 0) =>
  [
    [1, 9, 12, 13, 14, 15, 0, 3, 4, 7],
    [1, 17, 0, 3, 8, 11, 9, 10, 13, 14],
    [1, 13, 0, 3, 12, 15, 8, 11, 9, 10],
    [0, 14, 2, 3, 8, 9, 10, 11, 16, 17],
    [1, 17, 0, 3, 9, 10, 8, 11, 12, 15],
    [1, 13, 0, 3, 8, 11, 9, 10, 16, 19],
    [1, 8, 0, 3, 13, 14, 10, 11, 12, 15],
    [1, 9, 0, 3, 12, 15, 8, 11, 13, 14],
    [1, 9, 0, 3, 13, 14, 8, 11, 12, 15],
    [1, 9, 0, 3, 8, 11, 13, 14, 16, 19],
  ][l];
export const win = (b) => b[0] === 13;
export function cells(p, i) {
  return i === 0
    ? [p, p + 1, p + 4, p + 5]
    : i === 1
      ? [p, p + 1]
      : i < 6
        ? [p, p + 4]
        : [p];
}
export function options(b, i) {
  if (i == null) return [];
  const occupied = new Set(b.flatMap(cells)),
    own = cells(b[i], i);
  return [-4, 4, -1, 1].flatMap((d) => {
    const added = own.map((p) => p + d).filter((p) => !own.includes(p));
    if (
      own.some(
        (p) =>
          p + d < 0 || p + d >= 20 || Math.abs((p % 4) - ((p + d) % 4)) > 1,
      ) ||
      added.some((p) => occupied.has(p))
    )
      return [];
    const next = b.slice();
    next[i] += d;
    return [{ d, added, next }];
  });
}
