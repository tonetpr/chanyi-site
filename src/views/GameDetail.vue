<script setup>
import { useRoute } from "vue-router";
import { Undo2, RotateCcw, Clock3 } from "lucide-vue-next";
import { session } from "../core/session";
import { prefs } from "../core/storage";
const g = useRoute().meta.game;
const { level, levels, seconds, steps, won, note, hint, reset, undo, key } =
  session(g.id);
</script>
<template>
  <article class="detail">
    <div class="line">
      <RouterLink to="/">‹ 游艺馆</RouterLink><a href="#lore">典故与规则 ↓</a>
    </div>
    <h1>{{ g.name }}</h1>
    <div class="stage"><component :is="$route.matched[0].meta.board" /></div>
    <div class="tools">
      <select aria-label="关卡" v-model="level">
        <option v-for="(l, i) in levels" :value="i">{{ l }}</option></select
      ><span>{{ steps }} 步</span><span><Clock3 /> {{ seconds }} 秒</span
      ><button :disabled="!steps" @click="undo"><Undo2 />撤销</button
      ><button @click="reset()"><RotateCcw />重置</button>
    </div>
    <p>{{ hint }}</p>
    <b>{{ note }}</b>
    <button v-if="levels[level] === '随机局'" @click="reset(true)">
      换一局
    </button>
    <p v-if="prefs.records[key]">
      最佳 {{ prefs.records[key].steps }} 步 · 最快
      {{ prefs.records[key].seconds }} 秒
    </p>
    <div class="overlay" v-if="won">
      <section role="dialog" aria-label="通关">
        <strong>通关</strong>
        <p>{{ steps }} 步 · {{ seconds }} 秒</p>
        <button class="red" @click="reset()">再来一局</button>　<RouterLink
          to="/"
          >回游艺馆</RouterLink
        >
      </section>
    </div>
    <section id="lore">
      <component :is="$route.matched[0].meta.article" /><RouterLink
        :to="'/posts/' + g.id"
        >图解攻略 · {{ g.title }} →</RouterLink
      >
    </section>
  </article>
</template>
