<script setup>
import { useRoute } from "vue-router";
import {
  Undo2,
  RotateCcw,
  Clock3,
  ChevronLeft,
  ChevronRight,
} from "lucide-vue-next";
import { session } from "../core/session";
import { prefs } from "../core/storage";
import { computed, watch } from "vue";
const route = useRoute();
const g = route.meta.game;
const initialRaw = route.query.level;
const initialLevel = typeof initialRaw === "string" ? Number(initialRaw) : null;
const { level, levels, seconds, steps, won, note, hint, reset, undo, key } =
  session(g.id, Number.isSafeInteger(initialLevel) ? initialLevel : null);
watch(
  () => route.query.level,
  (raw) => {
    if (typeof raw !== "string") return;
    const value = Number(raw);
    if (Number.isSafeInteger(value) && value >= 0 && value < levels.value.length)
      level.value = value;
  },
);
const dailyDay = computed(() =>
  typeof route.query.day === "string" ? route.query.day : "",
);
function doneLevel(i) {
  return !!prefs.records[g.id + "-" + i];
}
const clearedCount = computed(() =>
  levels.value.reduce(
    (count, name, i) => count + Number(name !== "随机局" && doneLevel(i)),
    0,
  ),
);
const fixedCount = computed(
  () => levels.value.filter((name) => name !== "随机局").length,
);
const progress = computed(() =>
  fixedCount.value
    ? Math.round((clearedCount.value / fixedCount.value) * 100)
    : 0,
);
</script>
<template>
  <article class="detail">
    <div class="line">
      <RouterLink to="/">‹ 游艺馆</RouterLink>
      <div class="sub-links">
        <a href="#lore">典故与规则 ↓</a>
        <RouterLink :to="'/posts/' + g.id">破局攻略</RouterLink>
      </div>
    </div>
    <h1>{{ g.name }}</h1>
    <p class="game-brief">{{ g.desc }}</p>
    <p v-if="dailyDay" class="daily-context">每日挑战 · {{ dailyDay }}</p>
    <div class="stage"><component :is="$route.matched[0].meta.board" /></div>
    <div class="tools">
      <div class="lvl-picker">
        <button
          :disabled="level <= 0"
          aria-label="上一关"
          title="上一关"
          @click="level--"
        >
          <ChevronLeft />
        </button>
        <select aria-label="关卡" v-model="level">
          <option v-for="(l, i) in levels" :key="i" :value="i">
            {{ doneLevel(i) ? "✓ " : "" }}{{ l }}
          </option>
        </select>
        <button
          :disabled="level >= levels.length - 1"
          aria-label="下一关"
          title="下一关"
          @click="level++"
        >
          <ChevronRight />
        </button>
      </div>
      <span>{{ steps }} 步</span>
      <span><Clock3 /> {{ seconds }} 秒</span>
      <button :disabled="!steps" @click="undo"><Undo2 />撤销</button>
      <button @click="reset()"><RotateCcw />重置</button>
    </div>
    <div class="level-progress" :aria-label="`已通关 ${clearedCount} / ${fixedCount} 关`">
      <div><span>修习进度</span><b>{{ clearedCount }} / {{ fixedCount }} 关</b><span>{{ progress }}%</span></div>
      <i><b :style="{ width: `${progress}%` }" /></i>
    </div>
    <details class="game-help">
      <summary>玩法提示</summary>
      <p>{{ hint }}</p>
    </details>
    <b>{{ note }}</b>
    <div v-if="levels[level] === '随机局'" class="rand-row">
      <button class="swap-btn" @click="reset(true)">换一局新题</button>
    </div>
    <p v-if="prefs.records[key]" class="best-line">
      本关最佳 {{ prefs.records[key].steps }} 步 · 最快
      {{ prefs.records[key].seconds }} 秒
    </p>
    <div class="overlay" v-if="won">
      <section role="dialog" aria-label="通关">
        <strong>通关</strong>
        <p>{{ levels[level] }} · {{ steps }} 步 · {{ seconds }} 秒</p>
        <div class="win-btns">
          <button v-if="level < levels.length - 1" class="red" @click="level++">
            下一关 →
          </button>
          <button
            :class="level < levels.length - 1 ? 'ghost-btn' : 'red'"
            @click="reset(levels[level] === '随机局')"
          >
            再来一局
          </button>
          <RouterLink to="/">回游艺馆</RouterLink>
        </div>
      </section>
    </div>
    <section id="lore">
      <component :is="$route.matched[0].meta.article" />
      <RouterLink :to="'/posts/' + g.id">
        图解攻略 · {{ g.title }} →
      </RouterLink>
    </section>
  </article>
</template>
