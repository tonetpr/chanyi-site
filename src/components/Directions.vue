<script setup>
import { onMounted, onUnmounted } from "vue";
const emit = defineEmits(["go"]);
const dirs = [
  ["←", -1, 0, "左移"],
  ["↑", 0, -1, "上移"],
  ["↓", 0, 1, "下移"],
  ["→", 1, 0, "右移"],
];
function key(e) {
  const d =
    dirs[["ArrowLeft", "ArrowUp", "ArrowDown", "ArrowRight"].indexOf(e.key)];
  if (
    !d ||
    e.target.closest("select,input,textarea") ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey
  )
    return;
  e.preventDefault();
  emit("go", d[1], d[2]);
}
let origin,
  swiped = false;
function down(e) {
  origin = [e.clientX, e.clientY];
  swiped = false;
}
function up(e) {
  if (!origin) return;
  const x = e.clientX - origin[0],
    y = e.clientY - origin[1];
  origin = null;
  if (Math.max(Math.abs(x), Math.abs(y)) < 18) return;
  swiped = true;
  if (Math.abs(x) > Math.abs(y)) emit("go", Math.sign(x), 0);
  else emit("go", 0, Math.sign(y));
}
function captureClick(e) {
  if (swiped) {
    e.stopPropagation();
    e.preventDefault();
    swiped = false;
  }
}
onMounted(() => {
  window.addEventListener("keydown", key);
  window.addEventListener("pointerup", up);
});
onUnmounted(() => {
  window.removeEventListener("keydown", key);
  window.removeEventListener("pointerup", up);
});
</script>
<template>
  <div
    @pointerdown="down"
    @pointercancel="origin = null"
    @click.capture="captureClick"
  >
    <slot />
  </div>
  <div class="arrows">
    <button
      v-for="[s, x, y, label] in dirs"
      :aria-label="label"
      @click="$emit('go', x, y)"
    >
      {{ s }}
    </button>
  </div>
</template>
<style scoped>
.arrows {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 16px;
}
.arrows button {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 6px;
  font: 20px serif;
  width: 52px;
  height: 40px;
  box-shadow: 0 2px 0 var(--line);
}
.arrows button:active {
  transform: translateY(1px);
}
</style>
