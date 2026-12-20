const specs = [
  [6, 5, "初入 · 六路听风"],
  [6, 7, "初入 · 七星微雨"],
  [7, 8, "小试 · 松间寻径"],
  [7, 10, "小试 · 曲廊藏雷"],
  [8, 12, "渐深 · 云岫迷踪"],
  [8, 15, "渐深 · 竹影交错"],
  [9, 17, "进阶 · 石径回环"],
  [9, 20, "进阶 · 山门夜色"],
  [10, 22, "精研 · 寒潭照影"],
  [10, 26, "精研 · 千峰叠翠"],
  [10, 30, "宗师 · 烟岚深处"],
  [10, 35, "宗师 · 万籁归寂"],
];

export const levels = specs.map(([, , name]) => name);
export const hint = "先点开一格探路，再以数字推断周围雷数。右键插旗；手机可切换探路 / 插旗。";
export const sound = "wood";

export function start(level = 0) {
  const [n, mines] = specs[level] || specs[0];
  return { n, mines, seed: (level + 1) * 7919, bombs: [], opened: [], flags: [], lost: false };
}

export function neighbors(n, i) {
  const row = Math.floor(i / n), col = i % n, out = [];
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    if (!dx && !dy) continue;
    const y = row + dy, x = col + dx;
    if (x >= 0 && x < n && y >= 0 && y < n) out.push(y * n + x);
  }
  return out;
}

function makeBombs(b, safe) {
  let state = (b.seed ^ Math.imul(safe + 1, 0x45d9f3b)) >>> 0;
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const candidates = Array.from({ length: b.n * b.n }, (_, i) => i).filter((i) => i !== safe);
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  return candidates.slice(0, b.mines);
}

export function count(b, i) {
  return neighbors(b.n, i).filter((j) => b.bombs.includes(j)).length;
}

export function flag(b, i) {
  if (b.lost || b.opened.includes(i)) return;
  const flags = b.flags.includes(i) ? b.flags.filter((j) => j !== i) : [...b.flags, i];
  return { ...b, flags };
}

export function reveal(b, i) {
  if (b.lost || b.flags.includes(i) || b.opened.includes(i)) return;
  const bombs = b.bombs.length ? b.bombs : makeBombs(b, i);
  if (bombs.includes(i)) return { ...b, bombs, lost: true, exploded: i };
  const next = { ...b, bombs, opened: [...b.opened] };
  const pending = [i], seen = new Set(next.opened);
  while (pending.length) {
    const cell = pending.pop();
    if (seen.has(cell) || bombs.includes(cell) || next.flags.includes(cell)) continue;
    seen.add(cell);
    next.opened.push(cell);
    if (count(next, cell) === 0) pending.push(...neighbors(next.n, cell));
  }
  return next;
}

export const win = (b) => b.opened.length === b.n * b.n - b.mines;
export const finished = (b) => b.lost || win(b);
