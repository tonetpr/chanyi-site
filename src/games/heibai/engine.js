export const levels = [
    "八路 · 初学",
    "八路 · 手谈",
    "八路 · 宗师",
    "十路广局 · 初学",
    "十路广局 · 手谈",
    "十路广局 · 宗师",
    "残局 · 占角先机",
    "残局 · 边路卷席",
    "残局 · 绝地翻盘",
    "残局 · 双星拱月",
    "残局 · 铁边锁江",
    "残局 · 中心突围",
    "残局 · 弃子争角",
    "残局 · 四隅决胜",
    "六路快局 · 初学",
    "六路快局 · 手谈",
    "六路快局 · 宗师",
    "六路残局 · 奇兵夺角",
    "六路残局 · 中盘锁边",
    "残局 · 星位腾挪",
    "残局 · 潜龙入渊",
    "残局 · 翼侧穿插",
    "残局 · 孤子翻江",
    "残局 · 十字连环",
    "残局 · 破壁夺角",
    "残局 · 风卷残云",
    "残局 · 步步为营",
    "残局 · 暗渡边城",
    "残局 · 对角争锋",
    "十路残局 · 百格争先",
    "十路残局 · 乾坤逆转",
    "十路残局 · 收官定鼎",
  ],
  hint =
    "执黑先行，落子须夹住白棋方可翻转。设六路快局、八路正局、十路百格广局及二十余道名局残阵。",
  sound = "jade";
