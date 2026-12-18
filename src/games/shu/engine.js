export const levels = ["初心", "远山", "青松", "小舟", "茶盏"],
  hint =
    "数字表示该行或列连续墨格的长度，各段之间至少留白一格。可切换落墨与留白，亦支持拖拽连涂与右键标白。";
const patterns = [
  ["01010", "11111", "11111", "01110", "00100"],
  ["00010", "00111", "01111", "11011", "11111"],
  ["0001000", "0011100", "0111110", "0011100", "0111110", "1111111", "0001000"],
  ["0001000", "0011000", "0111010", "1111011", "0001000", "1111111", "0111110"],
  [
    "00000000",
    "01010100",
    "00101000",
    "11111110",
    "01111101",
    "01111110",
    "00111000",
    "11111111",
  ],
];
export function runs(row) {
  return (
    row
      .map((v) => (v === 1 ? 1 : 0))
      .join("")
      .split(/0+/)
      .filter(Boolean)
      .map((s) => s.length)
      .join(" ") || "0"
  );
}
export function clues(cells, n) {
  return Array.from({ length: 2 * n }, (_, i) =>
    runs(
      Array.from(
        { length: n },
        (_, k) => cells[i < n ? i * n + k : k * n + i - n],
      ),
    ),
  );
}
export function start(l = 0) {
  const p = patterns[l],
    n = p.length;
  return {
    n,
    goal: clues([...p.join("")].map(Number), n),
    cells: Array(n * n).fill(0),
  };
}
export const win = (b) => clues(b.cells, b.n).every((s, i) => s === b.goal[i]);
export function ink(b, i, mode = 1) {
  const cells = b.cells.slice();
  cells[i] = cells[i] === mode ? 0 : mode;
  return { ...b, cells };
}
