import { describe, expect, it } from "vitest";
import { fired } from "../helpers.js";

describe("company-junk", () => {
  it.each([
    ["Company", "generic placeholder"],
    ["my company", "generic placeholder"],
    ["Mi Empresa", "generic placeholder"],
    ["Compañía", "generic placeholder"],
    ["Société", "generic placeholder"],
    ["N/A", "generic placeholder"],
    ["test", "generic placeholder"],
    ["Test Corp", "placeholder word"],
    ["X", "a single letter"],
    ["-", "no letters"],
    ["zzz", "same letter"],
    ["qwertyuiop", "keyboard sequence"],
  ])("fires for %j", (company, reason) => {
    const s = fired({ company }, "company-junk");
    expect(s?.weight).toBe(15);
    expect(s?.evidence).toContain(reason);
  });

  it.each([
    "Acme Logistics S.A. de C.V.",
    "3M",
    "7-Eleven",
    "Booking.com",
    "Admin Partners",
    "Ltda Construções",
    "株式会社サンプル",
    "   ",
  ])("leaves %j alone", (company) => {
    expect(fired({ company }, "company-junk")).toBeUndefined();
  });
});
