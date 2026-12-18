export const levels = [
    "入庭",
    "双屿",
    "竹径",
    "听松",
    "观澜",
    "方丈",
    "曲径",
    "回廊",
    "幽谷",
    "蓬莱",
  ],
  hint = "用方向键、滑动或点击同行同列移动行者。将景石尽数推入朱圈，只推不拉。";
const maps = [
  ["#######", "#  .  #", "#  $  #", "#. $ @#", "#  #  #", "#     #", "#######"],
  ["#######", "# .#. #", "# $ $ #", "#  #  #", "#  @  #", "#######"],
  [
    "#######",
    "# . . #",
    "#     #",
    "# $ $ #",
    "#  #  #",
    "#  $. #",
    "#  @  #",
    "#######",
  ],
  [
    "########",
    "#  ..  #",
    "#  $   #",
    "# #  # #",
    "#  $$  #",
    "#  .@  #",
    "########",
  ],
  [
    "########",
    "# .  . #",
    "#  $ # #",
    "# #$   #",
    "#  $ @ #",
    "#   .  #",
    "########",
  ],
  [
    "########",
    "# .  . #",
    "#  $   #",
    "#  ##$ #",
    "# $  $ #",
    "# .  . #",
    "#  @   #",
    "########",
  ],
  [
    "########",
    "#  . . #",
    "# $# # #",
    "#  $ @ #",
    "# ##$# #",
    "#   .  #",
    "########",
  ],
  [
    "#######",
    "#  .  #",
    "# #.# #",
    "# $ $ #",
    "## $ ##",
    "#  .  #",
    "#  @  #",
    "#######",
  ],
  [
    "########",
    "#  .   #",
    "#  $ # #",
    "# .$.  #",
    "# # $  #",
    "#  .@  #",
    "########",
  ],
  [
    "#########",
    "#  . .  #",
    "#  $ $  #",
    "# # # # #",
    "#  $ $  #",
    "# . @ . #",
    "#########",
  ],
];
export function start(l = 0) {
  const rows = maps[l],
    raw = rows.join(""),
    map = raw.replace(/[@$]/g, " ").replace(/\*/g, ".").replace(/\+/g, ".");
  return {
    map,
    w: rows[0].length,
    man: [...raw].findIndex((c) => c === "@" || c === "+"),
    rocks: [...raw].flatMap((v, i) => (v === "$" || v === "*" ? [i] : [])),
  };
}
export const win = (b) => b.rocks.every((i) => b.map[i] === ".");
export function push(b, d) {
  const man = b.man + d;
  if (![1, -1, b.w, -b.w].includes(d) || b.map[man] === "#") return;
  const rocks = b.rocks.slice(),
    j = rocks.indexOf(man);
  if (j >= 0) {
    if (b.map[man + d] === "#" || rocks.includes(man + d)) return;
    rocks[j] += d;
  }
  return { ...b, rocks, man };
}
export function stepToward(b, target) {
  if (target === b.man) return;
  const mr = Math.floor(b.man / b.w),
    mc = b.man % b.w,
    tr = Math.floor(target / b.w),
    tc = target % b.w;
  if (mr === tr) return push(b, Math.sign(tc - mc));
  if (mc === tc) return push(b, Math.sign(tr - mr) * b.w);
}
