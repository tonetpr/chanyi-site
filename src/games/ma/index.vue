<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { ref, computed, watchEffect } from "vue";
const { board, move, note } = useBoard(e);
const showGuide = ref(false);
const legals = computed(() => e.moves(board.value));
watchEffect(() => {
  const b = board.value;
  note.value =
    !e.win(b) && !legals.value.length
      ? `已踏 ${b.step} / ${b.total} 格 · 马步受困，请撤销回退`
      : `已踏 ${b.step} / ${b.total} 格`;
});
const trailPoints = computed(() => {
  const n = board.value.n;
  return board.value.path
    .map((i) => `${((i % n) + 0.5) * 10},${(Math.floor(i / n) + 0.5) * 10}`)
    .join(" ");
});
</script>
<template>
  <div class="ma-wrap">
    <div class="board" :style="{ '--n': board.n }">
      <svg
        class="trail"
        :viewBox="'0 0 ' + board.n * 10 + ' ' + board.n * 10"
        aria-hidden="true"
      >
        <polyline
          v-if="board.path.length > 1"
          :points="trailPoints"
          fill="none"
          stroke="#a8382b66"
          stroke-width="0.9"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      <button
        v-for="(v, i) in board.cells"
        :key="i"
        :disabled="v === -1"
        :class="{
          dark: (Math.floor(i / board.n) + (i % board.n)) % 2 === 1,
          rock: v === -1,
          legal: legals.includes(i),
        }"
        :aria-label="
          (i % board.n) +
          1 +
          '列' +
          (Math.floor(i / board.n) + 1) +
          '行' +
          (v === -1
            ? '障碍'
            : i === board.pos
              ? '当前马位'
              : v > 0
                ? '第' + v + '步'
                : legals.includes(i)
                  ? '可跃'
                  : '空')
        "
        @click="move(e.leap(board, i))"
      >
        <span v-if="i === board.pos" class="knight">馬</span>
        <small v-else-if="v > 0" class="seal">{{ v }}</small>
        <b v-else-if="legals.includes(i)" class="spot">
          {{ showGuide ? e.degree(board, i) : "" }}
        </b>
      </button>
    </div>
    <div class="bar">
      <button :aria-pressed="showGuide" @click="showGuide = !showGuide">
        {{ showGuide ? "隐去出路数" : "显示出路数" }}
      </button>
    </div>
  </div>
</template>
<style scoped>
.ma-wrap {
  width: min(90vw, 416px);
}
.board {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--n), 1fr);
  aspect-ratio: 1;
  padding: 11px;
  background:
    repeating-linear-gradient(
      5deg,
      #ffffff08 0px,
      #3214050c 3px,
      transparent 6px
    ),
    linear-gradient(115deg, #9b6334, #ca9257, #8b5529);
  border-radius: 13px;
  box-shadow:
    inset 0 0 0 4px #683b1a,
    0 6px 0 #4f2b12,
    0 16px 24px #32170133;
}
.trail {
  position: absolute;
  inset: 11px;
  width: calc(100% - 22px);
  height: calc(100% - 22px);
  pointer-events: none;
  z-index: 1;
}
.board button {
  aspect-ratio: 1;
  position: relative;
  display: grid;
  place-items: center;
  background: #edd0a3;
  border: 1px solid #7d4e2755;
  z-index: 2;
}
.board button.dark {
  background: #d7af76;
}
.board button.rock {
  background: radial-gradient(circle at 35% 28%, #777e56, #3d442b);
  box-shadow: inset 1px 1px 2px #fff4;
  opacity: 1;
}
.board button.legal {
  cursor: pointer;
}
.board button.legal:hover {
  background: #f5dfaf;
}
.knight {
  width: 82%;
  height: 82%;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 26%, #d4553b, #8b2015 75%);
  border: 2px solid #f4cd7c;
  box-shadow: 0 3px 6px #2d100488;
  color: #ffecba;
  display: grid;
  place-items: center;
  font: bold clamp(16px, 4.5vw, 24px) var(--brush);
}
.seal {
  min-width: 54%;
  padding: 1px 3px;
  border: 1.5px solid #a8382b88;
  border-radius: 4px;
  color: #8f291d;
  background: #fbf2dfcc;
  font:
    bold clamp(10px, 2.5vw, 13px) / 1.2 Georgia,
    serif;
}
.spot {
  width: 42%;
  height: 42%;
  border-radius: 50%;
  background: #c88728cc;
  color: #fff9eb;
  display: grid;
  place-items: center;
  font:
    bold 12px/1 Georgia,
    serif;
  box-shadow: 0 0 0 3px #c8872833;
}
.bar {
  margin-top: 13px;
}
.bar button {
  padding: 5px 14px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 5px;
  font-size: 15px;
}
.bar button[aria-pressed="true"] {
  color: var(--red);
  border-color: var(--red);
}
</style>
