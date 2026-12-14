module.exports = {
  testEnvironment: "jsdom",
  testTimeout: 15000,
  testMatch: ["**/src/__tests__/**/*.test.{js,jsx}"],
  setupFiles: ["<rootDir>/src/__tests__/polyfills.cjs"],
  setupFilesAfterEnv: ["<rootDir>/src/__tests__/setup.js"],
  transform: { "^.+\\.[jt]sx?$": "babel-jest" },
  transformIgnorePatterns: [
    "node_modules/(?!.*(msw|until-async|@bundled-es-modules))",
  ],
  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/main.jsx",
    "!src/mocks/**",
    "!src/__tests__/**",
  ],
  coverageThreshold: { global: { statements: 90, functions: 90, lines: 90 } },
  coverageReporters: ["text", "html", "json-summary", "lcov"],
  clearMocks: true,
};
