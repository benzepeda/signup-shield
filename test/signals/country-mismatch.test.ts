import { describe, expect, it } from "vitest";
import { fired } from "../helpers.js";

describe("country-mismatch", () => {
  it("fires when declared and IP countries differ", () => {
    const s = fired({ country: "sv", ipCountry: " US " }, "country-mismatch");
    expect(s?.weight).toBe(20);
    expect(s?.evidence).toBe("declared SV, IP in US");
  });

  it("needs both values and real country codes", () => {
    expect(fired({ country: "SV", ipCountry: "SV" }, "country-mismatch")).toBeUndefined();
    expect(fired({ country: "SV" }, "country-mismatch")).toBeUndefined();
    expect(fired({ ipCountry: "US" }, "country-mismatch")).toBeUndefined();
    expect(fired({ country: "SV", ipCountry: "XX" }, "country-mismatch")).toBeUndefined();
    expect(fired({ country: "El Salvador", ipCountry: "US" }, "country-mismatch")).toBeUndefined();
  });
});
