import type { CountryPhoneRule } from "./types.js";

/** United Kingdom: +44, national number of 9-10 digits, trunk prefix 0. */
export const GB: CountryPhoneRule = {
  code: "GB",
  name: "United Kingdom",
  callingCode: "44",
  lengths: [9, 10],
  trunkPrefix: "0",
};
