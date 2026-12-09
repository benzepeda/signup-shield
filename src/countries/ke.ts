import type { CountryPhoneRule } from "./types.js";

/** Kenya: +254, national number of 9 digits, trunk prefix 0. */
export const KE: CountryPhoneRule = {
  code: "KE",
  name: "Kenya",
  callingCode: "254",
  lengths: [9],
  trunkPrefix: "0",
};
