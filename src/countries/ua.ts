import type { CountryPhoneRule } from "./types.js";

/** Ukraine: +380, national number of 9 digits, trunk prefix 0. */
export const UA: CountryPhoneRule = {
  code: "UA",
  name: "Ukraine",
  callingCode: "380",
  lengths: [9],
  trunkPrefix: "0",
};
