<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import Directions from "../../components/Directions.vue";
import { watchEffect } from "vue";
const { board, move, note } = useBoard(e);
const palette = [
  "",
  "linear-gradient(135deg,#f8e8c4,#e4c388)",
  "linear-gradient(135deg,#f3d8a3,#d6a863)",
  "linear-gradient(135deg,#ecc483,#c68e46)",
  "linear-gradient(135deg,#df9f61,#b36a32)",
  "linear-gradient(135deg,#d17847,#a34824)",
  "linear-gradient(135deg,#c4593a,#922d1b)",
  "linear-gradient(135deg,#b53d2a,#7e1e14)",
  "linear-gradient(135deg,#9b2d26,#691512)",
  "linear-gradient(135deg,#7d4727,#4c2612)",
  "linear-gradient(135deg,#526556,#2b3d31)",
  "linear-gradient(135deg,#d4a438,#8f6214)",
  "linear-gradient(135deg,#7b335c,#451731)",
  "linear-gradient(135deg,#d95238,#841c10)",
];
watchEffect(() => {
  const b = board.value;
  note.value =
    e.finished(b) && !e.win(b)
      ? "棋局已满 · 可撤销回退或重置"
      : `目标 · ${e.names[b.target]}（${2 ** b.target}） · 积分 ${b.score}`;
});
</script>
<template>
  <Directions @go="(x, y) => move(e.swipe(board, x, y))">
    <div
      class="dyn"
      :style="{ gridTemplateColumns: `repeat(${board.n || 4}, 1fr)` }"
    >
      <div
        v-for="(v, idx) in board.cells"
        :key="idx"
        class="tile"
        :class="{
          filled: v > 0,
          light: v >= 5,
          rock: v === -1,
          compact: board.n === 5,
        }"
        :style="v > 0 ? { background: palette[v] || palette[13] } : {}"
      >
        <template v-if="v > 0">
          <span>{{ e.names[v] }}</span>
          <small>{{ 2 ** v }}</small>
        </template>
        <span v-else-if="v === -1" class="stone-char">山</span>
      </div>
    </div>
  </Directions>
</template>
<style scoped>
.dyn {
  display: grid;
  width: min(88vw, 396px);
  aspect-ratio: 1;
  padding: 11px;
  gap: 7px;
  background:
    repeating-linear-gradient(
      4deg,
      #ffffff08 0px,
      #3214050c 3px,
      transparent 5px
    ),
    linear-gradient(110deg, #8b552c, #b57a45, #7f4b24);
  border-radius: 13px;
  box-shadow:
    inset 0 0 0 4px #643718,
    0 6px 0 #4d2911,
    0 16px 24px #32170133;
}
.tile {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 7px;
  background: #3d210d38;
  box-shadow: inset 0 2px 4px #29140644;
  color: #46230a;
}
.tile.filled {
  box-shadow:
    inset 1px 1px 2px #fff6,
    inset -1px -2px 3px #3d160466,
    0 2px 3px #28100466;
}
.tile.light {
  color: #fff6e3;
}
.tile.rock {
  background: radial-gradient(circle at 32% 25%, #7c7a72, #3c3b37 78%);
  color: #ddd5c4;
  box-shadow:
    inset 1px 1px 2px #fff4,
    0 2px 4px #1f110588;
}
.stone-char {
  opacity: 0.85;
}
.tile span {
  font: bold clamp(22px, 6.2vw, 34px) / 1.05 var(--brush);
}
.tile.compact span {
  font-size: clamp(19px, 5vw, 27px);
}
.tile small {
  font:
    11px / 1.1 Georgia,
    serif;
  opacity: 0.78;
  margin-top: 2px;
}
</style>
