<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { ref, watch, watchEffect } from "vue";
const { board, move, selected, note } = useBoard(e);
const op = ref(null),
  tip = ref("");
const ops = [
  ["+", "＋"],
  ["-", "－"],
  ["×", "×"],
  ["÷", "÷"],
];
watch(board, () => {
  selected.value = null;
  op.value = null;
  tip.value = "";
});
watchEffect(() => {
  const b = board.value,
    goal = b.target || 24;
  if (e.finished(b) && !e.win(b)) {
    const [n, d] = b.cards[0].val;
    note.value = `得数 ${d === 1 ? n : n + "/" + d}（未合 ${goal}，请撤销或重置）`;
  } else {
    note.value = tip.value || `目标 ${goal} · 余 ${b.cards.length} 牌`;
  }
});
function tapCard(i) {
  if (e.finished(board.value)) return;
  if (selected.value === null || op.value === null) {
    selected.value = selected.value === i ? null : i;
  } else if (selected.value === i) {
    selected.value = null;
    op.value = null;
  } else {
    const next = e.combine(board.value, selected.value, op.value, i);
    if (next) move(next);
    else note.value = "除数不可为零";
  }
}
function tapOp(symbol) {
  if (selected.value === null) {
    note.value = "请先点选一张木牌";
    return;
  }
  op.value = op.value === symbol ? null : symbol;
}
function showHint() {
  const ans = e.solve24(board.value.nums, board.value.target || 24);
  tip.value = ans ? "参考解法 · " + ans.slice(1, -1) : "";
}
</script>
<template>
  <div class="suan">
    <div class="box">
      <div
        class="cards"
        :class="{
          wide: board.cards.length >= 5,
          one: board.cards.length === 1,
        }"
      >
        <button
          v-for="(c, i) in board.cards"
          :key="i"
          class="plaque"
          :class="{ chosen: selected === i, merged: !c.raw }"
          @click="tapCard(i)"
        >
          <span>{{ e.formatCard(c)[0] }}</span>
          <small>{{ e.formatCard(c)[1] }}</small>
        </button>
      </div>
      <div class="ops">
        <button
          v-for="[raw, disp] in ops"
          :key="raw"
          :aria-label="'运算' + disp"
          :aria-pressed="op === raw"
          @click="tapOp(raw)"
        >
          {{ disp }}
        </button>
      </div>
    </div>
    <div class="extra">
      <button @click="showHint">锦囊解法</button>
    </div>
  </div>
</template>
<style scoped>
.suan {
  width: min(90vw, 416px);
}
.box {
  padding: 18px;
  border-radius: 13px;
  background:
    repeating-linear-gradient(
      4deg,
      #ffffff08 0px,
      #3214050c 3px,
      transparent 6px
    ),
    linear-gradient(125deg, #8b552c, #6e3f1c);
  box-shadow:
    inset 0 0 0 4px #5a3215,
    0 6px 0 #46260f,
    0 16px 24px #32170133;
}
.cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  min-height: 230px;
}
.cards.wide {
  grid-template-columns: repeat(3, 1fr);
}
.cards.one {
  grid-template-columns: 1fr;
}
.plaque {
  border-radius: 12px;
  padding: 12px 6px;
  background: linear-gradient(135deg, #fbe5b9, #dfa965);
  box-shadow:
    inset 1px 2px 3px #fff9,
    inset -2px -3px 4px #58280866,
    0 4px 7px #26100466;
  color: #3f1f08;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
.plaque.merged {
  background: linear-gradient(135deg, #f3d08b, #cf8c42);
}
.plaque span {
  font: bold clamp(30px, 8vw, 44px) / 1.05 var(--brush);
}
.cards.wide .plaque span {
  font-size: clamp(24px, 6.5vw, 34px);
}
.plaque small {
  font:
    13px/1.2 Georgia,
    serif;
  opacity: 0.78;
}
.ops {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-top: 16px;
}
.ops button {
  height: 48px;
  border-radius: 8px;
  background: linear-gradient(135deg, #c34935, #8e2518);
  color: #ffefd0;
  font: bold 26px serif;
  box-shadow:
    inset 1px 1px 2px #fff5,
    0 3px 0 #59140c;
}
.ops button[aria-pressed="true"] {
  outline: 3px solid #ffd754;
  outline-offset: 1px;
}
.extra {
  margin-top: 13px;
}
.extra button {
  padding: 5px 14px;
  border: 1px solid var(--line);
  background: var(--card);
  border-radius: 5px;
  font-size: 15px;
}
</style>
