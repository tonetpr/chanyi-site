const patterns = [
[4,3,0,1,2,5,8,7,6,3], [0,1,2,5,8,7,6,3,0,4],
[4,1,0,3,6,7,8,5,2,1], [2,5,8,7,6,3,0,1,2,4],
[4,5,2,1,0,3,6,7,8,5], [6,3,0,1,2,5,8,7,6,4],
[1,2,5,8,7,6,3,0,1,4], [7,8,5,2,1,0,3,6,7,4],
[4,3,0,1,2,5,8,7,6,3,4], [0,3,6,7,8,5,2,1,0,4],
[4,1,2,5,8,7,6,3,0,1], [8,5,2,1,0,3,6,7,8,4],
];
export const levels=patterns.map((_,i)=>`窗格一笔 · 第 ${String(i+1).padStart(2,"0")} 纹`);
export const hint="从一个端点起笔，沿相邻线段行走；每条线只能经过一次。先数每个交点连出的线数，奇数线数的点决定起笔与收笔。";
const xy=(i)=>({x:45+(i%3)*100,y:45+Math.floor(i/3)*100});
export function start(level=0){const path=patterns[level%patterns.length],edges=[];for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i];if(a===b)continue;const key=[Math.min(a,b),Math.max(a,b)].join("-");if(!edges.some(e=>e.key===key))edges.push({a,b,key});}return {edges,used:[],trail:[],nodes:Array.from({length:9},(_,id)=>({id,...xy(id)}))};}
export function move(b,node){if(!Number.isInteger(node)||node<0||node>8)return;if(!b.trail.length){const odd=b.nodes.map(n=>n.id).filter(id=>b.edges.filter(e=>e.a===id||e.b===id).length%2);if(odd.length===2&&!odd.includes(node))return;return {...b,trail:[node]};}if(node===b.trail.at(-1))return;const prev=b.trail.at(-1),edge=b.edges.find(e=>(e.a===prev&&e.b===node)||(e.b===prev&&e.a===node));if(!edge||b.used.includes(edge.key))return;return {...b,trail:[...b.trail,node],used:[...b.used,edge.key]};}
export const win=(b)=>b.used.length===b.edges.length;
