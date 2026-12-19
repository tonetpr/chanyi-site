const specs = [
  ["九宫 · 初试 (3×3)", 3, 10, "num", 101],
  ["九宫 · 渐进 (3×3)", 3, 18, "num", 202],
  ["九宫 · 回旋 (3×3)", 3, 28, "num", 303],
  ["九宫 · 天干 (甲-辛)", 3, 24, "gan", 404],
  ["九宫 · 极远 (3×3)", 3, 42, "num", 505],
  ["四方 · 小试 (4×4)", 4, 20, "num", 606],
  ["四方 · 曲折 (4×4)", 4, 36, "num", 707],
  ["四方 · 纵横 (4×4)", 4, 55, "num", 808],
  ["四方 · 干支序 (4×4)", 4, 48, "zhi", 909],
  ["四方 · 深局 (4×4)", 4, 80, "num", 1010],
  ["四方 · 百转 (4×4)", 4, 110, "num", 1111],
  ["四方 · 绝尘 (4×4)", 4, 145, "num", 1212],
  ["五路 · 广庭 (5×5)", 5, 50, "num", 1313],
  ["五路 · 层澜 (5×5)", 5, 90, "num", 1414],
  ["五路 · 九曲 (5×5)", 5, 130, "num", 1515],
  ["五路 · 万象 (5×5)", 5, 175, "num", 1616],
  ["五路 · 宗师 (5×5)", 5, 230, "num", 1717],
];

export const levels = [...specs.map((s) => s[0]), "随机局"],
  hint =
    "点击空格同行或同列的木牌即可连排推入空位，亦可用方向键与滑动。按序归位且末格留空即成。";

const gan = ["", "甲", "乙", "丙", "丁", "戊", "己", "庚", "辛"];
const zhi = [
  "",
  "子",
  "丑",
  "寅",
  "卯",
  "辰",
  "巳",
  "午",
  "未",
  "申",
  "酉",
  "戌",
  "亥",
  "乾",
  "坤",
  "震",
];

export function labelOf(v, mode) {
  if (!v) return ["", ""];
  if (mode === "gan") return [gan[v], String(v)];
  if (mode === "zhi") return [zhi[v], String(v)];
  return [String(v), ""];
}

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function scramble(n, steps, rng) {
  const cells = Array.from({ length: n * n }, (_, i) =>
    i === n * n - 1 ? 0 : i + 1,
  );
  let blank = n * n - 1,
    prev = -1;
  for (let s = 0; s < steps; s++) {
    const r = Math.floor(blank / n),
      c = blank % n,
      opts = [];
    if (r > 0) opts.push(blank - n);
    if (r < n - 1) opts.push(blank + n);
    if (c > 0) opts.push(blank - 1);
    if (c < n - 1) opts.push(blank + 1);
    const filtered = opts.filter((x) => x !== prev);
    const pick = filtered[Math.floor(rng() * filtered.length)];
    cells[blank] = cells[pick];
    cells[pick] = 0;
    prev = blank;
    blank = pick;
  }
  if (cells.every((v, i) => v === (i === n * n - 1 ? 0 : i + 1))) {
    [cells[n * n - 1], cells[n * n - 2]] = [cells[n * n - 2], cells[n * n - 1]];
  }
  return cells;
}

export function start(l = 0) {
  if (l < specs.length) {
    const [, n, steps, mode, seed] = specs[l];
    return { n, mode, cells: scramble(n, steps, mulberry32(seed)) };
  }
  return { n: 4, mode: "num", cells: scramble(4, 120, Math.random) };
}

export const win = (b) =>
  b.cells.every((v, i) => v === (i === b.n * b.n - 1 ? 0 : i + 1));

export function tapTile(b, idx) {
  const { n, cells } = b,
    blank = cells.indexOf(0);
  if (idx === blank || idx < 0 || idx >= cells.length) return;
  const br = Math.floor(blank / n),
    bc = blank % n,
    tr = Math.floor(idx / n),
    tc = idx % n;
  if (br !== tr && bc !== tc) return;
  const step = br === tr ? Math.sign(tc - bc) : Math.sign(tr - br) * n;
  const next = cells.slice();
  let cur = blank;
  while (cur !== idx) {
    next[cur] = next[cur + step];
    cur += step;
  }
  next[idx] = 0;
  return { ...b, cells: next };
}

export function slideDir(b, dx, dy) {
  const { n, cells } = b,
    blank = cells.indexOf(0),
    tr = Math.floor(blank / n) - dy,
    tc = (blank % n) - dx;
  if (tr < 0 || tr >= n || tc < 0 || tc >= n) return;
  return tapTile(b, tr * n + tc);
}
