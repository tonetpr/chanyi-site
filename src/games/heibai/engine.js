export const levels = [
    "初学",
    "手谈",
    "宗师",
    "残局 · 占角",
    "残局 · 卷席",
    "残局 · 翻盘",
  ],
  hint = "执黑先行，落子须夹住白棋方可翻转。无子可落时自动让手，终局子多者胜。",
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
const weights = [
  120, -24, 20, 8, 8, 20, -24, 120, -24, -45, -4, -3, -3, -4, -45, -24, 20, -4,
  14, 4, 4, 14, -4, 20, 8, -3, 4, 2, 2, 4, -3, 8, 8, -3, 4, 2, 2, 4, -3, 8, 20,
  -4, 14, 4, 4, 14, -4, 20, -24, -45, -4, -3, -3, -4, -45, -24, 120, -24, 20, 8,
  8, 20, -24, 120,
];
const presets = [
  null,
  null,
  null,
  {
    b: [19, 26, 28, 35, 42],
    w: [18, 20, 27, 34, 36, 43],
    tier: 1,
  },
  {
    b: [2, 3, 4, 19, 27, 35],
    w: [1, 5, 10, 11, 12, 18, 26, 28, 36],
    tier: 1,
  },
  {
    b: [27, 36, 44],
    w: [9, 18, 19, 20, 26, 28, 29, 34, 35, 37, 43],
    tier: 2,
  },
];
export function start(l = 0) {
  const cells = Array(64).fill(0),
    p = presets[l];
  if (p) {
    p.b.forEach((i) => (cells[i] = 1));
    p.w.forEach((i) => (cells[i] = 2));
  } else {
    cells[27] = cells[36] = 2;
    cells[28] = cells[35] = 1;
  }
  return { cells, tier: p ? p.tier : l, last: -1, result: "" };
}
export function flips(cells, i, v) {
  if (cells[i] !== 0) return [];
  const opp = 3 - v,
    out = [];
  for (const [dx, dy] of dirs) {
    let x = i % 8,
      y = Math.floor(i / 8);
    const line = [];
    while (true) {
      x += dx;
      y += dy;
      if (x < 0 || x >= 8 || y < 0 || y >= 8) break;
      const t = cells[y * 8 + x];
      if (t === opp) line.push(y * 8 + x);
      else {
        if (t === v && line.length) out.push(...line);
        break;
      }
    }
  }
  return out;
}
export function legalMoves(cells, v) {
  const res = [];
  for (let i = 0; i < 64; i++) if (flips(cells, i, v).length) res.push(i);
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
function apply(cells, i, v) {
  const f = flips(cells, i, v);
  if (!f.length) return null;
  const next = cells.slice();
  next[i] = v;
  for (const k of f) next[k] = v;
  return next;
}
function pickAi(cells, tier) {
  const moves = legalMoves(cells, 2);
  if (!moves.length) return -1;
  let best = -Infinity,
    choice = moves[0];
  for (const m of moves) {
    const after = apply(cells, m, 2),
      gain = flips(cells, m, 2).length;
    let score;
    if (tier === 0) {
      score = gain * 3 + (weights[m] > 50 ? 25 : 0);
    } else {
      const pos = after.reduce(
        (s, v, idx) =>
          s + (v === 2 ? weights[idx] : v === 1 ? -weights[idx] : 0),
        0,
      );
      const bMoves = legalMoves(after, 1);
      score = pos - bMoves.length * 7 + gain;
      if (tier === 2 && bMoves.length) {
        let worstReply = -Infinity;
        for (const bm of bMoves) {
          const rPos = weights[bm] * 1.4 + flips(after, bm, 1).length * 2;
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
  let cells = apply(b.cells, i, 1);
  if (!cells) return;
  let last = b.last;
  while (true) {
    const wMoves = legalMoves(cells, 2);
    if (wMoves.length) {
      last = pickAi(cells, b.tier);
      cells = apply(cells, last, 2);
      if (legalMoves(cells, 1).length) return { ...b, cells, last, result: "" };
    } else {
      return legalMoves(cells, 1).length
        ? { ...b, cells, last, result: "" }
        : { ...b, cells, last, result: verdict(cells) };
    }
  }
}
