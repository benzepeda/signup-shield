import type { CountryPhoneRule } from "./types.js";

/** Austria: +43, national number of 5-13 digits, trunk prefix 0. */
export const AT: CountryPhoneRule = {
  code: "AT",
  name: "Austria",
  callingCode: "43",
  lengths: [5, 6, 7, 8, 9, 10, 11, 12, 13],
  trunkPrefix: "0",
};
