import { defineConfig } from "cypress";
export default defineConfig({
  e2e: { baseUrl: "http://127.0.0.1:5174", supportFile: false },
  defaultCommandTimeout: 15000,
  viewportWidth: 1280,
  viewportHeight: 720,
  video: true,
  scrollBehavior: "center",
  screenshotsFolder: "docs/evidencias/capturas",
  videosFolder: "docs/evidencias/videos",
  screenshotOnRunFailure: true,
});
