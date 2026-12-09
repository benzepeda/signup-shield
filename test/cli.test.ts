import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CHROME_UA } from "./helpers.js";

const CLI = join(__dirname, "../dist/cli.js");
const cli = (...args: string[]) =>
  spawnSync(process.execPath, [CLI, ...args], {
    encoding: "utf8",
    env: { ...process.env, NO_COLOR: "1" },
  });

// Runs against the build (npm install / npm ci build it through "prepare").
describe.runIf(existsSync(CLI))("cli", () => {
  it("exits 0 for a low-risk sign-up", () => {
    const r = cli(
      "--email",
      "maria.lopez@example.com",
      "--name",
      "María López",
      "--ua",
      CHROME_UA,
      "--fill-ms",
      "15000",
    );
    expect(r.status).toBe(0);
    expect(r.stdout).toContain("Level: LOW");
  });

  it("exits 1 for medium and 2 for high, with JSON output", () => {
    expect(cli("--email", "ana@example.com", "--fill-ms=2000").status).toBe(1);
    const r = cli(
      "--email",
      "user8812345@example.net",
      "--name",
      "test",
      "--ua",
      "curl/8",
      "--recent",
      "9",
      "--json",
    );
    expect(r.status).toBe(2);
    const json = JSON.parse(r.stdout) as { level: string; signals: Array<{ id: string }> };
    expect(json.level).toBe("high");
    expect(json.signals.map((s) => s.id)).toContain("user-agent");
  });

  it("prints help and version, rejects bad usage with 3", () => {
    expect(cli("--help").stdout).toContain("Exit codes");
    expect(cli("-v").stdout.trim()).toMatch(/^\d+\.\d+\.\d+$/);
    expect(cli().status).toBe(3);
    expect(cli("--bogus").status).toBe(3);
    expect(cli("--email").status).toBe(3);
    expect(cli("--email", "a@example.com", "--recent", "many").status).toBe(3);
  });
});
