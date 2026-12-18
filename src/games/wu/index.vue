<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { watchEffect } from "vue";
const { board, move, note } = useBoard(e);
const stars = [48, 56, 112, 168, 176];
watchEffect(() => {
  note.value = board.value.result || "轮到黑棋落子";
});
function lineClass(i) {
  const r = Math.floor(i / 15),
    c = i % 15;
  return {
    top: r === 0,
    bottom: r === 14,
    left: c === 0,
    right: c === 14,
  };
}
</script>
<template>
  <div class="goban">
    <button
      v-for="(v, i) in board.cells"
      :key="i"
      :class="lineClass(i)"
      :aria-label="
        (i % 15) +
        1 +
        '列' +
        (Math.floor(i / 15) + 1) +
        '行' +
        ['空', '黑', '白'][v]
      "
      @click="move(e.turn(board, i))"
    >
      <b v-if="stars.includes(i) && !v" class="star" />
      <i
        :class="[
          ['', 'black', 'white'][v],
          { last: i === board.last, win: board.line?.includes(i) },
        ]"
      />
    </button>
  </div>
</template>
<style scoped>
.goban {
  display: grid;
  grid-template-columns: repeat(15, 1fr);
  width: min(92vw, 490px);
  aspect-ratio: 1;
  padding: 12px;
  background:
    repeating-linear-gradient(
      6deg,
      #ffffff0a 0px,
      #421d060c 3px,
      transparent 6px
    ),
    linear-gradient(112deg, #cf944e, #f2cc8f, #c68b44);
  border-radius: 12px;
  box-shadow:
    inset 0 0 0 4px #72401e,
    0 6px 0 #562f17,
    0 16px 24px #32170133;
}
button {
  aspect-ratio: 1;
  position: relative;
  display: grid;
  place-items: center;
}
button:before,
button:after {
  content: "";
  position: absolute;
  background: #6b4322;
  pointer-events: none;
}
button:before {
  height: 1px;
  left: 0;
  right: 0;
  top: 50%;
}
button:after {
  width: 1px;
  top: 0;
  bottom: 0;
  left: 50%;
}
button.left:before {
  left: 50%;
}
button.right:before {
  right: 50%;
}
button.top:after {
  top: 50%;
}
button.bottom:after {
  bottom: 50%;
}
.star {
  position: absolute;
  width: 22%;
  height: 22%;
  border-radius: 50%;
  background: #573419;
  z-index: 1;
}
i {
  position: absolute;
  inset: 7%;
  border-radius: 50%;
  z-index: 2;
}
.white,
.black {
  box-shadow: 1px 2px 4px #2a11048c;
}
.win {
  outline: 2.5px solid #ffd452;
  outline-offset: -1px;
}
.last:after {
  position: absolute;
  content: "";
  inset: 38%;
  border-radius: 50%;
  background: #b53424;
}
@media (hover: hover) {
  button:hover i:not(.white, .black) {
    background: #241d1845;
  }
}
</style>
