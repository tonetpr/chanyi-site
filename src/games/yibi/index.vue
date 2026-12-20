<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { watchEffect } from "vue";
const {board,move,note}=useBoard(e);
watchEffect(()=>{note.value=`已走 ${board.value.used.length} / ${board.value.edges.length} 段`;});
</script>
<template><div class="puzzle"><svg viewBox="0 0 290 290" role="img" aria-label="窗格一笔棋盘"><line v-for="edge in board.edges" :key="edge.key" :x1="board.nodes[edge.a].x" :y1="board.nodes[edge.a].y" :x2="board.nodes[edge.b].x" :y2="board.nodes[edge.b].y" :class="{drawn:board.used.includes(edge.key)}"/><circle v-for="node in board.nodes" :key="node.id" :cx="node.x" :cy="node.y" r="17" :class="{visited:board.trail.includes(node.id),endpoint:board.edges.filter(e=>e.a===node.id||e.b===node.id).length%2===1}" @click="move(e.move(board,node.id))"/><text v-for="node in board.nodes" :key="'t'+node.id" :x="node.x" :y="node.y+5" text-anchor="middle" @click="move(e.move(board,node.id))">{{board.trail.includes(node.id)?board.trail.indexOf(node.id)+1:''}}</text></svg><p class="caption">点击端点起笔，再点击相邻交点；线段不可重复经过。</p></div></template>
<style scoped>
.puzzle{width:min(86vw,380px);padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--card)}svg{display:block;width:100%;touch-action:none}line{stroke:#c7b89d;stroke-width:7;stroke-linecap:round}line.drawn{stroke:#a8382b}circle{fill:#efe5d2;stroke:#76634d;stroke-width:2;cursor:pointer}circle.endpoint{stroke:#a8382b}circle.visited{fill:#a8382b}text{font: bold 13px sans-serif;fill:#fff;pointer-events:none}.caption{margin:3px 0 0;text-align:center;color:var(--gray);font-size:13px}
</style>
