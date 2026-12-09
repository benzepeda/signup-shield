import type { CountryPhoneRule } from "./types.js";

/** Italy: +39, national number of 6-11 digits. */
export const IT: CountryPhoneRule = {
  code: "IT",
  name: "Italy",
  callingCode: "39",
  lengths: [6, 7, 8, 9, 10, 11],
};
