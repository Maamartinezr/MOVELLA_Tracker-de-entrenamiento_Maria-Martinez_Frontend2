describe("Perfil personalizado de MOVELLA", () => {
  beforeEach(() => {
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
    cy.get(".workout-card").should("have.length", 3);
    cy.get('button[aria-label="Mi perfil"]').click();
  });
  it("ofrece seis avatares, tooltips y persistencia después de recargar", () => {
    cy.get('input[name="avatar"]').should("have.length", 6);
    cy.get('input[name="avatar"][value="sol"]').closest("label").click();
    cy.get("#profile-name").clear().type("Valentina");
    const options = [
      ["juguetona", "Niñas y Adolescentes"],
      ["energica", "Activas en el ritmo"],
      ["activa", "Buscando moverme más"],
      ["supermama", "Poderosa en movimiento"],
      ["ninez", "+60"],
      ["inmortal", "¡Todas queremos ser tú!"],
    ];
    for (const [id, description] of options) {
      cy.get('input[name="lifeStage"][value="' + id + '"]').focus();
      cy.get("#stage-tip-" + id)
        .should("be.visible")
        .and("have.text", description);
    }
    cy.get('input[name="lifeStage"][value="ninez"]').closest("label").click();
    cy.get('input[name="avatar"][value="sol"]').should("be.checked");
    cy.get(".profile-intro").scrollIntoView();
    cy.screenshot("perfil-avatares-escritorio", { capture: "viewport" });
    cy.contains("button", "Guardar cambios").click();
    cy.get('button[aria-label="Mi perfil"] svg').should("exist");
    cy.contains("h1", "Hola, Valentina").should("be.visible");
    cy.reload();
    cy.get(".workout-card").should("have.length", 3);
    cy.get('button[aria-label="Mi perfil"]').click();
    cy.get('input[name="avatar"][value="sol"]').should("be.checked");
    cy.get('input[name="lifeStage"][value="ninez"]').should("be.checked");
    cy.get("#profile-name").should("have.value", "Valentina");
    cy.get("#stage-label-ninez").scrollIntoView();
    cy.screenshot("perfil-etapas-escritorio", { capture: "viewport" });
  });
  it("permite elegir en móvil y cancelar sin perder el perfil anterior", () => {
    cy.get('button[aria-label="Cerrar ventana"]').click();
    cy.viewport(390, 844);
    cy.get('button[aria-label="Mi perfil"]').click();
    cy.get('input[name="avatar"][value="violeta"]').closest("label").click();
    cy.get('input[name="lifeStage"][value="supermama"]')
      .closest("label")
      .click();
    cy.get("#stage-tip-supermama").should("be.visible");
    cy.document().then((doc) =>
      expect(doc.documentElement.scrollWidth).to.be.at.most(390),
    );
    cy.get(".profile-intro").scrollIntoView();
    cy.screenshot("perfil-avatares-movil", { capture: "viewport" });
    cy.contains("button", "Guardar cambios").click();
    cy.get('button[aria-label="Mi perfil"]').click();
    cy.get('input[name="avatar"][value="aurora"]').closest("label").click();
    cy.contains("button", "Prefiero no elegir por ahora").click();
    cy.get('button[aria-label="Cerrar ventana"]').click();
    cy.get('button[aria-label="Mi perfil"]').click();
    cy.get('input[name="avatar"][value="violeta"]').should("be.checked");
    cy.get('input[name="lifeStage"][value="supermama"]').should("be.checked");
    cy.contains("button", "Prefiero no elegir por ahora").click();
    cy.contains("button", "Guardar cambios").click();
    cy.get('button[aria-label="Mi perfil"]').click();
    cy.get('input[name="lifeStage"]:checked').should("not.exist");
    cy.viewport(320, 720);
    cy.get("#stage-label-inmortal").scrollIntoView();
    cy.document().then((doc) =>
      expect(doc.documentElement.scrollWidth).to.be.at.most(320),
    );
  });
});
