// Imports the built library in any runtime (Node, Deno, Bun) and checks the basics.
import { assess, assessAsync, VERSION } from "../../dist/index.js";

const fail = (msg) => {
  console.error(`smoke test failed: ${msg}`);
  throw new Error(msg);
};

const clean = assess({ email: "ana.garcia@example.com", name: "Ana García" });
if (clean.level !== "low" || clean.score !== 0) fail(`clean sign-up: ${JSON.stringify(clean)}`);

const bot = assess({ email: "x@example.com", honeypot: "filled" });
if (bot.level !== "high" || bot.score !== 100) fail(`bot sign-up: ${JSON.stringify(bot)}`);

const viaAsync = await assessAsync(
  { email: "ana@example.com" },
  { mxLookup: async () => ({ hasMx: true }) },
);
if (viaAsync.level !== "low") fail("assessAsync");

console.log(`signup-shield ${VERSION}: smoke test passed`);
