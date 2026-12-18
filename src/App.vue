<script setup>
import { onMounted } from "vue";
import { BookOpen, Volume2, VolumeX, Moon, Sun } from "lucide-vue-next";
import { useHead } from "@unhead/vue";
import { useRoute } from "vue-router";
import { prefs, init, backup, restore } from "./core/storage";
import { play } from "./core/audio";
const route = useRoute();
useHead(() => ({
  title:
    (route.meta.game
      ? route.path.startsWith("/posts")
        ? route.meta.game.title
        : route.meta.game.name
      : route.path === "/"
        ? "传统单人益智游艺馆"
        : "典籍攻略") + " · 禅弈",
  meta: [
    {
      name: "description",
      content:
        route.meta.game?.desc ||
        "静心把玩华容道、孔明棋、七巧板、水墨数织、九宫数独、黑白夹棋、马踏棋盘与巧算廿四等十六款传统单人益智雅戏。无广告，免登录，支持离线。",
    },
  ],
}));
onMounted(() => {
  init();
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
  <header>
    <nav class="wrap">
      <RouterLink class="brand" to="/"
        ><img src="/192.png" width="35" />禅弈</RouterLink
      ><RouterLink to="/posts"><BookOpen />典籍攻略</RouterLink
      ><span class="sep"></span
      ><button
        :title="prefs.sound ? '关闭音效' : '开启音效'"
        @click="
          prefs.sound = !prefs.sound;
          play();
        "
      >
        <Volume2 v-if="prefs.sound" /><VolumeX v-else /></button
      ><button
        :title="prefs.night ? '宣纸' : '夜墨'"
        @click="prefs.night = !prefs.night"
      >
        <Sun v-if="prefs.night" /><Moon v-else />
      </button>
    </nav>
  </header>
  <RouterView :key="route.path" />
  <footer class="wrap">
    <a href="https://dosbat.com">dosbat.com</a
    ><a href="https://gx.dosbat.com">gx.dosbat.com</a
    ><button @click="backup">导出记录</button
    ><button @click="$refs.file.click()">导入备份</button
    ><input ref="file" hidden type="file" accept=".json" @change="load" />
  </footer>
</template>
