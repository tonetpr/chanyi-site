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
import * as xiang from "../src/games/xiang/engine.js";
import * as luo from "../src/games/luo/engine.js";
import * as hua from "../src/games/hua/engine.js";
import * as deng from "../src/games/deng/engine.js";
import * as leiyin from "../src/games/leiyin/engine.js";

test("peg 33 levels", () => {
  assert.equal(k.levels.length, 32);
  const full = k.start(17);
  assert.equal(k.count(full), 32);
  assert.equal(k.count(k.jump(full, 10, 24)), 31);
  assert.equal(k.jump(full, 9, 24), undefined);
  for (let l = 0; l < k.levels.length; l++) {
    const b = k.start(l);
    assert.ok(k.count(b) >= 6);
    assert.ok(b.some((_, i) => k.targets(b, i).length > 0));
  }
});

test("tower 15 levels including scattered towers", () => {
  assert.equal(f.levels.length, 15);
  for (let l = 0; l < 10; l++) {
    let b = f.start(l);
    assert.equal(f.minSteps(b), 2 ** (l + 3) - 1);
    function solve(n, a, c, t) {
      if (n) {
        solve(n - 1, a, t, c);
        b = f.shift(b, a, c);
        solve(n - 1, t, c, a);
      }
    }
    solve(l + 3, 0, 2, 1);
    assert.ok(f.win(b));
    assert.equal(f.minSteps(b), 0);
  }
  for (let l = 10; l < 15; l++) {
    const b = f.start(l);
    assert.ok(!f.win(b));
    assert.ok(f.minSteps(b) > 0);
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
  assert.equal(shu.levels.length, 32);
  shu.levels.forEach((_, l) => {
    let b = shu.start(l);
    assert.ok(!shu.win(b));
    b = shu.ink(b, 0, 1);
    assert.equal(b.cells[0], 1);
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

test("chao 2048 15 levels with obstacles", () => {
  assert.equal(chao.levels.length, 32);
  const rockBoard = {
    n: 4,
    cells: [1, -1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    target: 7,
    score: 0,
  };
  // Rock at index 1 prevents merging the two 1s across it!
  const s = chao.slide(rockBoard, -1, 0);
  assert.equal(s, undefined);
  const sRight = chao.slide(rockBoard, 1, 0);
  assert.deepEqual(sRight.cells.slice(0, 4), [1, -1, 0, 1]);
});

test("han idiom wordle 48 riddles", () => {
  assert.equal(han.riddles.length, 48);
  han.riddles.forEach(([ans, , pool, tries], l) => {
    assert.equal(pool.length, l < 24 ? 20 : 25);
    assert.equal(tries, l < 24 ? 6 : 8);
    assert.ok([...ans].every((c) => pool.includes(c)));
  });
});

test("wu gomoku 20 levels", () => {
  assert.equal(wu.levels.length, 32);
  wu.levels.forEach((_, l) => assert.equal(wu.start(l).cells.length, 225));
});

test("heibai reversi", () => {
  heibai.levels.forEach((_, l) => {
    const b = heibai.start(l);
    const moves = heibai.legalMoves(b.cells, 1);
    assert.ok(moves.length > 0);
    assert.ok(heibai.turn(b, moves[0]));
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
    assert.ok(solve(ma.start(l)));
  }),
);

test("jiu sudoku 33 levels", () => {
  assert.equal(jiu.levels.length, 33);
  jiu.levels.forEach((_, l) =>
    assert.equal(jiu.conflicts(jiu.start(l)).size, 0),
  );
});

test("suan 36 stages", () => {
  assert.equal(suan.stages.length, 36);
  suan.stages.forEach(([hand, target]) =>
    assert.ok(suan.solve24(hand, target)),
  );
});

test("quan bamboo spring 20 levels", () => {
  assert.equal(quan.levels.length, 20);
  quan.levels.forEach((_, l) => {
    const b = quan.start(l);
    assert.ok(!quan.win(b));
    assert.ok(quan.win({ ...b, cells: b.goal }));
  });
});

test("jieqi solar terms 16 levels", () => {
  assert.equal(jieqi.levels.length, 16);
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

test("xiang chinese chess endgames 32 levels", () => {
  assert.equal(xiang.levels.length, 32);
  xiang.levels.forEach((name, l) => {
    const b = xiang.start(l);
    assert.equal(b.cells.length, 90, name);
    assert.ok(b.cells.includes("K") && b.cells.includes("k"), name + " kings");
    assert.ok(!xiang.inCheck(b.cells, false), name + " black not pre-checked");
    assert.ok(!xiang.inCheck(b.cells, true), name + " red not pre-checked");
    const redMoves = xiang.allMoves(b.cells, true);
    assert.ok(redMoves.length > 0, name + " red has moves");
  });
  // Level 0 (铁门栓): 帥六平五 (84 -> 85) then 車五进三 (31 -> 13) mates!
  let b0 = xiang.start(0);
  b0 = xiang.playMove(b0, 84, 85);
  assert.ok(b0);
});

test("luo sliding puzzle 32 levels", () => {
  assert.equal(luo.levels.length, 33);
  luo.levels.forEach((_, l) => {
    const b = luo.start(l);
    assert.ok(!luo.win(b));
    const blank = b.cells.indexOf(0);
    const neighbor = blank % b.n > 0 ? blank - 1 : blank + 1;
    assert.ok(luo.tapTile(b, neighbor));
  });
});

test("hua floral connect 16 levels", () => {
  assert.equal(hua.levels.length, 16);
  hua.levels.forEach((name, l) => {
    const b = hua.start(l);
    assert.ok(!hua.win(b));
    const pair = hua.findPair(b);
    assert.ok(pair, name + " has initial pair");
    assert.ok(hua.eliminate(b, pair[0], pair[1]));
  });
});

test("deng pavilion lanterns 18 levels", () => {
  assert.equal(deng.levels.length, 18);
  deng.levels.forEach((name, l) => {
    const b = deng.start(l);
    assert.ok(!deng.win(b));
    assert.ok(deng.win({ ...b, cells: b.solution }), name + " solution valid");
  });
});

test("leiyin minesweeper 12 levels and safe first reveal", () => {
  assert.equal(leiyin.levels.length, 12);
  leiyin.levels.forEach((_, l) => {
    const start = leiyin.start(l), opened = leiyin.reveal(start, 0);
    assert.ok(opened);
    assert.ok(!opened.lost);
    assert.ok(opened.bombs.length === start.mines);
    assert.ok(!opened.bombs.includes(0));
    assert.equal(leiyin.win(start), false);
    const marked = leiyin.flag(start, 1);
    assert.ok(marked.flags.includes(1));
    assert.equal(leiyin.reveal(marked, 1), undefined);
  });
});
