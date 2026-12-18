export const levels = [
    "初试 · 五路",
    "八角 · 残障",
    "四柱 · 残障",
    "演武 · 六路",
    "七星 · 七路",
    "纵横 · 八路",
  ],
  hint =
    "执红马走“日”字，踏遍盘上所有空位且不重格。亮起圆点为可行落点，可开启出路提示。";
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
  { n: 7, start: 0, blocked: [] },
  { n: 8, start: 0, blocked: [] },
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
