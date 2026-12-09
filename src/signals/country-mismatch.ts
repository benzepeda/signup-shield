import type { SignalCheck } from "./types.js";

/** Codes some IP databases use for "unknown", Tor, satellite or regions. */
const NOT_A_COUNTRY = new Set(["XX", "ZZ", "T1", "A1", "A2", "O1", "EU", "AP"]);

const iso = (v: unknown) => {
  const code = typeof v === "string" ? v.trim().toUpperCase() : "";
  return /^[A-Z]{2}$/.test(code) && !NOT_A_COUNTRY.has(code) ? code : null;
};

/** The declared country is not where the IP is. Only runs when both are present. */
export const countryMismatch: SignalCheck = {
  id: "country-mismatch",
  check(ctx) {
    const declared = iso(ctx.input.country);
    const actual = iso(ctx.input.ipCountry);
    if (!declared || !actual || declared === actual) return null;
    return {
      description: "Declared country differs from the IP's country",
      evidence: `declared ${declared}, IP in ${actual}`,
    };
  },
};
