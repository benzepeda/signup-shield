import { describe, expect, it } from "vitest";
import { run } from "../helpers.js";

describe("honeypot", () => {
  it("is a hard rule when filled", () => {
    const r = run({ honeypot: "https://spam.example.com" });
    expect(r.score).toBe(100);
    expect(r.level).toBe("high");
    expect(r.signals[0]).toMatchObject({
      id: "honeypot",
      weight: 100,
      evidence: '"https://spam.exampl…"',
    });
  });

  it("stays a hard rule even with a low weight", () => {
    expect(run({ honeypot: "x" }, { weights: { honeypot: 1 } }).score).toBe(100);
  });

  it("does not fire when empty or missing", () => {
    expect(run({ honeypot: "" }).signals).toEqual([]);
    expect(run({ honeypot: "   " }).signals).toEqual([]);
    expect(run({}).signals).toEqual([]);
  });

  it("can be disabled", () => {
    expect(run({ honeypot: "x" }, { disable: ["honeypot"] }).score).toBe(0);
  });
});
