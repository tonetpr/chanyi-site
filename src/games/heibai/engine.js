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
  ],
  hint =
    "执黑先行，落子须夹住白棋方可翻转。设八乘八正局、十乘十百格广局及八道名局残阵。",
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
