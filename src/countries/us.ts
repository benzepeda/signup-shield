import type { CountryPhoneRule } from "./types.js";

/** United States: +1, national number of 10 digits, trunk prefix 1. */
export const US: CountryPhoneRule = {
  code: "US",
  name: "United States",
  callingCode: "1",
  lengths: [10],
  trunkPrefix: "1",
};
