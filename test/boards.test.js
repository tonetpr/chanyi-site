import test from "node:test";
import assert from "node:assert/strict";
import * as h from "../src/games/huarongdao/engine.js";
import * as k from "../src/games/kongmingqi/engine.js";
import * as y from "../src/games/yinyang/engine.js";
import * as f from "../src/games/fututa/engine.js";
test("peg", () => {
  const b = k.start();
  assert.equal(k.count(b), 32);
  assert.equal(k.count(k.jump(b, 10, 24)), 31);
  assert.equal(k.jump(b, 9, 24), undefined);
});
test("tower", () => {
  for (let l = 0; l < 5; l++) {
    let b = f.start(l);
    function solve(n, a, c, t) {
      if (n) {
        solve(n - 1, a, t, c);
        b = f.shift(b, a, c);
        solve(n - 1, t, c, a);
      }
    }
    solve(l + 3, 0, 2, 1);
    assert.ok(f.win(b));
  }
});
test("flip solvability", () => {
  for (let i = 0; i < 30; i++) {
    let b = y.start(Math.min(4, i));
    assert.ok(!y.win(b));
    assert.ok(
      Array.from({ length: 32 }, (_, mask) => {
        let a = b;
        for (let j = 0; j < 25; j++)
          if (j < 5 ? mask & (1 << j) : a[j - 5]) a = y.flip(a, j);
        return y.win(a);
      }).some(Boolean),
    );
  }
});
h.levels.forEach((name, l) =>
  test(name, () => {
    const q = [h.start(l)],
      seen = new Set();
    for (const b of q) {
      if (h.win(b)) return;
      const key = [
        ...b.slice(0, 2),
        ...b.slice(2, 6).sort(),
        ...b.slice(6).sort(),
      ].join();
      if (seen.has(key)) continue;
      seen.add(key);
      b.forEach((_, i) => h.options(b, i).forEach((o) => q.push(o.next)));
    }
    assert.fail("no solution");
  }),
);
