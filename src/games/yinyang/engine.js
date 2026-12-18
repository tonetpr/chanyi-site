export const levels = [
    "初照",
    "两仪",
    "三才",
    "四象",
    "五行",
    "六合",
    "七星",
    "八卦",
    "九宫",
    "随机局",
  ],
  hint = "点击翻转自身与上下左右四邻，使全盘变黑。",
  sound = "jade";
export const win = (b) => b.every((v) => !v);
export const flip = (b, i) =>
  b.map((v, j) =>
    Math.abs((i % 5) - (j % 5)) +
      Math.abs(Math.floor(i / 5) - Math.floor(j / 5)) <=
    1
      ? !v
      : v,
  );
const presets = [
  [12],
  [6, 18],
  [2, 10, 14, 22],
  [0, 4, 12, 20, 24],
  [2, 7, 11, 12, 13, 17, 22],
  [1, 3, 10, 14, 21, 23],
  [0, 2, 4, 12, 20, 22, 24],
  [1, 5, 7, 9, 15, 17, 19, 23],
  [0, 2, 4, 10, 12, 14, 20, 22, 24],
];
export function start(l = 0) {
  const b = Array(25).fill(false);
  const moves = presets[l] ?? [...b.keys()].filter(() => Math.random() < 0.5);
  const result = moves.reduce(flip, b);
  return win(result) ? flip(b, 12) : result;
}
