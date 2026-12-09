import type { CountryPhoneRule } from "./types.js";

/** Australia: +61, national number of 9 digits, trunk prefix 0. */
export const AU: CountryPhoneRule = {
  code: "AU",
  name: "Australia",
  callingCode: "61",
  lengths: [9],
  trunkPrefix: "0",
};
