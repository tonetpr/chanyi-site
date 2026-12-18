<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { watchEffect } from "vue";
const { board, move, selected, note, level } = useBoard(e);
watchEffect(
  () => (note.value = "理论最少 " + (2 ** (level.value + 3) - 1) + " 步"),
);
function tap(i) {
  if (selected.value === null) {
    if (board.value[i].length) selected.value = i;
  } else {
    move(e.shift(board.value, selected.value, i));
    selected.value = null;
  }
}
</script>
<template>
  <div class="tower">
    <button
      v-for="(p, i) in board"
      :aria-label="'柱' + (i + 1) + '，' + p.join(' ')"
      :class="{ chosen: selected === i }"
      @click="tap(i)"
    >
      <i
        v-for="n in p"
        :style="{
          width: 28 + n * 9 + '%',
          filter:
            'hue-rotate(' +
            -n * 3 +
            'deg) brightness(' +
            (1.3 - n * 0.07) +
            ')',
        }"
      ></i>
    </button>
  </div>
</template>
