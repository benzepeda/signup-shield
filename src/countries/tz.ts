import type { CountryPhoneRule } from "./types.js";

/** Tanzania: +255, national number of 9 digits, trunk prefix 0. */
export const TZ: CountryPhoneRule = {
  code: "TZ",
  name: "Tanzania",
  callingCode: "255",
  lengths: [9],
  trunkPrefix: "0",
};
