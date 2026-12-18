export const levels = [
    "四时 · 十二印",
    "八节 · 十六印",
    "芳辰 · 二十印",
    "岁华 · 廿四印",
    "随机局",
  ],
  hint =
    "每次翻开两枚木印，节气相同则成双留存，不同则于下次点选时覆回。全盘成双即通关。";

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
  const configs = [
    [4, 6, [3, 4, 9, 14, 15, 21]],
    [4, 8, [0, 3, 6, 9, 12, 15, 18, 21]],
    [5, 10, [0, 2, 3, 4, 6, 9, 12, 14, 15, 21]],
    [6, 12, [0, 1, 3, 4, 6, 9, 12, 14, 15, 17, 18, 21]],
  ];
  let cols, picked, order;
  if (l < 4) {
    const [c, pairs, idxs] = configs[l];
    cols = c;
    picked = idxs.map((k) => terms[k]);
    const deck = [...picked, ...picked];
    order = seededOrder(deck.length, 202600 + l * 131).map((k) => deck[k]);
  } else {
    cols = 4;
    const pool = terms
      .map((t) => [t, Math.random()])
      .sort((a, b) => a[1] - b[1])
      .slice(0, 8)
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
