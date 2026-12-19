<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { computed, watchEffect } from "vue";
const { board, move, selected, note } = useBoard(e);
const targets = computed(() =>
  selected.value != null && !e.finished(board.value)
    ? e.legalTargets(board.value.cells, selected.value)
    : [],
);
watchEffect(() => {
  const b = board.value;
  note.value =
    b.result || (b.check ? "将军！请红方应将" : "红方行棋 · 点选红子破阵");
});
function tap(i) {
  if (e.finished(board.value)) return;
  const p = board.value.cells[i];
  if (selected.value != null && targets.value.includes(i)) {
    move(e.playMove(board.value, selected.value, i));
  } else if (e.isRed(p)) {
    selected.value = selected.value === i ? null : i;
  } else {
    selected.value = null;
  }
}
</script>
<template>
  <div class="xq-board">
    <svg class="xq-lines" viewBox="0 0 80 90" aria-hidden="true">
      <rect
        x="0"
        y="0"
        width="80"
        height="90"
        fill="none"
        stroke="#663c1b"
        stroke-width="0.7"
      />
      <line
        v-for="r in 8"
        :key="'h' + r"
        x1="0"
        :y1="r * 10"
        x2="80"
        :y2="r * 10"
        stroke="#663c1b"
        stroke-width="0.45"
      />
      <template v-for="c in 7" :key="'v' + c">
        <line
          :x1="c * 10"
          y1="0"
          :x2="c * 10"
          y2="40"
          stroke="#663c1b"
          stroke-width="0.45"
        />
        <line
          :x1="c * 10"
          y1="50"
          :x2="c * 10"
          y2="90"
          stroke="#663c1b"
          stroke-width="0.45"
        />
      </template>
      <line
        x1="30"
        y1="0"
        x2="50"
        y2="20"
        stroke="#663c1b"
        stroke-width="0.4"
      />
      <line
        x1="50"
        y1="0"
        x2="30"
        y2="20"
        stroke="#663c1b"
        stroke-width="0.4"
      />
      <line
        x1="30"
        y1="70"
        x2="50"
        y2="90"
        stroke="#663c1b"
        stroke-width="0.4"
      />
      <line
        x1="50"
        y1="70"
        x2="30"
        y2="90"
        stroke="#663c1b"
        stroke-width="0.4"
      />
      <text x="20" y="46.6" text-anchor="middle" fill="#6b401e" font-size="4.8">
        楚 河
      </text>
      <text x="60" y="46.6" text-anchor="middle" fill="#6b401e" font-size="4.8">
        汉 界
      </text>
    </svg>
    <div class="xq-grid">
      <button
        v-for="(p, i) in board.cells"
        :key="i"
        :aria-label="
          (i % 9) +
          1 +
          '列' +
          (Math.floor(i / 9) + 1) +
          '行' +
          (p ? (e.isRed(p) ? '红' : '黑') + e.labels[p] : '空')
        "
        @click="tap(i)"
      >
        <span
          v-if="p"
          class="piece"
          :class="{
            redp: e.isRed(p),
            blkp: !e.isRed(p),
            chosen: selected === i,
            last: board.last.includes(i),
            capture: targets.includes(i),
          }"
        >
          {{ e.labels[p] }}
        </span>
        <i v-else-if="targets.includes(i)" class="dot" />
        <i v-else-if="board.last[0] === i" class="from-dot" />
      </button>
    </div>
  </div>
</template>
<style scoped>
.xq-board {
  position: relative;
  width: min(92vw, 432px);
  aspect-ratio: 9 / 10;
  padding: 12px;
  background:
    repeating-linear-gradient(
      6deg,
      #ffffff0a 0px,
      #3f1c050d 3px,
      transparent 6px
    ),
    linear-gradient(115deg, #cf944f, #f0c98a, #c28641);
  border-radius: 13px;
  box-shadow:
    inset 0 0 0 4px #6b3c1a,
    0 6px 0 #512c12,
    0 16px 24px #32170133;
}
.xq-lines {
  position: absolute;
  left: calc(12px + (100% - 24px) / 18);
  top: calc(12px + (100% - 24px) / 20);
  width: calc((100% - 24px) * 8 / 9);
  height: calc((100% - 24px) * 9 / 10);
  pointer-events: none;
  font-family: var(--brush);
}
.xq-grid {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  display: grid;
  grid-template: repeat(10, 1fr) / repeat(9, 1fr);
}
.xq-grid button {
  position: relative;
  display: grid;
  place-items: center;
}
.piece {
  width: 86%;
  height: 86%;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 32% 25%, #fff5dc, #e5bf82 78%);
  box-shadow:
    inset 0 0 0 2px #8e5f2b,
    inset 1px 2px 3px #fff9,
    0 3px 5px #2d140480;
  font: bold clamp(15px, 4.3vw, 22px) / 1 var(--brush);
}
.piece.redp {
  color: #a4281b;
  box-shadow:
    inset 0 0 0 2px #a4281b,
    inset 1px 2px 3px #fff9,
    0 3px 5px #2d140480;
}
.piece.blkp {
  color: #23201c;
  box-shadow:
    inset 0 0 0 2px #363029,
    inset 1px 2px 3px #fff9,
    0 3px 5px #2d140480;
}
.piece.last {
  outline: 2px dashed #a8382b;
  outline-offset: 1px;
}
.piece.capture {
  outline: 3px solid #e6a825;
  outline-offset: 1px;
}
.dot {
  width: 28%;
  height: 28%;
  border-radius: 50%;
  background: #a8382bb8;
  box-shadow: 0 0 0 3px #a8382b2e;
}
.from-dot {
  width: 18%;
  height: 18%;
  border-radius: 50%;
  background: #6b3c1a66;
}
</style>
