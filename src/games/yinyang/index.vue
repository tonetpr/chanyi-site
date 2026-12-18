<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
const { board, move } = useBoard(e);
</script>
<template>
  <div class="stones">
    <button
      v-for="(v, i) in board"
      :aria-label="i + 1 + (v ? '白' : '黑')"
      :class="v ? 'white' : 'black'"
      @click="move(e.flip(board, i))"
    ></button>
  </div>
</template>
