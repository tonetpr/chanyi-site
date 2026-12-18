<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { ref, computed, watchEffect, onMounted, onUnmounted } from "vue";
const { board, move, note } = useBoard(e);
const mode = ref(1),
  draft = ref(null);
const activeCells = computed(() => draft.value || board.value.cells);
const lines = computed(() => e.clues(activeCells.value, board.value.n));
watchEffect(() => {
  const b = board.value,
    cur = e.clues(b.cells, b.n),
    matched = b.goal.filter((g, i) => g === cur[i]).length;
  note.value = `已合 ${matched} / ${b.n * 2} 行列`;
});
let stroke = null,
  skipClick = false;
function begin(ev, i) {
  if (ev.button === 2) return;
  const brush = mode.value,
    target = board.value.cells[i] === brush ? 0 : brush,
    next = board.value.cells.slice();
  next[i] = target;
  stroke = { target };
  draft.value = next;
}
function enter(i) {
  if (!stroke || !draft.value) return;
  if (draft.value[i] !== stroke.target) {
    const next = draft.value.slice();
    next[i] = stroke.target;
    draft.value = next;
  }
}
function finish() {
  if (!stroke || !draft.value) return;
  const nextCells = draft.value;
  stroke = null;
  draft.value = null;
  if (nextCells.some((v, k) => v !== board.value.cells[k])) {
    skipClick = true;
    setTimeout(() => (skipClick = false), 50);
    move({ ...board.value, cells: nextCells });
  }
}
function tap(i) {
  if (skipClick) {
    skipClick = false;
    return;
  }
  move(e.ink(board.value, i, mode.value));
}
function markBlank(i) {
  move(e.ink(board.value, i, 2));
}
onMounted(() => window.addEventListener("pointerup", finish));
onUnmounted(() => window.removeEventListener("pointerup", finish));
</script>
<template>
  <div class="shu-wrap">
    <div class="scroll">
      <div class="weave" :style="{ '--n': board.n }">
        <i class="corner"></i>
        <b
          v-for="(s, i) in board.goal.slice(board.n)"
          :key="'c' + i"
          class="col-clue"
          :class="{ done: s === lines[i + board.n] }"
          >{{ s.split(" ").join("\n") }}</b
        >
        <template v-for="r in board.n" :key="'r' + r">
          <b
            class="row-clue"
            :class="{ done: lines[r - 1] === board.goal[r - 1] }"
            >{{ board.goal[r - 1] }}</b
          >
          <button
            v-for="(v, c) in activeCells.slice((r - 1) * board.n, r * board.n)"
            :key="r + '-' + c"
            :aria-label="r + '行' + (c + 1) + '列' + ['空', '墨', '留白'][v]"
            :class="{ ink: v === 1, blank: v === 2 }"
            @pointerdown="begin($event, (r - 1) * board.n + c)"
            @pointerenter="enter((r - 1) * board.n + c)"
            @click="tap((r - 1) * board.n + c)"
            @contextmenu.prevent="markBlank((r - 1) * board.n + c)"
          >
            {{ v === 2 ? "×" : "" }}
          </button>
        </template>
      </div>
    </div>
    <div class="brushes">
      <button :aria-pressed="mode === 1" @click="mode = 1">
        <i class="dot-ink"></i>落墨
      </button>
      <button :aria-pressed="mode === 2" @click="mode = 2">
        <i class="dot-blank">×</i>留白
      </button>
    </div>
  </div>
</template>
<style scoped>
.shu-wrap {
  width: min(92vw, 440px);
}
.scroll {
  background: var(--card);
  border: 3px solid #8c6239;
  box-shadow:
    inset 0 0 0 3px var(--line),
    0 6px 0 #5c3a1e,
    0 14px 22px #32170126;
  border-radius: 12px;
  padding: 12px 14px 14px 10px;
}
.weave {
  display: grid;
  grid-template-columns: 3.6em repeat(var(--n), 1fr);
  align-items: stretch;
  gap: 2px;
  font:
    clamp(13px, 2.9vw, 16px) / 1.2 Georgia,
    serif;
}
b {
  display: grid;
  place-items: center;
  white-space: pre-wrap;
  color: var(--ink);
  font-weight: 600;
}
.col-clue {
  align-items: end;
  padding-bottom: 5px;
}
.row-clue {
  justify-items: end;
  padding-right: 7px;
  letter-spacing: 0.04em;
}
.done {
  color: var(--red);
  opacity: 0.55;
}
.weave button {
  aspect-ratio: 1;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 2px;
  font-size: clamp(14px, 3.5vw, 19px);
  line-height: 1;
  color: var(--red);
  display: grid;
  place-items: center;
}
.weave button.ink {
  background: radial-gradient(circle at 35% 30%, #45403a, #1d1b18 75%);
  border-color: #2c2925;
  box-shadow: inset 0 1px 2px #ffffff22;
}
:global(.night) .weave button.ink {
  background: radial-gradient(circle at 35% 30%, #f7f1e3, #cfc3ad 80%);
  border-color: #e6dcc8;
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
.dot-ink {
  width: 13px;
  height: 13px;
  border-radius: 2px;
  background: var(--ink);
}
.dot-blank {
  font-style: normal;
  font-weight: bold;
  color: var(--red);
  line-height: 1;
}
</style>
