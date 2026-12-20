<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { ArrowRight, CalendarDays } from "lucide-vue-next";
import { challengeFor, dateKey, recentDates } from "../data/daily";
import { prefs } from "../core/storage";
import { games } from "../data/games";

const route = useRoute();
const selectedDate = ref("");
const challenge = computed(() => selectedDate.value ? challengeFor(selectedDate.value) : null);
const archive = computed(() => selectedDate.value ? recentDates(selectedDate.value, 14).map(challengeFor).filter(Boolean) : []);
function chooseDate(raw) {
  selectedDate.value = typeof raw === "string" && challengeFor(raw) ? raw : dateKey();
}
function href(item) {
  return { path: "/games/" + item.game.id, query: { level: item.level, day: item.date } };
}
function completed(item) {
  return !!prefs.records[item.game.id + "-" + item.level];
}
function gamesIndex(id) { return games.findIndex((game) => game.id === id); }
onMounted(() => chooseDate(route.query.date));
watch(() => route.query.date, chooseDate);
</script>

<template>
  <article class="daily-page">
    <div class="line"><RouterLink to="/">‹ 返回游艺馆</RouterLink><RouterLink to="/updates">馆务札记 →</RouterLink></div>
    <p class="eyebrow"><CalendarDays />每日一局 · DAILY PUZZLE</p>
    <h1>今日静心题</h1>
    <p class="intro">每天从固定关卡中选一道题。所有访客当天看到同一局；近两周题目可随时重玩。</p>

    <section v-if="challenge" class="today-card">
      <div class="today-date">{{ challenge.date }} <span v-if="challenge.date === dateKey()">· 今日</span><span v-else>· 往期挑战</span></div>
      <div class="today-game"><img :src="challenge.game.cover || '/' + gamesIndex(challenge.game.id) + '.webp'" alt="" /><div><small>{{ challenge.game.category }} · 第 {{ challenge.level + 1 }} 关</small><h2>{{ challenge.game.name }}</h2><p>{{ challenge.game.desc }}</p></div></div>
      <RouterLink class="red" :to="href(challenge)">{{ completed(challenge) ? "再挑战一次" : "开始今日挑战" }}<ArrowRight /></RouterLink>
    </section>
    <section v-else class="today-card loading-card">正在准备今日题目…</section>

    <section class="archive-section">
      <div class="archive-heading"><h2>近 14 日题目</h2><span>今天在前</span></div>
      <div class="archive-list">
        <RouterLink v-for="item in archive" :key="item.date" :to="href(item)" class="archive-row" :class="{ current: item.date === dateKey() }">
          <time>{{ item.date }}</time><b>{{ item.game.name }}</b><span>第 {{ item.level + 1 }} 关</span><em v-if="completed(item)">已破</em><ArrowRight />
        </RouterLink>
      </div>
    </section>
    <p class="daily-note">每日题目由日期和固定轮换表生成，不依赖账号或服务器记录。通关成绩保存在本机弈谱中。</p>
  </article>
</template>

<style scoped>
.daily-page { max-width:min(760px,94%); }
.eyebrow { display:flex; align-items:center; gap:7px; margin:18px 0 2px; color:var(--red); font-size:13px; letter-spacing:.13em; }
.eyebrow svg { width:16px; height:16px; }
.intro { margin:8px 0 20px; color:var(--gray); }
.today-card { padding:20px; border:1px solid var(--line); border-radius:9px; background:linear-gradient(130deg,var(--card),color-mix(in srgb,var(--card) 88%,var(--wood))); }
.today-date { color:var(--gray); font-size:14px; }
.today-date span { color:var(--red); }
.today-game { display:flex; align-items:center; gap:15px; margin:14px 0 18px; }
.today-game img { width:74px; height:74px; object-fit:contain; border-radius:8px; mix-blend-mode:multiply; }
:global(.night) .today-game img { mix-blend-mode:normal; background:white; border-radius:50%; }
.today-game small { color:var(--red); }
.today-game h2 { font-size:26px; }
.today-game p { color:var(--gray); font-size:14px; }
.today-card .red { display:inline-flex; align-items:center; gap:7px; }
.archive-section { margin-top:30px; }
.archive-heading { display:flex; align-items:baseline; justify-content:space-between; margin-bottom:8px; }
.archive-heading h2 { font-size:22px; }
.archive-heading span { color:var(--gray); font-size:13px; }
.archive-list { border-top:1px solid var(--line); }
.archive-row { display:grid; grid-template-columns:105px minmax(120px,1fr) 72px 42px 20px; align-items:center; gap:10px; padding:11px 5px; border-bottom:1px solid var(--line); color:var(--ink); }
.archive-row:hover,.archive-row.current { background:var(--card); }
.archive-row time,.archive-row span { color:var(--gray); font-size:14px; }
.archive-row b { font: bold 17px var(--brush); }
.archive-row em { color:var(--red); font-size:12px; font-style:normal; }
.archive-row svg { width:16px; height:16px; color:var(--gray); }
.daily-note { margin-top:18px; color:var(--gray); font-size:13px; }
.loading-card { color:var(--gray); }
@media(max-width:560px) { .today-card { padding:15px; }.today-game { gap:10px; }.today-game img { width:58px; height:58px; }.today-game h2 { font-size:22px; }.archive-row { grid-template-columns:84px minmax(90px,1fr) 58px 34px; gap:6px; font-size:13px; }.archive-row svg { display:none; }.archive-row b { font-size:15px; }.archive-row time,.archive-row span { font-size:12px; } }
</style>
