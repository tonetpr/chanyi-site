export const games = [
  [
    "huarongdao",
    "三国华容道",
    "解谜",
    "移将挪兵，助曹操脱困",
    "两隙相随，如何让出中路",
  ],
  [
    "kongmingqi",
    "孔明棋",
    "棋弈",
    "隔子跳吃，独留一子",
    "从中心出发的三次跳吃",
  ],
  [
    "yinyang",
    "阴阳翻转",
    "静心",
    "黑白相生，化阳为阴",
    "逐行追白，解开连锁翻转",
  ],
  ["fututa", "浮屠塔", "雅趣", "层层移塔，复立彼岸", "三层七步，读懂递归"],
  ["qiao", "七巧板", "雅趣"],
  ["shu", "水墨数织", "解谜"],
  ["shi", "枯山水推石", "静心"],
  ["chao", "朝代 2048", "解谜"],
  ["han", "汉兜（成语猜词）", "雅趣"],
  ["wu", "五子棋（手谈）", "棋弈"],
].map(([id, name, category, desc, title]) => ({
  id,
  name,
  category,
  desc,
  title,
  status: title ? "ready" : "coming",
}));
export const ready = games.filter((g) => g.status === "ready");
