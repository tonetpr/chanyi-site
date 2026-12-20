import { ready } from "./games";

// Stable rotation prevents newly added games from rewriting the recent archive.
const rotation = [
  "fututa", "jieqi", "leiyin", "quzi", "qiao", "shi", "deng",
  "han", "luo", "quan", "wu", "suan", "huarongdao", "jiu",
];

export function dateKey(date = new Date()) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

function dayNumber(key) {
  const [year, month, day] = key.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

function hash(text) {
  let value = 2166136261;
  for (const char of text) value = Math.imul(value ^ char.charCodeAt(0), 16777619);
  return value >>> 0;
}

export function challengeFor(key = dateKey()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const stamp = dayNumber(key);
  const id = rotation[((stamp % rotation.length) + rotation.length) % rotation.length];
  const game = ready.find((item) => item.id === id);
  if (!game || !game.levelCount) return null;
  return {
    date: key,
    game,
    level: hash(key + ":level") % game.levelCount,
  };
}

export function recentDates(from = dateKey(), count = 14) {
  const stamp = dayNumber(from);
  return Array.from({ length: count }, (_, i) => {
    const date = new Date((stamp - i) * 86400000);
    return dateKey(date);
  });
}
