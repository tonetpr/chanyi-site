export const hint =
    "执红先行，依中国象棋步法行棋（含蹩马腿、塞象眼、白脸将）。将死或困毙黑方即破阵通关。",
  sound = "wood";

export const labels = {
  K: "帥",
  A: "仕",
  B: "相",
  N: "馬",
  R: "車",
  C: "炮",
  P: "兵",
  k: "將",
  a: "士",
  b: "象",
  n: "馬",
  r: "車",
  c: "炮",
  p: "卒",
};

// Compact FEN-style rows (9 cols x 10 rows, top=row 0 Black, bottom=row 9 Red)
const stages = [
  ["铁门栓 · 初试", "3ak4/4a4/9/4R4/9/9/9/9/4C4/3K5"],
  ["双车错 · 疾风", "4k4/4a4/3a5/R8/1R7/9/9/9/9/4K4"],
  ["马后炮 · 锁宫", "5k3/5n3/9/9/3N5/9/9/2C6/2p6/3K5"],
  ["卧槽马 · 奇袭", "3k1a3/4a4/9/2N6/9/8R/9/9/9/4K4"],
  ["二鬼拍门 · 双兵", "3ak4/2P2P3/4a4/9/9/4R4/9/9/9/4K4"],
  ["闷宫杀 · 隔山", "3a1k3/4a4/4b4/6N2/9/9/5C3/9/9/3K5"],
  ["海底捞月 · 沉底", "3k5/4R4/9/9/9/9/9/9/3p5/4KC3"],
  ["大胆穿心 · 弃车", "3ak1b2/4a4/4b4/3R5/9/4R4/9/4C4/9/4K4"],
  ["双马饮泉 · 联镳", "3ak4/4a4/9/2N2N3/9/9/9/9/3p5/4K4"],
  ["天地双炮 · 重轰", "3ak1b2/4a4/4b4/9/4C4/9/4C4/4R4/9/3K5"],
  ["夹车炮 · 连环", "4k4/3a1a3/4b4/7R1/7C1/7C1/9/9/4p4/3K5"],
  ["立马车 · 禁足", "3ak4/4a4/4b4/5N3/9/1R7/9/9/3r5/4K4"],
  ["老卒搜山 · 兵贵", "3k5/2P1a4/3a5/9/9/4R4/9/9/4r4/3K1A3"],
  ["炮碾丹砂 · 破士", "3ak1b2/4a4/9/8R/9/9/9/2C6/2p6/3K5"],
  ["三子归边 · 合击", "4k4/3a1a3/4b4/6N2/7R1/7C1/9/9/3r5/4K4"],
  ["千里独行 · 决胜", "2bak4/4a4/4b4/4R1N2/9/7C1/9/4B4/2p6/3K5"],
  ["重炮杀 · 镇中", "3ak1b2/4a4/4b4/9/2C6/9/4C4/9/2p6/3K5"],
  ["车马冷着 · 伏杀", "2b1k4/3a1a3/4b4/2R2N3/9/9/9/9/3r5/4K4"],
  ["炮打双士 · 碎甲", "3ak4/4a4/4b4/6R2/9/4C4/9/2C6/2p6/3K5"],
  ["双兵搜宫 · 破阵", "4k4/2P2P3/4a4/9/3R5/9/9/9/2p6/3K5"],
  ["老兵入宫 · 借帅", "4k4/3P1a3/4a4/9/2R6/9/9/9/2p6/4K4"],
  ["马炮争雄 · 绝杀", "3k1a3/4a4/9/5N3/9/9/3C5/1R7/2p6/4K4"],
  ["拔簧马 · 抽杀", "3ak4/4a4/9/9/2N6/9/2C6/4R4/2p6/3K5"],
  ["白马现蹄 · 踏宫", "5k3/4a4/3a5/9/4N2R1/9/9/9/2p6/4K4"],
  ["金钩挂玉 · 巧胜", "3k5/4a4/3a5/9/1RN6/9/9/9/2p6/4K4"],
  ["挂角马 · 借威", "4k4/3a1a3/4b4/2N6/1R7/9/2C6/9/2p6/3K5"],
  ["侧面虎 · 擒王", "3ak4/4a4/9/2R6/3N5/9/9/9/2p6/4K4"],
  ["双炮叠 · 轰城", "4k4/3a1a3/4b4/9/1C7/1C7/4R4/9/2p6/3K5"],
  ["单车寡炮 · 锁江", "5k3/4a4/3aba3/7R1/9/9/2C6/9/2p6/3K5"],
  ["困龙入海 · 沉车", "2bak4/4a4/4b4/1R3N3/9/4C4/9/9/2p6/3K5"],
  ["龙马精神 · 收官", "3ak1b2/4a4/4b4/3N5/1R7/9/3C5/9/2p6/4K4"],
  ["铁滑车 · 破边", "2bak4/4a4/1R2b4/2R6/9/9/9/9/2p6/4K4"],
];

