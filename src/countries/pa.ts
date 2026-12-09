import type { CountryPhoneRule } from "./types.js";

/** Panama: +507, national number of 7-8 digits. */
export const PA: CountryPhoneRule = {
  code: "PA",
  name: "Panama",
  callingCode: "507",
  lengths: [7, 8],
};
