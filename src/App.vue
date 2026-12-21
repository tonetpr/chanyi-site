<script setup>
import { computed, onMounted } from "vue";
import {
  Compass,
  BookOpen,
  Award,
  Info,
  GitBranch,
  Sparkles,
  Shuffle,
  Volume2,
  VolumeX,
  Moon,
  Sun,
  Download,
  Upload,
  ArrowUp,
} from "lucide-vue-next";
import { useHead } from "@unhead/vue";
import { useRoute, useRouter } from "vue-router";
import { ready } from "./data/games";
import { prefs, init, backup, restore } from "./core/storage";
import { play } from "./core/audio";

const route = useRoute(),
  router = useRouter();
const clearedCount = computed(() => Object.keys(prefs.records).length);
if (typeof window !== "undefined") init();

function randomGame() {
  const pool = ready.filter((g) => g.id !== route.meta.game?.id);
  const pick = (pool.length ? pool : ready)[
    Math.floor(Math.random() * (pool.length || ready.length))
  ];
  router.push("/games/" + pick.id);
}

function toTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

useHead(() => ({
  title:
    (route.meta.game
      ? route.path.startsWith("/posts")
        ? route.meta.game.title
        : route.meta.game.name
      : route.path === "/"
        ? "传统单人益智游艺馆"
        : route.path === "/records"
          ? "弈谱成就"
          : route.path === "/about"
            ? "馆藏志"
            : route.path === "/updates"
              ? "馆务与发布记录"
            : route.path === "/daily"
              ? "每日一局"
            : "典籍攻略") + " · 禅弈",
  meta: [
    {
      name: "description",
      content:
        route.meta.game?.desc ||
        `静心把玩华容道、孔明棋、象棋残局、七巧板、水墨数织、九宫数独与扫雷等 ${ready.length} 款单人益智雅戏。无广告，免登录，支持离线。`,
    },
  ],
}));

onMounted(() => {
  if ("serviceWorker" in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController && !refreshing) {
        refreshing = true;
        location.reload();
      }
    });
    navigator.serviceWorker.getRegistration().then((r) => r?.update());
  }
});

async function load(e) {
  try {
    if (e.target.files.length && confirm("用备份覆盖本机记录和设置？"))
      restore(await e.target.files[0].text());
  } catch {
    alert("备份格式有误");
  }
  e.target.value = "";
}
</script>
<template>
  <a class="skip-link" href="#main-content">跳到主要内容</a>
  <header>
    <nav class="wrap">
      <RouterLink class="brand" to="/">
        <img src="/192.png" width="34" height="34" alt="" />
        <span>禅弈</span>
        <small class="sub">传统游艺馆</small>
      </RouterLink>
      <div class="nav-links">
        <RouterLink to="/" aria-label="游艺馆" :class="{ cur: route.path === '/' }">
          <Compass /><b>游艺馆</b>
        </RouterLink>
        <RouterLink to="/#ways" aria-label="玩法导览" title="玩法导览">
          <Sparkles /><b>玩法</b>
        </RouterLink>
        <RouterLink
          to="/posts"
          aria-label="典籍攻略"
          :class="{ cur: route.path.startsWith('/posts') }"
        >
          <BookOpen /><b>典籍<span>攻略</span></b>
        </RouterLink>
        <RouterLink to="/records" aria-label="弈谱成就" :class="{ cur: route.path === '/records' }">
          <Award /><b>弈谱<span>成就</span></b>
          <em v-if="clearedCount" class="badge">{{ clearedCount }}</em>
        </RouterLink>
        <RouterLink
          to="/about"
          class="hide-sm"
          aria-label="馆藏志"
          :class="{ cur: route.path === '/about' }"
        >
          <Info /><b>馆藏志</b>
        </RouterLink>
        <RouterLink
          to="/updates"
          aria-label="馆务与发布记录"
          title="馆务与发布记录"
          :class="{ cur: route.path === '/updates' }"
        >
          <GitBranch /><b>馆务</b>
        </RouterLink>
        <button class="rand-btn" title="随机进入一款雅戏" @click="randomGame">
          <Shuffle /><b>随缘</b>
        </button>
      </div>
      <span class="sep"></span>
      <div class="nav-tools">
        <button
          :title="prefs.sound ? '关闭音效' : '开启音效'"
          :aria-label="prefs.sound ? '关闭音效' : '开启音效'"
          @click="
            prefs.sound = !prefs.sound;
            play();
          "
        >
          <Volume2 v-if="prefs.sound" /><VolumeX v-else />
        </button>
        <button
          :title="prefs.night ? '切换宣纸日间模式' : '切换夜墨护眼模式'"
          :aria-label="prefs.night ? '宣纸' : '夜墨'"
          @click="prefs.night = !prefs.night"
        >
          <Sun v-if="prefs.night" /><Moon v-else />
        </button>
      </div>
    </nav>
  </header>
  <div id="main-content" class="route-content" tabindex="-1">
    <RouterView :key="route.path" />
  </div>
  <footer class="site-footer">
    <div class="wrap foot-grid">
      <div class="foot-brand">
        <div class="foot-title">
          <img src="/192.png" width="26" height="26" alt="" />禅弈 ·
          传统单人益智游艺馆
        </div>
        <p>
          收录 {{ ready.length }} 款经典棋弈与巧思雅戏 · 无广告 · 免登录 ·
          支持离线把玩
        </p>
      </div>
      <div class="foot-nav">
        <RouterLink to="/">游艺馆</RouterLink>
        <RouterLink to="/posts">典籍攻略</RouterLink>
        <RouterLink to="/records">弈谱成就</RouterLink>
        <RouterLink to="/about">馆藏志</RouterLink>
        <RouterLink to="/updates">馆务记录</RouterLink>
      </div>
      <div class="foot-actions">
        <button @click="backup"><Download />导出记录</button>
        <button @click="$refs.file.click()"><Upload />导入备份</button>
        <button title="回到顶部" @click="toTop"><ArrowUp />回顶部</button>
        <input ref="file" hidden type="file" accept=".json" @change="load" />
      </div>
    </div>
  </footer>
</template>
