import { avatars, lifeStages } from "./profile";
export const STORAGE_KEY = "movella-v1";
export const initialState = {
  name: "María",
  avatar: "luna",
  lifeStage: "",
  goal: 3,
  theme: "light",
  favorites: [],
  plan: [],
  sessions: [],
};
export function readState() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!value || typeof value !== "object") return { ...initialState };
    return {
      avatar: avatars.some((item) => item.id === value.avatar)
        ? value.avatar
        : initialState.avatar,
      lifeStage: lifeStages.some((item) => item.id === value.lifeStage)
        ? value.lifeStage
        : "",
      name:
        typeof value.name === "string"
          ? value.name.slice(0, 30)
          : initialState.name,
      goal: [2, 3, 4, 5].includes(value.goal) ? value.goal : 3,
      theme: ["light", "dark", "system"].includes(value.theme)
        ? value.theme
        : "light",
      favorites: Array.isArray(value.favorites)
        ? value.favorites.filter((id) => typeof id === "string")
        : [],
      plan: Array.isArray(value.plan)
        ? value.plan.filter(
            (item) =>
              item &&
              typeof item.id === "string" &&
              /^\d{4}-\d{2}-\d{2}$/.test(item.date),
          )
        : [],
      sessions: Array.isArray(value.sessions)
        ? value.sessions.filter(
            (item) =>
              item &&
              typeof item.id === "string" &&
              Number.isFinite(item.minutes) &&
              item.minutes > 0 &&
              Number.isFinite(Date.parse(item.date)) &&
              ["Pilates", "Calistenia"].includes(item.discipline),
          )
        : [],
    };
  } catch {
    return { ...initialState };
  }
}
export function writeState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
export function localDate(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
export function weekStart(date = new Date()) {
  const start = new Date(date);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  start.setHours(0, 0, 0, 0);
  return start;
}
export function statistics(sessions, now = new Date(), period = "month") {
  const start =
    period === "week"
      ? weekStart(now)
      : new Date(now.getFullYear(), now.getMonth(), 1);
  const filtered = sessions.filter(
    (item) => new Date(item.date) >= start && new Date(item.date) <= now,
  );
  const weekly = sessions.filter(
    (item) =>
      new Date(item.date) >= weekStart(now) && new Date(item.date) <= now,
  );
  const minutes = filtered.reduce((sum, item) => sum + item.minutes, 0);
  const pilates = filtered
    .filter((item) => item.discipline === "Pilates")
    .reduce((sum, item) => sum + item.minutes, 0);
  const bars = Array.from({ length: 4 }, (_, index) => {
    const from = new Date(weekStart(now));
    from.setDate(from.getDate() - (3 - index) * 7);
    const until = new Date(from);
    until.setDate(until.getDate() + 7);
    const items = sessions.filter(
      (item) =>
        new Date(item.date) >= from &&
        new Date(item.date) < until &&
        new Date(item.date) <= now,
    );
    return {
      label: index === 3 ? "Esta sem." : "Hace " + (3 - index) + " sem.",
      Pilates: items
        .filter((item) => item.discipline === "Pilates")
        .reduce((sum, item) => sum + item.minutes, 0),
      Calistenia: items
        .filter((item) => item.discipline === "Calistenia")
        .reduce((sum, item) => sum + item.minutes, 0),
    };
  });
  return {
    total: filtered.length,
    minutes,
    activeDays: new Set(filtered.map((item) => item.date.slice(0, 10))).size,
    weekly: weekly.length,
    pilates: minutes ? Math.round((pilates / minutes) * 100) : 0,
    bars,
  };
}
