export const motifs = [
  "",
  "梅",
  "兰",
  "竹",
  "菊",
  "春",
  "夏",
  "秋",
  "冬",
  "琴",
  "棋",
  "书",
  "画",
  "风",
  "花",
  "雪",
  "月",
  "松",
  "鹤",
  "云",
  "山",
  "龙",
  "凤",
  "麟",
  "龟",
];

const specs = [
  ["四君初会 · 4×4", 4, 4, 4, 101],
  ["春秋雅集 · 4×6", 4, 6, 6, 202],
  ["琴棋小试 · 5×6", 5, 6, 8, 303],
  ["花月盈庭 · 6×6", 6, 6, 9, 404],
  ["六艺同风 · 6×6", 6, 6, 12, 505],
  ["松鹤延年 · 6×8", 6, 8, 12, 606],
  ["四时风物 · 6×8", 6, 8, 16, 707],
  ["八音克谐 · 6×8", 6, 8, 16, 808],
  ["锦绣方阵 · 8×8", 8, 8, 16, 909],
  ["龙凤呈祥 · 8×8", 8, 8, 20, 1010],
  ["博古百宝 · 8×8", 8, 8, 24, 1111],
  ["长卷初展 · 8×10", 8, 10, 20, 1212],
  ["万象琳琅 · 8×10", 8, 10, 22, 1313],
  ["兰亭盛会 · 8×10", 8, 10, 24, 1414],
  ["千秋大雅 · 8×10", 8, 10, 24, 1515],
];

export const levels = [...specs.map((s) => s[0]), "随机局"],
  hint =
    "点选两枚同字花牌，若连线转折不超过两处即可成双消去（可绕行外框）。后四关设八十牌长卷。";

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function start(l = 0) {
  const [rows, cols, kinds, rng] =
    l < specs.length
      ? [specs[l][1], specs[l][2], specs[l][3], mulberry32(specs[l][4])]
      : [6, 8, 16, Math.random];
  const pairs = (rows * cols) / 2,
    deck = [];
  for (let i = 0; i < pairs; i++) {
    const v = (i % kinds) + 1;
    deck.push(v, v);
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return { rows, cols, cells: deck, line: [] };
}

export const win = (b) => b.cells.every((v) => v === 0);

function emptyAt(b, r, c) {
  if (r < 0 || r >= b.rows || c < 0 || c >= b.cols) return true;
  return b.cells[r * b.cols + c] === 0;
}

function clearSeg(b, r1, c1, r2, c2) {
  if (r1 === r2) {
    const lo = Math.min(c1, c2),
      hi = Math.max(c1, c2);
    for (let c = lo + 1; c < hi; c++) if (!emptyAt(b, r1, c)) return false;
    return true;
  }
  if (c1 === c2) {
    const lo = Math.min(r1, r2),
      hi = Math.max(r1, r2);
    for (let r = lo + 1; r < hi; r++) if (!emptyAt(b, r, c1)) return false;
    return true;
  }
  return false;
}

export function connectPath(b, i, j) {
  if (i == null || j == null || i === j) return null;
  if (!b.cells[i] || b.cells[i] !== b.cells[j]) return null;
  const r1 = Math.floor(i / b.cols),
    c1 = i % b.cols,
    r2 = Math.floor(j / b.cols),
    c2 = j % b.cols;
  if (clearSeg(b, r1, c1, r2, c2))
    return [
      [r1, c1],
      [r2, c2],
    ];
  if (
    emptyAt(b, r1, c2) &&
    clearSeg(b, r1, c1, r1, c2) &&
    clearSeg(b, r1, c2, r2, c2)
  )
    return [
      [r1, c1],
      [r1, c2],
      [r2, c2],
    ];
  if (
    emptyAt(b, r2, c1) &&
    clearSeg(b, r1, c1, r2, c1) &&
    clearSeg(b, r2, c1, r2, c2)
  )
    return [
      [r1, c1],
      [r2, c1],
      [r2, c2],
    ];
  for (let r = -1; r <= b.rows; r++) {
    if (
      (r === r1 || emptyAt(b, r, c1)) &&
      (r === r2 || emptyAt(b, r, c2)) &&
      clearSeg(b, r1, c1, r, c1) &&
      clearSeg(b, r, c1, r, c2) &&
      clearSeg(b, r, c2, r2, c2)
    )
      return [
        [r1, c1],
        [r, c1],
        [r, c2],
        [r2, c2],
      ];
  }
  for (let c = -1; c <= b.cols; c++) {
    if (
      (c === c1 || emptyAt(b, r1, c)) &&
      (c === c2 || emptyAt(b, r2, c)) &&
      clearSeg(b, r1, c1, r1, c) &&
      clearSeg(b, r1, c, r2, c) &&
      clearSeg(b, r2, c, r2, c2)
    )
      return [
        [r1, c1],
        [r1, c],
        [r2, c],
        [r2, c2],
      ];
  }
  return null;
}

export function findPair(b) {
  const n = b.cells.length;
  for (let i = 0; i < n; i++) {
    if (!b.cells[i]) continue;
    for (let j = i + 1; j < n; j++) {
      if (b.cells[i] === b.cells[j] && connectPath(b, i, j)) return [i, j];
    }
  }
  return null;
}

export function eliminate(b, i, j) {
  const path = connectPath(b, i, j);
  if (!path) return null;
  const cells = b.cells.slice();
  cells[i] = 0;
  cells[j] = 0;
  return { ...b, cells, line: path };
}

export function reshuffle(b) {
  const vals = b.cells.filter((v) => v > 0);
  if (!vals.length) return;
  for (let tries = 0; tries < 20; tries++) {
    for (let i = vals.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [vals[i], vals[j]] = [vals[j], vals[i]];
    }
    let k = 0;
    const cells = b.cells.map((v) => (v > 0 ? vals[k++] : 0));
    const next = { ...b, cells, line: [] };
    if (findPair(next)) return next;
  }
}
