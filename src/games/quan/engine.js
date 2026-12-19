const specs = [
  ["小庭初引 · 4×4", 4, 202612],
  ["方池映竹 · 4×4", 4, 203919],
  ["曲水流觞 · 5×5", 5, 203589],
  ["苔阶细泉 · 5×5", 5, 205117],
  ["幽篁听水 · 6×6", 6, 204566],
  ["松涧回澜 · 6×6", 6, 207331],
  ["深林漱玉 · 7×7", 7, 205543],
  ["石梁分流 · 7×7", 7, 208991],
  ["名园九曲 · 8×8", 8, 206520],
  ["翠微百脉 · 8×8", 8, 211037],
  ["烟波水榭 · 9×9", 9, 213553],
  ["阆苑清渠 · 9×9", 9, 217889],
  ["回风竹笕 · 9×9", 9, 219031],
  ["曲院荷风 · 9×9", 9, 220447],
  ["百格水庭 · 10×10", 10, 221101],
  ["千脉归莲 · 10×10", 10, 225779],
  ["万壑流芳 · 10×10", 10, 229993],
  ["瑶池通津 · 10×10", 10, 233117],
  ["蓬壶春水 · 10×10", 10, 237881],
];

export const levels = [...specs.map((s) => s[0]), "随机局"],
  hint =
    "点击石渠顺时针旋转 90°。引中央清泉通达所有莲池，高阶设九乘九与十乘十百格水庭。";

const steps = [
  [0, -1, 1, 4],
  [1, 0, 2, 8],
  [0, 1, 4, 1],
  [-1, 0, 8, 2],
];

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rotCW(mask, times = 1) {
  let m = mask;
  for (let k = 0; k < times; k++) m = ((m << 1) | (m >> 3)) & 15;
  return m;
}

function buildTree(n, rng) {
  const masks = Array(n * n).fill(0),
    visited = Array(n * n).fill(false),
    source = Math.floor(n / 2) * n + Math.floor(n / 2),
    frontier = [source];
  visited[source] = true;
  while (frontier.length) {
    const pickIdx =
      rng() < 0.65 ? frontier.length - 1 : Math.floor(rng() * frontier.length);
    const cur = frontier[pickIdx],
      cx = cur % n,
      cy = Math.floor(cur / n);
    const neighbors = [];
    for (const [dx, dy, bit, opp] of steps) {
      const nx = cx + dx,
        ny = cy + dy;
      if (nx >= 0 && nx < n && ny >= 0 && ny < n && !visited[ny * n + nx])
        neighbors.push([ny * n + nx, bit, opp]);
    }
    if (!neighbors.length) {
      frontier.splice(pickIdx, 1);
      continue;
    }
    const [next, bit, opp] = neighbors[Math.floor(rng() * neighbors.length)];
    masks[cur] |= bit;
    masks[next] |= opp;
    visited[next] = true;
    frontier.push(next);
  }
  return { masks, source };
}

export function flow(b) {
  const { n, cells, source } = b,
    wet = new Set([source]),
    q = [source];
  let leaks = 0;
  for (const cur of q) {
    const cx = cur % n,
      cy = Math.floor(cur / n),
      m = cells[cur];
    for (const [dx, dy, bit, opp] of steps) {
      if (!(m & bit)) continue;
      const nx = cx + dx,
        ny = cy + dy;
      if (nx < 0 || nx >= n || ny < 0 || ny >= n) {
        leaks++;
        continue;
      }
      const ni = ny * n + nx;
      if (!(cells[ni] & opp)) {
        leaks++;
        continue;
      }
      if (!wet.has(ni)) {
        wet.add(ni);
        q.push(ni);
      }
    }
  }
  return { wet, leaks };
}

export const win = (b) => {
  const { wet, leaks } = flow(b);
  return leaks === 0 && wet.size === b.n * b.n;
};

export function start(l = 0) {
  const isPreset = l < specs.length,
    n = isPreset ? specs[l][1] : 8,
    rng = isPreset ? mulberry32(specs[l][2]) : Math.random,
    { masks, source } = buildTree(n, rng);
  const leaves = masks.map((m, i) => i !== source && [1, 2, 4, 8].includes(m));
  const cells = masks.map((m) => {
    if (m === 15) return 15;
    const sym = m === 5 || m === 10 ? 2 : 4;
    const turn = 1 + Math.floor(rng() * (sym - 1));
    return rotCW(m, turn);
  });
  return { n, source, leaves, goal: masks, cells };
}

export function spin(b, i) {
  const cells = b.cells.slice();
  cells[i] = rotCW(cells[i], 1);
  return { ...b, cells };
}
