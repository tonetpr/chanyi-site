<script setup>
import { GitBranch, ArrowUpRight, Puzzle, Layers3, CalendarDays } from "lucide-vue-next";
import { ready } from "../data/games";

const totalLevels = ready.reduce((sum, game) => sum + game.levelCount, 0);
const randomModes = ready.filter((game) => game.hasRandomMode).length;
const workflow = "https://github.com/tonetpr/chanyi-site/actions/workflows/pages.yml";
</script>

<template>
  <article class="updates-page">
    <div class="line"><RouterLink to="/">‹ 返回游艺馆</RouterLink><a :href="workflow" target="_blank" rel="noopener noreferrer">GitHub Actions <ArrowUpRight /></a></div>
    <p class="eyebrow">馆务札记 · SITE NOTES</p>
    <h1>馆务与发布记录</h1>
    <p class="intro">新游、关卡与交互调整会记在这里。构建和发布的实时状态、运行日志可在 GitHub Actions 查看。</p>

    <div class="update-stats">
      <div><strong>{{ ready.length }}</strong><span>款可玩游戏</span></div>
      <div><strong>{{ totalLevels }}</strong><span>道固定关卡</span></div>
      <div><strong>{{ randomModes }}</strong><span>款含随机玩法</span></div>
    </div>

    <section class="note-list" aria-label="近期内容更新">
      <RouterLink class="note-row" to="/games/quzi">
        <span class="note-icon"><Puzzle /></span>
        <span class="note-body"><small>新游入馆</small><b>取子制胜 · 24 局</b><em>加入与电脑轮流取子的策略游戏。每局可取数量受限，练习用尼姆和判断先手。</em></span>
        <ArrowUpRight class="note-arrow" />
      </RouterLink>
      <RouterLink class="note-row" to="/games/qiao">
        <span class="note-icon"><Puzzle /></span>
        <span class="note-body"><small>交互调整</small><b>七巧板加入拖曳拼放</b><em>可把木片拖向剪影，也保留点选、旋转与参考暗线操作。</em></span>
        <ArrowUpRight class="note-arrow" />
      </RouterLink>
      <RouterLink class="note-row" to="/games/leiyin">
        <span class="note-icon"><Layers3 /></span>
        <span class="note-body"><small>新游入馆</small><b>雷隐九宫 · 12 道关卡</b><em>新增电脑右键插旗、移动端插旗模式与逐步加密的雷区。</em></span>
        <ArrowUpRight class="note-arrow" />
      </RouterLink>
      <RouterLink class="note-row" to="/daily">
        <span class="note-icon"><CalendarDays /></span>
        <span class="note-body"><small>每日挑战</small><b>新增 14 日题目回看</b><em>每日轮换固定关卡，可从馆务导航进入并重玩最近两周题目。</em></span>
        <ArrowUpRight class="note-arrow" />
      </RouterLink>
      <RouterLink class="note-row" to="/games/jiulian">
        <span class="note-icon"><Puzzle /></span>
        <span class="note-body"><small>新游入馆</small><b>九连环 · 三、五、七、九环</b><em>按前环与前序环的扣合状态解环，体验逐层展开的古典器物谜题。</em></span>
        <ArrowUpRight class="note-arrow" />
      </RouterLink>
      <RouterLink class="note-row" to="/games/yibi">
        <span class="note-icon"><Layers3 /></span>
        <span class="note-body"><small>新游入馆</small><b>窗格一笔 · 12 幅纹样</b><em>从奇点判断起笔处，沿相邻线段一笔走完窗格图案。</em></span>
        <ArrowUpRight class="note-arrow" />
      </RouterLink>
      <a class="note-row deployment-row" :href="workflow" target="_blank" rel="noopener noreferrer">
        <span class="note-icon"><GitBranch /></span>
        <span class="note-body"><small>自动部署</small><b>GitHub Pages 发布工作流</b><em>每次推送到 main 后自动构建并部署。点开查看最近运行、构建步骤和部署日志。</em></span>
        <ArrowUpRight class="note-arrow" />
      </a>
    </section>

    <RouterLink class="back-link" to="/">返回游艺馆，继续入局 →</RouterLink>
  </article>
</template>

<style scoped>
.updates-page { max-width:min(780px,94%); }
.eyebrow { margin:18px 0 2px; color:var(--red); font-size:13px; letter-spacing:.14em; }
.intro { margin:8px 0 21px; color:var(--gray); }
.line a:last-child { display:inline-flex; align-items:center; gap:4px; font-size:14px; }
.line a svg { width:16px; height:16px; }
.update-stats { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin:20px 0 28px; }
.update-stats div { display:grid; justify-items:center; gap:2px; padding:12px; border:1px solid var(--line); border-radius:7px; background:var(--card); }
.update-stats strong { color:var(--red); font: bold 26px/1.25 var(--brush); }
.update-stats span { color:var(--gray); font-size:13px; }
.note-list { border-top:1px solid var(--line); }
.note-row { display:flex; align-items:center; gap:15px; padding:17px 8px; border-bottom:1px solid var(--line); color:var(--ink); }
.note-row:hover { background:var(--card); }
.note-icon { display:grid; flex:0 0 40px; width:40px; height:40px; place-items:center; border:1px solid var(--line); border-radius:8px; color:var(--red); background:var(--card); }
.note-icon svg { width:19px; height:19px; }
.note-body { display:grid; min-width:0; flex:1; line-height:1.5; }
.note-body small { color:var(--red); font-size:12px; }
.note-body b { font: bold 18px/1.45 var(--brush); }
.note-body em { color:var(--gray); font-size:14px; font-style:normal; }
.note-arrow { flex:0 0 18px; width:18px; color:var(--gray); }
.back-link { display:inline-block; margin-top:22px; color:var(--red); }
@media(max-width:560px) { .note-row { align-items:flex-start; gap:10px; padding:14px 3px; }.note-icon { flex-basis:34px; width:34px; height:34px; }.note-body b { font-size:17px; }.note-body em { font-size:13px; }.note-arrow { display:none; }.update-stats { gap:6px; }.update-stats div { padding:9px 3px; }.update-stats strong { font-size:23px; } }
</style>
