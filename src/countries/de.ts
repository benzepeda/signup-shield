import type { CountryPhoneRule } from "./types.js";

/** Germany: +49, national number of 6-13 digits, trunk prefix 0. */
export const DE: CountryPhoneRule = {
  code: "DE",
  name: "Germany",
  callingCode: "49",
  lengths: [6, 7, 8, 9, 10, 11, 12, 13],
  trunkPrefix: "0",
};
