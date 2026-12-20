export const levels = Array.from({ length: 18 }, (_, i) => `洛书活字 · 第 ${String(i + 1).padStart(2, "0")} 局`);
export const hint = "点击与空位同行或同列的木牌即可推移，也可使用方向键。把壹至拾伍排回顺序。";
const goal = () => Array.from({ length: 16 }, (_, i) => (i + 1) % 16);
function shuffled(seed) {
  const b = goal();
  let blank = 15, prev = -1, x = seed + 17;
  const rnd = () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; };
  for (let n = 0; n < 28 + seed * 3; n++) {
    const opts = [blank - 4, blank + 4, blank - 1, blank + 1].filter((p) => p >= 0 && p < 16 && (Math.floor(p / 4) === Math.floor(blank / 4) || p % 4 === blank % 4) && p !== prev);
    const p = opts[Math.floor(rnd() * opts.length)];
    [b[blank], b[p]] = [b[p], b[blank]]; prev = blank; blank = p;
  }
  return b;
}
export function start(level = 0) { return { cells: shuffled(level + 1) }; }
export function win(b) { return b.cells.every((v, i) => v === (i + 1) % 16); }
export function tapTile(b, idx) {
  const blank = b.cells.indexOf(0), r = Math.floor(idx / 4), c = idx % 4, br = Math.floor(blank / 4), bc = blank % 4;
  if (idx < 0 || idx > 15 || (r !== br && c !== bc) || idx === blank) return;
  const step = r === br ? Math.sign(c - bc) : Math.sign(r - br) * 4, cells = b.cells.slice();
  for (let p = blank; p !== idx; p += step) cells[p] = cells[p + step];
  cells[idx] = 0; return { cells };
}
export function slideDir(b, dx, dy) { const z = b.cells.indexOf(0), r = Math.floor(z / 4) - dy, c = z % 4 - dx; return r < 0 || r > 3 || c < 0 || c > 3 ? undefined : tapTile(b, r * 4 + c); }
