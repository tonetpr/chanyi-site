export const hint =
  "点选活字木牌或键入四字成语，六试之内寻得谜底。朱红为字位皆合，流金为有此字而异位，墨灰为词中无此字。";
const raw = [
  [
    "画龙点睛",
    "神采收锋处，破壁欲乘云。",
    "笔石飞目锦画睛生成在不上龙妙花金天转添点",
  ],
  [
    "高山流水",
    "弦外知音少，松风涧底鸣。",
    "寡幽流云难风曲空高水知觅明和谷山行音清月",
  ],
  [
    "一叶知秋",
    "微风惊翠影，未霜已觉寒。",
    "兵实流微霜知木春落水著一秋皆华花见风叶草",
  ],
  [
    "胸有成竹",
    "未曾濡墨处，清影已生风。",
    "笔有妙得熟水意先成手心能到在胸竹偶应巧渠",
  ],
  [
    "水落石出",
    "潮平滩影瘦，云散见真容。",
    "澜海云散落真白不枯开明石相波惊烂雾水出大",
  ],
  [
    "柳暗花明",
    "山重疑路尽，转径忽逢春。",
    "柳明水回春别天暗山尽路暖有村花穷峰转开洞",
  ],
  [
    "守株待兔",
    "偶拾林间获，空守旧时根。",
    "坐成止守兔求舟享望渴株缘鱼剑其梅劳待木刻",
  ],
  [
    "刻舟求剑",
    "江流人已远，犹记旧船痕。",
    "求图守兔鼓水刻剑索株胶瑟推舟按骥待柱顺沧",
  ],
  [
    "掩耳盗铃",
    "自谓无声息，旁人早已闻。",
    "好摸天盗欺盖叶龙象掩铃人弥公盲瞒耳自欲彰",
  ],
  [
    "井底之蛙",
    "仰首窥圆碧，浑忘海宇宽。",
    "管豹天自叶海之中坐夜大障井蛙窥观郎一目底",
  ],
  [
    "栩栩如生",
    "庄周梦里蝶，振翅欲离笺。",
    "纸采如妙灵之跃上奕生肖现欲然神栩惟活呼出",
  ],
  [
    "念念不忘",
    "心头常萦绕，岁月未曾消。",
    "想刻于寐牵不思铭骨怀以肠忘暮心耿梦求念朝",
  ],
];
export const riddles = raw.map(([ans, clue, pool]) => [ans, clue, [...pool]]);
export const levels = [
  ...riddles.map((_, i) => "第 " + (i + 1) + " 题"),
  "随机局",
];
export const start = (l = 0) => ({
  l: l < riddles.length ? l : Math.floor(Math.random() * riddles.length),
  words: [],
});
export const win = (b) => b.words.at(-1) === riddles[b.l][0],
  finished = (b) => win(b) || b.words.length === 6;
export function mark(answer, word) {
  const rest = [...answer],
    result = [...word].map((c, i) => {
      if (rest[i] === c) {
        rest[i] = null;
        return 2;
      }
      return 0;
    });
  return [...word].map((c, i) => {
    if (result[i]) return 2;
    const j = rest.indexOf(c);
    if (j < 0) return 0;
    rest[j] = null;
    return 1;
  });
}
export function charStates(b) {
  const ans = riddles[b.l][0],
    map = {};
  for (const w of b.words) {
    const m = mark(ans, w);
    [...w].forEach((c, i) => {
      map[c] = Math.max(map[c] ?? -1, m[i]);
    });
  }
  return map;
}
export function guess(b, w) {
  if (!finished(b) && /^[\u3400-\u9fff]{4}$/.test(w))
    return { ...b, words: [...b.words, w] };
}
