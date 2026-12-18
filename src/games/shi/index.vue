<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import Directions from "../../components/Directions.vue";
import { watchEffect } from "vue";
const { board, move, note } = useBoard(e);
watchEffect(() => {
  const b = board.value,
    seated = b.rocks.filter((i) => b.map[i] === ".").length;
  note.value = `已归位 ${seated} / ${b.rocks.length} 石`;
});
</script>
<template>
  <Directions @go="(x, y) => move(e.push(board, x + y * board.w))">
    <div
      class="sand"
      :style="{ gridTemplateColumns: 'repeat(' + board.w + ', 1fr)' }"
    >
      <button
        v-for="(c, i) in board.map"
        :key="i"
        :class="{
          wall: c === '#',
          goal: c === '.',
          rock: board.rocks.includes(i),
        }"
        :aria-label="
          i === board.man
            ? '行者'
            : board.rocks.includes(i)
              ? c === '.'
                ? '归位景石'
                : '景石'
              : c === '.'
                ? '朱圈'
                : c === '#'
                  ? '苔石'
                  : '砂庭'
        "
        @click="move(e.stepToward(board, i))"
      >
        <span v-if="i === board.man">僧</span>
      </button>
    </div>
  </Directions>
</template>
<style scoped>
.sand {
  display: grid;
  width: min(88vw, 400px);
  padding: 9px;
  gap: 2px;
  background: repeating-radial-gradient(
    ellipse at 32% 58%,
    #ecdec3 0,
    #faf1e0 3px,
    #dfd0b2 6px
  );
  border-radius: 12px;
  box-shadow:
    inset 0 0 0 5px #72401e,
    0 6px 0 #562f17,
    0 16px 24px #32170133;
}
button {
  aspect-ratio: 1;
  position: relative;
  display: grid;
  place-items: center;
}
.wall {
  background: linear-gradient(140deg, #7c8753, #3f4a2c);
  box-shadow:
    inset 1px 1px 3px #fff4,
    inset -1px -2px 3px #1f1a0d99,
    0 2px 3px #3a2e1c55;
  border-radius: 16%;
}
.goal:before,
.rock:after,
span {
  content: "";
  position: absolute;
  inset: 18%;
  border-radius: 50%;
  border: 2px dashed #a8382b;
}
.rock:after {
  inset: 11%;
  border: 0;
  border-radius: 44% 56% 50% 38%;
  background: radial-gradient(circle at 34% 24%, #b5b2a6, #595754 56%, #262625);
  box-shadow: 0 3px 5px #382e1dba;
}
.goal.rock:after {
  outline: 3px solid #b53826;
  outline-offset: 1px;
}
span {
  inset: 14%;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 35% 28%, #c94c3c, #8e271b);
  color: #fff8ea;
  border: 0;
  box-shadow: 0 3px 5px #38190e88;
  font: bold clamp(14px, 3.8vw, 20px) var(--brush);
}
</style>
