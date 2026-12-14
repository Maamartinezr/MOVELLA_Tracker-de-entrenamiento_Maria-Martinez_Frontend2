import { http, graphql, HttpResponse } from "msw";
import { server } from "../mocks/server";
import { getWorkout, getWorkouts } from "../api";
describe("Contratos REST y GraphQL con MSW", () => {
  test("REST entrega el catálogo y GraphQL agrega ejercicios y calorías", async () => {
    const list = await getWorkouts();
    expect(list).toHaveLength(21);
    expect(list[0].exercises).toBeUndefined();
    const detail = await getWorkout(list[0].id);
    expect(detail.exercises).toHaveLength(4);
    expect(detail.calories).toBe(65);
  });
  test("maneja un fallo HTTP", async () => {
    server.use(
      http.get("/api/workouts", () => new HttpResponse(null, { status: 503 })),
    );
    await expect(getWorkouts()).rejects.toThrow("Inténtalo de nuevo");
  });
  test("rechaza un catálogo inválido", async () => {
    server.use(
      http.get("/api/workouts", () => HttpResponse.json({ invalid: true })),
    );
    await expect(getWorkouts()).rejects.toThrow("no es válida");
  });
  test("maneja un id inexistente y la ausencia de datos", async () => {
    await expect(getWorkout("no-existe")).rejects.toThrow("detalle");
    server.use(
      graphql.query("WorkoutDetail", () => HttpResponse.json({ data: {} })),
    );
    await expect(getWorkout("pilates-flow")).rejects.toThrow("detalle");
  });
});
