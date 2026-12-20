export const levels = [
    "六宫 · 初试一",
    "六宫 · 初试二",
    "六宫 · 进阶一",
    "六宫 · 进阶二",
    "九宫 · 初阶一",
    "九宫 · 初阶二",
    "九宫 · 初阶三",
    "九宫 · 初阶四",
    "九宫 · 中阶一",
    "九宫 · 中阶二",
    "九宫 · 中阶三",
    "九宫 · 中阶四",
    "九宫 · 高阶一",
    "九宫 · 高阶二",
    "九宫 · 高阶三",
    "九宫 · 宗师一",
    "九宫 · 宗师二",
    "九宫 · 宗师三",
    "九宫 · 初阶五",
    "九宫 · 初阶六",
    "九宫 · 中阶五",
    "九宫 · 中阶六",
    "九宫 · 高阶四",
    "九宫 · 高阶五",
    "九宫 · 高阶六",
    "九宫 · 大师一",
    "九宫 · 大师二",
    "九宫 · 大师三",
    "九宫 · 大师四",
    "九宫 · 宗师四",
    "九宫 · 宗师五",
    "九宫 · 绝尘局",
    "随机局",
  ],
  hint =
    "点选空格后填入数字（亦可用键盘数字键），使每行、每列及每一宫内的数字均不重复。高阶与宗师局需填五十余格。";

const puzzles6 = [
  "100406056020040601500030030502604003",
  "020500500023003400041200260004004050",
  "003010410002050400002060500023040100",
  "600200020051050100006020340010001004",
];

const classic9 = [
  "530070000600195000098000060800060003400803001700020006060000280000419005000080079",
  "009748000700000000020109000007000240064010590098000300000803020000000006000275900",
  "800000000003600000070090200050007000000045700000100030001000068008500010090000400",
  "000006000059000008200008000045000000003000000006003054000325006000000000000000000",
];

const baseSolved =
  "534678912672195348198342567859761423426853791713924856961537284287419635345286179";

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function make9(rng, blanks) {
  const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  for (let i = 8; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [digits[i], digits[j]] = [digits[j], digits[i]];
  }
  const shuffle3 = () =>
    [0, 1, 2]
      .map((v) => [v, rng()])
      .sort((a, b) => a[1] - b[1])
      .map((a) => a[0]);
  const rows = shuffle3().flatMap((band) =>
    shuffle3().map((r) => band * 3 + r),
  );
  const cols = shuffle3().flatMap((stack) =>
    shuffle3().map((c) => stack * 3 + c),
  );
  const full = Array(81);
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++)
      full[r * 9 + c] = digits[Number(baseSolved[rows[r] * 9 + cols[c]]) - 1];
  const idxs = [...Array(81).keys()]
    .map((v) => [v, rng()])
    .sort((a, b) => a[1] - b[1])
    .map((a) => a[0]);
  const cells = full.slice();
  for (const k of idxs.slice(0, blanks)) cells[k] = 0;
  return cells;
}

const specs9 = [
  [0, classic9[0]],
  [0, make9(mulberry32(101), 38)],
  [0, make9(mulberry32(202), 40)],
  [0, make9(mulberry32(303), 42)],
  [0, classic9[1]],
  [0, make9(mulberry32(404), 46)],
  [0, make9(mulberry32(505), 48)],
  [0, make9(mulberry32(606), 50)],
  [0, make9(mulberry32(707), 53)],
  [0, make9(mulberry32(808), 54)],
  [0, make9(mulberry32(909), 55)],
  [0, classic9[2]],
  [0, classic9[3]],
  [0, make9(mulberry32(1111), 58)],
  [0, make9(mulberry32(1212), 36)],
  [0, make9(mulberry32(1313), 39)],
  [0, make9(mulberry32(1414), 44)],
  [0, make9(mulberry32(1515), 47)],
  [0, make9(mulberry32(1616), 51)],
  [0, make9(mulberry32(1717), 52)],
  [0, make9(mulberry32(1818), 54)],
  [0, make9(mulberry32(1919), 55)],
  [0, make9(mulberry32(2020), 56)],
  [0, make9(mulberry32(2121), 56)],
  [0, make9(mulberry32(2222), 57)],
  [0, make9(mulberry32(2323), 58)],
  [0, make9(mulberry32(2424), 59)],
  [0, make9(mulberry32(2525), 60)],
];

export function start(l = 0) {
  let raw, n, bw, bh;
  if (l < 4) {
    n = 6;
    bw = 3;
    bh = 2;
    raw = [...puzzles6[l]].map(Number);
  } else {
    n = 9;
    bw = 3;
    bh = 3;
    if (l - 4 < specs9.length) {
      const src = specs9[l - 4][1];
      raw = typeof src === "string" ? [...src].map(Number) : src.slice();
    } else {
      raw = make9(Math.random, 48);
    }
  }
  return {
    n,
    bw,
    bh,
    given: raw.map((v) => v > 0),
    cells: raw,
    notes: raw.map(() => 0),
  };
}

export function conflicts(b) {
  const { n, bw, bh, cells } = b,
    bad = new Set();
  for (let i = 0; i < cells.length; i++) {
    const v = cells[i];
    if (!v) continue;
    const r = Math.floor(i / n),
      c = i % n,
      pr = Math.floor(r / bh) * bh,
      pc = Math.floor(c / bw) * bw;
    for (let k = 0; k < n; k++) {
      if (k !== c && cells[r * n + k] === v) {
        bad.add(i);
        bad.add(r * n + k);
      }
      if (k !== r && cells[k * n + c] === v) {
        bad.add(i);
        bad.add(k * n + c);
      }
    }
    for (let dr = 0; dr < bh; dr++)
      for (let dc = 0; dc < bw; dc++) {
        const j = (pr + dr) * n + (pc + dc);
        if (j !== i && cells[j] === v) {
          bad.add(i);
          bad.add(j);
        }
      }
  }
  return bad;
}

export const win = (b) =>
  b.cells.every((v) => v > 0) && conflicts(b).size === 0;

export function write(b, i, val, pencil = false) {
  if (i == null || b.given[i]) return;
  const cells = b.cells.slice(),
    notes = b.notes.slice();
  if (!val) {
    if (!cells[i] && !notes[i]) return;
    cells[i] = 0;
    notes[i] = 0;
  } else if (pencil) {
    cells[i] = 0;
    notes[i] ^= 1 << val;
  } else {
    const nv = cells[i] === val ? 0 : val;
    cells[i] = nv;
    notes[i] = 0;
  }
  return { ...b, cells, notes };
}
