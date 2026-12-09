import type { CountryPhoneRule } from "./types.js";

/** Algeria: +213, national number of 8-9 digits, trunk prefix 0. */
export const DZ: CountryPhoneRule = {
  code: "DZ",
  name: "Algeria",
  callingCode: "213",
  lengths: [8, 9],
  trunkPrefix: "0",
};
