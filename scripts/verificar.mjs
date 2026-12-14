import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const directory = path.join(root, "docs/evidencias");
fs.mkdirSync(directory, { recursive: true });
async function run(name, cli, args, logName) {
  console.log("\nVerificando " + name + "…");
  const startedAt = new Date().toISOString();
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [path.join(root, cli), ...args], {
      cwd: root,
      windowsHide: true,
    });
    let output = "";
    for (const stream of [child.stdout, child.stderr])
      stream.on("data", (chunk) => {
        output += chunk;
        process.stdout.write(chunk);
      });
    child.on("error", (error) => {
      output += String(error);
    });
    child.on("close", (code) => {
      fs.writeFileSync(path.join(directory, logName), output);
      resolve({
        exitCode: code ?? 1,
        startedAt,
        finishedAt: new Date().toISOString(),
      });
    });
  });
}
const format = await run(
  "formato",
  "node_modules/prettier/bin/prettier.cjs",
  [
    "--check",
    "src",
    "cypress",
    "scripts",
    "*.js",
    "*.cjs",
    "*.json",
    "*.html",
    "*.yaml",
    "docs/*.md",
    "README.md",
  ],
  "formato.txt",
);
const lint = await run(
  "ESLint",
  "node_modules/eslint/bin/eslint.js",
  ["."],
  "lint.txt",
);
const unit = await run(
  "Jest y cobertura",
  "node_modules/jest/bin/jest.js",
  [
    "--coverage",
    "--runInBand",
    "--json",
    "--outputFile=docs/evidencias/jest-results.json",
  ],
  "jest.txt",
);
const build = await run(
  "compilación Vite",
  "node_modules/vite/bin/vite.js",
  ["build"],
  "build.txt",
);
fs.writeFileSync(
  path.join(directory, "calidad.json"),
  JSON.stringify(
    {
      executedAt: new Date().toISOString(),
      node: process.version,
      format,
      lint,
      unit,
      build,
    },
    null,
    2,
  ),
);
await import("./actualizar-informe.mjs");
if ([format, lint, unit, build].some((item) => item.exitCode !== 0))
  process.exitCode = 1;
