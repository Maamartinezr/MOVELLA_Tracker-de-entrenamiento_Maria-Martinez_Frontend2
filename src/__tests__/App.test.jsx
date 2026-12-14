import { render, screen, within, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, graphql, HttpResponse, delay } from "msw";
import App from "../App";
import { server } from "../mocks/server";
import { STORAGE_KEY, initialState, localDate } from "../storage";
const nav = (label) =>
  within(
    screen.getByRole("navigation", { name: "Navegación principal" }),
  ).getByRole("button", { name: label });
async function ready() {
  await screen.findByRole("button", { name: "Ver Pilates para conectar" });
}
async function detail(user) {
  await user.click(
    screen.getByRole("button", { name: "Ver Pilates para conectar" }),
  );
  await within(screen.getByRole("dialog")).findByRole("heading", {
    name: "Pilates para conectar",
  });
}
test("inicio, menú contraíble, atajos de disciplinas y retorno", async () => {
  const user = userEvent.setup();
  render(<App />);
  await ready();
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Hola, María",
  );
  await user.click(screen.getByLabelText("Contraer menú"));
  expect(screen.getByLabelText("Expandir menú")).toBeInTheDocument();
  await user.click(screen.getByLabelText("Expandir menú"));
  await user.click(screen.getByRole("button", { name: /CONECTA Y FLUYE/ }));
  expect(screen.getAllByRole("article")).toHaveLength(12);
  await user.click(nav("Inicio"));
  await user.click(screen.getByRole("button", { name: /DESCUBRE TU FUERZA/ }));
  expect(screen.getAllByRole("article")).toHaveLength(9);
  await user.click(nav("Inicio"));
  await user.click(screen.getByRole("button", { name: "Ver entrenamientos" }));
  expect(screen.getAllByRole("article")).toHaveLength(21);
  await user.click(nav("Inicio"));
  await user.click(screen.getByRole("button", { name: "Ver mi progreso" }));
  expect(screen.getByText("Tu historia empieza contigo")).toBeInTheDocument();
  await user.click(
    screen.getByRole("button", { name: "Elegir mi primera rutina" }),
  );
  expect(screen.getAllByRole("article")).toHaveLength(21);
});
test("combina búsqueda, filtros de nivel/duración, favoritos y vacío recuperable", async () => {
  const user = userEvent.setup();
  render(<App />);
  await ready();
  await user.click(
    screen.getByRole("button", { name: "Encuentra tu entrenamiento" }),
  );
  await user.click(
    screen.getByLabelText("Guardar en favoritos: Pilates para conectar"),
  );
  await user.click(
    screen.getByRole("button", { name: "Favoritos", exact: true }),
  );
  expect(screen.getAllByRole("article")).toHaveLength(1);
  await user.click(
    screen.getByLabelText("Quitar de favoritos: Pilates para conectar"),
  );
  expect(screen.getByText("Probemos con otro movimiento")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Limpiar filtros" }));
  await user.selectOptions(screen.getByLabelText("Nivel"), "Intermedio");
  await user.selectOptions(screen.getByLabelText("Duración"), "long");
  expect(screen.getAllByRole("article")).toHaveLength(2);
  await user.type(screen.getByLabelText("Buscar entrenamientos"), "centro");
  expect(screen.getAllByRole("article")).toHaveLength(1);
  await user.selectOptions(screen.getByLabelText("Duración"), "short");
  expect(screen.queryAllByRole("article")).toHaveLength(0);
  await user.click(screen.getByRole("button", { name: "Limpiar filtros" }));
  await user.click(
    screen.getByRole("button", { name: "Calistenia", exact: true }),
  );
  expect(screen.getAllByRole("article")).toHaveLength(9);
  await user.click(
    screen.getByRole("button", { name: "Pilates", exact: true }),
  );
  expect(screen.getAllByRole("article")).toHaveLength(12);
});
test("detalle GraphQL, plan, duplicados, listado y eliminación", async () => {
  const user = userEvent.setup();
  render(<App />);
  await ready();
  await detail(user);
  expect(screen.getByText("65 kcal aprox.")).toBeInTheDocument();
  expect(screen.getByText("10 repeticiones")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Agregar al plan" }));
  expect(screen.getByText("Rutina agregada a tu plan.")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Agregar al plan" }));
  expect(
    screen.getByText("Esta rutina ya está en tu plan para ese día."),
  ).toBeInTheDocument();
  await user.click(screen.getByLabelText("Cerrar ventana"));
  await user.click(nav("Mi plan"));
  expect(
    screen.getByRole("heading", { name: "Pilates para conectar" }),
  ).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Ver entrenamiento" }));
  await screen.findByText("Tu secuencia de hoy");
  await user.click(screen.getByLabelText("Cerrar ventana"));
  await user.click(
    screen.getByLabelText("Quitar del plan: Pilates para conectar"),
  );
  expect(
    screen.getByText("Regálate un momento esta semana"),
  ).toBeInTheDocument();
  await user.click(
    screen.getByRole("button", { name: "Explorar entrenamientos" }),
  );
  expect(screen.getAllByRole("article")).toHaveLength(21);
  await user.click(nav("Mi plan"));
  await user.click(screen.getByRole("button", { name: "Elegir rutina" }));
  expect(screen.getByLabelText("Buscar entrenamientos")).toBeInTheDocument();
});
test("sesión completa genera progreso real y elimina el plan de hoy", async () => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ...initialState,
      plan: [{ id: "pilates-flow", date: localDate() }],
    }),
  );
  const user = userEvent.setup();
  render(<App />);
  await ready();
  await detail(user);
  await user.click(
    screen.getByRole("button", { name: "Comenzar entrenamiento" }),
  );
  expect(
    screen.getByRole("heading", { name: "Respiración consciente" }),
  ).toBeInTheDocument();
  for (let i = 0; i < 3; i++)
    await user.click(
      screen.getByRole("button", { name: "Siguiente ejercicio" }),
    );
  await user.click(
    screen.getByRole("button", { name: "Finalizar entrenamiento" }),
  );
  expect(
    screen.getByText("¡Lo hiciste! Tu sesión quedó registrada."),
  ).toBeInTheDocument();
  expect(screen.getByText("Completado")).toBeInTheDocument();
  await user.selectOptions(
    screen.getByLabelText("Período del progreso"),
    "week",
  );
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY)).sessions).toHaveLength(
    1,
  );
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY)).plan).toHaveLength(0);
});
test("salida de una sesión: volver o salir sin registrar", async () => {
  const user = userEvent.setup();
  render(<App />);
  await ready();
  await detail(user);
  await user.click(
    screen.getByRole("button", { name: "Comenzar entrenamiento" }),
  );
  await user.click(screen.getByRole("button", { name: "Siguiente ejercicio" }));
  await user.click(screen.getByLabelText("Cerrar ventana"));
  await user.click(screen.getByRole("button", { name: "Seguir entrenando" }));
  expect(screen.getByRole("timer")).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Puente de glúteos" }),
  ).toBeInTheDocument();
  await user.click(screen.getByLabelText("Cerrar ventana"));
  await user.click(screen.getByRole("button", { name: "Salir sin guardar" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY)).sessions).toHaveLength(
    0,
  );
});
test("perfil, meta y modo oscuro persisten", async () => {
  const user = userEvent.setup();
  render(<App />);
  await ready();
  await user.click(screen.getByLabelText("Mi perfil"));
  await user.clear(screen.getByLabelText("¿Quién quieres ser hoy?"));
  await user.type(screen.getByLabelText("¿Quién quieres ser hoy?"), "Ana");
  await user.selectOptions(
    screen.getByLabelText("Tu meta de sesiones por semana"),
    "2",
  );
  await user.selectOptions(screen.getByLabelText("Apariencia"), "dark");
  await user.click(screen.getByRole("button", { name: "Guardar cambios" }));
  expect(document.documentElement.dataset.theme).toBe("dark");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Ana");
  await user.click(screen.getByRole("button", { name: "Configuración" }));
  await user.selectOptions(screen.getByLabelText("Apariencia"), "system");
  await user.click(screen.getByRole("button", { name: "Guardar cambios" }));
  expect(document.documentElement.dataset.theme).toBe("light");
  await user.click(screen.getByLabelText("Abrir mi perfil"));
  fireEvent(
    screen.getByRole("dialog"),
    new Event("cancel", { cancelable: true }),
  );
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
test("fallos REST y detalle GraphQL permiten reintentar", async () => {
  server.use(
    http.get("/api/workouts", () => new HttpResponse(null, { status: 500 })),
  );
  const user = userEvent.setup();
  render(<App />);
  await screen.findByRole("alert");
  server.resetHandlers();
  await user.click(screen.getByRole("button", { name: "Reintentar" }));
  await ready();
  server.use(
    graphql.query("WorkoutDetail", () =>
      HttpResponse.json({ errors: [{ message: "fallo" }] }),
    ),
  );
  await user.click(
    screen.getByRole("button", { name: "Ver Pilates para conectar" }),
  );
  await screen.findByRole("alert");
  server.resetHandlers();
  await user.click(screen.getByRole("button", { name: "Reintentar detalle" }));
  await screen.findByText("Tu secuencia de hoy");
});
test("respuesta tardía no reabre detalle cerrado y el almacenamiento bloqueado se informa", async () => {
  jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("lleno");
  });
  server.use(
    graphql.query("WorkoutDetail", async () => {
      await delay(200);
      return HttpResponse.json({ errors: [{ message: "tarde" }] });
    }),
  );
  const user = userEvent.setup();
  render(<App />);
  await ready();
  expect(screen.getByRole("alert")).toHaveTextContent("No se pueden guardar");
  await user.click(
    screen.getByRole("button", { name: "Ver Pilates para conectar" }),
  );
  await user.click(screen.getByLabelText("Cerrar ventana"));
  await act(() => new Promise((resolve) => setTimeout(resolve, 250)));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
test("navegación móvil y plan ordenado con varias fechas", async () => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ...initialState,
      plan: [
        { id: "fuerza-base", date: "2026-12-20" },
        { id: "pilates-flow", date: "2026-12-15" },
      ],
    }),
  );
  const user = userEvent.setup();
  render(<App />);
  await ready();
  await user.click(
    within(
      screen.getByRole("navigation", { name: "Navegación móvil" }),
    ).getByRole("button", { name: "Mi plan" }),
  );
  expect(screen.getAllByRole("article")[0]).toHaveTextContent(
    "Pilates para conectar",
  );
});
