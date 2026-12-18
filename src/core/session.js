import { ref, computed, provide, inject, onUnmounted, watch } from "vue";
import { play } from "./audio";
import { prefs } from "./storage";
export function session(id) {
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
  function reset(random = false) {
    clearInterval(timer);
    seconds.value = 0;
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
    reset(true);
  }
  watch(level, () => reset(true));
  function move(next) {
    if (!next || won.value) return;
    selected.value = null;
    if (!steps.value) timer = setInterval(() => seconds.value++, 1000);
    history.value.push(next);
    won.value = engine.win(next);
    if (won.value) {
      clearInterval(timer);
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
    history.value.pop();
    selected.value = null;
    if (!steps.value) reset();
    else if (won.value) {
      won.value = false;
      timer = setInterval(() => seconds.value++, 1000);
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
