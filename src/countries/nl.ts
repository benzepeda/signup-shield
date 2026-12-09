import type { CountryPhoneRule } from "./types.js";

/** Netherlands: +31, national number of 9 digits, trunk prefix 0. */
export const NL: CountryPhoneRule = {
  code: "NL",
  name: "Netherlands",
  callingCode: "31",
  lengths: [9],
  trunkPrefix: "0",
};