const dirs = [
  [-1, -1],
  [0, -1],
  [1, -1],
  [-1, 0],
  [1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
];

function posWeight(n, idx) {
  const r = Math.floor(idx / n),
    c = idx % n,
    dr = Math.min(r, n - 1 - r),
    dc = Math.min(c, n - 1 - c);
  if (dr === 0 && dc === 0) return 120;
  if (dr <= 1 && dc <= 1) return dr === 1 && dc === 1 ? -45 : -24;
  if (dr === 0 || dc === 0) return 18;
  if (dr === 1 || dc === 1) return -4;
  return 6;
}

const presets = [
  { n: 8, tier: 0 },
  { n: 8, tier: 1 },
  { n: 8, tier: 2 },
  { n: 10, tier: 0 },
  { n: 10, tier: 1 },
  { n: 10, tier: 2 },
  { n: 8, tier: 1, b: [19, 26, 28, 35, 42], w: [18, 20, 27, 34, 36, 43] },
  {
    n: 8,
    tier: 1,
    b: [2, 3, 4, 19, 27, 35],
    w: [1, 5, 10, 11, 12, 18, 26, 28, 36],
  },
  {
    n: 8,
    tier: 2,
    b: [27, 36, 44],
    w: [9, 18, 19, 20, 26, 28, 29, 34, 35, 37, 43],
  },
  { n: 8, tier: 1, b: [0, 63, 27, 36], w: [9, 18, 28, 35, 45, 54] },
  {
    n: 8,
    tier: 2,
    b: [0, 1, 2, 3, 28, 35],
    w: [8, 9, 10, 11, 19, 27, 36, 44],
  },
  {
    n: 8,
    tier: 1,
    b: [27, 28, 35, 36],
    w: [18, 19, 20, 21, 26, 29, 34, 37, 42, 43, 44, 45],
  },
  {
    n: 8,
    tier: 2,
    b: [14, 21, 28, 35, 42],
    w: [6, 7, 13, 15, 20, 22, 27, 36],
  },
  {
    n: 10,
    tier: 2,
    b: [0, 99, 44, 55, 46, 53],
    w: [11, 22, 33, 45, 54, 66, 77, 88],
  },
  { n: 6, tier: 0 },
  { n: 6, tier: 1 },
  { n: 6, tier: 2 },
  { n: 6, tier: 1, b: [7, 14, 15, 21], w: [8, 9, 13, 16, 20, 22] },
  { n: 6, tier: 2, b: [0, 1, 15, 20], w: [6, 7, 8, 14, 21, 27] },
  { n: 8, tier: 1, b: [10, 27, 28, 35], w: [18, 19, 20, 26, 36, 43] },
  { n: 8, tier: 1, b: [36, 43, 50], w: [19, 27, 28, 34, 35, 37, 44] },
  { n: 8, tier: 1, b: [16, 24, 32, 28], w: [17, 25, 26, 27, 33, 35, 36] },
  { n: 8, tier: 2, b: [27], w: [18, 19, 20, 26, 28, 34, 35, 36] },
  { n: 8, tier: 1 },
  { n: 8, tier: 2, b: [56, 49, 42, 28], w: [48, 40, 41, 35, 36, 27] },
  { n: 8, tier: 2, b: [7, 14, 21, 35], w: [6, 13, 20, 27, 28, 36, 43] },
  { n: 8, tier: 1 },
  { n: 8, tier: 1 },
  { n: 8, tier: 2, b: [58, 59, 60, 27], w: [50, 51, 52, 43, 35, 36, 28] },
  { n: 8, tier: 2, b: [0, 7, 56, 63, 27], w: [9, 14, 28, 35, 36, 49, 54] },
  { n: 10, tier: 1, b: [34, 44, 55, 65], w: [35, 43, 45, 46, 54, 56, 64] },
  { n: 10, tier: 2, b: [44, 55], w: [33, 34, 35, 43, 45, 54, 56, 64, 65, 66] },
  {
    n: 10,
    tier: 2,
    b: [0, 9, 90, 99, 44, 55],
    w: [11, 18, 45, 54, 81, 88, 34, 65],
  },
];

export function start(l = 0) {
  const p = presets[l],
    n = p.n,
    cells = Array(n * n).fill(0);
  if (p.b) {
    p.b.forEach((i) => (cells[i] = 1));
    p.w.forEach((i) => (cells[i] = 2));
  } else {
    const m = n / 2 - 1;
    cells[m * n + m] = cells[(m + 1) * n + m + 1] = 2;
    cells[m * n + m + 1] = cells[(m + 1) * n + m] = 1;
  }
  return { n, cells, tier: p.tier, last: -1, result: "" };
}

export function flips(cells, i, v, n = Math.round(Math.sqrt(cells.length))) {
  if (cells[i] !== 0) return [];
  const opp = 3 - v,
    out = [];
  for (const [dx, dy] of dirs) {
    let x = i % n,
      y = Math.floor(i / n);
    const line = [];
    while (true) {
      x += dx;
      y += dy;
      if (x < 0 || x >= n || y < 0 || y >= n) break;
      const t = cells[y * n + x];
      if (t === opp) line.push(y * n + x);
      else {
        if (t === v && line.length) out.push(...line);
        break;
      }
    }
  }
  return out;
}

export function legalMoves(cells, v) {
  const n = Math.round(Math.sqrt(cells.length)),
    res = [];
  for (let i = 0; i < cells.length; i++)
    if (flips(cells, i, v, n).length) res.push(i);
  return res;
}

export function counts(cells) {
  let b = 0,
    w = 0;
  for (const v of cells) {
    if (v === 1) b++;
    else if (v === 2) w++;
  }
  return [b, w];
}

function apply(cells, i, v, n) {
  const f = flips(cells, i, v, n);
  if (!f.length) return null;
  const next = cells.slice();
  next[i] = v;
  for (const k of f) next[k] = v;
  return next;
}

function pickAi(cells, tier, n) {
  const moves = legalMoves(cells, 2);
  if (!moves.length) return -1;
  let best = -Infinity,
    choice = moves[0];
  for (const m of moves) {
    const after = apply(cells, m, 2, n),
      gain = flips(cells, m, 2, n).length;
    let score;
    if (tier === 0) {
      score = gain * 3 + (posWeight(n, m) > 50 ? 25 : 0);
    } else {
      const pos = after.reduce(
        (s, v, idx) =>
          s + (v === 2 ? posWeight(n, idx) : v === 1 ? -posWeight(n, idx) : 0),
        0,
      );
      const bMoves = legalMoves(after, 1);
      score = pos - bMoves.length * 7 + gain;
      if (tier === 2 && bMoves.length) {
        let worstReply = -Infinity;
        for (const bm of bMoves) {
          const rPos =
            posWeight(n, bm) * 1.4 + flips(after, bm, 1, n).length * 2;
          if (rPos > worstReply) worstReply = rPos;
        }
        score -= worstReply * 0.85;
      }
    }
    if (score > best) {
      best = score;
      choice = m;
    }
  }
  return choice;
}

function verdict(cells) {
  const [b, w] = counts(cells);
  return b > w
    ? `黑胜 ${b}:${w}`
    : w > b
      ? `白胜 ${w}:${b} · 可撤销重弈`
      : `和棋 ${b}:${w}`;
}

export const win = (b) => b.result.startsWith("黑胜");
export const finished = (b) => !!b.result;

export function turn(b, i) {
  if (b.result) return;
  const n = b.n || 8;
  let cells = apply(b.cells, i, 1, n);
  if (!cells) return;
  let last = b.last;
  while (true) {
    const wMoves = legalMoves(cells, 2);
    if (wMoves.length) {
      last = pickAi(cells, b.tier, n);
      cells = apply(cells, last, 2, n);
      if (legalMoves(cells, 1).length) return { ...b, cells, last, result: "" };
    } else {
      return legalMoves(cells, 1).length
        ? { ...b, cells, last, result: "" }
        : { ...b, cells, last, result: verdict(cells) };
    }
  }
}
