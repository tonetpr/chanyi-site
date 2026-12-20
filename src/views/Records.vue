<script setup>
import { computed } from "vue";
import {
  Award,
  RotateCcw,
  Download,
  Upload,
  ArrowRight,
} from "lucide-vue-next";
import { ready } from "../data/games";
import { prefs, backup, restore } from "../core/storage";

const stats = computed(() => {
  const entries = Object.entries(prefs.records);
  let totalSteps = 0,
    totalSeconds = 0;
  const byGame = {};
  for (const [k, r] of entries) {
    const id = k.split("-")[0];
    byGame[id] = (byGame[id] || 0) + 1;
    totalSteps += r.steps;
    totalSeconds += r.seconds;
  }
  return {
    cleared: entries.length,
    touched: Object.keys(byGame).length,
    totalSteps,
    totalSeconds,
    byGame,
  };
});

const badges = computed(() => {
  const s = stats.value,
    cats = new Set(ready.filter((g) => s.byGame[g.id]).map((g) => g.category));
  return [
    ["初入禅局", "首次破局通关", s.cleared >= 1],
    ["渐入佳境", "累计破局 10 关", s.cleared >= 10],
    ["胸有丘壑", "累计破局 30 关", s.cleared >= 30],
    ["弈林名宿", "累计破局 80 关", s.cleared >= 80],
    ["登峰造极", "累计破局 150 关", s.cleared >= 150],
    ["四艺兼修", "棋弈、解谜、雅趣、静心各破一关", cats.size >= 4],
    ["博古通今", "涉猎十款以上不同雅戏", s.touched >= 10],
    ["满堂俱明", `全馆 ${ready.length} 款雅戏皆有破局`, s.touched >= ready.length],
    ["华容脱困", "三国华容道通关 5 局", (s.byGame.huarongdao || 0) >= 5],
    [
      "手谈连珠",
      "五子棋与黑白夹棋各胜 3 局",
      (s.byGame.wu || 0) >= 3 && (s.byGame.heibai || 0) >= 3,
    ],
    [
      "九宫通明",
      "九宫数独与水墨数织各破 5 关",
      (s.byGame.jiu || 0) >= 5 && (s.byGame.shu || 0) >= 5,
    ],
    [
      "楚汉争锋",
      "象棋残局与马踏棋盘各破 3 关",
      (s.byGame.xiang || 0) >= 3 && (s.byGame.ma || 0) >= 3,
    ],
  ];
});

function bestOf(id) {
  const list = Object.entries(prefs.records)
    .filter(([k]) => k.startsWith(id + "-"))
    .map(([, r]) => r);
  if (!list.length) return null;
  return {
    count: list.length,
    steps: Math.min(...list.map((r) => r.steps)),
    seconds: Math.min(...list.map((r) => r.seconds)),
  };
}

async function load(e) {
  try {
    if (e.target.files.length && confirm("用备份文件覆盖本机记录和设置？"))
      restore(await e.target.files[0].text());
  } catch {
    alert("备份格式有误");
  }
  e.target.value = "";
}

