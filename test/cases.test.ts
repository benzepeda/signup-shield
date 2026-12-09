import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { assess } from "../src/index.js";
import type { AssessOptions, RiskLevel, SignalId, SignupInput } from "../src/index.js";
import { at, CHROME_UA } from "./helpers.js";

interface Case {
  name: string;
  expect: RiskLevel;
  input: Partial<SignupInput> & { fillMs?: number };
  /** [local, domain]: for domains outside example.* (see helpers.ts). */
  emailParts?: [string, string];
  options?: AssessOptions;
  /** Signals that must be among the ones fired. */
  signals?: SignalId[];
}

const USER_AGENTS: Record<string, string> = {
  chrome: CHROME_UA,
  firefox: "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0",
  "safari-mac":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15",
  "safari-ios":
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
  android:
    "Mozilla/5.0 (Linux; Android 14; SM-A546B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.6778.86 Mobile Safari/537.36",
};

const T0 = 1_750_000_000_000;
const dir = join(__dirname, "cases");
const files = readdirSync(dir).filter((f) => f.endsWith(".json"));
const all = files.flatMap((f) =>
  (JSON.parse(readFileSync(join(dir, f), "utf8")) as Case[]).map((c) => ({ ...c, file: f })),
);

function toInput(c: Case): SignupInput {
  const { fillMs, ...rest } = c.input;
  const input: SignupInput = {
    ...rest,
    email: c.emailParts ? at(...c.emailParts) : (rest.email ?? ""),
  };
  if (input.userAgent !== undefined)
    input.userAgent = USER_AGENTS[input.userAgent] ?? input.userAgent;
  if (fillMs !== undefined) {
    input.formStartedAt = T0;
    input.submittedAt = T0 + fillMs;
  }
  return input;
}

describe("end-to-end cases", () => {
  it("has at least 60 cases", () => {
    expect(all.length).toBeGreaterThanOrEqual(60);
  });

  it.each(all.map((c) => [`${c.file}: ${c.name}`, c] as const))("%s", (_label, c) => {
    const result = assess(toInput(c), c.options);
    const detail = JSON.stringify(result.signals.map((s) => `${s.id}:${s.weight}`));
    expect(result.level, detail).toBe(c.expect);
    for (const id of c.signals ?? [])
      expect(
        result.signals.map((s) => s.id),
        detail,
      ).toContain(id);
  });

  it("never rates a legitimate case as high", () => {
    for (const c of all.filter((x) => x.file === "legitimate.json")) {
      expect(assess(toInput(c), c.options).level, c.name).not.toBe("high");
    }
  });
});
