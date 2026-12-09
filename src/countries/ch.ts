import type { CountryPhoneRule } from "./types.js";

/** Switzerland: +41, national number of 9 digits, trunk prefix 0. */
export const CH: CountryPhoneRule = {
  code: "CH",
  name: "Switzerland",
  callingCode: "41",
  lengths: [9],
  trunkPrefix: "0",
};
