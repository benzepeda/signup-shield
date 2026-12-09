import { defineConfig } from "tsup";

export default defineConfig([
  {
    // The library: ESM + CommonJS + type declarations, one self-contained file per format.
    entry: { index: "src/index.ts" },
    format: ["esm", "cjs"],
    dts: true,
    platform: "neutral",
    target: "es2020",
    external: ["node:dns"],
    sourcemap: true,
    clean: false,
    splitting: false,
  },
  {
    // The command line tool (ESM only, Node).
    entry: { cli: "src/cli.ts" },
    format: ["esm"],
    platform: "node",
    target: "node18",
    banner: { js: "#!/usr/bin/env node" },
    sourcemap: false,
    clean: false,
    splitting: false,
  },
]);
