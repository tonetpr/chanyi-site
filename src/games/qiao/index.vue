<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { ref, computed, watch, onMounted, onUnmounted } from "vue";
const { board, move, selected, note } = useBoard(e);
const colors = [
    "#a83c28",
    "#3d6b66",
    "#c99235",
    "#865834",
    "#6f7a4d",
    "#3e5c76",
    "#c66b3d",
  ],
  angles = ref([1, 2, 3, 4, 5, 6, 7]),
  guides = ref(false),
  svgEl = ref(null),
  dragging = ref(null),
  dragAt = ref(null);
let suppressTrayClick = false;
let dragMoved = false;
const pts = (p) => p.map((a) => a.join(",")).join(" ");
const viewBox = computed(() => e.bounds(board.value.slots));
const dragShape = computed(() =>
  dragging.value == null
    ? []
    : e.normalize(e.rotate(e.pieces[dragging.value], angles.value[dragging.value])),
);
const dragTransform = computed(() => {
  if (!dragAt.value || !dragShape.value.length) return "";
  const cx = dragShape.value.reduce((s, p) => s + p[0], 0) / dragShape.value.length;
  const cy = dragShape.value.reduce((s, p) => s + p[1], 0) / dragShape.value.length;
  return `translate(${dragAt.value[0] - cx} ${dragAt.value[1] - cy})`;
});
function pickNext(placed) {
  const idx = e.pieces.findIndex((_, i) => !placed.includes(i));
  selected.value = idx >= 0 ? idx : null;
}
pickNext(board.value.placed);
watch(board, (b) => {
  if (selected.value === null || b.placed.includes(selected.value))
    pickNext(b.placed);
  const done = b.placed.filter((v) => v >= 0).length;
  note.value = done ? `已归位 ${done} / 7 片` : "";
});
onMounted(() => {
  window.addEventListener("pointerup", finishDrag);
  window.addEventListener("pointercancel", cancelDrag);
});
onUnmounted(() => {
  window.removeEventListener("pointerup", finishDrag);
  window.removeEventListener("pointercancel", cancelDrag);
});
function choose(i) {
  if (suppressTrayClick) return;
  if (selected.value === i) angles.value[i] = (angles.value[i] + 1) % 8;
  else selected.value = i;
}
function beginDrag(i) {
  if (board.value.placed.includes(i)) return;
  dragging.value = i;
  dragAt.value = null;
  dragMoved = false;
  suppressTrayClick = true;
}
function trackDrag(ev) {
  if (dragging.value !== null) {
    dragAt.value = toSvgPoint(ev);
    dragMoved = true;
  }
}
function finishDrag(ev) {
  if (dragging.value === null) return;
  const idx = dragging.value;
  const rect = svgEl.value?.getBoundingClientRect();
  if (rect && ev.clientX >= rect.left && ev.clientX <= rect.right && ev.clientY >= rect.top && ev.clientY <= rect.bottom) {
    const next = e.place(board.value, idx, angles.value[idx], -1, toSvgPoint(ev));
    if (next) move(next);
    else { selected.value = idx; note.value = "木片需贴合剪影，可在拼板上微调或旋转"; }
  }
  dragging.value = null;
  dragAt.value = null;
  suppressTrayClick = dragMoved;
  if (dragMoved) setTimeout(() => { suppressTrayClick = false; }, 0);
  dragMoved = false;
}
function cancelDrag() {
  dragging.value = null;
  dragAt.value = null;
  suppressTrayClick = false;
  dragMoved = false;
}
function turn(delta) {
  if (selected.value === null) return;
  angles.value[selected.value] = (angles.value[selected.value] + delta + 8) % 8;
}
function toSvgPoint(ev) {
  const svg = svgEl.value;
  if (!svg || !ev || ev.clientX == null) return null;
  const rect = svg.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  const [vx, vy, vw, vh] = viewBox.value.split(" ").map(Number);
  return [
    vx + ((ev.clientX - rect.left) / rect.width) * vw,
    vy + ((ev.clientY - rect.top) / rect.height) * vh,
  ];
}
function put(j, ev) {
  if (board.value.placed[j] !== -1 && !ev) return;
  if (selected.value == null) {
    note.value = "请先点选下方一片木板";
    return;
  }
  const next = e.place(
    board.value,
    selected.value,
    angles.value[selected.value],
    j,
    toSvgPoint(ev),
  );
  if (next) move(next);
  else note.value = "朝向或落位未合，可再旋转 45° 试试";
}
function trayBox(p) {
  const xs = p.map((a) => a[0]),
    ys = p.map((a) => a[1]),
    w = Math.max(...xs),
    h = Math.max(...ys);
  return `${(w - 4.4) / 2} ${(h - 4.4) / 2} 4.4 4.4`;
}
</script>
<template>
  <div class="puzzle">
    <div class="frame">
      <svg ref="svgEl" class="picture" :viewBox="viewBox" @pointermove="trackDrag">
        <polygon
          v-for="(p, j) in board.slots"
          :key="'s' + j"
          :points="pts(p)"
          :fill="
            board.placed[j] >= 0 ? colors[board.placed[j]] : 'var(--shadow)'
          "
          :stroke="
            board.placed[j] >= 0
              ? '#2b180a55'
              : guides
                ? 'var(--card)'
                : 'var(--shadow)'
          "
          :stroke-width="board.placed[j] >= 0 ? 0.045 : guides ? 0.04 : 0.02"
          stroke-linejoin="round"
          role="button"
          tabindex="0"
          :aria-label="
            '图位' + (j + 1) + (board.placed[j] >= 0 ? '已置' : '空')
          "
          @click="put(j, $event)"
          @keydown.enter="put(j)"
          @keydown.space.prevent="put(j)"
        />
        <polygon
          v-if="dragAt && dragShape.length"
          class="drag-ghost"
          :points="pts(dragShape)"
          :transform="dragTransform"
          :fill="colors[dragging]"
          stroke="#2b180a66"
          stroke-width=".05"
          stroke-linejoin="round"
        />
      </svg>
    </div>
    <div class="tray">
      <button
        v-for="(p, i) in e.pieces"
        :key="i"
        :disabled="board.placed.includes(i)"
        :aria-label="'木片' + (i + 1)"
        :aria-pressed="selected === i"
        @pointerdown.prevent="beginDrag(i)"
        @click="choose(i)"
      >
        <svg :viewBox="trayBox(e.normalize(e.rotate(p, angles[i])))">
          <polygon
            :points="pts(e.normalize(e.rotate(p, angles[i])))"
            :fill="colors[i]"
            stroke="#2b180a44"
            stroke-width=".08"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>
    <div class="controls">
      <button :disabled="selected === null" @click="turn(-1)">
        ↺ 左转 45°
      </button>
      <button :disabled="selected === null" @click="turn(1)">↻ 右转 45°</button>
      <button :aria-pressed="guides" @click="guides = !guides">
        {{ guides ? "隐去暗线" : "参考暗线" }}
      </button>
      <span class="drag-help">拖动木片到剪影，或点选后点剪影</span>
    </div>
  </div>
