export const levels = [
    "方印",
    "孤帆",
    "灵猫",
    "飞鹤",
    "烛台",
    "游鱼",
    "玉兔",
    "宝塔",
    "山亭",
    "茶壶",
  ],
  hint =
    "点选木片（再点可旋转），转至合适朝向后点剪影对应处落位；亦可开启参考暗线。";
export const pieces = [
  [
    [0, 0],
    [4, 0],
    [2, 2],
  ],
  [
    [0, 0],
    [2, 2],
    [0, 4],
  ],
  [
    [4, 2],
    [4, 4],
    [2, 4],
  ],
  [
    [0, 4],
    [1, 3],
    [3, 3],
    [2, 4],
  ],
  [
    [1, 3],
    [2, 2],
    [3, 3],
  ],
  [
    [2, 2],
    [3, 1],
    [4, 2],
    [3, 3],
  ],
  [
    [3, 1],
    [4, 0],
    [4, 2],
  ],
];
const figures = [
  pieces,
  [
    [
      [3, 0],
      [3, 4],
      [1, 2],
    ],
    [
      [4, 4],
      [6, 6],
      [2, 6],
    ],
    [
      [4, 4],
      [6, 4],
      [6, 6],
    ],
    [
      [3, 1],
      [4, 2],
      [4, 4],
      [3, 3],
    ],
    [
      [0, 4],
      [2, 4],
      [1, 5],
    ],
    [
      [2, 4],
      [3, 5],
      [2, 6],
      [1, 5],
    ],
    [
      [2, 4],
      [4, 4],
      [3, 5],
    ],
  ],
  [
    [
      [5, 3],
      [3, 5],
      [5, 7],
    ],
    [
      [5, 7],
      [3, 5],
      [1, 7],
    ],
    [
      [3, 5],
      [1, 5],
      [1, 7],
    ],
    [
      [0, 4],
      [1, 5],
      [1, 7],
      [0, 6],
    ],
    [
      [6, 0],
      [5, 1],
      [6, 2],
    ],
    [
      [6, 2],
      [5, 1],
      [4, 2],
      [5, 3],
    ],
    [
      [4, 0],
      [4, 2],
      [5, 1],
    ],
  ],
  [
    [
      [7, 3],
      [5, 1],
      [3, 3],
    ],
    [
      [5, 3],
      [3, 5],
      [7, 5],
    ],
    [
      [5, 3],
      [3, 3],
      [3, 5],
    ],
    [
      [2, 2],
      [3, 3],
      [3, 5],
      [2, 4],
    ],
    [
      [2, 2],
      [1, 3],
      [2, 4],
    ],
    [
      [8, 4],
      [7, 3],
      [6, 4],
      [7, 5],
    ],
    [
      [7, 3],
      [5, 3],
      [6, 4],
    ],
  ],
  [
    [
      [1, 5],
      [5, 5],
      [3, 7],
    ],
    [
      [1, 9],
      [3, 7],
      [5, 9],
    ],
    [
      [2, 3],
      [4, 3],
      [2, 5],
    ],
    [
      [0, 4],
      [1, 5],
      [1, 7],
      [0, 6],
    ],
    [
      [4, 3],
      [4, 5],
      [3, 4],
    ],
    [
      [2, 2],
      [3, 1],
      [4, 2],
      [3, 3],
    ],
    [
      [2, 5],
      [4, 5],
      [3, 4],
    ],
  ],
  [
    [
      [1, 3],
      [3, 1],
      [3, 5],
    ],
    [
      [3, 5],
      [5, 3],
      [3, 1],
    ],
    [
      [5, 3],
      [7, 1],
      [7, 3],
    ],
    [
      [5, 3],
      [6, 4],
      [6, 6],
      [5, 5],
    ],
    [
      [3, 1],
      [4, 0],
      [5, 1],
    ],
    [
      [3, 5],
      [4, 4],
      [5, 5],
      [4, 6],
    ],
    [
      [2, 4],
      [3, 5],
      [2, 6],
    ],
  ],
  [
    [
      [2, 4],
      [4, 6],
      [2, 8],
    ],
    [
      [2, 8],
      [4, 6],
      [6, 8],
    ],
    [
      [1, 3],
      [3, 3],
      [3, 5],
    ],
    [
      [2, 3],
      [3, 2],
      [5, 2],
      [4, 3],
    ],
    [
      [3, 2],
      [4, 1],
      [5, 2],
    ],
    [
      [5, 7],
      [6, 6],
      [7, 7],
      [6, 8],
    ],
    [
      [1, 3],
      [2, 4],
      [1, 5],
    ],
  ],
  [
    [
      [1, 4],
      [3, 2],
      [5, 4],
    ],
    [
      [1, 6],
      [3, 4],
      [5, 6],
    ],
    [
      [3, 6],
      [5, 6],
      [3, 8],
    ],
    [
      [3, 8],
      [4, 7],
      [6, 7],
      [5, 8],
    ],
    [
      [1, 6],
      [3, 6],
      [2, 7],
    ],
    [
      [2, 1],
      [3, 0],
      [4, 1],
      [3, 2],
    ],
    [
      [1, 8],
      [2, 7],
      [3, 8],
    ],
  ],
  [
    [
      [1, 2],
      [3, 0],
      [5, 2],
    ],
    [
      [0, 6],
      [2, 4],
      [4, 6],
    ],
    [
      [2, 2],
      [4, 2],
      [2, 4],
    ],
    [
      [4, 6],
      [5, 5],
      [7, 5],
      [6, 6],
    ],
    [
      [4, 2],
      [4, 4],
      [3, 3],
    ],
    [
      [3, 5],
      [4, 4],
      [5, 5],
      [4, 6],
    ],
    [
      [2, 4],
      [4, 4],
      [3, 3],
    ],
  ],
  [
    [
      [2, 4],
      [4, 2],
      [4, 6],
    ],
    [
      [4, 2],
      [6, 4],
      [4, 6],
    ],
    [
      [2, 6],
      [4, 6],
      [2, 4],
    ],
    [
      [1, 3],
      [2, 4],
      [2, 6],
      [1, 5],
    ],
    [
      [4, 6],
      [5, 5],
      [6, 6],
    ],
    [
      [5, 3],
      [6, 2],
      [7, 3],
      [6, 4],
    ],
    [
      [5, 5],
      [6, 4],
      [6, 6],
    ],
  ],
];
export function rotate(points, n) {
  const a = (((n % 8) + 8) % 8) * (Math.PI / 4),
    c = Math.cos(a),
    s = Math.sin(a);
  return points.map(([x, y]) => [x * c - y * s, x * s + y * c]);
}
export function normalize(points) {
  const x = Math.min(...points.map((p) => p[0])),
    y = Math.min(...points.map((p) => p[1]));
  return points.map(([a, b]) => [a - x, b - y]);
}
export function signature(points) {
  return normalize(points)
    .map((p) => p.map((v) => Math.round(v * 100)).join(","))
    .sort()
    .join(";");
}
function center(points) {
  const n = points.length;
  return [
    points.reduce((s, p) => s + p[0], 0) / n,
    points.reduce((s, p) => s + p[1], 0) / n,
  ];
}
export function bounds(slots) {
  const xs = slots.flatMap((s) => s.map((p) => p[0])),
    ys = slots.flatMap((s) => s.map((p) => p[1])),
    minX = Math.min(...xs),
    minY = Math.min(...ys),
    w = Math.max(...xs) - minX,
    h = Math.max(...ys) - minY,
    size = Math.max(w, h) + 0.8;
  return [minX - (size - w) / 2, minY - (size - h) / 2, size, size].join(" ");
}
export function start(l = 0) {
  return { slots: figures[l], placed: pieces.map(() => -1) };
}
export const win = (b) => b.placed.every((v) => v >= 0);
export function place(b, i, angle, j, pt) {
  if (i == null || b.placed.includes(i)) return;
  const sig = signature(rotate(pieces[i], angle));
  let target = -1;
  if (b.placed[j] === -1 && signature(b.slots[j]) === sig) {
    target = j;
  } else if (pt) {
    let best = 1.45;
    b.slots.forEach((s, k) => {
      if (b.placed[k] !== -1 || signature(s) !== sig) return;
      const [cx, cy] = center(s),
        d = Math.hypot(cx - pt[0], cy - pt[1]);
      if (d < best) {
        best = d;
        target = k;
      }
    });
  }
  if (target < 0) return;
  const placed = b.placed.slice();
  placed[target] = i;
  return { ...b, placed };
}
