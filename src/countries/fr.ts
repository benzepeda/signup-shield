import type { CountryPhoneRule } from "./types.js";

/** France: +33, national number of 9 digits, trunk prefix 0. */
export const FR: CountryPhoneRule = {
  code: "FR",
  name: "France",
  callingCode: "33",
  lengths: [9],
  trunkPrefix: "0",
};
