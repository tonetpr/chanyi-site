<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { computed } from "vue";
const { board, selected, move } = useBoard(e);
const targets = computed(() =>
  e
    .options(board.value, selected.value)
    .flatMap((o) => o.added.map((p) => ({ p, next: o.next }))),
);
let drag;
function down(ev, i) {
  ev.currentTarget.setPointerCapture(ev.pointerId);
  drag = { x: ev.clientX, y: ev.clientY, i };
}
function up(ev, i) {
  if (!drag || drag.i !== i) return;
  const x = ev.clientX - drag.x,
    y = ev.clientY - drag.y;
  drag = null;
  if (Math.hypot(x, y) < 10) return tap(i);
  const d = Math.abs(x) > Math.abs(y) ? Math.sign(x) : 4 * Math.sign(y);
  move(e.options(board.value, i).find((o) => o.d === d)?.next);
}
function tap(i) {
  const choices = e.options(board.value, i);
  if (choices.length === 1) move(choices[0].next);
  else selected.value = choices.length && selected.value !== i ? i : null;
}
const pos = (p, i = 10) => ({
  gridColumn: (p % 4) + 1 + " / span " + (i < 2 ? 2 : 1),
  gridRow: Math.floor(p / 4) + 1 + " / span " + (i < 6 && i !== 1 ? 2 : 1),
});
</script>
<template>
  <div class="slide">
    <button
      v-for="(p, i) in board"
      :key="i"
      :class="{ chosen: selected === i }"
      :style="pos(p, i)"
      @pointerdown="down($event, i)"
      @pointerup="up($event, i)"
      @pointercancel="drag = null"
      @click="$event.detail === 0 && tap(i)"
    >
      {{ e.names[i] }}</button
    ><button
      v-for="t in targets"
      class="target"
      aria-label="移到此处"
      :style="pos(t.p)"
      @click="move(t.next)"
    >
      ◇
    </button>
  </div>
</template>
