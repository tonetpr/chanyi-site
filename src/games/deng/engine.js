const specs = [
  ["初明 · 5×5", 5, 0.2, 101],
  ["小轩 · 5×5", 5, 0.24, 202],
  ["竹影 · 6×6", 6, 0.2, 303],
  ["曲槛 · 6×6", 6, 0.24, 404],
  ["荷亭 · 6×6", 6, 0.26, 505],
  ["回廊 · 7×7", 7, 0.2, 606],
  ["重檐 · 7×7", 7, 0.24, 707],
  ["听雨 · 7×7", 7, 0.26, 808],
  ["深院 · 8×8", 8, 0.2, 909],
  ["画堂 · 8×8", 8, 0.23, 1010],
  ["星阁 · 8×8", 8, 0.25, 1111],
  ["藏书楼 · 9×9", 9, 0.21, 1212],
  ["观澜阁 · 9×9", 9, 0.24, 1313],
  ["紫微殿 · 9×9", 9, 0.26, 1414],
  ["长明阁 · 10×10", 10, 0.21, 1515],
  ["万灯廊 · 10×10", 10, 0.24, 1616],
  ["千秋殿 · 10×10", 10, 0.26, 1717],
];

export const levels = [...specs.map((s) => s[0]), "随机局"],
  hint =
    "点选走廊放置宫灯，灯光沿横竖照亮至黑柱为止。黑柱数字代表四邻紧贴的宫灯数，两灯不可互照。";

const dirs = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// walls[i]: -2 = open corridor, -1 = unnumbered pillar, 0..4 = numbered pillar
// cells[i]: 0 = empty, 1 = lantern, 2 = marked X
function buildBoard(n, density, rng) {
  const walls = Array(n * n).fill(-2);
  // Symmetric pillar placement
  for (let r = 0; r < n; r++) {
    for (let c = 0; c <= Math.floor((n - 1) / 2); c++) {
      if (rng() < density) {
        walls[r * n + c] = -1;
        walls[(n - 1 - r) * n + (n - 1 - c)] = -1;
      }
    }
  }
  // Ensure at least a few corridor cells exist
  if (walls.every((w) => w !== -2)) walls[0] = -2;

  // Place a maximal independent set of lamps so 100% of corridors are lit with 0 conflicts
  const lamps = Array(n * n).fill(0),
    lit = Array(n * n).fill(false),
    order = [...Array(n * n).keys()]
      .filter((i) => walls[i] === -2)
      .map((i) => [i, rng()])
      .sort((a, b) => a[1] - b[1])
      .map((a) => a[0]);

  for (const idx of order) {
    if (lit[idx]) continue;
    lamps[idx] = 1;
    lit[idx] = true;
    const r = Math.floor(idx / n),
      c = idx % n;
    for (const [dc, dr] of dirs) {
      let nr = r + dr,
        nc = c + dc;
      while (
        nr >= 0 &&
        nr < n &&
        nc >= 0 &&
        nc < n &&
        walls[nr * n + nc] === -2
      ) {
        lit[nr * n + nc] = true;
        nr += dr;
        nc += dc;
      }
    }
  }

  // Engrave exact adjacent lamp counts on ~68% of pillars
  for (let i = 0; i < n * n; i++) {
    if (walls[i] !== -1) continue;
    const r = Math.floor(i / n),
      c = i % n;
    let adjOpen = 0,
      adjLamps = 0;
    for (const [dc, dr] of dirs) {
      const nr = r + dr,
        nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n && walls[nr * n + nc] === -2) {
        adjOpen++;
        if (lamps[nr * n + nc]) adjLamps++;
      }
    }
    if (adjOpen > 0 && rng() < 0.72) walls[i] = adjLamps;
  }

  return {
    n,
    walls,
    solution: lamps,
    cells: Array(n * n).fill(0),
  };
}

export function start(l = 0) {
  if (l < specs.length) {
    const [, n, density, seed] = specs[l];
    return buildBoard(n, density, mulberry32(seed));
  }
  return buildBoard(7, 0.23, Math.random);
}

export function inspect(b) {
  const { n, walls, cells } = b,
    lit = Array(n * n).fill(false),
    clash = new Set(),
    pillarState = Array(n * n).fill("ok");

  for (let i = 0; i < n * n; i++) {
    if (cells[i] !== 1) continue;
    lit[i] = true;
    const r = Math.floor(i / n),
      c = i % n;
    for (const [dc, dr] of dirs) {
      let nr = r + dr,
        nc = c + dc;
      while (
        nr >= 0 &&
        nr < n &&
        nc >= 0 &&
        nc < n &&
        walls[nr * n + nc] === -2
      ) {
        const j = nr * n + nc;
        lit[j] = true;
        if (cells[j] === 1) {
          clash.add(i);
          clash.add(j);
        }
        nr += dr;
        nc += dc;
      }
    }
  }

  let numberedOk = true;
  for (let i = 0; i < n * n; i++) {
    const w = walls[i];
    if (w < 0) continue;
    const r = Math.floor(i / n),
      c = i % n;
    let cnt = 0;
    for (const [dc, dr] of dirs) {
      const nr = r + dr,
        nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n && cells[nr * n + nc] === 1)
        cnt++;
    }
    if (cnt === w) pillarState[i] = "done";
    else {
      numberedOk = false;
      pillarState[i] = cnt > w ? "over" : "wait";
    }
  }

  let unlit = 0;
  for (let i = 0; i < n * n; i++) {
    if (walls[i] === -2 && !lit[i]) unlit++;
  }

  return { lit, clash, pillarState, unlit, numberedOk };
}

export const win = (b) => {
  const s = inspect(b);
  return s.unlit === 0 && s.clash.size === 0 && s.numberedOk;
};

export function toggle(b, i, brush = 1) {
  if (b.walls[i] !== -2) return;
  const cells = b.cells.slice();
  cells[i] = cells[i] === brush ? 0 : brush;
  return { ...b, cells };
}
