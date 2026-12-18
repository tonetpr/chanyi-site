import test from "node:test";
import assert from "node:assert/strict";
import * as h from "../src/games/huarongdao/engine.js";
import * as k from "../src/games/kongmingqi/engine.js";
import * as y from "../src/games/yinyang/engine.js";
import * as f from "../src/games/fututa/engine.js";
import * as q from "../src/games/qiao/engine.js";
import * as shu from "../src/games/shu/engine.js";
import * as shi from "../src/games/shi/engine.js";
import * as chao from "../src/games/chao/engine.js";
import * as han from "../src/games/han/engine.js";
import * as wu from "../src/games/wu/engine.js";
import * as heibai from "../src/games/heibai/engine.js";
import * as ma from "../src/games/ma/engine.js";
import * as jiu from "../src/games/jiu/engine.js";
import * as suan from "../src/games/suan/engine.js";
import * as quan from "../src/games/quan/engine.js";
import * as jieqi from "../src/games/jieqi/engine.js";

test("peg levels", () => {
  assert.equal(k.levels.length, 12);
  const full = k.start(11);
  assert.equal(k.count(full), 32);
  assert.equal(k.count(k.jump(full, 10, 24)), 31);
  assert.equal(k.jump(full, 9, 24), undefined);
  for (let l = 0; l < k.levels.length; l++) {
    const b = k.start(l);
    assert.ok(k.count(b) >= 6);
    assert.ok(b.some((_, i) => k.targets(b, i).length > 0));
  }
});

