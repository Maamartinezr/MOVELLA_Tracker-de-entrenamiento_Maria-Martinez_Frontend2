import {
  readState,
  writeState,
  STORAGE_KEY,
  initialState,
  localDate,
  weekStart,
  statistics,
} from "../storage";
test("lee valores iniciales, guarda y recupera un perfil", () => {
  expect(readState()).toEqual(initialState);
  expect(writeState({ ...initialState, name: "Ana" })).toBe(true);
  expect(readState().name).toBe("Ana");
});
test("tolera JSON corrupto y valida cada campo", () => {
  localStorage.setItem(STORAGE_KEY, "{bad");
  expect(readState()).toEqual(initialState);
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      name: 42,
      goal: 90,
      theme: "bad",
      favorites: [false, "a"],
      plan: [null, { id: "x", date: "2026-12-14" }, { id: false, date: "bad" }],
      sessions: [null, { id: "x", minutes: -1, date: "bad" }],
    }),
  );
  expect(readState()).toEqual({
    ...initialState,
    favorites: ["a"],
    plan: [{ id: "x", date: "2026-12-14" }],
  });
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      name: "x".repeat(40),
      goal: 5,
      theme: "system",
      plan: false,
      favorites: false,
      sessions: false,
    }),
  );
  expect(readState().name).toHaveLength(30);
  expect(readState().goal).toBe(5);
  expect(readState().theme).toBe("system");
});
test("reporta almacenamiento bloqueado al leer o escribir", () => {
  jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("bloqueado");
  });
  expect(readState()).toEqual(initialState);
  jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("lleno");
  });
  expect(writeState(initialState)).toBe(false);
});
test("fechas locales y semana que empieza el lunes", () => {
  expect(localDate(new Date(2026, 11, 14))).toBe("2026-12-14");
  expect(weekStart(new Date(2026, 11, 20)).getDate()).toBe(14);
  expect(localDate()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(weekStart()).toBeInstanceOf(Date);
});
test("calcula progreso real, excluye sesiones futuras y diferencia períodos", () => {
  const now = new Date("2026-12-16T18:00:00Z");
  const sessions = [
    {
      id: "a",
      date: "2026-12-15T12:00:00Z",
      discipline: "Pilates",
      minutes: 10,
    },
    {
      id: "b",
      date: "2026-12-15T14:00:00Z",
      discipline: "Calistenia",
      minutes: 20,
    },
    {
      id: "c",
      date: "2026-12-08T12:00:00Z",
      discipline: "Pilates",
      minutes: 30,
    },
    {
      id: "d",
      date: "2026-12-30T12:00:00Z",
      discipline: "Pilates",
      minutes: 50,
    },
  ];
  const result = statistics(sessions, now);
  expect(result.total).toBe(3);
  expect(result.minutes).toBe(60);
  expect(result.activeDays).toBe(2);
  expect(result.weekly).toBe(2);
  expect(result.pilates).toBe(67);
  expect(result.bars[3].Calistenia).toBe(20);
  expect(statistics(sessions, now, "week").minutes).toBe(30);
  expect(statistics([]).pilates).toBe(0);
  writeState({ ...initialState, sessions });
  expect(readState().sessions).toHaveLength(4);
});
