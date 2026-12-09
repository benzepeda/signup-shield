import { describe, expect, it } from "vitest";
import { assessAsync, checkEmailDomain, type MxResolver } from "../../src/index.js";
import { at } from "../helpers.js";

const fail =
  (code: string): MxResolver =>
  () =>
    Promise.reject(Object.assign(new Error(code), { code }));

describe("checkEmailDomain", () => {
  it("knows big providers without DNS", async () => {
    const resolveMx: MxResolver = () => Promise.reject(new Error("should not be called"));
    expect(await checkEmailDomain(at("ana", "gmail.com"), { resolveMx })).toEqual({
      hasMx: true,
      reason: "well-known mail provider",
    });
  });

  it("returns false for invalid addresses", async () => {
    expect((await checkEmailDomain("nope")).hasMx).toBe(false);
  });

  it("reads MX records", async () => {
    const ok: MxResolver = async () => [{ exchange: "mx1.example.com", priority: 10 }];
    expect(await checkEmailDomain("a@example.com", { resolveMx: ok })).toEqual({ hasMx: true });
  });

  it("treats a null MX (RFC 7505) and an empty answer as no mail", async () => {
    const nullMx: MxResolver = async () => [{ exchange: ".", priority: 0 }];
    expect(await checkEmailDomain("a@example.com", { resolveMx: nullMx })).toEqual({
      hasMx: false,
      reason: "domain publishes a null MX (RFC 7505)",
    });
    const none: MxResolver = async () => [];
    expect((await checkEmailDomain("a@example.com", { resolveMx: none })).reason).toBe(
      "no MX records",
    );
  });

  it("maps resolver errors", async () => {
    expect(await checkEmailDomain("a@example.com", { resolveMx: fail("ENOTFOUND") })).toEqual({
      hasMx: false,
      reason: "domain does not exist",
    });
    expect((await checkEmailDomain("a@example.com", { resolveMx: fail("ENODATA") })).reason).toBe(
      "no MX records",
    );
    expect(await checkEmailDomain("a@example.com", { resolveMx: fail("ESERVFAIL") })).toEqual({
      hasMx: null,
      reason: "DNS lookup failed (ESERVFAIL)",
    });
    const odd: MxResolver = () => Promise.reject(null);
    expect((await checkEmailDomain("a@example.com", { resolveMx: odd })).reason).toBe(
      "DNS lookup failed",
    );
  });

  it("times out", async () => {
    const slow: MxResolver = () => new Promise(() => {});
    expect(await checkEmailDomain("a@example.com", { resolveMx: slow, timeoutMs: 20 })).toEqual({
      hasMx: null,
      reason: "DNS lookup timed out",
    });
  });

  it("uses Deno.resolveDns when present", async () => {
    const g = globalThis as { Deno?: unknown };
    g.Deno = { resolveDns: async () => [{ preference: 5, exchange: "mx.example.org" }] };
    try {
      expect(await checkEmailDomain("a@example.org")).toEqual({ hasMx: true });
    } finally {
      delete g.Deno;
    }
  });

  it("uses node:dns otherwise and never throws", async () => {
    // The .invalid TLD never resolves (RFC 2606); offline machines answer null instead of false.
    const result = await checkEmailDomain("a@example.invalid", { timeoutMs: 5000 });
    expect(result.hasMx === true).toBe(false);
  });
});

describe("email-mx in assessAsync", () => {
  const base = { email: "ana@example.com" };

  it("fires when there is no MX", async () => {
    const r = await assessAsync(base, {
      mxLookup: async () => ({ hasMx: false, reason: "no MX records" }),
    });
    const s = r.signals.find((x) => x.id === "email-mx");
    expect(s?.weight).toBe(30);
    expect(s?.evidence).toBe("a***@example.com (no MX records)");
    expect(r.level).toBe("medium");
  });

  it("does not fire when MX exists", async () => {
    const r = await assessAsync(base, { mxLookup: async () => ({ hasMx: true }) });
    expect(r.signals).toEqual([]);
  });

  it("reports a skipped check with weight 0", async () => {
    const r = await assessAsync(base, {
      mxLookup: async () => ({ hasMx: null, reason: "no DNS" }),
    });
    expect(r.signals[0]).toMatchObject({
      id: "email-mx",
      weight: 0,
      evidence: "example.com (no DNS)",
    });
    expect(r.score).toBe(0);
    const r2 = await assessAsync(base, { mxLookup: async () => ({ hasMx: null }) });
    expect(r2.signals[0]?.evidence).toBe("example.com (unknown reason)");
    const r3 = await assessAsync(base, { mxLookup: async () => ({ hasMx: false }) });
    expect(r3.signals[0]?.evidence).toBe("a***@example.com (no MX records)");
  });

  it("turns a throwing lookup into a skipped check", async () => {
    const r = await assessAsync(base, { mxLookup: () => Promise.reject(new Error("boom")) });
    expect(r.signals[0]?.evidence).toContain("lookup failed: boom");
  });

  it("skips the lookup when disabled, allowed or invalid", async () => {
    let calls = 0;
    const mxLookup = async () => {
      calls++;
      return { hasMx: false };
    };
    await assessAsync(base, { mxLookup, disable: ["email-mx"] });
    await assessAsync(base, { mxLookup, allowDomains: ["example.com"] });
    await assessAsync({ email: "broken" }, { mxLookup });
    expect(calls).toBe(0);
  });

  it("uses the built-in check with options.mx", async () => {
    const r = await assessAsync(base, { mx: { resolveMx: async () => [] } });
    expect(r.signals.map((s) => s.id)).toEqual(["email-mx"]);
  });
});
