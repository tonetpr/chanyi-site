import { ref, computed, provide, inject, onUnmounted, watch } from "vue";
import { play } from "./audio";
import { prefs } from "./storage";
export function session(id, requestedLevel = null) {
  const history = ref([]),
    board = computed(() => history.value.at(-1)),
    steps = computed(() => history.value.length - 1),
    level = ref(0),
    levels = ref([]),
    seconds = ref(0),
    won = ref(false),
    note = ref(""),
    hint = ref(""),
    selected = ref(null);
  let engine, timer;
  const key = computed(() => id + "-" + level.value);
  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => seconds.value++, 1000);
  }
  function reset(random = false) {
    clearInterval(timer);
    seconds.value = 0;
    note.value = "";
    won.value = false;
    selected.value = null;
    history.value = [
      random === true || !board.value
        ? engine.start(level.value)
        : history.value[0],
    ];
  }
  function setup(e) {
    engine = e;
    levels.value = e.levels;
    hint.value = e.hint;
    const remembered = Number.isSafeInteger(prefs.lastLevels[id])
      ? prefs.lastLevels[id]
      : 0;
    const initial = Number.isSafeInteger(requestedLevel)
      ? requestedLevel
      : remembered;
    level.value = Math.max(0, Math.min(initial, e.levels.length - 1));
    prefs.lastGame = id;
    prefs.lastLevels[id] = level.value;
    reset(true);
  }
  watch(level, () => {
    reset(true);
    prefs.lastGame = id;
    prefs.lastLevels[id] = level.value;
  });
  function over() {
    return won.value || engine.finished?.(board.value);
  }
  function move(next) {
    if (!next || over()) return;
    selected.value = null;
    const first = !steps.value;
    history.value.push(next);
    won.value = engine.win(next);
    if (over()) clearInterval(timer);
    else if (first) startTimer();
    if (won.value) {
      const old = prefs.records[key.value];
      prefs.records[key.value] = {
        steps: Math.min(old?.steps ?? Infinity, steps.value),
        seconds: Math.min(old?.seconds ?? Infinity, seconds.value),
      };
    }
    play(won.value ? "win" : engine.sound);
  }
  function undo() {
    if (!steps.value) return;
    const ended = over();
    history.value.pop();
    selected.value = null;
    if (!steps.value) reset();
    else if (ended) {
      won.value = false;
      startTimer();
    }
  }
  onUnmounted(() => clearInterval(timer));
  provide("session", { board, setup, move, selected, note, level });
  return { level, levels, seconds, steps, won, note, hint, reset, undo, key };
}
export function useBoard(engine) {
  const s = inject("session");
  s.setup(engine);
  return s;
}
