import { http, graphql, HttpResponse, delay } from "msw";
import { workouts, summaries } from "../data";
export const handlers = [
  http.get("/api/workouts", async () => {
    await delay(100);
    return HttpResponse.json(summaries);
  }),
  graphql.query("WorkoutDetail", async ({ variables }) => {
    await delay(100);
    const workout = workouts.find((item) => item.id === variables.id);
    return workout
      ? HttpResponse.json({ data: { workout } })
      : HttpResponse.json({
          errors: [{ message: "Entrenamiento no encontrado." }],
        });
  }),
];
