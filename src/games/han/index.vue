<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { ref, computed, watch, watchEffect } from "vue";
const { board, move, note } = useBoard(e);
const word = ref(""),
  error = ref("");
const riddle = computed(() => e.riddles[board.value.l]);
const states = computed(() => e.charStates(board.value));
const chars = computed(() => [...word.value.trim()]);
watch(board, () => {
  word.value = "";
  error.value = "";
});
watchEffect(() => {
  const b = board.value;
  note.value =
    e.finished(b) && !e.win(b)
      ? "谜底 · " + e.riddles[b.l][0] + "（可撤销续猜或重置）"
      : `剩余 ${(b.maxTries || 6) - b.words.length} 次试猜`;
});
function addChar(c) {
  if (e.finished(board.value)) return;
  error.value = "";
  const cur = [...word.value.trim()];
  if (cur.length < 4) word.value = [...cur, c].join("");
}
function popChar(idx) {
  if (e.finished(board.value)) return;
  error.value = "";
  const cur = [...word.value.trim()];
  if (typeof idx === "number") cur.splice(idx, 1);
  else cur.pop();
  word.value = cur.join("");
}
function submit() {
  const next = e.guess(board.value, word.value.trim());
  if (next) move(next);
  else error.value = "请凑齐四个汉字再落印";
}
</script>
<template>
  <div class="idiom">
    <p class="clue">「{{ riddle[1] }}」</p>
    <div class="grid">
      <div v-for="i in board.maxTries || 6" :key="i" class="word">
        <template v-if="board.words[i - 1]">
          <b
            v-for="j in 4"
            :key="j"
            :class="'m' + e.mark(riddle[0], board.words[i - 1])[j - 1]"
            >{{ board.words[i - 1][j - 1] }}</b
          >
        </template>
        <template
          v-else-if="i - 1 === board.words.length && !e.finished(board)"
        >
          <b
            v-for="j in 4"
            :key="j"
            class="active"
            :class="{ filled: chars[j - 1] }"
            role="button"
            tabindex="0"
            :aria-label="'待填第' + j + '字' + (chars[j - 1] || '')"
            @click="chars[j - 1] && popChar(j - 1)"
          >
            {{ chars[j - 1] || "" }}
          </b>
        </template>
        <template v-else>
          <b v-for="j in 4" :key="j"></b>
        </template>
      </div>
    </div>
    <div class="pool" aria-label="活字木牌匣">
      <button
        v-for="c in riddle[2]"
        :key="c"
        type="button"
        :disabled="e.finished(board)"
        :class="states[c] !== undefined ? 's' + states[c] : ''"
        @click="addChar(c)"
      >
        {{ c }}
      </button>
    </div>
    <form @submit.prevent="submit">
      <input
        v-model="word"
        aria-label="四字猜词"
        autocomplete="off"
        maxlength="4"
        placeholder="点选活字或键入成语"
        :disabled="e.finished(board)"
      />
      <button
        type="button"
        class="ghost"
        :disabled="e.finished(board) || !word.length"
        @click="popChar()"
      >
        退字
      </button>
      <button type="submit" class="red" :disabled="e.finished(board)">
        落印
      </button>
    </form>
    <span v-if="error" class="err" role="status">{{ error }}</span>
  </div>
</template>
<style scoped>
.idiom {
  width: min(92vw, 420px);
}
.clue {
  font: 19px var(--brush);
  color: var(--ink);
  letter-spacing: 0.08em;
  margin-bottom: 10px;
}
.grid {
  background: var(--card);
  border: 2px solid var(--line);
  border-radius: 10px;
  padding: 12px 10px;
  box-shadow: 0 4px 14px #32170112;
}
.word {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin: 6px 0;
}
.word b {
  display: grid;
  place-items: center;
  width: min(13.5vw, 52px);
  aspect-ratio: 1;
  border: 1px solid var(--line);
  background: var(--paper);
  font: 27px var(--brush);
  border-radius: 6px;
}
.word b.active {
  border-style: dashed;
  border-color: var(--wood);
}
.word b.active.filled {
  border-style: solid;
  border-color: var(--red);
  cursor: pointer;
}
.word b.m0,
.word b.m1,
.word b.m2 {
  color: #fff9ee;
  border-color: transparent;
  box-shadow: 0 2px 4px #20120833;
}
.word b.m0 {
  background: #6f6a63;
}
.word b.m1 {
  background: #b0781e;
}
.word b.m2 {
  background: #a8382b;
}
.pool {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
  margin: 14px 0 12px;
}
.pool button {
  padding: 6px 0;
  border-radius: 5px;
  background: linear-gradient(145deg, #f8e4bc, #dfba7b);
  color: #422209;
  font: bold 20px var(--brush);
  box-shadow:
    inset 1px 1px 2px #fff8,
    0 2px 0 #8f6336;
}
.pool button:active:not(:disabled) {
  transform: translateY(1px);
}
.pool button.s0 {
  background: #777168;
  color: #e6dfd3;
  box-shadow: none;
  opacity: 0.62;
}
.pool button.s1 {
  background: #b0781e;
  color: #fff9ee;
  box-shadow: 0 2px 0 #785010;
}
.pool button.s2 {
  background: #a8382b;
  color: #fff9ee;
  box-shadow: 0 2px 0 #6e1f16;
}
form {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 10px;
}
input {
  flex: 1;
  min-width: 0;
  background: var(--card);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: 5px;
  padding: 6px 10px;
  text-align: center;
  font: 17px var(--brush);
  user-select: text;
  touch-action: auto;
}
.ghost {
  padding: 6px 12px;
  border: 1px solid var(--line);
  background: var(--card);
  border-radius: 5px;
  font-size: 15px;
}
form .red {
  padding: 6px 16px;
}
.err {
  display: block;
  margin-top: 6px;
  color: var(--red);
  font-size: 14px;
}
</style>
