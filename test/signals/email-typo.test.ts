import { describe, expect, it } from "vitest";
import { suggestDomain } from "../../src/index.js";
import { at, fired } from "../helpers.js";

describe("email-typo", () => {
  it("suggests the intended domain", () => {
    expect(suggestDomain("gmial.com")).toBe("gmail.com");
    expect(suggestDomain("hotmial.com")).toBe("hotmail.com");
    expect(suggestDomain("outlok.com")).toBe("outlook.com");
    expect(suggestDomain("yaho.com")).toBe("yahoo.com");
    expect(suggestDomain("example.con")).toBe("example.com");
  });

  it("fires with the correction in the evidence", () => {
    const s = fired({ email: at("ana", "gmial.com") }, "email-typo");
    expect(s?.weight).toBe(10);
    expect(s?.evidence).toBe("a***@gmial.com (did you mean gmail.com?)");
  });

  it("does not fire for real domains", () => {
    expect(suggestDomain("gmail.com")).toBeNull();
    expect(suggestDomain("example.co")).toBeNull();
    expect(fired({ email: "ana@example.com" }, "email-typo")).toBeUndefined();
  });
});
