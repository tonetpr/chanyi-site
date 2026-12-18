<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { computed, watchEffect } from "vue";
const { board, move, note } = useBoard(e);
const state = computed(() => e.flow(board.value));
watchEffect(() => {
  const b = board.value,
    totalBasins = b.leaves.filter(Boolean).length,
    litBasins = b.leaves.filter(
      (isLeaf, i) => isLeaf && state.value.wet.has(i),
    ).length;
  note.value = `已润泽 ${litBasins} / ${totalBasins} 莲池 · 通水 ${state.value.wet.size} / ${b.n * b.n} 格`;
});
</script>
<template>
  <div class="garden" :style="{ '--n': board.n }">
    <button
      v-for="(m, i) in board.cells"
      :key="i"
      :aria-label="
        Math.floor(i / board.n) +
        1 +
        '行' +
        ((i % board.n) + 1) +
        '列' +
        (i === board.source ? '泉眼' : board.leaves[i] ? '莲池' : '石渠')
      "
      @click="move(e.spin(board, i))"
    >
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <rect
          v-if="m & 1"
          x="33"
          y="0"
          width="34"
          height="58"
          rx="5"
          fill="#635c51"
        />
        <rect
          v-if="m & 2"
          x="42"
          y="33"
          width="58"
          height="34"
          rx="5"
          fill="#635c51"
        />
        <rect
          v-if="m & 4"
          x="33"
          y="42"
          width="34"
          height="58"
          rx="5"
          fill="#635c51"
        />
        <rect
          v-if="m & 8"
          x="0"
          y="33"
          width="58"
          height="34"
          rx="5"
          fill="#635c51"
        />
        <template v-if="state.wet.has(i)">
          <rect
            v-if="m & 1"
            x="39"
            y="0"
            width="22"
            height="54"
            rx="4"
            fill="#2d948c"
          />
          <rect
            v-if="m & 2"
            x="46"
            y="39"
            width="54"
            height="22"
            rx="4"
            fill="#2d948c"
          />
          <rect
            v-if="m & 4"
            x="39"
            y="46"
            width="22"
            height="54"
            rx="4"
            fill="#2d948c"
          />
          <rect
            v-if="m & 8"
            x="0"
            y="39"
            width="54"
            height="22"
            rx="4"
            fill="#2d948c"
          />
        </template>
        <template v-if="i === board.source">
          <circle
            cx="50"
            cy="50"
            r="25"
            fill="#a8382b"
            stroke="#f7e3b5"
            stroke-width="4"
          />
          <text
            x="50"
            y="59"
            text-anchor="middle"
            fill="#fff6e0"
            font-size="27"
            font-weight="bold"
          >
            泉
          </text>
        </template>
        <template v-else-if="board.leaves[i]">
          <circle
            cx="50"
            cy="50"
            r="21"
            :fill="state.wet.has(i) ? '#3aa89e' : '#7b7366'"
            stroke="#efe6d5"
            stroke-width="3"
          />
          <circle
            cx="50"
            cy="50"
            r="9"
            :fill="state.wet.has(i) ? '#e592a8' : '#a89f91'"
          />
        </template>
        <circle
          v-else
          cx="50"
          cy="50"
          r="11"
          :fill="state.wet.has(i) ? '#2d948c' : '#635c51'"
        />
      </svg>
    </button>
  </div>
</template>
<style scoped>
.garden {
  display: grid;
  grid-template-columns: repeat(var(--n), 1fr);
  width: min(92vw, 440px);
  aspect-ratio: 1;
  padding: 10px;
  gap: clamp(3px, 0.9vw, 6px);
  background: linear-gradient(125deg, #7d522f, #5d3a1d);
  border-radius: 13px;
  box-shadow:
    inset 0 0 0 4px #523015,
    0 6px 0 #3f230d,
    0 16px 24px #32170133;
}
button {
  aspect-ratio: 1;
  border-radius: 8px;
  background: linear-gradient(135deg, #e7dbc5, #ccbc9f);
  box-shadow:
    inset 1px 1px 2px #fff9,
    inset -2px -2px 3px #483c2855,
    0 3px 4px #21120555;
  overflow: hidden;
}
button:hover {
  filter: brightness(1.03);
}
svg {
  width: 100%;
  height: 100%;
  display: block;
}
</style>
