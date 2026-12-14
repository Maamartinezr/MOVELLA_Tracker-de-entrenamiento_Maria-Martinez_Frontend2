const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
describe("Capturas complementarias para el informe Word", () => {
  it("registra catálogo, filtros, guía y progreso del aplicativo", () => {
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
    cy.get(".workout-card").should("have.length", 3);
    cy.get(".sidebar nav").contains("button", "Entrenar").click();
    cy.get(".workout-card").should("have.length", 21);
    cy.screenshot("08-catalogo", { capture: "viewport" });
    cy.get(".filter-tabs").contains("button", "Pilates").click();
    cy.get('select[aria-label="Nivel"]').select("Principiante");
    cy.get('select[aria-label="Duración"]').select("short");
    cy.get('input[type="search"]').type("conectar");
    cy.get(
      'button[aria-label="Guardar en favoritos: Pilates para conectar"]',
    ).click();
    cy.get(".favorites-filter").click();
    cy.get(".workout-card").should("have.length", 1);
    cy.screenshot("09-filtros-favoritos", { capture: "viewport" });
    cy.get('button[aria-label="Ver Pilates para conectar"]').click();
    cy.contains("Tu secuencia de hoy").should("exist").scrollIntoView();
    cy.get(".exercise-list").should("contain", "10 repeticiones");
    cy.screenshot("10-secuencia-detalle", { capture: "viewport" });
    cy.contains("button", "Comenzar entrenamiento").click();
    cy.contains("button", "Iniciar temporizador").click();
    cy.contains("button", "Pausar").click();
    cy.screenshot("11-guia-temporizador", { capture: "viewport" });
    for (let i = 0; i < 3; i++)
      cy.contains("button", "Siguiente ejercicio").click();
    cy.contains("button", "Finalizar entrenamiento").click();
    cy.get(".session-list li").should("have.length", 1).scrollIntoView();
    cy.screenshot("12-historial", { capture: "viewport" });
    cy.viewport(390, 844);
    cy.get(".mobile-nav").contains("button", "Entrenar").click();
    cy.get(".workout-card").should("have.length", 1);
    cy.document().then((doc) =>
      expect(doc.documentElement.scrollWidth).to.be.at.most(390),
    );
    cy.screenshot("13-catalogo-movil", { capture: "viewport" });
  });
  it("registra respuestas HTTP reales del backend simulado por MSW", () => {
    cy.visit("/");
    cy.get(".workout-card").should("have.length", 3);
    cy.window()
      .then(async (win) => {
        const restResponse = await win.fetch("/api/workouts");
        const rest = await restResponse.json();
        const query =
          "query WorkoutDetail($id: ID!) { workout(id: $id) { id title exercises { name reps } calories } }";
        const request = {
          operationName: "WorkoutDetail",
          query,
          variables: { id: "pilates-flow" },
        };
        const graphqlResponse = await win.fetch("/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(request),
        });
        const graphql = await graphqlResponse.json();
        return {
          rest,
          graphql,
          request,
          restStatus: restResponse.status,
          graphqlStatus: graphqlResponse.status,
          capturedAt: new Date().toISOString(),
        };
      })
      .then((data) => {
        expect(data.rest).to.have.length(21);
        expect(data.graphql.data.workout.exercises).to.have.length(4);
        cy.writeFile("docs/evidencias/word/rest-graphql.json", data);
        const w = data.graphql.data.workout;
        const html =
          '<!doctype html><html lang="es"><meta charset="utf-8"><title>Respuestas HTTP mock de MOVELLA</title><style>body{font:17px Arial;margin:30px;color:#17202a}h1{font-size:26px}h2{font-size:20px}small{color:#52606c}main{display:grid;grid-template-columns:1fr 1fr;gap:30px}table{border-collapse:collapse;width:100%;font-size:15px}td,th{border:1px solid #ccd4db;padding:9px;text-align:left}th{background:#e4edf3}pre{font-size:14px;white-space:pre-wrap}section{min-width:0}</style><h1>Respuestas HTTP obtenidas con MSW activo</h1><p>Captura de datos de ejecución del navegador, sin backend remoto.</p><main><section><h2>REST GET /api/workouts · HTTP ' +
          data.restStatus +
          "</h2><p>Elementos recibidos: " +
          data.rest.length +
          "</p><table><tr><th>Título</th><th>Min</th><th>Categoría</th></tr>" +
          data.rest
            .map(
              (x) =>
                "<tr><td>" +
                escape(x.title) +
                "</td><td>" +
                x.duration +
                "</td><td>" +
                escape(x.category) +
                "</td></tr>",
            )
            .join("") +
          "</table></section><section><h2>GraphQL POST /graphql · HTTP " +
          data.graphqlStatus +
          "</h2><pre>" +
          escape(
            JSON.stringify(
              {
                operationName: data.request.operationName,
                variables: data.request.variables,
              },
              null,
              2,
            ),
          ) +
          "</pre><p>" +
          escape(w.title) +
          " · " +
          w.calories +
          " kcal aproximadas</p><table><tr><th>Ejercicio</th><th>Repeticiones</th></tr>" +
          w.exercises
            .map(
              (x) =>
                "<tr><td>" +
                escape(x.name) +
                "</td><td>" +
                escape(x.reps) +
                "</td></tr>",
            )
            .join("") +
          "</table></section></main><p><small>Fuente íntegra: docs/evidencias/word/rest-graphql.json · " +
          escape(data.capturedAt) +
          "</small></p></html>";
        cy.writeFile("docs/evidencias/word/respuestas.html", html);
      });
    cy.visit("/docs/evidencias/word/respuestas.html");
    cy.contains("REST GET").should("be.visible");
    cy.screenshot("14-rest-graphql", { capture: "viewport" });
  });
  it("fotografía los registros de Jest, cobertura, Cypress y calidad", () => {
    cy.visit("/coverage/lcov-report/index.html");
    cy.contains("All files").should("be.visible");
    cy.screenshot("15-cobertura-jest", { capture: "viewport" });
    cy.visit("/docs/evidencias/word/unitarias.html");
    cy.contains("20 de 20").should("be.visible");
    cy.screenshot("16-jest-rtl", { capture: "viewport" });
    cy.visit("/docs/evidencias/word/cypress.html");
    cy.contains("Chrome 159").should("be.visible");
    cy.screenshot("17-cypress-navegadores", { capture: "viewport" });
    cy.visit("/docs/evidencias/word/calidad.html");
    cy.contains("ESLint").should("be.visible");
    cy.screenshot("18-lint-build", { capture: "viewport" });
  });
});
