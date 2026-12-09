import type { CountryPhoneRule } from "./types.js";

/** Venezuela: +58, national number of 10 digits, trunk prefix 0. */
export const VE: CountryPhoneRule = {
  code: "VE",
  name: "Venezuela",
  callingCode: "58",
  lengths: [10],
  trunkPrefix: "0",
};
