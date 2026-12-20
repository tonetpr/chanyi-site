<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";
import { ready } from "../data/games";
const game = useRoute().meta.game;
const cat = ref("全部");
</script>
<template>
  <article>
    <div class="line">
      <RouterLink :to="game ? '/posts' : '/'">
        ‹ {{ game ? "全部典籍攻略" : "返回游艺馆" }}
      </RouterLink>
      <RouterLink v-if="game" :to="'/games/' + game.id">
        直入{{ game.name }}棋局 →
      </RouterLink>
    </div>
    <h1>{{ game?.title || "典籍攻略 · 破局心法" }}</h1>
    <template v-if="game">
      <p class="guide-tag">{{ game.name }} · {{ game.category }}门</p>
      <component :is="$route.matched[0].meta.article" />
      <div class="guide-foot">
        <RouterLink class="red" :to="'/games/' + game.id">
          试一局{{ game.name }}
        </RouterLink>
        <RouterLink to="/posts">浏览其余攻略 →</RouterLink>
      </div>
    </template>
    <template v-else>
      <div class="filters compact-filters">
        <button
          v-for="c in ['全部', '棋弈', '解谜', '雅趣', '静心']"
          :key="c"
          :aria-pressed="cat === c"
          @click="cat = c"
        >
          {{ c }}
        </button>
      </div>
      <template v-for="(g, i) in ready" :key="g.id">
        <RouterLink
          v-if="cat === '全部' || cat === g.category"
          class="post"
          :to="'/posts/' + g.id"
        >
          <img :src="g.cover || '/' + i + '.webp'" width="74" height="74" alt="" />
          <div class="post-info">
            <b
              >{{ g.name }} <small>· {{ g.category }}</small></b
            >
            <span>{{ g.title }}</span>
          </div>
        </RouterLink>
      </template>
    </template>
  </article>
</template>
