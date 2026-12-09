import { describe, expect, it } from "vitest";
import { phoneProblem } from "../../src/index.js";
import { maskPhone } from "../../src/signals/phone-invalid.js";
import { fired } from "../helpers.js";

describe("phone-invalid", () => {
  it.each([
    ["+503 7012 3456", "SV"],
    ["7012-3456", "SV"],
    ["503 70123456", "SV"],
    ["+52 55 1234 5678", "MX"],
    ["(555) 201-4477", "US"],
    ["1 555 201 4477", "US"],
    ["020 7946 0018", "GB"],
    ["+44 (0)20 7946 0018", "GB"],
    ["0049 30 901820", "DE"],
    ["+81 3-1234-5678", "JP"],
    ["0803 123 4567", "NG"],
    ["+34 612 34 56 78", "ES"],
    ["+55 11 91234-5678", "BR"],
    ["+254 712 345678", "KE"],
    ["+91 98765 43210 ext. 12", "IN"],
    ["+999 1234 5678", undefined],
    ["+999 1234 5678", "QQ"],
  ])("accepts %j for %s", (phone, country) => {
    expect(phoneProblem(phone, country)).toBeNull();
  });

  it.each([
    ["12345", "SV", "5 digits"],
    ["1234567890123456", undefined, "16 digits"],
    ["0000000000", "US", "all the same digit"],
    ["1234567890", "US", "sequential digits"],
    ["+1 555 201 4477", "SV", "not a El Salvador number"],
    ["+503 7012 345", "SV", "7 digits after +503"],
    ["701234567", "SV", "9 digits, El Salvador uses 8 digits"],
    ["55 1234", "MX", "6 digits, Mexico uses 10 digits"],
    ["call me", "MX", "letters"],
  ])("rejects %j for %s", (phone, country, reason) => {
    expect(phoneProblem(phone, country)).toContain(reason);
  });

  it("describes ranges", () => {
    expect(phoneProblem("+49 30", "DE")).toContain("4 digits");
    expect(phoneProblem("+33 1 23 45", "FR")).toContain("France uses 9 digits");
    expect(phoneProblem("+54 9 11 1234", "AR")).toContain("Argentina uses 10-11 digits");
  });

  it("fires through assess with a masked number", () => {
    const s = fired({ phone: "+503 7012 345", country: "SV" }, "phone-invalid");
    expect(s?.weight).toBe(15);
    expect(s?.evidence).toBe("+503 7*** *45 (7 digits after +503, El Salvador uses 8 digits)");
    expect(fired({ phone: "  " }, "phone-invalid")).toBeUndefined();
    expect(fired({}, "phone-invalid")).toBeUndefined();
  });

  it("masks middle digits", () => {
    expect(maskPhone("+52 55 1234 5678")).toBe("+52 55 **** **78");
  });
});