</template>
<style scoped>
.puzzle {
  width: min(92vw, 430px);
}
.frame {
  --shadow: #cbbda6;
  background: var(--card);
  border: 3px solid #8c6239;
  box-shadow:
    inset 0 0 0 4px var(--line),
    0 6px 0 #5c3a1e,
    0 14px 22px #32170126;
  border-radius: 12px;
  padding: 14px;
}
:global(.night) .frame {
  --shadow: #4a4339;
}
.picture {
  width: min(72vw, 310px);
  height: auto;
  display: block;
  margin: auto;
}
.picture { touch-action: none; }
.drag-ghost { pointer-events: none; opacity: .72; stroke-dasharray: .12 .07; filter: drop-shadow(0 .04px .08px #26150788); }
polygon {
  cursor: pointer;
  outline: none;
  transition: fill 0.15s;
}
.tray {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 5px;
  margin: 14px 0 12px;
}
.tray button {
  aspect-ratio: 1;
  border: 1px solid var(--line);
  background: var(--card);
  border-radius: 6px;
  padding: 4px;
  touch-action: none;
  cursor: grab;
  display: grid;
  place-items: center;
}
.tray button:active { cursor: grabbing; }
.tray button[aria-pressed="true"] {
  outline: 2px solid var(--red);
  background: var(--paper);
}
.tray svg {
  width: 100%;
  height: 100%;
}
.tray button:disabled {
  opacity: 0.18;
}
.controls {
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
}
.controls button {
  color: var(--ink);
  background: var(--card);
  padding: 5px 13px;
  border: 1px solid var(--line);
  border-radius: 5px;
  font-size: 15px;
}
.controls button[aria-pressed="true"] {
  color: var(--red);
  border-color: var(--red);
}
</style>
