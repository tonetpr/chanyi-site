<script setup>
import { ref, computed } from "vue";
import { ArrowRight, Shuffle, Award, ExternalLink, CalendarDays, Search } from "lucide-vue-next";
import { games, ready } from "../data/games";
import { prefs, best } from "../core/storage";

const active = ref("全部");
const scope = ref("全部玩法");
const search = ref("");
const cats = ["全部", "棋弈", "解谜", "雅趣", "静心"];
const scopes = ["全部玩法", "入门友好", "静心慢玩", "策略对弈", "随机开局"];
const ways = [
  { title: "弈 · 棋阵推演", desc: "落子、取舍与残局推演", ids: ["kongmingqi", "xiang", "wu", "quzi"] },
  { title: "巧 · 器物拼排", desc: "移牌、拼形与步步归位", ids: ["huarongdao", "qiao", "shizi", "fututa", "jiulian"] },
  { title: "悟 · 静心逻辑", desc: "读线索、推箱子、慢慢解开", ids: ["deng", "shu", "yunjun", "jiu", "yibi"] },
];
function gameOf(id) { return games.find((g) => g.id === id); }
function catCount(c) {
  return c === "全部"
    ? games.length
    : games.filter((g) => g.category === c).length;
}
function clearedOf(id) {
  const game = games.find((item) => item.id === id);
  return Object.keys(prefs.records).filter((key) => {
    if (!key.startsWith(id + "-")) return false;
    const index = Number(key.slice(id.length + 1));
    return !game?.hasRandomMode || index < game.levelCount;
  }).length;
}
function progressText(g) {
  return `${clearedOf(g.id)} / ${g.levelCount} 关已通`;
}
const totalCleared = computed(() => Object.keys(prefs.records).length);
const resumeGame = computed(() => games.find((g) => g.id === prefs.lastGame));
const fixedLevelCount = ready.reduce((sum, g) => sum + g.levelCount, 0);
const randomModeCount = ready.filter((g) => g.hasRandomMode).length;
function pick() {
  return ready[Math.floor(Math.random() * ready.length)].id;
}
const visibleGames = computed(() => {
  const query = search.value.trim().toLocaleLowerCase();
  return games
    .map((game, index) => ({ game, index }))
    .filter(({ game }) => active.value === "全部" || active.value === game.category)
    .filter(({ game }) => {
      if (scope.value === "随机开局") return game.hasRandomMode;
      return scope.value === "全部玩法" || game.tags.includes(scope.value);
    })
    .filter(({ game }) =>
      !query || `${game.name} ${game.category} ${game.desc} ${game.title} ${game.tags.join(" ")}`
        .toLocaleLowerCase().includes(query),
    );
});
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
        <RouterLink class="hero-sub" to="/daily"><CalendarDays />今日挑战</RouterLink>
        <RouterLink v-if="resumeGame" class="hero-sub" :to="'/games/' + resumeGame.id">
          <ArrowRight />继续 {{ resumeGame.name }}
        </RouterLink>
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
    <div class="game-discovery">
      <label class="game-search"><Search /><input v-model="search" type="search" placeholder="搜游戏名、玩法或类别" aria-label="搜索游戏" /></label>
      <label class="scope-select"><span>玩法</span><select v-model="scope" aria-label="按玩法筛选"><option v-for="s in scopes" :key="s">{{ s }}</option></select></label>
      <span class="result-count">找到 {{ visibleGames.length }} 款</span>
    </div>
    <div class="cards">
      <template v-for="{ game: g, index: i } in visibleGames" :key="g.id">
        <RouterLink
          class="card"
          :to="'/games/' + g.id"
        >
          <small>{{ g.category }}</small>
          <img :src="g.cover || '/' + i + '.webp'" alt="" loading="lazy" />
          <h2>{{ g.name }}</h2>
          <p>{{ g.desc }}</p>
          <div v-if="g.tags.length || g.hasRandomMode" class="card-tags">
            <span v-for="tag in g.tags.slice(0, 2)" :key="tag">{{ tag }}</span>
            <span v-if="g.hasRandomMode">随机局</span>
          </div>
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
      <p v-if="!visibleGames.length" class="empty-games">没有找到符合条件的游戏，试试其他关键词或筛选。</p>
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
        <RouterLink class="update-card" to="/games/shizi">
          <span class="update-mark">新游</span>
          <b>洛书活字 · 18 局</b>
          <p>壹至拾伍木牌归位，点击连推或使用方向键。</p>
          <span class="update-link">开始排局 →</span>
        </RouterLink>
        <RouterLink class="update-card" to="/games/yunjun">
          <span class="update-mark">新游</span>
          <b>运粮棋阵 · 12 局</b>
          <p>推车入仓，观察死角与狭道，步步留路。</p>
          <span class="update-link">开始推演 →</span>
        </RouterLink>
        <RouterLink class="update-card" to="/games/jiulian">
          <span class="update-mark">新游</span>
          <b>九连环 · 四种环数</b>
          <p>从三环入门，依规则逐环解扣，直至九环。</p>
          <span class="update-link">解环入局 →</span>
        </RouterLink>
        <RouterLink class="update-card" to="/games/yibi">
          <span class="update-mark">新游</span>
          <b>窗格一笔 · 12 幅纹样</b>
          <p>先辨奇点，再沿窗格线条一笔走完。</p>
          <span class="update-link">循线落笔 →</span>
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
