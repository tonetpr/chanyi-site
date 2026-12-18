<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { ref, watch, watchEffect } from "vue";
const { board, move, note } = useBoard(e);
const first = ref(null);
watch(board, () => {
  first.value = null;
});
watchEffect(() => {
  const b = board.value;
  note.value = `已成双 ${b.matched.length / 2} / ${b.cards.length / 2} 节气`;
});
function isFaceUp(i) {
  const b = board.value;
  return (
    first.value === i ||
    b.matched.includes(i) ||
    (first.value === null && b.shown.includes(i))
  );
}
function tap(i) {
  const b = board.value;
  if (b.matched.includes(i)) return;
  if (first.value === null) {
    first.value = i;
  } else if (first.value === i) {
    return;
  } else {
    const a = first.value;
    first.value = null;
    move(e.flipPair(b, a, i));
  }
}
</script>
<template>
  <div
    class="seals"
    :class="{ dense: board.cards.length >= 30 }"
    :style="{ '--cols': board.cols }"
  >
    <button
      v-for="(t, i) in board.cards"
      :key="i"
      :class="{
        up: isFaceUp(i),
        paired: board.matched.includes(i),
      }"
      :aria-label="'木印' + (i + 1) + (isFaceUp(i) ? t : '未翻开')"
      @click="tap(i)"
    >
      <span v-if="isFaceUp(i)">{{ t }}</span>
      <i v-else aria-hidden="true">◈</i>
    </button>
  </div>
</template>
<style scoped>
.seals {
  display: grid;
  grid-template-columns: repeat(var(--cols), 1fr);
  width: min(92vw, 430px);
  padding: 13px;
  gap: 9px;
  background: linear-gradient(135deg, #744521, #553015);
  border-radius: 13px;
  box-shadow:
    inset 0 0 0 4px #4a2810,
    0 6px 0 #3a1f0b,
    0 16px 24px #32170133;
}
.seals.dense {
  gap: 6px;
  padding: 10px;
}
.seals.dense span {
  font-size: clamp(13px, 3.3vw, 18px);
  letter-spacing: 1px;
}
button {
  aspect-ratio: 1;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background:
    repeating-linear-gradient(
      45deg,
      #ffe5b40c 0,
      #ffe5b40c 3px,
      transparent 3px,
      transparent 8px
    ),
    linear-gradient(135deg, #9f6635, #77461f);
  box-shadow:
    inset 1px 2px 3px #ffe8be44,
    inset -2px -3px 4px #26100477,
    0 3px 6px #1e0c0366;
  transition: transform 0.14s;
}
button:hover:not(.paired) {
  transform: translateY(-2px);
}
button.up {
  background: linear-gradient(135deg, #fbf0d8, #e5c690);
  border: 2px solid #c49350;
}
button.paired {
  border-color: #a8382b;
  box-shadow:
    inset 0 0 0 1px #a8382b,
    0 2px 4px #1e0c0344;
}
span {
  writing-mode: vertical-rl;
  color: #a8382b;
  font: bold clamp(16px, 4.4vw, 24px) / 1.1 var(--brush);
  letter-spacing: 2px;
}
i {
  font-style: normal;
  width: 66%;
  height: 66%;
  border-radius: 6px;
  border: 1.5px solid #f5d4a045;
  display: grid;
  place-items: center;
  color: #f5d4a075;
  font-size: clamp(16px, 4vw, 22px);
}
</style>