export const levels = stages.map((s) => s[0]);

function parseFen(fen) {
  const cells = [];
  for (const row of fen.split("/")) {
    for (const ch of row) {
      if (ch >= "1" && ch <= "9") {
        for (let k = 0; k < Number(ch); k++) cells.push("");
      } else cells.push(ch);
    }
  }
  return cells;
}

export const isRed = (p) => !!p && p >= "A" && p <= "Z";
const sameSide = (a, b) => !!a && !!b && isRed(a) === isRed(b);

export function start(l = 0) {
  return {
    cells: parseFen(stages[l][1]),
    last: [],
    check: false,
    result: "",
  };
}

function pseudoMoves(cells, idx) {
  const p = cells[idx];
  if (!p) return [];
  const red = isRed(p),
    type = p.toUpperCase(),
    r = Math.floor(idx / 9),
    c = idx % 9,
    out = [];
  const add = (nr, nc) => {
    if (nr < 0 || nr >= 10 || nc < 0 || nc >= 9) return;
    const j = nr * 9 + nc;
    if (!sameSide(p, cells[j])) out.push(j);
  };
  const inPalace = (nr, nc) =>
    nc >= 3 && nc <= 5 && (red ? nr >= 7 && nr <= 9 : nr >= 0 && nr <= 2);

  if (type === "K") {
    for (const [dr, dc] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ])
      if (inPalace(r + dr, c + dc)) add(r + dr, c + dc);
  } else if (type === "A") {
    for (const [dr, dc] of [
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ])
      if (inPalace(r + dr, c + dc)) add(r + dr, c + dc);
  } else if (type === "B") {
    for (const [dr, dc] of [
      [-2, -2],
      [-2, 2],
      [2, -2],
      [2, 2],
    ]) {
      const nr = r + dr,
        nc = c + dc;
      if (red ? nr < 5 : nr > 4) continue;
      if (
        nr >= 0 &&
        nr < 10 &&
        nc >= 0 &&
        nc < 9 &&
        !cells[(r + dr / 2) * 9 + (c + dc / 2)]
      )
        add(nr, nc);
    }
  } else if (type === "N") {
    for (const [lr, lc, dr, dc] of [
      [-1, 0, -2, -1],
      [-1, 0, -2, 1],
      [1, 0, 2, -1],
      [1, 0, 2, 1],
      [0, -1, -1, -2],
      [0, -1, 1, -2],
      [0, 1, -1, 2],
      [0, 1, 1, 2],
    ]) {
      const mr = r + lr,
        mc = c + lc;
      if (mr >= 0 && mr < 10 && mc >= 0 && mc < 9 && !cells[mr * 9 + mc])
        add(r + dr, c + dc);
    }
  } else if (type === "R" || type === "C") {
    for (const [dr, dc] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ]) {
      let nr = r + dr,
        nc = c + dc,
        jumped = false;
      while (nr >= 0 && nr < 10 && nc >= 0 && nc < 9) {
        const j = nr * 9 + nc,
          t = cells[j];
        if (!jumped) {
          if (!t) out.push(j);
          else {
            if (type === "R") {
              if (!sameSide(p, t)) out.push(j);
              break;
            }
            jumped = true;
          }
        } else if (t) {
          if (!sameSide(p, t)) out.push(j);
          break;
        }
        nr += dr;
        nc += dc;
      }
    }
  } else if (type === "P") {
    const dir = red ? -1 : 1;
    add(r + dir, c);
    if (red ? r <= 4 : r >= 5) {
      add(r, c - 1);
      add(r, c + 1);
    }
  }
  return out;
}

