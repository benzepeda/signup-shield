import type { CountryPhoneRule } from "./types.js";

/** Ghana: +233, national number of 9 digits, trunk prefix 0. */
export const GH: CountryPhoneRule = {
  code: "GH",
  name: "Ghana",
  callingCode: "233",
  lengths: [9],
  trunkPrefix: "0",
};
