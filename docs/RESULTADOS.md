# Resultados de pruebas · MOVELLA

**Informe actualizado:** 14 de diciembre de 2026 a las 7:10 p. m. (America/Santiago).
**Estado:** Validación registrada satisfactoria.

## Pruebas unitarias e integradas

**Jest + RTL:** 26/26 pruebas aprobadas; 0 fallidas; 6/6 suites aprobadas.
**Ejecución Jest:** 14-12-2026, 7:10:13 p. m. (America/Santiago).

| Métrica                     | Cobertura | Ejecutado / total | Objetivo    |
| --------------------------- | --------- | ----------------- | ----------- |
| Sentencias (Stmts)          | 99.05%    | 316 / 319         | ≥ 90%       |
| Funciones (Funcs)           | 99.3%     | 143 / 144         | ≥ 90%       |
| Líneas (Lines)              | 99.31%    | 291 / 293         | ≥ 90%       |
| Ramas (Branches, adicional) | 94.83%    | 257 / 271         | Informativo |

Fuentes: [Jest JSON](evidencias/jest-results.json), [log de Jest](evidencias/jest.txt), [resumen de cobertura](../coverage/coverage-summary.json) e [informe de cobertura](../coverage/lcov-report/index.html).

El denominador incluye datos, servicios, persistencia, estadísticas, App y componentes. Se excluyen arranque, mocks e infraestructura de prueba. El umbral es obligatorio en jest.config.cjs y produce salida fallida si cualquiera de las tres métricas cae por debajo del 90%.

## Registro específico por navegador

| Navegador ejecutado     | E2E aprobadas | Fallidas | Resultado | Evidencia                              |
| ----------------------- | ------------- | -------- | --------- | -------------------------------------- |
| Electron 138 (headless) | 6/6           | 0        | Aprobado  | [Log](evidencias/cypress-electron.txt) |
| Chrome 159 (headless)   | 6/6           | 0        | Aprobado  | [Log](evidencias/cypress-chrome.txt)   |
| Edge 159 (headless)     | 6/6           | 0        | Aprobado  | [Log](evidencias/cypress-edge.txt)     |

Los seis casos se ejecutan en cada navegador indicado. Los cuatro primeros cumplen el mínimo de la actividad:

1. Catálogo REST, filtros combinados y detalle GraphQL.
2. Planificación, duplicados, persistencia y eliminación.
3. Favoritos, recarga y recuperación del catálogo.
4. Sesión guiada, pausa, finalización y progreso persistente.
5. Navegación móvil, tablet y ausencia de desbordamiento.
6. Perfil, meta, modo oscuro y persistencia.

Dimensiones de prueba: escritorio 1280 × 720; móvil 390 × 844; tablet 768 × 1024 y comprobación adicional de ancho a 320 × 720. El tamaño del bitmap de una captura puede estar limitado por la ventana de ejecución de Cypress. Son pruebas de viewport en escritorio; no se afirma haber probado dispositivos físicos ni Safari/Firefox.

## Consistencia y compilación

| Verificación     | Resultado                     | Evidencia                     |
| ---------------- | ----------------------------- | ----------------------------- |
| ESLint           | Aprobado (código de salida 0) | [Log](evidencias/lint.txt)    |
| Compilación Vite | Aprobado (código de salida 0) | [Log](evidencias/build.txt)   |
| Prettier         | Aprobado (código de salida 0) | [Log](evidencias/formato.txt) |

Metadatos de estas comprobaciones: [calidad.json](evidencias/calidad.json).

## Evidencias visuales vigentes

