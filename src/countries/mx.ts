import type { CountryPhoneRule } from "./types.js";

/** Mexico: +52, national number of 10 digits. */
export const MX: CountryPhoneRule = {
  code: "MX",
  name: "Mexico",
  callingCode: "52",
  lengths: [10],
};
