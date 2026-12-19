<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import Directions from "../../components/Directions.vue";
import { watchEffect } from "vue";
const { board, move, note } = useBoard(e);
watchEffect(() => {
  const b = board.value,
    total = b.n * b.n - 1,
    ok = b.cells.filter((v, i) => v > 0 && v === i + 1).length;
  note.value = `已归正位 ${ok} / ${total} 牌`;
});
</script>
<template>
  <Directions @go="(x, y) => move(e.slideDir(board, x, y))">
    <div
      class="luo"
      :style="{ gridTemplateColumns: `repeat(${board.n}, 1fr)` }"
    >
      <button
        v-for="(v, i) in board.cells"
        :key="i"
        :disabled="!v"
        :class="{
          hole: !v,
          seated: v > 0 && v === i + 1,
          compact: board.n === 5,
        }"
        :aria-label="v ? '木牌' + e.labelOf(v, board.mode)[0] : '空位'"
        @click="move(e.tapTile(board, i))"
      >
        <template v-if="v">
          <span>{{ e.labelOf(v, board.mode)[0] }}</span>
          <small v-if="e.labelOf(v, board.mode)[1]">{{
            e.labelOf(v, board.mode)[1]
          }}</small>
        </template>
      </button>
    </div>
  </Directions>
</template>
<style scoped>
.luo {
  display: grid;
  width: min(88vw, 396px);
  aspect-ratio: 1;
  padding: 11px;
  gap: 6px;
  background:
    repeating-linear-gradient(
      4deg,
      #ffffff08 0px,
      #3214050c 3px,
      transparent 5px
    ),
    linear-gradient(112deg, #8a5329, #b47944, #7d4922);
  border-radius: 13px;
  box-shadow:
    inset 0 0 0 4px #633617,
    0 6px 0 #4c2810,
    0 16px 24px #32170133;
}
button {
  aspect-ratio: 1;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background:
    repeating-linear-gradient(
      92deg,
      #ffffff0a 0,
      #7226000c 2px,
      transparent 5px
    ),
    linear-gradient(125deg, #fce2ae, #d4944e);
  box-shadow:
    inset 1px 2px 3px #fff9,
    inset -2px -3px 3px #58210466,
    0 3px 4px #240e0366;
  color: #462308;
}
button.seated {
  background: linear-gradient(125deg, #ffe9bb, #dfa155);
  color: #9b2d1f;
}
button.hole {
  background: #3d210d40;
  box-shadow: inset 0 2px 5px #22100466;
  opacity: 1;
}
span {
  font: bold clamp(22px, 6vw, 33px) / 1.05 var(--brush);
}
button.compact span {
  font-size: clamp(18px, 4.8vw, 25px);
}
small {
  font:
    11px/1 Georgia,
    serif;
  opacity: 0.72;
  margin-top: 2px;
}
</style>
