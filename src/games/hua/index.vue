<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { ref, computed, watch, watchEffect } from "vue";
const { board, move, selected, note } = useBoard(e);
const hinted = ref([]);
const suitColors = [
  "#9e2c21",
  "#2f635c",
  "#8b5424",
  "#3d5573",
  "#66703c",
  "#7a3758",
];
const avail = computed(() =>
  e.win(board.value) ? null : e.findPair(board.value),
);

watch(board, () => {
  hinted.value = [];
});

watchEffect(() => {
  const b = board.value,
    rem = b.cells.filter((v) => v > 0).length;
  note.value =
    rem && !avail.value
      ? `尚余 ${rem} 牌 · 当前无路可消，请点下方「重列余牌」`
      : `尚余 ${rem} 牌`;
});

function tap(i) {
  if (!board.value.cells[i]) return;
  hinted.value = [];
  if (selected.value === null) {
    selected.value = i;
  } else if (selected.value === i) {
    selected.value = null;
  } else {
    const next = e.eliminate(board.value, selected.value, i);
    if (next) move(next);
    else selected.value = i;
  }
}

function showTip() {
  if (avail.value) hinted.value = avail.value;
}

const linePts = computed(() => {
  const p = board.value.line;
  if (!p || p.length < 2) return "";
  return p.map(([r, c]) => `${(c + 1.5) * 10},${(r + 1.5) * 10}`).join(" ");
});
</script>
<template>
  <div class="hua-wrap">
    <div class="tray" :class="{ wide: board.cols >= 10 }">
      <svg
        v-if="linePts"
        class="link-svg"
        :viewBox="`0 0 ${(board.cols + 2) * 10} ${(board.rows + 2) * 10}`"
        aria-hidden="true"
      >
        <polyline
          :points="linePts"
          fill="none"
          stroke="#c94935"
          stroke-width="1.1"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      <div
        class="grid"
        :style="{ gridTemplateColumns: `repeat(${board.cols}, 1fr)` }"
      >
        <button
          v-for="(v, i) in board.cells"
          :key="i"
          :disabled="!v"
          :class="{
            empty: !v,
            chosen: selected === i,
            hinted: hinted.includes(i),
          }"
          :style="v ? { color: suitColors[Math.floor((v - 1) / 4)] } : {}"
          :aria-label="v ? '花牌' + e.motifs[v] : '已消'"
          @click="tap(i)"
        >
          {{ v ? e.motifs[v] : "" }}
        </button>
      </div>
    </div>
    <div class="actions">
      <button :disabled="!avail" @click="showTip">寻迹提示</button>
      <button :disabled="e.win(board)" @click="move(e.reshuffle(board))">
        重列余牌
      </button>
    </div>
  </div>
</template>
<style scoped>
.hua-wrap {
  width: min(94vw, 460px);
}
.tray {
  position: relative;
  padding: 18px;
  border-radius: 13px;
  background: linear-gradient(125deg, #7f4d26, #5c3619);
  box-shadow:
    inset 0 0 0 4px #4d2c13,
    0 6px 0 #3c210d,
    0 16px 24px #32170133;
}
.tray.wide {
  padding: 14px;
}
.link-svg {
  position: absolute;
  inset: 4px;
  width: calc(100% - 8px);
  height: calc(100% - 8px);
  pointer-events: none;
  z-index: 3;
}
.grid {
  position: relative;
  z-index: 2;
  display: grid;
  gap: 5px;
}
.tray.wide .grid {
  gap: 4px;
}
.grid button {
  aspect-ratio: 0.84;
  border-radius: 6px;
  background: linear-gradient(145deg, #fdf3de, #e6c68f);
  box-shadow:
    inset 1px 1px 2px #fff,
    inset -1px -2px 2px #6b421844,
    0 3px 4px #210f0466;
  display: grid;
  place-items: center;
  font: bold clamp(16px, 4.2vw, 24px) / 1 var(--brush);
}
.tray.wide .grid button {
  font-size: clamp(14px, 3.4vw, 19px);
}
.grid button.empty {
  visibility: hidden;
}
.grid button.hinted {
  outline: 3px solid #f0b429;
  outline-offset: 1px;
}
.actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 13px;
}
.actions button {
  padding: 5px 14px;
  border: 1px solid var(--line);
  background: var(--card);
  border-radius: 5px;
  font-size: 15px;
}
</style>
