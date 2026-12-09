import type { CountryPhoneRule } from "./types.js";

/** Senegal: +221, national number of 9 digits. */
export const SN: CountryPhoneRule = {
  code: "SN",
  name: "Senegal",
  callingCode: "221",
  lengths: [9],
};
