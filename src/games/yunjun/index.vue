<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import Directions from "../../components/Directions.vue";
import { watchEffect } from "vue";
const { board, move, note }=useBoard(e);
watchEffect(()=>{const b=board.value;note.value=`粮车 ${b.boxes.filter(p=>b.goals.includes(p)).length} / ${b.goals.length} 已入仓`;});
function key(e){const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(d){e.preventDefault();moveDir(...d);}}
function moveDir(x,y){move(e.move(board.value,x,y));}
</script>
<template><Directions @go="moveDir"><div class="warehouse" tabindex="0" @keydown="key"><button v-for="p in board.w*board.h" :key="p" :class="{wall:board.walls.includes(p-1),goal:board.goals.includes(p-1),box:board.boxes.includes(p-1),player:board.player===p-1}" :aria-label="board.player===p-1?'行者':board.boxes.includes(p-1)?'粮车':board.goals.includes(p-1)?'仓位':'地面'">{{ board.player===p-1?'●':board.boxes.includes(p-1)?'■':board.goals.includes(p-1)?'◎':'' }}</button></div></Directions></template>
<style scoped>
.warehouse{display:grid;grid-template-columns:repeat(v-bind('board.w'),1fr);width:min(88vw,396px);padding:10px;gap:4px;background:#6b472d;border-radius:12px;touch-action:none}.warehouse button{aspect-ratio:1;border-radius:4px;background:#ead9b8;color:#724526;font-size:clamp(17px,5vw,27px)}.warehouse button.wall{background:#806044;box-shadow:inset 0 2px 4px #3c291c}.warehouse button.goal{color:#a8382b}.warehouse button.box{background:linear-gradient(135deg,#d5a366,#9a6035);color:#fff1d5;box-shadow:inset 0 2px 3px #fff8}.warehouse button.player{color:#a8382b}
</style>

