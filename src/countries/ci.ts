import type { CountryPhoneRule } from "./types.js";

/** Côte d'Ivoire: +225, national number of 10 digits. */
export const CI: CountryPhoneRule = {
  code: "CI",
  name: "Côte d'Ivoire",
  callingCode: "225",
  lengths: [10],
};
