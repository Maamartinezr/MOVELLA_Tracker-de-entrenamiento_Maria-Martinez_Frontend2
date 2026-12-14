describe("MOVELLA · flujos principales", () => {
  beforeEach(() => {
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
    cy.contains("h1", "Hola, María").should("be.visible");
    cy.get(".workout-card").should("have.length", 3);
    cy.get(".hero-visual img")
      .should("have.prop", "naturalWidth")
      .and("be.greaterThan", 0);
  });
  const nav = (label) =>
    cy.get(".sidebar nav").contains("button", label).click();
  const open = () =>
    cy.get('button[aria-label="Ver Pilates para conectar"]').click();
  it("1. explora REST, combina filtros y consulta el detalle GraphQL", () => {
    cy.screenshot("01-inicio-escritorio", { capture: "viewport" });
    nav("Entrenar");
    cy.get(".workout-card").should("have.length", 21);
    cy.get(".extra-badge").should("have.length", 6);
    cy.get(".filter-tabs").contains("button", "Pilates").click();
    cy.get('select[aria-label="Nivel"]').select("Principiante");
    cy.get('select[aria-label="Duración"]').select("short");
    cy.get('input[type="search"]').type("conectar");
    cy.get(".workout-card").should("have.length", 1);
    open();
    cy.get("dialog")
      .should("be.visible")
      .within(() => {
        cy.contains("h3", "Pilates para conectar").should("be.visible");
        cy.contains("65 kcal aprox.").should("exist");
        cy.get(".exercise-list li").should("have.length", 4);
      });
    cy.screenshot("02-detalle-graphql", { capture: "viewport" });
  });
  it("2. agrega una rutina al plan, evita duplicados y conserva el plan al recargar", () => {
    open();
    cy.contains("button", "Agregar al plan").click();
    cy.contains("Rutina agregada a tu plan.").should("exist");
    cy.contains("button", "Agregar al plan").click();
    cy.contains("Esta rutina ya está en tu plan").should("exist");
    cy.get('button[aria-label="Cerrar ventana"]').click();
    nav("Mi plan");
    cy.get(".plan-item").should("have.length", 1);
    cy.screenshot("03-plan", { capture: "viewport" });
    cy.reload();
    cy.get(".workout-card").should("have.length", 3);
    nav("Mi plan");
    cy.get(".plan-item").should("have.length", 1);
    cy.get(
      'button[aria-label="Quitar del plan: Pilates para conectar"]',
    ).click();
    cy.contains("Regálate un momento esta semana").should("be.visible");
  });
  it("3. guarda favoritos y los recupera después de recargar", () => {
    nav("Entrenar");
    cy.get(
      'button[aria-label="Guardar en favoritos: Pilates para conectar"]',
    ).click();
    cy.get(".favorites-filter").click();
    cy.get(".workout-card").should("have.length", 1);
    cy.reload();
    cy.get(".workout-card").should("have.length", 3);
    nav("Entrenar");
    cy.get(".favorites-filter").click();
    cy.get(".workout-card").should("have.length", 1);
    cy.get(
      'button[aria-label="Quitar de favoritos: Pilates para conectar"]',
    ).click();
    cy.contains("Probemos con otro movimiento").should("be.visible");
    cy.contains("button", "Limpiar filtros").click();
    cy.get(".workout-card").should("have.length", 21);
  });
  it("4. realiza una sesión guiada, pausa y registra su progreso", () => {
    open();
    cy.contains("button", "Comenzar entrenamiento").click();
    cy.get(".player").should("be.visible");
    cy.contains("button", "Iniciar temporizador").click();
    cy.contains("button", "Pausar").should("be.visible").click();
    cy.contains("button", "Siguiente ejercicio").click();
    cy.contains("h3", "Puente de glúteos").should("be.visible");
    cy.contains("button", "Siguiente ejercicio").click();
    cy.contains("button", "Siguiente ejercicio").click();
    cy.contains("button", "Finalizar entrenamiento").click();
    cy.contains("h1", "Tu constancia se ve.").should("be.visible");
    cy.get(".session-list li").should("have.length", 1);
    cy.contains("Completado").should("be.visible");
    cy.get(".stat-box").eq(0).should("contain", "1");
    cy.screenshot("04-progreso-real", { capture: "viewport" });
    cy.reload();
    cy.get(".workout-card").should("have.length", 3);
    nav("Progreso");
    cy.get(".session-list li").should("have.length", 1);
  });
  it("5. adapta navegación a móvil sin desbordamiento horizontal", () => {
    cy.viewport(390, 844);
    cy.get(".sidebar").should("not.be.visible");
    cy.get(".mobile-nav").should("be.visible");
    cy.document().then((doc) =>
      expect(doc.documentElement.scrollWidth).to.be.at.most(390),
    );
    cy.screenshot("05-inicio-movil", { capture: "viewport" });
    cy.get(".mobile-nav").contains("button", "Entrenar").click();
    cy.get(".workout-card").should("have.length", 21);
    cy.get(".mobile-nav").contains("button", "Mi plan").click();
    cy.contains("Regálate un momento esta semana").should("be.visible");
    cy.get(".mobile-nav").contains("button", "Progreso").click();
    cy.contains("Tu constancia se ve.").should("be.visible");
    cy.viewport(768, 1024);
    cy.document().then((doc) =>
      expect(doc.documentElement.scrollWidth).to.be.at.most(768),
    );
    cy.screenshot("06-progreso-tablet", { capture: "viewport" });
    cy.viewport(320, 720);
    cy.document().then((doc) =>
      expect(doc.documentElement.scrollWidth).to.be.at.most(320),
    );
  });
  it("6. configura nombre, meta y apariencia persistentes", () => {
    cy.get('button[aria-label="Mi perfil"]').click();
    cy.get("#profile-name").clear().type("Camila");
    cy.get("#profile-goal").select("4");
    cy.get('input[name="avatar"][value="alma"]').closest("label").click();
    cy.get('input[name="lifeStage"][value="energica"]')
      .closest("label")
      .click();
    cy.get("#profile-theme").select("dark");
    cy.contains("button", "Guardar cambios").click();
    cy.contains("h1", "Hola, Camila").should("be.visible");
    cy.get("html").should("have.attr", "data-theme", "dark");
    cy.screenshot("07-modo-oscuro", { capture: "viewport" });
    cy.reload();
    cy.contains("h1", "Hola, Camila").should("be.visible");
    cy.get("html").should("have.attr", "data-theme", "dark");
    cy.get('button[aria-label="Mi perfil"]').click();
    cy.get("#profile-goal").should("have.value", "4");
    cy.get('input[name="avatar"][value="alma"]').should("be.checked");
    cy.get('input[name="lifeStage"][value="energica"]').should("be.checked");
    cy.get('button[aria-label="Cerrar ventana"]').click();
  });
});
