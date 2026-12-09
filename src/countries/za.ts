import type { CountryPhoneRule } from "./types.js";

/** South Africa: +27, national number of 9 digits, trunk prefix 0. */
export const ZA: CountryPhoneRule = {
  code: "ZA",
  name: "South Africa",
  callingCode: "27",
  lengths: [9],
  trunkPrefix: "0",
};
