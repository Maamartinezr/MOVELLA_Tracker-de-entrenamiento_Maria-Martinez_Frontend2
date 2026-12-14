import { format } from "prettier";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const read = (name) =>
  fs.existsSync(path.join(root, name))
    ? fs.readFileSync(path.join(root, name), "utf8")
    : "";
const json = (name) => {
  const value = read(name);
  return value ? JSON.parse(value) : null;
};
const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const uri = (value) => value.split("/").map(encodeURIComponent).join("/");
const date = new Date().toLocaleString("es-CL", {
  timeZone: "America/Santiago",
  dateStyle: "long",
  timeStyle: "short",
});
const coverage = json("coverage/coverage-summary.json")?.total;
const jest = json("docs/evidencias/jest-results.json");
const quality = json("docs/evidencias/calidad.json");
const browsers = ["electron", "chrome", "edge"].map((browser) => {
  const log = read("docs/evidencias/cypress-" + browser + ".txt").replace(
    /\u001b\[[0-9;]*m/g,
    "",
  );
  const version = log.match(/Browser:\s+([^│\r\n]+)/)?.[1].trim() || browser;
  const passed = Number(log.match(/(\d+) passing/)?.[1] || 0);
  const failed = Number(log.match(/(\d+) failing/)?.[1] || 0);
  return {
    browser,
    version,
    passed,
    failed,
    ok: /All specs passed!/.test(log) && passed === 6 && failed === 0,
    log: "evidencias/cypress-" + browser + ".txt",
  };
});
function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((item) =>
      item.isDirectory()
        ? listFiles(path.join(dir, item.name))
        : [path.join(dir, item.name)],
    );
}
const screenshots = listFiles(path.join(root, "docs/evidencias"))
  .filter(
    (name) =>
      name.endsWith(".png") &&
      !name.includes("(failed)") &&
      !name.includes(path.sep + "word-capturas" + path.sep),
  )
  .map((name) =>
    path.relative(path.join(root, "docs"), name).replaceAll("\\", "/"),
  )
  .sort();
const measures = coverage
  ? [
      ["Sentencias (Stmts)", coverage.statements],
      ["Funciones (Funcs)", coverage.functions],
      ["Líneas (Lines)", coverage.lines],
      ["Ramas (Branches, adicional)", coverage.branches],
    ]
  : [];
const flows = [
  "Catálogo REST, filtros combinados y detalle GraphQL",
  "Planificación, duplicados, persistencia y eliminación",
  "Favoritos, recarga y recuperación del catálogo",
  "Sesión guiada, pausa, finalización y progreso persistente",
  "Navegación móvil, tablet y ausencia de desbordamiento",
  "Perfil, meta, modo oscuro y persistencia",
];
const thresholds =
  coverage &&
  ["statements", "functions", "lines"].every((key) => coverage[key].pct >= 90);
const status =
  jest?.numFailedTests === 0 &&
  thresholds &&
  browsers.every((item) => item.ok) &&
  quality?.lint.exitCode === 0 &&
  quality?.build.exitCode === 0;
