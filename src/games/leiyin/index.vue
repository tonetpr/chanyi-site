<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { computed, ref, watchEffect } from "vue";

const { board, move, note } = useBoard(e);
const mode = ref("open");
const flagsLeft = computed(() => board.value.mines - board.value.flags.length);
watchEffect(() => {
  const b = board.value;
  note.value = b.lost
    ? "触雷了，静下心重开此局"
    : e.win(b)
      ? "雷区已清，步步安然"
      : `已探明 ${b.opened.length} / ${b.n * b.n - b.mines} 格`;
});

function tap(i) {
  if (mode.value === "flag") move(e.flag(board.value, i));
  else move(e.reveal(board.value, i));
}
function label(i) {
  const b = board.value;
  if (b.flags.includes(i)) return `${i + 1} 格，旗标`;
  if (b.lost && b.bombs.includes(i)) return `${i + 1} 格，地雷`;
  if (!b.opened.includes(i)) return `${i + 1} 格，未探`;
  const n = e.count(b, i);
  return `${i + 1} 格，${n ? n + ' 枚邻雷' : '安全'}`;
}
</script>

<template>
  <div class="mine-game">
    <div class="mine-status"><span>余雷 <b>{{ flagsLeft }}</b></span><span>探明 <b>{{ board.opened.length }}</b></span></div>
    <div class="mine-board" :style="{ '--n': board.n }" role="group" aria-label="扫雷棋盘">
      <button
        v-for="i in board.n * board.n"
        :key="i - 1"
        :class="{
          opened: board.opened.includes(i - 1),
          flagged: board.flags.includes(i - 1),
          bomb: board.lost && board.bombs.includes(i - 1),
          exploded: board.exploded === i - 1,
          ['number-' + e.count(board, i - 1)]: board.opened.includes(i - 1) && e.count(board, i - 1) > 0,
        }"
        :aria-label="label(i - 1)"
        :aria-pressed="board.opened.includes(i - 1)"
        @click="tap(i - 1)"
        @contextmenu.prevent="move(e.flag(board, i - 1))"
      >
        <span v-if="board.flags.includes(i - 1)" aria-hidden="true">⚑</span>
        <span v-else-if="board.lost && board.bombs.includes(i - 1)" aria-hidden="true">✹</span>
        <span v-else-if="board.opened.includes(i - 1) && e.count(board, i - 1)" aria-hidden="true">{{ e.count(board, i - 1) }}</span>
      </button>
    </div>
    <div class="mine-modes" aria-label="操作方式">
      <button :aria-pressed="mode === 'open'" @click="mode = 'open'">探开</button>
      <button :aria-pressed="mode === 'flag'" @click="mode = 'flag'">插旗</button>
    </div>
    <small class="mine-tip">电脑右键插旗 · 手机先切换「插旗」</small>
  </div>
</template>

<style scoped>
.mine-game { width: min(92vw, 430px); }
.mine-status { display:flex; justify-content:space-between; padding:0 4px 9px; color:var(--gray); font-size:14px; }
.mine-status b { color:var(--red); font-variant-numeric:tabular-nums; }
.mine-board { display:grid; grid-template-columns:repeat(var(--n),1fr); gap:3px; width:min(92vw,430px); aspect-ratio:1; padding:9px; border-radius:12px; background:linear-gradient(135deg,#80532f,#4f2e18); box-shadow:inset 0 0 0 3px #482912,0 6px 0 #381f0e,0 15px 24px #32170133; }
.mine-board button { display:grid; place-items:center; min-width:0; aspect-ratio:1; border-radius:4px; background:linear-gradient(140deg,#eadfc9,#cdbb9d); box-shadow:inset 1px 1px 2px #fff9,inset -2px -2px 3px #49361f44,0 2px 3px #21120544; font:bold clamp(14px,4.4vw,23px)/1 sans-serif; }
.mine-board button:hover:not(.opened) { filter:brightness(1.08); }
.mine-board button.opened { background:#eee7d9; box-shadow:inset 0 1px 2px #5a49352e; cursor:default; }
.mine-board button.flagged { color:var(--red); }
.mine-board button.bomb { background:#b94b37; color:#fff3dc; }
.mine-board button.exploded { background:#712117; }
.number-1 { color:#376e9c; }.number-2 { color:#51834c; }.number-3 { color:#b34b38; }.number-4 { color:#594788; }.number-5 { color:#8b4c31; }.number-6 { color:#397e7d; }.number-7 { color:#4b4140; }.number-8 { color:#857b6e; }
.mine-modes { display:flex; justify-content:center; gap:10px; margin-top:13px; }
.mine-modes button { padding:5px 18px; border:1px solid var(--line); border-radius:6px; background:var(--card); }
.mine-modes button[aria-pressed="true"] { border-color:var(--red); color:var(--red); font-weight:bold; }
.mine-tip { display:block; margin-top:7px; color:var(--gray); }
</style>
