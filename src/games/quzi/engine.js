const specs = [
  [[1, 3, 4], 3, "初局 · 三堆试手"],
  [[2, 3, 5], 3, "初局 · 五枚一堆"],
  [[2, 4, 6], 3, "初局 · 双双成列"],
  [[1, 4, 7], 4, "初局 · 先取后守"],
  [[3, 4, 5], 3, "入门 · 三峰并立"],
  [[2, 5, 7], 4, "入门 · 远近相持"],
  [[3, 6, 8], 4, "入门 · 八枚松针"],
  [[4, 6, 9], 4, "入门 · 进退有度"],
  [[1, 5, 6, 8], 3, "进阶 · 四堆布局"],
  [[2, 4, 7, 9], 4, "进阶 · 先手制衡"],
  [[3, 5, 8, 10], 4, "进阶 · 十枚一峰"],
  [[4, 7, 9, 11], 5, "进阶 · 五手可取"],
  [[2, 6, 8, 13], 5, "深局 · 长短相济"],
  [[3, 7, 10, 12], 4, "深局 · 四堆争先"],
  [[5, 8, 11, 14], 5, "深局 · 十四枚峰"],
  [[4, 9, 12, 15], 5, "深局 · 奇偶变势"],
  [[1, 4, 7, 10, 13], 4, "宗师 · 五路连环"],
  [[2, 5, 8, 11, 14], 5, "宗师 · 等差布阵"],
  [[3, 6, 9, 12, 15], 5, "宗师 · 三数为局"],
  [[4, 7, 11, 14, 17], 5, "宗师 · 十七枚峰"],
  [[2, 5, 9, 13, 18], 6, "绝艺 · 五堆藏机"],
  [[3, 8, 12, 16, 19], 6, "绝艺 · 进退六取"],
  [[4, 9, 13, 17, 21], 6, "绝艺 · 二十一枚峰"],
  [[5, 11, 16, 20, 24], 7, "绝艺 · 万籁归一"],
];

export const levels = [...specs.map(([, , title]) => title), "随机局"];
export const hint = "每回合选择一堆，取走 1 枚或数枚（不超过本关上限）。取走最后一枚即胜；电脑会按局势应招。";
export const sound = "wood";

export function start(level = 0) {
  if (level < specs.length) {
    const [piles, limit] = specs[level];
    return { piles: [...piles], limit, winner: null };
  }
  const count = 3 + Math.floor(Math.random() * 3);
  return {
    piles: Array.from({ length: count }, () => 2 + Math.floor(Math.random() * 16)),
    limit: 3 + Math.floor(Math.random() * 5),
    winner: null,
  };
}

export function nimSum(piles) {
  return piles.reduce((sum, n) => sum ^ n, 0);
}

function reply(piles, limit) {
  const xor = nimSum(piles);
  if (xor) {
    for (let i = 0; i < piles.length; i++) {
      const target = piles[i] ^ xor;
      const amount = piles[i] - target;
      if (amount > 0 && amount <= limit) return [i, amount];
    }
  }
  let i = piles.indexOf(Math.max(...piles));
  while (i >= 0 && piles[i] === 0) i--;
  return i < 0 ? null : [i, Math.min(limit, piles[i])];
}

export function take(board, pile, amount) {
  if (board.winner || !board.piles[pile] || amount < 1 || amount > board.limit || amount > board.piles[pile]) return;
  const piles = [...board.piles];
  piles[pile] -= amount;
  if (piles.every((n) => n === 0)) return { ...board, piles, winner: "你" };
  const [aiPile, aiAmount] = reply(piles, board.limit);
  piles[aiPile] -= aiAmount;
  return {
    ...board,
    piles,
    winner: piles.every((n) => n === 0) ? "电脑" : null,
    lastMove: { player: "电脑", pile: aiPile, amount: aiAmount },
  };
}

export const win = (board) => board.winner === "你";
export const finished = (board) => !!board.winner;
