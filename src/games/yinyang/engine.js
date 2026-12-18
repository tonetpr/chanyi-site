export const levels = ["初照", "两仪", "四象", "归一", "随机局"],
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
export function start(l) {
  const b = Array(25).fill(false);
  const moves =
    [[12], [1, 18, 20], [0, 4, 12, 20, 24], [2, 5, 8, 10, 16, 19, 23]][l] ??
    [...b.keys()].filter(() => Math.random() < 0.5);
  const result = moves.reduce(flip, b);
  return win(result) ? flip(b, 0) : result;
}
