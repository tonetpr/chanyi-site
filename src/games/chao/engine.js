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
  ],
  hint =
    "滑动棋盘、按方向键或点下方箭头。同代木牌相撞合为下一朝，后两关设五乘五九州广盘。";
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
const configs = [
  [4, 5],
  [4, 6],
  [4, 7],
  [4, 8],
  [4, 9],
  [4, 10],
  [4, 11],
  [4, 12],
  [5, 12],
  [5, 13],
];
export function start(l = 0) {
  const [n, target] = configs[l],
    a = n === 4 ? 5 : 6,
    c = n === 4 ? 10 : 18;
  return {
    n,
    cells: Array.from({ length: n * n }, (_, i) =>
      i === a || i === c ? 1 : 0,
    ),
    target,
    score: 0,
  };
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
    const line = ids.map((i) => b.cells[i]).filter(Boolean);
    let p = 0;
    for (let k = 0; k < line.length; k++) {
      let v = line[k];
      if (v === line[k + 1]) {
        k++;
        v++;
        score += 2 ** v;
      }
      cells[ids[p++]] = v;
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
