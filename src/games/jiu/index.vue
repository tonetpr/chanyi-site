<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { ref, computed, watchEffect, onMounted, onUnmounted } from "vue";
const { board, move, selected, note } = useBoard(e);
const pencil = ref(false),
  hanzi = ref(false);
const cn = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
const bad = computed(() => e.conflicts(board.value));
const disp = (v) => (hanzi.value ? cn[v] : v);

watchEffect(() => {
  const b = board.value,
    empty = b.cells.filter((v) => !v).length;
  note.value = bad.value.size
    ? `发现 ${bad.value.size} 处行列或宫内重数`
    : `待填 ${empty} 格`;
});

function pick(i) {
  selected.value = selected.value === i ? null : i;
}
function inputNum(v) {
  if (selected.value == null) return;
  const i = selected.value,
    next = e.write(board.value, i, v, pencil.value);
  if (next) {
    move(next);
    selected.value = i;
  }
}
function related(i) {
  const s = selected.value;
  if (s == null) return false;
  const { n, bw, bh } = board.value,
    sr = Math.floor(s / n),
    sc = s % n,
    r = Math.floor(i / n),
    c = i % n;
  return (
    r === sr ||
    c === sc ||
    (Math.floor(r / bh) === Math.floor(sr / bh) &&
      Math.floor(c / bw) === Math.floor(sc / bw))
  );
}
function sameVal(i) {
  const s = selected.value;
  if (s == null) return false;
  const v = board.value.cells[s];
  return v > 0 && board.value.cells[i] === v;
}
function borderClass(i) {
  const { n, bw, bh } = board.value,
    r = Math.floor(i / n),
    c = i % n;
  return {
    bRight: (c + 1) % bw === 0 && c < n - 1,
    bBottom: (r + 1) % bh === 0 && r < n - 1,
  };
}
function onKey(ev) {
  if (ev.target.closest("select,input,textarea")) return;
  const b = board.value;
  if (ev.key >= "1" && ev.key <= String(b.n)) {
    ev.preventDefault();
    inputNum(Number(ev.key));
  } else if (ev.key === "Backspace" || ev.key === "Delete" || ev.key === "0") {
    if (selected.value != null) {
      ev.preventDefault();
      inputNum(0);
    }
  }
}
onMounted(() => window.addEventListener("keydown", onKey));
onUnmounted(() => window.removeEventListener("keydown", onKey));
</script>
<template>
  <div class="sudoku">
    <div class="tray" :style="{ '--n': board.n }">
      <button
        v-for="(v, i) in board.cells"
        :key="i"
        :class="[
          borderClass(i),
          {
            given: board.given[i],
            chosen: selected === i,
            peer: selected !== i && related(i),
            same: selected !== i && sameVal(i),
            conflict: bad.has(i),
          },
        ]"
        :aria-label="
          Math.floor(i / board.n) +
          1 +
          '行' +
          ((i % board.n) + 1) +
          '列' +
          (v ? disp(v) : '空')
        "
        @click="pick(i)"
      >
        <span v-if="v">{{ disp(v) }}</span>
        <div v-else-if="board.notes[i]" class="notes">
          <small v-for="k in board.n" :key="k">{{
            board.notes[i] & (1 << k) ? disp(k) : ""
          }}</small>
        </div>
      </button>
    </div>
    <div class="pad">
      <button
        v-for="k in board.n"
        :key="k"
        :disabled="selected === null || board.given[selected]"
        @click="inputNum(k)"
      >
        {{ disp(k) }}
      </button>
      <button
        :disabled="selected === null || board.given[selected]"
        @click="inputNum(0)"
      >
        擦除
      </button>
    </div>
    <div class="toggles">
      <button :aria-pressed="pencil" @click="pencil = !pencil">
        {{ pencil ? "小注 · 开" : "小注草稿" }}
      </button>
      <button :aria-pressed="hanzi" @click="hanzi = !hanzi">
        {{ hanzi ? "数字 1-9" : "汉字 一-九" }}
      </button>
    </div>
  </div>
</template>
<style scoped>
.sudoku {
  width: min(92vw, 430px);
}
.tray {
  display: grid;
  grid-template-columns: repeat(var(--n), 1fr);
  aspect-ratio: 1;
  padding: 10px;
  background: linear-gradient(115deg, #8e572c, #b77d48, #804c24);
  border-radius: 12px;
  box-shadow:
    inset 0 0 0 4px #643718,
    0 6px 0 #4d2911,
    0 16px 24px #32170133;
}
.tray button {
  aspect-ratio: 1;
  background: var(--card);
  border: 0.5px solid var(--line);
  display: grid;
  place-items: center;
  position: relative;
  font: bold clamp(16px, 4.4vw, 23px) / 1 var(--brush);
  color: var(--red);
}
.tray button.given {
  color: var(--ink);
  background: var(--paper);
}
.tray button.peer {
  background: #e9dec9;
}
:global(.night) .tray button.peer {
  background: #3d382f;
}
.tray button.same {
  background: #e2c89f;
}
:global(.night) .tray button.same {
  background: #574833;
}
.tray button.conflict {
  background: #f6cbc4 !important;
  color: #8b1a10 !important;
}
.tray button.bRight {
  border-right: 2.5px solid #6b3e1b;
}
.tray button.bBottom {
  border-bottom: 2.5px solid #6b3e1b;
}
.notes {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: 92%;
  height: 92%;
  place-items: center;
}
.notes small {
  font:
    9px/1 Georgia,
    serif;
  color: var(--gray);
}
.pad {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  margin: 14px 0 10px;
}
.pad button {
  min-width: 38px;
  height: 38px;
  padding: 0 9px;
  border-radius: 6px;
  background: linear-gradient(145deg, #f8e4bc, #dfba7b);
  color: #422209;
  font: bold 18px var(--brush);
  box-shadow:
    inset 1px 1px 2px #fff8,
    0 2px 0 #8f6336;
}
.toggles {
  display: flex;
  justify-content: center;
  gap: 10px;
}
.toggles button {
  padding: 5px 14px;
  border: 1px solid var(--line);
  background: var(--card);
  border-radius: 5px;
  font-size: 15px;
}
.toggles button[aria-pressed="true"] {
  color: var(--red);
  border-color: var(--red);
}
</style>