test("tower 3 to 12 layers", () => {
  assert.equal(f.levels.length, 10);
  for (let l = 0; l < f.levels.length; l++) {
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

test("flip solvability 5x5 to 7x7", () => {
  for (let l = 0; l < y.levels.length; l++) {
    const b = y.start(l),
      n = Math.round(Math.sqrt(b.length));
    assert.ok(!y.win(b));
    assert.ok(
      Array.from({ length: 1 << n }, (_, mask) => {
        let a = b;
        for (let j = 0; j < n * n; j++)
          if (j < n ? mask & (1 << j) : a[j - n]) a = y.flip(a, j);
        return y.win(a);
      }).some(Boolean),
    );
  }
});

h.levels.forEach((name, l) =>
  test("huarongdao: " + name, () => {
    const s0 = h.start(l),
      keyOf = (b) =>
        [
          ...b.slice(0, 2),
          ...b.slice(2, 6).sort((a, c) => a - c),
          ...b.slice(6).sort((a, c) => a - c),
        ].join(","),
      q = [s0],
      seen = new Set([keyOf(s0)]);
    let head = 0;
    while (head < q.length) {
      const b = q[head++];
      if (h.win(b)) return;
      for (let i = 0; i < 10; i++) {
        for (const o of h.options(b, i)) {
          const k = keyOf(o.next);
          if (!seen.has(k)) {
            seen.add(k);
            q.push(o.next);
          }
        }
      }
    }
    assert.fail("no solution for " + name);
  }),
);

q.levels.forEach((name, l) =>
  test("qiao: " + name, () => {
    let b = q.start(l);
    assert.ok(!q.win(b));
    for (let j = 0; j < 7; j++) {
      let placed = false;
      for (let i = 0; i < 7 && !placed; i++) {
        for (let ang = 0; ang < 8 && !placed; ang++) {
          const next = q.place(b, i, ang, j);
          if (next) {
            b = next;
            placed = true;
          }
        }
      }
      assert.ok(placed, `slot ${j} unplaceable`);
    }
    assert.ok(q.win(b));
  }),
);

test("shu nonogram 20 levels", () => {
  assert.equal(shu.levels.length, 20);
  shu.levels.forEach((_, l) => {
    let b = shu.start(l);
    assert.ok(!shu.win(b));
    b = shu.ink(b, 0, 1);
    assert.equal(b.cells[0], 1);
    b = shu.ink(b, 0, 2);
    assert.equal(b.cells[0], 2);
    b = shu.ink(b, 0, 2);
    assert.equal(b.cells[0], 0);
  });
});

shi.levels.forEach((name, l) =>
  test("shi: " + name, () => {
    const s0 = shi.start(l),
      keyOf = (b) =>
        b.man +
        ":" +
        b.rocks
          .slice()
          .sort((a, c) => a - c)
          .join(","),
      q = [s0],
      seen = new Set([keyOf(s0)]);
    let head = 0;
    while (head < q.length) {
      const b = q[head++];
      if (shi.win(b)) return;
      for (const d of [1, -1, b.w, -b.w]) {
        const next = shi.push(b, d);
        if (!next) continue;
        const k = keyOf(next);
        if (!seen.has(k)) {
          seen.add(k);
          q.push(next);
        }
      }
    }
    assert.fail("no solution for " + name);
  }),
);

test("chao 2048 4x4 and 5x5", () => {
  assert.equal(chao.levels.length, 10);
  const b4 = {
    n: 4,
    cells: [1, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 6, 0, 0],
    target: 7,
    score: 0,
  };
  const s4 = chao.slide(b4, -1, 0);
  assert.deepEqual(s4.cells.slice(0, 4), [2, 2, 0, 0]);
  assert.equal(s4.cells[12], 7);
  assert.ok(chao.win(s4));
  const b5 = chao.start(9);
  assert.equal(b5.n, 5);
  assert.equal(b5.cells.length, 25);
  assert.ok(chao.swipe(b5, 1, 0));
});

test("han idiom wordle 48 riddles", () => {
  assert.equal(han.riddles.length, 48);
  assert.deepEqual(han.mark("画龙点睛", "画龙点睛"), [2, 2, 2, 2]);
  assert.deepEqual(han.mark("画龙点睛", "点石成金"), [1, 0, 0, 0]);
  assert.deepEqual(han.mark("栩栩如生", "栩如栩栩"), [2, 1, 1, 0]);
  han.riddles.forEach(([ans, , pool, tries], l) => {
    assert.equal(pool.length, l < 24 ? 20 : 25);
    assert.equal(tries, l < 24 ? 6 : 8);
    assert.ok([...ans].every((c) => pool.includes(c)));
    const b = han.guess(han.start(l), ans);
    assert.ok(han.win(b));
    assert.ok(han.finished(b));
  });
});

test("wu gomoku 15 levels", () => {
  assert.equal(wu.levels.length, 15);
  wu.levels.forEach((_, l) => {
    const b = wu.start(l);
    assert.equal(b.cells.length, 225);
  });
  let b = wu.start(1);
  b = wu.turn(b, 112);
  assert.equal(b.cells[112], 1);
  assert.equal(b.cells.filter((v) => v === 2).length, 1);
});

test("heibai reversi 8x8 and 10x10", () => {
  assert.equal(heibai.levels.length, 14);
  heibai.levels.forEach((_, l) => {
    const b = heibai.start(l);
    const moves = heibai.legalMoves(b.cells, 1);
    assert.ok(moves.length > 0, `level ${l} has black moves`);
    const next = heibai.turn(b, moves[0]);
    assert.ok(next);
  });
});

ma.levels.forEach((name, l) =>
  test("ma knight tour: " + name, () => {
    let calls = 0;
    function solve(b) {
      if (ma.win(b)) return true;
      if (++calls > 150000) return false;
      const nexts = ma
        .moves(b)
        .map((m) => [m, ma.degree(b, m)])
        .sort((a, c) => a[1] - c[1]);
      for (const [m] of nexts) {
        if (solve(ma.leap(b, m))) return true;
      }
      return false;
    }
    assert.ok(solve(ma.start(l)), "knight tour solvable: " + name);
  }),
);

test("jiu sudoku 19 levels", () => {
  assert.equal(jiu.levels.length, 19);
  jiu.levels.forEach((_, l) => {
    const b = jiu.start(l);
    assert.equal(jiu.conflicts(b).size, 0, `level ${l} initial conflict-free`);
    assert.ok(!jiu.win(b));
  });
});

test("suan 36 stages 4-to-6 cards", () => {
  assert.equal(suan.stages.length, 36);
  suan.stages.forEach(([hand, target], i) => {
    assert.ok(
      suan.solve24(hand, target),
      `stage ${i + 1} (${hand} -> ${target}) solvable`,
    );
  });
  let b = suan.start(20); // [3, 3, 8, 8]
  b = suan.combine(b, 2, "÷", 0);
  b = suan.combine(b, 1, "-", 0);
  b = suan.combine(b, 1, "÷", 0);
  assert.ok(suan.win(b));
});

test("quan bamboo spring 16 levels up to 10x10", () => {
  assert.equal(quan.levels.length, 16);
  quan.levels.forEach((_, l) => {
    const b = quan.start(l);
    assert.ok(!quan.win(b));
    assert.ok(quan.win({ ...b, cells: b.goal }));
  });
});

test("jieqi solar terms 12 levels up to 48 seals", () => {
  assert.equal(jieqi.levels.length, 12);
  jieqi.levels.forEach((_, l) => {
    let b = jieqi.start(l);
    assert.ok(!jieqi.win(b));
    const seen = {};
    b.cards.forEach((t, idx) => {
      if (seen[t] !== undefined) b = jieqi.flipPair(b, seen[t], idx);
      else seen[t] = idx;
    });
    assert.ok(jieqi.win(b));
  });
});
