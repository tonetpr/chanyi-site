import { prefs } from "./storage";
let ctx;
export function play(kind = "wood") {
  if (!prefs.sound || !window.AudioContext) return;
  ctx ??= new AudioContext();
  ctx.resume();
  const win = kind === "win",
    jade = kind === "jade";
  for (const [i, f] of (win
    ? [523, 784, 1046]
    : jade
      ? [1140, 1860]
      : [340, 504]
  ).entries()) {
    const t = ctx.currentTime + (win ? i * 0.18 : 0),
      osc = ctx.createOscillator(),
      gain = ctx.createGain();
    osc.frequency.setValueAtTime(f, t);
    if (!win && !jade)
      osc.frequency.exponentialRampToValueAtTime(f * 0.5, t + 0.06);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.12, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      t + (win ? 1.6 : jade ? 0.34 : 0.12),
    );
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 2);
  }
}
