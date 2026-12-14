import { workouts, summaries } from "../data";
import { getWorkouts, getWorkout } from "../api";
describe("Distribución del catálogo acordada", () => {
  test("incluye 21 rutinas con identificadores únicos: 9 de calistenia y 12 de pilates", () => {
    expect(workouts).toHaveLength(21);
    expect(new Set(workouts.map((item) => item.id)).size).toBe(21);
    expect(
      workouts.filter((item) => item.discipline === "Calistenia"),
    ).toHaveLength(9);
    expect(
      workouts.filter((item) => item.discipline === "Pilates"),
    ).toHaveLength(12);
    for (const discipline of ["Pilates", "Calistenia"]) {
      const base = workouts.filter(
        (item) => item.discipline === discipline && !item.extra,
      );
      for (const level of ["Principiante", "Intermedio", "Avanzado"]) {
        expect(base.filter((item) => item.level === level)).toHaveLength(
          discipline === "Pilates" ? 3 : 2,
        );
      }
      const extras = workouts.filter(
        (item) => item.discipline === discipline && item.extra,
      );
      expect(extras).toHaveLength(3);
      expect(extras.every((item) => item.duration > 20)).toBe(true);
      expect(
        extras.filter((item) => item.level === "Principiante"),
      ).toHaveLength(2);
      expect(extras.filter((item) => item.level === "Avanzado")).toHaveLength(
        1,
      );
    }
  });
  test("todas las rutinas tienen detalles y una ilustración de su disciplina", async () => {
    const list = await getWorkouts();
    expect(list).toEqual(summaries);
    for (const item of list) {
      const detail = await getWorkout(item.id);
      expect(detail.id).toBe(item.id);
      expect(detail.exercises.length).toBeGreaterThanOrEqual(4);
      expect(
        detail.art.startsWith(
          detail.discipline === "Pilates" ? "pilates-" : "calisthenics-",
        ),
      ).toBe(true);
      expect(
        detail.exercises.every(
          (step) => step.name && step.reps && step.seconds > 0 && step.cue,
        ),
      ).toBe(true);
    }
  });
});
