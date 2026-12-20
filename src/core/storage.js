import { reactive, watch } from "vue";
export const prefs = reactive({
  night: false,
  sound: true,
  records: {},
  lastGame: null,
  lastLevels: {},
});
const key = "zen-play-v1";
export function restore(raw) {
  const {
    night,
    sound,
    records,
    lastGame = null,
    lastLevels = {},
  } = JSON.parse(raw);
  if (
    typeof night !== "boolean" ||
    typeof sound !== "boolean" ||
    !records ||
    typeof records !== "object" ||
    Array.isArray(records) ||
    Object.entries(records).some(
      ([k, r]) =>
        !/^\w+-\d+$/.test(k) ||
        ![r.steps, r.seconds].every((n) => Number.isSafeInteger(n) && n >= 0),
    ) ||
    !(lastGame === null || (typeof lastGame === "string" && /^\w+$/.test(lastGame))) ||
    !lastLevels ||
    typeof lastLevels !== "object" ||
    Array.isArray(lastLevels) ||
    Object.entries(lastLevels).some(
      ([id, level]) => !/^\w+$/.test(id) || !Number.isSafeInteger(level) || level < 0,
    )
  )
    throw Error();
  Object.assign(prefs, { night, sound, records, lastGame, lastLevels });
}
export function init() {
  try {
    restore(localStorage.getItem(key));
  } catch {}
  watch(
    prefs,
    () => {
      document.documentElement.classList.toggle("night", prefs.night);
      try {
        localStorage.setItem(key, JSON.stringify(prefs));
      } catch {}
    },
    { immediate: true },
  );
}
export function backup() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(prefs)], { type: "application/json" }),
  );
  a.download = "禅弈.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
export function best(id) {
  return Object.entries(prefs.records)
    .filter(([k]) => k.startsWith(id + "-"))
    .map(([, r]) => r)
    .sort((a, b) => a.steps - b.steps)[0];
}
