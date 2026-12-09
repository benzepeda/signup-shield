import { describe, expect, it } from "vitest";
import { assess } from "../../src/index.js";
import { fired } from "../helpers.js";

describe("email-invalid", () => {
  it("fires for malformed addresses", () => {
    for (const email of [
      "",
      "   ",
      "no-at-sign",
      "a@b",
      "@example.com",
      "a..b@example.com",
      "a b@example.com",
    ]) {
      expect(fired({ email }, "email-invalid"), email).toBeDefined();
    }
    expect(fired({ email: "no-at-sign" }, "email-invalid")?.evidence).toBe("no-at-sign");
    expect(fired({ email: "" }, "email-invalid")?.evidence).toBe("(empty)");
    expect(fired({ email: "x y@example.com" }, "email-invalid")?.evidence).toBe("***@example.com");
  });

  it("survives a non-string email at run time", () => {
    const result = assess({ email: 42 as unknown as string });
    expect(result.signals.map((s) => s.id)).toContain("email-invalid");
  });

  it("does not fire for valid addresses", () => {
    for (const email of [
      "ana@example.com",
      "Ana.García@Example.COM",
      "a_b-c@example.org",
      "x@example.net.",
    ]) {
      expect(fired({ email }, "email-invalid"), email).toBeUndefined();
    }
  });
});
