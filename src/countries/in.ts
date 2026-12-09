import type { CountryPhoneRule } from "./types.js";

/** India: +91, national number of 10 digits, trunk prefix 0. */
export const IN: CountryPhoneRule = {
  code: "IN",
  name: "India",
  callingCode: "91",
  lengths: [10],
  trunkPrefix: "0",
};
