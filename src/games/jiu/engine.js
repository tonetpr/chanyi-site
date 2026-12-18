export const levels = [
    "六宫 · 初试",
    "六宫 · 进阶",
    "九宫 · 初阶",
    "九宫 · 中阶",
    "九宫 · 高阶",
    "九宫 · 宗师",
    "随机局",
  ],
  hint =
    "点选空格后填入数字（亦可用键盘数字键），使每行、每列及每一宫内的数字均不重复。支持小注草稿与汉字切换。";

const puzzles6 = [
  "100406056020040601500030030502604003",
  "020500500023003400041200260004004050",
];
const puzzles9 = [
  "530070000600195000098000060800060003400803001700020006060000280000419005000080079",
  "009748000700000000020109000007000240064010590098000300000803020000000006000275900",
  "800000000003600000070090200050007000000045700000100030001000068008500010090000400",
  "000006000059000008200008000045000000003000000006003054000325006000000000000000000",
];
// Valid base solved 9x9 + mask for infinite solvable random games
const baseSolved =
  "534678912672195348198342567859761423426853791713924856961537284287419635345286179";

function permuteRandom9() {
  const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  for (let i = 8; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [digits[i], digits[j]] = [digits[j], digits[i]];
  }
  const shuffle3 = () =>
    [0, 1, 2]
      .map((v) => [v, Math.random()])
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
    .map((v) => [v, Math.random()])
    .sort((a, b) => a[1] - b[1])
    .map((a) => a[0]);
  const cells = full.slice();
  for (const k of idxs.slice(0, 45)) cells[k] = 0;
  return cells;
}

export function start(l = 0) {
  let raw, n, bw, bh;
  if (l < 2) {
    n = 6;
    bw = 3;
    bh = 2;
    raw = [...puzzles6[l]].map(Number);
  } else {
    n = 9;
    bw = 3;
    bh = 3;
    raw = l < 6 ? [...puzzles9[l - 2]].map(Number) : permuteRandom9();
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
