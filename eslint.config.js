import js from "@eslint/js";
import globals from "globals";
import hooks from "eslint-plugin-react-hooks";
export default [
  {
    ignores: [
      "dist/**",
      "coverage/**",
      "public/mockServiceWorker.js",
      "node_modules/**",
    ],
  },
  {
    files: ["**/*.{js,jsx,cjs,mjs}"],
    ...js.configs.recommended,
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest,
        cy: "readonly",
        Cypress: "readonly",
        context: "readonly",
      },
    },
    rules: {
      "no-unused-vars": [
        "error",
        { varsIgnorePattern: "^[A-Z_]", argsIgnorePattern: "^[A-Z_]" },
      ],
      ...hooks.configs.recommended.rules,
      "react-hooks/set-state-in-effect": "off",
    },
    plugins: { "react-hooks": hooks },
  },
];
