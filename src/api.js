async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok)
    throw new Error(
      "No pudimos cargar los entrenamientos. Inténtalo de nuevo.",
    );
  return response.json();
}
export async function getWorkouts() {
  const data = await request("/api/workouts");
  if (!Array.isArray(data))
    throw new Error("La respuesta del catálogo no es válida.");
  return data;
}
export async function getWorkout(id) {
  const result = await request("/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      operationName: "WorkoutDetail",
      query:
        "query WorkoutDetail($id: ID!) { workout(id: $id) { id title discipline category duration level focus color art description calories equipment exercises { name reps seconds cue } } }",
      variables: { id },
    }),
  });
  if (result.errors?.length || !result.data?.workout)
    throw new Error("No pudimos cargar el detalle del entrenamiento.");
  return result.data.workout;
}
