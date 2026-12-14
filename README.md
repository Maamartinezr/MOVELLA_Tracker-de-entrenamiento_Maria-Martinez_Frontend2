# MOVELLA · Muévete por ti

Aplicación web responsive para mujeres adultas que practican pilates y calistenia en casa. Proyecto académico de Frontend II, sumativa 3: **Desarrollando componentes frontend con calidad en el código**.

## Abrir la aplicación

Con las dependencias instaladas, ejecuta `pnpm dev` en esta carpeta y abre **http://127.0.0.1:5174/** en el modo local. 
También puedes usar `iniciar.cmd`. Mantén la terminal abierta mientras utilizas la aplicación. No abras `index.html` con doble clic: MSW necesita un servidor HTTP local.

Requisitos de instalación en otro equipo: 
Node.js 22.12 o superior y pnpm 11. 
Instala con `pnpm install --frozen-lockfile`.
El Service Worker de MSW ya se incluye en `public/mockServiceWorker.js`; para regenerarlo: `pnpm exec msw init public --save`.

## Qué puedes hacer

- **Inicio:** descubrir las disciplinas, ver tu meta semanal y elegir una rutina.
- **Entrenar:** consultar 21 rutinas desde REST, combinar búsqueda, disciplina, nivel y duración, y guardar favoritos.
- **Detalle:** consultar GraphQL para ver ejercicios, repeticiones, duración estimada, equipamiento y calorías ilustrativas.
- **Sesión guiada:** seguir instrucciones textuales, usar un temporizador, pausar, reiniciar pasos y finalizar.
- **Mi plan:** agendar rutinas por fecha, evitar duplicados del mismo día y eliminar entradas.
- **Progreso:** consultar sesiones completadas, minutos activos, días activos, actividad semanal y cumplimiento de la meta.
- **Perfil:** cambiar nombre, meta semanal y apariencia clara, oscura o según el dispositivo.

El estado se guarda en `localStorage` con la clave `movella-v1`. El perfil inicial es de demostración; no hay autenticación, sincronización ni envío de datos a un servidor. La aplicación comienza sin sesiones: no presenta cifras de ejemplo como progreso real.

## Calidad y pruebas

| Comando                    | Función                                                       |
| -------------------------- | ------------------------------------------------------------- |
| `pnpm lint`                | ESLint y reglas de hooks                                      |
| `pnpm format:check`        | Comprobar formato                                             |
| `pnpm test`                | Jest + React Testing Library                                  |
| `pnpm test:coverage`       | Cobertura con umbral de 90% en sentencias, funciones y líneas |
| `pnpm build`               | Compilar para producción                                      |
| `pnpm preview --port 4174` | Revisar la compilación                                        |
| `pnpm e2e`                 | Seis flujos Cypress en Electron, con Vite iniciado            |
| `pnpm e2e:chrome`          | Los mismos flujos en Chrome                                   |
| `pnpm e2e:edge`            | Los mismos flujos en Edge                                     |
| `pnpm verify`              | Lint, cobertura y compilación                                 |
| `pnpm informe`             | Actualizar el informe desde los resultados guardados          |

Para ejecutar E2E: deja `pnpm dev` en una terminal y ejecuta Cypress en otra. Las pruebas limpian los datos locales del navegador de pruebas antes de cada caso.

## Entrega y evidencias
- [Resultados reales y registro por navegador](docs/RESULTADOS.md).
- [Decisiones de diseño y recursos](docs/DISENO.md).
- [Estado del repositorio](docs/REPOSITORIO.md).
- `docs/evidencias/`: resultados Jest, logs Cypress, capturas y videos.
- `coverage/lcov-report/index.html`: informe navegable de cobertura tras ejecutar las pruebas.
- `docs/referencias/`: imágenes de marca y documentación proporcionadas por la estudiante.

La guía es textual; no incluye videos instructivos. Las ilustraciones son decorativas. Los tiempos del catálogo son estimaciones de sesión con descansos y ritmo libre; al completar una rutina se registran los minutos activos del temporizador, redondeados hacia arriba, con un mínimo de un minuto. Las calorías son datos mock ilustrativos y no intervienen en las métricas de progreso.

## Arquitectura

`src/App.jsx` coordina navegación y estado. 
Los componentes reutilizables están en `src/components/`. `src/api.js` concentra las llamadas HTTP
`src/mocks/` define las respuestas compartidas por navegador y Jest. 
`src/storage.js` valida la persistencia y calcula el progreso
Las pruebas están en `src/__tests__/` y `cypress/e2e/`.

Los endpoints REST y GraphQL se simulan con MSW, también en la compilación de demostración. No existe un backend remoto. Los mocks quedan fuera de cobertura porque representan la infraestructura de prueba; los servicios HTTP, datos, lógica, vistas y componentes sí se incluyen. El arranque de React y las pruebas también quedan fuera del denominador.

## Autoría

María Alejandra Martínez Reverol

Proyecto desarrollado para la Sumativa 3 de la asignatura **Frontend II**.
