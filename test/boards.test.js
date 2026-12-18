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
  const b0 = k.start(0);
  assert.equal(k.count(b0), 32);
  assert.equal(k.count(k.jump(b0, 10, 24)), 31);
  assert.equal(k.jump(b0, 9, 24), undefined);
  for (let l = 1; l < k.levels.length; l++) {
    const b = k.start(l);
    assert.ok(k.count(b) >= 6);
    assert.ok(b.some((_, i) => k.targets(b, i).length > 0));
  }
});

test("tower", () => {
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

test("flip solvability", () => {
  for (let i = 0; i < 30; i++) {
    let b = y.start(Math.min(y.levels.length - 1, i));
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
  test("huarongdao: " + name, () => {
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

test("shu nonogram", () => {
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
    const q = [shi.start(l)],
      seen = new Set();
    for (const b of q) {
      if (shi.win(b)) return;
      const key =
        b.man +
        ":" +
        b.rocks
          .slice()
          .sort((a, c) => a - c)
          .join(",");
      if (seen.has(key)) continue;
      seen.add(key);
      for (const d of [1, -1, b.w, -b.w]) {
        const next = shi.push(b, d);
        if (next) q.push(next);
      }
    }
    assert.fail("no solution for " + name);
  }),
);

test("chao 2048", () => {
  assert.equal(chao.levels.length, 6);
  const b = {
    cells: [1, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 6, 0, 0],
    target: 7,
    score: 0,
  };
  const s = chao.slide(b, -1, 0);
  assert.deepEqual(s.cells.slice(0, 4), [2, 2, 0, 0]);
  assert.equal(s.cells[12], 7);
  assert.ok(chao.win(s));
});

test("han idiom wordle", () => {
  assert.equal(han.riddles.length, 24);
  assert.deepEqual(han.mark("画龙点睛", "画龙点睛"), [2, 2, 2, 2]);
  assert.deepEqual(han.mark("画龙点睛", "点石成金"), [1, 0, 0, 0]);
  assert.deepEqual(han.mark("栩栩如生", "栩如栩栩"), [2, 1, 1, 0]);
  han.riddles.forEach(([ans, , pool], l) => {
    assert.equal(pool.length, 20);
    assert.ok([...ans].every((c) => pool.includes(c)));
    const b = han.guess(han.start(l), ans);
    assert.ok(han.win(b));
    assert.ok(han.finished(b));
  });
});

test("wu gomoku", () => {
  wu.levels.forEach((_, l) => {
    const b = wu.start(l);
    assert.equal(b.cells.length, 225);
  });
  let b = wu.start(1);
  b = wu.turn(b, 112);
  assert.equal(b.cells[112], 1);
  assert.equal(b.cells.filter((v) => v === 2).length, 1);
});

test("heibai reversi", () => {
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

test("jiu sudoku", () => {
  jiu.levels.forEach((_, l) => {
    const b = jiu.start(l);
    assert.equal(jiu.conflicts(b).size, 0, `level ${l} initial conflict-free`);
    assert.ok(!jiu.win(b));
  });
});

test("suan 24-point", () => {
  suan.hands.forEach((hand, i) => {
    assert.ok(suan.solve24(hand), `hand ${i} (${hand}) solvable`);
  });
  // Verify fractional classic 3, 3, 8, 8: 8 / (3 - 8/3) = 24
  let b = suan.start(14); // [3, 3, 8, 8]
  b = suan.combine(b, 2, "÷", 0); // cards: [8/3, 3, 8]
  b = suan.combine(b, 1, "-", 0); // cards: [1/3, 8]
  b = suan.combine(b, 1, "÷", 0); // cards: [24]
  assert.ok(suan.win(b));
});

test("quan bamboo spring", () => {
  quan.levels.forEach((_, l) => {
    const b = quan.start(l);
    assert.ok(!quan.win(b));
    assert.ok(quan.win({ ...b, cells: b.goal }));
  });
});

test("jieqi solar terms", () => {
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
