<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { computed, watchEffect } from "vue";
const { board, move, selected, note } = useBoard(e);
const count = computed(() => e.totalDisks(board.value));
watchEffect(() => {
  note.value = "距彼岸最少还需 " + e.minSteps(board.value) + " 步";
});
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
      :key="i"
      :aria-label="'柱' + (i + 1) + '，' + p.join(' ')"
      :class="{ chosen: selected === i }"
      @click="tap(i)"
    >
      <i
        v-for="n in p"
        :key="n"
        :style="{
          width: 24 + (n / count) * 70 + '%',
          height: Math.min(11, 82 / count) + '%',
          filter:
            'hue-rotate(' +
            -n * 3 +
            'deg) brightness(' +
            (1.3 - n * 0.05) +
            ')',
        }"
      ></i>
    </button>
  </div>
</template>