function clearAll() {
  if (confirm("确定清空本机所有通关记录？此操作不可撤销（建议先导出备份）。")) {
    prefs.records = {};
  }
}
</script>
<template>
  <article class="records-page">
    <div class="line">
      <RouterLink to="/">‹ 返回游艺馆</RouterLink>
      <span>本机离线保存</span>
    </div>
    <h1>弈谱成就</h1>
    <p class="intro">
      诸局破关步数与用时皆存于本机浏览器，可随时导出备份或迁往他机。
    </p>

    <section class="summary">
      <div>
        <strong>{{ stats.cleared }}</strong>
        <span>累计破局（关）</span>
      </div>
      <div>
        <strong>{{ stats.touched }} / {{ ready.length }}</strong>
        <span>涉猎雅戏（款）</span>
      </div>
      <div>
        <strong
          >{{ badges.filter((b) => b[2]).length }} / {{ badges.length }}</strong
        >
        <span>已得朱印（枚）</span>
      </div>
    </section>

    <h2>朱砂印谱</h2>
    <div class="seals-grid">
      <div
        v-for="[title, desc, unlocked] in badges"
        :key="title"
        class="seal-card"
        :class="{ unlocked }"
      >
        <div class="stamp">{{ unlocked ? "印" : "未" }}</div>
        <div>
          <b>{{ title }}</b>
          <small>{{ desc }}</small>
        </div>
      </div>
    </div>

    <div class="line sec-head">
      <h2>各戏修习录</h2>
      <div class="record-actions">
        <button @click="backup"><Download />导出备份</button>
        <button @click="$refs.file.click()"><Upload />导入备份</button>
        <button v-if="stats.cleared" @click="clearAll">
          <RotateCcw />清空记录
        </button>
        <input ref="file" hidden type="file" accept=".json" @change="load" />
      </div>
    </div>

    <div class="ledger">
      <RouterLink
        v-for="(g, i) in ready"
        :key="g.id"
        class="ledger-row"
        :to="'/games/' + g.id"
      >
        <img :src="g.cover || '/' + i + '.webp'" width="54" height="54" alt="" />
        <div class="meta">
          <b
            >{{ g.name }} <small>· {{ g.category }}</small></b
          >
          <span v-if="bestOf(g.id)">
            已破 {{ bestOf(g.id).count }} 关 · 最少 {{ bestOf(g.id).steps }} 步
            · 最快 {{ bestOf(g.id).seconds }} 秒
          </span>
          <span v-else class="muted">尚未开局 · {{ g.desc }}</span>
        </div>
        <span class="go">入局 <ArrowRight /></span>
      </RouterLink>
    </div>
  </article>
</template>
<style scoped>
.records-page {
  max-width: min(820px, 92%);
}
.intro {
  color: var(--gray);
  margin-bottom: 20px;
}
.summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin: 18px 0 28px;
}
.summary div {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 9px;
  padding: 16px 10px;
  text-align: center;
}
.summary strong {
  display: block;
  font: bold clamp(24px, 5vw, 34px) / 1.2 var(--brush);
  color: var(--red);
}
.summary span {
  font-size: 14px;
  color: var(--gray);
}
.seals-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 12px;
  margin: 14px 0 32px;
}
.seal-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  background: var(--card);
  border: 1px dashed var(--line);
  border-radius: 8px;
  opacity: 0.58;
}
.seal-card.unlocked {
  opacity: 1;
  border-style: solid;
  border-color: #c79d6b;
}
.stamp {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border: 2px double var(--gray);
  border-radius: 6px;
  font: bold 20px var(--brush);
  color: var(--gray);
}
.unlocked .stamp {
  border-color: var(--red);
  color: var(--red);
  background: #a8382b10;
  transform: rotate(-6deg);
}
.seal-card b {
  display: block;
  font: bold 18px/1.3 var(--brush);
}
.seal-card small {
  display: block;
  font-size: 13px;
  color: var(--gray);
  line-height: 1.4;
}
.sec-head {
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 10px;
}
.sec-head h2 {
  margin: 0;
}
.record-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  font-size: 15px;
}
.record-actions button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.ledger {
  border-top: 1px solid var(--line);
}
.ledger-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 4px;
  border-bottom: 1px solid var(--line);
  color: var(--ink);
}
.ledger-row:hover {
  background: var(--card);
}
.ledger-row img {
  border-radius: 8px;
  mix-blend-mode: multiply;
}
:global(.night) .ledger-row img {
  mix-blend-mode: normal;
  background: white;
  border-radius: 50%;
}
.meta {
  flex: 1;
  min-width: 0;
  line-height: 1.5;
}
.meta b {
  display: block;
  font: bold 20px var(--brush);
}
.meta b small {
  color: var(--gray);
  font-weight: normal;
  font-size: 15px;
}
.meta span {
  font-size: 14px;
  color: var(--red);
}
.meta span.muted {
  color: var(--gray);
}
.go {
  color: var(--red);
  font-size: 15px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}
@media (max-width: 600px) {
  .summary {
    gap: 8px;
  }
  .summary div {
    padding: 10px 4px;
  }
  .go {
    display: none;
  }
}
</style>
