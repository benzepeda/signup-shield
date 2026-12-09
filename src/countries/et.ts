import type { CountryPhoneRule } from "./types.js";

/** Ethiopia: +251, national number of 9 digits, trunk prefix 0. */
export const ET: CountryPhoneRule = {
  code: "ET",
  name: "Ethiopia",
  callingCode: "251",
  lengths: [9],
  trunkPrefix: "0",
};
