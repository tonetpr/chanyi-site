<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { watchEffect } from "vue";
const { board, selected, move, note } = useBoard(e);
watchEffect(
  () =>
    (note.value =
      "剩余 " +
      e.count(board.value) +
      " 子" +
      (board.value.some((_, i) => e.targets(board.value, i).length) ||
      e.win(board.value)
        ? ""
        : " · 无路可跳，请撤销或重置")),
);
</script>
<template>
  <div class="stones peg">
    <button
      v-for="(v, i) in board"
      :aria-label="i + 1 + (v ? '玉' : '空')"
      :style="{ visibility: v === null ? 'hidden' : 'visible' }"
      :class="{
        white: v,
        hole: !v,
        chosen: selected === i,
        target: e.targets(board, selected).includes(i),
      }"
      @click="
        v
          ? (selected = selected === i ? null : i)
          : move(e.jump(board, selected, i))
      "
    ></button>
  </div>
</template>
