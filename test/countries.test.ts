import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { COUNTRIES, getCountryRule } from "../src/index.js";

describe("countries", () => {
  it("covers 30+ countries on several continents, one file each", () => {
    expect(COUNTRIES.size).toBeGreaterThanOrEqual(30);
    const files = readdirSync(join(__dirname, "../src/countries")).filter(
      (f) => f.endsWith(".ts") && f !== "index.ts" && f !== "types.ts",
    );
    expect(files.length).toBe(COUNTRIES.size);
    for (const code of ["MX", "BR", "ES", "DE", "NG", "KE", "IN", "JP", "AU"]) {
      expect(COUNTRIES.has(code)).toBe(true);
    }
  });

  it("has consistent rules", () => {
    for (const [code, rule] of COUNTRIES) {
      expect(rule.code).toBe(code);
      expect(code).toMatch(/^[A-Z]{2}$/);
      expect(rule.callingCode).toMatch(/^[1-9]\d{0,2}$/);
      expect(rule.lengths.length).toBeGreaterThan(0);
      for (const n of rule.lengths) expect(n).toBeGreaterThanOrEqual(4);
      for (const n of rule.lengths) expect(n + rule.callingCode.length).toBeLessThanOrEqual(15);
    }
  });

  it("looks up in any case", () => {
    expect(getCountryRule(" sv ")?.name).toBe("El Salvador");
    expect(getCountryRule("QQ")).toBeUndefined();
    expect(getCountryRule(undefined)).toBeUndefined();
  });
});
