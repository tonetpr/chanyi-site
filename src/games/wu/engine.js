export const levels = [
    "自由 · 初学",
    "自由 · 手谈",
    "自由 · 宗师",
    "定式 · 寒星",
    "定式 · 溪月",
    "定式 · 疏星",
    "定式 · 花月",
    "定式 · 残月",
    "定式 · 雨月",
    "定式 · 金星",
    "定式 · 松月",
    "定式 · 丘月",
    "定式 · 瑞星",
    "定式 · 山月",
    "定式 · 浦月",
    "残局 · 双三争先",
    "残局 · 四三破阵",
    "残局 · 梅花合围",
    "残局 · 八卦连珠",
    "残局 · 九宫飞星",
    "定式 · 云月",
    "定式 · 水月",
    "定式 · 岚月",
    "定式 · 银月",
    "定式 · 明星",
    "定式 · 斜月",
    "定式 · 名月",
    "定式 · 彗星",
    "残局 · 剑指天元",
    "残局 · 双四破壁",
    "残局 · 星罗棋布",
    "残局 · 十面埋伏",
  ],
  hint =
    "执黑先行，横、竖或斜线连成五子即胜。含二十式连珠经典定式与九道实战残局。",
  sound = "jade";
const dirs = [
  [1, 0],
  [0, 1],
  [1, 1],
  [1, -1],
];
const presets = [
  null,
  null,
  null,
  { b: [112, 82], w: [97, 127], tier: 1 },
  { b: [112, 83], w: [97, 127], tier: 1 },
  { b: [112, 84], w: [97, 126], tier: 1 },
  { b: [112, 98], w: [97, 127], tier: 1 },
  { b: [112, 99], w: [97, 113], tier: 1 },
  { b: [112, 113], w: [97, 127], tier: 1 },
  { b: [112, 129], w: [97, 113], tier: 2 },
  { b: [112, 127], w: [97, 98], tier: 1 },
  { b: [112, 114], w: [97, 128], tier: 1 },
  { b: [112, 142], w: [97, 127], tier: 2 },
  { b: [112, 143], w: [97, 127], tier: 2 },
  { b: [112, 128], w: [97, 126], tier: 2 },
  { b: [112, 98, 126, 128], w: [97, 111, 113, 142], tier: 2 },
  { b: [112, 113, 114, 97, 127], w: [111, 115, 82, 141, 98], tier: 2 },
  { b: [96, 98, 126, 128, 112], w: [97, 111, 113, 127, 82], tier: 2 },
  {
    b: [81, 83, 111, 113, 141, 143],
    w: [82, 96, 98, 126, 128, 142],
    tier: 2,
  },
  {
    b: [96, 97, 111, 129, 143],
    w: [82, 98, 112, 127, 128],
    tier: 2,
  },
  { b: [112, 98], w: [96, 127], tier: 1 },
  { b: [112, 114], w: [96, 127], tier: 1 },
  { b: [112, 129], w: [96, 113], tier: 1 },
  { b: [112, 128], w: [96, 113], tier: 1 },
  { b: [112, 84], w: [96, 127], tier: 2 },
  { b: [112, 126], w: [96, 98], tier: 2 },
  { b: [112, 140], w: [96, 127], tier: 2 },
  { b: [112, 144], w: [96, 128], tier: 2 },
  { b: [112, 97, 82, 128], w: [67, 127, 113, 98], tier: 2 },
  { b: [81, 97, 113, 111], w: [65, 129, 96, 112], tier: 2 },
  {
    b: [67, 96, 98, 112, 126, 128],
    w: [82, 111, 113, 127, 142, 83],
    tier: 2,
  },
  {
    b: [80, 96, 113, 114, 127, 141],
    w: [97, 111, 112, 126, 128, 143],
    tier: 2,
  },
];
export function start(l = 0) {
  const cells = Array(225).fill(0),
    p = presets[l];
  if (p) {
    p.b.forEach((i) => (cells[i] = 1));
    p.w.forEach((i) => (cells[i] = 2));
  }
  return {
    cells,
    tier: p ? p.tier : l,
    last: p ? p.w.at(-1) : -1,
    line: [],
    result: "",
  };
}
export const win = (b) => b.result === "黑胜";
export const finished = (b) => !!b.result;
export function fiveLine(c, i, v) {
  for (const [dx, dy] of dirs) {
    const pts = [i];
    for (const s of [-1, 1]) {
      let x = i % 15,
        y = Math.floor(i / 15);
      while (true) {
        x += dx * s;
        y += dy * s;
        if (x < 0 || x >= 15 || y < 0 || y >= 15 || c[y * 15 + x] !== v) break;
        pts.push(y * 15 + x);
      }
    }
    if (pts.length >= 5) return pts;
  }
  return null;
}
function evalPoint(c, i, v, master) {
  let total = 0,
    threes = 0,
    fours = 0;
  for (const [dx, dy] of dirs) {
    let n = 1,
      free = 0,
      gapN = 0,
      gapFree = 0;
    for (const s of [-1, 1]) {
      let x = i % 15,
        y = Math.floor(i / 15),
        gapped = false;
      while (true) {
        x += dx * s;
        y += dy * s;
        if (x < 0 || x >= 15 || y < 0 || y >= 15) break;
        const t = c[y * 15 + x];
        if (t === v) {
          if (!gapped) n++;
          else gapN++;
        } else if (t === 0) {
          if (!gapped) {
            free++;
            if (master) {
              const nx = x + dx * s,
                ny = y + dy * s;
              if (
                nx >= 0 &&
                nx < 15 &&
                ny >= 0 &&
                ny < 15 &&
                c[ny * 15 + nx] === v
              ) {
                gapped = true;
                continue;
              }
            }
          } else {
            gapFree++;
          }
          break;
        } else break;
      }
    }
    if (n >= 5) return 1e7;
    if (n === 4 && free === 2) return 5e5;
    if (n === 4 && free === 1) {
      fours++;
      total += 18000;
    } else if (master && n + gapN >= 4 && free >= 1) {
      fours++;
      total += 14000;
    } else if (n === 3 && free === 2) {
      threes++;
      total += 5200;
    } else if (master && n + gapN === 3 && free === 2 && gapFree >= 1) {
      threes++;
      total += 3600;
    } else if (free) {
      total += [0, 2, 24, 240, 2200][Math.min(4, n)] * (free === 2 ? 4 : 1);
    }
  }
  if (fours >= 2 || (fours >= 1 && threes >= 1)) total += 120000;
  else if (threes >= 2) total += 45000;
  return total;
}
function hasNeighbor(c, j) {
  const x = j % 15,
    y = Math.floor(j / 15);
  for (let dy = -2; dy <= 2; dy++)
    for (let dx = -2; dx <= 2; dx++) {
      if (!dx && !dy) continue;
      const nx = x + dx,
        ny = y + dy;
      if (nx >= 0 && nx < 15 && ny >= 0 && ny < 15 && c[ny * 15 + nx])
        return true;
    }
  return false;
}
export function turn(b, i) {
  if (b.result || b.cells[i] !== 0) return;
  const cells = b.cells.slice();
  cells[i] = 1;
  const bLine = fiveLine(cells, i, 1);
  if (bLine) return { ...b, cells, line: bLine, result: "黑胜" };
  const master = b.tier === 2,
    defenseWeight = [0.03, 0.96, 1.05][b.tier] ?? 0.96;
  let last = -1,
    best = -1;
  cells.forEach((v, j) => {
    if (v) return;
    const centerBias = 14 - Math.hypot((j % 15) - 7, Math.floor(j / 15) - 7);
    if (master && !hasNeighbor(cells, j)) {
      const val = centerBias * 0.05;
      if (val > best) {
        best = val;
        last = j;
      }
      return;
    }
    const attack = evalPoint(cells, j, 2, master),
      block = evalPoint(cells, j, 1, master),
      value =
        (attack >= 1e7 ? 2e7 : block >= 1e7 ? 1.5e7 : 0) +
        attack * 1.12 +
        block * defenseWeight +
        centerBias * 0.15;
    if (value > best) {
      last = j;
      best = value;
    }
  });
  if (last < 0) return { ...b, cells, result: "和棋 · 满盘平局" };
  cells[last] = 2;
  const wLine = fiveLine(cells, last, 2);
  return {
    ...b,
    cells,
    last,
    line: wLine || [],
    result: wLine ? "白胜 · 可撤销重弈" : "",
  };
}
