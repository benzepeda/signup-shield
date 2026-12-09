import type { CountryPhoneRule } from "./types.js";

/** Spain: +34, national number of 9 digits. */
export const ES: CountryPhoneRule = {
  code: "ES",
  name: "Spain",
  callingCode: "34",
  lengths: [9],
};
