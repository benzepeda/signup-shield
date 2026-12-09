import type { CountryPhoneRule } from "./types.js";

/** Canada: +1, national number of 10 digits, trunk prefix 1. */
export const CA: CountryPhoneRule = {
  code: "CA",
  name: "Canada",
  callingCode: "1",
  lengths: [10],
  trunkPrefix: "1",
};
