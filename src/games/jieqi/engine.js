export const terms = [
  "立春",
  "雨水",
  "惊蛰",
  "春分",
  "清明",
  "谷雨",
  "立夏",
  "小满",
  "芒种",
  "夏至",
  "小暑",
  "大暑",
  "立秋",
  "处暑",
  "白露",
  "秋分",
  "寒露",
  "霜降",
  "立冬",
  "小雪",
  "大雪",
  "冬至",
  "小寒",
  "大寒",
];

const specs = [
  ["孟春 · 八印", 4, [0, 1, 2, 3], 101],
  ["四时 · 十二印", 4, [3, 4, 9, 14, 15, 21], 202],
  ["春令 · 十二印", 4, [0, 1, 2, 3, 4, 5], 303],
  ["夏令 · 十二印", 4, [6, 7, 8, 9, 10, 11], 404],
  ["八节 · 十六印", 4, [0, 3, 6, 9, 12, 15, 18, 21], 505],
  ["秋令 · 十二印", 4, [12, 13, 14, 15, 16, 17], 555],
  ["冬令 · 十二印", 4, [18, 19, 20, 21, 22, 23], 585],
  ["秋冬 · 十六印", 4, [12, 14, 15, 17, 18, 20, 21, 23], 606],
  ["春夏 · 十六印", 4, [0, 2, 3, 4, 6, 8, 9, 11], 656],
  ["芳辰 · 二十印", 5, [0, 2, 3, 4, 6, 9, 12, 14, 15, 21], 707],
  ["岁华 · 廿四印", 6, [0, 1, 3, 4, 6, 9, 12, 14, 15, 17, 18, 21], 808],
  ["寒暑 · 廿八印", 7, [0, 1, 3, 4, 6, 8, 9, 11, 12, 14, 15, 17, 18, 21], 858],
  [
    "风物 · 三十印",
    6,
    [0, 1, 2, 3, 4, 5, 6, 8, 9, 12, 14, 15, 17, 18, 21],
    909,
  ],
  [
    "流年 · 卅六印",
    6,
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 14, 15, 16, 17, 18, 20, 21],
    1010,
  ],
  ["廿四节气全集 · 四十八印", 6, [...Array(24).keys()], 2026],
];

export const levels = [...specs.map((s) => s[0]), "随机局"],
  hint =
    "每次翻开两枚木印，节气相同则成双留存。终卷收录完整二十四节气共四十八枚木印。";

function seededOrder(n, seed) {
  let s = seed;
  const rng = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  return Array.from({ length: n }, (_, i) => [i, rng()])
    .sort((a, b) => a[1] - b[1])
    .map((a) => a[0]);
}

export function start(l = 0) {
  let cols, order;
  if (l < specs.length) {
    const [, c, idxs, seed] = specs[l];
    cols = c;
    const picked = idxs.map((k) => terms[k]),
      deck = [...picked, ...picked];
    order = seededOrder(deck.length, 202600 + seed).map((k) => deck[k]);
  } else {
    cols = 6;
    const pool = terms
      .map((t) => [t, Math.random()])
      .sort((a, b) => a[1] - b[1])
      .slice(0, 12)
      .map((a) => a[0]);
    order = [...pool, ...pool]
      .map((t) => [t, Math.random()])
      .sort((a, b) => a[1] - b[1])
      .map((a) => a[0]);
  }
  return {
    cols,
    cards: order,
    matched: [],
    shown: [],
  };
}

export const win = (b) => b.matched.length === b.cards.length;

export function flipPair(b, first, second) {
  if (
    first == null ||
    second == null ||
    first === second ||
    b.matched.includes(first) ||
    b.matched.includes(second)
  )
    return;
  if (b.cards[first] === b.cards[second]) {
    return {
      ...b,
      matched: [...b.matched, first, second],
      shown: [],
    };
  }
  return { ...b, shown: [first, second] };
}
