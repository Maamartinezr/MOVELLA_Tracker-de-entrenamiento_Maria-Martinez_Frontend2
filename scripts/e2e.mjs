import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const browser = process.argv[2] || "electron";
if (!["electron", "chrome", "edge"].includes(browser))
  throw new Error("Navegador no admitido.");
const directory = path.join(root, "docs/evidencias");
fs.mkdirSync(directory, { recursive: true });
const file = fs.createWriteStream(
  path.join(directory, "cypress-" + browser + ".txt"),
);
const args = [
  path.join(root, "node_modules/cypress/bin/cypress"),
  "run",
  "--browser",
  browser,
];
if (browser !== "electron")
  args.push(
    "--config",
    "screenshotsFolder=docs/evidencias/" +
      browser +
      "/capturas,videosFolder=docs/evidencias/" +
      browser +
      "/videos",
  );
const processTest = spawn(process.execPath, args, {
  cwd: root,
  env: { ...process.env, NO_COLOR: "1" },
  windowsHide: true,
});
for (const stream of [processTest.stdout, processTest.stderr])
  stream.on("data", (chunk) => {
    process.stdout.write(chunk);
    file.write(chunk);
  });
processTest.on("error", (error) => {
  file.end(String(error));
  process.exitCode = 1;
});
processTest.on("close", (code) => {
  file.end();
  fs.writeFileSync(
    path.join(directory, "e2e-" + browser + ".json"),
    JSON.stringify(
      { executedAt: new Date().toISOString(), browser, exitCode: code },
      null,
      2,
    ),
  );
  process.exitCode = code ?? 1;
});
