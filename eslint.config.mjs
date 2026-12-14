import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";

export default [
  { ignores: ["node_modules/", "coverage/"] },
  { rules: { "no-unused-vars": ["error", { argsIgnorePattern: "^_" }] } },
  js.configs.recommended,
  {
    files: ["src/**/*.js", "**/*.config.js", "tests/**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: { ...globals.node, ...globals.jest },
    },
  },
  {
    files: ["public/**/*.js"],
    languageOptions: { sourceType: "script", globals: globals.browser },
  },
  {
    files: ["**/*.mjs"],
    languageOptions: { sourceType: "module", globals: globals.node },
  },
  prettier,
];
