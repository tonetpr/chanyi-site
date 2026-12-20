import { access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { games } from "../src/data/games.js";

const ids = new Set();
for (const game of games) {
  if (ids.has(game.id)) throw new Error(`Duplicate game id: ${game.id}`);
  ids.add(game.id);
  const engine = await import(`../src/games/${game.id}/engine.js`);
  const levels = engine.levels ?? engine.stages ?? engine.riddles;
  if (!Array.isArray(levels)) throw new Error(`${game.id}: engine exports no level list`);
  const randomCount = levels.filter((level) => level === "随机局").length;
  if (Boolean(randomCount) !== game.hasRandomMode) {
    throw new Error(`${game.id}: random-mode metadata does not match engine levels`);
  }
  if (levels.length !== game.levelCount + randomCount) {
    throw new Error(
      `${game.id}: catalog says ${game.levelCount} fixed levels, engine has ${levels.length - randomCount}`,
    );
  }
  for (const path of [
    `../src/games/${game.id}/index.vue`,
    `../src/content/lore/${game.id}.md`,
    `../src/content/posts/${game.id}.md`,
  ]) {
    await access(fileURLToPath(new URL(path, import.meta.url)));
  }
}
console.log(`Catalog OK: ${games.length} games, metadata and content files aligned.`);