function kingsFacing(cells) {
  const rk = cells.indexOf("K"),
    bk = cells.indexOf("k");
  if (rk < 0 || bk < 0 || rk % 9 !== bk % 9) return false;
  for (let i = bk + 9; i < rk; i += 9) if (cells[i]) return false;
  return true;
}

export function inCheck(cells, redSide) {
  if (kingsFacing(cells)) return true;
  const kingIdx = cells.indexOf(redSide ? "K" : "k");
  if (kingIdx < 0) return true;
  for (let i = 0; i < 90; i++) {
    const p = cells[i];
    if (p && isRed(p) !== redSide && pseudoMoves(cells, i).includes(kingIdx))
      return true;
  }
  return false;
}

function doMove(cells, from, to) {
  const next = cells.slice();
  next[to] = next[from];
  next[from] = "";
  return next;
}

export function legalTargets(cells, from) {
  const p = cells[from];
  if (!p) return [];
  const side = isRed(p);
  return pseudoMoves(cells, from).filter(
    (to) => !inCheck(doMove(cells, from, to), side),
  );
}

export function allMoves(cells, redSide) {
  const res = [];
  for (let i = 0; i < 90; i++) {
    if (cells[i] && isRed(cells[i]) === redSide) {
      for (const to of legalTargets(cells, i)) res.push([i, to]);
    }
  }
  return res;
}

const valMap = {
  K: 10000,
  R: 900,
  C: 450,
  N: 420,
  B: 200,
  A: 200,
  P: 130,
};

function evaluate(cells) {
  let s = 0;
  for (const p of cells) {
    if (!p) continue;
    const v = valMap[p.toUpperCase()] || 0;
    s += isRed(p) ? -v : v;
  }
  return s;
}

function pickBlackMove(cells) {
  const moves = allMoves(cells, false);
  if (!moves.length) return null;
  let bestScore = -Infinity,
    best = moves[0];
  for (const [f, t] of moves) {
    const afterB = doMove(cells, f, t),
      redReplies = allMoves(afterB, true);
    let score;
    if (!redReplies.length) {
      return [f, t];
    } else {
      let worst = Infinity;
      for (const [rf, rt] of redReplies) {
        const afterR = doMove(afterB, rf, rt);
        // Check if Red mates on next ply
        if (inCheck(afterR, false) && !allMoves(afterR, false).length) {
          worst = -50000;
          break;
        }
        const ev = evaluate(afterR) - (inCheck(afterR, false) ? 60 : 0);
        if (ev < worst) worst = ev;
      }
      score = worst + (inCheck(afterB, true) ? 45 : 0);
    }
    if (score > bestScore) {
      bestScore = score;
      best = [f, t];
    }
  }
  return best;
}

export const win = (b) => b.result.startsWith("红胜");
export const finished = (b) => !!b.result;

export function playMove(b, from, to) {
  if (b.result || from == null || !isRed(b.cells[from])) return;
  if (!legalTargets(b.cells, from).includes(to)) return;
  let cells = doMove(b.cells, from, to);
  const bMove = pickBlackMove(cells);
  if (!bMove) {
    return {
      cells,
      last: [from, to],
      check: inCheck(cells, false),
      result: "红胜 · 绝杀破阵",
    };
  }
  cells = doMove(cells, bMove[0], bMove[1]);
  const rLeft = allMoves(cells, true);
  return {
    cells,
    last: bMove,
    check: inCheck(cells, true),
    result: rLeft.length ? "" : "黑胜 · 请撤销重谋",
  };
}
