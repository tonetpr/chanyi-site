export const levels = [
    "初试 · 五路 (25步)",
    "八角 · 六路 (32步)",
    "四柱 · 六路 (32步)",
    "演武 · 六路 (36步)",
    "方心 · 七路 (48步)",
    "七星 · 七路 (49步)",
    "缺角 · 八路 (60步)",
    "中庭 · 八路 (60步)",
    "四门 · 八路 (60步)",
    "纵横 · 八路 (64步)",
    "璇玑 · 九路 (80步)",
    "九宫 · 九路 (81步)",
    "圆城 · 十路 (96步)",
    "玉陛 · 十路 (96步)",
    "百格 · 十路 (100步)",
    "中宫 · 五路 (25步)",
    "隅起 · 五路 (25步)",
    "双阙 · 六路 (34步)",
    "中跃 · 六路 (36步)",
    "斜翼 · 六路 (36步)",
    "天心 · 七路 (49步)",
    "雁门 · 七路 (49步)",
    "回廊 · 七路 (44步)",
    "八柱 · 八路 (60步)",
    "莲台 · 八路 (56步)",
    "星门 · 八路 (64步)",
    "重垣 · 八路 (56步)",
    "天元 · 九路 (81步)",
    "紫微 · 九路 (80步)",
    "重门 · 十路 (96步)",
    "八荒 · 十路 (92步)",
    "中军 · 十路 (100步)",
  ],
  hint =
    "执红马走“日”字，踏遍盘上所有空位且不重格。高阶含九路八十一格与十路百格长卷。";
const jumpOffsets = [
  [-2, -1],
  [-2, 1],
  [-1, -2],
  [-1, 2],
  [1, -2],
  [1, 2],
  [2, -1],
  [2, 1],
];
const configs = [
  { n: 5, start: 0, blocked: [] },
  { n: 6, start: 1, blocked: [0, 5, 30, 35] },
  { n: 6, start: 0, blocked: [7, 10, 25, 28] },
  { n: 6, start: 0, blocked: [] },
  { n: 7, start: 0, blocked: [24] },
  { n: 7, start: 0, blocked: [] },
  { n: 8, start: 1, blocked: [0, 7, 56, 63] },
  { n: 8, start: 0, blocked: [27, 28, 35, 36] },
  { n: 8, start: 0, blocked: [18, 21, 42, 45] },
  { n: 8, start: 0, blocked: [] },
  { n: 9, start: 0, blocked: [40] },
  { n: 9, start: 0, blocked: [] },
  { n: 10, start: 1, blocked: [0, 9, 90, 99] },
  { n: 10, start: 0, blocked: [44, 45, 54, 55] },
  { n: 10, start: 0, blocked: [] },
  { n: 5, start: 12, blocked: [] },
  { n: 5, start: 2, blocked: [] },
  { n: 6, start: 0, blocked: [14, 15] },
  { n: 6, start: 14, blocked: [] },
  { n: 6, start: 1, blocked: [] },
  { n: 7, start: 24, blocked: [] },
  { n: 7, start: 2, blocked: [] },
  { n: 7, start: 0, blocked: [16, 17, 24, 31, 32] },
  { n: 8, start: 0, blocked: [9, 14, 49, 54] },
  { n: 8, start: 1, blocked: [0, 7, 27, 28, 35, 36, 56, 63] },
  { n: 8, start: 2, blocked: [] },
  { n: 8, start: 0, blocked: [19, 20, 27, 28, 35, 36, 43, 44] },
  { n: 9, start: 40, blocked: [] },
  { n: 9, start: 2, blocked: [40] },
  { n: 10, start: 0, blocked: [22, 27, 72, 77] },
  { n: 10, start: 1, blocked: [0, 9, 44, 45, 54, 55, 90, 99] },
  { n: 10, start: 44, blocked: [] },
];
export function start(l = 0) {
  const { n, start: s, blocked } = configs[l],
    cells = Array(n * n).fill(0);
  blocked.forEach((i) => (cells[i] = -1));
  cells[s] = 1;
  return {
    n,
    cells,
    pos: s,
    step: 1,
    total: n * n - blocked.length,
    path: [s],
  };
}
export function moves(b, from = b.pos) {
  const { n, cells } = b,
    r = Math.floor(from / n),
    c = from % n,
    out = [];
  for (const [dr, dc] of jumpOffsets) {
    const nr = r + dr,
      nc = c + dc;
    if (nr >= 0 && nr < n && nc >= 0 && nc < n && cells[nr * n + nc] === 0)
      out.push(nr * n + nc);
  }
  return out;
}
export function degree(b, target) {
  const nextCells = b.cells.slice();
  nextCells[target] = b.step + 1;
  return moves({ ...b, cells: nextCells, pos: target }, target).length;
}
export const win = (b) => b.step === b.total;
export const finished = (b) => win(b) || moves(b).length === 0;
export function leap(b, target) {
  if (!moves(b).includes(target)) return;
  const cells = b.cells.slice(),
    step = b.step + 1;
  cells[target] = step;
  return { ...b, cells, pos: target, step, path: [...b.path, target] };
}
