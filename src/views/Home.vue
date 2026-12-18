<script setup>
import { ref } from "vue";
import {
  ArrowRight,
  LockKeyhole,
  Shuffle,
  Grid2x2,
  Mountain,
  Blocks,
  WholeWord,
  Waypoints,
  Shapes,
} from "lucide-vue-next";
import { games, ready } from "../data/games";
import { best } from "../core/storage";
const active = ref("全部");
function pick() {
  return ready[Math.floor(Math.random() * ready.length)].id;
}
</script>
<template>
  <section class="hero">
    <div class="wrap">
      <h1>静心入局<span>，</span>弈趣自生</h1>
      <p>传统单人益智游艺馆</p>
      <button class="red" @click="$router.push('/games/' + pick())">
        <Shuffle />随缘一局
      </button>
    </div>
  </section>
  <main class="wrap">
    <div class="filters">
      <button
        v-for="c in ['全部', '棋弈', '解谜', '雅趣', '静心']"
        :aria-pressed="active === c"
        @click="active = c"
      >
        {{ c }}
      </button>
    </div>
    <div class="cards">
      <template v-for="(g, i) in games" :key="g.id"
        ><template v-if="active === '全部' || active === g.category">
          <RouterLink
            v-if="g.status === 'ready'"
            class="card"
            :to="'/games/' + g.id"
            ><small>{{ g.category }}</small
            ><img :src="'/' + i + '.webp'" alt="" />
            <h2>{{ g.name }}</h2>
            <p>{{ g.desc }}</p>
            <div class="enter">
              {{ best(g.id) ? "最佳 " + best(g.id).steps + " 步" : "开始游玩" }}
              <ArrowRight /></div
          ></RouterLink>
          <div v-else class="card soon">
            <component
              :is="
                [Shapes, Grid2x2, Mountain, Blocks, WholeWord, Waypoints][i - 4]
              "
            />
            <h3>{{ g.name }}</h3>
            <div><LockKeyhole />待启封</div>
          </div>
        </template></template
      >
    </div>
  </main>
</template>
