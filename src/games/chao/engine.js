export const levels = [
    "启蒙 · 至汉 (32)",
    "初试 · 至晋 (64)",
    "小成 · 至隋 (128)",
    "盛世 · 至唐 (256)",
    "风华 · 至宋 (512)",
    "大漠 · 至元 (1024)",
    "长卷 · 至明 (2048)",
    "千秋 · 至清 (4096)",
    "九州五路 · 至清 (4096)",
    "九州五路 · 万世 (8192)",
    "关隘单山 · 至隋 (128)",
    "关隘单山 · 至宋 (512)",
    "关隘单山 · 至明 (2048)",
    "五路双阙 · 至宋 (512)",
    "五路双阙 · 至明 (2048)",
  ],
  hint =
    "滑动棋盘、按方向键或点下方箭头。同代木牌相撞合为下一朝；关隘局盘中立有不动磐石「山」。";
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
  "华",
];
// [gridSize, targetRank, rockPositions]
const configs = [
  [4, 5, []],
  [4, 6, []],
  [4, 7, []],
  [4, 8, []],
  [4, 9, []],
  [4, 10, []],
  [4, 11, []],
  [4, 12, []],
  [5, 12, []],
  [5, 13, []],
  [4, 7, [6]],
  [4, 9, [5]],
  [4, 11, [10]],
  [5, 9, [6, 18]],
  [5, 11, [7, 17]],
];
export function start(l = 0) {
  const [n, target, rocks] = configs[l],
    cells = Array(n * n).fill(0);
  rocks.forEach((r) => (cells[r] = -1));
  const empty = cells.flatMap((v, i) => (v === 0 ? [i] : []));
  cells[empty[1]] = 1;
  cells[empty[empty.length - 2]] = 1;
  return { n, cells, target, score: 0 };
}
export const win = (b) => Math.max(...b.cells) >= b.target;
export function slide(b, x, y) {
  const n = b.n || 4,
    cells = Array(n * n).fill(0);
  let score = b.score;
  for (let row = 0; row < n; row++) {
    const ids = Array.from({ length: n }, (_, k) => {
      const j = x + y > 0 ? n - 1 - k : k;
      return x ? row * n + j : j * n + row;
    });
    let p = 0,
      prevIdx = -1;
    for (let idx = 0; idx < n; idx++) {
      const v = b.cells[ids[idx]];
      if (v === -1) {
        cells[ids[idx]] = -1;
        p = idx + 1;
        prevIdx = -1;
      } else if (v > 0) {
        if (prevIdx >= 0 && cells[ids[prevIdx]] === v) {
          cells[ids[prevIdx]] = v + 1;
          score += 2 ** (v + 1);
          prevIdx = -1;
        } else {
          cells[ids[p]] = v;
          prevIdx = p;
          p++;
        }
      }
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
  const free = next.cells.flatMap((v, i) => (v === 0 ? [i] : []));
  if (free.length)
    next.cells[free[Math.floor(Math.random() * free.length)]] =
      Math.random() < 0.9 ? 1 : 2;
  return next;
}
