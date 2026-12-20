const maps = [
["########", "#  .   #", "#  $   #", "#  @   #", "########"],
["########", "# .  . #", "# $$   #", "#  @   #", "########"],
["########", "# .    #", "# $$ . #", "#  @   #", "########"],
["########", "# .  . #", "#  $  #", "#  $@ #", "########"],
["########", "# . .  #", "# $$  ##", "#  @   #", "########"],
 ["########", "# .  . #", "# $$ . #", "#  $@  #", "########"],
["########", "# . .  #", "# $$  #", "#  @  #", "########"],
["########", "# .  . #", "#  $$  #", "# @    #", "########"],
["########", "# . .  #", "#  $$  #", "# @    #", "########"],
["########", "# .   .#", "# $$   #", "#  @   #", "########"],
["########", "# ..   #", "# $$  ##", "#  @   #", "########"],
["########", "# . .  #", "#  $$  #", "#   @  #", "########"],
];
export const levels = maps.map((_, i) => `运粮棋阵 · 第 ${String(i + 1).padStart(2,"0")} 局`);
export const hint = "用方向键或点击旁边的方向按钮移动。把所有粮车推到仓位（朱点）；粮车只能向前推，不能拉回。";
export function start(level=0) { const rows=maps[level % maps.length], walls=[], goals=[], boxes=[]; let player=0,w=rows[0].length; rows.forEach((row,y)=>[...row].forEach((ch,x)=>{const p=y*w+x;if(ch==="#")walls.push(p);if(ch===".")goals.push(p);if(ch==="$"||ch==="*")boxes.push(p);if(ch==="@")player=p;})); return {w,h:rows.length,walls,goals,boxes,player}; }
export function move(b,dx,dy) {const x=b.player%b.w,y=Math.floor(b.player/b.w),nx=x+dx,ny=y+dy,p=ny*b.w+nx;if(nx<0||nx>=b.w||ny<0||ny>=b.h||b.walls.includes(p))return;let boxes=b.boxes.slice();if(boxes.includes(p)){const q=(ny+dy)*b.w+nx+dx;if(q<0||q>=b.w*b.h||b.walls.includes(q)||boxes.includes(q))return;boxes[boxes.indexOf(p)]=q;}return {...b,player:p,boxes};}
export const win=(b)=>b.goals.every(p=>b.boxes.includes(p));
export function slideDir(b,dx,dy){return move(b,dx,dy);}
