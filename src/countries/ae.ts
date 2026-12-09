import type { CountryPhoneRule } from "./types.js";

/** United Arab Emirates: +971, national number of 8-9 digits, trunk prefix 0. */
export const AE: CountryPhoneRule = {
  code: "AE",
  name: "United Arab Emirates",
  callingCode: "971",
  lengths: [8, 9],
  trunkPrefix: "0",
};