const md = [
  "# Resultados de pruebas · MOVELLA",
  "",
  "**Informe actualizado:** " + date + " (America/Santiago).",
  "**Estado:** " +
    (status
      ? "Validación registrada satisfactoria."
      : "Revisar las comprobaciones pendientes o fallidas indicadas abajo."),
  "",
  "## Pruebas unitarias e integradas",
  "",
  jest
    ? "**Jest + RTL:** " +
      jest.numPassedTests +
      "/" +
      jest.numTotalTests +
      " pruebas aprobadas; " +
      jest.numFailedTests +
      " fallidas; " +
      jest.numPassedTestSuites +
      "/" +
      jest.numTotalTestSuites +
      " suites aprobadas."
    : "Pendiente de ejecución.",
  jest
    ? "**Ejecución Jest:** " +
      new Date(jest.startTime).toLocaleString("es-CL", {
        timeZone: "America/Santiago",
      }) +
      " (America/Santiago)."
    : "",
  "",
  "| Métrica | Cobertura | Ejecutado / total | Objetivo |",
  "| --- | --- | --- | --- |",
  ...measures.map(
    ([label, value], i) =>
      "| " +
      label +
      " | " +
      value.pct +
      "% | " +
      value.covered +
      " / " +
      value.total +
      " | " +
      (i < 3 ? "≥ 90%" : "Informativo") +
      " |",
  ),
  "",
  "Fuentes: [Jest JSON](evidencias/jest-results.json), [log de Jest](evidencias/jest.txt), [resumen de cobertura](../coverage/coverage-summary.json) e [informe de cobertura](../coverage/lcov-report/index.html).",
  "",
  "El denominador incluye datos, servicios, persistencia, estadísticas, App y componentes. Se excluyen arranque, mocks e infraestructura de prueba. El umbral es obligatorio en jest.config.cjs y produce salida fallida si cualquiera de las tres métricas cae por debajo del 90%.",
  "",
  "## Registro específico por navegador",
  "",
  "| Navegador ejecutado | E2E aprobadas | Fallidas | Resultado | Evidencia |",
  "| --- | --- | --- | --- | --- |",
  ...browsers.map(
    (item) =>
      "| " +
      item.version +
      " | " +
      item.passed +
      "/6 | " +
      item.failed +
      " | " +
      (item.ok ? "Aprobado" : "Pendiente o fallido") +
      " | [Log](" +
      item.log +
      ") |",
  ),
  "",
  "Los seis casos se ejecutan en cada navegador indicado. Los cuatro primeros cumplen el mínimo de la actividad:",
  "",
  ...flows.map((flow, i) => i + 1 + ". " + flow + "."),
  "",
  "Dimensiones de prueba: escritorio 1280 × 720; móvil 390 × 844; tablet 768 × 1024 y comprobación adicional de ancho a 320 × 720. El tamaño del bitmap de una captura puede estar limitado por la ventana de ejecución de Cypress. Son pruebas de viewport en escritorio; no se afirma haber probado dispositivos físicos ni Safari/Firefox.",
  "",
  "## Consistencia y compilación",
  "",
  "| Verificación | Resultado | Evidencia |",
  "| --- | --- | --- |",
  "| ESLint | " +
    (quality?.lint.exitCode === 0
      ? "Aprobado (código de salida 0)"
      : "Pendiente o fallido") +
    " | [Log](evidencias/lint.txt) |",
  "| Compilación Vite | " +
    (quality?.build.exitCode === 0
      ? "Aprobado (código de salida 0)"
      : "Pendiente o fallido") +
    " | [Log](evidencias/build.txt) |",
  "| Prettier | " +
    (quality?.format.exitCode === 0
      ? "Aprobado (código de salida 0)"
      : "Pendiente o fallido") +
    " | [Log](evidencias/formato.txt) |",
  "",
  "Metadatos de estas comprobaciones: [calidad.json](evidencias/calidad.json).",
  "",
  "## Evidencias visuales vigentes",
  "",
  ...screenshots.map((name) => "- [" + name + "](" + uri(name) + ")"),
  "",
  "Las capturas listadas proceden de la ejecución de Cypress. Los videos están en evidencias/videos, evidencias/chrome/videos y evidencias/edge/videos. Las referencias aportadas por la estudiante están en referencias y no cuentan como evidencias de pruebas.",
  "",
  "## Incidencias resueltas",
  "",
  "- Se detectó y corrigió desbordamiento horizontal en el gráfico de progreso a 320 px; el escenario E2E verifica ese ancho.",
  "- Se preserva el paso y se suspende el temporizador al mostrar la confirmación de salida; volver a entrenar conserva la sesión.",
  "- Se ajustaron los polyfills de red y la transformación de MSW para Jest, manteniendo FormData del DOM en los formularios.",
  "",
  "## Actualización del registro",
  "",
  "Al cambiar el código, ejecutar las comprobaciones correspondientes y volver a generar este informe con pnpm informe. Los scripts E2E registran el log de su navegador; no reutilizar resultados antiguos para describir una revisión nueva. El informe enumera automáticamente las capturas existentes y lee los resultados de Jest, cobertura y navegadores.",
  "",
  "La URL de repositorio no está disponible; ver [REPOSITORIO.md](REPOSITORIO.md).",
].join("\n");
fs.writeFileSync(
  path.join(root, "docs/RESULTADOS.md"),
  await format(md + "\n", { parser: "markdown" }),
);
const table = (headers, rows) =>
  "<table><thead><tr>" +
  headers.map((value) => "<th>" + escape(value) + "</th>").join("") +
  "</tr></thead><tbody>" +
  rows
    .map(
      (row) =>
        "<tr>" +
        row.map((value) => "<td>" + escape(value) + "</td>").join("") +
        "</tr>",
    )
    .join("") +
  "</tbody></table>";
