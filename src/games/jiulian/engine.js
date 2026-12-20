export const levels = ["三环 · 初解", "五环 · 递进", "七环 · 连扣", "九环 · 终卷"];
export const hint = "依次解下每一环。第一环随时可动；其余环只有在前一环扣上、再前面的环全解下时才能移动。目标是解下所有环。";
export function start(level=0){return {count:[3,5,7,9][level]||3,rings:Array([3,5,7,9][level]||3).fill(true)};}
export function legal(b,i){return i===0|| (b.rings[i-1] && b.rings.slice(0,i-1).every((v)=>!v));}
export function move(b,i){if(!Number.isInteger(i)||i<0||i>=b.count||!legal(b,i))return;const rings=b.rings.slice();rings[i]=!rings[i];return {...b,rings};}
export const win=(b)=>b.rings.every((v)=>!v);
