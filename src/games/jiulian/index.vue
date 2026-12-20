<script setup>
import * as e from "./engine";
import { useBoard } from "../../core/session";
import { computed, watchEffect } from "vue";
const { board, move, note }=useBoard(e);
const removed=computed(()=>board.value.rings.filter(v=>!v).length);
watchEffect(()=>{note.value=`已解 ${removed.value} / ${board.value.count} 环`;});
</script>
<template><div class="rings" :style="{'--count':board.count}"><p class="motto">一环一扣，循序而解</p><div class="ring-row"><button v-for="(on,i) in board.rings" :key="i" :class="{on,legal:e.legal(board,i)}" :disabled="!e.legal(board,i)" :aria-label="`${i+1}号环，${on?'扣着':'已解下'}${e.legal(board,i)?'，可操作':'，暂不可操作'}`" @click="move(e.move(board,i))"><span class="ring"/><small>第 {{i+1}} 环</small><i v-if="e.legal(board,i)" class="ready-mark">可解</i></button></div><p class="progress">{{removed}} / {{board.count}} 环已解下</p><p class="rule">当前可动的环以朱砂标记。解环与复位都遵循同一规则。</p></div></template>
<style scoped>
.rings{width:min(90vw,520px);min-height:300px;padding:22px 15px;border:1px solid var(--line);border-radius:12px;background:radial-gradient(ellipse at 50% 35%,#fffaf0,#eee4d2);text-align:center}.motto{margin:0 0 25px;color:var(--gray);font:20px var(--brush)}.ring-row{display:flex;justify-content:center;align-items:center;gap:clamp(4px,2vw,13px);flex-wrap:wrap}.ring-row button{position:relative;display:grid;justify-items:center;gap:8px;width:clamp(43px,10vw,62px);padding:8px 1px 4px;background:transparent;color:var(--gray);border:0}.ring{width:clamp(25px,6vw,37px);height:clamp(55px,15vw,91px);border:5px solid #897b65;border-radius:50%;box-shadow:inset 2px 2px 5px #fff9,2px 3px 5px #38261644;transition:.25s}.on .ring{border-color:#a8382b;box-shadow:inset 2px 2px 5px #fff9,2px 3px 5px #38261644,0 0 13px #a8382b44}.ring-row button:disabled{opacity:.58}.ring-row button.legal{cursor:pointer}.ring-row small{font-size:12px}.ready-mark{position:absolute;top:-13px;color:var(--red);font-style:normal;font-size:11px}.progress{margin:25px 0 4px;font:20px var(--brush);color:var(--ink)}.rule{margin:0 auto;max-width:360px;color:var(--gray);font-size:13px}
</style>