- [evidencias/capturas/movella.cy.js/01-inicio-escritorio.png](evidencias/capturas/movella.cy.js/01-inicio-escritorio.png)
- [evidencias/capturas/movella.cy.js/02-detalle-graphql.png](evidencias/capturas/movella.cy.js/02-detalle-graphql.png)
- [evidencias/capturas/movella.cy.js/03-plan.png](evidencias/capturas/movella.cy.js/03-plan.png)
- [evidencias/capturas/movella.cy.js/04-progreso-real.png](evidencias/capturas/movella.cy.js/04-progreso-real.png)
- [evidencias/capturas/movella.cy.js/05-inicio-movil.png](evidencias/capturas/movella.cy.js/05-inicio-movil.png)
- [evidencias/capturas/movella.cy.js/06-progreso-tablet.png](evidencias/capturas/movella.cy.js/06-progreso-tablet.png)
- [evidencias/capturas/movella.cy.js/07-modo-oscuro.png](evidencias/capturas/movella.cy.js/07-modo-oscuro.png)
- [evidencias/chrome/capturas/movella.cy.js/01-inicio-escritorio.png](evidencias/chrome/capturas/movella.cy.js/01-inicio-escritorio.png)
- [evidencias/chrome/capturas/movella.cy.js/02-detalle-graphql.png](evidencias/chrome/capturas/movella.cy.js/02-detalle-graphql.png)
- [evidencias/chrome/capturas/movella.cy.js/03-plan.png](evidencias/chrome/capturas/movella.cy.js/03-plan.png)
- [evidencias/chrome/capturas/movella.cy.js/04-progreso-real.png](evidencias/chrome/capturas/movella.cy.js/04-progreso-real.png)
- [evidencias/chrome/capturas/movella.cy.js/05-inicio-movil.png](evidencias/chrome/capturas/movella.cy.js/05-inicio-movil.png)
- [evidencias/chrome/capturas/movella.cy.js/06-progreso-tablet.png](evidencias/chrome/capturas/movella.cy.js/06-progreso-tablet.png)
- [evidencias/chrome/capturas/movella.cy.js/07-modo-oscuro.png](evidencias/chrome/capturas/movella.cy.js/07-modo-oscuro.png)
- [evidencias/edge/capturas/movella.cy.js/01-inicio-escritorio.png](evidencias/edge/capturas/movella.cy.js/01-inicio-escritorio.png)
- [evidencias/edge/capturas/movella.cy.js/02-detalle-graphql.png](evidencias/edge/capturas/movella.cy.js/02-detalle-graphql.png)
- [evidencias/edge/capturas/movella.cy.js/03-plan.png](evidencias/edge/capturas/movella.cy.js/03-plan.png)
- [evidencias/edge/capturas/movella.cy.js/04-progreso-real.png](evidencias/edge/capturas/movella.cy.js/04-progreso-real.png)
- [evidencias/edge/capturas/movella.cy.js/05-inicio-movil.png](evidencias/edge/capturas/movella.cy.js/05-inicio-movil.png)
- [evidencias/edge/capturas/movella.cy.js/06-progreso-tablet.png](evidencias/edge/capturas/movella.cy.js/06-progreso-tablet.png)
- [evidencias/edge/capturas/movella.cy.js/07-modo-oscuro.png](evidencias/edge/capturas/movella.cy.js/07-modo-oscuro.png)
- [evidencias/perfil/capturas/perfil.cy.js/perfil-avatares-escritorio.png](evidencias/perfil/capturas/perfil.cy.js/perfil-avatares-escritorio.png)
- [evidencias/perfil/capturas/perfil.cy.js/perfil-avatares-movil.png](evidencias/perfil/capturas/perfil.cy.js/perfil-avatares-movil.png)
- [evidencias/perfil/capturas/perfil.cy.js/perfil-etapas-escritorio.png](evidencias/perfil/capturas/perfil.cy.js/perfil-etapas-escritorio.png)

Las capturas listadas proceden de la ejecución de Cypress. Los videos están en evidencias/videos, evidencias/chrome/videos y evidencias/edge/videos. Las referencias aportadas por la estudiante están en referencias y no cuentan como evidencias de pruebas.

## Incidencias resueltas

- Se detectó y corrigió desbordamiento horizontal en el gráfico de progreso a 320 px; el escenario E2E verifica ese ancho.
- Se preserva el paso y se suspende el temporizador al mostrar la confirmación de salida; volver a entrenar conserva la sesión.
- Se ajustaron los polyfills de red y la transformación de MSW para Jest, manteniendo FormData del DOM en los formularios.

## Actualización del registro

Al cambiar el código, ejecutar las comprobaciones correspondientes y volver a generar este informe con pnpm informe. Los scripts E2E registran el log de su navegador; no reutilizar resultados antiguos para describir una revisión nueva. El informe enumera automáticamente las capturas existentes y lee los resultados de Jest, cobertura y navegadores.

La URL de repositorio no está disponible; ver [REPOSITORIO.md](REPOSITORIO.md).
