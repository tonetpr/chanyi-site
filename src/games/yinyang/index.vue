<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { computed, watchEffect } from "vue";
const { board, move, note } = useBoard(e);
const n = computed(() => Math.round(Math.sqrt(board.value.length)));
watchEffect(() => {
  const lit = board.value.filter(Boolean).length;
  note.value = `尚余 ${lit} 枚阳子`;
});
</script>
<template>
  <div
    class="stones"
    :style="{ gridTemplate: `repeat(${n}, 1fr) / repeat(${n}, 1fr)` }"
  >
    <button
      v-for="(v, i) in board"
      :key="i"
      :aria-label="i + 1 + (v ? '白' : '黑')"
      :class="v ? 'white' : 'black'"
      @click="move(e.flip(board, i))"
    ></button>
  </div>
</template>
