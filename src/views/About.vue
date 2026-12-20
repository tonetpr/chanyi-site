<script setup>
import { ready } from "../data/games";
</script>
<template>
  <article class="about-page">
    <RouterLink to="/">‹ 返回游艺馆</RouterLink>
    <h1>馆藏志 · 关于禅弈</h1>
    <p>
      「禅弈」是一座静心把玩的传统单人益智游艺馆。馆内收录
      <b>{{ ready.length }}</b>
      款古今中外经典的棋弈与巧思雅戏，共设
      {{ ready.reduce((sum, game) => sum + game.levelCount, 0) }}
      道固定关卡，另有 {{ ready.filter((game) => game.hasRandomMode).length }} 款支持随机开局。
    </p>

    <h2>四门雅戏</h2>
    <ul>
      <li>
        <b>棋弈</b
        >：孔明棋、五子棋、黑白夹棋、马踏棋盘、象棋残局、取子制胜——重在审势谋篇，一子定乾坤。
      </li>
      <li>
        <b>解谜</b>：三国华容道、水墨数织、朝代
        2048、九宫数独、洛书移数——重在抽丝剥茧，严丝合缝。
      </li>
      <li>
        <b>雅趣</b
        >：浮屠塔、七巧板、汉兜猜词、巧算廿四、花牌连消——重在灵思巧变，寓教于乐。
      </li>
      <li>
        <b>静心</b
        >：阴阳翻转、枯山水推石、竹涧引泉、节气寻双、古阁燃灯——重在步履从容，澄怀观道。
      </li>
    </ul>

    <h2>便捷操作与离线把玩</h2>
    <ul>
      <li>
        <b>键鼠与触屏</b>：推石、移数与 2048
        均支持键盘方向键与手指滑动；数织与古阁燃灯支持鼠标右键快捷标白；九宫数独支持键盘数字键直填。
      </li>
      <li>
        <b>宣纸与夜墨</b
        >：点击顶栏右上角月牙图标可在温润「宣纸」与护眼「夜墨」主题间切换；喇叭图标可开关木石落子音效。
      </li>
      <li>
        <b>离线安装</b>：全站采用静态预渲染与 PWA
        离线缓存技术，首次访问后断网亦可畅玩，并可通过浏览器菜单「安装应用 /
        添加到主屏幕」。
      </li>
      <li>
        <b>隐私与备份</b
        >：无广告、免注册、不采集任何个人数据。通关步数与朱印成就均保存在本机，可随时在「弈谱成就」页导出
        <code>.json</code> 文件留存。
      </li>
    </ul>

    <h2>DOSBAT 站点</h2>
    <p>禅弈之外，DOSBAT 还整理工程技术知识，并以「观象」呈现东方文化日历与相关内容。</p>
    <div class="sister-links">
      <a href="https://dosbat.com" target="_blank" rel="noopener noreferrer">
        <b>dosbat.com</b><span>工程师知识库 · 技术文章、手册与在线工具 ↗</span>
      </a>
      <a href="https://gx.dosbat.com" target="_blank" rel="noopener noreferrer">
        <b>gx.dosbat.com</b><span>观象 · 东方文化日历、易经、黄历与塔罗 ↗</span>
      </a>
    </div>

    <div class="cta">
      <RouterLink class="red" to="/">步入游艺馆</RouterLink>
      <RouterLink to="/records">查看我的弈谱成就 →</RouterLink>
    </div>
  </article>
</template>
<style scoped>
.about-page ul {
  padding-left: 20px;
}
.about-page li {
  margin: 10px 0;
}
.sister-links {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 15px 0 24px;
}
.sister-links a {
  display: grid;
  gap: 4px;
  padding: 14px 16px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--card);
}
.sister-links a:hover {
  border-color: var(--wood);
}
.sister-links b {
  color: var(--ink);
}
.sister-links span {
  color: var(--gray);
  font-size: 14px;
}
.cta {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 28px;
  flex-wrap: wrap;
}
@media (max-width: 560px) {
  .sister-links {
    grid-template-columns: 1fr;
  }
}
</style>
