import type { CountryPhoneRule } from "./types.js";

/** Romania: +40, national number of 9 digits, trunk prefix 0. */
export const RO: CountryPhoneRule = {
  code: "RO",
  name: "Romania",
  callingCode: "40",
  lengths: [9],
  trunkPrefix: "0",
};
