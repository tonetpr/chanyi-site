<script setup>
import { ref, computed } from "vue";
import { ArrowRight, Shuffle, Award } from "lucide-vue-next";
import { games, ready } from "../data/games";
import { prefs, best } from "../core/storage";

const active = ref("全部");
const cats = ["全部", "棋弈", "解谜", "雅趣", "静心"];
function catCount(c) {
  return c === "全部"
    ? games.length
    : games.filter((g) => g.category === c).length;
}
function clearedOf(id) {
  return Object.keys(prefs.records).filter((k) => k.startsWith(id + "-"))
    .length;
}
function progressText(g) {
  return `${clearedOf(g.id)} / ${g.levelCount} 关已通`;
}
const totalCleared = computed(() => Object.keys(prefs.records).length);
function pick() {
  return ready[Math.floor(Math.random() * ready.length)].id;
}
</script>
<template>
  <section class="hero">
    <div class="wrap">
      <h1>静心入局<span>，</span>弈趣自生</h1>
      <p>传统单人益智游艺馆 · 二十款经典雅戏</p>
      <div class="hero-btns">
        <button class="red" @click="$router.push('/games/' + pick())">
          <Shuffle />随缘一局
        </button>
        <RouterLink v-if="totalCleared" class="hero-sub" to="/records">
          <Award />已破 {{ totalCleared }} 关 · 查看弈谱
        </RouterLink>
      </div>
    </div>
  </section>
  <main class="wrap">
    <div class="filters">
      <button
        v-for="c in cats"
        :key="c"
        :aria-pressed="active === c"
        @click="active = c"
      >
        {{ c }}<sup class="cnt">{{ catCount(c) }}</sup>
      </button>
    </div>
    <div class="cards">
      <template v-for="(g, i) in games" :key="g.id">
        <RouterLink
          v-if="active === '全部' || active === g.category"
          class="card"
          :to="'/games/' + g.id"
        >
          <small>{{ g.category }}</small>
          <img :src="'/' + i + '.webp'" alt="" loading="lazy" />
          <h2>{{ g.name }}</h2>
          <p>{{ g.desc }}</p>
          <div class="card-progress" :aria-label="progressText(g)">
            <span>{{ progressText(g) }}</span>
            <i><b :style="{ width: `${Math.min(100, clearedOf(g.id) / g.levelCount * 100)}%` }" /></i>
          </div>
          <div class="enter">
            {{
              clearedOf(g.id)
                ? `共 ${g.levelCount} 关 · 最佳 ${best(g.id).steps} 步`
                : `共 ${g.levelCount} 关 · 开始游玩`
            }}
            <ArrowRight />
          </div>
        </RouterLink>
      </template>
    </div>
  </main>
</template>
