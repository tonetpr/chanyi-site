<script setup>
import { ready } from "../data/games";
const game = useRoute().meta.game;
import { useRoute } from "vue-router";
</script>
<template>
  <article>
    <RouterLink to="/">返回游艺馆</RouterLink>
    <h1>{{ game?.title || "典籍攻略" }}</h1>
    <template v-if="game"
      ><component :is="$route.matched[0].meta.article" /><RouterLink
        class="red"
        :to="'/games/' + game.id"
        >试一局{{ game.name }}</RouterLink
      ></template
    ><RouterLink
      v-else
      class="post"
      v-for="(g, i) in ready"
      :to="'/posts/' + g.id"
      ><img :src="'/' + i + '.webp'" width="85" />{{ g.name }} ·
      {{ g.title }}</RouterLink
    >
  </article>
</template>
