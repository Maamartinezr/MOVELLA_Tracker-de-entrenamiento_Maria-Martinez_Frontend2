import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProfileForm from "../components/ProfileForm";
import App from "../App";
import { initialState, STORAGE_KEY, readState } from "../storage";
test("presenta seis avatares y guarda la elección junto con el momento vital", async () => {
  const user = userEvent.setup();
  const save = jest.fn();
  render(<ProfileForm state={initialState} onSave={save} />);
  expect(
    within(screen.getByRole("group", { name: "Elige tu avatar" })).getAllByRole(
      "radio",
    ),
  ).toHaveLength(6);
  await user.click(screen.getByRole("radio", { name: "Sol", exact: true }));
  await user.click(
    screen.getByRole("radio", {
      name: "Nunca se pierde la niñez",
      exact: true,
    }),
  );
  expect(
    screen.getByRole("radio", { name: "Nunca se pierde la niñez" }),
  ).toHaveAccessibleDescription("+60");
  await user.clear(screen.getByLabelText("¿Quién quieres ser hoy?"));
  await user.type(
    screen.getByLabelText("¿Quién quieres ser hoy?"),
    "  Valentina  ",
  );
  await user.click(screen.getByRole("button", { name: "Guardar cambios" }));
  expect(save).toHaveBeenCalledWith({
    name: "Valentina",
    goal: 3,
    theme: "light",
    avatar: "sol",
    lifeStage: "ninez",
  });
});
test("las seis etapas tienen la descripción solicitada y permiten no elegir", async () => {
  const user = userEvent.setup();
  const save = jest.fn();
  render(<ProfileForm state={initialState} onSave={save} />);
  const choices = [
    ["Juguetona", "Niñas y Adolescentes"],
    ["Gimnasta enérgica", "Activas en el ritmo"],
    ["Trabajadora activa", "Buscando moverme más"],
    ["SuperMamá", "Poderosa en movimiento"],
    ["Nunca se pierde la niñez", "+60"],
    ["Inmortal", "¡Todas queremos ser tú!"],
  ];
  for (const [name, description] of choices) {
    const option = screen.getByRole("radio", { name, exact: true });
    await user.click(option);
    expect(option).toBeChecked();
    expect(option).toHaveAccessibleDescription(description);
  }
  await user.click(
    screen.getByRole("button", { name: "Prefiero no elegir por ahora" }),
  );
  expect(
    within(
      screen.getByRole("group", {
        name: "¿En qué momento de la vida floreces?",
      }),
    )
      .getAllByRole("radio")
      .every((radio) => !radio.checked),
  ).toBe(true);
  await user.click(screen.getByRole("button", { name: "Guardar cambios" }));
  expect(save.mock.calls[0][0].lifeStage).toBe("");
});
test("migra perfiles anteriores y descarta identificadores no válidos", () => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ name: "María", goal: 3, theme: "light" }),
  );
  expect(readState()).toMatchObject({ avatar: "luna", lifeStage: "" });
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ...initialState,
      avatar: "desconocido",
      lifeStage: "incorrecto",
    }),
  );
  expect(readState()).toMatchObject({ avatar: "luna", lifeStage: "" });
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ...initialState,
      avatar: "violeta",
      lifeStage: "inmortal",
    }),
  );
  expect(readState()).toMatchObject({
    avatar: "violeta",
    lifeStage: "inmortal",
  });
});
test("persiste el perfil completo y cancelar conserva las elecciones guardadas", async () => {
  const user = userEvent.setup();
  render(<App />);
  await screen.findByRole("button", { name: "Ver Pilates para conectar" });
  await user.click(
    screen.getByRole("button", { name: "Mi perfil", exact: true }),
  );
  await user.click(screen.getByRole("radio", { name: "Brisa", exact: true }));
  await user.click(
    screen.getByRole("radio", { name: "SuperMamá", exact: true }),
  );
  await user.click(screen.getByRole("button", { name: "Guardar cambios" }));
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toMatchObject({
    avatar: "brisa",
    lifeStage: "supermama",
  });
  await user.click(
    screen.getByRole("button", { name: "Mi perfil", exact: true }),
  );
  expect(
    screen.getByRole("radio", { name: "Brisa", exact: true }),
  ).toBeChecked();
  expect(
    screen.getByRole("radio", { name: "SuperMamá", exact: true }),
  ).toBeChecked();
  await user.click(screen.getByRole("radio", { name: "Aurora", exact: true }));
  await user.click(
    screen.getByRole("button", { name: "Prefiero no elegir por ahora" }),
  );
  await user.click(screen.getByRole("button", { name: "Cerrar ventana" }));
  await user.click(
    screen.getByRole("button", { name: "Mi perfil", exact: true }),
  );
  expect(
    screen.getByRole("radio", { name: "Brisa", exact: true }),
  ).toBeChecked();
  expect(
    screen.getByRole("radio", { name: "SuperMamá", exact: true }),
  ).toBeChecked();
});
