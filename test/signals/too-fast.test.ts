import { describe, expect, it } from "vitest";
import { run } from "../helpers.js";

const T0 = 1_700_000_000_000;

describe("too-fast", () => {
  it("fires under minFillMs", () => {
    const r = run({ formStartedAt: T0, submittedAt: T0 + 2000 });
    expect(r.signals[0]).toMatchObject({
      id: "too-fast",
      weight: 30,
      evidence: "filled in 2.0 s (minimum 3.0 s)",
    });
    expect(r.score).toBe(30);
    expect(r.level).toBe("medium");
  });

  it("is a hard rule under one second", () => {
    const r = run({ formStartedAt: new Date(T0), submittedAt: new Date(T0 + 400) });
    expect(r.score).toBe(100);
    expect(r.level).toBe("high");
    expect(r.signals[0]?.description).toContain("under one second");
  });

  it("flags impossible timing without the hard rule", () => {
    const r = run({ formStartedAt: T0, submittedAt: T0 - 5000 });
    expect(r.signals[0]?.evidence).toBe("-5.0 s");
    expect(r.score).toBe(30);
  });

  it("uses now() when submittedAt is missing and honours minFillMs", () => {
    expect(run({ formStartedAt: T0 }, { now: () => T0 + 4000 }).score).toBe(0);
    expect(run({ formStartedAt: T0 }, { now: () => T0 + 4000, minFillMs: 5000 }).score).toBe(30);
    expect(run({ formStartedAt: T0 }, { now: () => T0 + 4000, minFillMs: -1 }).score).toBe(0);
  });

  it("does nothing without usable timestamps", () => {
    expect(run({}).signals).toEqual([]);
    expect(run({ formStartedAt: "yesterday" as unknown as number }).signals).toEqual([]);
    expect(run({ formStartedAt: T0, submittedAt: "later" as unknown as number }).signals).toEqual(
      [],
    );
    expect(run({ formStartedAt: T0, submittedAt: T0 + 60_000 }).signals).toEqual([]);
  });
});
