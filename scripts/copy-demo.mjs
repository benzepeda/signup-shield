// Copies the ESM build into docs/ so the GitHub Pages demo needs no CDN.
import { readFileSync, writeFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const code = readFileSync(new URL("../dist/index.js", import.meta.url), "utf8").replace(
  /\n\/\/# sourceMappingURL=.*$/m,
  "",
);
const header = `// signup-shield ${pkg.version} (MIT) - copy of dist/index.js for the demo. Regenerate with: npm run build:demo\n`;
writeFileSync(new URL("../docs/signup-shield.js", import.meta.url), header + code);
console.log("docs/signup-shield.js updated");
