<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { ref, computed, watchEffect } from "vue";
const { board, move, note } = useBoard(e);
const mode = ref(1);
const st = computed(() => e.inspect(board.value));

watchEffect(() => {
  const s = st.value;
  note.value = s.clash.size
    ? `有 ${s.clash.size} 盏宫灯互照相冲`
    : `尚余 ${s.unlit} 处暗廊待照`;
});
</script>
<template>
  <div class="deng-wrap">
    <div class="pavilion" :style="{ '--n': board.n }">
      <button
        v-for="(w, i) in board.walls"
        :key="i"
        :disabled="w !== -2"
        :class="{
          pillar: w !== -2,
          done: st.pillarState[i] === 'done',
          over: st.pillarState[i] === 'over',
          lit: w === -2 && st.lit[i],
          lamp: board.cells[i] === 1,
          clash: st.clash.has(i),
        }"
        :aria-label="
          Math.floor(i / board.n) +
          1 +
          '行' +
          ((i % board.n) + 1) +
          '列' +
          (w >= 0
            ? '柱' + w
            : w === -1
              ? '黑柱'
              : board.cells[i] === 1
                ? '宫灯'
                : st.lit[i]
                  ? '明廊'
                  : '暗廊')
        "
        @click="move(e.toggle(board, i, mode))"
        @contextmenu.prevent="move(e.toggle(board, i, 2))"
      >
        <b v-if="w >= 0">{{ w }}</b>
        <i v-else-if="board.cells[i] === 1" class="lantern" />
        <small v-else-if="board.cells[i] === 2">×</small>
      </button>
    </div>
    <div class="brushes">
      <button :aria-pressed="mode === 1" @click="mode = 1">
        <span class="lamp-ico" />置灯
      </button>
      <button :aria-pressed="mode === 2" @click="mode = 2">
        <span class="x-ico">×</span>留暗
      </button>
    </div>
  </div>
</template>
<style scoped>
.deng-wrap {
  width: min(92vw, 430px);
}
.pavilion {
  display: grid;
  grid-template-columns: repeat(var(--n), 1fr);
  aspect-ratio: 1;
  padding: 11px;
  gap: 2px;
  background: linear-gradient(125deg, #6e4423, #4c2d15);
  border-radius: 13px;
  box-shadow:
    inset 0 0 0 4px #452710,
    0 6px 0 #351d0b,
    0 16px 24px #32170133;
}
.pavilion button {
  aspect-ratio: 1;
  border-radius: 3px;
  background: #d9ccb4;
  display: grid;
  place-items: center;
  position: relative;
  transition: background 0.14s;
}
.pavilion button.lit {
  background: #f9e6a7;
  box-shadow: inset 0 0 6px #e5a92a44;
}
.pavilion button.pillar {
  background: linear-gradient(140deg, #3a342d, #201c18);
  box-shadow: inset 1px 1px 2px #ffffff1c;
  opacity: 1;
  cursor: default;
}
.pavilion button.pillar b {
  color: #f4ead6;
  font:
    bold clamp(13px, 3.4vw, 19px) / 1 Georgia,
    serif;
}
.pavilion button.pillar.done b {
  color: #e8b349;
}
.pavilion button.pillar.over b {
  color: #ff6b57;
}
.lantern {
  width: 64%;
  height: 64%;
  border-radius: 42% 42% 46% 46%;
  background: radial-gradient(circle at 45% 40%, #fff9d6, #eb8c28 65%, #b83d1c);
  box-shadow:
    0 0 10px #f3a629cc,
    inset 0 -2px 3px #6b1a0988;
}
.pavilion button.clash {
  background: #f6b6aa !important;
}
.pavilion button.clash .lantern {
  outline: 2.5px solid #a81c10;
}
small {
  color: #7c5c38;
  font-size: clamp(13px, 3.2vw, 18px);
  font-weight: bold;
}
.brushes {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 14px;
}
.brushes button {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 16px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 6px;
}
.brushes button[aria-pressed="true"] {
  border-color: var(--red);
  color: var(--red);
  font-weight: bold;
}
.lamp-ico {
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: radial-gradient(circle, #fff3b0, #d96b1f);
}
.x-ico {
  color: var(--red);
  font-weight: bold;
}
</style>
