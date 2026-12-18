export const levels = [
    "启蒙 · 至汉",
    "小试 · 至隋",
    "盛世 · 至唐",
    "进阶 · 至宋",
    "长卷 · 至明",
    "千秋 · 至清",
  ],
  hint =
    "滑动棋盘、按方向键或点下方箭头。同代木牌相撞合为下一朝，修至目标朝代即通关。";
export const names = [
  "",
  "夏",
  "商",
  "周",
  "秦",
  "汉",
  "晋",
  "隋",
  "唐",
  "宋",
  "元",
  "明",
  "清",
];
export const start = (l = 0) => ({
  cells: Array.from({ length: 16 }, (_, i) => (i === 5 || i === 10 ? 1 : 0)),
  target: [5, 7, 8, 9, 11, 12][l],
  score: 0,
});
export const win = (b) => Math.max(...b.cells) >= b.target;
export function slide(b, x, y) {
  const cells = Array(16).fill(0);
  let score = b.score;
  for (let row = 0; row < 4; row++) {
    const ids = Array.from({ length: 4 }, (_, k) => {
      const j = x + y > 0 ? 3 - k : k;
      return x ? row * 4 + j : j * 4 + row;
    });
    const line = ids.map((i) => b.cells[i]).filter(Boolean);
    let p = 0;
    for (let k = 0; k < line.length; k++) {
      let n = line[k];
      if (n === line[k + 1]) {
        k++;
        n++;
        score += 2 ** n;
      }
      cells[ids[p++]] = n;
    }
  }
  if (cells.some((v, i) => v !== b.cells[i])) return { ...b, cells, score };
}
export const finished = (b) =>
  win(b) ||
  ![
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ].some((d) => slide(b, ...d));
export function swipe(b, x, y) {
  const next = slide(b, x, y);
  if (!next) return;
  const free = next.cells.flatMap((v, i) => (v ? [] : [i]));
  next.cells[free[Math.floor(Math.random() * free.length)]] =
    Math.random() < 0.9 ? 1 : 2;
  return next;
}
