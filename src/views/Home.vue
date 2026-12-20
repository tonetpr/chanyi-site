<script setup>
import { ref, computed } from "vue";
import { ArrowRight, Shuffle, Award, ExternalLink } from "lucide-vue-next";
import { games, ready } from "../data/games";
import { prefs, best } from "../core/storage";

const active = ref("全部");
const cats = ["全部", "棋弈", "解谜", "雅趣", "静心"];
const ways = [
  { title: "轻巧入门", desc: "规则简单，几步就能开局", ids: ["fututa", "jieqi", "quzi"] },
  { title: "图形推理", desc: "观察形状与线索，慢慢拼出答案", ids: ["qiao", "shu", "deng"] },
  { title: "安静慢解", desc: "不赶时间，顺着局面一步步走", ids: ["shi", "quan", "yinyang"] },
  { title: "手谈策略", desc: "看全局、留后手，与电脑过招", ids: ["heibai", "wu", "xiang"] },
];
function gameOf(id) { return games.find((g) => g.id === id); }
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
const fixedLevelCount = ready.reduce((sum, g) => sum + g.levelCount, 0);
const randomModeCount = ready.filter((g) => g.hasRandomMode).length;
function pick() {
  return ready[Math.floor(Math.random() * ready.length)].id;
}
</script>
<template>
  <section class="hero">
    <div class="wrap">
      <h1>静心入局<span>，</span>弈趣自生</h1>
      <p>传统单人益智游艺馆 · {{ ready.length }} 款经典雅戏</p>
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
    <section id="ways" class="ways" aria-labelledby="ways-title">
      <div class="ways-heading"><div><small>先从喜欢的玩法开始</small><h2 id="ways-title">按心情，择一局</h2></div><span>初来可从入门局起步；熟悉后再挑战深局</span></div>
      <div class="ways-grid">
        <div v-for="way in ways" :key="way.title" class="way-card">
          <h3>{{ way.title }}</h3><p>{{ way.desc }}</p>
          <RouterLink v-for="id in way.ids" :key="id" :to="'/games/' + id">{{ gameOf(id).name }}<ArrowRight /></RouterLink>
        </div>
      </div>
    </section>
    <div class="section-heading">
      <div><small>PLAY AT YOUR PACE</small><h2>择一局，慢慢解</h2></div>
      <span>{{ ready.length }} 款雅戏 · {{ fixedLevelCount }} 道固定关 · {{ randomModeCount }} 种随机玩法</span>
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
                ? `共 ${g.levelCount} 关${g.hasRandomMode ? ' · 含随机局' : ''} · 最佳 ${best(g.id).steps} 步`
                : `共 ${g.levelCount} 关${g.hasRandomMode ? ' · 含随机局' : ''} · 开始游玩`
            }}
            <ArrowRight />
          </div>
        </RouterLink>
      </template>
    </div>
    <section class="updates" aria-labelledby="updates-title">
      <div class="updates-heading">
        <div><small>馆务札记</small><h2 id="updates-title">近来新事</h2></div>
        <span>游戏、关卡与站点持续修整</span>
      </div>
      <div class="update-grid">
        <RouterLink class="update-card" to="/games/quzi">
          <span class="update-mark">新游</span>
          <b>取子制胜 · 24 局</b>
          <p>与电脑轮流取子，在尼姆和中寻找先手。</p>
          <span class="update-link">开始对局 →</span>
        </RouterLink>
        <RouterLink class="update-card" to="/games/qiao">
          <span class="update-mark">交互</span>
          <b>七巧板支持拖曳拼放</b>
          <p>拖动木片对准剪影，也可继续点选旋转。</p>
          <span class="update-link">去试拼 →</span>
        </RouterLink>
        <RouterLink class="update-card" to="/games/leiyin">
          <span class="update-mark">新游</span>
          <b>雷隐九宫 · 12 道新局</b>
          <p>从六路小盘开始，逐步练习读数与标雷。</p>
          <span class="update-link">入局探雷 →</span>
        </RouterLink>
        <a class="update-card" href="https://github.com/tonetpr/chanyi-site/actions/workflows/pages.yml" target="_blank" rel="noopener noreferrer">
          <span class="update-mark">发布</span>
          <b>GitHub Pages 部署记录</b>
          <p>查看构建、发布状态与每次部署日志。</p>
          <span class="update-link">查看工作流 ↗</span>
        </a>
      </div>
    </section>
    <section class="sister-sites" aria-labelledby="sister-title">
      <div class="sister-intro">
        <small>DOSBAT · 延伸阅读</small>
        <h2 id="sister-title">技术知识与东方文化</h2>
        <p>从工程实践到观象日历，继续浏览 DOSBAT 旗下站点。</p>
      </div>
      <a href="https://dosbat.com" target="_blank" rel="noopener noreferrer">
        <span class="sister-mark">DOS</span><span><b>dosbat.com</b><small>工程师知识库 · 技术文章、手册与在线工具</small></span><ExternalLink />
      </a>
      <a href="https://gx.dosbat.com" target="_blank" rel="noopener noreferrer">
        <span class="sister-mark sister-mark-alt">GX</span><span><b>gx.dosbat.com</b><small>观象 · 东方文化日历、易经、黄历与塔罗</small></span><ExternalLink />
      </a>
    </section>
  </main>
</template>
