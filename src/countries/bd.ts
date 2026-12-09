import type { CountryPhoneRule } from "./types.js";

/** Bangladesh: +880, national number of 8-10 digits, trunk prefix 0. */
export const BD: CountryPhoneRule = {
  code: "BD",
  name: "Bangladesh",
  callingCode: "880",
  lengths: [8, 9, 10],
  trunkPrefix: "0",
};
