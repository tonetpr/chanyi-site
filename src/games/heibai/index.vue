<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { computed, watchEffect } from "vue";
const { board, move, note } = useBoard(e);
const legals = computed(() =>
  e.finished(board.value) ? [] : e.legalMoves(board.value.cells, 1),
);
watchEffect(() => {
  const b = board.value,
    [black, white] = e.counts(b.cells);
  note.value = b.result || `黑 ${black} 子 · 白 ${white} 子`;
});
</script>
<template>
  <div
    class="othello"
    :style="{ gridTemplateColumns: `repeat(${board.n || 8}, 1fr)` }"
  >
    <button
      v-for="(v, i) in board.cells"
      :key="i"
      :aria-label="
        (i % (board.n || 8)) +
        1 +
        '列' +
        (Math.floor(i / (board.n || 8)) + 1) +
        '行' +
        (['空', '黑', '白'][v] + (legals.includes(i) ? '可落子' : ''))
      "
      :class="{ legal: legals.includes(i) }"
      @click="move(e.turn(board, i))"
    >
      <i
        v-if="v"
        :class="[v === 1 ? 'black' : 'white', { last: i === board.last }]"
      />
      <b v-else-if="legals.includes(i)" class="dot" />
    </button>
  </div>
</template>
<style scoped>
.othello {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  width: min(90vw, 410px);
  aspect-ratio: 1;
  padding: 11px;
  gap: 2px;
  background:
    repeating-linear-gradient(
      5deg,
      #ffffff08 0px,
      #3214050c 3px,
      transparent 6px
    ),
    linear-gradient(112deg, #986234, #c58d52, #8c572b);
  border-radius: 13px;
  box-shadow:
    inset 0 0 0 4px #683b1a,
    0 6px 0 #4f2b12,
    0 16px 24px #32170133;
}
button {
  aspect-ratio: 1;
  position: relative;
  display: grid;
  place-items: center;
  background: #d8ac72;
  border-radius: 3px;
  box-shadow: inset 0 1px 2px #4e2b1033;
}
button.legal:hover {
  background: #e4bc84;
}
i {
  width: 82%;
  height: 82%;
  border-radius: 50%;
  position: relative;
  box-shadow: 1px 3px 5px #2a100688;
}
.last:after {
  content: "";
  position: absolute;
  inset: 38%;
  border-radius: 50%;
  background: #b53424;
}
.dot {
  width: 24%;
  height: 24%;
  border-radius: 50%;
  background: #a8382b88;
}
</style>
