<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import Directions from "../../components/Directions.vue";
import { watchEffect } from "vue";
const { board, move, note } = useBoard(e);
watchEffect(() => { note.value = `已归正位 ${board.value.cells.filter((v, i) => v && v === i + 1).length} / 15 牌`; });
const chars = ["", "壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖", "拾", "拾壹", "拾贰", "拾叁", "拾肆", "拾伍"];
</script>
<template><Directions @go="(x,y) => move(e.slideDir(board,x,y))"><div class="shizi"> <button v-for="(v,i) in board.cells" :key="i" :disabled="!v" :class="{hole:!v,seated:v===i+1}" :aria-label="v ? chars[v] : '空位'" @click="move(e.tapTile(board,i))">{{ chars[v] }}</button></div></Directions></template>
<style scoped>
.shizi{display:grid;grid-template-columns:repeat(4,1fr);width:min(88vw,396px);aspect-ratio:1;padding:11px;gap:7px;background:linear-gradient(135deg,#7b4826,#bd8450,#754321);border-radius:14px;box-shadow:inset 0 0 0 4px #583117,0 8px 18px #32170133}button{border-radius:8px;background:linear-gradient(130deg,#fce8be,#d9a265);box-shadow:inset 1px 2px 3px #fff9,inset -2px -3px 3px #58210455,0 3px 4px #240e0344;color:#49290f;font: bold clamp(20px,5.8vw,31px) var(--brush)}button.seated{color:#9b2d1f}button.hole{background:#3d210d40;box-shadow:inset 0 2px 5px #22100466}
</style>
