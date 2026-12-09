import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  assess,
  DEFAULT_THRESHOLDS,
  DEFAULT_WEIGHTS,
  levelFor,
  SIGNAL_IDS,
  VERSION,
} from "../src/index.js";
import { at, run } from "./helpers.js";

describe("assess", () => {
  it("returns a clean result for a clean sign-up", () => {
    expect(run({ name: "Ana García" })).toEqual({
      score: 0,
      level: "low",
      signals: [],
      version: VERSION,
    });
  });

  it("sums weights, caps at 100 and sorts heaviest first", () => {
    const r = run({
      email: at("zz8812345", "mailinator.com"),
      name: "test",
      company: "company",
      userAgent: "curl/8",
      recentSignupsFromIp: 10,
    });
    expect(r.score).toBe(100);
    expect(r.level).toBe("high");
    const weights = r.signals.map((s) => s.weight);
    expect([...weights].sort((a, b) => b - a)).toEqual(weights);
    expect(weights.reduce((a, b) => a + b, 0)).toBeGreaterThan(100);
  });

  it("lets you override weights (clamped to 0-100)", () => {
    expect(run({ name: "test" }, { weights: { "name-junk": 70 } }).level).toBe("high");
    expect(run({ name: "test" }, { weights: { "name-junk": 0 } }).signals[0]?.weight).toBe(0);
    expect(run({ name: "test" }, { weights: { "name-junk": 500 } }).score).toBe(100);
    expect(run({ name: "test" }, { weights: { "name-junk": -5 } }).score).toBe(0);
    expect(run({ name: "test" }, { weights: { "name-junk": Number.NaN } }).score).toBe(25);
  });

  it("lets you change thresholds", () => {
    expect(run({ name: "test" }, { thresholds: { medium: 20 } }).level).toBe("medium");
    expect(run({ name: "test" }, { thresholds: { medium: 10, high: 20 } }).level).toBe("high");
    // medium above high is pulled down to high
    expect(run({ name: "test" }, { thresholds: { medium: 90, high: 25 } }).level).toBe("high");
    expect(run({ name: "test" }, { thresholds: { medium: Number.NaN } }).level).toBe("low");
  });

  it("can disable signals", () => {
    const r = run({ name: "test", company: "test" }, { disable: ["name-junk"] });
    expect(r.signals.map((s) => s.id)).toEqual(["company-junk"]);
  });

  it("allowDomains silences every email signal", () => {
    const email = at("zz8812345+x", "mailinator.com");
    expect(run({ email }).signals.length).toBeGreaterThan(1);
    expect(run({ email }, { allowDomains: ["mailinator.com"] }).signals).toEqual([]);
  });

  it("never prints a full email address", () => {
    const r = run({ email: at("john.smith88123", "mailinator.com") });
    for (const s of r.signals) expect(s.evidence).not.toContain("john.smith");
  });

  it("tolerates a missing input object", () => {
    expect(assess(undefined as unknown as { email: string }).signals[0]?.id).toBe("email-invalid");
  });
});

describe("levelFor and defaults", () => {
  it("maps scores to levels", () => {
    expect(levelFor(0)).toBe("low");
    expect(levelFor(29)).toBe("low");
    expect(levelFor(30)).toBe("medium");
    expect(levelFor(60)).toBe("high");
    expect(levelFor(50, { high: 50 })).toBe("high");
  });

  it("exposes defaults", () => {
    expect(DEFAULT_THRESHOLDS).toEqual({ medium: 30, high: 60 });
    expect(SIGNAL_IDS).toHaveLength(Object.keys(DEFAULT_WEIGHTS).length);
    expect(DEFAULT_WEIGHTS["email-disposable"]).toBe(40);
  });

  it("VERSION matches package.json", () => {
    const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
      version: string;
    };
    expect(VERSION).toBe(pkg.version);
  });
});
