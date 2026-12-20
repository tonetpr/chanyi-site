<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { computed, ref, watchEffect } from "vue";

const { board, move, note } = useBoard(e);
const chosen = ref(0);
const total = computed(() => board.value.piles.reduce((a, b) => a + b, 0));
const options = computed(() => {
  const n = board.value.piles[chosen.value] || 0;
  return Array.from({ length: Math.min(n, board.value.limit) }, (_, i) => i + 1);
});
watchEffect(() => {
  const b = board.value;
  note.value = b.winner
    ? `${b.winner}取尽最后一枚，${b.winner === "你" ? "胜局已定" : "再摆一局"}`
    : `盘上余 ${total.value} 枚 · 每手最多取 ${b.limit} 枚`;
  if (chosen.value >= b.piles.length || !b.piles[chosen.value])
    chosen.value = b.piles.findIndex((n) => n > 0);
});
</script>

<template>
  <div class="take-game">
    <div class="take-summary"><span>余子 <b>{{ total }}</b></span><span>此手上限 <b>{{ board.limit }}</b> 枚</span></div>
    <div class="piles" role="group" aria-label="选择一堆棋子">
      <button
        v-for="(count, i) in board.piles"
        :key="i"
        :class="{ chosen: chosen === i, empty: !count }"
        :disabled="!count || !!board.winner"
        :aria-pressed="chosen === i"
        :aria-label="`第 ${i + 1} 堆，${count} 枚`"
        @click="chosen = i"
      >
        <span class="pile-caption">第 {{ i + 1 }} 堆</span>
        <span class="sticks" aria-hidden="true">
          <i v-for="n in count" :key="n" :style="{ '--i': n }" />
        </span>
        <b class="pile-count">{{ count }}</b>
      </button>
    </div>
    <div class="take-actions">
      <span>从第 {{ chosen + 1 }} 堆取走</span>
      <button v-for="n in options" :key="n" :disabled="!!board.winner" @click="move(e.take(board, chosen, n))">取 {{ n }} 枚</button>
    </div>
    <p v-if="board.lastMove" class="ai-last">电脑刚从第 {{ board.lastMove.pile + 1 }} 堆取走 {{ board.lastMove.amount }} 枚</p>
  </div>
</template>

<style scoped>
.take-game { width:min(92vw,510px); }
.take-summary { display:flex; justify-content:space-between; padding:0 5px 10px; color:var(--gray); font-size:14px; }
.take-summary b { color:var(--red); font-variant-numeric:tabular-nums; }
.piles { display:grid; grid-template-columns:repeat(auto-fit,minmax(92px,1fr)); gap:9px; min-height:230px; padding:13px; align-items:stretch; border-radius:12px; background:linear-gradient(135deg,#754721,#4f2e18); box-shadow:inset 0 0 0 4px #482912,0 6px 0 #381f0e,0 15px 24px #32170133; }
.piles button { display:flex; flex-direction:column; align-items:center; justify-content:flex-end; gap:8px; min-height:200px; padding:10px 6px; border:1px solid #e6c8944d; border-radius:8px; background:linear-gradient(150deg,#95653b,#754921); color:#f7e9ce; }
.piles button.chosen { outline:2px solid #f4cd77; outline-offset:1px; background:linear-gradient(150deg,#a27043,#84542c); }
.piles button.empty { opacity:.45; }
.pile-caption { margin-top:auto; font-size:13px; }
.sticks { display:flex; flex-wrap:wrap; align-content:flex-end; justify-content:center; gap:3px; width:100%; min-height:68px; }
.sticks i { display:block; position:relative; width:7px; height:calc(19px + min(var(--i),12) * 3px); border-radius:5px; background:linear-gradient(90deg,#a9662c,#e7bd78 42%,#a6652e); box-shadow:inset 1px 0 #ffedbe88,1px 2px 2px #2b160c66; }
.sticks i:nth-child(3n) { transform:rotate(5deg); }.sticks i:nth-child(3n + 1) { transform:rotate(-4deg); }
.pile-count { font: bold 19px var(--brush); color:#fff1d0; }
.take-actions { display:flex; justify-content:center; align-items:center; flex-wrap:wrap; gap:8px; margin-top:14px; }
.take-actions span { width:100%; color:var(--gray); font-size:14px; }
.take-actions button { padding:6px 13px; border:1px solid var(--line); border-radius:5px; background:var(--card); }
.take-actions button:hover:not(:disabled) { border-color:var(--red); color:var(--red); }
.ai-last { margin-top:8px; color:var(--gray); font-size:13px; }
</style>
