<script setup>
import { ref, computed } from "vue";
import { ArrowRight, Shuffle, Award, ExternalLink } from "lucide-vue-next";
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
    <div class="section-heading">
      <div><small>PLAY AT YOUR PACE</small><h2>择一局，慢慢解</h2></div>
      <span>{{ ready.length }} 款雅戏 · {{ ready.reduce((n, g) => n + g.levelCount, 0) }} 道关卡</span>
    </div>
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
          <img :src="g.cover || '/' + i + '.webp'" alt="" loading="lazy" />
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
    <section class="sister-sites" aria-labelledby="sister-title">
      <div class="sister-intro">
        <small>DOSBAT · SITES</small>
        <h2 id="sister-title">同游一方天地</h2>
        <p>从静心游艺出发，去看看姊妹站里的另一种灵感。</p>
      </div>
      <a href="https://dosbat.com" target="_blank" rel="noopener noreferrer">
        <span class="sister-mark">DOS</span><span><b>dosbat.com</b><small>主站 · 探索更多作品与内容</small></span><ExternalLink />
      </a>
      <a href="https://gx.dosbat.com" target="_blank" rel="noopener noreferrer">
        <span class="sister-mark sister-mark-alt">GX</span><span><b>gx.dosbat.com</b><small>游戏站 · 发现更多轻松玩法</small></span><ExternalLink />
      </a>
    </section>
  </main>
</template>