const primaryShots = screenshots.filter((name) =>
  name.startsWith("evidencias/capturas/"),
);
const html =
  '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MOVELLA · Informe de entrega</title><style>body{font:15px/1.7 system-ui,sans-serif;background:#fbf7fc;color:#251d2b;margin:0}main{max-width:1000px;margin:40px auto;padding:0 25px}header{background:#361b46;color:white;border-radius:20px;padding:35px}header small{letter-spacing:3px;color:#f6c43e}h1{font-size:38px;margin:10px 0}h2{font-size:23px;color:#843b83;margin-top:38px}p{color:#766578}header p{color:#ede0f2}.status{padding:16px;border:1px solid #d4c1dc;border-radius:12px;background:#ede0f2;margin:25px 0}table{border-collapse:collapse;width:100%;background:white;font-size:13px}th,td{text-align:left;padding:12px;border-bottom:1px solid #e6dfea}th{background:#ede0f2}img{max-width:100%;border:1px solid #e6dfea;border-radius:12px}figure{margin:25px 0;break-inside:avoid}figcaption{font-size:12px;color:#766578}a{color:#843b83}.links{display:flex;gap:20px;flex-wrap:wrap}@media print{body{background:white}main{margin:0;padding:0}header{print-color-adjust:exact}a{color:#251d2b}h2{break-after:avoid}figure{page-break-inside:avoid}}</style></head><body><main><header><small>FRONTEND II · SUMATIVA 3</small><h1>MOVELLA</h1><p>Tu fuerza. Tu ritmo. Tu evolución.</p><span>Desarrollando componentes frontend con calidad en el código</span></header><p>Actualizado: ' +
  escape(date) +
  ' · America/Santiago</p><div class="status">' +
  (status
    ? "Validación registrada satisfactoria."
    : "Revisar las comprobaciones pendientes en RESULTADOS.md.") +
  "</div><h2>Una aplicación para moverte por ti</h2><p>React responsive para descubrir, planificar y registrar rutinas de pilates y calistenia en casa. Catálogo REST mock, detalles GraphQL mock y guía textual con temporizador. Favoritos, perfil, planificación y progreso guardados en el navegador.</p><h2>Calidad comprobada</h2><p>" +
  (jest
    ? escape(
        jest.numPassedTests +
          "/" +
          jest.numTotalTests +
          " pruebas Jest + React Testing Library aprobadas, con MSW para las integraciones HTTP.",
      )
    : "Pruebas pendientes.") +
  "</p>" +
  table(
    ["Métrica", "Cobertura", "Objetivo"],
    measures.map(([label, value], i) => [
      label,
      value.pct + "%",
      i < 3 ? "≥ 90%" : "Informativo",
    ]),
  ) +
  "<h2>Pruebas end-to-end por navegador</h2>" +
  table(
    ["Navegador", "Casos aprobados", "Resultado"],
    browsers.map((item) => [
      item.version,
      item.passed + "/6",
      item.ok ? "Aprobado" : "Pendiente o fallido",
    ]),
  ) +
  "<ol>" +
  flows.map((flow) => "<li>" + escape(flow) + "</li>").join("") +
  "</ol><p>También se registran ESLint, Prettier y compilación Vite en el informe de resultados. Las pruebas responsive usan viewports de escritorio, móvil y tablet; no equivalen a validación en dispositivos físicos.</p><h2>Evidencias visuales</h2>" +
  primaryShots
    .map(
      (name) =>
        '<figure><img loading="lazy" src="' +
        uri(name) +
        '" alt="' +
        escape(path.basename(name, ".png")) +
        '"><figcaption>' +
        escape(path.basename(name, ".png")) +
        "</figcaption></figure>",
    )
    .join("") +
  '<h2>Documentación de entrega</h2><div class="links"><a href="INFORME.md">Matriz de requisitos</a><a href="RESULTADOS.md">Resultados y logs</a><a href="DISENO.md">Diseño</a><a href="REPOSITORIO.md">Repositorio</a><a href="../coverage/lcov-report/index.html">Cobertura detallada</a></div><p>Proyecto académico local con backend mock. No incluye autenticación, sincronización ni videos instructivos. Las ilustraciones son decorativas y las calorías son datos ilustrativos. URL remota pendiente de disponibilidad.</p></main></body></html>';
fs.writeFileSync(
  path.join(root, "docs/informe.html"),
  await format(html, { parser: "html" }),
);
console.log(
  "Actualizados docs/RESULTADOS.md y docs/informe.html desde resultados de ejecución.",
);
