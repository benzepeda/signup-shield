import type { CountryPhoneRule } from "./types.js";

/** Sweden: +46, national number of 7-10 digits, trunk prefix 0. */
export const SE: CountryPhoneRule = {
  code: "SE",
  name: "Sweden",
  callingCode: "46",
  lengths: [7, 8, 9, 10],
  trunkPrefix: "0",
};
