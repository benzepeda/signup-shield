import type { CountryPhoneRule } from "./types.js";

/** Cuba: +53, national number of 6-8 digits, trunk prefix 0. */
export const CU: CountryPhoneRule = {
  code: "CU",
  name: "Cuba",
  callingCode: "53",
  lengths: [6, 7, 8],
  trunkPrefix: "0",
};
