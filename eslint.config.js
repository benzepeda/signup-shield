import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist/", "coverage/", "docs/signup-shield.js", "node_modules/"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      eqeqeq: ["error", "always"],
      "no-console": "off",
    },
  },
  {
    files: ["docs/**/*.js", "scripts/**/*.mjs", "test/smoke/**/*.mjs"],
    languageOptions: {
      globals: {
        window: "readonly",
        document: "readonly",
        navigator: "readonly",
        performance: "readonly",
        console: "readonly",
        process: "readonly",
        URL: "readonly",
        Deno: "readonly",
        Bun: "readonly",
        setTimeout: "readonly",
        setInterval: "readonly",
        Option: "readonly",
      },
    },
  },
);
